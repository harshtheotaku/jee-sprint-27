const makeItem = (label, lines, note = '') => ({
  label,
  lines,
  formula: lines.map((l) => (l.desc ? `${l.eq} — ${l.desc}` : l.eq)).join('\n'),
  note
});

export const PHYSICS_NOTES = [
  {
    id: 'phy-modern',
    syllabusId: 'phy-modern',
    subject: 'physics',
    title: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    weight: 1,
    avgQs: '3-4 Qs/shift',
    summary: 'Highest ROI chapter in JEE Physics — direct formula application, minimal lengthy algebra.',
    items: [
      {
        label: 'Photon Energy & Momentum',
        formula: '$E = h\\nu = \\frac{hc}{\\lambda} \\approx \\frac{12400\\text{ eV}\\cdot\\text{\\AA}}{\\lambda(\\text{\\AA})}, \\quad p = \\frac{h}{\\lambda} = \\frac{E}{c}$',
        note: 'Radiation pressure: $P = \\frac{I}{c}$ (absorbed), $P = \\frac{2I}{c}$ (reflected).'
      },
      {
        label: 'Einstein Photoelectric Equation',
        formula: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}$',
        note: 'Stopping potential $V_0$ depends ONLY on frequency $\\nu$ and work function $\\phi_0$, NOT on intensity.'
      },
      {
        label: 'de Broglie Wavelength',
        formula: '$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\quad \\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$',
        note: 'For thermal neutron at temp $T$: $\\lambda = \\frac{h}{\\sqrt{3mk_BT}}$.'
      },
      {
        label: 'Bohr Model (H-like species)',
        formula: '$r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}, \\quad v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$',
        note: 'Relation: $K = -E$, $U = 2E$, $L = \\frac{nh}{2\\pi}$. Max spectral lines from $n_2 \\to n_1$: $\\frac{(n_2-n_1)(n_2-n_1+1)}{2}$.'
      },
      {
        label: 'Rydberg Formula',
        formula: '$\\frac{1}{\\lambda} = R Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad R \\approx 1.097\\times 10^7\\text{ m}^{-1}$',
        note: 'Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Visible), Paschen ($n_1=3$, IR).'
      },
      {
        label: 'Nuclear Radius & Binding Energy',
        formula: '$R = R_0 A^{1/3}\\; (R_0 \\approx 1.2\\text{ fm}), \\quad \\text{BE} = \\Delta m\\cdot 931.5\\text{ MeV}$',
        note: 'Nuclear density $\\rho$ is constant and independent of mass number $A$ ($\\sim 2.3\\times 10^{17}\\text{ kg/m}^3$).'
      },
      {
        label: 'Q-Value of Nuclear Reaction',
        formula: '$Q = (M_{\\text{reactants}} - M_{\\text{products}})c^2 = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}}$',
        note: 'Exothermic if $Q > 0$. Always check whether atomic masses or nuclear masses are given (electron masses cancel in $\\alpha$ and $\\beta^-$ decay, NOT in $\\beta^+$ decay where $2m_e$ extra is lost!).'
      }
    ],
    traps: [
      'In $\\beta^+$ decay: $Q = [M_{\\text{atom}}(X) - M_{\\text{atom}}(Y) - 2m_e]c^2$. Don\'t forget the $2m_e$!',
      'Increasing intensity increases photocurrent (number of photoelectrons), NOT $K_{\\max}$ or $V_0$.'
    ]
  },
  {
    id: 'phy-current',
    syllabusId: 'phy-current',
    subject: 'physics',
    title: 'Current Electricity',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Guaranteed marks via Kirchhoff\'s laws, equivalent resistance, meter bridge, and galvanometer conversions.',
    items: [
      {
        label: 'Drift Velocity & Current Density',
        formula: '$I = n e A v_d, \\quad v_d = \\frac{e E \\tau}{m}, \\quad \\vec{J} = \\sigma \\vec{E}, \\quad \\rho = \\frac{m}{n e^2 \\tau}$',
        note: 'Mobility $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$. For metals, $\\tau \\downarrow$ as $T \\uparrow \\implies \\rho \\uparrow$.'
      },
      {
        label: 'Stretching a Wire (Constant Volume)',
        formula: '$R = \\rho\\frac{l}{A} = \\rho\\frac{l^2}{V} \\implies R \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$',
        note: 'For small % change ($< 5\\%$): $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta l}{l} \\approx -4\\frac{\\Delta r}{r}$.'
      },
      {
        label: 'Cells in Parallel (Different EMFs)',
        formula: '$E_{\\text{eq}} = \\frac{\\sum (E_i / r_i)}{\\sum (1/r_i)}, \\quad \\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$',
        note: 'Sign of $E_i$ is negative if cell polarity is reversed.'
      },
      {
        label: 'Maximum Power Transfer',
        formula: '$P_{\\text{ext}} = \\frac{E^2 R}{(R+r)^2}, \\quad P_{\\max} = \\frac{E^2}{4r} \\text{ at } R = r$',
        note: 'Efficiency at maximum power transfer is only $50\\%$.'
      },
      {
        label: 'Galvanometer to Ammeter & Voltmeter',
        formula: 'Ammeter shunt: $S = \\frac{I_g G}{I - I_g}$ (parallel); \\quad Voltmeter: $R = \\frac{V}{I_g} - G$ (series)',
        note: 'Ideal ammeter has $R = 0$; ideal voltmeter has $R = \\infty$.'
      },
      {
        label: 'Balanced Wheatstone & Meter Bridge',
        formula: '$\\frac{P}{Q} = \\frac{R}{S} \\implies \\text{No current in middle branch}; \\quad \\frac{R}{S} = \\frac{l}{100-l}$',
        note: 'Best accuracy in meter bridge is near $l = 50\\text{ cm}$ (minimizes fractional error).'
      }
    ],
    traps: [
      'Terminal voltage during discharging is $V = E - Ir$, but during CHARGING it is $V = E + Ir$.',
      'Watch bulb rating questions: $R_{\\text{bulb}} = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$. In series, LOWER wattage bulb glows brighter (higher $R$, same $I$). In parallel, HIGHER wattage bulb glows brighter.'
    ]
  },
  {
    id: 'phy-thermo',
    syllabusId: 'phy-thermo',
    subject: 'physics',
    title: 'Thermal Physics, KTG & Thermodynamics',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Heavy overlap with Chemistry Thermodynamics — watch the sign convention for Work!',
    items: [
      {
        label: 'KTG Speeds & Pressure',
        formula: '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$',
        note: 'Ratio $v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = 1 : 1.128 : 1.224$.'
      },
      {
        label: 'Degrees of Freedom & Specific Heats',
        formula: '$U = \\frac{f}{2}nRT, \\quad C_V = \\frac{f}{2}R, \\quad C_P = C_V + R, \\quad \\gamma = 1 + \\frac{2}{f}$',
        note: 'Monoatomic: $f=3, \\gamma=5/3$; Diatomic (rigid): $f=5, \\gamma=7/5$; Polyatomic non-linear: $f=6, \\gamma=4/3$.'
      },
      {
        label: 'Gas Mixture Equivalent $\\gamma$',
        formula: '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \\quad \\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}$',
        note: 'Very common direct JEE Main numerical!'
      },
      {
        label: 'First Law & Work Done (Physics Convention)',
        formula: '$\\Delta Q = \\Delta U + W, \\quad W = \\int P\\,dV$',
        note: 'Isothermal: $W = nRT\\ln\\frac{V_2}{V_1}$; Adiabatic: $W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$.'
      },
      {
        label: 'Polytropic Process ($PV^x = \\text{const}$)',
        formula: '$C = C_V + \\frac{R}{1 - x}, \\quad W = \\frac{nR(T_1 - T_2)}{x - 1}$',
        note: 'One formula covers isobaric ($x=0$), isothermal ($x=1$), adiabatic ($x=\\gamma$), and arbitrary $PV^x = c$.'
      },
      {
        label: 'Heat Transfer (Conduction & Radiation)',
        formula: '$\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}, \\quad P_{\\text{rad}} = e\\sigma A T^4, \\quad \\lambda_m T = b$',
        note: 'Newton\'s Law of Cooling: $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1+T_2}{2} - T_0\\right)$.'
      }
    ],
    traps: [
      'Physics uses $\\Delta Q = \\Delta U + W$ ($W$ by gas is $+ve$); Chemistry uses $\\Delta U = q + w$ ($w$ on gas is $+ve$). Never mix them up in the exam!',
      'In a cyclic process, $\\Delta U = 0$ so $Q_{\\text{net}} = W_{\\text{net}} = \\text{Area of } P\\text{-}V \\text{ loop}$ (clockwise = positive work).'
    ]
  },
  {
    id: 'phy-electrostatics',
    syllabusId: 'phy-electrostatics',
    subject: 'physics',
    title: 'Electrostatics & Capacitors',
    weight: 1,
    avgQs: '3 Qs/shift (combined)',
    summary: 'Master symmetric Gauss\'s law fields, dipole formulas, and dielectric capacitor insertions.',
    items: [
      {
        label: 'Electric Field & Potential Relation',
        formula: '$\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right), \\quad \\Delta V = -\\int \\vec{E}\\cdot d\\vec{r}$',
        note: 'Electric field always points in the direction of decreasing potential.'
      },
      {
        label: 'Standard Electric Fields',
        formula: 'Line: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$; \\quad Sheet: $E = \\frac{\\sigma}{2\\varepsilon_0}$; \\quad Ring axis: $E = \\frac{kQx}{(R^2+x^2)^{3/2}}$',
        note: 'Ring field is maximum at $x = \\pm\\frac{R}{\\sqrt{2}}$. Solid insulating sphere inside: $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}$.'
      },
      {
        label: 'Electric Dipole ($\\vec{p} = q\\vec{d}$)',
        formula: '$E_{\\text{axial}} = \\frac{2kp}{r^3}, \\quad E_{\\text{eq}} = \\frac{kp}{r^3}, \\quad V = \\frac{kp\\cos\\theta}{r^2}$',
        note: 'Torque $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$; Potential energy $U = -\\vec{p}\\cdot\\vec{E}$.'
      },
      {
        label: 'Gauss\'s Law & Flux Shortcuts',
        formula: '$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$',
        note: 'Charge at cube center: $\\frac{q}{6\\varepsilon_0}$ per face. Charge at cube corner: $\\frac{q}{8\\varepsilon_0}$ total through cube, $\\frac{q}{24\\varepsilon_0}$ through each of the 3 non-adjacent faces.'
      },
      {
        label: 'Capacitor with Dielectric Slab (thickness $t$)',
        formula: '$C = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\quad u = \\frac{1}{2}\\varepsilon_0 E^2$',
        note: 'Battery connected ($V$ const): $C \\to KC, Q \\to KQ, U \\to KU$. Battery disconnected ($Q$ const): $V \\to V/K, E \\to E/K, U \\to U/K$.'
      },
      {
        label: 'Heat Loss on Connecting Two Capacitors',
        formula: '$\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$',
        note: 'If connected with opposite polarity, replace $(V_1 - V_2)^2$ with $(V_1 + V_2)^2$.'
      }
    ],
    traps: [
      'Potential inside a uniformly charged solid non-conducting sphere is $V = \\frac{kQ}{2R^3}(3R^2 - r^2)$, so $V_{\\text{center}} = 1.5 V_{\\text{surface}}$.',
      'Always check if the battery remains CONNECTED or DISCONNECTED when inserting a dielectric or changing plate separation!'
    ]
  },
  {
    id: 'phy-magnetism',
    syllabusId: 'phy-magnetism',
    subject: 'physics',
    title: 'Moving Charges, Magnetism, EMI & AC',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'High-scoring unit: Biot-Savart shapes, Lorentz trajectories, motional EMF, and LCR resonance.',
    items: [
      {
        label: 'Standard Magnetic Fields',
        formula: 'Wire: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$; \\quad Arc: $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$; \\quad Solenoid: $B = \\mu_0 n I$',
        note: 'Circular coil on axis: $B = \\frac{\\mu_0 I R^2}{2(R^2+x^2)^{3/2}}$.'
      },
      {
        label: 'Charged Particle in Uniform $\\vec{B}$',
        formula: '$R = \\frac{mv\\sin\\theta}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\quad T = \\frac{2\\pi m}{qB}, \\quad \\text{Pitch} = v\\cos\\theta\\cdot T$',
        note: 'Time period $T$ is independent of speed $v$ and radius $R$!'
      },
      {
        label: 'Force Between Parallel Wires & Magnetic Dipole',
        formula: '$\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}, \\quad \\vec{M} = N I \\vec{A}, \\quad \\vec{\\tau} = \\vec{M}\\times\\vec{B}$',
        note: 'Parallel currents ATTRACT; antiparallel currents REPEL.'
      },
      {
        label: 'Faraday\'s Law & Motional EMF',
        formula: '$\\varepsilon = -\\frac{d\\Phi}{dt}, \\quad \\varepsilon_{\\text{rod}} = B l v, \\quad \\varepsilon_{\\text{rotating rod}} = \\frac{1}{2} B \\omega L^2$',
        note: 'Induced charge $q = \\frac{\\Delta\\Phi}{R}$ is independent of how fast the flux changes!'
      },
      {
        label: 'Series LCR Circuit & Resonance',
        formula: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad \\cos\\phi = \\frac{R}{Z}, \\quad P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$',
        note: 'At resonance: $X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $Z = R$, $\\cos\\phi = 1$, $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.'
      },
      {
        label: 'EM Waves Essentials',
        formula: '$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad \\hat{E} \\times \\hat{B} = \\hat{k}, \\quad u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$',
        note: 'Electric and magnetic energy densities are equal ($u_E = u_B$). Intensity $I = u_{\\text{avg}} c$.'
      }
    ],
    traps: [
      'AC meters always read RMS values! $V_{\\text{rms}} = V_0/\\sqrt{2}$ for sinusoids, NOT for arbitrary DC+AC mixes ($I_{\\text{rms}} = \\sqrt{I_{\\text{dc}}^2 + I_{0}^2/2}$).',
      'In a transformer, $V_s/V_p = N_s/N_p$ works ONLY for AC, never DC.'
    ]
  },
  {
    id: 'phy-optics',
    syllabusId: 'phy-ray-optics',
    subject: 'physics',
    title: 'Ray Optics & Wave Optics',
    weight: 1,
    avgQs: '3 Qs/shift (combined)',
    summary: 'Sign convention discipline + prism minimum deviation + YDSE fringe shifts.',
    items: [
      {
        label: 'Mirror, Lens & Refraction at Curved Surface',
        formula: '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\quad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad \\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$',
        note: 'Lens Maker\'s Formula: $\\frac{1}{f} = \\left(\\frac{\\mu_l}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.'
      },
      {
        label: 'Prism Formulas',
        formula: '$\\delta = i + e - A, \\quad r_1 + r_2 = A, \\quad \\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$',
        note: 'Thin prism: $\\delta = (\\mu - 1)A$. TIR occurs if $\\theta > \\theta_c = \\sin^{-1}(1/\\mu)$.'
      },
      {
        label: 'Silvered Lens & Equivalent Power',
        formula: '$P_{\\text{eq}} = 2P_L + P_M \\implies \\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_M} - \\frac{2}{f_L}$',
        note: 'Remember: a silvered lens acts as a MIRROR, so $P_M = -1/f_M$ and $P_L = +1/f_L$.'
      },
      {
        label: 'YDSE Interference & Slab Shift',
        formula: '$\\beta = \\frac{\\lambda D}{d}, \\quad I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\quad I = 4I_0\\cos^2(\\phi/2)$',
        note: 'Inserting thin slab ($\\mu, t$) in front of one slit shifts central max towards that slit by $\\Delta y = \\frac{(\\mu - 1)t D}{d}$.'
      },
      {
        label: 'Single Slit Diffraction & Malus\'s Law',
        formula: 'Minima: $a\\sin\\theta = n\\lambda \\; (n\\ge 1)$; \\quad Central max width $= \\frac{2\\lambda D}{a}$; \\quad $I = I_0\\cos^2\\theta$',
        note: 'Brewster\'s Law: $\\tan i_p = \\mu$ (reflected & refracted rays are perpendicular).'
      }
    ],
    traps: [
      'In YDSE, $\\beta = \\lambda D/d$ uses wavelength IN THE MEDIUM ($\\lambda_m = \\lambda/\\mu$ if immersed in water)!',
      'When unpolarized light of intensity $I_0$ passes through the FIRST polarizer, intensity immediately halves to $I_0/2$ before applying Malus\'s Law to subsequent polarizers.'
    ]
  },
  {
    id: 'phy-rotation',
    syllabusId: 'phy-rotation',
    subject: 'physics',
    title: 'Rotational Motion & Gravitation',
    weight: 1,
    avgQs: '3 Qs/shift (combined)',
    summary: 'Moments of inertia, rolling on inclines, orbital/escape velocity, and $g$ variation.',
    items: [
      makeItem(
        'Standard Moments of Inertia ($I = kMR^2$)',
        [
          { eq: '$I_{\\text{ring}} = MR^2$', desc: 'Thin ring / hollow cylinder about central axis ($k = 1$)' },
          { eq: '$I_{\\text{disc}} = \\frac{1}{2}MR^2$', desc: 'Uniform disc / solid cylinder about central axis ($k = \\frac{1}{2}$)' },
          { eq: '$I_{\\text{hollow sphere}} = \\frac{2}{3}MR^2$', desc: 'Thin spherical shell about any diameter ($k = \\frac{2}{3}$)' },
          { eq: '$I_{\\text{solid sphere}} = \\frac{2}{5}MR^2$', desc: 'Uniform solid sphere about any diameter ($k = \\frac{2}{5}$)' }
        ],
        'Rod about center: $\\frac{1}{12}ML^2$; about end: $\\frac{1}{3}ML^2$. Parallel axis: $I = I_{\\text{cm}} + Md^2$.'
      ),
      {
        label: 'Pure Rolling Down an Incline ($\\theta$)',
        formula: '$a = \\frac{g\\sin\\theta}{1 + k}, \\quad f_s = \\frac{k\\,mg\\sin\\theta}{1 + k}, \\quad \\mu_{\\min} = \\frac{k\\tan\\theta}{1 + k}$',
        note: 'Where $k = I_{\\text{cm}}/(MR^2)$. Solid sphere ($k=2/5$) reaches bottom fastest, ring ($k=1$) slowest.'
      },
      {
        label: 'Angular Momentum & Kinetic Energy',
        formula: '$\\vec{L} = \\vec{r}\\times\\vec{p} + I_{\\text{cm}}\\vec{\\omega}, \\quad K_{\\text{total}} = \\frac{1}{2}mv_{\\text{cm}}^2\\left(1 + \\frac{I_{\\text{cm}}}{mR^2}\\right)$',
        note: 'Conserve $L$ whenever $\\tau_{\\text{ext}} = 0$ about the chosen fixed axis/point.'
      },
      {
        label: 'Variation of $g$ (Height & Depth)',
        formula: '$g_h = \\frac{g}{(1+h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right), \\quad g_d = g\\left(1 - \\frac{d}{R}\\right)$',
        note: 'Exact height formula MUST be used if $h$ is comparable to $R$ (e.g. $h = R/2$ or $h = R$).'
      },
      {
        label: 'Escape, Orbital Velocity & Satellites',
        formula: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}, \\quad v_o = \\sqrt{\\frac{GM}{r}}, \\quad E = -\\frac{GMm}{2r}, \\quad T^2 = \\frac{4\\pi^2}{GM}r^3$',
        note: 'For a satellite near Earth\'s surface: $v_e = \\sqrt{2}\\,v_o$. Total energy $E = -K = U/2$.'
      }
    ],
    traps: [
      'Never use $g_h = g(1 - 2h/R)$ when $h > 0.05R$ — JEE loves $h = R/2$ or $h = R$ to catch students using the approximation!',
      'Perpendicular axis theorem ($I_z = I_x + I_y$) works ONLY for planar (2D) laminae, NOT 3D bodies.'
    ]
  },
  {
    id: 'phy-semiconductors',
    syllabusId: 'phy-semiconductors',
    subject: 'physics',
    title: 'Semiconductors, Units/Errors & Fluids/SHM',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Quick-win high-accuracy chapters that save time for tougher Maths questions.',
    items: [
      {
        label: 'Semiconductors & Zener Diode',
        formula: '$n_e n_h = n_i^2, \\quad \\sigma = e(n_e \\mu_e + n_h \\mu_h), \\quad I_S = I_Z + I_L$',
        note: 'Zener breakdown regulates voltage across load $R_L$: $I_L = V_Z / R_L$ and $I_S = (V_{\\text{in}} - V_Z)/R_S$.'
      },
      {
        label: 'Logic Gates & De Morgan\'s Laws',
        formula: '$\\overline{A + B} = \\bar{A}\\cdot\\bar{B}, \\quad \\overline{A\\cdot B} = \\bar{A} + \\bar{B}$',
        note: 'NAND and NOR are universal gates. Check output truth table with $(0,0), (0,1), (1,0), (1,1)$ — fastest and zero-error method!'
      },
      {
        label: 'Error Propagation & Vernier/Screw Gauge',
        formula: 'If $Z = \\frac{A^p B^q}{C^r}$: $\\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}$',
        note: 'Vernier LC $= 1\\text{ MSD} - 1\\text{ VSD}$. Screw Gauge LC $= \\frac{\\text{Pitch}}{\\text{No. of CSD}}$. True Reading $= \\text{Observed} - \\text{Zero Error}$.'
      },
      {
        label: 'Fluids: Terminal Velocity & Excess Pressure',
        formula: '$v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}, \\quad \\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{bubble}} = \\frac{4T}{R}, \\quad h = \\frac{2T\\cos\\theta}{\\rho g r}$',
        note: 'Elastic energy density in stretched wire: $u = \\frac{1}{2}\\times\\text{stress}\\times\\text{strain} = \\frac{1}{2}Y(\\text{strain})^2$.'
      },
      {
        label: 'SHM Essentials',
        formula: '$v = \\omega\\sqrt{A^2 - x^2}, \\quad a = -\\omega^2 x, \\quad T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{pend}} = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}$',
        note: 'Time from $x=0$ to $A/2$ is $T/12$; from $A/2$ to $A$ is $T/6$. Spring cut into $n$ equal parts: each part has $k\' = nk$.'
      }
    ],
    traps: [
      'In error propagation, ALL powers ADD with positive signs — even quantities in the denominator!',
      'Soap bubble in air has TWO free surfaces ($\\Delta P = 4T/R$), whereas an air bubble INSIDE liquid has only ONE surface ($\\Delta P = 2T/R$).'
    ]
  }
];
