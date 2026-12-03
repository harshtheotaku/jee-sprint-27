// Chapter Vault Pro: High-ROI Worked JEE Main Examples, Extra Comparison Tables,
// and Strictly Monochrome SVG Concept Roadmaps (Light & Dark OLED compatible).
// Purely additive — zero duplication with SHORT_NOTES_COMPARE in short_notes_boost.js.

export const WORKED_EXAMPLES = {
  // =========================================================================
  // PHYSICS (16 Chapters: All 12 Tier-1 + 4 Major Tier-2)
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

  // =========================================================================
  // CHEMISTRY (16 Chapters: All 13 Tier-1 + 3 Major Tier-2)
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

  // =========================================================================
  // MATHEMATICS (16 Chapters: All 13 Tier-1 + 3 Major Tier-2)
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
  }
};


// ===========================================================================
// 6 STRICTLY MONOCHROME SVG CONCEPT ROADMAPS (Light & Dark OLED Compatible)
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
  }
};
