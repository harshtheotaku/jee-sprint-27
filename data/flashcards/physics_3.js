export const PHYSICS_FC_3 = [
  // ==================== 1. ELECTROMAGNETIC INDUCTION (EMI) (36 cards) ====================
  {
    id: 'phy-emi-01',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Define magnetic flux $\\Phi_B$ for uniform and non-uniform magnetic fields, and state its SI unit and dimensions.',
    back: 'Uniform $\\vec{B}$: $\\Phi_B = \\vec{B}\\cdot\\vec{A} = BA\\cos\\theta$, where $\\theta$ is the angle between $\\vec{B}$ and the area vector $\\vec{A}$ (normal to surface).\nNon-uniform $\\vec{B}$: $\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$.\nSI unit: weber ($\\text{Wb} = \\text{T}\\cdot\\text{m}^2 = \\text{V}\\cdot\\text{s}$), scalar; dimensions $[ML^2T^{-2}A^{-1}]$.'
  },
  {
    id: 'phy-emi-02',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'JEE Trap',
    front: 'A coil of area $A$ is placed with its PLANE making an angle $\\alpha$ with a uniform magnetic field $B$. What is the magnetic flux through the coil?',
    back: '$\\Phi_B = BA\\sin\\alpha$ (NOT $BA\\cos\\alpha$!).\n\nThe angle $\\theta$ in $\\Phi = BA\\cos\\theta$ is between $\\vec{B}$ and the NORMAL to the plane, so $\\theta = 90^\\circ - \\alpha$. Flux is maximum when the plane is perpendicular to $\\vec{B}$ ($\\alpha = 90^\\circ$).'
  },
  {
    id: 'phy-emi-03',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'State Faraday\'s law of electromagnetic induction for instantaneous and average induced EMF in an $N$-turn coil.',
    back: 'Instantaneous EMF: $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$\nAverage EMF over $\\Delta t$: $\\varepsilon_{\\text{avg}} = -N\\frac{\\Delta\\Phi_B}{\\Delta t} = -N\\frac{\\Phi_2 - \\Phi_1}{\\Delta t}$.\n\nThe negative sign represents Lenz\'s law.'
  },
  {
    id: 'phy-emi-04',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Concept',
    front: 'State Lenz\'s law and identify the fundamental conservation law on which it is based.',
    back: 'Lenz\'s law: The polarity of induced EMF is such that it tends to produce a current that OPPOSES the CHANGE in magnetic flux that produced it.\n\nIt is a direct consequence of the **Law of Conservation of Energy** (mechanical work done against the opposing magnetic force converts into electrical/Joule heat energy).'
  },
  {
    id: 'phy-emi-05',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'What is the total induced charge $q$ flowing through a closed $N$-turn coil of resistance $R$ when magnetic flux changes from $\\Phi_1$ to $\\Phi_2$?',
    back: '$q = \\int I\\,dt = \\frac{1}{R}\\int N\\left|\\frac{d\\Phi}{dt}\\right|dt = \\frac{N|\\Delta\\Phi|}{R}$\n\nKey JEE fact: Total induced charge $q$ depends ONLY on net flux change $|\\Delta\\Phi|$ and resistance $R$ — it is completely **INDEPENDENT of the time taken**!'
  },
  {
    id: 'phy-emi-06',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'JEE Trap',
    front: 'A copper ring and a wooden (or cut/slotted copper) ring of identical size are dropped in a non-uniform vertical magnetic field. Compare their induced EMF, induced current, and acceleration.',
    back: '• **Induced EMF**: IDENTICAL in both rings (depends only on $d\\Phi/dt$, independent of material or cut!).\n• **Induced current**: Non-zero in closed copper ring; ZERO in wooden/slotted ring.\n• **Acceleration**: Closed copper ring has $a < g$ (magnetic braking); wooden/slotted ring falls freely with $a = g$.'
  },
  {
    id: 'phy-emi-07',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'What is the general vector formula for motional EMF induced across a straight conducting rod of length $\\vec{L}$ moving at velocity $\\vec{v}$ in a uniform magnetic field $\\vec{B}$?',
    back: '$\\varepsilon = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}$\n\nWhen $\\vec{v} \\perp \\vec{B} \\perp \\vec{L}$: $\\varepsilon = Blv$.\nIf any two of $\\vec{v}, \\vec{B}, \\vec{L}$ are parallel (or coplanar), the scalar triple product is ZERO and $\\varepsilon = 0$!'
  },
  {
    id: 'phy-emi-08',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Concept',
    front: 'How do you determine which end of a moving conducting rod in a magnetic field is at HIGHER electric potential?',
    back: 'Free electrons experience Lorentz force $\\vec{F}_m = -e(\\vec{v}\\times\\vec{B})$ and accumulate at one end.\nTherefore, the end in the direction of $\\vec{v}\\times\\vec{B}$ becomes the **POSITIVE (higher potential)** terminal of the equivalent battery.'
  },
  {
    id: 'phy-emi-09',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A curved/bent wire (e.g., a semicircle of radius $R$ or L-shaped wire) translates with velocity $\\vec{v}$ in a uniform perpendicular magnetic field $\\vec{B}$. How do you quickly compute the motional EMF between its endpoints $A$ and $B$?',
    back: 'Replace the curved wire by a straight wire joining endpoints $A$ and $B$ with effective length $\\vec{L}_{\\text{eff}} = \\overrightarrow{AB}$:\n$\\varepsilon = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}_{\\text{eff}}$.\n\nFor a semicircle of radius $R$ moving perpendicular to its diameter: $\\varepsilon = B(2R)v$. For any **closed** rigid loop translating in uniform $\\vec{B}$, $\\vec{L}_{\\text{eff}} = 0 \\Rightarrow \\varepsilon_{\\text{net}} = 0$.'
  },
  {
    id: 'phy-emi-10',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'A rod of length $l$ slides at constant speed $v$ on frictionless parallel rails (total resistance $R$) in a perpendicular uniform field $B$. Find the current, external force required, and Joule heating power.',
    back: '• Induced EMF: $\\varepsilon = Blv$, Current: $I = \\frac{Blv}{R}$\n• Opposing magnetic force (so external force needed): $F = IlB = \\frac{B^2 l^2 v}{R}$\n• Mechanical power supplied = Thermal power dissipated: $P = Fv = I^2 R = \\frac{B^2 l^2 v^2}{R}$.'
  },
  {
    id: 'phy-emi-11',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'A horizontal conducting rod of mass $m$ and length $l$ falls vertically along smooth vertical rails connected by resistance $R$ in a horizontal field $B \\perp$ plane of rails. What is its terminal velocity $v_T$?',
    back: 'At terminal velocity, magnetic upward force balances gravity ($F_m = mg$):\n$\\frac{B^2 l^2 v_T}{R} = mg \\implies v_T = \\frac{mgR}{B^2 l^2}$.\n\nVelocity vs time: $v(t) = v_T\\left(1 - e^{-t/\\tau}\\right)$ with $\\tau = \\frac{mR}{B^2 l^2}$.'
  },
  {
    id: 'phy-emi-12',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A rod of mass $m$, length $l$ slides down smooth inclined rails (angle $\\theta$) in a **vertical** magnetic field $B$. What is its terminal speed $v_T$?',
    back: 'Normal component of $B$ to the incline is $B\\cos\\theta$, so $\\varepsilon = (B\\cos\\theta)lv$ and braking force along incline is $F_{\\text{brake}} = IlB\\cos\\theta = \\frac{B^2 l^2 v\\cos^2\\theta}{R}$.\nSetting $F_{\\text{brake}} = mg\\sin\\theta$:\n$v_T = \\frac{mgR\\sin\\theta}{B^2 l^2 \\cos^2\\theta}$.'
  },
  {
    id: 'phy-emi-13',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A rod of mass $m$, length $l$ slides on zero-resistance rails connected across an uncharged capacitor $C$ under a constant pulling force $F$ in perpendicular field $B$. What is the acceleration $a$ of the rod?',
    back: 'Charge on capacitor $q = C\\varepsilon = CBlv \\implies I = \\frac{dq}{dt} = CBl\\,a$.\nFrom $F - IlB = ma \\implies F - B^2 l^2 C a = ma$:\n$a = \\frac{F}{m + B^2 l^2 C}$ (CONSTANT acceleration — capacitor adds an effective mass $B^2 l^2 C$!).'
  },
  {
    id: 'phy-emi-14',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'What is the motional EMF induced between the ends of a conducting rod of length $L$ rotating about one end with angular velocity $\\omega$ in a uniform perpendicular magnetic field $B$?',
    back: '$\\varepsilon = \\int_0^L B(\\omega r)\\,dr = \\frac{1}{2}B\\omega L^2 = B\\,(\\pi L^2)\\,f$\n\nShortcut interpretation: $\\varepsilon = B \\times (\\text{area swept per second}) = B\\left(\\frac{1}{2}\\omega L^2\\right)$.'
  },
  {
    id: 'phy-emi-15',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A rod of total length $L = a + b$ rotates with angular speed $\\omega$ about a pivot at distance $a$ from end $A$ and $b$ from end $B$ in a perpendicular uniform field $B$. Find the potential difference $|V_A - V_B|$.',
    back: 'Both segments have their pivot at the same polarity relative to their tips, so their EMFs OPPOSE each other:\n$|V_A - V_B| = \\frac{1}{2}B\\omega|b^2 - a^2|$.\n\nSpecial case: If pivoted at the **midpoint** ($a = b = L/2$), $V_A - V_B = 0$!'
  },
  {
    id: 'phy-emi-16',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'JEE Trap',
    front: 'A metal wheel with $N$ radial spokes (each of length $R$) or a solid metal disc of radius $R$ rotates at angular speed $\\omega$ in a uniform perpendicular field $B$. How does the EMF between axle and rim depend on $N$?',
    back: '$\\varepsilon = \\frac{1}{2}B\\omega R^2$ — completely **INDEPENDENT of the number of spokes $N$**!\n\nAll $N$ spokes act as identical cells of EMF $\\frac{1}{2}B\\omega R^2$ connected in **PARALLEL** between the center and the rim (only equivalent internal resistance drops as $r/N$).'
  },
  {
    id: 'phy-emi-17',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Graph',
    front: 'A rectangular loop of width $b$ moves at constant speed $v$ into, completely inside, and out of a uniform magnetic field region of width $L > b$. Describe $\\Phi(t)$, $\\varepsilon(t)$, and magnetic force $F(t)$.',
    back: '• **Entering** ($0 < x < b$): $\\Phi$ increases linearly; $\\varepsilon = -Blv$ (const); $F$ opposes motion (left).\n• **Completely inside** ($b < x < L$): $\\Phi = \\text{max const}$; $\\varepsilon = 0$, $I = 0$, $F = 0$.\n• **Leaving** ($L < x < L+b$): $\\Phi$ decreases linearly; $\\varepsilon = +Blv$ (opposite polarity); $F$ STILL opposes motion (left)!'
  },
  {
    id: 'phy-emi-18',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Concept',
    front: 'An equilateral triangular loop enters a uniform perpendicular $B$-field at constant speed $v$ with its vertex first (base parallel to boundary). How does induced EMF vary with time $t$ while entering?',
    back: 'The effective length cutting field lines grows linearly with penetration $x = vt$: $l(x) = \\frac{2x}{\\sqrt{3}}$.\nThus $\\varepsilon(t) = B l(t) v = \\frac{2Bv^2}{\\sqrt{3}}\\,t \\propto t$ (linearly increasing), while flux $\\Phi(t) \\propto t^2$ (parabolic)!'
  },
  {
    id: 'phy-emi-19',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'NCERT Fact',
    front: 'What are eddy currents? How are unwanted eddy current losses minimized in transformers/motors, and list 4 useful applications.',
    back: 'Eddy currents are circulating currents induced in the bulk volume of solid conductors subjected to changing magnetic flux.\n• **Minimization**: Use **laminated cores** (thin insulated soft-iron sheets) or cut slots to increase resistance path.\n• **Applications**: Magnetic braking in trains, electromagnetic damping in galvanometers, induction furnaces, electric power meters.'
  },
  {
    id: 'phy-emi-20',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'A uniform magnetic field $B(t)$ is confined to a long cylindrical region of radius $R$ and changes at rate $\\frac{dB}{dt}$. Give the magnitude of the induced electric field $E(r)$ inside ($r < R$) and outside ($r > R$).',
    back: 'From $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$:\n• Inside ($r \\le R$): $E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right| \\propto r$\n• Outside ($r \\ge R$): $E_{\\text{out}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right| \\propto \\frac{1}{r}$\n\nField lines form concentric closed circles around the cylinder axis; $E$ is maximum at $r = R$.'
  },
  {
    id: 'phy-emi-21',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'JEE Trap',
    front: 'How does the induced electric field $\\vec{E}_{\\text{ind}}$ differ fundamentally from an electrostatic field $\\vec{E}_{\\text{es}}$?',
    back: '$\\vec{E}_{\\text{ind}}$ is **NON-CONSERVATIVE**:\n• $\\oint \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt} \\neq 0$ (field lines are closed loops, no starting/ending charges).\n• Scalar potential $V$ cannot be uniquely defined for $\\vec{E}_{\\text{ind}}$; work done depends on the path!\n• Two identical voltmeters placed on opposite sides of a changing $B$-field can read DIFFERENT values!'
  },
  {
    id: 'phy-emi-22',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A straight conducting wire $AB$ of length $L$ lies inside a circular region of changing magnetic field $B(t)$ at perpendicular distance $d$ from the center $O$. What is the induced EMF across $AB$?',
    back: 'Close the loop $OABO$: since $\\vec{E}_{\\text{ind}} \\perp$ radii $OA$ and $OB$, $\\int_O^A \\vec{E}\\cdot d\\vec{l} = \\int_B^O \\vec{E}\\cdot d\\vec{l} = 0$.\nHence $\\varepsilon_{AB} = \\text{Area}(\\triangle OAB)\\cdot\\left|\\frac{dB}{dt}\\right| = \\frac{1}{2}Ld\\left|\\frac{dB}{dt}\\right|$.'
  },
  {
    id: 'phy-emi-23',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Define self-inductance $L$ of a coil, write the self-induced EMF formula, and state what $L$ depends on.',
    back: '$N\\Phi_B = LI \\implies \\varepsilon = -L\\frac{dI}{dt}$.\nSI unit: henry ($\\text{H} = \\text{Wb/A} = \\text{V}\\cdot\\text{s/A} = \\Omega\\cdot\\text{s}$), dimensions $[ML^2T^{-2}A^{-2}]$.\n\n$L$ depends **ONLY** on geometry (shape, size, number of turns) and core permeability $\\mu_r$ — NEVER on current $I$!'
  },
  {
    id: 'phy-emi-24',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Write the self-inductance $L$ of a long air-core solenoid (length $l$, cross-section $A$, total turns $N$, turns/length $n = N/l$) and of a toroid (mean radius $R$).',
    back: '• **Long solenoid**: $L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$ (with core of relative permeability $\\mu_r$: multiply by $\\mu_r$).\n• **Toroid**: $L = \\frac{\\mu_0 N^2 A}{2\\pi R}$.\n\nNote: $L \\propto N^2$ for fixed length $l$ and area $A$!'
  },
  {
    id: 'phy-emi-25',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Define mutual inductance $M$ between two coils and state the reciprocity theorem.',
    back: '$N_2 \\Phi_{21} = M_{21} I_1 \\implies \\varepsilon_2 = -M_{21}\\frac{dI_1}{dt}$.\n**Reciprocity Theorem**: $M_{12} = M_{21} = M$ regardless of the relative sizes or shapes of the two coils.\n\nJEE tip: Always calculate $M$ by passing current through the coil whose $\\vec{B}$ is uniform over the other coil!'
  },
  {
    id: 'phy-emi-26',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'JEE Trap',
    front: 'Two long coaxial solenoids of equal length $l$ have radii $r_1 < r_2$ and turns per unit length $n_1, n_2$. What is their mutual inductance $M$?',
    back: '$M = \\mu_0 n_1 n_2 (\\pi r_1^2) l = \\frac{\\mu_0 N_1 N_2 (\\pi r_1^2)}{l}$.\n\n**Trap**: It ALWAYS uses the **SMALLER** cross-sectional area $\\pi r_1^2$ (inner solenoid area), never $\\pi r_2^2$, because magnetic flux is confined to the inner solenoid when it carries current!'
  },
  {
    id: 'phy-emi-27',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Find the mutual inductance $M$ of two concentric, coplanar circular loops of radii $r$ and $R$ with $r \\ll R$.',
    back: 'Pass current $I$ through the large loop $R$: field at center is $B = \\frac{\\mu_0 I}{2R}$ (nearly uniform over small loop $r$).\nFlux through small loop: $\\Phi = B(\\pi r^2) = \\frac{\\mu_0 \\pi r^2}{2R}I$.\nHence $M = \\frac{\\mu_0 \\pi r^2}{2R}$ (for $N_1, N_2$ turns, multiply by $N_1 N_2$).'
  },
  {
    id: 'phy-emi-28',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'What is the coefficient of coupling $k$ between two coils of self-inductances $L_1$ and $L_2$?',
    back: '$M = k\\sqrt{L_1 L_2}$, where $0 \\le k \\le 1$.\n• $k = 1$: tight coupling (100% flux linkage, e.g., ideal transformer or identical coaxial solenoids).\n• $k = 0$: zero coupling (e.g., axes of the two coils are mutually perpendicular).'
  },
  {
    id: 'phy-emi-29',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Give the equivalent inductance $L_{\\text{eq}}$ for two inductors $L_1, L_2$ in series and parallel, BOTH without and with mutual inductance $M$.',
    back: '• **Without mutual coupling ($M = 0$)**:\n  Series: $L_{\\text{eq}} = L_1 + L_2$ | Parallel: $\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2}$.\n• **With mutual coupling $M$**:\n  Series aiding: $L_{\\text{eq}} = L_1 + L_2 + 2M$\n  Series opposing: $L_{\\text{eq}} = L_1 + L_2 - 2M$\n  Parallel (aiding/opposing): $L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}$.'
  },
  {
    id: 'phy-emi-30',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'In a series LR growth circuit connected to DC battery $E$ at $t = 0$, write $I(t)$, inductor voltage $V_L(t)$, and time constant $\\tau$.',
    back: '• $I(t) = I_0\\left(1 - e^{-t/\\tau}\\right)$, where $I_0 = \\frac{E}{R}$ and $\\tau = \\frac{L}{R}$.\n• $V_L(t) = L\\frac{dI}{dt} = E\\,e^{-t/\\tau}$.\n• At $t = \\tau$: $I = 0.632\\,I_0$ and $V_L = 0.368\\,E$.\n• At $t = 0^+$: inductor acts as an **open switch** ($I = 0$); at $t \\to \\infty$: acts as a **short wire** ($V_L = 0$).'
  },
  {
    id: 'phy-emi-31',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'In an LR decay circuit (initial current $I_0$), write $I(t)$ and state the key continuity property of an ideal inductor.',
    back: '$I(t) = I_0\\,e^{-t/\\tau}$, where $\\tau = \\frac{L}{R}$. At $t = \\tau$, $I = 0.368\\,I_0$.\n\n**Continuity rule**: Current through an inductor CANNOT change instantaneously: $I_L(0^+) = I_L(0^-)$ (otherwise $L\\,dI/dt \\to \\infty$, causing sparks when opening an inductive switch!).'
  },
  {
    id: 'phy-emi-32',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'How do you find the time constant $\\tau$ of a multi-resistor DC circuit containing a single inductor $L$?',
    back: '$\\tau = \\frac{L}{R_{\\text{eq}}}$, where $R_{\\text{eq}}$ is the **Thevenin equivalent resistance** seen across the terminals of $L$ after shorting all ideal voltage sources (and opening current sources).\n\n(Just like $\\tau = R_{\\text{eq}}C$ in RC circuits, except $R_{\\text{eq}}$ is in the DENOMINATOR for LR!)'
  },
  {
    id: 'phy-emi-33',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Write the formulas for magnetic energy stored in an inductor $L$ carrying current $I$ and magnetic energy density $u_B$ in vacuum.',
    back: '• Stored energy: $U_B = \\frac{1}{2}LI^2$ (rate of storage: $\\frac{dU_B}{dt} = LI\\frac{dI}{dt}$).\n• Energy density: $u_B = \\frac{B^2}{2\\mu_0}$ (in medium $\\mu$: $\\frac{B^2}{2\\mu}$).\n\nAnalogy: $\\frac{1}{2}LI^2 \\leftrightarrow \\frac{1}{2}mv^2$ (inductance $L$ is electrical inertia!).'
  },
  {
    id: 'phy-emi-34',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'Give the instantaneous EMF equation of an AC generator ($N$ turns, area $A$, rotating at angular speed $\\omega$ in uniform field $B$). When is EMF maximum?',
    back: 'Flux $\\Phi = NBA\\cos(\\omega t) \\implies \\varepsilon = -\\frac{d\\Phi}{dt} = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(\\omega t)$.\nPeak EMF: $\\varepsilon_0 = NBA\\omega = 2\\pi f NBA$.\n\n**JEE Trap**: EMF is MAXIMUM when $\\Phi = 0$, i.e., when the **plane of the coil is PARALLEL to $\\vec{B}$**!'
  },
  {
    id: 'phy-emi-35',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Formula',
    front: 'A rectangular loop of length $l$ and width $b$ lies coplanar near an infinitely long straight wire carrying current $I$ at nearest distance $a$. Find the flux $\\Phi$ and mutual inductance $M$.',
    back: '$\\Phi = \\int_a^{a+b} \\frac{\\mu_0 I}{2\\pi x}\\,l\\,dx = \\frac{\\mu_0 I l}{2\\pi}\\ln\\left(\\frac{a+b}{a}\\right)$.\nTherefore, mutual inductance:\n$M = \\frac{\\Phi}{I} = \\frac{\\mu_0 l}{2\\pi}\\ln\\left(1 + \\frac{b}{a}\\right)$.'
  },
  {
    id: 'phy-emi-36',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'Electromagnetic Induction (EMI)',
    tag: 'Shortcut',
    front: 'A closed conducting loop of resistance $R$ is pulled completely out of a perpendicular uniform field $B$ (width $l$) at constant speed $v$, taking time $t$. How does the total heat dissipated $H$ depend on $v$ and $t$?',
    back: '$H = P\\cdot t = \\left(\\frac{B^2 l^2 v^2}{R}\\right)\\left(\\frac{b}{v}\\right) = \\frac{B^2 l^2 b v}{R} = \\frac{(\\Delta\\Phi)^2}{R\\,t}$.\n\nCrucial contrast: Induced charge $q = \\frac{\\Delta\\Phi}{R}$ is independent of speed $v$, whereas work done / heat dissipated $H \\propto v \\propto \\frac{1}{t}$ (pulling twice as fast dissipates TWICE the heat!).'
  },

  // ==================== 2. ALTERNATING CURRENT & EM WAVES (36 cards) ====================
  {
    id: 'phy-ac-01',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'What are the average values of sinusoidal AC $I = I_0\\sin\\omega t$ over a FULL cycle and over a POSITIVE HALF cycle?',
    back: '• **Full cycle** ($0$ to $T$): $I_{\\text{avg}} = 0$.\n• **Positive half cycle** ($0$ to $T/2$): $I_{\\text{avg}} = \\frac{2I_0}{\\pi} \\approx 0.637\\,I_0$.\n\nNote: Average of $\\sin\\omega t$ from $T/4$ to $3T/4$ is ZERO, not $2I_0/\\pi$!'
  },
  {
    id: 'phy-ac-02',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Define RMS value of an AC current and give $I_{\\text{rms}}$, form factor, and peak factor for a pure sine wave $I_0\\sin\\omega t$.',
    back: '$I_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T I^2\\,dt} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707\\,I_0$.\n• **Peak (crest) factor**: $\\frac{I_0}{I_{\\text{rms}}} = \\sqrt{2} \\approx 1.414$.\n• **Form factor**: $\\frac{I_{\\text{rms}}}{I_{\\text{avg, half}}} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$.\n(Domestic $220\\text{ V}$ AC has peak $V_0 = 220\\sqrt{2} \\approx 311\\text{ V}$!)'
  },
  {
    id: 'phy-ac-03',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Compare $I_{\\text{avg}}$ and $I_{\\text{rms}}$ for a HALF-WAVE rectified sine wave vs a FULL-WAVE rectified sine wave of peak $I_0$.',
    back: '• **Half-wave rectified** (zero for second half): $I_{\\text{avg}} = \\frac{I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{2}$.\n• **Full-wave rectified** ($|I_0\\sin\\omega t|$): $I_{\\text{avg}} = \\frac{2I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$.'
  },
  {
    id: 'phy-ac-04',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Shortcut',
    front: 'What is the RMS value of a mixed DC + AC signal $I(t) = I_{\\text{dc}} + I_1\\sin\\omega t + I_2\\cos\\omega t + I_3\\sin(2\\omega t)$?',
    back: 'Since $1, \\sin\\omega t, \\cos\\omega t, \\sin(2\\omega t)$ are mutually orthogonal over a period:\n$I_{\\text{rms}} = \\sqrt{I_{\\text{dc}}^2 + \\frac{I_1^2}{2} + \\frac{I_2^2}{2} + \\frac{I_3^2}{2}}$.\n\n**Trap**: If two same-frequency sine terms have phase difference $\\phi$ ($I_1\\sin\\omega t + I_2\\sin(\\omega t + \\phi)$), find resultant amplitude $I_0 = \\sqrt{I_1^2 + I_2^2 + 2I_1 I_2\\cos\\phi}$ first, then $I_{\\text{rms}} = I_0/\\sqrt{2}$!'
  },
  {
    id: 'phy-ac-05',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'JEE Trap',
    front: 'What do hot-wire (thermal) AC ammeters/voltmeters measure versus a moving-coil DC galvanometer connected to an AC supply?',
    back: '• **Hot-wire AC instruments** (heating $\\propto I^2$): measure **RMS values** ($I_{\\text{rms}}, V_{\\text{rms}}$), with a non-uniform (quadratic) scale.\n• **Moving-coil DC meter** (torque $\\propto I$): measures **average value**, which is **ZERO** for symmetric pure AC!'
  },
  {
    id: 'phy-ac-06',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'Summarize the phase relation between $V$ and $I$, reactance, and average power for pure $R$, pure $L$, and pure $C$ AC circuits.',
    back: '• **Pure $R$**: $V, I$ in phase ($\\phi = 0$); resistance $R$ independent of $f$; $P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}$.\n• **Pure $L$**: $V$ leads $I$ by $\\pi/2$; $X_L = \\omega L = 2\\pi f L$; $P_{\\text{avg}} = 0$.\n• **Pure $C$**: $I$ leads $V$ by $\\pi/2$; $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$; $P_{\\text{avg}} = 0$.\n(Mnemonic: **CIVIL** — in C, I leads V; in L, V leads I!)'
  },
  {
    id: 'phy-ac-07',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'How do an ideal inductor $L$ and an ideal capacitor $C$ behave for DC ($f = 0$) vs very high-frequency AC ($f \\to \\infty$)?',
    back: '• **Inductor** ($X_L = 2\\pi f L$): Passes DC freely ($X_L = 0$, short) and blocks high-frequency AC ($X_L \\to \\infty$).\n• **Capacitor** ($X_C = \\frac{1}{2\\pi f C}$): Blocks steady DC ($X_C \\to \\infty$, open) and passes high-frequency AC easily ($X_C \\to 0$).'
  },
  {
    id: 'phy-ac-08',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Write the impedance $Z$, phase angle $\\phi$, and voltage phasor relation for series RL and series RC circuits.',
    back: '• **Series RL**: $Z = \\sqrt{R^2 + X_L^2}$, $\\tan\\phi = \\frac{X_L}{R}$ ($V$ leads $I$), $V = \\sqrt{V_R^2 + V_L^2}$.\n• **Series RC**: $Z = \\sqrt{R^2 + X_C^2}$, $\\tan\\phi = \\frac{X_C}{R}$ ($I$ leads $V$), $V = \\sqrt{V_R^2 + V_C^2}$.'
  },
  {
    id: 'phy-ac-09',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Give the impedance $Z$, phase angle $\\phi$, and resultant RMS voltage for a series LCR circuit driven at angular frequency $\\omega$.',
    back: '$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}$\n$\\tan\\phi = \\frac{X_L - X_C}{R} = \\frac{V_L - V_C}{V_R}$ ($\\phi > 0 \\Rightarrow V$ leads $I$).\n$V_{\\text{rms}} = \\sqrt{V_R^2 + (V_L - V_C)^2}$.'
  },
  {
    id: 'phy-ac-10',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'JEE Trap',
    front: 'In a series LCR circuit connected to a $220\\text{ V}$ AC source, voltmeters across $L$ and $C$ each read $300\\text{ V}$. Is this physically possible, and what does the voltmeter across $R$ read?',
    back: '**YES!** Because $V_L$ and $V_C$ are $180^\\circ$ out of phase, they cancel each other!\n$V_{\\text{source}} = \\sqrt{V_R^2 + (V_L - V_C)^2} \\implies 220 = \\sqrt{V_R^2 + (300 - 300)^2} \\implies V_R = 220\\text{ V}$.\n(In fact, at resonance $V_L = V_C = Q\\,V_{\\text{source}}$ can be many times $V_{\\text{source}}$!)'
  },
  {
    id: 'phy-ac-11',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Graph',
    front: 'State the condition and all key properties of a series LCR circuit at RESONANCE.',
    back: 'Condition: $X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.\n• Impedance is MINIMUM: $Z_{\\min} = R$.\n• Current is MAXIMUM: $I_{\\max} = V/R$.\n• Phase angle $\\phi = 0$, power factor $\\cos\\phi = 1$ (purely resistive behavior).\n• Average power is MAXIMUM: $P_{\\max} = V_{\\text{rms}}^2/R$.',
    diagram: 'phy-lcr-resonance'
  },
  {
    id: 'phy-ac-12',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Graph',
    front: 'Look at the series LCR resonance curve. How do the peak height, resonant frequency $\\omega_0$, and sharpness change if resistance $R$ is DOUBLED (keeping $L, C$ fixed)?',
    back: '• **Resonant frequency $\\omega_0 = 1/\\sqrt{LC}$**: UNCHANGED!\n• **Peak current $I_{\\max} = V_0/R$**: HALVED.\n• **Bandwidth $\\Delta\\omega = R/L$**: DOUBLED (curve becomes flatter/broader, Q-factor HALVED).',
    frontDiagram: 'phy-lcr-resonance'
  },
  {
    id: 'phy-ac-13',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'In a series LCR circuit, how does the nature of the circuit (inductive vs capacitive) depend on driving frequency $\\omega$ relative to $\\omega_0$?',
    back: '• For $\\omega < \\omega_0$: $X_C > X_L$ $\\Rightarrow$ circuit is **capacitive** ($I$ leads $V$).\n• For $\\omega = \\omega_0$: $X_L = X_C$ $\\Rightarrow$ purely **resistive** ($\\phi = 0$).\n• For $\\omega > \\omega_0$: $X_L > X_C$ $\\Rightarrow$ circuit is **inductive** ($V$ leads $I$).'
  },
  {
    id: 'phy-ac-14',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Define half-power frequencies $\\omega_1, \\omega_2$ and bandwidth $\\Delta\\omega$ of a series LCR circuit.',
    back: 'At $\\omega_1, \\omega_2$, power drops to $P_{\\max}/2$, so $I = I_{\\max}/\\sqrt{2}$, $Z = \\sqrt{2}R$, $|X_L - X_C| = R$, and $\\phi = \\pm 45^\\circ$.\n• **Bandwidth**: $\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}$ (in Hz: $\\Delta f = \\frac{R}{2\\pi L}$).\n• **Exact geometric relation**: $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$.'
  },
  {
    id: 'phy-ac-15',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Give all equivalent formulas for the Quality Factor ($Q$-factor) of a series LCR circuit.',
    back: '$Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 CR} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$\n\nPhysical meaning: $Q$ is dimensionless and measures **sharpness of resonance** (selectivity) as well as voltage magnification at resonance ($V_L = V_C = Q\\,V_{\\text{source}}$).'
  },
  {
    id: 'phy-ac-16',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Write all formulas for average power $P_{\\text{avg}}$ in an AC circuit and define power factor.',
    back: '$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = \\frac{V_0 I_0}{2}\\cos\\phi = I_{\\text{rms}}^2 R = \\frac{V_{\\text{rms}}^2 R}{Z^2}$\n\n**Power factor**: $\\cos\\phi = \\frac{R}{Z} = \\frac{\\text{True power}}{\\text{Apparent power}}$. Note that ALL average power is dissipated exclusively in the resistor $R$!'
  },
  {
    id: 'phy-ac-17',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'What is wattless current and how is a choke coil used in AC circuits?',
    back: '• **Wattless current**: The component $I_{\\text{rms}}\\sin\\phi$ (quadrature to $V$), which consumes ZERO average power over a cycle.\n• **Choke coil**: A high-$L$, negligible-$R$ inductor used to reduce AC current with almost zero Joule heat loss ($\\cos\\phi = R/\\sqrt{R^2 + X_L^2} \\approx 0$), unlike a series resistor.'
  },
  {
    id: 'phy-ac-18',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'In an ideal LC circuit (capacitor initially charged to $q_0$), write $q(t)$, $I(t)$, oscillation frequency $\\omega$, and the frequency at which electric/magnetic energies oscillate.',
    back: '$\\frac{d^2 q}{dt^2} + \\frac{1}{LC}q = 0 \\implies \\omega = \\frac{1}{\\sqrt{LC}}$, $q(t) = q_0\\cos(\\omega t)$, $I(t) = -I_0\\sin(\\omega t)$ where $I_0 = \\omega q_0$.\nTotal energy: $U = \\frac{q_0^2}{2C} = \\frac{1}{2}LI_0^2$.\n\n**JEE Trap**: While $q$ and $I$ oscillate at frequency $f$, the energies $U_E \\propto \\cos^2\\omega t$ and $U_B \\propto \\sin^2\\omega t$ oscillate at **$2f$**! Equal energies ($U_E = U_B$) occur at $t = T/8, 3T/8, \\dots$'
  },
  {
    id: 'phy-ac-19',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'State the transformer turns ratio equation for an ideal transformer and the condition for step-up vs step-down.',
    back: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k$ (since $P_{\\text{in}} = P_{\\text{out}} \\Rightarrow V_p I_p = V_s I_s$).\n• **Step-up**: $N_s > N_p \\Rightarrow V_s > V_p$ and $I_s < I_p$.\n• **Step-down**: $N_s < N_p \\Rightarrow V_s < V_p$ and $I_s > I_p$.\n• Works ONLY on AC (mutual induction requires changing flux); DC produces $V_s = 0$ and can burn the primary!'
  },
  {
    id: 'phy-ac-20',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'NCERT Fact',
    front: 'Write the efficiency formula of a practical transformer and list its 4 main energy losses with their remedies.',
    back: '$\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{V_s I_s}{V_p I_p}$ (load current $I_s = V_s/R_L$).\n1. **Flux leakage**: Wind primary & secondary concentrically on closed soft-iron core.\n2. **Copper ($I^2R$) loss**: Use thick low-resistance copper wire.\n3. **Eddy current loss**: Use **laminated** iron core.\n4. **Hysteresis loss**: Use soft iron core with narrow hysteresis loop (low retentivity/coercivity).'
  },
  {
    id: 'phy-ac-21',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Why is electrical power transmitted over long distances at very HIGH voltage?',
    back: 'For fixed transmitted power $P = VI$ through cables of resistance $R_c$:\n$P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2} \\propto \\frac{1}{V^2}$.\n\nStepping up voltage by a factor of $10$ reduces transmission heat loss by a factor of **$100$**!'
  },
  {
    id: 'phy-ac-22',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Define Maxwell\'s displacement current $I_d$ and compare it with conduction current $I_c$ in a charging parallel-plate capacitor.',
    back: '$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\varepsilon_0 A\\frac{dE}{dt} = C\\frac{dV}{dt}$.\n\nInside the gap of a charging capacitor, $I_c = 0$ and $I_d = I(t)$; in the connecting wires, $I_d = 0$ and $I_c = I(t)$. Thus the sum $I_c + I_d$ is continuous everywhere!'
  },
  {
    id: 'phy-ac-23',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'A parallel-plate capacitor with circular plates of radius $R$ is being charged by a current $I$. Find the induced magnetic field $B(r)$ between the plates for $r < R$ and $r > R$.',
    back: 'By Ampere-Maxwell law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{d,\\text{enc}}$:\n• Inside ($r \\le R$): $B = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$ (same form as inside a solid current-carrying wire!).\n• Outside ($r \\ge R$): $B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}$.'
  },
  {
    id: 'phy-ac-24',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Write all 4 of Maxwell\'s equations in integral form (in vacuum).',
    back: '1. **Gauss\'s law (E)**: $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$\n2. **Gauss\'s law (B)**: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$\n3. **Faraday\'s law**: $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$\n4. **Ampere-Maxwell law**: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$.'
  },
  {
    id: 'phy-ac-25',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Give the speed of an EM wave in vacuum ($c$) and in a non-conducting medium of permittivity $\\varepsilon = \\varepsilon_r\\varepsilon_0$ and permeability $\\mu = \\mu_r\\mu_0$.',
    back: '• **Vacuum**: $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times 10^8\\text{ m/s}$.\n• **Medium**: $v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\frac{c}{n}$, so refractive index $n = \\sqrt{\\mu_r\\varepsilon_r}$.\n\nCheck dimensions: $[(\\mu_0\\varepsilon_0)^{-1/2}] = [LT^{-1}]$.'
  },
  {
    id: 'phy-ac-26',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'State the orientation, phase relation, and amplitude ratio of $\\vec{E}$ and $\\vec{B}$ in a plane progressive EM wave.',
    back: '• **Transverse**: $\\vec{E} \\perp \\vec{B} \\perp \\hat{k}$ (direction of propagation).\n• **Direction rule**: $\\hat{E}\\times\\hat{B} = \\hat{k}$ (propagation direction).\n• **Phase**: $\\vec{E}$ and $\\vec{B}$ oscillate **IN PHASE** ($\\Delta\\phi = 0$, reach zero and maxima simultaneously!).\n• **Ratio**: $\\frac{E_0}{B_0} = \\frac{E(x,t)}{B(x,t)} = c$ (in vacuum) or $v$ (in medium).'
  },
  {
    id: 'phy-ac-27',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Shortcut',
    front: 'Given $\\vec{E} = E_0\\sin(kx - \\omega t)\\,\\hat{j}$ for an EM wave in vacuum, immediately write the complete expression for $\\vec{B}(x,t)$.',
    back: '1. Propagation is $+\\hat{i}$ (from $kx - \\omega t$).\n2. $\\hat{E}\\times\\hat{B} = \\hat{i} \\implies \\hat{j}\\times\\hat{B} = \\hat{i} \\implies \\hat{B} = +\\hat{k}$.\n3. Amplitude $B_0 = E_0/c$, same phase.\nResult: $\\vec{B} = \\frac{E_0}{c}\\sin(kx - \\omega t)\\,\\hat{k}$.'
  },
  {
    id: 'phy-ac-28',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Write the average electric, magnetic, and TOTAL energy densities of a plane EM wave in vacuum.',
    back: '• $u_{E,\\text{avg}} = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2$\n• $u_{B,\\text{avg}} = \\frac{B_0^2}{4\\mu_0} = \\frac{B_{\\text{rms}}^2}{2\\mu_0}$\n• Equal sharing: $u_E = u_B$ at EVERY instant and on average!\n• **Total average energy density**: $u_{\\text{avg}} = u_{E,\\text{avg}} + u_{B,\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_0^2}{2\\mu_0}$.'
  },
  {
    id: 'phy-ac-29',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'Define the Poynting vector $\\vec{S}$ and write all forms of the average intensity $I$ of a plane EM wave.',
    back: 'Poynting vector (power per unit area): $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$.\nAverage intensity:\n$I = \\langle S \\rangle = u_{\\text{avg}}\\,c = \\frac{1}{2}\\varepsilon_0 c E_0^2 = \\varepsilon_0 c E_{\\text{rms}}^2 = \\frac{c B_0^2}{2\\mu_0} = \\frac{E_0 B_0}{2\\mu_0}$.'
  },
  {
    id: 'phy-ac-30',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'What is the momentum transferred and radiation pressure exerted by an EM wave of intensity $I$ falling normally on an absorbing vs reflecting surface?',
    back: '• **Perfectly absorbing** ($R = 0$): momentum $p = \\frac{U}{c}$, $P_{\\text{rad}} = \\frac{I}{c}$, force $F = \\frac{IA}{c}$.\n• **Perfectly reflecting** ($R = 1$): momentum $p = \\frac{2U}{c}$, $P_{\\text{rad}} = \\frac{2I}{c}$, force $F = \\frac{2IA}{c}$.\n• **Partial reflectivity $R$**: $P_{\\text{rad}} = (1 + R)\\frac{I}{c}$.'
  },
  {
    id: 'phy-ac-31',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'NCERT Fact',
    front: 'Arrange the 7 regions of the electromagnetic spectrum in order of DECREASING wavelength (INCREASING frequency & photon energy).',
    back: '**Radio** ($>0.1\\text{ m}$) $\\to$ **Microwaves** ($0.1\\text{ m}$–$1\\text{ mm}$) $\\to$ **Infrared** ($1\\text{ mm}$–$700\\text{ nm}$) $\\to$ **Visible** ($700$–$400\\text{ nm}$) $\\to$ **UV** ($400$–$1\\text{ nm}$) $\\to$ **X-rays** ($1$–$10^{-3}\\text{ nm}$) $\\to$ **Gamma rays** ($<10^{-3}\\text{ nm}$).\n(Mnemonic: **R**ich **M**en **I**n **V**egas **U**se **X**pensive **G**adgets.)'
  },
  {
    id: 'phy-ac-32',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'NCERT Fact',
    front: 'State the production sources and key NCERT applications of Radio waves, Microwaves, and Infrared waves.',
    back: '• **Radio**: Accelerated charges in antennas; AM/FM broadcasting, TV, cellular phones.\n• **Microwaves**: Klystron/magnetron/Gunn diodes; radar speed guns, aircraft navigation, microwave ovens (frequency matches resonant frequency of water molecules).\n• **Infrared ("heat waves")**: Vibrating atoms/molecules; greenhouse effect, TV remotes, night-vision cameras, physical therapy.'
  },
  {
    id: 'phy-ac-33',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'NCERT Fact',
    front: 'State the production sources and key NCERT applications of UV rays, X-rays, and Gamma rays.',
    back: '• **UV**: Inner-shell/valence transitions, welding arcs, sun; LASIK eye surgery, UV water purifiers, absorbed by ozone layer & ordinary glass.\n• **X-rays**: Fast electrons hitting heavy metal target; medical diagnostics, crystal structure study.\n• **Gamma rays**: Radioactive nuclear decay; cancer radiotherapy, sterilizing medical tools.'
  },
  {
    id: 'phy-ac-34',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Concept',
    front: 'What produces an electromagnetic wave? Can a charge moving at constant velocity produce an EM wave?',
    back: 'An **ACCELERATED charge** (e.g., oscillating charge) radiates EM waves of the same frequency as its oscillation.\n• Stationary charge: static $\\vec{E}$ only.\n• Uniform velocity charge: $\\vec{E}$ and $\\vec{B}$, **NO EM radiation**!\n• Accelerated charge: radiates EM waves.'
  },
  {
    id: 'phy-ac-35',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'JEE Trap',
    front: 'In a series LCR circuit at resonance, an iron rod is suddenly inserted inside the inductor coil. What happens to the bulb brightness (current)?',
    back: 'Inserting iron increases $\\mu_r \\implies L$ increases $\\implies X_L = \\omega L$ increases!\nSince previously $X_L = X_C$, now $X_L > X_C$, so impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ **INCREASES** and current (bulb brightness) **DECREASES**!'
  },
  {
    id: 'phy-ac-36',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'Alternating Current & EM Waves',
    tag: 'Formula',
    front: 'A point source radiates EM waves isotropically with average power $P$. What are the intensity $I$ and peak electric field $E_0$ at distance $r$?',
    back: '$I = \\frac{P}{4\\pi r^2} = \\frac{1}{2}\\varepsilon_0 c E_0^2 \\implies E_0 = \\sqrt{\\frac{2I}{\\varepsilon_0 c}} = \\sqrt{\\frac{P}{2\\pi\\varepsilon_0 c\\,r^2}}$.\n\nNotice $I \\propto \\frac{1}{r^2}$, while $E_0 \\propto \\frac{1}{r}$ and $B_0 \\propto \\frac{1}{r}$!'
  },

  // ==================== 3. RAY OPTICS & OPTICAL INSTRUMENTS (36 cards) ====================
  {
    id: 'phy-ray-01',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the law of reflection in vector form and the angle of deviation $\\delta$ produced by a single plane mirror.',
    back: '• **Vector form**: $\\hat{r} = \\hat{i} - 2(\\hat{i}\\cdot\\hat{n})\\hat{n}$, where $\\hat{i}, \\hat{r}, \\hat{n}$ are unit vectors along incident ray, reflected ray, and mirror normal.\n• **Deviation**: $\\delta = 180^\\circ - 2i = 2\\alpha$ (where $\\alpha = 90^\\circ - i$ is the glancing angle).'
  },
  {
    id: 'phy-ray-02',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Concept',
    front: 'Keeping the incident ray fixed, if a plane mirror is rotated by angle $\\theta$ about an axis in its plane, by what angle does the reflected ray rotate?',
    back: 'The reflected ray rotates by **$2\\theta$** in the SAME sense as the mirror rotation!\n(If the mirror rotates at angular velocity $\\omega$, the reflected ray rotates at $2\\omega$.)'
  },
  {
    id: 'phy-ray-03',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Two plane mirrors are inclined at angle $\\theta$. Give (a) net deviation after one reflection from each mirror, and (b) the number of images $N$ formed of an object between them.',
    back: '(a) **Net deviation**: $\\delta = 360^\\circ - 2\\theta$ (INDEPENDENT of angle of incidence $i$!). For $\\theta = 90^\\circ$, $\\delta = 180^\\circ$ (retroreflector).\n(b) Let $m = 360^\\circ/\\theta$:\n• If $m$ is **even**: $N = m - 1$ (always).\n• If $m$ is **odd**: $N = m - 1$ (if object is on angle bisector), $N = m$ (if off bisector).\n• If $m$ is fractional: $N = \\lfloor m \\rfloor$ (use circle method for exact check).'
  },
  {
    id: 'phy-ray-04',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Give the image velocity components in a moving plane mirror (object velocity $\\vec{v}_O$, mirror velocity $\\vec{v}_M$), and the minimum mirror height to see one\'s full body of height $H$.',
    back: '• **Perpendicular to mirror**: $v_{I,\\perp} = 2v_{M,\\perp} - v_{O,\\perp}$ (so $v_{I/M,\\perp} = -v_{O/M,\\perp}$).\n• **Parallel to mirror**: $v_{I,\\parallel} = v_{O,\\parallel}$ (unaffected by mirror motion in its own plane!).\n• **Minimum height** of plane mirror to see full height $H$: **$H/2$** (independent of distance from mirror!).'
  },
  {
    id: 'phy-ray-05',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the spherical mirror formula (with Cartesian sign convention) and the exact focal length formula for a non-paraxial (marginal) ray incident at angle $\\theta$ to the radius.',
    back: '• **Paraxial mirror formula**: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, with $f = \\frac{R}{2}$ ($f < 0$ for concave, $f > 0$ for convex).\n• **Marginal ray** parallel to axis at angle $\\theta$: intersects principal axis at distance $x = R - \\frac{R}{2\\cos\\theta}$ from pole (reduces to $R/2$ as $\\theta \\to 0$).'
  },
  {
    id: 'phy-ray-06',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Give all forms of transverse magnification $m$, longitudinal magnification $m_L$ (small object), and axial image velocity in a spherical mirror.',
    back: '• **Transverse**: $m = \\frac{h_i}{h_o} = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$.\n• **Longitudinal** (small axial rod $du$): $m_L = \\frac{dv}{du} = -\\frac{v^2}{u^2} = -m^2$.\n• **Axial velocity**: $v_{I/M} = -m^2\\,v_{O/M}$ (real object & real image always move in opposite directions!).'
  },
  {
    id: 'phy-ray-07',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Shortcut',
    front: 'State Newton\'s formula for spherical mirrors and thin lenses.',
    back: '$x_1 x_2 = f^2$\n\nHere $x_1$ is object distance from the focus ($u - f$) and $x_2$ is image distance from the focus ($v - f$); for a lens, $x_1$ from $F_1$ and $x_2$ from $F_2$. Both $x_1, x_2$ have the same sign for real images!'
  },
  {
    id: 'phy-ray-08',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Concept',
    front: 'For a real object, what kind of images can a CONVEX mirror form vs a CONCAVE mirror?',
    back: '• **Convex mirror**: ALWAYS forms a **virtual, erect, diminished** image located between pole $P$ and focus $F$ ($0 < m < 1$). Used as rear-view mirrors (wider field of view).\n• **Concave mirror**: Forms real inverted images when $u > f$ (magnified for $f < u < 2f$, diminished for $u > 2f$) and a **virtual, erect, magnified** image when $u < f$ (shaving/dentist mirror).'
  },
  {
    id: 'phy-ray-09',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'State Snell\'s law and how speed $v$, wavelength $\\lambda$, and frequency $\\nu$ of light change on entering a medium of refractive index $\\mu$.',
    back: '$\\mu_1\\sin i = \\mu_2\\sin r$ (in vector form: $\\mu_1(\\hat{i}\\times\\hat{n}) = \\mu_2(\\hat{r}\\times\\hat{n})$).\n• Speed: $v = c/\\mu$ (decreases).\n• Wavelength: $\\lambda = \\lambda_0/\\mu$ (decreases).\n• **Frequency $\\nu$ (and color sensation)**: **UNCHANGED** (depends only on the source!).'
  },
  {
    id: 'phy-ray-10',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the formulas for apparent depth and normal shift produced by a parallel glass slab of thickness $t$ and refractive index $\\mu$ (in air).',
    back: '• **Apparent depth** (object in $\\mu_1$, observer in $\\mu_2$, near-normal): $d_{\\text{app}} = d_{\\text{real}}\\cdot\\frac{\\mu_2}{\\mu_1}$.\n• **Normal shift** by slab of thickness $t$ in air: $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)$, ALWAYS shifted in the **direction of incident rays** (closer to observer for real object) and independent of object-slab distance!'
  },
  {
    id: 'phy-ray-11',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Shortcut',
    front: 'Give the apparent depth of an object seen through multiple parallel immiscible liquid layers ($t_1,\\mu_1; t_2,\\mu_2; \\dots$), and the apparent speed of a bird seen by a fish in water ($\\mu$).',
    back: '• **Multi-layer apparent depth** (viewed from air): $d_{\\text{app}} = \\frac{t_1}{\\mu_1} + \\frac{t_2}{\\mu_2} + \\dots$, total shift $= \\sum t_i\\left(1 - \\frac{1}{\\mu_i}\\right)$.\n• **Bird–Fish**: Bird at height $h$ appears at $\\mu h$ to fish ($v_{\\text{bird, app}} = \\mu v_{\\text{bird}}$). Fish at depth $d$ appears at $d/\\mu$ to bird ($v_{\\text{fish, app}} = v_{\\text{fish}}/\\mu$).'
  },
  {
    id: 'phy-ray-12',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'What is the lateral shift (sideways displacement) $d$ of a ray passing obliquely through a parallel glass slab of thickness $t$ and refractive index $\\mu$?',
    back: '$d = \\frac{t\\sin(i - r)}{\\cos r}$\n\nFor small angle of incidence $i$ (in radians): $d \\approx t\\,i\\left(1 - \\frac{1}{\\mu}\\right)$.\nNote: Emergent ray is **parallel** to the incident ray (net deviation $\\delta = 0$).'
  },
  {
    id: 'phy-ray-13',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'State the two necessary conditions for Total Internal Reflection (TIR), the critical angle $i_c$ formula, and which color (red or violet) has a larger $i_c$.',
    back: '1. Light travels from **optically denser to rarer** medium ($\\mu_d > \\mu_r$).\n2. Angle of incidence $i > i_c$, where $\\sin i_c = \\frac{\\mu_r}{\\mu_d}$.\n\nSince $\\mu_{\\text{red}} < \\mu_{\\text{violet}}$ (Cauchy\'s formula), $\\sin i_c$ is **LARGER for red** than violet (violet undergoes TIR first!).'
  },
  {
    id: 'phy-ray-14',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'A point light source is placed at depth $h$ inside a liquid of refractive index $\\mu$. What is the radius $R$ and area $A$ of the circular patch (circle of illuminance) through which light escapes?',
    back: 'Light escapes for $i \\le i_c$, forming a cone of semi-vertical angle $i_c$:\n$R = h\\tan i_c = \\frac{h}{\\sqrt{\\mu^2 - 1}}$\n$A = \\pi R^2 = \\frac{\\pi h^2}{\\mu^2 - 1}$.\n\n(Fraction of total light energy escaping $= \\frac{1 - \\cos i_c}{2}$.)'
  },
  {
    id: 'phy-ray-15',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'What is the maximum acceptance angle $i_{\\max}$ (and numerical aperture NA) for light entering an optical fiber from air (core $\\mu_1$, cladding $\\mu_2 < \\mu_1$)?',
    back: 'For TIR at the core-cladding wall ($r \\le 90^\\circ - i_c$):\n$\\text{NA} = \\sin i_{\\max} = \\sqrt{\\mu_1^2 - \\mu_2^2}$ (if outside medium is air; if $\\mu_0$, $\\sin i_{\\max} = \\frac{\\sqrt{\\mu_1^2 - \\mu_2^2}}{\\mu_0}$).\n\nNote: If $\\mu_1^2 - \\mu_2^2 \\ge 1$, light entering at ANY angle undergoes TIR!'
  },
  {
    id: 'phy-ray-16',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the refraction formula and lateral magnification formula for a single spherical refracting surface (radius $R$, light going from $\\mu_1$ to $\\mu_2$).',
    back: '• **Refraction**: $\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$\n• **Magnification**: $m = \\frac{\\mu_1 v}{\\mu_2 u}$ (JEE Trap: don\'t forget the $\\mu_1/\\mu_2$ factor!).\n• **Power**: $P = \\frac{\\mu_2 - \\mu_1}{R}$ (in diopters if $R$ in meters).'
  },
  {
    id: 'phy-ray-17',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'State the Lens Maker\'s formula and the quick focal length results for equiconvex and plano-convex lenses of index $\\mu$ in air.',
    back: '$\\frac{1}{f} = \\left(\\frac{\\mu_L}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$\n\nIn air ($\\mu_m = 1$, radius magnitude $R$):\n• **Equiconvex** ($R_1 = +R, R_2 = -R$): $f = \\frac{R}{2(\\mu - 1)}$ (for $\\mu = 1.5$, $f = R$!).\n• **Plano-convex** ($R_1 = +R, R_2 = \\infty$): $f = \\frac{R}{\\mu - 1}$ (for $\\mu = 1.5$, $f = 2R$!).'
  },
  {
    id: 'phy-ray-18',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the thin lens formula and all equivalent expressions for linear magnification $m$ of a thin lens.',
    back: '$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$\n$m = \\frac{h_i}{h_o} = \\frac{v}{u} = \\frac{f}{f + u} = \\frac{f - v}{f}$.\n\n(Compare carefully with mirror: $m_{\\text{mirror}} = -\\frac{v}{u} = \\frac{f}{f-u}$, whereas $m_{\\text{lens}} = +\\frac{v}{u} = \\frac{f}{f+u}$!)'
  },
  {
    id: 'phy-ray-19',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Concept',
    front: 'A convex glass lens ($\\mu_L = 1.5$, focal length $f_{\\text{air}}$) is immersed in a liquid of refractive index $\\mu_m$. What happens when (a) $\\mu_m < 1.5$, (b) $\\mu_m = 1.5$, (c) $\\mu_m > 1.5$?',
    back: '$\\frac{f_{\\text{liq}}}{f_{\\text{air}}} = \\frac{\\mu_L - 1}{\\frac{\\mu_L}{\\mu_m} - 1}$.\n(a) $\\mu_m < \\mu_L$ (e.g., water $\\mu_m = 4/3$): remains converging, $f$ INCREASES ($f_{\\text{water}} = 4 f_{\\text{air}}$ for $\\mu_L = 1.5$!).\n(b) $\\mu_m = \\mu_L$: $f \\to \\infty$, acts as a plane glass plate (lens disappears!).\n(c) $\\mu_m > \\mu_L$ (e.g., $\\text{CS}_2$): nature REVERSES (convex lens behaves as **diverging**; air bubble in water behaves as **diverging**!).'
  },
  {
    id: 'phy-ray-20',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Shortcut',
    front: 'An equiconvex lens of focal length $f$ is cut into two identical halves: (a) perpendicular to the principal axis, (b) along the principal axis. What is the new focal length and image intensity of each half?',
    back: '(a) **Perpendicular to axis** (two plano-convex lenses): each half has $f\' = 2f$; intensity unchanged.\n(b) **Along principal axis**: each half has the SAME $f\' = f$ (same $R_1, R_2$), while aperture area halves so image intensity is **HALVED**!'
  },
  {
    id: 'phy-ray-21',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'JEE Trap',
    front: 'The lower half of a convex lens is covered with opaque black paper. What happens to the real image of an object formed on a screen?',
    back: 'The **COMPLETE image** is still formed at the exact same position and size!\nOnly the **brightness (intensity)** of the image decreases to half, because rays from every point of the object still pass through the uncovered upper half of the lens.'
  },
  {
    id: 'phy-ray-22',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'In the lens displacement method (object and screen fixed at distance $D$), state the condition for two sharp images, the formula for $f$, and the object size $O$ in terms of image sizes $I_1, I_2$.',
    back: '• Condition: **$D > 4f$** (minimum distance between real object and real image is $4f$!).\n• If lens shifts by $d$ between the two sharp positions: $f = \\frac{D^2 - d^2}{4D}$.\n• Magnifications are reciprocals ($m_1 m_2 = 1$), so object height: **$O = \\sqrt{I_1 I_2}$** and $m_1 = \\frac{D+d}{D-d}$.'
  },
  {
    id: 'phy-ray-23',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the equivalent focal length and power of two thin lenses: (a) in contact, and (b) separated by distance $d$ in air.',
    back: '(a) **In contact**: $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}$, $P_{\\text{eq}} = P_1 + P_2$ ($P = \\frac{1}{f(\\text{m})}$ in diopters; in medium $\\mu_m$, $P = \\frac{\\mu_m}{f}$).\n(b) **Separated by $d$** (for parallel incident rays): $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$, $P_{\\text{eq}} = P_1 + P_2 - d P_1 P_2$.'
  },
  {
    id: 'phy-ray-24',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Shortcut',
    front: 'One face of a thin lens (focal length $f_L$) is silvered (mirror focal length $f_M$). What is the equivalent focal length $f_{\\text{eq}}$ of this silvered lens?',
    back: 'Light passes through the lens TWICE and reflects from the mirror ONCE, so the system acts as a **SPHERICAL MIRROR** with:\n$P_{\\text{eq}} = 2P_L + P_M \\implies -\\frac{1}{f_{\\text{eq}}} = \\frac{2}{f_L} - \\frac{1}{f_M}$, i.e.,\n$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_M} - \\frac{2}{f_L}$ (use signs: $f_L > 0$ convex lens, $f_M < 0$ concave mirror!).\nExample: Plano-convex lens silvered on plane face ($f_M = \\infty$) $\\Rightarrow f_{\\text{eq}} = -\\frac{f_L}{2}$ (concave mirror!).'
  },
  {
    id: 'phy-ray-25',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Diagram',
    front: 'Write the two fundamental angle relations for a ray refracting through a prism of apex angle $A$.',
    back: '1. $r_1 + r_2 = A$\n2. Angle of deviation: $\\delta = i + e - A$\n\n(Snell\'s law at the two faces: $\\sin i = \\mu\\sin r_1$ and $\\sin e = \\mu\\sin r_2$.)',
    diagram: 'phy-prism-deviation'
  },
  {
    id: 'phy-ray-26',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Graph',
    front: 'From the prism $\\delta$ vs $i$ graph, state the conditions for MINIMUM deviation $\\delta_m$ and the prism refractive index formula.',
    back: 'At $\\delta = \\delta_{\\min}$:\n• $i = e$ and $r_1 = r_2 = \\frac{A}{2}$ (ray inside prism is parallel to base for isosceles prism!).\n• $i = \\frac{A + \\delta_m}{2}$\n• Prism formula: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$.\n(Note: $\\delta$ vs $i$ curve is **asymmetric**; every $\\delta > \\delta_m$ corresponds to two angles $i_1, i_2$ with $i_1 + i_2 = A + \\delta$.)',
    frontDiagram: 'phy-prism-deviation'
  },
  {
    id: 'phy-ray-27',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'What is the condition on prism angle $A$ for (a) NO ray to emerge from the second face regardless of $i$, and (b) ALL rays ($0 \\le i \\le 90^\\circ$) to emerge?',
    back: '(a) **No emergence for any $i$**: $A > 2i_c$ (since $r_{1,\\max} = i_c$, if $A > 2i_c$ then $r_2 = A - r_1 > i_c$ always $\\Rightarrow$ TIR at 2nd face).\n(b) **Emergence for all $i$**: $A < i_c$ (even at $i = 0$, $r_2 = A < i_c$).\n• **Maximum deviation** occurs at grazing incidence ($i = 90^\\circ$) or grazing emergence ($e = 90^\\circ$).'
  },
  {
    id: 'phy-ray-28',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Give the deviation formula for a THIN (small-angle) prism of angle $A$, and explain why it is independent of $i$.',
    back: '$\\delta = (\\mu - 1)A$\n\nFor small $A$ and small $i$: $i \\approx \\mu r_1$, $e \\approx \\mu r_2 \\implies \\delta = i + e - A \\approx \\mu(r_1 + r_2) - A = (\\mu - 1)A$ (independent of small angle of incidence $i$!).'
  },
  {
    id: 'phy-ray-29',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Define angular dispersion $\\theta$ and dispersive power $\\omega$ of a thin prism.',
    back: '• **Angular dispersion**: $\\theta = \\delta_v - \\delta_r = (\\mu_v - \\mu_r)A$.\n• **Dispersive power**: $\\omega = \\frac{\\delta_v - \\delta_r}{\\delta_y} = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$, where $\\mu_y = \\frac{\\mu_v + \\mu_r}{2}$.\n\nCrucial fact: $\\omega$ depends **ONLY on the prism material** (independent of prism angle $A$!).'
  },
  {
    id: 'phy-ray-30',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the conditions for two thin prisms ($A, \\mu, \\omega$ and $A\', \\mu\', \\omega\'$, inverted) to produce: (a) Dispersion WITHOUT deviation, and (b) Deviation WITHOUT dispersion (achromatic prism).',
    back: '(a) **Zero net deviation** (direct-vision spectroscope): $(\\mu_y - 1)A = (\\mu\'_y - 1)A\'$; net dispersion $= \\delta_y(\\omega - \\omega\')$.\n(b) **Zero net dispersion** (achromatic combination): $(\\mu_v - \\mu_r)A = (\\mu\'_v - \\mu\'_r)A\' \\iff \\omega\\delta_y = \\omega\'\\delta\'_y$.'
  },
  {
    id: 'phy-ray-31',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'State the condition for an achromatic doublet of two thin lenses (focal lengths $f_1, f_2$, dispersive powers $\\omega_1, \\omega_2$) in contact.',
    back: '$\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$\n\nSince $\\omega_1, \\omega_2 > 0$, $f_1$ and $f_2$ MUST have **opposite signs** (one convex, one concave). For two lenses of the SAME material separated by $d$: $d = \\frac{f_1 + f_2}{2}$.'
  },
  {
    id: 'phy-ray-32',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Give the magnifying power (angular magnification) of a SIMPLE MICROSCOPE for (a) image at near point $D = 25\\text{ cm}$, and (b) relaxed eye (image at $\\infty$).',
    back: '• **Image at $D$** (maximum magnification, strained eye): $M = 1 + \\frac{D}{f}$\n• **Image at $\\infty$** (normal adjustment, relaxed eye): $M = \\frac{D}{f}$\n\n(If eye is at distance $d$ behind the lens: $M = 1 + \\frac{D - d}{f}$ at near point.)'
  },
  {
    id: 'phy-ray-33',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the magnifying power $M$ and tube length $L$ of a COMPOUND MICROSCOPE for both image at $D$ and normal adjustment (image at $\\infty$).',
    back: '• **Image at $D$**: $M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$, tube length $L = v_o + u_e$.\n• **Relaxed eye (image at $\\infty$)**: $M = -\\frac{v_o}{u_o}\\cdot\\frac{D}{f_e} \\approx -\\frac{L_{\\text{opt}}}{f_o}\\cdot\\frac{D}{f_e}$, tube length $L = v_o + f_e$.\n\nBoth objective & eyepiece have **small** focal lengths ($f_o < f_e$); final image is virtual and **inverted**.'
  },
  {
    id: 'phy-ray-34',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'Formula',
    front: 'Write the magnifying power $M$ and tube length $L$ of an ASTRONOMICAL REFRACTING TELESCOPE for normal adjustment and image at $D$.',
    back: '• **Normal adjustment** (image at $\\infty$): $|M| = \\frac{f_o}{f_e}$, tube length $L = f_o + f_e$.\n• **Image at near point $D$**: $|M| = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$, tube length $L = f_o + u_e = f_o + \\frac{f_e D}{f_e + D}$.\n\nObjective has **LARGE $f_o$ and LARGE aperture** (to gather more light & maximize resolving power).'
  },
  {
    id: 'phy-ray-35',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'NCERT Fact',
    front: 'Why are reflecting telescopes (like Cassegrain) preferred over refracting telescopes for large astronomical observatories?',
    back: '1. **Zero chromatic aberration** (reflection is independent of wavelength).\n2. **Reduced spherical aberration** using a parabolic concave primary mirror.\n3. **Mechanical & cost advantage**: Mirror can be supported across its entire back surface (less sagging) and weighs far less than a giant glass lens.'
  },
  {
    id: 'phy-ray-36',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'Ray Optics & Optical Instruments',
    tag: 'JEE Trap',
    front: 'A convex lens of refractive index $1.5$ is made of two different glasses (upper half $\\mu_1$, lower half $\\mu_2$), or painted with horizontal black stripes. How many images of a point object are formed in each case?',
    back: '• **Two different refractive indices $\\mu_1 \\neq \\mu_2$** (horizontal halves): **$2$ images** at different focal lengths ($f_1 \\neq f_2$).\n• **Painted with horizontal black stripes** (single $\\mu$): **ONLY $1$ complete image** (with reduced brightness — NOT a zebra-striped image!).'
  },

  // ==================== 4. WAVE OPTICS (YDSE, DIFFRACTION, POLARIZATION) (36 cards) ====================
  {
    id: 'phy-wave-01',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'Define a wavefront and state the wavefront shapes for a point source, line source, and distant source, plus Huygens\' principle.',
    back: '• **Wavefront**: Locus of all points oscillating in the same phase; light rays are always **perpendicular** to wavefronts.\n• Shapes: Point source $\\to$ **spherical**; Line (slit) source $\\to$ **cylindrical**; Distant source $\\to$ **planar**.\n• **Huygens\' principle**: Every point on a wavefront acts as a source of secondary wavelets; the forward envelope tangent to them gives the new wavefront.'
  },
  {
    id: 'phy-wave-02',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'What did Huygens\' wave theory predict about the speed of light in a denser medium (refraction), in contrast to Newton\'s corpuscular theory?',
    back: 'Huygens\' wave theory derived $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\mu_2}{\\mu_1}$, predicting that light travels **SLOWER in a denser medium** ($v_2 < v_1$).\n(Confirmed experimentally by Foucault in 1850, refuting Newton\'s corpuscular prediction $v_2 > v_1$.)'
  },
  {
    id: 'phy-wave-03',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'What are coherent sources? Why do two independent identical light bulbs NOT produce a sustained interference pattern?',
    back: 'Coherent sources emit waves of the **same frequency** with a **CONSTANT phase difference** over time.\nTwo independent bulbs emit photons via independent random atomic transitions ($\\sim 10^{-8}\\text{ s}$), so their phase difference fluctuates randomly billions of times per second — the eye sees only the uniform average intensity $I_1 + I_2$.'
  },
  {
    id: 'phy-wave-04',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Write the resultant intensity $I$ of two coherent waves of intensities $I_1, I_2$ meeting with phase difference $\\phi$, and simplify for $I_1 = I_2 = I_0$.',
    back: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$\n(Phase and path difference relation: $\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$.)\n\nFor equal intensities $I_1 = I_2 = I_0$:\n$I = 4I_0\\cos^2\\left(\\frac{\\phi}{2}\\right) = I_{\\max}\\cos^2\\left(\\frac{\\phi}{2}\\right)$.'
  },
  {
    id: 'phy-wave-05',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'State the conditions on phase difference $\\phi$ and path difference $\\Delta x$ for constructive and destructive interference.',
    back: '• **Constructive (maxima)**: $\\phi = 2n\\pi$, $\\Delta x = n\\lambda$ ($n = 0, \\pm 1, \\pm 2, \\dots$); $I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$.\n• **Destructive (minima)**: $\\phi = (2n - 1)\\pi$, $\\Delta x = (2n - 1)\\frac{\\lambda}{2}$ ($n = 1, 2, \\dots$); $I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2$.'
  },
  {
    id: 'phy-wave-06',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'How is the ratio $I_{\\max}/I_{\\min}$ related to wave amplitudes $a_1, a_2$ and slit widths $w_1, w_2$ in YDSE?',
    back: 'Intensity $\\propto$ slit width $w \\propto a^2$, so $\\frac{I_1}{I_2} = \\frac{w_1}{w_2} = \\frac{a_1^2}{a_2^2}$.\n$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{\\sqrt{w_1} + \\sqrt{w_2}}{\\sqrt{w_1} - \\sqrt{w_2}}\\right)^2$.\n\nShortcut: If $\\frac{I_{\\max}}{I_{\\min}} = r$, then $\\frac{a_1}{a_2} = \\frac{\\sqrt{r} + 1}{\\sqrt{r} - 1}$.'
  },
  {
    id: 'phy-wave-07',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'Does destructive interference violate conservation of energy? What is the spatial average intensity in YDSE?',
    back: '**NO!** Energy is merely redistributed from dark fringes ($I = 0$) to bright fringes ($I = 4I_0$).\nThe spatial average intensity over the screen is $I_{\\text{avg}} = \\frac{I_{\\max} + I_{\\min}}{2} = I_1 + I_2$ (for equal slits, $I_{\\text{avg}} = 2I_0$, equal to the sum of individual intensities!).'
  },
  {
    id: 'phy-wave-08',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Diagram',
    front: 'In Young\'s Double Slit Experiment (slit separation $d$, screen distance $D \\gg d$), write the path difference $\\Delta x$, positions of $n$-th bright & dark fringes, and fringe width $\\beta$.',
    back: '• $\\Delta x = d\\sin\\theta \\approx \\frac{yd}{D}$\n• **$n$-th bright**: $y_n = \\frac{n\\lambda D}{d}$ ($n = 0, 1, 2, \\dots$)\n• **$n$-th dark**: $y_n = \\left(n - \\frac{1}{2}\\right)\\frac{\\lambda D}{d}$ ($n = 1, 2, \\dots$)\n• **Fringe width** (equal for bright & dark): $\\beta = \\frac{\\lambda D}{d}$.',
    diagram: 'phy-ydse-diagram'
  },
  {
    id: 'phy-wave-09',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Define angular fringe width $\\theta$ in YDSE. How does $\\theta$ change if the screen is moved twice as far away ($D \\to 2D$)?',
    back: '$\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$ (in radians).\n\nMoving the screen ($D \\to 2D$) doubles linear fringe width $\\beta$, but angular fringe width $\\theta$ is **COMPLETELY UNCHANGED** (independent of $D$!).',
    frontDiagram: 'phy-ydse-diagram'
  },
  {
    id: 'phy-wave-10',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'JEE Trap',
    front: 'In YDSE with $d = 3.5\\lambda$ (or $d = 4\\lambda$), how many total bright fringes (maxima) can be observed on a very large finite screen?',
    back: 'Exact condition: $|\\Delta x| = |d\\sin\\theta| = |n|\\lambda < d$ (since $|\\sin\\theta| < 1$ on a finite screen; $\\theta = 90^\\circ$ is at $\\infty$).\n• For $d = 3.5\\lambda$: $n \\in \\{0, \\pm 1, \\pm 2, \\pm 3\\} \\implies 2(3) + 1 = \\mathbf{7}$ maxima.\n• For $d = 4\\lambda$: $n = \\pm 4$ lies at $\\theta = 90^\\circ$ (infinity), so on a finite screen only $n \\in \\{0, \\pm 1, \\pm 2, \\pm 3\\} \\implies \\mathbf{7}$ maxima (or $9$ if $\\theta = 90^\\circ$ included)!'
  },
  {
    id: 'phy-wave-11',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'If the entire YDSE apparatus is immersed in a transparent liquid of refractive index $\\mu$, how do wavelength $\\lambda$, fringe width $\\beta$, and angular width $\\theta$ change?',
    back: 'In the liquid, $\\lambda\' = \\frac{\\lambda}{\\mu}$.\nTherefore:\n• $\\beta\' = \\frac{\\beta}{\\mu}$ (fringes shrink / crowd closer!)\n• $\\theta\' = \\frac{\\theta}{\\mu}$.\n\n(Frequency $\\nu$ remains unchanged.)'
  },
  {
    id: 'phy-wave-12',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'Describe the interference pattern observed in YDSE when monochromatic light is replaced by WHITE light.',
    back: '• At the center ($\\Delta x = 0$), ALL wavelengths interfere constructively $\\implies$ **central bright WHITE fringe**.\n• Immediately adjacent to the center: a few **colored fringes** (violet closest to center since $\\lambda_v < \\lambda_r$, red farthest).\n• Farther out: overlapping of many wavelengths produces **uniform white illumination**.'
  },
  {
    id: 'phy-wave-13',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'A thin transparent mica/glass sheet of thickness $t$ and refractive index $\\mu$ is placed in front of one YDSE slit. Find the optical path added, fringe shift $\\Delta y$, number of fringes shifted, and new fringe width.',
    back: '• Extra optical path: $\\Delta x_{\\text{opt}} = (\\mu - 1)t$.\n• **Fringe shift**: $\\Delta y = \\frac{(\\mu - 1)t D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\beta$ (ALWAYS shifted **toward the slit with the slab**!).\n• Number of fringes shifted: $N = \\frac{(\\mu - 1)t}{\\lambda}$.\n• **Fringe width $\\beta$**: **UNCHANGED**!'
  },
  {
    id: 'phy-wave-14',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Shortcut',
    front: 'Two transparent slabs $(t_1, \\mu_1)$ and $(t_2, \\mu_2)$ are placed in front of slits $S_1$ and $S_2$ respectively in YDSE. What is the net fringe shift?',
    back: '$\\Delta y = \\frac{|(\\mu_1 - 1)t_1 - (\\mu_2 - 1)t_2|\\,D}{d}$, shifted toward whichever slit has the LARGER $(\\mu - 1)t$.\nIf $(\\mu_1 - 1)t_1 = (\\mu_2 - 1)t_2$, the central maximum does NOT shift at all!'
  },
  {
    id: 'phy-wave-15',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'White light is used in YDSE. Which wavelengths are MISSING (dark) at a point on the screen directly in front of one of the slits ($y = d/2$)?',
    back: 'At $y = d/2$, geometrical path difference $\\Delta x = \\frac{y d}{D} = \\frac{d^2}{2D}$.\nFor destructive interference: $\\frac{d^2}{2D} = (2n - 1)\\frac{\\lambda}{2} \\implies \\lambda = \\frac{d^2}{(2n - 1)D}$ ($n = 1, 2, 3, \\dots$).\n(i.e., $\\frac{d^2}{D}, \\frac{d^2}{3D}, \\frac{d^2}{5D}, \\dots$)'
  },
  {
    id: 'phy-wave-16',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Shortcut',
    front: 'In YDSE illuminated simultaneously by two wavelengths $\\lambda_1$ and $\\lambda_2$, find the minimum non-zero distance $y_{\\min}$ from the center where bright fringes of both coincide.',
    back: 'Condition: $n_1 \\beta_1 = n_2 \\beta_2 \\implies n_1 \\lambda_1 = n_2 \\lambda_2$.\nFind the smallest integers $n_1, n_2$ such that $\\frac{n_1}{n_2} = \\frac{\\lambda_2}{\\lambda_1}$ (reduced fraction).\nThen $y_{\\min} = n_1\\frac{\\lambda_1 D}{d} = \\text{LCM}(\\lambda_1, \\lambda_2)\\frac{D}{d}$.'
  },
  {
    id: 'phy-wave-17',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'In YDSE, if parallel monochromatic light strikes the slits OBLIQUELY at angle $\\alpha$ to the normal, where does the central maximum ($\\Delta x = 0$) form?',
    back: 'There is an initial path difference $d\\sin\\alpha$ before the slits.\nNet path difference at angle $\\theta$ on the screen: $\\Delta x = d\\sin\\theta - d\\sin\\alpha$ (taking $\\theta$ on the side of the incident ray\'s forward continuation).\nCentral max ($\\Delta x = 0$) forms at $\\theta = \\alpha$, i.e., $y_0 = D\\tan\\alpha$!'
  },
  {
    id: 'phy-wave-18',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'NCERT Fact',
    front: 'In YDSE, what is the condition on the source slit width $s$ (at distance $S$ from the double slits) for interference fringes to remain distinct?',
    back: '$\\frac{s}{S} < \\frac{\\lambda}{d}$\n\nIf the source slit is widened beyond $s = \\frac{\\lambda S}{d}$ (or moved too close to the double slits), overlapping patterns from different parts of the source wash out the fringes completely!'
  },
  {
    id: 'phy-wave-19',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'What is the geometrical shape of interference fringes in standard YDSE vs when the line joining $S_1 S_2$ is PERPENDICULAR to the screen?',
    back: '• **Standard YDSE** ($S_1 S_2 \\parallel$ screen): Locus of constant $|S_2 P - S_1 P|$ is a **hyperbola** (appears as straight parallel vertical lines near the central axis).\n• **$S_1 S_2 \\perp$ screen**: Locus of constant path difference is a set of **CONCENTRIC CIRCLES** centered on the axis!'
  },
  {
    id: 'phy-wave-20',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'JEE Trap',
    front: 'State the condition for MINIMA in single-slit Fraunhofer diffraction (slit width $a$). Why is it a classic JEE trap?',
    back: '**Minima**: $a\\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\pm 3, \\dots$).\n\n**JEE Trap**: This formula looks IDENTICAL to the YDSE **MAXIMA** formula ($d\\sin\\theta = n\\lambda$), but for single-slit diffraction it gives **DARK MINIMA** (and $n = 0$ is the central MAXIMUM, NOT a minimum!).'
  },
  {
    id: 'phy-wave-21',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Give the approximate positions and relative intensities of the secondary maxima in single-slit Fraunhofer diffraction.',
    back: '• **Secondary maxima**: $a\\sin\\theta \\approx \\left(n + \\frac{1}{2}\\right)\\lambda = (2n + 1)\\frac{\\lambda}{2}$ ($n = \\pm 1, \\pm 2, \\dots$).\n• **Intensity ratio** (Central : 1st sec : 2nd sec): $1 : \\frac{4}{9\\pi^2} : \\frac{4}{25\\pi^2} \\approx 1 : \\frac{1}{22} : \\frac{1}{62}$ (falls off rapidly!).'
  },
  {
    id: 'phy-wave-22',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Compare the angular and linear widths of the CENTRAL maximum vs secondary maxima in single-slit diffraction (slit width $a$, screen distance $D$).',
    back: '• **Central maximum** (between 1st minima at $\\pm\\lambda/a$):\n  Angular width $= \\frac{2\\lambda}{a}$, Linear width $= \\frac{2\\lambda D}{a}$.\n• **Secondary maxima**:\n  Angular width $= \\frac{\\lambda}{a}$, Linear width $= \\frac{\\lambda D}{a}$.\n\nCentral maximum is **TWICE as wide** as every secondary maximum!'
  },
  {
    id: 'phy-wave-23',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Shortcut',
    front: 'In a double-slit experiment with finite slit width $a$ and slit separation $d$, which interference maxima are MISSING, and how many bright YDSE fringes lie strictly inside the central diffraction maximum?',
    back: '• **Missing orders**: When $d\\sin\\theta = m\\lambda$ and $a\\sin\\theta = n\\lambda$ coincide $\\implies \\frac{m}{n} = \\frac{d}{a}$ (e.g., if $d = 3a$, orders $m = 3, 6, 9, \\dots$ are missing!).\n• **Bright fringes strictly inside central diffraction max** ($|m| < d/a$): If $d/a$ is an integer $k$, count is **$2k - 1$** (e.g., $d/a = 3 \\Rightarrow m = 0, \\pm 1, \\pm 2 \\Rightarrow 5$ fringes); if $d/a$ is non-integer, count is $2\\lfloor d/a \\rfloor + 1$ (e.g., $d/a = 3.5 \\Rightarrow 7$ fringes).'
  },
  {
    id: 'phy-wave-24',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Define Fresnel distance $z_F$ for an aperture of size $a$ and wavelength $\\lambda$, and state its physical significance.',
    back: '$z_F = \\frac{a^2}{\\lambda}$\n\nIt is the distance at which diffraction spread ($\\frac{\\lambda z}{a}$) equals the aperture size $a$.\n• For $z \\ll z_F$: **ray optics** is valid.\n• For $z \\gg z_F$: **diffraction** spreading dominates.'
  },
  {
    id: 'phy-wave-25',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'State Rayleigh\'s criterion for resolution and the angular limit of resolution for a circular aperture of diameter $D$.',
    back: 'Two point sources are **just resolved** when the central diffraction maximum of one falls on the **first minimum** of the other.\nFor a circular aperture of diameter $D$ (Airy disc):\n$\\theta_{\\min} = \\frac{1.22\\lambda}{D}$ (linear radius of central bright spot at focal plane: $r_0 = \\frac{1.22\\lambda f}{D}$).'
  },
  {
    id: 'phy-wave-26',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Write the limit of resolution and Resolving Power (RP) formulas for a Telescope and a Microscope.',
    back: '• **Telescope**: $\\Delta\\theta = \\frac{1.22\\lambda}{D}$, $\\text{RP} = \\frac{1}{\\Delta\\theta} = \\frac{D}{1.22\\lambda}$ (larger aperture $D$, shorter $\\lambda \\Rightarrow$ higher RP).\n• **Microscope**: $d_{\\min} = \\frac{\\lambda}{2\\mu\\sin\\beta}$ (or $\\frac{1.22\\lambda}{2\\mu\\sin\\beta}$), $\\text{RP} = \\frac{2\\mu\\sin\\beta}{\\lambda}$ ($\\mu\\sin\\beta$ = numerical aperture; oil immersion increases $\\mu$ & RP!).'
  },
  {
    id: 'phy-wave-27',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'List 3 key differences between Interference (YDSE) and Single-Slit Diffraction patterns.',
    back: '1. **Fringe width**: Equal for all fringes in interference; central max is **2x wider** than secondary fringes in diffraction.\n2. **Brightness**: All bright fringes have equal intensity ($4I_0$) in YDSE; intensity drops sharply ($1 : 1/22 : 1/62$) in diffraction.\n3. **Minima**: Perfectly dark ($I = 0$ for equal slits) in YDSE; minima separate fading secondary maxima in diffraction.'
  },
  {
    id: 'phy-wave-28',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Concept',
    front: 'Which optical phenomenon conclusively proves that light is a TRANSVERSE wave, and why can\'t sound waves in air show it?',
    back: '**Polarization** proves light is a transverse wave (electric field $\\vec{E}$ vibrates perpendicular to propagation).\nSound waves in air are **longitudinal** (vibrations parallel to propagation), so they CANNOT be polarized (though they DO exhibit interference and diffraction!).'
  },
  {
    id: 'phy-wave-29',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Unpolarized light of intensity $I_0$ passes through a single ideal Polaroid sheet. What is the transmitted intensity $I$, and does rotating the sheet change $I$?',
    back: '$I = \\frac{I_0}{2}$ (plane-polarized along the pass axis).\n\nRotating the polarizer does **NOT** change the transmitted intensity for unpolarized incident light (because $\\langle\\cos^2\\theta\\rangle = \\frac{1}{2}$ averaged over all directions!).'
  },
  {
    id: 'phy-wave-30',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'State Malus\'s law for plane-polarized light of intensity $I_1$ passing through an analyzer whose pass axis makes angle $\\theta$ with the light\'s polarization plane.',
    back: '$I = I_1\\cos^2\\theta$\n\n(For unpolarized light $I_0$ passing through a polarizer followed by an analyzer at angle $\\theta$: $I = \\frac{I_0}{2}\\cos^2\\theta$.)\nWhen $\\theta = 90^\\circ$ (crossed polarizers), $I = 0$.'
  },
  {
    id: 'phy-wave-31',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Shortcut',
    front: 'Unpolarized light of intensity $I_0$ passes through two CROSSED polarizers $P_1, P_3$ ($90^\\circ$ apart). A third polarizer $P_2$ is inserted between them at angle $\\theta$ to $P_1$. Find the emergent intensity and its maximum value.',
    back: '$I_{\\text{out}} = \\frac{I_0}{2}\\cos^2\\theta\\cos^2(90^\\circ - \\theta) = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$.\n\n**Maximum emergent intensity**: $\\frac{I_0}{8}$ when $\\theta = 45^\\circ$!'
  },
  {
    id: 'phy-wave-32',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'State Brewster\'s law for polarization by reflection and the angle between the reflected and refracted rays at Brewster\'s angle $i_p$.',
    back: '$\\tan i_p = \\mu = \\frac{\\mu_2}{\\mu_1}$\n\nAt $i = i_p$:\n• The reflected and refracted rays are **PERPENDICULAR**: $i_p + r = 90^\\circ$.\n• The **reflected** ray is $100\\%$ plane-polarized (electric field $\\vec{E}$ perpendicular to the plane of incidence).'
  },
  {
    id: 'phy-wave-33',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'JEE Trap',
    front: 'At Brewster\'s angle $i_p$, is the REFRACTED (transmitted) ray also $100\\%$ plane-polarized?',
    back: '**NO!** At Brewster\'s angle:\n• Reflected ray: **$100\\%$ plane-polarized** (only $\\perp$ component).\n• Refracted ray: **PARTIALLY polarized** (contains all $\\parallel$ component plus the unreflected part of the $\\perp$ component)!'
  },
  {
    id: 'phy-wave-34',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'NCERT Fact',
    front: 'Explain polarization by scattering (Rayleigh scattering). At what scattering angle is scattered sunlight completely plane-polarized?',
    back: 'Air molecules scatter light with $I \\propto \\frac{1}{\\lambda^4}$ (blue scatters most).\nWhen observed at **$90^\\circ$** to the direction of incident unpolarized sunlight, the scattered light is **completely plane-polarized** (since dipole radiators do not emit along their oscillation axis).'
  },
  {
    id: 'phy-wave-35',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'Write the non-relativistic Doppler effect formula for light ($v_{\\text{radial}} \\ll c$) and distinguish red shift from blue shift.',
    back: '$\\frac{\\Delta\\nu}{\\nu} = -\\frac{\\Delta\\lambda}{\\lambda} = -\\frac{v_{\\text{radial}}}{c}$ (where $v_{\\text{radial}} > 0$ when source moves AWAY).\n• **Moving away**: $\\lambda$ increases, $\\nu$ decreases $\\implies$ **Red shift**.\n• **Approaching**: $\\lambda$ decreases, $\\nu$ increases $\\implies$ **Blue shift**.'
  },
  {
    id: 'phy-wave-36',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'Wave Optics (YDSE, Diffraction, Polarization)',
    tag: 'Formula',
    front: 'State the constructive and destructive interference conditions for REFLECTED light from a thin soap film (thickness $t$, index $\\mu$) surrounded by air.',
    back: 'Reflection at the top air-film boundary introduces a **$\\pi$ phase shift** ($\\lambda/2$ extra path), while reflection at the bottom film-air boundary has NO phase shift.\n• **Constructive (bright)**: $2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}$.\n• **Destructive (dark)**: $2\\mu t\\cos r = n\\lambda$.\n(For an extremely thin film $t \\ll \\lambda$, it appears **DARK** in reflected light!)'
  },

  // ==================== 5. MODERN PHYSICS (DUAL NATURE, ATOMS, NUCLEI) (36 cards) ====================
  {
    id: 'phy-mod-01',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write the photon energy formula and the fastest JEE numerical shortcut in electron-volts (eV).',
    back: '$E = h\\nu = \\frac{hc}{\\lambda}$\n\n**JEE Shortcut**:\n$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{\\AA})} = \\frac{1240}{\\lambda(\\text{nm})}$\n(Exact value: $hc = 1242\\text{ eV}\\cdot\\text{nm}$, $h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$.)'
  },
  {
    id: 'phy-mod-02',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Give the momentum, rest mass, and photon emission rate (photons/second) of a monochromatic source of power $P$ and wavelength $\\lambda$.',
    back: '• **Momentum**: $p = \\frac{h}{\\lambda} = \\frac{E}{c} = \\frac{h\\nu}{c}$\n• **Rest mass**: $m_0 = 0$ (photons are electrically neutral, undeflected by $\\vec{E}$ and $\\vec{B}$).\n• **Photon flux (photons/sec)**: $N = \\frac{P}{E} = \\frac{P\\lambda}{hc}$.'
  },
  {
    id: 'phy-mod-03',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Shortcut',
    front: 'A parallel light beam of intensity $I$ falls on: (a) a flat plate at angle of incidence $\\theta$ (reflecting vs absorbing), and (b) a sphere of radius $R$ (reflecting vs absorbing). Give the radiation force $F$.',
    back: '(a) **Flat plate** (area $A$, angle $\\theta$ with normal):\n• Absorbing: $F = \\frac{IA\\cos\\theta}{c}$ (along beam).\n• Perfectly reflecting: $F = \\frac{2IA\\cos^2\\theta}{c}$ (along normal).\n(b) **Sphere of radius $R$** (classic JEE result!):\n• BOTH perfectly absorbing AND perfectly reflecting spheres experience the **EXACT SAME force**: $F = \\frac{I(\\pi R^2)}{c}$!'
  },
  {
    id: 'phy-mod-04',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write Einstein\'s photoelectric equation in terms of work function $\\phi_0$, threshold frequency $\\nu_0$, threshold wavelength $\\lambda_0$, and stopping potential $V_0$.',
    back: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$\n\nEmission occurs ONLY if $\\nu \\ge \\nu_0$ (i.e., $\\lambda \\le \\lambda_0$), regardless of how high the light intensity is!'
  },
  {
    id: 'phy-mod-05',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Graph',
    front: 'Describe the graph of $K_{\\max}$ vs $\\nu$ (and $V_0$ vs $\\nu$) in the photoelectric effect for two different metals.',
    back: '• $K_{\\max} = h\\nu - \\phi_0$: straight line with **slope $= h$** (identical/parallel for ALL metals!), $x$-intercept $= \\nu_0$, $y$-intercept $= -\\phi_0$.\n• $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$: straight line with universal **slope $= \\frac{h}{e}$** and $y$-intercept $= -\\frac{\\phi_0}{e}$.',
    diagram: 'phy-photoelectric-graph'
  },
  {
    id: 'phy-mod-06',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Graph',
    front: 'In a photoelectric experiment ($\\nu > \\nu_0$), how do (a) stopping potential $V_0$ and (b) saturation photocurrent $i_s$ depend on light intensity $I$ (at fixed $\\nu$)?',
    back: '• **Stopping potential $V_0$**: COMPLETELY **INDEPENDENT** of intensity $I$ (depends only on $\\nu$ and metal $\\phi_0$).\n• **Saturation current $i_s$**: Directly **PROPORTIONAL to intensity $I$** ($i_s \\propto I$, because more intensity $\\Rightarrow$ more photons/sec $\\Rightarrow$ more photoelectrons/sec).',
    frontDiagram: 'phy-photoelectric-graph'
  },
  {
    id: 'phy-mod-07',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'JEE Trap',
    front: 'In a photoelectric cell, frequency $\\nu$ is INCREASED while keeping the light INTENSITY $I$ (power/area) CONSTANT. What happens to $V_0$ and saturation current $i_s$?',
    back: '• **Stopping potential $V_0$**: **INCREASES** (since $eV_0 = h\\nu - \\phi_0$).\n• **Saturation current $i_s$**: **DECREASES**! Because $I = n_{\\text{ph}}\\cdot h\\nu$ is constant, increasing $\\nu$ means FEWER photons arrive per second ($n_{\\text{ph}} \\propto 1/\\nu$), so fewer photoelectrons are emitted!'
  },
  {
    id: 'phy-mod-08',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'NCERT Fact',
    front: 'List the 3 experimental observations of the photoelectric effect that classical wave theory FAILED to explain.',
    back: '1. Existence of a sharp **threshold frequency $\\nu_0$** below which NO electrons are emitted regardless of intensity.\n2. **$K_{\\max}$ depends on frequency $\\nu$**, NOT on wave amplitude/intensity.\n3. **Instantaneous emission** (time lag $< 10^{-9}\\text{ s}$) even at extremely feeble intensity (wave theory predicted hours of energy accumulation!).'
  },
  {
    id: 'phy-mod-09',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write the de Broglie wavelength $\\lambda$ of a particle in terms of momentum $p$, kinetic energy $K$, and accelerating potential $V$ (for charge $q$, mass $m$).',
    back: '$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$\n\n(Note: $\\lambda$ is **independent of the charge** for fixed $m$ and $K$, but depends on $\\frac{1}{\\sqrt{mq}}$ for fixed accelerating potential $V$!)'
  },
  {
    id: 'phy-mod-10',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Shortcut',
    front: 'Give the JEE numerical shortcuts for de Broglie wavelength (in $\\text{\\AA}$) of an electron, proton, deuteron, and $\\alpha$-particle accelerated through potential $V$ (in volts).',
    back: '• **Electron**: $\\lambda_e = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} \\approx \\sqrt{\\frac{150}{V}}\\text{ \\AA}$\n• **Proton**: $\\lambda_p = \\frac{0.286}{\\sqrt{V}}\\text{ \\AA}$\n• **Deuteron**: $\\lambda_d = \\frac{0.202}{\\sqrt{V}}\\text{ \\AA}$\n• **$\\alpha$-particle** ($m = 4m_p, q = 2e$): $\\lambda_\\alpha = \\frac{0.101}{\\sqrt{V}}\\text{ \\AA}$ ($\\lambda_p : \\lambda_d : \\lambda_\\alpha = 1 : \\frac{1}{\\sqrt{2}} : \\frac{1}{\\sqrt{8}}$).'
  },
  {
    id: 'phy-mod-11',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'What is the de Broglie wavelength of a thermal neutron or monoatomic gas molecule of mass $m$ in thermal equilibrium at absolute temperature $T$?',
    back: 'Average translational kinetic energy: $K = \\frac{3}{2}k_B T$.\n$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{3m k_B T}} \\propto \\frac{1}{\\sqrt{mT}}$\n(For a neutron at $T$ K: $\\lambda \\approx \\frac{25.2}{\\sqrt{T}}\\text{ \\AA}$, or using $K = k_B T$: $\\frac{30.8}{\\sqrt{T}}\\text{ \\AA}$ — check whether question uses $\\frac{3}{2}k_B T$!).'
  },
  {
    id: 'phy-mod-12',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'NCERT Fact',
    front: 'What did the Davisson-Germer experiment prove, and what were the key numbers (voltage $V$, scattering angle $\\phi$, wavelength $\\lambda$)?',
    back: 'It experimentally confirmed the **wave nature of electrons** via diffraction from a nickel crystal.\nA strong diffraction peak occurred at accelerating voltage **$V = 54\\text{ V}$** and scattering angle **$\\phi = 50^\\circ$**, giving $\\lambda_{\\text{exp}} = 1.65\\text{ \\AA}$, matching de Broglie\'s $\\frac{12.27}{\\sqrt{54}} = 1.67\\text{ \\AA}$!'
  },
  {
    id: 'phy-mod-13',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'In Rutherford\'s $\\alpha$-particle scattering by a stationary heavy nucleus ($Z$), write the distance of closest approach $r_0$ for a head-on collision of kinetic energy $K$.',
    back: 'At $r_0$, all initial KE converts to electrostatic PE ($K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{r_0}$):\n$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K} = \\frac{4kZe^2}{mv^2}$.\n\n(This gives an upper bound on the nuclear radius $\\sim 10^{-14}\\text{ m}$.)'
  },
  {
    id: 'phy-mod-14',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write the relation between impact parameter $b$ and scattering angle $\\theta$ in Rutherford scattering, plus how scattered count $N(\\theta)$ varies with $\\theta$.',
    back: '• **Impact parameter**: $b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2\\cot(\\theta/2)}{K}$.\n  ($b = 0 \\Rightarrow \\theta = 180^\\circ$ head-on rebound; large $b \\Rightarrow \\theta \\to 0^\\circ$.)\n• **Scattering distribution**: $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$.'
  },
  {
    id: 'phy-mod-15',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Concept',
    front: 'State Bohr\'s angular momentum quantization postulate and de Broglie\'s standing-wave explanation of it.',
    back: '• **Bohr postulate**: $L = mvr = n\\frac{h}{2\\pi} = n\\hbar$ ($n = 1, 2, 3, \\dots$).\n• **de Broglie explanation**: An electron orbit is stationary only if its circumference fits an integral number of de Broglie wavelengths:\n$2\\pi r = n\\lambda = n\\frac{h}{mv} \\implies mvr = n\\frac{h}{2\\pi}$!'
  },
  {
    id: 'phy-mod-16',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Give the Bohr orbit radius $r_n$ and orbital speed $v_n$ for a hydrogen-like atom (atomic number $Z$, quantum number $n$).',
    back: '• **Radius**: $r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA} \\propto \\frac{n^2}{Z}$ ($a_0 = 0.529\\text{ \\AA}$ = Bohr radius).\n• **Speed**: $v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s} = \\frac{c}{137}\\frac{Z}{n} \\propto \\frac{Z}{n}$.\n(Fine structure constant $\\alpha = \\frac{v_1}{c} \\approx \\frac{1}{137}$.)'
  },
  {
    id: 'phy-mod-17',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Give the total energy $E_n$, kinetic energy $K_n$, and potential energy $U_n$ of an electron in the $n$-th Bohr orbit, plus the first 5 energy levels of Hydrogen.',
    back: '$E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$, with **$K_n = -E_n > 0$** and **$U_n = 2E_n < 0$** (so $K : U : E = 1 : -2 : -1$).\n\n**Hydrogen ($Z = 1$) levels**:\n$E_1 = -13.6\\text{ eV}$, $E_2 = -3.4\\text{ eV}$, $E_3 = -1.51\\text{ eV}$, $E_4 = -0.85\\text{ eV}$, $E_5 = -0.54\\text{ eV}$.\n(Memorize jumps: $2\\to 1: 10.2\\text{ eV}$; $3\\to 1: 12.09\\text{ eV}$; $3\\to 2: 1.89\\text{ eV}$!)'
  },
  {
    id: 'phy-mod-18',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'In the Bohr model, how do orbital time period $T_n$, frequency $f_n$, equivalent current $I_n$, magnetic moment $\\mu_n$, and magnetic field at the nucleus $B_n$ scale with $n$ and $Z$?',
    back: '• Time period: $T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^3}{Z^2}$\n• Frequency & Current: $f_n \\propto \\frac{Z^2}{n^3}$, $I_n = ef_n \\propto \\frac{Z^2}{n^3}$\n• **Magnetic moment**: $\\mu_n = I_n(\\pi r_n^2) = \\frac{e}{2m}L = n\\frac{eh}{4\\pi m} = n\\mu_B$ (**INDEPENDENT of $Z$!**)\n• **Magnetic field at nucleus**: $B_n = \\frac{\\mu_0 I_n}{2r_n} \\propto \\frac{Z^3}{n^5}$.'
  },
  {
    id: 'phy-mod-19',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write the Rydberg formula for spectral wavelengths of H-like atoms and list all 5 hydrogen series with their $n_1$ values and EM regions.',
    back: '$\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, where $R = 1.097\\times 10^7\\text{ m}^{-1}$ ($1/R \\approx 911.6\\text{ \\AA}$).\n• **Lyman**: $n_1 = 1$ (**UV**)\n• **Balmer**: $n_1 = 2$ (**Visible**, 4 main lines; limit in near-UV)\n• **Paschen**: $n_1 = 3$ (**Infrared**)\n• **Brackett**: $n_1 = 4$ (**Infrared**)\n• **Pfund**: $n_1 = 5$ (**Far Infrared**).'
  },
  {
    id: 'phy-mod-20',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Shortcut',
    front: 'For any hydrogen spectral series ($n_1$), which transitions give the LONGEST wavelength (first line) and SHORTEST wavelength (series limit)? Quote Lyman & Balmer limits.',
    back: '• **Longest $\\lambda$ (1st line / $\\alpha$-line)**: $n_2 = n_1 + 1 \\to n_1$.\n• **Shortest $\\lambda$ (series limit)**: $n_2 = \\infty \\to n_1$, giving $\\lambda_{\\min} = \\frac{n_1^2}{R Z^2}$.\n\nKey values for H: Lyman limit $= 912\\text{ \\AA}$, Lyman-$\\alpha = 1216\\text{ \\AA}$, Balmer limit $= 3646\\text{ \\AA}$, Balmer $H_\\alpha = 6563\\text{ \\AA}$.'
  },
  {
    id: 'phy-mod-21',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'JEE Trap',
    front: 'Hydrogen atoms are excited to state $n$. What is the maximum number of distinct spectral lines emitted by: (a) a LARGE sample of H atoms, vs (b) a SINGLE H atom?',
    back: '• **Large sample** (from $n_2$ down to $n_1$): $N = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$ (down to $n_1 = 1$: **$N = \\frac{n(n - 1)}{2}$**).\n• **Single atom** (from $n$ to $1$): Maximum **$n - 1$** photons (cascading one step at a time: $n \\to n-1 \\to \\dots \\to 1$)!'
  },
  {
    id: 'phy-mod-22',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Shortcut',
    front: '(a) What is the recoil speed of a stationary atom (mass $M$) emitting a photon of energy $\\Delta E$? (b) What minimum KE must a moving particle (mass $m$) have to excite a stationary atom (mass $M$) by $\\Delta E$?',
    back: '(a) **Recoil speed**: $p_{\\text{atom}} = p_{\\text{photon}} = \\frac{\\Delta E}{c} \\implies v_{\\text{recoil}} = \\frac{\\Delta E}{Mc}$.\n(b) **Collision excitation** (maximum KE loss in head-on inelastic collision $= \\frac{M}{m + M}K$):\n$K_{\\min} = \\Delta E\\left(1 + \\frac{m}{M}\\right)$.\n(For two identical H atoms colliding, $m = M \\Rightarrow K_{\\min} = 2\\Delta E = 20.4\\text{ eV}$ to excite $n = 1 \\to 2$!)'
  },
  {
    id: 'phy-mod-23',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Write the cutoff (minimum) wavelength $\\lambda_{\\min}$ of continuous X-rays (Bremsstrahlung) in a Coolidge tube operating at voltage $V$. What does $\\lambda_{\\min}$ depend on?',
    back: '$eV = \\frac{hc}{\\lambda_{\\min}} \\implies \\lambda_{\\min} = \\frac{hc}{eV} = \\frac{12400}{V(\\text{volts})}\\text{ \\AA}$.\n\n**JEE Trap**: $\\lambda_{\\min}$ depends **ONLY on the accelerating voltage $V$** — it is completely independent of the target metal ($Z$) and filament current!'
  },
  {
    id: 'phy-mod-24',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'State Moseley\'s law for characteristic X-rays and write the approximate wavelength formula for the $K_\\alpha$ line.',
    back: '**Moseley\'s law**: $\\sqrt{\\nu} = a(Z - b)$, where $b$ is the screening constant ($b = 1$ for $K$-series).\nFor the **$K_\\alpha$ line** ($n = 2 \\to n = 1$):\n$\\frac{1}{\\lambda_{K_\\alpha}} = R(Z - 1)^2\\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = \\frac{3}{4}R(Z - 1)^2$.\n(Characteristic X-ray wavelengths depend ONLY on target $Z$, NOT on tube voltage $V$ once $eV > E_K$!)'
  },
  {
    id: 'phy-mod-25',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'How do nuclear radius $R$, nuclear volume $V$, and nuclear density $\\rho$ depend on mass number $A$?',
    back: '• **Radius**: $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\times 10^{-15}\\text{ m} = 1.2\\text{ fm}$).\n• **Volume**: $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A \\propto A$.\n• **Density**: $\\rho = \\frac{A m_p}{\\frac{4}{3}\\pi R_0^3 A} \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$ — **CONSTANT (INDEPENDENT of $A$!)** for all nuclei!'
  },
  {
    id: 'phy-mod-26',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'NCERT Fact',
    front: 'List 5 defining properties of the strong nuclear force.',
    back: '1. **Strongest** fundamental force ($\\sim 100\\times$ stronger than electrostatic force).\n2. **Very short range** ($\\sim 1$–$2\\text{ fm}$, vanishes beyond $\\sim 3\\text{ fm}$).\n3. **Charge-independent**: $F_{nn} \\approx F_{pp} \\approx F_{np}$ (excluding Coulomb repulsion).\n4. **Saturating**: A nucleon interacts only with its immediate neighbors (explains constant BE/A!).\n5. **Repulsive core** for $r < 0.8\\text{ fm}$ (prevents nuclear collapse); strongly attractive around $1$–$2\\text{ fm}$.'
  },
  {
    id: 'phy-mod-27',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'Define mass defect $\\Delta m$ and nuclear binding energy $\\text{BE}$, and state the energy equivalent of $1\\text{ u}$ (amu).',
    back: '$\\Delta m = [Z m_p + (A - Z)m_n] - M_{\\text{nucleus}}$\n(Using atomic masses: $\\Delta m = [Z M(^1\\text{H}) + (A - Z)m_n] - M_{\\text{atom}}$, electron masses cancel!)\n$\\text{BE} = \\Delta m \\cdot c^2 = \\Delta m(\\text{in u}) \\times 931.5\\text{ MeV}$.\n($1\\text{ u} = 1.66\\times 10^{-27}\\text{ kg} \\equiv 931.5\\text{ MeV}/c^2$.)'
  },
  {
    id: 'phy-mod-28',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Graph',
    front: 'Describe the main features of the Binding Energy per Nucleon ($\\text{BE}/A$) vs Mass Number ($A$) curve.',
    back: '• **Peak stability**: Maximum around $^{56}\\text{Fe}$ ($\\text{BE}/A \\approx 8.75\\text{--}8.8\\text{ MeV}$).\n• **Broad plateau**: Nearly constant ($\\sim 8\\text{ MeV}$) for $30 < A < 170$ due to short-range saturation of nuclear force.\n• **Sharp local peaks** for light even-even nuclei: $^4\\text{He}, ^{12}\\text{C}, ^{16}\\text{O}$ (extra stable!).\n• Drops gently for heavy nuclei ($^{238}\\text{U} \\approx 7.6\\text{ MeV}$) due to long-range proton-proton Coulomb repulsion.',
    diagram: 'phy-be-nucleon'
  },
  {
    id: 'phy-mod-29',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Graph',
    front: 'Using the $\\text{BE}/A$ vs $A$ curve, explain why BOTH nuclear fission of heavy nuclei and nuclear fusion of light nuclei release huge amounts of energy.',
    back: 'Both processes move nuclei **UPWARD** toward the peak of the $\\text{BE}/A$ curve (higher $\\text{BE}/A =$ more tightly bound = lower mass):\n• **Fusion** (light $A < 20$ combine): huge jump in $\\text{BE}/A$ (e.g., $^2\\text{H} \\to ^4\\text{He}$).\n• **Fission** (heavy $A > 200$ split into $A \\sim 100$): $\\text{BE}/A$ rises from $\\sim 7.6$ to $\\sim 8.5\\text{ MeV}$, releasing $\\sim 0.9\\text{ MeV/nucleon} \\approx 200\\text{ MeV}$ per $^{235}\\text{U}$!',
    frontDiagram: 'phy-be-nucleon'
  },
  {
    id: 'phy-mod-30',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'JEE Trap',
    front: 'Write the Q-value of a nuclear reaction in terms of (a) masses and (b) binding energies. Watch the sign order!',
    back: '• **In terms of masses**: $Q = \\left(\\sum m_{\\text{reactants}} - \\sum m_{\\text{products}}\\right)c^2$\n• **In terms of binding energies**: $Q = \\sum \\text{BE}_{\\text{products}} - \\sum \\text{BE}_{\\text{reactants}}$\n\n**JEE Trap**: Mass is **Reactants − Products**, whereas Binding Energy is **Products − Reactants**! $Q > 0$ = exothermic (energy released).'
  },
  {
    id: 'phy-mod-31',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Formula',
    front: 'A stationary parent nucleus of mass number $A$ undergoes $\\alpha$-decay ($^A_Z X \\to ^{A-4}_{Z-2}Y + ^4_2\\text{He} + Q$). Find $Q$ and the kinetic energies $K_\\alpha$ and $K_Y$.',
    back: '• $Q = [M(X) - M(Y) - M(^4\\text{He})]c^2$ (atomic electron masses cancel!).\n• By momentum conservation ($p_\\alpha = p_Y \\Rightarrow K \\propto 1/m$):\n  $K_\\alpha = \\left(\\frac{A - 4}{A}\\right)Q$,  $K_Y = \\left(\\frac{4}{A}\\right)Q$.\n(The much lighter $\\alpha$-particle carries away almost all of $Q$!)'
  },
  {
    id: 'phy-mod-32',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'JEE Trap',
    front: 'Compare the Q-value formulas using ATOMIC masses $M(X), M(Y)$ for $\\beta^-$ decay, $\\beta^+$ decay, and Electron (K) capture.',
    back: '• **$\\beta^-$ decay** ($n \\to p + e^- + \\bar{\\nu}$): $Q = [M(X) - M(Y)]c^2$ (electron masses cancel!).\n• **$\\beta^+$ decay** ($p \\to n + e^+ + \\nu$): $Q = [M(X) - M(Y) - 2m_e]c^2$ (**MUST subtract $2m_e \\approx 1.02\\text{ MeV}$!**).\n• **K-capture** ($p + e^- \\to n + \\nu$): $Q = [M(X) - M(Y)]c^2$ (electron masses cancel!).'
  },
  {
    id: 'phy-mod-33',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'NCERT Fact',
    front: 'In a thermal nuclear fission reactor ($^{235}\\text{U}$), state the functions and NCERT materials of the Moderator, Control Rods, and Coolant.',
    back: '• **Moderator**: Slows down fast neutrons to thermal energies ($\\sim 0.025\\text{ eV}$) via elastic collisions — **Heavy water ($\\text{D}_2\\text{O}$), graphite, light water**.\n• **Control rods**: Absorb excess neutrons to keep multiplication factor $k = 1$ — **Cadmium (Cd) or Boron (B)**.\n• **Coolant**: Removes core heat to generate steam — water, liquid sodium, $\\text{CO}_2$.'
  },
  {
    id: 'phy-mod-34',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'NCERT Fact',
    front: 'Why does nuclear fusion require extreme temperatures ($\\sim 10^7\\text{--}10^8\\text{ K}$)? Write the net proton-proton fusion cycle in the Sun.',
    back: 'High temperature gives light nuclei enough thermal KE to overcome their mutual **electrostatic Coulomb repulsion** and come within nuclear force range ($\\sim 1\\text{ fm}$).\nNet solar reaction:\n$4\\,^1_1\\text{H} + 2e^- \\to \\,^4_2\\text{He} + 2\\nu + 6\\gamma + 26.7\\text{ MeV}$.\n(Energy released per unit mass in fusion is $\\sim 4\\times$ higher than in fission!)'
  },
  {
    id: 'phy-mod-35',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Concept',
    front: 'Distinguish between Isotopes, Isobars, Isotones, and Mirror nuclei with examples.',
    back: '• **Isotopes**: Same $Z$, different $A$ (e.g., $^1_1\\text{H}, ^2_1\\text{H}, ^3_1\\text{H}$).\n• **Isobars**: Same $A$, different $Z$ (e.g., $^{14}_6\\text{C}, ^{14}_7\\text{N}$).\n• **Isotones**: Same neutron number $N = A - Z$ (e.g., $^{198}_{80}\\text{Hg}, ^{197}_{79}\\text{Au}$).\n• **Mirror nuclei**: Same $A$, with $Z$ and $N$ interchanged (e.g., $^3_1\\text{H}$ and $^3_2\\text{He}$).'
  },
  {
    id: 'phy-mod-36',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'Modern Physics (Dual Nature, Atoms, Nuclei)',
    tag: 'Concept',
    front: 'Why does a $\\beta$-particle spectrum show a CONTINUOUS kinetic energy distribution (from $0$ to $K_{\\max}$), whereas $\\alpha$-particles have discrete line energies?',
    back: 'In $\\alpha$-decay (2-body decay), energy & momentum conservation fix $K_\\alpha$ uniquely.\nIn $\\beta$-decay (**3-body decay**: daughter + $e^\\pm$ + antineutrino/neutrino), the fixed decay energy $Q$ is shared continuously in all proportions between the $\\beta$-particle and the **neutrino** (Pauli\'s hypothesis)!'
  },

  // ==================== 6. SEMICONDUCTORS & LOGIC GATES (36 cards) ====================
  {
    id: 'phy-semi-01',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'NCERT Fact',
    front: 'Classify Conductors, Semiconductors, and Insulators by forbidden energy band gap $E_g$, and give NCERT values for Si, Ge, and Diamond.',
    back: '• **Conductors (Metals)**: Valence & conduction bands overlap ($E_g = 0$).\n• **Semiconductors**: Small band gap ($E_g < 3\\text{ eV}$): **Si $= 1.1\\text{ eV}$**, **Ge $= 0.7\\text{ eV}$**, GaAs $= 1.43\\text{ eV}$.\n• **Insulators**: Large band gap ($E_g > 3\\text{ eV}$): **Diamond $= 5.4\\text{ eV}$**.'
  },
  {
    id: 'phy-semi-02',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'How does the electrical resistivity $\\rho$ of a semiconductor change with temperature $T$ compared to a metal, and what happens to a pure semiconductor at $0\\text{ K}$?',
    back: '• **Semiconductor**: Has **NEGATIVE temperature coefficient** ($\\alpha < 0$); as $T$ rises, carrier density $n_i \\propto e^{-E_g / (2k_B T)}$ grows exponentially so $\\rho$ **DECREASES** rapidly.\n• At **$T = 0\\text{ K}$**: Valence band is completely full, conduction band is completely empty $\\implies$ behaves as a **PERFECT INSULATOR**!\n• **Metal**: $\\alpha > 0$ ($\\rho$ increases linearly with $T$ due to shorter relaxation time).'
  },
  {
    id: 'phy-semi-03',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'In an intrinsic semiconductor, how are $n_e$, $n_h$, and $n_i$ related, and how do electron and hole currents combine under an applied electric field $\\vec{E}$?',
    back: '• Pure Si/Ge: $n_e = n_h = n_i$ (Fermi level lies at the middle of the band gap).\n• Electrons drift opposite to $\\vec{E}$ and holes drift along $\\vec{E}$, so **BOTH conventional currents flow in the SAME direction** (along $\\vec{E}$):\n$I_{\\text{total}} = I_e + I_h$.'
  },
  {
    id: 'phy-semi-04',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'JEE Trap',
    front: 'Compare n-type and p-type extrinsic semiconductors: dopant groups, examples, energy levels, majority carriers, and NET electric charge of the crystal!',
    back: '• **n-type**: Group **15** pentavalent donors (**P, As, Sb, Bi**); donor level just below CB ($\\sim 0.01\\text{--}0.05\\text{ eV}$); majority = electrons ($n_e \\gg n_h$).\n• **p-type**: Group **13** trivalent acceptors (**B, Al, Ga, In**); acceptor level just above VB; majority = holes ($n_h \\gg n_e$).\n• **JEE Trap**: BOTH n-type and p-type crystals are **ELECTRICALLY NEUTRAL** (every dopant atom is neutral; donated electrons are balanced by fixed $+$ donor ions!).'
  },
  {
    id: 'phy-semi-05',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'State the Mass Action Law for semiconductors and show how doping affects minority carrier concentration.',
    back: '$n_e\\,n_h = n_i^2$ (valid for BOTH intrinsic and extrinsic semiconductors at thermal equilibrium).\n\nIf an intrinsic semiconductor ($n_i$) is doped with donor concentration $N_D \\gg n_i$, then $n_e \\approx N_D$ and minority hole concentration **DROPS** to $n_h = \\frac{n_i^2}{N_D}$!'
  },
  {
    id: 'phy-semi-06',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'Write the electrical conductivity $\\sigma$ formula for a semiconductor. For equal doping concentrations, why is n-type more conductive than p-type?',
    back: '$\\sigma = \\frac{1}{\\rho} = e(n_e\\mu_e + n_h\\mu_h)$\n\nSince electrons in the conduction band move more freely than holes (bound valence-band hopping), **$\\mu_e > \\mu_h$** (typically $2\\text{--}3\\times$ larger). Thus for equal doping, **$\\sigma_n > \\sigma_p$**!'
  },
  {
    id: 'phy-semi-07',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'Explain the two processes occurring during p-n junction formation and the condition for equilibrium (zero bias).',
    back: '1. **Diffusion**: Majority carriers diffuse across the junction due to concentration gradient (holes $p \\to n$, electrons $n \\to p$).\n2. **Drift**: Uncovered immobile ions ($+$ donors on $n$-side, $-$ acceptors on $p$-side) create an internal electric field $E_i$ directed from **$n$ to $p$**, which drives minority carriers in the opposite direction.\nAt equilibrium: **$I_{\\text{diffusion}} = I_{\\text{drift}}$** ($I_{\\text{net}} = 0$).'
  },
  {
    id: 'phy-semi-08',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'What is inside the depletion region of a p-n junction? Give typical barrier potentials $V_B$ for Si & Ge, and state how doping affects depletion width $W$.',
    back: 'The depletion layer is devoid of mobile carriers and contains ONLY **immobile ions** ($+$ on $n$-side, $-$ on $p$-side).\n• Barrier potential: $V_B \\approx 0.7\\text{ V}$ (Si), $0.3\\text{ V}$ (Ge); internal field $E = V_B/W$.\n• **Heavier doping $\\implies$ THINNER depletion width $W$** (and stronger internal field $E$!).'
  },
  {
    id: 'phy-semi-09',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'Compare Forward Bias and Reverse Bias of a p-n junction in terms of connections, depletion width, barrier height, and dominant current.',
    back: '• **Forward bias** ($p$ to $+$, $n$ to $-$): Effective barrier drops to $V_B - V$; depletion width **DECREASES**; large **majority diffusion current** (mA) above knee voltage.\n• **Reverse bias** ($p$ to $-$, $n$ to $+$): Effective barrier rises to $V_B + V$; depletion width **INCREASES**; tiny **minority drift current** ($\\mu\\text{A}$ for Si), almost independent of $V$ until breakdown.'
  },
  {
    id: 'phy-semi-10',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Graph',
    front: 'Identify the key regions and voltages on the p-n junction diode $I$-$V$ characteristic curve.',
    back: '• **1st quadrant (Forward)**: Current negligible up to **knee/cut-in voltage** ($V_k \\approx 0.7\\text{ V}$ Si, $0.3\\text{ V}$ Ge), then rises exponentially in **mA**.\n• **3rd quadrant (Reverse)**: Tiny nearly constant reverse saturation current (in **$\\mu\\text{A}$**) until **breakdown voltage $-V_Z$**, where reverse current shoots up sharply.',
    diagram: 'phy-diode-iv'
  },
  {
    id: 'phy-semi-11',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'Using the diode $I$-$V$ curve, distinguish between static (DC) resistance and dynamic (AC) resistance of a p-n junction diode.',
    back: '• **Static resistance**: $r_{\\text{dc}} = \\frac{V}{I}$ (at an operating point).\n• **Dynamic resistance**: $r_d = \\frac{\\Delta V}{\\Delta I}$ (reciprocal of local slope of $I$-$V$ curve; typically $10\\text{--}100\\,\\Omega$ in forward bias and $\\sim\\text{M}\\Omega$ in reverse bias).',
    frontDiagram: 'phy-diode-iv'
  },
  {
    id: 'phy-semi-12',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Shortcut',
    front: 'What is the fastest JEE circuit-solving rule for networks containing ideal diodes vs practical Si diodes ($V_k = 0.7\\text{ V}$)?',
    back: '1. Check if $V_p > V_n$ (forward) or $V_p < V_n$ (reverse).\n2. **Ideal diode**: Replace forward-biased with a **short wire ($0\\,\\Omega$)** and reverse-biased with an **open switch ($\\infty\\,\\Omega$)**.\n3. **Practical Si diode**: Replace forward-biased (when $V_p - V_n > 0.7\\text{ V}$) with a **$0.7\\text{ V}$ opposing battery** in series with $r_f$!'
  },
  {
    id: 'phy-semi-13',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'Give the output ripple frequency, DC voltage/current, RMS current, and maximum rectification efficiency of a HALF-WAVE RECTIFIER (input frequency $f$, peak $V_0$).',
    back: '• Uses **1 diode**; conducts only during one half-cycle.\n• **Output ripple frequency**: $f_{\\text{out}} = f_{\\text{in}}$ (fundamental = $f$).\n• $V_{\\text{dc}} = \\frac{V_0}{\\pi}$, $I_{\\text{dc}} = \\frac{I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{2}$.\n• **Max efficiency**: $\\eta_{\\max} = 40.6\\%$; Peak Inverse Voltage $\\text{PIV} = V_0$.'
  },
  {
    id: 'phy-semi-14',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'Give the output ripple frequency, DC voltage/current, RMS current, and maximum efficiency of a FULL-WAVE RECTIFIER (input frequency $f$, peak $V_0$).',
    back: '• Center-tap uses **2 diodes** ($\\text{PIV} = 2V_0$); Bridge uses **4 diodes** ($\\text{PIV} = V_0$).\n• **Output ripple frequency**: $f_{\\text{out}} = \\mathbf{2 f_{\\text{in}}}$ (e.g., $50\\text{ Hz}$ mains $\\to 100\\text{ Hz}$ ripple!).\n• $V_{\\text{dc}} = \\frac{2V_0}{\\pi}$, $I_{\\text{dc}} = \\frac{2I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$.\n• **Max efficiency**: $\\eta_{\\max} = 81.2\\%$ (twice HWR!).'
  },
  {
    id: 'phy-semi-15',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'How is a capacitor filter connected in a rectifier circuit, and what time-constant condition gives smooth DC output?',
    back: 'The filter capacitor $C$ is connected in **PARALLEL** across the load resistor $R_L$.\nIt charges rapidly to peak $V_0$ and discharges slowly through $R_L$ between peaks.\nFor low ripple (nearly steady DC $\\approx V_0$): **$\\tau = R_L C \\gg T$** (time period of input AC).'
  },
  {
    id: 'phy-semi-16',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'How is a Zener diode fabricated and biased? Contrast Zener breakdown vs Avalanche breakdown.',
    back: 'A Zener diode is a **heavily doped** p-n junction designed to operate safely in the **REVERSE breakdown** region.\n• **Zener breakdown** ($V_Z < 6\\text{ V}$, heavy doping, thin depletion): intense internal $E$-field pulls valence electrons directly via **quantum tunneling**.\n• **Avalanche breakdown** ($V_Z > 6\\text{ V}$, lighter doping): high-energy carriers collide and multiply electron-hole pairs by **impact ionization**.'
  },
  {
    id: 'phy-semi-17',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'Write the three circuit equations for a Zener diode voltage regulator ($V_{\\text{in}}$, series resistor $R_S$, load $R_L$, Zener voltage $V_Z$).',
    back: 'When Zener is in breakdown ($V_{\\text{out}} = V_Z$ constant across $R_L$):\n1. Series current: $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}$\n2. Load current: $I_L = \\frac{V_Z}{R_L}$\n3. Zener current: **$I_Z = I_S - I_L$**, and power dissipated in Zener: $P_Z = V_Z I_Z$.'
  },
  {
    id: 'phy-semi-18',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'JEE Trap',
    front: 'In a Zener regulator ($V_{\\text{in}}, R_S, R_L, V_Z$), what MUST you check FIRST before setting $V_{\\text{out}} = V_Z$?',
    back: 'Check the **open-circuit (Thevenin) voltage** across $R_L$ assuming the Zener is removed:\n$V_{\\text{Th}} = V_{\\text{in}}\\cdot\\frac{R_L}{R_S + R_L}$.\n• If **$V_{\\text{Th}} < V_Z$**: The Zener NEVER enters breakdown! It acts as an open circuit: **$I_Z = 0$** and $V_{\\text{out}} = V_{\\text{Th}}$!\n• If $V_{\\text{Th}} \\ge V_Z$: Zener regulates at $V_{\\text{out}} = V_Z$ with $I_Z = I_S - I_L$.'
  },
  {
    id: 'phy-semi-19',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Shortcut',
    front: 'In a Zener voltage regulator where $V_{\\text{in}}$ or $R_L$ can vary, when does maximum Zener current $I_{Z,\\max}$ occur and when does minimum $I_Z = 0$ occur?',
    back: 'Since $I_Z = \\frac{V_{\\text{in}} - V_Z}{R_S} - \\frac{V_Z}{R_L}$:\n• **$I_Z$ is MAXIMUM** when $V_{\\text{in}}$ is **MAX** and $R_L$ is **MAX** (load open/min $I_L$); must satisfy $I_{Z,\\max} \\le P_{Z,\\max}/V_Z$.\n• **$I_Z$ is MINIMUM ($= 0$)** when $V_{\\text{in}}$ is **MIN** and $R_L$ is **MIN** (gives minimum $R_L$ or minimum $V_{\\text{in}}$ for regulation!).'
  },
  {
    id: 'phy-semi-20',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'NCERT Fact',
    front: 'In which bias is a PHOTODIODE operated, and WHY? State the condition on incident photon wavelength $\\lambda$.',
    back: 'Operated in **REVERSE BIAS** (below breakdown).\n**Why?** Because dark reverse minority current is tiny ($\\mu\\text{A}$), so light-generated electron-hole pairs cause a huge **FRACTIONAL change** ($\\Delta I / I$) in reverse current, making light intensity easy to detect accurately!\nCondition: $h\\nu > E_g \\implies \\lambda < \\frac{hc}{E_g}$.'
  },
  {
    id: 'phy-semi-21',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'NCERT Fact',
    front: 'How is an LED biased, why are Si and Ge NOT used for visible LEDs, and what determines the color of emitted light?',
    back: '• **Biased**: Heavily doped p-n junction operated in **FORWARD BIAS** (electrons & holes recombine emitting photons).\n• **Materials**: Direct-bandgap III-V semiconductors like **GaAs** (IR), **GaAsP** (red/yellow/green), **GaN** (blue) — Si & Ge are indirect-bandgap semiconductors that release energy mainly as heat (phonons) and have $E_g$ in IR ($< 1.8\\text{ eV}$).\n• **Color**: Determined by band gap $E_g$ ($\\lambda = \\frac{hc}{E_g}$; visible requires $E_g \\approx 1.8\\text{--}3.0\\text{ eV}$).'
  },
  {
    id: 'phy-semi-22',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'NCERT Fact',
    front: 'Describe the biasing, I-V quadrant, key parameters, and ideal semiconductor band gap for a SOLAR CELL.',
    back: '• **Biasing**: Operates with **ZERO external bias** (generates EMF when illuminated).\n• **I-V curve**: Drawn in the **4th quadrant** (power is supplied to load, not drawn!).\n• **Key intercepts**: Open-circuit voltage $V_{\\text{oc}}$ (on $+V$ axis) and short-circuit current $I_{\\text{sc}}$ (on $-I$ axis).\n• **Ideal $E_g$**: $\\sim 1.0\\text{--}1.8\\text{ eV}$ (Si $1.1\\text{ eV}$, GaAs $1.43\\text{ eV}$) to match peak solar irradiance.'
  },
  {
    id: 'phy-semi-23',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'What happens to the junction capacitance $C_j$ of a reverse-biased p-n junction when the reverse voltage $V$ is INCREASED?',
    back: 'The depletion layer acts like the dielectric of a parallel-plate capacitor: $C_j = \\frac{\\varepsilon A}{W}$.\nIncreasing reverse voltage widens the depletion width $W$, so **$C_j$ DECREASES**! (Used in varactor diodes for electronic tuning.)'
  },
  {
    id: 'phy-semi-24',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'State the Boolean expressions and truth-table rules for the three basic logic gates: NOT, AND, and OR.',
    back: '• **NOT** (Inverter): $Y = \\bar{A}$ ($0 \\to 1$, $1 \\to 0$).\n• **AND**: $Y = A\\cdot B$ — output is **$1$ ONLY when ALL inputs are $1$** ($00\\to 0, 01\\to 0, 10\\to 0, 11\\to 1$).\n• **OR**: $Y = A + B$ — output is **$0$ ONLY when ALL inputs are $0$** ($00\\to 0, 01\\to 1, 10\\to 1, 11\\to 1$).'
  },
  {
    id: 'phy-semi-25',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Diagram',
    front: 'Give the Boolean expression and truth table of a NAND gate.',
    back: '$Y = \\overline{A\\cdot B}$ (AND followed by NOT).\nOutput is **$0$ ONLY when BOTH inputs are $1$**:\n$(0,0)\\to 1,\\; (0,1)\\to 1,\\; (1,0)\\to 1,\\; (1,1)\\to 0$.\n(NAND is a universal gate!)',
    diagram: 'phy-logic-gates'
  },
  {
    id: 'phy-semi-26',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'Give the Boolean expression and truth table of a NOR gate.',
    back: '$Y = \\overline{A + B}$ (OR followed by NOT).\nOutput is **$1$ ONLY when BOTH inputs are $0$**:\n$(0,0)\\to 1,\\; (0,1)\\to 0,\\; (1,0)\\to 0,\\; (1,1)\\to 0$.\n(NOR is also a universal gate!)'
  },
  {
    id: 'phy-semi-27',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'Give the Boolean expression, truth table, and physical role of XOR and XNOR gates.',
    back: '• **XOR**: $Y = A\\oplus B = A\\bar{B} + \\bar{A}B$. Output is **$1$ when inputs are DIFFERENT** (inequality detector): $(0,0)\\to 0, (0,1)\\to 1, (1,0)\\to 1, (1,1)\\to 0$.\n• **XNOR**: $Y = \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$. Output is **$1$ when inputs are EQUAL** (equality detector): $(0,0)\\to 1, (0,1)\\to 0, (1,0)\\to 0, (1,1)\\to 1$.'
  },
  {
    id: 'phy-semi-28',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Diagram',
    front: 'Which two logic gates are called UNIVERSAL gates, and how do you form a NOT gate from each?',
    back: '**NAND** and **NOR** are the two universal gates (any digital circuit can be constructed using ONLY NANDs or ONLY NORs).\n• **NOT from NAND**: Tie both inputs together ($A = B \\implies \\overline{A\\cdot A} = \\bar{A}$).\n• **NOT from NOR**: Tie both inputs together ($A = B \\implies \\overline{A + A} = \\bar{A}$).',
    frontDiagram: 'phy-logic-gates'
  },
  {
    id: 'phy-semi-29',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Shortcut',
    front: 'Memorize the MINIMUM number of NAND gates (and NOR gates) needed to realize NOT, AND, OR, XOR, and XNOR.',
    back: 'Using **NAND only**: NOT = $1$, AND = $2$, OR = $3$, XOR = $4$, XNOR = $5$.\nUsing **NOR only**: NOT = $1$, OR = $2$, AND = $3$, XNOR = $4$, XOR = $5$.\n\n(Super-fast memory trick: $1, 2, 3, 4, 5$ — just swap AND$\\leftrightarrow$OR and XOR$\\leftrightarrow$XNOR between NAND and NOR!)'
  },
  {
    id: 'phy-semi-30',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'State De Morgan\'s two laws and their equivalent bubbled-gate interpretations.',
    back: '1. $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ (**NOR** gate $\\equiv$ **Bubbled AND** gate).\n2. $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ (**NAND** gate $\\equiv$ **Bubbled OR** gate).\n\nMnemonic: **"Break the bar, change the sign!"**'
  },
  {
    id: 'phy-semi-31',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Formula',
    front: 'List the 6 most useful Boolean algebra simplification identities for JEE Main.',
    back: '1. $A + 0 = A$, $A + 1 = 1$, $A\\cdot 0 = 0$, $A\\cdot 1 = A$\n2. Idempotent: $A + A = A$, $A\\cdot A = A$\n3. Complement: $A + \\bar{A} = 1$, $A\\cdot\\bar{A} = 0$, $\\overline{\\bar{A}} = A$\n4. Absorption: $A + AB = A$ and $A(A + B) = A$\n5. Elimination: **$A + \\bar{A}B = A + B$**\n6. Distributive: $(A + B)(A + C) = A + BC$.'
  },
  {
    id: 'phy-semi-32',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Shortcut',
    front: 'What is the fastest, error-proof JEE Main strategy to identify an unknown multi-gate logic circuit?',
    back: 'Instead of risky Boolean algebra, **plug in all 4 input pairs** $(A,B) = (0,0), (0,1), (1,0), (1,1)$ directly through the diagram to build its 4-row truth table in 15 seconds, then match it against AND/OR/NAND/NOR/XOR/XNOR!'
  },
  {
    id: 'phy-semi-33',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'How are diode OR and diode AND gates built using two p-n diodes and a resistor?',
    back: '• **Diode OR gate**: Both diodes\' $p$-sides are inputs $A, B$; $n$-sides tied together to output $Y$ with a pull-down resistor to ground ($0\\text{ V}$). If either input is HIGH ($+5\\text{ V}$), its diode conducts and pulls $Y$ HIGH.\n• **Diode AND gate**: Both diodes\' $n$-sides are inputs $A, B$; $p$-sides tied together to output $Y$ with a pull-up resistor to $+5\\text{ V}$. If either input is LOW ($0\\text{ V}$), its diode conducts and pulls $Y$ LOW; $Y$ is HIGH only if BOTH are HIGH!'
  },
  {
    id: 'phy-semi-34',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'Concept',
    front: 'How do you identify the output of a logic gate given square-wave input timing diagrams $A(t)$ and $B(t)$?',
    back: 'Divide the time axis into vertical intervals wherever EITHER $A(t)$ or $B(t)$ changes state ($0$ = low, $1$ = high). Read $(A, B)$ in each interval, apply the gate truth table to get $Y$, and sketch $Y(t)$ step by step.'
  },
  {
    id: 'phy-semi-35',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'JEE Trap',
    front: 'Two NOT gates are placed at the inputs of a NAND gate (i.e., $Y = \\overline{\\bar{A}\\cdot\\bar{B}}$), and similarly at the inputs of a NOR gate ($Y = \\overline{\\bar{A} + \\bar{B}}$). What single gate is each equivalent to?',
    back: 'By De Morgan\'s laws:\n• Bubbled-input **NAND**: $\\overline{\\bar{A}\\cdot\\bar{B}} = \\overline{\\bar{A}} + \\overline{\\bar{B}} = A + B$ = **OR gate**!\n• Bubbled-input **NOR**: $\\overline{\\bar{A} + \\bar{B}} = \\overline{\\bar{A}}\\cdot\\overline{\\bar{B}} = A\\cdot B$ = **AND gate**!'
  },
  {
    id: 'phy-semi-36',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'Semiconductors & Logic Gates',
    tag: 'JEE Trap',
    front: 'In a bridge/full-wave rectifier or p-n diode AC circuit, what happens to the output if a diode is accidentally connected in REVERSE polarity or one diode in a 2-diode center-tap FWR burns out (open circuit)?',
    back: '• **Single diode reversed in HWR**: Conducts during the **negative** half-cycles instead of positive (inverted output, same magnitude).\n• **One diode open in center-tap FWR**: The circuit turns into a **HALF-WAVE rectifier** — ripple frequency drops from $2f$ to $f$ and DC voltage halves from $2V_0/\\pi$ to $V_0/\\pi$!'
  },

  // ==================== 7. EXPERIMENTAL PHYSICS (VERNIER, SCREW GAUGE) (36 cards) ====================
  {
    id: 'phy-exp-01',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Diagram',
    front: 'Define the Least Count (LC) of standard Vernier callipers and state its standard value.',
    back: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$\n\nFor standard Vernier callipers: $1\\text{ MSD} = 1\\text{ mm}$ and $10\\text{ VSD} = 9\\text{ MSD} \\implies 1\\text{ VSD} = 0.9\\text{ mm}$, so:\n$\\text{LC} = 1 - 0.9 = 0.1\\text{ mm} = 0.01\\text{ cm}$.',
    diagram: 'phy-vernier'
  },
  {
    id: 'phy-exp-02',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'In a custom Vernier callipers, $N$ Vernier scale divisions coincide with $M$ main scale divisions ($M < N$). What is its Least Count?',
    back: '$N\\text{ VSD} = M\\text{ MSD} \\implies 1\\text{ VSD} = \\frac{M}{N}\\text{ MSD}$.\n$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{M}{N}\\right)\\text{MSD} = \\frac{N - M}{N}\\text{ MSD}$.\n\n(Special common case $N\\text{ VSD} = (N-1)\\text{ MSD}$: $\\text{LC} = \\frac{1\\text{ MSD}}{N}$.)'
  },
  {
    id: 'phy-exp-03',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'JEE Trap',
    front: 'In a non-standard JEE Vernier callipers, $N$ VSD coincide with $(N + 1)$ MSD (so $1\\text{ VSD} > 1\\text{ MSD}$!). How do you find its LC and reading?',
    back: 'Since $1\\text{ VSD} = \\frac{N+1}{N}\\text{ MSD}$ lies between $1$ and $2$ MSD:\n• **Smallest measurable difference**: $\\text{LC} = 1\\text{ VSD} - 1\\text{ MSD} = \\frac{1}{N}\\text{ MSD}$ (or using $2\\text{ MSD} - 1\\text{ VSD}$ if $N\\text{ VSD} = (2N-1)\\text{ MSD}$).\n• **Exact first-principles reading** (NEVER fails!): If the $p$-th VSD aligns with an MS mark at $X_{\\text{MS}}$, then the zero of the Vernier is at:\n$\\text{Reading} = X_{\\text{MS}} - p\\times(1\\text{ VSD})$!'
  },
  {
    id: 'phy-exp-04',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Diagram',
    front: 'Write the formula for Observed Reading and True Reading of Vernier callipers.',
    back: '• **Observed Reading** $= \\text{MSR} + (\\text{VSR} \\times \\text{LC})$\n  (where MSR is the main scale mark immediately to the LEFT of Vernier zero, and VSR is the coinciding Vernier division).\n• **True Reading** $= \\text{Observed Reading} - (\\text{Zero Error with sign})$.',
    frontDiagram: 'phy-vernier'
  },
  {
    id: 'phy-exp-05',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'JEE Trap',
    front: 'How do you calculate POSITIVE vs NEGATIVE zero error in Vernier callipers when jaws are closed ($N$ total Vernier divisions, $k$-th division coincides)?',
    back: '• **Positive Zero Error** (Vernier zero is to the **RIGHT** of MS zero): $\\text{ZE} = +k\\times\\text{LC}$ (subtract from observed reading).\n• **Negative Zero Error** (Vernier zero is to the **LEFT** of MS zero): $\\text{ZE} = -(N - k)\\times\\text{LC}$ (**NOT** $-k\\times\\text{LC}$! You add $(N-k)\\times\\text{LC}$ to observed reading!).'
  },
  {
    id: 'phy-exp-06',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Define Pitch and Least Count of a screw gauge (micrometer) and state standard values.',
    back: '• **Pitch**: Linear distance moved by spindle in $1$ full rotation $= \\frac{\\text{Distance moved}}{\\text{Number of rotations}}$.\n• **Least Count**: $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total divisions on circular scale } (N)}$.\n• Standard values: Pitch $= 0.5\\text{ mm}, N = 50$ (or Pitch $= 1\\text{ mm}, N = 100$) $\\implies \\text{LC} = 0.01\\text{ mm} = 0.001\\text{ cm}$.'
  },
  {
    id: 'phy-exp-07',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'JEE Trap',
    front: 'Write the Screw Gauge reading formula and how to calculate Positive vs Negative Zero Error ($N$ circular divisions, $k$-th mark aligns with reference line when closed).',
    back: '$\\text{True Reading} = \\text{PSR} + (\\text{CSR}\\times\\text{LC}) - \\text{ZE}$.\n• **Positive ZE** (circular zero is **BELOW** the reference line): $\\text{ZE} = +k\\times\\text{LC}$.\n• **Negative ZE** (circular zero is **ABOVE** the reference line): $\\text{ZE} = -(N - k)\\times\\text{LC}$ (remember to subtract negative ZE = ADD!).'
  },
  {
    id: 'phy-exp-08',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'NCERT Fact',
    front: 'What is backlash error in a screw gauge (or spherometer) and how is it eliminated during measurement?',
    back: '**Backlash error** arises from loose play/wear between the screw threads and the nut: reversing rotation direction does not immediately move the spindle.\n**Remedy**: Always turn the screw in **ONE direction only** while approaching and taking every reading!'
  },
  {
    id: 'phy-exp-09',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Graph',
    front: 'In the Simple Pendulum experiment to determine $g$, what is the $T^2$ vs $L$ graph and how is $g$ obtained from its slope?',
    back: '$T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies T^2 = \\left(\\frac{4\\pi^2}{g}\\right)L$.\nThe $T^2$ vs $L$ graph is a **straight line passing through the origin** with $\\text{slope} = \\frac{4\\pi^2}{g}$, hence $g = \\frac{4\\pi^2}{\\text{slope}}$.\n(Effective length $L = l_{\\text{thread}} + r_{\\text{bob}}$; small amplitude $\\theta < 5^\\circ$ required!)'
  },
  {
    id: 'phy-exp-10',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'In the simple pendulum experiment, $n$ oscillations take time $t$ (stopwatch LC $= \\Delta t$). Write the maximum fractional error in $g$. Why do we time $n = 20\\text{--}50$ oscillations?',
    back: '$g = \\frac{4\\pi^2 L}{T^2} \\implies \\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}$.\nSince $T = t/n$, $\\Delta T = \\Delta t/n$, so $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t} = \\frac{\\Delta t}{nT}$.\nTiming $n$ oscillations reduces the fractional time error by a factor of **$n$**!'
  },
  {
    id: 'phy-exp-11',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'How is the mass of a given object (or mass of a uniform metre scale itself) determined using a metre scale and the principle of moments?',
    back: 'At rotational equilibrium about wedge pivot $O$: $\\sum \\tau_{\\text{cw}} = \\sum \\tau_{\\text{ccw}}$.\n• Pivot at CM ($50\\text{ cm}$): $m_1 d_1 = m_2 d_2$.\n• Pivot shifted off-center (at $x_0 \\neq 50\\text{ cm}$): include the scale\'s own weight $W_s$ acting at $50\\text{ cm}$:\n$W_{\\text{known}}(x_1 - x_0) = W_s(50 - x_0)$!'
  },
  {
    id: 'phy-exp-12',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'NCERT Fact',
    front: 'Write Young\'s modulus $Y$ in Searle\'s apparatus and explain why TWO identical wires (reference + experimental) suspended from the same rigid support are used.',
    back: '$Y = \\frac{MgL}{\\pi r^2 \\Delta l} = \\frac{4MgL}{\\pi d^2 \\Delta l}$.\nUsing a reference wire of the **same material and length** hung from the same support automatically compensates for (1) **thermal expansion** due to room temperature changes and (2) any **yielding/sagging** of the rigid support!'
  },
  {
    id: 'phy-exp-13',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the maximum percentage error in Young\'s modulus $Y = \\frac{4MgL}{\\pi d^2 \\Delta l}$ in Searle\'s experiment. Which measurement usually causes the largest error?',
    back: '$\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta(\\Delta l)}{\\Delta l}$ (assuming $M, g$ exact).\nBecause wire diameter $d$ is very small and appears **squared** ($2\\Delta d/d$) and extension $\\Delta l$ is tiny, both must be measured precisely using a **screw gauge** and **micrometer/Vernier**!'
  },
  {
    id: 'phy-exp-14',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the capillary rise formula for surface tension $T$ of water (with and without meniscus correction) and how the capillary radius $r$ is measured.',
    back: '• Standard: $T = \\frac{rh\\rho g}{2\\cos\\theta}$ ($\\theta \\approx 0^\\circ$ for pure water-glass $\\Rightarrow T = \\frac{rh\\rho g}{2}$).\n• **With meniscus weight correction**: $T = \\frac{r\\left(h + \\frac{r}{3}\\right)\\rho g}{2\\cos\\theta}$.\n• Internal diameter $2r$ and height $h$ are measured with a **travelling microscope** (two perpendicular diameters averaged to reduce ovality error!).'
  },
  {
    id: 'phy-exp-15',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'In the Stokes\' law falling-sphere experiment for viscosity $\\eta$, write the formula for $\\eta$ and state why timing starts only well below the top liquid surface.',
    back: '$\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T}$, where $r$ = sphere radius (measured by screw gauge), $\\rho$ = sphere density, $\\sigma$ = liquid density, $v_T$ = terminal velocity.\nTiming starts well below the surface so the sphere finishes accelerating and reaches **constant terminal velocity $v_T$** (and tube radius must be $\\gg r$ to avoid wall effects).'
  },
  {
    id: 'phy-exp-16',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'In the Resonance Column Tube experiment (tuning fork frequency $f$), how is the speed of sound $v$ calculated from the first two resonating air-column lengths $l_1$ and $l_2$?',
    back: '1st resonance: $l_1 + e = \\frac{\\lambda}{4}$\n2nd resonance: $l_2 + e = \\frac{3\\lambda}{4}$\nSubtracting eliminates end correction $e$: $l_2 - l_1 = \\frac{\\lambda}{2} \\implies \\lambda = 2(l_2 - l_1)$.\nTherefore: **$v = f\\lambda = 2f(l_2 - l_1)$**!'
  },
  {
    id: 'phy-exp-17',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the formula for end correction $e$ in a resonance column tube in terms of $l_1, l_2$ and in terms of internal tube diameter $d$.',
    back: 'From $l_2 + e = 3(l_1 + e)$:\n$e = \\frac{l_2 - 3l_1}{2}$\nEmpirically, $e \\approx 0.3\\,d = 0.6\\,r$ (antinode forms slightly ABOVE the open rim).\n**JEE Check**: Because $e > 0$, we ALWAYS have **$l_2 > 3l_1$**!'
  },
  {
    id: 'phy-exp-18',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the calorimetry equation for measuring the specific heat $c_s$ of a solid (mass $m_s$, initial temp $T_s$) by the method of mixtures.',
    back: 'Heat lost by solid = Heat gained by water + calorimeter:\n$m_s c_s (T_s - T_f) = (m_w c_w + m_c c_c)(T_f - T_i)$\n(where $W = m_c c_c / c_w$ is the water equivalent of the calorimeter).\nTo minimize radiation heat loss, the calorimeter is polished outside, insulated with cotton/wool, and covered with a lid.'
  },
  {
    id: 'phy-exp-19',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'State the working principle and formula of a Meter Bridge, the wire material used, and the balance length $l$ that minimizes percentage error.',
    back: '• **Principle**: Balanced Wheatstone bridge on a $100\\text{ cm}$ uniform wire of **manganin or constantan** (high resistivity, nearly zero temperature coefficient $\\alpha$).\n• **Formula**: $\\frac{X}{R} = \\frac{l}{100 - l} \\implies X = R\\frac{l}{100 - l}$.\n• **Minimum fractional error**: $\\frac{\\Delta X}{X} = \\frac{100\\,\\Delta l}{l(100 - l)}$ is minimized at **$l = 50\\text{ cm}$** (middle of the wire!).'
  },
  {
    id: 'phy-exp-20',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Concept',
    front: 'What is end error (end correction $\\alpha, \\beta$) in a Meter Bridge, and how is it eliminated experimentally?',
    back: 'Due to solder resistance and imperfect zero-alignment at the copper strips, extra equivalent wire lengths $\\alpha$ (left end) and $\\beta$ (right end) appear:\n$\\frac{X}{R} = \\frac{l + \\alpha}{(100 - l) + \\beta}$.\n**Elimination**: Interchange $X$ and $R$ in the two gaps, find the new balance length, and take the mean (or solve two equations for $\\alpha, \\beta$ using known resistors).'
  },
  {
    id: 'phy-exp-21',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'JEE Trap',
    front: 'In a Meter Bridge with unknown $X$ in the left gap and known $R$ in the right gap ($l$ measured from left), how does the null point $l$ shift if (a) $R$ is increased, or (b) $X$ is heated (metallic wire)?',
    back: 'Since $\\frac{X}{R} = \\frac{l}{100 - l}$:\n(a) Increasing $R$ decreases $X/R \\implies$ **$l$ shifts LEFT (decreases)**.\n(b) Heating metallic $X$ increases $X \\implies X/R$ increases $\\implies$ **$l$ shifts RIGHT (increases)**.\n(Note: Interchanging the battery and galvanometer does NOT change the balance point!)'
  },
  {
    id: 'phy-exp-22',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'In the Ohm\'s law experiment to find resistivity $\\rho$ of a wire, how are the ammeter and voltmeter connected, and what is $\\rho$ in terms of $I$-$V$ graph slope?',
    back: '• **Ammeter** (low resistance): in **SERIES** with wire; **Voltmeter** (high resistance): in **PARALLEL** across wire.\n• Resistance $R = \\frac{1}{\\text{slope of } I\\text{-}V\\text{ graph}} = \\text{slope of } V\\text{-}I\\text{ graph}$.\n• Resistivity: $\\rho = R\\frac{A}{L} = R\\frac{\\pi d^2}{4L}$.'
  },
  {
    id: 'phy-exp-23',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the formula for galvanometer resistance $G$ in the Half-Deflection Method and explain the condition $R \\gg S$.',
    back: 'First, with high series resistance $R$ (shunt key open), galvanometer shows deflection $\\theta$. Then parallel shunt $S$ is closed and adjusted until deflection halves ($\\theta/2$).\nExact formula:\n$G = \\frac{RS}{R - S}$\nWhen $R \\gg G, S$ (so total circuit current stays nearly constant on closing shunt): **$G \\approx S$**!'
  },
  {
    id: 'phy-exp-24',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Define the Figure of Merit ($k$) of a galvanometer, write its formula from the half-deflection experiment, and state its SI unit.',
    back: 'Figure of merit $k$ is the current required to produce a **1-division deflection** ($\\text{A/div}$):\n$k = \\frac{I}{\\theta} = \\frac{E}{(R + G)\\theta}$\nwhere $E$ is cell EMF, $R$ is series resistance, $G$ is galvanometer resistance, and $\\theta$ is scale deflection (in divisions).\nFull-scale deflection current: $I_g = n\\,k$ ($n$ = total divisions).'
  },
  {
    id: 'phy-exp-25',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Graph',
    front: 'In the concave mirror focal length experiment ($u$-$v$ method), describe the (a) $|v|$ vs $|u|$ graph and (b) $\\frac{1}{|v|}$ vs $\\frac{1}{|u|}$ graph.',
    back: '(a) **$|v|$ vs $|u|$**: Rectangular hyperbola with asymptotes $|u| = f$ and $|v| = f$; the line $|v| = |u|$ intersects the curve at **$(2f, 2f)$** (center of curvature!).\n(b) **$\\frac{1}{|v|}$ vs $\\frac{1}{|u|}$**: Straight line with **slope $= -1$**; BOTH $x$- and $y$-intercepts equal **$\\frac{1}{f}$**!'
  },
  {
    id: 'phy-exp-26',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Graph',
    front: 'In the convex lens focal length experiment ($u$-$v$ method), what is the slope of the $\\frac{1}{v}$ vs $\\frac{1}{u}$ graph with Cartesian signs vs plotting $\\frac{1}{|v|}$ vs $\\frac{1}{|u|}$?',
    back: '• **With Cartesian signs** ($u < 0, v > 0$): $\\frac{1}{v} = \\frac{1}{u} + \\frac{1}{f}$ $\\implies$ straight line with **slope $= +1$**, $y$-intercept $= +\\frac{1}{f}$, $x$-intercept $= -\\frac{1}{f}$.\n• **Magnitudes only** ($\\frac{1}{|v|} + \\frac{1}{|u|} = \\frac{1}{f}$): straight line in 1st quadrant with **slope $= -1$** and both intercepts $= \\frac{1}{f}$.'
  },
  {
    id: 'phy-exp-27',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Concept',
    front: 'What is Parallax error and Index error (bench correction) in optical bench focal length experiments?',
    back: '• **Parallax removal**: Moving the eye sideways, if the image pin and real inverted image stay aligned together (no relative shift), parallax is removed and the pin is at the exact image location.\n• **Index error**: $\\text{IE} = \\text{Observed separation} - \\text{Actual separation}$ (measured with an index knitting needle of known length $l_0$). True distance $= \\text{Observed} - \\text{IE}$.'
  },
  {
    id: 'phy-exp-28',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Graph',
    front: 'In the prism $i$-$\\delta$ experiment, how is the refractive index $\\mu$ extracted from the $i$-$\\delta$ plot, and why is the plot asymmetric?',
    back: 'Plot deviation $\\delta$ vs incidence angle $i$ to locate the bottom minimum $\\delta_m$ (where $i = e$). Then:\n$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$.\nThe curve is **asymmetric**: steeper on the left ($i < i_m$, bounded by grazing emergence $i_{\\min}$) and gentler on the right ($i > i_m$, extending up to $i = 90^\\circ$).',
    diagram: 'phy-prism-deviation'
  },
  {
    id: 'phy-exp-29',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'How is the refractive index $\\mu$ of a glass slab determined using a travelling microscope (readings $R_1, R_2, R_3$)?',
    back: '• $R_1$: Microscope focused on ink cross-mark on paper WITHOUT slab.\n• $R_2$: Focused on cross-mark THROUGH the glass slab.\n• $R_3$: Focused on lycopodium/chalk powder sprinkled on the TOP surface of slab.\nReal thickness $= R_3 - R_1$; Apparent thickness $= R_3 - R_2$:\n$\\mu = \\frac{R_3 - R_1}{R_3 - R_2}$.'
  },
  {
    id: 'phy-exp-30',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'NCERT Fact',
    front: 'In the p-n junction diode $I$-$V$ characteristic experiment, why are DIFFERENT ammeter and voltmeter ranges used for forward bias vs reverse bias?',
    back: '• **Forward bias**: Current is large (**mA**, use milli-ammeter) while voltage is small (**$0$–$1\\text{ V}$** voltmeter).\n• **Reverse bias**: Current is tiny (**$\\mu\\text{A}$**, use micro-ammeter) while voltage is large (**$0$–$10\\text{ V}$** or $0$–$50\\text{ V}$ voltmeter).'
  },
  {
    id: 'phy-exp-31',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'NCERT Fact',
    front: 'In the Zener diode reverse characteristic experiment, why is a protective series resistor $R_S$ ALWAYS connected in the circuit?',
    back: 'Once reverse voltage reaches $V_Z$, the dynamic resistance drops sharply and reverse current rises almost vertically.\nWithout a current-limiting series resistor $R_S$, excessive current would exceed the Zener\'s power rating $P_{Z,\\max}$ and **permanently burn out** the junction!'
  },
  {
    id: 'phy-exp-32',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'NCERT Fact',
    front: 'How can you identify a Resistor, p-n Diode, LED, and Capacitor from a mixed box using a multimeter (in resistance/continuity mode)?',
    back: '• **Resistor**: Conducts with the **same finite resistance** in BOTH probe polarities.\n• **p-n Diode**: Low resistance one way, very high ($\\infty$) resistance reversed; does NOT emit light.\n• **LED**: Conducts one way AND **glows/emits light** when forward-biased.\n• **Capacitor**: Shows a momentary deflection (charging surge) that quickly drops to **infinite resistance** in both polarities.'
  },
  {
    id: 'phy-exp-33',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'State the significant figures rules for (a) Addition/Subtraction and (b) Multiplication/Division in experimental data.',
    back: '• **Addition / Subtraction**: Round result to the **LEAST number of DECIMAL PLACES** among the numbers (e.g., $12.52 + 3.1 = 15.6$).\n• **Multiplication / Division**: Round result to the **LEAST number of SIGNIFICANT FIGURES** among the factors (e.g., $2.5 \\times 1.25 = 3.1$).\n(Trailing zeros after a decimal point ARE significant: $2.500$ has $4$ sig figs!)'
  },
  {
    id: 'phy-exp-34',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the maximum error propagation formulas for $Z = A \\pm B$ and $Z = \\frac{A^p B^q}{C^r}$.',
    back: '• **Sum or Difference** ($Z = A \\pm B$): $\\Delta Z = \\Delta A + \\Delta B$ (absolute errors ALWAYS ADD, even for subtraction!).\n• **Product / Quotient / Powers** ($Z = A^p B^q C^{-r}$):\n  $\\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}$ (relative/percentage errors ALWAYS ADD with positive magnitudes!).'
  },
  {
    id: 'phy-exp-35',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Concept',
    front: 'Distinguish between Systematic errors and Random errors, and state how each is reduced.',
    back: '• **Systematic errors** (instrumental, zero error, imperfect technique): Biased consistently in ONE direction (positive or negative). Reduced by **calibrating instruments, applying zero corrections, and improving experimental technique** (taking more readings does NOT remove them!).\n• **Random errors**: Unpredictable fluctuations around the true value. Reduced by taking the **arithmetic mean** of a large number $N$ of repeated observations.'
  },
  {
    id: 'phy-exp-36',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'Experimental Physics (Vernier, Screw Gauge)',
    tag: 'Formula',
    front: 'Write the Spherometer formula for the radius of curvature $R$ of a spherical mirror/lens surface (distance between outer legs $= l$, sagitta height $= h$).',
    back: '$R = \\frac{l^2}{6h} + \\frac{h}{2}$\n\n(For shallow curves $h \\ll l$: $R \\approx \\frac{l^2}{6h}$; $l$ is the side of the equilateral triangle formed by the 3 outer legs, so circumradius $a = l/\\sqrt{3}$ gives $R = \\frac{a^2}{2h} + \\frac{h}{2} = \\frac{l^2}{6h} + \\frac{h}{2}$!)'
  }
];
