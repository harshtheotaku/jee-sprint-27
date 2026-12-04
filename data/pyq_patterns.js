// High-Frequency NTA JEE Main (2023–2026) PYQ Pattern Blueprints
// Lazy-loaded module covering all 63 chapters in SYLLABUS_DATA (3 blueprints per chapter = 189 total)
// Pure KaTeX math syntax only ($...$, \mathrm{...}, \text{...})

export const PYQ_PATTERNS = {
  // ==================== PHYSICS (22 Chapters) ====================
  'phy-units': [
    {
      pattern: 'Non-Standard Fundamental Quantities & EM Constant Dimensions',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Express mass/energy/force in terms of non-standard bases like $(F, V, T)$ or match $1/\\sqrt{\\mu_0\\varepsilon_0}$, $RC$, $L/R$, $E/B$',
      shortcut: 'Set $[X] = [A]^a[B]^b[C]^c$ and equate exponents of $M, L, T$; memorize $[1/\\sqrt{\\mu_0\\varepsilon_0}] = [E/B] = [LT^{-1}]$ and $[RC] = [L/R] = [\\sqrt{LC}] = [T]$.'
    },
    {
      pattern: 'Maximum Percentage Error in Power-Law & Lens/Resistance Formulae',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Percentage errors of measured quantities are given for $Z = A^a B^b / C^c$ or $1/f = 1/v + 1/u$',
      shortcut: 'Always add magnitudes: $\\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}$; for reciprocal sums use $\\frac{\\Delta f}{f^2} = \\frac{\\Delta v}{v^2} + \\frac{\\Delta u}{u^2}$.'
    },
    {
      pattern: 'Dimensionless Arguments of Exponential, Log & Trig Functions',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Equation contains $e^{-\\alpha t^2}$, $\\sin(\\omega t - kx)$, or van der Waals $(P + a/V^2)(V - b)$',
      shortcut: 'Every term added/subtracted shares identical dimensions, and arguments of $\\sin, \\cos, \\exp, \\ln$ are strictly $[M^0L^0T^0]$.'
    }
  ],

  'phy-kinematics': [
    {
      pattern: 'Area, Slope & Stopping Distance from Non-Standard Motion Graphs',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Given $v\\text{–}t$, $a\\text{–}t$, or $v\\text{–}x$ / $v^2\\text{–}x$ graph asking for displacement, distance, or instantaneous acceleration',
      shortcut: 'Distance sums $|\\text{area}|$ of $v\\text{–}t$ while displacement takes signed area; for $v\\text{–}x$ graphs use $a = v\\frac{dv}{dx}$ and stopping distance $s \\propto u^2$.'
    },
    {
      pattern: 'Projectile Range-Height Ratios & Complementary Launch Angles',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Two projectiles have equal range, or $R = nH$, or velocity becomes perpendicular to initial launch velocity',
      shortcut: 'Use $R = 4H\\cot\\theta$; complementary angles $(\\theta, 90^\\circ - \\theta)$ give equal $R$ with $H_1 H_2 = R^2/16$; $\\vec{v} \\perp \\vec{u}$ occurs at $t = \\frac{u}{g\\sin\\theta}$.'
    },
    {
      pattern: 'River-Boat Shortest Path vs Shortest Time & Rain-Man Vectors',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Swimmer crosses a river of width $d$ in minimum time or zero drift, or rain appears vertical when runner changes speed',
      shortcut: 'Minimum time $t_{\\min} = d/v_b$ gives drift $x = v_r t_{\\min}$; zero drift needs $\\sin\\theta = v_r/v_b$ ($v_b > v_r$) with $t = \\frac{d}{\\sqrt{v_b^2 - v_r^2}}$.'
    }
  ],

  'phy-nlm': [
    {
      pattern: 'Two-Block Stacked Friction Slipping Threshold',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Force $F$ pulls the upper or lower block on a smooth/rough surface; find $F_{\\max}$ for moving together or individual accelerations',
      shortcut: 'First find maximum acceleration $a_{\\max}$ of the block driven solely by friction; common motion holds up to $F_{\\max} = (m_1 + m_2)a_{\\max}$.'
    },
    {
      pattern: 'Variable Force Impulse ($F\\text{–}t$ Graph) & Oblique Wall Bounce',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Force given as $F(t)$ polynomial or triangular/trapezoidal $F\\text{–}t$ graph, or a ball rebounds at angle $\\theta$ to the normal',
      shortcut: 'Use $J = \\int F\\,dt = \\text{area} = m(v_f - v_i)$; for elastic rebound at angle $\\theta$ to normal, $|\\Delta \\vec{p}| = 2mv\\cos\\theta$ along the normal.'
    },
    {
      pattern: 'Rough Incline & Pulley-Block Acceleration with Friction',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Block slides up/down a rough incline ($t_{\\text{down}} = n t_{\\text{up}}$) or connected blocks accelerate over a pulley',
      shortcut: 'Compare $a_{\\text{up}} = g(\\sin\\theta + \\mu\\cos\\theta)$ and $a_{\\text{down}} = g(\\sin\\theta - \\mu\\cos\\theta)$ giving $\\mu = \\tan\\theta\\left(\\frac{n^2 - 1}{n^2 + 1}\\right)$; minimum pulling force on flat floor is $\\frac{\\mu mg}{\\sqrt{1 + \\mu^2}}$.'
    }
  ],

  'phy-wep': [
    {
      pattern: 'Work-Energy Theorem with Spring Compression & Friction Loss',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Block slides down a curved/inclined rough track and compresses a spring of stiffness $k$',
      shortcut: 'Write $W_{\\text{gravity}} + W_{\\text{friction}} + W_{\\text{spring}} = \\Delta K$ directly: $mgh - \\mu mg\\cos\\theta \\cdot L - \\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.'
    },
    {
      pattern: 'Constant Power Acceleration Scaling Laws',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'A machine delivers constant power $P$ to a body of mass $m$ starting from rest; find $v(t)$, $x(t)$, or $a(t)$',
      shortcut: 'From $\\frac{1}{2}mv^2 = Pt$, immediately use $v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$, $x \\propto t^{3/2}$, $a \\propto t^{-1/2}$, and $v^3 = \\frac{3Px}{m}$.'
    },
    {
      pattern: 'Vertical Circular Motion Critical Speeds & Tension Jump',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Bob tied to a string or massless rod completes a vertical circle or leaves contact on a smooth hemisphere',
      shortcut: 'String needs $v_{\\text{bottom}} = \\sqrt{5gR}$ ($v_{\\text{top}} = \\sqrt{gR}$) with $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$; light rod needs only $v_{\\text{bottom}} = \\sqrt{4gR}$; hemisphere detachment occurs at $\\cos\\theta = 2/3$.'
    }
  ],

  'phy-com': [
    {
      pattern: 'Cavity / Cut-Out Lamina COM via Negative Mass Superposition',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'A smaller circle, square, or sphere is scooped out from a uniform plate or solid sphere; find shift of COM',
      shortcut: 'Treat the cavity as negative mass proportional to area/volume: $x_{\\text{cm}} = \\frac{m_1 x_1 - m_2 x_2}{m_1 - m_2}$, shifting COM away from the cavity.'
    },
    {
      pattern: '1D & Oblique Inelastic Collision with Coefficient of Restitution $e$',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Two spheres collide head-on or a ball bounces repeatedly off a floor with restitution $e$',
      shortcut: 'For equal masses head-on, $v_1/v_2 = \\frac{1 - e}{1 + e}$; bouncing ball reaches $h_n = e^{2n}h_0$ and total path $S = h_0\\frac{1 + e^2}{1 - e^2}$.'
    },
    {
      pattern: 'Mid-Air Shell Explosion & Kinetic Energy Split',
      freqTag: 'Asked 6+ times (2023–26)',
      trigger: 'A projectile explodes at highest point or a stationary bomb splits into two/three fragments',
      shortcut: 'Internal forces preserve COM trajectory ($m_1 x_1 + m_2 x_2 = M R$); for a 2-piece rest explosion, $p_1 = p_2 \\implies K_1/K_2 = m_2/m_1$.'
    }
  ],

  'phy-rotation': [
    {
      pattern: 'Rolling Race & Pure Rolling Down an Incline ($\\beta = k^2/R^2$)',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Ring, disc, hollow sphere, or solid sphere rolls without slipping down an incline; compare $a$, $v$, $t$, or $\\mu_{\\min}$',
      shortcut: 'Use $\\beta = k^2/R^2$ (solid sphere $2/5$, disc $1/2$, hollow sphere $2/3$, ring $1$): $a = \\frac{g\\sin\\theta}{1+\\beta}$, $v = \\sqrt{\\frac{2gh}{1+\\beta}}$, $\\mu_{\\min} = \\frac{\\beta\\tan\\theta}{1+\\beta}$.'
    },
    {
      pattern: 'Moment of Inertia via Parallel/Perpendicular Axes & Cut-Outs',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Find $I$ of a system of rods, tangent spheres, or a disc/square with a circular hole about a shifted or diagonal axis',
      shortcut: 'Apply $I = I_{\\text{cm}} + Md^2$ and $I_z = I_x + I_y$ (laminae only); for cavities subtract $I_{\\text{cut}}$ shifted to the SAME target axis.'
    },
    {
      pattern: 'Angular Momentum Conservation in Disc Drops & Hinged Rod Impacts',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'A second disc drops coaxially onto a spinning disc, an insect walks radially, or a bullet hits a hinged rod',
      shortcut: 'With $\\tau_{\\text{ext}} = 0$, equate $I_1\\omega_1 = I_2\\omega_2$ (for bullet on hinged rod, $mvd = I_{\\text{hinge}}\\omega$); coaxial disc KE loss is $\\Delta K = \\frac{1}{2}\\frac{I_1 I_2}{I_1+I_2}(\\omega_1-\\omega_2)^2$.'
    }
  ],

  'phy-gravitation': [
    {
      pattern: 'Variation of $g$ with Altitude $h$ vs Depth $d$',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Weight drops to a fraction at height $h$ or depth $d$, or find $h$ where $g_h = g_d$',
      shortcut: 'Use exact $g_h = g\\left(\\frac{R}{R+h}\\right)^2$ when $h$ is comparable to $R$ (binomial $g(1 - 2h/R)$ ONLY for $h \\ll R$), and $g_d = g(1 - d/R)$ everywhere inside.'
    },
    {
      pattern: 'Escape Velocity, Launch Height & Satellite Energy Ratios',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Body projected at $k v_e$ ($k < 1$ or $k > 1$) or satellite shifted from orbit $r_1$ to $r_2$',
      shortcut: 'For $v = k v_e$ ($k < 1$), max height $h = \\frac{k^2 R}{1 - k^2}$; for circular orbits $K = -E = \\frac{GMm}{2r}$, $U = 2E$, and work to shift orbits is $\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$.'
    },
    {
      pattern: 'Kepler Third Law & Elliptical Orbit Perihelion-Aphelion Ratio',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Planet time period changes with semi-major axis, or speed/distance given at closest and farthest points',
      shortcut: 'Apply $T^2 \\propto a^3$ ($a = \\frac{r_{\\min}+r_{\\max}}{2}$); angular momentum conservation gives $v_p r_p = v_a r_a \\implies \\frac{v_p}{v_a} = \\frac{1+e}{1-e}$.'
    }
  ],

  'phy-solids-fluids': [
    {
      pattern: 'Young Modulus Wire Stretching, Self-Weight & Elastic Energy Density',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Two wires of same material/volume stretched by equal load, or rod elongates under its own weight',
      shortcut: 'Use $\\Delta L = \\frac{FL}{AY}$ (for fixed volume, $\\Delta L \\propto L^2 \\propto r^{-4}$); self-weight gives $\\Delta L = \\frac{\\rho g L^2}{2Y}$ and energy per unit volume is $u = \\frac{\\sigma^2}{2Y}$.'
    },
    {
      pattern: 'Coalescing Drops Surface Energy & Soap Bubble Excess Pressure',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: '$N$ identical droplets merge into one big drop (or vice versa), or two soap bubbles coalesce isothermally',
      shortcut: 'Radius scales as $R = N^{1/3}r$, releasing $\\Delta U = 4\\pi T(Nr^2 - R^2)$; excess pressure is $2T/R$ (drop) vs $4T/R$ (bubble); isothermal bubble merger in vacuum gives $R = \\sqrt{R_1^2 + R_2^2}$.'
    },
    {
      pattern: 'Stokes Terminal Velocity Scaling & Torricelli / Bernoulli Efflux',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Raindrops coalesce changing terminal speed, or liquid shoots from a small hole at depth $h$ in a tank',
      shortcut: 'Terminal speed $v_T = \\frac{2r^2(\\rho-\\sigma)g}{9\\eta} \\propto r^2$, so $N$ merged drops have $v_T\' = N^{2/3}v_T$; tank efflux $v = \\sqrt{2gh}$ with horizontal range $R = 2\\sqrt{h(H-h)}$.'
    }
  ],

  'phy-thermo': [
    {
      pattern: 'Polytropic, Isobaric, Adiabatic & Cyclic $P\\text{–}V$ Process Accounting',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Given a $P\\text{–}V$ or $V\\text{–}T$ cycle or $PV^x = \\text{const}$; find $\\Delta U$, $W$, $Q$, molar heat capacity $C$, or cycle efficiency',
      shortcut: 'Use $\\Delta U = nC_v\\Delta T$, $Q = \\Delta U + W$, and polytropic molar heat capacity $C = C_v + \\frac{R}{1-x}$; cycle efficiency is $\\eta = \\frac{\\text{Area}}{Q_{\\text{absorbed}}}$.'
    },
    {
      pattern: 'Gas Mixture $\\gamma_{\\text{mix}}$, Degrees of Freedom & KTG Speed Ratios',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Monoatomic and diatomic gases are mixed; find $\\gamma_{\\text{mix}}$, $U_{\\text{total}}$, or $v_{\\text{rms}}$ comparison across gases/temperatures',
      shortcut: 'Compute $C_{v,\\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}$ and $\\gamma_{\\text{mix}} = 1 + \\frac{R}{C_{v,\\text{mix}}}$; use $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ ($f = 3$ mono, $5$ dia, $6$ non-linear poly).'
    },
    {
      pattern: 'Stefan-Boltzmann Radiation, Wien Law & Composite Rod Conduction',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Two rods joined in series/parallel ask for junction temperature, or blackbody peak wavelength/power shifts with $T$',
      shortcut: 'Thermal resistance $R_{\\text{th}} = \\frac{L}{kA}$ solves junction $T$ like resistors; Wien law $\\lambda_m T = b$ and Stefan power $P = e\\sigma A T^4 \\propto R^2 T^4$.'
    }
  ],

  'phy-shm': [
    {
      pattern: 'Kinetic-Potential Energy Partition & Phasor Time Intervals',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Find displacement $x$ where $K = nU$, or time taken to move from $0 \\to A/2$ vs $A/2 \\to A$',
      shortcut: '$U/E = x^2/A^2$ so $K = U$ at $x = \\pm A/\\sqrt{2}$; map onto a phasor circle: $0 \\to A/2$ takes $T/12$ ($30^\\circ$) while $A/2 \\to A$ takes $T/6$ ($60^\\circ$).'
    },
    {
      pattern: 'Spring Cutting/Combinations & Pendulum Effective Gravity $g_{\\text{eff}}$',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Spring cut in ratio $m:n$ and reconnected, or simple pendulum placed in an accelerating lift, car, or electric field',
      shortcut: 'Cutting gives $k \\propto 1/l$; series $1/k_{\\text{eq}} = \\sum 1/k_i$, parallel $k_{\\text{eq}} = \\sum k_i$; pendulum uses $T = 2\\pi\\sqrt{L/g_{\\text{eff}}}$ with $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a} + \\frac{q\\vec{E}}{m}$.'
    },
    {
      pattern: 'Extracting $\\omega$, $T$ & $A$ from Two $(v, x)$ Data Pairs',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Particle in SHM has speeds $v_1, v_2$ at positions $x_1, x_2$ (or $v_{\\max}$ and $a_{\\max}$ are given)',
      shortcut: 'From $v^2 = \\omega^2(A^2 - x^2)$, eliminate $A$ directly: $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$ and $A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$; also $\\omega = a_{\\max}/v_{\\max}$.'
    }
  ],

  'phy-waves': [
    {
      pattern: 'Organ Pipe Harmonics & Resonance Tube End Correction',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Open and closed pipes resonate at matching overtones, or first two resonance lengths $l_1, l_2$ are given',
      shortcut: 'Open pipe has all harmonics $f_n = \\frac{nv}{2L}$, closed pipe has odd harmonics $f_n = \\frac{(2n-1)v}{4L}$; resonance tube gives $\\lambda = 2(l_2 - l_1)$ and end correction $e = \\frac{l_2 - 3l_1}{2}$.'
    },
    {
      pattern: 'Sonometer String Tension Shift & Tuning Fork Beat Logic',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Two forks produce $b$ beats/s and beats change upon waxing/filing, or wire tension changes by small percentage',
      shortcut: 'Waxing decreases $f$ and filing increases $f$; for vibrating string $f = \\frac{p}{2L}\\sqrt{\\frac{T}{\\mu}}$, small tension change gives $\\frac{\\Delta f}{f} \\approx \\frac{1}{2}\\frac{\\Delta T}{T}$.'
    },
    {
      pattern: 'Wave Equation Parameter Extraction (Travelling vs Standing)',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Given $y = A\\sin(\\omega t \\pm kx)$ or $y = 2A\\sin(kx)\\cos(\\omega t)$; find wave speed, direction, max particle speed, or node spacing',
      shortcut: 'Same sign of $\\omega t$ and $kx$ means $-x$ travel; $v_{\\text{wave}} = \\omega/k$, $v_{p,\\max} = A\\omega$, and adjacent node-to-node distance in standing wave is $\\lambda/2 = \\pi/k$.'
    }
  ],

  'phy-electrostatics': [
    {
      pattern: 'Gauss Law Flux Through Cube Faces, Corners & Concentric Shells',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Charge placed at center, face-center, edge, or corner of a cube/hemisphere, or concentric conducting shells earthed',
      shortcut: 'Use symmetry copies: corner charge shares 8 cubes ($\\Phi_{\\text{cube}} = q/8\\varepsilon_0$, each opposite face gets $q/24\\varepsilon_0$); inside any hollow conductor $E = 0$ and $V$ is constant.'
    },
    {
      pattern: 'Electric Dipole Field, Torque & Work of Rotation',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Short dipole in uniform field rotated from $\\theta_1$ to $\\theta_2$, or axial/equatorial field comparison',
      shortcut: 'Remember $E_{\\text{axial}} = 2E_{\\text{eq}} = \\frac{2kp}{r^3}$ (opposite directions); $W_{\\text{ext}} = U_f - U_i = pE(\\cos\\theta_1 - \\cos\\theta_2)$ with stable equilibrium at $\\theta = 0^\\circ$.'
    },
    {
      pattern: 'Charged Droplets Merging & Three-Charge Equilibrium Null Point',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: '$N$ identical charged drops merge into one big drop, or find where a third charge feels zero net force',
      shortcut: 'Merged drop ($R = N^{1/3}r$, $Q = Nq$) scales as $V\' = N^{2/3}V$, $E\' = N^{1/3}E$, $U\' = N^{5/3}U$; null point lies closer to smaller $|q|$ at $x = \\frac{d}{\\sqrt{|q_2/q_1|} \\pm 1}$ ($+$ like, $-$ unlike).'
    }
  ],

  'phy-capacitors': [
    {
      pattern: 'Battery Connected vs Battery Disconnected Dielectric Insertion',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Dielectric slab of constant $K$ is inserted (or plate spacing $d$ changed) with battery either kept attached or removed',
      shortcut: 'Connected ($V$ fixed): $C \\to KC$, $Q \\to KQ$, $U \\to KU$, $E$ unchanged. Disconnected ($Q$ fixed): $C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U \\to U/K$.'
    },
    {
      pattern: 'Partial & Multi-Dielectric Slabs (Series vs Parallel Split)',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Plate gap partially filled with slab of thickness $t$ or partitioned into regions with constants $K_1, K_2$',
      shortcut: 'Thickness split (series): $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$; area split (parallel): $C = \\frac{\\varepsilon_0}{d}(K_1 A_1 + K_2 A_2)$; metal slab uses $K = \\infty$.'
    },
    {
      pattern: 'Charge Sharing & Heat Dissipated Between Two Capacitors',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'A charged capacitor $C_1$ is disconnected and joined across an uncharged or oppositely charged capacitor $C_2$',
      shortcut: 'Common voltage $V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}$ and energy lost as heat is $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2$ (same-sign terminals use $+$ in $V_c$, $-$ in $\\Delta H$).'
    }
  ],

  'phy-current': [
    {
      pattern: 'Meter Bridge & Null-Point Resistance Shift',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Shunting a resistance in parallel, swapping gaps, or heating one arm shifts balance length $l_1 \\to l_2$',
      shortcut: 'Apply $\\frac{R_1}{R_2} = \\frac{l}{100 - l}$ before and after; fractional error $\\Delta R/R$ is minimum at $l = 50\\text{ cm}$, and equal $R$ swap mirrors $l \\to 100 - l$.'
    },
    {
      pattern: 'Wire Stretching Scaling ($R \\propto L^2$) & Equivalent Ladder/Bridge Circuits',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Wire is stretched by $x\\%$ (or melted to new radius), or symmetric resistor network has a balanced Wheatstone bridge',
      shortcut: 'At constant volume $R \\propto L^2 \\propto A^{-2} \\propto r^{-4}$ (for small stretch, $\\%\\Delta R \\approx 2\\%\\Delta L$; for large $n$-fold stretch, $R\' = n^2 R$); check $R_1 R_4 = R_2 R_3$ to drop middle arm.'
    },
    {
      pattern: 'Galvanometer to Ammeter/Voltmeter Conversion & Parallel Cells',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Convert galvanometer $(G, I_g)$ into ammeter of range $I$ or voltmeter of range $V$, or combine unequal cells in parallel',
      shortcut: 'Ammeter shunt $S = \\frac{I_g G}{I - I_g}$ (parallel); voltmeter multiplier $R = \\frac{V}{I_g} - G$ (series); parallel cells obey $E_{\\text{eq}} = \\frac{\\sum E_i/r_i}{\\sum 1/r_i}$ with $1/r_{\\text{eq}} = \\sum 1/r_i$.'
    }
  ],

  'phy-magnetism': [
    {
      pattern: 'Biot-Savart Field of Circular Arcs, Bent Wires & Coaxial Loops',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Composite wire made of straight segments + circular arc, or field ratio between center and axis of a coil',
      shortcut: 'Add vectors segment-wise: arc $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$, semi-infinite wire $\\frac{\\mu_0 I}{4\\pi d}$, loop axis $B = \\frac{\\mu_0 I R^2}{2(R^2+x^2)^{3/2}}$; wires aimed at the point contribute zero.'
    },
    {
      pattern: 'Charged Particle Circular/Helical Radius Ratios ($p, d, \\alpha$)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Proton, deuteron, and $\\alpha$-particle enter uniform $B$ with same $v$, $p$, $K$, or accelerating potential $V$',
      shortcut: 'Use $R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}$ and $T = \\frac{2\\pi m}{qB}$ (independent of $v$); helical pitch is $p = v\\cos\\theta \\cdot T$.'
    },
    {
      pattern: 'Force Between Parallel Wires & Moving-Coil / Magnetic Dipole Torque',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Force on a rectangular current loop near a long wire, or torque/oscillation period of a magnet/coil in field $B$',
      shortcut: 'Parallel currents attract with $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$; loop dipole moment $M = NIA$, $\\tau = MB\\sin\\theta$, and oscillation period $T = 2\\pi\\sqrt{\\frac{I}{MB}}$.'
    }
  ],

  'phy-emi': [
    {
      pattern: 'Motional EMF in Rotating Rod & Sliding Rail Terminal Speed',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Conducting rod rotates about one end in uniform $B$, or slides down frictionless rails closing a resistor $R$',
      shortcut: 'Rotating rod gives $\\varepsilon = \\frac{1}{2}B\\omega L^2$ (independent of spoke count in parallel); sliding rail reaches $v_T = \\frac{mgR\\sin\\theta}{B^2 L^2}$ and total induced charge $q = \\frac{\\Delta\\Phi}{R}$ is time-independent.'
    },
    {
      pattern: 'LR Circuit Growth/Decay & Steady-State Inductor Switching',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Switch closes or opens in an $LR$ resistor network; find current at $t = 0^+$, $t \\to \\infty$, or after $t = n\\tau$',
      shortcut: 'At $t = 0^+$, an uncharged inductor acts as an OPEN circuit; at $t \\to \\infty$, it acts as a SHORT circuit; growth follows $I = I_0(1 - e^{-t/\\tau})$ with $\\tau = L/R_{\\text{eq}}$.'
    },
    {
      pattern: 'Mutual Inductance of Concentric Coils & Transformer Losses',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Small loop placed at center of a large loop/solenoid, or step-down transformer with given efficiency $\\eta$',
      shortcut: 'Find flux through the smaller coil due to current in the larger one: $M = \\frac{\\mu_0 \\pi r^2}{2R}$ (coplanar loops); transformer obeys $\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$ and $I_p = \\frac{V_s I_s}{\\eta V_p}$.'
    }
  ],

  'phy-ac': [
    {
      pattern: 'Series LCR Impedance, Resonance & Power Factor',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Given $R, L, C$ and AC source $V = V_0\\sin(\\omega t)$; find $Z$, $\\cos\\phi$, $P_{\\text{avg}}$, or resonant frequency/Q-factor',
      shortcut: 'Use $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\cos\\phi = R/Z$, $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi$; at resonance $\\omega_0 = 1/\\sqrt{LC}$, $V_L = V_C$ cancel, $Z = R$, and $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.'
    },
    {
      pattern: 'RMS Value of Composite / Shifted AC Waveforms',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Current given as $I = I_0 + I_1\\sin\\omega t + I_2\\cos\\omega t$ or piecewise DC/AC over a cycle',
      shortcut: 'Orthogonal harmonics add in quadrature: $I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2 + I_2^2}{2}}$; never forget to convert peak $V_0$ to $V_{\\text{rms}} = V_0/\\sqrt{2}$ in power formulas.'
    },
    {
      pattern: 'EM Wave Field Vector Matching, Intensity & Radiation Pressure',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Given $\\vec{E}(x,t)$, find $\\vec{B}(x,t)$ (with exact unit vector), wave speed in medium, or force on a reflecting/absorbing surface',
      shortcut: 'Enforce $\\hat{E} \\times \\hat{B} = \\hat{c}$ and $E_0/B_0 = c/\\sqrt{\\mu_r\\varepsilon_r}$; intensity $I = \\frac{1}{2}\\varepsilon_0 E_0^2 c$ gives radiation force $F = IA/c$ (absorbing) or $2IA/c$ (perfectly reflecting).'
    }
  ],

  'phy-ray-optics': [
    {
      pattern: 'Lens Maker Immersion Shift & Silvered Lens Equivalent Focal Length',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Convex/plano-convex lens dipped in liquid of index $\\mu_m$, cut in half, or silvered on one surface',
      shortcut: 'Use $\\frac{1}{f} = \\left(\\frac{\\mu_g}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ (if $\\mu_m > \\mu_g$, converging turns diverging); silvered lens acts as a mirror with $\\frac{1}{F_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}$ (keeping focal signs).'
    },
    {
      pattern: 'Prism Minimum Deviation & Critical Angle TIR Boundary',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Ray passes symmetrically through prism (or grazes second face), or point light source sits under a water surface',
      shortcut: 'At minimum deviation $r = A/2$ and $\\mu = \\frac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}$; no ray emerges if $A > 2C$ ($\\sin C = 1/\\mu$); underwater bright circle has radius $R = \\frac{h}{\\sqrt{\\mu^2 - 1}}$.'
    },
    {
      pattern: 'Compound Microscope & Astronomical Telescope Tube Length',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Given $f_o, f_e$, and tube length $L$ for normal adjustment (relaxed eye) or image at least distance $D = 25\\text{ cm}$',
      shortcut: 'Telescope relaxed: $L = f_o + f_e$ and $m = f_o/f_e$; microscope relaxed: $m = \\frac{v_o}{u_o}\\frac{D}{f_e}$ with $L = v_o + f_e$ (add $+1$ inside $D/f_e$ for near-point viewing).'
    }
  ],

  'phy-wave-optics': [
    {
      pattern: 'YDSE Fringe Width, Thin Slab Shift & Max/Min Intensity Ratio',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Thin film of thickness $t$ placed in front of one slit, setup dipped in liquid, or slit width/intensity ratio given',
      shortcut: 'Fringe width $\\beta = \\frac{\\lambda D}{d}$ scales as $\\beta/\\mu$ in liquid; slab shifts fringes by $\\Delta y = (\\mu - 1)t\\frac{D}{d} = \\frac{(\\mu-1)t}{\\lambda}\\beta$; $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$.'
    },
    {
      pattern: 'Single-Slit Diffraction Central Maximum & Missing YDSE Orders',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Find angular/linear width of central diffraction peak, or count YDSE bright fringes inside the central diffraction envelope',
      shortcut: 'Diffraction minima occur at $a\\sin\\theta = n\\lambda$, so central max linear width is $W = \\frac{2\\lambda D}{a}$; number of YDSE maxima inside central diffraction peak is $2\\lfloor d/a \\rfloor - 1$ (if $d/a$ is integer).'
    },
    {
      pattern: 'Malus Law Polarizer Stack & Brewster Angle',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Unpolarized light of intensity $I_0$ passes through 2 or 3 polaroids rotated at angles $\\theta_1, \\theta_2$, or reflected ray is completely polarized',
      shortcut: 'First polaroid ALWAYS halves unpolarized light to $I_0/2$, then each subsequent sheet multiplies by $\\cos^2\\theta$; at Brewster angle $\\tan i_p = \\mu$ and $i_p + r = 90^\\circ$.'
    }
  ],

  'phy-modern': [
    {
      pattern: 'Photoelectric Stopping Potential & De Broglie Wavelength Scaling',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Light of two wavelengths $\\lambda_1, \\lambda_2$ gives stopping potentials $V_1, V_2$, or compare $\\lambda_{\\text{dB}}$ of $e^-, p, \\alpha$ at equal $V$ or $K$',
      shortcut: 'Use $eV_0 = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{\\lambda(\\text{nm})} - \\phi_0$ (difference kills $\\phi_0$!); de Broglie $\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$ ($\\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$ for electrons).'
    },
    {
      pattern: 'Bohr Hydrogenic Transitions, Spectral Series & Scaling Laws',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Compare radius, speed, energy, or shortest/longest wavelength in Lyman/Balmer series for $\\mathrm{H, He^+, Li^{2+}}$',
      shortcut: 'Scale $r_n \\propto n^2/Z$, $v_n \\propto Z/n$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$; series limit is $n_2 = \\infty$, first line is $n_2 = n_1 + 1$; max distinct lines from level $n$ is $\\frac{n(n-1)}{2}$.'
    },
    {
      pattern: 'Nuclear Binding Energy Q-Value & Radius/Density Scaling',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Fission/fusion reaction with given binding energy per nucleon (BE/A), or compare nuclear radii/densities of two mass numbers $A_1, A_2$',
      shortcut: 'Compute $Q = \\sum (A \\cdot \\text{BE/A})_{\\text{products}} - \\sum (A \\cdot \\text{BE/A})_{\\text{reactants}}$ (or $\\Delta m \\times 931.5\\text{ MeV}$); radius $R = R_0 A^{1/3}$ while nuclear density is constant (independent of $A$).'
    }
  ],

  'phy-semiconductors': [
    {
      pattern: 'Logic Gate Circuit Simplification & Truth-Table Recognition',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Multi-stage NAND/NOR/AND/OR gate diagram or input waveform $A(t), B(t)$ asking for equivalent single gate',
      shortcut: 'Test all 4 pairs $(0,0), (0,1), (1,0), (1,1)$ in 15 seconds — faster and less error-prone than algebra; apply De Morgan $\\overline{A+B} = \\bar{A}\\cdot\\bar{B}$ to verify.'
    },
    {
      pattern: 'Zener Diode Voltage Regulator Currents ($I_s, I_L, I_Z$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Zener of breakdown $V_Z$ wired across load $R_L$ with series resistor $R_s$ and input $V_{\\text{in}}$; find $I_Z$ or max power',
      shortcut: 'First verify open-circuit divider voltage $V_{\\text{in}}\\frac{R_L}{R_s+R_L} > V_Z$; if yes, $I_s = \\frac{V_{\\text{in}}-V_Z}{R_s}$, $I_L = \\frac{V_Z}{R_L}$, and $I_Z = I_s - I_L$.'
    },
    {
      pattern: 'Forward vs Reverse Biased Diode Networks & Rectifier Ripple',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Resistor network with 1–3 ideal/silicon ($0.7\\text{ V}$) diodes asking for battery current or output voltage',
      shortcut: 'Replace reverse-biased branches with OPEN circuits and forward-biased diodes with shorts (or opposing $0.7\\text{ V}$ battery); output ripple frequency is $f$ (half-wave) and $2f$ (full-wave).'
    }
  ],

  'phy-experimental': [
    {
      pattern: 'Vernier Callipers & Screw Gauge Least Count + Zero Error',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: '$n$ VSD equals $(n-1)$ MSD (or pitch and CSD given) with positive/negative zero error; find true reading',
      shortcut: 'Compute $\\text{LC}_{\\text{VC}} = 1\\text{ MSD} - 1\\text{ VSD}$ and $\\text{LC}_{\\text{SG}} = \\frac{\\text{Pitch}}{\\text{CSD}}$; always subtract signed zero error: $\\text{True} = \\text{MSR} + (\\text{CR} \\times \\text{LC}) - (\\pm \\text{ZE})$.'
    },
    {
      pattern: 'Searle Young Modulus Wire & Simple Pendulum $g$ Error Analysis',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Experimental data for wire diameter $d$, extension $l$, or $n$ pendulum oscillations timed with stopwatch least count $\\Delta t$',
      shortcut: 'For $Y = \\frac{4MgL}{\\pi d^2 l}$, diameter error doubles ($2\\frac{\\Delta d}{d}$); for $g = \\frac{4\\pi^2 L}{T^2}$ with $T = t/n$, $\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$ (note $n$ cancels!).'
    },
    {
      pattern: 'Optical Bench ($u\\text{–}v$) Index Correction & Resonance Column Sound Speed',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Parallax needle readings on optical bench with index error, or air column resonance lengths $l_1, l_2$ for tuning fork $f$',
      shortcut: 'Apply true distance $= \\text{observed} + \\text{index correction}$ before $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$; in resonance column use $v = 2f(l_2 - l_1)$ to cancel end correction cleanly.'
    }
  ],

  // ==================== CHEMISTRY (20 Chapters) ====================
  'chem-mole': [
    {
      pattern: 'Limiting Reagent, Percentage Purity & Yield Stoichiometry',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Two reactant masses/volumes given for a reaction with impure sample or $< 100\\%$ yield; find product mass or leftover reactant',
      shortcut: 'Divide each reactant\'s moles by its stoichiometric coefficient — the smallest value is the LR; apply $\\text{actual product} = \\text{theoretical} \\times \\frac{\\%\\text{ yield}}{100}$.'
    },
    {
      pattern: 'Molarity ($M$), Molality ($m$) & Density ($d$) Interconversions',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Given $\\%\\text{ w/w}$ and density $d$ (or $M$ and $d$), convert directly to molality $m$ or mole fraction $x$',
      shortcut: 'Use $M = \\frac{10 \\cdot (\\%\\text{ w/w}) \\cdot d}{M_2}$ and $m = \\frac{1000 M}{1000 d - M \\cdot M_2}$ (with $d$ in $\\text{g mL}^{-1}$ and solute molar mass $M_2$ in $\\text{g mol}^{-1}$).'
    },
    {
      pattern: 'Combustion Analysis & Hydrocarbon Empirical Formula',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Organic compound burned in excess $\\mathrm{O_2}$ produces given masses of $\\mathrm{CO_2}$ and $\\mathrm{H_2O}$',
      shortcut: 'Extract elemental masses immediately: $m_{\\mathrm{C}} = \\frac{12}{44} m_{\\mathrm{CO_2}}$, $m_{\\mathrm{H}} = \\frac{2}{18} m_{\\mathrm{H_2O}}$, $m_{\\mathrm{O}} = m_{\\text{sample}} - m_{\\mathrm{C}} - m_{\\mathrm{H}}$, then divide by atomic masses.'
    }
  ],

  'chem-atomic': [
    {
      pattern: 'Quantum Numbers, Radial/Angular Nodes & $\\psi(r)$ Plot Matching',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Identify valid $(n, l, m_l, m_s)$ sets, count nodes of $3p/4d/3s$, or match radial probability $4\\pi r^2 \\psi^2$ graphs',
      shortcut: 'Radial nodes $= n - l - 1$, angular nodes $= l$, total nodes $= n - 1$; $s$-orbitals have non-zero $\\psi(0)$ at nucleus while $p, d, f$ start at zero.'
    },
    {
      pattern: 'Bohr Hydrogenic Spectra, Rydberg Lines & Ionization Energy',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Wavelength ratio between Balmer/Lyman transitions in $\\mathrm{H, He^+, Li^{2+}}$ or electron de-excitation photon count',
      shortcut: 'Apply $\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ (Lyman $n_1=1$, Balmer $n_1=2$, Paschen $n_1=3$) and $\\text{IE} = 13.6 Z^2\\text{ eV}$.'
    },
    {
      pattern: 'Heisenberg Uncertainty & De Broglie Electron Wavelength',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Given $\\Delta x = \\Delta p$ (or $\\Delta x$ equal to Bohr radius / de Broglie $\\lambda$), find minimum $\\Delta v$',
      shortcut: 'Plug directly into $\\Delta x \\cdot m\\Delta v \\ge \\frac{h}{4\\pi}$; if $\\Delta x = \\Delta p$, then $\\Delta v = \\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}$.'
    }
  ],

  'chem-thermo': [
    {
      pattern: '$\\Delta H$ vs $\\Delta U$, Hess Law & Bond Enthalpy Accounting',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Given $\\Delta_c H$ or bond energies, calculate $\\Delta_r H$ or convert $\\Delta U \\leftrightarrow \\Delta H$ at temperature $T$',
      shortcut: 'Use $\\Delta H = \\Delta U + \\Delta n_g RT$ (count ONLY gaseous moles!); remember $\\Delta_r H = \\sum \\text{BE}_{\\text{react}} - \\sum \\text{BE}_{\\text{prod}}$ (opposite order to $\\Delta_f H$!).'
    },
    {
      pattern: 'Reversible vs Irreversible Isothermal & Adiabatic Expansion Work',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Ideal gas expands against constant $P_{\\text{ext}}$ vs reversibly from $V_1 \\to V_2$ (or $P_1 \\to P_2$); find $W, q, \\Delta U, \\Delta S$',
      shortcut: 'Isothermal: $W_{\\text{rev}} = -2.303 nRT\\log(V_2/V_1)$ vs $W_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$ with $\\Delta U = 0$; adiabatic: $q = 0$ and $\\Delta U = W = nC_v(T_2 - T_1)$.'
    },
    {
      pattern: 'Gibbs Spontaneity Signs, Crossover $T$ & $\\Delta G^\\circ = -RT\\ln K$',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Given $\\Delta H^\\circ$ (in $\\text{kJ}$) and $\\Delta S^\\circ$ (in $\\text{J K}^{-1}$), find temperature for spontaneity or equilibrium constant $K$',
      shortcut: 'Convert $\\Delta H$ to Joules BEFORE computing $T = \\Delta H / \\Delta S$! Remember $\\Delta G^\\circ = -2.303 RT\\log K$; if $\\Delta H > 0, \\Delta S > 0$, reaction is spontaneous only above $T$.'
    }
  ],

  'chem-equilibrium': [
    {
      pattern: '$K_p\\text{–}K_c$ Relation & Degree of Dissociation $\\alpha$',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Gas dissociation like $\\mathrm{PCl_5 \\rightleftharpoons PCl_3 + Cl_2}$ or $\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}$ with total pressure $P$ and $\\alpha$',
      shortcut: 'Use $K_p = K_c(RT)^{\\Delta n_g}$; for $1 \\to 2$ dissociation $K_p = \\frac{\\alpha^2 P}{1-\\alpha^2}$ (and $\\frac{4\\alpha^2 P}{1-\\alpha^2}$ for $\\mathrm{A \\rightleftharpoons 2B}$); vapor density gives $\\alpha = \\frac{D - d}{(n-1)d}$.'
    },
    {
      pattern: 'Buffer Solution pH & Weak-Salt Hydrolysis Formulae',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Weak acid + strong base partial neutralization, or pH of $\\mathrm{CH_3COONa}$, $\\mathrm{NH_4Cl}$, or $\\mathrm{CH_3COONH_4}$',
      shortcut: 'After neutralizing excess acid/base, apply $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$; for weak-acid/weak-base salt $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$ (concentration-independent!).'
    },
    {
      pattern: 'Solubility Product $K_{\\text{sp}}$ & Common-Ion Suppression',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Find molar solubility $s$ of $\\mathrm{Ag_2CrO_4, Ca_3(PO_4)_2}$ in pure water vs in $0.1\\text{ M}$ common-ion solution',
      shortcut: 'In water, $\\mathrm{A_xB_y}$ gives $K_{\\text{sp}} = x^x y^y s^{x+y}$; in $c\\text{ M}$ common ion of $\\mathrm{B}$, neglect $ys \\ll c$ so $K_{\\text{sp}} \\approx (xs)^x c^y$ solves $s$ instantly.'
    }
  ],

  'chem-solutions': [
    {
      pattern: 'Colligative Properties ($\\Delta T_f, \\Delta T_b, \\pi$) with van \'t Hoff Factor $i$',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Electrolyte dissociation or benzoic/acetic acid dimerization in benzene changes freezing point or osmotic pressure',
      shortcut: 'Always include $i$: $\\Delta T_f = i K_f m$, $\\pi = iCRT$; dissociation $i = 1 + (n-1)\\alpha$, association $i = 1 - \\left(1 - \\frac{1}{n}\\right)\\alpha$; watch isotonic equality $i_1 C_1 = i_2 C_2$.'
    },
    {
      pattern: 'Raoult Law Binary Liquid & Vapor-Phase Mole Fraction ($y_A$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Ideal mixture of liquids $A, B$ with $P_A^\\circ, P_B^\\circ$ asks for total vapor pressure or vapor composition $y_A$',
      shortcut: 'Use $P_T = P_A^\\circ x_A + P_B^\\circ(1 - x_A)$ and Dalton law $y_A = \\frac{P_A^\\circ x_A}{P_T}$; when given $y_A$ directly, invert via $\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$.'
    },
    {
      pattern: 'Henry Law Solubility & Non-Ideal Azeotrope Identification',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Compare gas solubilities from $K_H$ table, or match $\\text{ethanol + water}$ / $\\text{chloroform + acetone}$ to azeotrope type',
      shortcut: 'In $p = K_H x$, higher $K_H$ means LOWER solubility (and $K_H$ increases with $T$); positive deviation ($\\Delta H_{\\text{mix}} > 0$) gives min-boiling azeotrope, negative ($\\Delta H_{\\text{mix}} < 0$) gives max-boiling.'
    }
  ],

  'chem-electro': [
    {
      pattern: 'Nernst Equation, $E^\\circ\\text{–}K_c$ Link & Combining Half-Cells',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Find cell EMF at non-standard concentrations, equilibrium constant $K_c$, or $E^\\circ(\\mathrm{Cu^{2+}/Cu^+})$ from two other $E^\\circ$ values',
      shortcut: 'Apply $E = E^\\circ - \\frac{0.0591}{n}\\log Q$ ($298\\text{ K}$) and $\\log K_c = \\frac{n E^\\circ}{0.0591}$; NEVER add $E^\\circ$ directly — add $\\Delta G^\\circ$ via $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$.'
    },
    {
      pattern: 'Kohlrausch Law & Molar Conductivity ($\\kappa \\to \\Lambda_m \\to K_a$)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Given cell constant/resistance or $\\Lambda_m^\\circ$ of 3 strong electrolytes; find $\\Lambda_m^\\circ$, $\\alpha$, and $K_a$ of a weak acid',
      shortcut: 'Compute $\\kappa = \\frac{G^*}{R}$, $\\Lambda_m = \\frac{1000\\kappa}{M}$, $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$, and $K_a = \\frac{C\\alpha^2}{1-\\alpha}$; eliminate spectator ions algebraically from strong electrolyte $\\Lambda_m^\\circ$ values.'
    },
    {
      pattern: 'Faraday Electrolysis & $\\mathrm{KMnO_4}$ / Redox $n$-Factor Medium Switch',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Charge in Faradays/coulombs deposits metal or $\\mathrm{KMnO_4}$ titrates oxalate/$\mathrm{Fe^{2+}}$/$\mathrm{I^-}$ in acidic vs neutral medium',
      shortcut: 'Use $w = \\frac{M}{n} \\cdot \\frac{It}{96500}$; for redox equivalence ($N_1 V_1 = N_2 V_2$), memorize $\\mathrm{MnO_4^-}$ $n$-factor = $5$ (acidic), $3$ (neutral/faintly alkaline), $1$ (strongly alkaline).'
    }
  ],

  'chem-kinetics': [
    {
      pattern: 'First-Order Completion Ratios & Half-Life Shortcuts',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'First-order reaction is $x\\%$ complete in time $t_1$; find time for $y\\%$ completion or $t_{1/2}$',
      shortcut: 'Use $k = \\frac{2.303}{t}\\log\\frac{100}{100-x}$ and golden ratios: $t_{75\\%} = 2t_{50\\%}$, $t_{87.5\\%} = 3t_{50\\%}$, $t_{99\\%} = 2t_{90\\%}$, $t_{99.9\\%} = 10t_{50\\%}$.'
    },
    {
      pattern: 'Gas-Phase First-Order Kinetics Using Total Pressure ($P_0, P_t$)',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Gaseous decomposition $\\mathrm{A(g) \\to B(g) + C(g)}$ gives initial pressure $P_0$ and total pressure $P_t$ at time $t$',
      shortcut: 'For $1 \\to 2$ gas moles, $P_A = 2P_0 - P_t$ so $k = \\frac{2.303}{t}\\log\\frac{P_0}{2P_0 - P_t}$; for $1 \\to n$ moles use $P_A = P_0 - \\frac{P_t - P_0}{n - 1}$.'
    },
    {
      pattern: 'Arrhenius Activation Energy & $\\ln k$ vs $1/T$ Graph Slope',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Rate constant doubles/quadruples between $T_1$ and $T_2$, or slope of $\\ln k$ vs $1/T$ (or $\\log k$ vs $1/T$) is given',
      shortcut: 'Apply $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$; slope of $\\ln k$ vs $1/T$ is $-E_a/R$, while slope of $\\log k$ vs $1/T$ is $-E_a/(2.303 R)$.'
    }
  ],

  'chem-periodic': [
    {
      pattern: 'Ionization Enthalpy ($\\text{IE}$) & Electron Gain Enthalpy ($\\text{EGE}$) Exceptions',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Arrange Period 2/3 elements by $\\text{IE}_1$, $\\text{IE}_2$, or magnitude of $\\Delta_{\\text{eg}}H$',
      shortcut: 'Memorize flips: $\\text{IE}_1$ has $\\mathrm{Be > B}$ ($2s^2$) and $\\mathrm{N > O}$ ($2p^3$); $\\text{IE}_2$ flips to $\\mathrm{O > N}$ and $\\mathrm{B > Be}$; $|\\Delta_{\\text{eg}}H|$ has $\\mathrm{Cl > F}$ and $\\mathrm{S > O}$ (compact $2p$ repulsion).'
    },
    {
      pattern: 'Isoelectronic Ionic Radii & Amphoteric/Neutral Oxide Matching',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Order radii of $\\mathrm{N^{3-}, O^{2-}, F^-, Na^+, Mg^{2+}, Al^{3+}}$ or classify oxides as acidic, basic, amphoteric, or neutral',
      shortcut: 'For isoelectronic ions, radius strictly decreases as $Z$ increases ($\\mathrm{N^{3-} > \\dots > Al^{3+}}$); amphoteric set: $\\mathrm{BeO, Al_2O_3, ZnO, SnO_2, PbO_2, Cr_2O_3, V_2O_5}$; neutral set: $\\mathrm{CO, NO, N_2O}$.'
    },
    {
      pattern: 'Superheavy Element ($Z > 100$) IUPAC Nomenclature & Group/Block',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Given atomic number $Z = 104\\text{–}120$, identify official IUPAC symbol, name, group, or outer configuration',
      shortcut: 'Use digit roots ($0=\\text{nil}, 1=\\text{un}, 2=\\text{bi}, 3=\\text{tri}, 4=\\text{quad}, 5=\\text{pent}, 6=\\text{hex}, 7=\\text{sept}, 8=\\text{oct}, 9=\\text{enn}$); for $Z = 104\\text{–}118$, Group Number = last two digits!'
    }
  ],

  'chem-bonding': [
    {
      pattern: 'VSEPR Hybridization, Lone-Pair Count & Exact Geometry',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Match shapes or count lone pairs on central atom in $\\mathrm{XeF_4, XeOF_4, ClF_3, SF_4, BrF_5, I_3^-}$',
      shortcut: 'Use steric number $\\text{SN} = \\frac{1}{2}(V + M - C + A)$; NTA staples: $\\mathrm{SF_4}$ (see-saw, 1 LP), $\\mathrm{ClF_3}$ (bent T, 2 LP), $\\mathrm{XeF_4}$ (sq. planar, 2 LP), $\\mathrm{XeOF_4}$ (sq. pyramidal, 1 LP), $\\mathrm{I_3^-}$ (linear, 3 LP).'
    },
    {
      pattern: 'MOT Bond Order, Bond Length & Paramagnetism of Diatomics',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Order bond length/strength or identify paramagnetic species among $\\mathrm{O_2, O_2^+, O_2^-, O_2^{2-}, N_2, N_2^+, B_2, C_2}$',
      shortcut: '14 $e^-$ gives $\\text{BO} = 3.0$, dropping by $0.5$ per $e^-$ away ($15\\to 2.5, 16\\to 2.0, 17\\to 1.5, 18\\to 1.0$); $\\mathrm{B_2}$ and $\\mathrm{O_2}$ are paramagnetic, $\\mathrm{C_2}$ is diamagnetic with two $\\pi$-bonds only.'
    },
    {
      pattern: 'Dipole Moment ($\\mu = 0$ vs $\\mu > 0$) & Hydrogen Bonding Anomalies',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Count polar/non-polar molecules in a list, compare $\\mathrm{NH_3}$ vs $\\mathrm{NF_3}$, or compare boiling points of nitrophenols',
      shortcut: 'Symmetric zero-LP molecules ($\\mathrm{BF_3, CCl_4, PCl_5, SF_6}$) plus linear $\\mathrm{XeF_2}$ and sq. planar $\\mathrm{XeF_4}$ have $\\mu = 0$; $\\mathrm{NH_3 > NF_3}$ (dipoles reinforce vs oppose); intramolecular H-bond makes $o$-nitrophenol steam-volatile.'
    }
  ],

  'chem-pblock': [
    {
      pattern: 'Inert Pair Effect & Group 13–15 Oxidation State Stability',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Compare stability of $+1/+3$ in Group 13, $+2/+4$ in Group 14, or oxidizing/reducing power of $\\mathrm{Tl^{3+}, PbO_2, SnCl_2, Bi^{5+}}$',
      shortcut: 'Down the group, lower oxidation state ($n-2$) dominates: $\\mathrm{Tl^+ > Tl^{3+}}$, $\\mathrm{Pb^{2+} > Pb^{4+}}$, $\\mathrm{Bi^{3+} > Bi^{5+}}$; thus $\\mathrm{PbO_2, Tl^{3+}, Bi^{5+}}$ are strong oxidants while $\\mathrm{Sn^{2+}}$ is a reductant.'
    },
    {
      pattern: 'Group 13–18 Anomalous Trends (Ga Radius, $\\mathrm{BX_3}$ Acidity & Hydrides)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Order atomic radius in Group 13, Lewis acidity of boron trihalides, or boiling point/thermal stability of Group 15–17 hydrides',
      shortcut: 'Radius anomaly: $\\mathrm{B < Ga < Al < In < Tl}$ (poor $3d$ shielding); Lewis acidity $\\mathrm{BF_3 < BCl_3 < BBr_3 < BI_3}$ ($2p\\pi\\text{–}2p\\pi$ backbonding strongest in $\\mathrm{BF_3}$); hydride B.P. jumps at $\\mathrm{NH_3, H_2O, HF}$ via H-bonding.'
    },
    {
      pattern: 'Oxoacids of Phosphorus, Sulfur & Halogens (Basicity & Linkage)',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Count $\\text{P-H}$, $\\text{P-OH}$, $\\text{S-O-S}$, or peroxide $\\text{O-O}$ bonds in $\\mathrm{H_3PO_2, H_3PO_3, H_2S_2O_7, H_2S_2O_8}$ or order $\\mathrm{HClO_n}$ acidity',
      shortcut: 'Basicity equals $\\text{-OH}$ count: $\\mathrm{H_3PO_2}$ (1), $\\mathrm{H_3PO_3}$ (2), $\\mathrm{H_3PO_4}$ (3); Marshall\'s acid $\\mathrm{H_2S_2O_8}$ has one $\\text{-O-O-}$ bond; acidity rises with oxidation state: $\\mathrm{HClO_4 > HClO_3 > HClO_2 > HClO}$.'
    }
  ],

  'chem-dfblock': [
    {
      pattern: 'Spin-Only Magnetic Moment ($\\mu = \\sqrt{n(n+2)}$) & Colored vs Colorless Ions',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Calculate $\\mu$ in BM for $3d$ ions ($\\mathrm{Cr^{3+}, Mn^{2+}, Fe^{3+}, Ni^{2+}}$) or pick colorless ions from a set',
      shortcut: 'Always remove $4s$ electrons FIRST before $3d$; unpaired count $n = 1..5$ maps to $\\mu \\approx 1.73, 2.83, 3.87, 4.90, 5.92\\text{ BM}$; $d^0$ ($\\mathrm{Sc^{3+}, Ti^{4+}}$) and $d^{10}$ ($\\mathrm{Cu^+, Zn^{2+}}$) are colorless.'
    },
    {
      pattern: '$\\mathrm{KMnO_4}$ & $\\mathrm{K_2Cr_2O_7}$ Redox Products & Chromate-Dichromate pH Shift',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Reaction of $\\mathrm{MnO_4^-}$ with $\\mathrm{I^-, S_2O_3^{2-}, C_2O_4^{2-}}$ in acidic vs neutral/alkaline medium, or color change of $\\mathrm{CrO_4^{2-}}$ with pH',
      shortcut: 'In acid, $\\mathrm{MnO_4^-}$ converts $\\mathrm{I^- \\to I_2}$ ($n=5$), but in neutral/faintly alkaline medium it gives $\\mathrm{IO_3^-}$ ($n=3$)! Yellow $\\mathrm{CrO_4^{2-}}$ turns orange $\\mathrm{Cr_2O_7^{2-}}$ in acid ($\\mathrm{H^+}$).'
    },
    {
      pattern: 'Lanthanoid Contraction, $E^\\circ(M^{2+}/M)$ & $\\mathrm{Ce^{4+}} / \\mathrm{Eu^{2+}}$ Redox Stability',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Explain $\\mathrm{Zr \\approx Hf}$ radii, positive $E^\\circ(\\mathrm{Cu^{2+}/Cu})$, or identify strong $f$-block oxidants/reductants',
      shortcut: 'Poor $4f$ shielding makes $4d$ and $5d$ radii nearly equal ($\\mathrm{Zr/Hf, Nb/Ta}$); ONLY $\\mathrm{Cu}$ has positive $E^\\circ(M^{2+}/M) = +0.34\\text{ V}$; $\\mathrm{Ce^{4+}}$ ($4f^0$) is a strong oxidant while $\\mathrm{Eu^{2+}}$ ($4f^7$) and $\\mathrm{Yb^{2+}}$ ($4f^{14}$) are strong reductants.'
    }
  ],

  'chem-coordination': [
    {
      pattern: 'VBT Hybridization, Spin & Geometry of Classic NTA Complex Pairs',
      freqTag: 'Asked 18+ times (2023–26)',
      trigger: 'Compare hybridization, shape, and unpaired electrons of $[\\mathrm{Ni(CN)}_4]^{2-}$ vs $[\\mathrm{NiCl}_4]^{2-}$ vs $[\\mathrm{Ni(CO)}_4]$, or $[\\mathrm{CoF}_6]^{3-}$ vs $[\\mathrm{Co(NH_3)}_6]^{3+}$',
      shortcut: '$[\\mathrm{Ni(CN)}_4]^{2-}$: $dsp^2$ sq. planar, $0$ unpaired; $[\\mathrm{NiCl}_4]^{2-}$: $sp^3$ tetrahedral, $2$ unpaired; $[\\mathrm{Ni(CO)}_4]$: $\\mathrm{Ni}(0)$ $3d^{10}$ $sp^3$ diamagnetic; $[\\mathrm{CoF}_6]^{3-}$ ($sp^3d^2$, $4$ unpaired) vs $[\\mathrm{Co(NH_3)}_6]^{3+}$ ($d^2sp^3$, $0$ unpaired).'
    },
    {
      pattern: 'CFSE Calculation & Spectrochemical Series Absorption Wavelength',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Order complexes by absorbed wavelength $\\lambda_{\\text{abs}}$ or compute CFSE for $d^4\\text{–}d^7$ high/low-spin octahedral & tetrahedral complexes',
      shortcut: 'Stronger ligand ($\\mathrm{I^- < Br^- < Cl^- < F^- < H_2O < NH_3 < en < CN^- < CO}$) means larger $\\Delta_o$ and SHORTER $\\lambda_{\\text{abs}}$; $\\text{CFSE}_{\\text{oct}} = (-0.4 n_{t_{2g}} + 0.6 n_{e_g})\\Delta_o$ and $\\Delta_t = \\frac{4}{9}\\Delta_o$.'
    },
    {
      pattern: 'Stereoisomerism Count & Metal Carbonyl Synergic Bonding',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Count geometrical/optical isomers of $[\\mathrm{M(AA)}_2\\mathrm{B}_2]$, $\\mathrm{MA}_3\\mathrm{B}_3$, or compare $\\text{C-O}$ bond length in $[\\mathrm{V(CO)}_6]^-$, $[\\mathrm{Cr(CO)}_6]$, $[\\mathrm{Mn(CO)}_6]^+$',
      shortcut: '$\\mathrm{MA}_3\\mathrm{B}_3$ gives $fac/mer$ (both optically inactive); $cis\\text{-[M(en)}_2\\mathrm{Cl}_2]$ is chiral while $trans$ is achiral; higher negative charge on metal boosts $\\pi$-backbonding, weakening/lengthening $\\text{C-O}$ and shortening $\\text{M-C}$.'
    }
  ],

  'chem-salt': [
    {
      pattern: 'Cation Group Reagents & Characteristic Sulfide/Hydroxide Colors',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Match salt cations ($\\mathrm{Pb^{2+}, Cu^{2+}, Fe^{3+}, Al^{3+}, Zn^{2+}, Mn^{2+}, Ba^{2+}}$) to group reagent or precipitate color',
      shortcut: 'Grp I (dil. $\\mathrm{HCl}$): $\\mathrm{PbCl_2, AgCl}$ white; Grp II ($\\mathrm{H_2S/HCl}$): $\\mathrm{CuS, PbS}$ black, $\\mathrm{CdS}$ yellow; Grp III ($\\mathrm{NH_4OH/NH_4Cl}$): $\\mathrm{Fe(OH)_3}$ brown, $\\mathrm{Al(OH)_3}$ white; Grp IV ($\\mathrm{H_2S/NH_4OH}$): $\\mathrm{ZnS}$ white, $\\mathrm{MnS}$ buff.'
    },
    {
      pattern: 'Confirmatory Anion & Lassaigne Extract Tests',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Identify complex/formula in Brown Ring test, Chromyl Chloride test, or Lassaigne test for $\\mathrm{N, S, X}$',
      shortcut: 'Brown ring: $[\\mathrm{Fe(H_2O)_5(NO)}]^{2+}$ ($\\mathrm{NO_3^-}$); Chromyl chloride: red $\\mathrm{CrO_2Cl_2}$ vapors ($\\mathrm{Cl^-}$, fails for covalent $\\mathrm{AgCl, HgCl_2}$); Lassaigne: Prussian blue $\\mathrm{Fe_4[Fe(CN)_6]_3}$ ($\\mathrm{N}$), violet $[\\mathrm{Fe(CN)_5NOS}]^{4-}$ ($\\mathrm{S}$), blood-red $[\\mathrm{Fe(SCN)}]^{2+}$ ($\\mathrm{N+S}$).'
    },
    {
      pattern: 'Kjeldahl, Dumas & Carius Quantitative Estimation',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Compute $\\%\\mathrm{N}$, $\\%\\mathrm{S}$, or $\\%\\mathrm{X}$ from acid neutralized or $\\mathrm{BaSO_4 / AgX}$ mass, or pick compounds failing Kjeldahl',
      shortcut: 'Kjeldahl $\\%\\mathrm{N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{used}}}{w}$ FAILS for nitro, azo, and ring-nitrogen (pyridine); Carius uses $\\mathrm{AgX}$ for halogens and $\\mathrm{BaSO_4}$ ($M=233$) for sulfur.'
    }
  ],

  'chem-goc': [
    {
      pattern: 'Acidic & Basic Strength Ordering (Electronic, Ortho & SIR Effects)',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Rank substituted benzoic acids, phenols, or aliphatic/aromatic amines by $\\text{p}K_a$ or $\\text{p}K_b$',
      shortcut: 'Ortho-substituted benzoic acids beat benzoic acid (ortho effect); nitrophenols order $p > o > m$ (intramolecular H-bond lowers $o$-acidity); aqueous amines: $2^\\circ > 1^\\circ > 3^\\circ$ ($\\mathrm{Me}$) and $2^\\circ > 3^\\circ > 1^\\circ$ ($\\mathrm{Et}$).'
    },
    {
      pattern: 'Aromaticity ($4n+2$ Hückel Rule) & Carbocation Rearrangement',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Classify cyclic ions/heterocycles as aromatic, anti-aromatic, or non-aromatic, or compare carbocation stability',
      shortcut: 'Planar conjugated $(4n+2)\\pi\\ e^-$ = aromatic (tropylium $\\mathrm{C_7H_7^+}$, $\\mathrm{C_5H_5^-}$, $\\mathrm{C_3H_3^+}$, pyrrole/furan/pyridine); $4n\\pi$ planar = anti-aromatic; cyclopropylmethyl and benzyl cations beat ordinary $3^\\circ$ carbocations.'
    },
    {
      pattern: 'Stereoisomerism Count, Meso Compounds & Geometrical ($E/Z$) Check',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Count total optical isomers of a molecule with 2–3 chiral centers, or spot optically inactive meso / chiral allenes',
      shortcut: 'Unsymmetrical $n$ chiral centers give $2^n$ isomers; symmetrical even $n$ gives $2^{n-1} + 2^{n/2 - 1}$ (including $2^{n/2-1}$ achiral meso forms with an internal plane/center of symmetry).'
    }
  ],

  'chem-hydrocarbons': [
    {
      pattern: 'Alkene Addition Regioselectivity (Peroxide, Hydroboration & Oxymercuration)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Unsymmetrical alkene treated with $\\mathrm{HBr/ROOR}$, $\\mathrm{B_2H_6/H_2O_2\\text{-}OH^-}$, $\\mathrm{Hg(OAc)_2/NaBH_4}$, or $\\mathrm{H_3O^+}$',
      shortcut: '$\\mathrm{HBr/ROOR}$ gives anti-Markovnikov radical product (fails for $\\mathrm{HCl, HI}$); $\\mathrm{B_2H_6/H_2O_2}$ gives syn anti-Markovnikov alcohol (no shift); $\\mathrm{Hg(OAc)_2/NaBH_4}$ gives Markovnikov alcohol WITHOUT rearrangement.'
    },
    {
      pattern: 'Reductive vs Oxidative Ozonolysis Alkene Reconstruction',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Given ozonolysis carbonyl fragments (with $\\mathrm{Zn/H_2O}$ vs $\\mathrm{H_2O_2}$ or hot $\\mathrm{KMnO_4}$), identify the parent alkene/alkyne',
      shortcut: 'Reductive ($\\mathrm{O_3, Zn/H_2O}$) breaks $\\mathrm{C=C}$ into $\\mathrm{C=O}$ without oxidizing aldehydes — simply delete both $=\\mathrm{O}$ and join the carbons! Oxidative turns aldehydes to $\\mathrm{-COOH}$ and $=\\mathrm{CH_2}$ to $\\mathrm{CO_2}$.'
    },
    {
      pattern: 'Electrophilic Aromatic Substitution Directing & Friedel-Crafts Limits',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Predict major product or relative nitration/bromination rate of disubstituted benzenes, or spot failed Friedel-Crafts reactions',
      shortcut: 'Strongest activating group dictates orientation ($+M$: $\\mathrm{-OH, -NH_2, -OR}$ $o/p$ activating; halogens $o/p$ DEACTIVATING; $\\mathrm{-NO_2, -CHO, -COOH}$ $m$-directing); Friedel-Crafts FAILS on nitrobenzene and aniline!'
    }
  ],

  'chem-haloalkanes': [
    {
      pattern: '$\\mathrm{S_N1}$ vs $\\mathrm{S_N2}$ Reactivity Order & Stereochemical Outcome',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Rank halides by $\\mathrm{S_N1}$ (with $\\mathrm{AgNO_3}$ / aqueous $\\mathrm{EtOH}$) or $\\mathrm{S_N2}$ rate, and predict retention/inversion/racemization',
      shortcut: '$\\mathrm{S_N1}$ follows carbocation stability (benzylic/allylic $> 3^\\circ > 2^\\circ > 1^\\circ$, racemization); $\\mathrm{S_N2}$ follows sterics ($\\mathrm{CH_3X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$, Walden inversion); vinyl, aryl, and bridgehead halides resist both.'
    },
    {
      pattern: 'Ambident Nucleophiles ($\\mathrm{KCN/AgCN}$, $\\mathrm{KNO_2/AgNO_2}$) & Halide Exchange',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Alkyl halide treated with ionic vs silver salt, or $\\mathrm{NaI/acetone}$ (Finkelstein) / $\\mathrm{AgF}$ (Swarts)',
      shortcut: 'Ionic $\\mathrm{KCN} \\to \\mathrm{R\\text{-}CN}$ (nitrile) & $\\mathrm{KNO_2} \\to \\mathrm{R\\text{-}ONO}$ (nitrite); covalent $\\mathrm{AgCN} \\to \\mathrm{R\\text{-}NC}$ (isocyanide) & $\\mathrm{AgNO_2} \\to \\mathrm{R\\text{-}NO_2}$ (nitroalkane).'
    },
    {
      pattern: 'Saytzeff vs Hofmann Elimination & Activated Haloarene $\\mathrm{S_NAr}$',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Dehydrohalogenation with $\\text{alc. }\\mathrm{KOH}$ vs bulky $t\\text{-BuOK}$, or hydrolysis rate of chloronitrobenzenes',
      shortcut: '$\\text{alc. }\\mathrm{KOH}$ favors more substituted Saytzeff alkene (anti-periplanar E2); bulky $t\\text{-BuOK}$ or poor leaving group $\\mathrm{F}$ favors Hofmann alkene; $o/p\\text{-NO_2}$ groups strongly accelerate $\\mathrm{S_NAr}$ on $\\mathrm{ArCl}$.'
    }
  ],

  'chem-alcohols': [
    {
      pattern: 'Lucas Test, Selective Oxidation ($\\mathrm{PCC}$ vs $\\mathrm{Cu}/573\\text{ K}$) & Dehydration',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Distinguish $1^\\circ, 2^\\circ, 3^\\circ$ alcohols with $\\mathrm{ZnCl_2/HCl}$ or predict products with $\\mathrm{PCC}$, $\\mathrm{CrO_3}$, or heated $\\mathrm{Cu}$',
      shortcut: 'Lucas turbidity: $3^\\circ$ immediate, $2^\\circ$ 5 min, $1^\\circ$ none at RT; $\\mathrm{PCC}$ stops $1^\\circ$ alcohol at aldehyde; $\\mathrm{Cu}/573\\text{ K}$ dehydrogenates $1^\\circ/2^\\circ$ to aldehyde/ketone but DEHYDRATES $3^\\circ$ alcohol to alkene.'
    },
    {
      pattern: 'Williamson Ether Synthesis & $\\mathrm{HI}$ Cleavage ($\\mathrm{S_N1}$ vs $\\mathrm{S_N2}$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Choose correct halide + alkoxide pair for $t$-butyl methyl ether, or predict products of unsymmetrical/anisole ether + $\\mathrm{HI}$',
      shortcut: 'Williamson MUST pair $1^\\circ$ halide + $3^\\circ$ alkoxide (reverse gives E2 alkene); with $\\mathrm{HI}$, $3^\\circ$/benzylic group takes $\\mathrm{I}$ via $\\mathrm{S_N1}$, otherwise smaller group takes $\\mathrm{I}$ via $\\mathrm{S_N2}$; $\\mathrm{Ph\\text{-}O\\text{-}R + HI \\to PhOH + RI}$.'
    },
    {
      pattern: 'Phenol Name Reactions (Reimer-Tiemann, Kolbe & Bromination Solvent)',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Phenol treated with $\\mathrm{CHCl_3/NaOH}$, $\\mathrm{CO_2/NaOH}$, or $\\mathrm{Br_2}$ in water vs $\\mathrm{CS_2}$',
      shortcut: 'Reimer-Tiemann ($\\mathrm{CHCl_3/NaOH}$, $:\\mathrm{CCl_2}$ carbene) gives salicylaldehyde; Kolbe ($\\mathrm{CO_2/NaOH, H^+}$) gives salicylic acid; $\\mathrm{Br_2/H_2O}$ yields white $2,4,6$-tribromophenol while $\\mathrm{Br_2/CS_2}$ gives monobromo ($p$-major).'
    }
  ],

  'chem-carbonyls': [
    {
      pattern: 'Aldol, Cross/Intramolecular Aldol, Cannizzaro & Iodoform Tests',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Carbonyl treated with dil. $\\mathrm{NaOH}/\\Delta$, conc. $\\mathrm{NaOH}$, or $\\mathrm{I_2/NaOH}$',
      shortcut: 'Aldol needs $\\alpha\\text{-H}$ (intramolecular prefers 5/6-membered rings); Cannizzaro needs ZERO $\\alpha\\text{-H}$ (crossed with $\\mathrm{HCHO}$ oxidizes $\\mathrm{HCHO \\to HCOO^-}$); Iodoform yellow $\\mathrm{CHI_3}$ works for $\\mathrm{CH_3CO-}$ and $\\mathrm{CH_3CH(OH)-}$.'
    },
    {
      pattern: 'Chemoselective Reductions (Clemmensen, Wolff-Kishner, $\\mathrm{NaBH_4}$, $\\mathrm{LiAlH_4}$)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Polyfunctional molecule (ketone + ester + alkene + $\\mathrm{-OH}$) reduced with $\\mathrm{NaBH_4}$, $\\mathrm{LiAlH_4}$, $\\mathrm{Zn\\text{-}Hg/HCl}$, or $\\mathrm{NH_2NH_2/KOH}$',
      shortcut: '$\\mathrm{NaBH_4}$ reduces ONLY aldehydes, ketones, acid chlorides (spares esters, acids, alkenes); use Wolff-Kishner for acid-sensitive ($\\mathrm{-OH}$/alkene) substrates and Clemmensen for base-sensitive (halide/ester) substrates.'
    },
    {
      pattern: 'Tollens, Fehling & Classic Acid/Aldehyde Name Reactions',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Distinguish benzaldehyde vs acetaldehyde, or multi-step sequence using Rosenmund, Stephen, Etard, or HVZ',
      shortcut: 'Tollens (silver mirror) is positive for BOTH aliphatic & aromatic aldehydes (and $\\mathrm{HCOOH}$), whereas Fehling (red $\\mathrm{Cu_2O}$) FAILS for benzaldehyde! HVZ ($\\mathrm{X_2/red\\ P}$) halogenates exclusively at the $\\alpha$-carbon of carboxylic acids.'
    }
  ],

  'chem-amines': [
    {
      pattern: 'Gabriel Phthalimide, Hoffmann Bromamide & Carbylamine Selectivity',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Choose which amine can be made by Gabriel synthesis, track carbon count in Hoffmann degradation, or spot positive carbylamine test',
      shortcut: 'Gabriel makes ONLY $1^\\circ$ ALIPHATIC amines (fails for aniline/aryl halides); Hoffmann ($\\mathrm{Br_2/NaOH}$) drops 1 carbon with retention of configuration; Carbylamine ($\\mathrm{CHCl_3/KOH}$) works ONLY for $1^\\circ$ aliphatic/aromatic amines.'
    },
    {
      pattern: 'Hinsberg Test ($\\mathrm{PhSO_2Cl}$) & Aniline Nitration Protection',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Separate $1^\\circ, 2^\\circ, 3^\\circ$ amines using benzenesulfonyl chloride, or explain high *meta*-nitroaniline yield',
      shortcut: 'Hinsberg: $1^\\circ$ gives alkali-soluble sulfonamide, $2^\\circ$ gives alkali-insoluble precipitate, $3^\\circ$ does not react; direct nitration protonates aniline to $m$-directing $\\mathrm{-NH_3^+}$ ($47\\%$ *meta*) — acetylate with $\\mathrm{Ac_2O}$ first for clean *para*.'
    },
    {
      pattern: 'Diazonium Salt ($\\mathrm{ArN_2^+Cl^-}$) Sandmeyer, Balz-Schiemann & Dye Coupling',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Multi-step conversion starting from $\\mathrm{PhNO_2 \\to PhNH_2 \\to PhN_2^+Cl^-}$ into $\\mathrm{ArF, ArI, ArCN, ArH}$, or azo dye',
      shortcut: 'Map reagents instantly: $\\mathrm{CuX/HX \\to ArX}$, $\\mathrm{KI \\to ArI}$, $\\mathrm{HBF_4/\\Delta \\to ArF}$, $\\mathrm{H_3PO_2/H_2O \\to ArH}$, warm $\\mathrm{H_2O \\to ArOH}$; coupling with phenol needs pH $9\\text{–}10$ (orange dye), with aniline needs pH $4\\text{–}5$ (yellow dye).'
    }
  ],

  'chem-biomolecules': [
    {
      pattern: 'Reducing vs Non-Reducing Sugars, Glycosidic Links & Glucose Reactions',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Identify glycosidic linkage of sucrose/maltose/lactose, reducing behavior, or products of D-glucose with $\\mathrm{Br_2/H_2O}$, $\\mathrm{HNO_3}$, $\\mathrm{HI}$',
      shortcut: 'Sucrose ($\\alpha\\text{-D-Glu}$ C1–C2 $\\beta\\text{-D-Fru}$) is NON-reducing (no free hemiacetal), while maltose & lactose are reducing; glucose gives gluconic acid ($\\mathrm{Br_2/H_2O}$), saccharic acid ($\\mathrm{HNO_3}$), and $n$-hexane ($\\mathrm{HI/\\Delta}$).'
    },
    {
      pattern: 'Amino Acid Classification, Isoelectric Point ($\\text{pI}$) & Peptide Bonds',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Pick essential/basic/acidic/sulfur amino acids, count peptide linkages, or identify surviving structure upon protein denaturation',
      shortcut: 'Basic: Lys, Arg, His; Acidic: Asp, Glu; Sulfur: Cys, Met; $n$ amino acids form $(n-1)$ peptide bonds; denaturation destroys $2^\\circ/3^\\circ$ structure while keeping $1^\\circ$ sequence completely intact.'
    },
    {
      pattern: 'DNA/RNA Base Pairing, Vitamins & Chromatography ($R_f$)',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Match vitamin deficiency diseases, DNA vs RNA bases/sugars, or purification method (steam distillation, TLC $R_f$)',
      shortcut: 'Water-soluble: B-complex, C; Fat-soluble: A, D, E, K; DNA has A–T (2 H-bonds), G–C (3 H-bonds) & 2-deoxyribose (RNA replaces T with U); retardation factor $R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent}}} \\le 1$.'
    }
  ],

  // ==================== MATHEMATICS (21 Chapters) ====================
  'math-sets': [
    {
      pattern: 'Counting Reflexive, Symmetric, Equivalence & Onto Relations/Functions',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Set $A$ has $n$ elements; count reflexive/symmetric/equivalence relations, or minimum elements to add to make $R$ an equivalence relation',
      shortcut: 'Total relations $= 2^{n^2}$, reflexive $= 2^{n(n-1)}$, symmetric $= 2^{n(n+1)/2}$; number of onto functions $A_m \\to B_n$ is $\\sum_{r=0}^n (-1)^r \\binom{n}{r}(n-r)^m$ (for $n=2$, simply $2^m - 2$).'
    },
    {
      pattern: 'Functional Equations via Involution Substitution ($x \\to 1/x$ or $1-x$)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Given $a f(x) + b f(1/x) = g(x)$, $f(x+y) = f(x)f(y)$, or $f(x) + f(1-x) = k$; find $f(x)$ or $\\sum f(r/n)$',
      shortcut: 'Substitute $x \\to 1/x$ to create a $2\\times 2$ linear system and eliminate $f(1/x)$; for $f(x)+f(1-x)=k$, pair terms from both ends of $\\sum_{r=1}^{n-1} f(r/n) = \\frac{(n-1)k}{2}$; $f(x+y)=f(x)f(y) \\implies f(x) = a^x$.'
    },
    {
      pattern: 'Domain/Range with $\\log$, $\\sin^{-1}$ & Floor $[x]$ / Fractional $\\{x\\}$',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Find domain of $\\log_{g(x)} h(x)$ or $\\sin^{-1}(f(x))$, or solve equation involving $[x]$ and $\\{x\\}$',
      shortcut: 'Enforce ALL four checks: $h(x) > 0$, base $g(x) > 0, g(x) \\neq 1$, denominator $\\neq 0$, and $\\sin^{-1}/\\cos^{-1}$ argument in $[-1, 1]$; split $x = [x] + \\{x\\}$ with $0 \\le \\{x\\} < 1$.'
    }
  ],

  'math-quadratic': [
    {
      pattern: 'Newton Sums Recurrence ($S_n = \\alpha^n + \\beta^n$)',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Roots $\\alpha, \\beta$ of $ax^2 + bx + c = 0$ with $S_n = \\alpha^n \\pm \\beta^n$; evaluate ratio like $\\frac{a S_{10} + c S_8}{S_9}$',
      shortcut: 'NEVER compute $\\alpha, \\beta$! Multiply $a\\alpha^2 + b\\alpha + c = 0$ by $\\alpha^{n-2}$ and add/subtract for $\\beta$ to get $a S_n + b S_{n-1} + c S_{n-2} = 0$ — collapses the ratio in one line.'
    },
    {
      pattern: 'Location of Roots with Parameter $k$',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Find range of $k$ so both roots exceed $d$, lie in $(d_1, d_2)$, or bracket a number $d$',
      shortcut: 'Both roots $> d$: $D \\ge 0$, $a f(d) > 0$, $-\\frac{b}{2a} > d$; $d$ lies strictly between roots: simply $a f(d) < 0$ (guarantees $D > 0$ automatically!).'
    },
    {
      pattern: 'Modulus $|x|$ & Exponential Disguised Quadratics (Real Root Count)',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Find number/sum of real solutions of $x^2 - 5|x-1| + 4 = 0$ or $e^{2x} - 5e^x + 6 = 0$',
      shortcut: 'Substitute $t = |x-a| \\ge 0$ or $t = e^x > 0$ and discard negative roots of $t$; each valid $t > 0$ yields TWO symmetric $x$ roots for $|x-a| = t$ (sum $= 2a$) and ONE root for $e^x = t$.'
    }
  ],

  'math-complex': [
    {
      pattern: 'Argand Plane Loci & Triangle-Inequality Min/Max $|z|$',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Given $|z - z_1| = r$, $|z - z_1|/|z - z_2| = k$, or $\\arg\\left(\\frac{z-z_1}{z-z_2}\\right) = \\frac{\\pi}{2}$; find min/max of $|z - z_0|$ or intersection points',
      shortcut: 'Sketch geometry directly: $|z - z_1| = r$ is a circle of center $z_1$ and radius $r$, so $\\min/\\max |z - z_0| = \\big||z_1 - z_0| \\mp r\\big|$; $\\arg = \\pm \\pi/2$ is a semicircle on diameter $z_1 z_2$.'
    },
    {
      pattern: 'Cube Roots of Unity ($\\omega$) & Polar / De Moivre High Powers',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Evaluate $(a + b\\omega + c\\omega^2)^n$ or find least positive integer $n$ making $\\left(\\frac{1 + i\\sqrt{3}}{1 - i}\\right)^n$ purely real/positive',
      shortcut: 'Reduce via $1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$, and $\\frac{-1 \\pm i\\sqrt{3}}{2} = \\omega, \\omega^2$; for high powers convert numerator and denominator to $r e^{i\\theta}$ first.'
    },
    {
      pattern: 'Conjugate Identities ($|z|^2 = z\\bar{z}$) & Purely Real/Imaginary Conditions',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Count complex solutions of $z^2 + \\bar{z} = 0$ or find condition for $\\frac{z - a}{z + b}$ to be purely imaginary',
      shortcut: 'Use $z$ purely real $\\iff z = \\bar{z}$ and purely imaginary $\\iff z + \\bar{z} = 0$ ($z \\neq 0$); take modulus first on equations like $z^2 + \\bar{z} = 0 \\implies |z|^2 = |z| \\implies |z| \\in \\{0, 1\\}$.'
    }
  ],

  'math-seq': [
    {
      pattern: 'Telescoping Series ($V_n$ Method) & Partial-Fraction Sums',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Sum $\\sum_{r=1}^n \\frac{1}{r(r+1)(r+2)}$, $\\sum \\frac{r}{1 + r^2 + r^4}$, or $\\sum \\frac{1}{\\sqrt{a_r} + \\sqrt{a_{r+1}}}$',
      shortcut: 'Factor $1 + r^2 + r^4 = (r^2 + r + 1)(r^2 - r + 1)$ and rewrite $T_r = f(r) - f(r+1)$ so the entire sum collapses to $f(1) - f(n+1)$.'
    },
    {
      pattern: 'AGP Summation & Common Terms of Two/Three APs',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Sum $1 + 2x + 3x^2 + \\dots$ (or $\\sum r^2 x^r$), or count/sum common terms of two APs with differences $d_1, d_2$',
      shortcut: 'For AGP, compute $S - rS$ to convert into a GP (repeat once for quadratic-AGP); common terms of APs form an AP with common difference $d = \\text{lcm}(d_1, d_2)$ starting from the first match.'
    },
    {
      pattern: 'AM–GM Minimum Value & Ratio of Two AP Sums ($S_n / S_n\'$)',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Minimize $a x^p + b x^{-q}$ (for $x > 0$) or find $T_k / T_k\'$ given $S_n / S_n\' = f(n)$',
      shortcut: 'Split terms into equal pieces so exponents cancel in $\\text{AM} \\ge \\text{GM}$; given $S_n / S_n\'$, simply replace $n \\to 2k - 1$ to obtain $T_k / T_k\'$ instantly!'
    }
  ],

  'math-pnc': [
    {
      pattern: 'Dictionary Rank of a Word (With & Without Repeated Letters)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'All permutations of a word (e.g. `PUBLIC`, `MOTHER`, `IITJEE`) are arranged alphabetically; find rank of the given word',
      shortcut: 'At each position $i$, count remaining letters strictly smaller alphabetically, multiply by $(n-1-i)!$, divide by repeat factorials (including current letter), sum across all positions, and add $1$.'
    },
    {
      pattern: 'Stars & Bars (Beggar Method) Integer Solutions',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Count non-negative/positive integer solutions of $x_1 + x_2 + \\dots + x_r = n$ (or $\\le n$) with lower/upper bounds',
      shortcut: 'Non-negative: $\\binom{n+r-1}{r-1}$; positive: $\\binom{n-1}{r-1}$; for $\\le n$, introduce slack variable $x_{r+1} \\ge 0$ to turn into $= n$; handle upper bounds via inclusion-exclusion.'
    },
    {
      pattern: 'Restricted Digit Formation (Divisibility) & Gap/Derangement Count',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Count $k$-digit numbers divisible by $3, 4, 5, 6, 9, 11$ using given digits, or count arrangements where no two objects are adjacent / none in own spot',
      shortcut: 'Divisibility by $3/9$ filters digit-sum subsets first, by $4$ fixes last 2 digits; use Gap Method for non-adjacent objects and memorize derangements $D_3 = 2, D_4 = 9, D_5 = 44$.'
    }
  ],

  'math-binomial': [
    {
      pattern: 'General Term $T_{r+1}$, Constant Term & Multinomial Coefficient',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Find term independent of $x$, coefficient of $x^k$ in $(a x^p + b x^{-q})^n$, or coefficient in $(1 + x + x^2)^n$',
      shortcut: 'Write $T_{r+1} = \\binom{n}{r} a^{n-r} b^r x^{p(n-r) - qr}$ and solve $p(n-r) - qr = k$ for integer $r \\in [0, n]$; for trinomials enumerate $(p, q, r)$ with $p+q+r=n$ using $\\frac{n!}{p!q!r!}$.'
    },
    {
      pattern: 'Remainder of High Powers ($a^n \\bmod d$) via Binomial Expansion',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Find remainder when $3^{2026}$, $7^{103}$, or $2023^{2025}$ is divided by $5, 7, 8, 9, 17, 25$',
      shortcut: 'Group base powers to hit $kd \\pm 1$ (e.g. $2^3 = 7+1$, $3^2 = 8+1$); expand $(kd \\pm 1)^m$ keeping only terms not divisible by $d$, and adjust negative remainders by adding $d$.'
    },
    {
      pattern: 'Binomial Series Sums ($\\sum r\\binom{n}{r}$, $\\sum \\frac{\\binom{n}{r}}{r+1}$ & Vandermonde)',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Evaluate weighted sums $\\sum (ar+b)\\binom{n}{r}$, $\\sum \\frac{\\binom{n}{r}}{r+1}$, or products $\\sum \\binom{n}{r}\\binom{n}{r+k}$',
      shortcut: 'Absorb factors into binomials: $r\\binom{n}{r} = n\\binom{n-1}{r-1}$ and $\\frac{\\binom{n}{r}}{r+1} = \\frac{1}{n+1}\\binom{n+1}{r+1}$; product sums match coefficient of $x^{n+k}$ via Vandermonde $\\sum \\binom{m}{r}\\binom{n}{k-r} = \\binom{m+n}{k}$.'
    }
  ],

  'math-matrices': [
    {
      pattern: 'Adjoint & Inverse Determinant Powers ($|\\text{adj}(\\text{adj } A)|$)',
      freqTag: 'Asked 17+ times (2023–26)',
      trigger: 'Given $3\\times 3$ matrix $A$ with $|A| = d$, evaluate $|\\text{adj}(2\\,\\text{adj}(A^{-1}))|$ or $|k\\,\\text{adj}(A^m)|$',
      shortcut: 'Work outward using $n\\times n$ laws: $|kA| = k^n|A|$, $|\\text{adj } A| = |A|^{n-1}$, $|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$, and $\\text{adj}(kA) = k^{n-1}\\text{adj } A$.'
    },
    {
      pattern: 'Cramer Rule System Consistency ($\\Delta, \\Delta_x, \\Delta_y, \\Delta_z$)',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: '$3\\times 3$ linear system with parameters $(\\alpha, \\beta)$ has no solution, unique solution, or infinitely many solutions',
      shortcut: 'Unique $\\iff \\Delta \\neq 0$; set $\\Delta = 0$ first to pin $\\alpha$, then test $\\Delta_x, \\Delta_y, \\Delta_z$ (or eliminate one variable across equations) to distinguish infinite vs inconsistent systems.'
    },
    {
      pattern: 'Cayley-Hamilton Characteristic Equation & High Matrix Powers ($A^n$)',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Evaluate $A^{50}$, $A^{-1}$ as polynomial in $A$, or sum $\\sum A^k$ for a $2\\times 2$ or $3\\times 3$ matrix',
      shortcut: 'For $2\\times 2$, $A^2 - \\text{tr}(A)\\,A + |A|I = 0$ immediately; for $3\\times 3$ compute $A^2, A^3$ to spot triangular progression, nilpotent ($A^3 = 0$), idempotent ($A^2 = A$), or periodic ($A^k = I$) pattern.'
    }
  ],

  'math-prob': [
    {
      pattern: 'Bayes Theorem & Multi-Urn / Truth-Teller Conditioning',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Ball drawn from one of 2–3 bags (or ball transferred between bags) turns out red; find probability it came from Bag 2',
      shortcut: 'Write path probabilities directly: $P(E_i | A) = \\frac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}$; cancel common denominators across numerator and denominator to avoid arithmetic slips.'
    },
    {
      pattern: 'Binomial Distribution ($\\mu = np, \\sigma^2 = npq$) & Random Variable Table',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Given mean and variance (or sum of mean + variance) of a binomial variable, or discrete PMF with unknown $k$',
      shortcut: 'Divide variance by mean to get $q = \\sigma^2/\\mu$ instantly, then $p = 1 - q$ and $n = \\mu/p$; for PMF tables enforce $\\sum p_i = 1$ and $\\text{Var}(X) = E(X^2) - [E(X)]^2$.'
    },
    {
      pattern: 'Independent Events, Dice Sums & Random Quadratic Real-Root Count',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Coefficients $a, b, c$ chosen by rolling dice/selecting from a set; find probability $ax^2 + bx + c = 0$ has real roots',
      shortcut: 'Enumerate valid $(a, c)$ counts cleanly for each fixed $b$ using $b^2 \\ge 4ac$; for event algebra use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ with $P(A \\cap B) = P(A)P(B)$ when independent.'
    }
  ],

  'math-stats': [
    {
      pattern: 'Corrected Mean & Variance After Misread / Replaced Observations',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Given $\\bar{x}$ and $\\sigma^2$ of $n$ items, two entries were wrongly read as $(a, b)$ instead of $(c, d)$ (or deleted); find true $\\sigma^2$',
      shortcut: 'Recover $\\sum x_i = n\\bar{x}$ and $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$, subtract wrong terms, add correct terms (adjust $n$ if deleted!), then compute $\\sigma_{\\text{new}}^2 = \\frac{\\sum x_{\\text{new}}^2}{n\'} - (\\bar{x}_{\\text{new}})^2$.'
    },
    {
      pattern: 'Combined Variance of Two Groups & Linear Transform ($y = ax + b$)',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Two datasets $(n_1, \\bar{x}_1, \\sigma_1^2)$ and $(n_2, \\bar{x}_2, \\sigma_2^2)$ are merged, or each observation is scaled/shifted',
      shortcut: 'Combined variance is $\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$ where $d_i = \\bar{x}_i - \\bar{x}_{\\text{comb}}$; under $y = ax + b$, mean becomes $a\\bar{x} + b$ and variance scales by $a^2$ (shift $b$ ignored!).'
    },
    {
      pattern: 'Two-Unknown Observation System & Mean Deviation About Median',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Mean and variance of $n$ observations with two unknowns $(x, y)$ are given, or find MD about median of grouped/ungrouped data',
      shortcut: 'From $\\bar{x}$ and $\\sigma^2$ form $x + y = S_1$ and $x^2 + y^2 = S_2$, then get $|x - y| = \\sqrt{2S_2 - S_1^2}$ directly; ALWAYS sort observations ascending before finding median and $\\text{MD} = \\frac{1}{n}\\sum |x_i - M|$.'
    }
  ],

  'math-trig': [
    {
      pattern: 'Counting Solutions of Trigonometric Equations in $[0, 2\\pi]$',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Count roots of $\\sin 3x + \\cos 2x = 0$, $\\tan x + \\sec x = 2\\cos x$, or quadratic in $\\sin x / \\cos x$ on a closed interval',
      shortcut: 'Convert to a single trig function and factor — NEVER cancel a factor without recording its zeros; always reject roots that make $\\tan/\\sec$ undefined or violate squaring signs!'
    },
    {
      pattern: 'Telescoping Inverse Trig Series ($\\sum \\tan^{-1}(f(r))$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Evaluate $\\sum_{r=1}^n \\tan^{-1}\\left(\\frac{1}{1 + r + r^2}\\right)$ or $\\sum \\tan^{-1}\\left(\\frac{2r}{r^4 + r^2 + 2}\\right)$',
      shortcut: 'Rewrite denominator as $1 + a_r b_r$ with numerator $a_r - b_r$ so each term splits into $\\tan^{-1}(a_r) - \\tan^{-1}(b_r)$ and telescopes; keep principal ranges ($\\sin^{-1}, \\tan^{-1} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$; $\\cos^{-1} \\in [0, \\pi]$).'
    },
    {
      pattern: 'Extreme Values of $a\\sin x + b\\cos x$ & Standard Product Identities',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Find max/min of trig expression or evaluate $\\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ$ or $\\sin 10^\\circ \\sin 50^\\circ \\sin 70^\\circ$',
      shortcut: 'Bound $|a\\sin x + b\\cos x| \\le \\sqrt{a^2 + b^2}$; memorize $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$ (same for $\\cos$) and $\\prod_{k=0}^{n-1}\\cos(2^k\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$.'
    }
  ],

  'math-lines': [
    {
      pattern: 'Foot of Perpendicular & Mirror Image of a Point Across a Line',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Ray reflects off a line $ax + by + c = 0$, or find mirror image / foot of perpendicular of $(x_1, y_1)$',
      shortcut: 'Use $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -k\\frac{ax_1 + by_1 + c}{a^2 + b^2}$ with $k = 1$ for foot and $k = 2$ for image; reflected ray passes through the image of the source point.'
    },
    {
      pattern: 'Triangle Centers ($H, G, O$) & Euler Line Ratio',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Given 3 vertices or 3 side equations, find orthocenter $H$, circumcenter $O$, or centroid $G$',
      shortcut: 'First check if two sides are perpendicular — in a right triangle, $H$ is the right-angle vertex and $O$ is the hypotenuse midpoint! Always use Euler line: $G$ divides $HO$ internally in $2:1$ ($3G = H + 2O$).'
    },
    {
      pattern: 'Family of Concurrent Lines & Angle Between / Bisector Lines',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Variable line $ax + by + c = 0$ satisfies $pa + qb + rc = 0$ (fixed point), or line rotated by angle $\\theta$ through $(x_1, y_1)$',
      shortcut: 'Rewrite $pa + qb + rc = 0$ as $a(p/r) + b(q/r) + c = 0$ to read the fixed point $(p/r, q/r)$ instantly; for lines at angle $\\theta$ to slope $m$, use $\\tan\\theta = \\left|\\frac{m\' - m}{1 + mm\'}\\right|$.'
    }
  ],

  'math-circles': [
    {
      pattern: 'Chord Length, Chord of Contact ($T=0$) & Midpoint Chord ($T=S_1$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Tangents drawn from external point $P$ form triangle/quadrilateral with center, or locus of midpoint of chords',
      shortcut: 'Tangent length $L = \\sqrt{S_1}$, chord of contact $T = 0$, chord with midpoint $(x_1, y_1)$ is $T = S_1$, and chord length is $2\\sqrt{r^2 - d^2}$; area of $\\triangle PAB$ (with tangents) is $\\frac{r L^3}{r^2 + L^2}$.'
    },
    {
      pattern: 'Common Tangents Count, Radical Axis & Orthogonal Circles',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Two circles touch internally/externally or intersect orthogonally; find parameter or number of common tangents',
      shortcut: 'Compare center distance $d$ with $r_1 + r_2$ and $|r_1 - r_2|$ ($4, 3, 2, 1, 0$ tangents); orthogonality holds iff $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$ (equivalently $d^2 = r_1^2 + r_2^2$); common chord is $S_1 - S_2 = 0$.'
    },
    {
      pattern: 'Shortest/Longest Distance to Circle & Circle Family ($S + \\lambda L = 0$)',
      freqTag: 'Asked 9+ times (2023–26)',
      trigger: 'Find minimum/maximum distance from a point or another circle to $S = 0$, or smallest circle through intersection of circle and line',
      shortcut: 'From point $P$, $\\min/\\max = |PC \\mp r|$; smallest circle through $S = 0$ and $L = 0$ has its center ON the line $L = 0$ (plug center of $S + \\lambda L = 0$ into $L = 0$ to get $\\lambda$).'
    }
  ],

  'math-conics': [
    {
      pattern: 'Common Tangent to Two Conics via Standard Slope Form',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Find equation, slope, or intercept of a line tangent simultaneously to a parabola and circle/ellipse/hyperbola',
      shortcut: 'Match $y = mx + c$ intercepts: parabola $c = a/m$, circle $c^2 = r^2(1+m^2)$, ellipse $c^2 = a^2m^2 + b^2$, hyperbola $c^2 = a^2m^2 - b^2$ — equating $c^2$ solves $m$ in seconds!'
    },
    {
      pattern: 'Focal Chord of Parabola & Eccentricity/Latus Rectum Relations',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Focal chord endpoints of $y^2 = 4ax$, or ellipse and hyperbola share foci / confocal orthogonality',
      shortcut: 'Parabola focal chord: $t_1 t_2 = -1$ and length $= a(t + 1/t)^2 = 4a\\csc^2\\alpha$; ellipse $b^2 = a^2(1 - e^2)$, hyperbola $b^2 = a^2(e^2 - 1)$, latus rectum $= 2b^2/a$; confocal ellipse & hyperbola cut orthogonally.'
    },
    {
      pattern: 'Focal Distance Sum/Difference & Midpoint Chord ($T = S_1$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Triangle formed by point $P$ on ellipse/hyperbola and both foci $S_1, S_2$, or chord bisected at $(x_1, y_1)$',
      shortcut: 'Use $PS_1 + PS_2 = 2a$ (ellipse) and $|PS_1 - PS_2| = 2a$ (hyperbola) with cosine rule on $\\triangle PS_1S_2$ ($S_1 S_2 = 2ae$); chord with midpoint $(x_1, y_1)$ is universally $T = S_1$.'
    }
  ],

  'math-lcd': [
    {
      pattern: '$1^\\infty$ Indeterminate Limits & Taylor Series Expansion',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Limit of $[f(x)]^{g(x)}$ as $f \\to 1, g \\to \\infty$, or $\\frac{0}{0}$ limit with unknown constants $(a, b)$ so the limit is finite',
      shortcut: 'Convert $1^\\infty$ to $e^{\\lim (f(x) - 1)g(x)}$; for $\\frac{0}{0}$ with parameters, plug Taylor series ($\\sin x = x - \\frac{x^3}{6}$, $\\cos x = 1 - \\frac{x^2}{2}$, $e^x = 1 + x + \\frac{x^2}{2}$) and set lower-degree numerator coefficients to $0$.'
    },
    {
      pattern: 'Continuity & Differentiability of Piecewise, Modulus $|g(x)|$ & Floor $[x]$',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Count points of non-differentiability or discontinuity of $|x^2 - 3x + 2| + \\cos|x|$ or $[x]\\sin(\\pi x)$',
      shortcut: 'Check only suspect points: zeros of $|\\cdot|$ arguments and integer jumps of $[\\cdot]$; $h(x) = g(x)|x - a|$ is differentiable at $a$ iff $g(a) = 0$; smooth function $\\times$ jump is continuous at jump iff smooth factor vanishes there.'
    },
    {
      pattern: 'Non-Differentiability of $\\max/\\min(f, g)$ & Functional Derivative Limits',
      freqTag: 'Asked 11+ times (2023–26)',
      trigger: 'Given $f(x) = \\max\\{g_1(x), g_2(x), g_3(x)\\}$ on an interval, count sharp corners or integrate $f(x)$',
      shortcut: 'Solve pairwise intersections $g_i(x) = g_j(x)$ and sketch the upper/lower envelope; every crossing where slopes differ ($g_i\' \\neq g_j\'$) creates a point of non-differentiability.'
    }
  ],

  'math-aod': [
    {
      pattern: 'Monotonicity Intervals, Local Extrema & Real Root Counting',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Find intervals of increase/decrease, number of real roots of $f(x) = k$, or parameter range for strictly increasing cubic',
      shortcut: 'Solve $f\'(x) = 0$ and sign-chart $f\'$; cubic $ax^3 + bx^2 + cx + d$ is strictly monotonic iff $D_{f\'} = 4(b^2 - 3ac) \\le 0$; count roots of $f(x) = k$ by comparing $k$ with local max/min values.'
    },
    {
      pattern: 'Absolute Extrema on $[a, b]$ & Inscribed Geometry Optimization',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Find global max/min of $f(x)$ on closed interval $[a, b]$, or maximize volume of cylinder/cone inscribed in a sphere',
      shortcut: 'ALWAYS evaluate $f$ at critical points AND both endpoints $a, b$; for inscribed cone in sphere of radius $R$, max volume is $\\frac{8}{27}V_{\\text{sphere}}$ (height $4R/3$); inscribed cylinder has $h = \\frac{2R}{\\sqrt{3}}$.'
    },
    {
      pattern: 'Rolle Theorem, LMVT Bounds & Orthogonal Curve Intersection',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Bound $f(b)$ given $f(a)$ and $m \\le f\'(x) \\le M$, prove existence of root of $f\'$, or find condition for two curves to cut orthogonally',
      shortcut: 'Apply LMVT $m(b-a) \\le f(b) - f(a) \\le M(b-a)$; Rolle guarantees at least one root of $f\'$ between any two roots of $f$; orthogonal intersection requires $m_1 m_2 = -1$ at the common point.'
    }
  ],

  'math-indef': [
    {
      pattern: 'Exact Differential Patterns $e^x[f(x) + f\'(x)]$ & $[f(x) + x f\'(x)]$',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Integrand combines $e^x$ (or $e^{kx}$) with rational/trig terms, or mixes $f(x)$ and $x f\'(x)$',
      shortcut: 'Match $\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$ (often after adding/subtracting $1$ in the numerator) and $\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$; differentiate options directly if MCQ!'
    },
    {
      pattern: 'Biquadratic Division by $x^2$ & Power Pull-Out ($x^{-n-1}$)',
      freqTag: 'Asked 8+ times (2023–26)',
      trigger: 'Integrand looks like $\\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}$ or $\\frac{dx}{x^m(x^n + 1)^p}$',
      shortcut: 'For $\\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}$, divide top and bottom by $x^2$ and set $t = x \\mp 1/x$; for $\\frac{dx}{x(x^n+1)}$, pull out $x^n$ so $x^{-n-1}\\,dx$ becomes $-\\frac{1}{n}d(x^{-n})$.'
    },
    {
      pattern: 'Trigonometric Rational Integrals ($\\tan x$ & Linear-Trig Split)',
      freqTag: 'Asked 7+ times (2023–26)',
      trigger: 'Integrand has $\\frac{dx}{a\\sin^2 x + b\\cos^2 x}$ or $\\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}$',
      shortcut: 'Divide quadratic trig denominators by $\\cos^2 x$ and put $t = \\tan x$; for linear trig ratios write $\\text{Num} = A(\\text{Den}) + B(\\text{Den}\')$ to get $Ax + B\\ln|\\text{Den}| + C$.'
    }
  ],

  'math-def': [
    {
      pattern: 'King Property $\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$ & Even-Odd Split',
      freqTag: 'Asked 18+ times (2023–26)',
      trigger: 'Symmetric limits $[a, b]$ with $f(x) + f(a+b-x)$ simplifying cleanly, or integral on $[-a, a]$ with mixed even/odd terms',
      shortcut: 'Replace $x \\to a + b - x$ and add $2I = \\int_a^b [f(x) + f(a+b-x)]\\,dx$ (messy $\\frac{f(x)}{f(x)+f(a+b-x)}$ instantly gives $\\frac{b-a}{2}$!); on $[-a, a]$, drop odd terms and double even terms.'
    },
    {
      pattern: 'Newton-Leibniz Rule Differentiation Under the Integral Sign',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Integral with variable limits $\\int_{g(x)}^{h(x)} f(t)\\,dt$ appears inside a $\\frac{0}{0}$ limit, extremum problem, or functional equation',
      shortcut: 'Differentiate directly via $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h\'(x) - f(g(x))g\'(x)$ (pull out any factor of $x$ BEFORE differentiating!); evaluate at $x = a$ to fix initial conditions.'
    },
    {
      pattern: 'Riemann Sum Limits & Piecewise Floor $[x]$ / Periodic Integrals',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Limit $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^{kn} f(r/n)$, or integral of $[x^2]$, $|\\sin x|$, or $\\{x\\}$ over multiple periods',
      shortcut: 'Replace $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$, and limits $0 \\to k$ to convert sum into $\\int_0^k f(x)\\,dx$; for periodic $f(x+T) = f(x)$, use $\\int_0^{nT} f = n\\int_0^T f$ and split $[g(x)]$ at integer jumps.'
    }
  ],

  'math-area': [
    {
      pattern: 'Standard Area Between Two Parabolas or Parabola & Line',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Find area enclosed by $y^2 = 4ax$ and $x^2 = 4by$, or by a quadratic $y = ax^2 + bx + c$ and a line $y = mx + k$',
      shortcut: 'Memorize speed formulas: $y^2 = 4ax$ & $x^2 = 4by \\implies \\frac{16}{3}ab$; $y^2 = 4ax$ & $y = mx \\implies \\frac{8a^2}{3m^3}$; any parabola $ax^2+\\dots$ and line intersecting at $x = \\alpha, \\beta$ encloses $\\frac{|a|}{6}(\\beta - \\alpha)^3$.'
    },
    {
      pattern: 'Modulus & Inequality Regions ($|x| + |y| \\le a$, $y \\le \\min(f, g)$)',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Find area of $\\{(x, y) : x^2 \\le y \\le |x| + 2\\}$ or $\\{(x, y) : y^2 \\le 4x,\\ x + y \\le 3\\}$',
      shortcut: 'Exploit even symmetry ($f(-x) = f(x)$) to integrate ONLY in Quadrant I and double it; if upper curve switches, integrate horizontally ($\\int (x_{\\text{right}} - x_{\\text{left}})\\,dy$) to avoid splitting!'
    },
    {
      pattern: 'Circle/Ellipse Sector Area Shortcut Over Heavy Integration',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Region bounded by a circle $x^2 + y^2 \\le r^2$ (or ellipse) and a line/parabola',
      shortcut: 'Compute circular segments geometrically as $\\text{Sector } \\frac{1}{2}r^2\\theta - \\text{Triangle } \\frac{1}{2}r^2\\sin\\theta$ instead of evaluating $\\int \\sqrt{r^2 - x^2}\\,dx$; full ellipse area is $\\pi ab$.'
    }
  ],

  'math-de': [
    {
      pattern: 'First-Order Linear DE ($\\frac{dy}{dx} + P(x)y = Q(x)$) & Inverted $\\frac{dx}{dy}$ Form',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'DE linear in $y$ (or linear in $x$ after flipping), or Bernoulli $\\frac{dy}{dx} + Py = Q y^n$ with initial value $y(x_0) = y_0$',
      shortcut: 'Compute $\\text{IF} = e^{\\int P\\,dx}$ and solve $y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C$; if nonlinear in $y$, IMMEDIATELY check linearity in $x$ ($\\frac{dx}{dy} + P(y)x = Q(y)$) or divide by $y^n$ and set $v = y^{1-n}$.'
    },
    {
      pattern: 'Homogeneous ($y = vx$) & Exact Differential Inspection',
      freqTag: 'Asked 13+ times (2023–26)',
      trigger: 'Every term has the same degree in $(x, y)$, or expression contains $x\\,dy - y\\,dx$ or $x\\,dx + y\\,dy$',
      shortcut: 'Spot exact differentials first: $\\frac{x\\,dy - y\\,dx}{x^2} = d(y/x)$, $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d(\\tan^{-1}(y/x))$, $x\\,dy + y\\,dx = d(xy)$; otherwise substitute $y = vx$ ($dy/dx = v + x\\,dv/dx$).'
    },
    {
      pattern: 'Variable-Separable Initial-Value & Orthogonal Trajectory Curves',
      freqTag: 'Asked 10+ times (2023–26)',
      trigger: 'Curve passing through $(x_0, y_0)$ satisfies a slope/tangent/subnormal condition, or find orthogonal trajectory of a curve family',
      shortcut: 'Eliminate the family parameter first, then replace $\\frac{dy}{dx} \\to -\\frac{dx}{dy}$ for orthogonal trajectories; plug $(x_0, y_0)$ immediately after integrating to pin $C$ before evaluating $y(x_1)$.'
    }
  ],

  'math-vectors': [
    {
      pattern: 'Vector Triple Product ($\\vec{a}\\times(\\vec{b}\\times\\vec{c})$) & Lagrange Identity',
      freqTag: 'Asked 15+ times (2023–26)',
      trigger: 'Simplify nested cross products or find $|\\vec{a}\\times\\vec{b}|$ given $|\\vec{a}|, |\\vec{b}|, \\vec{a}\\cdot\\vec{b}$',
      shortcut: 'Expand via BAC-CAB: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$; use $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$ to jump between dot and cross magnitudes.'
    },
    {
      pattern: 'Solving Linear Vector Equations ($\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b}$)',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Unknown vector $\\vec{r}$ satisfies $\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b}$ (or $\\vec{r}\\times\\vec{b} = \\vec{a}$) along with $\\vec{r}\\cdot\\vec{d} = k$',
      shortcut: 'From $(\\vec{r} - \\vec{c})\\times\\vec{b} = \\vec{0}$, write $\\vec{r} = \\vec{c} + \\lambda\\vec{b}$ immediately, then dot with $\\vec{d}$ to get $\\lambda = \\frac{k - \\vec{c}\\cdot\\vec{d}}{\\vec{b}\\cdot\\vec{d}}$ — zero component expansion needed!'
    },
    {
      pattern: 'Scalar Triple Product, Coplanarity & Tetrahedron/Parallelepiped Volume',
      freqTag: 'Asked 12+ times (2023–26)',
      trigger: 'Find parameter for coplanar vectors, volume of tetrahedron, or evaluate $[\\vec{a}+\\vec{b}\\ \\vec{b}+\\vec{c}\\ \\vec{c}+\\vec{a}]$ / $[\\vec{a}\\times\\vec{b}\\ \\vec{b}\\times\\vec{c}\\ \\vec{c}\\times\\vec{a}]$',
      shortcut: 'Coplanar $\\iff [\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 0$; tetrahedron volume $= \\frac{1}{6}|[\\vec{a}\\ \\vec{b}\\ \\vec{c}]|$; memorize $[\\vec{a}+\\vec{b}\\ \\vec{b}+\\vec{c}\\ \\vec{c}+\\vec{a}] = 2[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$ and $[\\vec{a}\\times\\vec{b}\\ \\vec{b}\\times\\vec{c}\\ \\vec{c}\\times\\vec{a}] = [\\vec{a}\\ \\vec{b}\\ \\vec{c}]^2$.'
    }
  ],

  'math-3d': [
    {
      pattern: 'Shortest Distance Between Two Skew Lines',
      freqTag: 'Asked 18+ times (2023–26)',
      trigger: 'Two 3D lines given in Cartesian or vector form (often with reversed signs like $\\frac{2 - x}{3}$); find shortest distance $d$ or unknown parameter',
      shortcut: 'Normalize Cartesian forms to $+1$ coefficients on $x, y, z$ FIRST! Then apply $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$ (if parallel, use $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$).'
    },
    {
      pattern: 'Foot of Perpendicular & Mirror Image of a Point in a 3D Line',
      freqTag: 'Asked 16+ times (2023–26)',
      trigger: 'Given point $P(x_0, y_0, z_0)$ and a 3D line $L$, find foot $Q$, perpendicular distance $PQ$, image $P\'$, or area of $\\triangle PQR$',
      shortcut: 'Take general point $Q(\\vec{a} + \\lambda\\vec{b})$ on $L$ and solve $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$ for $\\lambda$ (linear equation!); mirror image is simply $P\' = 2Q - P$.'
    },
    {
      pattern: 'Intersecting Lines, Coplanarity & Line Perpendicular to Two Skew Lines',
      freqTag: 'Asked 14+ times (2023–26)',
      trigger: 'Two lines intersect at $P$ (find parameter/intersection point), or find line through $A$ perpendicular to both $L_1$ and $L_2$',
      shortcut: 'For intersecting lines, equate general points $(\\lambda, \\mu)$ on $x, y$ to solve $(\\lambda, \\mu)$ and verify on $z$ (or set $[\\vec{a}_2 - \\vec{a}_1\\ \\vec{b}_1\\ \\vec{b}_2] = 0$); common perpendicular direction is strictly $\\vec{b}_1 \\times \\vec{b}_2$.'
    }
  ]
};
