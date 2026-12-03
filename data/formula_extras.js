// Additional High-Yield JEE Main Formula & Master Comparison Sheets
// Complements PHYSICS_NOTES, CHEMISTRY_NOTES & MATHS_NOTES without altering any original content.

export const EXTRA_FORMULA_SHEETS = [
  {
    id: 'chem-reagents-master',
    syllabusId: 'chem-carbonyls',
    subject: 'chemistry',
    title: 'Master Organic Reagents & Conversions Cheat Sheet',
    weight: 1,
    avgQs: '3-4 Qs/shift',
    summary: 'Every high-frequency reducing, oxidizing, hydrating & halogenating reagent side-by-side — zero confusion.',
    items: [
      {
        label: 'Reducing Agents: NaBH₄ vs LiAlH₄ vs DIBAL-H',
        formula: '$\\text{NaBH}_4: \\text{Ald, Ket, RCOCl} \\; | \\; \\text{LiAlH}_4: \\text{All } (\\text{except isolated C=C}) \\; | \\; \\text{DIBAL-H } (-78^\\circ\\text{C}): \\text{Esters/RCN} \\to \\text{RCHO}$',
        note: 'Trap: $\\text{LiAlH}_4$ reduces aliphatic $\\text{R-NO}_2 \\to \\text{R-NH}_2$, but aromatic $\\text{Ph-NO}_2 \\to \\text{Ph-N=N-Ph}$ (azobenzene)!'
      },
      {
        label: 'Alkene Hydration (3 Classic Reagents)',
        formula: '$\\text{H}_3\\text{O}^+$ (Mark + rearr.) | $\\text{Hg(OAc)}_2/\\text{NaBH}_4$ (Mark, NO rearr.) | $\\text{BH}_3\\cdot\\text{THF}/\\text{H}_2\\text{O}_2$ (Anti-Mark, syn)',
        note: 'Top-3 most repeated JEE Main Organic pattern. Hydroboration-oxidation gives net syn anti-Markovnikov alcohol.'
      },
      {
        label: 'Alcohol Oxidation: Mild vs Strong',
        formula: '$\\text{PCC / PDC / Cu (573 K)}: 1^\\circ \\to \\text{RCHO} \\; | \\; \\text{Jones / KMnO}_4\\text{ / K}_2\\text{Cr}_2\\text{O}_7\\text{-H}^+: 1^\\circ \\to \\text{RCOOH}$',
        note: '$\\text{MnO}_2$ selectively oxidizes ONLY allylic and benzylic alcohols to aldehydes/ketones.'
      },
      {
        label: 'Alkyne Partial Reduction (cis vs trans)',
        formula: '$\\text{H}_2 / \\text{Lindlar (Pd-CaCO}_3\\text{)} \\to \\text{cis-Alkene} \\quad | \\quad \\text{Na / liq. NH}_3 \\text{ (Birch)} \\to \\text{trans-Alkene}$',
        note: 'Hydration of alkynes with $\\text{HgSO}_4/\\text{H}_2\\text{SO}_4$ gives ketones (only ethyne $\\text{HC}\\equiv\\text{CH}$ gives acetaldehyde).'
      },
      {
        label: 'Carbonyl Deoxygenation ($\\text{C=O} \\to \\text{CH}_2$)',
        formula: '$\\text{Clemmensen: Zn-Hg / HCl} \\quad | \\quad \\text{Wolff-Kishner: NH}_2\\text{NH}_2 / \\text{KOH, } \\Delta \\quad | \\quad \\text{Red P + HI}$',
        note: 'Use Clemmensen for base-sensitive groups; Wolff-Kishner for acid-sensitive groups (e.g., $-\\text{OH}$).'
      },
      {
        label: 'Ozonolysis & Baeyer\'s Test',
        formula: '$\\text{O}_3/\\text{Zn-H}_2\\text{O}: \\text{Ald/Ket} \\; | \\; \\text{O}_3/\\text{H}_2\\text{O}_2: \\text{Acid/Ket} \\; | \\; \\text{Cold dil. KMnO}_4: \\text{syn-Diol}$',
        note: 'Peroxide effect ($\\text{R}_2\\text{O}_2$, anti-Markovnikov) works ONLY with $\\text{HBr}$, NEVER with $\\text{HCl}$ or $\\text{HI}$!'
      }
    ],
    traps: [
      'Grignard $\\text{RMgX}$ reacts instantly with ANY acidic H ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{RCOOH}, \\text{RNH}_2, \\text{RC}\\equiv\\text{CH}$) to give plain alkane $\\text{R-H}$!',
      'Haloform test ($\\text{I}_2/\\text{NaOH} \\to \\text{CHI}_3$ yellow ppt) requires $\\text{CH}_3\\text{CO}-$ or $\\text{CH}_3\\text{CH(OH)}-$ (NOT acids/esters/amides!).'
    ]
  },
  {
    id: 'chem-inorganic-exceptions',
    syllabusId: 'chem-salt',
    subject: 'chemistry',
    title: 'Inorganic NCERT Exceptions, Colors & Salt Analysis Sheet',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Direct NCERT line-by-line facts, anomalous trends, salt tests & biomolecules you cannot afford to miss.',
    items: [
      {
        label: 'Ionization Enthalpy & Electron Gain Exceptions',
        formula: '$\\text{IE}_1: \\text{Be} > \\text{B}, \\; \\text{N} > \\text{O}, \\; \\text{Mg} > \\text{Al}, \\; \\text{P} > \\text{S} \\quad | \\quad |\\Delta_{eg}H|: \\text{Cl} > \\text{F}, \\; \\text{S} > \\text{O}$',
        note: 'Atomic radius exception in Group 13: $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$ (poor $3d$ shielding of Ga).'
      },
      {
        label: 'Neutral & Amphoteric Oxides (Must Memorize)',
        formula: '\\text{Neutral: } \\text{CO, NO, N}_2\\text{O} \\quad | \\quad \\text{Amphoteric: } \\text{Al}_2\\text{O}_3, \\text{ZnO, PbO, SnO, BeO, Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5',
        note: 'High-oxidation d-block oxides ($\\text{Mn}_2\\text{O}_7, \\text{CrO}_3$) are strongly acidic.'
      },
      {
        label: 'KMnO₄ & K₂Cr₂O₇ n-Factors & pH Shift',
        formula: '$\\text{MnO}_4^-: n=5 \\text{ (acidic)}, \\; n=3 \\text{ (neutral)}, \\; n=1 \\text{ (strong base)} \\quad | \\quad \\text{Cr}_2\\text{O}_7^{2-}: n=6$',
        note: '$\\text{CrO}_4^{2-}$ (yellow, basic pH) $\\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}$ (orange, acidic pH). Both colored by LMCT ($d^0$)!'
      },
      {
        label: 'Lassaigne, Brown Ring & Chromyl Chloride Tests',
        formula: '$\\text{Brown ring: } [\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+} \\; (\\text{Fe}^{+1}) \\quad | \\quad \\text{Chromyl gas: } \\text{CrO}_2\\text{Cl}_2 \\text{ (orange-red)}$',
        note: 'Chromyl chloride FAILS for covalent chlorides: $\\text{AgCl, Hg}_2\\text{Cl}_2, \\text{PbCl}_2, \\text{SnCl}_2$. Lassaigne N+S together = blood-red $[\\text{Fe(SCN)}]^{2+}$.'
      },
      {
        label: 'Biomolecules: Reducing Sugars & Vitamins',
        formula: '\\text{Non-reducing: ONLY Sucrose} \\quad | \\quad \\text{Water-soluble Vitamins: B, C} \\quad | \\quad \\text{Fat-soluble: A, D, E, K}',
        note: 'Only optically inactive amino acid: Glycine. Vitamin $\\text{B}_{12}$ contains Cobalt (Co). DNA has Thymine; RNA has Uracil.'
      },
      {
        label: 'Xenon Compounds & P-Oxoacids Basicity',
        formula: '$\\text{XeF}_2\\text{ (Linear)}, \\; \\text{XeF}_4\\text{ (Sq. Planar)}, \\; \\text{XeOF}_4\\text{ (Sq. Pyr.)} \\; | \\; \\text{Basicity: H}_3\\text{PO}_2(1), \\text{H}_3\\text{PO}_3(2), \\text{H}_3\\text{PO}_4(3)$',
        note: 'Basicity of P-oxoacids = number of $\\text{P-OH}$ bonds; reducing power $\\propto$ number of $\\text{P-H}$ bonds.'
      }
    ],
    traps: [
      'In 3d series, ONLY Copper has positive $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$; $\\text{Zn, Cd, Hg}$ are non-transition ($d^{10}$).',
      'Hydrazine ($\\text{NH}_2\\text{NH}_2$) has NO carbon, so it does NOT give Lassaigne\'s test for Nitrogen!'
    ]
  },
  {
    id: 'phy-mechanics-core',
    syllabusId: 'phy-gravitation',
    subject: 'physics',
    title: 'Mechanics Core: Kinematics, NLM, WPE, COM & Gravitation',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'High-speed formulas for projectile, banking, vertical circles, elastic collisions, and satellites.',
    items: [
      {
        label: 'Projectile Motion & Trajectory',
        formula: '$T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$',
        note: 'Complementary angles $\\theta$ and $90^\\circ - \\theta$ give identical range $R$. Useful identity: $R\\tan\\theta = 4H$.'
      },
      {
        label: 'Banking of Roads & Vertical Circular Motion',
        formula: '$v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}} \\quad | \\quad v_{\\text{bot}} = \\sqrt{5gR}, \\; v_{\\text{mid}} = \\sqrt{3gR}, \\; v_{\\text{top}} = \\sqrt{gR}$',
        note: 'For a light rigid ROD instead of a string: $v_{\\text{top}} = 0 \\implies v_{\\text{bot}} = \\sqrt{4gR}$. $T_{\\text{bot}} - T_{\\text{top}} = 6mg$.'
      },
      {
        label: '1D Collision KE Loss & Rebounds',
        formula: '$\\Delta K_{\\text{lost}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2), \\quad h_n = e^{2n} h_0$',
        note: 'For $e = 1$ and $m_1 = m_2$, velocities simply swap! Total distance on floor rebounds $= h_0\\frac{1+e^2}{1-e^2}$.'
      },
      {
        label: 'Gravitation: Altitude, Depth & Center Potential',
        formula: '$g_h = \\frac{g}{(1+h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right), \\quad g_d = g\\left(1 - \\frac{d}{R}\\right), \\quad V_{\\text{center}} = -\\frac{3GM}{2R}$',
        note: 'At Earth\'s center, $g = 0$ but potential $V$ is $1.5\\times$ deeper than surface potential ($-GM/R$)!'
      },
      {
        label: 'Satellite Speed, Energy & Kepler\'s 3rd Law',
        formula: '$v_o = \\sqrt{\\frac{GM}{r}}, \\quad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_{o,\\text{surf}}, \\quad E = -K = \\frac{U}{2} = -\\frac{GMm}{2r}, \\quad T^2 \\propto r^3$',
        note: 'Escape velocity is independent of launch angle and projectile mass.'
      },
      {
        label: 'Units, Errors & Experimental Least Count',
        formula: '$Z = \\frac{A^a B^b}{C^c} \\implies \\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}$',
        note: 'Vernier LC $= 1\\text{ MSD} - 1\\text{ VSD}$; Screw Gauge LC $= \\text{Pitch}/N$. True reading $=$ Observed $-$ Zero error (with sign).'
      }
    ],
    traps: [
      'Work-Energy Theorem $W_{\\text{all}} = \\Delta K$ is ALWAYS valid (even with friction and pseudo forces!).',
      'Dimensions shortcut: $RC$, $L/R$, and $\\sqrt{LC}$ all have dimensions of Time $[T]$; $1/\\sqrt{\\mu_0\\varepsilon_0} = [LT^{-1}]$.'
    ]
  },
  {
    id: 'phy-fluids-shm-waves',
    syllabusId: 'phy-solids-fluids',
    subject: 'physics',
    title: 'Solids, Fluids, SHM, Waves, Capacitors & EMI',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Formula goldmine for Elasticity, Surface Tension, Terminal Speed, Organ Pipes, RC/LR & Motional EMF.',
    items: [
      {
        label: 'Elasticity & Energy Density',
        formula: '$\\Delta L = \\frac{FL}{AY}, \\quad \\Delta L_{\\text{own wt}} = \\frac{MgL}{2AY}, \\quad u = \\frac{1}{2}\\text{Stress} \\times \\text{Strain} = \\frac{1}{2}Y\\varepsilon^2$',
        note: 'Clamped heated rod develops thermal stress $= Y\\alpha\\Delta T$ (independent of length $L$!).'
      },
      {
        label: 'Fluids: Excess Pressure, Capillary & Terminal Velocity',
        formula: '$\\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\; \\Delta P_{\\text{bubble}} = \\frac{4T}{R}, \\; h = \\frac{2T\\cos\\theta}{r\\rho g}, \\; v_T = \\frac{2r^2(\\rho-\\sigma)g}{9\\eta}$',
        note: 'Terminal velocity $v_T \\propto r^2$. Efflux speed (Torricelli): $v = \\sqrt{2gh}$.'
      },
      {
        label: 'SHM Kinematics, Energy & Spring Cutting',
        formula: '$v = \\omega\\sqrt{A^2 - x^2}, \\quad E = \\frac{1}{2}m\\omega^2 A^2, \\quad T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{pend}} = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$',
        note: 'Cutting a spring into $n$ equal parts multiplies $k$ by $n$ ($kL = \\text{const}$). Spring period is independent of $g$!'
      },
      {
        label: 'Organ Pipes & Doppler Effect',
        formula: '$f_{\\text{open}} = \\frac{nv}{2L} \\text{ (all } n\\text{)}, \\quad f_{\\text{closed}} = \\frac{(2n-1)v}{4L} \\text{ (odd only)}, \\quad f\' = f\\frac{v \\pm v_o}{v \\mp v_s}$',
        note: 'Approaching source/observer $\\implies$ pitch rises ($+$ in numerator, $-$ in denominator).'
      },
      {
        label: 'Capacitor Dielectric Slab & RC Transients',
        formula: '$C = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\quad q_{\\text{chg}}(t) = Q_0(1 - e^{-t/RC}), \\quad \\Delta H_{\\text{share}} = \\frac{1}{2}\\frac{C_1 C_2}{C_1+C_2}(V_1-V_2)^2$',
        note: 'Battery connected ($V$ const): $U \\to KU$. Battery disconnected ($Q$ const): $U \\to U/K$.'
      },
      {
        label: 'Motional EMF & LR Circuit Growth/Decay',
        formula: '$\\varepsilon_{\\text{rod}} = Blv, \\quad \\varepsilon_{\\text{rot}} = \\frac{1}{2}B\\omega L^2, \\quad U_L = \\frac{1}{2}LI^2, \\quad I(t) = I_0(1 - e^{-Rt/L})$',
        note: 'At $t=0$, uncharged capacitor = short wire, inductor = open switch. At $t=\\infty$, they reverse roles!'
      }
    ],
    traps: [
      'Soap bubble in air has TWO free surfaces ($4T/R$), but an air bubble inside water has only ONE surface ($2T/R$)!',
      'In SHM, frequency of Kinetic/Potential energy oscillation is $2f$ (twice the displacement frequency $f$!).'
    ]
  },
  {
    id: 'math-coord-trig',
    syllabusId: 'math-lines',
    subject: 'maths',
    title: 'Coordinate Core: Straight Lines, Circles, Trig & ITF',
    weight: 1,
    avgQs: '3-4 Qs/shift (combined)',
    summary: 'Point-line image formulas, orthogonal circles, universal T=0 tangent rule & ITF principal branches.',
    items: [
      {
        label: 'Foot of Perpendicular & Mirror Image in Line $ax+by+c=0$',
        formula: '$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = \\frac{-k_0(ax_1 + by_1 + c)}{a^2 + b^2} \\quad (k_0=1 \\text{ foot}, \\; k_0=2 \\text{ image})$',
        note: 'Distance between parallel lines $= \\frac{|c_1 - c_2|}{\\sqrt{a^2+b^2}}$. Centroid $G$ divides $H$ (orthocentre) and $O$ (circumcentre) in $2:1$.'
      },
      {
        label: 'Circles: Orthogonality, Tangent Length & Chord',
        formula: '$\\text{Orthogonal: } 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\quad | \\quad L_{\\text{tan}} = \\sqrt{S_1} \\quad | \\quad \\text{Midpoint chord: } T = S_1$',
        note: 'Radical axis of two circles is simply $S_1 - S_2 = 0$ (after making $x^2, y^2$ coefficients 1). Pair of tangents: $SS_1 = T^2$.'
      },
      {
        label: 'Universal Tangent Conditions ($y = mx + c$)',
        formula: '\\text{Circle: } c^2 = r^2(1+m^2) \\; | \\; \\text{Parabola: } c = \\frac{a}{m} \\; | \\; \\text{Ellipse/Hyp: } c^2 = a^2 m^2 \\pm b^2',
        note: 'At any point $(x_1, y_1)$ on a conic, tangent is $T = 0$: replace $x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x+x_1$.'
      },
      {
        label: 'Trig Super-Identities & Range',
        formula: '$-\\sqrt{a^2+b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2+b^2}, \\quad \\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$',
        note: 'Same product formula for $\\cos$ gives $\\frac{1}{4}\\cos 3\\theta$; for $\\tan$ gives $\\tan 3\\theta$ (no $1/4$!).'
      },
      {
        label: 'Inverse Trig Principal Branches & Sums',
        formula: '$\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}, \\quad \\sin^{-1},\\tan^{-1} \\in [-\\frac{\\pi}{2},\\frac{\\pi}{2}], \\; \\cos^{-1} \\in [0,\\pi]$',
        note: 'If $x>0, y>0$ and $xy > 1$, then $\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ (do NOT forget $+\\pi$!).'
      }
    ],
    traps: [
      '$\\sin^{-1}(\\sin x) = x$ ONLY when $x \\in [-\\pi/2, \\pi/2]$! Always fold angles back into the principal branch.',
      'For $a\\sin^2 x + b\\cos^2 x$, extreme values are simply $\\min(a,b)$ and $\\max(a,b)$!'
    ]
  },
  {
    id: 'math-prob-stats-pnc',
    syllabusId: 'math-prob',
    subject: 'maths',
    title: 'Algebra High-ROI: Probability, Statistics, P&C & Sets',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Guaranteed scoring pillars — Bayes, Binomial distribution, Variance shift/scale, Stars & Bars, and Dearrangements.',
    items: [
      {
        label: 'Statistics: Variance, SD & Linear Transform $y_i = a x_i + b$',
        formula: '$\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2, \\quad \\bar{y} = a\\bar{x} + b, \\quad \\sigma_y = |a|\\sigma_x, \\quad \\sigma_y^2 = a^2\\sigma_x^2$',
        note: 'Adding/subtracting constant $b$ has ZERO effect on Variance or Standard Deviation!'
      },
      {
        label: 'Bayes\' Theorem & Binomial Distribution',
        formula: '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_k)P(A|E_k)}, \\quad P(X=r) = {^nC_r}\\,p^r q^{n-r}, \\quad \\mu = np, \\; \\sigma^2 = npq$',
        note: 'Independent: $P(A \\cap B) = P(A)P(B)$. Mutually exclusive: $P(A \\cap B) = 0$ (never independent if both $>0$!).'
      },
      {
        label: 'Stars & Bars (Beggar\'s Method) & Dearrangements',
        formula: '$x_1+\\dots+x_r = n \\; (x_i \\ge 0): {^{n+r-1}C_{r-1}} \\quad | \\; (x_i \\ge 1): {^{n-1}C_{r-1}}$',
        note: 'Memorize Dearrangements: $D_2 = 1, \\; D_3 = 2, \\; D_4 = 9, \\; D_5 = 44$.'
      },
      {
        label: 'Relations & Functions Quick Count ($|A|=m, |B|=n$)',
        formula: '\\text{Relations} = 2^{mn}, \\quad \\text{Functions} = n^m, \\quad \\text{One-One } (n\\ge m) = {^nP_m}',
        note: 'On set $A$ ($n$ elements): Reflexive $= 2^{n^2-n}$, Symmetric $= 2^{n(n+1)/2}$, Reflexive & Symmetric $= 2^{n(n-1)/2}$.'
      },
      {
        label: 'Complex Numbers: Roots of Unity & Loci',
        formula: '$1 + \\omega + \\omega^2 = 0, \\; \\omega^3 = 1, \\quad ||z_1|-|z_2|| \\le |z_1 \\pm z_2| \\le |z_1|+|z_2|$',
        note: '$|z - z_1| = |z - z_2|$ is perpendicular bisector; $\\arg\\left(\\frac{z-z_1}{z-z_2}\\right) = \\pm\\frac{\\pi}{2}$ is circle on diameter $z_1 z_2$.'
      }
    ],
    traps: [
      'In combined variance of two datasets, NEVER average $\\sigma_1^2$ and $\\sigma_2^2$ directly — include $d_1^2 = (\\bar{x}_1 - \\bar{x})^2$ and $d_2^2 = (\\bar{x}_2 - \\bar{x})^2$!',
      'Number of terms in multinomial $(x_1 + x_2 + \\dots + x_k)^n$ is ${^{n+k-1}C_{k-1}}$.'
    ]
  }
];
