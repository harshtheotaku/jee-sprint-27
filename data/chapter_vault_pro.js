// Chapter Vault Pro: High-ROI Worked JEE Main Examples, Extra Comparison Tables,
// and Strictly Monochrome SVG Concept Roadmaps (Light & Dark OLED compatible).
// Purely additive — zero duplication with SHORT_NOTES_COMPARE in short_notes_boost.js.

export const WORKED_EXAMPLES = {
  // =========================================================================
  // PHYSICS (22 Chapters: 100% Complete Syllabus Coverage)
  // =========================================================================

  'phy-units': [
    {
      title: 'Maximum Percentage Error in a Composite Formula',
      problem: 'A physical quantity is given by $X = \\frac{a^2 b^3}{c\\sqrt{d}}$. If the percentage errors in measuring $a, b, c,$ and $d$ are $1\\%, 2\\%, 3\\%,$ and $4\\%$ respectively, find the maximum percentage error in $X$.',
      approach: 'In error propagation, ALL powers add with POSITIVE signs (worst-case bound) — even terms in the denominator.',
      steps: [
        'Take $\\ln$ on both sides and differentiate for worst-case relative error: $\\frac{\\Delta X}{X} = 2\\frac{\\Delta a}{a} + 3\\frac{\\Delta b}{b} + 1\\frac{\\Delta c}{c} + \\frac{1}{2}\\frac{\\Delta d}{d}$.',
        'Substitute percentage errors directly: $\\%\\Delta X = 2(1\\%) + 3(2\\%) + 1(3\\%) + \\frac{1}{2}(4\\%)$.',
        'Sum the contributions: $2 + 6 + 3 + 2 = 13\\%$.'
      ],
      answer: '$13\\%$',
      trap: 'Subtracting denominator errors ($c$ and $\\sqrt{d}$) instead of adding them — errors ALWAYS add for maximum uncertainty!'
    },
    {
      title: 'Dimensions in Non-Standard Fundamental Units ($F, V, T$)',
      problem: 'If force ($F$), velocity ($V$), and time ($T$) are chosen as fundamental quantities, find the dimensional formula of density ($\\rho$).',
      approach: 'Express $M$ and $L$ directly from basic definitions ($L = VT$, $F = M\\frac{V}{T}$) instead of setting up 3 simultaneous equations.',
      steps: [
        'Length: $[L] = [V][T]$.',
        'Mass from $F = ma = m(V/T)$: $[M] = [F V^{-1} T]$.',
        'Density $\\rho = \\frac{M}{L^3} = \\frac{[F V^{-1} T]}{[V^3 T^3]} = [F V^{-4} T^{-2}]$.'
      ],
      answer: '$[F V^{-4} T^{-2}]$',
      trap: 'Forgetting to cube BOTH $V$ and $T$ when computing $L^3$, leading to $T^{-1}$ instead of $T^{-2}$.'
    }
  ],

  'phy-rotation': [
    {
      title: 'Pure Rolling Down an Incline: Speed & Minimum Friction',
      problem: 'A solid sphere of mass $M$ and radius $R$ rolls without slipping from rest down a $30^\\circ$ incline of vertical height $h = 7\\text{ m}$ ($g = 10\\text{ m/s}^2$). Find its linear speed $v$ at the bottom and the minimum coefficient of static friction $\\mu_{\\min}$ needed for pure rolling.',
      approach: 'Use the universal $\\beta = k^2/R^2$ shortcuts ($\\beta = 2/5$ for solid sphere): $v = \\sqrt{\\frac{2gh}{1+\\beta}}$ and $\\mu_{\\min} = \\frac{\\tan\\theta}{1 + 1/\\beta}$.',
      steps: [
        'For a solid sphere, $I_{\\text{cm}} = \\frac{2}{5}MR^2 \\implies \\beta = \\frac{k^2}{R^2} = \\frac{2}{5}$.',
        'Speed at bottom: $v = \\sqrt{\\frac{2gh}{1+2/5}} = \\sqrt{\\frac{2(10)(7)}{7/5}} = \\sqrt{100} = 10\\text{ m/s}$.',
        'Minimum static friction: $\\mu_{\\min} = \\frac{\\tan 30^\\circ}{1 + 5/2} = \\frac{1/\\sqrt{3}}{7/2} = \\frac{2}{7\\sqrt{3}}$.'
      ],
      answer: '$v = 10\\text{ m/s}$, $\\mu_{\\min} = \\frac{2}{7\\sqrt{3}}$',
      trap: 'Assuming static friction equals $\\mu_s N$ during pure rolling or writing $v = \\sqrt{2gh}$ (ignoring rotational KE).'
    },
    {
      title: 'Angular Momentum Conservation in Hinge Collision',
      problem: 'A uniform rod of mass $M = 3\\text{ kg}$ and length $L = 1\\text{ m}$ hangs vertically from a smooth hinge at its top end. A clay ball of mass $m = 1\\text{ kg}$ moving horizontally at $v = 10\\text{ m/s}$ strikes the bottom end and sticks. Find the angular speed $\\omega$ just after impact.',
      approach: 'Linear momentum is NOT conserved (impulsive hinge reaction!), so conserve angular momentum strictly about the hinge.',
      steps: [
        'Initial angular momentum about hinge: $L_i = m v L = (1)(10)(1) = 10\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
        'Combined moment of inertia about hinge: $I = \\frac{ML^2}{3} + mL^2 = \\frac{3(1)}{3} + 1(1) = 2\\text{ kg}\\cdot\\text{m}^2$.',
        'Conserve $L$: $I\\omega = L_i \\implies \\omega = \\frac{10}{2} = 5\\text{ rad/s}$.'
      ],
      answer: '$\\omega = 5\\text{ rad/s}$',
      trap: 'Using $I = \\frac{ML^2}{12}$ (center of mass) instead of $\\frac{ML^2}{3}$ (end hinge), or trying to conserve linear momentum.'
    }
  ],

  'phy-gravitation': [
    {
      title: 'Height vs Depth Where Acceleration Due to Gravity Matches',
      problem: 'At what height $h$ above Earth’s surface (radius $R$) is the value of $g$ equal to its value at depth $d = R/2$ below the surface?',
      approach: 'Since $d = R/2$ is NOT small compared to $R$, $h$ will NOT be small — use the EXACT inverse-square formula for $g_h$, never the binomial shortcut.',
      steps: [
        'At depth $d = R/2$: $g_d = g\\left(1 - \\frac{d}{R}\\right) = g\\left(1 - \\frac{1}{2}\\right) = \\frac{g}{2}$.',
        'Exact gravity at height $h$: $g_h = \\frac{g}{(1 + h/R)^2}$.',
        'Equate $g_h = g_d$: $\\frac{1}{(1 + h/R)^2} = \\frac{1}{2} \\implies 1 + \\frac{h}{R} = \\sqrt{2} \\implies h = (\\sqrt{2} - 1)R \\approx 0.414R$.'
      ],
      answer: '$h = (\\sqrt{2} - 1)R \\approx 0.414R$',
      trap: 'Blindly applying $g_h \\approx g(1 - 2h/R)$ gives $h = R/4 = 0.25R$, which is completely invalid when $h$ is comparable to $R$!'
    },
    {
      title: 'Residual Speed at Infinity After Super-Escape Launch',
      problem: 'A projectile is launched vertically from Earth’s surface with speed $v = 2v_e$, where $v_e$ is Earth’s escape velocity. Find its speed $v_\\infty$ in interstellar space far away from Earth.',
      approach: 'Conserve mechanical energy directly in terms of $v_e^2 = \\frac{2GM}{R}$ so $G, M, R$ cancel instantly.',
      steps: [
        'Surface potential energy is $U_i = -\\frac{GMm}{R} = -\\frac{1}{2}mv_e^2$; at infinity $U_f = 0$.',
        'Energy conservation: $\\frac{1}{2}mv^2 - \\frac{1}{2}mv_e^2 = \\frac{1}{2}mv_\\infty^2$.',
        'Simplify: $v_\\infty = \\sqrt{v^2 - v_e^2} = \\sqrt{(2v_e)^2 - v_e^2} = \\sqrt{3}\\,v_e$.'
      ],
      answer: '$v_\\infty = \\sqrt{3}\\,v_e$',
      trap: 'Subtracting velocities linearly ($2v_e - v_e = v_e$) instead of subtracting KINETIC ENERGIES ($v^2 - v_e^2$)!'
    }
  ],

  'phy-solids-fluids': [
    {
      title: 'Coalescence of Identical Raindrops (Terminal Velocity Scaling)',
      problem: 'Eight identical spherical raindrops, each falling through air with terminal velocity $v_t = 5\\text{ cm/s}$, coalesce to form a single large drop. Find the new terminal velocity.',
      approach: 'Combine volume conservation ($R = N^{1/3}r$) with Stokes’ law ($v_t \\propto r^2$) into the instant scaling rule $v\'_t = N^{2/3}v_t$.',
      steps: [
        'Volume conservation: $\\frac{4}{3}\\pi R^3 = 8\\left(\\frac{4}{3}\\pi r^3\\right) \\implies R = 8^{1/3}r = 2r$.',
        'From Stokes’ law, $v_t = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$.',
        'New terminal speed: $v\'_t = \\left(\\frac{R}{r}\\right)^2 v_t = 2^2 \\times 5 = 20\\text{ cm/s}$.'
      ],
      answer: '$20\\text{ cm/s}$',
      trap: 'Multiplying $v_t$ by $N = 8$ or $N^{1/3} = 2$ instead of $N^{2/3} = 4$.'
    },
    {
      title: 'Isothermal Merging of Two Soap Bubbles in Vacuum',
      problem: 'Two soap bubbles of radii $r_1 = 3\\text{ cm}$ and $r_2 = 4\\text{ cm}$ coalesce isothermally in vacuum to form a single bubble. Find the radius $R$ of the resulting bubble.',
      approach: 'In vacuum ($P_{\\text{atm}} = 0$), conservation of air moles ($P_1V_1 + P_2V_2 = PV$) with $P = 4T/r$ reduces straight to the Pythagorean rule $R^2 = r_1^2 + r_2^2$.',
      steps: [
        'Excess pressure inside a soap bubble in vacuum equals total pressure: $P = \\frac{4T}{r}$.',
        'Isothermal mole conservation ($n_1 + n_2 = n$): $\\frac{4T}{r_1}\\cdot\\frac{4}{3}\\pi r_1^3 + \\frac{4T}{r_2}\\cdot\\frac{4}{3}\\pi r_2^3 = \\frac{4T}{R}\\cdot\\frac{4}{3}\\pi R^3$.',
        'Cancel common factors: $R^2 = r_1^2 + r_2^2 = 3^2 + 4^2 = 25 \\implies R = 5\\text{ cm}$.'
      ],
      answer: '$R = 5\\text{ cm}$',
      trap: 'Conserving volume ($R^3 = r_1^3 + r_2^3$, which holds only for incompressible liquid drops, NOT air-filled bubbles!).'
    }
  ],

  'phy-thermo': [
    {
      title: 'Heat Supplied in a Polytropic Process ($PV^x = \\text{const}$)',
      problem: '$2\\text{ moles}$ of a monoatomic ideal gas undergo the process $PV^2 = \\text{constant}$ as its temperature rises from $300\\text{ K}$ to $400\\text{ K}$. Find the heat $Q$ supplied to the gas.',
      approach: 'Use the universal polytropic molar heat capacity formula $C = C_V + \\frac{R}{1 - x}$ to bypass calculating $\\Delta U$ and $W$ separately.',
      steps: [
        'Identify $C_V = \\frac{3}{2}R$ (monoatomic) and polytropic exponent $x = 2$.',
        'Compute molar heat capacity: $C = C_V + \\frac{R}{1 - x} = \\frac{3}{2}R + \\frac{R}{1 - 2} = \\frac{3}{2}R - R = \\frac{R}{2}$.',
        'Heat supplied: $Q = nC\\Delta T = 2 \\cdot \\frac{R}{2} \\cdot (400 - 300) = 100R$.'
      ],
      answer: '$Q = 100R$',
      trap: 'Writing $C = C_V + \\frac{R}{x - 1}$ (flipped sign in denominator!), which gives $\\frac{5}{2}R$ instead of $\\frac{1}{2}R$.'
    },
    {
      title: 'Carnot Engine Efficiency After Sink Temperature Drop',
      problem: 'A Carnot engine has efficiency $1/6$. When the sink temperature is lowered by $62\\text{ K}$ (source unchanged), its efficiency doubles to $1/3$. Find the source and initial sink temperatures.',
      approach: 'Convert efficiencies to $T_2/T_1$ fractions and subtract — $T_2$ cancels in one line!',
      steps: [
        'Initially: $1 - \\frac{T_2}{T_1} = \\frac{1}{6} \\implies \\frac{T_2}{T_1} = \\frac{5}{6}$.',
        'After lowering sink: $1 - \\frac{T_2 - 62}{T_1} = \\frac{1}{3} \\implies \\frac{T_2 - 62}{T_1} = \\frac{2}{3} = \\frac{4}{6}$.',
        'Subtract the two equations: $\\frac{62}{T_1} = \\frac{5}{6} - \\frac{4}{6} = \\frac{1}{6} \\implies T_1 = 372\\text{ K}$ ($99^\\circ\\text{C}$) and $T_2 = \\frac{5}{6}(372) = 310\\text{ K}$ ($37^\\circ\\text{C}$).'
      ],
      answer: '$T_1 = 372\\text{ K}$ ($99^\\circ\\text{C}$), $T_2 = 310\\text{ K}$ ($37^\\circ\\text{C}$)',
      trap: 'Forgetting to convert Kelvin to Celsius when options are printed in $^\\circ\\text{C}$ ($372 - 273 = 99^\\circ\\text{C}$).'
    }
  ],

  'phy-shm': [
    {
      title: 'Phasor Circle Time Intervals ($0 \\to A/2$ vs $A/2 \\to A$)',
      problem: 'A particle executes SHM with amplitude $A$ and time period $T = 12\\text{ s}$. Find the minimum time taken to move from $x = 0$ to $x = +A/2$, and from $x = +A/2$ to $x = +A$.',
      approach: 'Map displacements onto a phasor circle ($x = A\\sin\\phi$) — time is simply $t = \\frac{\\Delta\\phi}{2\\pi}T$.',
      steps: [
        'At $x = 0$, $\\phi = 0$; at $x = A/2$, $\\sin\\phi = 1/2 \\implies \\phi = \\pi/6$; at $x = A$, $\\phi = \\pi/2$.',
        'For $0 \\to A/2$: $\\Delta\\phi_1 = \\frac{\\pi}{6} \\implies t_1 = \\frac{\\pi/6}{2\\pi}T = \\frac{T}{12} = 1\\text{ s}$.',
        'For $A/2 \\to A$: $\\Delta\\phi_2 = \\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3} \\implies t_2 = \\frac{\\pi/3}{2\\pi}T = \\frac{T}{6} = 2\\text{ s}$.'
      ],
      answer: '$t_1 = 1\\text{ s}$, $t_2 = 2\\text{ s}$ (ratio $1:2$)',
      trap: 'Assuming uniform speed and splitting $T/4$ equally into $1.5\\text{ s}$ each — particle is fastest near mean position and slowest near extremes!'
    },
    {
      title: 'Displacement for a Given Kinetic-to-Potential Energy Ratio',
      problem: 'In SHM of amplitude $A$, at what displacement $x$ from the mean position is the kinetic energy equal to $3$ times the potential energy?',
      approach: 'Express total energy $E = K + U$ in terms of $U \\propto x^2$ directly without invoking velocities.',
      steps: [
        'Given $K = 3U$, total energy is $E = K + U = 4U$.',
        'Since $E = \\frac{1}{2}kA^2$ and $U = \\frac{1}{2}kx^2$, we get $\\frac{1}{2}kA^2 = 4\\left(\\frac{1}{2}kx^2\\right)$.',
        'Solve: $x^2 = \\frac{A^2}{4} \\implies x = \\pm\\frac{A}{2}$.'
      ],
      answer: '$x = \\pm\\frac{A}{2}$',
      trap: 'Setting $K/U = 3$ as $x^2/(A^2-x^2) = 3$ (inverted ratio!), which yields $\\frac{\\sqrt{3}}{2}A$ instead of $\\frac{A}{2}$.'
    }
  ],

  'phy-electrostatics': [
    {
      title: 'Gauss’s Law Symmetry: Charge at the Corner of a Cube',
      problem: 'A point charge $q$ is placed at one corner of a cube of side $a$. Find the electric flux through (i) the entire cube and (ii) each face of the cube not touching the charge.',
      approach: 'Build a symmetric closed Gaussian super-cube of $8$ identical cubes surrounding the corner charge.',
      steps: [
        'By symmetry, $8$ identical cubes meet at a corner, enclosing $q$ at the center: $\\Phi_{\\text{cube}} = \\frac{q}{8\\varepsilon_0}$.',
        'For the $3$ faces touching the corner, $\\vec{E}$ lies in the plane of each face ($\\vec{E}\\perp\\vec{dA}$), so flux $= 0$.',
        'The remaining $3$ far faces are symmetric and share $\\Phi_{\\text{cube}}$ equally: $\\Phi_{\\text{face}} = \\frac{1}{3}\\cdot\\frac{q}{8\\varepsilon_0} = \\frac{q}{24\\varepsilon_0}$.'
      ],
      answer: '(i) $\\frac{q}{8\\varepsilon_0}$, (ii) $\\frac{q}{24\\varepsilon_0}$',
      trap: 'Dividing $\\Phi_{\\text{cube}}$ by all $6$ faces ($\\frac{q}{48\\varepsilon_0}$) — the $3$ adjacent faces carry ZERO flux!'
    },
    {
      title: 'Electric Field Vector from a 2D Potential Function',
      problem: 'The electrostatic potential in a region is $V(x,y) = 3x^2 - 4xy + 2y^2\\text{ V}$. Find the electric field vector $\\vec{E}$ at the point $(1\\text{ m}, 1\\text{ m})$.',
      approach: 'Apply the negative gradient $\\vec{E} = -\\frac{\\partial V}{\\partial x}\\hat{i} - \\frac{\\partial V}{\\partial y}\\hat{j}$, treating the other coordinate as constant during each partial derivative.',
      steps: [
        '$E_x = -\\frac{\\partial V}{\\partial x} = -(6x - 4y)$. At $(1,1)$: $E_x = -(6 - 4) = -2\\text{ V/m}$.',
        '$E_y = -\\frac{\\partial V}{\\partial y} = -(-4x + 4y)$. At $(1,1)$: $E_y = -(-4 + 4) = 0$.',
        'Combine components: $\\vec{E} = -2\\hat{i}\\text{ V/m}$.'
      ],
      answer: '$\\vec{E} = -2\\hat{i}\\text{ V/m}$',
      trap: 'Dropping the minus sign in $\\vec{E} = -\\nabla V$ — the field always points from HIGHER to LOWER potential.'
    }
  ],

  'phy-capacitors': [
    {
      title: 'Opposite-Polarity Capacitor Connection & Heat Dissipated',
      problem: 'A $2\\,\\mu\\text{F}$ capacitor charged to $100\\text{ V}$ is connected in parallel with opposite polarity to a $3\\,\\mu\\text{F}$ capacitor charged to $50\\text{ V}$. Find the common potential $V_c$ and heat lost $\\Delta H$.',
      approach: 'Opposite polarity means $Q_{\\text{net}} = |C_1V_1 - C_2V_2|$, while the voltage difference in the heat-loss formula ADDS: $(V_1 + V_2)^2$.',
      steps: [
        'Net charge: $Q_{\\text{net}} = |2(100) - 3(50)| = 50\\,\\mu\\text{C}$.',
        'Common potential: $V_c = \\frac{Q_{\\text{net}}}{C_1 + C_2} = \\frac{50}{2 + 3} = 10\\text{ V}$.',
        'Heat dissipated: $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 + V_2)^2 = \\frac{1}{2}\\cdot\\frac{6}{5}\\cdot(150)^2\\,\\mu\\text{J} = 13.5\\text{ mJ}$.'
      ],
      answer: '$V_c = 10\\text{ V}$, $\\Delta H = 13.5\\text{ mJ}$',
      trap: 'Using $(V_1 - V_2)^2$ in the heat-loss formula even for opposite-polarity plates — opposite polarity uses $(V_1 + V_2)^2$!'
    },
    {
      title: 'Split-Area vs Split-Distance Dielectric Insertion',
      problem: 'An air-filled parallel-plate capacitor ($C_0 = 10\\,\\mu\\text{F}$) has half its plate area filled with dielectric $K_1 = 2$ and the other half with $K_2 = 4$ (full plate separation). Find the new capacitance.',
      approach: 'Area split $\\implies$ PARALLEL combination (arithmetic mean $\\frac{K_1+K_2}{2}C_0$); distance split $\\implies$ SERIES combination (harmonic mean $\\frac{2K_1K_2}{K_1+K_2}C_0$).',
      steps: [
        'Each half has area $A/2$ and separation $d$, so air capacitance of each half is $C_0/2 = 5\\,\\mu\\text{F}$.',
        'With dielectrics: $C_1 = K_1(C_0/2) = 10\\,\\mu\\text{F}$ and $C_2 = K_2(C_0/2) = 20\\,\\mu\\text{F}$.',
        'Both share the same plates (same $\\Delta V \\implies$ parallel): $C_{\\text{eq}} = C_1 + C_2 = 30\\,\\mu\\text{F}$.'
      ],
      answer: '$C_{\\text{eq}} = 30\\,\\mu\\text{F}$',
      trap: 'Confusing area-split (parallel) with distance-split (series, which would give $26.7\\,\\mu\\text{F}$).'
    }
  ],

  'phy-current': [
    {
      title: 'Uniform Stretching of a Wire (Exact vs Small-Percentage Trap)',
      problem: 'A copper wire of resistance $10\\,\\Omega$ is stretched uniformly so that its length increases by $20\\%$. Find the new resistance and percentage increase.',
      approach: 'Constant volume ($AL = \\text{const}$) forces $R \\propto L^2$. Because $20\\%$ is NOT tiny ($> 5\\%$), use the exact square $(1.2)^2$, NEVER $2 \\times 20\\%$.',
      steps: [
        'Since volume $V = AL$ is constant, $R = \\rho\\frac{L}{A} = \\rho\\frac{L^2}{V} \\propto L^2$.',
        'New length $L\' = 1.2L \\implies R\' = (1.2)^2 R = 1.44 \\times 10 = 14.4\\,\\Omega$.',
        'Percentage increase $= \\frac{14.4 - 10}{10} \\times 100\\% = 44\\%$.'
      ],
      answer: '$R\' = 14.4\\,\\Omega$ ($44\\%$ increase)',
      trap: 'Using the calculus shortcut $\\frac{\\Delta R}{R} = 2\\frac{\\Delta L}{L} = 40\\%$ — valid ONLY for changes $\\le 5\\%$!'
    },
    {
      title: 'Parallel Non-Identical Cells & Maximum Power Transfer',
      problem: 'Two cells $(E_1 = 6\\text{ V}, r_1 = 2\\,\\Omega)$ and $(E_2 = 3\\text{ V}, r_2 = 1\\,\\Omega)$ are connected in parallel (positive to positive) across an external resistor $R$. Find the value of $R$ for maximum power dissipation and the maximum power $P_{\\max}$.',
      approach: 'Collapse the two cells into a single Thevenin equivalent $(E_{\\text{eq}}, r_{\\text{eq}})$, then apply $R = r_{\\text{eq}}$ and $P_{\\max} = E_{\\text{eq}}^2/(4r_{\\text{eq}})$.',
      steps: [
        '$E_{\\text{eq}} = \\frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2} = \\frac{6/2 + 3/1}{1/2 + 1/1} = \\frac{6}{3/2} = 4\\text{ V}$.',
        '$r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2} = \\frac{2 \\times 1}{2 + 1} = \\frac{2}{3}\\,\\Omega$.',
        'Max power occurs at $R = r_{\\text{eq}} = \\frac{2}{3}\\,\\Omega$: $P_{\\max} = \\frac{E_{\\text{eq}}^2}{4r_{\\text{eq}}} = \\frac{16}{4(2/3)} = 6\\text{ W}$.'
      ],
      answer: '$R = \\frac{2}{3}\\,\\Omega$, $P_{\\max} = 6\\text{ W}$',
      trap: 'Averaging the EMFs as $(6+3)/2 = 4.5\\text{ V}$ — parallel EMFs are weighted by $1/r_i$, NOT simple averages!'
    }
  ],

  'phy-magnetism': [
    {
      title: 'Cyclotron Radius Ratio: Proton vs $\\alpha$-Particle at Same KE',
      problem: 'A proton ($m, q$) and an $\\alpha$-particle ($4m, 2q$) enter a uniform magnetic field $\\vec{B}$ perpendicularly with the same kinetic energy $K$. Find the ratio of the radii of their circular paths $r_p : r_\\alpha$.',
      approach: 'Pick the right form of $r = \\frac{mv}{qB}$ matching what is held constant: $r = \\frac{\\sqrt{2mK}}{qB}$ for fixed $K$, or $r = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$ for fixed accelerating voltage $V$.',
      steps: [
        'For identical kinetic energy $K$ and field $B$: $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}$.',
        'Take ratio: $\\frac{r_p}{r_\\alpha} = \\frac{\\sqrt{m}/q}{\\sqrt{4m}/(2q)} = \\frac{1}{2/2} = 1$.',
        'Both trace circles of identical radius!'
      ],
      answer: '$r_p : r_\\alpha = 1 : 1$',
      trap: 'Using $r \\propto m/q$ (which holds only for same SPEED, giving $1:2$) or $r \\propto \\sqrt{m/q}$ (same VOLTAGE, giving $1:\\sqrt{2}$).'
    },
    {
      title: 'Converting a Galvanometer into an Ammeter (Shunt Formula)',
      problem: 'A galvanometer of coil resistance $G = 50\\,\\Omega$ gives full-scale deflection for $I_g = 2\\text{ mA}$. Find the shunt resistance $S$ needed to convert it into an ammeter reading up to $I = 1\\text{ A}$.',
      approach: 'The shunt carries bypass current $(I - I_g)$ in parallel with $G$, so equate potential drops: $I_g G = (I - I_g)S$.',
      steps: [
        'Write parallel voltage balance: $S = \\frac{I_g G}{I - I_g}$.',
        'Substitute in SI units ($I_g = 0.002\\text{ A}$): $S = \\frac{0.002 \\times 50}{1 - 0.002} = \\frac{0.1}{0.998}\\,\\Omega$.',
        'Evaluate: $S \\approx 0.1002\\,\\Omega \\approx 0.1\\,\\Omega$ connected in parallel.'
      ],
      answer: '$S \\approx 0.10\\,\\Omega$ (in parallel)',
      trap: 'Connecting the resistance in series (that converts to a voltmeter!) or dropping $I_g$ in integer-type questions when $I/I_g$ is small.'
    }
  ],

  'phy-emi': [
    {
      title: 'Motional EMF Across Segments of a Rotating Conducting Rod',
      problem: 'A conducting rod of length $L = 1\\text{ m}$ rotates at $\\omega = 20\\text{ rad/s}$ about one end in a perpendicular uniform magnetic field $B = 0.5\\text{ T}$. Find the induced EMF between (i) its two ends and (ii) its midpoint and outer end.',
      approach: 'Potential rises quadratically with distance from the pivot: $V(r) - V(0) = \\frac{1}{2}B\\omega r^2$. Subtracting endpoints gives any segment EMF immediately.',
      steps: [
        'End-to-end ($r = 0$ to $L$): $\\mathcal{E}_{0\\to L} = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}(0.5)(20)(1)^2 = 5\\text{ V}$.',
        'Midpoint ($L/2$) to outer end ($L$): $\\mathcal{E}_{L/2\\to L} = \\frac{1}{2}B\\omega\\left(L^2 - \\frac{L^2}{4}\\right) = \\frac{3}{4}\\left(\\frac{1}{2}B\\omega L^2\\right)$.',
        'Compute: $\\mathcal{E}_{L/2\\to L} = \\frac{3}{4}(5) = 3.75\\text{ V}$.'
      ],
      answer: '(i) $5\\text{ V}$, (ii) $3.75\\text{ V}$',
      trap: 'Halving the total EMF to $2.5\\text{ V}$ for the outer half — the outer half sweeps $3\\times$ more area per second than the inner half!'
    },
    {
      title: 'Total Induced Charge on Flipping a Coil by $180^\\circ$',
      problem: 'A $100$-turn circular coil of area $0.02\\text{ m}^2$ and resistance $10\\,\\Omega$ sits perpendicular to a uniform magnetic field $B = 0.5\\text{ T}$. It is flipped by $180^\\circ$ in $0.1\\text{ s}$. Find the total charge $q$ that flows through the coil.',
      approach: 'Total induced charge $q = \\frac{N|\\Delta\\Phi|}{R}$ is completely INDEPENDENT of how fast ($\\Delta t$) the coil is flipped.',
      steps: [
        'Initial flux $\\Phi_i = +BA$; after $180^\\circ$ flip, $\\Phi_f = -BA$, so $|\\Delta\\Phi| = 2BA$.',
        'Substitute into $q = \\frac{N|\\Delta\\Phi|}{R} = \\frac{100 \\times 2(0.5)(0.02)}{10}$.',
        'Simplify: $q = \\frac{2}{10} = 0.2\\text{ C}$ (note: $0.1\\text{ s}$ is a distractor!).'
      ],
      answer: '$q = 0.2\\text{ C}$',
      trap: 'Taking $|\\Delta\\Phi| = BA$ instead of $2BA$ for a $180^\\circ$ reversal, losing a factor of $2$.'
    }
  ],

  'phy-ac': [
    {
      title: 'Series LCR Impedance, Power Factor & Average Power',
      problem: 'A series LCR circuit with $R = 30\\,\\Omega$, $X_L = 80\\,\\Omega$, and $X_C = 40\\,\\Omega$ is driven by a $200\\text{ V}$ (rms) AC source. Find $I_{\\text{rms}}$, power factor $\\cos\\phi$, and average power $P$.',
      approach: 'Spotting the $30$-$40$-$50$ impedance triangle solves the whole problem mentally in 15 seconds.',
      steps: [
        'Net reactance $|X_L - X_C| = 40\\,\\Omega \\implies Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.',
        '$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{200}{50} = 4\\text{ A}$, and power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} = 0.6$.',
        'Average power (dissipated ONLY in $R$): $P = I_{\\text{rms}}^2 R = 4^2(30) = 480\\text{ W}$ (equivalently $V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi = 200\\times 4\\times 0.6 = 480\\text{ W}$).'
      ],
      answer: '$I_{\\text{rms}} = 4\\text{ A}$, $\\cos\\phi = 0.6$, $P = 480\\text{ W}$',
      trap: 'Computing $P = V_{\\text{rms}} I_{\\text{rms}} = 800\\text{ W}$ (apparent power) and forgetting the $\\cos\\phi$ power factor!'
    },
    {
      title: 'Extracting $\\vec{B}$ and $\\lambda$ from an EM Wave Equation',
      problem: 'The electric field of a plane EM wave in vacuum is $\\vec{E} = 60\\sin(1.5\\times 10^8 t - 0.5x)\\,\\hat{j}\\text{ V/m}$. Write the corresponding magnetic field $\\vec{B}$ and find the wavelength $\\lambda$.',
      approach: 'Use $B_0 = E_0/c$, $\\hat{E}\\times\\hat{B} = \\hat{c}$ (propagation direction), and $k = 2\\pi/\\lambda$.',
      steps: [
        'Phase $(\\omega t - kx)$ indicates propagation along $+\\hat{i}$. Check speed: $c = \\omega/k = 1.5\\times 10^8 / 0.5 = 3\\times 10^8\\text{ m/s}$.',
        'Direction: $\\hat{E}\\times\\hat{B} = \\hat{c} \\implies \\hat{j}\\times\\hat{B} = \\hat{i} \\implies \\hat{B} = +\\hat{k}$.',
        'Amplitude & wavelength: $B_0 = \\frac{60}{3\\times 10^8} = 2\\times 10^{-7}\\text{ T}$, $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{0.5} = 4\\pi\\text{ m}$.'
      ],
      answer: '$\\vec{B} = 2\\times 10^{-7}\\sin(1.5\\times 10^8 t - 0.5x)\\,\\hat{k}\\text{ T}$, $\\lambda = 4\\pi\\text{ m}$',
      trap: 'Getting the sign of $\\hat{B}$ reversed ($-\\hat{k}$) or forgetting that $\\vec{E}$ and $\\vec{B}$ are ALWAYS in phase (both $\\sin$, not $\\cos$).'
    }
  ],

  'phy-ray-optics': [
    {
      title: 'Lens Immersed in Water vs High-Index Liquid',
      problem: 'A glass convex lens ($\\mu_g = 1.5$) has focal length $f_a = +20\\text{ cm}$ in air. Find its focal length when immersed in (i) water ($\\mu_w = 4/3$) and (ii) carbon disulphide ($\\mu_l = 1.6$).',
      approach: 'Use the Lens Maker ratio $\\frac{f_l}{f_a} = \\frac{\\mu_g - 1}{(\\mu_g/\\mu_l) - 1}$ — geometry $(1/R_1 - 1/R_2)$ cancels cleanly.',
      steps: [
        'In water ($\\mu_w = 4/3$): $\\frac{f_w}{f_a} = \\frac{1.5 - 1}{(1.5 / (4/3)) - 1} = \\frac{0.5}{1.125 - 1} = 4 \\implies f_w = +80\\text{ cm}$.',
        'In $\\text{CS}_2$ ($\\mu_l = 1.6$): $\\frac{f_l}{f_a} = \\frac{0.5}{(1.5/1.6) - 1} = \\frac{0.5}{-1/16} = -8 \\implies f_l = -160\\text{ cm}$.',
        'Since $\\mu_l > \\mu_g$, the converging lens flips nature and acts as a diverging lens!'
      ],
      answer: '(i) $+80\\text{ cm}$ (converging), (ii) $-160\\text{ cm}$ (diverging)',
      trap: 'Memorizing "$f_w = 4f_a$" and applying it blindly when $\\mu_g \\neq 1.5$ or the liquid is not water!'
    },
    {
      title: 'Equilateral Prism at Minimum Deviation',
      problem: 'An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation of $\\delta_m = 60^\\circ$. Find the angle of incidence $i$ and refractive index $\\mu$ of the glass.',
      approach: 'At minimum deviation the ray passes symmetrically ($i = e$, $r_1 = r_2 = A/2$), giving direct closed forms for $i$ and $\\mu$.',
      steps: [
        'Angle of incidence: $i = \\frac{A + \\delta_m}{2} = \\frac{60^\\circ + 60^\\circ}{2} = 60^\\circ$.',
        'Prism formula: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)} = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ}$.',
        'Evaluate: $\\mu = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3} \\approx 1.732$.'
      ],
      answer: '$i = 60^\\circ$, $\\mu = \\sqrt{3}$',
      trap: 'Using the thin-prism approximation $\\delta = (\\mu - 1)A$ (which gives $\\mu = 2$) — valid ONLY when $A < 10^\\circ$!'
    }
  ],

  'phy-wave-optics': [
    {
      title: 'YDSE Intensity Ratio & Arbitrary Path Difference',
      problem: 'In a YDSE setup, two slits have intensities in the ratio $I_1 : I_2 = 9 : 1$ (with $I_2 = I_0$). Find (i) $I_{\\max} : I_{\\min}$ and (ii) resultant intensity where path difference is $\\Delta x = \\lambda/3$.',
      approach: 'Use $I_{\\max}/I_{\\min} = (\\sqrt{I_1}+\\sqrt{I_2})^2 / (\\sqrt{I_1}-\\sqrt{I_2})^2$, and for non-equal intensities use the general interference formula (NOT $4I_0\\cos^2(\\phi/2)$!).',
      steps: [
        '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{9} + \\sqrt{1}}{\\sqrt{9} - \\sqrt{1}}\\right)^2 = \\left(\\frac{4}{2}\\right)^2 = 4 : 1$.',
        'Phase difference: $\\phi = \\frac{2\\pi}{\\lambda}\\cdot\\frac{\\lambda}{3} = \\frac{2\\pi}{3} \\implies \\cos\\phi = -\\frac{1}{2}$.',
        '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 9I_0 + I_0 + 2(3I_0)\\left(-\\frac{1}{2}\\right) = 7I_0$.'
      ],
      answer: '(i) $4:1$, (ii) $7I_0$',
      trap: 'Treating slit intensity ratio as amplitude ratio ($a_1:a_2 = 9:1$ instead of $3:1$), or using $4I_0\\cos^2(\\phi/2)$ when $I_1 \\neq I_2$.'
    },
    {
      title: 'Malus’s Law with an Inserted Third Polaroid',
      problem: 'Unpolarized light of intensity $I_0$ falls on two crossed polaroids $P_1$ and $P_3$ ($90^\\circ$ apart). A third polaroid $P_2$ is inserted between them with its pass-axis at $45^\\circ$ to $P_1$. Find the emergent intensity.',
      approach: 'Apply the unpolarized halving rule ONCE at the first polaroid ($I_0 \\to I_0/2$), then apply $\\cos^2\\theta$ at each subsequent polaroid.',
      steps: [
        'After $P_1$ (unpolarized $\\to$ linearly polarized): $I_1 = \\frac{I_0}{2}$.',
        'After $P_2$ ($\\theta_1 = 45^\\circ$): $I_2 = I_1\\cos^2 45^\\circ = \\frac{I_0}{2}\\cdot\\frac{1}{2} = \\frac{I_0}{4}$.',
        'After $P_3$ ($\\theta_2 = 90^\\circ - 45^\\circ = 45^\\circ$): $I_3 = I_2\\cos^2 45^\\circ = \\frac{I_0}{4}\\cdot\\frac{1}{2} = \\frac{I_0}{8}$.'
      ],
      answer: '$I_3 = \\frac{I_0}{8}$',
      trap: 'Forgetting the initial $1/2$ factor for unpolarized light and reporting $I_0/4$!'
    }
  ],

  'phy-modern': [
    {
      title: 'Photoelectric Stopping Potential Using the $1240$ Shortcut',
      problem: 'Monochromatic light of wavelength $\\lambda = 310\\text{ nm}$ is incident on a metal of work function $\\phi_0 = 2.2\\text{ eV}$. Find the maximum kinetic energy of photoelectrons and the stopping potential $V_0$.',
      approach: 'Never plug $h = 6.626\\times 10^{-34}$ and $c = 3\\times 10^8$ individually — use $E(\\text{eV}) = \\frac{1240}{\\lambda(\\text{nm})}$ directly.',
      steps: [
        'Photon energy: $E = \\frac{1240}{310} = 4.0\\text{ eV}$.',
        'Einstein’s photoelectric equation: $K_{\\max} = E - \\phi_0 = 4.0 - 2.2 = 1.8\\text{ eV}$.',
        'Stopping potential (in Volts) equals $K_{\\max}$ (in eV): $V_0 = 1.8\\text{ V}$.'
      ],
      answer: '$K_{\\max} = 1.8\\text{ eV}$, $V_0 = 1.8\\text{ V}$',
      trap: 'Thinking doubling light intensity increases $V_0$ — intensity changes ONLY photocurrent, never $K_{\\max}$ or $V_0$!'
    },
    {
      title: 'Hydrogen Balmer Transition Energy & Spectral Line Count',
      problem: 'An electron in a sample of hydrogen atoms is excited to $n = 4$. Find (i) the energy of the photon emitted in the $n=4 \\to n=2$ transition and (ii) the maximum number of distinct spectral lines emitted as the sample returns to the ground state.',
      approach: 'Memorize the first 4 Bohr levels ($-13.6, -3.40, -1.51, -0.85\\text{ eV}$) and the combination formula $\\binom{n}{2} = \\frac{n(n-1)}{2}$.',
      steps: [
        'Photon energy: $\\Delta E = E_4 - E_2 = (-0.85) - (-3.40) = 2.55\\text{ eV}$ (Balmer visible line).',
        'Maximum distinct transitions from level $n = 4$ to $n = 1$ in a sample of atoms: $N = \\frac{n(n-1)}{2} = \\frac{4 \\times 3}{2} = 6$.',
        '(Note: A SINGLE atom from $n=4$ emits at most $n - 1 = 3$ photons in cascade!)'
      ],
      answer: '(i) $2.55\\text{ eV}$, (ii) $6$ spectral lines',
      trap: 'Confusing a SINGLE atom (max $n - 1 = 3$ photons) with a SAMPLE of atoms ($\\frac{n(n-1)}{2} = 6$ lines)!'
    }
  ],

  'phy-semiconductors': [
    {
      title: 'Zener Diode Voltage Regulator Current Split',
      problem: 'A Zener diode with breakdown voltage $V_Z = 6\\text{ V}$ is connected across a load $R_L = 2\\text{ k}\\Omega$ with a series resistor $R_s = 1\\text{ k}\\Omega$ and DC supply $V_{\\text{in}} = 15\\text{ V}$. Find the current through the Zener diode $I_Z$.',
      approach: 'First confirm Zener is in breakdown ($V_{\\text{open}} > V_Z$), then fix load voltage at $V_Z$ and apply KCL: $I_Z = I_s - I_L$.',
      steps: [
        'Breakdown check without Zener: $V_{\\text{open}} = 15\\times\\frac{2}{1+2} = 10\\text{ V} > 6\\text{ V}$ $\\implies$ Zener is ON.',
        'Series resistor current: $I_s = \\frac{V_{\\text{in}} - V_Z}{R_s} = \\frac{15 - 6}{1\\text{ k}\\Omega} = 9\\text{ mA}$.',
        'Load current $I_L = \\frac{V_Z}{R_L} = \\frac{6}{2\\text{ k}\\Omega} = 3\\text{ mA} \\implies I_Z = I_s - I_L = 9 - 3 = 6\\text{ mA}$.'
      ],
      answer: '$I_Z = 6\\text{ mA}$',
      trap: 'Skipping the open-circuit breakdown check! If $V_{\\text{open}} < V_Z$, the Zener is OFF and $I_Z = 0$.'
    },
    {
      title: 'Boolean Gate Equivalence via De Morgan’s Theorem',
      problem: 'Two inputs $A$ and $B$ each pass through individual NOT gates and then feed into a NAND gate. Identify the single logic gate equivalent to this combination.',
      approach: 'Write the Boolean expression and apply De Morgan’s law ($\\overline{X\\cdot Y} = \\bar{X} + \\bar{Y}$) instead of grinding through all rows blindly.',
      steps: [
        'Inputs entering the NAND gate are $\\bar{A}$ and $\\bar{B}$.',
        'Output of NAND gate: $Y = \\overline{\\bar{A} \\cdot \\bar{B}}$.',
        'Apply De Morgan’s law: $Y = \\overline{\\bar{A}} + \\overline{\\bar{B}} = A + B$, which is an **OR gate**.'
      ],
      answer: '**OR gate** ($Y = A + B$)',
      trap: 'Confusing bubbled-input NAND ($= \\text{OR}$) with bubbled-input NOR ($= \\text{AND}$).'
    }
  ],

  'phy-kinematics': [
    {
      title: 'Complementary Projectile Angles: Range, Height Ratio & Flight Time Product',
      problem: 'Two projectiles are fired from the same point with speed $u = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$) at launch angles $30^\\circ$ and $60^\\circ$ with the horizontal so that they land at the same range $R$. Find (i) their common range $R$, (ii) the ratio of their maximum heights $H_1 : H_2$, and (iii) the product of their times of flight $T_1 T_2$.',
      approach: 'For complementary angles ($\\theta_1 + \\theta_2 = 90^\\circ$), memorize the three instant identities: $R_1 = R_2$, $H_1/H_2 = \\tan^2\\theta_1$, and $T_1 T_2 = \\frac{2R}{g}$.',
      steps: [
        'Common range: $R = \\frac{u^2 \\sin(2\\theta)}{g} = \\frac{20^2 \\sin 60^\\circ}{10} = 40 \\cdot \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\text{ m}$.',
        'Maximum height ratio: $\\frac{H_1}{H_2} = \\frac{\\sin^2 30^\\circ}{\\sin^2 60^\\circ} = \\tan^2 30^\\circ = \\frac{1/4}{3/4} = 1 : 3$.',
        'Flight time product: $T_1 T_2 = \\left(\\frac{2u\\sin 30^\\circ}{g}\\right)\\left(\\frac{2u\\cos 30^\\circ}{g}\\right) = \\frac{2R}{g} = \\frac{2(20\\sqrt{3})}{10} = 4\\sqrt{3}\\text{ s}^2$.'
      ],
      answer: '(i) $20\\sqrt{3}\\text{ m}$, (ii) $1 : 3$, (iii) $4\\sqrt{3}\\text{ s}^2$',
      trap: 'Reporting $H_1 : H_2 = \\tan 30^\\circ = 1 : \\sqrt{3}$ (forgetting the SQUARE on $\\sin\\theta$ in $H = \\frac{u^2\\sin^2\\theta}{2g}$)!'
    },
    {
      title: 'River–Swimmer: Shortest Crossing Time vs Zero-Drift Shortest Path',
      problem: 'A river of width $d = 400\\text{ m}$ flows at $v_r = 3\\text{ m/s}$, and a swimmer can swim at $v_m = 5\\text{ m/s}$ in still water. Find (i) the minimum time to cross and the downstream drift, and (ii) the time taken to cross directly opposite (zero drift).',
      approach: 'Shortest TIME requires aiming strictly perpendicular to the bank ($v_\\perp = v_m$); shortest PATH (zero drift) requires aiming upstream at $\\sin\\theta = v_r/v_m$ so $v_\\perp = \\sqrt{v_m^2 - v_r^2}$.',
      steps: [
        'Minimum time (aim $\\perp$ to bank): $t_{\\min} = \\frac{d}{v_m} = \\frac{400}{5} = 80\\text{ s}$.',
        'Downstream drift during minimum time: $x = v_r \\cdot t_{\\min} = 3 \\times 80 = 240\\text{ m}$.',
        'Zero-drift crossing (possible since $v_m > v_r$): aim upstream at $\\sin\\theta = \\frac{3}{5}$ ($37^\\circ$), giving $v_\\perp = \\sqrt{5^2 - 3^2} = 4\\text{ m/s} \\implies t_{\\text{zero}} = \\frac{400}{4} = 100\\text{ s}$.'
      ],
      answer: '(i) $t_{\\min} = 80\\text{ s}$, drift $= 240\\text{ m}$; (ii) $t_{\\text{zero}} = 100\\text{ s}$',
      trap: 'Thinking shortest path also takes shortest time — cancelling river flow costs crossing speed ($4\\text{ m/s} < 5\\text{ m/s}$), so zero drift ALWAYS takes longer!'
    }
  ],

  'phy-nlm': [
    {
      title: 'Two-Block System: Maximum Force Without Relative Slipping',
      problem: 'A $2\\text{ kg}$ block rests on top of a $6\\text{ kg}$ block placed on a smooth horizontal floor. The coefficient of static friction between the two blocks is $\\mu_s = 0.4$ ($g = 10\\text{ m/s}^2$). Find the maximum horizontal force $F_{\\max}$ applied to the bottom $6\\text{ kg}$ block so both blocks move together without slipping.',
      approach: 'Isolate the UN-PULLED block (here the top $2\\text{ kg}$ block): static friction is the ONLY horizontal force accelerating it, which caps the common acceleration $a_{\\max}$.',
      steps: [
        'Maximum static friction between blocks: $f_{\\max} = \\mu_s m_1 g = 0.4 \\times 2 \\times 10 = 8\\text{ N}$.',
        'Top block ($m_1 = 2\\text{ kg}$) is driven solely by friction: $a_{\\max} = \\frac{f_{\\max}}{m_1} = \\mu_s g = 4\\text{ m/s}^2$.',
        'For the combined system moving together: $F_{\\max} = (m_1 + m_2) a_{\\max} = (2 + 6)(4) = 32\\text{ N}$.'
      ],
      answer: '$F_{\\max} = 32\\text{ N}$',
      trap: 'Applying the same formula when $F$ pulls the TOP block instead — then the bottom $6\\text{ kg}$ block caps $a_{\\max} = \\frac{f_{\\max}}{6} = \\frac{4}{3}\\text{ m/s}^2$, giving $F_{\\max} = \\frac{32}{3}\\text{ N}$!'
    },
    {
      title: 'Block on a Rough Incline: Self-Adjusting Static Friction Check',
      problem: 'A block of mass $m = 5\\text{ kg}$ is placed on a rough plane inclined at $30^\\circ$ to the horizontal with $\\mu_s = 0.8$ and $\\mu_k = 0.5$ ($g = 10\\text{ m/s}^2$). Find the friction force acting on the block and its acceleration.',
      approach: 'ALWAYS compare the driving force $mg\\sin\\theta$ against limiting friction $f_{s,\\max} = \\mu_s mg\\cos\\theta$ BEFORE assuming the block slides!',
      steps: [
        'Driving force down the incline: $F_{\\text{drive}} = mg\\sin 30^\\circ = 5(10)(0.5) = 25\\text{ N}$.',
        'Normal reaction $N = mg\\cos 30^\\circ = 25\\sqrt{3}\\text{ N} \\implies f_{s,\\max} = \\mu_s N = 0.8(25\\sqrt{3}) = 20\\sqrt{3}\\text{ N} \\approx 34.64\\text{ N}$.',
        'Since $F_{\\text{drive}} (25\\text{ N}) < f_{s,\\max} (34.64\\text{ N})$, the block remains at rest ($a = 0$), and self-adjusting static friction equals $f = 25\\text{ N}$ up the incline.'
      ],
      answer: '$f = 25\\text{ N}$ (up the incline), $a = 0$',
      trap: 'Reporting $f = \\mu_s N = 20\\sqrt{3}\\text{ N}$ or using $\\mu_k$ — static friction NEVER exceeds the force it opposes!'
    }
  ],

  'phy-wep': [
    {
      title: 'Vertical Circular Motion: Critical Speeds & String Tension',
      problem: 'A stone of mass $m = 0.5\\text{ kg}$ tied to a light string of length $L = 1\\text{ m}$ is whirled in a vertical circle ($g = 10\\text{ m/s}^2$). If it just completes the loop, find (i) its speeds at the lowest point $A$ and highest point $B$, and (ii) the string tension at the lowest point $A$.',
      approach: 'For a string to just loop, tension vanishes at the top ($T_B = 0$), fixing $v_B = \\sqrt{gL}$, $v_A = \\sqrt{5gL}$, and $T_A = 6mg$.',
      steps: [
        'At the highest point $B$ with $T_B = 0$: $mg = \\frac{mv_B^2}{L} \\implies v_B = \\sqrt{gL} = \\sqrt{10}\\text{ m/s}$.',
        'Energy conservation from $B$ to $A$ (drop $= 2L$): $v_A^2 = v_B^2 + 2g(2L) = 5gL \\implies v_A = \\sqrt{50} = 5\\sqrt{2}\\text{ m/s}$.',
        'At the lowest point $A$: $T_A - mg = \\frac{mv_A^2}{L} = 5mg \\implies T_A = 6mg = 6(0.5)(10) = 30\\text{ N}$.'
      ],
      answer: '(i) $v_A = 5\\sqrt{2}\\text{ m/s}$, $v_B = \\sqrt{10}\\text{ m/s}$; (ii) $T_A = 30\\text{ N}$',
      trap: 'Using $v_A = \\sqrt{4gL}$ — that minimum speed applies ONLY to a rigid massless ROD (where $v_B = 0$ is allowed), NOT a slackable string!'
    },
    {
      title: 'Work–Energy Theorem Across Gravity, Friction & Spring Compression',
      problem: 'A $2\\text{ kg}$ block slides from rest down a smooth curved ramp of height $h = 2.4\\text{ m}$ onto a horizontal track ($g = 10\\text{ m/s}^2$), crosses a $2\\text{ m}$ rough patch ($\\mu_k = 0.2$), and compresses a horizontal spring ($k = 500\\text{ N/m}$) on a smooth section. Find the maximum compression $x$ of the spring.',
      approach: 'Apply the single-step Work–Energy Theorem ($W_{\\text{all}} = \\Delta K = 0$) from release to momentary stop — no intermediate speeds needed!',
      steps: [
        'Work by gravity: $W_g = +mgh = 2(10)(2.4) = +48\\text{ J}$.',
        'Work by kinetic friction on rough patch: $W_f = -\\mu_k mg d = -0.2(2)(10)(2) = -8\\text{ J}$.',
        'Work by spring ($W_{\\text{sp}} = -\\frac{1}{2}kx^2$): $48 - 8 - \\frac{1}{2}(500)x^2 = 0 \\implies 250x^2 = 40 \\implies x^2 = 0.16 \\implies x = 0.4\\text{ m}$ ($40\\text{ cm}$).'
      ],
      answer: '$x = 0.4\\text{ m}$ ($40\\text{ cm}$)',
      trap: 'Equating $mgh - \\mu_k mg d = kx$ (force) instead of $\\frac{1}{2}kx^2$ (spring elastic potential energy), or forgetting the minus sign on friction work.'
    }
  ],

  'phy-com': [
    {
      title: 'Centre of Mass of a Cavity Disc (Negative Mass Trick)',
      problem: 'From a uniform circular disc of radius $R$, a smaller circular disc of radius $R/2$ is cut out such that its rim passes through the centre $O$ of the original disc. Find the shift of the centre of mass of the remaining lamina from $O$.',
      approach: 'Treat the cavity as a negative mass (proportional to area for a uniform lamina): $x_{\\text{cm}} = \\frac{A_1 x_1 - A_2 x_2}{A_1 - A_2}$.',
      steps: [
        'Full disc: area $A_1 = \\pi R^2$ centered at $x_1 = 0$. Removed disc: area $A_2 = \\pi(R/2)^2 = \\frac{1}{4}\\pi R^2$ centered at $x_2 = +R/2$.',
        'Apply cavity COM formula: $x_{\\text{cm}} = \\frac{\\pi R^2(0) - \\frac{1}{4}\\pi R^2(R/2)}{\\pi R^2 - \\frac{1}{4}\\pi R^2}$.',
        'Simplify: $x_{\\text{cm}} = \\frac{-R/8}{3/4} = -\\frac{R}{6}$ (i.e. $R/6$ away from the cavity).'
      ],
      answer: '$\\frac{R}{6}$ from $O$ (opposite to the cavity side)',
      trap: 'Using the sphere volume ratio $1/8$ (which gives $R/14$) instead of the 2D disc area ratio $1/4$ (which gives $R/6$)!'
    },
    {
      title: 'Head-On Partially Inelastic Collision ($e = 0.5$): Velocities & KE Loss',
      problem: 'A $2\\text{ kg}$ ball moving at $6\\text{ m/s}$ collides head-on with a stationary $4\\text{ kg}$ ball with coefficient of restitution $e = 0.5$. Find their post-collision velocities $v_1, v_2$ and the kinetic energy lost $\\Delta K$.',
      approach: 'Solve linear momentum conservation together with $v_2 - v_1 = e(u_1 - u_2)$, and verify $\\Delta K$ instantaneously using the reduced-mass formula $\\Delta K = \\frac{1}{2}\\mu u_{\\text{rel}}^2(1 - e^2)$.',
      steps: [
        'Momentum conservation: $2v_1 + 4v_2 = 2(6) + 0 \\implies v_1 + 2v_2 = 6$.',
        'Restitution equation: $v_2 - v_1 = 0.5(6 - 0) = 3$. Adding both equations: $3v_2 = 9 \\implies v_2 = 3\\text{ m/s}$ and $v_1 = 0\\text{ m/s}$.',
        'Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{8}{6} = \\frac{4}{3}\\text{ kg} \\implies \\Delta K = \\frac{1}{2}\\left(\\frac{4}{3}\\right)(6)^2(1 - 0.5^2) = 24(0.75) = 18\\text{ J}$.'
      ],
      answer: '$v_1 = 0\\text{ m/s}$, $v_2 = 3\\text{ m/s}$, $\\Delta K = 18\\text{ J}$',
      trap: 'Using $(1 - e)$ instead of $(1 - e^2)$ in the kinetic energy loss formula, or forgetting that momentum is conserved even in inelastic collisions!'
    }
  ],

  'phy-waves': [
    {
      title: 'Closed vs Open Organ Pipe Overtones Matching',
      problem: 'The fundamental frequency of a closed organ pipe of length $20\\text{ cm}$ equals the second overtone of an organ pipe open at both ends. Find the length of the open organ pipe (neglect end correction).',
      approach: 'Map "overtone" carefully to "harmonic": in an OPEN pipe, $k$-th overtone $= (k+1)$-th harmonic; in a CLOSED pipe, $k$-th overtone $= (2k+1)$-th harmonic.',
      steps: [
        'Fundamental frequency of closed pipe (length $L_c$): $f_c = \\frac{v}{4 L_c}$.',
        'Second overtone of open pipe $= 3\\text{rd}$ harmonic: $f_o = 3\\left(\\frac{v}{2 L_o}\\right) = \\frac{3v}{2 L_o}$.',
        'Equate $f_c = f_o$: $\\frac{v}{4 L_c} = \\frac{3v}{2 L_o} \\implies L_o = 6 L_c = 6(20\\text{ cm}) = 120\\text{ cm}$.'
      ],
      answer: '$L_o = 120\\text{ cm}$ ($1.2\\text{ m}$)',
      trap: 'Reading "second overtone" as "second harmonic" ($2v/2L_o$), which gives $80\\text{ cm}$ instead of $120\\text{ cm}$!'
    },
    {
      title: 'Beat Frequency Identification via Waxing a Tuning Fork',
      problem: 'Two tuning forks $A$ and $B$ sounded together produce $4\\text{ beats/s}$. Fork $B$ has frequency $256\\text{ Hz}$. When a small drop of wax is placed on fork $A$, the beat frequency increases to $6\\text{ beats/s}$. Find the original frequency of fork $A$.',
      approach: 'Remember the physical rule: **Waxing** loads mass $\\implies f \\downarrow$; **Filing** removes mass $\\implies f \\uparrow$. Test both candidates on a number line around $f_B = 256\\text{ Hz}$.',
      steps: [
        'Initially $|f_A - 256| = 4 \\implies f_A$ is either $260\\text{ Hz}$ or $252\\text{ Hz}$.',
        'Loading wax on $A$ lowers its frequency ($f\'_A < f_A$).',
        'If $f_A = 260\\text{ Hz}$, lowering it moves closer to $256\\text{ Hz}$ (beats decrease). If $f_A = 252\\text{ Hz}$, lowering it moves farther from $256\\text{ Hz}$ (beats increase to $6$). Hence $f_A = 252\\text{ Hz}$.'
      ],
      answer: '$f_A = 252\\text{ Hz}$',
      trap: 'Confusing waxing ($f \\downarrow$) with filing ($f \\uparrow$), or missing the rare case where heavy waxing drops $260\\text{ Hz}$ all the way below $256\\text{ Hz}$ to $250\\text{ Hz}$ (only possible if NOT "a small drop")!'
    }
  ],

  'phy-experimental': [
    {
      title: 'Vernier Callipers Reading with Negative Zero Error',
      problem: 'In a Vernier callipers, $1\\text{ MSD} = 1\\text{ mm}$ and $10\\text{ VSD} = 9\\text{ MSD}$. With jaws closed, the Vernier zero lies to the LEFT of the main scale zero and the $6\\text{th}$ Vernier division coincides with a main scale mark. While measuring a cylinder, MSR $= 2.4\\text{ cm}$ and the $4\\text{th}$ VSD coincides. Find the true diameter.',
      approach: 'Always compute $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$, use $-(N - n)\\times\\text{LC}$ for NEGATIVE zero error, and subtract $\\text{ZE}$ with sign from the observed reading.',
      steps: [
        'Least count: $\\text{LC} = 1\\text{ mm} - \\frac{9}{10}\\text{ mm} = 0.1\\text{ mm} = 0.01\\text{ cm}$.',
        'Negative zero error (count backward from $N = 10$): $\\text{ZE} = -(10 - 6)\\times 0.01\\text{ cm} = -0.04\\text{ cm}$.',
        'Observed reading $= 2.4 + 4(0.01) = 2.44\\text{ cm} \\implies \\text{True Reading} = 2.44 - (-0.04) = 2.48\\text{ cm}$.'
      ],
      answer: '$2.48\\text{ cm}$',
      trap: 'Writing negative zero error as $-6 \\times \\text{LC} = -0.06\\text{ cm}$ instead of $-(10 - 6)\\times\\text{LC} = -0.04\\text{ cm}$ — the #1 Practical Physics trap in JEE Main!'
    },
    {
      title: 'Screw Gauge Pitch, Least Count & Positive Zero Error',
      problem: 'A screw gauge advances by $2\\text{ mm}$ in $4$ full rotations, and its circular scale has $50$ divisions. With jaws closed, the $3\\text{rd}$ circular scale division lies on the reference line (positive zero error). Measuring a wire gives PSR $= 1.5\\text{ mm}$ and CSR $= 28$. Find the wire’s true diameter.',
      approach: 'Extract Pitch $= \\frac{\\text{distance}}{\\text{rotations}}$, then $\\text{LC} = \\frac{\\text{Pitch}}{N}$, and apply $\\text{True} = \\text{PSR} + (\\text{CSR})\\text{LC} - \\text{ZE}$.',
      steps: [
        'Pitch $= \\frac{2\\text{ mm}}{4} = 0.5\\text{ mm}$, so $\\text{LC} = \\frac{0.5\\text{ mm}}{50} = 0.01\\text{ mm}$.',
        'Positive zero error: $\\text{ZE} = +3 \\times 0.01\\text{ mm} = +0.03\\text{ mm}$.',
        'Observed reading $= 1.5 + 28(0.01) = 1.78\\text{ mm} \\implies \\text{True diameter} = 1.78 - 0.03 = 1.75\\text{ mm}$.'
      ],
      answer: '$1.75\\text{ mm}$',
      trap: 'Adding positive zero error instead of subtracting it — ALWAYS remember: True Reading $= \\text{Observed} - (\\text{Zero Error with sign})$!'
    }
  ],

  // =========================================================================
  // CHEMISTRY (20 Chapters: 100% Complete Syllabus Coverage)
  // =========================================================================

  'chem-atomic': [
    {
      title: 'Quantum Number Electron Capacity & Orbital Node Counting',
      problem: 'Find (i) the maximum number of electrons in an atom with $n = 4$ and $m_s = -\\frac{1}{2}$, and (ii) the radial and angular nodes of a $4d$ orbital.',
      approach: 'Use $n^2$ orbitals per shell (one spin-down $e^-$ per orbital) and exact node rules: radial $= n - l - 1$, angular $= l$.',
      steps: [
        'Shell $n = 4$ contains $n^2 = 16$ orbitals ($4s, 4p, 4d, 4f$). Each orbital holds exactly one electron with $m_s = -1/2 \\implies 16$ electrons.',
        'For $4d$: $n = 4, l = 2$. Radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$.',
        'Angular (planar/conical) nodes $= l = 2$ (total nodes $= n - 1 = 3$).'
      ],
      answer: '(i) $16$ electrons; (ii) $1$ radial node, $2$ angular nodes',
      trap: 'Answering $2n^2 = 32$ for part (i) — fixing $m_s = -1/2$ cuts the shell capacity in HALF!'
    },
    {
      title: 'Bohr Ionization Energy & Radius Scaling for $\\text{He}^+$ and $\\text{Li}^{2+}$',
      problem: 'Given ground-state energy of H is $-13.6\\text{ eV}$ and first Bohr radius is $a_0$, find (i) the ionization energy of $\\text{He}^+$ from its $n=2$ state and (ii) the radius of the $3\\text{rd}$ Bohr orbit of $\\text{Li}^{2+}$.',
      approach: 'Plug $Z$ and $n$ cleanly into $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$ and $r_n = a_0\\frac{n^2}{Z}$.',
      steps: [
        'For $\\text{He}^+$ ($Z = 2, n = 2$): $E_2 = -13.6\\frac{2^2}{2^2} = -13.6\\text{ eV}$.',
        'Ionization energy from $n = 2$: $\\text{IE} = E_\\infty - E_2 = 0 - (-13.6) = +13.6\\text{ eV}$.',
        'For $\\text{Li}^{2+}$ ($Z = 3, n = 3$): $r_3 = a_0\\frac{3^2}{3} = 3a_0$.'
      ],
      answer: '(i) $13.6\\text{ eV}$, (ii) $3a_0$',
      trap: 'Computing $\\text{IE}$ of $\\text{He}^+$ from ground state ($54.4\\text{ eV}$) instead of reading "from its $n=2$ state"!'
    }
  ],

  'chem-thermo': [
    {
      title: 'Computing $\\Delta H - \\Delta U$ for Combustion of Liquid Benzene',
      problem: 'For the complete combustion of $1\\text{ mol}$ of liquid benzene at $300\\text{ K}$: $\\text{C}_6\\text{H}_6(l) + \\frac{15}{2}\\text{O}_2(g) \\to 6\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$, calculate $\\Delta H - \\Delta U$ in $\\text{kJ/mol}$ ($R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1}$).',
      approach: 'Count ONLY gaseous stoichiometric moles in $\\Delta n_g$, and watch the $\\text{J} \\to \\text{kJ}$ factor of $10^{-3}$.',
      steps: [
        'Identify physical states: $\\text{C}_6\\text{H}_6(l)$ and $\\text{H}_2\\text{O}(l)$ are liquids (ignored in $\\Delta n_g$).',
        '$\\Delta n_g = n_p(\\text{gas}) - n_r(\\text{gas}) = 6 - \\frac{15}{2} = -1.5$.',
        '$\\Delta H - \\Delta U = \\Delta n_g RT = (-1.5)(8.3)(300)\\text{ J} = -3735\\text{ J} = -3.735\\text{ kJ/mol}$.'
      ],
      answer: '$-3.735\\text{ kJ/mol}$',
      trap: 'Treating $\\text{H}_2\\text{O}$ as a gas at $300\\text{ K}$ ($\\Delta n_g = +1.5$), which flips the sign completely!'
    },
    {
      title: 'Spontaneity Crossover Temperature ($\\Delta G = \\Delta H - T\\Delta S$)',
      problem: 'A reaction has $\\Delta H^\\circ = +40\\text{ kJ/mol}$ and $\\Delta S^\\circ = +100\\text{ J mol}^{-1}\\text{K}^{-1}$. Above what temperature does the reaction become spontaneous?',
      approach: 'Set $\\Delta G^\\circ = 0$ to get crossover $T_{\\text{eq}} = \\Delta H^\\circ / \\Delta S^\\circ$ after converting BOTH to Joules.',
      steps: [
        'Convert $\\Delta H^\\circ = +40,000\\text{ J/mol}$ so units match $\\Delta S^\\circ = +100\\text{ J mol}^{-1}\\text{K}^{-1}$.',
        'Spontaneity requires $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ < 0$.',
        '$T > \\frac{40,000}{100} = 400\\text{ K}$ (endothermic + entropy-increasing $\\implies$ spontaneous at high $T$).'
      ],
      answer: '$T > 400\\text{ K}$ ($127^\\circ\\text{C}$)',
      trap: 'Forgetting the $10^3$ unit conversion between $\\text{kJ}$ and $\\text{J}$, giving $0.4\\text{ K}$!'
    }
  ],

  'chem-equilibrium': [
    {
      title: 'Buffer pH After Partial Neutralization (Millimole Table)',
      problem: 'Calculate the pH of the solution formed by mixing $100\\text{ mL}$ of $0.2\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($pK_a = 4.74$) with $100\\text{ mL}$ of $0.1\\text{ M}$ $\\text{NaOH}$.',
      approach: 'Work in millimoles ($M \\times V_{\\text{mL}}$) — total volume cancels inside the Henderson–Hasselbalch ratio!',
      steps: [
        'Initial millimoles: $\\text{CH}_3\\text{COOH} = 100 \\times 0.2 = 20\\text{ mmol}$; $\\text{NaOH} = 100 \\times 0.1 = 10\\text{ mmol}$.',
        'After neutralization ($\\text{NaOH}$ is limiting): acid left $= 10\\text{ mmol}$, salt ($\\text{CH}_3\\text{COONa}$) formed $= 10\\text{ mmol}$.',
        'Henderson–Hasselbalch: $\\text{pH} = pK_a + \\log\\frac{10}{10} = 4.74 + 0 = 4.74$ (half-equivalence buffer!).'
      ],
      answer: '$\\text{pH} = 4.74$',
      trap: 'Plugging the initial $0.1\\text{ M}$ $\\text{NaOH}$ directly as $[\\text{Salt}]$ without subtracting it from $[\\text{Acid}]$!'
    },
    {
      title: 'Common Ion Effect on Solubility of $\\text{AgCl}$',
      problem: 'Given $K_{sp}(\\text{AgCl}) = 1.8 \\times 10^{-10}$, find the molar solubility $s$ of $\\text{AgCl}$ in $0.1\\text{ M}$ aqueous $\\text{NaCl}$ solution.',
      approach: 'The strong electrolyte supplies the common ion ($[\\text{Cl}^-] = 0.1 + s \\approx 0.1\\text{ M}$), crushing solubility by orders of magnitude.',
      steps: [
        'Dissociation: $\\text{AgCl}(s) \\rightleftharpoons \\text{Ag}^+(s) + \\text{Cl}^-(s + 0.1)$.',
        'Since $s \\ll 0.1$, approximate $[\\text{Cl}^-] \\approx 0.1\\text{ M}$.',
        '$K_{sp} = s(0.1) = 1.8 \\times 10^{-10} \\implies s = 1.8 \\times 10^{-9}\\text{ mol L}^{-1}$.'
      ],
      answer: '$s = 1.8 \\times 10^{-9}\\text{ M}$',
      trap: 'Using $s = \\sqrt{K_{sp}} = 1.34 \\times 10^{-5}\\text{ M}$ (pure water solubility) and ignoring the common $\\text{Cl}^-$ ion!'
    }
  ],

  'chem-solutions': [
    {
      title: 'Freezing Point Depression with Partial Complex Dissociation',
      problem: 'Calculate the freezing point depression $\\Delta T_f$ of a $0.1\\text{ m}$ aqueous solution of $\\text{K}_4[\\text{Fe(CN)}_6]$ that is $50\\%$ dissociated ($K_f = 1.86\\text{ K kg mol}^{-1}$).',
      approach: 'Count total ions carefully ($\\text{K}_4[\\text{Fe(CN)}_6]$ breaks into $5$ ions, NOT $11$ — the complex bracket stays intact!), then compute $i = 1 + (n-1)\\alpha$.',
      steps: [
        '$\\text{K}_4[\\text{Fe(CN)}_6] \\rightleftharpoons 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-} \\implies n = 5$ ions.',
        'van’t Hoff factor: $i = 1 + (5 - 1)(0.5) = 3$.',
        '$\\Delta T_f = i K_f m = 3 \\times 1.86 \\times 0.1 = 0.558\\text{ K}$.'
      ],
      answer: '$\\Delta T_f = 0.558\\text{ K}$ ($T_f = -0.558^\\circ\\text{C}$)',
      trap: 'Forgetting the van’t Hoff factor $i$ altogether, or dissociating the $\\text{CN}^-$ ligands inside the coordination sphere!'
    },
    {
      title: 'Raoult’s Law: Vapour-Phase vs Liquid-Phase Composition',
      problem: 'An ideal liquid mixture of $A$ ($P_A^\\circ = 100\\text{ torr}$) and $B$ ($P_B^\\circ = 200\\text{ torr}$) contains equal moles of $A$ and $B$. Find the total vapour pressure $P_T$ and the mole fraction of $A$ in the vapour phase ($y_A$).',
      approach: 'Find partial pressures via Raoult’s law ($P_A = x_A P_A^\\circ$), then divide by $P_T$ via Dalton’s law ($y_A = P_A/P_T$).',
      steps: [
        'Equimolar liquid $\\implies x_A = x_B = 0.5$.',
        'Partial pressures: $P_A = 0.5(100) = 50\\text{ torr}$, $P_B = 0.5(200) = 100\\text{ torr} \\implies P_T = 150\\text{ torr}$.',
        'Vapour mole fraction: $y_A = \\frac{P_A}{P_T} = \\frac{50}{150} = \\frac{1}{3} \\approx 0.333$ (vapour is richer in more volatile $B$!).'
      ],
      answer: '$P_T = 150\\text{ torr}$, $y_A = 1/3$',
      trap: 'Confusing liquid mole fraction $x_A$ with vapour mole fraction $y_A$ — the vapour is ALWAYS enriched in the higher-$P^\\circ$ component.'
    }
  ],

  'chem-electro': [
    {
      title: 'Nernst Equation for a Daniell Cell at $298\\text{ K}$',
      problem: 'Calculate $E_{\\text{cell}}$ at $298\\text{ K}$ for $\\text{Zn}(s) \\mid \\text{Zn}^{2+}(0.1\\text{ M}) \\parallel \\text{Cu}^{2+}(0.01\\text{ M}) \\mid \\text{Cu}(s)$, given $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$.',
      approach: 'Write the balanced net reaction to fix $n$ and $Q = \\frac{[\\text{Anode ion}]}{[\\text{Cathode ion}]}$, then plug into $E = E^\\circ - \\frac{0.059}{n}\\log Q$.',
      steps: [
        'Net cell reaction: $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$, so $n = 2$.',
        'Reaction quotient: $Q = \\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = \\frac{0.1}{0.01} = 10$.',
        '$E_{\\text{cell}} = 1.10 - \\frac{0.059}{2}\\log(10) = 1.10 - 0.0295 = 1.0705\\text{ V} \\approx 1.07\\text{ V}$.'
      ],
      answer: '$E_{\\text{cell}} \\approx 1.07\\text{ V}$',
      trap: 'Flipping $Q$ to $[\\text{Cu}^{2+}]/[\\text{Zn}^{2+}]$ (adding $0.0295$ instead of subtracting it!).'
    },
    {
      title: 'Faraday’s Law: Charge in Faradays & Mass Deposited',
      problem: 'Find (i) the charge in Faradays required to reduce $1\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ to $\\text{Cr}^{3+}$ in acidic medium, and (ii) the mass of $\\text{Cu}$ ($\\text{At. wt} = 63.5$) deposited by $2\\text{ F}$ from $\\text{CuSO}_4(aq)$.',
      approach: 'Charge in Faradays for $1\\text{ mol}$ of substance is simply its $n$-factor (electrons transferred per formula unit)!',
      steps: [
        'Balanced half-reaction: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$.',
        'Each Cr drops from $+6$ to $+3$ ($3e^-$), and there are $2$ Cr atoms $\\implies 6\\text{ F}$ required.',
        'For $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$: $2\\text{ F}$ deposits $1\\text{ mol} = 63.5\\text{ g}$ of Cu.'
      ],
      answer: '(i) $6\\text{ F}$, (ii) $63.5\\text{ g}$',
      trap: 'Answering $3\\text{ F}$ for dichromate by forgetting there are TWO chromium atoms in $\\text{Cr}_2\\text{O}_7^{2-}$!'
    }
  ],

  'chem-kinetics': [
    {
      title: 'First-Order Half-Life Powers ($87.5\\%$ and $99.9\\%$ Shortcut)',
      problem: 'A first-order reaction is $50\\%$ complete in $20\\text{ min}$. Find the time required for (i) $87.5\\%$ completion and (ii) $99.9\\%$ completion.',
      approach: 'Skip $\\log$ arithmetic whenever remaining fraction is $(1/2)^n$ ($87.5\\%$ done $= 1/8$ left $= 3\\,t_{1/2}$), and memorize $t_{99.9\\%} \\approx 10\\,t_{1/2}$!',
      steps: [
        '$87.5\\%$ complete leaves $12.5\\% = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3$ of reactant $\\implies t_{87.5\\%} = 3\\,t_{1/2} = 3(20) = 60\\text{ min}$.',
        'For $99.9\\%$ completion, $\\frac{[A]_0}{[A]_t} = 1000$: $\\frac{t_{99.9\\%}}{t_{50\\%}} = \\frac{\\log 1000}{\\log 2} = \\frac{3}{0.301} \\approx 10$.',
        'Thus $t_{99.9\\%} \\approx 10 \\times 20 = 200\\text{ min}$.'
      ],
      answer: '(i) $60\\text{ min}$, (ii) $200\\text{ min}$',
      trap: 'Plugging $87.5\\%$ as $[A]_t$ instead of the REMAINING concentration ($12.5\\%$) in $\\log([A]_0/[A]_t)$!'
    },
    {
      title: 'Arrhenius Activation Energy from Rate Doubling',
      problem: 'The rate constant of a reaction doubles when temperature increases from $300\\text{ K}$ to $310\\text{ K}$. Calculate the activation energy $E_a$ in $\\text{kJ/mol}$ ($\\ln 2 = 0.693$, $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$).',
      approach: 'Use the two-temperature Arrhenius form $\\ln(k_2/k_1) = \\frac{E_a}{R}\\cdot\\frac{T_2 - T_1}{T_1 T_2}$ and keep $\\text{J} \\to \\text{kJ}$ clean.',
      steps: [
        'Substitute $k_2/k_1 = 2$, $T_1 = 300\\text{ K}$, $T_2 = 310\\text{ K}$: $0.693 = \\frac{E_a}{8.314}\\cdot\\frac{10}{300 \\times 310}$.',
        'Isolate $E_a$: $E_a = 0.693 \\times 8.314 \\times 9300\\text{ J/mol} \\approx 53,583\\text{ J/mol}$.',
        'Convert to $\\text{kJ/mol}$: $E_a \\approx 53.6\\text{ kJ/mol}$.'
      ],
      answer: '$E_a \\approx 53.6\\text{ kJ/mol}$',
      trap: 'Forgetting the $2.303$ factor when using $\\log_{10}$ instead of $\\ln$ — or using $^\\circ\\text{C}$ in $T_1 T_2$!'
    }
  ],

  'chem-bonding': [
    {
      title: 'MOT Bond Order, Bond Length & Magnetism of Oxygen Species',
      problem: 'Arrange $\\text{O}_2, \\text{O}_2^+, \\text{O}_2^-,$ and $\\text{O}_2^{2-}$ in increasing order of $\\text{O}-\\text{O}$ bond length and identify the diamagnetic species.',
      approach: 'Use the $14e^- \\to \\text{BO} = 3.0$ anchor: every $e^-$ added or removed from $14$ drops BO by $0.5$. Higher BO $\\implies$ shorter bond!',
      steps: [
        'Total electrons & Bond Order: $\\text{O}_2^+$ ($15e^-$, BO $2.5$), $\\text{O}_2$ ($16e^-$, BO $2.0$), $\\text{O}_2^-$ ($17e^-$, BO $1.5$), $\\text{O}_2^{2-}$ ($18e^-$, BO $1.0$).',
        'Since bond length $\\propto 1/\\text{BO}$, increasing bond length order is $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.',
        'In $\\text{O}_2^{2-}$ ($18e^-$), both $\\pi^*_{2p}$ orbitals are completely paired ($\\pi^{*2}_{2p_x}\\pi^{*2}_{2p_y}$) $\\implies$ ONLY $\\text{O}_2^{2-}$ is diamagnetic.'
      ],
      answer: 'Bond length: $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$; Diamagnetic: $\\text{O}_2^{2-}$',
      trap: 'Thinking $\\text{O}_2$ ($16e^-$, even count!) is diamagnetic — its two $\\pi^*$ electrons stay UNPAIRED by Hund’s rule!'
    },
    {
      title: 'VSEPR Hybridization & Lone Pair Geometry ($\\text{XeF}_4$ & $\\text{ClF}_3$)',
      problem: 'Determine the hybridization, number of lone pairs on the central atom, and exact molecular shape of $\\text{XeF}_4$ and $\\text{ClF}_3$.',
      approach: 'Use the steric number shortcut $H = \\frac{1}{2}(V + M - C + A)$ where $V$ = valence $e^-$, $M$ = monovalent atoms.',
      steps: [
        '$\\text{XeF}_4$: $H = \\frac{1}{2}(8 + 4) = 6$ ($sp^3d^2$). With $4$ bond pairs $\\implies 2$ lone pairs (trans axial) $\\implies$ **Square planar**.',
        '$\\text{ClF}_3$: $H = \\frac{1}{2}(7 + 3) = 5$ ($sp^3d$). With $3$ bond pairs $\\implies 2$ lone pairs (both equatorial to minimize $90^\\circ$ lp-bp repulsion!) $\\implies$ **Bent T-shaped**.',
        'Check dipole moments: $\\text{XeF}_4$ has $\\mu = 0$ (symmetric), while $\\text{ClF}_3$ has $\\mu \\neq 0$.'
      ],
      answer: '$\\text{XeF}_4$: $sp^3d^2$, $2\\text{ lp}$, Square planar; $\\text{ClF}_3$: $sp^3d$, $2\\text{ lp}$, Bent T-shaped',
      trap: 'Placing lone pairs at AXIAL positions in $sp^3d$ (trigonal bipyramidal) — lone pairs ALWAYS occupy EQUATORIAL positions in $sp^3d$!'
    }
  ],

  'chem-dfblock': [
    {
      title: 'Spin-Only Magnetic Moment of $\\text{Mn}^{2+}$ and $\\text{Cr}^{3+}$',
      problem: 'Calculate the spin-only magnetic moment $\\mu$ (in Bohr Magnetons) of $\\text{Mn}^{2+}$ ($Z = 25$) and $\\text{Cr}^{3+}$ ($Z = 24$).',
      approach: 'ALWAYS remove $4s$ electrons BEFORE $3d$ electrons, then use the shortcut: for $n$ unpaired $e^-$, $\\mu = \\sqrt{n(n+2)} \\approx n.9$ BM!',
      steps: [
        '$\\text{Mn}$ ($[\\text{Ar}]3d^5 4s^2$) $\\to \\text{Mn}^{2+}$ ($[\\text{Ar}]3d^5$): $n = 5$ unpaired $e^- \\implies \\mu = \\sqrt{5(7)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.',
        '$\\text{Cr}$ ($[\\text{Ar}]3d^5 4s^1$, half-filled exception!) $\\to \\text{Cr}^{3+}$ ($[\\text{Ar}]3d^3$): $n = 3$ unpaired $e^-$.',
        '$\\mu(\\text{Cr}^{3+}) = \\sqrt{3(5)} = \\sqrt{15} \\approx 3.87\\text{ BM}$.'
      ],
      answer: '$\\text{Mn}^{2+}$: $5.92\\text{ BM}$; $\\text{Cr}^{3+}$: $3.87\\text{ BM}$',
      trap: 'Removing $3d$ electrons before $4s$ ($[\\text{Ar}]3d^3 4s^2$ for $\\text{Mn}^{2+}$) — $4s$ is ALWAYS ionized first in $3d$ transition metals!'
    },
    {
      title: 'Acidic $\\text{KMnO}_4$ Titration Against Ferrous Oxalate ($\\text{FeC}_2\\text{O}_4$)',
      problem: 'How many moles of ferrous oxalate ($\\text{FeC}_2\\text{O}_4$) are completely oxidized by $1\\text{ mol}$ of $\\text{KMnO}_4$ in acidic medium?',
      approach: 'Use the Law of Equivalents ($n_1 \\times n_f1 = n_2 \\times n_f2$). Remember BOTH $\\text{Fe}^{2+}$ and $\\text{C}_2\\text{O}_4^{2-}$ get oxidized!',
      steps: [
        'In acidic medium, $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ ($+7 \\to +2$), so $n$-factor of $\\text{KMnO}_4 = 5$.',
        'In $\\text{FeC}_2\\text{O}_4$: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1e^-$) AND $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ ($2e^-$) $\\implies$ total $n$-factor $= 1 + 2 = 3$.',
        'Equate equivalents: $n_{\\text{ox}} \\times 3 = 1 \\times 5 \\implies n_{\\text{ox}} = \\frac{5}{3}\\text{ mol}$.'
      ],
      answer: '$\\frac{5}{3}\\text{ mol}$',
      trap: 'Counting only the oxalate ($n_f = 2$, giving $2.5\\text{ mol}$) or only $\\text{Fe}^{2+}$ ($n_f = 1$) — BOTH parts of $\\text{FeC}_2\\text{O}_4$ are oxidized!'
    }
  ],

  'chem-coordination': [
    {
      title: 'CFSE & Unpaired Electrons: Strong-Field vs Weak-Field $d^5$',
      problem: 'Calculate the crystal field stabilization energy (CFSE) in terms of $\\Delta_o$ and pairing energy $P$, and the number of unpaired electrons for $[\\text{Fe(CN)}_6]^{3-}$ and $[\\text{FeF}_6]^{3-}$.',
      approach: 'Both contain $\\text{Fe}^{3+}$ ($3d^5$). Apply $\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + (\\text{extra pairs})P$.',
      steps: [
        '$[\\text{Fe(CN)}_6]^{3-}$: $\\text{CN}^-$ is strong field (low spin) $\\implies t_{2g}^5 e_g^0$, $n = 1$ unpaired $e^-$.',
        '$\\text{CFSE} = 5(-0.4\\Delta_o) + 2P = -2.0\\Delta_o + 2P$ (2 extra electron pairs formed compared to free $d^5$).',
        '$[\\text{FeF}_6]^{3-}$: $\\text{F}^-$ is weak field (high spin) $\\implies t_{2g}^3 e_g^2$, $n = 5$ unpaired $e^-$, $\\text{CFSE} = 3(-0.4) + 2(+0.6) = 0\\,\\Delta_o$.'
      ],
      answer: '$[\\text{Fe(CN)}_6]^{3-}$: $-2.0\\Delta_o + 2P$ ($1\\,e^-$); $[\\text{FeF}_6]^{3-}$: $0$ ($5\\,e^-$)',
      trap: 'Forgetting the $+2P$ pairing-energy term in low-spin $d^5$ when options explicitly include $P$!'
    },
    {
      title: 'Counting Total Stereoisomers of Octahedral Complexes',
      problem: 'Find the total number of stereoisomers (geometrical + optical) of $[\\text{Co(en)}_2\\text{Cl}_2]^+$ and $[\\text{Co(NH}_3)_3\\text{Cl}_3]$.',
      approach: 'List geometrical isomers first, then check EACH geometrical isomer for a plane or center of symmetry ($\\sigma$ or $i$). If absent, count it as $2$ ($d + l$ pair)!',
      steps: [
        '$[\\text{Co(en)}_2\\text{Cl}_2]^+$ ($[M(AA)_2b_2]$): has *cis* and *trans* forms. *Trans* has a plane of symmetry (achiral = $1$); *cis* has no plane/center of symmetry (chiral $d,l$ pair = $2$). Total $= 3$.',
        '$[\\text{Co(NH}_3)_3\\text{Cl}_3]$ ($[Ma_3b_3]$): has *fac* and *mer* forms. Both have planes of symmetry (achiral). Total $= 2$.',
        'Summary: $3$ and $2$ stereoisomers respectively.'
      ],
      answer: '$3$ for $[\\text{Co(en)}_2\\text{Cl}_2]^+$; $2$ for $[\\text{Co(NH}_3)_3\\text{Cl}_3]$',
      trap: 'Counting *cis* and *trans* AND separately adding $2$ optical isomers to get $4$ — the *cis* isomer IS already the $d,l$ pair ($1 + 2 = 3$, not $4$)!'
    }
  ],

  'chem-goc': [
    {
      title: 'Carbocation Stability Trap: $t$-Butyl vs Allyl Cation',
      problem: 'Arrange $\\text{Ph}_3\\text{C}^+$, $(\\text{CH}_3)_3\\text{C}^+$, $\\text{CH}_2=\\text{CH}-\\text{CH}_2^+$, and $\\text{CH}_3\\text{CH}_2^+$ in decreasing order of stability, and state the $\\alpha$-H count in $(\\text{CH}_3)_3\\text{C}^+$.',
      approach: 'Apply the NCERT/JEE resonance-vs-hyperconjugation hierarchy: extensive benzylic resonance beats $9\\,\\alpha$-H hyperconjugation, which beats simple 2-structure allylic resonance!',
      steps: [
        '$\\text{Ph}_3\\text{C}^+$ has massive $+M$ delocalization across $3$ benzene rings $\\implies$ most stable.',
        '$(\\text{CH}_3)_3\\text{C}^+$ has $9\\,\\alpha$-H hyperconjugation structures $+ 3\\,(+I)$ methyl groups, making it MORE stable than allyl $\\text{CH}_2=\\text{CH}-\\text{CH}_2^+$ ($2$ resonance forms).',
        '$\\text{CH}_3\\text{CH}_2^+$ has only $3\\,\\alpha$-H $\\implies$ least stable.'
      ],
      answer: '$\\text{Ph}_3\\text{C}^+ > (\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_2=\\text{CH}-\\text{CH}_2^+ > \\text{CH}_3\\text{CH}_2^+$ ($9\\,\\alpha$-H in $t$-butyl)',
      trap: 'Assuming "resonance ALWAYS beats hyperconjugation" and putting allyl above $t$-butyl — $9\\,\\alpha$-H beats a single $C=C$ resonance!'
    },
    {
      title: 'Hückel’s $(4n+2)\\pi$ Rule: Aromatic vs Anti-Aromatic Ions',
      problem: 'Classify cyclopentadienyl anion ($\\text{C}_5\\text{H}_5^-$), tropylium cation ($\\text{C}_7\\text{H}_7^+$), and cyclobutadiene ($\\text{C}_4\\text{H}_4$) as aromatic, anti-aromatic, or non-aromatic.',
      approach: 'Check all 4 criteria: Cyclic, Planar, Complete Conjugation, and $\\pi$-electron count ($4n+2$ = aromatic; $4n$ = anti-aromatic).',
      steps: [
        '$\\text{C}_5\\text{H}_5^-$: $2$ double bonds ($4e^-$) $+$ $1$ lone pair ($2e^-$) $= 6\\pi e^-$ ($n=1$), planar, fully conjugated $\\implies$ **Aromatic**.',
        '$\\text{C}_7\\text{H}_7^+$: $3$ double bonds ($6e^-$) $+$ vacant $p$-orbital ($0e^-$) $= 6\\pi e^-$ ($n=1$), planar, fully conjugated $\\implies$ **Aromatic**.',
        '$\\text{C}_4\\text{H}_4$: $2$ double bonds $= 4\\pi e^-$ ($4n$), cyclic, planar, conjugated $\\implies$ **Anti-aromatic**.'
      ],
      answer: '$\\text{C}_5\\text{H}_5^-$ & $\\text{C}_7\\text{H}_7^+$: Aromatic; $\\text{C}_4\\text{H}_4$: Anti-aromatic',
      trap: 'Classifying cyclooctatetraene ($\\text{C}_8\\text{H}_8$, $8\\pi e^-$) as anti-aromatic — it bends into a tub shape to become NON-aromatic!'
    }
  ],

  'chem-hydrocarbons': [
    {
      title: 'Hydride Shift in Ionic $\\text{HBr}$ Addition vs Peroxide Effect',
      problem: 'Predict the major product when $3$-methylbut-$1$-ene reacts with (i) $\\text{HBr}$ alone and (ii) $\\text{HBr}$ in the presence of benzoyl peroxide ($\\text{R}_2\\text{O}_2$).',
      approach: 'Ionic $\\text{HBr}$ forms a carbocation (CHECK FOR $1,2$-SHIFT!). Peroxide $\\text{HBr}$ runs via free radicals (Anti-Markovnikov, ZERO rearrangement!).',
      steps: [
        '(i) Protonation of $(\\text{CH}_3)_2\\text{CH}-\\text{CH}=\\text{CH}_2$ forms $2^\\circ$ cation $(\\text{CH}_3)_2\\text{CH}-\\text{CH}^+-\\text{CH}_3$.',
        'Fast $1,2$-hydride shift gives stable $3^\\circ$ cation $(\\text{CH}_3)_2\\text{C}^+-\\text{CH}_2\\text{CH}_3 \\xrightarrow{\\text{Br}^-} $ **$2$-bromo-$2$-methylbutane**.',
        '(ii) With $\\text{R}_2\\text{O}_2$, $\\text{Br}^\\bullet$ attacks terminal C-1 (forming $2^\\circ$ radical, no shift) $\\implies$ **$1$-bromo-$3$-methylbutane**.'
      ],
      answer: '(i) $2$-bromo-$2$-methylbutane; (ii) $1$-bromo-$3$-methylbutane',
      trap: 'Skipping the $1,2$-hydride shift in (i) (writing $2$-bromo-$3$-methylbutane) — OR applying peroxide effect to $\\text{HCl}$/$\\text{HI}$ (works ONLY for $\\text{HBr}$!).'
    },
    {
      title: 'Reverse-Engineering an Alkene from Reductive Ozonolysis',
      problem: 'An alkene on reductive ozonolysis ($\\text{O}_3$, followed by $\\text{Zn}/\\text{H}_2\\text{O}$) gives equimolar amounts of propanone ($\\text{CH}_3\\text{COCH}_3$) and ethanal ($\\text{CH}_3\\text{CHO}$). Identify the alkene.',
      approach: 'Use the 2-second "erase both $=\\text{O}$ and stitch carbons with $C=C$" shortcut.',
      steps: [
        'Write the two carbonyl products facing each other: $(\\text{CH}_3)_2\\text{C}=\\text{O} + \\text{O}=\\text{CH}-\\text{CH}_3$.',
        'Remove the two oxygen atoms and connect the two carbonyl carbons with a double bond: $(\\text{CH}_3)_2\\text{C}=\\text{CH}-\\text{CH}_3$.',
        'IUPAC name: **$2$-methylbut-$2$-ene**.'
      ],
      answer: '$2$-methylbut-$2$-ene',
      trap: 'Confusing reductive ozonolysis ($\\text{Zn}/\\text{H}_2\\text{O} \\to$ aldehydes intact) with oxidative ozonolysis ($\\text{H}_2\\text{O}_2 \\to$ aldehydes oxidize further to acids!).'
    }
  ],

  'chem-haloalkanes': [
    {
      title: 'Ambident Nucleophile Selectivity: $\\text{KCN}$ vs $\\text{AgCN}$',
      problem: 'Predict the major organic product when bromoethane ($\\text{CH}_3\\text{CH}_2\\text{Br}$) is treated with (i) alcoholic $\\text{KCN}$ and (ii) alcoholic $\\text{AgCN}$.',
      approach: 'Ionic vs covalent reagent bonding dictates which donor atom of the ambident $\\text{CN}^-$ ion attacks!',
      steps: [
        '(i) $\\text{KCN}$ is predominantly ionic, supplying free $\\text{CN}^-$. Attack occurs through carbon because the $\\text{C}-\\text{C}$ bond is stronger than $\\text{C}-\\text{N}$ $\\implies$ **Propanenitrile** ($\\text{CH}_3\\text{CH}_2\\text{CN}$).',
        '(ii) $\\text{AgCN}$ is predominantly covalent ($\\text{Ag}-\\text{C}$ bond intact), so only the lone pair on nitrogen is free to attack $\\implies$ **Ethyl isocyanide** ($\\text{CH}_3\\text{CH}_2\\text{NC}$).',
        'Same logic applies to $\\text{KNO}_2$ ($\\to \\text{R}-\\text{ONO}$, alkyl nitrite) vs $\\text{AgNO}_2$ ($\\to \\text{R}-\\text{NO}_2$, nitroalkane)!'
      ],
      answer: '(i) $\\text{CH}_3\\text{CH}_2\\text{CN}$ (cyanide); (ii) $\\text{CH}_3\\text{CH}_2\\text{NC}$ (isocyanide)',
      trap: 'Swapping the $\\text{KNO}_2$/$\\text{AgNO}_2$ rule with $\\text{KCN}$/$\\text{AgCN}$ — remember $\\text{KNO}_2$ gives O-attack (nitrite) while $\\text{AgNO}_2$ gives N-attack (nitro)!'
    },
    {
      title: 'Saytzeff vs Hofmann Elimination Control by Base Size',
      problem: 'Predict the major alkene formed when $2$-bromobutane reacts with (i) alcoholic $\\text{KOH}/\\Delta$ and (ii) bulky potassium *tert*-butoxide ($t\\text{-BuO}^-\\text{K}^+$) in $t\\text{-BuOH}$.',
      approach: 'Small base $\\implies$ thermodynamic Saytzeff alkene (more substituted); bulky base $\\implies$ kinetic Hofmann alkene (less hindered terminal $\\beta$-H).',
      steps: [
        '(i) Small $\\text{OH}^-/\\text{EtO}^-$ removes an internal $\\beta$-H from C-3 to yield the more substituted, more stable alkene ($6\\,\\alpha$-H): ***trans*-but-$2$-ene** ($\\sim 80\\%$).',
        '(ii) Sterically hindered $t\\text{-BuO}^-$ preferentially abstracts the accessible terminal $\\beta$-H from C-1 $\\implies$ **but-$1$-ene**.',
        'Note: Poor leaving groups like $-\\text{F}$ or $-\\text{NR}_3^+$ also favour the Hofmann product!'
      ],
      answer: '(i) *trans*-but-$2$-ene (Saytzeff); (ii) but-$1$-ene (Hofmann)',
      trap: 'Choosing *cis*-but-$2$-ene over *trans*-but-$2$-ene, or forgetting that bulky $t\\text{-BuO}^-$ flips selectivity to the terminal alkene.'
    }
  ],

  'chem-alcohols': [
    {
      title: 'Williamson Ether Synthesis: Choosing the Right Substrate Pair',
      problem: 'Give the best Williamson synthesis route for *tert*-butyl methyl ether ($(\\text{CH}_3)_3\\text{COCH}_3$) and explain why reversing the alkoxide and halide fails.',
      approach: 'Williamson synthesis is strictly $\\text{S}_\\text{N}2$ — ALWAYS put the unhindered ($\\text{CH}_3$ or $1^\\circ$) group on the HALIDE and the bulky ($3^\\circ$) group on the ALKOXIDE!',
      steps: [
        'Correct route: $(\\text{CH}_3)_3\\text{C}-\\text{O}^-\\text{Na}^+ + \\text{CH}_3\\text{Br} \\xrightarrow{\\text{S}_\\text{N}2} (\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{CH}_3 + \\text{NaBr}$.',
        'Why reverse fails: $\\text{CH}_3\\text{O}^-\\text{Na}^+ + (\\text{CH}_3)_3\\text{C}-\\text{Br}$ cannot do $\\text{S}_\\text{N}2$ on a $3^\\circ$ halide.',
        'Instead, strong base $\\text{CH}_3\\text{O}^-$ triggers **E2 elimination**, yielding $2$-methylpropene ($(\\text{CH}_3)_2\\text{C}=\\text{CH}_2$) as the major product!'
      ],
      answer: 'Use $(\\text{CH}_3)_3\\text{CONa} + \\text{CH}_3\\text{Br}$; reverse pair gives $2$-methylpropene (E2)',
      trap: 'Picking $\\text{CH}_3\\text{ONa} + t\\text{-BuBr}$ just because it looks symmetrical — $3^\\circ$ halides NEVER give ethers with alkoxides!'
    },
    {
      title: 'Acidic $\\text{HI}$ Cleavage of Mixed Ethers ($3^\\circ$ vs Aryl Trap)',
      problem: 'Predict the products when $1\\text{ eq}$ of cold $\\text{HI}$ reacts with (i) *tert*-butyl methyl ether and (ii) anisole ($\\text{Ph}-\\text{O}-\\text{CH}_3$).',
      approach: 'Check if either group forms a super-stable carbocation ($3^\\circ$, benzyl, allyl) $\\implies \\text{S}_\\text{N}1$ (iodide goes to bulky group!). Otherwise $\\text{S}_\\text{N}2$ (iodide goes to smaller group!).',
      steps: [
        '(i) Protonated $(\\text{CH}_3)_3\\text{C}-\\text{O}^+\\text{H}-\\text{CH}_3$ cleaves via $\\text{S}_\\text{N}1$ to form stable $3^\\circ$ cation $(\\text{CH}_3)_3\\text{C}^+ \\implies$ **$(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{OH}$**.',
        '(ii) In anisole, the $\\text{Ph}-\\text{O}$ bond has partial double-bond character ($sp^2$ C + resonance) and CANNOT break.',
        'Thus $\\text{I}^-$ attacks the methyl carbon via $\\text{S}_\\text{N}2$ $\\implies$ **$\\text{PhOH}$ (phenol) $+ \\text{CH}_3\\text{I}$**.'
      ],
      answer: '(i) $(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{OH}$; (ii) $\\text{PhOH} + \\text{CH}_3\\text{I}$',
      trap: 'Putting iodide on the methyl group in (i) — whenever $3^\\circ$, benzyl, or allyl is present, $\\text{S}_\\text{N}1$ dominates and $\\text{I}^-$ attaches to the BULKY group!'
    }
  ],

  'chem-carbonyls': [
    {
      title: 'Intramolecular Aldol Condensation (Ring-Size Selectivity)',
      problem: 'Hexane-$2,5$-dione is heated with dilute aqueous $\\text{NaOH}$. Identify the major cyclic $\\alpha,\\beta$-unsaturated ketone formed.',
      approach: 'In intramolecular aldol, ALWAYS form the strain-free $5$- or $6$-membered ring (never $3$- or $4$-membered!).',
      steps: [
        'Hexane-$2,5$-dione ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{COCH}_3$) has two kinds of $\\alpha$-H: at C-1 (terminal) and C-3 (internal).',
        'Enolate at C-3 attacking C-5 gives a strained $3$-membered ring (rejected); enolate at C-1 attacking C-5 closes a stable **$5$-membered ring**.',
        'Loss of $\\text{H}_2\\text{O}$ on heating yields **$3$-methylcyclopent-$2$-en-$1$-one**.'
      ],
      answer: '$3$-methylcyclopent-$2$-en-$1$-one',
      trap: 'Deprotonating the more substituted C-3 carbon blindly, which cannot close a stable $5$-membered ring!'
    },
    {
      title: 'Chemoselective Reduction: $\\text{NaBH}_4$ vs $\\text{LiAlH}_4$',
      problem: 'Predict the major product when ethyl acetoacetate ($\\text{CH}_3\\text{COCH}_2\\text{COOC}_2\\text{H}_5$) is treated with (i) $\\text{NaBH}_4/\\text{MeOH}$ and (ii) excess $\\text{LiAlH}_4$ followed by $\\text{H}_3\\text{O}^+$.',
      approach: '$\\text{NaBH}_4$ is mild (reduces ONLY aldehydes, ketones, acid chlorides); $\\text{LiAlH}_4$ reduces almost every carbonyl (including esters, acids, amides).',
      steps: [
        '(i) $\\text{NaBH}_4$ selectively reduces the ketone to a $2^\\circ$ alcohol while leaving the ester completely untouched: **$\\text{CH}_3\\text{CH(OH)CH}_2\\text{COOC}_2\\text{H}_5$**.',
        '(ii) Excess $\\text{LiAlH}_4$ reduces BOTH the ketone ($\\to 2^\\circ$ alcohol) and the ester ($\\to 1^\\circ$ alcohol $+$ ethanol).',
        'Major diol product: **$\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{OH}$** (butane-$1,3$-diol) $+ \\text{C}_2\\text{H}_5\\text{OH}$.'
      ],
      answer: '(i) $\\text{CH}_3\\text{CH(OH)CH}_2\\text{COOC}_2\\text{H}_5$; (ii) $\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{OH} + \\text{C}_2\\text{H}_5\\text{OH}$',
      trap: 'Assuming $\\text{NaBH}_4$ reduces esters or carboxylic acids — it NEVER does under standard JEE conditions!'
    }
  ],

  'chem-amines': [
    {
      title: 'Step-Down Hoffmann Bromamide vs Amide Reduction',
      problem: 'Predict the products when benzamide ($\\text{PhCONH}_2$) reacts with (i) $\\text{Br}_2/\\text{NaOH}$ and (ii) $\\text{LiAlH}_4/\\text{H}_2\\text{O}$. Also explain why aniline cannot be synthesized by Gabriel phthalimide synthesis.',
      approach: 'Track the carbonyl carbon: Hoffmann extrudes it as $\\text{CO}_3^{2-}$ (chain $-1$ C), whereas $\\text{LiAlH}_4$ converts $\\text{C}=\\text{O} \\to \\text{CH}_2$ (chain intact).',
      steps: [
        '(i) Hoffmann bromamide degradation removes the carbonyl carbon: $\\text{PhCONH}_2 \\xrightarrow{\\text{Br}_2/\\text{NaOH}} \\text{PhNH}_2$ (**aniline**).',
        '(ii) $\\text{LiAlH}_4$ reduces amide without losing carbon: $\\text{PhCONH}_2 \\xrightarrow{\\text{LiAlH}_4} \\text{PhCH}_2\\text{NH}_2$ (**benzylamine**).',
        'Gabriel synthesis requires $\\text{S}_\\text{N}2$ attack of phthalimide anion on $\\text{R}-\\text{X}$; aryl halides ($\\text{PhX}$) do NOT undergo $\\text{S}_\\text{N}2$, so aromatic $1^\\circ$ amines cannot be made.'
      ],
      answer: '(i) Aniline ($\\text{PhNH}_2$); (ii) Benzylamine ($\\text{PhCH}_2\\text{NH}_2$); Gabriel fails due to no $\\text{S}_\\text{N}2$ on $\\text{ArX}$',
      trap: 'Forgetting the $-1$ carbon step-down in Hoffmann bromamide and writing benzylamine!'
    },
    {
      title: 'Multi-Step Diazonium Synthesis of $1,3,5$-Tribromobenzene',
      problem: 'Outline the clean NCERT 2-step conversion of aniline ($\\text{PhNH}_2$) into $1,3,5$-tribromobenzene.',
      approach: 'Use $-\\text{NH}_2$ as a temporary ultra-strong ortho/para director to install all $3$ Br atoms, then erase $-\\text{NH}_2$ completely via diazotization $+$ $\\text{H}_3\\text{PO}_2$.',
      steps: [
        'Step 1: $\\text{PhNH}_2 + 3\\text{Br}_2(\\text{aq}) \\to 2,4,6\\text{-tribromoaniline}$ (instant white ppt, no Lewis acid needed!).',
        'Step 2a: Diazotize with $\\text{NaNO}_2/\\text{HCl}$ at $0\\text{–}5^\\circ\\text{C}$ to form $2,4,6$-tribromobenzenediazonium chloride.',
        'Step 2b: Reductive deamination with **$\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$** (or warm $\\text{C}_2\\text{H}_5\\text{OH}$) replaces $-\\text{N}_2^+$ with $-\\text{H}$ $\\implies$ **$1,3,5$-tribromobenzene**.'
      ],
      answer: '(1) $\\text{Br}_2(\\text{aq})$; (2) $\\text{NaNO}_2/\\text{HCl}$ ($0\\text{–}5^\\circ\\text{C}$), then $\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$',
      trap: 'Using $\\text{H}_3\\text{PO}_3$ or $\\text{H}_3\\text{PO}_4$ instead of hypophosphorous acid $\\text{H}_3\\text{PO}_2$ (which has two reducing $\\text{P}-\\text{H}$ bonds)!'
    }
  ],

  'chem-biomolecules': [
    {
      title: 'Isoelectric Point ($pI$) & Peptide Linkage Counting',
      problem: 'Calculate the isoelectric point ($pI$) of glycine ($pK_{a1} = 2.34$, $pK_{a2} = 9.60$) and find the number of peptide bonds in a tetrapeptide.',
      approach: 'For a neutral amino acid, $pI$ is the simple mean of its two $pK_a$ values; $n$ amino acids always have $(n - 1)$ peptide bonds.',
      steps: [
        'Glycine has no ionizable side chain: $pI = \\frac{pK_{a1} + pK_{a2}}{2} = \\frac{2.34 + 9.60}{2} = 5.97$.',
        'At $\\text{pH} = pI = 5.97$, glycine exists predominantly as a neutral zwitterion with zero net migration in an electric field.',
        'A tetrapeptide joins $4$ amino acid residues via $4 - 1 = 3$ peptide ($-\\text{CONH}-$) linkages.'
      ],
      answer: '$pI = 5.97$; $3$ peptide bonds',
      trap: 'Averaging all three $pK_a$ values for acidic/basic amino acids (like Asp or Lys) — for those, average ONLY the two $pK_a$s flanking the neutral zwitterion!'
    },
    {
      title: 'Why Sucrose Is Non-Reducing While Maltose Reduces Tollens’ Reagent',
      problem: 'Both sucrose and maltose are disaccharides ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$), yet maltose gives a silver mirror with Tollens’ reagent and exhibits mutarotation while sucrose does neither. Explain via glycosidic linkages.',
      approach: 'Check whether AT LEAST ONE anomeric carbon (hemiacetal/hemiketal) remains FREE to open into an aldehyde/ketone chain.',
      steps: [
        'Sucrose connects C-1 of $\\alpha$-D-glucose to C-2 of $\\beta$-D-fructose ($\\alpha,1\\to 2,\\beta$ linkage) — BOTH anomeric carbons are locked!',
        'With no free hemiacetal/hemiketal group, sucrose cannot open to a free carbonyl $\\implies$ **non-reducing** and **no mutarotation**.',
        'Maltose has an $\\alpha(1\\to 4)$ linkage between two glucose units, leaving C-1 of the second glucose FREE $\\implies$ **reducing sugar** showing **mutarotation**.'
      ],
      answer: 'Sucrose locks both anomeric carbons ($\\text{C1}-\\text{C2}$); maltose leaves one C-1 hemiacetal free ($\\text{C1}-\\text{C4}$)',
      trap: 'Thinking fructose is non-reducing because it is a ketose — free fructose IS reducing (via Lobry de Bruyn–Alberda van Ekenstein enediol tautomerism in basic medium)!'
    }
  ],

  'chem-mole': [
    {
      title: 'Limiting Reagent & Percentage Yield in Ammonia Synthesis',
      problem: '$56\\text{ g}$ of $\\text{N}_2$ and $9\\text{ g}$ of $\\text{H}_2$ react via $\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$. Identify the limiting reagent and find the actual mass of $\\text{NH}_3$ formed if the reaction yield is $80\\%$.',
      approach: 'Convert masses to moles, divide each by its stoichiometric coefficient (smallest ratio = limiting reagent), compute theoretical product from the limiting reagent, then scale by yield.',
      steps: [
        'Moles: $n(\\text{N}_2) = \\frac{56}{28} = 2\\text{ mol}$; $n(\\text{H}_2) = \\frac{9}{2} = 4.5\\text{ mol}$.',
        'Stoichiometric ratios: $\\frac{2}{1} = 2.0$ for $\\text{N}_2$ vs $\\frac{4.5}{3} = 1.5$ for $\\text{H}_2 \\implies \\text{H}_2$ is the **limiting reagent**.',
        'Theoretical $\\text{NH}_3 = \\frac{2}{3}(4.5) = 3\\text{ mol} = 3 \\times 17 = 51\\text{ g}$. At $80\\%$ yield: actual mass $= 0.80 \\times 51 = 40.8\\text{ g}$.'
      ],
      answer: 'Limiting reagent: $\\text{H}_2$; Actual $\\text{NH}_3$ formed $= 40.8\\text{ g}$',
      trap: 'Picking the reactant with fewer MOLES ($2\\text{ mol N}_2$) as limiting without dividing by its stoichiometric coefficient ($3$ for $\\text{H}_2$ makes $\\text{H}_2$ run out first)!'
    },
    {
      title: 'Molarity to Molality Conversion Using Solution Density',
      problem: 'An aqueous solution of $\\text{NaOH}$ ($M_B = 40\\text{ g/mol}$) has molarity $M = 3\\text{ mol L}^{-1}$ and density $d = 1.12\\text{ g mL}^{-1}$. Calculate its molality $m$.',
      approach: 'Apply the direct density bridge $m = \\frac{1000 M}{1000 d - M \\cdot M_B}$, or take $1\\text{ L}$ of solution and subtract solute mass from total solution mass.',
      steps: [
        'Consider $1\\text{ L}$ ($1000\\text{ mL}$) of solution: total mass $= 1000 \\times 1.12 = 1120\\text{ g}$.',
        'Solute present $= 3\\text{ mol NaOH} = 3 \\times 40 = 120\\text{ g}$.',
        'Solvent (water) mass $= 1120 - 120 = 1000\\text{ g} = 1.0\\text{ kg} \\implies m = \\frac{3\\text{ mol}}{1.0\\text{ kg}} = 3.0\\text{ mol kg}^{-1}$.'
      ],
      answer: '$m = 3.0\\text{ m}$ ($3.0\\text{ mol kg}^{-1}$)',
      trap: 'Dividing moles of solute by TOTAL mass of solution ($1.12\\text{ kg}$) instead of mass of SOLVENT ($1.0\\text{ kg}$)!'
    }
  ],

  'chem-periodic': [
    {
      title: 'Isoelectronic Ionic Radii & Period-2 First Ionization Enthalpy Anomalies',
      problem: 'Arrange (i) $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$ in increasing order of ionic radius, and (ii) $\\text{B, C, N, O}$ in increasing order of first ionization enthalpy ($\\text{IE}_1$).',
      approach: 'For isoelectronic species, radius decreases strictly as nuclear charge $Z$ increases. Across Period 2, watch the half-filled ($2p^3$) stability jump of N over O!',
      steps: [
        'All six ions have $10\\,e^-$ with $Z = 13, 12, 11, 9, 8, 7$. Higher $Z/e$ contracts the electron cloud: $\\text{Al}^{3+} < \\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-} < \\text{N}^{3-}$.',
        'Across Period 2, $\\text{IE}_1$ increases left-to-right, EXCEPT $\\text{N}$ ($1s^2 2s^2 2p^3$, symmetrical half-filled) has higher $\\text{IE}_1$ than $\\text{O}$ ($2p^4$, paired-electron repulsion).',
        'Therefore $\\text{IE}_1$ order is $\\text{B} < \\text{C} < \\text{O} < \\text{N}$.'
      ],
      answer: '(i) $\\text{Al}^{3+} < \\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-} < \\text{N}^{3-}$; (ii) $\\text{B} < \\text{C} < \\text{O} < \\text{N}$',
      trap: 'Missing the $\\text{Be} > \\text{B}$ and $\\text{N} > \\text{O}$ flips for $\\text{IE}_1$ — and remember that for $\\text{IE}_2$, the flip shifts right so $\\text{O}^+(2p^3) > \\text{F}^+(2p^4)$ and $\\text{O} > \\text{N}$!'
    },
    {
      title: 'Electron Gain Enthalpy Anomalies in Halogens & Chalcogens',
      problem: 'Arrange (i) $\\text{F, Cl, Br, I}$ (Group 17) and (ii) $\\text{O, S, Se, Te}$ (Group 16) in decreasing order of magnitude of negative electron gain enthalpy ($|\\Delta_{eg}H|$).',
      approach: 'Compact $2p$ orbitals of Period-2 elements ($\\text{F, O}$) suffer strong inter-electronic repulsion when adding an incoming electron, making Period-3 ($\\text{Cl, S}$) MORE exothermic!',
      steps: [
        'In Group 17, $\\text{Cl}$ ($-349\\text{ kJ/mol}$) beats $\\text{F}$ ($-328\\text{ kJ/mol}$), while $\\text{F}$ still stays ahead of $\\text{Br}$ ($-325$) and $\\text{I}$ ($-295$): $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$.',
        'In Group 16, repulsion in tiny $\\text{O}$ ($-141\\text{ kJ/mol}$) is so severe that $\\text{O}$ drops BELOW even $\\text{Te}$ ($-190$) and $\\text{Po}$!',
        'Group 16 exact NCERT order: $\\text{S} > \\text{Se} > \\text{Te} > \\text{O}$ (with $\\text{S} = -200\\text{ kJ/mol}$ highest).'
      ],
      answer: '(i) $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$; (ii) $\\text{S} > \\text{Se} > \\text{Te} > \\text{O}$',
      trap: 'Placing $\\text{O}$ second after $\\text{S}$ by analogy with $\\text{Cl} > \\text{F} > \\text{Br}$ — in Group 16, Oxygen is LAST (least negative) in the entire group!'
    }
  ],

  'chem-pblock': [
    {
      title: 'Inert Pair Effect: Oxidizing Strength & Stability Down Groups 13–15',
      problem: 'Using the inert pair effect, determine: (i) stronger oxidizing agent between $\\text{PbO}_2$ and $\\text{SnO}_2$, (ii) more stable chloride between $\\text{TlCl}$ and $\\text{TlCl}_3$, and (iii) strongest reducing hydride among $\\text{NH}_3, \\text{PH}_3, \\text{AsH}_3, \\text{SbH}_3, \\text{BiH}_3$.',
      approach: 'Poor shielding by intervening $d$ and $f$ electrons makes $6s^2$ reluctant to bond in heavy $p$-block elements, stabilizing the $(G - 2)$ oxidation state over $G$.',
      steps: [
        'For Group 14, $+2$ becomes more stable than $+4$ at Pb ($\\text{Pb}^{4+} \\to \\text{Pb}^{2+}$ readily), whereas $\\text{Sn}^{4+}$ is stable $\\implies \\text{PbO}_2$ is the much stronger oxidizer.',
        'For Group 13, $\\text{Tl}^+$ is far more stable than $\\text{Tl}^{3+} \\implies \\text{TlCl}$ is more stable than $\\text{TlCl}_3$.',
        'Down Group 15 hydrides, atomic size grows and $\\text{E}-\\text{H}$ bond enthalpy drops sharply $\\implies \\text{BiH}_3$ releases H most easily and is the strongest reducing agent.'
      ],
      answer: '(i) $\\text{PbO}_2$, (ii) $\\text{TlCl}$, (iii) $\\text{BiH}_3$',
      trap: 'Calling $\\text{SnCl}_2$ a strong oxidizer — $\\text{Sn}^{2+}$ prefers going UP to $\\text{Sn}^{4+}$, making $\\text{SnCl}_2$ a strong REDUCING agent (opposite of $\\text{PbO}_2$!).'
    },
    {
      title: 'Oxoacids of Phosphorus: Basicity ($\\text{P}-\\text{OH}$) vs Reducing Power ($\\text{P}-\\text{H}$)',
      problem: 'Determine the basicity (proticity) and number of $\\text{P}-\\text{H}$ bonds in $\\text{H}_3\\text{PO}_2$ (hypophosphorous), $\\text{H}_3\\text{PO}_3$ (orthophosphorous), and $\\text{H}_3\\text{PO}_4$ (orthophosphoric), and rank their reducing strength.',
      approach: 'Every phosphorus oxoacid has one $\\text{P=O}$ bond; ONLY hydrogens in $\\text{P}-\\text{OH}$ are acidic (basicity), while hydrogens directly on $\\text{P}$ ($\\text{P}-\\text{H}$) drive reducing power!',
      steps: [
        '$\\text{H}_3\\text{PO}_2$: $1\\,\\text{P=O}$, $1\\,\\text{P}-\\text{OH}$, $2\\,\\text{P}-\\text{H} \\implies$ **monobasic** ($n = 1$), strongest reducer (reduces $\\text{AgNO}_3 \\to \\text{Ag}$).',
        '$\\text{H}_3\\text{PO}_3$: $1\\,\\text{P=O}$, $2\\,\\text{P}-\\text{OH}$, $1\\,\\text{P}-\\text{H} \\implies$ **dibasic** ($n = 2$), moderate reducer.',
        '$\\text{H}_3\\text{PO}_4$: $1\\,\\text{P=O}$, $3\\,\\text{P}-\\text{OH}$, $0\\,\\text{P}-\\text{H} \\implies$ **tribasic** ($n = 3$), non-reducing.'
      ],
      answer: 'Basicity: $\\text{H}_3\\text{PO}_2 (1) < \\text{H}_3\\text{PO}_3 (2) < \\text{H}_3\\text{PO}_4 (3)$; Reducing order: $\\text{H}_3\\text{PO}_2 > \\text{H}_3\\text{PO}_3 > \\text{H}_3\\text{PO}_4$',
      trap: 'Assuming all three acids are tribasic because each formula starts with $\\text{H}_3$ — $\\text{P}-\\text{H}$ hydrogens are NEVER ionizable in water!'
    }
  ],

  'chem-salt': [
    {
      title: 'Chromyl Chloride Test & Brown Ring Complex Electronic State',
      problem: 'Salt $X$ heated with solid $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and conc. $\\text{H}_2\\text{SO}_4$ gives deep red vapours $Y$ that turn $\\text{NaOH}$ solution yellow ($Z$). Salt $W$ gives a brown ring with freshly prepared $\\text{FeSO}_4$ and conc. $\\text{H}_2\\text{SO}_4$. Identify $Y, Z$, the anions in $X, W$, and the oxidation state & unpaired $e^-$ of Fe in the brown ring complex.',
      approach: 'Link the two flagship NCERT anion tests directly to their exact chemical formulas and the famous $\\text{Fe}^{+1}$ brown-ring coordination trap.',
      steps: [
        'Salt $X$ contains ionic $\\text{Cl}^-$: $4\\text{NaCl} + \\text{K}_2\\text{Cr}_2\\text{O}_7 + 6\\text{H}_2\\text{SO}_4 \\to 2\\text{CrO}_2\\text{Cl}_2\\uparrow$ (red vapours $Y$).',
        'Passing $Y$ into $\\text{NaOH}$ forms yellow sodium chromate $Z = \\text{Na}_2\\text{CrO}_4$ (confirmed as yellow $\\text{PbCrO}_4$ ppt with $\\text{Pb(OAc)}_2/\\text{AcOH}$).',
        'Salt $W$ contains $\\text{NO}_3^-$. The brown ring is $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]\\text{SO}_4$, where $\\text{NO}$ acts as $\\text{NO}^+$, leaving $\\text{Fe}$ in **$+1$** ($3d^7$, high spin $\\implies 3$ unpaired $e^-$, $\\mu = \\sqrt{15} \\approx 3.87\\text{ BM}$).'
      ],
      answer: '$Y = \\text{CrO}_2\\text{Cl}_2$, $Z = \\text{Na}_2\\text{CrO}_4$, anions $\\text{Cl}^-$ & $\\text{NO}_3^-$; Brown ring Fe is $+1$ with $3$ unpaired $e^-$',
      trap: 'Assuming covalent chlorides ($\\text{AgCl, HgCl}_2, \\text{PbCl}_2, \\text{SnCl}_2$) give the chromyl chloride test — they DO NOT! Also never assign $\\text{Fe}^{2+}$ in the brown ring complex!'
    },
    {
      title: 'Common Ion Effect in Group II & Group III Cation Precipitation',
      problem: 'Explain why (i) dil. $\\text{HCl}$ is added before $\\text{H}_2\\text{S}$ in Group II cation analysis, and (ii) $\\text{NH}_4\\text{Cl}$ is added before $\\text{NH}_4\\text{OH}$ in Group III. State the precipitate colours of $\\text{CuS}, \\text{CdS},$ and $\\text{ZnS}$.',
      approach: 'Both group reagents rely on suppressing a weak electrolyte’s ionization via a common ion so $Q_{sp} > K_{sp}$ is satisfied ONLY for the lower-$K_{sp}$ group!',
      steps: [
        'Group II ($\\text{HCl} + \\text{H}_2\\text{S}$): $\\text{H}^+$ from dil. $\\text{HCl}$ suppresses $\\text{H}_2\\text{S} \\rightleftharpoons 2\\text{H}^+ + \\text{S}^{2-}$, keeping $[\\text{S}^{2-}]$ ultra-low so ONLY low-$K_{sp}$ Group II sulphides precipitate (Group IV stays dissolved).',
        'Group III ($\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$): $\\text{NH}_4^+$ suppresses $\\text{NH}_4\\text{OH} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$, keeping $[\\text{OH}^-]$ low enough to precipitate only $\\text{Fe(OH)}_3, \\text{Al(OH)}_3, \\text{Cr(OH)}_3$ (avoiding $\\text{Mg(OH)}_2$ / Group IV).',
        'Sulphide colours: $\\text{CuS} =$ **black**, $\\text{CdS} =$ **yellow**, $\\text{ZnS} =$ **dirty white** (Group IV).'
      ],
      answer: 'Common-ion suppression of $[\\text{S}^{2-}]$ (Group II) and $[\\text{OH}^-]$ (Group III); $\\text{CuS}$ black, $\\text{CdS}$ yellow, $\\text{ZnS}$ dirty white',
      trap: 'Using conc. $\\text{HNO}_3$ instead of dil. $\\text{HCl}$ in Group II — $\\text{HNO}_3$ oxidizes $\\text{H}_2\\text{S}$ to colloidal sulphur! (In Group III, conc. $\\text{HNO}_3$ IS boiled first to oxidize $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$.)'
    }
  ],

  // =========================================================================
  // MATHEMATICS (21 Chapters: 100% Complete Syllabus Coverage)
  // =========================================================================

  'math-sets': [
    {
      title: 'Counting Reflexive & Reflexive-Symmetric Relations',
      problem: 'On the set $A = \\{1, 2, 3, 4\\}$, find the number of (i) reflexive relations and (ii) relations that are both reflexive and symmetric.',
      approach: 'Visualize the $4 \\times 4$ adjacency matrix: diagonal entries are LOCKED to $1$; count free choices among the remaining entries!',
      steps: [
        'Matrix has $n^2 = 16$ entries: $4$ diagonal entries $(i,i)$ must be $1$ for reflexivity, leaving $n^2 - n = 12$ off-diagonal entries.',
        '(i) Reflexive relations: each of the $12$ off-diagonal entries has $2$ choices $\\implies 2^{12} = 4096$.',
        '(ii) Symmetric $+ $ reflexive: upper triangle ($\\frac{n(n-1)}{2} = 6$ pairs) determines lower triangle $\\implies 2^6 = 64$.'
      ],
      answer: '(i) $2^{12} = 4096$; (ii) $2^6 = 64$',
      trap: 'Using $2^{n(n+1)/2} = 2^{10}$ (all symmetric relations) for part (ii) — reflexivity pins the $n = 4$ diagonal entries, cutting exponent to $n(n-1)/2 = 6$!'
    },
    {
      title: 'Counting Onto (Surjective) Functions via Inclusion–Exclusion',
      problem: 'Find the total number of onto (surjective) functions from a set $A$ with $4$ elements to a set $B$ with $3$ elements.',
      approach: 'Apply Inclusion–Exclusion: $m^n - \\binom{m}{1}(m-1)^n + \\binom{m}{2}(m-2)^n - \\dots$ (here $n = 4, m = 3$).',
      steps: [
        'Total functions from $A$ to $B$: $3^4 = 81$.',
        'Subtract functions missing $\\ge 1$ element, add back those missing $\\ge 2$: $3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4$.',
        'Compute: $81 - 3(16) + 3(1) = 81 - 48 + 3 = 36$.'
      ],
      answer: '$36$',
      trap: 'Swapping $n$ and $m$ to compute $4^3$ — remember total functions from $A \\to B$ is $|B|^{|A|} = 3^4$!'
    }
  ],

  'math-quadratic': [
    {
      title: 'Newton’s Sum Recurrence Shortcut for High-Power Root Expressions',
      problem: 'If $\\alpha, \\beta$ are the roots of $x^2 - 6x - 2 = 0$ and $a_n = \\alpha^n - \\beta^n$ for $n \\ge 1$, evaluate $\\frac{a_{10} - 2a_8}{2a_9}$.',
      approach: 'NEVER solve for $\\alpha, \\beta$! Convert the quadratic directly into a linear recurrence for $a_n$ by multiplying by $x^{n-2}$.',
      steps: [
        'Since $\\alpha, \\beta$ satisfy $x^2 - 6x - 2 = 0$, we have $\\alpha^{10} - 6\\alpha^9 - 2\\alpha^8 = 0$ and $\\beta^{10} - 6\\beta^9 - 2\\beta^8 = 0$.',
        'Subtract the two equations: $a_{10} - 6a_9 - 2a_8 = 0 \\implies a_{10} - 2a_8 = 6a_9$.',
        'Divide by $2a_9$: $\\frac{a_{10} - 2a_8}{2a_9} = \\frac{6a_9}{2a_9} = 3$.'
      ],
      answer: '$3$',
      trap: 'Wasting 5 minutes computing $\\alpha = 3 + \\sqrt{11}$ and expanding 10th powers — Newton’s recurrence solves it in 10 seconds!'
    },
    {
      title: 'Location of Roots: Both Roots Strictly Less Than $5$',
      problem: 'Find all real values of $k$ such that both roots of $f(x) = x^2 - 2kx + (k^2 + k - 5) = 0$ are real and strictly less than $5$.',
      approach: 'For $a > 0$ and both roots $< x_0$, enforce ALL THREE conditions: (1) $D \\ge 0$, (2) vertex $-b/(2a) < x_0$, and (3) $f(x_0) > 0$.',
      steps: [
        '$D \\ge 0$: $4k^2 - 4(k^2 + k - 5) \\ge 0 \\implies 5 - k \\ge 0 \\implies k \\le 5$.',
        'Vertex $x_v = k < 5$, and $f(5) > 0$: $25 - 10k + k^2 + k - 5 > 0 \\implies (k - 4)(k - 5) > 0 \\implies k < 4$ or $k > 5$.',
        'Intersect all three intervals ($k \\le 5$, $k < 5$, and $k \\in (-\\infty,4)\\cup(5,\\infty)$) $\\implies k \\in (-\\infty, 4)$.'
      ],
      answer: '$k \\in (-\\infty, 4)$',
      trap: 'Forgetting the vertex condition $x_v < 5$, which would falsely include $k > 5$ (where both roots are $> 5$!).'
    }
  ],

  'math-complex': [
    {
      title: 'Geometric Extreme Values of $|z|$ on a Disc',
      problem: 'If a complex number $z$ satisfies $|z - 4 + 3i| \\le 2$, find the maximum and minimum possible values of $|z|$.',
      approach: 'Draw the circle immediately! $|z - z_0| \\le r$ is a closed disc centered at $z_0 = 4 - 3i$ of radius $r = 2$; extrema lie along the ray from the origin through $z_0$.',
      steps: [
        'Rewrite as $|z - (4 - 3i)| \\le 2 \\implies$ center $z_0 = (4, -3)$, radius $r = 2$.',
        'Distance of center from origin: $|z_0| = \\sqrt{4^2 + (-3)^2} = 5$.',
        'Extrema: $|z|_{\\max} = |z_0| + r = 5 + 2 = 7$; $|z|_{\\min} = ||z_0| - r| = 5 - 2 = 3$.'
      ],
      answer: '$|z|_{\\max} = 7$, $|z|_{\\min} = 3$',
      trap: 'Reading the center as $(-4, +3)$ instead of $(4, -3)$, or writing $|z|_{\\min} = 0$ even though the origin lies OUTSIDE the disc ($r < |z_0|$).'
    },
    {
      title: 'Cube Roots of Unity ($\\omega$) Power Reduction',
      problem: 'If $\\omega$ is a non-real cube root of unity, evaluate $(1 + \\omega - \\omega^2)^6 + (1 - \\omega + \\omega^2)^6$.',
      approach: 'Collapse two of the three terms inside each bracket using $1 + \\omega + \\omega^2 = 0$ BEFORE raising to the 6th power!',
      steps: [
        'From $1 + \\omega + \\omega^2 = 0$: $1 + \\omega = -\\omega^2$ and $1 + \\omega^2 = -\\omega$.',
        'Simplify bases: $1 + \\omega - \\omega^2 = -2\\omega^2$ and $1 - \\omega + \\omega^2 = -2\\omega$.',
        'Raise to power $6$ (using $\\omega^3 = 1$): $(-2\\omega^2)^6 + (-2\\omega)^6 = 64\\omega^{12} + 64\\omega^6 = 64 + 64 = 128$.'
      ],
      answer: '$128$',
      trap: 'Expanding the trinomials directly, or dropping the negative sign when computing odd powers (here $6$ is even, so $(-2)^6 = +64$).'
    }
  ],

  'math-seq': [
    {
      title: 'Telescoping Sum ($V_n$ Method) in 10 Seconds',
      problem: 'Evaluate the sum $S = \\sum_{r=1}^{20} \\frac{1}{(2r - 1)(2r + 1)}$.',
      approach: 'Express the numerator as a constant multiple of the difference of the two denominator factors so adjacent terms annihilate.',
      steps: [
        'Note $(2r+1) - (2r-1) = 2$, so $T_r = \\frac{1}{2}\\left(\\frac{1}{2r - 1} - \\frac{1}{2r + 1}\\right)$.',
        'Write first and last terms: $S = \\frac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{39} - \\frac{1}{41}\\right)\\right]$.',
        'All middle terms cancel: $S = \\frac{1}{2}\\left(1 - \\frac{1}{41}\\right) = \\frac{20}{41}$.'
      ],
      answer: '$\\frac{20}{41}$',
      trap: 'Forgetting the $\\frac{1}{2}$ scaling factor (difference of denominator factors $= 2$, not $1$!).'
    },
    {
      title: 'AM–GM Instant Minimum of an Exponential Sum',
      problem: 'Find the minimum value of $f(x) = 4^x + 4^{1-x}$ for all $x \\in \\mathbb{R}$, and the value of $x$ where it occurs.',
      approach: 'Whenever two positive terms have a CONSTANT product ($4^x \\cdot 4^{1-x} = 4$), AM $\\ge$ GM beats calculus in one line.',
      steps: [
        'Since $4^x > 0$ and $4^{1-x} > 0$ for all $x \\in \\mathbb{R}$, apply AM $\\ge$ GM:',
        '$\\frac{4^x + 4^{1-x}}{2} \\ge \\sqrt{4^x \\cdot 4^{1-x}} = \\sqrt{4^1} = 2 \\implies 4^x + 4^{1-x} \\ge 4$.',
        'Equality holds iff $4^x = 4^{1-x} \\implies x = 1 - x \\implies x = \\frac{1}{2}$.'
      ],
      answer: 'Minimum $= 4$ at $x = \\frac{1}{2}$',
      trap: 'Forgetting to verify that the equality condition ($4^x = 4^{1-x}$) actually has a real solution — AM–GM bound is tight ONLY if equality is attainable!'
    }
  ],

  'math-pnc': [
    {
      title: 'Integral Solutions with Lower Bounds (Beggar’s / Stars & Bars Method)',
      problem: 'Find the number of integer solutions of $x + y + z = 15$ satisfying $x \\ge 1$, $y \\ge 2$, and $z \\ge 3$.',
      approach: 'Pre-allocate the minimum lower bounds ($1+2+3 = 6$) to shift all variables to $\\ge 0$, then apply $\\binom{n + r - 1}{r - 1}$.',
      steps: [
        'Substitute $x\' = x - 1$, $y\' = y - 2$, $z\' = z - 3$ so that $x\', y\', z\' \\ge 0$.',
        'The equation becomes $x\' + y\' + z\' = 15 - (1 + 2 + 3) = 9$.',
        'Number of non-negative solutions ($n = 9, r = 3$): $\\binom{9 + 3 - 1}{3 - 1} = \\binom{11}{2} = 55$.'
      ],
      answer: '$55$',
      trap: 'Using $\\binom{n - 1}{r - 1}$ (which is only for $x, y, z \\ge 1$) instead of shifting to $x\', y\', z\' \\ge 0$ and using $\\binom{n + r - 1}{r - 1}$.'
    },
    {
      title: 'Dictionary Rank of a Word Without Repeating Letters',
      problem: 'If all permutations of the letters of **MOTHER** are arranged in dictionary order, find the rank of the word **MOTHER**.',
      approach: 'Number letters alphabetically ($\\text{E}=1, \\text{H}=2, \\text{M}=3, \\text{O}=4, \\text{R}=5, \\text{T}=6$); at each slot count how many unused letters to the right have a smaller number, multiply by $(k-1)!$, and add $1$ at the end.',
      steps: [
        'Assign alphabetical ranks to M-O-T-H-E-R: $3, 4, 6, 2, 1, 5$.',
        'Count smaller numbers to the right of each digit: $2, 2, 3, 1, 0, 0$.',
        'Sum products with factorials $+ 1$: $2(5!) + 2(4!) + 3(3!) + 1(2!) + 0(1!) + 0(0!) + 1 = 240 + 48 + 18 + 2 + 1 = 309$.'
      ],
      answer: '$309$',
      trap: 'Forgetting the final "$+ 1$" (the factorial sum counts words strictly BEFORE MOTHER, giving $308$ instead of rank $309$!).'
    }
  ],

  'math-binomial': [
    {
      title: 'Term Independent of $x$ in a Binomial Expansion',
      problem: 'Find the term independent of $x$ in the expansion of $\\left(2x^2 - \\frac{1}{x}\\right)^9$.',
      approach: 'Write the general term $T_{r+1}$, isolate the total exponent of $x$, set it to $0$ to find $r$, and evaluate the coefficient.',
      steps: [
        'General term: $T_{r+1} = \\binom{9}{r}(2x^2)^{9-r}(-x^{-1})^r = \\binom{9}{r}2^{9-r}(-1)^r x^{18 - 3r}$.',
        'Set power of $x$ to zero: $18 - 3r = 0 \\implies r = 6$ (integer $0 \\le r \\le 9$, so term exists!).',
        'Evaluate $T_7$: $\\binom{9}{6}2^3(-1)^6 = \\frac{9\\times 8\\times 7}{6} \\times 8 = 84 \\times 8 = 672$.'
      ],
      answer: '$672$',
      trap: 'Forgetting the $(-1)^r$ sign factor or thinking $r = 6$ means the $6\\text{th}$ term (it is $T_{r+1} = T_7$!).'
    },
    {
      title: 'Binomial Remainder Shortcut ($7^{103} \\bmod 25$)',
      problem: 'Find the remainder when $7^{103}$ is divided by $25$.',
      approach: 'Group powers of the base to land within $\\pm 1$ of a multiple of the divisor ($7^2 = 49 = 50 - 1$), then expand modulo $25$.',
      steps: [
        'Rewrite: $7^{103} = 7 \\cdot (7^2)^{51} = 7 \\cdot (49)^{51} = 7(50 - 1)^{51}$.',
        'Every binomial term with $50^k$ ($k \\ge 1$) is divisible by $25$, leaving only the last term: $7(-1)^{51} = -7$.',
        'Convert negative remainder to positive ($0 \\le r < 25$): $-7 + 25 = 18$.'
      ],
      answer: '$18$',
      trap: 'Leaving $-7$ as the final answer — remainders are ALWAYS non-negative ($25 - 7 = 18$)!'
    }
  ],

  'math-matrices': [
    {
      title: 'Nested Adjoint & Scalar Determinant Identity',
      problem: 'If $A$ is a $3 \\times 3$ matrix with $|A| = 2$, find the value of $|\\text{adj}(2\\,\\text{adj}(A))|$.',
      approach: 'Peel from inside out using ONLY two $n \\times n$ rules ($n = 3$): $|\\text{adj}(M)| = |M|^{n-1}$ and $|kM| = k^n |M|$.',
      steps: [
        'Innermost adjoint: $|\\text{adj}(A)| = |A|^{3-1} = 2^2 = 4$.',
        'Scalar pull-out ($n = 3$): $|2\\,\\text{adj}(A)| = 2^3 |\\text{adj}(A)| = 8 \\times 4 = 32 = 2^5$.',
        'Outer adjoint: $|\\text{adj}(2\\,\\text{adj}(A))| = (2^5)^{3-1} = 2^{10} = 1024$.'
      ],
      answer: '$1024$ (or $2^{10}$)',
      trap: 'Pulling $2$ outside the determinant as $2^1$ instead of $2^n = 2^3$!'
    },
    {
      title: 'Inconsistent System of Linear Equations (Cramer’s Rule)',
      problem: 'Find the value of $k$ for which the system $x + y + z = 2$, $2x + y - z = 3$, $3x + 2y + kz = 4$ has NO solution.',
      approach: 'Set coefficient determinant $\\Delta = 0$ first, then test whether the resulting equations contradict each other (no solution) or coincide (infinite solutions).',
      steps: [
        '$\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 1 & -1 \\\\ 3 & 2 & k \\end{vmatrix} = 1(k+2) - 1(2k+3) + 1(4-3) = -k$.',
        'For no solution, we need $\\Delta = 0 \\implies k = 0$.',
        'Verify inconsistency at $k = 0$: adding Eq.1 + Eq.2 gives $3x + 2y = 5$, which contradicts Eq.3 ($3x + 2y = 4$) $\\implies$ strictly NO solution!'
      ],
      answer: '$k = 0$',
      trap: 'Stopping at $\\Delta = 0$ without checking consistency — $\\Delta = 0$ can also produce INFINITELY MANY solutions if the RHS matches!'
    }
  ],

  'math-prob': [
    {
      title: 'Bayes’ Theorem: Reverse Conditional Probability',
      problem: 'Bag A contains $3$ red and $2$ black balls; Bag B contains $2$ red and $4$ black balls. One bag is selected at random and a ball drawn from it turns out to be red. Find the probability it came from Bag A.',
      approach: 'When prior probabilities are equal ($P(A) = P(B) = 1/2$), they cancel immediately: $P(A|R) = \\frac{P(R|A)}{P(R|A) + P(R|B)}$.',
      steps: [
        'Likelihoods: $P(R|A) = \\frac{3}{5}$ and $P(R|B) = \\frac{2}{6} = \\frac{1}{3}$.',
        'Apply Bayes’ theorem: $P(A|R) = \\frac{3/5}{3/5 + 1/3}$.',
        'Multiply numerator and denominator by $15$: $P(A|R) = \\frac{9}{9 + 5} = \\frac{9}{14}$.'
      ],
      answer: '$\\frac{9}{14}$',
      trap: 'Adding balls across both bags ($3/(3+2) = 3/5$) — bags have DIFFERENT total counts ($5$ vs $6$), so you must weight by conditional probabilities!'
    },
    {
      title: 'Binomial Distribution from Mean & Variance',
      problem: 'A binomial random variable $X \\sim B(n, p)$ has mean $4$ and variance $3$. Find $P(X \\ge 1)$.',
      approach: 'Divide variance by mean to extract $q = \\frac{npq}{np}$ instantly, then use the complement $P(X \\ge 1) = 1 - P(X = 0)$.',
      steps: [
        'Given $np = 4$ and $npq = 3 \\implies q = \\frac{3}{4}$, so $p = 1 - q = \\frac{1}{4}$.',
        'Find $n$: $n\\left(\\frac{1}{4}\\right) = 4 \\implies n = 16$.',
        'Complement trick: $P(X \\ge 1) = 1 - P(X = 0) = 1 - \\binom{16}{0}p^0 q^{16} = 1 - \\left(\\frac{3}{4}\\right)^{16}$.'
      ],
      answer: '$1 - \\left(\\frac{3}{4}\\right)^{16}$',
      trap: 'Confusing $p$ and $q$ ($q = \\text{Var}/\\text{Mean}$, NOT $p$!) — remember Variance is ALWAYS strictly smaller than Mean for a binomial distribution.'
    }
  ],

  'math-stats': [
    {
      title: 'Correcting a Misread Observation (Mean & Variance)',
      problem: 'The mean and variance of $10$ observations are $15$ and $9$ respectively. Later it was found that one observation was misread as $20$ instead of $10$. Find the correct mean and variance.',
      approach: 'Recover raw $\\sum x_i$ and $\\sum x_i^2$ from the wrong stats, swap out the bad reading ($-20 + 10$ and $-20^2 + 10^2$), and recompute!',
      steps: [
        'Wrong $\\sum x_i = 10 \\times 15 = 150 \\implies$ Correct $\\sum x_i = 150 - 20 + 10 = 140 \\implies \\bar{x}_{\\text{new}} = 14$.',
        'Wrong $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2) = 10(9 + 225) = 2340$.',
        'Correct $\\sum x_i^2 = 2340 - 20^2 + 10^2 = 2040 \\implies \\sigma^2_{\\text{new}} = \\frac{2040}{10} - 14^2 = 204 - 196 = 8$.'
      ],
      answer: 'Correct mean $= 14$, Correct variance $= 8$',
      trap: 'Subtracting $(20 - 10)^2 = 100$ instead of $20^2 - 10^2 = 300$ when updating $\\sum x_i^2$!'
    },
    {
      title: 'Linear Scaling of Variance & First-$n$-Naturals Shortcut',
      problem: 'If $x_1, x_2, \\dots, x_n$ have variance $4$, find (i) the variance of $y_i = 3x_i - 7$ and (ii) the variance of the first $7$ natural numbers.',
      approach: 'Use $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ (origin shift $b$ has ZERO effect on spread!) and $\\text{Var}(1,2,\\dots,n) = \\frac{n^2 - 1}{12}$.',
      steps: [
        '(i) Shift $-7$ does not alter variance; scaling by $3$ multiplies variance by $3^2$: $\\text{Var}(3X - 7) = 9 \\times 4 = 36$.',
        '(ii) For $n = 7$ consecutive integers: $\\sigma^2 = \\frac{n^2 - 1}{12} = \\frac{49 - 1}{12} = 4$.',
        '(Note: Standard deviation is $\\sqrt{36} = 6$ and $\\sqrt{4} = 2$ respectively!)'
      ],
      answer: '(i) $36$; (ii) $4$',
      trap: 'Multiplying variance by $3$ (that’s for SD!) instead of $3^2 = 9$, or subtracting $7$ from variance.'
    }
  ],

  'math-conics': [
    {
      title: 'Focal Chord Endpoint & Length Shortcut for a Parabola',
      problem: 'If one extremity of a focal chord of the parabola $y^2 = 16x$ is $(1, 4)$, find the coordinates of the other extremity and the length of the focal chord.',
      approach: 'Parametric ends of ANY focal chord of $y^2 = 4ax$ obey $t_1 t_2 = -1$ and length $= a(t_1 + 1/t_1)^2$ — zero line-equation algebra needed!',
      steps: [
        'Compare $y^2 = 16x$ with $y^2 = 4ax \\implies a = 4$. Match $(at_1^2, 2at_1) = (1, 4) \\implies 8t_1 = 4 \\implies t_1 = \\frac{1}{2}$.',
        'Other parameter: $t_2 = -\\frac{1}{t_1} = -2 \\implies$ other end $= (4(-2)^2, 8(-2)) = (16, -16)$.',
        'Focal chord length $= a\\left(t_1 + \\frac{1}{t_1}\\right)^2 = 4\\left(\\frac{1}{2} + 2\\right)^2 = 4 \\times \\frac{25}{4} = 25$.'
      ],
      answer: 'Other end $(16, -16)$, Length $= 25$',
      trap: 'Writing $t_1 t_2 = +1$ instead of $-1$, or forgetting the factor of $a$ in $a(t + 1/t)^2$.'
    },
    {
      title: 'Common Tangent to a Parabola and a Circle',
      problem: 'Find the equation of the common tangent with positive slope to the parabola $y^2 = 8x$ and the circle $x^2 + y^2 = 2$.',
      approach: 'Start with the slope-form tangent to the parabola ($y = mx + a/m$), then force its perpendicular distance from the circle’s center to equal radius $r$.',
      steps: [
        'For $y^2 = 8x$, $a = 2$, so any tangent is $y = mx + \\frac{2}{m}$ (i.e., $m^2 x - my + 2 = 0$).',
        'Tangency to $x^2 + y^2 = 2$ (center $(0,0)$, $r = \\sqrt{2}$): $\\frac{|2/m|}{\\sqrt{1 + m^2}} = \\sqrt{2}$.',
        'Square both sides: $2 = m^2(1 + m^2) \\implies (m^2 + 2)(m^2 - 1) = 0 \\implies m = 1$ (since $m > 0$) $\\implies y = x + 2$.'
      ],
      answer: '$y = x + 2$',
      trap: 'Using the wrong tangency condition $c = a/m$ for $x^2 = 4ay$ (for $x^2 = 4ay$, tangent is $y = mx - am^2$!).'
    }
  ],

  'math-lcd': [
    {
      title: '$1^\\infty$ Indeterminate Form with Taylor Expansion',
      problem: 'Evaluate the limit $L = \\lim_{x \\to 0} \\left(\\frac{\\tan x}{x}\\right)^{1/x^2}$.',
      approach: 'For $\\lim [f(x)]^{g(x)}$ of form $1^\\infty$, jump straight to $e^{\\lim g(x)[f(x) - 1]}$ and plug the 2-term Maclaurin expansion $\\tan x = x + \\frac{x^3}{3}$.',
      steps: [
        'Check form: as $x \\to 0$, $\\frac{\\tan x}{x} \\to 1$ and $\\frac{1}{x^2} \\to \\infty$ ($1^\\infty$ form).',
        'Exponent limit: $E = \\lim_{x \\to 0} \\frac{1}{x^2}\\left(\\frac{\\tan x}{x} - 1\\right) = \\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$.',
        'Using $\\tan x = x + \\frac{x^3}{3} + \\dots$, $E = \\frac{1}{3} \\implies L = e^{1/3}$.'
      ],
      answer: '$e^{1/3}$',
      trap: 'Replacing $\\tan x$ by $x$ inside a subtraction ($\\tan x - x \\to 0$) — NEVER truncate a series when the leading term cancels!'
    },
    {
      title: 'Counting Points of Non-Differentiability of Modulus Sums',
      problem: 'Find the number of points $x \\in \\mathbb{R}$ where $f(x) = |x - 1| + |x^2 - 4|$ is NOT differentiable.',
      approach: 'Check zeros of each $|g(x)|$: a corner occurs at $x_0$ iff $g(x_0) = 0$ AND $g\'(x_0) \\neq 0$ (unless another non-smooth term cancels the jump at the exact same $x_0$).',
      steps: [
        'Zero of $|x - 1|$: $x = 1$ (derivative of inner function $= 1 \\neq 0$; $|x^2 - 4|$ is smooth at $x = 1$) $\\implies$ non-differentiable.',
        'Zeros of $|x^2 - 4|$: $x = -2$ and $x = 2$ (inner derivative $2x = \\pm 4 \\neq 0$; $|x - 1|$ is smooth there) $\\implies$ both non-differentiable.',
        'Total points of non-differentiability: $3$ ($x = -2, 1, 2$).'
      ],
      answer: '$3$ points ($x \\in \\{-2, 1, 2\\}$)',
      trap: 'Assuming EVERY zero of $|g(x)|$ is non-differentiable — a repeated root like $|(x - 1)^2|$ or $x|x|$ IS differentiable at the zero!'
    }
  ],

  'math-aod': [
    {
      title: 'Counting Real Roots via Local Extrema & Sign Table',
      problem: 'Find the number of distinct real roots of $f(x) = x^3 - 3x + 1 = 0$ in the interval $[-2, 2]$.',
      approach: 'Locate stationary points from $f\'(x) = 0$ and evaluate $f$ at those critical points + endpoints; each sign change in a monotonic sub-interval guarantees exactly ONE root.',
      steps: [
        'Derivative: $f\'(x) = 3x^2 - 3 = 0 \\implies$ critical points at $x = -1$ (local max) and $x = +1$ (local min).',
        'Evaluate key values: $f(-2) = -1$, $f(-1) = +3$, $f(1) = -1$, $f(2) = +3$.',
        'Sign flips once on each of $(-2,-1)$, $(-1,1)$, and $(1,2)$ $\\implies$ **$3$ distinct real roots**.'
      ],
      answer: '$3$ distinct real roots',
      trap: 'Only checking $f(-2) \\cdot f(2) < 0$ (IVT) — that tells you "at least $1$ root", NOT how many!'
    },
    {
      title: 'Shortest Distance Between a Parabola and a Non-Intersecting Line',
      problem: 'Find the shortest distance between the parabola $y = x^2 + 1$ and the line $y = 2x - 3$.',
      approach: 'The shortest distance lies along the common normal — simply find the point on the curve where the tangent slope equals the line’s slope!',
      steps: [
        'Line slope $m = 2$. Set curve derivative equal to $m$: $\\frac{dy}{dx} = 2x = 2 \\implies x = 1$.',
        'Closest point on parabola: $P = (1, 1^2 + 1) = (1, 2)$.',
        'Perpendicular distance from $P(1,2)$ to $2x - y - 3 = 0$: $d = \\frac{|2(1) - 2 - 3|}{\\sqrt{2^2 + (-1)^2}} = \\frac{3}{\\sqrt{5}}$.'
      ],
      answer: '$\\frac{3}{\\sqrt{5}}$',
      trap: 'Minimizing vertical distance $(x^2+1)-(2x-3)$ instead of PERPENDICULAR distance (forgetting to divide by $\\sqrt{1+m^2} = \\sqrt{5}$!).'
    }
  ],

  'math-def': [
    {
      title: 'King’s Rule Symmetry Killer',
      problem: 'Evaluate $I = \\int_{\\pi/6}^{\\pi/3} \\frac{dx}{1 + \\sqrt{\\tan x}}$.',
      approach: 'Rewrite $\\tan x = \\sin x / \\cos x$, apply King’s rule ($x \\to a + b - x = \\frac{\\pi}{2} - x$), and add the two integrals — the integrand collapses to $1$!',
      steps: [
        'Rewrite: $I = \\int_{\\pi/6}^{\\pi/3} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx$.',
        'Apply King’s rule ($x \\to \\frac{\\pi}{2} - x$): $I = \\int_{\\pi/6}^{\\pi/3} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.',
        'Add both: $2I = \\int_{\\pi/6}^{\\pi/3} 1\\,dx = \\frac{\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{6} \\implies I = \\frac{\\pi}{12}$.'
      ],
      answer: '$\\frac{\\pi}{12}$',
      trap: 'Forgetting to divide by $2$ at the end (answering $\\frac{\\pi}{6}$ instead of $\\frac{\\pi}{12}$ — the #1 silly mistake on King’s rule!).'
    },
    {
      title: 'Newton–Leibniz Rule Inside a $0/0$ Limit',
      problem: 'Evaluate $\\lim_{x \\to 2} \\frac{\\int_4^{x^2} \\frac{t}{t + 1}\\,dt}{x - 2}$.',
      approach: 'NEVER integrate $\\frac{t}{t+1}$! Confirm $0/0$ form, apply L’Hôpital’s rule, and differentiate the integral directly with Newton–Leibniz.',
      steps: [
        'At $x = 2$, numerator $= \\int_4^4 = 0$ and denominator $= 0$ ($0/0$ form).',
        'Apply L’Hôpital + Leibniz ($\\frac{d}{dx}\\int_4^{x^2} f(t)\\,dt = f(x^2)\\cdot 2x$): $\\lim_{x\\to 2} \\frac{\\frac{x^2}{x^2+1}\\cdot (2x)}{1}$.',
        'Plug $x = 2$: $\\frac{4}{5} \\times 4 = \\frac{16}{5}$.'
      ],
      answer: '$\\frac{16}{5}$',
      trap: 'Forgetting the chain-rule factor $h\'(x) = 2x$ from the upper limit $x^2$, which gives $4/5$ instead of $16/5$!'
    }
  ],

  'math-de': [
    {
      title: 'First-Order Linear DE via Integrating Factor',
      problem: 'Solve the differential equation $x\\frac{dy}{dx} + 2y = x^2$ ($x > 0$), given $y(1) = 1$.',
      approach: 'ALWAYS divide by the leading coefficient $x$ FIRST to reach standard form $\\frac{dy}{dx} + P(x)y = Q(x)$ before computing $\\text{IF} = e^{\\int P\\,dx}$.',
      steps: [
        'Standard form: $\\frac{dy}{dx} + \\frac{2}{x}y = x \\implies \\text{IF} = e^{\\int \\frac{2}{x}dx} = e^{2\\ln x} = x^2$.',
        'Multiply by IF and integrate: $y \\cdot x^2 = \\int x \\cdot x^2\\,dx = \\frac{x^4}{4} + C$.',
        'Use $y(1) = 1$: $1 = \\frac{1}{4} + C \\implies C = \\frac{3}{4} \\implies y = \\frac{x^2}{4} + \\frac{3}{4x^2}$.'
      ],
      answer: '$y = \\frac{x^2}{4} + \\frac{3}{4x^2}$',
      trap: 'Taking $P(x) = 2$ without dividing by $x$ first — that gives $\\text{IF} = e^{2x}$ instead of $x^2$!'
    },
    {
      title: 'Exact Differential Grouping Shortcut ($d(\\tan^{-1}(y/x))$)',
      problem: 'Solve $x\\,dy - y\\,dx = (x^2 + y^2)\\,dx$ subject to $y(1) = 0$.',
      approach: 'Spot the exact differential pattern $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right)$ to integrate in a single line!',
      steps: [
        'Divide both sides by $(x^2 + y^2)$: $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = dx$.',
        'Recognize the exact derivative on LHS: $d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right) = dx$.',
        'Integrate: $\\tan^{-1}\\frac{y}{x} = x + C$. Since $y(1) = 0 \\implies C = -1 \\implies y = x\\tan(x - 1)$.'
      ],
      answer: '$y = x\\tan(x - 1)$',
      trap: 'Confusing $x\\,dy - y\\,dx$ ($d(y/x)$ numerator) with $y\\,dx - x\\,dy$ (opposite sign!).'
    }
  ],

  'math-vectors': [
    {
      title: 'Squaring Trick for Unit Vectors Summing to Zero',
      problem: 'If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors satisfying $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, find the value of $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$.',
      approach: 'Take the dot product of $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ with itself — this classic identity works for ANY known magnitudes $|\\vec{a}|, |\\vec{b}|, |\\vec{c}|$.',
      steps: [
        'Square the magnitude: $|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0$.',
        'Expand: $|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$.',
        'Substitute unit lengths ($1^2 + 1^2 + 1^2 = 3$): $3 + 2S = 0 \\implies S = -\\frac{3}{2}$.'
      ],
      answer: '$-\\frac{3}{2}$',
      trap: 'Forgetting the factor of $2$ in the cross terms and reporting $-3$ instead of $-3/2$.'
    },
    {
      title: 'Vector Triple Product Expansion ("BAC − CAB" Rule)',
      problem: 'Given $\\vec{a} = \\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{j} + \\hat{k}$, and $\\vec{c} = \\hat{k} + \\hat{i}$, compute $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$.',
      approach: 'Use $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$ ("far dot first!") to avoid computing two $3\\times 3$ determinants.',
      steps: [
        'Compute the two dot products: $\\vec{a}\\cdot\\vec{c} = (1)(1) + (1)(0) + (0)(1) = 1$, and $\\vec{a}\\cdot\\vec{b} = 1$.',
        'Apply BAC − CAB: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = 1(\\hat{j} + \\hat{k}) - 1(\\hat{k} + \\hat{i})$.',
        'Simplify: $\\hat{j} - \\hat{i}$ (or $-\\hat{i} + \\hat{j}$).'
      ],
      answer: '$-\\hat{i} + \\hat{j}$',
      trap: 'Treating cross product as associative — $(\\vec{a}\\times\\vec{b})\\times\\vec{c}$ is DIFFERENT and equals $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$!'
    }
  ],

  'math-3d': [
    {
      title: 'Shortest Distance Between Two Skew Lines (Guaranteed 4-Marker)',
      problem: 'Find the shortest distance between the lines $\\vec{r} = (\\hat{i} + 2\\hat{j} + 3\\hat{k}) + \\lambda(\\hat{i} - \\hat{j} + \\hat{k})$ and $\\vec{r} = (2\\hat{i} - \\hat{j} - \\hat{k}) + \\mu(2\\hat{i} + \\hat{j} + 2\\hat{k})$.',
      approach: 'Project $(\\vec{a}_2 - \\vec{a}_1)$ onto the common perpendicular $\\vec{n} = \\vec{b}_1 \\times \\vec{b}_2$: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot\\vec{n}|}{|\\vec{n}|}$.',
      steps: [
        'Compute $\\vec{a}_2 - \\vec{a}_1 = (1, -3, -4)$.',
        'Cross product $\\vec{n} = \\vec{b}_1 \\times \\vec{b}_2 = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\1&-1&1\\\\2&1&2\\end{vmatrix} = (-3, 0, 3) \\implies |\\vec{n}| = 3\\sqrt{2}$.',
        'Dot product: $|(1)(-3) + (-3)(0) + (-4)(3)| = |-15| = 15 \\implies d = \\frac{15}{3\\sqrt{2}} = \\frac{5}{\\sqrt{2}}$.'
      ],
      answer: '$\\frac{5}{\\sqrt{2}}$',
      trap: 'Applying the skew-line formula when $\\vec{b}_1 \\parallel \\vec{b}_2$ ($\\vec{b}_1\\times\\vec{b}_2 = \\vec{0}$!) — for parallel lines use $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$!'
    },
    {
      title: 'Foot of Perpendicular & Mirror Image of a Point in a 3D Line',
      problem: 'Find the foot of the perpendicular $M$ and the image $P\'$ of the point $P(1, 6, 3)$ in the line $\\frac{x}{1} = \\frac{y - 1}{2} = \\frac{z - 2}{3}$.',
      approach: 'Parametrize a general point $M(\\lambda)$ on the line, enforce $\\overrightarrow{PM}\\cdot\\vec{b} = 0$ to solve for $\\lambda$, then reflect via $P\' = 2M - P$.',
      steps: [
        'General point on line: $M(\\lambda, 2\\lambda + 1, 3\\lambda + 2)$; direction vector $\\vec{b} = (1, 2, 3)$.',
        '$\\overrightarrow{PM} = (\\lambda - 1, 2\\lambda - 5, 3\\lambda - 1) \\perp \\vec{b} \\implies 1(\\lambda - 1) + 2(2\\lambda - 5) + 3(3\\lambda - 1) = 0 \\implies 14\\lambda = 14 \\implies \\lambda = 1$.',
        'Foot $M = (1, 3, 5)$; Image $P\' = 2M - P = (2 - 1, 6 - 6, 10 - 3) = (1, 0, 7)$.'
      ],
      answer: 'Foot $M(1, 3, 5)$, Image $P\'(1, 0, 7)$',
      trap: 'Using the line equation directly when it is NOT in standard form (e.g., $\\frac{1 - y}{2}$ has direction $-2$, NOT $+2$!).'
    }
  ],

  'math-trig': [
    {
      title: 'Principal Value Branch Trap: $\\sin^{-1}(\\sin 5)$ & $\\tan^{-1}(2) + \\tan^{-1}(3)$',
      problem: 'Evaluate the exact values of (i) $\\sin^{-1}(\\sin 5)$ (where $5$ is in radians) and (ii) $\\tan^{-1}(2) + \\tan^{-1}(3)$.',
      approach: 'ALWAYS force the output of $\\sin^{-1}$ into $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, and ALWAYS check $xy > 1$ before applying the $\\tan^{-1}x + \\tan^{-1}y$ addition formula!',
      steps: [
        'For $\\sin^{-1}(\\sin 5)$: note $2\\pi \\approx 6.28$, so $5 - 2\\pi \\approx -1.28 \\in [-1.57, 1.57] = [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$. Since $\\sin 5 = \\sin(5 - 2\\pi)$, we get $\\sin^{-1}(\\sin 5) = 5 - 2\\pi$.',
        'For $\\tan^{-1}(2) + \\tan^{-1}(3)$: $x = 2 > 0$, $y = 3 > 0$, and product $xy = 6 > 1$, so we MUST add $\\pi$ to the standard formula.',
        '$\\tan^{-1}(2) + \\tan^{-1}(3) = \\pi + \\tan^{-1}\\left(\\frac{2 + 3}{1 - 6}\\right) = \\pi + \\tan^{-1}(-1) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.'
      ],
      answer: '(i) $5 - 2\\pi$, (ii) $\\frac{3\\pi}{4}$',
      trap: 'Forgetting the $+\\pi$ when $xy > 1$ gives $-\\frac{\\pi}{4}$ — impossible since both $\\tan^{-1}(2)$ and $\\tan^{-1}(3)$ are positive acute angles in $(\\frac{\\pi}{4}, \\frac{\\pi}{2})$!'
    },
    {
      title: 'Range of $a\\sin\\theta + b\\cos\\theta$ & Triple-Angle Product Identity',
      problem: 'Find (i) the range of $f(\\theta) = 3\\sin\\theta - 4\\cos\\theta + 7$, and (ii) the exact value of $\\sin 20^\\circ \\sin 40^\\circ \\sin 60^\\circ \\sin 80^\\circ$.',
      approach: 'Bound $a\\sin\\theta + b\\cos\\theta$ by $\\pm\\sqrt{a^2 + b^2}$, and spot the classic JEE triple-angle triplet $\\sin\\theta\\sin(60^\\circ - \\theta)\\sin(60^\\circ + \\theta) = \\frac{1}{4}\\sin(3\\theta)$.',
      steps: [
        'Amplitude $R = \\sqrt{3^2 + (-4)^2} = 5 \\implies 3\\sin\\theta - 4\\cos\\theta \\in [-5, 5] \\implies f(\\theta) \\in [7 - 5, 7 + 5] = [2, 12]$.',
        'Set $\\theta = 20^\\circ$ in the triple-angle product identity: $\\sin 20^\\circ \\sin 40^\\circ \\sin 80^\\circ = \\frac{1}{4}\\sin(60^\\circ) = \\frac{\\sqrt{3}}{8}$.',
        'Multiply by the remaining factor $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$: $\\frac{\\sqrt{3}}{8} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{3}{16}$.'
      ],
      answer: '(i) $[2, 12]$, (ii) $\\frac{3}{16}$',
      trap: 'Summing $|a| + |b| = 7$ instead of $\\sqrt{a^2 + b^2} = 5$ for the max of $3\\sin\\theta - 4\\cos\\theta$ ($\\sin\\theta$ and $\\cos\\theta$ can NEVER peak simultaneously!).'
    }
  ],

  'math-lines': [
    {
      title: 'Foot of Perpendicular & Mirror Image of a Point in a Straight Line',
      problem: 'Find the foot of the perpendicular $M$ and the mirror image $P\'$ of the point $P(1, 3)$ in the line $x - 2y + 10 = 0$.',
      approach: 'Use the unified single-line ratio formula $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{-k(ax_1 + by_1 + c)}{a^2 + b^2}$ with $k = 1$ for foot and $k = 2$ for image!',
      steps: [
        'Evaluate $ax_1 + by_1 + c = 1(1) - 2(3) + 10 = +5$, and $a^2 + b^2 = 1^2 + (-2)^2 = 5$.',
        'Foot $M(h, k)$ ($k = 1$): $\\frac{h - 1}{1} = \\frac{k - 3}{-2} = \\frac{-1(5)}{5} = -1 \\implies h = 0, k = 5 \\implies M(0, 5)$.',
        'Image $P\'(x\', y\')$ ($k = 2$): $\\frac{x\' - 1}{1} = \\frac{y\' - 3}{-2} = \\frac{-2(5)}{5} = -2 \\implies x\' = -1, y\' = 7 \\implies P\'(-1, 7)$.'
      ],
      answer: 'Foot $M(0, 5)$, Image $P\'(-1, 7)$',
      trap: 'Dropping the minus sign in $\\frac{-2(ax_1+by_1+c)}{a^2+b^2}$ or confusing the $k=1$ (foot) and $k=2$ (image) factors — always verify that $M$ lies on the line!'
    },
    {
      title: 'Perpendicular Distance Between Parallel Lines (Coefficient Matching Trap)',
      problem: 'Find the perpendicular distance between the parallel lines $3x - 4y + 7 = 0$ and $6x - 8y - 11 = 0$.',
      approach: 'NEVER plug $c_1, c_2$ directly into $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ until the coefficients of $x$ and $y$ in BOTH equations are IDENTICAL!',
      steps: [
        'Multiply the first line by $2$ to match coefficients: $6x - 8y + 14 = 0$ and $6x - 8y - 11 = 0$.',
        'Now read $a = 6, b = -8, c_1 = 14, c_2 = -11$, with $\\sqrt{a^2 + b^2} = \\sqrt{36 + 64} = 10$.',
        'Distance $d = \\frac{|14 - (-11)|}{10} = \\frac{25}{10} = \\frac{5}{2} = 2.5\\text{ units}$.'
      ],
      answer: '$d = \\frac{5}{2}$ ($2.5$ units)',
      trap: 'Computing $\\frac{|7 - (-11)|}{\\sqrt{3^2 + 4^2}} = \\frac{18}{5}$ without scaling both equations to identical $(a, b)$ — one of the easiest JEE marks lost to haste!'
    }
  ],

  'math-circles': [
    {
      title: 'Condition for Orthogonal Circles (Leading Coefficient Trap)',
      problem: 'Find the value of $k$ for which the circles $x^2 + y^2 - 4x + 6y + k = 0$ and $2x^2 + 2y^2 + 4x - 8y - 6 = 0$ intersect orthogonally.',
      approach: 'Normalize BOTH circle equations so the coefficients of $x^2$ and $y^2$ equal $+1$ FIRST, then plug $(g, f, c)$ into $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.',
      steps: [
        'Divide the second circle by $2$: $x^2 + y^2 + 2x - 4y - 3 = 0$.',
        'Read parameters: Circle 1 has $(g_1, f_1, c_1) = (-2, 3, k)$; Circle 2 has $(g_2, f_2, c_2) = (1, -2, -3)$.',
        'Apply $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$: $2(-2)(1) + 2(3)(-2) = k + (-3) \\implies -4 - 12 = k - 3 \\implies k = -13$.'
      ],
      answer: '$k = -13$',
      trap: 'Reading $g_2 = 2, f_2 = -4, c_2 = -6$ straight from $2x^2 + 2y^2 + 4x - 8y - 6 = 0$ without dividing by $2$ first!'
    },
    {
      title: 'Counting Common Tangents Between Two Circles',
      problem: 'Find the number of common tangents to the circles $x^2 + y^2 - 4x - 6y - 12 = 0$ and $x^2 + y^2 + 6x + 18y + 26 = 0$.',
      approach: 'Extract centres $C_1, C_2$ and radii $r_1, r_2$, then compare centre distance $d = C_1 C_2$ against $r_1 + r_2$ and $|r_1 - r_2|$: $d > r_1+r_2 \\to 4$, $d = r_1+r_2 \\to 3$, $|r_1-r_2| < d < r_1+r_2 \\to 2$, $d = |r_1-r_2| \\to 1$, $d < |r_1-r_2| \\to 0$.',
      steps: [
        'Circle 1: $C_1(2, 3)$, $r_1 = \\sqrt{2^2 + 3^2 - (-12)} = \\sqrt{25} = 5$.',
        'Circle 2: $C_2(-3, -9)$, $r_2 = \\sqrt{(-3)^2 + (-9)^2 - 26} = \\sqrt{64} = 8$.',
        'Distance $d = \\sqrt{(2 - (-3))^2 + (3 - (-9))^2} = \\sqrt{5^2 + 12^2} = 13$. Since $d = r_1 + r_2 = 13$, the circles touch **externally** $\\implies 3$ common tangents.'
      ],
      answer: '$3$ common tangents (2 direct + 1 transverse)',
      trap: 'Forgetting the minus sign in $r = \\sqrt{g^2 + f^2 - c}$ when $c$ is negative (here $-(-12) = +12$ gives $r_1 = 5$, not $\\sqrt{1} = 1$)!'
    }
  ],

  'math-indef': [
    {
      title: 'Spotting Hidden $\\int e^x [f(x) + f\'(x)]\\,dx = e^x f(x) + C$',
      problem: 'Evaluate $I = \\int e^x \\left(\\frac{x - 1}{(x + 1)^3}\\right) dx$.',
      approach: 'Whenever $e^x$ multiplies a rational function with $(x + a)^n$ in the denominator, express the numerator in terms of $(x + a)$ and split into $f(x) + f\'(x)$!',
      steps: [
        'Rewrite numerator: $x - 1 = (x + 1) - 2$.',
        'Split the fraction: $\\frac{x - 1}{(x + 1)^3} = \\frac{1}{(x + 1)^2} - \\frac{2}{(x + 1)^3}$.',
        'Identify $f(x) = \\frac{1}{(x + 1)^2}$, whose derivative is $f\'(x) = -\\frac{2}{(x + 1)^3}$. Hence $I = \\frac{e^x}{(x + 1)^2} + C$.'
      ],
      answer: '$\\frac{e^x}{(x + 1)^2} + C$',
      trap: 'Jumping into integration by parts twice and drowning in algebra — always check for $e^x[f(x) + f\'(x)]$ first!'
    },
    {
      title: 'Divide-by-$x^2$ Twin Integral Trick ($\\int \\frac{x^2 + 1}{x^4 + x^2 + 1}\\,dx$)',
      problem: 'Evaluate $I = \\int \\frac{x^2 + 1}{x^4 + x^2 + 1}\\,dx$.',
      approach: 'Divide numerator and denominator by $x^2$, then complete the square in the denominator using the OPPOSITE sign to the numerator: $(1 + \\frac{1}{x^2})dx = d(x - \\frac{1}{x})$!',
      steps: [
        'Divide top and bottom by $x^2$: $I = \\int \\frac{1 + 1/x^2}{x^2 + 1 + 1/x^2}\\,dx$.',
        'Substitute $t = x - \\frac{1}{x}$, so $dt = \\left(1 + \\frac{1}{x^2}\\right)dx$ and $x^2 + \\frac{1}{x^2} = t^2 + 2 \\implies x^2 + 1 + \\frac{1}{x^2} = t^2 + 3$.',
        'Integrate: $I = \\int \\frac{dt}{t^2 + (\\sqrt{3})^2} = \\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{t}{\\sqrt{3}}\\right) + C = \\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{x^2 - 1}{\\sqrt{3}\\,x}\\right) + C$.'
      ],
      answer: '$\\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{x^2 - 1}{\\sqrt{3}\\,x}\\right) + C$',
      trap: 'Choosing $t = x + \\frac{1}{x}$ instead of $x - \\frac{1}{x}$ — remember: $+1/x^2$ in numerator ALWAYS pairs with $t = x - 1/x$, and $-1/x^2$ pairs with $t = x + 1/x$!'
    }
  ],

  'math-area': [
    {
      title: 'Area Between Parabola & Line Using Horizontal Strips ($dy$)',
      problem: 'Find the area of the region bounded by the parabola $y^2 = 4x$ and the line $y = 2x - 4$.',
      approach: 'When a parabola opens sideways ($x = f(y)$), integrate along the $y$-axis ($\\int (x_{\\text{right}} - x_{\\text{left}})\\,dy$) to avoid splitting the region into two $dx$ integrals!',
      steps: [
        'Find intersections by substituting $x = \\frac{y + 4}{2}$ into $y^2 = 4x$: $y^2 - 2y - 8 = 0 \\implies (y - 4)(y + 2) = 0 \\implies y = -2, 4$.',
        'Between $y = -2$ and $y = 4$, the line $x_R = \\frac{y + 4}{2}$ lies to the right of the parabola $x_L = \\frac{y^2}{4}$.',
        'Integrate: $A = \\int_{-2}^{4}\\left(\\frac{y + 4}{2} - \\frac{y^2}{4}\\right)dy = \\left[\\frac{y^2}{4} + 2y - \\frac{y^3}{12}\\right]_{-2}^{4} = \\left(12 - \\frac{16}{3}\\right) - \\left(-3 + \\frac{2}{3}\\right) = \\frac{20}{3} + \\frac{7}{3} = 9$.'
      ],
      answer: '$9\\text{ sq. units}$',
      trap: 'Integrating along $dx$ from $x = 1$ to $x = 4$ and forgetting the left lobe from $x = 0$ to $x = 1$ between $+2\\sqrt{x}$ and $-2\\sqrt{x}$!'
    },
    {
      title: 'Area Bounded by a Parabola and Modulus Curve ($y = x^2$ & $y = 2|x|$)',
      problem: 'Find the total area enclosed between the curves $y = x^2$ and $y = 2|x|$.',
      approach: 'Spot even symmetry ($f(-x) = f(x)$) immediately: compute the first-quadrant area ($x \\ge 0$) where $|x| = x$, then DOUBLE it!',
      steps: [
        'Both $y = x^2$ and $y = 2|x|$ are symmetric about the $y$-axis.',
        'For $x \\ge 0$, solve $x^2 = 2x \\implies x = 0$ and $x = 2$. On $[0, 2]$, the line $y = 2x$ lies ABOVE the parabola $y = x^2$.',
        'Total area: $A = 2\\int_0^2 (2x - x^2)\\,dx = 2\\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 2\\left(4 - \\frac{8}{3}\\right) = \\frac{8}{3}\\text{ sq. units}$.'
      ],
      answer: '$\\frac{8}{3}\\text{ sq. units}$',
      trap: 'Forgetting to double for the $x < 0$ half (reporting $\\frac{4}{3}$), or blindly integrating $2x - x^2$ from $-2$ to $+2$ without splitting $|x|$!'
    }
  ]
};


// ===========================================================================
// 21 NEW AT-A-GLANCE COMPARISON TABLES (Zero overlap with SHORT_NOTES_COMPARE)
// ===========================================================================

export const EXTRA_COMPARE_TABLES = {
  // -------------------- PHYSICS (10 New Tables) --------------------
  'phy-electrostatics': {
    title: 'Field $E$ & Potential $V$ Inside vs Outside Spherical Systems',
    headers: ['System (Radius $R$, Charge $Q$)', 'Inside ($r < R$)', 'Surface ($r = R$)', 'Outside ($r > R$)'],
    rows: [
      ['Conducting Sphere / Shell ($E$)', '$0$', '$\\frac{kQ}{R^2}$ (jumps from $0$!)', '$\\frac{kQ}{r^2}$'],
      ['Conducting Sphere / Shell ($V$)', '$\\frac{kQ}{R}$ (constant!)', '$\\frac{kQ}{R}$', '$\\frac{kQ}{r}$'],
      ['Solid Non-Conducting ($E$)', '$\\frac{kQr}{R^3}$ ($\\propto r$)', '$\\frac{kQ}{R^2}$', '$\\frac{kQ}{r^2}$'],
      ['Solid Non-Conducting ($V$)', '$\\frac{kQ}{2R^3}(3R^2 - r^2)$', '$\\frac{kQ}{R}$ ($V_{\\text{center}} = 1.5\\,V_s$)', '$\\frac{kQ}{r}$'],
    ]
  },

  'phy-current': {
    title: 'Electrical Measuring Instruments Master Comparison',
    headers: ['Instrument', 'Connection', 'Ideal Resistance', 'Conversion from Galvanometer ($G, I_g$)'],
    rows: [
      ['Ammeter', 'In Series', '$0\\,\\Omega$', 'Low shunt $S = \\frac{I_g G}{I - I_g}$ in **parallel**'],
      ['Voltmeter', 'In Parallel', '$\\infty$', 'High $R = \\frac{V}{I_g} - G$ in **series**'],
      ['Wheatstone / Meter Bridge', 'Null Method', 'Balanced ($I_g = 0$)', '$\\frac{P}{Q} = \\frac{R}{S} \\implies X = R\\frac{100 - l}{l}$'],
      ['Potentiometer', 'Null Method', '$\\infty$ (draws $0$ current)', '$E_1/E_2 = l_1/l_2$; $r = R\\left(\\frac{l_1}{l_2} - 1\\right)$'],
    ]
  },

  'phy-magnetism': {
    title: 'Magnetic Materials: Diamagnetic vs Paramagnetic vs Ferromagnetic',
    headers: ['Property', 'Diamagnetic', 'Paramagnetic', 'Ferromagnetic'],
    rows: [
      ['Susceptibility $\\chi_m$', 'Small negative ($-10^{-5}$)', 'Small positive ($+10^{-5}$ to $10^{-3}$)', 'Very large positive ($\\gg 10^3$)'],
      ['Relative Permeability $\\mu_r$', '$0 \\le \\mu_r < 1$', '$\\mu_r > 1$ (slightly)', '$\\mu_r \\gg 1$'],
      ['Temperature Dependence', 'Independent of $T$', 'Curie Law: $\\chi \\propto \\frac{1}{T}$', 'Curie–Weiss: $\\chi = \\frac{C}{T - T_c}$ ($T > T_c$)'],
      ['In Non-Uniform $\\vec{B}$', 'Moves strong $\\to$ weak', 'Moves weak $\\to$ strong', 'Pulled strongly weak $\\to$ strong'],
      ['NCERT Examples', 'Bi, Cu, $\\text{H}_2\\text{O}$, $\\text{N}_2$, Si', 'Al, Na, $\\text{O}_2$, $\\text{CuCl}_2$, Pt', 'Fe, Co, Ni, Gd, Alnico'],
    ]
  },

  'phy-emi': {
    title: 'LR Growth/Decay vs RC Charging/Discharging Analogies',
    headers: ['Quantity', 'LR Circuit ($\\tau = L/R$)', 'RC Circuit ($\\tau = RC$)'],
    rows: [
      ['Growth / Charging', '$I(t) = I_0(1 - e^{-t/\\tau})$', '$q(t) = q_0(1 - e^{-t/\\tau})$'],
      ['Decay / Discharging', '$I(t) = I_0 e^{-t/\\tau}$', '$q(t) = q_0 e^{-t/\\tau}$'],
      ['At $t = 0^+$ (just closed)', 'Inductor acts as **Open Circuit** ($I = 0$)', 'Uncharged Cap acts as **Short Circuit** ($V_C = 0$)'],
      ['At $t \\to \\infty$ (steady state)', 'Inductor acts as **Short Circuit** ($V_L = 0$)', 'Capacitor acts as **Open Circuit** ($I = 0$)'],
      ['Stored Energy', '$U_L = \\frac{1}{2}LI^2$', '$U_C = \\frac{1}{2}CV^2 = \\frac{q^2}{2C}$'],
    ]
  },

  'phy-ac': {
    title: 'Pure R vs Pure L vs Pure C vs Series LCR at Resonance',
    headers: ['Circuit Element', 'Impedance / Reactance', 'Phase ($V$ wrt $I$)', 'Avg Power $P$'],
    rows: [
      ['Pure Resistor ($R$)', '$R$ (freq-independent)', '$0^\\circ$ (in phase)', '$V_{\\text{rms}} I_{\\text{rms}} = I_{\\text{rms}}^2 R$'],
      ['Pure Inductor ($L$)', '$X_L = \\omega L$ ($\\propto f$)', '$V$ leads $I$ by $+90^\\circ$', '$0$ (wattless current!)'],
      ['Pure Capacitor ($C$)', '$X_C = \\frac{1}{\\omega C}$ ($\\propto 1/f$)', '$I$ leads $V$ by $+90^\\circ$', '$0$ (wattless current!)'],
      ['Series LCR at Resonance', '$Z_{\\min} = R$ ($\\omega_0 = \\frac{1}{\\sqrt{LC}}$)', '$0^\\circ$ ($\\cos\\phi = 1$)', '$P_{\\max} = \\frac{V_{\\text{rms}}^2}{R}$ ($Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$)'],
    ]
  },

  'phy-ray-optics': {
    title: 'Spherical Mirrors vs Thin Lenses Formula & Sign Quick Reference',
    headers: ['Feature', 'Spherical Mirror', 'Thin Lens'],
    rows: [
      ['Formula', '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$', '$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$'],
      ['Transverse Magnification $m$', '$m = -\\frac{v}{u} = \\frac{f}{f - u}$', '$m = +\\frac{v}{u} = \\frac{f}{f + u}$'],
      ['Power $P$ (in Dioptre)', '$P = -\\frac{1}{f(\\text{m})}$', '$P = +\\frac{1}{f(\\text{m})}$'],
      ['Converging / Diverging Sign', 'Concave $f < 0$; Convex $f > 0$', 'Convex $f > 0$; Concave $f < 0$'],
      ['Immersed in Liquid ($\\mu_l$)', '$f$ **UNCHANGED** (reflection!)', '$f$ changes via Lens Maker’s formula'],
    ]
  },

  'phy-wave-optics': {
    title: 'YDSE Interference vs Single-Slit Fraunhofer Diffraction',
    headers: ['Property', 'YDSE (2 Slits, sep. $d$)', 'Single-Slit Diffraction (width $a$)'],
    rows: [
      ['Maxima Condition', '$d\\sin\\theta = n\\lambda$ ($n = 0,1,2\\dots$)', '$a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$ (secondary max)'],
      ['Minima Condition', '$d\\sin\\theta = (2n-1)\\frac{\\lambda}{2}$', '$a\\sin\\theta = n\\lambda$ ($n = 1,2,3\\dots$)'],
      ['Central Fringe Width', '$\\beta = \\frac{\\lambda D}{d}$ (same as others)', '$2\\beta_0 = \\frac{2\\lambda D}{a}$ (**TWICE** other fringes!)'],
      ['Peak Intensity Pattern', 'All bright fringes equal ($4I_0$)', 'Central max brightest; secondary peaks drop rapidly'],
    ]
  },

  'phy-semiconductors': {
    title: 'Logic Gates Truth Table & Universal Gate Equivalents',
    headers: ['Gate', 'Boolean Expression', 'Output $= 1$ Condition', 'NAND-Only Count'],
    rows: [
      ['NOT', '$Y = \\bar{A}$', 'Input is $0$', '$1$ NAND (tied inputs)'],
      ['AND', '$Y = A \\cdot B$', 'Both $A = 1$ AND $B = 1$', '$2$ NANDs'],
      ['OR', '$Y = A + B$', 'At least one input is $1$', '$3$ NANDs'],
      ['NAND (Universal)', '$Y = \\overline{A \\cdot B}$', 'At least one input is $0$', '$1$ NAND'],
      ['NOR (Universal)', '$Y = \\overline{A + B}$', 'Both $A = 0$ AND $B = 0$', '$4$ NANDs'],
    ]
  },

  'phy-gravitation': {
    title: 'Orbital Velocity, Escape Velocity & Satellite Energies',
    headers: ['Quantity', 'Circular Orbit (radius $r$)', 'Near-Surface Orbit ($r \\approx R$)', 'Key Ratio / Link'],
    rows: [
      ['Orbital Speed $v_o$', '$\\sqrt{\\frac{GM}{r}}$', '$\\sqrt{gR} \\approx 7.9\\text{ km/s}$', '$v_e = \\sqrt{2}\\,v_o$'],
      ['Kinetic Energy $K$', '$+\\frac{GMm}{2r}$', '$+\\frac{1}{2}mgR$', '$K = -E_{\\text{tot}}$'],
      ['Potential Energy $U$', '$-\\frac{GMm}{r}$', '$-mgR$', '$U = 2E_{\\text{tot}} = -2K$'],
      ['Total / Binding Energy', '$E = -\\frac{GMm}{2r}$', '$E = -\\frac{1}{2}mgR$', '$\\text{BE} = |E| = +K$'],
    ]
  },

  'phy-shm': {
    title: 'Standard SHM Oscillators & Effective Time-Period Shortcuts',
    headers: ['Oscillator System', 'Time Period $T$', 'Key JEE Variation / Trap'],
    rows: [
      ['Spring–Block', '$2\\pi\\sqrt{\\frac{m}{k}}$', 'Independent of $g$ (same on Moon or in lift!)'],
      ['Series / Parallel Springs', '$k_s = \\frac{k_1 k_2}{k_1+k_2}$; $k_p = k_1 + k_2$', 'Cutting a spring into $n$ equal parts gives $k\' = nk$'],
      ['Simple Pendulum', '$2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$', 'Long pendulum ($L \\to \\infty$): $T = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx 84.6\\text{ min}$'],
      ['Physical / Compound Pendulum', '$2\\pi\\sqrt{\\frac{I}{mgd}}$', '$d$ = distance from pivot to COM; min $T$ at $d = k_{\\text{cm}}$'],
    ]
  },

  // -------------------- CHEMISTRY (7 New Tables) --------------------
  'chem-atomic': {
    title: 'The Four Quantum Numbers & Orbital Node Master Table',
    headers: ['Quantum No.', 'Symbol & Allowed Values', 'Physical Meaning', 'Quick Formula / Fact'],
    rows: [
      ['Principal', '$n = 1, 2, 3, \\dots$', 'Shell size & energy (H-atom)', 'Max orbitals $= n^2$; max $e^- = 2n^2$'],
      ['Azimuthal', '$l = 0, 1, \\dots, n - 1$', 'Subshell shape ($s,p,d,f$)', 'Orbital ang. mom. $= \\sqrt{l(l+1)}\\frac{h}{2\\pi}$'],
      ['Magnetic', '$m_l = -l, \\dots, 0, \\dots, +l$', 'Orbital orientation in space', 'Total orbitals in subshell $= 2l + 1$'],
      ['Spin', '$m_s = +\\frac{1}{2}$ or $-\\frac{1}{2}$', 'Intrinsic $e^-$ spin', 'Nodes: Radial $= n-l-1$, Angular $= l$'],
    ]
  },

  'chem-thermo': {
    title: 'Gibbs Free Energy Spontaneity Matrix ($\\Delta G = \\Delta H - T\\Delta S$)',
    headers: ['$\\Delta H$', '$\\Delta S$', '$\\Delta G = \\Delta H - T\\Delta S$', 'Spontaneity Behaviour'],
    rows: [
      ['$-$ (Exothermic)', '$+$ (Disorder $\\uparrow$)', 'Always $< 0$', 'Spontaneous at **ALL temperatures**'],
      ['$+$ (Endothermic)', '$-$ (Order $\\uparrow$)', 'Always $> 0$', 'Non-spontaneous at **ALL temperatures**'],
      ['$-$ (Exothermic)', '$-$ (Order $\\uparrow$)', '$< 0$ at low $T$', 'Spontaneous at **LOW $T$** ($T < \\Delta H/\\Delta S$)'],
      ['$+$ (Endothermic)', '$+$ (Disorder $\\uparrow$)', '$< 0$ at high $T$', 'Spontaneous at **HIGH $T$** ($T > \\Delta H/\\Delta S$)'],
    ]
  },

  'chem-equilibrium': {
    title: 'Salt Hydrolysis pH Formulas (298 K Cheat Table)',
    headers: ['Salt Type', 'Example', 'Nature of Soln', 'Exact pH Formula at $298\\text{ K}$'],
    rows: [
      ['Strong Acid + Strong Base', '$\\text{NaCl, KNO}_3$', 'Neutral (no hydrolysis)', '$\\text{pH} = 7$'],
      ['Weak Acid + Strong Base', '$\\text{CH}_3\\text{COONa, NaCN}$', 'Basic ($\\text{pH} > 7$)', '$\\text{pH} = 7 + \\frac{1}{2}(pK_a + \\log C)$'],
      ['Strong Acid + Weak Base', '$\\text{NH}_4\\text{Cl, FeCl}_3$', 'Acidic ($\\text{pH} < 7$)', '$\\text{pH} = 7 - \\frac{1}{2}(pK_b + \\log C)$'],
      ['Weak Acid + Weak Base', '$\\text{CH}_3\\text{COONH}_4$', 'Depends on $pK_a$ vs $pK_b$', '$\\text{pH} = 7 + \\frac{1}{2}(pK_a - pK_b)$ (Indep. of $C$!)'],
    ]
  },

  'chem-solutions': {
    title: 'Ideal Solutions vs Positive & Negative Raoult Deviations',
    headers: ['Property', 'Ideal Solution', 'Positive Deviation', 'Negative Deviation'],
    rows: [
      ['Intermolecular Forces', '$A\\text{–}B = A\\text{–}A, B\\text{–}B$', '$A\\text{–}B < A\\text{–}A, B\\text{–}B$ (weaker)', '$A\\text{–}B > A\\text{–}A, B\\text{–}B$ (stronger / H-bond)'],
      ['$\\Delta H_{\\text{mix}}$ & $\\Delta V_{\\text{mix}}$', '$\\Delta H = 0, \\; \\Delta V = 0$', '$\\Delta H > 0, \\; \\Delta V > 0$', '$\\Delta H < 0, \\; \\Delta V < 0$'],
      ['Azeotrope Formed', 'None', '**Minimum-boiling** azeotrope', '**Maximum-boiling** azeotrope'],
      ['Must-Know NCERT Pairs', 'Benzene+Toluene, $n$-Hexane+$n$-Heptane', 'Ethanol+Acetone, $\\text{CS}_2$+Acetone', '$\\text{CHCl}_3$+Acetone, $\\text{HNO}_3$+$\\text{H}_2\\text{O}$'],
    ]
  },

  'chem-electro': {
    title: 'Conductance, Molar Conductivity & Kohlrausch Dilution Trends',
    headers: ['Parameter', 'Formula & SI Unit', 'Effect of Dilution ($C \\to 0$)', 'Strong vs Weak Electrolyte'],
    rows: [
      ['Conductivity $\\kappa$', '$\\kappa = \\frac{1}{R}\\cdot\\frac{l}{A}$ ($\\text{S m}^{-1}$)', '**DECREASES** (fewer ions/vol)', 'Drops for BOTH on dilution'],
      ['Molar Conductivity $\\Lambda_m$', '$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}$ ($\\text{S cm}^2\\text{mol}^{-1}$)', '**INCREASES** for both', 'Strong: slight linear ($\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}$); Weak: steep rise'],
      ['Degree of Dissociation $\\alpha$', '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$', 'Approaches $1$ at $C \\to 0$', 'Kohlrausch gives $\\Lambda_m^\\circ$ of weak electrolytes indirectly'],
      ['Galvanic vs Electrolytic', 'Anode = Oxidation ALWAYS', 'Galvanic: Anode $(-)$, $\\Delta G < 0$', 'Electrolytic: Anode $(+)$, $\\Delta G > 0$'],
    ]
  },

  'chem-dfblock': {
    title: '$\\text{KMnO}_4$ & $\\text{K}_2\\text{Cr}_2\\text{O}_7$ Oxidizing Behaviour & $n$-Factors',
    headers: ['Reagent & Medium', 'Product Formed', 'Oxidation Change', '$n$-Factor (Eq. Wt $= M/n_f$)'],
    rows: [
      ['$\\text{KMnO}_4$ in Acidic ($\\text{H}^+$)', '$\\text{Mn}^{2+}$ (colourless)', '$+7 \\to +2$', '$5$ ($\\text{I}^- \\to \\text{I}_2$, $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$)'],
      ['$\\text{KMnO}_4$ in Neutral / Faint Alk.', '$\\text{MnO}_2$ (brown ppt)', '$+7 \\to +4$', '$3$ ($\\text{I}^- \\to \\text{IO}_3^-$, $\\text{S}_2\\text{O}_3^{2-} \\to \\text{SO}_4^{2-}$!)'],
      ['$\\text{KMnO}_4$ in Strongly Alkaline', '$\\text{MnO}_4^{2-}$ (green)', '$+7 \\to +6$', '$1$'],
      ['$\\text{K}_2\\text{Cr}_2\\text{O}_7$ in Acidic ($\\text{H}^+$)', '$2\\text{Cr}^{3+}$ (green)', '$+6 \\to +3$ ($\\times 2$ Cr)', '$6$ (orange $\\to$ green; chromyl chloride test!)'],
    ]
  },

  'chem-alcohols': {
    title: 'Distinguishing $1^\\circ$, $2^\\circ$, $3^\\circ$ Alcohols & Phenol (NCERT Tests)',
    headers: ['Test / Reagent', '$1^\\circ$ Alcohol', '$2^\\circ$ Alcohol', '$3^\\circ$ Alcohol'],
    rows: [
      ['Lucas ($\\text{conc. HCl + anhy. ZnCl}_2$)', 'No turbidity at RT', 'Turbidity in **5 min**', '**Immediate** turbidity ($\\text{S}_\\text{N}1$)'],
      ['Hot $\\text{Cu}$ at $573\\text{ K}$', 'Aldehyde (dehydrog.)', 'Ketone (dehydrog.)', '**Alkene** (dehydration!)'],
      ['Victor Meyer Test', '**Red** (blood red)', '**Blue**', '**Colourless** (Mnemonic: **RBC**)'],
      ['Phenol vs Alcohols', 'Neutral $\\text{FeCl}_3$: No colour', 'Neutral $\\text{FeCl}_3$: **Violet** for Phenol', '$\\text{Br}_2(\\text{aq})$: White ppt of $2,4,6$-tribromophenol'],
    ]
  },

  // -------------------- MATHEMATICS (4 New Tables) --------------------
  'math-matrices': {
    title: 'Special Matrices Master Properties ($n \\times n$)',
    headers: ['Matrix Type', 'Defining Condition', 'Determinant $|A|$', 'Key JEE Property'],
    rows: [
      ['Symmetric', '$A^T = A$', 'Any real value', 'Every $M = \\frac{M+M^T}{2} + \\frac{M-M^T}{2}$'],
      ['Skew-Symmetric', '$A^T = -A$', '**$0$ if $n$ is ODD!**', 'Diagonal entries all $0$; $|A| = k^2$ if $n$ even'],
      ['Orthogonal', '$A A^T = I$ ($A^{-1} = A^T$)', '$|A| = \\pm 1$', 'Rows/columns are orthonormal vectors'],
      ['Idempotent / Involutory', '$A^2 = A$ / $A^2 = I$', '$0$ or $1$ / $\\pm 1$', 'Nilpotent ($A^k = O$): $|A| = 0$, $\\text{tr}(A) = 0$'],
    ]
  },

  'math-vectors': {
    title: 'Dot Product vs Cross Product vs Scalar & Vector Triple Products',
    headers: ['Operation', 'Formula', 'Output Type', 'Geometric Meaning / Zero Condition'],
    rows: [
      ['Dot Product $\\vec{a}\\cdot\\vec{b}$', '$|\\vec{a}||\\vec{b}|\\cos\\theta$', 'Scalar', 'Projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$; zero $\\iff \\vec{a}\\perp\\vec{b}$'],
      ['Cross Product $\\vec{a}\\times\\vec{b}$', '$|\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}$', 'Vector ($\\perp$ both)', 'Area of $\\parallel$gram $= |\\vec{a}\\times\\vec{b}|$; zero $\\iff \\vec{a}\\parallel\\vec{b}$'],
      ['Box Product $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$', '$\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$', 'Scalar', 'Volume of $\\parallel$piped; zero $\\iff$ **coplanar**'],
      ['VTP $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$', '$(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$', 'Vector in plane of $\\vec{b},\\vec{c}$', 'NOT associative! Always check parentheses'],
    ]
  },

  'math-3d': {
    title: '3D Geometry Distances, Angles & Line Relationships Cheat Sheet',
    headers: ['3D Pair / Query', 'Standard Vector Formula', 'Key Trap to Watch'],
    rows: [
      ['Angle Between 2 Lines', '$\\cos\\theta = \\frac{|\\vec{b}_1\\cdot\\vec{b}_2|}{|\\vec{b}_1||\\vec{b}_2|}$', 'Rewrite $\\frac{1-y}{2}$ as $\\frac{y-1}{-2}$ before reading $\\vec{b}$!'],
      ['Skew Lines Shortest Dist.', '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$', 'Intersecting lines $\\iff d = 0$ (and $\\vec{b}_1 \\nparallel \\vec{b}_2$)'],
      ['Parallel Lines Distance', '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$', 'Never use skew formula when $\\vec{b}_1 \\parallel \\vec{b}_2$ ($0/0$!)'],
      ['Point to Line Distance', '$d = \\frac{|(\\vec{p} - \\vec{a})\\times\\vec{b}|}{|\\vec{b}|}$', 'Foot $M$ satisfies $\\overrightarrow{PM}\\cdot\\vec{b} = 0$; Image $P\' = 2M - P$'],
    ]
  },

  'math-prob': {
    title: 'Probability Rules: Independent vs Mutually Exclusive vs Conditional',
    headers: ['Concept', 'Exact Equation', 'When to Apply', 'Classic JEE Confusion'],
    rows: [
      ['Mutually Exclusive', '$P(A \\cap B) = 0$', '$A, B$ cannot occur together', 'Non-empty mutually exclusive events are **NEVER** independent!'],
      ['Independent Events', '$P(A \\cap B) = P(A)\\cdot P(B)$', 'Outcome of $A$ does not affect $B$', '$P(A\\cup B) = 1 - P(\\bar{A})P(\\bar{B})$'],
      ['Conditional Probability', '$P(A|B) = \\frac{P(A\\cap B)}{P(B)}$', 'Reduced sample space given $B$', '$P(A|B) \\neq P(B|A)$ in general'],
      ['Bayes’ Theorem', '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}$', 'Finding cause given observed outcome', 'Always draw a quick 2-level probability tree'],
    ]
  },

  // -------------------- ADDITIONAL PHYSICS (8 Tables — 100% Coverage) --------------------
  'phy-units': {
    title: 'Dimensional Twin Pairs, Error Propagation & Precision Instruments',
    headers: ['Category / Concept', 'Core Formula / Dimension', 'JEE High-Frequency Pairs / Rule', 'Classic Exam Trap'],
    rows: [
      ['Energy / Torque / Work', '$[ML^2T^{-2}]$', 'Work, Torque, Heat, $PV$, $\\frac{1}{2}LI^2$, $\\frac{1}{2}CV^2$', 'Torque is a **vector**, Work is a **scalar** (same dim!)'],
      ['Action / Angular Mom.', '$[ML^2T^{-1}]$', 'Planck’s constant $h$, Angular momentum $L$', 'Dimensionless pairs: Strain, $\\theta$, $\\mu$, $\\chi$, Reynolds no.'],
      ['Time-Constant Twins', '$[T]$', '$RC$, $L/R$, $\\sqrt{LC}$, $\\sqrt{l/g}$', 'Speed of light $c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\implies [LT^{-1}]$'],
      ['Error Propagation ($Z = A^p B^q / C^r$)', '$\\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}$', 'Max error ALWAYS **adds** (never subtract!)', 'For $Z = A \\pm B$: absolute errors add ($\\Delta Z = \\Delta A + \\Delta B$)'],
      ['Vernier vs Screw Gauge', '$\\text{LC}_{\\text{VC}} = 1\\text{ MSD} - 1\\text{ VSD}$', '$\\text{LC}_{\\text{SG}} = \\frac{\\text{Pitch}}{\\text{No. of CSD}}$', 'True Reading $= \\text{Observed} - (\\text{Zero Error with sign})$'],
    ]
  },

  'phy-kinematics': {
    title: '1D Motion Graphs ($x\\text{–}t, v\\text{–}t, a\\text{–}t$) & 2D Projectile / Relative Motion',
    headers: ['Motion / Graph', 'Slope Gives', 'Area Under Curve Gives', 'Key JEE Formula / Shortcut'],
    rows: [
      ['Position–Time ($x\\text{–}t$)', 'Instantaneous velocity $v = \\frac{dx}{dt}$', 'No physical meaning', 'Concave up $\\implies a > 0$; turning point at slope $= 0$'],
      ['Velocity–Time ($v\\text{–}t$)', 'Instantaneous accel. $a = \\frac{dv}{dt}$', 'Signed $= \\Delta x$; $|\\text{Area}| =$ Distance', 'Constant $a$: $s_n = u + \\frac{a}{2}(2n - 1)$ (Galileo $1:3:5$)'],
      ['Accel.–Time ($a\\text{–}t$)', 'Jerk $\\frac{da}{dt}$', 'Change in velocity $\\Delta v = v_f - v_i$', 'For $a = f(x)$: use $v\\frac{dv}{dx} = a \\implies \\frac{v^2-u^2}{2} = \\int a\\,dx$'],
      ['Ground-to-Ground Projectile', 'Trajectory: $y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$', '$T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$', 'At top: $v = u\\cos\\theta$, $a = g\\downarrow$; $R_{\\max}$ at $\\theta = 45^\\circ$ ($4H = R\\tan\\theta$)'],
      ['River–Boat Relative Motion', 'Shortest time: steer $\\perp$ bank ($t = d/v_b$)', 'Shortest path ($0$ drift): $\\sin\\theta = v_r / v_b$', 'Rain–Man: $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$ (tilt umbrella into $-\\vec{v}_{rm}$!)'],
    ]
  },

  'phy-nlm': {
    title: 'Friction Regimes, Pseudo Force & Circular Banking Master Comparison',
    headers: ['Force / System', 'Magnitude Formula', 'Direction / Condition', 'JEE High-ROI Trap'],
    rows: [
      ['Static Friction ($f_s$)', '$0 \\le f_s \\le \\mu_s N$ (self-adjusting!)', 'Opposes **impending** relative slip', 'NEVER blindly put $f_s = \\mu_s N$; check if $F_{\\text{ext}} < f_{s,\\max}$!'],
      ['Kinetic Friction ($f_k$)', '$f_k = \\mu_k N$ (constant, $\\mu_k < \\mu_s$)', 'Opposes **actual** relative velocity', 'Angle of repose $\\theta_r = \\tan^{-1}(\\mu_s)$'],
      ['Pseudo Force ($\\vec{F}_p$)', '$\\vec{F}_p = -m\\vec{a}_{\\text{frame}}$', 'Opposite to frame acceleration', 'Apply ONLY in **non-inertial** frame (e.g. accelerating lift/wedge)'],
      ['String Constraint & Pulleys', '$\\sum \\vec{T}\\cdot\\vec{a} = 0$ (virtual work)', 'Ideal massless string: uniform $T$', 'Spring force $kx$ does **NOT** jump instantly when a string is cut!'],
      ['Banked Road (angle $\\theta$, radius $R$)', 'Optimum (no friction): $v = \\sqrt{Rg\\tan\\theta}$', 'With $\\mu$: $v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}}$', 'Flat road: $v_{\\max} = \\sqrt{\\mu Rg}$; Conical pendulum: $T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$'],
    ]
  },

  'phy-wep': {
    title: 'Conservative vs Non-Conservative Forces & Vertical Circular Motion Thresholds',
    headers: ['Topic / Condition', 'Key Equation', 'Physical Meaning / Test', 'Critical JEE Value / Trap'],
    rows: [
      ['Work–Energy Theorem', '$W_{\\text{all}} = W_c + W_{nc} + W_{\\text{ext}} = \\Delta K$', 'Valid in ALL frames (incl. pseudo work)', 'Static friction can do $+$, $-$, or $0$ work on a single block!'],
      ['Conservative Force', '$\\vec{F} = -\\nabla U$; $\\oint \\vec{F}\\cdot d\\vec{r} = 0$', 'Path-independent; $\\Delta U = -W_c$', 'Gravity, Spring, Electrostatic; Friction is **non-conservative**'],
      ['Equilibrium via $U(x)$', '$F = -\\frac{dU}{dx} = 0$', 'Stable: $\\frac{d^2U}{dx^2} > 0$; Unstable: $< 0$', 'Neutral equilibrium: $\\frac{d^2U}{dx^2} = 0$ ($U =$ const)'],
      ['Vertical Circle (String, radius $R$)', '$T_{\\text{bot}} - T_{\\text{top}} = 6mg$ (always!)', 'Complete loop: $v_{\\text{bot}} \\ge \\sqrt{5gR}$', '$v_{\\text{mid}} = \\sqrt{3gR}$, $v_{\\text{top}} = \\sqrt{gR}$; leaves circle if $\\sqrt{2gR} < v_0 < \\sqrt{5gR}$'],
      ['Vertical Circle (Light Rod)', 'Rod can push ($T$ can be $< 0$)', 'Complete loop: $v_{\\text{bot}} \\ge \\sqrt{4gR} = 2\\sqrt{gR}$', 'At top, $v_{\\text{top}} = 0$ is enough (no slackening!)'],
    ]
  },

  'phy-com': {
    title: 'Collisions ($e$-Classification) & Standard Rigid-Body COM Positions',
    headers: ['Collision / Body', 'Coefficient $e$ & Momentum', 'Kinetic Energy $K$ Behaviour', 'Direct JEE Shortcut'],
    rows: [
      ['Perfectly Elastic', '$e = 1$; $\\vec{p}$ conserved', '$K_i = K_f$ ($\\Delta K = 0$)', 'Equal masses ($m_1 = m_2$): velocities **exchange** cleanly!'],
      ['Inelastic ($0 < e < 1$)', '$e = \\frac{v_2 - v_1}{u_1 - u_2}$; $\\vec{p}$ conserved', '$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu(u_1 - u_2)^2(1 - e^2)$', 'Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$; rebounds to $h_n = e^{2n} h_0$'],
      ['Perfectly Inelastic', '$e = 0$; bodies stick together', 'Maximum possible $K$ loss', '$v_f = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} = v_{\\text{cm}}$; $\\Delta K = \\frac{1}{2}\\mu(u_1 - u_2)^2$'],
      ['Semicircular Wire / Disc', 'Ring: $\\frac{2R}{\\pi}$; Disc: $\\frac{4R}{3\\pi}$', 'Measured from geometric centre', 'Hollow hemisphere: $\\frac{R}{2}$; Solid hemisphere: $\\frac{3R}{8}$'],
      ['Hollow vs Solid Cone (height $h$)', 'Hollow cone: $\\frac{h}{3}$ from base', 'Solid cone: $\\frac{h}{4}$ from base', 'Triangular lamina: $\\frac{h}{3}$ from base (centroid)'],
    ]
  },

  'phy-solids-fluids': {
    title: 'Elastic Moduli, Fluid Dynamics & Surface Tension Excess Pressure Master Table',
    headers: ['Property / Phenomenon', 'Core Formula', 'Units / Dependence', 'High-Yield JEE Insight / Trap'],
    rows: [
      ['Elastic Moduli ($Y, B, \\eta$)', '$Y = \\frac{FL}{A\\Delta L}$; $B = -\\frac{\\Delta P}{\\Delta V/V}$; $\\eta = \\frac{F}{A\\theta}$', '$\\text{N m}^{-2}$ (Pa); $U/V = \\frac{1}{2}\\times\\text{stress}\\times\\text{strain}$', 'Elongation under own weight: $\\Delta L = \\frac{MgL}{2AY}$ (factor of $1/2$!)'],
      ['Hydrostatics & Buoyancy', '$P = P_0 + \\rho g h$; $F_B = \\rho_l V_{\\text{sub}} g$', 'Pascal’s law: $F_1/A_1 = F_2/A_2$', 'Floating ice melts in water: level **unchanged**; in denser brine: level **rises**'],
      ['Bernoulli & Torricelli', '$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$', 'Efflux speed: $v = \\sqrt{2gh}$', 'Max horizontal range of hole at $h = H/2$ ($R_{\\max} = H$)'],
      ['Viscosity & Stokes’ Law', '$F_v = 6\\pi\\eta r v$; $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$', '$v_T \\propto r^2$; $N_R = \\frac{\\rho v D}{\\eta}$', 'Poiseuille flow rate $Q = \\frac{\\pi \\Delta P r^4}{8\\eta L}$ ($Q \\propto r^4$!)'],
      ['Surface Tension & Capillarity', 'Drop: $\\Delta P = \\frac{2T}{R}$; Soap bubble: $\\frac{4T}{R}$', 'Capillary rise: $h = \\frac{2T\\cos\\theta}{\\rho g r}$', 'Insufficient tube length ($L < h$): liquid NEVER overflows; $\\cos\\theta\' = \\frac{L}{h}\\cos\\theta$'],
    ]
  },

  'phy-waves': {
    title: 'Travelling vs Standing Waves & Open vs Closed Organ Pipes Comparison',
    headers: ['Feature / System', 'Travelling Wave', 'Standing Wave (Closed / Open Pipe)', 'JEE Shortcut / Formula'],
    rows: [
      ['Wave Equation', '$y = A\\sin(\\omega t \\mp kx)$', '$y = 2A\\sin(kx)\\cos(\\omega t)$', 'Wave speed $v = \\frac{\\omega}{k} = \\sqrt{\\frac{T}{\\mu}}$ (string), $\\sqrt{\\frac{\\gamma RT}{M}}$ (gas)'],
      ['Energy & Phase', 'Energy flows at $v$; phase varies continuously', 'Zero net energy flow; all points between nodes in **same phase**', 'Node-to-node $= \\lambda/2$; Node-to-antinode $= \\lambda/4$'],
      ['Open Organ Pipe ($L$)', 'Antinodes at BOTH ends', 'ALL harmonics present ($1:2:3:\\dots$)', '$f_n = \\frac{nv}{2(L + 2e)}$; end correction $e \\approx 0.6r$ each end'],
      ['Closed Organ Pipe ($L$)', 'Node at closed, antinode at open', 'ONLY **ODD** harmonics ($1:3:5:\\dots$)', '$f_m = \\frac{(2m-1)v}{4(L + e)}$; $f_{\\text{open}} = 2 f_{\\text{closed}}$ (same $L$)'],
      ['Beats & Doppler Effect', '$f_{\\text{beat}} = |f_1 - f_2|$', '$f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$', 'Waxing a prong **lowers** $f$; filing a prong **raises** $f$!'],
    ]
  },

  'phy-experimental': {
    title: 'JEE Main Practical Physics Apparatus: Least Counts & Core Formulas',
    headers: ['Experiment / Instrument', 'Key Working Formula', 'Typical Least Count / Precision', 'Most-Tested JEE Error / Trap'],
    rows: [
      ['Vernier Callipers', '$\\text{Total} = \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - \\text{ZE}$', '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = 0.01\\text{ cm}$', 'Check non-standard cases: $n\\text{ VSD} = (n-1)\\text{ MSD}$ vs $(n-2)\\text{ MSD}$'],
      ['Screw Gauge / Spherometer', '$\\text{Pitch} = \\frac{\\text{dist. moved}}{\\text{rotations}}$; $\\text{LC} = \\frac{\\text{Pitch}}{\\text{CSD}}$', '$\\text{LC} = 0.01\\text{ mm} = 0.001\\text{ cm}$', 'Negative ZE: zero of circular scale is **above** reference line'],
      ['Searle’s Apparatus ($Y$)', '$Y = \\frac{MgL}{\\pi r^2 \\Delta l}$', 'Max error: $\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta r}{r} + \\frac{\\Delta(\\Delta l)}{\\Delta l}$', 'Diameter/radius error carries a factor of **$2$**!'],
      ['Resonance Column Tube', '$v = 2f(l_2 - l_1)$; $e = \\frac{l_2 - 3l_1}{2}$', 'Eliminates end correction $e$ via $l_2 - l_1 = \\lambda/2$', 'First resonance $l_1 + e = \\lambda/4$; Second $l_2 + e = 3\\lambda/4$'],
      ['Meter Bridge & Optical Bench', '$X = R\\frac{100 - l}{l}$; $f = \\frac{uv}{u - v}$ (mirror/lens)', 'Min fractional error in $X$ at $l = 50\\text{ cm}$!', 'Parallax error in optical bench; end resistance in meter bridge'],
    ]
  },

  // -------------------- ADDITIONAL CHEMISTRY (6 Tables — 100% Coverage) --------------------
  'chem-mole': {
    title: 'Concentration Terms Master Comparison & Conversion Formulas',
    headers: ['Concentration Term', 'Definition Formula', 'Temp. Dependent?', 'Quick Conversion Bridge'],
    rows: [
      ['Molarity ($M$)', '$\\frac{n_{\\text{solute}}}{V_{\\text{solution}}(\\text{L})}$', '**YES** (volume changes with $T$)', '$M = \\frac{10 \\times d \\times (\\%\\text{w/w})}{M_{\\text{solute}}}$; Dilution: $M_1 V_1 = M_2 V_2$'],
      ['Molality ($m$)', '$\\frac{n_{\\text{solute}}}{W_{\\text{solvent}}(\\text{kg})}$', '**NO** (pure mass ratio)', '$m = \\frac{1000 M}{1000 d - M\\cdot M_2} = \\frac{\\chi_2 \\times 1000}{(1-\\chi_2)M_1}$'],
      ['Normality ($N$)', '$\\frac{\\text{gm-equivalents}}{V_{\\text{solution}}(\\text{L})} = M \\times n_f$', '**YES**', 'Equivalence law: $N_1 V_1 = N_2 V_2$ (always $1:1$ in equivalents!)'],
      ['Mole Fraction ($\\chi_i$)', '$\\frac{n_i}{n_1 + n_2 + \\dots}$ ($\\sum \\chi_i = 1$)', '**NO**', 'Unitless; ideal gas partial pressure $p_i = \\chi_i P_{\\text{tot}}$'],
      ['Volume Strength of $\\text{H}_2\\text{O}_2$', 'Vol. of $\\text{O}_2$ (L at STP) per $1\\text{ L}$ soln', '**YES**', '$\\text{Vol. Strength} = 11.35 \\times M = 5.675 \\times N$ (old STP: $11.2M, 5.6N$)'],
    ]
  },

  'chem-periodic': {
    title: 'Periodic Trends & Must-Know NCERT Exceptions (JEE Main Traps)',
    headers: ['Property', 'Across Period ($L \\to R$)', 'Down Group ($T \\to B$)', 'Top NCERT Exceptions (Direct PYQs!)'],
    rows: [
      ['Atomic / Ionic Radius', 'Decreases ($Z_{\\text{eff}} \\uparrow$)', 'Increases (shells $\\uparrow$)', 'Isoelectronic: $\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+}$; $\\text{Ga} < \\text{Al}$ (d-contraction!)'],
      ['Ionisation Enthalpy ($\\text{IE}_1$)', 'Increases generally', 'Decreases generally', '$\\text{Be} > \\text{B}$ ($2s^2$ vs $2p^1$), $\\text{N} > \\text{O}$ (half-filled $2p^3$!), $\\text{Tl} > \\text{In}$'],
      ['Electron Gain Enthalpy ($\\Delta_{eg}H$)', 'More negative ($L \\to R$)', 'Less negative ($T \\to B$)', '**$\\text{Cl} > \\text{F}$**, $\\text{S} > \\text{O}$, $\\text{P} > \\text{N}$ ($2p$ inter-electronic repulsion!); Noble gases $> 0$'],
      ['Electronegativity (Pauling)', 'Increases ($\\text{F} = 4.0$ max)', 'Decreases ($\\text{Cs}$ min)', 'Hybridisation order: $sp > sp^2 > sp^3$; $\\text{F} > \\text{O} > \\text{N} \\approx \\text{Cl}$'],
      ['Nature of Oxides', 'Basic $\\to$ Amphoteric $\\to$ Acidic', 'Basicity $\\uparrow$ (metals)', 'Amphoteric: $\\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{BeO}, \\text{PbO}, \\text{SnO}$; Neutral: $\\text{CO, NO, N}_2\\text{O}$'],
    ]
  },

  'chem-pblock': {
    title: 'p-Block Groups 13–18: Inert Pair Effect, Oxoacids & Key Trends',
    headers: ['Group', 'Stable Oxidation States', 'Hydride / Halide Trend', 'Top NCERT JEE Main Fact'],
    rows: [
      ['Group 13 ($\\text{B} \\to \\text{Tl}$)', '$+3$; **$+1$** more stable for $\\text{Tl}$', 'Lewis acidity: $\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$', 'Back-bonding weakens $\\text{BF}_3$; $\\text{B}_2\\text{H}_6$ has two $3c\\text{–}2e$ banana bonds'],
      ['Group 14 ($\\text{C} \\to \\text{Pb}$)', '$+4$; **$+2$** more stable for $\\text{Pb}$', '$\\text{PbCl}_4$ is a strong oxidizer ($\\to \\text{Pb}^{2+}$)', 'Catenation: $\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn}$; $\\text{CO}_2$ gas vs $\\text{SiO}_2$ 3D network'],
      ['Group 15 ($\\text{N} \\to \\text{Bi}$)', '$-3, +3, +5$; $\\text{Bi}^{3+} > \\text{Bi}^{5+}$', 'Basicity: $\\text{NH}_3 > \\text{PH}_3 > \\text{AsH}_3 > \\text{SbH}_3$', 'Boiling pt: $\\text{BiH}_3 > \\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$; $\\text{H}_3\\text{PO}_2$ monobasic'],
      ['Group 16 ($\\text{O} \\to \\text{Po}$)', '$-2, +4, +6$', 'Acidity & Reducing power: $\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$', 'S–S bond in $\\text{H}_2\\text{S}_2\\text{O}_7$ (none, S–O–S); $\\text{H}_2\\text{S}_2\\text{O}_8$ has O–O peroxide link!'],
      ['Groups 17 & 18', 'Halogens $-1$ to $+7$; $\\text{Xe}$ $+2,+4,+6,+8$', 'Bond dissoc. $E$: **$\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2$**', 'Oxoacid strength: $\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4$; $\\text{XeF}_4$ sq. planar'],
    ]
  },

  'chem-salt': {
    title: 'Qualitative Salt Analysis: Cation Groups (0–VI) & Confirmatory Tests',
    headers: ['Cation Group', 'Cations Included', 'Group Reagent', 'Precipitate Form & Key Colour / Test'],
    rows: [
      ['Group 0 & I', '$\\text{NH}_4^+$ (Gr 0); $\\text{Pb}^{2+}, \\text{Ag}^+, \\text{Hg}_2^{2+}$ (Gr I)', 'Gr 0: $\\text{NaOH}, \\Delta$; Gr I: **dil. $\\text{HCl}$**', '$\\text{NH}_4^+$: Nessler’s $\\to$ brown ppt; Gr I: White chlorides ($\\text{PbCl}_2$ hot-water soluble)'],
      ['Group II', '$\\text{Pb}^{2+}, \\text{Cu}^{2+}, \\text{Bi}^{3+}, \\text{Cd}^{2+}, \\text{As}^{3+}, \\text{Sb}^{3+}, \\text{Sn}^{2+}$', '$\\text{H}_2\\text{S}$ gas in **dil. $\\text{HCl}$** (low $[\\text{S}^{2-}]$)', 'Sulphides: $\\text{CuS, PbS}$ black; $\\text{CdS, As}_2\\text{S}_3$ yellow; $\\text{Sb}_2\\text{S}_3$ orange'],
      ['Group III', '$\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$', '$\\text{NH}_4\\text{OH}$ in excess $\\text{NH}_4\\text{Cl}$', 'Hydroxides: $\\text{Fe(OH)}_3$ reddish-brown, $\\text{Al(OH)}_3$ white gel, $\\text{Cr(OH)}_3$ green'],
      ['Group IV', '$\\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Co}^{2+}, \\text{Ni}^{2+}$', '$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$ (high $[\\text{S}^{2-}]$)', 'Sulphides: $\\text{ZnS}$ white, $\\text{MnS}$ buff/pink, $\\text{CoS, NiS}$ black ($\\text{Ni}^{2+}$+DMG $\\to$ rosy red!)'],
      ['Group V & VI', '$\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$ (Gr V); $\\text{Mg}^{2+}$ (Gr VI)', 'Gr V: $(\\text{NH}_4)_2\\text{CO}_3$ + $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', 'White carbonates; Flame: $\\text{Ba}$ apple-green, $\\text{Sr}$ crimson, $\\text{Ca}$ brick-red; Anion Brown Ring: $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$'],
    ]
  },

  'chem-hydrocarbons': {
    title: 'Alkane vs Alkene vs Alkyne: Key NCERT Reactions, Tests & Stereochemistry',
    headers: ['Reaction / Test', 'Alkane ($\\text{C}_n\\text{H}_{2n+2}$)', 'Alkene ($\\text{C}_n\\text{H}_{2n}$)', 'Alkyne ($\\text{C}_n\\text{H}_{2n-2}$)'],
    rows: [
      ['Characteristic Mech.', 'Free-radical substitution ($\\text{X}_2/h\\nu$)', 'Electrophilic addition ($\\text{E}^+$)', 'Electrophilic addn + acidic terminal $\\text{H}$'],
      ['$\\text{Br}_2 / \\text{CCl}_4$ & Baeyer’s', 'No reaction (no decolourisation)', 'Decolourises both (**anti** $\\text{Br}_2$; **syn** diol)', 'Decolourises both (2 eq. $\\text{Br}_2$; diketone/acid)'],
      ['Hydration ($\\text{H}_2\\text{O}$)', 'No reaction', 'Acid: Mark. (rearranges); HBO: anti-Mark. (**syn**)', '$\\text{Hg}^{2+}/\\text{H}^+$: $\\text{C}_2\\text{H}_2 \\to \\text{CH}_3\\text{CHO}$; others $\\to$ Ketone'],
      ['Selective Reduction', '—', '$\\text{H}_2/\\text{Ni}$ gives alkane', 'Lindlar ($\\text{Pd/BaSO}_4$) $\\to$ **cis**; $\\text{Na/NH}_3(l)$ $\\to$ **trans**'],
      ['Terminal Test / Aromatization', '$\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3, 773\\text{ K}$: $n$-hexane $\\to$ Benzene', 'Ozonolysis ($\\text{O}_3, \\text{Zn/H}_2\\text{O}$): cleaves $\\text{C=C}$ to $\\text{C=O}$', 'Terminal only: Ammoniacal $\\text{AgNO}_3$ (white) & $\\text{Cu}_2\\text{Cl}_2$ (red ppt)'],
    ]
  },

  'chem-biomolecules': {
    title: 'Carbohydrates, Amino Acids, Nucleic Acids & Vitamins (NCERT Cheat Table)',
    headers: ['Biomolecule Class', 'Key Structural Feature', 'Diagnostic Test / Link', 'Must-Know NCERT Facts (Direct PYQs)'],
    rows: [
      ['Reducing vs Non-Reducing Sugars', 'Free hemiacetal ($\\text{C}_1$/$\\text{C}_2$–OH)', 'Reduces Tollens’ & Fehling’s', 'All monosaccharides + Maltose & Lactose = Reducing; **Sucrose = NON-reducing!**'],
      ['Disaccharide Linkages', 'Glycosidic bond between anomeric C', 'Hydrolysis products', 'Sucrose: $\\alpha$-Glc($\\text{C}_1$)–$\\beta$-Fru($\\text{C}_2$); Maltose: $\\alpha$-Glc(1–4); Lactose: $\\beta$-Gal(1–4)Glc'],
      ['Amino Acids & Proteins', 'Zwitterion at isoelectric point ($\\text{pI}$)', 'Peptide ($-\\text{CONH}-$) bond', 'All natural $\\alpha$-AA chiral EXCEPT **Glycine**; Denaturation breaks $2^\\circ/3^\\circ$ (NOT $1^\\circ$!)'],
      ['DNA vs RNA', 'DNA: 2-deoxyribose, double helix', 'H-bonds: $\\text{A=T}$ (2), $\\text{G}\\equiv\\text{C}$ (3)', 'RNA has **Uracil (U)** instead of Thymine (T); single-stranded'],
      ['Vitamins (Solubility)', 'Fat-soluble: **A, D, E, K**', 'Water-soluble: **B-complex & C**', 'Deficiencies: $\\text{B}_1$ Beri-beri, $\\text{B}_{12}$ Pernicious anaemia (has **Co**), C Scurvy, D Rickets'],
    ]
  },

  // -------------------- ADDITIONAL MATHEMATICS (15 Tables — 100% Coverage) --------------------
  'math-sets': {
    title: 'Relations & Functions Counting Formulas ($|A| = m, |B| = n$)',
    headers: ['Structure / Property', 'Defining Condition', 'Exact Count Formula', 'Common JEE Pitfall'],
    rows: [
      ['All / Reflexive Relations on $A$ ($n$)', 'Reflexive: $(a,a) \\in R \\; \\forall a \\in A$', 'All: $2^{n^2}$; Reflexive: $2^{n^2 - n}$', 'Anti-symmetric $\\neq$ “not symmetric”!'],
      ['Symmetric Relations on $A$ ($n$)', '$(a,b) \\in R \\implies (b,a) \\in R$', '$2^{n(n+1)/2}$', 'Both reflexive & symmetric: $2^{n(n-1)/2}$'],
      ['Equivalence Relations on $A$', 'Reflexive + Symmetric + Transitive', 'Bell number $B_n$ ($B_3 = 5, B_4 = 15$)', 'Smallest eq. rel. = Identity; Largest = $A \\times A$'],
      ['One-One (Injective) $A \\to B$', '$f(x_1) = f(x_2) \\implies x_1 = x_2$', '$^nP_m = \\frac{n!}{(n-m)!}$ (if $n \\ge m$, else $0$)', 'Strictly monotonic continuous function is ALWAYS one-one'],
      ['Onto (Surjective) $A \\to B$', 'Range $=$ Codomain ($m \\ge n$)', '$\\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n - r)^m$', 'Bijective ($m = n$): $n!$; Total functions: $n^m$'],
    ]
  },

  'math-quadratic': {
    title: 'Location of Roots Conditions for $f(x) = ax^2 + bx + c = 0$ ($a > 0$)',
    headers: ['Root Location Relative to $k$ (or $k_1 < k_2$)', 'Discriminant $D$', 'Vertex $-\\frac{b}{2a}$', 'Boundary Value $f(k)$'],
    rows: [
      ['Both roots $> k$', '$D \\ge 0$', '$-\\frac{b}{2a} > k$', '$f(k) > 0$'],
      ['Both roots $< k$', '$D \\ge 0$', '$-\\frac{b}{2a} < k$', '$f(k) > 0$'],
      ['$k$ lies strictly between roots', 'Not needed!', 'Not needed!', '$f(k) < 0$ (sufficient alone for $a > 0$!)'],
      ['Both roots in $(k_1, k_2)$', '$D \\ge 0$', '$k_1 < -\\frac{b}{2a} < k_2$', '$f(k_1) > 0$ AND $f(k_2) > 0$'],
      ['Exactly one root in $(k_1, k_2)$', 'Not needed', 'Check endpoints separately!', '$f(k_1)\\cdot f(k_2) < 0$ (also test $f(k_1)=0$ or $f(k_2)=0$)'],
    ]
  },

  'math-complex': {
    title: 'Argand Plane Standard Loci & Cube Roots of Unity ($1, \\omega, \\omega^2$)',
    headers: ['Complex Equation / Identity', 'Geometric Locus / Value', 'Parameters / Condition', 'JEE Quick Check'],
    rows: [
      ['$|z - z_1| = r$', 'Circle', 'Centre $z_1$, Radius $r$', '$|z - z_1| = |z - z_2| \\implies$ $\\perp$ bisector of $z_1, z_2$'],
      ['$\\left|\\frac{z - z_1}{z - z_2}\\right| = k \\; (k \\neq 1)$', 'Apollonius Circle', 'Divides $z_1 z_2$ int. & ext. in $k:1$', 'If $k = 1$, degenerates to straight line ($\\perp$ bisector)'],
      ['$|z - z_1| + |z - z_2| = 2a$', 'Ellipse (if $2a > |z_1 - z_2|$)', 'Foci $z_1, z_2$; major axis $2a$', 'If $2a = |z_1 - z_2|$: **line segment** joining $z_1, z_2$!'],
      ['$\\arg\\left(\\frac{z - z_1}{z - z_2}\\right) = \\alpha$', 'Major/Minor Circular Arc', 'If $\\alpha = \\pm \\frac{\\pi}{2}$: Semicircle on diam. $z_1 z_2$', 'If $\\alpha = 0$: rays outside; $\\alpha = \\pi$: open segment $(z_1, z_2)$'],
      ['Cube Roots of Unity ($1, \\omega, \\omega^2$)', '$1 + \\omega + \\omega^2 = 0$; $\\omega^3 = 1$', '$\\omega = e^{i2\\pi/3} = \\frac{-1 + i\\sqrt{3}}{2}$', '$1 + \\omega^n + \\omega^{2n} = 3$ if $3\\mid n$, else $0$!'],
    ]
  },

  'math-seq': {
    title: 'AP vs GP vs HP vs AGP Master Formula & Sum Reference',
    headers: ['Progression', 'General Term $T_n$', 'Sum $S_n$ (or $S_\\infty$)', 'Key JEE Property / Shortcut'],
    rows: [
      ['Arithmetic (AP)', '$a + (n - 1)d$', '$\\frac{n}{2}[2a + (n-1)d] = \\frac{n}{2}(a + l)$', '$S_n = An^2 + Bn \\iff$ AP with $d = 2A$'],
      ['Geometric (GP)', '$a r^{n-1}$', '$\\frac{a(r^n - 1)}{r - 1}$; $S_\\infty = \\frac{a}{1 - r}$ ($|r|<1$)', '3 terms: $a/r, a, ar$; $G = \\sqrt{ab}$'],
      ['Harmonic (HP)', '$\\frac{1}{a + (n - 1)d}$', 'No closed-form $S_n$', '$H = \\frac{2ab}{a+b}$; for 2 positive numbers: **$G^2 = A\\cdot H$**'],
      ['Arithmetico–Geometric (AGP)', '$[a + (n - 1)d]r^{n-1}$', '$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}$ ($|r|<1$)', 'Always compute $S - rS$ to convert into a pure GP'],
      ['Standard Power Sums', '$\\sum_{r=1}^n r$, $\\sum r^2$, $\\sum r^3$', '$\\frac{n(n+1)}{2}$, $\\frac{n(n+1)(2n+1)}{6}$, $\\left[\\frac{n(n+1)}{2}\\right]^2$', 'Telescoping $V_n$: split $T_r = V_r - V_{r-1} \\implies \\sum T_r = V_n - V_0$'],
    ]
  },

  'math-pnc': {
    title: 'Permutations, Combinations, Identical Objects & Derangements Matrix',
    headers: ['Counting Scenario', 'Formula', 'When to Apply', 'JEE High-ROI Trap'],
    rows: [
      ['Linear vs Circular Perm.', 'Linear: $n!$; Circular: $(n - 1)!$', 'Necklace / garland (flip allowed): $\\frac{(n-1)!}{2}$', 'If seats are numbered, circular becomes linear ($n!$)'],
      ['Alike Objects ($p, q, r$ alike)', '$\\frac{n!}{p!\\,q!\\,r!}$', 'Words with repeated letters (e.g. MISSISSIPPI)', 'Rank of a word: check repeated letters at EVERY step!'],
      ['Beggar’s / Stars & Bars', '$\\binom{n + r - 1}{r - 1}$ ($x_i \\ge 0$)', '$n$ **identical** balls into $r$ **distinct** boxes', 'If every box gets $\\ge 1$ ($x_i \\ge 1$): $\\binom{n - 1}{r - 1}$'],
      ['Equal Group Division', '$\\frac{(mk)!}{(k!)^m\\, m!}$ (unlabelled groups)', 'Dividing $mk$ distinct items into $m$ equal groups', 'Multiply back by $m!$ if groups are distributed to $m$ persons!'],
      ['Derangements $D_n$', '$n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$', 'No item goes to its own home', 'Memorise: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$'],
    ]
  },

  'math-binomial': {
    title: 'Binomial Expansion $(1 + x)^n$: Terms, Multinomial & Key Identities',
    headers: ['Feature / Identity', 'Exact Formula', 'Condition / Special Value', 'JEE Main Direct Shortcut'],
    rows: [
      ['General Term $T_{r+1}$', '$\\binom{n}{r} x^{n-r} y^r$ in $(x+y)^n$', 'Term independent of $x$: set net power of $x = 0$', 'Ratio test: $\\frac{T_{r+1}}{T_r} = \\frac{n - r + 1}{r}\\cdot\\frac{y}{x}$ (for numerically greatest term)'],
      ['Middle Term(s)', '$n$ even: $T_{\\frac{n}{2}+1}$ (1 term)', '$n$ odd: $T_{\\frac{n+1}{2}}$ & $T_{\\frac{n+3}{2}}$ (2 terms)', 'Max binomial coeff. occurs at the middle term(s)'],
      ['Basic Coeff. Sums', '$\\sum_{r=0}^n C_r = 2^n$', 'Even $=$ Odd $= 2^{n-1}$; $\\sum (-1)^r C_r = 0$', '$\\sum r C_r = n 2^{n-1}$; $\\sum \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}$'],
      ['Vandermonde / Squares', '$\\sum_{r=0}^n C_r^2 = \\binom{2n}{n}$', '$\\sum_{r=0}^k \\binom{m}{r}\\binom{n}{k-r} = \\binom{m+n}{k}$', 'Read as coeff. of $x^k$ in $(1+x)^m(1+x)^n = (1+x)^{m+n}$'],
      ['Multinomial $(x_1 + \\dots + x_k)^n$', 'Total terms $= \\binom{n + k - 1}{k - 1}$', 'General term: $\\frac{n!}{r_1!\\cdots r_k!} x_1^{r_1}\\cdots x_k^{r_k}$', 'Negative/fractional index $(1+x)^n$: valid only for $|x| < 1$'],
    ]
  },

  'math-stats': {
    title: 'Central Tendency, Dispersion & Shift/Scale Transformation Laws',
    headers: ['Measure', 'Formula', 'Under Shift $y_i = x_i + a$', 'Under Scale $y_i = b x_i + a$'],
    rows: [
      ['Mean ($\\bar{x}$)', '$\\frac{1}{n}\\sum x_i$', '$\\bar{y} = \\bar{x} + a$', '$\\bar{y} = b\\bar{x} + a$'],
      ['Median & Mode', 'Middle value / Most frequent', 'Shifts by $+a$', 'Scales by $b$, shifts by $+a$ (Empirical: $\\text{Mode} \\approx 3\\text{Med} - 2\\text{Mean}$)'],
      ['Mean Deviation (MD)', '$\\frac{1}{n}\\sum |x_i - A|$', '**UNCHANGED**', 'Multiplies by $|b|$ (MD is **minimum** about Median!)'],
      ['Variance ($\\sigma^2$)', '$\\frac{1}{n}\\sum x_i^2 - (\\bar{x})^2$', '**UNCHANGED**', 'Multiplies by **$b^2$** ($\\sigma_y^2 = b^2\\sigma_x^2$)'],
      ['Std. Deviation ($\\sigma$) & Combined', '$\\sigma = \\sqrt{\\sigma^2}$', '**UNCHANGED**', 'Multiplies by $|b|$; Combined: $\\sigma^2 = \\frac{n_1(\\sigma_1^2+d_1^2)+n_2(\\sigma_2^2+d_2^2)}{n_1+n_2}$'],
    ]
  },

  'math-trig': {
    title: 'Inverse Trigonometric Functions (ITF) Principal Domains, Ranges & Rules',
    headers: ['Function', 'Domain', 'Principal Range', 'Negative Input & Complementary Identity'],
    rows: [
      ['$\\sin^{-1} x$', '$[-1, 1]$', '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$', '$\\sin^{-1}(-x) = -\\sin^{-1} x$; $\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}$'],
      ['$\\cos^{-1} x$', '$[-1, 1]$', '$[0, \\pi]$', '$\\cos^{-1}(-x) = \\pi - \\cos^{-1} x$ (Watch the $\\pi$!)'],
      ['$\\tan^{-1} x$', '$\\mathbb{R}$', '$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$', '$\\tan^{-1}(-x) = -\\tan^{-1} x$; $\\tan^{-1} x + \\cot^{-1} x = \\frac{\\pi}{2}$'],
      ['$\\cot^{-1} x$', '$\\mathbb{R}$', '$(0, \\pi)$', '$\\cot^{-1}(-x) = \\pi - \\cot^{-1} x$ ($\\cot^{-1} x = \\tan^{-1}(1/x)$ only if $x > 0$!)'],
      ['$\\tan^{-1} x + \\tan^{-1} y$', '$x > 0, y > 0$', '$xy < 1 \\implies \\tan^{-1}\\frac{x+y}{1-xy}$', 'If **$xy > 1$** ($x,y>0$): **$\\pi + \\tan^{-1}\\frac{x+y}{1-xy}$** (#1 JEE trap!)'],
    ]
  },

  'math-lines': {
    title: 'Straight Line Forms, Triangle Centres ($G, I, O, H$) & Pair of Lines',
    headers: ['Concept / Centre', 'Key Formula / Definition', 'Special Geometry Fact', 'JEE Speed Shortcut'],
    rows: [
      ['Parametric / Distance Form', '$\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r$', 'Point at signed dist. $r$: $(x_1 + r\\cos\\theta, y_1 + r\\sin\\theta)$', 'Best form for line-conic chord length & intercept problems'],
      ['Foot & Image in $ax+by+c=0$', '$\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = -k\\frac{ax_1+by_1+c}{a^2+b^2}$', 'Foot: $k = 1$; Mirror Image: **$k = 2$**', 'Perp. dist. $d = \\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$; Parallel lines: $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$'],
      ['Centroid $G$ & Incentre $I$', '$G = \\frac{A+B+C}{3}$; $I = \\frac{aA+bB+cC}{a+b+c}$', '$G$ divides $HO$ in **$2:1$** (Euler Line!)', 'Right $\\triangle$: $O =$ midpoint of hyp., $H =$ right-angle vertex'],
      ['Angle Bisectors of $L_1, L_2$', '$\\frac{a_1 x+b_1 y+c_1}{\\sqrt{a_1^2+b_1^2}} = \\pm \\frac{a_2 x+b_2 y+c_2}{\\sqrt{a_2^2+b_2^2}}$', 'Make $c_1, c_2 > 0$: “$+$” contains origin', 'If $a_1 a_2 + b_1 b_2 > 0$: “$+$” is **obtuse** bisector!'],
      ['Homogeneous Pair $ax^2+2hxy+by^2=0$', '$\\tan\\theta = \\left|\\frac{2\\sqrt{h^2 - ab}}{a + b}\\right|$', '$\\perp$ lines $\\iff a + b = 0$; coincident $\\iff h^2 = ab$', 'Angle bisectors of pair: $\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$'],
    ]
  },

  'math-circles': {
    title: 'Relative Positions of Two Circles ($d = C_1 C_2$) & Common Tangents',
    headers: ['Relative Position', 'Distance Condition ($d$)', 'Common Tangents', 'Direct / Transverse Length & Radical Axis'],
    rows: [
      ['Non-Intersecting (External)', '$d > r_1 + r_2$', '**$4$** ($2$ DCT + $2$ TCT)', '$L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}$; $L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$'],
      ['Touching Externally', '$d = r_1 + r_2$', '**$3$** ($2$ DCT + $1$ TCT)', 'Point of contact divides $C_1 C_2$ **internally** in $r_1 : r_2$'],
      ['Intersecting at 2 Points', '$|r_1 - r_2| < d < r_1 + r_2$', '**$2$** ($2$ DCT only)', 'Common chord = Radical Axis $S_1 - S_2 = 0$; Orthogonal $\\iff 2g_1g_2+2f_1f_2=c_1+c_2$'],
      ['Touching Internally', '$d = |r_1 - r_2|$', '**$1$** ($1$ DCT only)', 'Point of contact divides $C_1 C_2$ **externally** in $r_1 : r_2$'],
      ['One Strictly Inside Other', '$d < |r_1 - r_2|$', '**$0$**', 'Concentric ($d = 0$): no radical axis ($S_1 - S_2 = \\text{const}$)!'],
    ]
  },

  'math-lcd': {
    title: 'Indeterminate Limits, Continuity vs Differentiability & L’Hôpital Rules',
    headers: ['Form / Concept', 'Core Formula / Condition', 'Standard Expansion / Shortcut', 'Critical JEE Trap'],
    rows: [
      ['$0/0$ & $\\infty/\\infty$ Limits', '$\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$', '$\\sin x \\approx x - \\frac{x^3}{6}$; $\\cos x \\approx 1 - \\frac{x^2}{2}$; $e^x \\approx 1 + x + \\frac{x^2}{2}$', 'Taylor expansion beats repeated L’Hôpital in speed & zero mistakes!'],
      ['$1^\\infty$ Indeterminate Form', '$\\lim f(x)^{g(x)} = e^{\\lim g(x)[f(x) - 1]}$', '$\\lim_{x\\to 0}(1+ax)^{b/x} = e^{ab}$', 'Verify base $\\to 1$ AND exponent $\\to \\infty$ BEFORE using $e^{\\lim g(f-1)}$!'],
      ['Continuity at $x = a$', '$\\text{LHL} = \\text{RHL} = f(a)$ (finite)', 'Discontinuity: Removable vs Jump vs Infinite', 'If $f$ cont. & $g$ discont., $f + g$ is ALWAYS discont., but $f\\cdot g$ may be cont.!'],
      ['Differentiability at $x = a$', '$f\'(a^-) = f\'(a^+)$ (finite) + Continuous', 'Diff. $\\implies$ Cont. (Converse FALSE, e.g. $|x|$)', 'Sharp corner of $|g(x)|$ at simple roots of $g(x) = 0$; smooth at double roots!'],
      ['Newton–Leibniz Rule', '$\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(t)\\,dt = f(v)v\' - f(u)u\'$', 'Direct tool for $\\frac{0}{0}$ integral limits', 'Check if $f$ depends on $x$ too; if only $t$, apply directly'],
    ]
  },

  'math-aod': {
    title: 'Monotonicity, Extrema Tests, Rolle’s vs LMVT & Tangent–Normal Formulas',
    headers: ['AOD Tool', 'Exact Condition / Formula', 'Geometric Interpretation', 'JEE Main Subtlety / Trap'],
    rows: [
      ['Monotonicity', 'Inc: $f\'(x) \\ge 0$; Dec: $f\'(x) \\le 0$', 'Strictly inc. allows isolated $f\'(c) = 0$ (e.g. $x^3$)', 'Always check domain discontinuities (e.g. $1/x$)!'],
      ['Local Extrema (1st & 2nd Deriv.)', 'Critical pts: $f\'(c) = 0$ OR $f\'(c)$ DNE!', '$f\'\'(c) > 0 \\implies$ Min; $f\'\'(c) < 0 \\implies$ Max', 'Never ignore **non-differentiable** points (e.g. $|x|$ min at $0$) & endpoints!'],
      ['Rolle’s vs LMVT on $[a,b]$', 'Rolle ($f(a)=f(b)$): $f\'(c) = 0$', 'LMVT: $f\'(c) = \\frac{f(b) - f(a)}{b - a}$', 'Requires Cont. on $[a,b]$ AND Diff. on $(a,b)$'],
      ['Tangent & Normal at $(x_1, y_1)$', 'Slope $m = \\left.\\frac{dy}{dx}\\right|_{(x_1,y_1)}$', 'Normal slope $= -\\frac{1}{m}$; Angle $\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1 m_2}\\right|$', 'Orthogonal curves: $m_1 m_2 = -1$ (check vertical/horizontal $0 \\times \\infty$!)'],
      ['Subtangent & Subnormal', 'ST $= \\left|\\frac{y_1}{m}\\right|$; SN $= |y_1 m|$', 'Projected lengths on $x$-axis', 'For parabola $y^2 = 4ax$, subnormal $= 2a$ (constant!)'],
    ]
  },

  'math-indef': {
    title: 'Indefinite Integration: Standard Substitutions, ILATE & Special JEE Forms',
    headers: ['Integrand Pattern', 'Go-To Substitution / Rule', 'Result / Next Step', 'JEE Speed Hack'],
    rows: [
      ['$\\int e^x [f(x) + f\'(x)]\\,dx$', 'Direct Recognition (#1 JEE!)', '$e^x f(x) + C$', 'Also check $\\int [x f\'(x) + f(x)]\\,dx = x f(x) + C$'],
      ['Integration by Parts', 'Choose $u$ via **ILATE** (Inv, Log, Alg, Trig, Exp)', '$\\int u\\,dv = uv - \\int v\\,du$', 'For $\\int \\ln x\\,dx$ or $\\int \\tan^{-1} x\\,dx$: take $dv = 1\\cdot dx$!'],
      ['$\\int \\frac{dx}{a + b\\sin x}$ or $\\frac{dx}{a + b\\cos x}$', 'Weierstrass: $t = \\tan(x/2)$', '$dx = \\frac{2dt}{1+t^2}$, $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$', 'If $\\sin^2 x, \\cos^2 x$ in denom: divide num & den by $\\cos^2 x$, put $t = \\tan x$!'],
      ['$\\int \\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}\\,dx$', 'Divide num & den by $x^2$', 'Put $t = x \\mp \\frac{1}{x} \\implies dt = \\left(1 \\pm \\frac{1}{x^2}\\right)dx$', 'Match the sign in $t$ opposite to numerator so $dt$ matches cleanly'],
      ['Irrational $\\sqrt{a^2 - x^2}, \\sqrt{x^2 \\pm a^2}$', '$a\\sin\\theta$, $a\\tan\\theta$, $a\\sec\\theta$', 'Linear $\\times \\sqrt{\\text{Quad}}$: write $L = A(\\text{Quad}\') + B$', '$\\int \\frac{dx}{(px+q)\\sqrt{ax^2+bx+c}}$: put $px + q = \\frac{1}{t}$!'],
    ]
  },

  'math-area': {
    title: 'Area Under Curves: Strip Choice & High-Speed Conic Area Shortcuts',
    headers: ['Region / Curve Pair', 'Best Strip / Setup', 'Direct JEE Area Formula', 'Must-Watch Trap'],
    rows: [
      ['Between $y = f(x)$ and $y = g(x)$', 'Vertical strip ($dx$)', '$\\int_a^b |f(x) - g(x)|\\,dx$', 'ALWAYS find all intersection points in $(a,b)$ so areas don’t cancel!'],
      ['Between $x = \\phi(y)$ and $x = \\psi(y)$', 'Horizontal strip ($dy$)', '$\\int_c^d |\\phi(y) - \\psi(y)|\\,dy$', 'Much faster when $y^2 = 4ax$ or multiple vertical branches exist'],
      ['Two Parabolas $y^2=4ax, x^2=4by$', 'Standard Shortcut', '$\\text{Area} = \\frac{16ab}{3}$', 'Valid for any $a, b > 0$ — saves 2 full minutes in JEE Main!'],
      ['Parabola $y^2=4ax$ & Line $y=mx$', 'Standard Shortcut', '$\\text{Area} = \\frac{8a^2}{3m^3}$', 'Parabola + chord (latus rectum, $x=a$): $\\text{Area} = \\frac{8a^2}{3}$'],
      ['Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ & Sine Arch', 'Symmetry Shortcut', 'Whole ellipse $= \\pi ab$; 1 arch of $\\sin x = 2$', 'Area of $\\sin(kx)$ over $[0, \\pi/k]$ is $\\frac{2}{k}$!'],
    ]
  },

  'math-de': {
    title: 'First-Order Differential Equations: Recognition & Solution Cheat Table',
    headers: ['DE Type', 'Standard Form', 'Integrating Factor (IF) / Sub.', 'General Solution'],
    rows: [
      ['Variable Separable', '$\\frac{dy}{dx} = f(x)g(y)$', 'Separate: $\\frac{dy}{g(y)} = f(x)\\,dx$', '$\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C$ (check singular $g(y)=0$!)'],
      ['Homogeneous DE', '$\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$', 'Put $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$', '$\\int \\frac{dv}{f(v) - v} = \\ln|x| + C$'],
      ['Linear DE (in $y$)', '$\\frac{dy}{dx} + P(x)y = Q(x)$', '$\\text{IF} = e^{\\int P(x)\\,dx}$', '$y \\cdot (\\text{IF}) = \\int Q(x)\\cdot(\\text{IF})\\,dx + C$'],
      ['Linear DE (in $x$)', '$\\frac{dx}{dy} + P(y)x = Q(y)$', '$\\text{IF} = e^{\\int P(y)\\,dy}$', '$x \\cdot (\\text{IF}) = \\int Q(y)\\cdot(\\text{IF})\\,dy + C$ (flip when $dy/dx$ fails!)'],
      ['Bernoulli & Exact Forms', '$\\frac{dy}{dx} + P(x)y = Q(x)y^n$', 'Divide by $y^n$, put $t = y^{1-n}$', 'Spot exact differentials: $d(xy), d(y/x), d(\\tan^{-1}(y/x)), d(\\ln(y/x))$'],
    ]
  }
};


// ===========================================================================
// 18 STRICTLY MONOCHROME SVG CONCEPT ROADMAPS (Light & Dark OLED Compatible)
// Uses ONLY stroke="currentColor", fill="none", and subtle currentColor opacity
// ===========================================================================

export const CONCEPT_ROADMAPS = {
  'chem-hydrocarbons': {
    title: 'Alkane $\\leftrightarrow$ Alkene $\\leftrightarrow$ Alkyne NCERT Interconversion Map',
    caption: 'Complete monochrome reaction web linking alkanes, alkenes, alkynes, haloalkanes, and benzene with JEE-tested stereoselective reagents.',
    svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alkane Alkene Alkyne NCERT Interconversion Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-hc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Title bar -->
  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" letter-spacing="0.4">HYDROCARBON INTERCONVERSION WEB (NCERT)</text>

  <!-- Top Bridge: HALOALKANE -->
  <rect x="132" y="32" width="144" height="42" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <text x="204" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">HALOALKANE</text>
  <text x="204" y="65" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity="0.78">R–CH₂–CH₂X</text>

  <!-- Main Hub 1: ALKANE -->
  <rect x="24" y="136" width="132" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="90" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">ALKANE</text>
  <text x="90" y="177" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–CH₂–CH₃</text>

  <!-- Main Hub 2: ALKENE -->
  <rect x="252" y="136" width="136" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="320" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">ALKENE</text>
  <text x="320" y="177" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–CH=CH₂</text>

  <!-- Main Hub 3: ALKYNE -->
  <rect x="484" y="136" width="132" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="550" y="159" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">ALKYNE</text>
  <text x="550" y="177" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–C≡CH</text>

  <!-- Bottom Node 1: VIC-DIHALIDE -->
  <rect x="24" y="276" width="150" height="48" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="99" y="297" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">VIC-DIHALIDE</text>
  <text x="99" y="313" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.78">R–CH(Br)–CH₂Br</text>

  <!-- Bottom Node 2: CARBONYL / DIOL -->
  <rect x="234" y="276" width="172" height="48" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="297" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">CARBONYLS / syn-DIOL</text>
  <text x="320" y="313" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.78">RCHO + HCHO  |  Baeyer’s</text>

  <!-- Bottom Node 3: BENZENE -->
  <rect x="466" y="276" width="150" height="48" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="541" y="297" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">BENZENE (C₆H₆)</text>
  <text x="541" y="313" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.78">Cyclic trimer of 3 C₂H₂</text>

  <!-- Arrows: Alkane <-> Haloalkane -->
  <path d="M84,136 Q86,62 130,52" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-hc)"/>
  <text x="64" y="88" font-size="9.5" font-weight="600" fill="currentColor">X₂ / hν</text>
  <path d="M150,74 Q122,102 118,134" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#rm-arr-hc)"/>
  <text x="148" y="109" font-size="9" fill="currentColor" fill-opacity="0.82">Zn/H⁺ (or Wurtz)</text>

  <!-- Arrows: Haloalkane <-> Alkene -->
  <path d="M276,54 Q322,62 320,134" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-hc)"/>
  <text x="324" y="88" font-size="9.5" font-weight="600" fill="currentColor">alc. KOH, Δ (E2)</text>
  <path d="M294,134 Q282,98 256,76" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#rm-arr-hc)"/>
  <text x="236" y="108" font-size="9" fill="currentColor" fill-opacity="0.82">HX (Mark.)</text>

  <!-- Arrow: Alkene -> Alkane -->
  <line x1="250" y1="163" x2="158" y2="163" stroke="currentColor" stroke-width="1.7" marker-end="url(#rm-arr-hc)"/>
  <text x="204" y="155" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">H₂ / Ni, Pd, Pt</text>

  <!-- Arrows: Alkyne -> Alkene (Lindlar vs Birch) -->
  <line x1="482" y1="150" x2="390" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-hc)"/>
  <text x="436" y="142" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Lindlar → cis</text>
  <line x1="482" y1="176" x2="390" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-hc)"/>
  <text x="436" y="191" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Na/NH₃(l) → trans</text>

  <!-- Top Long Arc: Alkyne -> Alkane (excess H2) -->
  <path d="M550,134 C548,26 420,26 392,38" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5,3"/>
  <text x="515" y="42" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.8">Excess 2H₂ / Ni → Alkane</text>

  <!-- Arrow: Alkene -> Vic-Dihalide & Vic-Dihalide -> Alkyne -->
  <path d="M268,192 Q184,230 130,274" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-hc)"/>
  <text x="148" y="232" font-size="9.5" font-weight="600" fill="currentColor">Br₂ / CCl₄</text>
  <text x="136" y="244" font-size="8.5" fill="currentColor" fill-opacity="0.75">(anti-addition)</text>

  <!-- Reverse elimination from Alkene to Alkyne -->
  <path d="M388,190 Q442,226 498,192" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#rm-arr-hc)"/>
  <text x="444" y="226" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.85">1. Br₂  2. 2 NaNH₂</text>

  <!-- Arrow: Alkene -> Carbonyls -->
  <line x1="320" y1="192" x2="320" y2="274" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-hc)"/>
  <text x="328" y="232" font-size="9.5" font-weight="600" fill="currentColor">O₃, Zn/H₂O</text>
  <text x="328" y="246" font-size="8.8" fill="currentColor" fill-opacity="0.78">or cold dil. KMnO₄</text>

  <!-- Arrow: Alkyne -> Benzene -->
  <line x1="550" y1="192" x2="550" y2="274" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-hc)"/>
  <text x="542" y="232" text-anchor="end" font-size="9.2" font-weight="600" fill="currentColor">Red-hot Fe</text>
  <text x="542" y="245" text-anchor="end" font-size="9" fill="currentColor" fill-opacity="0.8">tube, 873 K</text>

  <!-- Footer legend -->
  <text x="320" y="341" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.72">Solid arrows: primary direct path  |  Dashed arrows: reverse / multi-step path</text>
</svg>`
  },

  'chem-carbonyls': {
    title: 'Alcohols $\\to$ Aldehydes/Ketones $\\to$ Carboxylic Acids $\\to$ Amines Roadmap',
    caption: 'Oxidation–reduction ladder from 1° alcohols to carboxylic acids and nitrogen derivatives with chemoselective reagent traps.',
    svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alcohols Aldehydes Carboxylic Acids Amines Reagent Roadmap" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-carb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" letter-spacing="0.4">OXYGEN TO NITROGEN FUNCTIONAL GROUP ROADMAP</text>

  <!-- Top Strong Oxidation Arc: 1° Alcohol -> Acid -->
  <path d="M88,78 Q272,22 456,78" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#rm-arr-carb)"/>
  <text x="272" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">Strong [O]: K₂Cr₂O₇/H⁺ or Jones (CrO₃/H₂SO₄)</text>

  <!-- Spine Node 1: 1° ALCOHOL -->
  <rect x="20" y="80" width="136" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="88" y="103" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">1° ALCOHOL</text>
  <text x="88" y="121" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–CH₂OH</text>

  <!-- Spine Node 2: ALDEHYDE -->
  <rect x="206" y="80" width="136" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="274" y="103" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">ALDEHYDE</text>
  <text x="274" y="121" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–CHO</text>

  <!-- Spine Node 3: CARBOXYLIC ACID -->
  <rect x="394" y="80" width="146" height="54" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="467" y="103" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">CARBOXYLIC ACID</text>
  <text x="467" y="121" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity="0.82">R–COOH</text>

  <!-- Side Pill: 2° Alc <-> Ketone -->
  <rect x="554" y="80" width="72" height="54" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="590" y="101" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">2° Alc ⇌</text>
  <text x="590" y="114" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">Ketone</text>
  <text x="590" y="127" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.75">PCC / NaBH₄</text>

  <!-- Forward & Reverse Spine Arrows -->
  <line x1="158" y1="96" x2="204" y2="96" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-carb)"/>
  <text x="181" y="89" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">PCC</text>
  <line x1="204" y1="120" x2="158" y2="120" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-carb)"/>
  <text x="181" y="133" text-anchor="middle" font-size="8.5" fill="currentColor">NaBH₄</text>

  <line x1="344" y1="96" x2="392" y2="96" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-carb)"/>
  <text x="368" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">Tollens’</text>
  <line x1="392" y1="120" x2="344" y2="120" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#rm-arr-carb)"/>
  <text x="368" y="133" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.8">via RCOCl</text>

  <!-- Reverse Strong Reduction Arc: Acid -> 1° Alcohol -->
  <path d="M440,136 Q266,184 94,136" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#rm-arr-carb)"/>
  <text x="274" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">LiAlH₄ / H₃O⁺ (NaBH₄ FAILS on –COOH!)</text>

  <!-- Bottom Left: ALKANE (Clemmensen / Wolff-Kishner) -->
  <rect x="20" y="236" width="150" height="56" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <text x="95" y="258" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">ALKANE (R–CH₃)</text>
  <text x="95" y="274" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.8">Zn-Hg/HCl (acidic)</text>
  <text x="95" y="286" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.8">NH₂NH₂/KOH (basic)</text>

  <path d="M236,136 Q192,198 148,234" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-carb)"/>
  <text x="150" y="196" text-anchor="end" font-size="9" font-weight="600" fill="currentColor">Clemmensen /</text>
  <text x="150" y="208" text-anchor="end" font-size="9" font-weight="600" fill="currentColor">Wolff–Kishner</text>

  <!-- Bottom Center: AMIDE -->
  <rect x="220" y="236" width="136" height="56" rx="8" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.6"/>
  <text x="288" y="259" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">AMIDE</text>
  <text x="288" y="277" text-anchor="middle" font-size="10.2" fill="currentColor" fill-opacity="0.82">R–CONH₂</text>

  <!-- Acid -> Amide -->
  <path d="M467,136 L467,196 L288,196 L288,234" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-carb)"/>
  <text x="394" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">NH₃, Δ (or SOCl₂ → NH₃)</text>

  <!-- Bottom Right: 1° AMINES (Dual Branch!) -->
  <rect x="444" y="220" width="176" height="88" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2"/>
  <text x="532" y="241" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">1° AMINES</text>
  <line x1="456" y1="250" x2="608" y2="250" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35"/>
  <text x="532" y="268" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">R–NH₂  (−1 Carbon)</text>
  <text x="532" y="282" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.78">Hoffmann Bromamide</text>
  <text x="532" y="300" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">R–CH₂NH₂  (Same C)</text>

  <!-- Amide -> Amines (two parallel arrows) -->
  <line x1="358" y1="252" x2="442" y2="252" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-carb)"/>
  <text x="400" y="245" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Br₂ / NaOH</text>
  <line x1="358" y1="280" x2="442" y2="280" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-carb)"/>
  <text x="400" y="294" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">LiAlH₄</text>

  <!-- Footer note -->
  <text x="320" y="336" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.74">Memory Trap: PCC stops at R–CHO  |  NaBH₄ skips –COOH &amp; –COOR  |  Br₂/NaOH drops 1 carbon</text>
</svg>`
  },

  'chem-coordination': {
    title: 'CFT Octahedral vs Tetrahedral Splitting & Spectrochemical Flowchart',
    caption: 'Monochrome Crystal Field Theory decision guide comparing $O_h$ vs $T_d$ orbital energies, $\\Delta_t = \\frac{4}{9}\\Delta_o$, and high-spin vs low-spin rules.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CFT Octahedral vs Tetrahedral Splitting Flowchart" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-cft" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Top Spectrochemical Series Bar -->
  <rect x="16" y="12" width="608" height="48" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">SPECTROCHEMICAL SERIES (Increasing Δ₀)</text>
  <text x="320" y="47" text-anchor="middle" font-size="10" fill="currentColor">Weak (High Spin): I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O  |  Strong (Low Spin): NH₃ &lt; en &lt; CN⁻ &lt; CO</text>

  <!-- Left Panel: OCTAHEDRAL -->
  <rect x="16" y="74" width="298" height="270" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="74" width="298" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="165" y="91" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">OCTAHEDRAL (CN = 6, Oₕ)</text>

  <!-- Energy axis -->
  <line x1="34" y1="266" x2="34" y2="114" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-cft)"/>
  <text x="27" y="190" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" transform="rotate(-90 27 190)">ENERGY</text>

  <!-- Free ion d-orbitals -->
  <text x="82" y="182" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.78">Free d⁵</text>
  <line x1="50" y1="194" x2="114" y2="194" stroke="currentColor" stroke-width="2"/>

  <!-- Barycenter -->
  <line x1="114" y1="194" x2="296" y2="194" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" stroke-opacity="0.6"/>
  <text x="288" y="189" text-anchor="end" font-size="8.2" fill="currentColor" fill-opacity="0.7">Barycenter (0)</text>

  <!-- Splitting lines -->
  <line x1="114" y1="194" x2="162" y2="136" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2" stroke-opacity="0.6"/>
  <line x1="114" y1="194" x2="162" y2="236" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2" stroke-opacity="0.6"/>

  <!-- eg level (2 boxes) -->
  <rect x="166" y="126" width="20" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="190" y="126" width="20" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="218" y="136" font-size="10.5" font-weight="800" fill="currentColor">e_g (+0.6 Δ₀)</text>
  <text x="218" y="149" font-size="8.4" fill="currentColor" fill-opacity="0.78">d_{x²-y²}, d_{z²}</text>

  <!-- t2g level (3 boxes) -->
  <rect x="156" y="227" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="178" y="227" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="200" y="227" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="224" y="237" font-size="10.5" font-weight="800" fill="currentColor">t₂g (−0.4 Δ₀)</text>
  <text x="224" y="250" font-size="8.4" fill="currentColor" fill-opacity="0.78">d_{xy}, d_{yz}, d_{zx}</text>

  <!-- Delta_0 bracket -->
  <line x1="142" y1="136" x2="142" y2="236" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-cft)" marker-end="url(#rm-arr-cft)"/>
  <text x="135" y="190" text-anchor="end" font-size="10.5" font-weight="800" fill="currentColor">Δ₀</text>

  <!-- Decision Box inside Octahedral -->
  <rect x="28" y="268" width="274" height="66" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="165" y="284" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">d⁴ to d⁷ SPIN DECISION RULE</text>
  <text x="165" y="300" text-anchor="middle" font-size="9.2" fill="currentColor">Δ₀ &gt; P (Strong) → Low Spin (pair in t₂g first)</text>
  <text x="165" y="315" text-anchor="middle" font-size="9.2" fill="currentColor">Δ₀ &lt; P (Weak) → High Spin (fill e_g before pairing)</text>
  <text x="165" y="329" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.75">Trap: [Co(H₂O)₆]³⁺ (Co³⁺, d⁶) is LOW SPIN!</text>

  <!-- Right Panel: TETRAHEDRAL -->
  <rect x="326" y="74" width="298" height="270" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="326" y="74" width="298" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="475" y="91" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">TETRAHEDRAL (CN = 4, Td)</text>

  <!-- Free ion d-orbitals -->
  <text x="372" y="182" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.78">Free d⁵</text>
  <line x1="342" y1="194" x2="402" y2="194" stroke="currentColor" stroke-width="2"/>

  <!-- Barycenter -->
  <line x1="402" y1="194" x2="608" y2="194" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" stroke-opacity="0.6"/>
  <text x="604" y="189" text-anchor="end" font-size="8.2" fill="currentColor" fill-opacity="0.7">Barycenter (0)</text>

  <!-- Splitting lines (smaller gap!) -->
  <line x1="402" y1="194" x2="452" y2="156" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2" stroke-opacity="0.6"/>
  <line x1="402" y1="194" x2="452" y2="238" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2" stroke-opacity="0.6"/>

  <!-- t2 level (upper, 3 boxes) -->
  <rect x="456" y="146" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="478" y="146" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="500" y="146" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="525" y="156" font-size="10.5" font-weight="800" fill="currentColor">t₂ (+0.4 Δₜ)</text>
  <text x="525" y="169" font-size="8.4" fill="currentColor" fill-opacity="0.78">d_{xy}, d_{yz}, d_{zx}</text>

  <!-- e level (lower, 2 boxes) -->
  <rect x="466" y="228" width="20" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="490" y="228" width="20" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="518" y="238" font-size="10.5" font-weight="800" fill="currentColor">e (−0.6 Δₜ)</text>
  <text x="518" y="251" font-size="8.4" fill="currentColor" fill-opacity="0.78">d_{x²-y²}, d_{z²}</text>

  <!-- Delta_t bracket -->
  <line x1="436" y1="156" x2="436" y2="238" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-cft)" marker-end="url(#rm-arr-cft)"/>
  <text x="429" y="191" text-anchor="end" font-size="10.5" font-weight="800" fill="currentColor">Δₜ</text>

  <!-- Key Rule Box inside Tetrahedral -->
  <rect x="338" y="268" width="274" height="66" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="475" y="284" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">Δₜ = (4 / 9) Δ₀   (NO “g” SUBSCRIPT!)</text>
  <text x="475" y="301" text-anchor="middle" font-size="9.2" fill="currentColor">Because Δₜ is always small (Δₜ ≪ P),</text>
  <text x="475" y="316" text-anchor="middle" font-size="9.4" font-weight="700" fill="currentColor">Tetrahedral complexes are ALWAYS HIGH SPIN!</text>
  <text x="475" y="330" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.75">Ex: [NiCl₄]²⁻ (sp³, 2 unpaired e⁻) vs [Ni(CN)₄]²⁻ (dsp²)</text>
</svg>`
  },

  'phy-thermo': {
    title: 'Thermodynamic Processes ($P$–$V$ & $T$–$S$ + Sign Convention Map)',
    caption: 'Visual comparison of process slopes on $P$–$V$, the Carnot rectangle on $T$–$S$, and the crucial Physics vs Chemistry First-Law sign flip.',
    svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thermodynamic Processes PV and TS Sign Convention Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-th" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Left Panel: P-V Diagram -->
  <rect x="16" y="14" width="298" height="232" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="165" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">P–V EXPANSION SLOPES FROM (P₀, V₀)</text>

  <!-- P-V Axes -->
  <line x1="52" y1="204" x2="294" y2="204" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-th)"/>
  <line x1="52" y1="204" x2="52" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-th)"/>
  <text x="292" y="219" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">V</text>
  <text x="44" y="56" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">P</text>

  <!-- Start point -->
  <circle cx="96" cy="74" r="3.5" fill="currentColor"/>
  <text x="90" y="68" text-anchor="end" font-size="9" font-weight="700" fill="currentColor">(P₀,V₀)</text>

  <!-- 1. Isobaric -->
  <line x1="96" y1="74" x2="246" y2="74" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm-arr-th)"/>
  <text x="252" y="77" font-size="9.2" font-weight="700" fill="currentColor">Isobaric</text>

  <!-- 2. Isothermal -->
  <path d="M96,74 Q158,128 246,136" fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm-arr-th)"/>
  <text x="251" y="139" font-size="9.2" font-weight="700" fill="currentColor">Isothermal</text>

  <!-- 3. Adiabatic (steeper!) -->
  <path d="M96,74 Q142,158 228,184" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#rm-arr-th)"/>
  <text x="233" y="187" font-size="9.2" font-weight="700" fill="currentColor">Adiabatic</text>

  <!-- 4. Isochoric -->
  <line x1="96" y1="74" x2="96" y2="188" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm-arr-th)"/>
  <text x="103" y="196" font-size="9" font-weight="700" fill="currentColor">Isochoric (W=0)</text>

  <!-- Slope formula callout -->
  <text x="165" y="236" text-anchor="middle" font-size="8.8" font-weight="600" fill="currentColor" fill-opacity="0.82">|Slope_adiab| = γ |Slope_iso|  ⇒  W_isob &gt; W_iso &gt; W_adiab</text>

  <!-- Right Panel: T-S Diagram (Carnot Cycle) -->
  <rect x="326" y="14" width="298" height="232" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="475" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">CARNOT CYCLE ON T–S DIAGRAM</text>

  <!-- T-S Axes -->
  <line x1="364" y1="204" x2="604" y2="204" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-th)"/>
  <line x1="364" y1="204" x2="364" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-th)"/>
  <text x="602" y="219" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">S (Entropy)</text>
  <text x="356" y="56" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">T</text>

  <!-- Carnot Rectangle -->
  <rect x="416" y="76" width="146" height="86" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.8"/>
  <!-- Arrows on sides -->
  <line x1="476" y1="76" x2="496" y2="76" stroke="currentColor" stroke-width="2" marker-end="url(#rm-arr-th)"/>
  <line x1="562" y1="112" x2="562" y2="128" stroke="currentColor" stroke-width="2" marker-end="url(#rm-arr-th)"/>
  <line x1="502" y1="162" x2="482" y2="162" stroke="currentColor" stroke-width="2" marker-end="url(#rm-arr-th)"/>
  <line x1="416" y1="128" x2="416" y2="112" stroke="currentColor" stroke-width="2" marker-end="url(#rm-arr-th)"/>

  <!-- T_H and T_C ticks -->
  <line x1="364" y1="76" x2="416" y2="76" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2" stroke-opacity="0.6"/>
  <text x="358" y="80" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor">T_H</text>
  <line x1="364" y1="162" x2="416" y2="162" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2" stroke-opacity="0.6"/>
  <text x="358" y="166" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor">T_C</text>

  <!-- Labels around Carnot box -->
  <text x="489" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Isothermal Exp (+Q_H)</text>
  <text x="489" y="177" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Isothermal Comp (−Q_C)</text>
  <text x="489" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Area = W_net</text>
  <text x="489" y="131" text-anchor="middle" font-size="9.5" fill="currentColor">η = 1 − T_C / T_H</text>
  <text x="570" y="122" font-size="8.4" fill="currentColor" fill-opacity="0.8">Adiab.</text>
  <text x="475" y="236" text-anchor="middle" font-size="8.8" font-weight="600" fill="currentColor" fill-opacity="0.82">Reversible Adiabatic ⇒ ΔS = 0 (Vertical lines)</text>

  <!-- Bottom Sign Convention Banner -->
  <rect x="16" y="260" width="608" height="78" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <line x1="320" y1="268" x2="320" y2="330" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>

  <text x="168" y="280" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">PHYSICS SIGN CONVENTION</text>
  <text x="168" y="300" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">ΔQ = ΔU + W</text>
  <text x="168" y="318" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.82">W = +∫P dV (Expansion: W &gt; 0, Work BY gas)</text>

  <text x="472" y="280" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">CHEMISTRY SIGN CONVENTION</text>
  <text x="472" y="300" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">ΔU = q + w</text>
  <text x="472" y="318" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.82">w = −∫P_ext dV (Expansion: w &lt; 0, Work ON gas)</text>
</svg>`
  },

  'phy-ray-optics': {
    title: 'Mirrors & Lenses Sign Convention + Image Formation Quick Map',
    caption: 'Cartesian sign convention reference plus the 5-zone object-to-image lookup for converging mirrors and lenses.',
    svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mirrors and Lenses Sign Convention and Image Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-ray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Top Box: Cartesian Sign Convention -->
  <rect x="16" y="12" width="608" height="150" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">NEW CARTESIAN SIGN CONVENTION (Origin at Pole P / Optical Centre O)</text>

  <!-- Principal axis & vertical optical element -->
  <line x1="44" y1="92" x2="596" y2="92" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,3"/>
  <line x1="320" y1="42" x2="320" y2="146" stroke="currentColor" stroke-width="2.4"/>
  <circle cx="320" cy="92" r="3.5" fill="currentColor"/>
  <text x="328" y="106" font-size="9.5" font-weight="700" fill="currentColor">O / P</text>

  <!-- Incident Light Direction -->
  <line x1="68" y1="54" x2="184" y2="54" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm-arr-ray)"/>
  <text x="126" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">Incident Light (+x)</text>

  <!-- Left vs Right Sign Indicators -->
  <line x1="306" y1="126" x2="180" y2="126" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-ray)"/>
  <text x="172" y="130" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor">Negative (−) : u &lt; 0</text>
  <text x="172" y="144" text-anchor="end" font-size="8.6" fill="currentColor" fill-opacity="0.78">Real image for Mirror (v &lt; 0)</text>

  <line x1="334" y1="126" x2="460" y2="126" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-ray)"/>
  <text x="468" y="130" font-size="9.5" font-weight="700" fill="currentColor">Positive (+) : v &gt; 0</text>
  <text x="468" y="144" font-size="8.6" fill="currentColor" fill-opacity="0.78">Real for Lens | Virtual for Mirror</text>

  <!-- Height arrows -->
  <line x1="256" y1="92" x2="256" y2="56" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-ray)"/>
  <text x="248" y="76" text-anchor="end" font-size="9.2" font-weight="700" fill="currentColor">+h (Erect)</text>
  <line x1="384" y1="92" x2="384" y2="122" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-ray)"/>
  <text x="392" y="110" font-size="9.2" font-weight="700" fill="currentColor">−h (Inverted)</text>

  <!-- Focal Length Pills -->
  <rect x="356" y="42" width="252" height="22" rx="5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1"/>
  <text x="482" y="56" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">f &lt; 0: Concave Mirror &amp; Concave Lens  |  f &gt; 0: Convex</text>

  <!-- Bottom Box: 5-Zone Image Map -->
  <rect x="16" y="174" width="608" height="166" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="193" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">CONCAVE MIRROR &amp; CONVEX LENS — 5-ZONE IMAGE FORMATION MAP</text>

  <!-- 5 Zone Cards -->
  <rect x="26" y="206" width="110" height="84" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="81" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">1. Object at ∞</text>
  <text x="81" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">→ Image at F</text>
  <text x="81" y="262" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Real, Inverted</text>
  <text x="81" y="276" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Point (|m| ≪ 1)</text>

  <rect x="145" y="206" width="110" height="84" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="200" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">2. Beyond 2F</text>
  <text x="200" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">→ F to 2F</text>
  <text x="200" y="262" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Real, Inverted</text>
  <text x="200" y="276" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Diminished (|m|&lt;1)</text>

  <rect x="264" y="206" width="112" height="84" rx="7" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="1.6"/>
  <text x="320" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">3. At 2F (C)</text>
  <text x="320" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">→ At 2F (C)</text>
  <text x="320" y="262" text-anchor="middle" font-size="8.5" fill="currentColor">Real, Inverted</text>
  <text x="320" y="276" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">Same Size (m = −1)</text>

  <rect x="385" y="206" width="110" height="84" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="440" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">4. F to 2F</text>
  <text x="440" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">→ Beyond 2F</text>
  <text x="440" y="262" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Real, Inverted</text>
  <text x="440" y="276" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Magnified (|m|&gt;1)</text>

  <rect x="504" y="206" width="110" height="84" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="559" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">5. Between O &amp; F</text>
  <text x="559" y="244" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">→ Virtual Side</text>
  <text x="559" y="262" text-anchor="middle" font-size="8.5" fill="currentColor">Virtual, Erect</text>
  <text x="559" y="276" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">Magnified (m &gt; +1)</text>

  <!-- Formula Footer -->
  <rect x="26" y="302" width="588" height="28" rx="6" fill="currentColor" fill-opacity="0.06"/>
  <text x="320" y="320" text-anchor="middle" font-size="9.6" font-weight="700" fill="currentColor">Mirror: 1/v + 1/u = 1/f , m = −v/u    |    Lens: 1/v − 1/u = 1/f , m = +v/u    |    Convex Mirror / Concave Lens: ALWAYS Virtual, Erect, Diminished</text>
</svg>`
  },

  'math-conics': {
    title: 'Parabola / Ellipse / Hyperbola Standard Equation & Eccentricity Visual Map',
    caption: 'Unified side-by-side monochrome geometry, eccentricity continuum, foci, directrices, and latus rectum map for all three conic sections.',
    svg: `<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parabola Ellipse Hyperbola Standard Equation and Eccentricity Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-con" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Top Eccentricity Continuum Bar -->
  <rect x="16" y="12" width="608" height="44" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="28" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ECCENTRICITY CONTINUUM (PS = e · PM)</text>
  <text x="320" y="45" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Circle (e = 0)  ──  Ellipse (0 &lt; e &lt; 1)  ──  Parabola (e = 1)  ──  Hyperbola (e &gt; 1)  ──  Rect. Hyp. (e = √2)</text>

  <!-- Card 1: PARABOLA -->
  <rect x="16" y="68" width="194" height="270" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="68" width="194" height="32" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="113" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">PARABOLA  (e = 1)</text>
  <text x="113" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">y² = 4ax</text>

  <!-- Parabola plot -->
  <line x1="36" y1="168" x2="196" y2="168" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <line x1="88" y1="224" x2="88" y2="112" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <!-- Directrix -->
  <line x1="58" y1="116" x2="58" y2="220" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="54" y="124" text-anchor="end" font-size="8.2" fill="currentColor">x=−a</text>
  <!-- Curve -->
  <path d="M174,118 Q68,168 174,218" fill="none" stroke="currentColor" stroke-width="2.1"/>
  <!-- Focus & Latus Rectum -->
  <circle cx="118" cy="168" r="3.2" fill="currentColor"/>
  <line x1="118" y1="138" x2="118" y2="198" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="123" y="162" font-size="8.5" font-weight="700" fill="currentColor">S(a,0)</text>

  <!-- Parabola Specs -->
  <line x1="28" y1="236" x2="198" y2="236" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35"/>
  <text x="30" y="254" font-size="9.3" fill="currentColor">• Focus: (a, 0)  |  Vertex: (0, 0)</text>
  <text x="30" y="272" font-size="9.3" fill="currentColor">• Directrix: x = −a</text>
  <text x="30" y="290" font-size="9.3" fill="currentColor">• Latus Rectum: 4a</text>
  <text x="30" y="308" font-size="9.3" fill="currentColor">• Parametric: (at², 2at)</text>
  <text x="30" y="326" font-size="9.3" font-weight="700" fill="currentColor">• Focal Chord: t₁t₂ = −1</text>

  <!-- Card 2: ELLIPSE -->
  <rect x="223" y="68" width="194" height="270" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="223" y="68" width="194" height="32" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="320" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">ELLIPSE  (0 &lt; e &lt; 1)</text>
  <text x="320" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">x²/a² + y²/b² = 1 (a &gt; b)</text>

  <!-- Ellipse plot -->
  <line x1="238" y1="168" x2="404" y2="168" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <line x1="320" y1="224" x2="320" y2="112" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <!-- Directrices -->
  <line x1="246" y1="120" x2="246" y2="216" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3"/>
  <line x1="394" y1="120" x2="394" y2="216" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3"/>
  <!-- Curve -->
  <ellipse cx="320" cy="168" rx="54" ry="34" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="2.1"/>
  <!-- Foci -->
  <circle cx="282" cy="168" r="3" fill="currentColor"/>
  <circle cx="358" cy="168" r="3" fill="currentColor"/>
  <text x="282" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">S'</text>
  <text x="358" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">S</text>

  <!-- Ellipse Specs -->
  <line x1="235" y1="236" x2="405" y2="236" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35"/>
  <text x="237" y="254" font-size="9.3" fill="currentColor">• b² = a²(1 − e²),  Foci: (±ae, 0)</text>
  <text x="237" y="272" font-size="9.3" fill="currentColor">• Directrices: x = ±a/e</text>
  <text x="237" y="290" font-size="9.3" fill="currentColor">• Latus Rectum: 2b²/a</text>
  <text x="237" y="308" font-size="9.3" fill="currentColor">• Parametric: (a cosθ, b sinθ)</text>
  <text x="237" y="326" font-size="9.3" font-weight="700" fill="currentColor">• Focal Sum: PS + PS' = 2a</text>

  <!-- Card 3: HYPERBOLA -->
  <rect x="430" y="68" width="194" height="270" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="430" y="68" width="194" height="32" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="527" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">HYPERBOLA  (e &gt; 1)</text>
  <text x="527" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">x²/a² − y²/b² = 1</text>

  <!-- Hyperbola plot -->
  <line x1="444" y1="168" x2="610" y2="168" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <line x1="527" y1="224" x2="527" y2="112" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-con)"/>
  <!-- Asymptotes -->
  <line x1="455" y1="120" x2="599" y2="216" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" stroke-opacity="0.65"/>
  <line x1="455" y1="216" x2="599" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="4,3" stroke-opacity="0.65"/>
  <!-- Left & Right Branches -->
  <path d="M460,124 Q518,168 460,212" fill="none" stroke="currentColor" stroke-width="2.1"/>
  <path d="M594,124 Q536,168 594,212" fill="none" stroke="currentColor" stroke-width="2.1"/>
  <!-- Foci -->
  <circle cx="478" cy="168" r="3" fill="currentColor"/>
  <circle cx="576" cy="168" r="3" fill="currentColor"/>
  <text x="478" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">S'</text>
  <text x="576" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">S</text>

  <!-- Hyperbola Specs -->
  <line x1="442" y1="236" x2="612" y2="236" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35"/>
  <text x="444" y="254" font-size="9.3" fill="currentColor">• b² = a²(e² − 1),  Foci: (±ae, 0)</text>
  <text x="444" y="272" font-size="9.3" fill="currentColor">• Asymptotes: y = ±(b/a)x</text>
  <text x="444" y="290" font-size="9.3" fill="currentColor">• Latus Rectum: 2b²/a</text>
  <text x="444" y="308" font-size="9.3" fill="currentColor">• Parametric: (a secθ, b tanθ)</text>
  <text x="444" y="326" font-size="9.3" font-weight="700" fill="currentColor">• Focal Diff: |PS − PS'| = 2a</text>
</svg>`
  },

  'chem-alcohols': {
    title: 'Alcohols, Phenols & Ethers NCERT Reaction & Test Web',
    caption: 'Complete monochrome map of $1^\\circ/2^\\circ/3^\\circ$ alcohol oxidations & Lucas/Cu-573K tests, Phenol electrophilic traps, and Williamson/HI ether rules.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alcohols Phenols and Ethers NCERT Reaction Web" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-alc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ALCOHOLS, PHENOLS &amp; ETHERS — NCERT CONVERSION WEB</text>

  <!-- Left Panel: Alcohols (1°, 2°, 3°) -->
  <rect x="16" y="30" width="298" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="165" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ALCOHOL PATHWAYS (R–OH)</text>

  <rect x="28" y="66" width="84" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="70" y="82" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">1° Alcohol</text>
  <text x="70" y="95" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.8">R–CH₂OH</text>

  <line x1="112" y1="76" x2="184" y2="76" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-alc)"/>
  <text x="148" y="71" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">PCC / Cu 573K</text>
  <rect x="188" y="62" width="114" height="24" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="245" y="77" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">R–CHO (Aldehyde)</text>

  <line x1="112" y1="94" x2="184" y2="94" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#rm-arr-alc)"/>
  <text x="148" y="106" text-anchor="middle" font-size="8" fill="currentColor">Jones / KMnO₄</text>
  <rect x="188" y="90" width="114" height="22" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="245" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">R–COOH (Acid)</text>

  <rect x="28" y="122" width="84" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="70" y="137" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2° Alcohol</text>
  <text x="70" y="149" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.8">Lucas: 5 min</text>

  <line x1="112" y1="139" x2="184" y2="139" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-alc)"/>
  <text x="148" y="133" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">PCC / Cu 573K</text>
  <rect x="188" y="126" width="114" height="26" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="245" y="143" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">R₂C=O (Ketone)</text>

  <rect x="28" y="170" width="84" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="70" y="187" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">3° Alcohol</text>
  <text x="70" y="200" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.8">Lucas: Instant</text>

  <line x1="112" y1="191" x2="184" y2="191" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-alc)"/>
  <text x="148" y="185" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Cu 573K / H⁺,Δ</text>
  <rect x="188" y="174" width="114" height="34" rx="5" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="245" y="189" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">ALKENE (−H₂O)</text>
  <text x="245" y="202" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">Dehydration, NOT [O]!</text>

  <!-- Right Panel: Phenol Hub -->
  <rect x="326" y="30" width="298" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="326" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="475" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">PHENOL HUB (Ph–OH, Neutral FeCl₃ → Violet)</text>

  <!-- Center Phenol Box -->
  <rect x="424" y="110" width="102" height="40" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
  <text x="475" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">PHENOL</text>
  <text x="475" y="142" text-anchor="middle" font-size="9" fill="currentColor" fill-opacity="0.82">C₆H₅OH</text>

  <!-- 4 Spokes from Phenol -->
  <line x1="424" y1="116" x2="394" y2="88" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-alc)"/>
  <rect x="334" y="62" width="120" height="32" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="394" y="75" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Salicylaldehyde</text>
  <text x="394" y="88" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">CHCl₃/NaOH (R-T)</text>

  <line x1="526" y1="116" x2="554" y2="88" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-alc)"/>
  <rect x="496" y="62" width="120" height="32" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="556" y="75" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Salicylic Acid</text>
  <text x="556" y="88" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">NaOH, CO₂, H⁺ (Kolbe)</text>

  <line x1="424" y1="146" x2="394" y2="174" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-alc)"/>
  <rect x="334" y="176" width="122" height="40" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="395" y="190" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">2,4,6-Tribromophenol</text>
  <text x="395" y="202" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">Br₂(aq): white ppt</text>
  <text x="395" y="212" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.72">Br₂/CS₂ → p-bromo only</text>

  <line x1="526" y1="146" x2="554" y2="174" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-alc)"/>
  <rect x="494" y="176" width="122" height="40" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="555" y="190" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Benzene / Picric</text>
  <text x="555" y="202" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">Zn dust, Δ → C₆H₆</text>
  <text x="555" y="212" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.72">conc. HNO₃ → Picric Acid</text>

  <!-- Bottom Banner: Ethers (Williamson + HI Cleavage) -->
  <rect x="16" y="238" width="608" height="108" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <line x1="320" y1="248" x2="320" y2="336" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>

  <text x="168" y="258" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">WILLIAMSON ETHER SYNTHESIS (SN2)</text>
  <text x="168" y="278" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">R–X (1° ONLY!) + R'–ONa → R–O–R'</text>
  <text x="168" y="297" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.84">To make t-Bu–O–CH₃: use (CH₃)₃C–ONa + CH₃Br</text>
  <text x="168" y="314" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Trap: 3° halide + CH₃ONa → E2 Alkene (isobutene)!</text>
  <text x="168" y="331" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.76">Anisole: PhONa + CH₃I (NEVER PhI + CH₃ONa)</text>

  <text x="472" y="258" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ETHER CLEAVAGE WITH HI (SN2 vs SN1)</text>
  <text x="472" y="278" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">1°/2° Alkyl (SN2): I⁻ attacks LESS hindered R</text>
  <text x="472" y="296" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">3° / Benzyl / Allyl (SN1): I⁻ goes to 3°/Benzyl C⁺!</text>
  <text x="472" y="314" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.84">Ex: (CH₃)₃C–O–CH₃ + HI → (CH₃)₃C–I + CH₃OH</text>
  <text x="472" y="331" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Ph–O–R + HI → Ph–OH + R–I (Ar–O never breaks!)</text>
</svg>`
  },

  'chem-amines': {
    title: 'Benzenediazonium Salt ($\\text{ArN}_2^+\\text{Cl}^-$) Master Hub & Amine Tests',
    caption: 'Radial monochrome hub showing all 8 NCERT diazonium conversions from aniline plus 1°/2°/3° amine tests (Hinsberg, Carbylamine, Gabriel, Hofmann).',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diazonium Salt Master Hub and Amine Tests" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">DIAZONIUM SALT (ArN₂⁺Cl⁻) MASTER CONVERSION HUB</text>

  <!-- Left Entry: Aniline -> Diazonium -->
  <rect x="18" y="114" width="102" height="52" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <text x="69" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">ANILINE</text>
  <text x="69" y="152" text-anchor="middle" font-size="9.5" fill="currentColor" fill-opacity="0.8">Ph–NH₂</text>

  <line x1="120" y1="140" x2="218" y2="140" stroke="currentColor" stroke-width="1.7" marker-end="url(#rm-arr-am)"/>
  <text x="169" y="131" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">NaNO₂ + HCl</text>
  <text x="169" y="153" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.8">273–278 K (0–5°C)</text>

  <!-- Central Hub: ArN2+Cl- -->
  <rect x="222" y="106" width="154" height="68" rx="10" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="2.1"/>
  <text x="299" y="133" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">Ph–N₂⁺Cl⁻</text>
  <text x="299" y="150" text-anchor="middle" font-size="8.8" fill="currentColor" fill-opacity="0.85">Benzenediazonium</text>
  <text x="299" y="164" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.75">(N₂↑ is ultra-good LG)</text>

  <!-- Top Spoke 1: Sandmeyer -->
  <path d="M266,106 L220,66" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-am)"/>
  <rect x="128" y="30" width="168" height="34" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="212" y="44" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">Ph–Cl / Ph–Br / Ph–CN</text>
  <text x="212" y="57" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Cu₂Cl₂ / Cu₂Br₂ / CuCN (Sandmeyer)</text>

  <!-- Top Spoke 2: Gattermann / KI -->
  <path d="M332,106 L392,66" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-am)"/>
  <rect x="314" y="30" width="150" height="34" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="389" y="44" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">Ph–I  |  Ph–F</text>
  <text x="389" y="57" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">aq. KI (warm) | HBF₄, Δ (Balz-Sch.)</text>

  <!-- Right Spoke 1: Benzene -->
  <line x1="376" y1="122" x2="466" y2="96" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-am)"/>
  <rect x="470" y="76" width="154" height="38" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="547" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">BENZENE (Ph–H)</text>
  <text x="547" y="106" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.82">H₃PO₂ + H₂O  or  CH₃CH₂OH</text>

  <!-- Right Spoke 2: Phenol -->
  <line x1="376" y1="142" x2="466" y2="142" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-am)"/>
  <rect x="470" y="124" width="154" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="547" y="139" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">PHENOL (Ph–OH)</text>
  <text x="547" y="153" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.82">Warm H₂O (283 K) → + N₂↑</text>

  <!-- Right Spoke 3: Azo Dye Coupling -->
  <line x1="376" y1="162" x2="466" y2="192" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-am)"/>
  <rect x="470" y="172" width="154" height="50" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="547" y="187" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">AZO DYES (N₂ RETAINED!)</text>
  <text x="547" y="201" text-anchor="middle" font-size="8" fill="currentColor">PhOH (pH 9–10) → Orange dye</text>
  <text x="547" y="214" text-anchor="middle" font-size="8" fill="currentColor">PhNH₂ (pH 4–5) → Yellow dye</text>

  <!-- Bottom Spoke: Ph-NO2 -->
  <line x1="299" y1="174" x2="299" y2="210" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#rm-arr-am)"/>
  <rect x="210" y="212" width="178" height="24" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="299" y="227" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">HBF₄ → NaNO₂/Cu, Δ → Ph–NO₂</text>

  <!-- Bottom Reference Strip: Distinguishing 1°, 2°, 3° Amines -->
  <rect x="16" y="250" width="608" height="96" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="269" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">1° vs 2° vs 3° AMINES — JEE DISTINGUISHING &amp; BASICITY CHEAT STRIP</text>
  <line x1="28" y1="277" x2="612" y2="277" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>

  <text x="30" y="294" font-size="9" font-weight="700" fill="currentColor">• Hinsberg (PhSO₂Cl):</text>
  <text x="150" y="294" font-size="8.8" fill="currentColor">1° → KOH-soluble sulphonamide  |  2° → KOH-insoluble  |  3° → No reaction</text>

  <text x="30" y="312" font-size="9" font-weight="700" fill="currentColor">• Carbylamine (CHCl₃/KOH):</text>
  <text x="176" y="312" font-size="8.8" fill="currentColor">Foul R–NC given ONLY by 1° amines (aliphatic &amp; aromatic). Gabriel → 1° aliphatic ONLY!</text>

  <text x="30" y="330" font-size="9" font-weight="700" fill="currentColor">• Aq. Basicity Order:</text>
  <text x="148" y="330" font-size="8.8" font-weight="700" fill="currentColor">Methyl = 2° &gt; 1° &gt; 3° &gt; NH₃ (213)  |  Ethyl = 2° &gt; 3° &gt; 1° &gt; NH₃ (231)  |  Gas = 3° &gt; 2° &gt; 1°</text>
</svg>`
  },

  'chem-bonding': {
    title: 'VSEPR Geometry + Hybridization + MOT Bond-Order Decision Map',
    caption: 'Monochrome dual-panel guide covering Steric Number (SN 2–6) lone-pair shape distortions alongside the $14e^-$ MOT pyramid and paramagnetic traps.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VSEPR Hybridization and MOT Bond Order Decision Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-bond" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CHEMICAL BONDING: VSEPR SHAPE TREE &amp; MOT PYRAMID</text>

  <!-- Left Panel: VSEPR Steric Number Decision Table -->
  <rect x="16" y="30" width="368" height="252" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="30" width="368" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="200" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">VSEPR: SN = ½(V + M − C + A) → SHAPE BY LONE PAIRS</text>

  <!-- SN Rows -->
  <rect x="26" y="62" width="348" height="28" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1"/>
  <text x="36" y="80" font-size="9.2" font-weight="800" fill="currentColor">SN 2 (sp)</text>
  <text x="108" y="80" font-size="8.8" fill="currentColor">0 LP: Linear (180°) — CO₂, BeCl₂, C₂H₂</text>

  <rect x="26" y="96" width="348" height="32" rx="5" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1"/>
  <text x="36" y="116" font-size="9.2" font-weight="800" fill="currentColor">SN 3 (sp²)</text>
  <text x="108" y="109" font-size="8.6" fill="currentColor">0 LP: Trigonal Planar (BF₃, NO₃⁻)</text>
  <text x="108" y="122" font-size="8.6" fill="currentColor">1 LP: Bent / V-shape (SO₂, O₃, SnCl₂)</text>

  <rect x="26" y="134" width="348" height="40" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1"/>
  <text x="36" y="158" font-size="9.2" font-weight="800" fill="currentColor">SN 4 (sp³)</text>
  <text x="108" y="147" font-size="8.6" fill="currentColor">0 LP: Tetrahedral (109.5° — CH₄, NH₄⁺)</text>
  <text x="108" y="159" font-size="8.6" fill="currentColor">1 LP: Pyramidal (107° — NH₃, PCl₃, XeO₃)</text>
  <text x="108" y="171" font-size="8.6" fill="currentColor">2 LP: Bent (104.5° — H₂O, OF₂, ClO₂⁻)</text>

  <rect x="26" y="180" width="348" height="46" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="36" y="200" font-size="9.2" font-weight="800" fill="currentColor">SN 5 (sp³d)</text>
  <text x="36" y="213" font-size="7.6" fill="currentColor" fill-opacity="0.78">LP → Equatorial!</text>
  <text x="108" y="193" font-size="8.5" fill="currentColor">0 LP: TBP (PCl₅)  |  1 LP: See-Saw (SF₄)</text>
  <text x="108" y="206" font-size="8.5" fill="currentColor">2 LP: T-shape (ClF₃, BrF₃)</text>
  <text x="108" y="219" font-size="8.5" font-weight="700" fill="currentColor">3 LP: Linear (XeF₂, I₃⁻, ICl₂⁻)</text>

  <rect x="26" y="232" width="348" height="42" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="36" y="250" font-size="9.2" font-weight="800" fill="currentColor">SN 6 (sp³d²)</text>
  <text x="36" y="263" font-size="7.6" fill="currentColor" fill-opacity="0.78">SN 7: XeF₆ dist. Oh</text>
  <text x="108" y="245" font-size="8.5" fill="currentColor">0 LP: Octahedral (SF₆)  |  1 LP: Sq. Pyramidal (BrF₅)</text>
  <text x="108" y="260" font-size="8.5" font-weight="700" fill="currentColor">2 LP: Square Planar (XeF₄, ICl₄⁻ — trans LPs)</text>

  <!-- Right Panel: MOT 14 e- Pyramid -->
  <rect x="394" y="30" width="230" height="252" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="394" y="30" width="230" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="509" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">MOT BOND ORDER PYRAMID</text>

  <!-- Peak 14 e- -->
  <rect x="444" y="64" width="130" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.8"/>
  <text x="509" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">14 e⁻ → BO = 3.0</text>
  <text x="509" y="91" text-anchor="middle" font-size="8.2" fill="currentColor">N₂, CO, CN⁻, NO⁺ (Diamag)</text>

  <!-- Sloping pyramid lines -->
  <line x1="472" y1="96" x2="424" y2="188" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="546" y1="96" x2="594" y2="188" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>

  <!-- Step labels -->
  <text x="509" y="116" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">13 e⁻ / 15 e⁻  →  BO = 2.5 (Para)</text>
  <text x="509" y="135" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">12 e⁻ / 16 e⁻  →  BO = 2.0</text>
  <text x="509" y="154" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">11 e⁻ / 17 e⁻  →  BO = 1.5 (Para)</text>
  <text x="509" y="173" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">10 e⁻ / 18 e⁻  →  BO = 1.0</text>
  <text x="509" y="191" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.78">8 e⁻ (Be₂) / 20 e⁻ (Ne₂) → BO = 0</text>

  <!-- Paramagnetic Trap Box -->
  <rect x="406" y="204" width="206" height="66" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="509" y="219" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">EVEN-e⁻ PARAMAGNETIC TRAPS</text>
  <text x="509" y="234" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">B₂ (10 e⁻) &amp; O₂ (16 e⁻): 2 unpaired e⁻!</text>
  <text x="509" y="248" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.82">s–p mixing (≤14 e⁻): π2p &lt; σ2p_z</text>
  <text x="509" y="261" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.82">O₂⁺ (2.5) &gt; O₂ (2) &gt; O₂⁻ (1.5) &gt; O₂²⁻ (1)</text>

  <!-- Bottom Dipole & Bond Angle Strip -->
  <rect x="16" y="292" width="608" height="56" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="320" y="311" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">HIGH-FREQUENCY JEE TRAPS: DIPOLE MOMENT &amp; BACKBONDING</text>
  <text x="320" y="328" text-anchor="middle" font-size="8.8" fill="currentColor">μ(NH₃) &gt; μ(NF₃)  |  μ(CH₃Cl) &gt; μ(CH₃F)  |  BF₃ (planar pπ–pπ backbonding)  |  Bond Angle: NO₂⁺ (180°) &gt; NO₂ (134°) &gt; NO₂⁻ (115°)</text>
  <text x="320" y="342" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.78">Fajan’s Rule (Covalent ↑): Small cation, Large anion, High charge, Pseudo-inert d¹⁰ (Cu⁺, Ag⁺) &gt; Noble gas core</text>
</svg>`
  },

  'chem-thermo': {
    title: 'Chemical Thermodynamics: $\\Delta H, \\Delta S, \\Delta G$ & Spontaneity Decision Hub',
    caption: 'Monochrome Chemistry-convention roadmap linking First Law ($\\Delta U = q + w$), $\\Delta H = \\Delta U + \\Delta n_g RT$, the 4-quadrant $\\Delta G$ matrix, and $\\Delta G^\\circ = -RT\\ln K$.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chemical Thermodynamics Delta H Delta S Delta G Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-cth" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CHEMICAL THERMODYNAMICS: ΔU ↔ ΔH ↔ ΔG ↔ K_eq HUB</text>

  <!-- Top Row: First Law & Enthalpy Bridge -->
  <rect x="16" y="30" width="286" height="92" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="159" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">1. FIRST LAW (IUPAC CHEMISTRY SIGN)</text>
  <text x="159" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">ΔU = q + w    (w = −P_ext ΔV)</text>
  <text x="159" y="86" text-anchor="middle" font-size="8.8" fill="currentColor">Isothermal Rev: w = −2.303 nRT log(V₂/V₁)</text>
  <text x="159" y="102" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Free Expansion (P_ext=0): w = 0, q = 0, ΔU = 0</text>
  <text x="159" y="115" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Bomb Calorimeter (const V) measures q_v = ΔU</text>

  <line x1="302" y1="76" x2="336" y2="76" stroke="currentColor" stroke-width="1.6" marker-end="url(#rm-arr-cth)"/>

  <rect x="338" y="30" width="286" height="92" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="481" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2. ENTHALPY &amp; HESS’S LAW BRIDGE</text>
  <text x="481" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">ΔH = ΔU + Δn_g RT</text>
  <text x="481" y="86" text-anchor="middle" font-size="8.8" fill="currentColor">Count ONLY gaseous moles in Δn_g (ignore s, l)!</text>
  <text x="481" y="102" text-anchor="middle" font-size="8.6" fill="currentColor">ΔH_rxn = ΣBE(reactants) − ΣBE(products)</text>
  <text x="481" y="115" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">ΔH_rxn = ΣΔ_f H°(products) − ΣΔ_f H°(reactants)</text>

  <!-- Bottom Left: 4-Quadrant Gibbs Spontaneity Matrix -->
  <rect x="16" y="136" width="374" height="156" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="136" width="374" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="203" y="152" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">3. SPONTANEITY MATRIX: ΔG = ΔH − TΔS (&lt; 0 SPONTANEOUS)</text>

  <!-- 2x2 Grid -->
  <rect x="26" y="168" width="172" height="54" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <text x="112" y="184" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ΔH &lt; 0,  ΔS &gt; 0</text>
  <text x="112" y="199" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">ALWAYS Spontaneous</text>
  <text x="112" y="213" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">ΔG &lt; 0 at ALL T</text>

  <rect x="208" y="168" width="172" height="54" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1"/>
  <text x="294" y="184" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ΔH &gt; 0,  ΔS &lt; 0</text>
  <text x="294" y="199" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">NEVER Spontaneous</text>
  <text x="294" y="213" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">ΔG &gt; 0 at ALL T</text>

  <rect x="26" y="230" width="172" height="54" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,2"/>
  <text x="112" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ΔH &lt; 0,  ΔS &lt; 0</text>
  <text x="112" y="261" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Spontaneous at LOW T</text>
  <text x="112" y="275" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Requires T &lt; ΔH / ΔS</text>

  <rect x="208" y="230" width="172" height="54" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,2"/>
  <text x="294" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ΔH &gt; 0,  ΔS &gt; 0</text>
  <text x="294" y="261" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Spontaneous at HIGH T</text>
  <text x="294" y="275" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Requires T &gt; ΔH / ΔS</text>

  <!-- Bottom Right: Equilibrium & Entropy Box -->
  <rect x="402" y="136" width="222" height="156" rx="9" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.5"/>
  <text x="513" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">4. EQUILIBRIUM &amp; ENTROPY</text>
  <line x1="414" y1="164" x2="612" y2="164" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35"/>
  <text x="513" y="184" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ΔG = ΔG° + RT ln Q</text>
  <text x="513" y="204" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ΔG° = −2.303 RT log K</text>
  <text x="513" y="224" text-anchor="middle" font-size="8.6" fill="currentColor">At Eq: ΔG = 0 (NOT ΔG° = 0!)</text>
  <line x1="414" y1="234" x2="612" y2="234" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="513" y="252" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Ideal Gas Entropy Change:</text>
  <text x="513" y="268" text-anchor="middle" font-size="8.6" fill="currentColor">ΔS = nC_v ln(T₂/T₁) + nR ln(V₂/V₁)</text>
  <text x="513" y="283" text-anchor="middle" font-size="8.3" fill="currentColor" fill-opacity="0.8">ΔS_total = ΔS_sys + ΔS_surr &gt; 0</text>

  <!-- Footer Trap -->
  <rect x="16" y="304" width="608" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="320" y="323" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">UNIT TRAP: ΔH is in kJ/mol while ΔS &amp; R (8.314) are in J mol⁻¹ K⁻¹ — ALWAYS convert ΔH × 1000 before dividing by ΔS!</text>
  <text x="320" y="339" text-anchor="middle" font-size="8.5" fill="currentColor" fill-opacity="0.8">Extensive: U, H, S, G, C, V  |  Intensive: T, P, ρ, E°_cell, C_m, Δ_f H° (per mole)</text>
</svg>`
  },

  'phy-electrostatics': {
    title: 'Electrostatics Master Hub: Field, Potential, Gauss’s Law & Dipole Map',
    caption: 'Monochrome visual framework linking $\\vec{F}, \\vec{E}, V, U$, solid vs hollow sphere $E(r)/V(r)$ profiles, cube flux symmetry, and dipole formulas.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrostatics Field Potential Gauss Dipole Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-elec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ELECTROSTATICS: FIELD–POTENTIAL–GAUSS–DIPOLE HUB</text>

  <!-- Left Panel: The F-E-V-U Square -->
  <rect x="16" y="30" width="298" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="165" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CORE VECTOR ↔ SCALAR LINKS</text>

  <!-- 4 Corner Nodes -->
  <rect x="30" y="66" width="96" height="44" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="78" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">FIELD  E⃗</text>
  <text x="78" y="99" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.8">kQ / r² (Vector)</text>

  <rect x="204" y="66" width="96" height="44" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="252" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">POTENTIAL  V</text>
  <text x="252" y="99" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.8">kQ / r (Scalar)</text>

  <rect x="30" y="156" width="96" height="44" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="78" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">FORCE  F⃗</text>
  <text x="78" y="189" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.8">F⃗ = q E⃗</text>

  <rect x="204" y="156" width="96" height="44" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="252" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">ENERGY  U</text>
  <text x="252" y="189" text-anchor="middle" font-size="8.6" fill="currentColor" fill-opacity="0.8">U = q V</text>

  <!-- Arrows between F, E, V, U -->
  <line x1="126" y1="80" x2="202" y2="80" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-elec)"/>
  <text x="164" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">−∫ E⃗·dr⃗</text>
  <line x1="202" y1="96" x2="128" y2="96" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-elec)"/>
  <text x="164" y="109" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">E⃗ = −∇V</text>

  <line x1="78" y1="110" x2="78" y2="154" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-elec)"/>
  <text x="64" y="136" text-anchor="end" font-size="8.2" font-weight="700" fill="currentColor">× q</text>

  <line x1="252" y1="110" x2="252" y2="154" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-elec)"/>
  <text x="266" y="136" font-size="8.2" font-weight="700" fill="currentColor">× q</text>

  <line x1="202" y1="178" x2="128" y2="178" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#rm-arr-elec)"/>
  <text x="165" y="172" text-anchor="middle" font-size="8" fill="currentColor">F = −dU/dr</text>

  <!-- Right Panel: Sphere Graphs (Shell vs Solid Non-Conducting) -->
  <rect x="326" y="30" width="298" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="326" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="475" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">SPHERE PROFILES: CONDUCTING vs INSULATING</text>

  <!-- Mini Graph 1: E(r) -->
  <line x1="346" y1="142" x2="466" y2="142" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-elec)"/>
  <line x1="346" y1="142" x2="346" y2="66" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-elec)"/>
  <text x="341" y="72" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor">E</text>
  <text x="466" y="153" text-anchor="end" font-size="8.2" fill="currentColor">r</text>
  <line x1="396" y1="78" x2="396" y2="142" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2" stroke-opacity="0.55"/>
  <text x="396" y="153" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">R</text>
  <!-- Solid sphere linear inside -->
  <line x1="346" y1="142" x2="396" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <!-- Shell zero inside (dashed thick) -->
  <line x1="346" y1="140" x2="395" y2="140" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4,2"/>
  <!-- Outside 1/r^2 -->
  <path d="M396,82 Q418,126 460,136" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="372" y="102" font-size="7.6" fill="currentColor">Solid ∝ r</text>
  <text x="424" y="96" font-size="7.6" fill="currentColor">∝ 1/r²</text>
  <text x="406" y="170" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Shell inside: E = 0</text>
  <text x="406" y="183" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Solid inside: E = ρr / 3ε₀</text>

  <!-- Mini Graph 2: V(r) -->
  <line x1="490" y1="142" x2="612" y2="142" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-elec)"/>
  <line x1="490" y1="142" x2="490" y2="66" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-elec)"/>
  <text x="485" y="72" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor">V</text>
  <text x="612" y="153" text-anchor="end" font-size="8.2" fill="currentColor">r</text>
  <line x1="540" y1="74" x2="540" y2="142" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2" stroke-opacity="0.55"/>
  <text x="540" y="153" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">R</text>
  <!-- Solid sphere parabola 1.5 V_s -> V_s -->
  <path d="M490,74 Q518,74 540,96" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- Shell flat V_s -->
  <line x1="490" y1="96" x2="540" y2="96" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,2"/>
  <!-- Outside 1/r -->
  <path d="M540,96 Q568,124 606,134" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="494" y="70" font-size="7.5" font-weight="700" fill="currentColor">1.5 V_s</text>
  <text x="545" y="92" font-size="7.5" fill="currentColor">V_s</text>
  <text x="550" y="170" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Shell inside: V = kQ/R</text>
  <text x="550" y="183" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Solid center: V = 1.5 kQ/R</text>

  <text x="475" y="204" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.78">Ring axis max E at x = ±R/√2  |  Line: λ/(2πε₀r)  |  Sheet: σ/(2ε₀)</text>

  <!-- Bottom Row: Gauss Flux Shortcuts + Electric Dipole -->
  <rect x="16" y="228" width="298" height="118" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="165" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">GAUSS’S LAW: ∮ E⃗·dA⃗ = q_in / ε₀</text>
  <line x1="28" y1="255" x2="302" y2="255" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="30" y="273" font-size="8.8" fill="currentColor">• Cube Center: Φ_cube = q/ε₀,  Φ_face = q / (6ε₀)</text>
  <text x="30" y="291" font-size="8.8" fill="currentColor">• Cube Face-Center: Φ_cube = q / (2ε₀)</text>
  <text x="30" y="309" font-size="8.8" fill="currentColor">• Cube Edge-Center: Φ_cube = q / (4ε₀)</text>
  <text x="30" y="328" font-size="8.8" font-weight="700" fill="currentColor">• Cube Corner: Φ_cube = q/(8ε₀),  3 far faces = q/(24ε₀)</text>

  <rect x="326" y="228" width="298" height="118" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="475" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">ELECTRIC DIPOLE (p⃗ = q d⃗, −q → +q)</text>
  <line x1="338" y1="255" x2="612" y2="255" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="340" y="273" font-size="8.8" font-weight="700" fill="currentColor">• Axial: E = 2kp/r³ (∥ p⃗)   |   Equatorial: E = kp/r³ (−p⃗)</text>
  <text x="340" y="291" font-size="8.8" fill="currentColor">• General (r, θ): E = (kp/r³)√(1 + 3cos²θ),  V = kp cosθ/r²</text>
  <text x="340" y="309" font-size="8.8" fill="currentColor">• Torque: τ⃗ = p⃗ × E⃗   |   PE: U = −p⃗ · E⃗</text>
  <text x="340" y="328" font-size="8.6" font-weight="700" fill="currentColor">• Stable Eq: θ = 0° (U = −pE)  |  Unstable: θ = 180° (+pE)</text>
</svg>`
  },

  'phy-wave-optics': {
    title: 'Wave Optics Decision Tree: YDSE, Single-Slit Diffraction & Polarization',
    caption: 'Unified monochrome comparison of YDSE interference, thin-slab shifts, Fraunhofer diffraction minima/central width, and Malus/Brewster polarization.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wave Optics Interference Diffraction and Polarization Decision Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-wopt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <!-- Root Node -->
  <rect x="190" y="10" width="260" height="32" rx="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
  <text x="320" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">WAVE OPTICS — 3 HIGH-ROI PILLARS</text>

  <!-- Branch Connectors -->
  <path d="M320,42 L320,56 M113,56 L527,56 M113,56 L113,70 M320,56 L320,70 M527,56 L527,70" fill="none" stroke="currentColor" stroke-width="1.4"/>

  <!-- Pillar 1: YDSE Interference -->
  <rect x="16" y="72" width="194" height="222" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="72" width="194" height="28" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="113" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">1. YDSE INTERFERENCE</text>

  <text x="26" y="116" font-size="8.8" font-weight="700" fill="currentColor">• Fringe Width: β = λD / d</text>
  <text x="26" y="133" font-size="8.4" fill="currentColor" fill-opacity="0.82">In medium μ: β' = β / μ</text>
  <line x1="26" y1="142" x2="200" y2="142" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>

  <text x="26" y="158" font-size="8.6" font-weight="700" fill="currentColor">• Maxima: Δx = nλ  (φ = 2nπ)</text>
  <text x="26" y="174" font-size="8.6" font-weight="700" fill="currentColor">• Minima: Δx = (n − ½)λ</text>
  <line x1="26" y1="183" x2="200" y2="183" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>

  <text x="26" y="199" font-size="8.5" fill="currentColor">• I = I₁ + I₂ + 2√(I₁I₂) cosφ</text>
  <text x="26" y="215" font-size="8.5" fill="currentColor">• Equal slits: I = 4I₀ cos²(φ/2)</text>
  <text x="26" y="231" font-size="8.4" font-weight="700" fill="currentColor">• I_max/I_min = (√I₁+√I₂)²/(√I₁−√I₂)²</text>
  <line x1="26" y1="240" x2="200" y2="240" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>

  <text x="26" y="256" font-size="8.4" font-weight="800" fill="currentColor">Thin Slab (μ, t) on 1 slit:</text>
  <text x="26" y="271" font-size="8.3" fill="currentColor">Shift Δy = (μ − 1)t D / d</text>
  <text x="26" y="285" font-size="8.1" fill="currentColor" fill-opacity="0.8">Shifts TOWARD slab; β unchanged!</text>

  <!-- Pillar 2: Single-Slit Diffraction -->
  <rect x="223" y="72" width="194" height="222" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="223" y="72" width="194" height="28" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="320" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">2. SINGLE-SLIT DIFFRACTION</text>

  <!-- Mini intensity sketch -->
  <line x1="242" y1="158" x2="398" y2="158" stroke="currentColor" stroke-width="1"/>
  <path d="M244,158 Q256,148 268,158 Q280,140 292,158 Q320,96 348,158 Q360,140 372,158 Q384,148 396,158" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.6"/>
  <text x="320" y="170" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">Central Max Width = 2λD / a</text>

  <line x1="233" y1="178" x2="407" y2="178" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="233" y="195" font-size="8.6" font-weight="800" fill="currentColor">• MINIMA (Dark!): a sinθ = nλ</text>
  <text x="233" y="210" font-size="8.2" fill="currentColor" fill-opacity="0.82">(n = 1, 2, 3… — OPPOSITE of YDSE!)</text>
  <text x="233" y="227" font-size="8.5" fill="currentColor">• Sec. Max: a sinθ = (2n+1)λ/2</text>
  <line x1="233" y1="237" x2="407" y2="237" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>

  <text x="233" y="253" font-size="8.4" font-weight="700" fill="currentColor">• Angular Central Width = 2λ/a</text>
  <text x="233" y="269" font-size="8.4" fill="currentColor">• Secondary Width = λD/a (half!)</text>
  <text x="233" y="285" font-size="8.2" fill="currentColor" fill-opacity="0.8">• Rayleigh Limit: Δθ = 1.22 λ/D</text>

  <!-- Pillar 3: Polarization -->
  <rect x="430" y="72" width="194" height="222" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="430" y="72" width="194" height="28" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="527" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">3. POLARIZATION &amp; MALUS</text>

  <!-- Polaroid Chain Diagram -->
  <rect x="440" y="108" width="44" height="32" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="462" y="122" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">Unpol.</text>
  <text x="462" y="134" text-anchor="middle" font-size="8.2" fill="currentColor">I₀</text>
  <line x1="484" y1="124" x2="504" y2="124" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-wopt)"/>
  <rect x="506" y="108" width="44" height="32" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="528" y="122" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">P₁</text>
  <text x="528" y="134" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">I₀/2</text>
  <line x1="550" y1="124" x2="570" y2="124" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-wopt)"/>
  <rect x="572" y="108" width="44" height="32" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="594" y="121" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">P₂ (θ)</text>
  <text x="594" y="134" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">½I₀cos²θ</text>

  <line x1="440" y1="152" x2="614" y2="152" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="440" y="169" font-size="8.6" font-weight="800" fill="currentColor">• Malus’s Law: I = I_pol cos²θ</text>
  <text x="440" y="185" font-size="8.3" fill="currentColor" fill-opacity="0.82">First polaroid ALWAYS halves I₀!</text>
  <text x="440" y="201" font-size="8.3" fill="currentColor">3 polaroids (45° middle): I = I₀/8</text>
  <line x1="440" y1="212" x2="614" y2="212" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>

  <text x="440" y="229" font-size="8.8" font-weight="800" fill="currentColor">• Brewster’s Law (Reflection):</text>
  <text x="440" y="246" font-size="9.5" font-weight="800" fill="currentColor">  tan(i_p) = μ   &amp;   i_p + r = 90°</text>
  <text x="440" y="263" font-size="8.2" fill="currentColor">Reflected ray = 100% polarized</text>
  <text x="440" y="278" font-size="8.2" fill="currentColor" fill-opacity="0.8">Refracted ray = partially polarized</text>

  <!-- Footer Strip -->
  <rect x="16" y="306" width="608" height="42" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="320" y="324" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">KEY PHASE–PATH LINK:  Δφ = (2π / λ) Δx   |   Coherent sources need CONSTANT Δφ (same frequency)</text>
  <text x="320" y="339" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.8">Trap: Only TRANSVERSE waves (light) can be polarized — longitudinal sound waves CANNOT be polarized!</text>
</svg>`
  },

  'phy-modern': {
    title: 'Modern Physics 4-Quadrant Master Hub (Photoelectric, Bohr, Matter Waves & Nuclei)',
    caption: 'Highest-ROI chapter in JEE Physics (3–4 Qs/shift): all $1240$-shortcuts, Bohr scaling powers, de Broglie formulas, and nuclear $Q$-value rules.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modern Physics Photoelectric Bohr de Broglie Nuclear Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-mod" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MODERN PHYSICS — 4-QUADRANT JEE SCORING ENGINE (3–4 Qs/SHIFT)</text>

  <!-- Quadrant 1: Photoelectric Effect -->
  <rect x="16" y="28" width="298" height="148" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="28" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="165" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">1. PHOTOELECTRIC EFFECT &amp; PHOTONS</text>
  <text x="28" y="68" font-size="9.5" font-weight="800" fill="currentColor">E(eV) = 1240 / λ(nm) = 12400 / λ(Å)</text>
  <text x="28" y="86" font-size="9.2" font-weight="700" fill="currentColor">K_max = eV₀ = hν − φ₀ = hc(1/λ − 1/λ₀)</text>
  <text x="28" y="104" font-size="8.6" fill="currentColor">• V₀ vs ν graph: Slope = h/e (universal!), y-int = −φ₀/e</text>
  <text x="28" y="121" font-size="8.6" fill="currentColor">• Radiation Pressure: P = I/c (abs),  2I/c (reflected)</text>
  <text x="28" y="139" font-size="8.5" font-weight="700" fill="currentColor">• Intensity ↑ → Current ↑ ONLY (K_max &amp; V₀ UNCHANGED!)</text>
  <text x="28" y="156" font-size="8.3" fill="currentColor" fill-opacity="0.8">• Frequency ↑ (ν &gt; ν₀) → K_max &amp; V₀ increase linearly</text>

  <!-- Quadrant 2: Bohr Model & Spectra -->
  <rect x="326" y="28" width="298" height="148" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="326" y="28" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="475" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2. BOHR ATOM (H-LIKE, Z) &amp; SPECTRA</text>
  <text x="338" y="68" font-size="9.2" font-weight="800" fill="currentColor">r_n = 0.529 (n²/Z) Å   |   v_n = 2.18×10⁶ (Z/n) m/s</text>
  <text x="338" y="86" font-size="9.2" font-weight="800" fill="currentColor">E_n = −13.6 (Z²/n²) eV   |   K = −E,  U = 2E</text>
  <text x="338" y="104" font-size="8.5" fill="currentColor">• H levels (eV): −13.6 (1), −3.40 (2), −1.51 (3), −0.85 (4)</text>
  <text x="338" y="121" font-size="8.6" fill="currentColor">• 1/λ = R Z² (1/n₁² − 1/n₂²): Lyman(1,UV), Balmer(2,Vis)</text>
  <text x="338" y="139" font-size="8.5" font-weight="700" fill="currentColor">• Lines (sample): n(n−1)/2   |   Single atom max: n − 1</text>
  <text x="338" y="156" font-size="8.3" fill="currentColor" fill-opacity="0.8">• Orbit Time Period T_n ∝ n³/Z²  |  L_n = nh/(2π)</text>

  <!-- Quadrant 3: de Broglie Matter Waves -->
  <rect x="16" y="186" width="298" height="158" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="186" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="165" y="202" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">3. de BROGLIE MATTER WAVES</text>
  <text x="28" y="226" font-size="9.5" font-weight="800" fill="currentColor">λ = h / p = h / √(2mK) = h / √(2mqV)</text>
  <text x="28" y="246" font-size="9" font-weight="700" fill="currentColor">• Electron shortcut: λ_e ≈ 12.27 / √V  Å</text>
  <text x="28" y="264" font-size="8.6" fill="currentColor">• Thermal neutron at T: λ = h / √(3m k_B T)</text>
  <text x="28" y="282" font-size="8.6" fill="currentColor">• Bohr standing wave: 2π r_n = n λ_n  (n waves in orbit!)</text>
  <line x1="28" y1="294" x2="302" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="311" font-size="8.5" font-weight="700" fill="currentColor">• Ratio Check (p vs α): Same V → λ ∝ 1/√(mq)</text>
  <text x="28" y="328" font-size="8.5" fill="currentColor">  λ_p / λ_α = √(4×2 / 1×1) = 2√2   |   Same K → λ ∝ 1/√m</text>

  <!-- Quadrant 4: Nuclear Physics -->
  <rect x="326" y="186" width="298" height="158" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="326" y="186" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="475" y="202" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">4. NUCLEI, BINDING ENERGY &amp; Q-VALUE</text>
  <text x="338" y="226" font-size="9.2" font-weight="800" fill="currentColor">R = R₀ A¹/³ (1.2 fm)   |   Density ρ = CONST (indep. of A!)</text>
  <text x="338" y="246" font-size="9" font-weight="700" fill="currentColor">• BE = Δm × 931.5 MeV  (Peak BE/A ≈ 8.8 MeV at ⁵⁶Fe)</text>
  <text x="338" y="264" font-size="8.6" font-weight="700" fill="currentColor">• Q = (M_react − M_prod)c² = BE_prod − BE_react</text>
  <text x="338" y="282" font-size="8.5" fill="currentColor">• Fission (heavy) &amp; Fusion (light): both raise BE/A → Q &gt; 0</text>
  <line x1="338" y1="294" x2="612" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="338" y="311" font-size="8.5" font-weight="800" fill="currentColor">• β⁺ Decay Atomic-Mass Trap (2m_e!):</text>
  <text x="338" y="328" font-size="8.4" fill="currentColor">  Q(β⁺) = [M_atom(X) − M_atom(Y) − 2m_e] c²</text>
</svg>`
  },

  'phy-ac': {
    title: 'Series LCR Phasor, Impedance Triangle, Resonance & EM Waves Hub',
    caption: 'Monochrome visual roadmap connecting LCR voltage/impedance triangles, power factor $\\cos\\phi$, resonance quality factor $Q$, and EM wave polarization.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Series LCR Phasor Impedance Triangle Resonance and EM Waves Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">SERIES LCR PHASOR, IMPEDANCE TRIANGLE &amp; EM WAVES</text>

  <!-- Top Left: Phasor & Impedance Triangle -->
  <rect x="16" y="30" width="298" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="165" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">LCR PHASOR &amp; IMPEDANCE TRIANGLE</text>

  <!-- Phasor axes -->
  <line x1="66" y1="168" x2="210" y2="168" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm-arr-ac)"/>
  <text x="148" y="182" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">R  (V_R, in phase with I)</text>

  <line x1="66" y1="168" x2="66" y2="74" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-ac)"/>
  <text x="58" y="84" text-anchor="end" font-size="8.6" font-weight="700" fill="currentColor">X_L</text>
  <text x="58" y="96" text-anchor="end" font-size="7.8" fill="currentColor" fill-opacity="0.78">(+90°)</text>

  <line x1="66" y1="168" x2="66" y2="204" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2" marker-end="url(#rm-arr-ac)"/>
  <text x="58" y="202" text-anchor="end" font-size="8.4" fill="currentColor">X_C</text>

  <!-- Vertical leg & Hypotenuse Z -->
  <line x1="208" y1="168" x2="208" y2="88" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
  <text x="216" y="132" font-size="9" font-weight="700" fill="currentColor">X_L − X_C</text>

  <line x1="66" y1="168" x2="208" y2="88" stroke="currentColor" stroke-width="2.1" marker-end="url(#rm-arr-ac)"/>
  <text x="128" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" transform="rotate(-29 128 118)">Z = √(R² + (X_L−X_C)²)</text>
  <text x="100" y="160" font-size="9.5" font-weight="800" fill="currentColor">φ</text>

  <text x="165" y="205" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">cosφ = R / Z   |   P_avg = V_rms I_rms cosφ = I_rms² R</text>

  <!-- Top Right: Resonance Curve & Q-Factor -->
  <rect x="326" y="30" width="298" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="326" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="475" y="46" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">RESONANCE (X_L = X_C) &amp; QUALITY FACTOR</text>

  <!-- Resonance Curve -->
  <line x1="354" y1="146" x2="602" y2="146" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-ac)"/>
  <line x1="354" y1="146" x2="354" y2="66" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-ac)"/>
  <text x="348" y="74" text-anchor="end" font-size="8.6" font-weight="700" fill="currentColor">I_0</text>
  <text x="602" y="158" text-anchor="end" font-size="8.4" fill="currentColor">ω</text>

  <path d="M362,144 Q432,142 466,76 Q500,142 586,144" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.9"/>
  <line x1="466" y1="76" x2="466" y2="146" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="466" y="159" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">ω₀ = 1/√(LC)</text>

  <!-- Half-power bandwidth -->
  <line x1="440" y1="108" x2="492" y2="108" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-ac)" marker-end="url(#rm-arr-ac)"/>
  <text x="530" y="106" font-size="8.2" font-weight="700" fill="currentColor">Δω = R / L</text>
  <text x="530" y="118" font-size="7.8" fill="currentColor" fill-opacity="0.78">(at I_max / √2)</text>

  <text x="475" y="178" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">At ω₀: Z_min = R,  cosφ = 1,  V_L = V_C</text>
  <text x="475" y="194" text-anchor="middle" font-size="8.6" fill="currentColor">Q = ω₀L/R = (1/R)√(L/C) = V_L/V_R (Sharpness!)</text>
  <text x="475" y="208" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.8">Pure L or C: cosφ = 0 → Wattless current (P_avg = 0)</text>

  <!-- Bottom Row: RMS Values + EM Waves -->
  <rect x="16" y="228" width="298" height="118" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="165" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">RMS &amp; TRANSFORMER TRAPS</text>
  <line x1="28" y1="255" x2="302" y2="255" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="30" y="273" font-size="8.8" font-weight="700" fill="currentColor">• Sinusoid: I_rms = I₀/√2,  I_avg(half) = 2I₀/π</text>
  <text x="30" y="291" font-size="8.8" font-weight="700" fill="currentColor">• Mixed DC+AC: I_rms = √(I_dc² + I₁²/2 + I₂²/2)</text>
  <text x="30" y="309" font-size="8.6" fill="currentColor">• Ideal Transformer: V_s/V_p = N_s/N_p = I_p/I_s</text>
  <text x="30" y="328" font-size="8.3" fill="currentColor" fill-opacity="0.8">• Transformer FAILS on pure DC (dΦ/dt = 0)!</text>

  <rect x="326" y="228" width="298" height="118" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="475" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">EM WAVES (MAXWELL ESSENTIALS)</text>
  <line x1="338" y1="255" x2="612" y2="255" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="340" y="273" font-size="8.8" font-weight="800" fill="currentColor">• c = 1/√(μ₀ε₀) = E₀/B₀ = ω/k   &amp;   Ê × B̂ = ĉ</text>
  <text x="340" y="291" font-size="8.6" fill="currentColor">• Energy split 50-50: u_E = u_B = ¼ε₀E₀²; u_avg = ½ε₀E₀²</text>
  <text x="340" y="309" font-size="8.6" fill="currentColor">• Intensity I = u_avg · c   |   Disp. Current I_d = ε₀ dΦ_E/dt</text>
  <text x="340" y="328" font-size="8.2" font-weight="700" fill="currentColor">• Spectrum (λ ↓): Radio &gt; Micro &gt; IR &gt; Vis &gt; UV &gt; X &gt; γ</text>
</svg>`
  },

  'math-3d': {
    title: '3D Geometry Master Decision Tree: Skew Lines, Shortest Distance, Foot & Image',
    caption: 'Step-by-step monochrome flowchart for JEE’s highest-ROI Maths chapter — normalize lines, branch parallel vs skew/intersecting, and find foot/image cleanly.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Geometry Skew Lines Shortest Distance Foot and Image Decision Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-3d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">3D GEOMETRY: LINES, SHORTEST DISTANCE &amp; IMAGE DECISION TREE</text>

  <!-- Step 1: Normalize Lines -->
  <rect x="116" y="28" width="408" height="44" rx="8" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.7"/>
  <text x="320" y="45" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">STEP 1: NORMALIZE SYMMETRIC FORM FIRST! (Coeff of x, y, z MUST be +1)</text>
  <text x="320" y="62" text-anchor="middle" font-size="9" fill="currentColor">L₁: r⃗ = a⃗₁ + λb⃗₁   |   L₂: r⃗ = a⃗₂ + μb⃗₂   (Ex: (1−y)/2 → (y−1)/(−2) ⇒ DR = −2!)</text>

  <!-- Decision Node -->
  <line x1="320" y1="72" x2="320" y2="90" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-3d)"/>
  <rect x="206" y="92" width="228" height="30" rx="15" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6"/>
  <text x="320" y="111" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">CHECK: Are b⃗₁ and b⃗₂ PARALLEL (b⃗₁ × b⃗₂ = 0⃗)?</text>

  <!-- Left Branch: YES (Parallel) -->
  <path d="M206,107 L148,107 L148,136" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-3d)"/>
  <text x="174" y="101" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">YES</text>

  <rect x="16" y="138" width="266" height="96" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="149" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">PARALLEL LINES (b⃗₁ = k b⃗₂ = b⃗)</text>
  <line x1="28" y1="164" x2="270" y2="164" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="149" y="185" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">d = | (a⃗₂ − a⃗₁) × b⃗ | / | b⃗ |</text>
  <text x="149" y="204" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.82">If d = 0 → Coincident (same line)</text>
  <text x="149" y="221" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Trap: Skew formula gives 0/0 here!</text>

  <!-- Right Branch: NO (Skew or Intersecting) -->
  <path d="M434,107 L492,107 L492,136" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-3d)"/>
  <text x="464" y="101" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">NO</text>

  <rect x="302" y="138" width="322" height="96" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <text x="463" y="156" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">SKEW OR INTERSECTING LINES (b⃗₁ ∦ b⃗₂)</text>
  <line x1="314" y1="164" x2="612" y2="164" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="463" y="185" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">d = | (a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) | / | b⃗₁ × b⃗₂ |</text>
  <text x="463" y="204" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">d = 0 (box product = 0) ⇒ COPLANAR / INTERSECTING!</text>
  <text x="463" y="221" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.82">Angle: cosθ = |b⃗₁ · b⃗₂| / (|b⃗₁||b⃗₂|); ⊥ iff b⃗₁·b⃗₂ = 0</text>

  <!-- Bottom Panel: Foot of Perpendicular & Image of Point P in a Line -->
  <rect x="16" y="248" width="608" height="100" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <text x="320" y="267" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">FOOT OF PERPENDICULAR (M) &amp; MIRROR IMAGE (P') OF POINT P IN LINE L</text>
  <line x1="28" y1="275" x2="612" y2="275" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>

  <!-- 3-Step Flow Inside Bottom Panel -->
  <rect x="28" y="284" width="176" height="52" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="116" y="301" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">1. Parametrize Foot M</text>
  <text x="116" y="317" text-anchor="middle" font-size="8.5" fill="currentColor">M(λ) = a⃗ + λ b⃗</text>
  <text x="116" y="330" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">(x₁+aλ, y₁+bλ, z₁+cλ)</text>

  <line x1="204" y1="310" x2="228" y2="310" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-3d)"/>

  <rect x="232" y="284" width="176" height="52" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="301" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">2. Enforce Orthogonality</text>
  <text x="320" y="317" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">PM⃗ · b⃗ = 0  ⇒  solve λ</text>
  <text x="320" y="330" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">Distance d = |PM⃗|</text>

  <line x1="408" y1="310" x2="432" y2="310" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-3d)"/>

  <rect x="436" y="284" width="176" height="52" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <text x="524" y="301" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">3. Reflect Across M</text>
  <text x="524" y="317" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">P' = 2M − P</text>
  <text x="524" y="330" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.78">(M is midpoint of PP')</text>
</svg>`
  },

  'math-vectors': {
    title: 'Vector Algebra Master Hub: Dot, Cross, Box & Vector Triple Products',
    caption: 'Monochrome visual framework unifying all 4 vector products, Lagrange’s identity, projection formulas, areas, volumes, and coplanarity checks.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vector Algebra Dot Cross Box and Vector Triple Products Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">VECTOR ALGEBRA: THE 4 ESSENTIAL PRODUCTS &amp; IDENTITIES</text>

  <!-- 2x2 Product Grid -->
  <!-- Box 1: Dot Product -->
  <rect x="16" y="30" width="298" height="122" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="165" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">1. DOT PRODUCT: a⃗ · b⃗ = |a⃗||b⃗| cosθ (SCALAR)</text>
  <text x="28" y="70" font-size="8.8" font-weight="700" fill="currentColor">• Perpendicular check: a⃗ ⊥ b⃗  ⇔  a⃗ · b⃗ = 0</text>
  <text x="28" y="88" font-size="8.8" fill="currentColor">• Scalar projection of a⃗ on b⃗ = (a⃗ · b⃗) / |b⃗|</text>
  <text x="28" y="106" font-size="8.8" fill="currentColor">• Vector projection of a⃗ on b⃗ = [(a⃗ · b⃗)/|b⃗|²] b⃗</text>
  <text x="28" y="124" font-size="8.5" fill="currentColor" fill-opacity="0.82">• |a⃗ ± b⃗|² = |a⃗|² + |b⃗|² ± 2(a⃗ · b⃗)</text>
  <text x="28" y="141" font-size="8.4" font-weight="700" fill="currentColor">• Unit vectors: |â + b̂| = 2cos(θ/2), |â − b̂| = 2sin(θ/2)</text>

  <!-- Box 2: Cross Product -->
  <rect x="326" y="30" width="298" height="122" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="326" y="30" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="475" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2. CROSS PRODUCT: a⃗ × b⃗ = |a⃗||b⃗| sinθ n̂ (VECTOR)</text>
  <text x="338" y="70" font-size="8.8" font-weight="700" fill="currentColor">• Parallel / Collinear check: a⃗ ∥ b⃗  ⇔  a⃗ × b⃗ = 0⃗</text>
  <text x="338" y="88" font-size="8.8" fill="currentColor">• Area of △ (adj. sides a⃗, b⃗) = ½ |a⃗ × b⃗|</text>
  <text x="338" y="106" font-size="8.8" fill="currentColor">• Area of ∥gram = |a⃗ × b⃗| = ½ |d⃗₁ × d⃗₂| (diagonals)</text>
  <text x="338" y="124" font-size="8.6" font-weight="700" fill="currentColor">• Unit vector ⊥ to BOTH a⃗, b⃗:  n̂ = ± (a⃗ × b⃗) / |a⃗ × b⃗|</text>
  <text x="338" y="141" font-size="8.4" fill="currentColor" fill-opacity="0.82">• Anti-commutative: b⃗ × a⃗ = −(a⃗ × b⃗)</text>

  <!-- Box 3: Scalar Triple Product (Box Product) -->
  <rect x="16" y="162" width="298" height="122" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="162" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="165" y="178" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">3. SCALAR TRIPLE PRODUCT: [a⃗ b⃗ c⃗] = a⃗ · (b⃗ × c⃗)</text>
  <text x="28" y="202" font-size="8.8" font-weight="700" fill="currentColor">• Coplanarity: a⃗, b⃗, c⃗ coplanar  ⇔  [a⃗ b⃗ c⃗] = 0</text>
  <text x="28" y="220" font-size="8.8" fill="currentColor">• Vol. of Parallelepiped = |[a⃗ b⃗ c⃗]|  (3×3 det!)</text>
  <text x="28" y="238" font-size="8.8" fill="currentColor">• Vol. of Tetrahedron = (1/6) |[a⃗ b⃗ c⃗]|</text>
  <text x="28" y="256" font-size="8.5" fill="currentColor" fill-opacity="0.85">• Cyclic invariant: [a⃗ b⃗ c⃗] = [b⃗ c⃗ a⃗] = [c⃗ a⃗ b⃗]</text>
  <text x="28" y="273" font-size="8.4" font-weight="700" fill="currentColor">• [a⃗+b⃗  b⃗+c⃗  c⃗+a⃗] = 2[a⃗ b⃗ c⃗]  |  [a⃗×b⃗  b⃗×c⃗  c⃗×a⃗] = [a⃗ b⃗ c⃗]²</text>

  <!-- Box 4: Vector Triple Product (VTP) -->
  <rect x="326" y="162" width="298" height="122" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="326" y="162" width="298" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="475" y="178" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">4. VECTOR TRIPLE PRODUCT (VTP — JEE FAVORITE!)</text>
  <text x="475" y="203" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗) b⃗ − (a⃗ · b⃗) c⃗</text>
  <text x="338" y="222" font-size="8.6" fill="currentColor">• Mnemonic: (Outer · Far) Middle − (Outer · Near) Far</text>
  <text x="338" y="239" font-size="8.6" font-weight="700" fill="currentColor">• Lies in the PLANE of b⃗ &amp; c⃗, and is ⊥ to a⃗!</text>
  <text x="338" y="256" font-size="8.6" fill="currentColor">• (a⃗ × b⃗) × c⃗ = (a⃗ · c⃗) b⃗ − (b⃗ · c⃗) a⃗  (NOT associative!)</text>
  <text x="338" y="273" font-size="8.4" fill="currentColor" fill-opacity="0.82">• Solve r⃗ × a⃗ = b⃗: dot with c⃗ or take cross with a⃗</text>

  <!-- Bottom Universal Bridge: Lagrange's Identity -->
  <rect x="16" y="296" width="608" height="52" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="320" y="317" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">LAGRANGE’S IDENTITY (DOT ↔ CROSS BRIDGE):   |a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|² |b⃗|²</text>
  <text x="320" y="336" text-anchor="middle" font-size="8.6" fill="currentColor">Vector Equation Trick: If a⃗ + b⃗ + c⃗ = 0⃗, then a⃗ × b⃗ = b⃗ × c⃗ = c⃗ × a⃗ (Sine Rule) &amp; |a⃗+b⃗+c⃗|² = 0 gives Σ(a⃗·b⃗)</text>
</svg>`
  },

  'math-matrices': {
    title: 'Matrices & Linear Systems ($AX = B$) Decision Flowchart + Adjoint Power Tower',
    caption: 'Monochrome flowchart for Cramer’s Rule / consistency of $AX = B$, adjoint determinant powers, Cayley–Hamilton shortcut, and special matrix rules.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matrices Linear Systems Decision Flowchart and Adjoint Power Tower" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-mat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MATRICES &amp; DETERMINANTS: AX = B FLOWCHART &amp; ADJOINT IDENTITIES</text>

  <!-- Left Panel: Linear System Consistency Flowchart -->
  <rect x="16" y="30" width="336" height="248" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="30" width="336" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="184" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">SYSTEM OF EQUATIONS AX = B (COMPUTE Δ = |A|)</text>

  <!-- Root decision -->
  <rect x="116" y="64" width="136" height="26" rx="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.5"/>
  <text x="184" y="81" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">Is Δ = |A| ≠ 0 ?</text>

  <!-- Left YES -->
  <path d="M116,77 L74,77 L74,108" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-mat)"/>
  <text x="95" y="72" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">YES</text>
  <rect x="26" y="110" width="114" height="62" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <text x="83" y="128" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">UNIQUE SOLN</text>
  <text x="83" y="144" text-anchor="middle" font-size="8.5" fill="currentColor">X = A⁻¹ B</text>
  <text x="83" y="159" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.8">x = Δ₁/Δ, y = Δ₂/Δ</text>

  <!-- Right NO (Delta = 0) -->
  <path d="M252,77 L262,77 L262,108" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-mat)"/>
  <text x="278" y="96" font-size="8.4" font-weight="800" fill="currentColor">NO (Δ=0)</text>
  <rect x="166" y="110" width="174" height="28" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="253" y="128" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Check (adj A)B or Δ₁, Δ₂, Δ₃</text>

  <!-- Two sub-branches under Delta = 0 -->
  <line x1="210" y1="138" x2="210" y2="162" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-mat)"/>
  <line x1="296" y1="138" x2="296" y2="162" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-mat)"/>

  <rect x="158" y="164" width="94" height="62" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="205" y="180" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Some Δᵢ ≠ 0</text>
  <text x="205" y="195" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">NO SOLUTION</text>
  <text x="205" y="210" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">(Inconsistent)</text>

  <rect x="258" y="164" width="84" height="62" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="300" y="179" text-anchor="middle" font-size="8.3" font-weight="800" fill="currentColor">All Δᵢ = 0</text>
  <text x="300" y="194" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">INFINITE*</text>
  <text x="300" y="207" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">*Verify parallel</text>
  <text x="300" y="219" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">planes trap!</text>

  <rect x="26" y="236" width="314" height="32" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="183" y="250" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Homogeneous AX = O: Always consistent (X = O trivial)</text>
  <text x="183" y="262" text-anchor="middle" font-size="8.2" fill="currentColor">Non-trivial (infinite) solutions exist  ⇔  |A| = 0!</text>

  <!-- Right Panel: Adjoint Power Tower & Cayley-Hamilton -->
  <rect x="362" y="30" width="262" height="248" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="362" y="30" width="262" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="493" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">ADJOINT TOWER (ORDER n × n)</text>

  <rect x="374" y="62" width="238" height="30" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="493" y="81" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">| k A | = kⁿ |A|    &amp;    adj(kA) = kⁿ⁻¹ adj(A)</text>

  <rect x="374" y="100" width="238" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="493" y="119" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">| adj A | = |A|ⁿ⁻¹    &amp;    A · adj(A) = |A| I</text>

  <rect x="374" y="138" width="238" height="36" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.5"/>
  <text x="493" y="153" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">| adj(adj A) | = |A|^(n−1)²</text>
  <text x="493" y="167" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">adj(adj A) = |A|ⁿ⁻² A   (k nested: |A|^(n−1)ᵏ)</text>

  <rect x="374" y="182" width="238" height="34" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="493" y="197" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Reversal Law: (AB)⁻¹ = B⁻¹A⁻¹</text>
  <text x="493" y="210" text-anchor="middle" font-size="8.4" fill="currentColor">(AB)ᵀ = BᵀAᵀ   |   adj(AB) = adj(B)·adj(A)</text>

  <rect x="374" y="224" width="238" height="44" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="493" y="239" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">CAYLEY–HAMILTON (2×2 SHORTCUT)</text>
  <text x="493" y="253" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">A² − Tr(A)·A + |A|·I = O</text>
  <text x="493" y="264" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">General: A satisfies |A − λI| = 0</text>

  <!-- Bottom Special Matrices Strip -->
  <rect x="16" y="290" width="608" height="58" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="320" y="309" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">SPECIAL MATRICES INSTANT LOOKUP</text>
  <text x="320" y="326" text-anchor="middle" font-size="8.7" fill="currentColor">Skew-Sym (Aᵀ=−A): |A| = 0 if n ODD, diag = 0  |  Orthogonal (AAᵀ=I): |A| = ±1  |  Idempotent (A²=A): |A| ∈ {0, 1}</text>
  <text x="320" y="341" text-anchor="middle" font-size="8.4" fill="currentColor" fill-opacity="0.82">Involutory (A²=I): A⁻¹ = A  |  Nilpotent (Aᵏ=O): |A| = 0, Tr(A) = 0  |  Every M = ½(M+Mᵀ) + ½(M−Mᵀ)</text>
</svg>`
  },

  'math-def': {
    title: 'Definite Integration Master Strategy Decision Flowchart',
    caption: 'Monochrome JEE Main decision pipeline: pick symmetry, King’s/Queen’s property, periodic scaling, Walli’s reduction, Riemann Sum, or Newton–Leibniz in 5 seconds.',
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Definite Integration Strategy Decision Flowchart" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="320" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor" letter-spacing="0.4">DEFINITE INTEGRATION: 5-SECOND PROPERTY DECISION PIPELINE</text>

  <!-- Step 1: Check Limits -->
  <rect x="200" y="28" width="240" height="32" rx="16" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="1.7"/>
  <text x="320" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">STEP 1: INSPECT THE LIMITS [a, b]</text>

  <!-- 3 Main Limit Branches -->
  <path d="M320,60 L320,74 M113,74 L527,74 M113,74 L113,88 M320,74 L320,88 M527,74 L527,88" fill="none" stroke="currentColor" stroke-width="1.4"/>

  <!-- Card 1: [-a, a] Even/Odd -->
  <rect x="16" y="90" width="194" height="124" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="90" width="194" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="113" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">LIMITS [−a, +a] (SYMMETRIC)</text>
  <text x="26" y="130" font-size="8.8" font-weight="700" fill="currentColor">• Odd f(−x) = −f(x) ⇒ I = 0!</text>
  <text x="26" y="148" font-size="8.8" font-weight="700" fill="currentColor">• Even f(−x) = f(x) ⇒ 2∫₀ᵃ f(x)dx</text>
  <text x="26" y="168" font-size="8.4" fill="currentColor">• Neither? Pair f(x) + f(−x)!</text>
  <text x="26" y="185" font-size="8.2" font-weight="700" fill="currentColor">• Trap: ∫₋ₐᵃ f(x)/(1 + eˣ) dx</text>
  <text x="26" y="200" font-size="8.1" fill="currentColor" fill-opacity="0.82">  King’s gives ∫₀ᵃ f(x) dx (even f)!</text>

  <!-- Card 2: [a, b] King's Property -->
  <rect x="223" y="90" width="194" height="124" rx="9" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.8"/>
  <rect x="223" y="90" width="194" height="24" rx="9" fill="currentColor" fill-opacity="0.12"/>
  <text x="320" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">KING’S PROPERTY (#1 JEE TOOL)</text>
  <text x="320" y="131" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">I = ∫ₐᵇ f(a + b − x) dx</text>
  <text x="233" y="150" font-size="8.5" fill="currentColor">Add 2I = ∫ₐᵇ [f(x) + f(a+b−x)] dx</text>
  <line x1="233" y1="159" x2="407" y2="159" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="320" y="175" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">INSTANT COROLLARY:</text>
  <text x="320" y="191" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">∫ₐᵇ f(x) / [f(x)+f(a+b−x)] dx</text>
  <text x="320" y="206" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">= (b − a) / 2</text>

  <!-- Card 3: [0, 2a] Queen's & Periodic -->
  <rect x="430" y="90" width="194" height="124" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <rect x="430" y="90" width="194" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="527" y="106" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">[0, 2a] QUEEN’S &amp; PERIODIC</text>
  <text x="440" y="129" font-size="8.5" font-weight="700" fill="currentColor">• ∫₀²ᵃ f = ∫₀ᵃ [f(x) + f(2a−x)] dx</text>
  <text x="440" y="146" font-size="8.3" fill="currentColor">  f(2a−x) = f(x) ⇒ 2∫₀ᵃ f(x) dx</text>
  <text x="440" y="162" font-size="8.3" fill="currentColor">  f(2a−x) = −f(x) ⇒ 0!</text>
  <line x1="440" y1="171" x2="614" y2="171" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="440" y="187" font-size="8.5" font-weight="800" fill="currentColor">• Periodic f(x + T) = f(x):</text>
  <text x="440" y="203" font-size="8.5" font-weight="700" fill="currentColor">  ∫₀ⁿᵀ f(x) dx = n ∫₀ᵀ f(x) dx</text>

  <!-- Bottom 3 Special JEE Templates -->
  <rect x="16" y="228" width="194" height="120" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="113" y="247" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">WALLI’S FORMULA [0, π/2]</text>
  <line x1="26" y1="254" x2="200" y2="254" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="113" y="272" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">∫₀^(π/2) sinᵐx cosⁿx dx</text>
  <text x="113" y="290" text-anchor="middle" font-size="8.2" fill="currentColor">[(m−1)(m−3)⋯][(n−1)(n−3)⋯]</text>
  <text x="113" y="304" text-anchor="middle" font-size="8.2" fill="currentColor">÷ [(m+n)(m+n−2)⋯] × K</text>
  <text x="113" y="324" text-anchor="middle" font-size="8.3" font-weight="800" fill="currentColor">K = π/2 ONLY if BOTH m,n even</text>
  <text x="113" y="338" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.8">(Otherwise K = 1)</text>

  <rect x="223" y="228" width="194" height="120" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <text x="320" y="247" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">LIMIT OF A SUM (RIEMANN)</text>
  <line x1="233" y1="254" x2="407" y2="254" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="320" y="273" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">lim(n→∞) (1/n) Σ f(r/n)</text>
  <text x="320" y="291" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">= ∫_α^β f(x) dx</text>
  <text x="233" y="311" font-size="8.2" fill="currentColor">• Replace r/n → x,  1/n → dx</text>
  <text x="233" y="326" font-size="8.2" fill="currentColor">• α = lim(r_min/n), β = lim(r_max/n)</text>
  <text x="233" y="340" font-size="8.1" fill="currentColor" fill-opacity="0.8">• Split |g(x)| &amp; [x] at critical pts!</text>

  <rect x="430" y="228" width="194" height="120" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="527" y="247" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">NEWTON–LEIBNIZ RULE</text>
  <line x1="440" y1="254" x2="614" y2="254" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="527" y="273" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">d/dx ∫_{g(x)}^{h(x)} f(t) dt =</text>
  <text x="527" y="292" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">f(h(x))·h'(x) − f(g(x))·g'(x)</text>
  <text x="440" y="313" font-size="8.2" fill="currentColor">• Use inside 0/0 L’Hôpital limits</text>
  <text x="440" y="328" font-size="8.2" fill="currentColor">• Use to convert integral eq → ODE</text>
  <text x="440" y="341" font-size="8.1" font-weight="700" fill="currentColor">• Trap: PULL x out of f(x,t) first!</text>
</svg>`
  },

  'phy-rotation': {
    title: 'Rolling Motion, Moment of Inertia ($I_{\\text{cm}} + Md^2$) & Angular Momentum Hub',
    caption: 'Complete monochrome Rotational Motion map covering Parallel/Perpendicular Axis Theorems, standard $I$ values, pure rolling on an incline, and conservation of $\\vec{L}$.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rotational Motion Moment of Inertia Pure Rolling and Angular Momentum Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-rot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ROTATIONAL MOTION: MOMENT OF INERTIA, PURE ROLLING &amp; ANGULAR MOMENTUM HUB</text>

  <!-- Top Left Panel: Moment of Inertia & Axis Theorems -->
  <rect x="16" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">MOMENT OF INERTIA (I = Σmᵢrᵢ²) &amp; AXIS THEOREMS</text>

  <!-- Parallel Axis mini diagram -->
  <ellipse cx="78" cy="100" rx="44" ry="22" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <line x1="68" y1="68" x2="68" y2="132" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="68" cy="100" r="3" fill="currentColor"/>
  <text x="68" y="65" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">I_cm</text>
  <line x1="108" y1="68" x2="108" y2="132" stroke="currentColor" stroke-width="1.7"/>
  <text x="108" y="65" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">I</text>
  <line x1="70" y1="100" x2="106" y2="100" stroke="currentColor" stroke-width="1.1" marker-start="url(#rm-arr-rot)" marker-end="url(#rm-arr-rot)"/>
  <text x="88" y="95" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">d</text>

  <!-- Axis Theorem Formulas -->
  <rect x="136" y="68" width="224" height="32" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="248" y="82" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">Parallel:  I = I_cm + M d²</text>
  <text x="248" y="95" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.8">(Valid for ANY 1D/2D/3D body; CM axis mandatory!)</text>

  <rect x="136" y="106" width="224" height="32" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="248" y="120" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">Perpendicular:  I_z = I_x + I_y</text>
  <text x="248" y="133" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.8">(ONLY 2D planar lamina in xy-plane!)</text>

  <!-- Standard I_cm = k MR^2 Quick Table -->
  <line x1="28" y1="146" x2="360" y2="146" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.3"/>
  <text x="194" y="160" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">STANDARD I_cm = k M R²  (k = K² / R² = Gyration Factor)</text>
  <text x="30" y="177" font-size="9" font-weight="700" fill="currentColor">• Ring / Hollow Cyl:  MR² (k = 1)</text>
  <text x="206" y="177" font-size="9" font-weight="700" fill="currentColor">• Disc / Solid Cyl:  ½MR² (k = 0.5)</text>
  <text x="30" y="195" font-size="9" font-weight="700" fill="currentColor">• Hollow Sphere:  ⅔MR² (k = 0.67)</text>
  <text x="206" y="195" font-size="9" font-weight="700" fill="currentColor">• Solid Sphere:  ⅖MR² (k = 0.4)</text>
  <text x="30" y="213" font-size="8.8" fill="currentColor">• Thin Rod:  ML²/12 (CM)  |  ML²/3 (End)</text>
  <text x="206" y="213" font-size="8.8" fill="currentColor">• Rect. Plate:  M(a²+b²)/12</text>
  <text x="194" y="229" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.78">Radius of Gyration K = √(I/M)  |  Cut symmetric half → I_cm formula UNCHANGED!</text>

  <!-- Top Right Panel: Pure Rolling & Incline Race -->
  <rect x="388" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">PURE ROLLING (v_cm = ωR) &amp; INCLINE RACE</text>

  <!-- Rolling Wheel Vector Diagram -->
  <circle cx="446" cy="112" r="32" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.7"/>
  <circle cx="446" cy="112" r="2.8" fill="currentColor"/>
  <line x1="402" y1="144" x2="500" y2="144" stroke="currentColor" stroke-width="1.4"/>
  <!-- Top velocity 2v -->
  <line x1="446" y1="80" x2="496" y2="80" stroke="currentColor" stroke-width="1.6" marker-end="url(#rm-arr-rot)"/>
  <text x="499" y="83" font-size="8.5" font-weight="800" fill="currentColor">2v</text>
  <!-- Center velocity v -->
  <line x1="446" y1="112" x2="478" y2="112" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-rot)"/>
  <text x="481" y="115" font-size="8.5" font-weight="700" fill="currentColor">v_cm</text>
  <!-- Bottom ICOR -->
  <circle cx="446" cy="144" r="3" fill="currentColor"/>
  <text x="446" y="158" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">v_P = 0 (ICOR)</text>
  <!-- Omega curved arrow -->
  <path d="M430,92 A22,22 0 0,1 462,92" fill="none" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-rot)"/>
  <text x="446" y="102" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">ω</text>

  <!-- Incline Diagram -->
  <polygon points="540,144 724,144 540,76" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3"/>
  <text x="688" y="139" font-size="9" font-weight="700" fill="currentColor">θ</text>
  <circle cx="614" cy="88" r="16" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <!-- Acceleration down incline -->
  <line x1="632" y1="95" x2="664" y2="107" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-rot)"/>
  <text x="668" y="107" font-size="8.5" font-weight="800" fill="currentColor">a</text>
  <!-- Friction UP incline -->
  <line x1="608" y1="103" x2="578" y2="92" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2" marker-end="url(#rm-arr-rot)"/>
  <text x="564" y="88" font-size="8.2" font-weight="700" fill="currentColor">f_s (UP!)</text>

  <!-- Rolling Formulas Box -->
  <rect x="400" y="164" width="332" height="64" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="180" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">a = g sinθ / (1 + k)   |   f_s = k mg sinθ / (1 + k)   |   μ_min = k tanθ / (1 + k)</text>
  <text x="566" y="197" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">K_total = ½ M v² (1 + k)   |   v_bottom = √[ 2gh / (1 + k) ]</text>
  <text x="566" y="214" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">INCLINE WINNER (Smallest k): Solid Sphere &gt; Disc &gt; Hollow Sphere &gt; Ring!</text>
  <text x="566" y="225" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.78">Work done by static friction f_s in pure rolling = ZERO (Mechanical Energy Conserved!)</text>

  <!-- Bottom Full Banner: Torque, Angular Momentum & Conservation -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">TORQUE, ANGULAR MOMENTUM (L⃗) &amp; CONSERVATION DECISION HUB</text>

  <!-- Card 1: Torque & Work -->
  <rect x="28" y="284" width="224" height="110" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="140" y="301" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">1. TORQUE &amp; ROTATIONAL WORK</text>
  <line x1="38" y1="308" x2="242" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="325" font-size="9" font-weight="700" fill="currentColor">• τ⃗ = r⃗ × F⃗ = dL⃗/dt = I α⃗</text>
  <text x="38" y="343" font-size="9" fill="currentColor">• Work W = ∫ τ dθ   |   Power P = τ ω</text>
  <text x="38" y="361" font-size="8.8" fill="currentColor">• Angular Impulse: J_ang = ∫ τ dt = ΔL</text>
  <text x="38" y="379" font-size="8.4" fill="currentColor" fill-opacity="0.82">• Toppling before sliding: a_top &lt; μg</text>

  <!-- Card 2: General Angular Momentum -->
  <rect x="268" y="284" width="224" height="110" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="380" y="301" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">2. GENERAL L⃗ (TRANSLATION + SPIN)</text>
  <line x1="278" y1="308" x2="482" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="380" y="327" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">L⃗_O = M (r⃗_cm × v⃗_cm) + I_cm ω⃗</text>
  <text x="278" y="347" font-size="8.8" fill="currentColor">• Point mass: L = m v r_⊥ = m v r sinθ</text>
  <text x="278" y="364" font-size="8.6" font-weight="700" fill="currentColor">• Choose pivot O where unknown</text>
  <text x="278" y="379" font-size="8.6" font-weight="700" fill="currentColor">  impulse/hinge force passes → τ_O = 0!</text>

  <!-- Card 3: Conservation of L -->
  <rect x="508" y="284" width="224" height="110" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="620" y="301" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">3. CONSERVATION (τ⃗_ext = 0 ⇒ ΔL⃗ = 0)</text>
  <line x1="518" y1="308" x2="722" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="620" y="327" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">I₁ ω₁ = I₂ ω₂   &amp;   K = L² / (2I)</text>
  <text x="518" y="346" font-size="8.8" fill="currentColor">• Merging discs: ω_f = (I₁ω₁+I₂ω₂)/(I₁+I₂)</text>
  <text x="518" y="364" font-size="8.6" font-weight="700" fill="currentColor">• Energy Loss ΔK = ½ [I₁I₂/(I₁+I₂)] (ω₁−ω₂)²</text>
  <text x="518" y="381" font-size="8.3" fill="currentColor" fill-opacity="0.82">• Dancer pulls arms in: I ↓ ⇒ ω ↑ &amp; K ↑!</text>
</svg>`
  },

  'phy-magnetism': {
    title: 'Biot–Savart, Ampere’s Law, Lorentz Force & Moving Coil Galvanometer Map',
    caption: 'Monochrome electrodynamics roadmap linking magnetic field generation ($\\vec{B}$), charged particle trajectories ($r = mv/qB$), current loops, and galvanometer conversions.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biot Savart Ampere Law Lorentz Force and Moving Coil Galvanometer Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-mag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MOVING CHARGES &amp; MAGNETISM: FIELD SOURCES, LORENTZ FORCE &amp; GALVANOMETER MAP</text>

  <!-- Top Left Panel: Field Sources -->
  <rect x="16" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">MAGNETIC FIELD SOURCES (BIOT–SAVART &amp; AMPERE)</text>

  <rect x="28" y="68" width="164" height="34" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="110" y="82" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">BIOT–SAVART LAW</text>
  <text x="110" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">dB⃗ = (μ₀/4π) (I dl⃗ × r̂) / r²</text>

  <rect x="200" y="68" width="160" height="34" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="280" y="82" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">AMPERE’S CIRCUITAL LAW</text>
  <text x="280" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">∮ B⃗ · dl⃗ = μ₀ I_enclosed</text>

  <!-- Formula list -->
  <text x="28" y="121" font-size="9.1" font-weight="700" fill="currentColor">• Finite Wire:  B = (μ₀I / 4πd)(sinθ₁ + sinθ₂)</text>
  <text x="28" y="136" font-size="8.4" fill="currentColor" fill-opacity="0.82">  Infinite wire: μ₀I / 2πd   |   Semi-infinite: μ₀I / 4πd</text>
  <text x="28" y="155" font-size="9.1" font-weight="700" fill="currentColor">• Circular Arc (θ):  B = μ₀I θ / (4πR)</text>
  <text x="28" y="170" font-size="8.4" fill="currentColor" fill-opacity="0.82">  Ring Axis:  B = μ₀I R² / [2 (R² + x²)^(3/2)]</text>
  <text x="28" y="189" font-size="9.1" font-weight="700" fill="currentColor">• Solenoid:  B = μ₀ n I  (End: ½ μ₀ n I)   |   Toroid: μ₀NI / 2πr</text>
  <text x="28" y="208" font-size="9.1" font-weight="700" fill="currentColor">• Parallel Wires Force/L:  F/L = μ₀ I₁ I₂ / (2πd)</text>
  <text x="28" y="224" font-size="8.4" font-weight="700" fill="currentColor" fill-opacity="0.82">  Same-direction currents ATTRACT  |  Opposite REPEL!</text>

  <!-- Top Right Panel: Lorentz Force & Trajectories -->
  <rect x="388" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">LORENTZ FORCE &amp; CHARGED PARTICLE TRAJECTORIES</text>

  <rect x="400" y="68" width="332" height="32" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="566" y="83" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">F⃗ = q(E⃗ + v⃗ × B⃗)   |   Wire: F⃗ = I (l⃗_eff × B⃗)</text>
  <text x="566" y="96" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.82">Magnetic force ⊥ v⃗ ⇒ Work W_B = 0 (Speed &amp; KE stay CONSTANT!)</text>

  <!-- Visual Circle + Helix mini icons -->
  <circle cx="436" cy="142" r="24" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <text x="436" y="146" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">⊗ B</text>
  <line x1="436" y1="118" x2="458" y2="118" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-mag)"/>
  <text x="436" y="178" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">θ = 90° Circle</text>

  <!-- Trajectory Fork Box -->
  <text x="478" y="121" font-size="9" font-weight="800" fill="currentColor">• θ = 0° / 180°: Straight line (F_B = 0)</text>
  <text x="478" y="140" font-size="9" font-weight="800" fill="currentColor">• θ = 90° (Circle): r = mv/(qB) = √(2mK)/(qB)</text>
  <text x="478" y="156" font-size="8.8" font-weight="700" fill="currentColor">  Period T = 2πm/(qB)  (Independent of v &amp; r!)</text>
  <text x="478" y="175" font-size="9" font-weight="800" fill="currentColor">• 0° &lt; θ &lt; 90° (Helix): r = mv sinθ / (qB)</text>
  <text x="478" y="191" font-size="8.6" fill="currentColor">  Pitch p = (v cosθ) · T = 2πmv cosθ / (qB)</text>

  <rect x="400" y="201" width="332" height="26" rx="5" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="566" y="218" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Velocity Selector (E⃗ ⊥ B⃗ ⊥ v⃗): Undeflected iff  v = E / B</text>

  <!-- Bottom Full Banner: Current Loop & Moving Coil Galvanometer -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="26" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">MAGNETIC DIPOLE, MOVING COIL GALVANOMETER (MCG) &amp; METER CONVERSIONS</text>

  <!-- Left Box: Dipole & MCG -->
  <rect x="28" y="284" width="246" height="110" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="151" y="301" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">DIPOLE &amp; MCG SENSITIVITY</text>
  <line x1="38" y1="308" x2="264" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="324" font-size="8.9" font-weight="700" fill="currentColor">• M⃗ = N I A⃗   |   τ⃗ = M⃗ × B⃗   |   U = −M⃗·B⃗</text>
  <text x="38" y="342" font-size="8.8" fill="currentColor">• Radial B in MCG:  N I A B = C θ</text>
  <text x="38" y="360" font-size="8.9" font-weight="800" fill="currentColor">• Current Sens.  I_s = θ/I = NAB / C</text>
  <text x="38" y="378" font-size="8.9" font-weight="800" fill="currentColor">• Voltage Sens.  V_s = θ/V = NAB / (C R)</text>
  <text x="38" y="391" font-size="7.9" fill="currentColor" fill-opacity="0.78">Trap: Doubling N doubles R too ⇒ I_s ↑, V_s SAME!</text>

  <!-- Middle Box: Ammeter Conversion with mini schematic -->
  <rect x="288" y="284" width="218" height="110" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="397" y="301" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">MCG → AMMETER (PARALLEL S)</text>
  <!-- Mini Parallel Circuit -->
  <line x1="304" y1="330" x2="334" y2="330" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-mag)"/>
  <line x1="334" y1="316" x2="334" y2="346" stroke="currentColor" stroke-width="1.3"/>
  <line x1="334" y1="316" x2="378" y2="316" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="392" cy="316" r="10" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="392" y="319" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">G</text>
  <line x1="402" y1="316" x2="450" y2="316" stroke="currentColor" stroke-width="1.3"/>
  <line x1="334" y1="346" x2="376" y2="346" stroke="currentColor" stroke-width="1.3"/>
  <rect x="376" y="339" width="32" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="392" y="349" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">S</text>
  <line x1="408" y1="346" x2="450" y2="346" stroke="currentColor" stroke-width="1.3"/>
  <line x1="450" y1="316" x2="450" y2="346" stroke="currentColor" stroke-width="1.3"/>
  <line x1="450" y1="330" x2="486" y2="330" stroke="currentColor" stroke-width="1.4"/>
  <text x="316" y="324" font-size="8" font-weight="700" fill="currentColor">I</text>
  <text x="356" y="312" font-size="7.6" fill="currentColor">I_g</text>
  <text x="354" y="357" font-size="7.6" fill="currentColor">I−I_g</text>
  <text x="397" y="373" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">S = I_g G / (I − I_g)</text>
  <text x="397" y="388" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Low R_eq = GS/(G+S); Ideal R_A = 0</text>

  <!-- Right Box: Voltmeter Conversion with mini schematic -->
  <rect x="520" y="284" width="212" height="110" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="626" y="301" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">MCG → VOLTMETER (SERIES R)</text>
  <!-- Mini Series Circuit -->
  <line x1="538" y1="330" x2="572" y2="330" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-mag)"/>
  <circle cx="586" cy="330" r="11" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="586" y="333" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">G</text>
  <line x1="597" y1="330" x2="626" y2="330" stroke="currentColor" stroke-width="1.3"/>
  <rect x="626" y="322" width="44" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="648" y="333" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">R_high</text>
  <line x1="670" y1="330" x2="714" y2="330" stroke="currentColor" stroke-width="1.4"/>
  <text x="550" y="323" font-size="8" font-weight="700" fill="currentColor">I_g</text>
  <text x="626" y="355" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">←———— Total V ————→</text>
  <text x="626" y="373" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">R = (V / I_g) − G</text>
  <text x="626" y="388" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">High R_eq = G + R; Ideal R_V = ∞</text>
</svg>`
  },

  'phy-emi': {
    title: 'Faraday’s Law, Lenz’s Rule, Motional EMF ($Blv$) & Mutual/Self Inductance Tree',
    caption: 'Monochrome EMI decision tree uniting flux change, Lenz energy conservation, rod-on-rails / rotating rod EMF, $L$–$R$ transients, and coupled coils.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Faraday Law Lenz Rule Motional EMF and Inductance Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-emi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ELECTROMAGNETIC INDUCTION (EMI): FARADAY, MOTIONAL EMF &amp; INDUCTANCE TREE</text>

  <!-- Top Master Banner: Faraday & Lenz -->
  <rect x="16" y="32" width="728" height="58" rx="9" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="380" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">FARADAY–LENZ LAW:  ε = −N dΦ_B / dt    where   Φ_B = ∫ B⃗ · dA⃗ = B A cosθ</text>
  <text x="380" y="70" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">Induced Charge  q = |ΔΦ_B| / R  (INDEPENDENT of time Δt!)   |   Lenz’s Law = Conservation of Energy (Opposes cause changing Φ)</text>
  <text x="380" y="83" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.78">Induced current flows ONLY in a closed loop; induced EMF exists even in an open conducting rod!</text>

  <!-- Connectors from Top Banner -->
  <line x1="194" y1="90" x2="194" y2="106" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-emi)"/>
  <line x1="566" y1="90" x2="566" y2="106" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-emi)"/>

  <!-- Middle Left Panel: Motional EMF & Induced E-field -->
  <rect x="16" y="108" width="356" height="168" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="108" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">MOTIONAL EMF (Blv), ROTATING ROD &amp; INDUCED E⃗</text>

  <!-- Rod on U-rails diagram -->
  <polyline points="118,144 36,144 36,198 118,198" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="30" y="162" width="12" height="20" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2"/>
  <text x="23" y="175" text-anchor="end" font-size="8.2" font-weight="700" fill="currentColor">R</text>
  <line x1="94" y1="140" x2="94" y2="202" stroke="currentColor" stroke-width="2.6"/>
  <line x1="96" y1="171" x2="124" y2="171" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-emi)"/>
  <text x="128" y="174" font-size="8.6" font-weight="800" fill="currentColor">v</text>
  <text x="64" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">⊗ B</text>
  <text x="94" y="138" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">+</text>
  <text x="94" y="211" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">−</text>

  <text x="148" y="150" font-size="9" font-weight="800" fill="currentColor">• Rod: ε = (v⃗ × B⃗) · l⃗_eff = B l v</text>
  <text x="148" y="166" font-size="8.7" fill="currentColor">• I = Blv/R;  F_drag = B² l² v / R</text>
  <text x="148" y="182" font-size="8.7" fill="currentColor">• P_mech = F_drag·v = I²R = B²l²v²/R</text>
  <text x="148" y="198" font-size="9" font-weight="800" fill="currentColor">• Rotating Rod (end): ε = ½ B ω l²</text>

  <line x1="28" y1="216" x2="360" y2="216" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="233" font-size="8.9" font-weight="800" fill="currentColor">• Time-Varying B(t) → Non-Conservative E⃗:  ∮ E⃗·dl⃗ = −dΦ_B/dt</text>
  <text x="28" y="249" font-size="8.6" fill="currentColor">  Cylindrical B(t) region (radius R):  E_in = (r/2)|dB/dt|,  E_out = (R²/2r)|dB/dt|</text>
  <text x="28" y="265" font-size="8.3" fill="currentColor" fill-opacity="0.8">  Curved wire moving in uniform B: use straight vector l⃗_eff (ends only!)</text>

  <!-- Middle Right Panel: Self & Mutual Inductance -->
  <rect x="388" y="108" width="356" height="168" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="108" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="124" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">SELF INDUCTANCE (L) &amp; MUTUAL INDUCTANCE (M)</text>

  <rect x="400" y="140" width="162" height="72" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="481" y="155" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">SELF INDUCTANCE (L)</text>
  <text x="410" y="172" font-size="8.7" font-weight="700" fill="currentColor">• Φ = L I  ⇒  ε = −L dI/dt</text>
  <text x="410" y="187" font-size="8.6" fill="currentColor">• Solenoid: L = μ₀ μ_r n² A l</text>
  <text x="410" y="202" font-size="8.6" font-weight="700" fill="currentColor">• U = ½ L I²  |  u_B = B²/(2μ₀)</text>

  <rect x="570" y="140" width="162" height="72" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="651" y="155" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">MUTUAL INDUCTANCE (M)</text>
  <text x="580" y="172" font-size="8.7" font-weight="700" fill="currentColor">• Φ₂ = M I₁ ⇒ ε₂ = −M dI₁/dt</text>
  <text x="580" y="187" font-size="8.6" fill="currentColor">• Coaxial: M = μ₀ n₁ n₂ A_min l</text>
  <text x="580" y="202" font-size="8.6" font-weight="700" fill="currentColor">• M = k √(L₁ L₂)  (0 ≤ k ≤ 1)</text>

  <rect x="400" y="220" width="332" height="46" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="236" text-anchor="middle" font-size="9.1" font-weight="800" fill="currentColor">COIL COMBINATIONS (WITH COUPLING M)</text>
  <text x="566" y="252" text-anchor="middle" font-size="8.7" fill="currentColor">Series: L_eq = L₁ + L₂ ± 2M   |   Parallel (M=0): 1/L_eq = 1/L₁ + 1/L₂</text>
  <text x="566" y="263" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.8">(+2M if fluxes aid, −2M if fluxes oppose!)</text>

  <!-- Bottom Panel: L-R Circuit Transients -->
  <rect x="16" y="288" width="728" height="118" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="288" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="304" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">DC L–R CIRCUIT TRANSIENTS  (TIME CONSTANT τ = L / R)</text>

  <!-- Mini Growth/Decay Curve -->
  <line x1="48" y1="388" x2="220" y2="388" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-emi)"/>
  <line x1="48" y1="388" x2="48" y2="322" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-emi)"/>
  <text x="42" y="330" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor">I</text>
  <text x="218" y="399" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor">t</text>
  <line x1="48" y1="334" x2="212" y2="334" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2" stroke-opacity="0.6"/>
  <text x="43" y="338" text-anchor="end" font-size="7.8" fill="currentColor">I₀</text>
  <!-- Growth curve -->
  <path d="M48,388 Q82,338 208,335" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="150" y="329" font-size="8" font-weight="800" fill="currentColor">Growth: I₀(1−e⁻ᵗ/τ)</text>
  <!-- Decay curve -->
  <path d="M48,334 Q82,382 208,386" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="136" y="378" font-size="8" fill="currentColor" fill-opacity="0.82">Decay: I₀ e⁻ᵗ/τ</text>
  <!-- Tau tick -->
  <line x1="94" y1="334" x2="94" y2="388" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2" stroke-opacity="0.6"/>
  <text x="94" y="399" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">τ = L/R</text>

  <!-- Right Side Rules & Instant Circuit Shortcuts -->
  <rect x="242" y="320" width="240" height="74" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="362" y="336" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">INSTANT CIRCUIT BOUNDARY RULES</text>
  <text x="252" y="354" font-size="8.8" font-weight="800" fill="currentColor">• At t = 0⁺ (Switch closed): OPEN CIRCUIT</text>
  <text x="252" y="368" font-size="8.2" fill="currentColor" fill-opacity="0.82">  (I_L = 0; current in L cannot jump instantly!)</text>
  <text x="252" y="384" font-size="8.8" font-weight="800" fill="currentColor">• At t → ∞ (Steady): SHORT CIRCUIT (V_L = 0)</text>

  <rect x="496" y="320" width="236" height="74" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="614" y="336" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">JEE EXAM SHORTCUTS</text>
  <text x="506" y="354" font-size="8.7" fill="currentColor">• Max dI/dt at t = 0⁺:  (dI/dt)_max = E / L</text>
  <text x="506" y="370" font-size="8.7" fill="currentColor">• At t = τ:  I = 0.632 I₀ (growth) / 0.368 I₀</text>
  <text x="506" y="386" font-size="8.6" font-weight="700" fill="currentColor">• Multi-resistor τ = L / R_eq (short battery!)</text>
</svg>`
  },

  'phy-semiconductors': {
    title: 'p–n Junction, Zener Voltage Regulator & Universal Logic Gates (NAND/NOR) Map',
    caption: 'Complete monochrome roadmap for JEE’s highest-scoring 4-mark guaranteed chapter: diode biasing, Zener circuit solver, and Boolean/De Morgan gate conversions.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semiconductors p-n Junction Zener Regulator and Universal Logic Gates Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-semi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">SEMICONDUCTORS: p–n JUNCTION, ZENER REGULATOR &amp; UNIVERSAL LOGIC GATES</text>

  <!-- Top Left Panel: p-n Junction & Biasing -->
  <rect x="16" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">p–n JUNCTION, BIASING &amp; SPECIAL DIODES (nₑ nₕ = nᵢ²)</text>

  <!-- Depletion Region Mini Diagram -->
  <rect x="28" y="68" width="136" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="76" y="68" width="40" height="44" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="52" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">p-type</text>
  <text x="52" y="101" text-anchor="middle" font-size="7.6" fill="currentColor">(holes +)</text>
  <text x="140" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">n-type</text>
  <text x="140" y="101" text-anchor="middle" font-size="7.6" fill="currentColor">(e⁻ maj.)</text>
  <text x="86" y="85" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">− −</text>
  <text x="106" y="85" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">+ +</text>
  <line x1="108" y1="101" x2="84" y2="101" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-semi)"/>
  <text x="96" y="123" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">E_barrier (n → p)</text>

  <!-- Mini I-V Curve -->
  <line x1="200" y1="98" x2="356" y2="98" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-semi)"/>
  <line x1="278" y1="124" x2="278" y2="66" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-semi)"/>
  <path d="M278,98 Q304,97 316,70" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <path d="M278,98 L224,100 L220,122" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3,2"/>
  <text x="320" y="74" font-size="7.8" font-weight="800" fill="currentColor">FB (mA)</text>
  <text x="304" y="109" font-size="7.6" font-weight="700" fill="currentColor">V_γ (0.7V Si)</text>
  <text x="200" y="118" font-size="7.6" font-weight="800" fill="currentColor">−V_Z</text>
  <text x="284" y="72" font-size="7.8" fill="currentColor">I</text>

  <!-- Biasing & Rectifier Rules -->
  <line x1="28" y1="132" x2="360" y2="132" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="148" font-size="8.9" font-weight="800" fill="currentColor">• Forward Bias (p+, n−): Width ↓, Barrier ↓, Low R (Ideal = SHORT)</text>
  <text x="28" y="164" font-size="8.9" font-weight="800" fill="currentColor">• Reverse Bias (p−, n+): Width ↑, Barrier ↑, High R (Ideal = OPEN)</text>
  <text x="28" y="181" font-size="8.7" fill="currentColor">• Rectifiers: Half-wave f_out = f   |   Full-wave f_out = 2f</text>
  <text x="28" y="197" font-size="8.6" fill="currentColor">• LED: Forward (hν = E_g)  |  Photodiode: Reverse (I ∝ Intensity)</text>
  <text x="28" y="213" font-size="8.4" fill="currentColor" fill-opacity="0.82">• Solar Cell: 4th Quadrant (NO external bias); T ↑ ⇒ σ_semi ↑!</text>

  <!-- Top Right Panel: Zener Voltage Regulator -->
  <rect x="388" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ZENER VOLTAGE REGULATOR (ALWAYS REVERSE BIASED!)</text>

  <!-- Zener Circuit Schematic -->
  <text x="412" y="84" font-size="8.8" font-weight="800" fill="currentColor">+V_in</text>
  <line x1="438" y1="81" x2="466" y2="81" stroke="currentColor" stroke-width="1.4"/>
  <rect x="466" y="74" width="44" height="14" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="488" y="84" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">R_s</text>
  <line x1="510" y1="81" x2="660" y2="81" stroke="currentColor" stroke-width="1.4"/>
  <line x1="518" y1="73" x2="544" y2="73" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-semi)"/>
  <text x="531" y="69" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">I_s</text>
  <!-- Zener branch (pointing UP = reverse biased) -->
  <circle cx="578" cy="81" r="2.5" fill="currentColor"/>
  <line x1="578" y1="81" x2="578" y2="96" stroke="currentColor" stroke-width="1.3"/>
  <!-- Zener cathode bent bar -->
  <polyline points="566,94 570,97 586,97 590,100" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="578,97 570,113 586,113" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.3"/>
  <line x1="578" y1="113" x2="578" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <text x="556" y="110" text-anchor="end" font-size="8.2" font-weight="800" fill="currentColor">V_Z</text>
  <text x="594" y="114" font-size="7.8" font-weight="700" fill="currentColor">↓ I_Z</text>
  <!-- Load R_L branch -->
  <line x1="660" y1="81" x2="660" y2="92" stroke="currentColor" stroke-width="1.3"/>
  <rect x="652" y="92" width="16" height="26" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="688" y="108" font-size="8.4" font-weight="800" fill="currentColor">R_L (V_out)</text>
  <line x1="660" y1="118" x2="660" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <line x1="438" y1="128" x2="660" y2="128" stroke="currentColor" stroke-width="1.4"/>
  <text x="412" y="131" font-size="8.4" font-weight="700" fill="currentColor">0 V</text>

  <!-- 3-Step Zener Solver -->
  <rect x="400" y="136" width="332" height="80" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="151" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">3-STEP ZENER CIRCUIT SOLVER (ZERO MISTAKES)</text>
  <text x="410" y="167" font-size="8.6" font-weight="700" fill="currentColor">1. Check ON: Open Zener → V_th = V_in · R_L/(R_s+R_L) ≥ V_Z?</text>
  <text x="410" y="183" font-size="8.6" font-weight="700" fill="currentColor">2. If ON:  V_out = V_Z,   I_L = V_Z / R_L,   I_s = (V_in − V_Z) / R_s</text>
  <text x="410" y="199" font-size="8.8" font-weight="800" fill="currentColor">3. KCL:  I_Z = I_s − I_L   (Safe iff 0 ≤ I_Z ≤ P_Z,max / V_Z)</text>
  <text x="410" y="211" font-size="7.9" fill="currentColor" fill-opacity="0.78">If V_th &lt; V_Z → Zener OFF (I_Z = 0, V_out = V_th)!</text>

  <!-- Bottom Full Banner: Universal Logic Gates & De Morgan -->
  <rect x="16" y="236" width="728" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="253" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">LOGIC GATES, DE MORGAN’S LAWS &amp; UNIVERSAL GATE (NAND / NOR) CONVERSION MAP</text>

  <!-- 5 Mini Gate Cards across top of bottom panel -->
  <!-- Gate 1: AND -->
  <rect x="28" y="270" width="128" height="62" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <path d="M72,279 L88,279 A11,11 0 0,1 88,301 L72,301 Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <line x1="56" y1="285" x2="72" y2="285" stroke="currentColor" stroke-width="1.2"/>
  <line x1="56" y1="295" x2="72" y2="295" stroke="currentColor" stroke-width="1.2"/>
  <line x1="99" y1="290" x2="114" y2="290" stroke="currentColor" stroke-width="1.2"/>
  <text x="92" y="317" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">AND: Y = A · B</text>
  <text x="92" y="328" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">1 iff BOTH = 1</text>

  <!-- Gate 2: OR -->
  <rect x="168" y="270" width="128" height="62" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <path d="M210,279 Q218,290 210,301 Q228,301 238,290 Q228,279 210,279 Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <line x1="196" y1="285" x2="213" y2="285" stroke="currentColor" stroke-width="1.2"/>
  <line x1="196" y1="295" x2="213" y2="295" stroke="currentColor" stroke-width="1.2"/>
  <line x1="238" y1="290" x2="254" y2="290" stroke="currentColor" stroke-width="1.2"/>
  <text x="232" y="317" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">OR: Y = A + B</text>
  <text x="232" y="328" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">0 iff BOTH = 0</text>

  <!-- Gate 3: NAND (Universal) -->
  <rect x="308" y="270" width="136" height="62" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <path d="M352,279 L368,279 A11,11 0 0,1 368,301 L352,301 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="383" cy="290" r="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="336" y1="285" x2="352" y2="285" stroke="currentColor" stroke-width="1.2"/>
  <line x1="336" y1="295" x2="352" y2="295" stroke="currentColor" stroke-width="1.2"/>
  <line x1="386" y1="290" x2="402" y2="290" stroke="currentColor" stroke-width="1.2"/>
  <text x="376" y="317" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">NAND: Y = (A·B)̄</text>
  <text x="376" y="328" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">UNIVERSAL (Bubbled OR)</text>

  <!-- Gate 4: NOR (Universal) -->
  <rect x="456" y="270" width="136" height="62" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <path d="M498,279 Q506,290 498,301 Q516,301 526,290 Q516,279 498,279 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="530" cy="290" r="3.2" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="484" y1="285" x2="501" y2="285" stroke="currentColor" stroke-width="1.2"/>
  <line x1="484" y1="295" x2="501" y2="295" stroke="currentColor" stroke-width="1.2"/>
  <line x1="533" y1="290" x2="548" y2="290" stroke="currentColor" stroke-width="1.2"/>
  <text x="524" y="317" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">NOR: Y = (A+B)̄</text>
  <text x="524" y="328" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">UNIVERSAL (Bubbled AND)</text>

  <!-- Gate 5: XOR -->
  <rect x="604" y="270" width="128" height="62" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <path d="M642,279 Q650,290 642,301" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <path d="M647,279 Q655,290 647,301 Q665,301 675,290 Q665,279 647,279 Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <line x1="630" y1="285" x2="646" y2="285" stroke="currentColor" stroke-width="1.2"/>
  <line x1="630" y1="295" x2="646" y2="295" stroke="currentColor" stroke-width="1.2"/>
  <line x1="675" y1="290" x2="690" y2="290" stroke="currentColor" stroke-width="1.2"/>
  <text x="668" y="317" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">XOR: A⊕B = AB̄+ĀB</text>
  <text x="668" y="328" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">1 iff A ≠ B (Odd parity)</text>

  <!-- Bottom Conversion Strip -->
  <rect x="28" y="340" width="704" height="56" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="380" y="357" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">DE MORGAN’S LAWS:   (A · B)̄ = Ā + B̄    |    (A + B)̄ = Ā · B̄    |    Tied-Input NAND or NOR = NOT Gate (Ā)</text>
  <text x="380" y="374" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Min NANDs needed:  NOT (1),  AND (2),  OR (3),  NOR (4),  XOR (4)   ||   Min NORs needed:  NOT (1),  OR (2),  AND (3),  NAND (4)</text>
  <text x="380" y="389" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.82">JEE Speed Trick: For ANY complex gate network, plug the 4 inputs (0,0), (0,1), (1,0), (1,1) directly to nail the truth table in 15 sec!</text>
</svg>`
  },

  'chem-electro': {
    title: 'Galvanic Cell, Nernst Equation, Kohlrausch Conductance & Faraday’s Laws Hub',
    caption: 'Complete monochrome Electrochemistry hub uniting Daniell cell sign rules, Nernst & $\\Delta G^\\circ$, strong vs weak electrolyte $\\Lambda_m$, and electrolysis stoichiometry.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electrochemistry Galvanic Cell Nernst Equation Kohlrausch and Faraday Laws Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-echem" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ELECTROCHEMISTRY: GALVANIC CELL, NERNST, KOHLRAUSCH &amp; FARADAY’S LAWS HUB</text>

  <!-- Top Left Panel: Galvanic Cell & Nernst -->
  <rect x="16" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">GALVANIC CELL (LOAN) &amp; NERNST EQUATION</text>

  <!-- Mini Daniell Cell Sketch -->
  <rect x="30" y="88" width="54" height="44" rx="3" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <rect x="44" y="76" width="10" height="42" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.1"/>
  <text x="57" y="143" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Anode (−) Ox</text>

  <rect x="120" y="88" width="54" height="44" rx="3" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <rect x="150" y="76" width="10" height="42" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.1"/>
  <text x="147" y="143" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Cathode (+) Red</text>

  <!-- Wire + e- flow -->
  <polyline points="49,76 49,66 155,66 155,76" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <line x1="86" y1="66" x2="116" y2="66" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-echem)"/>
  <text x="102" y="63" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">e⁻</text>

  <!-- Salt Bridge U-tube -->
  <path d="M72,110 L72,82 Q102,74 132,82 L132,110" fill="none" stroke="currentColor" stroke-width="3.2" stroke-opacity="0.35"/>
  <text x="102" y="102" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor">Salt</text>
  <text x="102" y="111" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor">Bridge</text>

  <!-- Cell Notation & E0 -->
  <text x="186" y="79" font-size="8.6" font-weight="800" fill="currentColor">Zn | Zn²⁺(c₁) || Cu²⁺(c₂) | Cu</text>
  <text x="186" y="96" font-size="8.6" font-weight="700" fill="currentColor">• E°_cell = E°_cath − E°_an (SRP)</text>
  <text x="186" y="112" font-size="8.2" fill="currentColor">• E° is INTENSIVE (don’t scale!)</text>
  <text x="186" y="128" font-size="8.2" fill="currentColor">• Half-cell merge: ΔG°₃ = ΔG°₁+ΔG°₂</text>
  <text x="186" y="142" font-size="8.4" font-weight="800" fill="currentColor">  ⇒ E°₃ = (n₁E°₁ + n₂E°₂) / n₃</text>

  <!-- Nernst & Thermo Box -->
  <rect x="28" y="152" width="332" height="74" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="170" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">Nernst (298 K):  E_cell = E°_cell − (0.0591 / n) log₁₀ Q</text>
  <text x="194" y="188" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor">ΔG = −n F E_cell   |   ΔG° = −n F E°_cell = −2.303 RT log K_c</text>
  <text x="194" y="205" text-anchor="middle" font-size="8.5" fill="currentColor">At Equilibrium (E_cell = 0):  E°_cell = (0.0591 / n) log K_c</text>
  <text x="194" y="219" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.8">Spontaneous iff E_cell &gt; 0 (ΔG &lt; 0)  |  Conc. cell: E° = 0, E = (0.0591/n) log(C_cath/C_an)</text>

  <!-- Top Right Panel: Conductance & Kohlrausch -->
  <rect x="388" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CONDUCTANCE (κ, Λ_m) &amp; KOHLRAUSCH’S LAW</text>

  <!-- Mini Lambda_m vs sqrt(C) plot -->
  <line x1="416" y1="142" x2="550" y2="142" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-echem)"/>
  <line x1="416" y1="142" x2="416" y2="68" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-echem)"/>
  <text x="410" y="76" text-anchor="end" font-size="8.4" font-weight="800" fill="currentColor">Λ_m</text>
  <text x="548" y="154" text-anchor="end" font-size="8.2" font-weight="700" fill="currentColor">√C</text>
  <!-- Strong electrolyte straight line -->
  <line x1="416" y1="84" x2="534" y2="104" stroke="currentColor" stroke-width="1.7"/>
  <text x="478" y="85" font-size="7.8" font-weight="800" fill="currentColor">Strong (KCl)</text>
  <!-- Weak electrolyte curve -->
  <path d="M422,72 Q428,128 534,135" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4,2"/>
  <text x="478" y="128" font-size="7.8" font-weight="700" fill="currentColor">Weak (CH₃COOH)</text>
  <text x="412" y="88" text-anchor="end" font-size="7.5" fill="currentColor">Λ°</text>

  <!-- Conductance Key Equations -->
  <text x="562" y="80" font-size="8.9" font-weight="800" fill="currentColor">• κ = (1/R)(l/A) = G · G*</text>
  <text x="562" y="98" font-size="9" font-weight="800" fill="currentColor">• Λ_m = (κ × 1000) / M</text>
  <text x="562" y="116" font-size="8.6" fill="currentColor">• Λ_eq = Λ_m / n_factor</text>
  <text x="562" y="134" font-size="8.5" font-weight="800" fill="currentColor">• Dilution: κ ↓  BUT  Λ_m ↑!</text>
  <text x="562" y="150" font-size="8.2" fill="currentColor" fill-opacity="0.82">• Debye–Hückel: Λ_m = Λ°_m − A√C</text>

  <!-- Kohlrausch Box -->
  <rect x="400" y="160" width="332" height="66" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="176" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">KOHLRAUSCH:  Λ°_m(AₓBᵧ) = x λ°_+ + y λ°_−</text>
  <text x="566" y="194" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Weak Electrolyte:  α = Λ_m / Λ°_m   ⇒   K_a = C α² / (1 − α)</text>
  <text x="566" y="211" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.82">Sparingly soluble salt solubility:  S = (κ_salt × 1000) / Λ°_m   ⇒   K_sp = S² (for AB)</text>

  <!-- Bottom Full Banner: Faraday's Laws & Electrolysis Products -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ELECTROLYSIS, FARADAY’S LAWS (1 F = 96500 C) &amp; SELECTIVE DISCHARGE</text>

  <!-- Left Box: Faraday's Laws -->
  <rect x="28" y="282" width="328" height="114" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="192" y="299" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">FARADAY’S 1st &amp; 2nd LAWS</text>
  <line x1="38" y1="306" x2="346" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="192" y="325" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">w = Z I t = (M / n_f) · (I t / 96500)</text>
  <text x="38" y="344" font-size="8.8" font-weight="700" fill="currentColor">• Moles deposited = (I · t) / (n_f · F)  ×  (Current Eff. η)</text>
  <text x="38" y="362" font-size="8.8" fill="currentColor">• 2nd Law (Cells in series):  w₁ / E₁ = w₂ / E₂</text>
  <text x="38" y="380" font-size="8.4" fill="currentColor" fill-opacity="0.82">• 1 F deposits 1 g-equiv (1 mol Ag, ½ mol Cu, ⅓ mol Al, ½ mol H₂)</text>

  <!-- Right Box: Selective Discharge -->
  <rect x="370" y="282" width="362" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="551" y="299" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">AQUEOUS ELECTROLYSIS PRODUCTS (INERT Pt ELECTRODES)</text>
  <line x1="380" y1="306" x2="722" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="380" y="324" font-size="8.8" font-weight="800" fill="currentColor">• Cathode (−, Red): Higher SRP wins!</text>
  <text x="380" y="339" font-size="8.5" fill="currentColor">  Ag⁺ &gt; Cu²⁺ &gt; H₂O (gives H₂↑) &gt; Na⁺, K⁺, Ca²⁺, Mg²⁺, Al³⁺</text>
  <text x="380" y="357" font-size="8.8" font-weight="800" fill="currentColor">• Anode (+, Ox): Lower SRP wins (Overpotential trap!)</text>
  <text x="380" y="372" font-size="8.5" fill="currentColor">  I⁻ &gt; Br⁻ &gt; Cl⁻ (Cl₂↑ beats O₂!) &gt; H₂O (O₂↑) &gt; SO₄²⁻, NO₃⁻, F⁻</text>
  <text x="380" y="388" font-size="8.3" font-weight="700" fill="currentColor" fill-opacity="0.84">• Active Cu/Ag anode dissolves itself (M → Mⁿ⁺ + ne⁻)!</text>
</svg>`
  },

  'chem-solutions': {
    title: 'Raoult’s Law, Azeotropes & 4 Colligative Properties with van’t Hoff Factor $i$',
    caption: 'Monochrome physical chemistry map comparing Ideal vs Positive/Negative deviations, minimum/maximum boiling azeotropes, and all 4 $i$-corrected colligative laws.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Raoult Law Azeotropes and 4 Colligative Properties with vant Hoff Factor Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-sol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">SOLUTIONS: RAOULT’S LAW, AZEOTROPES &amp; 4 COLLIGATIVE PROPERTIES (WITH i)</text>

  <!-- Top Left Panel: Raoult's Law & Deviations -->
  <rect x="16" y="34" width="388" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="388" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="210" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">RAOULT’S LAW (P_T = P°_A x_A + P°_B x_B) &amp; AZEOTROPES</text>

  <!-- Mini P vs x_A Diagram -->
  <line x1="42" y1="154" x2="174" y2="154" stroke="currentColor" stroke-width="1.2"/>
  <line x1="42" y1="154" x2="42" y2="70" stroke="currentColor" stroke-width="1.2"/>
  <line x1="174" y1="154" x2="174" y2="70" stroke="currentColor" stroke-width="1.2"/>
  <text x="38" y="114" text-anchor="end" font-size="7.8" font-weight="700" fill="currentColor">P°_A</text>
  <text x="178" y="92" font-size="7.8" font-weight="700" fill="currentColor">P°_B</text>
  <text x="42" y="165" text-anchor="middle" font-size="7.6" fill="currentColor">x_B=0</text>
  <text x="174" y="165" text-anchor="middle" font-size="7.6" fill="currentColor">x_B=1</text>
  <!-- Ideal dashed line -->
  <line x1="42" y1="112" x2="174" y2="88" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <!-- Positive deviation (bowing UP) -->
  <path d="M42,112 Q108,62 174,88" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <text x="108" y="75" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">+ Dev (Max P)</text>
  <!-- Negative deviation (bowing DOWN) -->
  <path d="M42,112 Q108,136 174,88" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,2"/>
  <text x="108" y="132" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">− Dev (Min P)</text>

  <!-- Deviation Comparison Text -->
  <text x="200" y="79" font-size="8.8" font-weight="800" fill="currentColor">• Ideal (ΔH=0, ΔV=0): n-Hexane+Heptane</text>
  <text x="200" y="94" font-size="8.2" fill="currentColor">  Vapour phase: y_A = P°_A x_A / P_T</text>
  <text x="200" y="112" font-size="8.8" font-weight="800" fill="currentColor">• Positive Dev (A–B &lt; A–A): ΔH&gt;0, ΔV&gt;0</text>
  <text x="200" y="126" font-size="8.2" font-weight="700" fill="currentColor">  → MIN-Boiling Azeotrope (EtOH+H₂O 95%)</text>
  <text x="200" y="144" font-size="8.8" font-weight="800" fill="currentColor">• Negative Dev (A–B &gt; A–A): ΔH&lt;0, ΔV&lt;0</text>
  <text x="200" y="158" font-size="8.2" font-weight="700" fill="currentColor">  → MAX-Boiling Azeotrope (HNO₃+H₂O 68%)</text>

  <rect x="28" y="174" width="364" height="52" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="210" y="191" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">AZEOTROPE RULE: Constant-boiling mixture (x_liq = y_vap)!</text>
  <text x="210" y="207" text-anchor="middle" font-size="8.4" fill="currentColor">Cannot be separated by fractional distillation.  |  +Dev: Acetone+CS₂;  −Dev: CHCl₃+Acetone</text>
  <text x="210" y="220" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Both Ideal &amp; Non-Ideal spontaneous mixing ALWAYS have ΔS_mix &gt; 0 and ΔG_mix &lt; 0!</text>

  <!-- Top Right Panel: Henry's Law & van't Hoff Factor i -->
  <rect x="418" y="34" width="326" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="418" y="34" width="326" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="581" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">HENRY’S LAW &amp; VAN’T HOFF FACTOR (i)</text>

  <rect x="430" y="67" width="302" height="44" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="581" y="83" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">HENRY’S LAW:  p_gas = K_H · x_gas</text>
  <text x="581" y="100" text-anchor="middle" font-size="8.3" fill="currentColor">Higher K_H ⇒ LOWER solubility  |  T ↑ ⇒ K_H ↑ ⇒ Solubility ↓</text>

  <rect x="430" y="119" width="302" height="107" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="581" y="136" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">VAN’T HOFF FACTOR:  i = CP_obs / CP_calc = M_norm / M_obs</text>
  <line x1="440" y1="143" x2="722" y2="143" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="440" y="160" font-size="8.9" font-weight="800" fill="currentColor">• Dissociation (1 → n ions, i &gt; 1):</text>
  <text x="440" y="175" font-size="9" font-weight="700" fill="currentColor">  i = 1 + (n − 1) α   (e.g., K₄[Fe(CN)₆]: n = 5)</text>
  <text x="440" y="194" font-size="8.9" font-weight="800" fill="currentColor">• Association (n → 1, i &lt; 1):</text>
  <text x="440" y="209" font-size="9" font-weight="700" fill="currentColor">  i = 1 − (1 − 1/n) α   (Dimer in C₆H₆: n=2, i→0.5)</text>
  <text x="440" y="222" font-size="7.9" fill="currentColor" fill-opacity="0.8">Non-electrolytes (Urea, Glucose, Sucrose): i = 1</text>

  <!-- Bottom Full Banner: 4 Colligative Properties -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">THE 4 COLLIGATIVE PROPERTIES (DEPEND ONLY ON SOLUTE PARTICLE COUNT — NEVER FORGET i!)</text>

  <!-- Card 1: RLVP -->
  <rect x="28" y="282" width="166" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="111" y="299" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. RLVP</text>
  <line x1="36" y1="306" x2="186" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="111" y="325" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">(P° − P_s)/P° = i x_B</text>
  <text x="111" y="346" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Exact (Any conc.):</text>
  <text x="111" y="362" text-anchor="middle" font-size="8.8" fill="currentColor">(P° − P_s)/P_s = i n_B / n_A</text>
  <text x="111" y="384" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">Unitless; non-volatile solute</text>

  <!-- Card 2: Elevation in BP -->
  <rect x="206" y="282" width="168" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="290" y="299" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. BOILING PT. ELEV.</text>
  <line x1="214" y1="306" x2="366" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="290" y="325" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">ΔT_b = i K_b m</text>
  <text x="290" y="345" text-anchor="middle" font-size="8.5" fill="currentColor">T_b = T°_b + ΔT_b</text>
  <text x="290" y="364" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">K_b = R T_b² M_A / (1000 ΔH_v)</text>
  <text x="290" y="384" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">H₂O: K_b = 0.52 K kg mol⁻¹</text>

  <!-- Card 3: Depression in FP -->
  <rect x="386" y="282" width="168" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="470" y="299" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. FREEZING PT. DEPR.</text>
  <line x1="394" y1="306" x2="546" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="470" y="325" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">ΔT_f = i K_f m</text>
  <text x="470" y="345" text-anchor="middle" font-size="8.5" fill="currentColor">T_f = T°_f − ΔT_f</text>
  <text x="470" y="364" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Highest i·m ⇒ LOWEST T_f!</text>
  <text x="470" y="384" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">H₂O: K_f = 1.86 K kg mol⁻¹</text>

  <!-- Card 4: Osmotic Pressure -->
  <rect x="566" y="282" width="166" height="114" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <text x="649" y="299" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">4. OSMOTIC PRESSURE</text>
  <line x1="574" y1="306" x2="724" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="649" y="325" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">π = i C R T</text>
  <text x="649" y="345" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">Isotonic:  i₁ C₁ = i₂ C₂</text>
  <text x="649" y="364" text-anchor="middle" font-size="8.2" fill="currentColor">Best for polymers &amp; proteins!</text>
  <text x="649" y="384" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">P_ext &gt; π ⇒ Reverse Osmosis</text>
</svg>`
  },

  'chem-goc': {
    title: 'Electronic Effects ($I$ / $R$ / $H$), Acidic/Basic Strength Orders & Structural/Stereo Isomerism Tree',
    caption: 'Complete monochrome GOC mastery map: priority order $R > H > I$, intermediate stability, ortho/SIR/amine traps, and the full Structural & Stereoisomerism classification tree.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GOC Electronic Effects Acidic Basic Strength and Isomerism Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-goc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">GOC: ELECTRONIC EFFECTS (I / R / H), ACID–BASE ORDERS &amp; ISOMERISM TREE</text>

  <!-- Top Left Panel: Electronic Effects & Intermediates -->
  <rect x="16" y="34" width="356" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ELECTRONIC EFFECTS PRIORITY &amp; INTERMEDIATES</text>

  <rect x="28" y="66" width="332" height="28" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="194" y="84" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">PRIORITY:  Aromatic (4n+2) &gt; Resonance (R/M) &gt; Hyperconj. (H) &gt; Inductive (I)</text>

  <text x="28" y="110" font-size="8.7" font-weight="800" fill="currentColor">• +M / +R (e⁻ donor): −O⁻ &gt; −NH₂ &gt; −OH &gt; −OR &gt; −NHCOR &gt; −X</text>
  <text x="28" y="126" font-size="8.7" font-weight="800" fill="currentColor">• −M / −R (e⁻ pull): −NO₂ &gt; −CN &gt; −SO₃H &gt; −CHO &gt; −COR &gt; −COOH</text>
  <text x="28" y="142" font-size="8.4" font-weight="700" fill="currentColor" fill-opacity="0.84">• Halogen Trap (−F,Cl,Br,I): −I &gt; +M (Deactivating), YET o/p-directing!</text>

  <line x1="28" y1="150" x2="360" y2="150" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="167" font-size="8.8" font-weight="800" fill="currentColor">• Carbocation (sp², 6e⁻) &amp; Radical: Stabilized by +M, +H, +I</text>
  <text x="28" y="182" font-size="8.4" fill="currentColor">  Order: Ph₃C⁺ &gt; Ph₂CH⁺ &gt; Allyl/Benzyl &gt; 3° &gt; 2° &gt; 1° &gt; CH₃⁺ (1,2-shift!)</text>
  <text x="28" y="199" font-size="8.8" font-weight="800" fill="currentColor">• Carbanion (sp³, 8e⁻): Stabilized by −M, −I  (CH₃⁻ &gt; 1° &gt; 2° &gt; 3°)</text>
  <text x="28" y="216" font-size="8.3" fill="currentColor" fill-opacity="0.82">• Alkene Stability ∝ # α-H (Hyperconjugation)  |  Heat of Hydrog. ∝ 1/Stab.</text>

  <!-- Top Right Panel: Acidic & Basic Strength Orders -->
  <rect x="388" y="34" width="356" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ACIDIC &amp; BASIC STRENGTH JEE MASTER ORDERS</text>

  <text x="400" y="75" font-size="8.9" font-weight="800" fill="currentColor">ACIDITY (Lower pKₐ = Stronger; ∝ Conjugate Base Stability):</text>
  <text x="400" y="91" font-size="8.4" font-weight="700" fill="currentColor">RSO₃H &gt; Picric &gt; HCOOH &gt; PhCOOH &gt; RCOOH &gt; H₂CO₃ &gt; PhOH &gt; H₂O &gt; ROH</text>
  <text x="400" y="107" font-size="8.4" fill="currentColor">• NaHCO₃ effervescence: ONLY acids stronger than H₂CO₃ (NO Phenol!)</text>
  <text x="400" y="123" font-size="8.5" font-weight="800" fill="currentColor">• Ortho Effect (Benzoic Acid): Almost ALL o-subst. PhCOOH &gt; PhCOOH (SIR!)</text>

  <line x1="400" y1="133" x2="732" y2="133" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="400" y="149" font-size="8.9" font-weight="800" fill="currentColor">BASICITY OF AMINES (AQUEOUS SOLVATION + STERIC TRAP!):</text>
  <rect x="400" y="156" width="160" height="32" rx="5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="480" y="170" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Methyl (R = CH₃) → 213</text>
  <text x="480" y="182" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">2° &gt; 1° &gt; 3° &gt; NH₃</text>

  <rect x="572" y="156" width="160" height="32" rx="5" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="652" y="170" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Ethyl (R = C₂H₅) → 231</text>
  <text x="652" y="182" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">2° &gt; 3° &gt; 1° &gt; NH₃</text>

  <text x="400" y="204" font-size="8.4" fill="currentColor">• Gas Phase (pure +I): 3° &gt; 2° &gt; 1° &gt; NH₃  |  Guanidine &gt; Amidine &gt; Aliphatic</text>
  <text x="400" y="219" font-size="8.4" font-weight="700" fill="currentColor">• Aniline &lt; NH₃ (LP in ring); o-subst. Anilines weaker than Aniline (SIP!)</text>

  <!-- Bottom Full Banner: Isomerism Classification Tree -->
  <rect x="16" y="244" width="728" height="162" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="244" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="260" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">COMPLETE ISOMERISM CLASSIFICATION TREE (SAME MOLECULAR FORMULA)</text>

  <!-- Root node -->
  <rect x="314" y="274" width="132" height="22" rx="11" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.4"/>
  <text x="380" y="289" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">ISOMERS (Same MF)</text>

  <!-- Split lines -->
  <path d="M314,285 L186,285 L186,302" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-goc)"/>
  <path d="M446,285 L556,285 L556,302" fill="none" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-goc)"/>

  <!-- Left Branch: Structural -->
  <rect x="28" y="304" width="316" height="92" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="186" y="320" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">STRUCTURAL ISOMERS (Different Connectivity)</text>
  <line x1="38" y1="326" x2="334" y2="326" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="342" font-size="8.6" font-weight="700" fill="currentColor">• Chain (C-skeleton)   |   Position (FG / subst. locant)</text>
  <text x="38" y="358" font-size="8.6" font-weight="700" fill="currentColor">• Functional (Alcohol/Ether, Aldehyde/Ketone, Acid/Ester)</text>
  <text x="38" y="374" font-size="8.6" font-weight="700" fill="currentColor">• Metamerism (Unequal alkyls around polyvalent –O–, –CO–)</text>
  <text x="38" y="390" font-size="8.6" font-weight="800" fill="currentColor">• Tautomerism (Keto ⇌ Enol; needs acidic α-H) &amp; Ring–Chain</text>

  <!-- Right Branch: Stereoisomers -->
  <rect x="358" y="304" width="374" height="92" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="545" y="320" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">STEREOISOMERS (Same Connectivity, Different 3D Space)</text>
  <line x1="368" y1="326" x2="722" y2="326" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="368" y="342" font-size="8.5" font-weight="700" fill="currentColor">• Conformational (C–C rotation): Anti &gt; Gauche &gt; Eclipsed (H-bond exception!)</text>
  <text x="368" y="358" font-size="8.6" font-weight="800" fill="currentColor">• Geometrical (GI): Restricted C=C / Ring + a≠b on each end (E/Z CIP)</text>
  <text x="368" y="374" font-size="8.6" font-weight="800" fill="currentColor">• Optical (OI): Chiral (NO POS / COS) → Enantiomers vs Diastereomers</text>
  <text x="368" y="390" font-size="8.4" fill="currentColor" fill-opacity="0.84">• Meso: ≥2 chiral centers + POS (Optically INACTIVE by internal comp.!)</text>
</svg>`
  },

  'chem-dfblock': {
    title: '$\\mathrm{KMnO_4}$ (Acid/Neutral/Base) & $\\mathrm{K_2Cr_2O_7}$ Reactions + Lanthanoid Contraction Hub',
    caption: 'High-yield NCERT Inorganic roadmap covering $\\mathrm{KMnO_4}$ pH-dependent $n$-factors, chromate–dichromate pH switch, $3d$ anomalies, and Lanthanoid Contraction consequences.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KMnO4 K2Cr2O7 Reactions and Lanthanoid Contraction Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-df" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">d &amp; f-BLOCK: KMnO₄, K₂Cr₂O₇ OXIDATION HUB &amp; LANTHANOID CONTRACTION</text>

  <!-- Top Left Panel: KMnO4 3-Medium Wheel -->
  <rect x="16" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">KMnO₄ (PURPLE, Mn⁺⁷, LMCT d⁰) — 3-MEDIUM n-FACTOR HUB</text>

  <!-- Hub Node MnO4- -->
  <rect x="26" y="106" width="84" height="50" rx="8" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="1.8"/>
  <text x="68" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">MnO₄⁻</text>
  <text x="68" y="144" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">(+7, Purple)</text>

  <!-- 3 Branching Arrows -->
  <path d="M110,118 L148,86" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-df)"/>
  <line x1="110" y1="131" x2="148" y2="131" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-df)"/>
  <path d="M110,144 L148,176" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-df)"/>

  <!-- Branch 1: Acidic -->
  <rect x="152" y="66" width="210" height="40" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="257" y="81" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">ACIDIC (H⁺): → Mn²⁺ (Colourless)  [n = 5]</text>
  <text x="257" y="96" text-anchor="middle" font-size="8" fill="currentColor">Fe²⁺→Fe³⁺ | C₂O₄²⁻→CO₂ | I⁻→I₂ | H₂S→S</text>

  <!-- Branch 2: Neutral / Faintly Alkaline -->
  <rect x="152" y="112" width="210" height="40" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="257" y="127" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">NEUTRAL / FAINT OH⁻: → MnO₂ (+4) [n = 3]</text>
  <text x="257" y="142" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">TRAP: I⁻ → IO₃⁻ (NOT I₂!)  |  S₂O₃²⁻→SO₄²⁻</text>

  <!-- Branch 3: Strongly Alkaline -->
  <rect x="152" y="158" width="210" height="36" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="257" y="173" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">STRONG OH⁻: → MnO₄²⁻ (Green, +6) [n = 1]</text>
  <text x="257" y="187" text-anchor="middle" font-size="8" fill="currentColor">Manganate (d¹, paramagnetic) vs Permanganate (d⁰)</text>

  <text x="194" y="212" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">Thermal Decomp (513 K): 2 KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑</text>
  <text x="194" y="226" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Eq. Wt: Acid = M/5  |  Neutral = M/3  |  Strong Base = M/1  (Use H₂SO₄, not HCl!)</text>

  <!-- Top Right Panel: K2Cr2O7 & pH Interconversion -->
  <rect x="388" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">K₂Cr₂O₇ (ORANGE, Cr⁺⁶) &amp; CHROMATE pH EQUILIBRIUM</text>

  <!-- Chromate <-> Dichromate Switch -->
  <rect x="400" y="68" width="134" height="44" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="467" y="86" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">CrO₄²⁻ (Yellow)</text>
  <text x="467" y="101" text-anchor="middle" font-size="8" fill="currentColor">Tetrahedral (4 eq. Cr–O)</text>

  <line x1="536" y1="82" x2="594" y2="82" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-df)"/>
  <text x="565" y="76" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">H⁺ (pH&lt;7)</text>
  <line x1="594" y1="98" x2="536" y2="98" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-df)"/>
  <text x="565" y="111" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">OH⁻ (pH&gt;7)</text>

  <rect x="596" y="68" width="136" height="44" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="664" y="86" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">Cr₂O₇²⁻ (Orange)</text>
  <text x="664" y="101" text-anchor="middle" font-size="8" fill="currentColor">6 term. + 2 bridge (126°)</text>

  <!-- Acidic K2Cr2O7 reactions -->
  <rect x="400" y="122" width="332" height="32" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="136" text-anchor="middle" font-size="9.1" font-weight="800" fill="currentColor">Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2 Cr³⁺ (Green) + 7H₂O   [n = 6]</text>
  <text x="566" y="149" text-anchor="middle" font-size="8.1" fill="currentColor">Oxidizes: Fe²⁺→Fe³⁺,  I⁻→I₂,  H₂S→S,  Sn²⁺→Sn⁴⁺,  SO₃²⁻→SO₄²⁻</text>

  <text x="400" y="172" font-size="8.8" font-weight="800" fill="currentColor">• Chromyl Chloride Test (Cl⁻): K₂Cr₂O₇ + conc. H₂SO₄ → CrO₂Cl₂ (Red gas)</text>
  <text x="400" y="187" font-size="8.2" fill="currentColor">  (Fails for covalent chlorides: AgCl, Hg₂Cl₂, PbCl₂, SnCl₂!)</text>
  <text x="400" y="204" font-size="8.8" font-weight="800" fill="currentColor">• H₂O₂ Test: Cr₂O₇²⁻/H⁺ + H₂O₂ → CrO₅ (Deep Blue Butterfly, Cr = +6)</text>
  <text x="400" y="220" font-size="8.2" fill="currentColor" fill-opacity="0.82">  CrO₅ has TWO peroxo (–O–O–) linkages + ONE oxo (=O) bond!</text>

  <!-- Bottom Full Banner: 3d Anomalies & Lanthanoid Contraction -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">3d TRANSITION SERIES ANOMALIES &amp; LANTHANOID CONTRACTION (4f POOR SHIELDING)</text>

  <!-- Left Box: 3d Trends -->
  <rect x="28" y="282" width="344" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="200" y="299" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">3d SERIES HIGH-YIELD NCERT TRAPS</text>
  <line x1="38" y1="306" x2="362" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="322" font-size="8.6" font-weight="700" fill="currentColor">• Exceptions: Cr (3d⁵4s¹), Cu (3d¹⁰4s¹)  |  μ = √[n(n+2)] BM</text>
  <text x="38" y="338" font-size="8.6" font-weight="800" fill="currentColor">• E°(M²⁺/M) is POSITIVE ONLY for Cu (+0.34 V) in 3d!</text>
  <text x="38" y="354" font-size="8.5" fill="currentColor">• 2 Cu⁺(aq) → Cu²⁺ + Cu (high ΔH_hyd of Cu²⁺ drives disprop.)</text>
  <text x="38" y="370" font-size="8.5" fill="currentColor">• Cr²⁺ = strong reductant (d⁴→t₂g³) | Mn³⁺ = strong oxidant (d⁴→d⁵)</text>
  <text x="38" y="386" font-size="8.3" fill="currentColor" fill-opacity="0.82">• Zn, Cd, Hg NOT transition metals (full d¹⁰ in ground &amp; +2 state)</text>

  <!-- Right Box: Lanthanoid Contraction -->
  <rect x="386" y="282" width="346" height="114" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="559" y="299" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">LANTHANOID CONTRACTION (La³⁺ → Lu³⁺)</text>
  <line x1="396" y1="306" x2="722" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="396" y="322" font-size="8.6" font-weight="800" fill="currentColor">• Cause: Poor shielding by 4f e⁻ ⇒ Z_eff ↑ ⇒ Atomic/Ionic radii ↓</text>
  <text x="396" y="338" font-size="8.6" font-weight="700" fill="currentColor">• 4d ≈ 5d Twin Radii: Zr ≈ Hf (160/159 pm), Nb ≈ Ta, Mo ≈ W!</text>
  <text x="396" y="354" font-size="8.5" fill="currentColor">• Hydroxide Basicity ↓: La(OH)₃ (most basic) &gt; … &gt; Lu(OH)₃</text>
  <text x="396" y="370" font-size="8.6" font-weight="700" fill="currentColor">• Key f-ions: Ce⁴⁺ (4f⁰, strong oxidant), Eu²⁺/Yb²⁺ (reductants)</text>
  <text x="396" y="386" font-size="8.3" fill="currentColor" fill-opacity="0.82">• Gd³⁺ (4f⁷, 7 unpaired) | Mischmetal = 95% Ln + 5% Fe</text>
</svg>`
  },

  'math-prob': {
    title: 'Conditional Probability, Total Probability, Bayes’ Theorem & Binomial $B(n,p)$ Decision Tree',
    caption: 'Step-by-step monochrome Probability roadmap: pick inclusion–exclusion, independence vs mutual exclusivity, Bayes’ reverse tree, or Binomial mean/variance in seconds.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Conditional Probability Total Probability Bayes Theorem and Binomial Decision Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-prob" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">PROBABILITY: CONDITIONAL, TOTAL, BAYES’ THEOREM &amp; BINOMIAL B(n, p) TREE</text>

  <!-- Top Left Panel: Conditional & Independence -->
  <rect x="16" y="34" width="346" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="346" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="189" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CONDITIONAL PROBABILITY &amp; INDEPENDENCE</text>

  <rect x="28" y="67" width="322" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="189" y="82" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">P(A | B) = P(A ∩ B) / P(B)   ⇔   P(A ∩ B) = P(B) · P(A | B)</text>
  <text x="189" y="95" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.8">Multiplication chain: P(A∩B∩C) = P(A) · P(B|A) · P(C|A∩B)</text>

  <text x="28" y="118" font-size="8.8" font-weight="700" fill="currentColor">• Addition: P(A∪B) = P(A) + P(B) − P(A∩B)</text>
  <text x="28" y="134" font-size="8.6" fill="currentColor">• De Morgan: P(A’∩B’) = 1 − P(A∪B)  |  At least 1 = 1 − P(none)</text>

  <rect x="28" y="144" width="156" height="76" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="106" y="160" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">MUTUALLY EXCLUSIVE</text>
  <text x="106" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">P(A ∩ B) = 0</text>
  <text x="106" y="192" text-anchor="middle" font-size="8.1" fill="currentColor">P(A∪B) = P(A) + P(B)</text>
  <text x="106" y="208" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">(Disjoint circles in Venn)</text>

  <rect x="194" y="144" width="156" height="76" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.2"/>
  <text x="272" y="160" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">INDEPENDENT EVENTS</text>
  <text x="272" y="176" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">P(A ∩ B) = P(A)·P(B)</text>
  <text x="272" y="192" text-anchor="middle" font-size="8.1" fill="currentColor">Also (A’,B), (A,B’), (A’,B’)</text>
  <text x="272" y="208" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">Non-zero: NEVER both ME &amp; Ind!</text>

  <!-- Top Right Panel: Total Probability & Bayes' Tree -->
  <rect x="378" y="34" width="366" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="378" y="34" width="366" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="561" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">TOTAL PROBABILITY (→) &amp; BAYES’ THEOREM (←)</text>

  <!-- Visual 2-stage Probability Tree -->
  <circle cx="404" cy="112" r="10" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.3"/>
  <text x="404" y="115" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">S</text>

  <!-- Stage 1 nodes E1, E2, E3 -->
  <line x1="414" y1="108" x2="466" y2="79" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>
  <line x1="414" y1="112" x2="466" y2="112" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>
  <line x1="414" y1="116" x2="466" y2="145" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>

  <rect x="468" y="68" width="36" height="20" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="486" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">E₁</text>
  <rect x="468" y="102" width="36" height="20" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="486" y="115" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">E₂</text>
  <rect x="468" y="136" width="36" height="20" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="486" y="149" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">E₃</text>

  <!-- Stage 2 arrows to A -->
  <line x1="504" y1="78" x2="574" y2="106" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>
  <line x1="504" y1="112" x2="574" y2="112" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>
  <line x1="504" y1="146" x2="574" y2="118" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-prob)"/>
  <text x="542" y="83" font-size="7.6" font-weight="700" fill="currentColor">P(A|E₁)</text>
  <text x="542" y="146" font-size="7.6" font-weight="700" fill="currentColor">P(A|E₃)</text>

  <rect x="578" y="98" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6"/>
  <text x="600" y="116" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">Event A</text>

  <!-- Reverse Bayes dashed arc -->
  <path d="M600,96 Q544,58 486,66" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#rm-arr-prob)"/>
  <text x="684" y="84" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">REVERSE QUESTION:</text>
  <text x="684" y="99" text-anchor="middle" font-size="8.2" fill="currentColor">Given A happened,</text>
  <text x="684" y="113" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">find P(E_k | A)!</text>
  <text x="684" y="131" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">(Bag/Box/Disease/Truth)</text>

  <!-- Total + Bayes Formula Box -->
  <rect x="390" y="162" width="342" height="58" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="561" y="178" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">Total Prob:  P(A) = Σ P(Eᵢ) · P(A | Eᵢ)</text>
  <text x="561" y="196" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">Bayes:  P(E_k | A) = [ P(E_k) P(A | E_k) ] / Σ [ P(Eᵢ) P(A | Eᵢ) ]</text>
  <text x="561" y="212" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.82">Mental Shortcut: (Favourable Path Product) ÷ (Sum of ALL Path Products ending at A)</text>

  <!-- Bottom Full Banner: Random Variables & Binomial Distribution -->
  <rect x="16" y="242" width="728" height="164" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="259" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">RANDOM VARIABLES &amp; BINOMIAL DISTRIBUTION  X ~ B(n, p)</text>

  <!-- Left Box: Discrete Random Variable -->
  <rect x="28" y="276" width="320" height="118" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="188" y="293" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">DISCRETE RANDOM VARIABLE (X)</text>
  <line x1="38" y1="300" x2="338" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="318" font-size="8.9" font-weight="800" fill="currentColor">• Normalization:  Σ pᵢ = 1   (with 0 ≤ pᵢ ≤ 1)</text>
  <text x="38" y="336" font-size="8.9" font-weight="700" fill="currentColor">• Mean (Expectation):  μ = E(X) = Σ xᵢ pᵢ</text>
  <text x="38" y="354" font-size="8.9" font-weight="800" fill="currentColor">• Variance:  σ² = E(X²) − [E(X)]² = Σ xᵢ²pᵢ − μ²</text>
  <text x="38" y="372" font-size="8.5" fill="currentColor">• Linear Transform:  E(aX+b) = aE(X)+b</text>
  <text x="38" y="387" font-size="8.5" font-weight="700" fill="currentColor">  Var(aX + b) = a² Var(X)   (Shift b vanishes!)</text>

  <!-- Right Box: Binomial Distribution -->
  <rect x="362" y="276" width="370" height="118" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <text x="547" y="293" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">BINOMIAL B(n, p) — n INDEPENDENT BERNOULLI TRIALS</text>
  <line x1="372" y1="300" x2="722" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="547" y="319" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ    (p + q = 1,  r = 0..n)</text>
  <text x="547" y="339" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">Mean μ = n p    |    Variance σ² = n p q    |    SD = √(npq)</text>
  <text x="374" y="359" font-size="8.8" font-weight="800" fill="currentColor">• JEE Golden Check: ALWAYS  Mean &gt; Variance  (since q &lt; 1)!</text>
  <text x="374" y="376" font-size="8.7" font-weight="700" fill="currentColor">• Instant Solver:  q = Variance / Mean  ⇒  p = 1 − q  ⇒  n = Mean / p</text>
  <text x="374" y="390" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Mode (Most probable r): integer part of (n+1)p</text>
</svg>`
  },

  'math-de': {
    title: 'First-Order ODE Solver Flowchart (Variable Separable $\\to$ Homogeneous $\\to$ Linear IF $\\to$ Bernoulli)',
    caption: '5-second monochrome Differential Equations triage pipeline — classify any JEE Main 1st-order ODE, apply the right Integrating Factor or exact group, and solve cleanly.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="First Order ODE Solver Flowchart Separable Homogeneous Linear IF Bernoulli" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-de" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">DIFFERENTIAL EQUATIONS: 1st-ORDER ODE SOLVER FLOWCHART</text>

  <!-- Root Box -->
  <rect x="172" y="30" width="416" height="34" rx="17" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="1.6"/>
  <text x="380" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">GIVEN 1st-ORDER ODE:  dy/dx = f(x, y)   or   M dx + N dy = 0</text>

  <!-- Branch distribution bus -->
  <path d="M380,64 L380,76 M102,76 L658,76" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="102" y1="76" x2="102" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-de)"/>
  <line x1="286" y1="76" x2="286" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-de)"/>
  <line x1="472" y1="76" x2="472" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-de)"/>
  <line x1="658" y1="76" x2="658" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-de)"/>

  <!-- Column 1: Variable Separable -->
  <rect x="16" y="92" width="172" height="176" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="92" width="172" height="26" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="102" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">1. SEPARABLE</text>
  <text x="102" y="135" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">dy/dx = g(x) · h(y)</text>
  <line x1="26" y1="144" x2="178" y2="144" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="102" y="162" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Separate &amp; Integrate:</text>
  <text x="102" y="180" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">∫ dy/h(y) = ∫ g(x)dx + C</text>
  <line x1="26" y1="194" x2="178" y2="194" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="102" y="211" text-anchor="middle" font-size="8.3" font-weight="800" fill="currentColor">Reducible Form:</text>
  <text x="102" y="226" text-anchor="middle" font-size="8.2" fill="currentColor">dy/dx = f(ax + by + c)</text>
  <text x="102" y="242" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Put  t = ax + by + c</text>
  <text x="102" y="258" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.78">⇒ dt/dx = a + b·f(t)</text>

  <!-- Step Arrow 1->2 -->
  <line x1="188" y1="180" x2="198" y2="180" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2,2"/>

  <!-- Column 2: Homogeneous -->
  <rect x="200" y="92" width="172" height="176" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="200" y="92" width="172" height="26" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="286" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">2. HOMOGENEOUS</text>
  <text x="286" y="135" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">dy/dx = F(y / x)</text>
  <text x="286" y="149" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">(All terms same degree!)</text>
  <line x1="210" y1="157" x2="362" y2="157" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="286" y="174" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Put  y = v x</text>
  <text x="286" y="191" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">dy/dx = v + x dv/dx</text>
  <line x1="210" y1="202" x2="362" y2="202" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="286" y="219" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">∫ dv/[F(v)−v] = ln|x| + C</text>
  <text x="286" y="238" text-anchor="middle" font-size="8" fill="currentColor">If x/y appears cleanly,</text>
  <text x="286" y="253" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">use x = v y instead!</text>

  <!-- Column 3: Linear ODE (#1 JEE!) -->
  <rect x="386" y="92" width="172" height="176" rx="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.8"/>
  <rect x="386" y="92" width="172" height="26" rx="9" fill="currentColor" fill-opacity="0.14"/>
  <text x="472" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">3. LINEAR ODE (#1 JEE!)</text>
  <text x="472" y="135" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">dy/dx + P(x)·y = Q(x)</text>
  <line x1="396" y1="145" x2="548" y2="145" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="472" y="164" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">IF = e^( ∫ P(x) dx )</text>
  <text x="472" y="185" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">y · IF = ∫ (Q · IF) dx + C</text>
  <line x1="396" y1="197" x2="548" y2="197" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="472" y="214" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">CRITICAL JEE TRICK:</text>
  <text x="472" y="229" text-anchor="middle" font-size="8.2" fill="currentColor">Not linear in y? FLIP IT!</text>
  <text x="472" y="245" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">dx/dy + P(y)·x = Q(y)</text>
  <text x="472" y="260" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">⇒ x·IF = ∫(Q·IF)dy + C</text>

  <!-- Column 4: Bernoulli ODE -->
  <rect x="572" y="92" width="172" height="176" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <rect x="572" y="92" width="172" height="26" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="658" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">4. BERNOULLI ODE</text>
  <text x="658" y="135" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">dy/dx + P(x)y = Q(x)yⁿ</text>
  <line x1="582" y1="145" x2="734" y2="145" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="658" y="163" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">1. Divide entire ODE by yⁿ</text>
  <text x="658" y="180" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">2. Substitute  t = y^(1−n)</text>
  <text x="658" y="197" text-anchor="middle" font-size="8.2" fill="currentColor">⇒ dt/dx = (1−n) y⁻ⁿ dy/dx</text>
  <line x1="582" y1="208" x2="734" y2="208" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="658" y="225" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Becomes Linear in t!</text>
  <text x="658" y="241" text-anchor="middle" font-size="8" fill="currentColor">General f’(y)dy/dx + P·f(y) = Q</text>
  <text x="658" y="256" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">⇒ Put t = f(y) directly!</text>

  <!-- Bottom Full Banner: Exact Groups & Order/Degree/Orthogonal Trajectories -->
  <rect x="16" y="282" width="728" height="124" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="282" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="298" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">EXACT DIFFERENTIAL INSPECTION GROUPS &amp; ORDER / DEGREE / ORTHOGONAL TRAJECTORIES</text>

  <!-- Left: Exact Groups -->
  <rect x="28" y="314" width="380" height="82" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="218" y="330" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">MUST-MEMORIZE EXACT DIFFERENTIALS (10-SEC SOLVERS)</text>
  <text x="38" y="348" font-size="8.6" font-weight="700" fill="currentColor">• d(xy) = x dy + y dx</text>
  <text x="214" y="348" font-size="8.6" font-weight="700" fill="currentColor">• d(y/x) = (x dy − y dx) / x²</text>
  <text x="38" y="366" font-size="8.6" font-weight="700" fill="currentColor">• d(x/y) = (y dx − x dy) / y²</text>
  <text x="214" y="366" font-size="8.6" font-weight="700" fill="currentColor">• d(tan⁻¹(y/x)) = (xdy−ydx)/(x²+y²)</text>
  <text x="38" y="384" font-size="8.6" font-weight="700" fill="currentColor">• d(ln(y/x)) = (xdy−ydx)/(xy)</text>
  <text x="214" y="384" font-size="8.6" font-weight="700" fill="currentColor">• d(½ ln(x²+y²)) = (xdx+ydy)/(x²+y²)</text>

  <!-- Right: Order/Degree & Orthogonal Trajectory -->
  <rect x="422" y="314" width="310" height="82" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="577" y="330" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">ORDER, DEGREE &amp; ORTHOGONAL TRAJECTORY</text>
  <text x="432" y="348" font-size="8.5" font-weight="700" fill="currentColor">• Degree: Power of highest deriv. AFTER removing radicals.</text>
  <text x="432" y="364" font-size="8.4" fill="currentColor">  UNDEFINED if sin(y’), e^(y’), ln(y’) can’t be polynomialized!</text>
  <text x="432" y="383" font-size="8.6" font-weight="800" fill="currentColor">• Orthogonal Trajectory: Replace dy/dx → −dx/dy &amp; solve!</text>
</svg>`
  },

  'math-circles': {
    title: 'Circles Master Map (Tangents $T=0$, Chord of Contact, Power of Point, Radical Axis & Orthogonality)',
    caption: 'Visual monochrome geometry hub linking standard circle equations, tangent & chord-of-contact shortcuts, two-circle common tangents, and orthogonal circles.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circles Master Map Tangents Chord of Contact Power of Point Radical Axis Orthogonality" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-cir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CIRCLES MASTER MAP: TANGENTS (T=0), POWER OF POINT, RADICAL AXIS &amp; ORTHOGONALITY</text>

  <!-- Top Left Panel: Single Circle Geometry & Tangents -->
  <rect x="16" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">STANDARD CIRCLE, TANGENTS (T = 0) &amp; POWER OF POINT</text>

  <!-- Circle + External Point P + Tangents PA, PB + Chord AB + Secant PQR -->
  <circle cx="96" cy="116" r="36" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="96" cy="116" r="2.2" fill="currentColor"/>
  <text x="90" y="114" text-anchor="end" font-size="8" font-weight="700" fill="currentColor">C</text>
  <!-- External point P -->
  <circle cx="176" cy="116" r="2.6" fill="currentColor"/>
  <text x="182" y="119" font-size="8.6" font-weight="800" fill="currentColor">P(x₁,y₁)</text>
  <!-- Tangents PA, PB -->
  <line x1="176" y1="116" x2="112" y2="84" stroke="currentColor" stroke-width="1.3"/>
  <line x1="176" y1="116" x2="112" y2="148" stroke="currentColor" stroke-width="1.3"/>
  <text x="114" y="79" font-size="8" font-weight="800" fill="currentColor">A</text>
  <text x="114" y="159" font-size="8" font-weight="800" fill="currentColor">B</text>
  <!-- Chord of Contact AB -->
  <line x1="112" y1="84" x2="112" y2="148" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="120" y="119" font-size="7.4" font-weight="700" fill="currentColor">T=0</text>
  <!-- Secant PQR -->
  <line x1="176" y1="116" x2="62" y2="132" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.75"/>
  <text x="54" y="135" font-size="7.6" fill="currentColor">R</text>
  <text x="131" y="131" font-size="7.6" fill="currentColor">Q</text>
  <text x="96" y="166" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">PA = √S₁  |  PA² = PQ · PR</text>

  <!-- Equations beside diagram -->
  <text x="214" y="79" font-size="8.6" font-weight="800" fill="currentColor">S ≡ x²+y²+2gx+2fy+c = 0</text>
  <text x="214" y="95" font-size="8.4" fill="currentColor">• Center (−g,−f), r = √(g²+f²−c)</text>
  <text x="214" y="111" font-size="8.4" font-weight="700" fill="currentColor">• Diam: (x−x₁)(x−x₂)+(y−y₁)(y−y₂)=0</text>
  <text x="214" y="127" font-size="8.4" font-weight="800" fill="currentColor">• Tangent / CoC:  T = 0</text>
  <text x="214" y="143" font-size="8.4" fill="currentColor">• Slope: y = mx ± r√(1+m²)</text>
  <text x="214" y="159" font-size="8.4" font-weight="700" fill="currentColor">• Midpoint Chord:  T = S₁</text>

  <!-- Bottom formula bar in Left Panel -->
  <rect x="28" y="176" width="332" height="50" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="192" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Pair of Tangents: S S₁ = T²   |   Angle 2θ: tanθ = r / √S₁</text>
  <text x="194" y="208" text-anchor="middle" font-size="8.4" fill="currentColor">Area △PAB = r (S₁)^(3/2) / (S₁ + r²)   |   AB = 2r√S₁ / √(S₁+r²)</text>
  <text x="194" y="221" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">S₁ &gt; 0 (Outside), S₁ = 0 (On), S₁ &lt; 0 (Inside)  |  Normal passes thru C!</text>

  <!-- Top Right Panel: Two Circles & Radical Axis -->
  <rect x="388" y="34" width="356" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">TWO CIRCLES: COMMON TANGENTS &amp; RADICAL AXIS</text>

  <!-- Mini Two Circles + Radical Axis Diagram -->
  <circle cx="446" cy="108" r="28" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="510" cy="108" r="22" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
  <line x1="446" y1="108" x2="510" y2="108" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2,2"/>
  <text x="478" y="103" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">d</text>
  <!-- Radical Axis / Common Chord vertical line -->
  <line x1="484" y1="68" x2="484" y2="148" stroke="currentColor" stroke-width="1.7"/>
  <text x="484" y="160" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">S₁ − S₂ = 0 (⊥ C₁C₂)</text>

  <!-- 5 Position Cases -->
  <text x="546" y="79" font-size="8.6" font-weight="800" fill="currentColor">5 RELATIVE POSITIONS (d = C₁C₂):</text>
  <text x="546" y="95" font-size="8.4" font-weight="700" fill="currentColor">• d &gt; r₁+r₂  ⇒  4 tangents (2 DCT, 2 TCT)</text>
  <text x="546" y="111" font-size="8.4" font-weight="700" fill="currentColor">• d = r₁+r₂  ⇒  3 tangents (Ext. touch)</text>
  <text x="546" y="127" font-size="8.4" font-weight="700" fill="currentColor">• |r₁−r₂| &lt; d &lt; r₁+r₂  ⇒  2 tangents</text>
  <text x="546" y="143" font-size="8.4" fill="currentColor">• d = |r₁−r₂| ⇒ 1  |  d &lt; |r₁−r₂| ⇒ 0</text>
  <text x="546" y="159" font-size="8.2" fill="currentColor" fill-opacity="0.82">• Radical Centre: S₁=S₂=S₃ (3 circles)</text>

  <rect x="400" y="176" width="332" height="50" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="193" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">L_DCT = √[ d² − (r₁ − r₂)² ]    |    L_TCT = √[ d² − (r₁ + r₂)² ]</text>
  <text x="566" y="209" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Radical Axis: S₁ − S₂ = 0  (Make coeff of x², y² = 1 FIRST!)</text>
  <text x="566" y="221" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.8">Intersecting circles → S₁ − S₂ = 0 is Common Chord; Touching → Common Tangent!</text>

  <!-- Bottom Full Banner: Orthogonality, Family of Circles & Director Circle -->
  <rect x="16" y="248" width="728" height="158" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="265" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ORTHOGONALITY, FAMILY OF CIRCLES &amp; DIRECTOR CIRCLE SHORTCUTS</text>

  <!-- Card 1: Orthogonality -->
  <rect x="28" y="282" width="232" height="114" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="144" y="299" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">1. ORTHOGONAL CIRCLES (#1 JEE)</text>
  <line x1="38" y1="306" x2="250" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="144" y="326" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">2 g₁ g₂ + 2 f₁ f₂ = c₁ + c₂</text>
  <text x="144" y="344" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">⇔  r₁² + r₂² = d²  (θ = 90°)</text>
  <text x="144" y="365" text-anchor="middle" font-size="8.4" fill="currentColor">General angle of intersection:</text>
  <text x="144" y="382" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">cosθ = (r₁² + r₂² − d²) / (2 r₁ r₂)</text>

  <!-- Card 2: Family of Circles -->
  <rect x="272" y="282" width="242" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="393" y="299" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">2. FAMILY OF CIRCLES</text>
  <line x1="282" y1="306" x2="504" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="282" y="324" font-size="8.6" font-weight="700" fill="currentColor">• Thru S₁=0 &amp; S₂=0:  S₁ + λ S₂ = 0 (λ ≠ −1)</text>
  <text x="282" y="342" font-size="8.6" font-weight="700" fill="currentColor">• Thru S=0 &amp; Line L=0:  S + λ L = 0</text>
  <text x="282" y="360" font-size="8.5" font-weight="800" fill="currentColor">• Touching L=0 at (x₁,y₁):</text>
  <text x="282" y="375" font-size="8.4" fill="currentColor">  (x−x₁)² + (y−y₁)² + λ L = 0</text>
  <text x="282" y="390" font-size="8" fill="currentColor" fill-opacity="0.8">• Thru 2 pts A, B: Diam. circle + λ·L_AB = 0</text>

  <!-- Card 3: Director Circle & Geometry -->
  <rect x="526" y="282" width="206" height="114" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="629" y="299" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">3. DIRECTOR &amp; EXTREMES</text>
  <line x1="536" y1="306" x2="722" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="629" y="324" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Director Circle (⊥ Tangents):</text>
  <text x="629" y="340" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">x² + y² = 2 r²  (R = √2 r)</text>
  <text x="536" y="361" font-size="8.4" fill="currentColor">• Min/Max dist of P from circle:</text>
  <text x="536" y="376" font-size="8.6" font-weight="700" fill="currentColor">  |PC − r|   &amp;   PC + r</text>
  <text x="536" y="390" font-size="8" fill="currentColor" fill-opacity="0.8">• Intercepts: 2√(g²−c), 2√(f²−c)</text>
</svg>`
  },

  'math-seq': {
    title: 'Sequences & Series Hub (AP/GP/HP, AGP, Telescoping $V_n$, $\\text{AM}\\ge\\text{GM}\\ge\\text{HM}$ Inequalities)',
    caption: 'Complete monochrome Sequences & Series reference uniting progression formulas, AGP shift–subtract, $V_n$ telescoping splits, standard power sums, and weighted AM–GM optimization.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequences and Series Hub AP GP HP AGP Telescoping Vn and AM GM HM Inequalities" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-seq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">SEQUENCES &amp; SERIES: AP / GP / HP, AGP, TELESCOPING Vₙ &amp; AM ≥ GM ≥ HM HUB</text>

  <!-- Top Row: 3 Progression Cards -->
  <!-- Card 1: AP -->
  <rect x="16" y="34" width="234" height="148" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="133" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">ARITHMETIC PROGRESSION (AP)</text>
  <text x="26" y="75" font-size="9" font-weight="800" fill="currentColor">• Tₙ = a + (n − 1) d   |   Tₙ = Sₙ − Sₙ₋₁</text>
  <text x="26" y="93" font-size="9" font-weight="800" fill="currentColor">• Sₙ = (n/2)[2a + (n−1)d] = (n/2)(a + l)</text>
  <text x="26" y="111" font-size="8.5" fill="currentColor">• Insert k AMs between a, b:</text>
  <text x="26" y="126" font-size="8.5" font-weight="700" fill="currentColor">  d = (b−a)/(k+1),  ΣAᵢ = k·(a+b)/2</text>
  <text x="26" y="144" font-size="8.4" fill="currentColor">• Sₙ = An² + Bn ⇒ AP with d = 2A!</text>
  <text x="26" y="162" font-size="8.3" font-weight="700" fill="currentColor">• Common terms of 2 APs: d = LCM(d₁,d₂)</text>
  <text x="26" y="176" font-size="8" fill="currentColor" fill-opacity="0.8">• p+q = r+s ⇒ T_p + T_q = T_r + T_s</text>

  <!-- Card 2: GP -->
  <rect x="263" y="34" width="234" height="148" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="263" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">GEOMETRIC PROGRESSION (GP)</text>
  <text x="273" y="75" font-size="9" font-weight="800" fill="currentColor">• Tₙ = a rⁿ⁻¹   |   Sₙ = a(rⁿ − 1)/(r − 1)</text>
  <text x="273" y="93" font-size="9.2" font-weight="800" fill="currentColor">• Infinite GP (|r| &lt; 1):  S_∞ = a / (1 − r)</text>
  <text x="273" y="111" font-size="8.5" fill="currentColor">• Insert k GMs between a, b:</text>
  <text x="273" y="126" font-size="8.5" font-weight="700" fill="currentColor">  r = (b/a)^(1/(k+1)),  ∏Gᵢ = (√ab)ᵏ</text>
  <text x="273" y="144" font-size="8.5" fill="currentColor">• 3 terms in GP:  a/r,  a,  ar  (Prod = a³)</text>
  <text x="273" y="162" font-size="8.4" font-weight="700" fill="currentColor">• p+q = r+s  ⇒  T_p · T_q = T_r · T_s</text>
  <text x="273" y="176" font-size="8" fill="currentColor" fill-opacity="0.8">• Log of positive GP terms forms an AP!</text>

  <!-- Card 3: HP & Means -->
  <rect x="510" y="34" width="234" height="148" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="510" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="627" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">HP &amp; MEAN RELATIONSHIPS</text>
  <text x="520" y="75" font-size="8.9" font-weight="800" fill="currentColor">• a, b, c in HP  ⇔  1/a, 1/b, 1/c in AP</text>
  <text x="520" y="93" font-size="8.9" font-weight="700" fill="currentColor">• A = (a+b)/2,  G = √(ab),  H = 2ab/(a+b)</text>
  <rect x="522" y="103" width="210" height="24" rx="5" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.2"/>
  <text x="627" y="119" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">2-Number Bridge:  G² = A · H</text>
  <text x="520" y="144" font-size="8.4" fill="currentColor">• Quadratic with AM=A, GM=G:</text>
  <text x="520" y="159" font-size="8.6" font-weight="700" fill="currentColor">  x² − 2Ax + G² = 0  (Roots: A ± √(A²−G²))</text>
  <text x="520" y="175" font-size="8" fill="currentColor" fill-opacity="0.8">• No closed-form Sₙ for general HP!</text>

  <!-- Middle Row: AGP & Telescoping Vn Method -->
  <rect x="16" y="194" width="356" height="106" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="194" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="210" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">AGP &amp; SHIFT–SUBTRACT METHOD (HIGH JEE ROI)</text>
  <text x="28" y="235" font-size="8.9" font-weight="800" fill="currentColor">• S = a + (a+d)r + (a+2d)r² + … + [a+(n−1)d]rⁿ⁻¹</text>
  <text x="28" y="253" font-size="8.7" font-weight="700" fill="currentColor">• Method: Compute S − r·S (shift 1 step right) → Pure GP!</text>
  <rect x="28" y="262" width="332" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="280" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">Infinite AGP (|r| &lt; 1):  S_∞ = a/(1−r) + dr/(1−r)²</text>

  <rect x="388" y="194" width="356" height="106" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="194" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="210" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">TELESCOPING (Vₙ METHOD — #1 JEE SERIES TOOL)</text>
  <text x="400" y="234" font-size="9" font-weight="800" fill="currentColor">• Split Tᵣ = Vᵣ − Vᵣ₋₁  ⇒  Σᵣ₌₁ⁿ Tᵣ = Vₙ − V₀  (All middle cancel!)</text>
  <text x="400" y="253" font-size="8.6" font-weight="700" fill="currentColor">• Denom k AP factors: 1/(Tᵣ⋯Tᵣ₊ₖ₋₁) = [1/(k−1)d] · (First k−1 − Last k−1)</text>
  <text x="400" y="271" font-size="8.6" fill="currentColor">• Numerator k AP factors: multiply by (Tᵣ₊ₖ − Tᵣ₋₁) / [(k+1)d] to split!</text>
  <text x="400" y="289" font-size="8.3" font-weight="700" fill="currentColor" fill-opacity="0.84">• Also spot: r·r! = (r+1)! − r!   &amp;   tan⁻¹[(a−b)/(1+ab)] = tan⁻¹a − tan⁻¹b</text>

  <!-- Bottom Full Banner: Standard Sums & AM >= GM >= HM Inequalities -->
  <rect x="16" y="312" width="728" height="94" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="312" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="328" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">STANDARD POWER SUMS &amp; AM ≥ GM ≥ HM OPTIMIZATION ENGINE (aᵢ &gt; 0)</text>

  <!-- Left: Standard Sums -->
  <rect x="28" y="343" width="318" height="54" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="38" y="359" font-size="8.7" font-weight="800" fill="currentColor">• Σn = n(n+1)/2     |     Σn² = n(n+1)(2n+1)/6</text>
  <text x="38" y="376" font-size="8.7" font-weight="800" fill="currentColor">• Σn³ = [n(n+1)/2]²  |  Σ(2r−1) = n²</text>
  <text x="38" y="391" font-size="8" fill="currentColor" fill-opacity="0.82">• 2nd-order diff AP? Assume Tₙ = An² + Bn + C!</text>

  <!-- Right: AM >= GM >= HM -->
  <rect x="360" y="343" width="372" height="54" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="546" y="359" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">RMS ≥ AM ≥ GM ≥ HM   (Equality ⇔ a₁ = a₂ = … = aₙ)</text>
  <text x="372" y="376" font-size="8.5" font-weight="700" fill="currentColor">• Min of a·x + b/x ≥ 2√(ab)  |  Split x² + 1/x = x² + ½x + ½x for const prod!</text>
  <text x="372" y="391" font-size="8.2" fill="currentColor" fill-opacity="0.84">• Weighted AM–GM: (p·a + q·b)/(p+q) ≥ (aᵖ b^q)^(1/(p+q))  [Only for aᵢ &gt; 0!]</text>
</svg>`
  },

  'phy-units': {
    title: 'Units, Dimensions, Error Propagation & Vernier / Screw Gauge Master Map',
    caption: 'Complete monochrome roadmap covering dimensional twin pairs, homogeneity solver, error propagation laws, significant figures, and Vernier/Screw Gauge reading formulas.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Units Dimensions Error Propagation and Precision Instruments Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-units" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">UNITS, DIMENSIONS, ERROR PROPAGATION &amp; PRECISION INSTRUMENTS HUB</text>

  <!-- Top Left: Dimensional Analysis & Twin Pairs -->
  <rect x="16" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">DIMENSIONAL HOMOGENEITY &amp; JEE TWIN PAIRS</text>

  <rect x="28" y="68" width="332" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="82" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">Rule: Arguments of sin, cos, log, eˣ are DIMENSIONLESS [M⁰L⁰T⁰]</text>
  <text x="194" y="94" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.82">Only terms with identical dimensions can be added or subtracted!</text>

  <text x="28" y="117" font-size="8.7" font-weight="800" fill="currentColor">• [ML²T⁻²]:  Work, Energy, Torque, PV, ½LI², ½CV², qV</text>
  <text x="28" y="135" font-size="8.7" font-weight="800" fill="currentColor">• [ML⁻¹T⁻²]:  Pressure, Stress, Y, B, η, Energy Density (½ε₀E², B²/2μ₀)</text>
  <text x="28" y="153" font-size="8.7" font-weight="800" fill="currentColor">• [ML²T⁻¹]:  Planck’s h  &amp;  Angular Momentum L</text>
  <text x="28" y="171" font-size="8.7" font-weight="800" fill="currentColor">• [T]:  RC,  L/R,  √(LC),  √(l/g)   |   [LT⁻¹]:  c = 1/√(μ₀ε₀) = E/B</text>
  <text x="28" y="189" font-size="8.6" fill="currentColor">• [MLT⁻²]:  Force, Thrust, dP/dt   |   [MT⁻²]:  Surface Tension, Spring k</text>
  <text x="28" y="207" font-size="8.4" fill="currentColor" fill-opacity="0.84">• [M⁻¹L³T⁻²]:  Universal G   |   [ML⁻¹T⁻¹]:  Coeff. of Viscosity η</text>
  <text x="28" y="222" font-size="8.2" font-weight="700" fill="currentColor">• Conversion:  n₁ u₁ = n₂ u₂  ⇒  n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ</text>

  <!-- Top Right: Error Analysis Engine -->
  <rect x="388" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ERROR PROPAGATION &amp; SIGNIFICANT FIGURES</text>

  <!-- Flow boxes -->
  <rect x="400" y="68" width="156" height="54" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="478" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">SUM / DIFFERENCE</text>
  <text x="478" y="98" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Z = A ± B</text>
  <text x="478" y="113" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">ΔZ = ΔA + ΔB (ALWAYS +)</text>

  <rect x="576" y="68" width="156" height="54" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="654" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">POWER / PRODUCT (#1)</text>
  <text x="654" y="98" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">Z = Aᵖ B^q / Cʳ</text>
  <text x="654" y="113" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">ΔZ/Z = p(ΔA/A)+q(ΔB/B)+r(ΔC/C)</text>

  <line x1="556" y1="95" x2="574" y2="95" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-units)"/>

  <text x="400" y="141" font-size="8.7" font-weight="800" fill="currentColor">• Parallel Resistance 1/R = 1/R₁ + 1/R₂:</text>
  <text x="400" y="156" font-size="8.6" font-weight="700" fill="currentColor">  ΔR / R² = ΔR₁ / R₁² + ΔR₂ / R₂²   (Differentiate directly!)</text>
  <text x="400" y="175" font-size="8.6" fill="currentColor">• Significant Figures — Add/Sub: least DECIMAL places</text>
  <text x="400" y="191" font-size="8.6" fill="currentColor">• Significant Figures — Mul/Div: least TOTAL sig. figures</text>
  <text x="400" y="207" font-size="8.4" font-weight="700" fill="currentColor">• Rounding digit 5: Round to EVEN preceding digit (NCERT rule!)</text>
  <text x="400" y="222" font-size="8.2" fill="currentColor" fill-opacity="0.8">• Mean Abs Error: Δa_mean = Σ|aᵢ − a_mean| / n</text>

  <!-- Bottom Full Banner: Vernier Callipers & Screw Gauge Visual Diagram -->
  <rect x="16" y="242" width="728" height="164" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="259" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">VERNIER CALLIPERS vs SCREW GAUGE: LEAST COUNT &amp; ZERO-ERROR PROTOCOL</text>

  <!-- Left: Vernier Scale Visual -->
  <rect x="28" y="276" width="346" height="118" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.2"/>
  <text x="201" y="293" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">1. VERNIER CALLIPERS</text>
  <!-- Mini Main Scale & Vernier Scale drawing -->
  <rect x="44" y="301" width="314" height="18" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <line x1="60" y1="301" x2="60" y2="313" stroke="currentColor" stroke-width="1.1"/>
  <line x1="90" y1="301" x2="90" y2="310" stroke="currentColor" stroke-width="0.9"/>
  <line x1="120" y1="301" x2="120" y2="313" stroke="currentColor" stroke-width="1.1"/>
  <line x1="150" y1="301" x2="150" y2="310" stroke="currentColor" stroke-width="0.9"/>
  <line x1="180" y1="301" x2="180" y2="313" stroke="currentColor" stroke-width="1.1"/>
  <line x1="210" y1="301" x2="210" y2="310" stroke="currentColor" stroke-width="0.9"/>
  <line x1="240" y1="301" x2="240" y2="313" stroke="currentColor" stroke-width="1.1"/>
  <line x1="270" y1="301" x2="270" y2="310" stroke="currentColor" stroke-width="0.9"/>
  <line x1="300" y1="301" x2="300" y2="313" stroke="currentColor" stroke-width="1.1"/>
  <text x="336" y="313" font-size="7.6" font-weight="700" fill="currentColor">MSR</text>
  <rect x="108" y="319" width="162" height="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.1"/>
  <line x1="120" y1="319" x2="120" y2="331" stroke="currentColor" stroke-width="1"/>
  <line x1="147" y1="319" x2="147" y2="329" stroke="currentColor" stroke-width="0.9"/>
  <line x1="174" y1="319" x2="174" y2="329" stroke="currentColor" stroke-width="0.9"/>
  <line x1="201" y1="319" x2="201" y2="329" stroke="currentColor" stroke-width="0.9"/>
  <line x1="240" y1="319" x2="240" y2="333" stroke="currentColor" stroke-width="1.5"/>
  <text x="292" y="331" font-size="7.6" font-weight="700" fill="currentColor">VSR (coincide)</text>
  <text x="42" y="352" font-size="8.8" font-weight="800" fill="currentColor">• LC = 1 MSD − 1 VSD  (If N VSD = M MSD ⇒ LC = (1 − M/N) MSD)</text>
  <text x="42" y="369" font-size="8.6" font-weight="700" fill="currentColor">• Reading = MSR + (VSR × LC) − (Zero Error with sign)</text>
  <text x="42" y="385" font-size="8.1" fill="currentColor" fill-opacity="0.82">• −ve ZE = −(N − coinciding div) × LC  (Vernier 0 lies LEFT of MS 0)</text>

  <!-- Right: Screw Gauge Visual -->
  <rect x="386" y="276" width="346" height="118" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="559" y="293" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">2. SCREW GAUGE (MICROMETER)</text>
  <!-- Mini Sleeve & Thimble drawing -->
  <rect x="408" y="302" width="128" height="30" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <line x1="408" y1="317" x2="536" y2="317" stroke="currentColor" stroke-width="1.3"/>
  <line x1="428" y1="308" x2="428" y2="317" stroke="currentColor" stroke-width="1"/>
  <line x1="448" y1="308" x2="448" y2="317" stroke="currentColor" stroke-width="1"/>
  <line x1="468" y1="308" x2="468" y2="317" stroke="currentColor" stroke-width="1"/>
  <line x1="488" y1="308" x2="488" y2="317" stroke="currentColor" stroke-width="1"/>
  <line x1="508" y1="308" x2="508" y2="317" stroke="currentColor" stroke-width="1"/>
  <rect x="536" y="298" width="70" height="38" rx="3" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.3"/>
  <line x1="536" y1="307" x2="554" y2="307" stroke="currentColor" stroke-width="0.9"/>
  <line x1="536" y1="317" x2="558" y2="317" stroke="currentColor" stroke-width="1.5"/>
  <line x1="536" y1="327" x2="554" y2="327" stroke="currentColor" stroke-width="0.9"/>
  <text x="616" y="314" font-size="8" font-weight="800" fill="currentColor">Ref. Line</text>
  <text x="616" y="328" font-size="7.8" fill="currentColor">Circular Scale (CSD)</text>
  <text x="400" y="352" font-size="8.8" font-weight="800" fill="currentColor">• Pitch = Dist / Rotations   |   LC = Pitch / Total CSD</text>
  <text x="400" y="369" font-size="8.6" font-weight="700" fill="currentColor">• True = PSR + (CSR × LC) − (±ZE)   [Standard LC = 0.01 mm]</text>
  <text x="400" y="385" font-size="8.1" fill="currentColor" fill-opacity="0.82">• +ZE: 0 BELOW ref line  |  −ZE: 0 ABOVE ref line (subtract −ZE ⇒ add!)</text>
</svg>`
  },

  'phy-kinematics': {
    title: 'Kinematics Master Map: 1D Graphs ($x\\text{–}t, v\\text{–}t, a\\text{–}t$), Projectile & Relative Motion',
    caption: 'Complete monochrome Kinematics roadmap uniting calculus differential chains, 1D motion graphs, parabolic projectile shortcuts, inclined plane projections, and river-boat/rain-man relative vectors.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kinematics 1D Graphs Projectile and Relative Motion Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-kin" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">KINEMATICS: 1D CALCULUS GRAPHS, PROJECTILE TRAJECTORY &amp; RELATIVE VELOCITY</text>

  <!-- Top Banner: Calculus Chain x <-> v <-> a -->
  <rect x="16" y="32" width="728" height="72" rx="9" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
  <rect x="34" y="44" width="130" height="46" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="99" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">Position x(t)</text>
  <text x="99" y="80" text-anchor="middle" font-size="8.2" fill="currentColor">Displacement Δx</text>

  <line x1="166" y1="57" x2="292" y2="57" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-kin)"/>
  <text x="229" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Slope dx/dt</text>
  <line x1="292" y1="77" x2="166" y2="77" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#rm-arr-kin)"/>
  <text x="229" y="92" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Area ∫v dt (Signed = Δx)</text>

  <rect x="296" y="44" width="168" height="46" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="380" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">Velocity v(t)</text>
  <text x="380" y="80" text-anchor="middle" font-size="8.2" fill="currentColor">Avg Speed = Total Dist / Total t</text>

  <line x1="466" y1="57" x2="592" y2="57" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-kin)"/>
  <text x="529" y="51" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Slope dv/dt = v(dv/dx)</text>
  <line x1="592" y1="77" x2="466" y2="77" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#rm-arr-kin)"/>
  <text x="529" y="92" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Area ∫a dt = v_f − v_i</text>

  <rect x="596" y="44" width="134" height="46" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="663" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">Accel. a(t)</text>
  <text x="663" y="80" text-anchor="middle" font-size="8.2" fill="currentColor">Const a: SUVAT + sₙ</text>

  <!-- Middle Left: 2D Projectile Trajectory Schematic -->
  <rect x="16" y="116" width="376" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="116" width="376" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="204" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2D PROJECTILE MOTION &amp; EQUATION OF TRAJECTORY</text>

  <!-- Parabolic trajectory diagram -->
  <line x1="34" y1="224" x2="210" y2="224" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-kin)"/>
  <line x1="42" y1="230" x2="42" y2="150" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-kin)"/>
  <path d="M42,224 Q118,120 194,224" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="42" y1="224" x2="78" y2="178" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-kin)"/>
  <text x="72" y="176" font-size="8.4" font-weight="800" fill="currentColor">u</text>
  <text x="60" y="218" font-size="8" font-weight="700" fill="currentColor">θ</text>
  <!-- Top point vector -->
  <circle cx="118" cy="172" r="2.8" fill="currentColor"/>
  <line x1="118" y1="172" x2="152" y2="172" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-kin)"/>
  <text x="155" y="174" font-size="7.8" font-weight="800" fill="currentColor">u cosθ</text>
  <line x1="118" y1="172" x2="118" y2="224" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="122" y="202" font-size="8.2" font-weight="800" fill="currentColor">H</text>
  <text x="118" y="236" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Range R = u² sin2θ / g</text>

  <!-- Projectile Formulas Right Side -->
  <text x="218" y="158" font-size="8.7" font-weight="800" fill="currentColor">• T = 2u sinθ / g</text>
  <text x="218" y="175" font-size="8.7" font-weight="800" fill="currentColor">• H = u² sin²θ / (2g)</text>
  <text x="218" y="192" font-size="8.7" font-weight="800" fill="currentColor">• 4 H = R tanθ  (#1 Link!)</text>
  <text x="218" y="209" font-size="8.5" font-weight="700" fill="currentColor">• θ &amp; (90°−θ) ⇒ Same R!</text>
  <text x="218" y="226" font-size="8.3" fill="currentColor">• Radius at top: ρ = u²cos²θ/g</text>

  <rect x="28" y="246" width="352" height="46" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="204" y="263" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">Trajectory:  y = x tanθ − gx²/(2u²cos²θ) = x tanθ (1 − x/R)</text>
  <text x="204" y="280" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.86">Inclined plane (β): T = 2u sinα/(g cosβ)  |  R_max = u²/[g(1 ± sinβ)]</text>

  <!-- Middle Right: Relative Motion (River-Boat & Rain-Man) -->
  <rect x="404" y="116" width="340" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="404" y="116" width="340" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="574" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">RELATIVE VELOCITY: RIVER–BOAT &amp; RAIN–MAN</text>

  <!-- River diagram -->
  <line x1="418" y1="158" x2="554" y2="158" stroke="currentColor" stroke-width="1.5"/>
  <line x1="418" y1="224" x2="554" y2="224" stroke="currentColor" stroke-width="1.5"/>
  <line x1="430" y1="192" x2="462" y2="192" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kin)"/>
  <text x="446" y="187" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">v_r</text>
  <!-- Shortest path boat vector -->
  <line x1="506" y1="224" x2="506" y2="160" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2" marker-end="url(#rm-arr-kin)"/>
  <line x1="506" y1="224" x2="474" y2="164" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-kin)"/>
  <text x="466" y="176" font-size="8" font-weight="800" fill="currentColor">v_b</text>
  <text x="494" y="206" font-size="7.8" font-weight="700" fill="currentColor">θ</text>
  <text x="540" y="195" font-size="8" font-weight="700" fill="currentColor">d</text>

  <text x="564" y="159" font-size="8.6" font-weight="800" fill="currentColor">• Shortest Time (θ = 0°):</text>
  <text x="564" y="173" font-size="8.4" fill="currentColor">  t_min = d / v_b,  Drift = v_r · t</text>
  <text x="564" y="192" font-size="8.6" font-weight="800" fill="currentColor">• Zero Drift (v_b &gt; v_r):</text>
  <text x="564" y="206" font-size="8.4" fill="currentColor">  sinθ = v_r / v_b (upstream!)</text>
  <text x="564" y="220" font-size="8.3" fill="currentColor">  t = d / √(v_b² − v_r²)</text>

  <rect x="416" y="236" width="316" height="56" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="574" y="252" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">RAIN–MAN &amp; CLOSEST APPROACH</text>
  <text x="426" y="268" font-size="8.4" font-weight="700" fill="currentColor">• Rain wrt Man:  v⃗_rm = v⃗_r − v⃗_m  (Hold umbrella along −v⃗_rm)</text>
  <text x="426" y="283" font-size="8.3" fill="currentColor">• Closest dist. of 2 particles: Freeze B, drop ⊥ from B to v⃗_AB line!</text>

  <!-- Bottom Banner: Motion Under Gravity & High-Yield Shortcuts -->
  <rect x="16" y="314" width="728" height="92" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="314" width="728" height="23" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="330" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">HIGH-YIELD 1D &amp; GRAVITY SHORTCUTS (SAVE 60 SECONDS PER JEE MAIN QUESTION)</text>

  <rect x="28" y="344" width="224" height="52" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="140" y="360" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Galileo Odd Ratios (u = 0)</text>
  <text x="140" y="375" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Equal t intervals: s = 1 : 3 : 5 : 7…</text>
  <text x="140" y="389" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.82">Equal s intervals: t = 1 : (√2−1) : (√3−√2)</text>

  <rect x="266" y="344" width="228" height="52" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="380" y="360" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Stopping Distance &amp; Midpoint</text>
  <text x="380" y="375" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">d_stop = u²/(2a) ∝ u² (2× u ⇒ 4× d!)</text>
  <text x="380" y="389" text-anchor="middle" font-size="8.1" fill="currentColor">Midpoint velocity: v_mid = √[(u² + v²)/2]</text>

  <rect x="508" y="344" width="224" height="52" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="620" y="360" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Two-Projectile / Air Drag</text>
  <text x="620" y="375" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Rel. path of 2 projectiles = STRAIGHT LINE</text>
  <text x="620" y="389" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.82">Constant air drag: t_up &lt; t_down!</text>
</svg>`
  },

  'phy-nlm': {
    title: 'Newton’s Laws, Pulley Constraints, Friction ($f$ vs $F$) & Circular Banking Map',
    caption: 'Complete monochrome Mechanics roadmap linking FBD/pseudo-force solver, string/wedge constraints, static-to-kinetic friction graph, two-block friction test, and banked circular tracks.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Newtons Laws Friction Graph Pulley Constraints and Circular Banking Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-nlm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">NEWTON’S LAWS: FBD ENGINE, FRICTION REGIMES, CONSTRAINTS &amp; BANKING</text>

  <!-- Top Left: Friction Graph & Regimes -->
  <rect x="16" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">FRICTION (f vs F_applied) &amp; TWO-BLOCK TEST</text>

  <!-- Friction Graph -->
  <line x1="36" y1="142" x2="184" y2="142" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-nlm)"/>
  <line x1="44" y1="148" x2="44" y2="68" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-nlm)"/>
  <polyline points="44,142 104,82 110,94 176,94" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="104" y1="82" x2="104" y2="142" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="48" y="75" font-size="8" font-weight="800" fill="currentColor">f</text>
  <text x="172" y="153" font-size="7.8" font-weight="800" fill="currentColor">F_ext</text>
  <text x="64" y="106" font-size="7.6" font-weight="700" fill="currentColor">45° (f=F)</text>
  <text x="108" y="80" font-size="7.8" font-weight="800" fill="currentColor">f_s,max = μ_s N</text>
  <text x="128" y="108" font-size="7.8" font-weight="800" fill="currentColor">f_k = μ_k N</text>
  <text x="74" y="153" text-anchor="middle" font-size="7.5" fill="currentColor">Static</text>
  <text x="138" y="153" text-anchor="middle" font-size="7.5" fill="currentColor">Kinetic (Slip)</text>

  <!-- Friction Laws Right -->
  <text x="196" y="80" font-size="8.6" font-weight="800" fill="currentColor">• Angle of Friction:</text>
  <text x="196" y="94" font-size="8.4" fill="currentColor">  tanλ = μ_s  |  R = N√(1+μ²)</text>
  <text x="196" y="112" font-size="8.6" font-weight="800" fill="currentColor">• Min Pull Force (horiz.):</text>
  <text x="196" y="126" font-size="8.4" font-weight="700" fill="currentColor">  F_min = μ mg / √(1 + μ²)</text>
  <text x="196" y="140" font-size="8" fill="currentColor" fill-opacity="0.8">  at angle θ = tan⁻¹(μ) above!</text>

  <rect x="28" y="162" width="332" height="52" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="177" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">2-BLOCK FRICTION SOLVER (3 STEPS)</text>
  <text x="38" y="192" font-size="8.3" font-weight="700" fill="currentColor">1. Assume NO slip ⇒ a_cm = F / (m₁ + m₂)  2. Find req. f_req</text>
  <text x="38" y="206" font-size="8.3" fill="currentColor">3. If f_req ≤ μ_s N ⇒ move together! Else slip with f_k = μ_k N</text>

  <!-- Top Right: Constraints, Atwood, Spring-Cut & Pseudo Force -->
  <rect x="388" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CONSTRAINTS, PULLEYS, PSEUDO FORCE &amp; SPRING CUT</text>

  <!-- Mini Pulley diagram -->
  <line x1="422" y1="68" x2="478" y2="68" stroke="currentColor" stroke-width="2"/>
  <line x1="450" y1="68" x2="450" y2="82" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="450" cy="94" r="12" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.4"/>
  <line x1="438" y1="94" x2="438" y2="128" stroke="currentColor" stroke-width="1.3"/>
  <line x1="462" y1="94" x2="462" y2="138" stroke="currentColor" stroke-width="1.3"/>
  <rect x="427" y="128" width="22" height="18" rx="2" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2"/>
  <text x="438" y="140" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">m₁</text>
  <rect x="451" y="138" width="22" height="20" rx="2" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2"/>
  <text x="462" y="151" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">m₂</text>

  <text x="492" y="80" font-size="8.7" font-weight="800" fill="currentColor">• Virtual Work:  Σ T⃗ · a⃗ = 0</text>
  <text x="492" y="96" font-size="8.5" fill="currentColor">• Movable pulley: a_p = (a₁ + a₂)/2</text>
  <text x="492" y="112" font-size="8.5" fill="currentColor">• Atwood: a = (m₂−m₁)g/(m₁+m₂)</text>
  <text x="492" y="128" font-size="8.5" font-weight="700" fill="currentColor">  T = 2m₁m₂g/(m₁+m₂); Lift: g → g±a</text>
  <text x="492" y="144" font-size="8.4" fill="currentColor">• Wedge constraint: v_⊥ equal!</text>

  <rect x="400" y="162" width="332" height="52" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="177" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">STRING CUT vs SPRING CUT (#1 JEE TRAP)</text>
  <text x="410" y="192" font-size="8.3" font-weight="700" fill="currentColor">• String tension T drops to 0 INSTANTLY upon cutting.</text>
  <text x="410" y="206" font-size="8.3" font-weight="800" fill="currentColor">• Spring force kx stays UNCHANGED at t = 0⁺! Pseudo F_p = −m a_frame</text>

  <!-- Bottom Full Banner: Circular Dynamics & Banking of Roads -->
  <rect x="16" y="236" width="728" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="253" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">HORIZONTAL CIRCULAR DYNAMICS, CONICAL PENDULUM &amp; BANKING OF ROADS</text>

  <!-- Card 1: Flat Road & Rotor -->
  <rect x="28" y="270" width="218" height="124" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="137" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. FLAT TURN &amp; WELL OF DEATH</text>
  <line x1="38" y1="294" x2="236" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="312" font-size="8.6" font-weight="800" fill="currentColor">• Centripetal: F_c = mv²/R = mω²R</text>
  <text x="38" y="330" font-size="8.6" font-weight="700" fill="currentColor">• Flat road max speed:</text>
  <text x="137" y="346" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">v_max = √(μ_s R g)</text>
  <text x="38" y="366" font-size="8.4" fill="currentColor">• Death well (vertical wall):</text>
  <text x="38" y="382" font-size="8.5" font-weight="700" fill="currentColor">  N = mv²/R,  μN ≥ mg ⇒ v ≥ √(Rg/μ)</text>

  <!-- Card 2: Banked Road Schematic + Formula -->
  <rect x="258" y="270" width="268" height="124" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="392" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. BANKED ROAD (WITH &amp; WITHOUT μ)</text>
  <line x1="268" y1="294" x2="516" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <!-- Mini incline schematic -->
  <polygon points="274,344 352,344 352,312" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="330" y="340" font-size="8" font-weight="800" fill="currentColor">θ</text>
  <text x="364" y="314" font-size="8.4" font-weight="800" fill="currentColor">Optimum (f = 0):</text>
  <text x="364" y="330" font-size="9.2" font-weight="800" fill="currentColor">v_opt = √(Rg tanθ)</text>
  <text x="364" y="344" font-size="7.9" fill="currentColor">Zero wear &amp; tear!</text>
  <text x="392" y="366" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">v_max = √[Rg (tanθ + μ)/(1 − μ tanθ)]</text>
  <text x="392" y="384" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor">v_min = √[Rg (tanθ − μ)/(1 + μ tanθ)]</text>

  <!-- Card 3: Conical Pendulum & Total Accel -->
  <rect x="538" y="270" width="194" height="124" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="635" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. CONICAL PENDULUM</text>
  <line x1="548" y1="294" x2="722" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="548" y="312" font-size="8.5" font-weight="700" fill="currentColor">• T cosθ = mg;  T sinθ = mω²r</text>
  <text x="635" y="331" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">Time Period: 2π√(L cosθ / g)</text>
  <text x="548" y="352" font-size="8.4" fill="currentColor">• Non-uniform circular:</text>
  <text x="548" y="368" font-size="8.6" font-weight="800" fill="currentColor">  a_net = √(a_c² + a_t²)</text>
  <text x="548" y="384" font-size="8" fill="currentColor" fill-opacity="0.82">  a_t = d|v|/dt (NOT |dv⃗/dt|!)</text>
</svg>`
  },

  'phy-wep': {
    title: 'Work–Energy Theorem, Potential Energy Curve $U(x)$ & Vertical Circular Motion Map',
    caption: 'Complete monochrome roadmap covering work-energy theorem, conservative vs non-conservative forces, $U(x)$ equilibrium stability analysis, vertical loop critical speeds, and power formulas.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Work Energy Power Potential Energy Curve and Vertical Circular Motion Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-wep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">WORK, ENERGY &amp; POWER: U(x) STABILITY CURVE &amp; VERTICAL CIRCULAR MOTION</text>

  <!-- Top Left: U(x) Potential Energy & Equilibrium Graph -->
  <rect x="16" y="34" width="376" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="376" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="204" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">POTENTIAL ENERGY U(x) &amp; EQUILIBRIUM STABILITY</text>

  <!-- U(x) curve schematic -->
  <line x1="34" y1="158" x2="238" y2="158" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-wep)"/>
  <line x1="42" y1="166" x2="42" y2="70" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-wep)"/>
  <path d="M52,82 Q82,158 112,126 Q142,80 172,126 L224,126" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="88" cy="134" r="3" fill="currentColor"/>
  <circle cx="142" cy="103" r="3" fill="currentColor"/>
  <circle cx="200" cy="126" r="3" fill="currentColor"/>
  <text x="48" y="77" font-size="8.2" font-weight="800" fill="currentColor">U(x)</text>
  <text x="232" y="170" font-size="8" font-weight="800" fill="currentColor">x</text>
  <text x="88" y="150" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Stable (Min)</text>
  <text x="142" y="94" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Unstable (Max)</text>
  <text x="200" y="117" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Neutral</text>

  <text x="248" y="84" font-size="8.6" font-weight="800" fill="currentColor">• F_x = −dU/dx</text>
  <text x="248" y="102" font-size="8.4" fill="currentColor">• Equil.: dU/dx = 0</text>
  <text x="248" y="120" font-size="8.4" font-weight="700" fill="currentColor">• Stable: d²U/dx² &gt; 0</text>
  <text x="248" y="138" font-size="8.4" font-weight="700" fill="currentColor">• Unstable: d²U/dx² &lt; 0</text>
  <text x="248" y="156" font-size="8.3" fill="currentColor">• 3D: F⃗ = −∇U</text>

  <rect x="28" y="174" width="352" height="48" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="204" y="191" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">W_all = W_c + W_nc + W_ext = ΔK   |   ΔU = −W_c</text>
  <text x="204" y="209" text-anchor="middle" font-size="8.3" fill="currentColor" fill-opacity="0.86">Conservative (∇×F⃗ = 0): Gravity, Spring (½kx²), Electrostatics  |  W_nc = ΔE_mech</text>

  <!-- Top Right: Vertical Circular Motion Schematic -->
  <rect x="404" y="34" width="340" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="404" y="34" width="340" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="574" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">VERTICAL CIRCULAR MOTION (STRING vs ROD)</text>

  <!-- Vertical circle diagram -->
  <circle cx="486" cy="138" r="52" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,2"/>
  <circle cx="486" cy="138" r="2.5" fill="currentColor"/>
  <line x1="486" y1="138" x2="486" y2="190" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="486" cy="190" r="4" fill="currentColor"/>
  <circle cx="538" cy="138" r="3.5" fill="currentColor"/>
  <circle cx="486" cy="86" r="3.5" fill="currentColor"/>
  <text x="486" y="78" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">Top: √(gR), T=0</text>
  <text x="546" y="141" font-size="8" font-weight="800" fill="currentColor">Mid: √(3gR)</text>
  <text x="486" y="206" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Bot: v₀ ≥ √(5gR), T=6mg</text>
  <text x="466" y="166" font-size="8" font-weight="700" fill="currentColor">R</text>

  <!-- Thresholds list -->
  <text x="604" y="84" font-size="8.6" font-weight="800" fill="currentColor">STRING THRESHOLDS:</text>
  <text x="604" y="101" font-size="8.3" font-weight="700" fill="currentColor">• v₀ ≤ √(2gR):</text>
  <text x="604" y="114" font-size="8" fill="currentColor">  Oscillates (θ ≤ 90°)</text>
  <text x="604" y="131" font-size="8.3" font-weight="700" fill="currentColor">• √(2gR) &lt; v₀ &lt; √(5gR):</text>
  <text x="604" y="144" font-size="8" fill="currentColor">  Slacks! Leaves circle</text>
  <text x="604" y="162" font-size="8.3" font-weight="800" fill="currentColor">• T_bot − T_top = 6mg</text>
  <text x="604" y="179" font-size="8.3" font-weight="800" fill="currentColor">• LIGHT ROD LOOP:</text>
  <text x="604" y="193" font-size="8.3" font-weight="700" fill="currentColor">  v_bot ≥ √(4gR) = 2√(gR)</text>
  <text x="604" y="211" font-size="8" fill="currentColor" fill-opacity="0.82">• Sphere dome leaves at</text>
  <text x="604" y="223" font-size="8.1" font-weight="700" fill="currentColor">  cosθ = 2/3 (h = R/3)!</text>

  <!-- Bottom Full Banner: Spring Work, Power & JEE Solver Traps -->
  <rect x="16" y="244" width="728" height="162" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="244" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="260" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">WORK, POWER, CHAIN-ON-TABLE &amp; CONSTANT-POWER MOTION SHORTCUTS</text>

  <!-- Card 1: Work & Spring -->
  <rect x="28" y="278" width="228" height="116" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="142" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. VARIABLE FORCE &amp; SPRINGS</text>
  <line x1="38" y1="302" x2="246" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="319" font-size="8.5" font-weight="800" fill="currentColor">• W = ∫F⃗·dr⃗ = Area of F–x graph</text>
  <text x="38" y="336" font-size="8.5" font-weight="700" fill="currentColor">• Spring: W_sp = −½k(x_f² − x_i²)</text>
  <text x="38" y="353" font-size="8.4" fill="currentColor">• Hanging chain (1/n off table):</text>
  <text x="38" y="369" font-size="8.6" font-weight="800" fill="currentColor">  W_pull = MgL / (2n²)</text>
  <text x="38" y="385" font-size="8" fill="currentColor" fill-opacity="0.82">• Max drop on vertical spring: 2mg/k</text>

  <!-- Card 2: Power & Constant Power -->
  <rect x="268" y="278" width="228" height="116" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="382" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. INSTANTANEOUS &amp; CONST. POWER</text>
  <line x1="278" y1="302" x2="486" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="278" y="319" font-size="8.6" font-weight="800" fill="currentColor">• P_inst = dW/dt = F⃗ · v⃗</text>
  <text x="278" y="336" font-size="8.5" font-weight="700" fill="currentColor">• Constant Power P from rest:</text>
  <text x="278" y="353" font-size="8.7" font-weight="800" fill="currentColor">  v = √(2Pt/m) ∝ t^(1/2)</text>
  <text x="278" y="370" font-size="8.7" font-weight="800" fill="currentColor">  x ∝ t^(3/2)   |   a ∝ t^(−1/2)</text>
  <text x="278" y="386" font-size="8" fill="currentColor" fill-opacity="0.82">• Water jet pump: P = ρAv³ / 2 (or ρAv³)</text>

  <!-- Card 3: Energy-Momentum Link -->
  <rect x="508" y="278" width="224" height="116" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="620" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. K–p LINK &amp; FRAME TRAPS</text>
  <line x1="518" y1="302" x2="722" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="620" y="321" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">K = p² / (2m)  ⇔  p = √(2mK)</text>
  <text x="518" y="342" font-size="8.4" fill="currentColor">• Equal p ⇒ Lighter mass has MORE K!</text>
  <text x="518" y="359" font-size="8.4" fill="currentColor">• Equal K ⇒ Heavier mass has MORE p!</text>
  <text x="518" y="376" font-size="8.3" font-weight="700" fill="currentColor">• Work &amp; K are frame-dependent, but</text>
  <text x="518" y="388" font-size="8.1" fill="currentColor" fill-opacity="0.84">  WET (W_all = ΔK) holds in EVERY frame!</text>
</svg>`
  },

  'phy-com': {
    title: 'Centre of Mass, Momentum Conservation & 1D / 2D Collisions ($e$) Master Map',
    caption: 'Complete monochrome roadmap covering standard rigid-body COM positions, cavity subtraction method, rocket propulsion, and elastic/inelastic/oblique collision formulas.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Centre of Mass Momentum Conservation and Collisions Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-com" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CENTRE OF MASS, LINEAR MOMENTUM &amp; COLLISIONS (e-COEFFICIENT) ENGINE</text>

  <!-- Top Left: Standard COM Positions & Cavity Method -->
  <rect x="16" y="34" width="356" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">STANDARD COM POSITIONS &amp; CAVITY SUBTRACTION</text>

  <!-- 4 Mini geometry icons -->
  <!-- Semicircular wire -->
  <path d="M36,104 A24,24 0 0,1 84,104" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="60" cy="89" r="2.2" fill="currentColor"/>
  <text x="60" y="116" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Wire: 2R/π</text>

  <!-- Semicircular disc -->
  <path d="M114,104 A24,24 0 0,1 162,104 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="138" cy="94" r="2.2" fill="currentColor"/>
  <text x="138" y="116" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Disc: 4R/(3π)</text>

  <!-- Solid hemisphere -->
  <path d="M196,104 A24,24 0 0,1 244,104 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.4"/>
  <ellipse cx="220" cy="104" rx="24" ry="5" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2"/>
  <circle cx="220" cy="95" r="2.2" fill="currentColor"/>
  <text x="220" y="116" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Solid Hemi: 3R/8</text>

  <!-- Solid cone -->
  <polygon points="282,104 334,104 308,74" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="308" cy="96" r="2.2" fill="currentColor"/>
  <text x="308" y="116" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Solid Cone: h/4</text>

  <line x1="28" y1="126" x2="360" y2="126" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="142" font-size="8.6" font-weight="800" fill="currentColor">• Hollow Hemisphere: R/2   |   Hollow Cone: h/3   |   Arc (2θ): R sinθ / θ</text>
  <text x="28" y="159" font-size="8.6" font-weight="700" fill="currentColor">• Cavity Trick (Negative Mass):  r_cm = (M₁r₁ − M₂r₂) / (M₁ − M₂)</text>
  <text x="28" y="176" font-size="8.5" fill="currentColor">• No Ext Force (F_ext = 0):  a_cm = 0  ⇒  m₁Δx₁ + m₂Δx₂ = 0</text>
  <text x="28" y="193" font-size="8.5" font-weight="700" fill="currentColor">• Man–Boat Shift:  Δx_boat = −m L / (M + m)   (Zero COM shift!)</text>
  <text x="28" y="210" font-size="8.4" fill="currentColor" fill-opacity="0.85">• Variable Mass / Rocket:  F_thrust = v_rel (dm/dt);  v = u + v_rel ln(m₀/m)</text>
  <text x="28" y="224" font-size="8.1" font-weight="700" fill="currentColor">• 2-Body Reduced Mass:  μ = m₁m₂/(m₁+m₂);  K_sys = K_cm + ½μ v_rel²</text>

  <!-- Top Right: 1D & 2D Collision Visual Engine -->
  <rect x="388" y="34" width="356" height="198" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">HEAD-ON &amp; OBLIQUE COLLISIONS (COEFFICIENT e)</text>

  <!-- Head-on diagram -->
  <circle cx="436" cy="86" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <text x="436" y="89" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">m₁</text>
  <line x1="452" y1="86" x2="482" y2="86" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-com)"/>
  <text x="467" y="79" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">u₁</text>

  <circle cx="512" cy="86" r="14" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="512" y="89" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">m₂</text>
  <line x1="528" y1="86" x2="552" y2="86" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-com)"/>
  <text x="540" y="79" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">u₂</text>

  <rect x="572" y="68" width="160" height="40" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="652" y="83" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">NEWTON’S RESTITUTION</text>
  <text x="652" y="99" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">e = (v₂ − v₁) / (u₁ − u₂)</text>

  <text x="400" y="128" font-size="8.7" font-weight="800" fill="currentColor">• Universal Momentum:  m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂  (Always!)</text>
  <text x="400" y="146" font-size="8.7" font-weight="800" fill="currentColor">• Master K-Loss Formula:  ΔK = ½ μ (u₁ − u₂)² (1 − e²)</text>
  <text x="400" y="164" font-size="8.5" font-weight="700" fill="currentColor">• Elastic (e = 1) Equal Mass (m₁ = m₂): Velocities SWAP!</text>
  <text x="400" y="182" font-size="8.5" fill="currentColor">• 2D Oblique Equal-Mass Elastic (m₂ at rest): Angle = 90° ALWAYS!</text>
  <text x="400" y="199" font-size="8.4" fill="currentColor">• Oblique Impact: Apply e ONLY along Line of Impact (LOI);</text>
  <text x="400" y="213" font-size="8.2" font-weight="700" fill="currentColor">  velocity components ⊥ to LOI remain UNCHANGED!</text>
  <text x="400" y="226" font-size="8" fill="currentColor" fill-opacity="0.8">• Impulse J⃗ = ∫F⃗ dt = Δp⃗  (Area of F–t graph)</text>

  <!-- Bottom Full Banner: Rebounding Ball, Ballistic Pendulum & Elastic Velocity Table -->
  <rect x="16" y="244" width="728" height="162" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="244" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="260" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">REBOUNDING BALL SERIES, BALLISTIC PENDULUM &amp; 1D ELASTIC FORMULA HUB</text>

  <!-- Card 1: Bouncing Ball -->
  <rect x="28" y="278" width="234" height="116" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="145" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. REBOUNDING BALL (DROP h₀)</text>
  <line x1="38" y1="302" x2="252" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="320" font-size="8.6" font-weight="800" fill="currentColor">• Speed after n bounces:  vₙ = eⁿ √(2gh₀)</text>
  <text x="38" y="338" font-size="8.6" font-weight="800" fill="currentColor">• Height after n bounces:  hₙ = e²ⁿ h₀</text>
  <text x="38" y="356" font-size="8.6" font-weight="700" fill="currentColor">• Total Distance:  H = h₀ (1 + e²)/(1 − e²)</text>
  <text x="38" y="374" font-size="8.6" font-weight="700" fill="currentColor">• Total Time:  T = √(2h₀/g) · (1+e)/(1−e)</text>
  <text x="38" y="388" font-size="7.9" fill="currentColor" fill-opacity="0.8">• Oblique floor bounce: tanθ_f = (tanθ_i)/e</text>

  <!-- Card 2: General 1D Final Velocities -->
  <rect x="274" y="278" width="244" height="116" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="396" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. 1D ELASTIC (e = 1) VELOCITIES</text>
  <line x1="284" y1="302" x2="508" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="396" y="322" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">v₁ = [(m₁−m₂)u₁ + 2m₂u₂] / (m₁+m₂)</text>
  <text x="396" y="342" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">v₂ = [(m₂−m₁)u₂ + 2m₁u₁] / (m₁+m₂)</text>
  <text x="284" y="364" font-size="8.3" font-weight="700" fill="currentColor">• Fast CM Trick:  v₁ = 2v_cm − u₁ (for e = 1!)</text>
  <text x="284" y="381" font-size="8.2" fill="currentColor">• Wall (m₂ ≫ m₁): v₁ = 2u_wall − u₁</text>

  <!-- Card 3: Ballistic Pendulum & Spring Max Comp -->
  <rect x="530" y="278" width="202" height="116" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="631" y="295" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. TWO-STAGE JEE FAVOURITES</text>
  <line x1="540" y1="302" x2="722" y2="302" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="540" y="320" font-size="8.4" font-weight="800" fill="currentColor">• Ballistic Pendulum (m embeds M):</text>
  <text x="540" y="335" font-size="8.3" font-weight="700" fill="currentColor">  1) p cons: v = mu/(m+M)</text>
  <text x="540" y="350" font-size="8.3" font-weight="700" fill="currentColor">  2) E cons: h = v²/(2g)</text>
  <text x="540" y="369" font-size="8.3" font-weight="800" fill="currentColor">• Spring Max Compression:</text>
  <text x="540" y="384" font-size="8.2" fill="currentColor">  ½k x_max² = ½ μ v_rel² (both at v_cm!)</text>
</svg>`
  },

  'phy-gravitation': {
    title: 'Gravitation Map: $g(r)$ & $V(r)$ Curves, Kepler’s Laws & Satellite Energy Ladder',
    caption: 'Complete monochrome roadmap covering variation of $g$ with height/depth/rotation, solid-sphere vs shell $g(r)$ & $V(r)$ graphs, Kepler’s three laws, and escape/orbital energy ratios.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gravitation Field Potential Curves Keplers Laws and Satellite Energy Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-grav" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">GRAVITATION: g(r) &amp; V(r) CURVES, KEPLER’S LAWS &amp; SATELLITE ENERGY LADDER</text>

  <!-- Top Left: Solid Sphere & Shell g(r) and V(r) Curves -->
  <rect x="16" y="34" width="376" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="376" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="204" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">SOLID SPHERE vs SHELL: FIELD g(r) &amp; POTENTIAL V(r)</text>

  <!-- Mini Graph 1: g(r) -->
  <line x1="34" y1="138" x2="188" y2="138" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-grav)"/>
  <line x1="42" y1="144" x2="42" y2="68" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-grav)"/>
  <line x1="42" y1="138" x2="100" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <path d="M100,82 Q128,126 180,134" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="100" y1="82" x2="100" y2="138" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="48" y="75" font-size="8" font-weight="800" fill="currentColor">g(r)</text>
  <text x="100" y="150" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">r = R</text>
  <text x="64" y="106" font-size="7.6" font-weight="700" fill="currentColor">∝ r</text>
  <text x="142" y="114" font-size="7.6" font-weight="700" fill="currentColor">∝ 1/r²</text>
  <text x="104" y="77" font-size="7.5" font-weight="800" fill="currentColor">GM/R²</text>

  <!-- Mini Graph 2: V(r) (negative below axis) -->
  <line x1="208" y1="78" x2="372" y2="78" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-grav)"/>
  <line x1="216" y1="70" x2="216" y2="148" stroke="currentColor" stroke-width="1.1"/>
  <path d="M216,142 Q256,142 276,118 Q310,92 366,83" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="216" y1="118" x2="276" y2="118" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="276" y1="78" x2="276" y2="118" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2"/>
  <text x="220" y="152" font-size="7.4" font-weight="800" fill="currentColor">−1.5 GM/R (Centre)</text>
  <text x="276" y="73" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">R</text>
  <text x="328" y="114" font-size="7.4" fill="currentColor">Shell: const inside!</text>
  <text x="364" y="92" font-size="7.5" font-weight="700" fill="currentColor">r</text>

  <rect x="28" y="162" width="352" height="58" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="38" y="177" font-size="8.5" font-weight="800" fill="currentColor">• Height h:  g_h = g / (1 + h/R)² ≈ g(1 − 2h/R)  [for h ≪ R]</text>
  <text x="38" y="193" font-size="8.5" font-weight="800" fill="currentColor">• Depth d:  g_d = g(1 − d/R)  [Exact! Same drop at d = 2h]</text>
  <text x="38" y="209" font-size="8.3" fill="currentColor">• Latitude λ:  g\' = g − ω²R cos²λ   (Poles unchanged; Equator min!)</text>

  <!-- Top Right: Kepler's Laws & Elliptical Orbit -->
  <rect x="404" y="34" width="340" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="404" y="34" width="340" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="574" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">KEPLER’S THREE LAWS &amp; ELLIPTICAL ORBITS</text>

  <!-- Elliptical orbit schematic -->
  <ellipse cx="520" cy="108" rx="88" ry="34" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="468" cy="108" r="6" fill="currentColor"/>
  <text x="468" y="125" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">Sun (Focus)</text>
  <circle cx="432" cy="108" r="3" fill="currentColor"/>
  <circle cx="608" cy="108" r="3" fill="currentColor"/>
  <text x="424" y="96" font-size="7.6" font-weight="800" fill="currentColor">P (r_min)</text>
  <text x="614" y="102" font-size="7.6" font-weight="800" fill="currentColor">A (r_max)</text>
  <text x="614" y="114" font-size="7.4" fill="currentColor">v_min</text>
  <text x="418" y="122" font-size="7.4" fill="currentColor">v_max</text>

  <text x="416" y="160" font-size="8.6" font-weight="800" fill="currentColor">• Law 1: Elliptical orbit; r_min = a(1−e),  r_max = a(1+e)</text>
  <text x="416" y="177" font-size="8.6" font-weight="800" fill="currentColor">• Law 2 (L cons.):  dA/dt = L/(2m) = const  ⇒  v_max/v_min = (1+e)/(1−e)</text>
  <text x="416" y="194" font-size="8.6" font-weight="800" fill="currentColor">• Law 3 (Harmonic):  T² = (4π²/GM) a³   [T² ∝ a³]</text>
  <text x="416" y="211" font-size="8.3" fill="currentColor" fill-opacity="0.85">• Total Energy of Elliptical Orbit:  E = −GMm / (2a)  (depends ONLY on a!)</text>

  <!-- Bottom Full Banner: Satellite Velocities, Energies & Geostationary -->
  <rect x="16" y="242" width="728" height="164" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">SATELLITE VELOCITIES, ENERGY RATIOS &amp; ESCAPE / BINARY STAR SHORTCUTS</text>

  <!-- Card 1: Velocities -->
  <rect x="28" y="276" width="234" height="118" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="145" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. ORBITAL &amp; ESCAPE VELOCITIES</text>
  <line x1="38" y1="300" x2="252" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="318" font-size="8.8" font-weight="800" fill="currentColor">• Orbital:  v_o = √(GM/r) ≈ 7.9 km/s</text>
  <text x="38" y="336" font-size="8.8" font-weight="800" fill="currentColor">• Escape:  v_e = √(2GM/R) = √(2gR)</text>
  <text x="145" y="355" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">v_e = √2 · v_o  (≈ 11.2 km/s)</text>
  <text x="38" y="373" font-size="8.2" fill="currentColor">• If launched at v &gt; v_e: v_∞ = √(v² − v_e²)</text>
  <text x="38" y="387" font-size="8" fill="currentColor" fill-opacity="0.82">• Independent of projectile mass &amp; angle!</text>

  <!-- Card 2: Energy Ratios -->
  <rect x="274" y="276" width="226" height="118" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="387" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. CIRCULAR ORBIT ENERGIES</text>
  <line x1="284" y1="300" x2="490" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="284" y="318" font-size="8.6" font-weight="800" fill="currentColor">• K = +GMm/(2r)   |   U = −GMm/r</text>
  <text x="284" y="336" font-size="8.6" font-weight="800" fill="currentColor">• E = −GMm/(2r)   |   BE = +GMm/(2r)</text>
  <rect x="286" y="346" width="202" height="22" rx="4" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1"/>
  <text x="387" y="361" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">K : U : E = +1 : −2 : −1</text>
  <text x="284" y="384" font-size="8.1" font-weight="700" fill="currentColor">• Air drag: r ↓ ⇒ E ↓, U ↓, BUT v &amp; K ↑!</text>

  <!-- Card 3: Special JEE Systems -->
  <rect x="512" y="276" width="220" height="118" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="622" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. GEOSTATIONARY &amp; BINARY</text>
  <line x1="522" y1="300" x2="722" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="522" y="318" font-size="8.5" font-weight="700" fill="currentColor">• Geostationary: T = 24 h, Equatorial,</text>
  <text x="522" y="332" font-size="8.4" fill="currentColor">  West→East, h ≈ 36,000 km (r ≈ 6.6 R)</text>
  <text x="522" y="350" font-size="8.5" font-weight="800" fill="currentColor">• Binary Star (sep. d):</text>
  <text x="522" y="366" font-size="8.6" font-weight="800" fill="currentColor">  ω = √[G(m₁+m₂)/d³]</text>
  <text x="522" y="384" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Tunnel thru Earth: SHM, T = 84.6 min!</text>
</svg>`
  },

  'phy-solids-fluids': {
    title: 'Solids & Fluids Master Map: Stress–Strain, Bernoulli, Stokes & Surface Tension',
    caption: 'Complete monochrome roadmap covering Hooke’s law & stress-strain curve, Pascal/Archimedes hydrostatics, Bernoulli & Torricelli flow, Stokes terminal velocity, and capillarity.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solids and Fluids Stress Strain Bernoulli Stokes and Surface Tension Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-sf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MECHANICAL PROPERTIES OF SOLIDS &amp; FLUIDS: ELASTICITY, BERNOULLI &amp; CAPILLARITY</text>

  <!-- Top Left: Elasticity & Stress-Strain Curve -->
  <rect x="16" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">ELASTICITY: STRESS–STRAIN CURVE &amp; MODULI</text>

  <!-- Stress-Strain Graph -->
  <line x1="34" y1="146" x2="176" y2="146" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-sf)"/>
  <line x1="42" y1="152" x2="42" y2="68" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-sf)"/>
  <path d="M42,146 L78,94 Q96,82 118,86 Q142,74 160,96" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="78" cy="94" r="2.4" fill="currentColor"/>
  <circle cx="136" cy="80" r="2.4" fill="currentColor"/>
  <circle cx="160" cy="96" r="2.4" fill="currentColor"/>
  <text x="48" y="75" font-size="7.8" font-weight="800" fill="currentColor">Stress</text>
  <text x="164" y="157" font-size="7.6" font-weight="800" fill="currentColor">Strain</text>
  <text x="64" y="90" font-size="7.4" font-weight="700" fill="currentColor">Prop.</text>
  <text x="136" y="73" text-anchor="middle" font-size="7.4" font-weight="800" fill="currentColor">UTS</text>
  <text x="164" y="108" font-size="7.4" font-weight="700" fill="currentColor">Fracture</text>
  <text x="58" y="128" font-size="7.4" fill="currentColor">Slope=Y</text>

  <text x="188" y="80" font-size="8.6" font-weight="800" fill="currentColor">• Y = FL / (A ΔL)</text>
  <text x="188" y="97" font-size="8.6" font-weight="800" fill="currentColor">• B = −ΔP / (ΔV/V)</text>
  <text x="188" y="114" font-size="8.6" font-weight="800" fill="currentColor">• η = F / (A θ)</text>
  <text x="188" y="131" font-size="8.4" font-weight="700" fill="currentColor">• σ = −(Δr/r)/(ΔL/L)</text>
  <text x="188" y="147" font-size="8.2" fill="currentColor">  (−1 ≤ σ ≤ 0.5; pract. 0–0.5)</text>

  <rect x="28" y="164" width="332" height="50" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="179" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">Energy Density u = ½ × Stress × Strain = ½ Y ε² = σ²/(2Y)</text>
  <text x="194" y="195" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">Own-wt stretch: ΔL = MgL/(2AY)  |  Thermal Stress: F/A = Y α ΔT</text>
  <text x="194" y="208" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.82">Wire spring equiv: k_eff = YA / L  |  Y = 3B(1−2σ) = 2η(1+σ)</text>

  <!-- Top Right: Fluid Dynamics (Bernoulli + Venturi + Torricelli) -->
  <rect x="388" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">HYDROSTATICS, BERNOULLI &amp; TORRICELLI FLOW</text>

  <!-- Mini Venturi tube schematic -->
  <path d="M404,74 L444,74 Q464,86 484,86 L504,86 Q524,86 544,74 L574,74" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M404,114 L444,114 Q464,102 484,102 L504,102 Q524,102 544,114 L574,114" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="414" y1="94" x2="444" y2="94" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-sf)"/>
  <line x1="476" y1="94" x2="514" y2="94" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm-arr-sf)"/>
  <text x="424" y="88" font-size="7.6" font-weight="700" fill="currentColor">A₁,v₁,P₁</text>
  <text x="494" y="81" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">v₂↑ P₂↓</text>

  <text x="586" y="82" font-size="8.6" font-weight="800" fill="currentColor">• Continuity: A₁v₁ = A₂v₂</text>
  <text x="586" y="99" font-size="8.5" font-weight="700" fill="currentColor">• Torricelli: v = √(2gh)</text>
  <text x="586" y="115" font-size="8.4" fill="currentColor">• Range: R = 2√[h(H−h)]</text>

  <rect x="400" y="124" width="332" height="28" rx="5" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="142" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">Bernoulli:  P + ½ρv² + ρgh = Constant  (Ideal Streamline)</text>

  <text x="400" y="170" font-size="8.5" font-weight="700" fill="currentColor">• Accelerated Tank (a_x):  tanθ = a_x / g   (P_back − P_front = ρ a_x L)</text>
  <text x="400" y="187" font-size="8.5" fill="currentColor">• Buoyancy:  F_B = ρ_l V_sub g  (App. wt = mg(1 − ρ_l/ρ_b))</text>
  <text x="400" y="204" font-size="8.4" font-weight="700" fill="currentColor">• Floating Ratio:  V_sub / V = ρ_body / ρ_liq  (Indep. of g!)</text>
  <text x="400" y="218" font-size="8" fill="currentColor" fill-opacity="0.82">• Hydraulic Lift (Pascal): F₁/A₁ = F₂/A₂</text>

  <!-- Bottom Full Banner: Viscosity, Stokes' Law & Surface Tension / Capillarity -->
  <rect x="16" y="236" width="728" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="253" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">VISCOSITY (STOKES &amp; POISEUILLE) + SURFACE TENSION, BUBBLES &amp; CAPILLARITY</text>

  <!-- Left: Viscosity & Stokes -->
  <rect x="28" y="270" width="254" height="124" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="155" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. VISCOSITY &amp; TERMINAL VELOCITY</text>
  <line x1="38" y1="294" x2="272" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="311" font-size="8.5" font-weight="800" fill="currentColor">• Newton’s Law:  F = −η A (dv/dy)</text>
  <text x="38" y="328" font-size="8.6" font-weight="800" fill="currentColor">• Stokes’ Drag:  F_v = 6π η r v</text>
  <text x="155" y="348" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">v_T = 2r²(ρ − σ)g / (9η)   [∝ r²!]</text>
  <text x="38" y="368" font-size="8.4" font-weight="700" fill="currentColor">• Poiseuille: Q = π ΔP r⁴ / (8ηL)  [R_hyd ∝ 1/r⁴]</text>
  <text x="38" y="384" font-size="8" fill="currentColor" fill-opacity="0.82">• N_R = ρvD/η (&lt;1000 laminar, &gt;2000 turb.)</text>

  <!-- Middle: Surface Tension & Bubbles -->
  <rect x="294" y="270" width="222" height="124" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="405" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. SURFACE TENSION &amp; BUBBLES</text>
  <line x1="304" y1="294" x2="506" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="304" y="312" font-size="8.5" font-weight="800" fill="currentColor">• Surface Energy:  ΔW = T · ΔA</text>
  <text x="304" y="329" font-size="8.5" font-weight="700" fill="currentColor">  (Soap film has TWO free surfaces!)</text>
  <text x="304" y="347" font-size="8.6" font-weight="800" fill="currentColor">• ΔP_drop = 2T/R  |  ΔP_soap = 4T/R</text>
  <text x="304" y="365" font-size="8.4" font-weight="700" fill="currentColor">• Split 1 drop → n drops (r = R/n^(1/3)):</text>
  <text x="304" y="381" font-size="8.3" font-weight="800" fill="currentColor">  ΔW = 4πR²T (n^(1/3) − 1)  (T drops!)</text>

  <!-- Right: Capillarity -->
  <rect x="528" y="270" width="204" height="124" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="630" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. CAPILLARITY &amp; MENISCUS</text>
  <line x1="538" y1="294" x2="722" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="630" y="315" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">h = 2T cosθ / (ρ g r)</text>
  <text x="538" y="335" font-size="8.4" font-weight="700" fill="currentColor">• Jurin’s Law:  h · r = Constant</text>
  <text x="538" y="352" font-size="8.3" fill="currentColor">• θ &lt; 90° (Water): Concave, rises</text>
  <text x="538" y="367" font-size="8.3" fill="currentColor">• θ &gt; 90° (Hg): Convex, depresses</text>
  <text x="538" y="384" font-size="8.1" font-weight="800" fill="currentColor">• Short tube (L &lt; h): NO overflow!</text>
</svg>`
  },

  'phy-shm': {
    title: 'SHM Master Map: Phasor Circle, $x\\text{–}v\\text{–}a$ & Energy Curves + Oscillator Solver',
    caption: 'Complete monochrome Simple Harmonic Motion roadmap uniting phasor circle time-calculation shortcuts, parabolic kinetic/potential energy curves, and spring/pendulum effective period formulas.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simple Harmonic Motion Phasor Circle Energy Curves and Oscillator Periods Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-shm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">SIMPLE HARMONIC MOTION: PHASOR CIRCLE, ENERGY PARABOLAS &amp; PERIOD ENGINE</text>

  <!-- Top Left: Phasor Circle & Kinematics -->
  <rect x="16" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">PHASOR CIRCLE TIME SHORTCUT &amp; x–v–a LINKS</text>

  <!-- Phasor Circle Diagram -->
  <circle cx="94" cy="126" r="46" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
  <line x1="38" y1="126" x2="152" y2="126" stroke="currentColor" stroke-width="1.1"/>
  <line x1="94" y1="72" x2="94" y2="180" stroke="currentColor" stroke-width="1.1"/>
  <line x1="94" y1="126" x2="128" y2="94" stroke="currentColor" stroke-width="1.6" marker-end="url(#rm-arr-shm)"/>
  <line x1="128" y1="94" x2="128" y2="126" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="134" y="92" font-size="8" font-weight="800" fill="currentColor">A</text>
  <text x="114" y="121" font-size="7.6" font-weight="700" fill="currentColor">ωt</text>
  <text x="148" y="138" font-size="7.6" font-weight="800" fill="currentColor">+A</text>
  <text x="32" y="138" font-size="7.6" font-weight="800" fill="currentColor">−A</text>

  <text x="164" y="80" font-size="8.7" font-weight="800" fill="currentColor">• x = A sin(ωt + φ)</text>
  <text x="164" y="97" font-size="8.7" font-weight="800" fill="currentColor">• v = ω√(A² − x²)  [v_max = ωA]</text>
  <text x="164" y="114" font-size="8.7" font-weight="800" fill="currentColor">• a = −ω²x   [a_max = ω²A]</text>
  <text x="164" y="131" font-size="8.4" font-weight="700" fill="currentColor">• Phase: v leads x by π/2;</text>
  <text x="164" y="145" font-size="8.4" font-weight="700" fill="currentColor">  a leads x by π (opposite!)</text>
  <text x="164" y="162" font-size="8.3" fill="currentColor">• Time = Δθ / ω  (Fastest way!)</text>

  <rect x="28" y="182" width="332" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="198" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">MUST-MEMORISE TIMES:  0 → A/2 : T/12  |  A/2 → A : T/6</text>
  <text x="194" y="212" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.86">0 → A/√2 : T/8   |   0 → √3 A/2 : T/6   |   v–x curve is an ELLIPSE!</text>

  <!-- Top Right: Energy Curves (K, U, E vs x) -->
  <rect x="388" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">SHM ENERGY CURVES (K, U, E vs x) &amp; SUPERPOSITION</text>

  <!-- Parabolic K & U graph -->
  <line x1="406" y1="146" x2="574" y2="146" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-shm)"/>
  <line x1="490" y1="152" x2="490" y2="68" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-shm)"/>
  <!-- Total E line -->
  <line x1="422" y1="84" x2="558" y2="84" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,2"/>
  <!-- U parabola (upward) -->
  <path d="M422,84 Q490,208 558,84" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- K parabola (downward) -->
  <path d="M422,146 Q490,22 558,146" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="422" y="158" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">−A</text>
  <text x="490" y="158" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">0</text>
  <text x="558" y="158" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">+A</text>
  <text x="562" y="86" font-size="7.8" font-weight="800" fill="currentColor">E</text>
  <text x="540" y="106" font-size="7.8" font-weight="800" fill="currentColor">U</text>
  <text x="518" y="114" font-size="7.8" font-weight="700" fill="currentColor">K</text>

  <text x="586" y="82" font-size="8.6" font-weight="800" fill="currentColor">• E = ½ k A² = ½ mω²A²</text>
  <text x="586" y="99" font-size="8.5" font-weight="700" fill="currentColor">• K = U at x = ±A/√2!</text>
  <text x="586" y="116" font-size="8.5" font-weight="800" fill="currentColor">• Freq of K, U = 2 f</text>
  <text x="586" y="133" font-size="8.3" fill="currentColor">• Avg &lt;K&gt; = &lt;U&gt; = E/2</text>
  <text x="586" y="149" font-size="8.2" fill="currentColor">  (over 1 full cycle!)</text>

  <rect x="400" y="168" width="332" height="52" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="183" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">SUPERPOSITION &amp; DAMPED SHM</text>
  <text x="410" y="198" font-size="8.3" font-weight="700" fill="currentColor">• Same line &amp; ω: A_res = √(A₁² + A₂² + 2A₁A₂ cosΔφ)</text>
  <text x="410" y="212" font-size="8.2" fill="currentColor">• Damped (F = −bv): A(t) = A₀ e^(−bt/2m),  E(t) = E₀ e^(−bt/m)</text>

  <!-- Bottom Full Banner: Standard Oscillators & Period Shortcuts -->
  <rect x="16" y="242" width="728" height="164" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">STANDARD OSCILLATORS: SPRING COMBINATIONS, PENDULUMS &amp; REDUCED MASS</text>

  <!-- Card 1: Spring Systems -->
  <rect x="28" y="276" width="236" height="118" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="146" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. SPRING–BLOCK SYSTEMS</text>
  <line x1="38" y1="300" x2="254" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="318" font-size="8.6" font-weight="800" fill="currentColor">• T = 2π√(m/k)  [Indep. of g &amp; incline!]</text>
  <text x="38" y="335" font-size="8.5" font-weight="700" fill="currentColor">• Series: 1/k_s = 1/k₁ + 1/k₂  |  Par: k₁+k₂</text>
  <text x="38" y="352" font-size="8.5" font-weight="800" fill="currentColor">• Cut spring (k·l = const): n parts ⇒ nk</text>
  <text x="38" y="369" font-size="8.4" font-weight="700" fill="currentColor">• 2-Body Spring: T = 2π√(μ/k)</text>
  <text x="38" y="385" font-size="8" fill="currentColor" fill-opacity="0.82">• Heavy spring (m_s): m_eff = m + m_s/3</text>

  <!-- Card 2: Simple & Physical Pendulum -->
  <rect x="276" y="276" width="234" height="118" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="393" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. SIMPLE &amp; COMPOUND PENDULUM</text>
  <line x1="286" y1="300" x2="500" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="286" y="318" font-size="8.6" font-weight="800" fill="currentColor">• Simple: T = 2π√(L / g_eff)</text>
  <text x="286" y="335" font-size="8.4" fill="currentColor">  Car accel a: g_eff = √(g² + a²)</text>
  <text x="286" y="352" font-size="8.4" fill="currentColor">• Very long (L ∼ R_E): 1/L_eff = 1/L + 1/R_E</text>
  <text x="286" y="369" font-size="8.6" font-weight="800" fill="currentColor">• Physical: T = 2π√[I / (mgd)]</text>
  <text x="286" y="385" font-size="8.1" font-weight="700" fill="currentColor">  Min T when d = k_cm (radius of gyration!)</text>

  <!-- Card 3: Fluid & Torsional SHM -->
  <rect x="522" y="276" width="210" height="118" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="627" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. TORSIONAL &amp; FLUID SHM</text>
  <line x1="532" y1="300" x2="722" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="532" y="318" font-size="8.6" font-weight="800" fill="currentColor">• Torsional: T = 2π√(I / C)</text>
  <text x="532" y="336" font-size="8.5" font-weight="700" fill="currentColor">• U-Tube Liquid (total len L):</text>
  <text x="532" y="351" font-size="8.6" font-weight="800" fill="currentColor">  T = 2π√(L / 2g)</text>
  <text x="532" y="369" font-size="8.4" font-weight="700" fill="currentColor">• Floating Block (submerged h):</text>
  <text x="532" y="384" font-size="8.5" font-weight="800" fill="currentColor">  T = 2π√(h / g)   |   Seconds: T = 2 s</text>
</svg>`
  },

  'phy-waves': {
    title: 'Waves & Sound Master Map: Standing Waves, Organ Pipes, Beats & Doppler Effect',
    caption: 'Complete monochrome roadmap covering string/sound wave speeds, open vs closed organ pipe harmonics with end correction, beats tuning-fork tests, and Doppler sign rules.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Waves Standing Waves Organ Pipes Beats and Doppler Effect Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-wav" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MECHANICAL WAVES &amp; SOUND: STANDING WAVES, ORGAN PIPES, BEATS &amp; DOPPLER</text>

  <!-- Top Left: Wave Speeds & Travelling Wave -->
  <rect x="16" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">TRAVELLING WAVES, SPEEDS &amp; INTENSITY</text>

  <!-- Wave schematic -->
  <line x1="30" y1="90" x2="184" y2="90" stroke="currentColor" stroke-width="1" stroke-opacity="0.6"/>
  <path d="M32,90 Q51,64 70,90 T108,90 T146,90 T184,90" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <line x1="70" y1="68" x2="146" y2="68" stroke="currentColor" stroke-width="1" marker-start="url(#rm-arr-wav)" marker-end="url(#rm-arr-wav)"/>
  <text x="108" y="65" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">λ</text>
  <text x="196" y="80" font-size="8.6" font-weight="800" fill="currentColor">• y = A sin(ωt ∓ kx + φ)</text>
  <text x="196" y="96" font-size="8.4" font-weight="700" fill="currentColor">• v_p = −v (∂y/∂x)  (Slope rule!)</text>
  <text x="196" y="112" font-size="8.4" fill="currentColor">• Δφ = (2π/λ) Δx = (2π/T) Δt</text>

  <line x1="28" y1="122" x2="360" y2="122" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="28" y="138" font-size="8.6" font-weight="800" fill="currentColor">• String: v = √(T/μ) = √(σ/ρ)   |   Solid rod: v = √(Y/ρ)</text>
  <text x="28" y="155" font-size="8.6" font-weight="800" fill="currentColor">• Gas (Laplace): v = √(γP/ρ) = √(γRT/M)  [Indep. of P at const T!]</text>
  <text x="28" y="172" font-size="8.5" font-weight="700" fill="currentColor">• Power &amp; Intensity: I = ½ ρ ω² A² v  |  β (dB) = 10 log₁₀(I / I₀)</text>
  <text x="28" y="189" font-size="8.4" fill="currentColor">• Reflection: Rigid/Denser end ⇒ π phase flip; Free/Rarer ⇒ 0 flip</text>
  <text x="28" y="206" font-size="8.2" fill="currentColor" fill-opacity="0.82">• Pressure wave ΔP leads displacement wave s by π/2 (Nodes ↔ Antinodes!)</text>

  <!-- Top Right: Organ Pipes (Open vs Closed Harmonics) -->
  <rect x="388" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">STANDING WAVES: OPEN vs CLOSED ORGAN PIPES</text>

  <!-- Open Pipe Schematic -->
  <line x1="406" y1="74" x2="548" y2="74" stroke="currentColor" stroke-width="1.5"/>
  <line x1="406" y1="104" x2="548" y2="104" stroke="currentColor" stroke-width="1.5"/>
  <path d="M406,77 Q442,89 477,89 Q512,89 548,77" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <path d="M406,101 Q442,89 477,89 Q512,89 548,101" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="412" y="92" font-size="7.5" font-weight="800" fill="currentColor">A</text>
  <text x="477" y="85" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">N</text>
  <text x="540" y="92" font-size="7.5" font-weight="800" fill="currentColor">A</text>
  <text x="562" y="84" font-size="8.6" font-weight="800" fill="currentColor">OPEN PIPE (ALL 1:2:3…)</text>
  <text x="562" y="99" font-size="8.6" font-weight="700" fill="currentColor">fₙ = n v / [2(L + 2e)]</text>
  <text x="562" y="112" font-size="7.9" fill="currentColor">n = 1, 2, 3…  (e ≈ 0.6r)</text>

  <!-- Closed Pipe Schematic -->
  <line x1="406" y1="126" x2="548" y2="126" stroke="currentColor" stroke-width="1.5"/>
  <line x1="406" y1="156" x2="548" y2="156" stroke="currentColor" stroke-width="1.5"/>
  <line x1="406" y1="126" x2="406" y2="156" stroke="currentColor" stroke-width="2.2"/>
  <path d="M406,141 Q477,141 548,129" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <path d="M406,141 Q477,141 548,153" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="414" y="144" font-size="7.5" font-weight="800" fill="currentColor">N</text>
  <text x="540" y="144" font-size="7.5" font-weight="800" fill="currentColor">A</text>
  <text x="562" y="136" font-size="8.6" font-weight="800" fill="currentColor">CLOSED PIPE (ODD 1:3:5…)</text>
  <text x="562" y="151" font-size="8.6" font-weight="700" fill="currentColor">f_m = (2m−1)v / [4(L + e)]</text>
  <text x="562" y="164" font-size="7.9" fill="currentColor">m = 1, 2, 3… (Even missing!)</text>

  <rect x="400" y="174" width="332" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="189" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">String Fixed Both Ends:  fₙ = (n / 2L) √(T/μ)  [Same ratios as Open!]</text>
  <text x="566" y="203" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.86">Consecutive pipe resonances: Δf = v/(2L) [Open]  vs  Δf = v/(2L) [Closed too!]</text>

  <!-- Bottom Full Banner: Beats & Doppler Effect -->
  <rect x="16" y="232" width="728" height="174" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="232" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="249" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">BEATS (WAXING / FILING SOLVER) &amp; DOPPLER EFFECT SIGN ENGINE</text>

  <!-- Left: Beats -->
  <rect x="28" y="266" width="290" height="128" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="173" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. BEATS &amp; TUNING FORK LOGIC</text>
  <line x1="38" y1="290" x2="308" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="173" y="309" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">f_beat = |f₁ − f₂|   (Max audible ≈ 10 Hz)</text>
  <text x="38" y="328" font-size="8.5" font-weight="800" fill="currentColor">• Loading with WAX (m ↑):  f DECREASES (↓)</text>
  <text x="38" y="345" font-size="8.5" font-weight="800" fill="currentColor">• FILING prong (m ↓):  f INCREASES (↑)</text>
  <text x="38" y="362" font-size="8.4" font-weight="700" fill="currentColor">• Tension T ↑ on sonometer wire:  f_wire ↑ (∝ √T)</text>
  <text x="38" y="381" font-size="8" fill="currentColor" fill-opacity="0.82">• Check BOTH cases f_x = f₀ ± f_b after perturbation!</text>

  <!-- Right: Doppler Effect -->
  <rect x="330" y="266" width="402" height="128" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="531" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. DOPPLER EFFECT (ZERO SIGN MISTAKES)</text>
  <line x1="340" y1="290" x2="722" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <rect x="386" y="298" width="290" height="28" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="531" y="316" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">f\' = f · (v + v_w ± v_o) / (v + v_w ∓ v_s)</text>
  <text x="342" y="344" font-size="8.5" font-weight="800" fill="currentColor">• GOLDEN RULE: Approaching ⇒ f\' ↑ (Num +, Den −)  |  Receding ⇒ f\' ↓ (Num −, Den +)</text>
  <text x="342" y="361" font-size="8.4" font-weight="700" fill="currentColor">• Oblique angle θ: Use ONLY radial component (v_s cosθ, v_o cosθ) along S–O line!</text>
  <text x="342" y="378" font-size="8.3" fill="currentColor">• Moving Wall Echo: Treat wall as Observer first (f₁), then as Source (f₂)!</text>
  <text x="342" y="390" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Wind v_w adds to v along S → O direction; NO shift if v_s, v_o are ⊥ to S–O line!</text>
</svg>`
  },

  'phy-capacitors': {
    title: 'Capacitors Master Map: Dielectrics (Battery On/Off), Charge Sharing & RC Transients',
    caption: 'Complete monochrome Capacitors roadmap uniting parallel-plate geometries, dielectric insertion with battery connected vs isolated, common-potential heat loss, and RC charging/discharging curves.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capacitors Dielectrics Charge Sharing and RC Transients Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-cap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CAPACITORS: DIELECTRIC SLABS, BATTERY ON/OFF, HEAT LOSS &amp; RC TRANSIENTS</text>

  <!-- Top Left: Geometries & Dielectric Split -->
  <rect x="16" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CAPACITANCE GEOMETRIES &amp; DIELECTRIC SLABS</text>

  <!-- Series vs Parallel Dielectric Mini Diagrams -->
  <!-- Series slab -->
  <rect x="30" y="68" width="96" height="54" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <rect x="30" y="68" width="48" height="54" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1"/>
  <text x="54" y="98" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">K₁</text>
  <text x="102" y="98" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">K₂</text>
  <text x="78" y="134" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Thickness split → SERIES</text>

  <!-- Parallel slab -->
  <rect x="148" y="68" width="96" height="54" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <rect x="148" y="68" width="96" height="27" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1"/>
  <text x="196" y="85" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">K₁ (A₁)</text>
  <text x="196" y="112" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">K₂ (A₂)</text>
  <text x="196" y="134" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Area split → PARALLEL</text>

  <text x="256" y="80" font-size="8.5" font-weight="800" fill="currentColor">• Parallel Plate:</text>
  <text x="256" y="94" font-size="8.5" font-weight="700" fill="currentColor">  C = ε₀ A / d</text>
  <text x="256" y="111" font-size="8.4" font-weight="800" fill="currentColor">• Partial Slab (t, K):</text>
  <text x="256" y="125" font-size="8.2" font-weight="700" fill="currentColor">  C = ε₀A / [d−t+t/K]</text>

  <rect x="28" y="144" width="332" height="70" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="38" y="160" font-size="8.5" font-weight="800" fill="currentColor">• Spherical:  C = 4πε₀ ab/(b−a)   |   Isolated sphere: C = 4πε₀ R</text>
  <text x="38" y="176" font-size="8.5" font-weight="700" fill="currentColor">• Cylindrical: C = 2πε₀ L / ln(b/a)   |   Plate Force: F = Q² / (2Aε₀)</text>
  <text x="38" y="192" font-size="8.5" font-weight="800" fill="currentColor">• Energy:  U = ½CV² = Q²/(2C) = ½QV   |   u = ½ ε₀ K E²</text>
  <text x="38" y="206" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Metal slab (K = ∞): d_eff = d − t   |   Induced charge: q_b = q(1 − 1/K)</text>

  <!-- Top Right: Battery Connected vs Disconnected Matrix -->
  <rect x="388" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">INSERTING DIELECTRIC K: BATTERY ON vs OFF (#1 JEE)</text>

  <!-- Two comparison boxes -->
  <rect x="400" y="68" width="160" height="146" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="480" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">BATTERY CONNECTED</text>
  <text x="480" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">(V = Constant!)</text>
  <line x1="410" y1="102" x2="550" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="410" y="119" font-size="8.5" font-weight="800" fill="currentColor">• C  →  K · C₀  (↑)</text>
  <text x="410" y="136" font-size="8.5" font-weight="800" fill="currentColor">• V  →  V₀  (Same)</text>
  <text x="410" y="153" font-size="8.5" font-weight="800" fill="currentColor">• Q  →  K · Q₀  (↑)</text>
  <text x="410" y="170" font-size="8.5" font-weight="700" fill="currentColor">• E  →  E₀ = V₀/d (Same)</text>
  <text x="410" y="187" font-size="8.6" font-weight="800" fill="currentColor">• U  →  K · U₀  (INCREASES!)</text>
  <text x="410" y="204" font-size="7.8" fill="currentColor">Battery does W = ΔQ·V</text>

  <rect x="572" y="68" width="160" height="146" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="652" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">BATTERY DISCONNECTED</text>
  <text x="652" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">(Q = Constant!)</text>
  <line x1="582" y1="102" x2="722" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="582" y="119" font-size="8.5" font-weight="800" fill="currentColor">• C  →  K · C₀  (↑)</text>
  <text x="582" y="136" font-size="8.5" font-weight="800" fill="currentColor">• Q  →  Q₀  (Same)</text>
  <text x="582" y="153" font-size="8.5" font-weight="800" fill="currentColor">• V  →  V₀ / K  (↓)</text>
  <text x="582" y="170" font-size="8.5" font-weight="700" fill="currentColor">• E  →  E₀ / K  (↓)</text>
  <text x="582" y="187" font-size="8.6" font-weight="800" fill="currentColor">• U  →  U₀ / K  (DECREASES!)</text>
  <text x="582" y="204" font-size="7.8" fill="currentColor">Slab pulled IN by F_elec</text>

  <!-- Bottom Full Banner: Charge Redistribution & RC Transients -->
  <rect x="16" y="236" width="728" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="253" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CHARGE SHARING (HEAT DISSIPATED) &amp; RC CIRCUIT TRANSIENTS (τ = R_eq C)</text>

  <!-- Left: Charge Redistribution -->
  <rect x="28" y="270" width="322" height="124" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="189" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. COMMON POTENTIAL &amp; HEAT LOSS</text>
  <line x1="38" y1="294" x2="340" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="189" y="314" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">V_com = (C₁V₁ ± C₂V₂) / (C₁ + C₂)</text>
  <text x="189" y="334" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">H_loss = ½ [C₁C₂/(C₁+C₂)] (V₁ ∓ V₂)²</text>
  <text x="38" y="355" font-size="8.3" font-weight="700" fill="currentColor">• Same polarity (+ to +): use + in V_com, − in H_loss</text>
  <text x="38" y="370" font-size="8.3" font-weight="700" fill="currentColor">• Opp. polarity (+ to −): use − in V_com, + in H_loss!</text>
  <text x="38" y="386" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Universal Battery Heat:  H = W_battery − ΔU_stored</text>

  <!-- Right: RC Transient Curves & Rules -->
  <rect x="362" y="270" width="370" height="124" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="547" y="287" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. RC CHARGING / DISCHARGING (τ = R_th C)</text>
  <line x1="372" y1="294" x2="722" y2="294" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <!-- Mini exponential graph -->
  <line x1="380" y1="364" x2="492" y2="364" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-cap)"/>
  <line x1="386" y1="370" x2="386" y2="304" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-cap)"/>
  <line x1="386" y1="316" x2="486" y2="316" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3,2"/>
  <path d="M386,364 Q408,320 484,317" fill="none" stroke="currentColor" stroke-width="1.7"/>
  <path d="M386,316 Q412,358 484,363" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="454" y="312" font-size="7.4" font-weight="800" fill="currentColor">q_0 = CE</text>
  <text x="458" y="330" font-size="7.4" font-weight="700" fill="currentColor">Charge</text>
  <text x="434" y="356" font-size="7.4" fill="currentColor">I(t) / Disch.</text>
  <text x="486" y="376" font-size="7.5" font-weight="700" fill="currentColor">t</text>

  <text x="504" y="314" font-size="8.4" font-weight="800" fill="currentColor">• q(t) = q₀(1 − e^(−t/τ))</text>
  <text x="504" y="330" font-size="8.4" font-weight="800" fill="currentColor">• I(t) = I₀ e^(−t/τ)  (At t=τ: 63.2%)</text>
  <text x="504" y="346" font-size="8.4" font-weight="700" fill="currentColor">• t = 0⁺ (Uncharged): SHORT wire!</text>
  <text x="504" y="362" font-size="8.4" font-weight="700" fill="currentColor">• t → ∞ (Steady): OPEN branch (I=0)</text>
  <text x="504" y="379" font-size="8.1" fill="currentColor" fill-opacity="0.84">• Multi-loop τ: Short battery, find R_eq</text>
  <text x="504" y="390" font-size="8" fill="currentColor" fill-opacity="0.84">  across capacitor terminals!</text>
</svg>`
  },

  'phy-current': {
    title: 'Current Electricity Map: Drift, Kirchhoff, Cells, Wheatstone Bridge & Potentiometer',
    caption: 'Complete monochrome Current Electricity roadmap uniting microscopic Ohm’s law, cells in parallel/series, Wheatstone/Meter Bridge symmetry, Potentiometer null method, and Galvanometer conversions.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Current Electricity Drift Kirchhoff Cells Wheatstone Bridge and Potentiometer Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-curr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CURRENT ELECTRICITY: DRIFT, CELLS, BRIDGE SYMMETRY &amp; INSTRUMENTS HUB</text>

  <!-- Top Left: Microscopic Drift, Resistance & Power -->
  <rect x="16" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">DRIFT VELOCITY, STRETCHING &amp; CELLS COMBINATION</text>

  <text x="28" y="76" font-size="8.7" font-weight="800" fill="currentColor">• I = n e A v_d   |   v_d = (e E / m) τ   |   J⃗ = σ E⃗</text>
  <text x="28" y="93" font-size="8.6" font-weight="700" fill="currentColor">• Resistivity: ρ = m / (n e² τ)  [Metals: T↑ ⇒ τ↓ ⇒ ρ↑]</text>
  <text x="28" y="110" font-size="8.7" font-weight="800" fill="currentColor">• Stretching wire (Vol const): R ∝ L² ∝ 1/A² ∝ 1/r⁴!</text>
  <text x="28" y="127" font-size="8.5" fill="currentColor">• Terminal V: Discharging V = E − Ir  |  Charging V = E + Ir</text>

  <rect x="28" y="138" width="332" height="72" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="154" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">PARALLEL CELLS &amp; MAX POWER TRANSFER</text>
  <text x="194" y="171" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">E_eq = (E₁/r₁ + E₂/r₂) / (1/r₁ + 1/r₂)   |   1/r_eq = 1/r₁ + 1/r₂</text>
  <text x="38" y="188" font-size="8.4" font-weight="700" fill="currentColor">• Max Power in Load R: when R = r_eq ⇒ P_max = E² / (4r) (η = 50%)</text>
  <text x="38" y="203" font-size="8.2" fill="currentColor">• Bulbs (rated V): R = V²/P  ⇒  Series: Low P glows brighter; Par: High P!</text>

  <!-- Top Right: Balanced Wheatstone & Circuit Symmetry -->
  <rect x="388" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">WHEATSTONE BRIDGE, METER BRIDGE &amp; SYMMETRY</text>

  <!-- Diamond Wheatstone Bridge Schematic -->
  <polygon points="468,70 518,108 468,146 418,108" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <line x1="468" y1="70" x2="468" y2="146" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="468" cy="108" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.2"/>
  <text x="468" y="111" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">G</text>
  <line x1="398" y1="108" x2="418" y2="108" stroke="currentColor" stroke-width="1.4"/>
  <line x1="518" y1="108" x2="538" y2="108" stroke="currentColor" stroke-width="1.4"/>
  <text x="434" y="84" font-size="8.2" font-weight="800" fill="currentColor">P</text>
  <text x="498" y="84" font-size="8.2" font-weight="800" fill="currentColor">Q</text>
  <text x="434" y="138" font-size="8.2" font-weight="800" fill="currentColor">R</text>
  <text x="498" y="138" font-size="8.2" font-weight="800" fill="currentColor">S</text>
  <text x="468" y="162" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Balanced: P/Q = R/S (I_G = 0)</text>

  <text x="548" y="84" font-size="8.5" font-weight="800" fill="currentColor">• Meter Bridge (100 cm):</text>
  <text x="548" y="99" font-size="8.6" font-weight="800" fill="currentColor">  X = R · (100 − l) / l</text>
  <text x="548" y="116" font-size="8.3" fill="currentColor">• Min error at l = 50 cm!</text>
  <text x="548" y="134" font-size="8.4" font-weight="800" fill="currentColor">• Cube Edge Res (12 R):</text>
  <text x="548" y="149" font-size="8.2" font-weight="700" fill="currentColor">  Body diag: 5R/6</text>
  <text x="548" y="162" font-size="8.2" font-weight="700" fill="currentColor">  Face: 3R/4 | Edge: 7R/12</text>

  <rect x="400" y="172" width="332" height="38" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="187" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">CIRCUIT SYMMETRY: Mirror Symmetry ⇒ Equal I | Folding ⇒ Equal V</text>
  <text x="566" y="201" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.85">Kirchhoff: KCL (ΣI = 0, charge cons.)  |  KVL (ΣΔV = 0, energy cons.)</text>

  <!-- Bottom Full Banner: Galvanometer Conversions & Potentiometer -->
  <rect x="16" y="232" width="728" height="174" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="232" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="249" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">GALVANOMETER CONVERSIONS (AMMETER / VOLTMETER) &amp; POTENTIOMETER</text>

  <!-- Card 1: Ammeter -->
  <rect x="28" y="266" width="224" height="128" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="140" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. AMMETER (LOW SHUNT S)</text>
  <line x1="38" y1="290" x2="242" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="308" font-size="8.5" font-weight="700" fill="currentColor">• Connect small S in PARALLEL:</text>
  <text x="140" y="328" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">S = I_g G / (I − I_g)</text>
  <text x="38" y="348" font-size="8.4" font-weight="700" fill="currentColor">• Range n×:  S = G / (n − 1)</text>
  <text x="38" y="365" font-size="8.3" fill="currentColor">• Net R_A = GS/(G+S) &lt; S</text>
  <text x="38" y="382" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Connected in SERIES (Ideal R=0)</text>

  <!-- Card 2: Voltmeter -->
  <rect x="264" y="266" width="224" height="128" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="376" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. VOLTMETER (HIGH SERIES R)</text>
  <line x1="274" y1="290" x2="478" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="274" y="308" font-size="8.5" font-weight="700" fill="currentColor">• Connect high R in SERIES:</text>
  <text x="376" y="328" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">R = (V / I_g) − G</text>
  <text x="274" y="348" font-size="8.4" font-weight="700" fill="currentColor">• Range n×:  R = (n − 1) G</text>
  <text x="274" y="365" font-size="8.3" fill="currentColor">• Net R_V = G + R (Very high)</text>
  <text x="274" y="382" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Connected in PARALLEL (Ideal R=∞)</text>

  <!-- Card 3: Potentiometer -->
  <rect x="500" y="266" width="232" height="128" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="616" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. POTENTIOMETER (NULL METHOD)</text>
  <line x1="510" y1="290" x2="722" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="510" y="308" font-size="8.6" font-weight="800" fill="currentColor">• Potential Gradient:  k = V_AB / L = I ρ/A</text>
  <text x="510" y="326" font-size="8.6" font-weight="800" fill="currentColor">• Compare EMFs:  E₁ / E₂ = l₁ / l₂</text>
  <text x="510" y="344" font-size="8.6" font-weight="800" fill="currentColor">• Internal Res:  r = R (l₁/l₂ − 1)</text>
  <text x="510" y="362" font-size="8.3" font-weight="700" fill="currentColor">• Higher sensitivity ⇔ SMALLER k (longer L)</text>
  <text x="510" y="381" font-size="8" fill="currentColor" fill-opacity="0.84">• Requirement: V_driver &gt; E_unknown (same + end)</text>
</svg>`
  },

  'phy-experimental': {
    title: 'Experimental Physics Hub: Precision Instruments, Searle’s, Resonance Tube & Optics',
    caption: 'Complete monochrome roadmap for NTA JEE Main Section-B Experimental Physics: Vernier/Screw Gauge, Simple Pendulum, Searle’s Young’s Modulus, Resonance Column, Meter Bridge & Optical Bench.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Experimental Physics Vernier Screw Gauge Searles Resonance Tube and Optical Bench Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-exp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">EXPERIMENTAL PHYSICS (JEE MAIN): 6 GUARANTEED LAB EXPERIMENTS HUB</text>

  <!-- Row 1: 3 Cards -->
  <!-- Card 1: Vernier & Screw Gauge -->
  <rect x="16" y="34" width="234" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="133" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">1. VERNIER &amp; SCREW GAUGE</text>
  <text x="26" y="74" font-size="8.6" font-weight="800" fill="currentColor">• Vernier LC = 1 MSD − 1 VSD</text>
  <text x="26" y="90" font-size="8.4" fill="currentColor">  Reading = MSR + VSR·LC − (±ZE)</text>
  <text x="26" y="109" font-size="8.6" font-weight="800" fill="currentColor">• Screw Gauge LC = Pitch / CSD</text>
  <text x="26" y="125" font-size="8.4" fill="currentColor">  Reading = PSR + CSR·LC − (±ZE)</text>
  <rect x="26" y="136" width="214" height="64" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="133" y="151" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">ZERO ERROR SIGN CHECK</text>
  <text x="34" y="166" font-size="8.1" font-weight="700" fill="currentColor">• +ZE: V-zero RIGHT / SG-0 BELOW</text>
  <text x="34" y="180" font-size="8.1" font-weight="700" fill="currentColor">• −ZE: V-zero LEFT / SG-0 ABOVE</text>
  <text x="34" y="194" font-size="7.9" fill="currentColor">  True = Obs − (ZE)  [Always subtract!]</text>

  <!-- Card 2: Pendulum & Searle's Apparatus -->
  <rect x="263" y="34" width="234" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="263" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">2. PENDULUM &amp; SEARLE’S (Y)</text>
  <text x="273" y="74" font-size="8.6" font-weight="800" fill="currentColor">• Simple Pendulum (g = 4π²L / T²):</text>
  <text x="273" y="90" font-size="8.4" font-weight="700" fill="currentColor">  Δg/g = ΔL/L + 2(Δt / t_total)</text>
  <text x="273" y="105" font-size="8.1" fill="currentColor">  (n oscillations cuts ΔT/T by 1/n!)</text>
  <line x1="273" y1="114" x2="487" y2="114" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="273" y="130" font-size="8.6" font-weight="800" fill="currentColor">• Searle’s Young’s Modulus:</text>
  <text x="273" y="146" font-size="8.6" font-weight="800" fill="currentColor">  Y = (4 M g L) / (π d² Δl)</text>
  <text x="273" y="164" font-size="8.4" font-weight="700" fill="currentColor">  ΔY/Y = ΔL/L + 2(Δd/d) + Δ(Δl)/Δl</text>
  <text x="273" y="181" font-size="8.1" fill="currentColor">• Reference wire cancels thermal exp.!</text>
  <text x="273" y="196" font-size="8" fill="currentColor" fill-opacity="0.82">• Watch diameter d (squared ⇒ ×2 error!)</text>

  <!-- Card 3: Resonance Tube & Surface Tension -->
  <rect x="510" y="34" width="234" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="510" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="627" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">3. RESONANCE TUBE &amp; CAPILLARY</text>
  <!-- Mini resonance tube schematic -->
  <rect x="524" y="68" width="24" height="62" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <rect x="524" y="104" width="24" height="26" fill="currentColor" fill-opacity="0.16"/>
  <path d="M536,104 Q544,86 548,68" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <path d="M536,104 Q528,86 524,68" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2,2"/>
  <text x="536" y="140" text-anchor="middle" font-size="7.4" font-weight="800" fill="currentColor">l₁, l₂</text>

  <text x="560" y="78" font-size="8.5" font-weight="800" fill="currentColor">• l₁ + e = λ/4</text>
  <text x="560" y="94" font-size="8.5" font-weight="800" fill="currentColor">• l₂ + e = 3λ/4</text>
  <text x="560" y="111" font-size="8.6" font-weight="800" fill="currentColor">• v = 2f (l₂ − l₁)</text>
  <text x="560" y="128" font-size="8.5" font-weight="800" fill="currentColor">• e = (l₂ − 3l₁)/2 ≈ 0.3d</text>
  <line x1="520" y1="148" x2="734" y2="148" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="520" y="164" font-size="8.5" font-weight="800" fill="currentColor">• Capillary Surface Tension:</text>
  <text x="520" y="180" font-size="8.4" font-weight="700" fill="currentColor">  T = r (h + r/3) ρ g / (2 cosθ)</text>
  <text x="520" y="196" font-size="8" fill="currentColor" fill-opacity="0.82">• Viscosity (Stokes): η = 2r²(ρ−σ)g/(9v_T)</text>

  <!-- Row 2: 3 Cards (Electrical, Optics, Semiconductor) -->
  <!-- Card 4: Meter Bridge & Half-Deflection -->
  <rect x="16" y="222" width="234" height="184" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="222" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="133" y="238" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">4. METER BRIDGE &amp; GALVANOMETER</text>
  <text x="26" y="263" font-size="8.6" font-weight="800" fill="currentColor">• Meter Bridge:  X = R (100 − l) / l</text>
  <text x="26" y="280" font-size="8.4" font-weight="700" fill="currentColor">• Min % Error in X when l = 50 cm!</text>
  <text x="26" y="296" font-size="8.2" fill="currentColor">  ΔX/X = [100 / (l(100−l))] Δl</text>
  <line x1="26" y1="306" x2="240" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="26" y="323" font-size="8.6" font-weight="800" fill="currentColor">• Half-Deflection Method (Find G):</text>
  <text x="26" y="340" font-size="8.8" font-weight="800" fill="currentColor">  G = R · S / (R − S)  ≈  S  (if R ≫ S)</text>
  <text x="26" y="357" font-size="8.4" font-weight="700" fill="currentColor">• Figure of Merit:  k = E / [(R+G) θ]</text>
  <text x="26" y="374" font-size="8.2" fill="currentColor">• Post Office Box: 10, 100, 1000 ratio</text>
  <text x="26" y="391" font-size="8" fill="currentColor" fill-opacity="0.82">• Swap R &amp; X to eliminate end-error α, β!</text>

  <!-- Card 5: Optical Bench & Travelling Microscope -->
  <rect x="263" y="222" width="234" height="184" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="263" y="222" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="238" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">5. OPTICAL BENCH &amp; PRISM (μ)</text>
  <text x="273" y="263" font-size="8.6" font-weight="800" fill="currentColor">• Mirror/Lens u–v Method:</text>
  <text x="273" y="279" font-size="8.4" font-weight="700" fill="currentColor">  1/f = 1/v ± 1/u ⇒ Δf/f² = Δu/u² + Δv/v²</text>
  <text x="273" y="296" font-size="8.5" font-weight="800" fill="currentColor">• Displacement Method (D &gt; 4f):</text>
  <text x="273" y="312" font-size="8.8" font-weight="800" fill="currentColor">  f = (D² − d²) / (4D)  |  O = √(I₁ I₂)</text>
  <line x1="273" y1="322" x2="487" y2="322" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="273" y="338" font-size="8.5" font-weight="800" fill="currentColor">• Glass Slab (Travelling Microscope):</text>
  <text x="273" y="354" font-size="8.6" font-weight="800" fill="currentColor">  μ = (R₃ − R₁) / (R₃ − R₂)</text>
  <text x="273" y="371" font-size="8.4" font-weight="700" fill="currentColor">• Prism δ_min: μ = sin[(A+δ_m)/2]/sin(A/2)</text>
  <text x="273" y="389" font-size="8" fill="currentColor" fill-opacity="0.82">• Index error correction: L_true = L_obs − e</text>

  <!-- Card 6: Cooling Curve & Diode/Zener Lab -->
  <rect x="510" y="222" width="234" height="184" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="510" y="222" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="627" y="238" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">6. COOLING CURVE &amp; DIODE LAB</text>
  <text x="520" y="263" font-size="8.6" font-weight="800" fill="currentColor">• Newton’s Cooling (Calorimetry):</text>
  <text x="520" y="279" font-size="8.4" font-weight="700" fill="currentColor">  (T₁ − T₂)/t = K [(T₁+T₂)/2 − T₀]</text>
  <text x="520" y="295" font-size="8.2" fill="currentColor">  Plot ln(T − T₀) vs t ⇒ linear slope = −K</text>
  <line x1="520" y1="306" x2="734" y2="306" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="520" y="323" font-size="8.6" font-weight="800" fill="currentColor">• p–n Junction &amp; Zener Lab:</text>
  <text x="520" y="339" font-size="8.4" font-weight="700" fill="currentColor">  Forward: mA scale, knee V_γ ≈ 0.7V (Si)</text>
  <text x="520" y="355" font-size="8.4" font-weight="700" fill="currentColor">  Reverse: μA scale, sharp drop at −V_Z</text>
  <text x="520" y="372" font-size="8.4" fill="currentColor">• Dynamic Resistance: r_d = ΔV / ΔI</text>
  <text x="520" y="389" font-size="8.1" font-weight="700" fill="currentColor">• Multimeter Diode Test: Low R one way!</text>
</svg>`
  },

  'chem-mole': {
    title: 'Mole Concept Hub: Central Conversion Wheel, Limiting Reagent, Concentrations & $n$-Factors',
    caption: 'Complete monochrome Stoichiometry & Mole Concept roadmap linking mass, particles, gas volume, molarity, molality conversions, POAC, and redox equivalence ($N_1 V_1 = N_2 V_2$).',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mole Concept Central Conversion Wheel Stoichiometry Concentration Bridges and n-Factors Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-mole" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">MOLE CONCEPT &amp; STOICHIOMETRY: CENTRAL WHEEL, CONCENTRATIONS &amp; REDOX</text>

  <!-- Top Left: Central MOLE Conversion Wheel -->
  <rect x="16" y="34" width="380" height="206" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="380" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="206" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">THE CENTRAL MOLE CONVERSION WHEEL (n)</text>

  <!-- Central Hub -->
  <circle cx="206" cy="148" r="34" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
  <text x="206" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">MOLES</text>
  <text x="206" y="159" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">(n)</text>

  <!-- Top-Left Box: Mass -->
  <rect x="28" y="70" width="114" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="85" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">MASS (w in g)</text>
  <text x="85" y="103" text-anchor="middle" font-size="8.2" fill="currentColor">n = w / M_molar</text>
  <line x1="142" y1="102" x2="176" y2="128" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-mole)" marker-end="url(#rm-arr-mole)"/>
  <text x="148" y="124" font-size="7.6" font-weight="700" fill="currentColor">×/÷ M</text>

  <!-- Top-Right Box: Particles -->
  <rect x="270" y="70" width="114" height="44" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="327" y="88" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">PARTICLES (N)</text>
  <text x="327" y="103" text-anchor="middle" font-size="8.2" fill="currentColor">n = N / N_A</text>
  <line x1="270" y1="102" x2="236" y2="128" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-mole)" marker-end="url(#rm-arr-mole)"/>
  <text x="242" y="124" font-size="7.6" font-weight="700" fill="currentColor">×/÷ N_A</text>

  <!-- Bottom-Left Box: Gas Volume -->
  <rect x="28" y="182" width="114" height="46" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="85" y="199" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">IDEAL GAS VOL</text>
  <text x="85" y="213" text-anchor="middle" font-size="8" fill="currentColor">STP: 22.7 L (1 bar)</text>
  <text x="85" y="224" text-anchor="middle" font-size="7.6" fill="currentColor">or 22.4 L (1 atm)</text>
  <line x1="142" y1="192" x2="176" y2="168" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-mole)" marker-end="url(#rm-arr-mole)"/>
  <text x="128" y="176" font-size="7.5" font-weight="700" fill="currentColor">PV/RT</text>

  <!-- Bottom-Right Box: Solution Molarity -->
  <rect x="270" y="182" width="114" height="46" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3"/>
  <text x="327" y="199" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">SOLUTION (M, V)</text>
  <text x="327" y="213" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">n = M × V(L)</text>
  <text x="327" y="224" text-anchor="middle" font-size="7.6" fill="currentColor">mmol = M × V(mL)</text>
  <line x1="270" y1="192" x2="236" y2="168" stroke="currentColor" stroke-width="1.3" marker-start="url(#rm-arr-mole)" marker-end="url(#rm-arr-mole)"/>
  <text x="252" y="176" font-size="7.5" font-weight="700" fill="currentColor">M · V</text>

  <!-- Top Right: Limiting Reagent, POAC & Empirical Formula -->
  <rect x="408" y="34" width="336" height="206" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="408" y="34" width="336" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="576" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">LIMITING REAGENT, POAC &amp; EUDIOMETRY</text>

  <rect x="420" y="68" width="312" height="52" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.2"/>
  <text x="576" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">LIMITING REAGENT (LR) FAST RULE</text>
  <text x="576" y="99" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">Compare (n_given / stoich coeff) for every reactant:</text>
  <text x="576" y="113" text-anchor="middle" font-size="8.3" fill="currentColor">SMALLEST ratio = LR!  Product = LR_ratio × coeff × (% yield)</text>

  <text x="420" y="139" font-size="8.6" font-weight="800" fill="currentColor">• POAC (No Balancing Needed!): Moles of atom conserved!</text>
  <text x="420" y="155" font-size="8.4" fill="currentColor">  e.g. KClO₃ → KCl + O₂:  3 × n(KClO₃) = 2 × n(O₂)</text>
  <text x="420" y="173" font-size="8.6" font-weight="800" fill="currentColor">• Vapour Density (VD):  Molar Mass M = 2 × VD</text>
  <text x="420" y="190" font-size="8.5" font-weight="700" fill="currentColor">• Combustion C_x H_y: + (x + y/4)O₂ → x CO₂ + (y/2)H₂O</text>
  <text x="420" y="207" font-size="8.4" fill="currentColor">• Empirical → Molecular:  n = M_molecular / M_empirical</text>
  <text x="420" y="224" font-size="8.1" fill="currentColor" fill-opacity="0.82">• % Purity = (Pure mass / Impure sample mass) × 100</text>

  <!-- Bottom Full Banner: Concentration Bridges & Redox Equivalence -->
  <rect x="16" y="252" width="728" height="154" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="252" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="268" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">CONCENTRATION CONVERSION BRIDGES &amp; REDOX EQUIVALENCE (n-FACTOR ENGINE)</text>

  <!-- Left: Concentration Bridges -->
  <rect x="28" y="285" width="350" height="110" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="203" y="301" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. MUST-KNOW CONCENTRATION BRIDGES</text>
  <line x1="38" y1="308" x2="368" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="325" font-size="8.7" font-weight="800" fill="currentColor">• M = [10 × d(g/mL) × (%w/w)] / M_solute</text>
  <text x="38" y="343" font-size="8.7" font-weight="800" fill="currentColor">• m = 1000 M / (1000 d − M · M_solute)</text>
  <text x="38" y="361" font-size="8.6" font-weight="700" fill="currentColor">• Mixing: M_mix = (M₁V₁ + M₂V₂) / (V₁ + V₂)</text>
  <text x="38" y="379" font-size="8.3" fill="currentColor">• Temp-INDEPENDENT: Molality (m), χ, %w/w, ppm</text>
  <text x="38" y="391" font-size="8" fill="currentColor" fill-opacity="0.82">• H₂O₂ Vol Strength = 11.35 M = 5.675 N (at 1 bar STP)</text>

  <!-- Right: Redox & Equivalence -->
  <rect x="390" y="285" width="342" height="110" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="561" y="301" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. LAW OF EQUIVALENCE &amp; n-FACTORS</text>
  <line x1="400" y1="308" x2="722" y2="308" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="561" y="326" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">Eq(A) = Eq(B)  ⇔  N₁V₁ = N₂V₂  ⇔  n₁ n_f1 = n₂ n_f2</text>
  <text x="400" y="345" font-size="8.5" font-weight="800" fill="currentColor">• KMnO₄: Acidic n_f = 5  |  Neutral = 3  |  Strong Base = 1</text>
  <text x="400" y="362" font-size="8.5" font-weight="800" fill="currentColor">• K₂Cr₂O₇ (Acidic): n_f = 6  |  C₂O₄²⁻ → 2CO₂: n_f = 2</text>
  <text x="400" y="379" font-size="8.4" font-weight="700" fill="currentColor">• Disproportionation: 1/n_f = 1/n_ox + 1/n_red</text>
  <text x="400" y="391" font-size="8" fill="currentColor" fill-opacity="0.82">• Oleum % label (100+x)% ⇒ x g H₂O combines with free SO₃!</text>
</svg>`
  },

  'chem-atomic': {
    title: 'Atomic Structure Map: Bohr Spectrum, de Broglie, Quantum Numbers & Orbital Nodes',
    caption: 'Complete monochrome Atomic Structure roadmap covering Bohr H-like ion scaling, Lyman–Pfund spectral lines, photoelectric & de Broglie links, quantum numbers, and radial probability node plots.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atomic Structure Bohr Spectrum Quantum Numbers and Radial Nodes Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-atom" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">ATOMIC STRUCTURE: BOHR SPECTRUM, QUANTUM NUMBERS &amp; RADIAL NODES</text>

  <!-- Top Left: Bohr Model & Hydrogen Spectrum Ladder -->
  <rect x="16" y="34" width="376" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="376" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="204" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">BOHR H-LIKE IONS (Z) &amp; SPECTRAL SERIES LADDER</text>

  <!-- Energy Level Ladder Diagram -->
  <line x1="32" y1="74" x2="174" y2="74" stroke="currentColor" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="32" y1="88" x2="174" y2="88" stroke="currentColor" stroke-width="1.2"/>
  <line x1="32" y1="106" x2="174" y2="106" stroke="currentColor" stroke-width="1.3"/>
  <line x1="32" y1="132" x2="174" y2="132" stroke="currentColor" stroke-width="1.5"/>
  <line x1="32" y1="176" x2="174" y2="176" stroke="currentColor" stroke-width="1.8"/>
  <text x="178" y="77" font-size="7.4" font-weight="700" fill="currentColor">n=∞ (0 eV)</text>
  <text x="178" y="91" font-size="7.4" fill="currentColor">n=4 (−0.85)</text>
  <text x="178" y="109" font-size="7.4" fill="currentColor">n=3 (−1.51)</text>
  <text x="178" y="135" font-size="7.4" font-weight="700" fill="currentColor">n=2 (−3.40)</text>
  <text x="178" y="179" font-size="7.4" font-weight="800" fill="currentColor">n=1 (−13.6)</text>
  <!-- Transition arrows -->
  <line x1="56" y1="132" x2="56" y2="174" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-atom)"/>
  <line x1="76" y1="106" x2="76" y2="174" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-atom)"/>
  <text x="66" y="190" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">Lyman (UV)</text>
  <line x1="112" y1="106" x2="112" y2="130" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm-arr-atom)"/>
  <line x1="128" y1="88" x2="128" y2="130" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-atom)"/>
  <text x="122" y="144" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">Balmer (Vis)</text>
  <line x1="158" y1="88" x2="158" y2="104" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm-arr-atom)"/>
  <text x="158" y="118" text-anchor="middle" font-size="7.2" font-weight="700" fill="currentColor">Pasch (IR)</text>

  <!-- Bohr Scaling Right Column -->
  <text x="242" y="80" font-size="8.6" font-weight="800" fill="currentColor">• rₙ = 0.529 (n²/Z) Å</text>
  <text x="242" y="97" font-size="8.6" font-weight="800" fill="currentColor">• vₙ = 2.18×10⁶ (Z/n) m/s</text>
  <text x="242" y="114" font-size="8.6" font-weight="800" fill="currentColor">• Eₙ = −13.6 (Z²/n²) eV</text>
  <text x="242" y="131" font-size="8.4" font-weight="700" fill="currentColor">• L = n h / (2π)  |  T ∝ n³/Z²</text>
  <text x="242" y="148" font-size="8.4" font-weight="700" fill="currentColor">• K = −E  |  U = 2E</text>
  <text x="242" y="165" font-size="8.3" fill="currentColor">• Rydberg: 1/λ = R Z²(1/n₁²−1/n₂²)</text>
  <text x="242" y="182" font-size="8.2" font-weight="800" fill="currentColor">• Max lines (n₂→n₁):</text>
  <text x="242" y="196" font-size="8.2" font-weight="700" fill="currentColor">  (n₂−n₁)(n₂−n₁+1) / 2</text>
  <text x="32" y="218" font-size="8.1" font-weight="700" fill="currentColor">• Series Limit (Shortest λ): n₂ = ∞   |   First Line (Longest λ): n₂ = n₁ + 1</text>

  <!-- Top Right: Radial Probability Plots & Nodes -->
  <rect x="404" y="34" width="340" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="404" y="34" width="340" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="574" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">RADIAL PROBABILITY (4πr²ψ²) &amp; ORBITAL NODES</text>

  <!-- Mini 3 Radial Probability Graphs (1s, 2s, 2p) -->
  <!-- 1s -->
  <line x1="418" y1="126" x2="508" y2="126" stroke="currentColor" stroke-width="1"/>
  <line x1="422" y1="128" x2="422" y2="74" stroke="currentColor" stroke-width="1"/>
  <path d="M422,126 Q444,70 462,102 Q478,124 504,126" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="462" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">1s (0 nodes)</text>
  <text x="444" y="137" text-anchor="middle" font-size="7.3" fill="currentColor">Peak at a₀</text>

  <!-- 2s -->
  <line x1="524" y1="126" x2="622" y2="126" stroke="currentColor" stroke-width="1"/>
  <line x1="528" y1="128" x2="528" y2="74" stroke="currentColor" stroke-width="1"/>
  <path d="M528,126 Q542,102 554,126 Q576,68 598,110 Q608,124 620,126" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="554" cy="126" r="2.2" fill="currentColor"/>
  <text x="574" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">2s (1 rad. node)</text>
  <text x="554" y="137" text-anchor="middle" font-size="7.3" fill="currentColor">Node=2a₀</text>

  <!-- 2p -->
  <line x1="638" y1="126" x2="730" y2="126" stroke="currentColor" stroke-width="1"/>
  <line x1="642" y1="128" x2="642" y2="74" stroke="currentColor" stroke-width="1"/>
  <path d="M642,126 Q676,74 700,108 Q712,124 728,126" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="684" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">2p (0 rad, 1 ang)</text>
  <text x="682" y="137" text-anchor="middle" font-size="7.3" fill="currentColor">1 nodal plane</text>

  <rect x="416" y="148" width="316" height="72" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="574" y="164" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">NODE COUNTING MASTER FORMULAS (#1 JEE)</text>
  <text x="426" y="181" font-size="8.6" font-weight="800" fill="currentColor">• Radial (Spherical) Nodes = n − l − 1</text>
  <text x="426" y="197" font-size="8.6" font-weight="800" fill="currentColor">• Angular Nodes (Nodal Planes) = l   |   Total Nodes = n − 1</text>
  <text x="426" y="212" font-size="8.1" fill="currentColor" fill-opacity="0.85">• Exception: d_z² has 2 nodal CONES (zero nodal planes!)</text>

  <!-- Bottom Full Banner: Photoelectric, de Broglie, Heisenberg & Quantum Rules -->
  <rect x="16" y="242" width="728" height="164" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">WAVE–PARTICLE DUALITY (DE BROGLIE / HEISENBERG) &amp; ELECTRONIC CONFIGURATION</text>

  <!-- Card 1: Photoelectric & de Broglie -->
  <rect x="28" y="276" width="234" height="118" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="145" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. PHOTOELECTRIC &amp; DE BROGLIE</text>
  <line x1="38" y1="300" x2="252" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="317" font-size="8.5" font-weight="800" fill="currentColor">• E = hc/λ ≈ 12400 / λ(Å) eV</text>
  <text x="38" y="334" font-size="8.5" font-weight="700" fill="currentColor">• K_max = hν − Φ₀ = e V_0</text>
  <text x="38" y="351" font-size="8.6" font-weight="800" fill="currentColor">• λ = h/p = h/√(2mK) ≈ 12.27/√V Å (e⁻)</text>
  <text x="38" y="368" font-size="8.4" font-weight="700" fill="currentColor">• Orbit standing wave: 2π rₙ = n λ</text>
  <text x="38" y="384" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Heisenberg: Δx · Δp ≥ h / (4π)</text>

  <!-- Card 2: Quantum Numbers -->
  <rect x="274" y="276" width="228" height="118" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="388" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. QUANTUM NUMBERS &amp; SPIN</text>
  <line x1="284" y1="300" x2="492" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="284" y="317" font-size="8.5" font-weight="800" fill="currentColor">• n ≥ 1  |  l = 0..n−1  |  m = −l..+l</text>
  <text x="284" y="334" font-size="8.5" font-weight="700" fill="currentColor">• Orbital Ang. Mom: √[l(l+1)] h/(2π)</text>
  <text x="284" y="351" font-size="8.5" font-weight="800" fill="currentColor">• Spin-Only Mag. Mom: μ = √[n(n+2)] BM</text>
  <text x="284" y="368" font-size="8.4" fill="currentColor">• Subshell orbitals = 2l+1; e⁻ = 2(2l+1)</text>
  <text x="284" y="384" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Shell orbitals = n²; max e⁻ = 2n²</text>

  <!-- Card 3: Aufbau, Pauli & Hund -->
  <rect x="514" y="276" width="218" height="118" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="623" y="293" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. FILLING RULES &amp; EXCEPTIONS</text>
  <line x1="524" y1="300" x2="722" y2="300" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="524" y="317" font-size="8.5" font-weight="800" fill="currentColor">• (n+l) Rule (Multi-e⁻): lower (n+l) first</text>
  <text x="524" y="334" font-size="8.4" font-weight="700" fill="currentColor">• H-atom (1 e⁻): 2s = 2p (only n!)</text>
  <text x="524" y="351" font-size="8.4" fill="currentColor">• Pauli: Max 2 e⁻/orbital (opp. spin)</text>
  <text x="524" y="368" font-size="8.4" fill="currentColor">• Hund: Max multiplicity (exchange E)</text>
  <text x="524" y="384" font-size="8.2" font-weight="800" fill="currentColor">• Cr: [Ar]3d⁵4s¹  |  Cu: [Ar]3d¹⁰4s¹</text>
</svg>`
  },

  'chem-equilibrium': {
    title: 'Equilibrium Hub: Chemical ($K_p, K_c$, Le Chatelier) & Ionic (Buffers, Hydrolysis, $K_{sp}$)',
    caption: 'Complete monochrome Chemical & Ionic Equilibrium roadmap uniting $Q$ vs $K$ direction axis, Le Chatelier stress responses, Henderson buffers, salt hydrolysis, and $K_{sp}$ precipitation.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chemical and Ionic Equilibrium Kp Kc Le Chatelier Buffers Hydrolysis and Ksp Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-eqm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">EQUILIBRIUM MASTER MAP: CHEMICAL (K_p, K_c) + IONIC (pH, BUFFERS, K_sp)</text>

  <!-- Top Left: Chemical Equilibrium & Q vs K Direction Axis -->
  <rect x="16" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CHEMICAL EQUILIBRIUM: K_p, K_c &amp; Q vs K</text>

  <!-- Q vs K Direction Axis -->
  <line x1="34" y1="88" x2="354" y2="88" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="194" cy="88" r="5" fill="currentColor"/>
  <text x="194" y="77" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Q = K (Equil.)</text>
  <line x1="68" y1="98" x2="146" y2="98" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-eqm)"/>
  <text x="107" y="110" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Q &lt; K ⇒ Forward (→)</text>
  <line x1="320" y1="98" x2="242" y2="98" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm-arr-eqm)"/>
  <text x="281" y="110" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Q &gt; K ⇒ Backward (←)</text>

  <text x="28" y="131" font-size="8.7" font-weight="800" fill="currentColor">• K_p = K_c (RT)^(Δn_g)   |   ΔG° = −RT ln K</text>
  <text x="28" y="148" font-size="8.6" font-weight="800" fill="currentColor">• Van’t Hoff:  ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂)</text>
  <text x="28" y="165" font-size="8.5" font-weight="700" fill="currentColor">• K depends ONLY on Temperature! (Catalyst changes t, NOT K!)</text>
  <text x="28" y="182" font-size="8.4" fill="currentColor">• Vapour Density &amp; α:  α = (D − d) / [(n − 1) d]</text>
  <text x="28" y="199" font-size="8.4" font-weight="700" fill="currentColor">• Inert Gas: Const V ⇒ NO shift!  |  Const P ⇒ shifts to MORE moles!</text>
  <text x="28" y="213" font-size="8" fill="currentColor" fill-opacity="0.82">• Le Chatelier: T ↑ favours ENDOTHERMIC; P ↑ favours FEWER gas moles</text>

  <!-- Top Right: Ionic Equilibrium pH Decision Tree -->
  <rect x="388" y="34" width="356" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">IONIC EQUILIBRIUM: ACIDS, BASES &amp; DILUTION</text>

  <rect x="400" y="68" width="158" height="62" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="479" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">STRONG ACID / BASE</text>
  <text x="479" y="99" text-anchor="middle" font-size="8.4" font-weight="700" fill="currentColor">pH = −log[H⁺]</text>
  <text x="479" y="114" text-anchor="middle" font-size="8.1" fill="currentColor">Very dilute (10⁻⁸ M HCl):</text>
  <text x="479" y="125" text-anchor="middle" font-size="8.1" font-weight="800" fill="currentColor">Add 10⁻⁷ H₂O ⇒ pH ≈ 6.98!</text>

  <rect x="574" y="68" width="158" height="62" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="653" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">WEAK ACID (OSTWALD)</text>
  <text x="653" y="99" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">K_a = Cα²/(1−α) ≈ Cα²</text>
  <text x="653" y="114" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">[H⁺] = √(K_a C)</text>
  <text x="653" y="125" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">pH = ½(pK_a − log C)</text>

  <text x="400" y="149" font-size="8.6" font-weight="800" fill="currentColor">• Conjugate Pair:  K_a × K_b = K_w = 10⁻¹⁴ (at 298 K; pK_a + pK_b = 14)</text>
  <text x="400" y="166" font-size="8.5" font-weight="700" fill="currentColor">• Water Auto-ionisation is ENDOTHERMIC: T ↑ ⇒ K_w ↑ ⇒ neutral pH &lt; 7!</text>
  <text x="400" y="183" font-size="8.5" fill="currentColor">• Common Ion Effect: Suppresses α of weak electrolyte (e.g. CH₃COOH + HCl)</text>
  <text x="400" y="200" font-size="8.3" fill="currentColor" fill-opacity="0.85">• Acid Strength: Lewis (e⁻ acceptor) ⊃ Brønsted (H⁺ donor) ⊃ Arrhenius</text>
  <text x="400" y="213" font-size="8" font-weight="700" fill="currentColor">• Amphiprotic Salt (NaHCO₃): pH = ½(pK_a1 + pK_a2) [Indep. of C!]</text>

  <!-- Bottom Full Banner: Buffers, Salt Hydrolysis & Ksp Solubility -->
  <rect x="16" y="232" width="728" height="174" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="232" width="728" height="25" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="249" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">BUFFERS (HENDERSON), SALT HYDROLYSIS &amp; SOLUBILITY PRODUCT (K_sp) ENGINE</text>

  <!-- Card 1: Buffers -->
  <rect x="28" y="266" width="234" height="128" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.3"/>
  <text x="145" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">1. HENDERSON–HASSELBALCH</text>
  <line x1="38" y1="290" x2="252" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="38" y="309" font-size="8.5" font-weight="800" fill="currentColor">• Acidic Buffer (WA + Salt):</text>
  <text x="145" y="325" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">pH = pK_a + log([Salt]/[Acid])</text>
  <text x="38" y="344" font-size="8.5" font-weight="800" fill="currentColor">• Basic Buffer (WB + Salt):</text>
  <text x="145" y="360" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">pOH = pK_b + log([Salt]/[Base])</text>
  <text x="38" y="378" font-size="8.1" font-weight="700" fill="currentColor">• Max Buffer Capacity: [Salt] = [Acid]</text>
  <text x="38" y="390" font-size="7.9" fill="currentColor" fill-opacity="0.82">  Range: pK_a ± 1; Dilution does NOT change pH!</text>

  <!-- Card 2: Salt Hydrolysis -->
  <rect x="274" y="266" width="224" height="128" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="386" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">2. SALT HYDROLYSIS (298 K)</text>
  <line x1="284" y1="290" x2="488" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="284" y="308" font-size="8.4" font-weight="700" fill="currentColor">• SA + SB (NaCl):  pH = 7 (None)</text>
  <text x="284" y="326" font-size="8.4" font-weight="800" fill="currentColor">• WA + SB (CH₃COONa):</text>
  <text x="284" y="340" font-size="8.3" fill="currentColor">  pH = 7 + ½(pK_a + log C)  [&gt; 7]</text>
  <text x="284" y="357" font-size="8.4" font-weight="800" fill="currentColor">• SA + WB (NH₄Cl):</text>
  <text x="284" y="371" font-size="8.3" fill="currentColor">  pH = 7 − ½(pK_b + log C)  [&lt; 7]</text>
  <text x="284" y="388" font-size="8.3" font-weight="800" fill="currentColor">• WA+WB: 7 + ½(pK_a − pK_b)</text>

  <!-- Card 3: Solubility Product Ksp -->
  <rect x="510" y="266" width="222" height="128" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="621" y="283" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">3. SOLUBILITY PRODUCT (K_sp)</text>
  <line x1="520" y1="290" x2="722" y2="290" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="621" y="310" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">A_x B_y:  K_sp = xˣ yʸ s^(x+y)</text>
  <text x="520" y="329" font-size="8.3" font-weight="700" fill="currentColor">• AB: s²  |  AB₂: 4s³  |  AB₃: 27s⁴</text>
  <text x="520" y="345" font-size="8.3" font-weight="700" fill="currentColor">• A₂B₃ (Ca₃(PO₄)₂): 108 s⁵!</text>
  <text x="520" y="364" font-size="8.5" font-weight="800" fill="currentColor">• Q_sp &gt; K_sp  ⇒  PRECIPITATION!</text>
  <text x="520" y="382" font-size="8.1" fill="currentColor" fill-opacity="0.84">• Common ion lowers s sharply (use c + s ≈ c!)</text>
</svg>`
  },

  'chem-kinetics': {
    title: 'Chemical Kinetics Map: 0th/1st/2nd Order Plots, Half-Lives, Arrhenius & Parallel Decay',
    caption: 'Complete monochrome Chemical Kinetics roadmap featuring linear rate plots for 0th, 1st & 2nd order reactions, Arrhenius activation energy profile, and parallel/radioactive decay shortcuts.',
    svg: `<svg viewBox="0 0 760 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chemical Kinetics Order Graphs Half Lives Arrhenius Energy Profile and Parallel Decay Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm-arr-kinet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor" letter-spacing="0.4">CHEMICAL KINETICS: LINEAR ORDER GRAPHS, ARRHENIUS PROFILE &amp; RADIOACTIVE DECAY</text>

  <!-- Top Row: 3 Order Linear Plot Cards -->
  <!-- Zero Order -->
  <rect x="16" y="34" width="234" height="174" rx="9" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="133" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">ZERO ORDER (n = 0)</text>
  <!-- Linear graph [A] vs t -->
  <line x1="34" y1="114" x2="120" y2="114" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="40" y1="118" x2="40" y2="66" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="40" y1="74" x2="108" y2="114" stroke="currentColor" stroke-width="1.8"/>
  <text x="45" y="72" font-size="7.4" font-weight="800" fill="currentColor">[A]</text>
  <text x="112" y="124" font-size="7.4" font-weight="700" fill="currentColor">t</text>
  <text x="82" y="88" font-size="7.4" font-weight="700" fill="currentColor">Slope=−k</text>
  <text x="130" y="80" font-size="8.4" font-weight="800" fill="currentColor">• [A] = [A]₀ − kt</text>
  <text x="130" y="96" font-size="8.4" font-weight="800" fill="currentColor">• t_½ = [A]₀ / (2k)</text>
  <text x="130" y="112" font-size="8.1" font-weight="700" fill="currentColor">• t_100% = 2 t_½</text>
  <text x="26" y="142" font-size="8.3" font-weight="700" fill="currentColor">• Unit of k: mol L⁻¹ s⁻¹ (same as rate!)</text>
  <text x="26" y="159" font-size="8.3" fill="currentColor">• Rate = k (Indep. of [A]; t_½ ∝ [A]₀)</text>
  <text x="26" y="176" font-size="8.1" fill="currentColor" fill-opacity="0.84">• NCERT Ex: NH₃ on Pt, HI on Au (high P)</text>
  <text x="26" y="194" font-size="8" font-weight="700" fill="currentColor">• Completes in FINITE time t = [A]₀/k!</text>

  <!-- First Order -->
  <rect x="263" y="34" width="234" height="174" rx="9" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <rect x="263" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.12"/>
  <text x="380" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">FIRST ORDER (n = 1 — #1 JEE!)</text>
  <!-- Linear graph ln[A] vs t -->
  <line x1="281" y1="114" x2="367" y2="114" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="287" y1="118" x2="287" y2="66" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="287" y1="74" x2="355" y2="108" stroke="currentColor" stroke-width="1.8"/>
  <text x="292" y="72" font-size="7.4" font-weight="800" fill="currentColor">ln[A]</text>
  <text x="359" y="124" font-size="7.4" font-weight="700" fill="currentColor">t</text>
  <text x="328" y="86" font-size="7.4" font-weight="700" fill="currentColor">Slope=−k</text>
  <text x="374" y="80" font-size="8.4" font-weight="800" fill="currentColor">• [A] = [A]₀ e^(−kt)</text>
  <text x="374" y="96" font-size="8.4" font-weight="800" fill="currentColor">• t_½ = 0.693 / k</text>
  <text x="374" y="112" font-size="8.1" font-weight="800" fill="currentColor">• Indep. of [A]₀!</text>
  <text x="273" y="142" font-size="8.4" font-weight="800" fill="currentColor">• k = (2.303/t) log₁₀([A]₀/[A])  [Unit: s⁻¹]</text>
  <text x="273" y="159" font-size="8.4" font-weight="800" fill="currentColor">• Ratios: t_75% = 2 t_½  |  t_99.9% ≈ 10 t_½</text>
  <text x="273" y="176" font-size="8.3" font-weight="700" fill="currentColor">• Gas Phase (A→B+C): k = (2.303/t) log[P₀/(2P₀−P_t)]</text>
  <text x="273" y="194" font-size="8.1" fill="currentColor" fill-opacity="0.85">• Pseudo-1st: Ester hydrolysis, Cane sugar inversion</text>

  <!-- Second & nth Order -->
  <rect x="510" y="34" width="234" height="174" rx="9" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
  <rect x="510" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="627" y="50" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">SECOND (n=2) &amp; GENERAL nᵗʰ ORDER</text>
  <!-- Linear graph 1/[A] vs t -->
  <line x1="528" y1="114" x2="614" y2="114" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="534" y1="118" x2="534" y2="66" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="534" y1="104" x2="602" y2="72" stroke="currentColor" stroke-width="1.8"/>
  <text x="539" y="72" font-size="7.4" font-weight="800" fill="currentColor">1/[A]</text>
  <text x="606" y="124" font-size="7.4" font-weight="700" fill="currentColor">t</text>
  <text x="576" y="102" font-size="7.4" font-weight="700" fill="currentColor">Slope=+k</text>
  <text x="621" y="80" font-size="8.4" font-weight="800" fill="currentColor">• 1/[A] − 1/[A]₀ = kt</text>
  <text x="621" y="96" font-size="8.4" font-weight="800" fill="currentColor">• t_½ = 1 / (k [A]₀)</text>
  <text x="621" y="112" font-size="8.1" font-weight="700" fill="currentColor">• t_½ ∝ [A]₀^(1−n)</text>
  <text x="520" y="142" font-size="8.4" font-weight="800" fill="currentColor">• General k unit: (mol L⁻¹)^(1−n) s⁻¹</text>
  <text x="520" y="159" font-size="8.3" font-weight="700" fill="currentColor">• Ostwald t_½ method: t₁/t₂ = (a₂/a₁)^(n−1)</text>
  <text x="520" y="176" font-size="8.2" fill="currentColor">• Molecularity: 1, 2, 3 only (elem. step);</text>
  <text x="520" y="194" font-size="8.1" fill="currentColor" fill-opacity="0.84">  Order: experimental (can be 0, −ve, frac!)</text>

  <!-- Bottom Left: Arrhenius Equation & Catalyst Energy Profile -->
  <rect x="16" y="220" width="424" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="220" width="424" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="228" y="236" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">ARRHENIUS EQUATION &amp; CATALYST ACTIVATION ENERGY PROFILE</text>

  <!-- Energy Profile Schematic -->
  <line x1="30" y1="334" x2="188" y2="334" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <line x1="36" y1="338" x2="36" y2="254" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm-arr-kinet)"/>
  <!-- Uncatalyzed hump -->
  <path d="M40,296 L64,296 Q104,240 144,318 L178,318" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- Catalyzed lower hump -->
  <path d="M64,296 Q104,264 144,318" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
  <line x1="64" y1="296" x2="152" y2="296" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2,2"/>
  <text x="42" y="262" font-size="7.6" font-weight="800" fill="currentColor">PE</text>
  <text x="50" y="292" font-size="7.6" font-weight="800" fill="currentColor">R</text>
  <text x="164" y="314" font-size="7.6" font-weight="800" fill="currentColor">P</text>
  <text x="104" y="260" text-anchor="middle" font-size="7.3" font-weight="800" fill="currentColor">Uncat E_a</text>
  <text x="104" y="286" text-anchor="middle" font-size="7.3" font-weight="700" fill="currentColor">Cat E_a\'</text>
  <text x="164" y="330" text-anchor="middle" font-size="7.3" font-weight="800" fill="currentColor">ΔH &lt; 0</text>
  <text x="108" y="346" text-anchor="middle" font-size="7.5" fill="currentColor">Reaction Coordinate</text>

  <text x="200" y="264" font-size="8.8" font-weight="800" fill="currentColor">• k = A · e^(−E_a / RT)</text>
  <text x="200" y="282" font-size="8.6" font-weight="800" fill="currentColor">• ln k = ln A − (E_a/R)(1/T)</text>
  <text x="200" y="299" font-size="8.3" font-weight="700" fill="currentColor">  Plot log₁₀k vs 1/T: Slope = −E_a/(2.303R)</text>
  <text x="200" y="317" font-size="8.4" font-weight="800" fill="currentColor">• log(k₂/k₁) = [E_a/(2.303R)](1/T₁ − 1/T₂)</text>
  <text x="200" y="335" font-size="8.4" font-weight="700" fill="currentColor">• ΔH = E_a(f) − E_a(b)</text>

  <rect x="28" y="354" width="400" height="42" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="228" y="370" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">CATALYST RULE: Lowers E_a(f) &amp; E_a(b) EQUALLY ⇒ ΔH, ΔG &amp; K_eq UNCHANGED!</text>
  <text x="228" y="385" text-anchor="middle" font-size="8.1" fill="currentColor" fill-opacity="0.86">Collision Theory: k = P · Z_AB · e^(−E_a/RT)  |  Temp. Coeff. μ = k_(T+10)/k_T ≈ 2–3</text>

  <!-- Bottom Right: Parallel, Sequential & Radioactive Decay -->
  <rect x="452" y="220" width="292" height="186" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="452" y="220" width="292" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="598" y="236" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">PARALLEL, SEQUENTIAL &amp; RADIOACTIVE</text>

  <rect x="464" y="254" width="268" height="66" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="598" y="269" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">PARALLEL 1ˢᵗ ORDER (A → B [k₁], A → C [k₂])</text>
  <text x="474" y="285" font-size="8.5" font-weight="800" fill="currentColor">• k_eff = k₁ + k₂   |   1/t_½ = 1/t₁ + 1/t₂</text>
  <text x="474" y="301" font-size="8.4" font-weight="700" fill="currentColor">• % Yield of B = [k₁ / (k₁ + k₂)] × 100</text>
  <text x="474" y="314" font-size="8.1" fill="currentColor">• E_a,eff = (k₁ E_a1 + k₂ E_a2) / (k₁ + k₂)</text>

  <text x="464" y="338" font-size="8.5" font-weight="800" fill="currentColor">• Sequential (A →[k₁] B →[k₂] C):</text>
  <text x="464" y="354" font-size="8.5" font-weight="700" fill="currentColor">  t_max(B) = ln(k₁/k₂) / (k₁ − k₂)</text>
  <text x="464" y="372" font-size="8.5" font-weight="800" fill="currentColor">• Radioactive Decay (Always 1ˢᵗ Order!):</text>
  <text x="464" y="388" font-size="8.4" font-weight="700" fill="currentColor">  N = N₀(½)^(t/t_½)  |  Mean life τ = 1/λ = 1.44 t_½</text>
</svg>`
  }
};
