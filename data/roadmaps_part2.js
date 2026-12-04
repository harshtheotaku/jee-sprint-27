// Concept Roadmaps Part 2: Remaining 17 Strictly Monochrome Valid-XML SVG Concept Roadmaps
// Completes 63/63 (100%) JEE Sprint '27 syllabus coverage (Light & OLED Dark Mode compatible).

export const CONCEPT_ROADMAPS_PART2 = {
  // =========================================================================
  // CHEMISTRY (5 Chapters)
  // =========================================================================

  'chem-periodic': {
    title: 'Periodic Trends & Exceptions Map ($\\text{IE}_1$, $\\Delta_{eg}H$, Radius, EN & Oxides)',
    caption: 'Strictly monochrome periodicity hub covering across-period vs down-group trends, Period 2/3 $\\text{IE}_1$ sawtooth exceptions ($\\text{Be}>\\text{B}$, $\\text{N}>\\text{O}$), $\\Delta_{eg}H$ ($\\text{Cl}>\\text{F}$), contraction traps, and oxide nature.',
    svg: `<svg viewBox="0 0 760 424" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periodic Trends and Exceptions Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-per" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">PERIODIC TRENDS &amp; EXCEPTIONS MAP (IE₁, ΔₑgH, RADIUS, EN &amp; OXIDES)</text>

  <!-- Top Left Panel: Periodic Grid & Directional Arrows -->
  <rect x="16" y="34" width="356" height="192" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">ACROSS PERIOD vs DOWN GROUP &amp; ISOELECTRONIC</text>

  <!-- Horizontal Across-Period Arrow -->
  <line x1="78" y1="74" x2="348" y2="74" stroke="currentColor" stroke-width="1.6" marker-end="url(#rm2-arr-per)"/>
  <text x="213" y="69" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">ACROSS PERIOD: Z_eff ↑  |  Size ↓  |  IE, EN, Acidic ↑</text>

  <!-- Vertical Down-Group Arrow -->
  <line x1="46" y1="84" x2="46" y2="176" stroke="currentColor" stroke-width="1.6" marker-end="url(#rm2-arr-per)"/>
  <text x="32" y="132" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor" transform="rotate(-90 32 132)">DOWN: Shells ↑, Size ↑</text>

  <!-- Mini Periodic Grid Visual -->
  <rect x="76" y="88" width="276" height="62" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="86" y="103" font-size="8.5" font-weight="800" fill="currentColor">Diagonal Pairs (Same Charge/Radius = Ionic Potential φ):</text>
  <text x="92" y="121" font-size="8.8" font-weight="700" fill="currentColor">Li ↘ Mg      |      Be ↘ Al      |      B ↘ Si</text>
  <text x="86" y="140" font-size="8.2" fill="currentColor" fill-opacity="0.84">EN Order (Pauling): F(4.0) &gt; O(3.5) &gt; N≈Cl(3.0) &gt; Br(2.8) &gt; C≈S≈I(2.5)</text>

  <!-- Isoelectronic Bar -->
  <rect x="76" y="158" width="276" height="56" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="214" y="174" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">ISOELECTRONIC SPECIES (Same e⁻ ⇒ Radius ∝ 1/Z)</text>
  <text x="214" y="191" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺</text>
  <text x="214" y="205" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.8">Also: r(anion) &gt; r(neutral) &gt; r(cation)   |   All 10 e⁻ above</text>

  <!-- Top Right Panel: IE1 Sawtooth Graph -->
  <rect x="388" y="34" width="356" height="192" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">IONIZATION ENTHALPY (IE₁) SAWTOOTH EXCEPTIONS</text>

  <!-- Axes for Period 2 IE1 graph -->
  <line x1="416" y1="168" x2="728" y2="168" stroke="currentColor" stroke-width="1.1"/>
  <line x1="416" y1="168" x2="416" y2="68" stroke="currentColor" stroke-width="1.1" marker-end="url(#rm2-arr-per)"/>
  <text x="404" y="118" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" transform="rotate(-90 404 118)">IE₁</text>

  <!-- Sawtooth Polyline: Li, Be, B, C, N, O, F, Ne -->
  <polyline points="434,154 474,128 514,138 554,114 594,94 634,104 674,82 714,72" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Data dots -->
  <circle cx="434" cy="154" r="3" fill="currentColor"/>
  <circle cx="474" cy="128" r="3.4" fill="currentColor"/>
  <circle cx="514" cy="138" r="3.4" fill="currentColor"/>
  <circle cx="554" cy="114" r="3" fill="currentColor"/>
  <circle cx="594" cy="94" r="3.4" fill="currentColor"/>
  <circle cx="634" cy="104" r="3.4" fill="currentColor"/>
  <circle cx="674" cy="82" r="3" fill="currentColor"/>
  <circle cx="714" cy="72" r="3" fill="currentColor"/>

  <!-- Labels on points -->
  <text x="434" y="165" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Li</text>
  <text x="474" y="121" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Be</text>
  <text x="514" y="152" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">B ↓</text>
  <text x="554" y="107" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">C</text>
  <text x="594" y="86" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">N</text>
  <text x="634" y="118" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">O ↓</text>
  <text x="674" y="75" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">F</text>
  <text x="714" y="66" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Ne</text>

  <!-- Exception Callouts inside IE1 panel -->
  <rect x="400" y="176" width="332" height="42" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="566" y="191" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Be &gt; B (2s² full vs 2p¹)   |   N &gt; O (2p³ half-filled vs 2p⁴)</text>
  <text x="566" y="204" text-anchor="middle" font-size="8.1" fill="currentColor">Period 3 mirrors: Mg &gt; Al &amp; P &gt; S  |  IE₂ flips: O &gt; N &amp; B &gt; C</text>
  <text x="566" y="214" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.78">Group 13 IE₁ trap: B &gt; Tl &gt; Ga &gt; Al &gt; In (d &amp; f poor shielding!)</text>

  <!-- Bottom Row: 3 Cards -->
  <!-- Card 1: Electron Gain Enthalpy -->
  <rect x="16" y="238" width="236" height="172" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="238" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="134" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">ΔₑgH TRAPS (3p &gt; 2p RULE)</text>
  <text x="26" y="279" font-size="8.8" font-weight="800" fill="currentColor">• Gr 17: Cl &gt; F &gt; Br &gt; I (Most −ve!)</text>
  <text x="26" y="295" font-size="8.4" fill="currentColor">  (Tiny 2p orbital of F repels added e⁻)</text>
  <text x="26" y="314" font-size="8.8" font-weight="800" fill="currentColor">• Gr 16: S &gt; Se &gt; Te &gt; Po &gt; O</text>
  <text x="26" y="330" font-size="8.4" fill="currentColor">  (O has LEAST negative ΔₑgH in Gr 16!)</text>
  <text x="26" y="349" font-size="8.5" font-weight="700" fill="currentColor">• Positive (+ve / Endothermic) ΔₑgH₁:</text>
  <text x="26" y="365" font-size="8.3" fill="currentColor">  Noble gases (Ne highest!), Be, Mg, N</text>
  <text x="26" y="384" font-size="8.4" font-weight="800" fill="currentColor">• ΔₑgH₂ is ALWAYS +ve (e⁻−e⁻ repul.)</text>
  <text x="26" y="400" font-size="8" fill="currentColor" fill-opacity="0.78">  e.g. O(g) + 2e⁻ → O²⁻(g) is endothermic!</text>

  <!-- Card 2: Atomic Radius Anomalies -->
  <rect x="262" y="238" width="236" height="172" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="262" y="238" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">ATOMIC RADIUS ANOMALIES</text>
  <text x="272" y="279" font-size="8.8" font-weight="800" fill="currentColor">• r(vdW) &gt; r(metallic) &gt; r(covalent)</text>
  <text x="272" y="297" font-size="8.4" fill="currentColor">• Noble gases are LARGEST in their</text>
  <text x="272" y="311" font-size="8.4" fill="currentColor">  period (measured as van der Waals!)</text>
  <text x="272" y="330" font-size="8.8" font-weight="800" fill="currentColor">• d-Contraction: Ga (135) &lt; Al (143 pm)</text>
  <text x="272" y="348" font-size="8.8" font-weight="800" fill="currentColor">• Lanthanoid Contraction (4f poor):</text>
  <text x="272" y="363" font-size="8.4" font-weight="700" fill="currentColor">  4d ≈ 5d radii!  Zr ≈ Hf,  Nb ≈ Ta</text>
  <text x="272" y="382" font-size="8.3" fill="currentColor">• 3d series: Sc→Cr ↓, Mn≈Fe≈Co≈Ni,</text>
  <text x="272" y="398" font-size="8.3" font-weight="700" fill="currentColor">  then Cu &lt; Zn ↑ (3d¹⁰ screening!)</text>

  <!-- Card 3: Nature of Oxides -->
  <rect x="508" y="238" width="236" height="172" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="508" y="238" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="626" y="254" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">OXIDE NATURE (MUST-MEMORIZE)</text>
  <text x="518" y="279" font-size="8.6" font-weight="800" fill="currentColor">• Basic (Metals): Na₂O, K₂O, CaO, BaO</text>
  <text x="518" y="297" font-size="8.6" font-weight="800" fill="currentColor">• Acidic (Non-metals / High OS):</text>
  <text x="518" y="312" font-size="8.3" fill="currentColor">  Cl₂O₇ &gt; SO₃ &gt; P₄O₁₀ &gt; CO₂; Mn₂O₇, CrO₃</text>
  <rect x="516" y="321" width="220" height="40" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1"/>
  <text x="626" y="336" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">AMPHOTERIC (#1 JEE List):</text>
  <text x="626" y="352" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Al₂O₃, ZnO, BeO, SnO/O₂, PbO/O₂, Ga₂O₃, As₂O₃, Cr₂O₃</text>
  <text x="518" y="378" font-size="8.7" font-weight="800" fill="currentColor">• Neutral (3 ONLY): CO, NO, N₂O</text>
  <text x="518" y="397" font-size="8.2" fill="currentColor" fill-opacity="0.82">• Same element: Higher OS ⇒ More Acidic</text>
</svg>`
  },

  'chem-pblock': {
    title: 'p-Block Groups 13–18 Master Map (Inert Pair, Diborane, P/S Oxoacids & Xe Fluorides)',
    caption: 'Complete inorganic p-block visual uniting the Inert Pair Effect, Diborane $3c$–$2e^-$ banana bonds, P & S oxoacid linkages, hydride BP/acidity anomalies, interhalogens, and Xenon VSEPR shapes.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="p-Block Groups 13 to 18 Master Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-pb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">p-BLOCK GROUPS 13–18 MASTER MAP: INERT PAIR, DIBORANE, OXOACIDS &amp; Xe FLUORIDES</text>

  <!-- Top Left Panel: Inert Pair Effect & Diborane 3c-2e- -->
  <rect x="16" y="34" width="356" height="184" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">INERT PAIR EFFECT &amp; DIBORANE (B₂H₆) BANANA BONDS</text>

  <!-- Inert Pair Box -->
  <rect x="26" y="66" width="166" height="140" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="109" y="81" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">INERT PAIR (ns² Reluctance)</text>
  <line x1="34" y1="87" x2="184" y2="87" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="34" y="102" font-size="8.2" font-weight="700" fill="currentColor">Down Gr 13–15: (G−2) OS ↑</text>
  <text x="34" y="120" font-size="8.4" font-weight="800" fill="currentColor">• Gr 13: Tl⁺ &gt;&gt; Tl³⁺</text>
  <text x="34" y="136" font-size="8.4" font-weight="800" fill="currentColor">• Gr 14: Pb²⁺ &gt; Pb⁴⁺</text>
  <text x="34" y="152" font-size="8.4" font-weight="800" fill="currentColor">• Gr 15: Bi³⁺ &gt; Bi⁵⁺</text>
  <text x="34" y="171" font-size="8" fill="currentColor">Oxidizing Agents (want −2):</text>
  <text x="34" y="185" font-size="8.1" font-weight="700" fill="currentColor">PbO₂, BiF₅, Tl³⁺  (Sn²⁺ = Red.)</text>
  <text x="34" y="199" font-size="7.8" fill="currentColor" fill-opacity="0.78">Trap: TlI₃ is Tl⁺(I₃⁻), NOT Tl³⁺!</text>

  <!-- Diborane Banana Bond Sketch -->
  <rect x="200" y="66" width="162" height="140" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="281" y="81" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">DIBORANE (B₂H₆, sp³ B)</text>
  <!-- Terminal H lines -->
  <line x1="226" y1="100" x2="250" y2="124" stroke="currentColor" stroke-width="1.4"/>
  <line x1="226" y1="148" x2="250" y2="124" stroke="currentColor" stroke-width="1.4"/>
  <line x1="336" y1="100" x2="312" y2="124" stroke="currentColor" stroke-width="1.4"/>
  <line x1="336" y1="148" x2="312" y2="124" stroke="currentColor" stroke-width="1.4"/>
  <!-- Bridging curved banana bonds -->
  <path d="M255,118 Q281,92 307,118" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3,2"/>
  <path d="M255,130 Q281,156 307,130" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3,2"/>
  <!-- Atoms -->
  <text x="252" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">B</text>
  <text x="310" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">B</text>
  <text x="281" y="102" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">H_b</text>
  <text x="281" y="154" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">H_b</text>
  <text x="218" y="100" font-size="8" font-weight="700" fill="currentColor">H</text>
  <text x="218" y="154" font-size="8" font-weight="700" fill="currentColor">H</text>
  <text x="339" y="100" font-size="8" font-weight="700" fill="currentColor">H</text>
  <text x="339" y="154" font-size="8" font-weight="700" fill="currentColor">H</text>
  <!-- Labels -->
  <text x="281" y="172" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">2 Bridge (3c–2e⁻, 131 pm)</text>
  <text x="281" y="185" text-anchor="middle" font-size="8" fill="currentColor">4 Terminal (2c–2e⁻, 119 pm)</text>
  <text x="281" y="198" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.8">6 atoms coplanar; 2 H_b ⊥ plane</text>

  <!-- Top Right Panel: P & S Oxoacids -->
  <rect x="388" y="34" width="356" height="184" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">PHOSPHORUS &amp; SULPHUR OXOACIDS (JEE LINKAGE TABLE)</text>

  <!-- P-Oxoacids -->
  <rect x="398" y="66" width="168" height="140" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="482" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">P-OXOACIDS (1 P=O Always)</text>
  <line x1="406" y1="87" x2="558" y2="87" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="404" y="102" font-size="8.1" font-weight="800" fill="currentColor">H₃PO₂ (+1): 1 OH, 2 P–H (1-bas)</text>
  <text x="404" y="118" font-size="8.1" font-weight="800" fill="currentColor">H₃PO₃ (+3): 2 OH, 1 P–H (2-bas)</text>
  <text x="404" y="134" font-size="8.1" font-weight="800" fill="currentColor">H₃PO₄ (+5): 3 OH, 0 P–H (3-bas)</text>
  <text x="404" y="150" font-size="8" fill="currentColor">H₄P₂O₇ (Pyro): 1 P–O–P, 4 OH</text>
  <text x="404" y="166" font-size="8" fill="currentColor">H₄P₂O₆ (Hypo): 1 P–P, 4 OH</text>
  <text x="404" y="184" font-size="7.9" font-weight="700" fill="currentColor">P–H = Reducing (reduces Ag⁺)</text>
  <text x="404" y="198" font-size="7.8" fill="currentColor" fill-opacity="0.8">Acidity: H₃PO₂ &gt; H₃PO₃ &gt; H₃PO₄!</text>

  <!-- S-Oxoacids -->
  <rect x="574" y="66" width="160" height="140" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="654" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">S-OXOACIDS (LINKAGES)</text>
  <line x1="582" y1="87" x2="726" y2="87" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="580" y="102" font-size="8.1" font-weight="700" fill="currentColor">• H₂SO₃ (+4): 1 S=O, 1 LP</text>
  <text x="580" y="118" font-size="8.1" font-weight="700" fill="currentColor">• H₂SO₄ (+6): 2 S=O, 2 OH</text>
  <text x="580" y="134" font-size="8.1" font-weight="800" fill="currentColor">• H₂S₂O₇ (Oleum): S–O–S</text>
  <text x="580" y="150" font-size="8.1" font-weight="800" fill="currentColor">• H₂SO₅ (Caro): 1 O–O (+6!)</text>
  <text x="580" y="166" font-size="8.1" font-weight="800" fill="currentColor">• H₂S₂O₈ (Marshall): S–O–O–S</text>
  <text x="580" y="184" font-size="8" fill="currentColor">• H₂S₂O₆: S–S bond (+5)</text>
  <text x="580" y="198" font-size="7.8" fill="currentColor" fill-opacity="0.8">Calc OS &gt; +6 ⇒ Peroxo (–O–O–)!</text>

  <!-- Bottom Row: 3 Cards -->
  <!-- Card 1: Hydrides, Lewis Acidity & Allotropes -->
  <rect x="16" y="230" width="236" height="186" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="230" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="134" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">HYDRIDES &amp; BACK-BONDING</text>
  <text x="26" y="270" font-size="8.4" font-weight="800" fill="currentColor">• Boiling Point (H-bond anomalies):</text>
  <text x="26" y="285" font-size="8.1" fill="currentColor">  NH₃: SbH₃ &gt; NH₃ &gt; AsH₃ &gt; PH₃</text>
  <text x="26" y="299" font-size="8.1" fill="currentColor">  H₂O &gt;&gt; H₂Te &gt; H₂Se &gt; H₂S</text>
  <text x="26" y="313" font-size="8.1" fill="currentColor">  HF &gt; HI &gt; HBr &gt; HCl</text>
  <text x="26" y="331" font-size="8.4" font-weight="800" fill="currentColor">• Lewis Acidity (BX₃ back-bonding):</text>
  <text x="26" y="346" font-size="8.4" font-weight="700" fill="currentColor">  BF₃ &lt; BCl₃ &lt; BBr₃ &lt; BI₃</text>
  <text x="26" y="365" font-size="8.4" font-weight="800" fill="currentColor">• Basicity &amp; Bond Angle ↓ Down:</text>
  <text x="26" y="379" font-size="8.1" fill="currentColor">  NH₃ &gt; PH₃ &gt; AsH₃ &gt; SbH₃ (Drago!)</text>
  <text x="26" y="397" font-size="8" fill="currentColor" fill-opacity="0.82">• Acidic / Red. power: ↑ down group</text>
  <text x="26" y="409" font-size="7.9" fill="currentColor" fill-opacity="0.82">• B(OH)₃: Weak monobasic Lewis acid!</text>

  <!-- Card 2: Halogens & Interhalogens -->
  <rect x="262" y="230" width="236" height="186" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="262" y="230" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">HALOGENS &amp; INTERHALOGENS</text>
  <text x="272" y="270" font-size="8.5" font-weight="800" fill="currentColor">• Bond Dissoc. Enthalpy (#1 Trap!):</text>
  <text x="272" y="285" font-size="8.6" font-weight="800" fill="currentColor">  Cl₂ &gt; Br₂ &gt; F₂ &gt; I₂  (F–F LP repul.)</text>
  <text x="272" y="303" font-size="8.4" font-weight="700" fill="currentColor">• Oxidizing Power: F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂</text>
  <text x="272" y="319" font-size="8.4" font-weight="700" fill="currentColor">• Oxoacid Acid: HClO &lt; HClO₂ &lt; HClO₃ &lt; HClO₄</text>
  <line x1="272" y1="327" x2="488" y2="327" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="272" y="342" font-size="8.4" font-weight="800" fill="currentColor">Interhalogens XX'ₙ (X larger, less EN):</text>
  <text x="272" y="357" font-size="8.1" fill="currentColor">• XX' (ICl): Linear   |   XX'₃ (ClF₃): T-shape</text>
  <text x="272" y="372" font-size="8.1" fill="currentColor">• XX'₅ (BrF₅): Sq. Pyr  |  IF₇: Pent. Bipyram.</text>
  <text x="272" y="389" font-size="8.1" font-weight="700" fill="currentColor">• More reactive than X₂ (except F₂)!</text>
  <text x="272" y="405" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Cl₂ + cold/dil NaOH → Cl⁻+ClO⁻; hot → ClO₃⁻</text>

  <!-- Card 3: Xenon Compounds (Group 18) -->
  <rect x="508" y="230" width="236" height="186" rx="9" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <rect x="508" y="230" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="626" y="246" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">XENON COMPOUNDS (VSEPR GOLD)</text>
  <text x="518" y="270" font-size="8.4" font-weight="800" fill="currentColor">• XeF₂ : sp³d  (2 BP, 3 LP) → Linear</text>
  <text x="518" y="286" font-size="8.4" font-weight="800" fill="currentColor">• XeF₄ : sp³d² (4 BP, 2 LP) → Sq. Planar</text>
  <text x="518" y="302" font-size="8.4" font-weight="800" fill="currentColor">• XeF₆ : sp³d³ (6 BP, 1 LP) → Dist. Octa.</text>
  <text x="518" y="318" font-size="8.4" font-weight="700" fill="currentColor">• XeOF₄: sp³d² (1 LP) → Sq. Pyramidal</text>
  <text x="518" y="334" font-size="8.4" font-weight="700" fill="currentColor">• XeO₃ : sp³ (1 LP) → Trig. Pyramidal</text>
  <text x="518" y="350" font-size="8.4" font-weight="700" fill="currentColor">• XeO₄ : sp³ (0 LP) → Tetrahedral</text>
  <line x1="518" y1="358" x2="734" y2="358" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="518" y="374" font-size="8.1" font-weight="800" fill="currentColor">Hydrolysis (XeF₆ = Non-redox!):</text>
  <text x="518" y="389" font-size="8" fill="currentColor">• XeF₆ + 3H₂O → XeO₃ + 6HF (Xe stays +6)</text>
  <text x="518" y="404" font-size="8" fill="currentColor">• XeF₄ + H₂O → Xe + XeO₃ + HF + O₂ (Disprop)</text>
</svg>`
  },

  'chem-salt': {
    title: 'Qualitative Salt Analysis Flowchart (Group 0 $\\to$ Group V Cations & Anion Tests)',
    caption: 'Sequential monochrome flowchart for systematic cation group reagents, common-ion $K_{sp}$ control, precipitate colours, flame tests, and confirmatory anion tests.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Qualitative Salt Analysis Cation and Anion Flowchart" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-salt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">QUALITATIVE SALT ANALYSIS: GROUP 0 → GROUP V CATIONS &amp; ANION CONFIRMATORY TESTS</text>

  <!-- TOP PANEL: CATION FLOWCHART -->
  <rect x="16" y="34" width="728" height="218" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">SYSTEMATIC CATION SEPARATION CASCADE (PASS FILTRATE RIGHTWARD →)</text>

  <!-- 6 Group Columns connected by Filtrate Arrows -->
  <!-- Gr 0 -->
  <rect x="24" y="68" width="108" height="172" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="78" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GROUP 0</text>
  <text x="78" y="96" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor">NH₄⁺</text>
  <line x1="32" y1="102" x2="124" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="78" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">Reagent:</text>
  <text x="78" y="128" text-anchor="middle" font-size="8" fill="currentColor">NaOH, Δ → NH₃↑</text>
  <text x="78" y="144" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">Nessler’s Reagent:</text>
  <text x="78" y="156" text-anchor="middle" font-size="7.7" fill="currentColor">K₂[HgI₄] + KOH</text>
  <text x="78" y="170" text-anchor="middle" font-size="8.1" font-weight="800" fill="currentColor">→ Brown ppt</text>
  <text x="78" y="182" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">(Iodide of Millon’s)</text>
  <text x="78" y="202" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">Test BEFORE adding</text>
  <text x="78" y="213" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">NH₄Cl / NH₄OH!</text>

  <!-- Arrow 0 -> 1 -->
  <line x1="133" y1="90" x2="144" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-salt)"/>

  <!-- Gr I -->
  <rect x="146" y="68" width="108" height="172" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="200" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GROUP I</text>
  <text x="200" y="96" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Pb²⁺, Ag⁺, Hg₂²⁺</text>
  <line x1="154" y1="102" x2="246" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="200" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">dil. HCl</text>
  <text x="200" y="130" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">White Chlorides</text>
  <text x="200" y="146" text-anchor="middle" font-size="7.8" fill="currentColor">• PbCl₂: sol. hot H₂O</text>
  <text x="200" y="159" text-anchor="middle" font-size="7.8" fill="currentColor">  + KI → yellow PbI₂</text>
  <text x="200" y="173" text-anchor="middle" font-size="7.8" fill="currentColor">• AgCl: sol. NH₄OH</text>
  <text x="200" y="186" text-anchor="middle" font-size="7.8" fill="currentColor">  [Ag(NH₃)₂]⁺</text>
  <text x="200" y="201" text-anchor="middle" font-size="7.8" fill="currentColor">• Hg₂Cl₂ + NH₃ →</text>
  <text x="200" y="213" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">  Black (Hg + HgNH₂Cl)</text>

  <!-- Arrow 1 -> 2 -->
  <line x1="255" y1="90" x2="266" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-salt)"/>

  <!-- Gr II -->
  <rect x="268" y="68" width="110" height="172" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="323" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GROUP II</text>
  <text x="323" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">Cu²⁺, Pb²⁺, Cd²⁺, As³⁺</text>
  <line x1="276" y1="102" x2="370" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="323" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">H₂S + dil. HCl</text>
  <text x="323" y="128" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">(Low [S²⁻] via H⁺!)</text>
  <text x="323" y="144" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• CuS, PbS, HgS: Black</text>
  <text x="323" y="158" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• CdS, As₂S₃: Yellow</text>
  <text x="323" y="172" text-anchor="middle" font-size="7.8" fill="currentColor">• Sb₂S₃: Orange</text>
  <text x="323" y="187" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Cu²⁺ + K₄[Fe(CN)₆]:</text>
  <text x="323" y="200" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">Chocolate Brown ppt</text>
  <text x="323" y="214" text-anchor="middle" font-size="7.6" fill="currentColor">+ xs NH₃ → Deep Blue</text>

  <!-- Arrow 2 -> 3 -->
  <line x1="379" y1="90" x2="390" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-salt)"/>

  <!-- Gr III -->
  <rect x="392" y="68" width="110" height="172" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.3"/>
  <text x="447" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GROUP III</text>
  <text x="447" y="96" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">Fe³⁺, Al³⁺, Cr³⁺</text>
  <line x1="400" y1="102" x2="494" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="447" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">NH₄OH + NH₄Cl</text>
  <text x="447" y="128" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">(Low [OH⁻], boil H₂S)</text>
  <text x="447" y="144" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• Fe(OH)₃: Red-Brown</text>
  <text x="447" y="158" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• Al(OH)₃: White gel.</text>
  <text x="447" y="172" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• Cr(OH)₃: Green</text>
  <text x="447" y="188" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Fe³⁺ + SCN⁻:</text>
  <text x="447" y="200" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">Blood-Red [Fe(SCN)]²⁺</text>
  <text x="447" y="214" text-anchor="middle" font-size="7.6" fill="currentColor">+ K₄[Fe(CN)₆] → Prus. Blue</text>

  <!-- Arrow 3 -> 4 -->
  <line x1="503" y1="90" x2="514" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-salt)"/>

  <!-- Gr IV -->
  <rect x="516" y="68" width="108" height="172" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="570" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GROUP IV</text>
  <text x="570" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">Zn²⁺, Mn²⁺, Co²⁺, Ni²⁺</text>
  <line x1="524" y1="102" x2="616" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="570" y="116" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">H₂S + NH₄OH</text>
  <text x="570" y="128" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.8">(High [S²⁻] medium!)</text>
  <text x="570" y="144" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• ZnS: Dirty White</text>
  <text x="570" y="158" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• MnS: Buff / Pink</text>
  <text x="570" y="172" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">• CoS, NiS: Black</text>
  <text x="570" y="189" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Ni²⁺ + DMG (NH₄OH):</text>
  <text x="570" y="202" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">Rosy-Red Complex</text>
  <text x="570" y="216" text-anchor="middle" font-size="7.6" fill="currentColor">Co²⁺ + KNO₂ → Yellow</text>

  <!-- Arrow 4 -> 5 -->
  <line x1="625" y1="90" x2="636" y2="90" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-salt)"/>

  <!-- Gr V & VI -->
  <rect x="638" y="68" width="98" height="172" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="687" y="83" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">GR V (&amp; VI)</text>
  <text x="687" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">Ba²⁺, Sr²⁺, Ca²⁺</text>
  <line x1="644" y1="102" x2="730" y2="102" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="687" y="116" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">(NH₄)₂CO₃ + NH₄Cl</text>
  <text x="687" y="128" text-anchor="middle" font-size="7.6" fill="currentColor">White Carbonates</text>
  <text x="687" y="144" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">FLAME TESTS:</text>
  <text x="687" y="157" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">• Ba: Apple Green</text>
  <text x="687" y="170" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">• Sr: Crimson Red</text>
  <text x="687" y="183" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">• Ca: Brick Red</text>
  <line x1="644" y1="191" x2="730" y2="191" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="687" y="204" text-anchor="middle" font-size="7.7" font-weight="800" fill="currentColor">Gr VI: Mg²⁺</text>
  <text x="687" y="216" text-anchor="middle" font-size="7.4" fill="currentColor">Na₂HPO₄ → White</text>

  <!-- BOTTOM SECTION: ANION TESTS (3 Cards) -->
  <!-- Card 1: Dilute H2SO4 Group -->
  <rect x="16" y="264" width="236" height="154" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="264" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="134" y="280" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ANIONS: DIL. H₂SO₄ GROUP</text>
  <text x="26" y="303" font-size="8.4" font-weight="800" fill="currentColor">• CO₃²⁻ → CO₂ (turns lime water milky)</text>
  <text x="26" y="319" font-size="8.4" font-weight="800" fill="currentColor">• SO₃²⁻ → SO₂ (acidified K₂Cr₂O₇ → Green)</text>
  <text x="26" y="335" font-size="8.4" font-weight="800" fill="currentColor">• S²⁻ → H₂S (Lead acetate → Black PbS)</text>
  <text x="26" y="350" font-size="8.1" font-weight="700" fill="currentColor">  + Na₂[Fe(CN)₅NO] → Purple/Violet!</text>
  <text x="26" y="364" font-size="7.8" fill="currentColor" fill-opacity="0.82">  [Fe(CN)₅(NOS)]⁴⁻ (Nitroprusside test)</text>
  <text x="26" y="381" font-size="8.4" font-weight="800" fill="currentColor">• NO₂⁻ → Brown NO₂↑ (even in dil. acid!)</text>
  <text x="26" y="396" font-size="8" fill="currentColor">  Turns KI + starch paper BLUE</text>
  <text x="26" y="409" font-size="7.8" fill="currentColor" fill-opacity="0.8">  (Note: NO₃⁻ needs conc. H₂SO₄ + Cu!)</text>

  <!-- Card 2: Conc. H2SO4 Group -->
  <rect x="262" y="264" width="246" height="154" rx="9" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.5"/>
  <rect x="262" y="264" width="246" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="385" y="280" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">CONC. H₂SO₄: #1 JEE CONFIRMATORY</text>
  <text x="272" y="303" font-size="8.4" font-weight="800" fill="currentColor">• Cl⁻: Chromyl Chloride Test (K₂Cr₂O₇)</text>
  <text x="272" y="317" font-size="8" fill="currentColor">  Red vapours CrO₂Cl₂ + NaOH → Yellow Na₂CrO₄</text>
  <text x="272" y="330" font-size="7.9" font-weight="700" fill="currentColor">  TRAP: Covalent AgCl, HgCl₂, PbCl₂ FAIL!</text>
  <text x="272" y="347" font-size="8.4" font-weight="800" fill="currentColor">• NO₃⁻: Brown Ring Test (FeSO₄ + H₂SO₄)</text>
  <text x="272" y="361" font-size="8.1" font-weight="700" fill="currentColor">  Ring: [Fe(H₂O)₅(NO)]²⁺  (Fe is +1, μ=√15!)</text>
  <text x="272" y="378" font-size="8.2" font-weight="700" fill="currentColor">• Br⁻ (Red-brown Br₂) &amp; I⁻ (Violet I₂):</text>
  <text x="272" y="392" font-size="8" fill="currentColor">  Layer Test (Cl₂+CCl₄): Br₂ orange, I₂ violet</text>
  <text x="272" y="407" font-size="7.9" fill="currentColor" fill-opacity="0.82">• CH₃COO⁻: Vinegar smell; + FeCl₃ → Blood-red</text>

  <!-- Card 3: Independent Anions & AgNO3 -->
  <rect x="518" y="264" width="226" height="154" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="518" y="264" width="226" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="631" y="280" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">INDEPENDENT &amp; HALIDE Ag⁺</text>
  <text x="528" y="303" font-size="8.4" font-weight="800" fill="currentColor">• SO₄²⁻ + BaCl₂ → White BaSO₄</text>
  <text x="528" y="317" font-size="8" fill="currentColor">  (Insoluble in conc. HCl &amp; HNO₃!)</text>
  <text x="528" y="335" font-size="8.4" font-weight="800" fill="currentColor">• PO₄³⁻ + (NH₄)₂MoO₄ + conc. HNO₃:</text>
  <text x="528" y="349" font-size="8.1" font-weight="700" fill="currentColor">  Canary-Yellow (NH₄)₃PO₄·12MoO₃</text>
  <line x1="528" y1="357" x2="734" y2="357" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="528" y="372" font-size="8.3" font-weight="800" fill="currentColor">AgNO₃ Halide Solubility in NH₄OH:</text>
  <text x="528" y="387" font-size="8" font-weight="700" fill="currentColor">• AgCl (White): Freely soluble</text>
  <text x="528" y="399" font-size="8" fill="currentColor">• AgBr (Pale yellow): Sparingly sol.</text>
  <text x="528" y="411" font-size="8" font-weight="700" fill="currentColor">• AgI (Yellow): INSOLUBLE!</text>
</svg>`
  },

  'chem-haloalkanes': {
    title: '$\\text{S}_\\text{N}1$ vs $\\text{S}_\\text{N}2$ vs $\\text{E}1$ vs $\\text{E}2$, Aryl $\\text{S}_\\text{N}\\text{Ar}$ & Halide Exchange Decision Tree',
    caption: 'Complete reaction-pathway decision tree separating $\\text{S}_\\text{N}1$, $\\text{S}_\\text{N}2$, $\\text{E}1$, and $\\text{E}2$ by substrate degree, base strength, and solvent, plus Haloarene $\\text{S}_\\text{N}\\text{Ar}$ and Finkelstein/Swarts/Ambident traps.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SN1 vs SN2 vs E1 vs E2 and Aryl Halide Decision Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-halo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">Sₙ1 vs Sₙ2 vs E1 vs E2 + ARYL HALIDE (SₙAr) &amp; FINKELSTEIN / SWARTS TREE</text>

  <!-- Root Decision Node -->
  <rect x="208" y="32" width="344" height="36" rx="8" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.8"/>
  <text x="380" y="48" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">CHECK ALKYL HALIDE R–X SUBSTRATE DEGREE</text>
  <text x="380" y="62" text-anchor="middle" font-size="8.2" fill="currentColor" fill-opacity="0.82">Leaving Group Rate (ALL 4 paths):  R–I &gt; R–Br &gt; R–Cl &gt;&gt; R–F</text>

  <!-- Three Branch Arrows -->
  <path d="M270,68 L134,88" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-halo)"/>
  <line x1="380" y1="68" x2="380" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-halo)"/>
  <path d="M490,68 L626,88" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-halo)"/>

  <!-- Branch 1: Methyl & 1° -->
  <rect x="16" y="92" width="234" height="160" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="92" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="133" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">METHYL &amp; 1° (R–CH₂X)</text>
  <rect x="26" y="124" width="214" height="66" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="133" y="139" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">PRIMARY PATH: Sₙ2 (1-Step)</text>
  <text x="34" y="153" font-size="8" font-weight="700" fill="currentColor">• Rate = k[RX][Nu]  (Polar Aprotic: DMSO, DMF)</text>
  <text x="34" y="166" font-size="8" font-weight="700" fill="currentColor">• 100% Walden Inversion (Backside attack)</text>
  <text x="34" y="179" font-size="8" fill="currentColor">• NO C⁺ ⇒ NO rearrangement! (CH₃ &gt; 1° &gt; 2°)</text>
  <text x="26" y="206" font-size="8.2" font-weight="800" fill="currentColor">• Bulky Base (t-BuO⁻ K⁺ / Δ):</text>
  <text x="26" y="220" font-size="8.1" font-weight="700" fill="currentColor">  E2 → Hofmann Alkene (Less subst.)</text>
  <text x="26" y="236" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Trap: Neopentyl halide is 1° yet Sₙ2-DEAD!</text>

  <!-- Branch 2: 2° Alkyl Halide -->
  <rect x="263" y="92" width="234" height="160" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="263" y="92" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">2° HALIDE (COMPETITION HUB)</text>
  <text x="273" y="131" font-size="8.3" font-weight="800" fill="currentColor">1. Good Nu, Weak Base + Aprotic:</text>
  <text x="273" y="144" font-size="8.1" fill="currentColor">   (CN⁻, I⁻, RS⁻, N₃⁻, CH₃COO⁻) → Sₙ2</text>
  <line x1="273" y1="152" x2="487" y2="152" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="273" y="167" font-size="8.3" font-weight="800" fill="currentColor">2. Strong Base (alc. KOH, EtO⁻) + Δ:</text>
  <text x="273" y="180" font-size="8.1" font-weight="700" fill="currentColor">   E2 (1-Step, Anti-periplanar, Zaitsev!)</text>
  <text x="273" y="193" font-size="7.9" fill="currentColor">   Rate = k[RX][B], KIE (k_H/k_D &gt; 1)</text>
  <line x1="273" y1="201" x2="487" y2="201" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="273" y="216" font-size="8.3" font-weight="800" fill="currentColor">3. Weak Nu / Polar Protic (H₂O, EtOH):</text>
  <text x="273" y="229" font-size="8.1" font-weight="700" fill="currentColor">   Sₙ1 (major, cold) + E1 (favored by Δ)</text>
  <text x="273" y="242" font-size="7.8" fill="currentColor" fill-opacity="0.82">   Both form C⁺ ⇒ 1,2-H/Me shifts possible!</text>

  <!-- Branch 3: 3° / Allylic / Benzylic -->
  <rect x="510" y="92" width="234" height="160" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="510" y="92" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="627" y="108" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">3° / ALLYLIC / BENZYLIC</text>
  <rect x="520" y="124" width="214" height="66" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="627" y="139" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">WEAK Nu / PROTIC → Sₙ1 (2-Step)</text>
  <text x="528" y="153" font-size="8" font-weight="700" fill="currentColor">• Rate = k[RX] (Indep. of [Nu]; C⁺ RDS!)</text>
  <text x="528" y="166" font-size="8" font-weight="700" fill="currentColor">• Racemization (slight excess Inversion)</text>
  <text x="528" y="179" font-size="8" fill="currentColor">• Rate: Ph₃CX &gt; 3° &gt; Benzyl ≈ Allyl &gt; 2°</text>
  <text x="520" y="206" font-size="8.2" font-weight="800" fill="currentColor">• Strong Base (OH⁻ / RO⁻) on 3°:</text>
  <text x="520" y="220" font-size="8.1" font-weight="700" fill="currentColor">  100% E2 Elimination (ZERO Sₙ2!)</text>
  <text x="520" y="236" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Bridgehead C (Bredt): Neither Sₙ1 nor Sₙ2!</text>

  <!-- BOTTOM ROW: Aryl Halides & Named Exchange Reactions -->
  <!-- Left: Aryl Halide SNAr -->
  <rect x="16" y="264" width="356" height="154" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="264" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="280" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">HALOARENES (Ar–X): SₙAr &amp; ELECTROPHILIC RULES</text>
  <text x="26" y="303" font-size="8.4" font-weight="800" fill="currentColor">• Inert to Sₙ1/Sₙ2: Partial C=X bond (+M), sp² C, unstable Ar⁺</text>
  <text x="26" y="319" font-size="8.3" fill="currentColor">• Dow’s Process: PhCl + NaOH (623 K, 300 atm) → Phenol (Benzyne)</text>
  <rect x="26" y="328" width="336" height="44" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="343" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">SₙAr (Add–Elim): –NO₂ at ORTHO / PARA accelerates hugely!</text>
  <text x="194" y="357" text-anchor="middle" font-size="8.1" fill="currentColor">Stabilizes Meisenheimer carbanion  |  2,4,6-(NO₂)₃-PhCl reacts with warm H₂O!</text>
  <text x="194" y="368" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">SₙAr Halide Rate FLIPS:  Ar–F &gt;&gt; Ar–Cl &gt; Ar–Br &gt; Ar–I!</text>
  <text x="26" y="389" font-size="8.2" font-weight="700" fill="currentColor">• EAS on Ph–Cl: o/p-directing (+M) yet DEACTIVATING (−I &gt; +M)!</text>
  <text x="26" y="405" font-size="8" fill="currentColor" fill-opacity="0.82">• Wurtz–Fittig (ArX+RX+2Na → Ar–R)  |  Fittig (2ArX+2Na → Biphenyl)</text>

  <!-- Right: Finkelstein, Swarts & Ambident -->
  <rect x="388" y="264" width="356" height="154" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="264" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="280" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">HALIDE EXCHANGE (FINKELSTEIN / SWARTS) &amp; AMBIDENT Nu</text>
  <text x="398" y="303" font-size="8.5" font-weight="800" fill="currentColor">• Finkelstein (Sₙ2): R–Cl/Br + NaI / Dry Acetone → R–I + NaX↓</text>
  <text x="398" y="317" font-size="8" fill="currentColor" fill-opacity="0.84">  (Driven forward by precipitation of NaCl / NaBr in acetone!)</text>
  <text x="398" y="334" font-size="8.5" font-weight="800" fill="currentColor">• Swarts: R–Br/Cl + AgF (or Hg₂F₂ / SbF₃) → R–F</text>
  <text x="398" y="350" font-size="8.3" font-weight="700" fill="currentColor">• Darzen (Cleanest): R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑</text>
  <text x="398" y="363" font-size="7.9" fill="currentColor" fill-opacity="0.82">  (No Pyridine: Sₙi Retention  |  With Pyridine: Sₙ2 Inversion!)</text>
  <rect x="398" y="371" width="336" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="386" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">AMBIDENT NUCLEOPHILE TRAP (#1 JEE MCQ):</text>
  <text x="566" y="401" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">KCN → R–CN  vs  AgCN → R–NC    |    KNO₂ → R–ONO  vs  AgNO₂ → R–NO₂</text>
</svg>`
  },

  'chem-biomolecules': {
    title: 'Biomolecules Master Map (Carbohydrates, Amino Acids / $\\text{pI}$, DNA/RNA & Vitamins)',
    caption: 'Complete NCERT Biomolecules reference linking Glucose reactions, glycosidic linkages, Zwitterion/isoelectric point ($\\text{pI}$), DNA vs RNA base-pairing, and vitamin deficiencies.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biomolecules Master Map Carbohydrates Amino Acids DNA RNA Vitamins" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-bio" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">BIOMOLECULES MASTER MAP: CARBOHYDRATES, AMINO ACIDS (pI), DNA/RNA &amp; VITAMINS</text>

  <!-- Top Left: Carbohydrates & Glucose Hub -->
  <rect x="16" y="34" width="406" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="406" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="219" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">CARBOHYDRATES: GLUCOSE PROOFS &amp; GLYCOSIDIC LINKAGES</text>

  <!-- Glucose proof sub-box -->
  <rect x="26" y="66" width="186" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="119" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">D-GLUCOSE REAGENT PROOFS</text>
  <line x1="34" y1="86" x2="204" y2="86" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="33" y="100" font-size="7.9" font-weight="700" fill="currentColor">• HI, Δ → n-Hexane (6C straight)</text>
  <text x="33" y="114" font-size="7.9" font-weight="700" fill="currentColor">• Br₂/H₂O → Gluconic acid (–CHO)</text>
  <text x="33" y="128" font-size="7.9" font-weight="700" fill="currentColor">• conc. HNO₃ → Saccharic (1° –OH)</text>
  <text x="33" y="142" font-size="7.9" font-weight="700" fill="currentColor">• Ac₂O → Pentaacetate (5 –OH)</text>
  <text x="33" y="156" font-size="7.8" fill="currentColor">  (Fails NH₂OH ⇒ Cyclic Pyranose!)</text>
  <text x="33" y="171" font-size="7.8" font-weight="800" fill="currentColor">• Fails Schiff &amp; NaHSO₃ (Cyclic!)</text>

  <!-- Disaccharides & Polysaccharides -->
  <rect x="220" y="66" width="192" height="114" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="316" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">DI- &amp; POLYSACCHARIDES</text>
  <line x1="228" y1="86" x2="404" y2="86" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="226" y="100" font-size="8" font-weight="800" fill="currentColor">• Sucrose: α-Glu(C1)–β-Fru(C2)</text>
  <text x="226" y="112" font-size="7.7" fill="currentColor">  NON-REDUCING! Invert (+66.5°→−)</text>
  <text x="226" y="127" font-size="8" font-weight="700" fill="currentColor">• Maltose: α-Glu(C1)–α-Glu(C4) (Red.)</text>
  <text x="226" y="141" font-size="8" font-weight="700" fill="currentColor">• Lactose: β-Gal(C1)–β-Glu(C4) (Red.)</text>
  <text x="226" y="156" font-size="7.9" font-weight="800" fill="currentColor">• Starch: Amylose (α1-4, sol. 20%)</text>
  <text x="226" y="168" font-size="7.8" fill="currentColor">  + Amylopectin (α1-4 &amp; α1-6, 80%)</text>
  <text x="226" y="177" font-size="7.7" font-weight="700" fill="currentColor">• Cellulose: β-D-Glu (C1–C4)</text>

  <!-- Anomers / Mutarotation Footer inside Carb panel -->
  <rect x="26" y="186" width="386" height="40" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1"/>
  <text x="219" y="201" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Anomers (α vs β differ at C1)  |  Mutarotation: α(+112°) ⇌ Eq(+52.5°) ⇌ β(+19°)</text>
  <text x="219" y="216" text-anchor="middle" font-size="7.9" fill="currentColor">All monosaccharides (incl. Fructose via Lobry de Bruyn!) reduce Tollens’ &amp; Fehling’s!</text>

  <!-- Top Right: Amino Acids, Zwitterion & pI -->
  <rect x="434" y="34" width="310" height="202" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="434" y="34" width="310" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="589" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">AMINO ACIDS, ZWITTERION &amp; pI</text>

  <!-- 3-State Zwitterion Equilibrium -->
  <rect x="444" y="68" width="84" height="42" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="486" y="84" text-anchor="middle" font-size="7.9" font-weight="800" fill="currentColor">CATION (+1)</text>
  <text x="486" y="96" text-anchor="middle" font-size="7.4" fill="currentColor">H₃N⁺–CHR–COOH</text>
  <text x="486" y="106" text-anchor="middle" font-size="7.2" fill="currentColor" fill-opacity="0.78">pH &lt; pI (→Cathode)</text>

  <line x1="530" y1="89" x2="544" y2="89" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm2-arr-bio)"/>

  <rect x="546" y="66" width="86" height="46" rx="6" fill="currentColor" fill-opacity="0.11" stroke="currentColor" stroke-width="1.5"/>
  <text x="589" y="81" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">ZWITTERION (0)</text>
  <text x="589" y="94" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor">H₃N⁺–CHR–COO⁻</text>
  <text x="589" y="106" text-anchor="middle" font-size="7.3" font-weight="800" fill="currentColor">pH = pI (No drift)</text>

  <line x1="634" y1="89" x2="648" y2="89" stroke="currentColor" stroke-width="1.2" marker-end="url(#rm2-arr-bio)"/>

  <rect x="650" y="68" width="84" height="42" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="692" y="84" text-anchor="middle" font-size="7.9" font-weight="800" fill="currentColor">ANION (−1)</text>
  <text x="692" y="96" text-anchor="middle" font-size="7.4" fill="currentColor">H₂N–CHR–COO⁻</text>
  <text x="692" y="106" text-anchor="middle" font-size="7.2" fill="currentColor" fill-opacity="0.78">pH &gt; pI (→Anode)</text>

  <!-- pI & Proteins bullets -->
  <text x="444" y="130" font-size="8.3" font-weight="800" fill="currentColor">• Neutral pI = (pKₐ₁ + pKₐ₂) / 2  (~5.5–6.3)</text>
  <text x="444" y="145" font-size="8.1" fill="currentColor">• Acidic (Asp, Glu): avg of 2 LOWER pKₐ (~3)</text>
  <text x="444" y="160" font-size="8.1" fill="currentColor">• Basic (Lys, Arg, His): avg of 2 HIGHER pKₐ (~9)</text>
  <text x="444" y="177" font-size="8.3" font-weight="800" fill="currentColor">• ONLY Glycine is optically INACTIVE (no chiral C)!</text>
  <text x="444" y="193" font-size="8.1" font-weight="700" fill="currentColor">• Peptide (–CO–NH–): n amino acids ⇒ (n−1) bonds</text>
  <text x="444" y="209" font-size="8" fill="currentColor">• Denaturation destroys 2°/3°/4° — KEEPS 1° intact!</text>
  <text x="444" y="224" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Fibrous (Keratin, Myosin, insol.) vs Globular (Insulin)</text>

  <!-- Bottom Left: DNA vs RNA -->
  <rect x="16" y="248" width="356" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="248" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="264" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">NUCLEIC ACIDS (DNA vs RNA) &amp; BASE PAIRING</text>
  <text x="26" y="288" font-size="8.5" font-weight="800" fill="currentColor">• Nucleoside = Base + Sugar (at C1’)</text>
  <text x="26" y="304" font-size="8.5" font-weight="800" fill="currentColor">• Nucleotide = Nucleoside + PO₄³⁻ (at C5’)</text>
  <text x="26" y="320" font-size="8.2" fill="currentColor">• Backbone: 3’ → 5’ Phosphodiester linkage (antiparallel)</text>
  <rect x="26" y="329" width="336" height="44" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="345" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Purines (2-ring): A, G   |   Pyrimidines (1-ring): C, T (DNA) / U (RNA)</text>
  <text x="194" y="362" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">H-Bonds:  A = T (2 H-bonds)    &amp;    G ≡ C (3 H-bonds)</text>
  <text x="26" y="390" font-size="8.2" font-weight="700" fill="currentColor">• DNA Sugar: β-D-2-deoxyribose (Double helix, self-replicates)</text>
  <text x="26" y="406" font-size="8.2" fill="currentColor">• RNA Sugar: β-D-ribose (Single strand; mRNA, rRNA, tRNA)</text>

  <!-- Bottom Right: Vitamins Table -->
  <rect x="388" y="248" width="356" height="170" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="248" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="264" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">VITAMINS: SOLUBILITY &amp; DEFICIENCY DISEASES (NCERT)</text>

  <!-- Fat-Soluble Box -->
  <rect x="398" y="280" width="162" height="128" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="479" y="295" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">FAT-SOLUBLE: A, D, E, K</text>
  <text x="479" y="307" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.78">(Stored in Liver &amp; Adipose)</text>
  <line x1="406" y1="313" x2="552" y2="313" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="405" y="328" font-size="8.1" font-weight="700" fill="currentColor">• Vit A: Xerophthalmia /</text>
  <text x="405" y="340" font-size="7.9" fill="currentColor">  Night blindness</text>
  <text x="405" y="356" font-size="8.1" font-weight="700" fill="currentColor">• Vit D: Rickets / Osteomal.</text>
  <text x="405" y="372" font-size="8.1" font-weight="700" fill="currentColor">• Vit E: RBC fragility</text>
  <text x="405" y="388" font-size="8.1" font-weight="800" fill="currentColor">• Vit K: Clotting time ↑</text>

  <!-- Water-Soluble Box -->
  <rect x="570" y="280" width="164" height="128" rx="6" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="652" y="295" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">WATER-SOLUBLE: B &amp; C</text>
  <text x="652" y="307" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.78">(Excreted, EXCEPT B₁₂!)</text>
  <line x1="578" y1="313" x2="726" y2="313" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="577" y="328" font-size="8.1" font-weight="700" fill="currentColor">• B₁ (Thiamine): Beri-beri</text>
  <text x="577" y="344" font-size="8.1" font-weight="700" fill="currentColor">• B₂ (Riboflavin): Cheilosis</text>
  <text x="577" y="360" font-size="8.1" font-weight="700" fill="currentColor">• B₆ (Pyridoxine): Convuls.</text>
  <text x="577" y="376" font-size="8.1" font-weight="800" fill="currentColor">• B₁₂ (Co!): Pern. Anaemia</text>
  <text x="577" y="392" font-size="8.1" font-weight="800" fill="currentColor">• Vit C (Ascorbic): Scurvy</text>
</svg>`
  },

  // =========================================================================
  // MATHEMATICS (12 Chapters)
  // =========================================================================

  'math-sets': {
    title: 'Sets, Relations (Equivalence) & Functions (1-1 / Onto / Inverse / Domain) Tree',
    caption: 'Complete monochrome taxonomy of Set algebra, Reflexive/Symmetric/Transitive relation counts, and Function domain guards, injective/surjective counting formulas, and invertibility.',
    svg: `<svg viewBox="0 0 760 424" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sets Relations and Functions Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-sets" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">SETS, RELATIONS (EQUIVALENCE) &amp; FUNCTIONS (1-1 / ONTO / DOMAIN) TREE</text>

  <!-- Top Left: Sets & Venn Diagram -->
  <rect x="16" y="34" width="248" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="248" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="140" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">SETS &amp; INCLUSION–EXCLUSION</text>

  <!-- Mini Venn Diagram -->
  <circle cx="114" cy="96" r="28" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <circle cx="152" cy="96" r="28" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="100" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">A</text>
  <text x="166" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">B</text>
  <text x="133" y="99" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor">A∩B</text>

  <text x="26" y="140" font-size="8.3" font-weight="800" fill="currentColor">• n(A∪B) = n(A) + n(B) − n(A∩B)</text>
  <text x="26" y="156" font-size="8.1" font-weight="700" fill="currentColor">• Power Set: n(P(A)) = 2ⁿ  (Proper: 2ⁿ−1)</text>
  <text x="26" y="172" font-size="8.1" font-weight="700" fill="currentColor">• De Morgan: (A∪B)’ = A’∩B’</text>
  <text x="26" y="188" font-size="8.1" fill="currentColor">• Symm. Diff: A Δ B = (A−B) ∪ (B−A)</text>
  <text x="26" y="204" font-size="8" fill="currentColor">• Disjoint subsets pair of n-set: 3ⁿ</text>
  <text x="26" y="217" font-size="7.8" fill="currentColor" fill-opacity="0.8">• n(A×B) = mn  |  A×(B∩C) = (A×B)∩(A×C)</text>

  <!-- Top Right: Relations Tree on Set A (|A| = n) -->
  <rect x="276" y="34" width="468" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="276" y="34" width="468" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="510" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">RELATIONS ON SET A (|A| = n, TOTAL = 2^(n²))</text>

  <!-- 3 Pillar Boxes converging to Equivalence -->
  <rect x="288" y="68" width="140" height="72" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="358" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">1. REFLEXIVE</text>
  <text x="358" y="98" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">(a, a) ∈ R  ∀ a ∈ A</text>
  <text x="358" y="114" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Count: 2^(n² − n)</text>
  <text x="358" y="129" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">All n diagonals MUST be in</text>

  <rect x="440" y="68" width="140" height="72" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="510" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">2. SYMMETRIC</text>
  <text x="510" y="98" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">(a,b)∈R ⇒ (b,a)∈R</text>
  <text x="510" y="114" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">Count: 2^(n(n+1)/2)</text>
  <text x="510" y="129" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">Refl+Sym: 2^(n(n−1)/2)</text>

  <rect x="592" y="68" width="140" height="72" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="662" y="83" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">3. TRANSITIVE</text>
  <text x="662" y="98" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">(a,b),(b,c)∈R ⇒ (a,c)∈R</text>
  <text x="662" y="114" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">Vacuously TRUE Trap!</text>
  <text x="662" y="129" text-anchor="middle" font-size="7.6" fill="currentColor" fill-opacity="0.8">No (a,b),(b,c) pair ⇒ Trans.</text>

  <!-- Convergence arrows into Equivalence Banner -->
  <line x1="358" y1="140" x2="430" y2="162" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm2-arr-sets)"/>
  <line x1="510" y1="140" x2="510" y2="160" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm2-arr-sets)"/>
  <line x1="662" y1="140" x2="590" y2="162" stroke="currentColor" stroke-width="1.3" marker-end="url(#rm2-arr-sets)"/>

  <rect x="288" y="164" width="444" height="50" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="510" y="181" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">ALL THREE ⇒ EQUIVALENCE RELATION (Partitions A into Disjoint Classes)</text>
  <text x="510" y="196" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">Smallest equiv. = Identity {(a,a)}  |  Largest = A×A  |  Equiv. count = Bell No. Bₙ (B₃=5, B₄=15)</text>
  <text x="510" y="208" text-anchor="middle" font-size="7.7" fill="currentColor" fill-opacity="0.8">Anti-symmetric: (a,b) &amp; (b,a) ∈ R ⇒ a = b  |  Check min elements to add for closure!</text>

  <!-- Bottom Full Banner: Functions (Domain, Counts, Inverse) -->
  <rect x="16" y="236" width="728" height="174" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="252" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">FUNCTIONS f : A → B (|A| = m, |B| = n) — DOMAIN, MAPPING COUNTS &amp; INVERSE</text>

  <!-- Card 1: Domain Guards -->
  <rect x="26" y="268" width="228" height="132" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="140" y="283" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">1. DOMAIN GUARDS</text>
  <line x1="34" y1="289" x2="246" y2="289" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="34" y="304" font-size="8.2" font-weight="700" fill="currentColor">• √(f(x))  ⇒  f(x) ≥ 0</text>
  <text x="34" y="319" font-size="8.2" font-weight="700" fill="currentColor">• 1 / g(x)  ⇒  g(x) ≠ 0</text>
  <text x="34" y="334" font-size="8.2" font-weight="800" fill="currentColor">• log_b(a) ⇒ a &gt; 0, b &gt; 0, b ≠ 1</text>
  <text x="34" y="349" font-size="8.2" font-weight="700" fill="currentColor">• sin⁻¹(u), cos⁻¹(u) ⇒ |u| ≤ 1</text>
  <text x="34" y="364" font-size="8.2" fill="currentColor">• Dom(f ± g) = D_f ∩ D_g</text>
  <text x="34" y="379" font-size="8.1" font-weight="700" fill="currentColor">• Dom(f∘g) = {x ∈ D_g : g(x) ∈ D_f}</text>
  <text x="34" y="393" font-size="7.8" fill="currentColor" fill-opacity="0.8">• [x] + [−x] = 0 (x∈ℤ) else −1</text>

  <!-- Card 2: 1-1 / Onto / Bijective Counts -->
  <rect x="266" y="268" width="234" height="132" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="383" y="283" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">2. MAPPING COUNTS (#1 JEE)</text>
  <line x1="274" y1="289" x2="492" y2="289" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="274" y="304" font-size="8.3" font-weight="800" fill="currentColor">• Total Functions:  nᵐ</text>
  <text x="274" y="320" font-size="8.3" font-weight="800" fill="currentColor">• One-One (Injective): ⁿPₘ  (if n ≥ m)</text>
  <text x="274" y="333" font-size="7.7" fill="currentColor">  Calculus test: f’(x) ≥ 0 or ≤ 0 strictly!</text>
  <text x="274" y="349" font-size="8.3" font-weight="800" fill="currentColor">• Onto (Surjective, m ≥ n):</text>
  <text x="274" y="363" font-size="8.1" font-weight="700" fill="currentColor">  Σᵣ₌₀ⁿ (−1)ʳ ⁿCᵣ (n − r)ᵐ</text>
  <text x="274" y="377" font-size="7.8" fill="currentColor">  (For n = 2: 2ᵐ − 2  |  Range = Codomain)</text>
  <text x="274" y="393" font-size="8.3" font-weight="800" fill="currentColor">• Bijective (1-1 &amp; Onto, m=n): n!</text>

  <!-- Card 3: Inverse, Parity & Period -->
  <rect x="512" y="268" width="222" height="132" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="623" y="283" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">3. INVERSE, PARITY &amp; PERIOD</text>
  <line x1="520" y1="289" x2="726" y2="289" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="520" y="304" font-size="8.2" font-weight="800" fill="currentColor">• f⁻¹ exists ⇔ f is BIJECTIVE</text>
  <text x="520" y="318" font-size="8" fill="currentColor">  Graph of f⁻¹ = Mirror of f in y = x</text>
  <text x="520" y="333" font-size="8.1" font-weight="700" fill="currentColor">• (f∘g)⁻¹ = g⁻¹ ∘ f⁻¹  |  f(x)=f⁻¹(x) check y=x</text>
  <text x="520" y="349" font-size="8.1" font-weight="700" fill="currentColor">• Even: f(−x)=f(x)  |  Odd: f(−x)=−f(x)</text>
  <text x="520" y="364" font-size="8" fill="currentColor">• Period of f(ax+b) = T / |a|</text>
  <text x="520" y="379" font-size="8" fill="currentColor">• Period of {x} = 1;  |sin x| = π</text>
  <text x="520" y="393" font-size="7.8" fill="currentColor" fill-opacity="0.8">• f(x+y)=f(x)f(y) ⇒ aˣ  |  f(xy)=f(x)+f(y) ⇒ k ln x</text>
</svg>`
  },

  'math-quadratic': {
    title: 'Quadratic Equations, Discriminant, Symmetric Functions & Location of Roots Map',
    caption: 'Visual monochrome quadratic toolkit uniting parabola sign/vertex geometry, Newton’s power-sum recurrence, common-root tests, and all 4 Location of Roots decision cases.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadratic Equations and Location of Roots Decision Map" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-quad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">QUADRATIC EQUATIONS: DISCRIMINANT, SYMMETRIC ROOTS &amp; LOCATION OF ROOTS MAP</text>

  <!-- Top Left: Discriminant & Parabola Geometry -->
  <rect x="16" y="34" width="356" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">f(x) = ax² + bx + c = 0  |  DISCRIMINANT D = b² − 4ac</text>

  <!-- Mini 3-case parabola sketch -->
  <line x1="28" y1="126" x2="160" y2="126" stroke="currentColor" stroke-width="1"/>
  <!-- D>0 crosses -->
  <path d="M40,78 Q64,158 88,78" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="64" y="148" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">D &gt; 0</text>
  <!-- D=0 touches -->
  <path d="M84,78 Q106,174 128,78" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="106" y="138" text-anchor="middle" font-size="7.4" fill="currentColor">D=0</text>
  <!-- D<0 floats above -->
  <path d="M114,70 Q134,132 154,70" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="134" y="114" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">D &lt; 0</text>
  <text x="94" y="166" text-anchor="middle" font-size="7.8" font-weight="700" fill="currentColor">a &gt; 0, D &lt; 0 ⇒ f(x) &gt; 0 ∀x∈ℝ!</text>

  <!-- Rules beside sketch -->
  <text x="174" y="79" font-size="8.4" font-weight="800" fill="currentColor">• Vertex: (−b/2a, −D/4a)</text>
  <text x="174" y="96" font-size="8.2" fill="currentColor">• a &gt; 0 ⇒ Min = −D/4a</text>
  <text x="174" y="112" font-size="8.2" fill="currentColor">• a &lt; 0 ⇒ Max = −D/4a</text>
  <text x="174" y="129" font-size="8.2" font-weight="700" fill="currentColor">• Conjugate Pairs:</text>
  <text x="174" y="143" font-size="7.9" fill="currentColor">  a,b,c∈ℝ: p±iq  |  ∈ℚ: p±√q</text>
  <text x="174" y="160" font-size="8.2" font-weight="800" fill="currentColor">• &gt; 2 Roots (Identity):</text>
  <text x="174" y="174" font-size="8.1" font-weight="700" fill="currentColor">  a = b = c = 0!</text>

  <rect x="26" y="180" width="336" height="22" rx="5" fill="currentColor" fill-opacity="0.07"/>
  <text x="194" y="195" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Max/Min of Rational (ax²+bx+c)/(px²+qx+r): Set = y, apply D ≥ 0!</text>

  <!-- Top Right: Symmetric Functions, Newton & Common Roots -->
  <rect x="388" y="34" width="356" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">SYMMETRIC FUNCTIONS, NEWTON SUMS &amp; COMMON ROOTS</text>

  <text x="398" y="76" font-size="8.5" font-weight="800" fill="currentColor">• α + β = −b/a   |   αβ = c/a   |   |α − β| = √D / |a|</text>
  <text x="398" y="93" font-size="8.2" fill="currentColor">• α²+β² = (α+β)²−2αβ   |   α³+β³ = (α+β)³−3αβ(α+β)</text>
  <rect x="398" y="101" width="336" height="28" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="566" y="119" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Newton’s Recurrence (Sₙ = αⁿ ± βⁿ):  a·Sₙ + b·Sₙ₋₁ + c·Sₙ₋₂ = 0</text>
  <text x="398" y="146" font-size="8.3" font-weight="800" fill="currentColor">• Common Roots of a₁x²+b₁x+c₁=0 &amp; a₂x²+b₂x+c₂=0:</text>
  <text x="398" y="161" font-size="8.1" font-weight="700" fill="currentColor">  1 Common: (c₁a₂−c₂a₁)² = (b₁c₂−b₂c₁)(a₁b₂−a₂b₁) (Eliminate x²!)</text>
  <text x="398" y="176" font-size="8.1" font-weight="700" fill="currentColor">  Both Common: a₁/a₂ = b₁/b₂ = c₁/c₂  (Wait: If D&lt;0, 1 common ⇒ BOTH!)</text>
  <text x="398" y="194" font-size="8" fill="currentColor" fill-opacity="0.84">• Root Transform: 1/α → f(1/x)  |  α+k → f(x−k)  |  α² → f(√x)</text>

  <!-- Bottom Banner: Location of Roots (4 Visual Parabola Cards) -->
  <rect x="16" y="222" width="728" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="222" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="238" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">LOCATION OF ROOTS DECISION MATRIX (ALL CONDITIONS SHOWN FOR ANY SIGN OF a!)</text>

  <!-- Case 1: Both roots > k -->
  <rect x="26" y="254" width="168" height="128" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="110" y="269" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">1. BOTH ROOTS &gt; k</text>
  <line x1="36" y1="306" x2="184" y2="306" stroke="currentColor" stroke-width="1"/>
  <circle cx="62" cy="306" r="2.5" fill="currentColor"/>
  <text x="62" y="318" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">k</text>
  <path d="M84,280 Q124,334 164,280" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="102" y="317" font-size="7.6" fill="currentColor">α</text>
  <text x="142" y="317" font-size="7.6" fill="currentColor">β</text>
  <text x="36" y="336" font-size="8.2" font-weight="800" fill="currentColor">① D ≥ 0</text>
  <text x="36" y="351" font-size="8.2" font-weight="800" fill="currentColor">② a · f(k) &gt; 0</text>
  <text x="36" y="366" font-size="8.2" font-weight="800" fill="currentColor">③ −b/(2a) &gt; k</text>

  <!-- Case 2: Both roots < k -->
  <rect x="206" y="254" width="168" height="128" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="290" y="269" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">2. BOTH ROOTS &lt; k</text>
  <line x1="216" y1="306" x2="364" y2="306" stroke="currentColor" stroke-width="1"/>
  <circle cx="338" cy="306" r="2.5" fill="currentColor"/>
  <text x="338" y="318" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">k</text>
  <path d="M232,280 Q272,334 312,280" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="250" y="317" font-size="7.6" fill="currentColor">α</text>
  <text x="290" y="317" font-size="7.6" fill="currentColor">β</text>
  <text x="216" y="336" font-size="8.2" font-weight="800" fill="currentColor">① D ≥ 0</text>
  <text x="216" y="351" font-size="8.2" font-weight="800" fill="currentColor">② a · f(k) &gt; 0</text>
  <text x="216" y="366" font-size="8.2" font-weight="800" fill="currentColor">③ −b/(2a) &lt; k</text>

  <!-- Case 3: k lies BETWEEN roots -->
  <rect x="386" y="254" width="168" height="128" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="470" y="269" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">3. k BETWEEN (α &lt; k &lt; β)</text>
  <line x1="396" y1="306" x2="544" y2="306" stroke="currentColor" stroke-width="1"/>
  <path d="M416,278 Q470,342 524,278" fill="none" stroke="currentColor" stroke-width="1.7"/>
  <circle cx="470" cy="306" r="2.6" fill="currentColor"/>
  <text x="470" y="300" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">k</text>
  <text x="434" y="317" font-size="7.6" fill="currentColor">α</text>
  <text x="502" y="317" font-size="7.6" fill="currentColor">β</text>
  <text x="470" y="344" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">ONLY: a · f(k) &lt; 0</text>
  <text x="470" y="362" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">(D &gt; 0 is AUTOMATIC!)</text>

  <!-- Case 4: Both roots in (k1, k2) -->
  <rect x="566" y="254" width="168" height="128" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="650" y="269" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">4. BOTH IN (k₁, k₂)</text>
  <line x1="576" y1="306" x2="724" y2="306" stroke="currentColor" stroke-width="1"/>
  <circle cx="594" cy="306" r="2.4" fill="currentColor"/>
  <text x="594" y="318" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">k₁</text>
  <circle cx="706" cy="306" r="2.4" fill="currentColor"/>
  <text x="706" y="318" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">k₂</text>
  <path d="M608,280 Q650,334 692,280" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="576" y="336" font-size="8.1" font-weight="800" fill="currentColor">① D ≥ 0</text>
  <text x="576" y="351" font-size="8.1" font-weight="800" fill="currentColor">② a·f(k₁)&gt;0 &amp; a·f(k₂)&gt;0</text>
  <text x="576" y="366" font-size="8.1" font-weight="800" fill="currentColor">③ k₁ &lt; −b/(2a) &lt; k₂</text>

  <!-- Footer Strip -->
  <text x="380" y="405" text-anchor="middle" font-size="8.3" font-weight="800" fill="currentColor">Bonus Cases: Exactly 1 root in (k₁,k₂) ⇒ f(k₁)·f(k₂) &lt; 0 (check endpoints!)  |  (k₁,k₂) inside (α,β) ⇒ a·f(k₁)&lt;0 &amp; a·f(k₂)&lt;0</text>
</svg>`
  },

  'math-complex': {
    title: 'Complex Numbers Hub (Argand Plane, De Moivre, Cube Roots $\\omega$ & Geometry Loci)',
    caption: 'Monochrome visual hub uniting Argand rotation (Coni’s theorem), modulus–argument inequalities, De Moivre’s theorem, cube roots of unity ($\\omega$), and the 6 classic complex loci.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Complex Numbers Hub Argand Plane De Moivre Cube Roots and Geometry Loci" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-cplx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">COMPLEX NUMBERS HUB: ARGAND PLANE, DE MOIVRE, CUBE ROOTS (ω) &amp; GEOMETRY LOCI</text>

  <!-- Top Left: Argand Plane & Rotation -->
  <rect x="16" y="34" width="234" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="133" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">ARGAND PLANE &amp; ROTATION</text>

  <!-- Mini Argand Axes -->
  <line x1="36" y1="126" x2="230" y2="126" stroke="currentColor" stroke-width="1" marker-end="url(#rm2-arr-cplx)"/>
  <line x1="92" y1="172" x2="92" y2="66" stroke="currentColor" stroke-width="1" marker-end="url(#rm2-arr-cplx)"/>
  <text x="234" y="129" font-size="7.6" font-weight="700" fill="currentColor">Re</text>
  <text x="98" y="72" font-size="7.6" font-weight="700" fill="currentColor">Im</text>

  <!-- Vector z -->
  <line x1="92" y1="126" x2="178" y2="82" stroke="currentColor" stroke-width="1.8" marker-end="url(#rm2-arr-cplx)"/>
  <circle cx="178" cy="82" r="2.6" fill="currentColor"/>
  <text x="184" y="81" font-size="8.2" font-weight="800" fill="currentColor">z = r e^(iθ)</text>
  <!-- Conjugate z-bar -->
  <line x1="92" y1="126" x2="178" y2="164" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="178" cy="164" r="2.2" fill="currentColor"/>
  <text x="184" y="168" font-size="8" font-weight="700" fill="currentColor">z̄ = r e^(−iθ)</text>
  <!-- Angle arc -->
  <path d="M120,126 A28,28 0 0,0 116,112" fill="none" stroke="currentColor" stroke-width="1.1"/>
  <text x="128" y="121" font-size="8" font-weight="700" fill="currentColor">θ</text>
  <text x="133" y="110" font-size="7.6" fill="currentColor">r=|z|</text>

  <rect x="26" y="180" width="214" height="42" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="133" y="195" text-anchor="middle" font-size="8.1" font-weight="800" fill="currentColor">Coni’s Rotation (CCW by α about z₁):</text>
  <text x="133" y="211" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">(z₃−z₁)/|z₃−z₁| = [(z₂−z₁)/|z₂−z₁|]·e^(iα)</text>

  <!-- Top Middle: Modulus, Argument & De Moivre -->
  <rect x="262" y="34" width="246" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="262" y="34" width="246" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="385" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">MODULUS, ARGUMENT &amp; DE MOIVRE</text>

  <text x="272" y="76" font-size="8.5" font-weight="800" fill="currentColor">• #1 Trick:  |z|² = z · z̄   (Convert |·| to algebra!)</text>
  <text x="272" y="93" font-size="8.2" font-weight="700" fill="currentColor">• |z₁+z₂|² + |z₁−z₂|² = 2(|z₁|² + |z₂|²)</text>
  <text x="272" y="110" font-size="8.3" font-weight="800" fill="currentColor">• Triangle Ineq: ||z₁|−|z₂|| ≤ |z₁±z₂| ≤ |z₁|+|z₂|</text>
  <text x="272" y="126" font-size="8.1" fill="currentColor">• Principal Arg: θ ∈ (−π, π]  (Watch Q2/Q3!)</text>
  <text x="272" y="142" font-size="8.1" font-weight="700" fill="currentColor">• arg(z₁z₂) = arg z₁ + arg z₂ + 2kπ</text>
  <line x1="272" y1="150" x2="498" y2="150" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.3"/>
  <text x="272" y="166" font-size="8.4" font-weight="800" fill="currentColor">• De Moivre: (cosθ + i sinθ)ⁿ = cos nθ + i sin nθ</text>
  <text x="272" y="183" font-size="8.1" font-weight="700" fill="currentColor">• n-th Roots of Unity (zⁿ = 1): Regular n-gon!</text>
  <text x="272" y="199" font-size="8" fill="currentColor">  Σ αₖ = 0  |  ∏ αₖ = (−1)ⁿ⁻¹  |  Σ αₖᵖ = 0 (n∤p)</text>
  <text x="272" y="216" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Purely Real: z = z̄  |  Purely Imag: z + z̄ = 0</text>

  <!-- Top Right: Cube Roots of Unity (ω) -->
  <rect x="520" y="34" width="224" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="520" y="34" width="224" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="632" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">CUBE ROOTS OF UNITY (1, ω, ω²)</text>

  <!-- Unit circle + equilateral triangle -->
  <circle cx="574" cy="108" r="32" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3,2"/>
  <polygon points="606,108 558,80 558,136" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="606" cy="108" r="2.4" fill="currentColor"/>
  <circle cx="558" cy="80" r="2.4" fill="currentColor"/>
  <circle cx="558" cy="136" r="2.4" fill="currentColor"/>
  <text x="612" y="111" font-size="8.4" font-weight="800" fill="currentColor">1</text>
  <text x="546" y="78" font-size="8.6" font-weight="800" fill="currentColor">ω</text>
  <text x="542" y="144" font-size="8.6" font-weight="800" fill="currentColor">ω²</text>

  <!-- ω properties beside triangle -->
  <text x="630" y="82" font-size="8.8" font-weight="800" fill="currentColor">1 + ω + ω² = 0</text>
  <text x="630" y="99" font-size="8.8" font-weight="800" fill="currentColor">ω³ = 1  |  ω̄ = ω²</text>
  <text x="630" y="116" font-size="8" font-weight="700" fill="currentColor">ω = (−1+i√3)/2</text>
  <text x="630" y="132" font-size="8" fill="currentColor">  = e^(i 2π/3)</text>

  <rect x="530" y="150" width="204" height="70" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="538" y="166" font-size="8" font-weight="800" fill="currentColor">• 1 + ωʳ + ω²ʳ = 3 (if 3|r) else 0</text>
  <text x="538" y="182" font-size="8" font-weight="700" fill="currentColor">• z² + z + 1 = 0  ⇒  z = ω, ω²</text>
  <text x="538" y="197" font-size="8" font-weight="700" fill="currentColor">• z² − z + 1 = 0  ⇒  z = −ω, −ω²</text>
  <text x="538" y="212" font-size="7.8" fill="currentColor">• Equil. △: z₁²+z₂²+z₃² = z₁z₂+z₂z₃+z₃z₁</text>

  <!-- Bottom Full Banner: Complex Geometry Loci (6 Cards) -->
  <rect x="16" y="242" width="728" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">COMPLEX GEOMETRY LOCI TRANSLATOR (INSTANT JEE RECOGNITION)</text>

  <!-- Row 1 of 3 Locus Cards -->
  <rect x="28" y="274" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="141" y="291" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">|z − z₀| = r</text>
  <text x="141" y="307" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">CIRCLE (Center z₀, Radius r)</text>
  <text x="141" y="324" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">General: zz̄ + āz + az̄ + b = 0 (r=√(|a|²−b))</text>

  <rect x="267" y="274" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="380" y="291" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">|z − z₁| = |z − z₂|</text>
  <text x="380" y="307" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">⊥ BISECTOR of segment z₁z₂</text>
  <text x="380" y="324" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">Ratio |z−z₁| / |z−z₂| = k (≠1) ⇒ Apollonius Circle</text>

  <rect x="506" y="274" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="619" y="291" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">arg((z − z₁)/(z − z₂)) = α</text>
  <text x="619" y="307" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">CIRCULAR ARC (Major if α&lt;π/2)</text>
  <text x="619" y="324" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">α = ±π/2 ⇒ Circle on diam z₁z₂  |  0,π ⇒ Ray/Seg</text>

  <!-- Row 2 of 3 Locus Cards -->
  <rect x="28" y="346" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="141" y="363" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">|z − z₁| + |z − z₂| = 2a</text>
  <text x="141" y="379" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">ELLIPSE (if 2a &gt; |z₁−z₂|)</text>
  <text x="141" y="396" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">If 2a = |z₁−z₂| ⇒ Line Segment z₁z₂!</text>

  <rect x="267" y="346" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="380" y="363" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">| |z − z₁| − |z − z₂| | = 2a</text>
  <text x="380" y="379" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">HYPERBOLA (if 2a &lt; |z₁−z₂|)</text>
  <text x="380" y="396" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">If 2a = |z₁−z₂| ⇒ 2 Outer Rays (excluding seg)</text>

  <rect x="506" y="346" width="226" height="62" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="619" y="363" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">Min/Max of |z − z₂| on Circle</text>
  <text x="619" y="379" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">Given |z − z₁| = r:</text>
  <text x="619" y="396" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">Min = ||z₁−z₂| − r|  |  Max = |z₁−z₂| + r</text>
</svg>`
  },

  'math-pnc': {
    title: 'Permutations & Combinations Decision Tree (Arrangements, Beggar’s Method, Grouping & Derangements)',
    caption: 'Monochrome combinatorics flowchart branching from order-matters vs order-free into Gap/String methods, circular & identical-object Beggar’s formulas, equal-size grouping, and Derangements.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Permutations and Combinations Decision Tree" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-pnc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">PERMUTATIONS &amp; COMBINATIONS DECISION TREE (BEGGAR’S, GROUPING &amp; DERANGEMENTS)</text>

  <!-- Root Decision Box -->
  <rect x="234" y="32" width="292" height="34" rx="8" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.8"/>
  <text x="380" y="53" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">DOES ORDER / ARRANGEMENT MATTER?</text>

  <!-- Fork Arrows -->
  <path d="M300,66 L194,88" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-pnc)"/>
  <text x="218" y="77" font-size="8.4" font-weight="800" fill="currentColor">YES →</text>
  <path d="M460,66 L566,88" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-pnc)"/>
  <text x="514" y="77" font-size="8.4" font-weight="800" fill="currentColor">← NO</text>

  <!-- Left Branch: ARRANGEMENTS (PERMUTATIONS) -->
  <rect x="16" y="92" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="92" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">PERMUTATIONS: LINEAR, CIRCULAR &amp; DERANGEMENTS</text>

  <text x="26" y="133" font-size="8.4" font-weight="800" fill="currentColor">• Linear Distinct: ⁿPᵣ = n!/(n−r)!   |   Alike: n! / (p! q! r!)</text>
  <text x="26" y="150" font-size="8.3" font-weight="700" fill="currentColor">• Always Together → String Method (tie as 1 unit × internal!)</text>
  <text x="26" y="166" font-size="8.3" font-weight="700" fill="currentColor">• No Two Together → Gap Method (place others, pick ⁿ⁺¹Cᵣ gaps!)</text>
  <text x="26" y="183" font-size="8.3" font-weight="800" fill="currentColor">• Circular: (n−1)!  |  Necklace/Garland (flip): (n−1)! / 2</text>
  <text x="26" y="199" font-size="8.2" fill="currentColor">• Dictionary Rank: Σ (smaller chars to right) × (pos)! + 1</text>

  <rect x="26" y="210" width="336" height="62" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="226" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">DERANGEMENTS Dₙ (ZERO items in their own slot!)</text>
  <text x="194" y="244" text-anchor="middle" font-size="8.8" font-weight="700" fill="currentColor">Dₙ = n! [ 1 − 1/1! + 1/2! − 1/3! + … + (−1)ⁿ/n! ]</text>
  <text x="194" y="262" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">MEMORIZE:  D₁=0,  D₂=1,  D₃=2,  D₄=9,  D₅=44,  D₆=265</text>

  <!-- Right Branch: COMBINATIONS & BEGGAR'S METHOD -->
  <rect x="388" y="92" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="92" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="108" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">COMBINATIONS &amp; BEGGAR’S METHOD (STARS &amp; BARS)</text>

  <text x="398" y="133" font-size="8.4" font-weight="800" fill="currentColor">• Selection: ⁿCᵣ = n!/[r!(n−r)!]  |  ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ</text>
  <text x="398" y="150" font-size="8.2" font-weight="700" fill="currentColor">• ≥ 1 from p alike, q alike, r distinct: (p+1)(q+1)2ʳ − 1</text>

  <rect x="398" y="160" width="336" height="112" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="566" y="177" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">BEGGAR’S METHOD: n IDENTICAL → r DISTINCT BOXES</text>
  <text x="566" y="191" text-anchor="middle" font-size="8" fill="currentColor" fill-opacity="0.82">(Integral solutions of x₁ + x₂ + … + xᵣ = n)</text>
  <line x1="408" y1="198" x2="724" y2="198" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="410" y="214" font-size="8.6" font-weight="800" fill="currentColor">• Non-negative (xᵢ ≥ 0, empty OK):  C(n + r − 1, r − 1)</text>
  <text x="410" y="232" font-size="8.6" font-weight="800" fill="currentColor">• Positive (xᵢ ≥ 1, ≥1 each):      C(n − 1, r − 1)</text>
  <text x="410" y="249" font-size="8.1" font-weight="700" fill="currentColor">• Lower bound xᵢ ≥ kᵢ: Shift yᵢ = xᵢ − kᵢ, solve Σyᵢ = n − Σkᵢ!</text>
  <text x="410" y="264" font-size="8" fill="currentColor">• Inequality Σxᵢ ≤ n: Add dummy slack xᵣ₊₁ ≥ 0 ⇒ C(n+r, r)!</text>

  <!-- Bottom Row: 3 High-ROI Cards -->
  <!-- Card 1: Grouping & Distribution -->
  <rect x="16" y="294" width="236" height="124" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="294" width="236" height="23" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="134" y="309" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">GROUPING vs DISTRIBUTION</text>
  <text x="26" y="332" font-size="8.2" font-weight="800" fill="currentColor">• Unequal sizes (m, n, p distinct):</text>
  <text x="26" y="346" font-size="8.2" font-weight="700" fill="currentColor">  Groups = (m+n+p)! / (m! n! p!)</text>
  <text x="26" y="363" font-size="8.2" font-weight="800" fill="currentColor">• k EQUAL groups of size m:</text>
  <text x="26" y="377" font-size="8.2" font-weight="700" fill="currentColor">  Groups = (km)! / [ (m!)ᵏ · k! ]</text>
  <text x="26" y="394" font-size="8" fill="currentColor">• Distribute to k DISTINCT people?</text>
  <text x="26" y="408" font-size="8" font-weight="800" fill="currentColor">  Multiply Groups × k! (k! cancels!)</text>

  <!-- Card 2: Divisors & Prime Exponents -->
  <rect x="262" y="294" width="236" height="124" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="262" y="294" width="236" height="23" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="309" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">DIVISORS &amp; LEGENDRE’S RULE</text>
  <text x="272" y="332" font-size="8.2" font-weight="800" fill="currentColor">• N = p₁ᵃ · p₂ᵇ · p₃ᶜ:</text>
  <text x="272" y="347" font-size="8.1" font-weight="700" fill="currentColor">  Total divisors = (a+1)(b+1)(c+1)</text>
  <text x="272" y="362" font-size="8.1" fill="currentColor">  Sum = ∏ (pᵢ^(aᵢ+1) − 1) / (pᵢ − 1)</text>
  <text x="272" y="377" font-size="8.1" fill="currentColor">  Prod of all divisors = N^(Total/2)</text>
  <text x="272" y="394" font-size="8.2" font-weight="800" fill="currentColor">• Exponent of prime p in n!:</text>
  <text x="272" y="408" font-size="8.1" font-weight="700" fill="currentColor">  E_p(n!) = ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + …</text>

  <!-- Card 3: Geometry & Grid Counting -->
  <rect x="508" y="294" width="236" height="124" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="508" y="294" width="236" height="23" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="626" y="309" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">GEOMETRY &amp; GRID SHORTCUTS</text>
  <text x="518" y="332" font-size="8.2" font-weight="800" fill="currentColor">• Diagonals of n-gon: n(n − 3) / 2</text>
  <text x="518" y="347" font-size="8.1" font-weight="700" fill="currentColor">• Lines (m collinear): ⁿC₂ − ᵐC₂ + 1</text>
  <text x="518" y="362" font-size="8.1" font-weight="700" fill="currentColor">• Triangles (m col.): ⁿC₃ − ᵐC₃</text>
  <text x="518" y="378" font-size="8.1" fill="currentColor">• Rectangles on m×n grid: ᵐ⁺¹C₂ · ⁿ⁺¹C₂</text>
  <text x="518" y="394" font-size="8.2" font-weight="800" fill="currentColor">• Shortest grid paths (0,0)→(m,n):</text>
  <text x="518" y="408" font-size="8.2" font-weight="700" fill="currentColor">  (m + n)! / (m! n!)</text>
</svg>`
  },

  'math-binomial': {
    title: 'Binomial Theorem Hub ($T_{r+1}$, Middle Term, Multinomial, Remainders & Series)',
    caption: 'Complete monochrome Binomial reference uniting the general term $T_{r+1}$, numerically greatest term (NGT), multinomial & negative-index expansions, mod-$d$ remainder tricks, and Vandermonde/calculus series sums.',
    svg: `<svg viewBox="0 0 760 424" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Binomial Theorem Hub General Term Multinomial Remainder Tricks and Series" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-bin" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">BINOMIAL THEOREM HUB: Tᵣ₊₁, MIDDLE / NGT, MULTINOMIAL, REMAINDERS &amp; SERIES</text>

  <!-- Top Spine: Core Expansion & General Term -->
  <rect x="16" y="34" width="728" height="62" rx="9" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.6"/>
  <text x="176" y="57" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">(x + y)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ xⁿ⁻ʳ yʳ</text>
  <text x="176" y="76" text-anchor="middle" font-size="8.2" fill="currentColor">Total terms = n + 1   |   Sum of coeffs: put x = y = 1</text>

  <rect x="334" y="43" width="174" height="44" rx="7" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.5"/>
  <text x="421" y="61" text-anchor="middle" font-size="10.4" font-weight="800" fill="currentColor">Tᵣ₊₁ = ⁿCᵣ xⁿ⁻ʳ yʳ</text>
  <text x="421" y="77" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">General Term (#1 Entry Point)</text>

  <text x="524" y="57" font-size="8.2" font-weight="700" fill="currentColor">• k-th from end = (n−k+2)-th from start</text>
  <text x="524" y="73" font-size="8.2" font-weight="700" fill="currentColor">• Rational terms: BOTH exponents ∈ ℤ</text>
  <text x="524" y="88" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Term indep. of x: solve power(x) = 0 for r</text>

  <!-- Middle Row: 3 Cards -->
  <!-- Card 1: Middle Term & NGT -->
  <rect x="16" y="108" width="234" height="156" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="108" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="133" y="124" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">MIDDLE TERM &amp; NGT</text>
  <text x="26" y="147" font-size="8.3" font-weight="800" fill="currentColor">• n EVEN: 1 middle → T_(n/2 + 1)</text>
  <text x="26" y="162" font-size="8.3" font-weight="800" fill="currentColor">• n ODD: 2 middle → T_((n+1)/2), T_((n+3)/2)</text>
  <text x="26" y="177" font-size="8.1" fill="currentColor">• Max ⁿCᵣ occurs at r = ⌊n/2⌋</text>
  <line x1="26" y1="185" x2="240" y2="185" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="26" y="200" font-size="8.4" font-weight="800" fill="currentColor">Numerically Greatest Term in (1+x)ⁿ:</text>
  <text x="133" y="217" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">m = (n + 1)|x| / (1 + |x|)</text>
  <text x="26" y="234" font-size="8" font-weight="700" fill="currentColor">• m ∉ ℤ ⇒ Single NGT = T_(⌊m⌋ + 1)</text>
  <text x="26" y="249" font-size="8" font-weight="700" fill="currentColor">• m ∈ ℤ ⇒ TWO equal NGT: Tₘ = Tₘ₊₁</text>

  <!-- Card 2: Multinomial & Any Index -->
  <rect x="263" y="108" width="234" height="156" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="263" y="108" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="124" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">MULTINOMIAL &amp; ANY INDEX</text>
  <text x="273" y="147" font-size="8.3" font-weight="800" fill="currentColor">• (x₁ + x₂ + … + xₖ)ⁿ:</text>
  <text x="273" y="162" font-size="8.2" font-weight="700" fill="currentColor">  Terms = C(n + k − 1, k − 1)</text>
  <text x="273" y="177" font-size="8.1" font-weight="700" fill="currentColor">  Gen: [n!/(r₁!⋯rₖ!)] x₁^r₁⋯xₖ^rₖ (Σrᵢ=n)</text>
  <line x1="273" y1="185" x2="487" y2="185" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="273" y="200" font-size="8.4" font-weight="800" fill="currentColor">Negative / Fractional Index (|x| &lt; 1):</text>
  <text x="273" y="216" font-size="8.1" fill="currentColor">• (1+x)ⁿ = 1 + nx + n(n−1)x²/2! + …</text>
  <text x="273" y="233" font-size="8.4" font-weight="800" fill="currentColor">• Coeff of xʳ in (1 − x)⁻ⁿ:</text>
  <text x="380" y="249" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">C(n + r − 1, r)   (#1 JEE!)</text>

  <!-- Card 3: Remainders & Integral/Fractional -->
  <rect x="510" y="108" width="234" height="156" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="510" y="108" width="234" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="627" y="124" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">REMAINDER &amp; CONJUGATE TRICKS</text>
  <text x="520" y="147" font-size="8.3" font-weight="800" fill="currentColor">• Remainder of aⁿ ÷ d:</text>
  <text x="520" y="162" font-size="8.1" font-weight="700" fill="currentColor">  Group aᵏ = m·d ± 1 so all terms</text>
  <text x="520" y="175" font-size="8.1" fill="currentColor">  except (±1)ʲ vanish mod d!</text>
  <text x="520" y="191" font-size="8" fill="currentColor">  (Negative rem −r ⇒ add d: d − r!)</text>
  <line x1="520" y1="199" x2="734" y2="199" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="520" y="214" font-size="8.3" font-weight="800" fill="currentColor">• Integral + Fractional (I + f = (√a+b)ⁿ):</text>
  <text x="520" y="229" font-size="8" fill="currentColor">  Let f’ = (√a−b)ⁿ ∈ (0,1). Add/Sub so</text>
  <text x="520" y="243" font-size="8.1" font-weight="700" fill="currentColor">  I + f + f’ = Even Int ⇒ f + f’ = 1!</text>
  <text x="520" y="256" font-size="7.8" fill="currentColor" fill-opacity="0.8">  (Or I+f−f’ = Even ⇒ f = f’!)</text>

  <!-- Bottom Full Banner: Binomial Series Sums -->
  <rect x="16" y="276" width="728" height="134" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="276" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="292" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">HIGH-ROI BINOMIAL SERIES SUMS (CALCULUS, VANDERMONDE &amp; HOCKEY-STICK)</text>

  <!-- Left Series Column -->
  <rect x="28" y="308" width="340" height="92" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="38" y="325" font-size="8.5" font-weight="800" fill="currentColor">• Σ Cᵣ = 2ⁿ   |   Σ(even) Cᵣ = Σ(odd) Cᵣ = 2ⁿ⁻¹</text>
  <text x="38" y="343" font-size="8.5" font-weight="800" fill="currentColor">• Σ r · Cᵣ = n · 2ⁿ⁻¹     [Diff (1+x)ⁿ, put x=1]</text>
  <text x="38" y="361" font-size="8.5" font-weight="800" fill="currentColor">• Σ r² · Cᵣ = n(n+1) · 2ⁿ⁻²   [Diff twice!]</text>
  <text x="38" y="379" font-size="8.5" font-weight="800" fill="currentColor">• Σ Cᵣ / (r+1) = (2ⁿ⁺¹ − 1) / (n+1)   [Integrate!]</text>
  <text x="38" y="394" font-size="8" fill="currentColor" fill-opacity="0.82">• Use r · ⁿCᵣ = n · ⁿ⁻¹Cᵣ₋₁ to peel off linear factors fast!</text>

  <!-- Right Series Column -->
  <rect x="380" y="308" width="352" height="92" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.1"/>
  <text x="390" y="325" font-size="8.5" font-weight="800" fill="currentColor">• Vandermonde: Σ ᵐCᵣ · ⁿC_(k−r) = ᵐ⁺ⁿCₖ   [Coeff of xᵏ]</text>
  <text x="390" y="343" font-size="8.5" font-weight="800" fill="currentColor">• Sum of Squares: Σ (ⁿCᵣ)² = ²ⁿCₙ</text>
  <text x="390" y="361" font-size="8.3" font-weight="700" fill="currentColor">• Alt. Squares: Σ (−1)ʳ(ⁿCᵣ)² = 0 (n odd), (−1)^(n/2) ⁿC_(n/2)</text>
  <text x="390" y="379" font-size="8.5" font-weight="800" fill="currentColor">• Hockey-Stick: Σᵣ₌ₖⁿ ʳCₖ = ⁿ⁺¹C_(k+1)</text>
  <text x="390" y="394" font-size="8" fill="currentColor" fill-opacity="0.82">• Product Σ Cᵣ C_(r+k) = ²ⁿC_(n−k)  [Put Cᵣ = C_(n−r)!]</text>
</svg>`
  },

  'math-stats': {
    title: 'Statistics Blueprint (Mean/Median/Mode, Shift–Scale Invariance & Combined Variance)',
    caption: 'Strictly monochrome Statistics sheet covering central tendency, mean deviation minimization, $y_i = ax_i + b$ shift–scale rules, combined variance, wrong-entry correction, and AP variance shortcuts.',
    svg: `<svg viewBox="0 0 760 416" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Statistics Blueprint Mean Median Mode Variance Shift Scale and Combined Variance" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-stat" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">STATISTICS BLUEPRINT: MEAN / MEDIAN / MODE, SHIFT–SCALE &amp; COMBINED VARIANCE</text>

  <!-- Top Left: Central Tendency & Dispersion Core -->
  <rect x="16" y="34" width="356" height="180" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">CENTRAL TENDENCY &amp; DISPERSION FORMULAS</text>

  <text x="26" y="75" font-size="8.4" font-weight="800" fill="currentColor">• Mean: x̄ = (Σ fᵢ xᵢ) / N   |   Σ fᵢ (xᵢ − x̄) = 0 ALWAYS</text>
  <text x="26" y="92" font-size="8.2" font-weight="700" fill="currentColor">• Median (Grouped): L + [ (N/2 − cf) / f ] · h</text>
  <text x="26" y="108" font-size="8.2" font-weight="700" fill="currentColor">• Mode (Grouped):   L + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] · h</text>
  <text x="26" y="124" font-size="8.4" font-weight="800" fill="currentColor">• Empirical Bridge: Mode = 3 Median − 2 Mean</text>
  <line x1="26" y1="132" x2="362" y2="132" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="26" y="148" font-size="8.3" font-weight="800" fill="currentColor">• Mean Dev: MD(a) = (1/N) Σ |xᵢ − a|  [MIN at a = MEDIAN!]</text>
  <rect x="26" y="156" width="336" height="48" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="172" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">Variance:  σ² = (1/N) Σ xᵢ² − (x̄)²   |   SD = σ</text>
  <text x="194" y="187" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">Σ(xᵢ − a)² is MINIMIZED at a = x̄ (Mean)!  |  CV = (σ / x̄) × 100</text>
  <text x="194" y="199" text-anchor="middle" font-size="7.7" fill="currentColor" fill-opacity="0.8">RMS Identity: (1/N)Σ(xᵢ − a)² = σ² + (x̄ − a)²</text>

  <!-- Top Right: Shift & Scale Invariance Engine -->
  <rect x="388" y="34" width="356" height="180" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">SHIFT &amp; SCALE INVARIANCE ENGINE (yᵢ = a xᵢ + b)</text>

  <!-- Flow Boxes: x_i -> Transform -> y_i -->
  <rect x="402" y="68" width="94" height="32" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="449" y="88" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Data (xᵢ)</text>
  <line x1="498" y1="84" x2="554" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-stat)"/>
  <text x="526" y="77" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">a·xᵢ + b</text>
  <rect x="556" y="68" width="174" height="32" rx="6" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="643" y="88" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">Transformed (yᵢ)</text>

  <!-- 3 Transformation Rows -->
  <rect x="402" y="109" width="328" height="28" rx="5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1"/>
  <text x="412" y="127" font-size="8.4" font-weight="800" fill="currentColor">Mean / Median / Mode:</text>
  <text x="720" y="127" text-anchor="end" font-size="8.6" font-weight="800" fill="currentColor">ȳ = a · x̄ + b   (Both shift &amp; scale)</text>

  <rect x="402" y="143" width="328" height="28" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="412" y="161" font-size="8.4" font-weight="800" fill="currentColor">SD (σ) &amp; Mean Dev:</text>
  <text x="720" y="161" text-anchor="end" font-size="8.6" font-weight="800" fill="currentColor">σ_y = |a| · σ_x   (IGNORE +b!)</text>

  <rect x="402" y="177" width="328" height="28" rx="5" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="412" y="195" font-size="8.4" font-weight="800" fill="currentColor">Variance (σ²):</text>
  <text x="720" y="195" text-anchor="end" font-size="8.6" font-weight="800" fill="currentColor">σ_y² = a² · σ_x²   (IGNORE +b!)</text>

  <!-- Bottom Left: Combined Mean & Combined Variance -->
  <rect x="16" y="226" width="404" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="226" width="404" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="218" y="242" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">COMBINED MEAN &amp; COMBINED VARIANCE (#1 JEE FORMULA!)</text>

  <text x="28" y="268" font-size="8.8" font-weight="800" fill="currentColor">• Combined Mean:   x̄ = (n₁ x̄₁ + n₂ x̄₂) / (n₁ + n₂)</text>
  <rect x="28" y="278" width="380" height="50" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="218" y="297" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">σ² = [ n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²) ] / (n₁ + n₂)</text>
  <text x="218" y="317" text-anchor="middle" font-size="8.3" font-weight="700" fill="currentColor">where  d₁ = x̄₁ − x̄    and    d₂ = x̄₂ − x̄   (d₁, d₂ ≠ 0 if means differ!)</text>

  <text x="28" y="346" font-size="8.4" font-weight="800" fill="currentColor">• Direct 2-Group Shortcut (Skip computing d₁, d₂!):</text>
  <text x="28" y="364" font-size="8.6" font-weight="800" fill="currentColor">  σ² = (n₁σ₁² + n₂σ₂²)/(n₁+n₂)  +  [n₁n₂/(n₁+n₂)²] · (x̄₁ − x̄₂)²</text>
  <text x="28" y="384" font-size="8.1" fill="currentColor" fill-opacity="0.82">• Equal sizes (n₁ = n₂):  σ² = (σ₁² + σ₂²)/2 + (x̄₁ − x̄₂)² / 4  (10-sec solver!)</text>

  <!-- Bottom Right: Wrong-Entry Correction & AP Shortcuts -->
  <rect x="432" y="226" width="312" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="432" y="226" width="312" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="588" y="242" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">CORRECTION TRICK &amp; AP SHORTCUTS</text>

  <text x="442" y="266" font-size="8.3" font-weight="800" fill="currentColor">• Wrong-Observation Repair (Guaranteed JEE Q!):</text>
  <text x="442" y="281" font-size="8.1" font-weight="700" fill="currentColor">  Σx_new  = N·x̄_old − x_wrong + x_right</text>
  <text x="442" y="296" font-size="8.1" font-weight="700" fill="currentColor">  Σx²_new = N(σ²_old + x̄²_old) − x²_w + x²_r</text>
  <text x="442" y="310" font-size="7.9" fill="currentColor" fill-opacity="0.82">  Then recompute σ²_new = (Σx²_new)/N − (x̄_new)²!</text>
  <line x1="442" y1="319" x2="734" y2="319" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="442" y="335" font-size="8.4" font-weight="800" fill="currentColor">• First n Naturals (1, 2, …, n):</text>
  <text x="442" y="350" font-size="8.5" font-weight="800" fill="currentColor">  x̄ = (n+1)/2    |    σ² = (n² − 1) / 12</text>
  <text x="442" y="369" font-size="8.4" font-weight="800" fill="currentColor">• ANY n-Term AP (common diff d):</text>
  <text x="442" y="384" font-size="8.6" font-weight="800" fill="currentColor">  σ² = d² (n² − 1) / 12   (e.g. first n odds: d=2!)</text>
</svg>`
  },

  'math-trig': {
    title: 'Trigonometry & Inverse Trig Hub (Identities, General Solutions, Max/Min & Principal Branches)',
    caption: 'Complete monochrome Trigonometry & ITF map linking triple-angle/series shortcuts, bounded ranges, ASTC general solutions, principal value families, and $\\tan^{-1}x + \\tan^{-1}y$ branch shifts.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trigonometry and Inverse Trig Functions Hub" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-trig" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">TRIGONOMETRY &amp; INVERSE TRIG HUB: IDENTITIES, GENERAL SOLUTIONS &amp; ITF BRANCHES</text>

  <!-- Top Left: Identities, Series & Max/Min -->
  <rect x="16" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">HIGH-ROI IDENTITIES, SERIES &amp; MAX / MIN RANGE</text>

  <text x="26" y="75" font-size="8.3" font-weight="800" fill="currentColor">• Half-Angle (t = tan θ): sin2θ = 2t/(1+t²), cos2θ = (1−t²)/(1+t²)</text>
  <text x="26" y="92" font-size="8.3" font-weight="800" fill="currentColor">• 60° Triple-Product (#1 JEE):</text>
  <text x="26" y="106" font-size="8.2" font-weight="700" fill="currentColor">  sinθ sin(60°−θ) sin(60°+θ) = ¼ sin3θ  (cos: ¼ cos3θ; tan: tan3θ)</text>
  <text x="26" y="123" font-size="8.2" font-weight="700" fill="currentColor">• Doubling Product: cosθ cos2θ⋯cos(2ⁿ⁻¹θ) = sin(2ⁿθ) / (2ⁿ sinθ)</text>
  <text x="26" y="139" font-size="8.1" fill="currentColor">• AP Angle Sum: Σ sin(α+kβ) = [sin(nβ/2)/sin(β/2)] · sin(Avg Angle)</text>

  <rect x="26" y="148" width="336" height="66" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="164" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">MAXIMUM &amp; MINIMUM VALUE SHORTCUTS</text>
  <text x="36" y="180" font-size="8.4" font-weight="800" fill="currentColor">• a sinθ + b cosθ + c  ∈  [ c − √(a²+b²),  c + √(a²+b²) ]</text>
  <text x="36" y="195" font-size="8.1" font-weight="700" fill="currentColor">• a² tan²θ + b² cot²θ ≥ 2ab   |   a² sec²θ + b² csc²θ ≥ (a + b)²</text>
  <text x="36" y="208" font-size="7.9" fill="currentColor" fill-opacity="0.82">• sin²ⁿθ + cos²ⁿθ ≤ 1  (Min at θ = 45°: e.g. sin⁴+cos⁴ ∈ [½, 1])</text>

  <!-- Top Right: General Solutions & ASTC -->
  <rect x="388" y="34" width="356" height="190" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">GENERAL SOLUTIONS &amp; ASTC QUADRANT WHEEL</text>

  <!-- Mini ASTC Circle -->
  <circle cx="448" cy="118" r="36" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3"/>
  <line x1="406" y1="118" x2="490" y2="118" stroke="currentColor" stroke-width="1"/>
  <line x1="448" y1="76" x2="448" y2="160" stroke="currentColor" stroke-width="1"/>
  <text x="466" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">A</text>
  <text x="430" y="106" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">S</text>
  <text x="430" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">T</text>
  <text x="466" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">C</text>
  <text x="448" y="172" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">All | Sin | Tan | Cos</text>

  <!-- General Solutions List -->
  <text x="502" y="80" font-size="8.6" font-weight="800" fill="currentColor">• sin θ = sin α  ⇒  θ = nπ + (−1)ⁿ α</text>
  <text x="502" y="99" font-size="8.6" font-weight="800" fill="currentColor">• cos θ = cos α  ⇒  θ = 2nπ ± α</text>
  <text x="502" y="118" font-size="8.6" font-weight="800" fill="currentColor">• tan θ = tan α  ⇒  θ = nπ + α</text>
  <text x="502" y="137" font-size="8.5" font-weight="800" fill="currentColor">• sin²θ = sin²α  ⇒  θ = nπ ± α</text>
  <text x="502" y="153" font-size="7.9" fill="currentColor" fill-opacity="0.82">  (Same nπ ± α for cos² &amp; tan²!)</text>
  <text x="502" y="172" font-size="8" font-weight="700" fill="currentColor">• sin θ = 0 ⇒ nπ | cos θ = 0 ⇒ (2n+1)π/2</text>

  <rect x="400" y="182" width="332" height="32" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="566" y="196" text-anchor="middle" font-size="8.1" font-weight="800" fill="currentColor">ROOT LOSS / EXTRANEOUS TRAP: NEVER cancel sinθ/cosθ (check =0)!</text>
  <text x="566" y="208" text-anchor="middle" font-size="7.8" fill="currentColor">Always reject cosθ=0 if tan/sec appears, &amp; check squared roots back in original eq!</text>

  <!-- Bottom Full Banner: Inverse Trig Functions (ITF) -->
  <rect x="16" y="236" width="728" height="182" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="236" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="252" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">INVERSE TRIG FUNCTIONS (ITF): PRINCIPAL VALUE BRANCHES &amp; PIECEWISE IDENTITIES</text>

  <!-- Left ITF Box: Two Principal Families -->
  <rect x="26" y="268" width="336" height="140" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="283" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">TWO PRINCIPAL RANGE FAMILIES (MEMORIZE!)</text>
  <line x1="34" y1="289" x2="354" y2="289" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="34" y="305" font-size="8.3" font-weight="800" fill="currentColor">FAMILY 1: ODD  f(−x) = −f(x)   →   Range in [−π/2, π/2]</text>
  <text x="34" y="320" font-size="8.1" font-weight="700" fill="currentColor">• sin⁻¹x ∈ [−π/2, π/2]  |  tan⁻¹x ∈ (−π/2, π/2)</text>
  <text x="34" y="334" font-size="8.1" fill="currentColor">• csc⁻¹x ∈ [−π/2, π/2] − {0}   (Domain |x| ≥ 1)</text>
  <text x="34" y="353" font-size="8.3" font-weight="800" fill="currentColor">FAMILY 2: π-SHIFT  f(−x) = π − f(x)   →   Range in [0, π]</text>
  <text x="34" y="368" font-size="8.1" font-weight="700" fill="currentColor">• cos⁻¹x ∈ [0, π]  |  cot⁻¹x ∈ (0, π)  |  sec⁻¹x ∈ [0,π]−{π/2}</text>
  <text x="34" y="388" font-size="8.3" font-weight="800" fill="currentColor">• Complementary Pairs (= π/2):</text>
  <text x="34" y="401" font-size="8" font-weight="700" fill="currentColor">  sin⁻¹x+cos⁻¹x = tan⁻¹x+cot⁻¹x = sec⁻¹x+csc⁻¹x = π/2</text>

  <!-- Right ITF Box: tan-1(x) + tan-1(y) & Sawtooth -->
  <rect x="374" y="268" width="358" height="140" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="553" y="283" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">tan⁻¹x ± tan⁻¹y BRANCH SHIFT &amp; f⁻¹(f(x)) SAWTOOTH</text>
  <line x1="382" y1="289" x2="724" y2="289" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="384" y="305" font-size="8.4" font-weight="800" fill="currentColor">For x &gt; 0, y &gt; 0:   tan⁻¹x + tan⁻¹y =</text>
  <text x="394" y="321" font-size="8.3" font-weight="800" fill="currentColor">• xy &lt; 1  ⇒  tan⁻¹[(x+y)/(1−xy)]</text>
  <text x="394" y="336" font-size="8.3" font-weight="800" fill="currentColor">• xy &gt; 1  ⇒  π + tan⁻¹[(x+y)/(1−xy)]   (DON’T FORGET +π!)</text>
  <text x="394" y="350" font-size="8.1" font-weight="700" fill="currentColor">• xy = 1  ⇒  π/2   |   tan⁻¹x − tan⁻¹y = tan⁻¹[(x−y)/(1+xy)] (xy&gt;−1)</text>
  <line x1="382" y1="358" x2="724" y2="358" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="384" y="373" font-size="8.3" font-weight="800" fill="currentColor">• Sawtooth f⁻¹(f(x)): Bring angle into PRINCIPAL RANGE!</text>
  <text x="384" y="388" font-size="8" fill="currentColor">  e.g. sin⁻¹(sin 5) = 5 − 2π  (since 5 ∈ [3π/2, 5π/2], NOT 5!)</text>
  <text x="384" y="401" font-size="8" font-weight="700" fill="currentColor">• tan⁻¹(1/x) = cot⁻¹x (x&gt;0)  vs  −π + cot⁻¹x (x&lt;0)!</text>
</svg>`
  },

  'math-lines': {
    title: 'Straight Lines Hub (Forms, Image/Foot, Angle Bisectors, Family $L_1+\\lambda L_2=0$ & Pair of Lines)',
    caption: 'Visual monochrome Coordinate Geometry hub covering reflection foot/image formulas, Euler line centres, acute/obtuse angle bisectors, concurrent line families, and homogenization.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Straight Lines Hub Forms Image Foot Angle Bisectors Family and Pair of Lines" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-line" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">STRAIGHT LINES HUB: FORMS, FOOT / IMAGE, ANGLE BISECTORS, FAMILY &amp; PAIR OF LINES</text>

  <!-- Top Left: Forms, Distance & Foot/Image Reflection -->
  <rect x="16" y="34" width="356" height="192" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">LINE FORMS, DISTANCE &amp; FOOT / MIRROR IMAGE</text>

  <!-- Mini Reflection Diagram -->
  <line x1="30" y1="128" x2="152" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <text x="148" y="92" font-size="7.6" font-weight="700" fill="currentColor">ax+by+c=0</text>
  <!-- Point P, Foot M, Image Q -->
  <line x1="76" y1="74" x2="98" y2="150" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="76" cy="74" r="2.6" fill="currentColor"/>
  <text x="84" y="75" font-size="8" font-weight="800" fill="currentColor">P(x₁,y₁)</text>
  <circle cx="87" cy="112" r="2.3" fill="currentColor"/>
  <text x="95" y="121" font-size="7.6" font-weight="700" fill="currentColor">M (Foot)</text>
  <circle cx="98" cy="150" r="2.6" fill="currentColor"/>
  <text x="106" y="153" font-size="8" font-weight="800" fill="currentColor">Q (Image)</text>
  <text x="34" y="148" font-size="7.6" font-weight="700" fill="currentColor">PM = MQ = d</text>

  <!-- Line Forms beside sketch -->
  <text x="184" y="77" font-size="8.3" font-weight="800" fill="currentColor">• Slope: y − y₁ = m(x − x₁)</text>
  <text x="184" y="93" font-size="8.2" fill="currentColor">• Intercept: x/a + y/b = 1</text>
  <text x="184" y="109" font-size="8.2" fill="currentColor">• Normal: x cosα + y sinα = p</text>
  <text x="184" y="125" font-size="8.2" font-weight="800" fill="currentColor">• Parametric (Signed dist r!):</text>
  <text x="184" y="139" font-size="8.1" font-weight="700" fill="currentColor">  (x−x₁)/cosθ = (y−y₁)/sinθ = r</text>
  <text x="184" y="155" font-size="8.1" fill="currentColor">• ∥ Dist: |c₁−c₂| / √(a²+b²)</text>

  <!-- Universal Foot/Image Box -->
  <rect x="26" y="166" width="336" height="50" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="194" y="182" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">(x − x₁)/a = (y − y₁)/b = −k · (ax₁ + by₁ + c) / (a² + b²)</text>
  <text x="194" y="197" text-anchor="middle" font-size="8.3" font-weight="800" fill="currentColor">k = 1 ⇒ Foot M    |    k = 2 ⇒ Mirror Image Q</text>
  <text x="194" y="210" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">⊥ Dist d = |ax₁+by₁+c|/√(a²+b²)  |  Angle: tanθ = |(m₁−m₂)/(1+m₁m₂)|</text>

  <!-- Top Right: Triangle Centres & Family of Lines -->
  <rect x="388" y="34" width="356" height="192" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">TRIANGLE CENTRES (EULER LINE) &amp; FAMILY L₁ + λL₂ = 0</text>

  <!-- Euler Line visual -->
  <line x1="426" y1="84" x2="706" y2="84" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="446" cy="84" r="3.4" fill="currentColor"/>
  <circle cx="606" cy="84" r="3.4" fill="currentColor"/>
  <circle cx="686" cy="84" r="3.4" fill="currentColor"/>
  <text x="446" y="75" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">H (Ortho)</text>
  <text x="606" y="75" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">G (Centroid)</text>
  <text x="686" y="75" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor">O (Circum)</text>
  <text x="526" y="97" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">2</text>
  <text x="646" y="97" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">1</text>
  <text x="566" y="109" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.82">Euler Line Ratio: HG : GO = 2 : 1  (⇒ H = 3G − 2O!)</text>

  <text x="398" y="128" font-size="8.2" font-weight="700" fill="currentColor">• G = (A+B+C)/3  |  Incentre I = (aA+bB+cC)/(a+b+c)</text>
  <text x="398" y="143" font-size="8.2" font-weight="700" fill="currentColor">• Right △: H = 90° vertex, O = midpt of hypotenuse!</text>
  <line x1="398" y1="151" x2="734" y2="151" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="398" y="167" font-size="8.5" font-weight="800" fill="currentColor">• Family of Concurrent Lines:  L₁ + λ L₂ = 0</text>
  <text x="398" y="182" font-size="8.1" font-weight="700" fill="currentColor">  Always passes through intersection of L₁=0 &amp; L₂=0!</text>
  <text x="398" y="197" font-size="8.1" fill="currentColor">  Shortcut: If ax + by + c = 0 &amp; pa + qb + rc = 0 ⇒</text>
  <text x="398" y="211" font-size="8.2" font-weight="800" fill="currentColor">  Passes through FIXED POINT (p/r, q/r)!</text>

  <!-- Bottom Left: Angle Bisectors -->
  <rect x="16" y="238" width="356" height="180" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="238" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="254" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">ANGLE BISECTORS: ORIGIN, ACUTE vs OBTUSE RULE</text>

  <text x="26" y="278" font-size="8.5" font-weight="800" fill="currentColor">Step 1: Rewrite BOTH lines with c₁ &gt; 0 and c₂ &gt; 0 FIRST!</text>
  <rect x="26" y="286" width="336" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.1"/>
  <text x="194" y="305" text-anchor="middle" font-size="8.9" font-weight="800" fill="currentColor">(a₁x + b₁y + c₁)/√(a₁²+b₁²)  =  ± (a₂x + b₂y + c₂)/√(a₂²+b₂²)</text>

  <text x="26" y="333" font-size="8.4" font-weight="800" fill="currentColor">Step 2: Origin Bisector = ‘+’ sign  (Non-origin = ‘−’ sign)</text>
  <text x="26" y="351" font-size="8.4" font-weight="800" fill="currentColor">Step 3: Check sign of  S = a₁a₂ + b₁b₂:</text>
  <rect x="26" y="359" width="162" height="48" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="107" y="375" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">If a₁a₂ + b₁b₂ &gt; 0:</text>
  <text x="107" y="391" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">‘+’ → OBTUSE  |  ‘−’ → ACUTE</text>
  <text x="107" y="402" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.78">(Origin lies in obtuse angle)</text>

  <rect x="200" y="359" width="162" height="48" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="281" y="375" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">If a₁a₂ + b₁b₂ &lt; 0:</text>
  <text x="281" y="391" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">‘+’ → ACUTE  |  ‘−’ → OBTUSE</text>
  <text x="281" y="402" text-anchor="middle" font-size="7.5" fill="currentColor" fill-opacity="0.78">(Origin lies in acute angle)</text>

  <!-- Bottom Right: Pair of Straight Lines & Homogenization -->
  <rect x="388" y="238" width="356" height="180" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="238" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="254" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">PAIR OF STRAIGHT LINES &amp; HOMOGENIZATION</text>

  <text x="398" y="278" font-size="8.5" font-weight="800" fill="currentColor">• Homogeneous Pair (thru Origin):  ax² + 2hxy + by² = 0</text>
  <text x="398" y="294" font-size="8.2" font-weight="700" fill="currentColor">  m₁ + m₂ = −2h/b   |   m₁ m₂ = a/b   |   tanθ = 2√(h²−ab) / |a+b|</text>
  <text x="398" y="310" font-size="8.3" font-weight="800" fill="currentColor">  ⊥ Lines ⇔ a + b = 0    |    Coincident ⇔ h² = ab</text>
  <text x="398" y="326" font-size="8.2" font-weight="700" fill="currentColor">  Combined Angle Bisectors: (x² − y²)/(a − b) = xy / h</text>
  <line x1="398" y1="334" x2="734" y2="334" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="398" y="349" font-size="8.2" fill="currentColor">• General 2nd degree = Pair of lines ⇔ Δ = abc+2fgh−af²−bg²−ch² = 0</text>
  <rect x="398" y="358" width="336" height="49" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="373" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">HOMOGENIZATION (Lines from O to Conic ∩ Line lx+my=n):</text>
  <text x="566" y="388" text-anchor="middle" font-size="8.1" font-weight="700" fill="currentColor">Replace 1 → (lx+my)/n in linear terms &amp; [(lx+my)/n]² in const!</text>
  <text x="566" y="401" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">Then apply a’ + b’ = 0 if chord subtends 90° at the origin!</text>
</svg>`
  },

  'math-lcd': {
    title: 'Limits ($1^\\infty$, L’Hôpital, Taylor), Continuity & Differentiability Flowchart',
    caption: 'Complete monochrome calculus decision flowchart mapping all 7 indeterminate forms, Taylor series expansions, 3 visual discontinuity types, and corner/product differentiability traps.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Limits Continuity and Differentiability Flowchart" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-lcd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">LIMITS (1^∞, L’HÔPITAL, TAYLOR), CONTINUITY &amp; DIFFERENTIABILITY FLOWCHART</text>

  <!-- TOP PANEL: LIMITS DECISION FLOWCHART -->
  <rect x="16" y="34" width="728" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">INDETERMINATE FORMS DECISION FLOWCHART (PLUG x → a FIRST!)</text>

  <!-- Left Input Box -->
  <rect x="26" y="100" width="96" height="62" rx="8" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.6"/>
  <text x="74" y="122" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">lim f(x)</text>
  <text x="74" y="136" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">x → a</text>
  <text x="74" y="151" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">Check Form</text>

  <!-- 3 Arrows from Input to 3 Limit Cards -->
  <path d="M122,114 L152,96" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-lcd)"/>
  <line x1="122" y1="131" x2="152" y2="131" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-lcd)"/>
  <path d="M122,148 L152,188" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#rm2-arr-lcd)"/>

  <!-- Branch 1: 0/0 or inf/inf (Big Box Top-Right) -->
  <rect x="156" y="66" width="320" height="92" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.2"/>
  <text x="316" y="81" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">0/0  or  ∞/∞   ⇒   SERIES EXPANSION &gt; L’HÔPITAL!</text>
  <text x="164" y="96" font-size="8" font-weight="700" fill="currentColor">• sin x = x − x³/6 + …   |   cos x = 1 − x²/2 + x⁴/24</text>
  <text x="164" y="110" font-size="8" font-weight="700" fill="currentColor">• tan x = x + x³/3 + …   |   eˣ = 1 + x + x²/2 + x³/6</text>
  <text x="164" y="124" font-size="8" font-weight="700" fill="currentColor">• ln(1+x) = x − x²/2 + x³/3  |  (1−cos x)/x² → ½</text>
  <text x="164" y="139" font-size="7.9" fill="currentColor">• Std (→1): sinx/x, tanx/x, (eˣ−1)/x, ln(1+x)/x, (aˣ−1)/(x ln a)</text>
  <text x="164" y="152" font-size="7.8" font-weight="800" fill="currentColor">• L’Hôpital: Diff N &amp; D separately — RE-VERIFY 0/0 each time!</text>

  <!-- Branch 2: 1^inf (#1 JEE!) -->
  <rect x="486" y="66" width="248" height="92" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.5"/>
  <text x="610" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">1^∞ FORM (#1 JEE FAVORITE!)</text>
  <text x="610" y="102" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">lim [ f(x) ]^g(x)</text>
  <text x="610" y="121" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">= exp[ lim g(x) · (f(x) − 1) ]</text>
  <text x="610" y="139" text-anchor="middle" font-size="7.9" font-weight="700" fill="currentColor">Classic: lim(1 + k/x)ˣ = eᵏ</text>
  <text x="610" y="152" text-anchor="middle" font-size="7.7" fill="currentColor" fill-opacity="0.82">Trap: Exact 1^∞ = 1; only →1 gives e^L!</text>

  <!-- Branch 3: 0^0, inf^0, inf-inf, Sandwich -->
  <rect x="156" y="166" width="578" height="54" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
  <text x="166" y="182" font-size="8.2" font-weight="800" fill="currentColor">• 0⁰ / ∞⁰: Write f(x)^g(x) = exp[ g(x) ln f(x) ] → convert to 0/0 or ∞/∞!</text>
  <text x="166" y="197" font-size="8.2" font-weight="700" fill="currentColor">• ∞ − ∞: Rationalize conjugates or pull highest power out  |  0 × ∞: Rewrite as f / (1/g)</text>
  <text x="166" y="212" font-size="8.1" font-weight="800" fill="currentColor">• Sandwich Theorem (GIF [x] sums &amp; sin(1/x)): If g(x) ≤ f(x) ≤ h(x) &amp; lim g = lim h = L ⇒ lim f = L!</text>

  <!-- BOTTOM LEFT: CONTINUITY & DISCONTINUITY TYPES -->
  <rect x="16" y="242" width="356" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="258" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">CONTINUITY (LHL = RHL = f(a)) &amp; DISCONTINUITIES</text>

  <!-- 3 Mini Visual Discontinuity Sketches -->
  <!-- Sketch 1: Removable -->
  <rect x="26" y="274" width="106" height="72" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1"/>
  <path d="M36,316 Q60,296 76,304" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M82,304 Q100,308 122,292" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="79" cy="304" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="79" cy="288" r="2.4" fill="currentColor"/>
  <text x="79" y="331" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">REMOVABLE</text>
  <text x="79" y="342" text-anchor="middle" font-size="7.2" fill="currentColor">LHL = RHL ≠ f(a)</text>

  <!-- Sketch 2: Jump -->
  <rect x="141" y="274" width="106" height="72" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1"/>
  <line x1="151" y1="316" x2="192" y2="316" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="194" cy="316" r="2.8" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <line x1="194" y1="292" x2="236" y2="292" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="194" cy="292" r="2.6" fill="currentColor"/>
  <text x="194" y="331" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">JUMP (1st Kind)</text>
  <text x="194" y="342" text-anchor="middle" font-size="7.2" fill="currentColor">LHL ≠ RHL ([x], sgn)</text>

  <!-- Sketch 3: Infinite / Oscillatory -->
  <rect x="256" y="274" width="106" height="72" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1"/>
  <line x1="309" y1="280" x2="309" y2="322" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2"/>
  <path d="M266,318 Q304,316 306,284" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <path d="M312,320 Q316,288 352,286" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="309" y="331" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">INFINITE / OSC.</text>
  <text x="309" y="342" text-anchor="middle" font-size="7.2" fill="currentColor">1/x, sin(1/x)</text>

  <text x="26" y="365" font-size="8.2" font-weight="800" fill="currentColor">• IVT: Cont. on [a,b] &amp; f(a)·f(b) &lt; 0 ⇒ ≥1 root in (a,b)</text>
  <text x="26" y="381" font-size="8.1" font-weight="700" fill="currentColor">• Check continuity ONLY at branch points, [x]∈ℤ, denom=0!</text>
  <text x="26" y="397" font-size="8" fill="currentColor" fill-opacity="0.82">• Sum/Prod of 2 discont. fns CAN be continuous (check directly!)</text>

  <!-- BOTTOM RIGHT: DIFFERENTIABILITY & TRAPS -->
  <rect x="388" y="242" width="356" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="242" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="258" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">DIFFERENTIABILITY (LHD = RHD) &amp; CORNER TRAPS</text>

  <text x="398" y="281" font-size="8.5" font-weight="800" fill="currentColor">• Hierarchy: Differentiable ⇒ Continuous  (Converse FALSE!)</text>
  <text x="398" y="298" font-size="8.2" font-weight="700" fill="currentColor">• Fails at: Discontinuity, Sharp Corner (|x|), Vertical Tangent (x^(1/3))</text>
  <rect x="398" y="307" width="336" height="52" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="323" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">MODULUS &amp; PRODUCT RULE JEE SHORTCUTS:</text>
  <text x="408" y="338" font-size="8.1" font-weight="700" fill="currentColor">• |g(x)| is non-diff at SIMPLE roots of g(x)=0 (diff if g’(a)=0!)</text>
  <text x="408" y="352" font-size="8.1" font-weight="800" fill="currentColor">• f(x)·|x−a| IS diff at x=a iff f(a) = 0!  (e.g. x|x| is diff at 0!)</text>

  <text x="398" y="376" font-size="8.2" font-weight="700" fill="currentColor">• Min/Max of curves: Non-diff at transversal crossing points!</text>
  <text x="398" y="392" font-size="8.2" font-weight="800" fill="currentColor">• Functional Eq f(x+y)=…: Diff partially wrt y, put y=0 → f’(x)!</text>
  <text x="398" y="407" font-size="7.9" fill="currentColor" fill-opacity="0.82">• Shortcut f’(a⁻)=f’(a⁺) works ONLY AFTER verifying Continuity first!</text>
</svg>`
  },

  'math-aod': {
    title: 'Applications of Derivatives Hub (Tangents/Normals, Monotonicity, Maxima–Minima & MVT)',
    caption: 'Visual monochrome AOD master map featuring a labeled critical/inflection curve, tangent & common-normal geometry, cubic root conditions, and Rolle’s & Lagrange’s MVT secant–tangent diagram.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Applications of Derivatives Hub Tangents Monotonicity Maxima Minima and MVT" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-aod" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">APPLICATIONS OF DERIVATIVES: MONOTONICITY, MAXIMA–MINIMA, TANGENTS &amp; MVT</text>

  <!-- Top Left: Monotonicity & Maxima-Minima Curve -->
  <rect x="16" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">MONOTONICITY, CRITICAL POINTS &amp; MAXIMA–MINIMA</text>

  <!-- Smooth Cubic Curve with Max, Inflection, Min -->
  <path d="M36,136 C60,72 92,72 118,108 C144,144 176,144 202,80" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Local Max dot & horiz tangent -->
  <line x1="60" y1="84" x2="94" y2="84" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="77" cy="84" r="3" fill="currentColor"/>
  <text x="77" y="75" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">MAX (f’’&lt;0)</text>
  <!-- Inflection point -->
  <circle cx="118" cy="108" r="2.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="122" y="102" font-size="7.3" font-weight="700" fill="currentColor">Inflect (f’’=0)</text>
  <!-- Local Min dot & horiz tangent -->
  <line x1="142" y1="132" x2="178" y2="132" stroke="currentColor" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="160" cy="132" r="3" fill="currentColor"/>
  <text x="160" y="145" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor">MIN (f’’&gt;0)</text>

  <!-- Sign bullets beside curve -->
  <text x="214" y="80" font-size="8.2" font-weight="800" fill="currentColor">• Strictly Inc: f’(x) ≥ 0</text>
  <text x="214" y="93" font-size="7.7" fill="currentColor">  (f’=0 only at isolated pts)</text>
  <text x="214" y="109" font-size="8.2" font-weight="800" fill="currentColor">• Critical Pts:</text>
  <text x="214" y="122" font-size="7.9" font-weight="700" fill="currentColor">  f’(x)=0 OR f’(x) DNE!</text>
  <text x="214" y="138" font-size="8" font-weight="700" fill="currentColor">• 1st Deriv Sign Flip:</text>
  <text x="214" y="150" font-size="7.8" fill="currentColor">  +→− Max  |  −→+ Min</text>

  <rect x="26" y="160" width="336" height="60" rx="6" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.1"/>
  <text x="36" y="175" font-size="8.3" font-weight="800" fill="currentColor">• Global Extrema on [a,b]: Test Critical Pts + Endpoints a, b!</text>
  <text x="36" y="191" font-size="8.3" font-weight="800" fill="currentColor">• Cubic f(x)=0 has 3 distinct real roots ⇔ f(x_max)·f(x_min) &lt; 0</text>
  <text x="36" y="207" font-size="8" fill="currentColor" fill-opacity="0.82">• Inequality Proof Trick: Define h(x)=LHS−RHS, check sign of h’(x)!</text>

  <!-- Top Right: Tangents, Normals & Common Normal -->
  <rect x="388" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">TANGENTS, NORMALS, SHORTEST DISTANCE &amp; RATES</text>

  <text x="398" y="76" font-size="8.4" font-weight="800" fill="currentColor">• Tangent: y − y₁ = m(x − x₁)   [m = dy/dx at (x₁, y₁)]</text>
  <text x="398" y="93" font-size="8.4" font-weight="800" fill="currentColor">• Normal:  y − y₁ = (−1/m)(x − x₁)</text>
  <text x="398" y="110" font-size="8.2" font-weight="700" fill="currentColor">• Horiz Tangent: dy/dx = 0   |   Vert Tangent: dx/dy = 0</text>
  <text x="398" y="127" font-size="8.3" font-weight="800" fill="currentColor">• Angle Between Curves: tanθ = |(m₁ − m₂)/(1 + m₁m₂)|</text>
  <text x="398" y="142" font-size="8.1" font-weight="700" fill="currentColor">  Orthogonal ⇔ m₁ m₂ = −1   |   Touch ⇔ m₁ = m₂ (same pt)</text>

  <rect x="398" y="152" width="336" height="68" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="168" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">SHORTEST DISTANCE BETWEEN TWO CURVES (#1 JEE!)</text>
  <text x="566" y="183" text-anchor="middle" font-size="8.2" font-weight="700" fill="currentColor">ALWAYS occurs strictly along their COMMON NORMAL!</text>
  <text x="566" y="198" text-anchor="middle" font-size="8" fill="currentColor">(Curve + Line? Find point on curve where tangent slope = line slope!)</text>
  <text x="566" y="212" text-anchor="middle" font-size="7.9" fill="currentColor" fill-opacity="0.82">Rates &amp; Approx: dy/dt = (dy/dx)(dx/dt)  |  f(x+Δx) ≈ f(x) + f’(x)Δx</text>

  <!-- Bottom Full Banner: Rolle's & Lagrange's MVT -->
  <rect x="16" y="242" width="728" height="176" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">MEAN VALUE THEOREMS: ROLLE’S THEOREM &amp; LAGRANGE’S MVT (LMVT)</text>

  <!-- Left Visual: Secant || Tangent Diagram -->
  <rect x="26" y="274" width="212" height="134" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1"/>
  <!-- Axes -->
  <line x1="40" y1="380" x2="226" y2="380" stroke="currentColor" stroke-width="1"/>
  <line x1="46" y1="386" x2="46" y2="286" stroke="currentColor" stroke-width="1"/>
  <!-- Curve from A to B -->
  <path d="M62,356 Q128,280 202,320" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- Secant AB -->
  <line x1="62" y1="356" x2="202" y2="320" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="62" cy="356" r="2.6" fill="currentColor"/>
  <circle cx="202" cy="320" r="2.6" fill="currentColor"/>
  <!-- Parallel tangent at c -->
  <line x1="88" y1="316" x2="178" y2="293" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="133" cy="304" r="3" fill="currentColor"/>
  <line x1="133" y1="304" x2="133" y2="380" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2"/>
  <text x="62" y="392" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">a</text>
  <text x="133" y="392" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">c</text>
  <text x="202" y="392" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">b</text>
  <text x="133" y="294" text-anchor="middle" font-size="7.8" font-weight="800" fill="currentColor">Tangent ∥ Chord AB</text>

  <!-- Middle Card: Rolle's Theorem -->
  <rect x="250" y="274" width="236" height="134" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="368" y="290" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">ROLLE’S THEOREM</text>
  <line x1="258" y1="296" x2="478" y2="296" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="258" y="311" font-size="8.1" font-weight="700" fill="currentColor">1. Cont. on [a, b]   2. Diff. on (a, b)</text>
  <text x="258" y="325" font-size="8.1" font-weight="700" fill="currentColor">3. f(a) = f(b)</text>
  <text x="368" y="344" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">⇒ ∃ c ∈ (a, b) with f’(c) = 0</text>
  <text x="258" y="362" font-size="8" font-weight="800" fill="currentColor">• Root Counting Weapon:</text>
  <text x="258" y="376" font-size="7.9" fill="currentColor">  Between 2 roots of f=0, ≥1 root of f’=0!</text>
  <text x="258" y="391" font-size="7.9" font-weight="700" fill="currentColor">• Need f’+kf=0? Apply Rolle to e^(kx)f(x)!</text>
  <text x="258" y="403" font-size="7.7" fill="currentColor" fill-opacity="0.8">• Need ∫ₐᵇ g(t)dt=0? Apply to F(x)=∫ₐˣ g!</text>

  <!-- Right Card: Lagrange's MVT -->
  <rect x="498" y="274" width="234" height="134" rx="7" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.3"/>
  <text x="615" y="290" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">LAGRANGE’S MVT (LMVT)</text>
  <line x1="506" y1="296" x2="724" y2="296" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="506" y="311" font-size="8.1" font-weight="700" fill="currentColor">1. Cont. on [a, b]   2. Diff. on (a, b)</text>
  <text x="615" y="334" text-anchor="middle" font-size="9.2" font-weight="800" fill="currentColor">f’(c) = [ f(b) − f(a) ] / (b − a)</text>
  <text x="506" y="354" font-size="8.1" font-weight="800" fill="currentColor">• Bound-Finder (#1 JEE Numerical!):</text>
  <text x="506" y="369" font-size="8" font-weight="700" fill="currentColor">  If m ≤ f’(x) ≤ M on (a, b), then:</text>
  <text x="615" y="385" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">m(b−a) ≤ f(b) − f(a) ≤ M(b−a)</text>
  <text x="506" y="401" font-size="7.7" fill="currentColor" fill-opacity="0.82">• Cauchy MVT: f’(c)/g’(c) = [f(b)−f(a)]/[g(b)−g(a)]</text>
</svg>`
  },

  'math-indef': {
    title: 'Indefinite Integration Strategy Flowchart (Substitution $\\to$ ILATE By Parts $\\to$ Partial Fractions $\\to e^x(f+f\')$)',
    caption: 'Step-by-step monochrome integration solver linking algebraic-twin substitutions, ILATE & $e^x(f+f\')$ shortcuts, partial fractions, irrational templates, and the 6 standard quadratic integrals.',
    svg: `<svg viewBox="0 0 760 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indefinite Integration Strategy Flowchart" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-indef" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">INDEFINITE INTEGRATION STRATEGY FLOWCHART (SUBSTITUTION → ILATE → PARTIAL FRAC)</text>

  <!-- Top 4-Step Pipeline Spine -->
  <rect x="16" y="34" width="166" height="46" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="99" y="52" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">1. SIMPLIFY / SPLIT</text>
  <text x="99" y="68" text-anchor="middle" font-size="7.7" fill="currentColor">Trig IDs, Divide N÷D</text>

  <line x1="183" y1="57" x2="201" y2="57" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-indef)"/>

  <rect x="203" y="34" width="166" height="46" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="286" y="52" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">2. SUBSTITUTION</text>
  <text x="286" y="68" text-anchor="middle" font-size="7.7" fill="currentColor">Spot g’(x) dx  or  t = x∓1/x</text>

  <line x1="370" y1="57" x2="388" y2="57" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-indef)"/>

  <rect x="390" y="34" width="166" height="46" rx="8" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
  <text x="473" y="52" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">3. BY PARTS (ILATE)</text>
  <text x="473" y="68" text-anchor="middle" font-size="7.7" fill="currentColor">Product or eˣ[f(x)+f’(x)]</text>

  <line x1="557" y1="57" x2="575" y2="57" stroke="currentColor" stroke-width="1.5" marker-end="url(#rm2-arr-indef)"/>

  <rect x="577" y="34" width="167" height="46" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
  <text x="660" y="52" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">4. PARTIAL / IRRATIONAL</text>
  <text x="660" y="68" text-anchor="middle" font-size="7.7" fill="currentColor">Rational &amp; √Quadratic</text>

  <!-- Middle Row: 3 Strategy Cards -->
  <!-- Card 1: Substitution & Algebraic Twins -->
  <rect x="16" y="94" width="236" height="190" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="16" y="94" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="134" y="110" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">SUBSTITUTION &amp; TWINS</text>

  <text x="26" y="133" font-size="8.3" font-weight="800" fill="currentColor">• Algebraic Twins (Divide by x²!):</text>
  <text x="26" y="148" font-size="8.2" font-weight="700" fill="currentColor">  ∫ (x² ± 1)/(x⁴ + kx² + 1) dx</text>
  <text x="26" y="162" font-size="8.1" font-weight="800" fill="currentColor">  Put  t = x ∓ 1/x  ⇒  dt = (1 ± 1/x²)dx!</text>
  <line x1="26" y1="170" x2="242" y2="170" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="26" y="185" font-size="8.2" font-weight="800" fill="currentColor">• Linear / Quadratic (or √Quad):</text>
  <text x="26" y="199" font-size="8" font-weight="700" fill="currentColor">  px + q = A·(2ax + b) + B</text>
  <line x1="26" y1="207" x2="242" y2="207" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="26" y="222" font-size="8.2" font-weight="800" fill="currentColor">• Trig Rational Forms:</text>
  <text x="26" y="236" font-size="8" font-weight="700" fill="currentColor">  1/(a + b sinx + c cosx) ⇒ t = tan(x/2)</text>
  <text x="26" y="251" font-size="8" font-weight="700" fill="currentColor">  1/(a + b sin²x) ⇒ ÷cos²x, put t = tanx</text>
  <text x="26" y="268" font-size="7.9" fill="currentColor" fill-opacity="0.84">• 1/[x(xⁿ+1)]: Multiply N &amp; D by xⁿ⁻¹!</text>

  <!-- Card 2: By Parts (ILATE) & e^x(f+f') -->
  <rect x="262" y="94" width="236" height="190" rx="9" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.5"/>
  <rect x="262" y="94" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="380" y="110" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">BY PARTS (ILATE) &amp; eˣ(f + f’)</text>

  <text x="272" y="133" font-size="8.3" font-weight="800" fill="currentColor">• Pick 1st fn u by: I → L → A → T → E</text>
  <text x="272" y="147" font-size="8" fill="currentColor">  (Inverse, Log, Alg, Trig, Exp; lone ln x × 1)</text>
  <text x="272" y="162" font-size="8.2" font-weight="700" fill="currentColor">• ∫ u·v dx = u∫v − ∫(u’ · ∫v) dx</text>

  <rect x="270" y="171" width="220" height="58" rx="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.4"/>
  <text x="380" y="187" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">#1 JEE CANCELLATION SHORTCUTS:</text>
  <text x="380" y="204" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">∫ eˣ [ f(x) + f’(x) ] dx = eˣ f(x) + C</text>
  <text x="380" y="220" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">∫ [ f(x) + x f’(x) ] dx = x f(x) + C</text>

  <text x="272" y="246" font-size="8.1" font-weight="700" fill="currentColor">• ∫ eᵃˣ sin(bx) dx = [eᵃˣ/(a²+b²)](a sinbx−b cosbx)</text>
  <text x="272" y="262" font-size="8.1" font-weight="700" fill="currentColor">• ∫ eᵃˣ cos(bx) dx = [eᵃˣ/(a²+b²)](a cosbx+b sinbx)</text>
  <text x="272" y="276" font-size="7.8" fill="currentColor" fill-opacity="0.82">• Trap: ∫ e^(kx)[k·f(x)+f’(x)] dx = e^(kx)f(x)!</text>

  <!-- Card 3: Partial Fractions & Irrational Forms -->
  <rect x="508" y="94" width="236" height="190" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
  <rect x="508" y="94" width="236" height="24" rx="9" fill="currentColor" fill-opacity="0.09"/>
  <text x="626" y="110" text-anchor="middle" font-size="9.4" font-weight="800" fill="currentColor">PARTIAL FRACTIONS &amp; IRRATIONAL</text>

  <text x="518" y="133" font-size="8.2" font-weight="800" fill="currentColor">• deg(N) ≥ deg(D)? Long-divide FIRST!</text>
  <text x="518" y="148" font-size="8" font-weight="700" fill="currentColor">• (x−a)(x−b) → A/(x−a) + B/(x−b) [Cover-up]</text>
  <text x="518" y="162" font-size="8" fill="currentColor">• (x−a)² → A/(x−a) + B/(x−a)²</text>
  <text x="518" y="176" font-size="8" fill="currentColor">• Irred. (x²+px+q) → (Ax+B)/(x²+px+q)</text>
  <line x1="518" y1="184" x2="734" y2="184" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.3"/>
  <text x="518" y="199" font-size="8.3" font-weight="800" fill="currentColor">Irrational Substitution Map:</text>
  <text x="518" y="214" font-size="8.1" font-weight="700" fill="currentColor">• 1 / (L · √Q)   ⇒   Put L = 1/t</text>
  <text x="518" y="229" font-size="8.1" font-weight="700" fill="currentColor">• 1 / (Q₁ · √Q₂) [pure] ⇒ Put x = 1/t</text>
  <text x="518" y="244" font-size="8.1" font-weight="700" fill="currentColor">• 1 / (Q · √L)   ⇒   Put √L = t</text>
  <text x="518" y="261" font-size="8" font-weight="800" fill="currentColor">• ∫ xᵐ(a + bxⁿ)ᵖ dx (Chebyshev):</text>
  <text x="518" y="274" font-size="7.8" fill="currentColor" fill-opacity="0.82">  Pull xⁿ out of bracket if (m+1)/n + p ∈ ℤ!</text>

  <!-- Bottom Full Banner: 6 Standard Quadratic Integrals -->
  <rect x="16" y="296" width="728" height="122" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="296" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="312" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">6 MUST-MEMORIZE STANDARD QUADRATIC INTEGRALS (COMPLETE THE SQUARE FIRST!)</text>

  <!-- 2x3 Grid -->
  <rect x="26" y="328" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="140" y="350" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">∫ dx/(x²+a²) = (1/a) tan⁻¹(x/a)</text>

  <rect x="266" y="328" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="380" y="350" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">∫ dx/(x²−a²) = (1/2a) ln|(x−a)/(x+a)|</text>

  <rect x="506" y="328" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="620" y="350" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">∫ dx/(a²−x²) = (1/2a) ln|(a+x)/(a−x)|</text>

  <rect x="26" y="372" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="140" y="394" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">∫ dx/√(a²−x²) = sin⁻¹(x/a)</text>

  <rect x="266" y="372" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="380" y="394" text-anchor="middle" font-size="8.7" font-weight="800" fill="currentColor">∫ dx/√(x²±a²) = ln|x + √(x²±a²)|</text>

  <rect x="506" y="372" width="228" height="36" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1"/>
  <text x="620" y="394" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">∫ √(a²−x²)dx = (x/2)√ + (a²/2)sin⁻¹(x/a)</text>
</svg>`
  },

  'math-area': {
    title: 'Area Under Curves Blueprint (Vertical vs Horizontal Strips, Symmetry & Conic Shortcuts)',
    caption: 'Visual monochrome Area Under Curves blueprint comparing $dx$ vs $dy$ strips, symmetry multipliers, inverse-function area duality, and the 5 fastest parabola/ellipse/sine shortcuts.',
    svg: `<svg viewBox="0 0 760 424" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Area Under Curves Blueprint Vertical vs Horizontal Strips Symmetry and Shortcuts" style="width:100%;height:auto;display:block;font-family:system-ui,-apple-system,sans-serif;">
  <defs>
    <marker id="rm2-arr-area" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="currentColor"/>
    </marker>
  </defs>

  <text x="380" y="20" text-anchor="middle" font-size="12.2" font-weight="800" fill="currentColor" letter-spacing="0.4">AREA UNDER CURVES BLUEPRINT: VERTICAL vs HORIZONTAL STRIPS &amp; SHORTCUTS</text>

  <!-- Top Left: Vertical (dx) vs Horizontal (dy) Strip Comparison -->
  <rect x="16" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="194" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">VERTICAL STRIP (dx) vs HORIZONTAL STRIP (dy)</text>

  <!-- Sub-box 1: Vertical Strip -->
  <rect x="26" y="66" width="164" height="122" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1"/>
  <text x="108" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">VERTICAL STRIP (dx)</text>
  <!-- Axes -->
  <line x1="38" y1="146" x2="178" y2="146" stroke="currentColor" stroke-width="1"/>
  <line x1="46" y1="152" x2="46" y2="88" stroke="currentColor" stroke-width="1"/>
  <!-- Upper & Lower curves -->
  <path d="M56,118 Q108,82 164,104" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M56,136 Q108,142 164,124" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
  <!-- Vertical strip -->
  <rect x="102" y="96" width="12" height="40" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.1"/>
  <text x="108" y="158" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">dx</text>
  <text x="108" y="177" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">A = ∫ₐᵇ (y_top − y_bot) dx</text>

  <!-- Sub-box 2: Horizontal Strip -->
  <rect x="198" y="66" width="164" height="122" rx="7" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1"/>
  <text x="280" y="81" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">HORIZONTAL STRIP (dy)</text>
  <!-- Axes -->
  <line x1="210" y1="146" x2="350" y2="146" stroke="currentColor" stroke-width="1"/>
  <line x1="222" y1="152" x2="222" y2="88" stroke="currentColor" stroke-width="1"/>
  <!-- Left parabola & right line -->
  <path d="M276,92 Q226,118 276,144" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <line x1="336" y1="92" x2="306" y2="144" stroke="currentColor" stroke-width="1.5"/>
  <!-- Horizontal strip -->
  <rect x="252" y="112" width="70" height="11" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.1"/>
  <text x="215" y="121" text-anchor="end" font-size="7.6" font-weight="700" fill="currentColor">dy</text>
  <text x="280" y="177" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">A = ∫_c^d (x_right − x_left) dy</text>

  <text x="194" y="207" text-anchor="middle" font-size="8.1" font-weight="800" fill="currentColor">GOLDEN RULE: Pick dx or dy that needs ZERO splits (no boundary switch)!</text>
  <text x="194" y="221" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">Signed-Area Trap: Area is ALWAYS positive — use ∫ |y_top − y_bot| dx!</text>

  <!-- Top Right: Symmetry, Shifting & Inverse Duality -->
  <rect x="388" y="34" width="356" height="196" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="388" y="34" width="356" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="566" y="50" text-anchor="middle" font-size="9.8" font-weight="800" fill="currentColor">SYMMETRY MULTIPLIERS, SHIFTING &amp; INVERSE DUALITY</text>

  <text x="398" y="75" font-size="8.4" font-weight="800" fill="currentColor">• Symmetry Checks (Cut work by 2× or 4×!):</text>
  <text x="398" y="91" font-size="8.1" font-weight="700" fill="currentColor">  – Only even powers of x (x → −x)  ⇒  Symmetric about y-axis (2×)</text>
  <text x="398" y="106" font-size="8.1" font-weight="700" fill="currentColor">  – Only even powers of y (y → −y)  ⇒  Symmetric about x-axis (2×)</text>
  <text x="398" y="121" font-size="8.1" font-weight="700" fill="currentColor">  – Swap x ↔ y unchanged ⇒ Symmetric about line y = x (2×)</text>
  <text x="398" y="136" font-size="8.1" font-weight="800" fill="currentColor">  – Both x &amp; y even (Ellipse, |x|+|y|=a) ⇒ 4 × First Quadrant!</text>

  <rect x="398" y="146" width="336" height="74" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.2"/>
  <text x="566" y="162" text-anchor="middle" font-size="8.6" font-weight="800" fill="currentColor">INVERSE FUNCTION AREA DUALITY (#1 JEE TRICK!)</text>
  <text x="566" y="179" text-anchor="middle" font-size="8.8" font-weight="800" fill="currentColor">∫ₐᵇ f(x) dx  +  ∫_{f(a)}^{f(b)} f⁻¹(y) dy  =  b·f(b) − a·f(a)</text>
  <text x="566" y="196" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">• Translation Invariance: Shift (x−h, y−k) → (X, Y) — Area UNCHANGED!</text>
  <text x="566" y="211" text-anchor="middle" font-size="7.8" fill="currentColor" fill-opacity="0.82">• Scaling (X=ax, Y=by): New Area = |a·b| × Original Area!</text>

  <!-- Bottom Full Banner: 5 High-ROI JEE Area Shortcuts -->
  <rect x="16" y="242" width="728" height="168" rx="9" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <rect x="16" y="242" width="728" height="24" rx="9" fill="currentColor" fill-opacity="0.08"/>
  <text x="380" y="258" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">5 MUST-MEMORIZE JEE AREA SHORTCUTS (SAVE 3 MINUTES PER QUESTION!)</text>

  <!-- 5 Shortcut Cards across 728px -->
  <!-- Shortcut 1: Two Parabolas -->
  <rect x="26" y="274" width="134" height="124" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="93" y="290" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">1. TWO PARABOLAS</text>
  <path d="M56,336 Q66,304 128,300 Q118,332 56,336 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
  <text x="93" y="354" text-anchor="middle" font-size="7.8" fill="currentColor">y² = 4ax &amp; x² = 4by</text>
  <text x="93" y="374" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">A = (16/3) ab</text>
  <text x="93" y="390" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">(Square side 4a ⇒ 1/3 each)</text>

  <!-- Shortcut 2: Parabola + Line y=mx -->
  <rect x="169" y="274" width="134" height="124" rx="7" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="1.3"/>
  <text x="236" y="290" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">2. PARABOLA + LINE</text>
  <path d="M202,336 Q216,302 270,300 L202,336 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
  <text x="236" y="354" text-anchor="middle" font-size="7.8" fill="currentColor">y² = 4ax &amp; y = mx</text>
  <text x="236" y="374" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">A = 8a² / (3m³)</text>
  <text x="236" y="390" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">(Latus rectum x=a: 8a²/3)</text>

  <!-- Shortcut 3: Parabola & Any Line (Archimedes) -->
  <rect x="312" y="274" width="136" height="124" rx="7" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="1.4"/>
  <text x="380" y="290" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">3. QUAD + CHORD</text>
  <path d="M342,306 Q380,348 418,306 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
  <text x="380" y="354" text-anchor="middle" font-size="7.7" fill="currentColor">y=ax²+bx+c &amp; y=mx+k</text>
  <text x="380" y="374" text-anchor="middle" font-size="9.6" font-weight="800" fill="currentColor">A = (|a|/6)(β−α)³</text>
  <text x="380" y="390" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">(α, β = x-intersections!)</text>

  <!-- Shortcut 4: Ellipse -->
  <rect x="457" y="274" width="134" height="124" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="524" y="290" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">4. ELLIPSE / CIRCLE</text>
  <ellipse cx="524" cy="318" rx="34" ry="18" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
  <text x="524" y="354" text-anchor="middle" font-size="7.8" fill="currentColor">x²/a² + y²/b² = 1</text>
  <text x="524" y="374" text-anchor="middle" font-size="10.2" font-weight="800" fill="currentColor">A = π a b</text>
  <text x="524" y="390" text-anchor="middle" font-size="7.4" fill="currentColor" fill-opacity="0.8">(Q1 cap: (π−2)ab / 4!)</text>

  <!-- Shortcut 5: Sine Arch & Diamond -->
  <rect x="600" y="274" width="134" height="124" rx="7" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.2"/>
  <text x="667" y="290" text-anchor="middle" font-size="8.4" font-weight="800" fill="currentColor">5. SINE ARCH &amp; |x|+|y|</text>
  <path d="M628,334 Q667,292 706,334 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>
  <text x="667" y="354" text-anchor="middle" font-size="7.8" fill="currentColor">1 arch of sin(kx)</text>
  <text x="667" y="374" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">A = 2 / k</text>
  <text x="667" y="390" text-anchor="middle" font-size="7.6" font-weight="700" fill="currentColor">|x|+|y| ≤ a ⇒ A = 2a²</text>
</svg>`
  }
};
