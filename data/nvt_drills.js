// 100 NTA JEE Main Section-B Numerical-Value-Type (NVT) Integer Sprint Drills
// Pattern: JEE Main 2025-2026 Section B (5 mandatory NVTs/subject, +4/-1 marking, exact integer answers)
// Coverage: 34 Physics + 33 Chemistry + 33 Mathematics across all 63 syllabus chapters

export const NVT_DRILLS = [
  // ==================== PHYSICS (34 Questions | 22 Chapters) ====================
  {
    id: 'nvt-phy-01',
    subject: 'physics',
    chapterId: 'phy-units',
    diff: 'Easy',
    question: 'A physical quantity $P = \\frac{a^3 b^2}{\\sqrt{c}\\,d}$ has percentage errors in $a, b, c,$ and $d$ as $1\\%, 2\\%, 4\\%,$ and $2\\%$ respectively. The maximum percentage error in $P$ is ______ $\\%$.',
    answer: '11',
    solution: 'Maximum percentage error in $P$ is $\\frac{\\Delta P}{P}\\times 100\\% = 3(1\\%) + 2(2\\%) + \\frac{1}{2}(4\\%) + 1(2\\%) = 3 + 4 + 2 + 2 = 11\\%$.'
  },
  {
    id: 'nvt-phy-02',
    subject: 'physics',
    chapterId: 'phy-units',
    diff: 'Moderate',
    question: 'In a new system of units, the unit of mass is $5\\text{ kg}$, the unit of length is $2\\text{ m}$, and the unit of time is $4\\text{ s}$. If $50\\text{ J}$ of energy equals $x$ units of energy in this new system, then the value of $x$ is ______.',
    answer: '40',
    solution: 'Dimensions of energy are $[M L^2 T^{-2}]$. One new unit of energy equals $(5\\text{ kg})(2\\text{ m})^2(4\\text{ s})^{-2} = \\frac{5 \\times 4}{16}\\text{ J} = \\frac{5}{4}\\text{ J}$. Hence, $x = \\frac{50}{5/4} = 40$.'
  },
  {
    id: 'nvt-phy-03',
    subject: 'physics',
    chapterId: 'phy-kinematics',
    diff: 'Moderate',
    question: 'A particle is projected from horizontal ground with speed $50\\text{ m/s}$ at an angle of $37^\\circ$ with the horizontal ($\\sin 37^\\circ = \\frac{3}{5}, \\cos 37^\\circ = \\frac{4}{5}$, $g = 10\\text{ m/s}^2$). The horizontal range of the projectile (in $\\text{m}$) is ______.',
    answer: '240',
    solution: 'Initial components are $u_x = 50\\cos 37^\\circ = 40\\text{ m/s}$ and $u_y = 50\\sin 37^\\circ = 30\\text{ m/s}$. Time of flight $T = \\frac{2u_y}{g} = \\frac{60}{10} = 6\\text{ s}$. Horizontal range $R = u_x T = 40 \\times 6 = 240\\text{ m}$.'
  },
  {
    id: 'nvt-phy-04',
    subject: 'physics',
    chapterId: 'phy-nlm',
    diff: 'Moderate',
    question: 'A block of mass $4\\text{ kg}$ rests on a rough horizontal floor ($\\mu_s = 0.5, \\mu_k = 0.4$). A horizontal force $F = 36\\text{ N}$ is applied to the block. Taking $g = 10\\text{ m/s}^2$, the acceleration of the block (in $\\text{m/s}^2$) is ______.',
    answer: '5',
    solution: 'Normal force $N = mg = 40\\text{ N}$. Limiting static friction $f_{s,\\max} = \\mu_s N = 20\\text{ N}$. Since $F = 36\\text{ N} > 20\\text{ N}$, the block slides with kinetic friction $f_k = \\mu_k N = 16\\text{ N}$. Thus, $a = \\frac{36 - 16}{4} = 5\\text{ m/s}^2$.'
  },
  {
    id: 'nvt-phy-05',
    subject: 'physics',
    chapterId: 'phy-wep',
    diff: 'Moderate',
    question: 'A force $\\vec{F} = (3x^2\\hat{i} + 4\\hat{j})\\text{ N}$ acts on a particle moving from $(1, 2)\\text{ m}$ to $(3, 5)\\text{ m}$. The work done by this force (in $\\text{J}$) is ______.',
    answer: '38',
    solution: 'Work done $W = \\int \\vec{F}\\cdot d\\vec{r} = \\int_1^3 3x^2\\,dx + \\int_2^5 4\\,dy = [x^3]_1^3 + [4y]_2^5 = (27 - 1) + 4(5 - 2) = 26 + 12 = 38\\text{ J}$.'
  },
  {
    id: 'nvt-phy-06',
    subject: 'physics',
    chapterId: 'phy-com',
    diff: 'Moderate',
    question: 'A ball of mass $2\\text{ kg}$ moving at $10\\text{ m/s}$ collides head-on with a stationary ball of mass $3\\text{ kg}$. If the coefficient of restitution is $e = 0.5$, the speed of the $3\\text{ kg}$ ball immediately after the collision (in $\\text{m/s}$) is ______.',
    answer: '6',
    solution: 'Using momentum conservation and Newton\'s law of restitution, the velocity of the initially stationary mass $m_2$ is $v_2 = \\frac{m_1(1 + e)u_1}{m_1 + m_2} = \\frac{2(1 + 0.5)(10)}{2 + 3} = \\frac{30}{5} = 6\\text{ m/s}$.'
  },
  {
    id: 'nvt-phy-07',
    subject: 'physics',
    chapterId: 'phy-rotation',
    diff: 'Moderate',
    question: 'A uniform solid cylinder rolls without slipping down an inclined plane making an angle of $37^\\circ$ with the horizontal ($\\sin 37^\\circ = \\frac{3}{5}$, $g = 10\\text{ m/s}^2$). The linear acceleration of its centre of mass (in $\\text{m/s}^2$) is ______.',
    answer: '4',
    solution: 'For a solid cylinder, $I = \\frac{1}{2}MR^2$. Acceleration down the incline is $a = \\frac{g\\sin\\theta}{1 + I/(MR^2)} = \\frac{10 \\times (3/5)}{1 + 1/2} = \\frac{6}{3/2} = 4\\text{ m/s}^2$.'
  },
  {
    id: 'nvt-phy-08',
    subject: 'physics',
    chapterId: 'phy-rotation',
    diff: 'Hard',
    question: 'A uniform thin rod of mass $3\\text{ kg}$ and length $2\\text{ m}$ is smoothly pivoted at one end and released from rest in a horizontal position. Taking $g = 10\\text{ m/s}^2$, if its angular speed when it becomes vertical is $\\sqrt{x}\\text{ rad/s}$, then the value of $x$ is ______.',
    answer: '15',
    solution: 'By energy conservation, loss in potential energy equals rotational kinetic energy: $mg\\frac{L}{2} = \\frac{1}{2}\\left(\\frac{1}{3}mL^2\\right)\\omega^2 \\implies \\omega^2 = \\frac{3g}{L} = \\frac{3 \\times 10}{2} = 15$. Hence, $x = 15$.'
  },
  {
    id: 'nvt-phy-09',
    subject: 'physics',
    chapterId: 'phy-gravitation',
    diff: 'Easy',
    question: 'The escape velocity from Earth\'s surface is $11\\text{ km/s}$. A planet has twice the mass of Earth and half the radius of Earth. The escape velocity from the surface of this planet (in $\\text{km/s}$) is ______.',
    answer: '22',
    solution: 'Escape velocity $v_e = \\sqrt{\\frac{2GM}{R}}$. For the planet, $v_e\' = \\sqrt{\\frac{2G(2M)}{R/2}} = \\sqrt{4}\\,v_e = 2 \\times 11 = 22\\text{ km/s}$.'
  },
  {
    id: 'nvt-phy-10',
    subject: 'physics',
    chapterId: 'phy-gravitation',
    diff: 'Moderate',
    question: 'If the radius of Earth is $R$, the height above Earth\'s surface at which the acceleration due to gravity becomes $\\frac{1}{16}$ of its surface value is $nR$. The value of $n$ is ______.',
    answer: '3',
    solution: 'We have $g(h) = \\frac{g_0}{(1 + h/R)^2} = \\frac{g_0}{16} \\implies 1 + \\frac{h}{R} = 4 \\implies h = 3R$, so $n = 3$.'
  },
  {
    id: 'nvt-phy-11',
    subject: 'physics',
    chapterId: 'phy-solids-fluids',
    diff: 'Moderate',
    question: 'A metal wire of length $2\\text{ m}$ and cross-sectional area $2\\text{ mm}^2$ stretches by $1\\text{ mm}$ under a tensile load of $200\\text{ N}$. If Young\'s modulus of the wire is $Y \\times 10^{11}\\text{ N/m}^2$, the value of $Y$ is ______.',
    answer: '2',
    solution: 'Young\'s modulus $E = \\frac{FL}{A\\Delta L} = \\frac{200 \\times 2}{(2 \\times 10^{-6})(1 \\times 10^{-3})} = \\frac{400}{2 \\times 10^{-9}} = 2 \\times 10^{11}\\text{ N/m}^2$. Thus, $Y = 2$.'
  },
  {
    id: 'nvt-phy-12',
    subject: 'physics',
    chapterId: 'phy-solids-fluids',
    diff: 'Moderate',
    question: 'Eight identical spherical raindrops, each falling through air with a terminal velocity of $5\\text{ cm/s}$, coalesce to form a single large spherical drop. The terminal velocity of the large drop (in $\\text{cm/s}$) is ______.',
    answer: '20',
    solution: 'By volume conservation, $\\frac{4}{3}\\pi R^3 = 8\\left(\\frac{4}{3}\\pi r^3\\right) \\implies R = 2r$. Since terminal velocity $v_T \\propto r^2$, we get $v_T\' = 5 \\times \\left(\\frac{R}{r}\\right)^2 = 5 \\times 4 = 20\\text{ cm/s}$.'
  },
  {
    id: 'nvt-phy-13',
    subject: 'physics',
    chapterId: 'phy-thermo',
    diff: 'Moderate',
    question: 'A Carnot engine operates between a hot reservoir at $327^\\circ\\text{C}$ and a cold reservoir at $27^\\circ\\text{C}$. If it absorbs $800\\text{ J}$ of heat from the source per cycle, the work done by the engine per cycle (in $\\text{J}$) is ______.',
    answer: '400',
    solution: 'Temperatures in Kelvin are $T_1 = 327 + 273 = 600\\text{ K}$ and $T_2 = 27 + 273 = 300\\text{ K}$. Efficiency $\\eta = 1 - \\frac{T_2}{T_1} = 1 - \\frac{300}{600} = 0.5$. Work done $W = \\eta Q_1 = 0.5 \\times 800 = 400\\text{ J}$.'
  },
  {
    id: 'nvt-phy-14',
    subject: 'physics',
    chapterId: 'phy-thermo',
    diff: 'Hard',
    question: 'Two moles of a monoatomic ideal gas are mixed with $3$ moles of a rigid diatomic ideal gas. If the adiabatic exponent $\\gamma_{\\text{mix}}$ of the mixture is $\\frac{p}{q}$ (where $p$ and $q$ are coprime positive integers), then the value of $p + q$ is ______.',
    answer: '52',
    solution: 'We have $C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \\frac{2(3R/2) + 3(5R/2)}{5} = \\frac{21}{10}R$. Then $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R = \\frac{31}{10}R$, giving $\\gamma_{\\text{mix}} = \\frac{31}{21}$. Thus, $p + q = 31 + 21 = 52$.'
  },
  {
    id: 'nvt-phy-15',
    subject: 'physics',
    chapterId: 'phy-shm',
    diff: 'Moderate',
    question: 'A particle executes SHM with amplitude $10\\text{ cm}$ and maximum speed $40\\text{ cm/s}$. The speed of the particle (in $\\text{cm/s}$) when it is at a displacement of $6\\text{ cm}$ from the mean position is ______.',
    answer: '32',
    solution: 'Since $v_{\\max} = \\omega A$, we get $\\omega = \\frac{40}{10} = 4\\text{ rad/s}$. At $x = 6\\text{ cm}$, $v = \\omega\\sqrt{A^2 - x^2} = 4\\sqrt{10^2 - 6^2} = 4 \\times 8 = 32\\text{ cm/s}$.'
  },
  {
    id: 'nvt-phy-16',
    subject: 'physics',
    chapterId: 'phy-waves',
    diff: 'Moderate',
    question: 'A $34\\text{ cm}$ long organ pipe closed at one end resonates in air where the speed of sound is $340\\text{ m/s}$. The frequency of its first overtone (in $\\text{Hz}$) is ______.',
    answer: '750',
    solution: 'For a closed organ pipe, fundamental frequency $f_1 = \\frac{v}{4L} = \\frac{340}{4 \\times 0.34} = 250\\text{ Hz}$. The first overtone corresponds to the $3\\text{rd}$ harmonic, so $f = 3f_1 = 3 \\times 250 = 750\\text{ Hz}$.'
  },
  {
    id: 'nvt-phy-17',
    subject: 'physics',
    chapterId: 'phy-electrostatics',
    diff: 'Moderate',
    question: 'Three point charges $+2\\,\\mu\\text{C}, -2\\,\\mu\\text{C},$ and $+4\\,\\mu\\text{C}$ are placed at the vertices of an equilateral triangle of side $10\\text{ cm}$. Taking $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$, the magnitude of the electrostatic potential energy of the system (in $\\text{mJ}$) is ______.',
    answer: '360',
    solution: 'Potential energy $U = \\frac{k}{r}(q_1 q_2 + q_2 q_3 + q_3 q_1) = \\frac{9 \\times 10^9}{0.1}\\left[(-4 - 8 + 8) \\times 10^{-12}\\right] = -0.36\\text{ J} = -360\\text{ mJ}$. Hence, $|U| = 360\\text{ mJ}$.'
  },
  {
    id: 'nvt-phy-18',
    subject: 'physics',
    chapterId: 'phy-electrostatics',
    diff: 'Hard',
    question: 'Sixty-four identical spherical conducting drops, each charged to a potential of $5\\text{ V}$, coalesce to form a single large spherical drop. The electric potential of the large drop (in $\\text{V}$) is ______.',
    answer: '80',
    solution: 'With $n = 64$, the new radius is $R = n^{1/3}r = 4r$ and total charge is $Q = 64q$. Thus $V_{\\text{big}} = \\frac{kQ}{R} = \\frac{64}{4}\\left(\\frac{kq}{r}\\right) = 16 \\times 5 = 80\\text{ V}$.'
  },
  {
    id: 'nvt-phy-19',
    subject: 'physics',
    chapterId: 'phy-capacitors',
    diff: 'Moderate',
    question: 'A $4\\,\\mu\\text{F}$ capacitor is charged to $100\\text{ V}$, disconnected from the supply, and then connected in parallel across an uncharged $6\\,\\mu\\text{F}$ capacitor. The loss of electrostatic energy during charge redistribution (in $\\text{mJ}$) is ______.',
    answer: '12',
    solution: 'Energy loss $\\Delta U = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 = \\frac{1}{2}\\left(\\frac{4 \\times 6}{4 + 6} \\times 10^{-6}\\right)(100 - 0)^2 = 1.2 \\times 10^{-2}\\text{ J} = 12\\text{ mJ}$.'
  },
  {
    id: 'nvt-phy-20',
    subject: 'physics',
    chapterId: 'phy-current',
    diff: 'Easy',
    question: 'A uniform metallic wire of resistance $40\\,\\Omega$ is stretched uniformly to twice its original length at constant volume. The new resistance of the wire (in $\\Omega$) is ______.',
    answer: '160',
    solution: 'When length is stretched by a factor $n = 2$ at constant volume, area halves, so resistance scales as $R\' = n^2 R = 2^2 \\times 40 = 160\\,\\Omega$.'
  },
  {
    id: 'nvt-phy-21',
    subject: 'physics',
    chapterId: 'phy-current',
    diff: 'Moderate',
    question: 'In a meter bridge experiment, the null point is obtained at $40\\text{ cm}$ from the left end when an unknown resistance $X$ is in the left gap and a standard resistance of $12\\,\\Omega$ is in the right gap. The value of $X$ (in $\\Omega$) is ______.',
    answer: '8',
    solution: 'At balance, $\\frac{X}{12} = \\frac{l}{100 - l} = \\frac{40}{60} = \\frac{2}{3}$, which yields $X = 12 \\times \\frac{2}{3} = 8\\,\\Omega$.'
  },
  {
    id: 'nvt-phy-22',
    subject: 'physics',
    chapterId: 'phy-magnetism',
    diff: 'Moderate',
    question: 'A proton and an $\\alpha$-particle enter a uniform magnetic field perpendicularly with the same kinetic energy. If the radius of the circular path of the proton is $12\\text{ cm}$, the radius of the circular path of the $\\alpha$-particle (in $\\text{cm}$) is ______.',
    answer: '12',
    solution: 'Radius $r = \\frac{\\sqrt{2mK}}{qB}$. For an $\\alpha$-particle, $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$. Hence $\\frac{r_\\alpha}{r_p} = \\frac{\\sqrt{4}}{2} = 1$, giving $r_\\alpha = 12\\text{ cm}$.'
  },
  {
    id: 'nvt-phy-23',
    subject: 'physics',
    chapterId: 'phy-magnetism',
    diff: 'Moderate',
    question: 'A galvanometer of resistance $45\\,\\Omega$ gives full-scale deflection for a current of $2\\text{ mA}$. The shunt resistance (in $\\Omega$) required to convert it into an ammeter of range $0$ to $20\\text{ mA}$ is ______.',
    answer: '5',
    solution: 'Shunt resistance $S = \\frac{I_g G}{I - I_g} = \\frac{2 \\times 45}{20 - 2} = \\frac{90}{18} = 5\\,\\Omega$.'
  },
  {
    id: 'nvt-phy-24',
    subject: 'physics',
    chapterId: 'phy-emi',
    diff: 'Moderate',
    question: 'The magnetic flux linked with a coil of resistance $6\\,\\Omega$ varies with time $t$ (in seconds) as $\\Phi = (4t^2 + 2t + 5)\\text{ Wb}$. The magnitude of the induced current in the coil at $t = 2\\text{ s}$ (in $\\text{A}$) is ______.',
    answer: '3',
    solution: 'Induced emf $|\\varepsilon| = \\left|\\frac{d\\Phi}{dt}\\right| = |8t + 2|$. At $t = 2\\text{ s}$, $|\\varepsilon| = 8(2) + 2 = 18\\text{ V}$. Therefore, induced current $I = \\frac{18}{6} = 3\\text{ A}$.'
  },
  {
    id: 'nvt-phy-25',
    subject: 'physics',
    chapterId: 'phy-ac',
    diff: 'Moderate',
    question: 'A series LCR circuit with $R = 30\\,\\Omega$, $X_L = 80\\,\\Omega$, and $X_C = 40\\,\\Omega$ is connected to a $250\\text{ V}$ rms AC source. The rms current flowing in the circuit (in $\\text{A}$) is ______.',
    answer: '5',
    solution: 'Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + (80 - 40)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega$. Thus $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{250}{50} = 5\\text{ A}$.'
  },
  {
    id: 'nvt-phy-26',
    subject: 'physics',
    chapterId: 'phy-ac',
    diff: 'Easy',
    question: 'A plane electromagnetic wave propagates in vacuum with a peak electric field $E_0 = 600\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the peak magnetic field $B_0$ (in $\\mu\\text{T}$) is ______.',
    answer: '2',
    solution: 'In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{600}{3 \\times 10^8} = 2 \\times 10^{-6}\\text{ T} = 2\\,\\mu\\text{T}$.'
  },
  {
    id: 'nvt-phy-27',
    subject: 'physics',
    chapterId: 'phy-ray-optics',
    diff: 'Moderate',
    question: 'A point object is placed at a distance of $30\\text{ cm}$ in front of a thin convex lens of focal length $20\\text{ cm}$. The distance of the real image formed from the lens (in $\\text{cm}$) is ______.',
    answer: '60',
    solution: 'By the lens formula, $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\implies \\frac{1}{v} = \\frac{1}{20} + \\frac{1}{-30} = \\frac{3 - 2}{60} = \\frac{1}{60}$, so $v = 60\\text{ cm}$.'
  },
  {
    id: 'nvt-phy-28',
    subject: 'physics',
    chapterId: 'phy-ray-optics',
    diff: 'Hard',
    question: 'An equilateral glass prism of refractive index $\\mu = \\sqrt{3}$ is set for minimum deviation. The angle of minimum deviation produced by the prism (in degrees) is ______.',
    answer: '60',
    solution: 'For an equilateral prism, $A = 60^\\circ$. Using $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$, we get $\\sqrt{3} = \\frac{\\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right)}{1/2} \\implies \\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right) = \\frac{\\sqrt{3}}{2} \\implies \\frac{60^\\circ + \\delta_m}{2} = 60^\\circ \\implies \\delta_m = 60^\\circ$.'
  },
  {
    id: 'nvt-phy-29',
    subject: 'physics',
    chapterId: 'phy-wave-optics',
    diff: 'Moderate',
    question: 'In a Young\'s double-slit experiment, the intensities of the two coherent waves reaching the screen are in the ratio $9 : 1$. The ratio of the maximum intensity to the minimum intensity in the interference pattern is ______.',
    answer: '4',
    solution: 'We have $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = 2^2 = 4$.'
  },
  {
    id: 'nvt-phy-30',
    subject: 'physics',
    chapterId: 'phy-modern',
    diff: 'Moderate',
    question: 'Monochromatic light of wavelength $248\\text{ nm}$ is incident on a metal surface whose work function is $2.0\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, the stopping potential (in $\\text{V}$) is ______.',
    answer: '3',
    solution: 'Photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{248} = 5.0\\text{ eV}$. By Einstein\'s photoelectric equation, $eV_0 = E - \\phi_0 = 5.0 - 2.0 = 3.0\\text{ eV}$, so $V_0 = 3\\text{ V}$.'
  },
  {
    id: 'nvt-phy-31',
    subject: 'physics',
    chapterId: 'phy-modern',
    diff: 'Moderate',
    question: 'The radius of a nucleus of mass number $27$ is $3.6\\text{ fm}$. The radius of a nucleus of mass number $125$ (in $\\text{fm}$) is ______.',
    answer: '6',
    solution: 'Nuclear radius follows $R = R_0 A^{1/3}$. Thus, $\\frac{R_2}{R_1} = \\left(\\frac{125}{27}\\right)^{1/3} = \\frac{5}{3}$, giving $R_2 = 3.6 \\times \\frac{5}{3} = 6\\text{ fm}$.'
  },
  {
    id: 'nvt-phy-32',
    subject: 'physics',
    chapterId: 'phy-semiconductors',
    diff: 'Moderate',
    question: 'A Zener diode with breakdown voltage $10\\text{ V}$ regulates voltage across a load resistor $R_L = 500\\,\\Omega$. It is connected to a $22\\text{ V}$ unregulated DC supply through a series resistor $R_S = 200\\,\\Omega$. The current flowing through the Zener diode (in $\\text{mA}$) is ______.',
    answer: '40',
    solution: 'Total series current $I_S = \\frac{22 - 10}{200} = 0.06\\text{ A} = 60\\text{ mA}$. Load current $I_L = \\frac{10}{500} = 0.02\\text{ A} = 20\\text{ mA}$. Therefore, Zener current $I_Z = I_S - I_L = 60 - 20 = 40\\text{ mA}$.'
  },
  {
    id: 'nvt-phy-33',
    subject: 'physics',
    chapterId: 'phy-semiconductors',
    diff: 'Easy',
    question: 'A silicon p-n junction diode with a constant forward voltage drop of $0.7\\text{ V}$ is connected in forward bias in series with a $100\\,\\Omega$ resistor and a $5.7\\text{ V}$ DC battery. The current in the circuit (in $\\text{mA}$) is ______.',
    answer: '50',
    solution: 'Applying KVL, the current is $I = \\frac{5.7 - 0.7}{100} = \\frac{5}{100} = 0.05\\text{ A} = 50\\text{ mA}$.'
  },
  {
    id: 'nvt-phy-34',
    subject: 'physics',
    chapterId: 'phy-experimental',
    diff: 'Moderate',
    question: 'A screw gauge has a pitch of $0.5\\text{ mm}$ and $50$ divisions on its circular scale, with zero error equal to zero. While measuring the thickness of a metal sheet, the main scale reads $2\\text{ mm}$ and the $35\\text{th}$ circular scale division coincides with the reference line. The thickness of the sheet (in $\\mu\\text{m}$) is ______.',
    answer: '2350',
    solution: 'Least count $\\text{LC} = \\frac{0.5\\text{ mm}}{50} = 0.01\\text{ mm} = 10\\,\\mu\\text{m}$. Total reading $= 2\\text{ mm} + 35(0.01\\text{ mm}) = 2.35\\text{ mm} = 2350\\,\\mu\\text{m}$.'
  },

  // ==================== CHEMISTRY (33 Questions | 20 Chapters) ====================
  {
    id: 'nvt-chem-01',
    subject: 'chemistry',
    chapterId: 'chem-mole',
    diff: 'Moderate',
    question: 'The mass of pure $\\mathrm{CaCO_3}$ (molar mass $100\\text{ g mol}^{-1}$), in grams, required to completely neutralize $200\\text{ mL}$ of $0.5\\text{ M}$ $\\mathrm{HCl}$ according to $\\mathrm{CaCO_3} + 2\\mathrm{HCl} \\rightarrow \\mathrm{CaCl_2} + \\mathrm{H_2O} + \\mathrm{CO_2}$ is ______.',
    answer: '5',
    solution: 'Moles of $\\mathrm{HCl} = 0.2\\text{ L} \\times 0.5\\text{ M} = 0.1\\text{ mol}$. From stoichiometry, moles of $\\mathrm{CaCO_3} = \\frac{0.1}{2} = 0.05\\text{ mol}$, so mass $= 0.05 \\times 100 = 5\\text{ g}$.'
  },
  {
    id: 'nvt-chem-02',
    subject: 'chemistry',
    chapterId: 'chem-atomic',
    diff: 'Moderate',
    question: 'The sum of the number of radial nodes present in one $4s$ orbital, one $4p$ orbital, and one $4d$ orbital is ______.',
    answer: '6',
    solution: 'Number of radial nodes is $n - l - 1$. For $4s$ ($l = 0$): $4 - 0 - 1 = 3$; for $4p$ ($l = 1$): $4 - 1 - 1 = 2$; for $4d$ ($l = 2$): $4 - 2 - 1 = 1$. Total $= 3 + 2 + 1 = 6$.'
  },
  {
    id: 'nvt-chem-03',
    subject: 'chemistry',
    chapterId: 'chem-atomic',
    diff: 'Moderate',
    question: 'According to the Bohr model, the ratio of the radius of the $4\\text{th}$ orbit of $\\mathrm{He^+}$ ion to the radius of the $2\\text{nd}$ orbit of $\\mathrm{Li^{2+}}$ ion is ______.',
    answer: '6',
    solution: 'Bohr radius $r_n = a_0\\frac{n^2}{Z}$. Thus $r_4(\\mathrm{He^+}) = a_0\\frac{4^2}{2} = 8a_0$ and $r_2(\\mathrm{Li^{2+}}) = a_0\\frac{2^2}{3} = \\frac{4}{3}a_0$. The ratio is $\\frac{8}{4/3} = 6$.'
  },
  {
    id: 'nvt-chem-04',
    subject: 'chemistry',
    chapterId: 'chem-thermo',
    diff: 'Moderate',
    question: 'For the complete combustion of $1\\text{ mol}$ of liquid benzene at $300\\text{ K}$, $\\mathrm{C_6H_6}(l) + \\frac{15}{2}\\mathrm{O_2}(g) \\rightarrow 6\\mathrm{CO_2}(g) + 3\\mathrm{H_2O}(l)$, taking $R = 2\\text{ cal K}^{-1}\\text{mol}^{-1}$, the magnitude of $\\Delta H - \\Delta U$ (in $\\text{cal mol}^{-1}$) is ______.',
    answer: '900',
    solution: 'Here $\\Delta n_g = 6 - \\frac{15}{2} = -\\frac{3}{2}$. Since $\\Delta H - \\Delta U = \\Delta n_g R T$, its magnitude is $\\left|-\\frac{3}{2} \\times 2 \\times 300\\right| = 900\\text{ cal mol}^{-1}$.'
  },
  {
    id: 'nvt-chem-05',
    subject: 'chemistry',
    chapterId: 'chem-thermo',
    diff: 'Easy',
    question: 'For a chemical reaction, $\\Delta H^\\circ = +60\\text{ kJ mol}^{-1}$ and $\\Delta S^\\circ = +150\\text{ J K}^{-1}\\text{mol}^{-1}$. Assuming $\\Delta H^\\circ$ and $\\Delta S^\\circ$ are independent of temperature, the temperature (in $\\text{K}$) above which the reaction becomes spontaneous is ______.',
    answer: '400',
    solution: 'For spontaneity, $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ < 0 \\implies T > \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\frac{60000\\text{ J mol}^{-1}}{150\\text{ J K}^{-1}\\text{mol}^{-1}} = 400\\text{ K}$.'
  },
  {
    id: 'nvt-chem-06',
    subject: 'chemistry',
    chapterId: 'chem-equilibrium',
    diff: 'Easy',
    question: 'Assuming complete dissociation at $298\\text{ K}$, the $\\mathrm{pH}$ of a $0.005\\text{ M}$ aqueous solution of $\\mathrm{Ba(OH)_2}$ is ______.',
    answer: '12',
    solution: 'Complete dissociation gives $[\\mathrm{OH^-}] = 2 \\times 0.005 = 10^{-2}\\text{ M}$, so $\\mathrm{pOH} = 2$. At $298\\text{ K}$, $\\mathrm{pH} = 14 - \\mathrm{pOH} = 12$.'
  },
  {
    id: 'nvt-chem-07',
    subject: 'chemistry',
    chapterId: 'chem-solutions',
    diff: 'Moderate',
    question: 'The elevation in boiling point of a $0.4\\text{ molal}$ aqueous solution of $\\mathrm{K_2SO_4}$ (assuming $80\\%$ dissociation and $K_b = 0.5\\text{ K kg mol}^{-1}$) is $x \\times 10^{-2}\\text{ K}$. The value of $x$ is ______.',
    answer: '52',
    solution: 'For $\\mathrm{K_2SO_4} \\rightarrow 2\\mathrm{K^+} + \\mathrm{SO_4^{2-}}$, $n = 3$. The van\'t Hoff factor is $i = 1 + (n - 1)\\alpha = 1 + 2(0.8) = 2.6$. Thus $\\Delta T_b = i K_b m = 2.6 \\times 0.5 \\times 0.4 = 0.52\\text{ K} = 52 \\times 10^{-2}\\text{ K}$, so $x = 52$.'
  },
  {
    id: 'nvt-chem-08',
    subject: 'chemistry',
    chapterId: 'chem-solutions',
    diff: 'Moderate',
    question: 'At $300\\text{ K}$, the vapour pressures of pure liquids $A$ and $B$ are $120\\text{ mmHg}$ and $200\\text{ mmHg}$ respectively. An ideal solution is prepared by mixing $3\\text{ mol}$ of $A$ and $5\\text{ mol}$ of $B$. The total vapour pressure of the solution (in $\\text{mmHg}$) is ______.',
    answer: '170',
    solution: 'Mole fractions are $X_A = \\frac{3}{8}$ and $X_B = \\frac{5}{8}$. By Raoult\'s law, $P_{\\text{total}} = X_A P_A^\\circ + X_B P_B^\\circ = \\frac{3}{8}(120) + \\frac{5}{8}(200) = 45 + 125 = 170\\text{ mmHg}$.'
  },
  {
    id: 'nvt-chem-09',
    subject: 'chemistry',
    chapterId: 'chem-electro',
    diff: 'Moderate',
    question: 'A steady current of $9.65\\text{ A}$ is passed through an aqueous $\\mathrm{CuSO_4}$ solution for $5000\\text{ s}$. Taking $1\\text{ F} = 96500\\text{ C mol}^{-1}$ and atomic mass of $\\mathrm{Cu} = 64\\text{ g mol}^{-1}$, the mass of copper deposited at the cathode (in $\\text{g}$) is ______.',
    answer: '16',
    solution: 'Charge passed $Q = I t = 9.65 \\times 5000 = 48250\\text{ C} = 0.5\\text{ F}$. Since $\\mathrm{Cu^{2+}} + 2e^- \\rightarrow \\mathrm{Cu}$ ($n = 2$), moles deposited $= \\frac{0.5}{2} = 0.25\\text{ mol}$, giving mass $= 0.25 \\times 64 = 16\\text{ g}$.'
  },
  {
    id: 'nvt-chem-10',
    subject: 'chemistry',
    chapterId: 'chem-electro',
    diff: 'Hard',
    question: 'For the galvanic cell $\\mathrm{Zn}(s)\\,|\\,\\mathrm{Zn^{2+}}(0.01\\text{ M})\\,||\\,\\mathrm{Cu^{2+}}(1.0\\text{ M})\\,|\\,\\mathrm{Cu}(s)$ at $298\\text{ K}$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$. Taking $\\frac{2.303 RT}{F} = 0.06\\text{ V}$, if $E_{\\text{cell}} = x \\times 10^{-2}\\text{ V}$, then the value of $x$ is ______.',
    answer: '116',
    solution: 'Here $n = 2$ and $Q = \\frac{[\\mathrm{Zn^{2+}}]}{[\\mathrm{Cu^{2+}}]} = 10^{-2}$. By the Nernst equation, $E_{\\text{cell}} = 1.10 - \\frac{0.06}{2}\\log_{10}(10^{-2}) = 1.10 + 0.06 = 1.16\\text{ V} = 116 \\times 10^{-2}\\text{ V}$, so $x = 116$.'
  },
  {
    id: 'nvt-chem-11',
    subject: 'chemistry',
    chapterId: 'chem-kinetics',
    diff: 'Easy',
    question: 'A first-order reaction has a half-life of $20\\text{ min}$. The time required (in $\\text{min}$) for $75\\%$ completion of the reaction is ______.',
    answer: '40',
    solution: 'For a first-order reaction, $75\\%$ completion leaves $25\\% = \\left(\\frac{1}{2}\\right)^2$ of the initial reactant, which requires exactly $2$ half-lives: $t_{75\\%} = 2 \\times 20 = 40\\text{ min}$.'
  },
  {
    id: 'nvt-chem-12',
    subject: 'chemistry',
    chapterId: 'chem-kinetics',
    diff: 'Moderate',
    question: 'For a first-order reaction, the time required for $99.9\\%$ completion is $x$ times its half-life. Taking $\\log_{10} 2 = 0.30$, the value of $x$ is ______.',
    answer: '10',
    solution: 'We have $t_{99.9\\%} = \\frac{2.303}{k}\\log_{10}\\left(\\frac{100}{0.1}\\right) = \\frac{2.303 \\times 3}{k}$ and $t_{50\\%} = \\frac{2.303}{k}\\log_{10} 2 = \\frac{2.303 \\times 0.30}{k}$. Hence $x = \\frac{3}{0.30} = 10$.'
  },
  {
    id: 'nvt-chem-13',
    subject: 'chemistry',
    chapterId: 'chem-periodic',
    diff: 'Easy',
    question: 'Among the oxides $\\mathrm{Al_2O_3}, \\mathrm{ZnO}, \\mathrm{Na_2O}, \\mathrm{CO}, \\mathrm{PbO}, \\mathrm{SO_2},$ and $\\mathrm{BeO}$, the total number of amphoteric oxides is ______.',
    answer: '4',
    solution: 'The amphoteric oxides are $\\mathrm{Al_2O_3}, \\mathrm{ZnO}, \\mathrm{PbO},$ and $\\mathrm{BeO}$ (total $4$). Meanwhile $\\mathrm{Na_2O}$ is basic, $\\mathrm{SO_2}$ is acidic, and $\\mathrm{CO}$ is neutral.'
  },
  {
    id: 'nvt-chem-14',
    subject: 'chemistry',
    chapterId: 'chem-bonding',
    diff: 'Moderate',
    question: 'Consider the six species $\\mathrm{XeF_2}, \\mathrm{XeF_4}, \\mathrm{SF_4}, \\mathrm{ClF_3}, \\mathrm{I_3^-},$ and $\\mathrm{NH_3}$. The sum of the number of lone pairs of electrons on the central atom across all six species is ______.',
    answer: '12',
    solution: 'Lone pairs on the central atom: $\\mathrm{XeF_2}$ ($3$), $\\mathrm{XeF_4}$ ($2$), $\\mathrm{SF_4}$ ($1$), $\\mathrm{ClF_3}$ ($2$), $\\mathrm{I_3^-}$ ($3$), and $\\mathrm{NH_3}$ ($1$). Total $= 3 + 2 + 1 + 2 + 3 + 1 = 12$.'
  },
  {
    id: 'nvt-chem-15',
    subject: 'chemistry',
    chapterId: 'chem-bonding',
    diff: 'Moderate',
    question: 'According to Molecular Orbital Theory (MOT), among the species $\\mathrm{B_2}, \\mathrm{C_2}, \\mathrm{N_2}, \\mathrm{O_2}, \\mathrm{O_2^+}, \\mathrm{O_2^{2-}},$ and $\\mathrm{NO}$, the total number of paramagnetic species is ______.',
    answer: '4',
    solution: 'Paramagnetic species with unpaired electrons are $\\mathrm{B_2}$ ($2$), $\\mathrm{O_2}$ ($2$), $\\mathrm{O_2^+}$ ($1$), and $\\mathrm{NO}$ ($1$), giving a total of $4$. $\\mathrm{C_2}, \\mathrm{N_2},$ and $\\mathrm{O_2^{2-}}$ are diamagnetic.'
  },
  {
    id: 'nvt-chem-16',
    subject: 'chemistry',
    chapterId: 'chem-pblock',
    diff: 'Moderate',
    question: 'The total number of $\\mathrm{P-H}$ bonds present in one molecule each of $\\mathrm{H_3PO_2}$ (hypophosphorous acid), $\\mathrm{H_3PO_3}$ (orthophosphorous acid), and $\\mathrm{H_3PO_4}$ (orthophosphoric acid) combined is ______.',
    answer: '3',
    solution: 'Each oxoacid contains one $\\mathrm{P=O}$ bond. The $\\mathrm{P-H}$ bond counts are $2$ in $\\mathrm{H_3PO_2}$, $1$ in $\\mathrm{H_3PO_3}$, and $0$ in $\\mathrm{H_3PO_4}$. Total $= 2 + 1 + 0 = 3$.'
  },
  {
    id: 'nvt-chem-17',
    subject: 'chemistry',
    chapterId: 'chem-dfblock',
    diff: 'Easy',
    question: 'The spin-only magnetic moment of $\\mathrm{Mn^{2+}}$ ion (atomic number of $\\mathrm{Mn} = 25$) is $\\sqrt{x}\\text{ BM}$. The value of $x$ is ______.',
    answer: '35',
    solution: 'Electronic configuration of $\\mathrm{Mn^{2+}}$ is $[\\mathrm{Ar}]\\,3d^5$, which has $n = 5$ unpaired electrons. Thus $\\mu = \\sqrt{n(n + 2)} = \\sqrt{5 \\times 7} = \\sqrt{35}\\text{ BM}$, so $x = 35$.'
  },
  {
    id: 'nvt-chem-18',
    subject: 'chemistry',
    chapterId: 'chem-dfblock',
    diff: 'Moderate',
    question: 'In acidic medium, $1\\text{ mol}$ of $\\mathrm{K_2Cr_2O_7}$ completely oxidizes $x\\text{ mol}$ of $\\mathrm{FeSO_4}$ to $\\mathrm{Fe_2(SO_4)_3}$. The value of $x$ is ______.',
    answer: '6',
    solution: 'In acidic medium, $\\mathrm{Cr_2O_7^{2-}} + 14\\mathrm{H^+} + 6e^- \\rightarrow 2\\mathrm{Cr^{3+}} + 7\\mathrm{H_2O}$ ($n$-factor $= 6$), while $\\mathrm{Fe^{2+}} \\rightarrow \\mathrm{Fe^{3+}} + e^-$ ($n$-factor $= 1$). Equating equivalents: $1 \\times 6 = x \\times 1 \\implies x = 6$.'
  },
  {
    id: 'nvt-chem-19',
    subject: 'chemistry',
    chapterId: 'chem-coordination',
    diff: 'Moderate',
    question: 'If the number of unpaired electrons in $\\mathrm{[Fe(CN)_6]^{3-}}$ is $a$ and in $\\mathrm{[FeF_6]^{3-}}$ is $b$, then the value of $a + b$ is ______.',
    answer: '6',
    solution: 'Both complexes contain $\\mathrm{Fe^{3+}}$ ($3d^5$). With strong-field $\\mathrm{CN^-}$, pairing occurs ($t_{2g}^5 e_g^0 \\implies a = 1$). With weak-field $\\mathrm{F^-}$, it stays high-spin ($t_{2g}^3 e_g^2 \\implies b = 5$). Hence $a + b = 1 + 5 = 6$.'
  },
  {
    id: 'nvt-chem-20',
    subject: 'chemistry',
    chapterId: 'chem-coordination',
    diff: 'Hard',
    question: 'The total number of stereoisomers (geometrical and optical) possible for the octahedral complex $\\mathrm{[Co(en)_2Cl_2]^+}$ (where $\\mathrm{en}$ is ethylenediamine) is ______.',
    answer: '3',
    solution: 'The $\\text{trans}$ isomer has a plane of symmetry and is optically inactive ($1$ isomer). The $\\text{cis}$ isomer lacks symmetry elements and exists as an enantiomeric $d/l$ pair ($2$ isomers). Total stereoisomers $= 1 + 2 = 3$.'
  },
  {
    id: 'nvt-chem-21',
    subject: 'chemistry',
    chapterId: 'chem-salt',
    diff: 'Moderate',
    question: 'In Lassaigne\'s test for nitrogen, Prussian blue is formed as $\\mathrm{Fe_4[Fe(CN)_6]_3}$. If $a$ is the total number of $\\mathrm{Fe}$ atoms in one formula unit and $+b$ is the oxidation state of iron inside the coordination sphere, then the value of $a + b$ is ______.',
    answer: '9',
    solution: 'One formula unit of $\\mathrm{Fe_4[Fe(CN)_6]_3}$ contains $a = 4 + 3 = 7$ iron atoms. Inside the anion $\\mathrm{[Fe(CN)_6]^{4-}}$, $b + 6(-1) = -4 \\implies b = 2$. Thus $a + b = 7 + 2 = 9$.'
  },
  {
    id: 'nvt-chem-22',
    subject: 'chemistry',
    chapterId: 'chem-goc',
    diff: 'Easy',
    question: 'The total number of hyperconjugable $\\alpha$-hydrogen atoms present in the carbocation $(\\mathrm{CH_3})_2\\mathrm{C^+CH_2CH_3}$ is ______.',
    answer: '8',
    solution: 'The positively charged carbon is directly bonded to two $-\\mathrm{CH_3}$ groups ($3 + 3 = 6$ $\\alpha$-H) and one $-\\mathrm{CH_2CH_3}$ group ($2$ $\\alpha$-H on the adjacent carbon). Total $\\alpha$-H $= 6 + 2 = 8$.'
  },
  {
    id: 'nvt-chem-23',
    subject: 'chemistry',
    chapterId: 'chem-goc',
    diff: 'Moderate',
    question: 'The total number of structural (constitutional) isomers possible for the molecular formula $\\mathrm{C_4H_{10}O}$ is ______.',
    answer: '7',
    solution: 'There are $4$ structural alcohols (butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol) and $3$ structural ethers (1-methoxypropane, 2-methoxypropane, ethoxyethane). Total $= 4 + 3 = 7$.'
  },
  {
    id: 'nvt-chem-24',
    subject: 'chemistry',
    chapterId: 'chem-hydrocarbons',
    diff: 'Easy',
    question: 'The degree of unsaturation (Double Bond Equivalent) of a hydrocarbon having the molecular formula $\\mathrm{C_{10}H_{12}}$ is ______.',
    answer: '5',
    solution: 'For a hydrocarbon $\\mathrm{C}_C\\mathrm{H}_H$, $\\text{DBE} = C + 1 - \\frac{H}{2} = 10 + 1 - \\frac{12}{2} = 5$.'
  },
  {
    id: 'nvt-chem-25',
    subject: 'chemistry',
    chapterId: 'chem-hydrocarbons',
    diff: 'Moderate',
    question: 'The total number of monochlorinated structural isomers (excluding stereoisomers) formed upon free-radical monochlorination of 2-methylbutane is ______.',
    answer: '4',
    solution: '2-Methylbutane, $(\\mathrm{CH_3})_2\\mathrm{CHCH_2CH_3}$, has $4$ chemically distinct types of hydrogen atoms (at C1/methyl, C2, C3, and C4), yielding $4$ distinct monochlorinated structural isomers.'
  },
  {
    id: 'nvt-chem-26',
    subject: 'chemistry',
    chapterId: 'chem-haloalkanes',
    diff: 'Moderate',
    question: 'The total number of stereoisomers possible for 2,3-dichlorobutane ($\\mathrm{CH_3CH(Cl)CH(Cl)CH_3}$) is ______.',
    answer: '3',
    solution: '2,3-Dichlorobutane is a symmetric molecule with $2$ chiral centres. It forms an enantiomeric pair $(2R,3R)$ and $(2S,3S)$ plus one optically inactive meso isomer $(2R,3S)$. Total stereoisomers $= 3$.'
  },
  {
    id: 'nvt-chem-27',
    subject: 'chemistry',
    chapterId: 'chem-alcohols',
    diff: 'Moderate',
    question: 'When $1\\text{ mol}$ of salicylic acid (2-hydroxybenzoic acid) is treated separately with excess $\\mathrm{NaHCO_3}$, excess $\\mathrm{CH_3MgBr}$, and excess $\\mathrm{NaOH}$, it evolves $a\\text{ mol}$ of $\\mathrm{CO_2}$, evolves $b\\text{ mol}$ of $\\mathrm{CH_4}$, and consumes $c\\text{ mol}$ of $\\mathrm{NaOH}$, respectively. The value of $a + b + c$ is ______.',
    answer: '5',
    solution: 'Salicylic acid has one $-\\mathrm{COOH}$ group and one phenolic $-\\mathrm{OH}$ group. Only $-\\mathrm{COOH}$ reacts with $\\mathrm{NaHCO_3}$ ($a = 1$), both active hydrogens react with $\\mathrm{CH_3MgBr}$ ($b = 2$), and both acidic groups are neutralized by $\\mathrm{NaOH}$ ($c = 2$). Hence $a + b + c = 1 + 2 + 2 = 5$.'
  },
  {
    id: 'nvt-chem-28',
    subject: 'chemistry',
    chapterId: 'chem-carbonyls',
    diff: 'Moderate',
    question: 'Among acetaldehyde, acetone, benzaldehyde, acetophenone, propanal, and pentan-3-one, the total number of compounds that give a positive iodoform test ($\\mathrm{I_2/NaOH}$) is ______.',
    answer: '3',
    solution: 'Compounds containing the $\\mathrm{CH_3CO-}$ group give a positive iodoform test: acetaldehyde ($\\mathrm{CH_3CHO}$), acetone ($\\mathrm{CH_3COCH_3}$), and acetophenone ($\\mathrm{C_6H_5COCH_3}$). Total $= 3$.'
  },
  {
    id: 'nvt-chem-29',
    subject: 'chemistry',
    chapterId: 'chem-carbonyls',
    diff: 'Hard',
    question: 'Among formaldehyde, acetaldehyde, benzaldehyde, 2,2-dimethylpropanal, propanal, butanal, and 4-chlorobenzaldehyde, the total number of aldehydes that undergo the Cannizzaro reaction with concentrated $\\mathrm{NaOH}$ is ______.',
    answer: '4',
    solution: 'Aldehydes lacking $\\alpha$-hydrogen atoms undergo the Cannizzaro reaction: formaldehyde, benzaldehyde, 2,2-dimethylpropanal, and 4-chlorobenzaldehyde. Total $= 4$.'
  },
  {
    id: 'nvt-chem-30',
    subject: 'chemistry',
    chapterId: 'chem-amines',
    diff: 'Moderate',
    question: 'The total number of structural isomers of primary ($1^\\circ$) amines with the molecular formula $\\mathrm{C_4H_{11}N}$ is ______.',
    answer: '4',
    solution: 'Primary amines have the form $\\mathrm{C_4H_9-NH_2}$. Since there are $4$ structural butyl isomers ($n$-butyl, sec-butyl, isobutyl, and tert-butyl), there are $4$ primary amine structural isomers.'
  },
  {
    id: 'nvt-chem-31',
    subject: 'chemistry',
    chapterId: 'chem-amines',
    diff: 'Easy',
    question: 'Among $\\mathrm{CH_3NH_2}$, $(\\mathrm{CH_3})_2\\mathrm{NH}$, $(\\mathrm{CH_3})_3\\mathrm{N}$, $\\mathrm{C_6H_5NH_2}$, $\\mathrm{C_6H_5NHCH_3}$, and $\\mathrm{C_6H_5CH_2NH_2}$, the total number of amines that give a positive carbylamine test is ______.',
    answer: '3',
    solution: 'Only primary ($1^\\circ$) aliphatic and aromatic amines give the carbylamine test: $\\mathrm{CH_3NH_2}$, $\\mathrm{C_6H_5NH_2}$, and $\\mathrm{C_6H_5CH_2NH_2}$. Total $= 3$.'
  },
  {
    id: 'nvt-chem-32',
    subject: 'chemistry',
    chapterId: 'chem-biomolecules',
    diff: 'Easy',
    question: 'If the number of chiral carbon atoms in the open-chain structure of D-glucose is $a$ and in cyclic $\\alpha$-D-(+)-glucopyranose is $b$, then the value of $a + b$ is ______.',
    answer: '9',
    solution: 'Open-chain D-glucose has $4$ chiral carbons (C2, C3, C4, C5), so $a = 4$. Cyclization creates a new anomeric chiral centre at C1, giving $b = 5$. Thus $a + b = 4 + 5 = 9$.'
  },
  {
    id: 'nvt-chem-33',
    subject: 'chemistry',
    chapterId: 'chem-biomolecules',
    diff: 'Moderate',
    question: 'In Kjeldahl\'s estimation of nitrogen, the $\\mathrm{NH_3}$ evolved from $0.7\\text{ g}$ of an organic compound was completely neutralized by $20\\text{ mL}$ of $0.5\\text{ M}$ $\\mathrm{H_2SO_4}$. The percentage of nitrogen in the compound is ______ $\\%$.',
    answer: '40',
    solution: 'Normality of $0.5\\text{ M}$ $\\mathrm{H_2SO_4}$ is $N = 1.0\\text{ N}$. Percentage of nitrogen $= \\frac{1.4 \\times N \\times V(\\text{mL})}{w(\\text{g})} = \\frac{1.4 \\times 1.0 \\times 20}{0.7} = 40\\%$.'
  },

  // ==================== MATHEMATICS (33 Questions | 21 Chapters) ====================
  {
    id: 'nvt-math-01',
    subject: 'maths',
    chapterId: 'math-sets',
    diff: 'Easy',
    question: 'Let $A$ be a set with $4$ elements and $B$ be a set with $3$ elements. The total number of onto (surjective) functions from $A$ to $B$ is ______.',
    answer: '36',
    solution: 'By inclusion-exclusion, the number of surjective functions is $3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4 = 81 - 48 + 3 = 36$.'
  },
  {
    id: 'nvt-math-02',
    subject: 'maths',
    chapterId: 'math-sets',
    diff: 'Moderate',
    question: 'If a function $f$ satisfies $f(x) + 2f\\left(\\frac{1}{x}\\right) = 6x$ for all $x \\neq 0$, then the value of $f\\left(\\frac{1}{2}\\right)$ is ______.',
    answer: '7',
    solution: 'Replacing $x$ with $\\frac{1}{x}$ gives $f\\left(\\frac{1}{x}\\right) + 2f(x) = \\frac{6}{x}$. Multiplying by $2$ and subtracting the original equation yields $3f(x) = \\frac{12}{x} - 6x \\implies f(x) = \\frac{4}{x} - 2x$. Therefore, $f\\left(\\frac{1}{2}\\right) = 8 - 1 = 7$.'
  },
  {
    id: 'nvt-math-03',
    subject: 'maths',
    chapterId: 'math-quadratic',
    diff: 'Easy',
    question: 'If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $x^2 - 5x + 3 = 0$, then the value of $\\alpha^3 + \\beta^3$ is ______.',
    answer: '80',
    solution: 'From Vieta\'s formulas, $\\alpha + \\beta = 5$ and $\\alpha\\beta = 3$. Hence $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta) = 125 - 3(3)(5) = 80$.'
  },
  {
    id: 'nvt-math-04',
    subject: 'maths',
    chapterId: 'math-complex',
    diff: 'Moderate',
    question: 'If $\\omega$ is a non-real cube root of unity, then the value of $(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5$ is ______.',
    answer: '32',
    solution: 'Using $1 + \\omega + \\omega^2 = 0$, we get $(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5 = (-2\\omega)^5 + (-2\\omega^2)^5 = -32(\\omega^5 + \\omega^{10}) = -32(\\omega^2 + \\omega) = -32(-1) = 32$.'
  },
  {
    id: 'nvt-math-05',
    subject: 'maths',
    chapterId: 'math-seq',
    diff: 'Easy',
    question: 'The sum of the first $n$ terms of an arithmetic progression is $S_n = 3n^2 + 2n$. The $10\\text{th}$ term of this AP is ______.',
    answer: '59',
    solution: 'The $10\\text{th}$ term is $a_{10} = S_{10} - S_9 = (3 \\times 100 + 20) - (3 \\times 81 + 18) = 320 - 261 = 59$.'
  },
  {
    id: 'nvt-math-06',
    subject: 'maths',
    chapterId: 'math-seq',
    diff: 'Hard',
    question: 'The sum of the infinite arithmetico-geometric series $S = 1 + \\frac{3}{2} + \\frac{5}{4} + \\frac{7}{8} + \\frac{9}{16} + \\cdots$ is ______.',
    answer: '6',
    solution: 'Here $a = 1, d = 2, r = \\frac{1}{2}$. For $|r| < 1$, $S = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} = \\frac{1}{1/2} + \\frac{2(1/2)}{(1/2)^2} = 2 + 4 = 6$.'
  },
  {
    id: 'nvt-math-07',
    subject: 'maths',
    chapterId: 'math-pnc',
    diff: 'Moderate',
    question: 'The number of non-negative integer solutions to the equation $x_1 + x_2 + x_3 + x_4 = 10$ is ______.',
    answer: '286',
    solution: 'By the stars-and-bars formula, the number of non-negative integer solutions is $\\binom{10 + 4 - 1}{4 - 1} = \\binom{13}{3} = \\frac{13 \\times 12 \\times 11}{6} = 286$.'
  },
  {
    id: 'nvt-math-08',
    subject: 'maths',
    chapterId: 'math-pnc',
    diff: 'Hard',
    question: 'All possible $6$-letter words formed using the letters of the word $\\text{SPRINT}$ (without repetition) are arranged in dictionary order. The rank of the word $\\text{SPRINT}$ is ______.',
    answer: '541',
    solution: 'Alphabetical order of letters is $\\text{I, N, P, R, S, T}$. Counting preceding words: $4 \\times 5!$ (before $\\text{S}$) $+ 2 \\times 4!$ (before $\\text{P}$) $+ 2 \\times 3!$ (before $\\text{R}$) $+ 0 \\times 2! + 0 \\times 1! + 1 = 480 + 48 + 12 + 1 = 541$.'
  },
  {
    id: 'nvt-math-09',
    subject: 'maths',
    chapterId: 'math-binomial',
    diff: 'Moderate',
    question: 'The term independent of $x$ in the binomial expansion of $\\left(2x^2 - \\frac{1}{x}\\right)^6$ is ______.',
    answer: '60',
    solution: 'The general term is $T_{r+1} = \\binom{6}{r}(2x^2)^{6-r}\\left(-\\frac{1}{x}\\right)^r = \\binom{6}{r}2^{6-r}(-1)^r x^{12 - 3r}$. Setting $12 - 3r = 0$ gives $r = 4$, so $T_5 = \\binom{6}{4}2^2(-1)^4 = 15 \\times 4 = 60$.'
  },
  {
    id: 'nvt-math-10',
    subject: 'maths',
    chapterId: 'math-binomial',
    diff: 'Hard',
    question: 'The remainder when $7^{103}$ is divided by $25$ is ______.',
    answer: '18',
    solution: 'Write $7^{103} = 7 \\cdot (7^2)^{51} = 7(50 - 1)^{51}$. Expanding binomially modulo $25$, $7(50 - 1)^{51} \\equiv 7(-1)^{51} = -7 \\equiv 18 \\pmod{25}$.'
  },
  {
    id: 'nvt-math-11',
    subject: 'maths',
    chapterId: 'math-matrices',
    diff: 'Moderate',
    question: 'If $A$ is a $3 \\times 3$ matrix with $|A| = 4$ and $|\\mathrm{adj}(2A)| = 2^k$, then the value of $k$ is ______.',
    answer: '10',
    solution: 'For a $3 \\times 3$ matrix, $|2A| = 2^3|A| = 8 \\times 4 = 32 = 2^5$. Then $|\\mathrm{adj}(2A)| = |2A|^{3-1} = (2^5)^2 = 2^{10}$, giving $k = 10$.'
  },
  {
    id: 'nvt-math-12',
    subject: 'maths',
    chapterId: 'math-matrices',
    diff: 'Hard',
    question: 'If the system of linear equations $x + y + z = 6$, $x + 2y + 3z = 10$, and $x + 2y + \\lambda z = \\mu$ has infinitely many solutions, then the value of $\\lambda + \\mu$ is ______.',
    answer: '13',
    solution: 'For infinitely many solutions, the coefficient determinant must vanish: $\\Delta = \\lambda - 3 = 0 \\implies \\lambda = 3$. Then the second and third equations are consistent only when $\\mu = 10$. Hence $\\lambda + \\mu = 3 + 10 = 13$.'
  },
  {
    id: 'nvt-math-13',
    subject: 'maths',
    chapterId: 'math-prob',
    diff: 'Moderate',
    question: 'Two fair six-sided dice are rolled simultaneously. If the probability that the sum of the numbers on the top faces is a prime number is $\\frac{p}{q}$ (where $p$ and $q$ are coprime positive integers), then the value of $p + q$ is ______.',
    answer: '17',
    solution: 'Prime sums are $2, 3, 5, 7,$ and $11$, with outcome counts $1 + 2 + 4 + 6 + 2 = 15$ out of $36$. Thus $P = \\frac{15}{36} = \\frac{5}{12}$, giving $p + q = 5 + 12 = 17$.'
  },
  {
    id: 'nvt-math-14',
    subject: 'maths',
    chapterId: 'math-prob',
    diff: 'Hard',
    question: 'Bag I contains $4$ red and $6$ black balls, while Bag II contains $5$ red and $5$ black balls. One bag is chosen at random and a ball drawn from it is found to be red. If the probability that it came from Bag I is $\\frac{p}{q}$ (with $\\gcd(p, q) = 1$), then the value of $p + q$ is ______.',
    answer: '13',
    solution: 'By Bayes\' theorem, $P(B_1 \\mid R) = \\frac{\\frac{1}{2}\\cdot\\frac{4}{10}}{\\frac{1}{2}\\cdot\\frac{4}{10} + \\frac{1}{2}\\cdot\\frac{5}{10}} = \\frac{4}{9}$. Therefore, $p + q = 4 + 9 = 13$.'
  },
  {
    id: 'nvt-math-15',
    subject: 'maths',
    chapterId: 'math-stats',
    diff: 'Moderate',
    question: 'The mean and variance of $5$ observations are $4$ and $5.2$ respectively. If three of the observations are $1, 2,$ and $6$, then the absolute difference between the remaining two observations is ______.',
    answer: '3',
    solution: 'Let the other two observations be $a$ and $b$. From the mean, $1 + 2 + 6 + a + b = 20 \\implies a + b = 11$. From variance, $\\frac{1 + 4 + 36 + a^2 + b^2}{5} - 16 = 5.2 \\implies a^2 + b^2 = 65$. Then $2ab = 121 - 65 = 56$, so $(a - b)^2 = 65 - 56 = 9 \\implies |a - b| = 3$.'
  },
  {
    id: 'nvt-math-16',
    subject: 'maths',
    chapterId: 'math-trig',
    diff: 'Moderate',
    question: 'The number of real solutions of the equation $2\\sin^2 x + 5\\sin x - 3 = 0$ in the closed interval $[0, 3\\pi]$ is ______.',
    answer: '4',
    solution: 'Factoring gives $(2\\sin x - 1)(\\sin x + 3) = 0$. Since $|\\sin x| \\le 1$, only $\\sin x = \\frac{1}{2}$ is valid. In $[0, 3\\pi]$, the solutions are $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{13\\pi}{6}, \\frac{17\\pi}{6}$, giving $4$ solutions.'
  },
  {
    id: 'nvt-math-17',
    subject: 'maths',
    chapterId: 'math-lines',
    diff: 'Easy',
    question: 'The perpendicular distance between the parallel straight lines $3x + 4y - 7 = 0$ and $6x + 8y + 16 = 0$ is ______.',
    answer: '3',
    solution: 'Rewriting the second line as $3x + 4y + 8 = 0$, the distance between the parallel lines is $d = \\frac{|8 - (-7)|}{\\sqrt{3^2 + 4^2}} = \\frac{15}{5} = 3$.'
  },
  {
    id: 'nvt-math-18',
    subject: 'maths',
    chapterId: 'math-circles',
    diff: 'Moderate',
    question: 'The length of the tangent drawn from the point $(5, 4)$ to the circle $x^2 + y^2 - 4x - 2y - 4 = 0$ is ______.',
    answer: '3',
    solution: 'Length of tangent $L = \\sqrt{S_1} = \\sqrt{5^2 + 4^2 - 4(5) - 2(4) - 4} = \\sqrt{25 + 16 - 20 - 8 - 4} = \\sqrt{9} = 3$.'
  },
  {
    id: 'nvt-math-19',
    subject: 'maths',
    chapterId: 'math-conics',
    diff: 'Easy',
    question: 'If the focal distance of a point $P$ on the parabola $y^2 = 12x$ is $10$, then the abscissa ($x$-coordinate) of $P$ is ______.',
    answer: '7',
    solution: 'For $y^2 = 4ax = 12x$, we have $a = 3$. Focal distance is $x_1 + a = 10 \\implies x_1 = 10 - 3 = 7$.'
  },
  {
    id: 'nvt-math-20',
    subject: 'maths',
    chapterId: 'math-conics',
    diff: 'Moderate',
    question: 'For the hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$, let $e$ be its eccentricity and $L$ be the length of its latus rectum. The value of $4e + 2L$ is ______.',
    answer: '14',
    solution: 'Here $a = 4$ and $b = 3$. Eccentricity $e = \\sqrt{1 + \\frac{9}{16}} = \\frac{5}{4}$, and latus rectum $L = \\frac{2b^2}{a} = \\frac{18}{4} = \\frac{9}{2}$. Thus $4e + 2L = 5 + 9 = 14$.'
  },
  {
    id: 'nvt-math-21',
    subject: 'maths',
    chapterId: 'math-lcd',
    diff: 'Easy',
    question: 'The value of $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$ is ______.',
    answer: '8',
    solution: 'Using $1 - \\cos(4x) = 2\\sin^2(2x)$, we have $\\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x^2} = 8\\lim_{x \\to 0}\\left(\\frac{\\sin 2x}{2x}\\right)^2 = 8$.'
  },
  {
    id: 'nvt-math-22',
    subject: 'maths',
    chapterId: 'math-lcd',
    diff: 'Hard',
    question: 'Let $f(x) = |x - 1| + |x - 2| + |x - 4| + |x^2 - 9|$. The total number of real points $x \\in \\mathbb{R}$ where $f(x)$ is not differentiable is ______.',
    answer: '5',
    solution: 'Sharp corners occur at the distinct simple zeros of the expressions inside the absolute values: $x = 1, 2, 4, -3,$ and $3$. At each point, only one term is non-differentiable while the others are smooth, giving $5$ points of non-differentiability.'
  },
  {
    id: 'nvt-math-23',
    subject: 'maths',
    chapterId: 'math-aod',
    diff: 'Moderate',
    question: 'The maximum value of the function $f(x) = -2x^3 + 3x^2 + 12x + 5$ on the closed interval $[0, 3]$ is ______.',
    answer: '25',
    solution: 'Differentiating gives $f\'(x) = -6x^2 + 6x + 12 = -6(x - 2)(x + 1)$. The only critical point in $[0, 3]$ is $x = 2$. Checking values: $f(0) = 5$, $f(2) = 25$, and $f(3) = 14$. Maximum value is $25$.'
  },
  {
    id: 'nvt-math-24',
    subject: 'maths',
    chapterId: 'math-indef',
    diff: 'Moderate',
    question: 'If $\\int \\frac{5x + 7}{(x + 1)(x + 2)}\\,dx = a\\ln|x + 1| + b\\ln|x + 2| + C$ (where $C$ is the constant of integration), then the value of $a^2 + b^2$ is ______.',
    answer: '13',
    solution: 'Using partial fractions, $\\frac{5x + 7}{(x + 1)(x + 2)} = \\frac{2}{x + 1} + \\frac{3}{x + 2}$. Integrating gives $a = 2$ and $b = 3$, so $a^2 + b^2 = 4 + 9 = 13$.'
  },
  {
    id: 'nvt-math-25',
    subject: 'maths',
    chapterId: 'math-def',
    diff: 'Moderate',
    question: 'The value of the definite integral $I = \\int_2^8 \\frac{\\sqrt{10 - x}}{\\sqrt{x} + \\sqrt{10 - x}}\\,dx$ is ______.',
    answer: '3',
    solution: 'Applying King\'s property ($x \\to 2 + 8 - x = 10 - x$), we get $I = \\int_2^8 \\frac{\\sqrt{x}}{\\sqrt{10 - x} + \\sqrt{x}}\\,dx$. Adding both forms yields $2I = \\int_2^8 1\\,dx = 6 \\implies I = 3$.'
  },
  {
    id: 'nvt-math-26',
    subject: 'maths',
    chapterId: 'math-def',
    diff: 'Hard',
    question: 'Let $f(x) = \\int_0^{x^2} (t^2 + 3t + 1)\\,dt$. The value of $f\'(2)$ is ______.',
    answer: '116',
    solution: 'By the Newton-Leibniz rule, $f\'(x) = \\left((x^2)^2 + 3(x^2) + 1\\right) \\cdot 2x = 2x(x^4 + 3x^2 + 1)$. Substituting $x = 2$ gives $f\'(2) = 4(16 + 12 + 1) = 4 \\times 29 = 116$.'
  },
  {
    id: 'nvt-math-27',
    subject: 'maths',
    chapterId: 'math-area',
    diff: 'Moderate',
    question: 'If the area (in sq. units) bounded by the parabola $y = x^2$ and the line $y = 2x + 3$ is $\\frac{p}{q}$ (where $p$ and $q$ are coprime positive integers), then the value of $p + q$ is ______.',
    answer: '35',
    solution: 'Solving $x^2 = 2x + 3$ gives intersection points $x = -1$ and $x = 3$. Area $= \\int_{-1}^3 (2x + 3 - x^2)\\,dx = \\left[x^2 + 3x - \\frac{x^3}{3}\\right]_{-1}^3 = 9 - \\left(-\\frac{5}{3}\\right) = \\frac{32}{3}$. Hence $p + q = 32 + 3 = 35$.'
  },
  {
    id: 'nvt-math-28',
    subject: 'maths',
    chapterId: 'math-de',
    diff: 'Moderate',
    question: 'Let $y = y(x)$ be the solution of the differential equation $x\\frac{dy}{dx} + 2y = 4x^2$ ($x > 0$) passing through the point $(1, 5)$. The value of $y(2)$ is ______.',
    answer: '5',
    solution: 'Rewriting as $\\frac{dy}{dx} + \\frac{2}{x}y = 4x$, the integrating factor is $e^{\\int (2/x)dx} = x^2$. Thus $yx^2 = \\int 4x^3\\,dx = x^4 + C$. Using $(1, 5)$ gives $C = 4$, so $y(x) = x^2 + \\frac{4}{x^2}$ and $y(2) = 4 + 1 = 5$.'
  },
  {
    id: 'nvt-math-29',
    subject: 'maths',
    chapterId: 'math-de',
    diff: 'Hard',
    question: 'Let $y = y(x)$ satisfy $\\frac{dy}{dx} = 2x(y + 1)$ with $y(0) = 1$. The value of $\\ln\\left(\\frac{y(2) + 1}{2}\\right)$ is ______.',
    answer: '4',
    solution: 'Separating variables gives $\\frac{dy}{y + 1} = 2x\\,dx \\implies \\ln|y + 1| = x^2 + C$. Using $y(0) = 1$ gives $C = \\ln 2$, so $\\ln\\left(\\frac{y + 1}{2}\\right) = x^2$. At $x = 2$, this equals $2^2 = 4$.'
  },
  {
    id: 'nvt-math-30',
    subject: 'maths',
    chapterId: 'math-vectors',
    diff: 'Moderate',
    question: 'Let $\\vec{a}$ and $\\vec{b}$ be two vectors such that $|\\vec{a}| = 3$, $|\\vec{b}| = 5$, and $|\\vec{a} + \\vec{b}| = 7$. The value of $|\\vec{a} - \\vec{b}|^2$ is ______.',
    answer: '19',
    solution: 'By the parallelogram identity, $|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$. Thus $49 + |\\vec{a} - \\vec{b}|^2 = 2(9 + 25) = 68$, giving $|\\vec{a} - \\vec{b}|^2 = 19$.'
  },
  {
    id: 'nvt-math-31',
    subject: 'maths',
    chapterId: 'math-vectors',
    diff: 'Hard',
    question: 'If the three vectors $\\vec{a} = \\hat{i} + 2\\hat{j} + \\hat{k}$, $\\vec{b} = 2\\hat{i} + \\lambda\\hat{j} + 3\\hat{k}$, and $\\vec{c} = 4\\hat{i} + 7\\hat{j} + 5\\hat{k}$ are coplanar, then the value of $\\lambda$ is ______.',
    answer: '3',
    solution: 'For coplanarity, $[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = \\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & \\lambda & 3 \\\\ 4 & 7 & 5 \\end{vmatrix} = (5\\lambda - 21) - 2(10 - 12) + (14 - 4\\lambda) = \\lambda - 3 = 0$, giving $\\lambda = 3$.'
  },
  {
    id: 'nvt-math-32',
    subject: 'maths',
    chapterId: 'math-3d',
    diff: 'Moderate',
    question: 'The shortest distance between the two skew lines $\\vec{r} = (\\hat{i} + 2\\hat{j} + \\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} + 2\\hat{k})$ and $\\vec{r} = (4\\hat{i} + 3\\hat{k}) + \\mu(2\\hat{i} + \\hat{j} - 2\\hat{k})$ is ______.',
    answer: '4',
    solution: 'Here $\\vec{a}_2 - \\vec{a}_1 = 3\\hat{i} - 2\\hat{j} + 2\\hat{k}$ and $\\vec{b}_1 \\times \\vec{b}_2 = -6\\hat{i} + 6\\hat{j} - 3\\hat{k}$ with $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{36 + 36 + 9} = 9$. Shortest distance $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{|-18 - 12 - 6|}{9} = \\frac{36}{9} = 4$.'
  },
  {
    id: 'nvt-math-33',
    subject: 'maths',
    chapterId: 'math-3d',
    diff: 'Hard',
    question: 'If $Q(\\alpha, \\beta, \\gamma)$ is the mirror image of the point $P(1, 6, 3)$ in the line $\\frac{x}{1} = \\frac{y - 1}{2} = \\frac{z - 2}{3}$, then the value of $\\alpha + \\beta + \\gamma$ is ______.',
    answer: '8',
    solution: 'A general point on the line is $M(t, 2t + 1, 3t + 2)$. Setting $\\overrightarrow{PM}\\cdot(1, 2, 3) = 0$ yields $(t - 1) + 2(2t - 5) + 3(3t - 1) = 14t - 14 = 0 \\implies t = 1$, so $M = (1, 3, 5)$. Since $M$ is the midpoint of $PQ$, $Q = (2 - 1, 6 - 6, 10 - 3) = (1, 0, 7)$, and $\\alpha + \\beta + \\gamma = 1 + 0 + 7 = 8$.'
  }
];
