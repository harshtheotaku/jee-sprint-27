// Crisp inline SVG diagrams & graphs for JEE Main Physics, Chemistry & Mathematics
// Uses CSS custom properties so every figure adapts cleanly to Light & Dark modes.

const wrap = (body, caption = '', vb = '0 0 320 175') => `
<figure class="svg-diagram">
  <svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${caption}">
    ${body}
  </svg>
  ${caption ? `<figcaption>${caption}</figcaption>` : ''}
</figure>`;

const axes = (xLabel = 'x', yLabel = 'y', x0 = 42, y0 = 142, x1 = 292, y1 = 20) => `
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L8,5 L0,9 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
  <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
  <text x="${x1 - 4}" y="${y0 + 16}" font-size="11" fill="currentColor" text-anchor="end" font-weight="600">${xLabel}</text>
  <text x="${x0 - 8}" y="${y1 + 6}" font-size="11" fill="currentColor" text-anchor="end" font-weight="600">${yLabel}</text>
`;

export const DIAGRAMS = {
  // ==================== PHYSICS DIAGRAMS & GRAPHS ====================
  'phy-vt-graph': wrap(`
    ${axes('t', 'v')}
    <polygon points="42,142 125,52 215,52 270,142" fill="var(--phy-soft)" opacity="0.85"/>
    <polyline points="42,142 125,52 215,52 270,142" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <text x="80" y="88" font-size="10.5" fill="var(--phy)" font-weight="600">a &gt; 0</text>
    <text x="155" y="45" font-size="10.5" fill="var(--phy)" font-weight="600">a = 0</text>
    <text x="242" y="88" font-size="10.5" fill="var(--danger)" font-weight="600">a &lt; 0</text>
    <text x="130" y="114" font-size="11" fill="currentColor" font-weight="600">Area = Δx</text>
  `, 'v-t graph: Slope = acceleration, Signed Area = displacement'),

  'phy-projectile': wrap(`
    ${axes('x', 'y', 36, 145, 295, 20)}
    <path d="M36,145 Q156,12 276,145" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <line x1="36" y1="145" x2="94" y2="80" stroke="var(--danger)" stroke-width="2" marker-end="url(#arr)"/>
    <line x1="156" y1="78" x2="156" y2="145" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <line x1="156" y1="78" x2="210" y2="78" stroke="var(--chem)" stroke-width="2" marker-end="url(#arr)"/>
    <text x="78" y="75" font-size="11" fill="var(--danger)" font-weight="600">u</text>
    <text x="58" y="138" font-size="10.5" fill="currentColor">θ</text>
    <text x="162" y="115" font-size="11" fill="currentColor">Hₘₐₓ</text>
    <text x="192" y="71" font-size="10.5" fill="var(--chem)" font-weight="600">v = u cosθ</text>
    <text x="266" y="158" font-size="10.5" fill="currentColor">R</text>
  `, 'Projectile trajectory: horizontal speed u cosθ stays constant; v_y = 0 at H_max'),

  'phy-friction-graph': wrap(`
    ${axes('Applied F', 'Friction f')}
    <polyline points="42,142 135,52 142,68 276,68" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="135" y1="52" x2="135" y2="142" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <circle cx="135" cy="52" r="3.5" fill="var(--danger)"/>
    <text x="135" y="42" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">fₗᵢₘ = μₛN</text>
    <text x="215" y="60" font-size="10.5" fill="var(--phy)" text-anchor="middle" font-weight="600">fₖ = μₖN</text>
    <text x="64" y="102" font-size="10" fill="currentColor">Static (45°)</text>
    <text x="198" y="128" font-size="10" fill="var(--ink-muted)">Kinetic</text>
  `, 'Static friction matches F up to μ_s N, then drops slightly to constant kinetic friction μ_k N'),

  'phy-incline-fbd': wrap(`
    <polygon points="45,148 265,148 265,58" fill="var(--surface-subtle)" stroke="currentColor" stroke-width="1.5"/>
    <g transform="translate(162,92) rotate(-22)">
      <rect x="-22" y="-22" width="44" height="22" fill="var(--phy-soft)" stroke="var(--phy)" stroke-width="2" rx="3"/>
      <line x1="0" y1="-11" x2="0" y2="-54" stroke="var(--chem)" stroke-width="2"/>
      <text x="6" y="-44" font-size="10.5" fill="var(--chem)" font-weight="700">N</text>
      <line x1="0" y1="-11" x2="42" y2="-11" stroke="var(--math)" stroke-width="2"/>
      <text x="26" y="-17" font-size="10.5" fill="var(--math)" font-weight="700">f</text>
      <line x1="0" y1="-11" x2="-46" y2="-11" stroke="var(--danger)" stroke-width="2"/>
      <text x="-52" y="-17" font-size="10" fill="var(--danger)" font-weight="700">mg sinθ</text>
    </g>
    <line x1="165" y1="88" x2="165" y2="140" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3,2"/>
    <text x="170" y="135" font-size="10.5" fill="currentColor" font-weight="600">mg</text>
    <text x="80" y="142" font-size="11" fill="currentColor">θ</text>
  `, 'Block on rough incline: N = mg cosθ, driving component = mg sinθ'),

  'phy-g-variation': wrap(`
    ${axes('r (from center)', 'g(r)')}
    <polyline points="42,142 132,42" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <path d="M132,42 Q180,108 282,130" fill="none" stroke="var(--danger)" stroke-width="2.6"/>
    <line x1="132" y1="42" x2="132" y2="142" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <circle cx="132" cy="42" r="3.5" fill="var(--phy)"/>
    <text x="132" y="156" font-size="11" fill="currentColor" text-anchor="middle" font-weight="700">R</text>
    <text x="72" y="84" font-size="10.5" fill="var(--phy)" font-weight="600">g ∝ r</text>
    <text x="205" y="92" font-size="10.5" fill="var(--danger)" font-weight="600">g ∝ 1/r²</text>
  `, 'Gravitational field g(r): linear inside (r < R), inverse-square outside (r > R)'),

  'phy-stress-strain': wrap(`
    ${axes('Strain', 'Stress')}
    <path d="M42,142 L112,62 Q132,42 150,56 Q190,34 235,50 L264,74" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <circle cx="112" cy="62" r="3" fill="var(--chem)"/>
    <circle cx="195" cy="42" r="3" fill="var(--math)"/>
    <circle cx="264" cy="74" r="3.5" fill="var(--danger)"/>
    <text x="68" y="96" font-size="10" fill="var(--chem)" font-weight="600">Slope = Y</text>
    <text x="195" y="32" font-size="10" fill="var(--math)" text-anchor="middle" font-weight="600">UTS</text>
    <text x="264" y="92" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="600">Fracture</text>
  `, 'Stress-Strain curve: linear Hooke region (slope = Y), yield point, ultimate strength, fracture'),

  'phy-pv-processes': wrap(`
    ${axes('V', 'P')}
    <line x1="72" y1="48" x2="265" y2="48" stroke="var(--chem)" stroke-width="2.3"/>
    <line x1="72" y1="48" x2="72" y2="132" stroke="var(--ink-muted)" stroke-width="2.3"/>
    <path d="M72,48 Q152,85 265,102" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M72,48 Q132,110 250,132" fill="none" stroke="var(--danger)" stroke-width="2.4"/>
    <text x="225" y="42" font-size="10" fill="var(--chem)" font-weight="600">Isobaric</text>
    <text x="218" y="96" font-size="10" fill="var(--phy)" font-weight="600">Isothermal</text>
    <text x="180" y="132" font-size="10" fill="var(--danger)" font-weight="600">Adiabatic (steeper!)</text>
    <text x="78" y="128" font-size="9.5" fill="var(--ink-muted)">Isochoric</text>
  `, 'P-V expansion curves: |slope|_adiabatic = γ · |slope|_isothermal'),

  'phy-shm-energy': wrap(`
    ${axes('x', 'Energy', 160, 144, 295, 22)}
    <line x1="160" y1="144" x2="25" y2="144" stroke="currentColor" stroke-width="1.5"/>
    <line x1="56" y1="38" x2="264" y2="38" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <path d="M56,38 Q160,250 264,38" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M56,144 Q160,-68 264,144" fill="none" stroke="var(--chem)" stroke-width="2.4"/>
    <text x="270" y="42" font-size="10" fill="var(--ink-muted)" font-weight="600">E</text>
    <text x="234" y="62" font-size="10.5" fill="var(--phy)" font-weight="700">U(x)</text>
    <text x="172" y="54" font-size="10.5" fill="var(--chem)" font-weight="700">K(x)</text>
    <text x="56" y="158" font-size="10" fill="currentColor" text-anchor="middle">-A</text>
    <text x="264" y="158" font-size="10" fill="currentColor" text-anchor="middle">+A</text>
  `, 'SHM energy vs x: K = U = E/2 at x = ±A/√2'),

  'phy-standing-wave': wrap(`
    <line x1="30" y1="90" x2="290" y2="90" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <path d="M30,90 Q73,30 116,90 T202,90 T288,90" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <path d="M30,90 Q73,150 116,90 T202,90 T288,90" fill="none" stroke="var(--phy)" stroke-width="1.6" stroke-dasharray="4,3"/>
    <circle cx="30" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="116" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="202" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="288" cy="90" r="3.5" fill="var(--danger)"/>
    <text x="73" y="45" font-size="10.5" fill="var(--chem)" text-anchor="middle" font-weight="700">A</text>
    <text x="116" y="110" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">N</text>
    <text x="159" y="146" font-size="10.5" fill="currentColor" text-anchor="middle">N–N = λ/2, N–A = λ/4</text>
  `, 'Standing wave (3rd harmonic): 3 loops, distance between adjacent nodes = λ/2'),

  'phy-sphere-ev': wrap(`
    ${axes('r', 'E, V')}
    <polyline points="42,142 132,52" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M132,52 Q185,112 282,130" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M42,26 Q95,30 132,64 Q195,105 282,122" fill="none" stroke="var(--chem)" stroke-width="2.3" stroke-dasharray="5,3"/>
    <line x1="132" y1="24" x2="132" y2="142" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <text x="132" y="156" font-size="11" fill="currentColor" text-anchor="middle" font-weight="700">R</text>
    <text x="80" y="34" font-size="10" fill="var(--chem)" font-weight="700">V(0) = 1.5 Vₛ</text>
    <text x="214" y="88" font-size="10" fill="var(--phy)" font-weight="700">E (solid sphere)</text>
  `, 'Uniformly charged insulating sphere: E linear inside, V parabolic with V_center = 1.5 V_surface'),

  'phy-rc-charging': wrap(`
    ${axes('t', 'q(t), I(t)')}
    <line x1="42" y1="42" x2="280" y2="42" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <path d="M42,142 Q95,48 278,44" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <path d="M42,46 Q95,134 278,139" fill="none" stroke="var(--danger)" stroke-width="2.3"/>
    <line x1="112" y1="42" x2="112" y2="142" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <text x="112" y="156" font-size="10.5" fill="currentColor" text-anchor="middle" font-weight="600">τ = RC</text>
    <text x="200" y="36" font-size="10.5" fill="var(--phy)" font-weight="700">q(t) → q₀ (63% at τ)</text>
    <text x="205" y="128" font-size="10.5" fill="var(--danger)" font-weight="700">I(t) = I₀e⁻ᵗ/τ</text>
  `, 'RC charging: q reaches 63.2% of q_0 at t = τ = RC while current decays to 36.8%'),

  'phy-wheatstone': wrap(`
    <polygon points="160,26 70,88 160,150 250,88" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="160" y1="26" x2="160" y2="150" stroke="var(--danger)" stroke-width="2" stroke-dasharray="5,3"/>
    <circle cx="160" cy="88" r="14" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.8"/>
    <text x="160" y="92" font-size="11" fill="var(--danger)" text-anchor="middle" font-weight="700">G</text>
    <text x="102" y="52" font-size="12" fill="var(--phy)" font-weight="700">P</text>
    <text x="212" y="52" font-size="12" fill="var(--phy)" font-weight="700">Q</text>
    <text x="102" y="132" font-size="12" fill="var(--chem)" font-weight="700">R</text>
    <text x="212" y="132" font-size="12" fill="var(--chem)" font-weight="700">S</text>
    <text x="36" y="92" font-size="11" fill="currentColor">A</text>
    <text x="275" y="92" font-size="11" fill="currentColor">B</text>
  `, 'Balanced Wheatstone Bridge: P/Q = R/S ⇒ I_G = 0'),

  'phy-lcr-resonance': wrap(`
    ${axes('ω', 'I₀')}
    <path d="M48,136 Q126,130 162,36 Q198,130 278,136" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="162" y1="36" x2="162" y2="142" stroke="var(--danger)" stroke-dasharray="4,3"/>
    <line x1="138" y1="74" x2="186" y2="74" stroke="var(--chem)" stroke-width="2"/>
    <text x="162" y="156" font-size="11" fill="var(--danger)" text-anchor="middle" font-weight="700">ω₀ = 1/√(LC)</text>
    <text x="162" y="28" font-size="10.5" fill="var(--phy)" text-anchor="middle" font-weight="700">Iₘₐₓ = V₀/R</text>
    <text x="230" y="77" font-size="10" fill="var(--chem)" font-weight="600">Δω = R/L</text>
  `, 'Series LCR resonance curve: peak current at ω₀ = 1/√(LC), bandwidth Δω = R/L, Q = ω₀L/R'),

  'phy-prism-deviation': wrap(`
    ${axes('Angle of incidence i', 'Deviation δ')}
    <path d="M68,36 Q135,148 265,64" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <circle cx="145" cy="107" r="4" fill="var(--danger)"/>
    <line x1="145" y1="107" x2="145" y2="142" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <line x1="42" y1="107" x2="145" y2="107" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <text x="145" y="156" font-size="10.5" fill="currentColor" text-anchor="middle" font-weight="600">i = e</text>
    <text x="58" y="102" font-size="10.5" fill="var(--danger)" font-weight="700">δₘᵢₙ</text>
    <text x="195" y="88" font-size="10" fill="var(--ink-muted)">Asymmetric curve!</text>
  `, 'Prism δ vs i: asymmetric curve; δ_min occurs uniquely when i = e and r₁ = r₂ = A/2'),

  'phy-ydse-diagram': wrap(`
    <line x1="68" y1="22" x2="68" y2="66" stroke="currentColor" stroke-width="3"/>
    <line x1="68" y1="74" x2="68" y2="106" stroke="currentColor" stroke-width="3"/>
    <line x1="68" y1="114" x2="68" y2="156" stroke="currentColor" stroke-width="3"/>
    <line x1="258" y1="20" x2="258" y2="158" stroke="currentColor" stroke-width="2"/>
    <line x1="68" y1="70" x2="258" y2="48" stroke="var(--phy)" stroke-width="1.8"/>
    <line x1="68" y1="110" x2="258" y2="48" stroke="var(--danger)" stroke-width="1.8"/>
    <text x="54" y="73" font-size="10.5" fill="currentColor" font-weight="700">S₁</text>
    <text x="54" y="113" font-size="10.5" fill="currentColor" font-weight="700">S₂</text>
    <text x="48" y="94" font-size="10" fill="var(--chem)" font-weight="700">d</text>
    <text x="160" y="152" font-size="11" fill="currentColor" text-anchor="middle" font-weight="600">D (β = λD/d)</text>
    <circle cx="258" cy="48" r="3.5" fill="var(--phy)"/>
    <text x="266" y="52" font-size="10.5" fill="var(--phy)" font-weight="700">P(y)</text>
  `, 'YDSE geometry: Δx = d sinθ ≈ yd/D, fringe width β = λD/d'),

  'phy-photoelectric-graph': wrap(`
    ${axes('Frequency ν', 'Kₘₐₓ / eV₀', 42, 118, 290, 20)}
    <line x1="42" y1="118" x2="42" y2="162" stroke="currentColor" stroke-width="1.4"/>
    <line x1="115" y1="118" x2="265" y2="28" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="42" y1="162" x2="115" y2="118" stroke="var(--phy)" stroke-width="1.8" stroke-dasharray="4,3"/>
    <circle cx="115" cy="118" r="3.5" fill="var(--danger)"/>
    <text x="118" y="133" font-size="10.5" fill="var(--danger)" font-weight="700">ν₀</text>
    <text x="48" y="156" font-size="10.5" fill="var(--ink-muted)" font-weight="600">-φ₀</text>
    <text x="195" y="56" font-size="10.5" fill="var(--phy)" font-weight="700">Slope = h (universal!)</text>
  `, 'Photoelectric K_max vs ν: slope = h is identical for all metals; x-intercept = ν₀, y-intercept = -φ₀'),

  'phy-be-nucleon': wrap(`
    ${axes('Mass Number A', 'BE / A (MeV)')}
    <path d="M46,134 L62,76 L72,102 L86,56 Q135,34 176,38 Q228,44 278,60" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <circle cx="152" cy="36" r="3.5" fill="var(--chem)"/>
    <text x="152" y="26" font-size="10.5" fill="var(--chem)" text-anchor="middle" font-weight="700">⁵⁶Fe (~8.8 MeV)</text>
    <text x="64" y="64" font-size="9.5" fill="var(--danger)" font-weight="700">⁴He</text>
    <text x="86" y="128" font-size="10" fill="var(--math)" font-weight="600">Fusion →</text>
    <text x="235" y="88" font-size="10" fill="var(--danger)" font-weight="600">← Fission</text>
  `, 'BE/A peaks near ⁵⁶Fe (~8.8 MeV); light nuclei fuse, heavy nuclei fission to increase BE/A'),

  'phy-diode-iv': wrap(`
    <line x1="25" y1="100" x2="295" y2="100" stroke="currentColor" stroke-width="1.4"/>
    <line x1="160" y1="165" x2="160" y2="18" stroke="currentColor" stroke-width="1.4"/>
    <path d="M160,100 L198,98 Q222,94 238,26" fill="none" stroke="var(--chem)" stroke-width="2.6"/>
    <path d="M160,100 L72,106 L64,158" fill="none" stroke="var(--danger)" stroke-width="2.6"/>
    <text x="242" y="42" font-size="10.5" fill="var(--chem)" font-weight="700">Forward (mA)</text>
    <text x="200" y="114" font-size="10" fill="currentColor">Vₖ≈0.7V</text>
    <text x="72" y="92" font-size="10" fill="var(--danger)" font-weight="700">-V_Z (Zener)</text>
    <text x="74" y="154" font-size="10" fill="var(--danger)">Breakdown (μA→mA)</text>
  `, 'p-n junction I-V curve: forward knee ~0.7V (Si), sharp reverse Zener breakdown at -V_Z'),

  'phy-logic-gates': wrap(`
    <!-- NAND -->
    <path d="M26,42 L56,42 A22,22 0 0,1 56,86 L26,86 Z" fill="var(--phy-soft)" stroke="var(--phy)" stroke-width="2"/>
    <circle cx="83" cy="64" r="4.5" fill="none" stroke="var(--phy)" stroke-width="2"/>
    <text x="52" y="68" font-size="10" fill="var(--phy)" text-anchor="middle" font-weight="700">NAND</text>
    <text x="52" y="106" font-size="10" fill="currentColor" text-anchor="middle">Y = (A·B)'</text>
    <!-- NOR -->
    <path d="M130,42 Q142,64 130,86 L158,86 Q182,86 190,64 Q182,42 158,42 Z" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="2"/>
    <circle cx="195" cy="64" r="4.5" fill="none" stroke="var(--chem)" stroke-width="2"/>
    <text x="160" y="68" font-size="10" fill="var(--chem)" text-anchor="middle" font-weight="700">NOR</text>
    <text x="162" y="106" font-size="10" fill="currentColor" text-anchor="middle">Y = (A+B)'</text>
    <!-- XOR -->
    <path d="M232,42 Q244,64 232,86" fill="none" stroke="var(--math)" stroke-width="2"/>
    <path d="M238,42 Q250,64 238,86 L266,86 Q288,86 296,64 Q288,42 266,42 Z" fill="var(--math-soft)" stroke="var(--math)" stroke-width="2"/>
    <text x="266" y="68" font-size="10" fill="var(--math)" text-anchor="middle" font-weight="700">XOR</text>
    <text x="266" y="106" font-size="10" fill="currentColor" text-anchor="middle">Y = A⊕B</text>
    <text x="160" y="142" font-size="10.5" fill="var(--ink-muted)" text-anchor="middle">Universal gates: NAND &amp; NOR | De Morgan: (A+B)' = A'·B'</text>
  `, 'Key Logic Gates: NAND, NOR (universal), and XOR'),

  'phy-vernier': wrap(`
    <rect x="24" y="34" width="272" height="36" fill="var(--surface-subtle)" stroke="currentColor" stroke-width="1.4"/>
    <rect x="74" y="70" width="160" height="30" fill="var(--phy-soft)" stroke="var(--phy)" stroke-width="1.6"/>
    ${Array.from({length: 13}, (_, i) => `<line x1="${40 + i*20}" y1="54" x2="${40 + i*20}" y2="70" stroke="currentColor" stroke-width="1.2"/>`).join('')}
    ${Array.from({length: 11}, (_, i) => `<line x1="${88 + i*14}" y1="70" x2="${88 + i*14}" y2="85" stroke="var(--phy)" stroke-width="1.3"/>`).join('')}
    <text x="40" y="50" font-size="10" fill="currentColor">MSR (Main Scale)</text>
    <text x="90" y="96" font-size="10" fill="var(--phy)" font-weight="700">Vernier Scale (n VSD = m MSD)</text>
    <text x="160" y="132" font-size="11" fill="currentColor" text-anchor="middle" font-weight="600">LC = 1 MSD − 1 VSD | Reading = MSR + (VSR × LC) − ZE</text>
  `, 'Vernier Callipers: LC = 1 MSD − 1 VSD; always subtract zero error with sign'),

  // ==================== CHEMISTRY DIAGRAMS & GRAPHS ====================
  'chem-radial-nodes': wrap(`
    ${axes('r', '4πr²R²(r)')}
    <path d="M42,142 Q64,88 84,142 Q125,40 165,142 Q220,24 282,140" fill="none" stroke="var(--chem)" stroke-width="2.5"/>
    <circle cx="84" cy="142" r="3.5" fill="var(--danger)"/>
    <circle cx="165" cy="142" r="3.5" fill="var(--danger)"/>
    <text x="124" y="34" font-size="11" fill="var(--chem)" font-weight="700">3s orbital: 2 radial nodes (n−l−1)</text>
    <text x="125" y="158" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="600">Radial nodes = 2</text>
  `, 'Radial probability distribution for 3s: number of radial nodes = n − l − 1 = 2'),

  'chem-kinetics-orders': wrap(`
    ${axes('t', '[A] or ln[A]')}
    <line x1="42" y1="38" x2="262" y2="136" stroke="var(--phy)" stroke-width="2.5"/>
    <path d="M42,38 Q105,112 270,136" fill="none" stroke="var(--chem)" stroke-width="2.5"/>
    <text x="200" y="88" font-size="10.5" fill="var(--phy)" font-weight="700">Zero order: [A] vs t (slope -k)</text>
    <text x="90" y="124" font-size="10.5" fill="var(--chem)" font-weight="700">First order: [A] = [A]₀e⁻ᵏᵗ</text>
  `, 'Zero order is linear in [A] vs t; First order is exponential in [A] and linear in ln[A] vs t'),

  'chem-arrhenius': wrap(`
    ${axes('1/T', 'ln k')}
    <line x1="60" y1="36" x2="265" y2="128" stroke="var(--danger)" stroke-width="2.6"/>
    <text x="170" y="64" font-size="11" fill="var(--danger)" font-weight="700">Slope = −Eₐ / R</text>
    <text x="64" y="30" font-size="10.5" fill="currentColor" font-weight="600">Intercept = ln A</text>
    <text x="160" y="156" font-size="10" fill="var(--ink-muted)" text-anchor="middle">(For log₁₀k vs 1/T, slope = −Eₐ / 2.303R)</text>
  `, 'Arrhenius plot: ln k vs 1/T gives a straight line with slope −E_a/R'),

  'chem-raoult-dev': wrap(`
    ${axes('x_B → 1', 'Vapour P', 42, 142, 278, 22)}
    <line x1="278" y1="142" x2="278" y2="30" stroke="currentColor" stroke-width="1.3"/>
    <line x1="42" y1="92" x2="278" y2="48" stroke="var(--ink-muted)" stroke-dasharray="4,3" stroke-width="1.8"/>
    <path d="M42,92 Q155,24 278,48" fill="none" stroke="var(--danger)" stroke-width="2.5"/>
    <path d="M42,92 Q165,112 278,48" fill="none" stroke="var(--chem)" stroke-width="2.5"/>
    <text x="160" y="34" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">+ve dev (min-boiling azeotrope)</text>
    <text x="165" y="114" font-size="10.5" fill="var(--chem)" text-anchor="middle" font-weight="700">−ve dev (max-boiling azeotrope)</text>
  `, 'Raoult\'s Law deviations: +ve (EtOH+H₂O) forms min-boiling azeotrope; −ve (HNO₃+H₂O) max-boiling'),

  'chem-cft-splitting': wrap(`
    <!-- Free ion -->
    <line x1="28" y1="88" x2="88" y2="88" stroke="currentColor" stroke-width="2"/>
    <text x="58" y="106" font-size="10" fill="currentColor" text-anchor="middle">d orbitals</text>
    <!-- Octahedral -->
    <line x1="120" y1="44" x2="180" y2="44" stroke="var(--danger)" stroke-width="2.6"/>
    <line x1="120" y1="118" x2="180" y2="118" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="112" y1="88" x2="188" y2="88" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <text x="150" y="34" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">e_g (+0.6Δ₀)</text>
    <text x="150" y="136" font-size="10.5" fill="var(--phy)" text-anchor="middle" font-weight="700">t₂g (−0.4Δ₀)</text>
    <text x="150" y="156" font-size="10" fill="currentColor" text-anchor="middle">Octahedral</text>
    <!-- Tetrahedral -->
    <line x1="226" y1="62" x2="288" y2="62" stroke="var(--math)" stroke-width="2.6"/>
    <line x1="226" y1="110" x2="288" y2="110" stroke="var(--chem)" stroke-width="2.6"/>
    <line x1="218" y1="88" x2="294" y2="88" stroke="var(--ink-muted)" stroke-dasharray="3,3"/>
    <text x="257" y="52" font-size="10.5" fill="var(--math)" text-anchor="middle" font-weight="700">t₂ (+0.4Δₜ)</text>
    <text x="257" y="128" font-size="10.5" fill="var(--chem)" text-anchor="middle" font-weight="700">e (−0.6Δₜ)</text>
    <text x="257" y="156" font-size="10" fill="currentColor" text-anchor="middle">Tetrahedral (Δₜ=4/9 Δ₀)</text>
  `, 'Crystal Field Splitting: Octahedral (t₂g below e_g) vs inverted Tetrahedral (e below t₂)'),

  'chem-kohlrausch': wrap(`
    ${axes('√c', 'Λₘ')}
    <line x1="42" y1="40" x2="262" y2="82" stroke="var(--phy)" stroke-width="2.5"/>
    <path d="M52,24 Q64,122 268,132" fill="none" stroke="var(--chem)" stroke-width="2.5"/>
    <text x="176" y="54" font-size="10.5" fill="var(--phy)" font-weight="700">Strong (KCl): linear</text>
    <text x="170" y="120" font-size="10.5" fill="var(--chem)" font-weight="700">Weak (CH₃COOH): steep rise</text>
    <text x="48" y="34" font-size="10" fill="currentColor">Λ°ₘ</text>
  `, 'Molar conductivity Λ_m vs √c: Strong electrolytes extrapolate linearly; weak electrolytes use Kohlrausch\'s law'),

  'chem-sn1-sn2': wrap(`
    ${axes('Reaction Coord', 'Energy')}
    <path d="M48,118 Q112,26 154,84 Q192,48 265,134" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M48,118 Q154,18 265,134" fill="none" stroke="var(--danger)" stroke-width="2.2" stroke-dasharray="5,3"/>
    <circle cx="154" cy="84" r="3.5" fill="var(--phy)"/>
    <text x="154" y="102" font-size="10" fill="var(--phy)" text-anchor="middle" font-weight="700">Carbocation (SN1)</text>
    <text x="154" y="28" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="700">Single TS (SN2)</text>
  `, 'SN1 (2-step via carbocation intermediate, racemization) vs SN2 (1-step concerted, Walden inversion)'),

  'chem-mot-bo': wrap(`
    ${axes('Total e⁻ (8 to 20)', 'Bond Order', 42, 142, 286, 22)}
    <polyline points="56,142 96,108 136,74 176,36 216,74 256,108 276,142" fill="none" stroke="var(--chem)" stroke-width="2.6"/>
    <circle cx="176" cy="36" r="4" fill="var(--danger)"/>
    <text x="176" y="26" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">14 e⁻ (N₂, CO): BO = 3</text>
    <text x="96" y="156" font-size="10" fill="currentColor" text-anchor="middle">10(B₂)</text>
    <text x="176" y="156" font-size="10" fill="currentColor" text-anchor="middle">14</text>
    <text x="220" y="156" font-size="10" fill="currentColor" text-anchor="middle">16(O₂)</text>
  `, 'MOT Bond Order triangle: peaks at 14 e⁻ (BO = 3), drops by 0.5 per electron on either side'),

  'chem-titration': wrap(`
    ${axes('Vol Base added', 'pH')}
    <path d="M44,132 Q132,126 146,112 L152,38 Q168,26 276,24" fill="none" stroke="var(--phy)" stroke-width="2.5"/>
    <path d="M44,104 Q115,92 146,84 L152,44 Q168,28 276,24" fill="none" stroke="var(--chem)" stroke-width="2.2" stroke-dasharray="5,3"/>
    <circle cx="149" cy="80" r="3.5" fill="var(--phy)"/>
    <circle cx="149" cy="60" r="3.5" fill="var(--chem)"/>
    <text x="208" y="84" font-size="10" fill="var(--phy)" font-weight="700">SA+SB (eq pH = 7)</text>
    <text x="208" y="64" font-size="10" fill="var(--chem)" font-weight="700">WA+SB (eq pH &gt; 7)</text>
  `, 'Acid-base titration curves: Weak Acid + Strong Base equivalence pH > 7 (use phenolphthalein)'),

  'chem-vsepr-shapes': wrap(`
    <!-- TBP -->
    <circle cx="62" cy="76" r="10" fill="var(--phy-soft)" stroke="var(--phy)" stroke-width="1.8"/>
    <line x1="62" y1="34" x2="62" y2="118" stroke="currentColor" stroke-width="1.8"/>
    <line x1="62" y1="76" x2="32" y2="86" stroke="currentColor" stroke-width="1.8"/>
    <line x1="62" y1="76" x2="94" y2="86" stroke="currentColor" stroke-width="1.8"/>
    <text x="62" y="142" font-size="10" fill="currentColor" text-anchor="middle" font-weight="700">TBP (PCl₅)</text>
    <text x="62" y="156" font-size="9" fill="var(--ink-muted)" text-anchor="middle">Axial &gt; Eq</text>
    <!-- See-Saw -->
    <circle cx="164" cy="76" r="10" fill="var(--chem-soft)" stroke="var(--chem)" stroke-width="1.8"/>
    <line x1="164" y1="36" x2="164" y2="116" stroke="currentColor" stroke-width="1.8"/>
    <line x1="164" y1="76" x2="198" y2="62" stroke="currentColor" stroke-width="1.8"/>
    <line x1="164" y1="76" x2="198" y2="94" stroke="currentColor" stroke-width="1.8"/>
    <ellipse cx="144" cy="76" rx="10" ry="6" fill="var(--danger-soft)" stroke="var(--danger)" stroke-dasharray="2,2"/>
    <text x="164" y="142" font-size="10" fill="currentColor" text-anchor="middle" font-weight="700">See-Saw (SF₄)</text>
    <text x="164" y="156" font-size="9" fill="var(--danger)" text-anchor="middle">LP in equatorial!</text>
    <!-- Square Planar -->
    <polygon points="266,46 296,76 266,106 236,76" fill="var(--math-soft)" stroke="var(--math)" stroke-width="1.8"/>
    <circle cx="266" cy="76" r="8" fill="var(--surface)" stroke="var(--math)" stroke-width="1.8"/>
    <text x="266" y="142" font-size="10" fill="currentColor" text-anchor="middle" font-weight="700">Sq Planar (XeF₄)</text>
    <text x="266" y="156" font-size="9" fill="var(--ink-muted)" text-anchor="middle">sp³d² (2 trans LP)</text>
  `, 'High-yield VSEPR geometries: lone pairs always occupy equatorial sites in TBP (Bent\'s rule)'),

  // ==================== MATHEMATICS DIAGRAMS & GRAPHS ====================
  'math-parabola': wrap(`
    ${axes('x', 'y', 82, 92, 290, 18)}
    <line x1="82" y1="92" x2="82" y2="160" stroke="currentColor" stroke-width="1.4"/>
    <line x1="48" y1="22" x2="48" y2="158" stroke="var(--danger)" stroke-dasharray="4,3" stroke-width="1.8"/>
    <path d="M240,26 Q10,92 240,158" fill="none" stroke="var(--math)" stroke-width="2.6"/>
    <circle cx="136" cy="92" r="4" fill="var(--phy)"/>
    <line x1="136" y1="47" x2="136" y2="137" stroke="var(--chem)" stroke-width="2"/>
    <text x="142" y="86" font-size="10.5" fill="var(--phy)" font-weight="700">S(a,0)</text>
    <text x="48" y="17" font-size="10" fill="var(--danger)" text-anchor="middle">x = −a</text>
    <text x="144" y="60" font-size="10" fill="var(--chem)" font-weight="600">LR = 4a</text>
  `, 'Parabola y² = 4ax: Focus (a,0), Directrix x = −a, Latus Rectum = 4a, parametric (at², 2at)'),

  'math-ellipse': wrap(`
    <line x1="25" y1="90" x2="295" y2="90" stroke="currentColor" stroke-width="1.3"/>
    <line x1="160" y1="160" x2="160" y2="18" stroke="currentColor" stroke-width="1.3"/>
    <ellipse cx="160" cy="90" rx="95" ry="54" fill="var(--math-soft)" fill-opacity="0.45" stroke="var(--math)" stroke-width="2.6"/>
    <circle cx="96" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="224" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="212" cy="44" r="3.5" fill="var(--phy)"/>
    <polyline points="96,90 212,44 224,90" fill="none" stroke="var(--phy)" stroke-width="1.7" stroke-dasharray="4,2"/>
    <text x="96" y="106" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="700">(-ae,0)</text>
    <text x="224" y="106" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="700">(ae,0)</text>
    <text x="218" y="38" font-size="10.5" fill="var(--phy)" font-weight="700">PS+PS' = 2a</text>
  `, 'Ellipse (a > b): b² = a²(1−e²), focal sum PS + PS\' = 2a, LR = 2b²/a'),

  'math-hyperbola': wrap(`
    <line x1="25" y1="90" x2="295" y2="90" stroke="currentColor" stroke-width="1.3"/>
    <line x1="160" y1="162" x2="160" y2="18" stroke="currentColor" stroke-width="1.3"/>
    <line x1="55" y1="24" x2="265" y2="156" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <line x1="55" y1="156" x2="265" y2="24" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <path d="M258,28 Q182,90 258,152" fill="none" stroke="var(--math)" stroke-width="2.6"/>
    <path d="M62,28 Q138,90 62,152" fill="none" stroke="var(--math)" stroke-width="2.6"/>
    <circle cx="242" cy="90" r="3.5" fill="var(--danger)"/>
    <circle cx="78" cy="90" r="3.5" fill="var(--danger)"/>
    <text x="242" y="106" font-size="10" fill="var(--danger)" text-anchor="middle" font-weight="700">(ae,0)</text>
    <text x="160" y="168" font-size="10" fill="currentColor" text-anchor="middle">Asymptotes: y = ±(b/a)x | |PS − PS'| = 2a</text>
  `, 'Hyperbola: b² = a²(e²−1), e > 1, asymptotes y = ±(b/a)x'),

  'math-itf-graphs': wrap(`
    <line x1="25" y1="90" x2="295" y2="90" stroke="currentColor" stroke-width="1.3"/>
    <line x1="160" y1="160" x2="160" y2="18" stroke="currentColor" stroke-width="1.3"/>
    <line x1="40" y1="36" x2="280" y2="36" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <line x1="40" y1="144" x2="280" y2="144" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <path d="M36,140 Q125,134 160,90 Q195,46 284,40" fill="none" stroke="var(--phy)" stroke-width="2.6"/>
    <text x="248" y="30" font-size="10.5" fill="var(--ink-muted)" font-weight="600">+π/2</text>
    <text x="248" y="156" font-size="10.5" fill="var(--ink-muted)" font-weight="600">−π/2</text>
    <text x="218" y="64" font-size="11" fill="var(--phy)" font-weight="700">y = tan⁻¹x</text>
  `, 'y = tan⁻¹x: strictly increasing, odd function, bounded in (−π/2, π/2)'),

  'math-mod-corner': wrap(`
    <line x1="25" y1="138" x2="295" y2="138" stroke="currentColor" stroke-width="1.4"/>
    <line x1="160" y1="158" x2="160" y2="20" stroke="currentColor" stroke-width="1.4"/>
    <polyline points="60,38 160,138 260,38" fill="none" stroke="var(--danger)" stroke-width="2.6"/>
    <path d="M72,36 Q160,236 248,36" fill="none" stroke="var(--chem)" stroke-width="2.2" stroke-dasharray="5,3"/>
    <circle cx="160" cy="138" r="4" fill="var(--danger)"/>
    <text x="234" y="78" font-size="10.5" fill="var(--danger)" font-weight="700">|x| (sharp corner!)</text>
    <text x="160" y="34" font-size="10.5" fill="var(--chem)" text-anchor="middle" font-weight="700">x|x| (smooth! f'(0)=0)</text>
  `, '|x| is continuous but non-differentiable at x=0; x|x| IS differentiable at x=0'),

  'math-argand-plane': wrap(`
    <line x1="30" y1="132" x2="290" y2="132" stroke="currentColor" stroke-width="1.4"/>
    <line x1="95" y1="158" x2="95" y2="20" stroke="currentColor" stroke-width="1.4"/>
    <line x1="95" y1="132" x2="225" y2="48" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="225" y1="48" x2="225" y2="132" stroke="var(--ink-muted)" stroke-dasharray="4,3"/>
    <circle cx="225" cy="48" r="4" fill="var(--phy)"/>
    <text x="232" y="46" font-size="11" fill="var(--phy)" font-weight="700">z = reⁱᶿ</text>
    <text x="150" y="82" font-size="10.5" fill="var(--phy)" font-weight="600">|z| = r</text>
    <text x="130" y="124" font-size="10.5" fill="currentColor">θ</text>
    <text x="268" y="148" font-size="10" fill="var(--ink-muted)">Re(z)</text>
    <text x="86" y="30" font-size="10" fill="var(--ink-muted)" text-anchor="end">Im(z)</text>
  `, 'Argand plane: multiplication by e^(iα) rotates vector z counterclockwise by angle α'),

  'math-area-parabolas': wrap(`
    ${axes('x', 'y')}
    <path d="M42,142 Q100,40 245,30" fill="none" stroke="var(--math)" stroke-width="2.4"/>
    <path d="M42,142 Q155,134 218,28" fill="none" stroke="var(--phy)" stroke-width="2.4"/>
    <path d="M42,142 Q100,56 184,48 Q145,118 42,142 Z" fill="var(--phy-soft)" opacity="0.75"/>
    <text x="120" y="96" font-size="11.5" fill="var(--phy)" font-weight="800">A = 16ab / 3</text>
    <text x="235" y="45" font-size="10" fill="var(--math)" font-weight="600">y²=4ax</text>
    <text x="224" y="28" font-size="10" fill="var(--phy)" font-weight="600">x²=4by</text>
  `, 'Standard JEE shortcut: area enclosed between y² = 4ax and x² = 4by is 16ab/3'),

  'math-skew-lines': wrap(`
    <line x1="36" y1="54" x2="270" y2="38" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="56" y1="142" x2="282" y2="112" stroke="var(--chem)" stroke-width="2.6"/>
    <line x1="158" y1="46" x2="158" y2="128" stroke="var(--danger)" stroke-width="2.2" stroke-dasharray="4,3"/>
    <rect x="158" y="46" width="8" height="8" fill="none" stroke="var(--danger)" stroke-width="1.2"/>
    <rect x="158" y="120" width="8" height="8" fill="none" stroke="var(--danger)" stroke-width="1.2"/>
    <text x="168" y="92" font-size="11" fill="var(--danger)" font-weight="700">d ⊥ b₁, b₂</text>
    <text x="242" y="30" font-size="10.5" fill="var(--phy)" font-weight="700">L₁ (a₁, b₁)</text>
    <text x="242" y="138" font-size="10.5" fill="var(--chem)" font-weight="700">L₂ (a₂, b₂)</text>
  `, 'Skew lines shortest distance lies along common normal b₁ × b₂'),

  'math-normal-dist': wrap(`
    <line x1="25" y1="142" x2="295" y2="142" stroke="currentColor" stroke-width="1.4"/>
    <path d="M35,140 Q95,138 125,84 Q160,18 195,84 Q225,138 285,140" fill="var(--phy-soft)" stroke="var(--phy)" stroke-width="2.5"/>
    <line x1="160" y1="30" x2="160" y2="142" stroke="var(--danger)" stroke-dasharray="4,3"/>
    <text x="160" y="158" font-size="10.5" fill="var(--danger)" text-anchor="middle" font-weight="700">Mean x̄</text>
    <text x="160" y="96" font-size="10.5" fill="var(--phy)" text-anchor="middle" font-weight="700">σ² = Σxᵢ²/n − x̄²</text>
  `, 'Variance measures spread around mean x̄; adding constant b shifts curve without changing σ²'),

  'math-box-product': wrap(`
    <polygon points="75,132 195,132 238,94 118,94" fill="var(--math-soft)" fill-opacity="0.5" stroke="currentColor" stroke-width="1.5"/>
    <polygon points="75,132 108,54 228,54 195,132" fill="var(--phy-soft)" fill-opacity="0.3" stroke="currentColor" stroke-width="1.4"/>
    <line x1="75" y1="132" x2="195" y2="132" stroke="var(--phy)" stroke-width="2.6"/>
    <line x1="75" y1="132" x2="118" y2="94" stroke="var(--chem)" stroke-width="2.6"/>
    <line x1="75" y1="132" x2="108" y2="54" stroke="var(--danger)" stroke-width="2.6"/>
    <text x="148" y="148" font-size="11" fill="var(--phy)" font-weight="700">a</text>
    <text x="112" y="110" font-size="11" fill="var(--chem)" font-weight="700">b</text>
    <text x="80" y="84" font-size="11" fill="var(--danger)" font-weight="700">c</text>
    <text x="242" y="42" font-size="10.5" fill="currentColor" text-anchor="end" font-weight="600">Vol = |[a b c]|</text>
  `, 'Scalar Triple Product |[a b c]| = volume of parallelepiped (Tetrahedron = 1/6 |[a b c]|)')
};
