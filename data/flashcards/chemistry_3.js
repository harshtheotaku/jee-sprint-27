// JEE Main 2027 Revision Flashcards — Organic Chemistry (7 Chapters, 252 Cards)
// Chapters: GOC & Isomerism, Hydrocarbons, Haloalkanes & Haloarenes,
//           Alcohols Phenols & Ethers, Aldehydes Ketones & Carboxylic Acids,
//           Amines & Diazonium Salts, Biomolecules & Purification Methods

export const CHEMISTRY_FC_3 = [
  // =========================================================================
  // CHAPTER 1: GOC, Electronic Effects & Isomerism (36 cards)
  // =========================================================================
  {
    id: 'chem-goc-01',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What is the IUPAC functional group priority order (highest to lowest) for choosing the principal functional group?',
    back: '$-\\text{COOH} > -\\text{SO}_3\\text{H} > -\\text{COOR} > -\\text{COCl} > -\\text{CONH}_2 > -\\text{CN} > -\\text{CHO} > >\\text{C=O} > -\\text{OH} > -\\text{SH} > -\\text{NH}_2 > \\text{C=C} > \\text{C}\\equiv\\text{C}$\n\nGroups like $-\\text{NO}_2$, $-\\text{X}$, $-\\text{OR}$, $-\\text{R}$ are ALWAYS written as prefixes (never suffixes).'
  },
  {
    id: 'chem-goc-02',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'When both $\\text{C=C}$ and $\\text{C}\\equiv\\text{C}$ are present in a chain at EQUIVALENT positions from the two ends, which gets the lower locant?',
    back: 'The double bond ($\\text{C=C}$, *ene*) gets the lower locant over the triple bond ($\\text{C}\\equiv\\text{C}$, *yne*) by alphabetical priority!\n\nExample: $\\text{CH}_2\\text{=CH-CH}_2\\text{-C}\\equiv\\text{CH}$ is **pent-1-en-4-yne** (NOT pent-4-en-1-yne). However, if locants are unequal, strictly apply the **lowest locant rule** first (e.g., $\\text{HC}\\equiv\\text{C-CH}_2\\text{-CH=CH-CH}_3$ is hex-4-en-1-yne).'
  },
  {
    id: 'chem-goc-03',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'How do % $s$-character, electronegativity, and $\\text{C-C}$ / $\\text{C-H}$ bond lengths vary across $sp^3$, $sp^2$, and $sp$ hybridized carbons?',
    back: '- $sp$: $50\\%\\,s$, highest EN ($\\approx 3.25$), shortest & strongest bonds ($\\text{C}\\equiv\\text{C} = 120\\text{ pm}$, $\\text{C-H} = 106\\text{ pm}$)\n- $sp^2$: $33.3\\%\\,s$, EN $\\approx 2.75$ ($\\text{C=C} = 134\\text{ pm}$, $\\text{C-H} = 108\\text{ pm}$)\n- $sp^3$: $25\\%\\,s$, EN $\\approx 2.50$ ($\\text{C-C} = 154\\text{ pm}$, $\\text{C-H} = 109\\text{ pm}$)\n\nGreater % $s$-character pulls bonding electrons closer to the nucleus, shortening bonds and increasing $\\text{C-H}$ acidity.'
  },
  {
    id: 'chem-goc-04',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Formula',
    front: 'What is the Degree of Unsaturation (DU / IHD) formula for a compound $\\text{C}_c\\text{H}_h\\text{N}_n\\text{O}_o\\text{X}_x$?',
    back: '$\\text{DU} = (c + 1) - \\frac{h + x - n}{2}$\n\n(Divalent atoms like $\\text{O}, \\text{S}$ are ignored!)\n- Each ring $= 1\\text{ DU}$, each $\\pi$-bond $= 1\\text{ DU}$, each triple bond $= 2\\text{ DU}$, benzene ring $= 4\\text{ DU}$.'
  },
  {
    id: 'chem-goc-05',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'State the decreasing order of $-I$ (electron-withdrawing) and $+I$ (electron-donating) inductive effects.',
    back: '**$-I$ order:** $-\\text{NF}_3^+ > -\\text{NR}_3^+ > -\\text{SR}_2^+ > -\\text{NH}_3^+ > -\\text{NO}_2 > -\\text{SO}_3\\text{H} > -\\text{CN} > -\\text{CHO} > -\\text{COOH} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I} > -\\text{OR} > -\\text{OH} > -\\text{C}\\equiv\\text{CH} > -\\text{NH}_2 > -\\text{Ph} > -\\text{CH=CH}_2 > -\\text{H}$\n\n**$+I$ order:** $-\\text{O}^- > -\\text{COO}^- > -\\text{C(CH}_3)_3 > -\\text{CH(CH}_3)_2 > -\\text{CH}_2\\text{CH}_3 > -\\text{CH}_3 > -\\text{T} > -\\text{D} > -\\text{H}$\n\nInductive effect operates via $\\sigma$-bonds and becomes negligible after 3–4 carbons.'
  },
  {
    id: 'chem-goc-06',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'State the decreasing order of $+M$ ($+R$) and $-M$ ($-R$) mesomeric effects on a conjugated system.',
    back: '**$+M$ order:** $-\\text{O}^- > -\\text{NH}_2 > -\\text{NHR} > -\\text{NR}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{OCOR} > -\\text{Ph} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I}$\n\n**$-M$ order:** $-\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COCl} > -\\text{COOR} > -\\text{COOH} > -\\text{CONH}_2$\n\nMesomeric effect acts via $\\pi$-electrons and is distance-independent across conjugation (only at *ortho* and *para* in benzene).'
  },
  {
    id: 'chem-goc-07',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What are the hierarchy rules for comparing the relative stability of resonating (canonical) structures?',
    back: '1. **Non-polar (neutral)** structure $>$ charge-separated structure.\n2. **More covalent bonds** (complete octet for all 2nd-period atoms) $>$ incomplete octet.\n3. **Negative charge on more EN atom** ($\\text{O} > \\text{N} > \\text{C}$) and positive charge on less EN atom.\n4. **Opposite charges closer** together and **like charges farther** apart are more stable.\n\n*Key fact:* Complete octet beats electronegativity (e.g., $\\text{CH}_3\\text{-O}^+\\text{=CH}_2$ is more stable than $\\text{CH}_3\\text{-O-CH}_2^+$!).'
  },
  {
    id: 'chem-goc-08',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'Why are halogens ($-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$) DEACTIVATING yet *ortho/para*-directing in electrophilic aromatic substitution?',
    back: '- **Reactivity (deactivating):** Halogens have strong $-I$ effect exceeding their weak $+M$ effect ($-I > +M$), so overall electron density of the benzene ring decreases.\n- **Orientation (*o/p*-directing):** In the transition state / arenium ion, the $+M$ lone-pair donation specifically stabilizes *ortho* and *para* $\\sigma$-complexes (not *meta*).\n\nReactivity order of halobenzenes in EAS: $\\text{PhF} > \\text{PhCl} > \\text{PhBr} > \\text{PhI}$ (for *para*-substitution, $\\text{F}$ has best $2p\\text{--}2p$ overlap).'
  },
  {
    id: 'chem-goc-09',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What is hyperconjugation (Baker-Nathan effect) and how does it determine alkene stability?',
    back: 'Hyperconjugation is the delocalization of $\\sigma(\\text{C-H})$ electrons of an $\\alpha$-carbon into an adjacent empty $p$-orbital (carbocation), half-filled $p$-orbital (radical), or $\\pi^*$ orbital (alkene).\n\n- Number of hyperconjugating structures $= \\text{number of }\\alpha\\text{-H} + 1$.\n- **More $\\alpha$-H $\\implies$ more stable alkene**:\n$\\text{R}_2\\text{C=CR}_2\\,(12\\alpha\\text{-H}) > \\text{R}_2\\text{C=CHR}\\,(9) > \\text{trans-RCH=CHR}\\,(6) > \\text{cis-RCH=CHR}\\,(6) > \\text{R}_2\\text{C=CH}_2\\,(6) > \\text{RCH=CH}_2\\,(3) > \\text{CH}_2\\text{=CH}_2\\,(0)$.'
  },
  {
    id: 'chem-goc-10',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Shortcut',
    front: 'How are Heat of Hydrogenation ($|\\Delta H_{\\text{hyd}}|$) and Heat of Combustion ($|\\Delta H_{\\text{comb}}|$) related to alkene stability?',
    back: '1. **Heat of Hydrogenation ($|\\Delta H_{\\text{hyd}}|$):** For alkenes with the SAME number of $\\pi$-bonds, $|\\Delta H_{\\text{hyd}}| \\propto \\frac{1}{\\text{Stability of alkene}}$.\n   - More $\\alpha$-H (or conjugation) $\\implies$ LOWER $|\\Delta H_{\\text{hyd}}|$.\n   - If $\\pi$-bond counts differ: $|\\Delta H_{\\text{hyd}}| \\propto \\text{number of }\\pi\\text{-bonds}$ first!\n2. **Heat of Combustion ($|\\Delta H_{\\text{comb}}|$):** For ISOMERIC alkenes/alkanes, $|\\Delta H_{\\text{comb}}| \\propto \\frac{1}{\\text{Stability}}$; across non-isomers, $|\\Delta H_{\\text{comb}}| \\propto \\text{number of carbons}$.'
  },
  {
    id: 'chem-goc-11',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Give the JEE-critical stability order of major carbocations (including cyclopropylmethyl and aromatic cations).',
    back: '$(\\text{c-Pr})_3\\text{C}^+ > \\text{tropylium }(\\text{C}_7\\text{H}_7^+) > \\text{Ph}_3\\text{C}^+ > (\\text{c-Pr})_2\\text{CH}^+ > \\text{Ph}_2\\text{CH}^+ > \\text{c-Pr-CH}_2^+ > \\text{Me}_3\\text{C}^+\\,(3^\\circ) > \\text{PhCH}_2^+ > \\text{CH}_2\\text{=CH-CH}_2^+ > \\text{Me}_2\\text{CH}^+\\,(2^\\circ) > \\text{Et}^+\\,(1^\\circ) > \\text{CH}_3^+ > \\text{vinyl}^+ \\approx \\text{Ph}^+$\n\n- Cyclopropylmethyl cation is extra-stabilized by **dancing resonance** ($\\sigma$-conjugation of bent cyclopropane bonds).\n- Notice $3^\\circ$ butyl ($9\\alpha\\text{-H}$) is slightly MORE stable than benzyl cation ($\\text{PhCH}_2^+$)!'
  },
  {
    id: 'chem-goc-12',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'When does a carbocation undergo 1,2-shift rearrangement, and what is the migratory aptitude order?',
    back: 'A carbocation rearranges via a 1,2-shift ONLY if it yields a **more stable** carbocation (e.g., $1^\\circ \\to 2^\\circ/3^\\circ$, $2^\\circ \\to 3^\\circ$, or $3^\\circ \\to$ resonance/aromatic).\n\n**Migratory aptitude:** $-\\text{H} > -\\text{Ph}$ (electron-rich aryl first: $p\\text{-MeO-Ph} > p\\text{-Me-Ph} > \\text{Ph} > p\\text{-NO}_2\\text{-Ph}$) $> 3^\\circ\\text{ alkyl} > 2^\\circ\\text{ alkyl} > 1^\\circ\\text{ alkyl} > -\\text{CH}_3$.\n\n*Trap:* Stability of the newly formed carbocation ALWAYS takes priority over migratory aptitude!'
  },
  {
    id: 'chem-goc-13',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'When does a carbocation undergo RING EXPANSION versus RING CONTRACTION?',
    back: '- **Ring Expansion:** Occurs when a positive charge is directly adjacent to a **4-membered or 5-membered ring** (relieves angle strain: $4 \\to 5$ or $5 \\to 6$). Does NOT expand $6 \\to 7$ unless a $+M$ group (like $-\\text{OH}$) stabilizes the 7-membered cation!\n- **Ring Contraction:** Occurs for **cyclobutyl cation** ($4 \\to 3$, forms super-stable cyclopropylmethyl cation via dancing resonance) and occasionally $7 \\to 6$ if $3^\\circ$ cation forms.\n- **Cyclopropylmethyl** does NOT expand to cyclobutyl (already more stable!).'
  },
  {
    id: 'chem-goc-14',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What governs carbanion stability, and why is $\\text{CCl}_3^-$ more stable than $\\text{CF}_3^-$?',
    back: '**Stability factors:** Higher % $s$-character ($sp > sp^2 > sp^3$), $-M$ / $-I$ groups, aromaticity ($\\text{C}_5\\text{H}_5^-$), and fewer $+I$ alkyl groups ($\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$).\n\n**$\\text{CCl}_3^- > \\text{CF}_3^-$ trap:** Although $\\text{F}$ has stronger $-I$, $\\text{Cl}$ has **vacant $3d$-orbitals** enabling $p\\pi\\text{--}d\\pi$ back-bonding (delocalizing the negative charge), whereas $\\text{F}$ lacks $2d$ orbitals and suffers lone-pair repulsion.'
  },
  {
    id: 'chem-goc-15',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'State the stability order of carbon free radicals. Do free radicals rearrange?',
    back: '**Stability order:** $\\text{Ph}_3\\text{C}^\\bullet > \\text{Ph}_2\\text{CH}^\\bullet > \\text{PhCH}_2^\\bullet > \\text{CH}_2\\text{=CH-CH}_2^\\bullet > 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^\\bullet > \\text{vinyl}^\\bullet \\approx \\text{Ph}^\\bullet$\n\n- Both $+M$ and $-M$ groups stabilize free radicals (captodative/delocalization).\n- **NO rearrangement** occurs in free radicals under normal JEE conditions (unlike carbocations!).'
  },
  {
    id: 'chem-goc-16',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Formula',
    front: 'State Hückel\'s rules distinguishing Aromatic, Anti-aromatic, and Non-aromatic compounds.',
    back: '**Conditions for Aromaticity:** Cyclic + Planar + Completely conjugated (every ring atom $sp^2/sp$) + **$(4n+2)\\,\\pi$ electrons** ($2, 6, 10, 14\\dots$).\n- **Anti-aromatic:** Cyclic + Planar + Completely conjugated + **$4n\\,\\pi$ electrons** ($4, 8, 12\\dots$) — extremely unstable!\n- **Non-aromatic:** Fails cyclic, planar, OR complete conjugation (e.g., an $sp^3$ ring atom or tub-shaped ring).\n\n**Stability order:** Aromatic $>$ Non-aromatic $>$ Anti-aromatic.'
  },
  {
    id: 'chem-goc-17',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'Classify these classic JEE species as Aromatic, Anti-aromatic, or Non-aromatic: cyclopropenyl cation, cyclopentadienyl anion, tropylium cation, cyclooctatetraene (COT), pyrrole, pyridine.',
    back: '- **Aromatic:** Cyclopropenyl cation ($2\\pi$), cyclopentadienyl anion ($6\\pi$), tropylium cation ($6\\pi$), pyrrole ($6\\pi$, N lone pair inside ring), furan ($6\\pi$, 1 O lone pair in ring), pyridine ($6\\pi$, N lone pair in $sp^2$ orbital OUTSIDE ring).\n- **Anti-aromatic:** Cyclobutadiene ($4\\pi$), cyclopentadienyl cation ($4\\pi$), cyclopropenyl anion ($4\\pi$).\n- **Non-aromatic:** Cyclooctatetraene (COT, $8\\pi$ but adopts **non-planar tub shape** to escape anti-aromaticity!) and [10]-annulene (steric H-clash makes it non-planar).'
  },
  {
    id: 'chem-goc-18',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Shortcut',
    front: 'Recall the high-yield organic acidity ($pK_a$) ladder from strongest to weakest.',
    back: '$\\text{RSO}_3\\text{H}\\,(-2) > \\text{Picric acid}\\,(0.4) > \\text{HCOOH}\\,(3.7) > \\text{PhCOOH}\\,(4.2) > \\text{CH}_3\\text{COOH}\\,(4.8) > \\text{H}_2\\text{CO}_3\\,(6.4) > \\text{PhOH}\\,(10) > \\text{CH}_3\\text{OH}\\,(15.5) > \\text{H}_2\\text{O}\\,(15.7) > \\text{EtOH}\\,(16) > \\text{RC}\\equiv\\text{CH}\\,(25) > \\text{NH}_3\\,(38) > \\text{CH}_2\\text{=CH}_2\\,(44) > \\text{CH}_4\\,(50)$\n\nLower $pK_a \\implies$ stronger acid $\\implies$ weaker/more stable conjugate base!'
  },
  {
    id: 'chem-goc-19',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'Which organic compounds give brisk $\\text{CO}_2$ effervescence with aqueous $\\text{NaHCO}_3$?',
    back: 'Any acid **stronger than $\\text{H}_2\\text{CO}_3$ ($pK_a < 6.4$)** gives $\\text{CO}_2$ with $\\text{NaHCO}_3$:\n- **Positive:** Sulfonic acids, carboxylic acids, **picric acid** (2,4,6-trinitrophenol), **2,4-dinitrophenol**, squaric acid, ascorbic acid.\n- **Negative:** Phenol ($pK_a \\approx 10$), *p*-nitrophenol ($pK_a \\approx 7.1$), alcohols, terminal alkynes.\n\n*Trap:* The $\\text{CO}_2$ carbon comes from $\\text{NaH}\\mathbf{C}\\text{O}_3$, NOT from the $-\\text{COOH}$ group!'
  },
  {
    id: 'chem-goc-20',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'What is the Ortho Effect in substituted benzoic acids, and why is salicylic acid so much stronger than *p*-hydroxybenzoic acid?',
    back: '**Ortho Effect:** Regardless of whether the substituent is EDG ($-\\text{CH}_3, -\\text{OCH}_3$) or EWG ($-\\text{NO}_2, -\\text{Cl}$), an *ortho*-substituted benzoic acid is almost ALWAYS **more acidic** than benzoic acid and its *meta*/*para* isomers (exception: *o*-aminobenzoic acid is weaker!).\n- *Cause:* Steric twisting pushes $-\\text{COOH}$ out of the benzene plane (SIR), preventing destabilizing ring $+M$ donation; in $-\\text{COO}^-$, twisting relieves strain.\n- **Salicylic acid** ($pK_a = 2.98$) has extra stabilization of the salicylate anion by **intramolecular H-bonding** (chelation).'
  },
  {
    id: 'chem-goc-21',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'NCERT Fact',
    front: 'Compare the basicity order of aliphatic amines in the GAS phase versus AQUEOUS phase.',
    back: '- **Gas phase** (only $+I$ effect): $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$\n- **Aqueous phase** (interplay of $+I$ effect, H-bond solvation of $\\text{RNH}_3^+$, and steric hindrance):\n  - **Methylamines** ($\\text{R = Me}$): $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (**"213"**)\n  - **Ethylamines** ($\\text{R = Et}$): $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (**"231"**)\n\nIn both aqueous cases, the $2^\\circ$ amine is the strongest base!'
  },
  {
    id: 'chem-goc-22',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'Explain the ortho effect (SIP) in substituted anilines. Arrange toluidines and aniline in order of basicity.',
    back: '**SIP (Steric Inhibition of Protonation):** An *ortho* group on aniline sterically hinders protonation and solvation of the bulky $-\\text{NH}_3^+$ group, making *ortho*-substituted anilines **WEAKER bases** than aniline!\n\n- **Toluidines ($-\\text{CH}_3$):** $p\\text{-toluidine} > m\\text{-toluidine} > \\text{aniline} > o\\text{-toluidine}$\n- **Anisidines ($-\\text{OCH}_3$):** $p\\text{-anisidine} > \\text{aniline} > o\\text{-anisidine} > m\\text{-anisidine}$ (meta has pure $-I$!)\n- **Nitroanilines:** $\\text{aniline} > m\\text{-nitro} > p\\text{-nitro} > o\\text{-nitro}$.'
  },
  {
    id: 'chem-goc-23',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What is Steric Inhibition of Resonance (SIR), and how does it make $N,N$-dimethyl-*o*-toluidine MORE basic than $N,N$-dimethylaniline?',
    back: 'When bulky *ortho* groups sit adjacent to a bulky conjugated group ($-\\text{NMe}_2, -\\text{NO}_2, -\\text{COOH}$), steric repulsion twists the group out of the benzene plane, **shutting down resonance**.\n\n- In **$N,N$-dimethyl-*o*-toluidine**, the $-\\text{NMe}_2$ twists out of plane $\\implies$ N lone pair CANNOT delocalize into the ring $\\implies$ much MORE available for protonation $\\implies$ **stronger base** than $N,N$-dimethylaniline!\n- Similarly, 2,6-dimethyl-4-nitrophenol is LESS acidic than 3,5-dimethyl-4-nitrophenol (twisted $-\\text{NO}_2$ loses $-M$).'
  },
  {
    id: 'chem-goc-24',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Why is Guanidine, $\\text{HN=C(NH}_2)_2$, one of the strongest neutral organic bases ($pK_a$ of conjugate acid $\\approx 13.6$)?',
    back: 'Protonation occurs on the **$sp^2$ imine nitrogen** ($=\\text{NH}$), yielding the guanidinium cation $[\\text{C(NH}_2)_3]^+$, which has **3 completely EQUIVALENT resonating structures** with equal $+1/3$ charge on each nitrogen.\n\nSimilarly, amidines $\\text{RC(=NH)NH}_2$ are much stronger bases than simple amines (2 equivalent RS upon protonation of $=\\text{NH}$).'
  },
  {
    id: 'chem-goc-25',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Distinguish between Metamerism, Functional Isomerism, and Ring-Chain Isomerism with examples.',
    back: '- **Metamerism:** Same polyvalent functional group ($-\\text{O}-, -\\text{S}-, -\\text{NH}-, -\\text{CO}-, -\\text{COO}-$) with **different alkyl chains** on either side (e.g., diethyl ether vs methyl propyl ether). *Note:* $1^\\circ, 2^\\circ, 3^\\circ$ amines are **functional isomers**, NOT metamers!\n- **Functional Isomers:** Different functional groups (alcohol/ether, aldehyde/ketone, acid/ester, cyanide/isocyanide, nitro/nitrite).\n- **Ring-Chain Isomers:** Open-chain vs cyclic with same MF (propene vs cyclopropane; propyne vs cyclopropene).'
  },
  {
    id: 'chem-goc-26',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What is the structural condition for keto-enol tautomerism, and what factors drive high enol %?',
    back: '**Condition:** At least one acidic **$\\alpha$-H** on an $sp^3$ carbon adjacent to $\\text{C=O}$ (or extended $\\gamma$-H in conjugated enones; bridgehead $\\alpha$-H fails due to Bredt\'s rule!).\n\n**Factors increasing enol %:**\n1. **Aromaticity:** Phenol ($\\approx 100\\%$ enol).\n2. **Intramolecular H-bonding + conjugation:** Acetylacetone ($\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$, $\\approx 76\\%$ enol in non-polar solvent; drops in water!).\n3. **Active methylene** ($\\beta$-diketones $>$ $\\beta$-ketoesters $>$ simple ketones $>$ esters).'
  },
  {
    id: 'chem-goc-27',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What are the two necessary conditions for Geometrical Isomerism (GI), and where can GI occur besides alkenes?',
    back: '**Conditions:** (1) Restricted rotation about a bond/ring, AND (2) The two groups on EACH restricted atom must be different ($a \\neq b$ and $c \\neq d$).\n\n**Systems showing GI:**\n- Alkenes ($\\text{abC=Ccd}$)\n- Cumulenes with **ODD** number of consecutive $\\text{C=C}$ bonds (e.g., 3 double bonds)\n- Cycloalkanes with $\\ge 2$ substituted ring carbons (e.g., 1,2-dimethylcyclopropane)\n- Oximes ($\\text{R}_1\\text{R}_2\\text{C=N-OH}$, *syn/anti*) and azo compounds ($\\text{Ar-N=N-Ar}$).'
  },
  {
    id: 'chem-goc-28',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'State the Cahn-Ingold-Prelog (CIP) rules for $E/Z$ nomenclature.',
    back: '1. Higher **atomic number** directly attached atom gets Priority 1 ($\\text{I} > \\text{Br} > \\text{Cl} > \\text{S} > \\text{F} > \\text{O} > \\text{N} > \\text{C} > \\text{H} > \\text{lone pair}$).\n2. For **isotopes**, higher mass number wins ($\\text{T} > \\text{D} > \\text{H}$).\n3. If tied, move outward atom-by-atom to the **first point of difference**.\n4. **Multiple bonds** are expanded into duplicate/triplicate phantom atoms (e.g., $-\\text{CHO} \\equiv \\text{C(O,O,H)}$ beats $-\\text{CH}_2\\text{OH} \\equiv \\text{C(O,H,H)}$).\n\nHigh-priority groups on **same side = $Z$** (*Zusammen*); **opposite sides = $E$** (*Entgegen*).'
  },
  {
    id: 'chem-goc-29',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'How do dipole moment ($\\mu$), boiling point, and melting point compare between *cis*-2-butene and *trans*-2-butene?',
    back: '- **Dipole moment:** *cis* ($\\mu > 0$) $>$ *trans* ($\\mu = 0$, dipoles cancel).\n- **Boiling point:** *cis* ($3.7^\\circ\\text{C}$) $>$ *trans* ($0.9^\\circ\\text{C}$) due to stronger dipole-dipole forces.\n- **Melting point:** *trans* ($-106^\\circ\\text{C}$) $>$ *cis* ($-139^\\circ\\text{C}$) due to symmetric tighter crystal packing!\n\n*Trap:* If the two groups have **opposite** inductive directions (e.g., 1-chloropropene: $-\\text{CH}_3$ $+I$, $-\\text{Cl}$ $-I$), then **$\\mu_{\\text{trans}} > \\mu_{\\text{cis}}$**!'
  },
  {
    id: 'chem-goc-30',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'What is the exact necessary and sufficient condition for a molecule to be optically active (chiral)?',
    back: 'A molecule is chiral (non-superimposable on its mirror image) iff it lacks ALL **improper axes of symmetry ($S_n$)** — in JEE practice, check for absence of:\n1. **Plane of Symmetry (POS / $\\sigma$)**\n2. **Center of Symmetry (COS / $i$)**\n3. **Alternating Axis of Symmetry ($S_n$)**.\n\n*Note:* A molecule CAN have an axis of symmetry ($C_n$) and still be optically active (e.g., *trans*-1,2-dimethylcyclopropane has $C_2$ yet is chiral!).'
  },
  {
    id: 'chem-goc-31',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Shortcut',
    front: 'State the quick rule to assign $R/S$ configuration directly on a Fischer projection.',
    back: 'Rank the 4 groups $1 > 2 > 3 > 4$ by CIP rules and trace $1 \\to 2 \\to 3$:\n- **Priority 4 on VERTICAL bond (top or bottom):** Clockwise $= R$, Anti-clockwise $= S$.\n- **Priority 4 on HORIZONTAL bond (left or right):** REVERSE it! Clockwise $= S$, Anti-clockwise $= R$.\n\n*Fischer manipulation rules:* One odd interchange reverses $R \\leftrightarrow S$; an even number of interchanges (or $180^\\circ$ in-plane rotation) retains configuration; $90^\\circ$ rotation inverts it!'
  },
  {
    id: 'chem-goc-32',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Distinguish between Enantiomers, Diastereomers, *Meso* compounds, and Racemic mixtures.',
    back: '- **Enantiomers:** Non-superimposable mirror images; identical BP, MP, solubility; equal & opposite optical rotation ($+\\theta, -\\theta$).\n- **Diastereomers:** Stereoisomers that are NOT mirror images (includes GI); DIFFERENT BP, MP, solubility (separable by distillation/crystallization).\n- ***Meso* compound:** Has $\\ge 2$ chiral centers yet optically INACTIVE due to POS/COS (**internal compensation**; achiral, cannot be resolved).\n- **Racemic mixture ($\\pm$ or *dl*):** Equimolar ($50:50$) mixture of enantiomers; optically inactive by **external compensation** (resolvable).'
  },
  {
    id: 'chem-goc-33',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Formula',
    front: 'Give the formulas for total optical isomers ($a$ active + $m$ *meso*) of a molecule with $n$ chiral centers.',
    back: '1. **Unsymmetrical molecule:** Active $a = 2^n$, Meso $m = 0$, Total $= 2^n$.\n2. **Symmetrical molecule, $n$ EVEN** (e.g., tartaric acid, $n=2$):\n   - $a = 2^{n-1}$, $m = 2^{(n/2)-1}$, Total $= 2^{n-1} + 2^{(n/2)-1}$ (for $n=2$: $2 + 1 = 3$).\n3. **Symmetrical molecule, $n$ ODD** (e.g., $n=3$):\n   - $a = 2^{n-1} - 2^{(n-1)/2}$, $m = 2^{(n-1)/2}$, Total $= 2^{n-1}$ (for $n=3$: $2 + 2 = 4$).'
  },
  {
    id: 'chem-goc-34',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'JEE Trap',
    front: 'Name three classes of molecules that are OPTICALLY ACTIVE despite having ZERO chiral carbon atoms.',
    back: '1. **Allenes / even cumulenes** ($\\text{abC=C=Cab}$, $a \\neq b$): terminal planes are perpendicular ($90^\\circ$) $\\implies$ no POS/COS.\n2. **Ortho-substituted biphenyls** (atropisomerism): bulky *ortho* groups restrict C–C rotation and each ring lacks symmetry ($a \\neq b$ on both rings).\n3. **Substituted spiro compounds** (e.g., spiro[3.3]heptane-2,6-dicarboxylic acid) and **alkylidenecycloalkanes** (e.g., 4-methylcyclohexylideneacetic acid).'
  },
  {
    id: 'chem-goc-35',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Compare the conformers of *n*-butane ($\\text{C2--C3}$ rotation). When is the GAUCHE conformer more stable than ANTI?',
    back: '**Normal *n*-butane stability:** $\\text{Anti } (180^\\circ) > \\text{Gauche } (60^\\circ, +3.8\\text{ kJ/mol}) > \\text{Partially eclipsed } (120^\\circ) > \\text{Fully eclipsed } (0^\\circ, +19\\text{ kJ/mol})$.\n(In ethane, staggered beats eclipsed by $12.5\\text{ kJ/mol}$ torsional strain.)\n\n**Gauche $>$ Anti exceptions:**\n- **Intramolecular H-bonding:** $\\text{HO-CH}_2\\text{-CH}_2\\text{-OH}$ (ethylene glycol), $\\text{F-CH}_2\\text{-CH}_2\\text{-OH}$, $\\text{H}_2\\text{N-CH}_2\\text{-CH}_2\\text{-OH}$.\n- **Gauche effect** (hyperconjugation $\\sigma_{\\text{C-H}} \\to \\sigma^*_{\\text{C-F}}$): 1,2-difluoroethane ($\\text{FCH}_2\\text{CH}_2\\text{F}$).'
  },
  {
    id: 'chem-goc-36',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'GOC, Electronic Effects & Isomerism',
    tag: 'Concept',
    front: 'Rank the conformations of cyclohexane by stability and state the rule for substituted chair conformers.',
    back: '**Cyclohexane stability:** $\\text{Chair} > \\text{Twist-boat} > \\text{Boat} > \\text{Half-chair}$.\n- Chair is angle-strain-free and completely staggered; boat suffers flagpole H–H steric clash and eclipsing.\n- During **ring flip**, every axial bond becomes equatorial and vice versa (while *up* stays *up*, *down* stays *down*).\n- **Substituent rule:** Bulkier groups strongly prefer the **equatorial** position to avoid 1,3-diaxial repulsions (a *tert*-butyl group locks the ring in the equatorial chair!).'
  },

  // =========================================================================
  // CHAPTER 2: Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene) (36 cards)
  // =========================================================================
  {
    id: 'chem-hydrocarbons-01',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Write the Wurtz reaction and explain its three key JEE limitations.',
    back: '$2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R} + 2\\text{NaX}$\n\n**Limitations:**\n1. **Unsymmetrical alkanes** ($\\text{RX} + \\text{R\'X}$) give a difficult-to-separate mixture of 3 alkanes ($\\text{R-R}, \\text{R\'-R\'}, \\text{R-R\'}$).\n2. **Methane ($\\text{CH}_4$)** cannot be prepared (product has $\\ge 2$ carbons).\n3. **$3^\\circ$ alkyl halides** fail — they undergo disproportionation/elimination to give alkenes instead of coupling!'
  },
  {
    id: 'chem-hydrocarbons-02',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is the Corey-House synthesis and why is it superior to the Wurtz reaction?',
    back: '$\\text{R}_2\\text{CuLi} \\text{ (Gilman reagent)} + \\text{R\'-X} \\xrightarrow{\\text{ether}} \\text{R-R\'} + \\text{R-Cu} + \\text{LiX}$\n\n- Best method for **unsymmetrical alkanes** (even odd-carbon alkanes) with zero side-coupling.\n- **Substrate requirement:** $\\text{R\'-X}$ must be $1^\\circ$ (or $\\text{CH}_3\\text{X}$ / vinyl / aryl) because it attacks via $\\text{S}_\\text{N}2$; the $2^\\circ/3^\\circ$ group should be placed in $\\text{R}_2\\text{CuLi}$!'
  },
  {
    id: 'chem-hydrocarbons-03',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'In Kolbe\'s electrolysis of aqueous $\\text{RCOONa}$, what products form at the ANODE and CATHODE, and how does the solution pH change?',
    back: '- **Anode (oxidation):** $2\\text{RCOO}^- \\to 2\\text{R}^\\bullet + 2\\text{CO}_2\\uparrow + 2e^- \\implies \\mathbf{\\text{R-R} + \\text{CO}_2}$ (via free radical!).\n- **Cathode (reduction):** $2\\text{H}_2\\text{O} + 2e^- \\to \\mathbf{\\text{H}_2\\uparrow + 2\\text{OH}^-}$.\n- **pH increases** over time due to $\\text{NaOH}$ formation.\n- *Facts:* Cannot make $\\text{CH}_4$; potassium succinate gives **ethene**; potassium maleate/fumarate gives **ethyne**!'
  },
  {
    id: 'chem-hydrocarbons-04',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is soda-lime decarboxylation, its reactive intermediate, and what determines its rate?',
    back: '$\\text{R-COONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\,\\Delta} \\text{R-H} + \\text{Na}_2\\text{CO}_3$\n\n- Product alkane has **1 carbon LESS** than the parent acid (step-down reaction); $\\text{CaO}$ keeps $\\text{NaOH}$ dry and lowers fusion risk.\n- **Intermediate:** Carbanion ($\\text{R}^-$) $\\implies$ rate $\\propto$ stability of $\\text{R}^-$ (EWG on $\\alpha$-C accelerates decarboxylation; $\\beta$-keto acids decarboxylate just on mild heating!).'
  },
  {
    id: 'chem-hydrocarbons-05',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'NCERT Fact',
    front: 'Compare free-radical halogenation of alkanes with $\\text{F}_2, \\text{Cl}_2, \\text{Br}_2, \\text{I}_2$. Why does iodination require $\\text{HIO}_3$ or $\\text{HNO}_3$?',
    back: '**Reactivity:** $\\text{F}_2 \\text{ (explosive)} > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2 \\text{ (very slow, reversible)}$.\n\n- Iodination ($\\text{CH}_4 + \\text{I}_2 \\rightleftharpoons \\text{CH}_3\\text{I} + \\text{HI}$) is endothermic and **reversible** because $\\text{HI}$ is a strong reducing agent that reduces $\\text{CH}_3\\text{I}$ back to $\\text{CH}_4$.\n- Adding an oxidizing agent like **$\\text{HIO}_3$ or conc. $\\text{HNO}_3$** destroys $\\text{HI}$ ($5\\text{HI} + \\text{HIO}_3 \\to 3\\text{I}_2 + 3\\text{H}_2\\text{O}$), driving the reaction forward!'
  },
  {
    id: 'chem-hydrocarbons-06',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'Compare the selectivity of $\\text{Cl}_2/h\\nu$ vs $\\text{Br}_2/h\\nu$ for abstracting $1^\\circ : 2^\\circ : 3^\\circ$ hydrogens in isobutane.',
    back: '- **Chlorination** (reactive, unselective): $1^\\circ : 2^\\circ : 3^\\circ = \\mathbf{1 : 3.8 : 5}$.\n  - In isobutane ($9\\times 1^\\circ\\text{ H}, 1\\times 3^\\circ\\text{ H}$): $1^\\circ$ product $= 9\\times 1 = 9$ (**64% major!**) vs $3^\\circ$ product $= 1\\times 5 = 5$ (36%)!\n- **Bromination** (less reactive, highly selective): $1^\\circ : 2^\\circ : 3^\\circ = \\mathbf{1 : 82 : 1600}$.\n  - In isobutane: $3^\\circ$ bromide is **$>99\\%$ major**!\n\n*Rule:* Always multiply (number of H) $\\times$ (relative reactivity) for chlorination!'
  },
  {
    id: 'chem-hydrocarbons-07',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'When does dehydrohalogenation of an alkyl halide give the Saytzeff (Zaitsev) alkene vs the Hofmann alkene?',
    back: '$\\text{R-CH}_2\\text{-CHX-CH}_3 + \\text{alc. KOH} \\xrightarrow{\\Delta} \\text{alkene} + \\text{KX} + \\text{H}_2\\text{O}$\n\n- **Saytzeff (more substituted, more $\\alpha$-H) major:** Small base ($\\text{KOH}, \\text{EtO}^-$) + good leaving group ($\\text{I}, \\text{Br}, \\text{Cl}$).\n- **Hofmann (less substituted, terminal) major:**\n  1. **Bulky base** ($t\\text{-BuOK}$, $\\text{Et}_3\\text{N}$)\n  2. **Poor leaving group** ($\\text{R-F}$, $-\\text{NR}_3^+$, $-\\text{SR}_2^+$).'
  },
  {
    id: 'chem-hydrocarbons-08',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Explain the mechanism, ease of reaction, and rearrangement trap in acid-catalyzed dehydration of alcohols.',
    back: '$\\text{ROH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4\\text{ or H}_3\\text{PO}_4,\\,\\Delta} \\text{Alkene} + \\text{H}_2\\text{O}$\n\n- **Mechanism:** $\\text{E}1$ via **carbocation** intermediate ($\\text{RDS} =$ loss of $\\text{H}_2\\text{O}$).\n- **Ease of dehydration:** $3^\\circ > 2^\\circ > 1^\\circ$ (faster for more stable carbocation).\n- **Rearrangement trap:** 3,3-dimethylbutan-2-ol rearranges via 1,2-methyl shift to give **2,3-dimethylbut-2-ene** (tetrasubstituted) as the major product!'
  },
  {
    id: 'chem-hydrocarbons-09',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'How do Lindlar\'s catalyst and Birch reduction differ in the partial hydrogenation of an internal alkyne $\\text{R-C}\\equiv\\text{C-R\'}$?',
    back: '1. **Lindlar\'s catalyst** ($\\text{H}_2$, $\\text{Pd/CaCO}_3$ or $\\text{Pd/BaSO}_4$ poisoned with quinoline/S; or $\\text{P-2}$ Ni): ***syn*-addition** $\\implies$ ***cis*-alkene**.\n2. **Birch reduction** ($\\text{Na/liq. NH}_3$): radical-anion *anti*-addition $\\implies$ ***trans*-alkene**.\n\n*Trap:* Terminal alkynes ($\\text{R-C}\\equiv\\text{CH}$) do NOT reduce with $\\text{Na/liq. NH}_3$ — they form sodium acetylide ($\\text{R-C}\\equiv\\text{C}^-\\text{Na}^+ + \\frac{1}{2}\\text{H}_2$) instead!'
  },
  {
    id: 'chem-hydrocarbons-10',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'State Markovnikov\'s rule for $\\text{HX}$ addition to an unsymmetrical alkene and its carbocation rearrangement trap.',
    back: '**Markovnikov\'s rule:** Proton ($\\text{H}^+$) adds to the $\\text{C=C}$ carbon that generates the **more stable carbocation** (usually the carbon with more H atoms), followed by $\\text{X}^-$ attack.\n\n- **Reactivity of HX:** $\\text{HI} > \\text{HBr} > \\text{HCl} \\gg \\text{HF}$.\n- **Trap:** $\\text{3-methylbut-1-ene} + \\text{HCl}$ forms a $2^\\circ$ cation that undergoes a 1,2-hydride shift to a $3^\\circ$ cation $\\implies$ major product is **2-chloro-2-methylbutane** (NOT 2-chloro-3-methylbutane)!'
  },
  {
    id: 'chem-hydrocarbons-11',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'Why does the Peroxide (Kharash) Anti-Markovnikov effect work ONLY with $\\text{HBr}$, and NOT with $\\text{HCl}$ or $\\text{HI}$?',
    back: '$\\text{R-CH=CH}_2 + \\text{HBr} \\xrightarrow{\\text{ROOR}} \\text{R-CH}_2\\text{-CH}_2\\text{Br}$ (free-radical chain mechanism via $\\text{Br}^\\bullet$ adding first to form the more stable $2^\\circ/3^\\circ$ radical; NO rearrangement).\n\nBoth propagation steps must be exothermic:\n- **$\\text{HCl}$:** H-abstraction from strong $\\text{H-Cl}$ bond is **endothermic**.\n- **$\\text{HI}$:** Addition of $\\text{I}^\\bullet$ to $\\text{C=C}$ is **endothermic** ($\\text{I}^\\bullet$ dimerizes to $\\text{I}_2$ instead).\n- Only **$\\text{HBr}$** has both propagation steps exothermic!'
  },
  {
    id: 'chem-hydrocarbons-12',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Compare the three hydration methods of an unsymmetrical alkene ($\\text{R-CH=CH}_2$): $\\text{H}_3\\text{O}^+$, OM-DM, and HBO.',
    back: '1. **Acid hydration ($\\text{H}^+/\\text{H}_2\\text{O}$):** Markovnikov, carbocation intermediate $\\implies$ **rearrangement POSSIBLE**.\n2. **Oxymercuration-Demercuration ($\\text{Hg(OAc)}_2/\\text{H}_2\\text{O}$, then $\\text{NaBH}_4/\\text{OH}^-$):** **Markovnikov**, cyclic mercurinium ion $\\implies$ **NO rearrangement**.\n3. **Hydroboration-Oxidation ($\\text{BH}_3\\cdot\\text{THF}$, then $\\text{H}_2\\text{O}_2/\\text{OH}^-$):** **Anti-Markovnikov**, *syn*-addition $\\implies$ **NO rearrangement**.'
  },
  {
    id: 'chem-hydrocarbons-13',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is the stereochemistry and isotopic outcome of Oxymercuration-Demercuration (OM-DM) using $\\text{NaBD}_4$?',
    back: '- Step 1: $\\text{Hg(OAc)}^+$ forms a bridged **mercurinium ion**; $\\text{H}_2\\text{O}$ attacks the more substituted carbon from the **anti** side (Markovnikov, zero rearrangement).\n- Step 2: $\\text{NaBH}_4$ (or $\\text{NaBD}_4$) replaces $-\\text{HgOAc}$ with $-\\text{H}$ (or $-\\text{D}$) at the **less substituted carbon**.\n- If solvent is $\\text{ROH}$ instead of $\\text{H}_2\\text{O}$ (alkoxymercuration), it produces a Markovnikov **ether**!'
  },
  {
    id: 'chem-hydrocarbons-14',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Explain the mechanism and stereochemistry of Hydroboration-Oxidation (HBO) of alkenes.',
    back: '$3\\text{R-CH=CH}_2 + \\text{BH}_3 \\xrightarrow{\\text{THF}} (\\text{RCH}_2\\text{CH}_2)_3\\text{B} \\xrightarrow{\\text{H}_2\\text{O}_2/\\text{OH}^-} 3\\text{R-CH}_2\\text{CH}_2\\text{OH}$\n\n- Proceeds via a **4-membered cyclic transition state** (no carbocation $\\implies$ **NO rearrangement**).\n- Boron adds to the **less sterically hindered** carbon; H from $\\text{BH}_3$ adds to the more substituted carbon (**syn-addition**).\n- Oxidation replaces $\\text{C-B}$ with $\\text{C-OH}$ with **retention** of configuration (overall *syn* Anti-Markovnikov hydration).'
  },
  {
    id: 'chem-hydrocarbons-15',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Describe the mechanism and visual test for $\\text{Br}_2/\\text{CCl}_4$ addition to alkenes.',
    back: '- **Test:** Reddish-brown $\\text{Br}_2/\\text{CCl}_4$ is **decolorized** by alkenes/alkynes (NOT by benzene without Lewis acid).\n- **Mechanism:** Electrophilic addition via a **cyclic bromonium ion** intermediate (no carbocation rearrangement!).\n- **Stereochemistry:** Backside $\\text{Br}^-$ attack gives strict ***anti*-addition** (vicinal dibromide).'
  },
  {
    id: 'chem-hydrocarbons-16',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Shortcut',
    front: 'What is the JEE stereochemistry shortcut for predicting *meso* vs *racemic* ($\\pm$) products on *syn*/*anti* addition to symmetrical *cis*/*trans* alkenes?',
    back: 'Memorize **CAR / TAM** and **CSM / TAR** (for symmetrical alkenes adding two identical groups like $\\text{Br}_2$ or $\\text{OH}, \\text{OH}$):\n- **C**is + **A**nti $\\to$ **R**acemic ($\\pm$) (e.g., *cis*-2-butene $+ \\text{Br}_2/\\text{CCl}_4 \\to dl$-2,3-dibromobutane)\n- **T**rans + **A**nti $\\to$ **M**eso (e.g., *trans*-2-butene $+ \\text{Br}_2/\\text{CCl}_4 \\to$ *meso*-2,3-dibromobutane)\n- **C**is + **S**yn $\\to$ **M**eso (e.g., *cis*-2-butene $+ \\text{cold KMnO}_4 \\to$ *meso*-diol)\n- **T**rans + **S**yn $\\to$ **R**acemic ($\\pm$).'
  },
  {
    id: 'chem-hydrocarbons-17',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'How do $\\text{Br}_2/\\text{H}_2\\text{O}$ (halohydrin) and NBS ($h\\nu$/peroxide) react differently with propene?',
    back: '1. **$\\text{Br}_2/\\text{H}_2\\text{O}$ (electrophilic *anti*-addition):** Forms bromohydrin $\\text{CH}_3\\text{-CH(OH)-CH}_2\\text{Br}$ ($-\\text{OH}$ on more substituted C, $-\\text{Br}$ on less substituted C).\n2. **NBS ($N$-bromosuccinimide, $h\\nu$ or $\\text{ROOR}$):** Provides low steady concentration of $\\text{Br}_2$ for **allylic free-radical substitution** $\\implies$ $\\text{Br-CH}_2\\text{-CH=CH}_2$ (3-bromopropene, double bond stays intact!). Also brominates benzylic positions.'
  },
  {
    id: 'chem-hydrocarbons-18',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Compare *syn*-hydroxylation (Baeyer\'s reagent / $\\text{OsO}_4$) versus *anti*-hydroxylation (peracid) of alkenes.',
    back: '- ***Syn*-diol:** **Baeyer\'s reagent** (cold, dilute, alkaline $1\\%\\,\\text{KMnO}_4$ — purple color discharges with brown $\\text{MnO}_2$ ppt!) OR $\\text{OsO}_4/\\text{NaHSO}_3$. Both go via cyclic manganate/osmate ester.\n- ***Anti*-diol:** Peroxyacid ($\\text{RCO}_3\\text{H}$ or $m$-CPBA) forms an **epoxide** (*syn*), followed by $\\text{H}_3\\text{O}^+$ backside ring opening $\\implies$ overall ***anti*-1,2-diol**.'
  },
  {
    id: 'chem-hydrocarbons-19',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Shortcut',
    front: 'What is the shortcut for Reductive Ozonolysis ($\\text{O}_3$, then $\\text{Zn/H}_2\\text{O}$ or $\\text{Me}_2\\text{S}$) of alkenes and alkynes?',
    back: '- **Alkenes:** Cleave $\\text{C=C}$ completely and put $=\\text{O}$ on both broken ends!\n  - $=\\text{CH}_2 \\to \\text{HCHO}$; $=\\text{CHR} \\to \\text{RCHO}$; $=\\text{CR}_2 \\to \\text{R}_2\\text{CO}$.\n  - Example: Benzene $\\xrightarrow{\\text{O}_3, \\text{Zn/H}_2\\text{O}} 3\\text{ OHC-CHO}$ (glyoxal).\n- **Alkynes:** $\\text{R-C}\\equiv\\text{C-R\'} \\xrightarrow{\\text{O}_3, \\text{Zn/H}_2\\text{O}} \\text{R-CO-CO-R\'}$ (1,2-dicarbonyl; if $\\text{H}_2\\text{O}$ without $\\text{Zn}$, cleaves further to $\\text{RCOOH} + \\text{R\'COOH}$!).'
  },
  {
    id: 'chem-hydrocarbons-20',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'How do Oxidative Ozonolysis ($\\text{O}_3/\\text{H}_2\\text{O}_2$) and hot acidic $\\text{KMnO}_4$ cleave an alkene?',
    back: 'Both cleave $\\text{C=C}$ and oxidize any aldehyde fragments further to carboxylic acids (and formaldehyde to $\\text{CO}_2$):\n- $=\\text{CH}_2 \\longrightarrow \\mathbf{\\text{CO}_2 + \\text{H}_2\\text{O}}$\n- $=\\text{CHR} \\longrightarrow \\mathbf{\\text{R-COOH}}$\n- $=\\text{CR}_2 \\longrightarrow \\mathbf{\\text{R}_2\\text{C=O}}$ (ketone, resistant to further oxidation).'
  },
  {
    id: 'chem-hydrocarbons-21',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Why are terminal alkynes ($\\text{R-C}\\equiv\\text{C-H}$) weakly acidic, and what are their diagnostic precipitation tests?',
    back: 'Because the terminal carbon is **$sp$ hybridized ($50\\%\\,s$)**, its high electronegativity stabilizes the acetylide carbanion $\\text{R-C}\\equiv\\text{C}^-$ ($pK_a \\approx 25$).\n\n- Reacts with $\\text{Na}$ or $\\text{NaNH}_2$ (evolves $\\text{H}_2$/$\\text{NH}_3$; does NOT react with aq. $\\text{NaOH}$!).\n- **Ammoniacal $\\text{AgNO}_3$ (Tollens\'):** **White ppt** of $\\text{R-C}\\equiv\\text{CAg}$ (silver acetylide).\n- **Ammoniacal $\\text{Cu}_2\\text{Cl}_2$:** **Red/brick-red ppt** of $\\text{R-C}\\equiv\\text{CCu}$.'
  },
  {
    id: 'chem-hydrocarbons-22',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Shortcut',
    front: 'How can you quickly distinguish between 1-butyne, 2-butyne, and 1-butene in the lab?',
    back: '1. **Ammoniacal $\\text{AgNO}_3$ or $\\text{Cu}_2\\text{Cl}_2$:** ONLY **1-butyne** (terminal alkyne) gives white/red ppt; 2-butyne and 1-butene give NO ppt.\n2. **$\\text{Br}_2/\\text{CCl}_4$:** All three decolorize $\\text{Br}_2$ (alkynes consume 2 mol $\\text{Br}_2$, alkenes 1 mol).\n3. **Ozonolysis (oxidative):** 2-butyne gives only $\\text{CH}_3\\text{COOH}$; 1-butene gives $\\text{EtCOOH} + \\text{CO}_2$.'
  },
  {
    id: 'chem-hydrocarbons-23',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is Kucheroff\'s hydration of alkynes, and why does ONLY ethyne give an aldehyde?',
    back: '$\\text{R-C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\text{ dil. H}_2\\text{SO}_4,\\,333\\text{ K}} [\\text{R-C(OH)=CH}_2] \\xrightarrow{\\text{tautomerism}} \\text{R-CO-CH}_3$\n\n- Follows Markovnikov addition followed by keto-enol tautomerization.\n- **Ethyne** ($\\text{HC}\\equiv\\text{CH}$) $\\to$ **acetaldehyde** ($\\text{CH}_3\\text{CHO}$).\n- **All higher terminal alkynes** $\\to$ **methyl ketones**!\n- *Contrast:* Hydroboration-oxidation of a terminal alkyne ($\\text{R}_2\\text{BH}$, $\\text{H}_2\\text{O}_2/\\text{OH}^-$) gives an **ALDEHYDE** ($\\text{RCH}_2\\text{CHO}$)!'
  },
  {
    id: 'chem-hydrocarbons-24',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'NCERT Fact',
    front: 'What are the products of cyclic trimerization of ethyne and propyne in a red-hot iron tube ($873\\text{ K}$)?',
    back: '- $3\\,\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{red-hot Fe tube},\\,873\\text{ K}} \\mathbf{\\text{Benzene }(\\text{C}_6\\text{H}_6)}$\n- $3\\,\\text{CH}_3\\text{-C}\\equiv\\text{CH} \\xrightarrow{\\text{red-hot Fe tube}} \\mathbf{\\text{Mesitylene}}$ (1,3,5-trimethylbenzene)\n- $4\\,\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{Ni(CN)}_2} \\text{Cyclooctatetraene (COT)}$.'
  },
  {
    id: 'chem-hydrocarbons-25',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'NCERT Fact',
    front: 'What is aromatization (catalytic reforming) of $n$-hexane and $n$-heptane?',
    back: 'Heating $n$-alkanes ($\\ge 6$ carbons) at $773\\text{ K}$, $10\\text{--}20\\text{ atm}$ over $\\text{Cr}_2\\text{O}_3$, $\\text{V}_2\\text{O}_5$, or $\\text{Mo}_2\\text{O}_3$ supported on $\\text{Al}_2\\text{O}_3$ causes cyclization + dehydrogenation:\n- **$n$-Hexane** $\\longrightarrow$ **Benzene** $+ 4\\text{H}_2$\n- **$n$-Heptane** $\\longrightarrow$ **Toluene** $+ 4\\text{H}_2$\n- **$n$-Octane** $\\longrightarrow$ *o*-xylene / ethylbenzene.'
  },
  {
    id: 'chem-hydrocarbons-26',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Concept',
    front: 'Describe the two-step Electrophilic Aromatic Substitution (EAS) mechanism and its Kinetic Isotope Effect (KIE) trap.',
    back: '- **Step 1 (RDS, slow):** Attack of electrophile $\\text{E}^+$ on benzene $\\pi$-cloud breaks aromaticity to form the resonance-stabilized **arenium ion ($\\sigma$-complex / Wheland intermediate)**.\n- **Step 2 (fast):** Loss of $\\text{H}^+$ restores aromaticity.\n- **KIE Trap:** Since $\\text{C-H}$ bond breaks in the FAST step, nitration & halogenation show **NO primary KIE** ($k_\\text{H}/k_\\text{D} \\approx 1$). However, **sulfonation** IS reversible and shows a significant **primary KIE** ($k_\\text{H}/k_\\text{D} > 1$)!'
  },
  {
    id: 'chem-hydrocarbons-27',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Contrast the reaction of benzene with $\\text{Cl}_2$ in the presence of (a) anhyd. $\\text{FeCl}_3$/dark, (b) excess $\\text{Cl}_2/\\text{AlCl}_3$, and (c) $\\text{Cl}_2/\\text{UV light}$ ($500\\text{ K}$).',
    back: '(a) **$\\text{Cl}_2 + \\text{anhyd. FeCl}_3$ (dark):** EAS $\\to$ **chlorobenzene** ($\\text{C}_6\\text{H}_5\\text{Cl}$).\n(b) **Excess $\\text{Cl}_2 + \\text{anhyd. AlCl}_3$ (dark):** Complete EAS $\\to$ **hexachlorobenzene** ($\\text{C}_6\\text{Cl}_6$).\n(c) **Excess $\\text{Cl}_2 + \\text{UV light}$ ($h\\nu, 500\\text{ K}$):** Free-radical ADDITION $\\to$ **benzene hexachloride (BHC / Gammaxene / Lindane, $\\text{C}_6\\text{H}_6\\text{Cl}_6$)**!'
  },
  {
    id: 'chem-hydrocarbons-28',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'In nitration of benzene ($\\text{conc. HNO}_3 + \\text{conc. H}_2\\text{SO}_4$), what is the active electrophile and what acid-base role does $\\text{HNO}_3$ play?',
    back: '$\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightleftharpoons \\mathbf{\\text{NO}_2^+} + \\text{H}_3\\text{O}^+ + 2\\text{HSO}_4^-$\n\n- **Active electrophile:** Linear **nitronium ion** ($\\text{O=N}^+\\text{=O}$, $sp$ hybridized).\n- **JEE Trap:** In this nitrating mixture, $\\text{H}_2\\text{SO}_4$ is the stronger acid and **$\\text{HNO}_3$ acts as a BASE** (proton acceptor)! Total ions formed per $\\text{HNO}_3$ molecule $= 4$ ($i = 4$ in freezing-point depression of $\\text{H}_2\\text{SO}_4$).'
  },
  {
    id: 'chem-hydrocarbons-29',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is unique about sulfonation of benzene with fuming $\\text{H}_2\\text{SO}_4$ (oleum)?',
    back: '$\\text{C}_6\\text{H}_6 + \\text{H}_2\\text{SO}_4(\\text{SO}_3) \\rightleftharpoons \\text{C}_6\\text{H}_5\\text{SO}_3\\text{H} + \\text{H}_2\\text{O}$\n\n1. Active electrophile is **neutral $\\text{SO}_3$**.\n2. It is **REVERSIBLE**: heating $\\text{ArSO}_3\\text{H}$ with **dil. $\\text{H}_2\\text{SO}_4$/superheated steam** causes **desulfonation** back to $\\text{Ar-H}$ (used as a blocking group in synthesis!).\n3. Shows primary kinetic isotope effect ($k_\\text{H}/k_\\text{D} > 1$).'
  },
  {
    id: 'chem-hydrocarbons-30',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'What is the major product when benzene reacts with $n$-propyl chloride ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}$) and anhyd. $\\text{AlCl}_3$?',
    back: '**Isopropylbenzene (Cumene)**, NOT $n$-propylbenzene!\n\n*Reason:* Friedel-Crafts alkylation proceeds via a carbocation; the initial $1^\\circ$ $n$-propyl cation rapidly undergoes a 1,2-hydride shift to the more stable $2^\\circ$ isopropyl cation. (To make $n$-propylbenzene cleanly, do **Friedel-Crafts acylation** with $\\text{CH}_3\\text{CH}_2\\text{COCl}/\\text{AlCl}_3$ followed by Clemmensen/Wolff-Kishner reduction!)'
  },
  {
    id: 'chem-hydrocarbons-31',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Why is Friedel-Crafts Acylation ($\\text{RCOCl}/\\text{anhyd. AlCl}_3$) free from rearrangement and polyacylation?',
    back: '1. **No rearrangement:** The electrophile is the resonance-stabilized **acylium ion** ($\\text{R-C}\\equiv\\text{O}^+ \\leftrightarrow \\text{R-C}^+\\text{=O}$), which does not rearrange.\n2. **No polyacylation:** The introduced acyl group ($-\\text{COR}$) is strongly **$-M$ deactivating**, stopping further substitution.\n3. *Stoichiometry note:* Requires **$> 1$ full equivalent** of $\\text{AlCl}_3$ because $\\text{AlCl}_3$ complexes with the ketone product.'
  },
  {
    id: 'chem-hydrocarbons-32',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'Which substituted benzenes FAIL to undergo Friedel-Crafts alkylation and acylation?',
    back: '1. **Strongly deactivated rings ($-M$ groups):** Nitrobenzene (used as a SOLVENT for FC!), benzonitrile, benzaldehyde, benzoic acid, benzene sulfonic acid, acetophenone.\n2. **Aniline ($-\\text{NH}_2, -\\text{NHR}, -\\text{NR}_2$) and sometimes phenol:** The basic N lone pair forms an acid-base complex with Lewis acid $\\text{AlCl}_3$ ($\\text{Ph-NH}_2^+\\text{-AlCl}_3^-$), converting an activating group into a **strongly deactivating $-I$ group**!'
  },
  {
    id: 'chem-hydrocarbons-33',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Concept',
    front: 'Summarize the three categories of substituent directing effects in EAS of monosubstituted benzenes.',
    back: '1. ***o/p*-directing & Activating:** $-\\text{O}^- > -\\text{NH}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{R} > -\\text{Ph}$ ($+M$ or hyperconjugation).\n2. ***o/p*-directing & Deactivating:** $-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$ ($-I > +M$), $-\\text{NO}$ (nitroso).\n3. ***m*-directing & Deactivating:** $-\\text{NR}_3^+ > -\\text{NO}_2 > -\\text{CF}_3 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOH} > -\\text{COOR}$.\n\nIn disubstituted rings, the **more strongly activating** group controls orientation!'
  },
  {
    id: 'chem-hydrocarbons-34',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'What is the regioselectivity of Birch reduction ($\\text{Na/liq. NH}_3/\\text{EtOH}$) of substituted benzenes?',
    back: 'Converts benzene to **1,4-cyclohexadiene** (unconjugated!).\n- **With EDG** ($-\\text{OMe}, -\\text{Me}$): The double bond stays **ON** the carbon bearing the EDG (EDG destabilizes carbanion at ipso position).\n- **With EWG** ($-\\text{COOH}, -\\text{COR}$): The ipso carbon bearing the EWG gets **REDUCED** ($\\text{C-H}$ formed there; double bonds avoid the EWG carbon, as EWG stabilizes the carbanion at ipso).'
  },
  {
    id: 'chem-hydrocarbons-35',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'JEE Trap',
    front: 'What happens when alkylbenzenes are heated with hot $\\text{KMnO}_4/\\text{H}^+$ (or $\\text{OH}^-$ then $\\text{H}^+$)? State the *tert*-butylbenzene exception!',
    back: 'Regardless of chain length, any alkyl side chain with **at least one benzylic $\\alpha$-H** is completely oxidized to **benzoic acid** ($\\text{Ph-COOH}$):\n- Toluene, ethylbenzene, cumene (isopropylbenzene) $\\xrightarrow{\\text{KMnO}_4, \\Delta} \\mathbf{\\text{Ph-COOH}}$.\n- ***tert*-Butylbenzene ($\\text{Ph-CMe}_3$):** Has **NO benzylic H** $\\implies$ **NO reaction** (resists side-chain oxidation)!'
  },
  {
    id: 'chem-hydrocarbons-36',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)',
    tag: 'Reaction',
    front: 'Contrast chlorination of toluene under (a) $\\text{Cl}_2/\\text{FeCl}_3$ (dark, cold) vs (b) $\\text{Cl}_2/h\\nu$ (or $383\\text{ K}$).',
    back: '- **(a) $\\text{Cl}_2/\\text{FeCl}_3$ (dark):** Ionic EAS $\\implies$ ***o*-chlorotoluene + *p*-chlorotoluene** (*para* major).\n- **(b) $\\text{Cl}_2/h\\nu$ (sunlight/heat):** Free-radical side-chain substitution $\\implies$ **benzyl chloride** ($\\text{PhCH}_2\\text{Cl}$) $\\to$ **benzal chloride** ($\\text{PhCHCl}_2$) $\\to$ **benzotrichloride** ($\\text{PhCCl}_3$).\n\n(Hydrolysis of $\\text{PhCHCl}_2$ gives benzaldehyde; hydrolysis of $\\text{PhCCl}_3$ gives benzoic acid!)'
  },

  // =========================================================================
  // CHAPTER 3: Haloalkanes & Haloarenes (36 cards)
  // =========================================================================
  {
    id: 'chem-haloalkanes-01',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'How are chloroalkanes prepared using Lucas reagent ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$), and what is the reactivity order of alcohols?',
    back: '$\\text{R-OH} + \\text{HCl} \\xrightarrow{\\text{anhyd. ZnCl}_2} \\text{R-Cl} + \\text{H}_2\\text{O}$\n\n- $\\text{ZnCl}_2$ coordinates to $-\\text{OH}$ oxygen to turn it into a good leaving group.\n- **Reactivity order:** $\\text{allyl/benzyl} \\approx 3^\\circ > 2^\\circ > 1^\\circ$ ($3^\\circ$ reacts even with conc. $\\text{HCl}$ alone at RT; $1^\\circ$ requires heating with $\\text{ZnCl}_2$).'
  },
  {
    id: 'chem-haloalkanes-02',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'Why is Darzen\'s method ($\\text{ROH} + \\text{SOCl}_2$) best for preparing $\\text{R-Cl}$, and how does **pyridine** invert its stereochemistry?',
    back: '$\\text{ROH} + \\text{SOCl}_2 \\to \\text{RCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$ (both byproducts are escaping gases $\\implies$ pure $\\text{RCl}$!).\n\n**Stereochemistry trap:**\n- **WITHOUT pyridine** (neat / ether): Proceeds via **$\\text{S}_\\text{N}i$** (intramolecular front-side attack from chlorosulfite) $\\implies$ **RETENTION** of configuration!\n- **WITH pyridine:** Pyridine traps $\\text{HCl}$ to give free $\\text{Cl}^-$, which attacks via **$\\text{S}_\\text{N}2$** $\\implies$ **INVERSION** of configuration!'
  },
  {
    id: 'chem-haloalkanes-03',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'Compare the reactions of alcohols with $\\text{PCl}_5$, $\\text{PCl}_3$, and red $\\text{P}/\\text{X}_2$ ($\\text{Br}_2, \\text{I}_2$).',
    back: '- $\\text{ROH} + \\text{PCl}_5 \\to \\text{RCl} + \\mathbf{\\text{POCl}_3} + \\text{HCl}$\n- $3\\text{ROH} + \\text{PCl}_3 \\to 3\\text{RCl} + \\mathbf{\\text{H}_3\\text{PO}_3}$ (phosphorous acid)\n- $3\\text{ROH} + \\text{P} + \\frac{3}{2}\\text{X}_2 \\to 3\\text{RX} + \\text{H}_3\\text{PO}_3$ ($\\text{PBr}_3/\\text{PI}_3$ generated *in situ*).\n\nAll proceed with inversion ($\\text{S}_\\text{N}2$) for chiral $2^\\circ$ alcohols and generally avoid carbocation rearrangements.'
  },
  {
    id: 'chem-haloalkanes-04',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'Write the Finkelstein halogen-exchange reaction and explain what drives it forward.',
    back: '$\\text{R-Cl (or R-Br)} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaCl}\\downarrow \\text{ (or NaBr}\\downarrow)$\n\n- **Mechanism:** $\\text{S}_\\text{N}2$ (Walden inversion!).\n- **Driving force:** By Le Chatelier\'s principle, $\\text{NaI}$ is **soluble** in dry acetone, whereas $\\text{NaCl}$ and $\\text{NaBr}$ are **insoluble** and precipitate out!'
  },
  {
    id: 'chem-haloalkanes-05',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'What is the Swarts reaction and what reagents are used?',
    back: '$\\text{R-Br (or R-Cl)} + \\text{AgF} \\xrightarrow{\\Delta} \\text{R-F} + \\text{AgBr}\\downarrow$\n\n- Best method for synthesizing **alkyl fluorides** (direct fluorination of alkanes is explosive!).\n- Alternative metallic fluorides: $\\text{Hg}_2\\text{F}_2$, $\\text{CoF}_2$, $\\text{SbF}_3$ (with $\\text{SbCl}_5$ catalyst for Freons).'
  },
  {
    id: 'chem-haloalkanes-06',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'Write the Hunsdiecker reaction, its mechanism, and the alkyl reactivity order.',
    back: '$\\text{R-COOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4,\\,\\Delta} \\text{R-Br} + \\text{CO}_2\\uparrow + \\text{AgBr}\\downarrow$\n\n- **Mechanism:** Free radical decarboxylation (1 carbon LESS than the acid).\n- **Yield order:** $1^\\circ > 2^\\circ > 3^\\circ$ (also works for aryl silver salts!).\n- *Trap:* With **$\\text{I}_2$** instead of $\\text{Br}_2$, $2\\text{RCOOAg} + \\text{I}_2 \\to \\mathbf{\\text{RCOOR}}$ (ester — **Birnbaum-Simonini reaction**!).'
  },
  {
    id: 'chem-haloalkanes-07',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'State the dipole moment order of methyl halides ($\\text{CH}_3\\text{X}$) and the boiling point / density trends of haloalkanes.',
    back: '- **Dipole moment trap:** $\\mathbf{\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}}$! (Even though $\\text{F}$ is more EN, $\\text{C-Cl}$ bond length $d$ is much larger, so $\\mu = q\\cdot d$ is highest for $\\text{CH}_3\\text{Cl}$!)\n- **Boiling point:** $\\text{RI} > \\text{RBr} > \\text{RCl} > \\text{RF}$ (higher molar mass/van der Waals); branching lowers BP.\n- **Melting point of dichlorobenzenes:** *para* $>$ *ortho* $>$ *meta* (symmetry packing!).\n- **Water solubility:** Insoluble despite polarity (cannot form H-bonds with water).'
  },
  {
    id: 'chem-haloalkanes-08',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'Summarize all key kinetic, mechanistic, and stereochemical features of an $\\text{S}_\\text{N}1$ reaction.',
    back: '- **Steps:** 2 steps; Step 1 (ionization to **planar $sp^2$ carbocation**) is RDS.\n- **Rate law:** $\\text{Rate} = k[\\text{R-X}]$ (1st order; **independent** of $[\\text{Nu}^-]$).\n- **Stereochemistry:** **Racemization** (front + back attack on planar carbocation; in reality slight excess of inversion due to intimate ion-pair shielding!).\n- **Rearrangement:** YES (hydride/methyl/ring expansion).\n- **Favored by:** $3^\\circ$/benzyl/allyl $\\text{RX}$, polar **protic** solvent, weak nucleophile.'
  },
  {
    id: 'chem-haloalkanes-09',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'Summarize all key kinetic, mechanistic, and stereochemical features of an $\\text{S}_\\text{N}2$ reaction.',
    back: '- **Steps:** 1 concerted step via a **pentacoordinate trigonal-bipyramidal transition state** (no intermediate!).\n- **Rate law:** $\\text{Rate} = k[\\text{R-X}][\\text{Nu}^-]$ (2nd order).\n- **Stereochemistry:** **100% Walden inversion** (strict backside attack, umbrella flip).\n- **Rearrangement:** NEVER.\n- **Favored by:** $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ$ (sterics!), strong unhindered nucleophile, polar **aprotic** solvent (DMSO, DMF, acetone).'
  },
  {
    id: 'chem-haloalkanes-10',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Graph',
    front: 'Compare the potential energy vs reaction coordinate profiles of $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$ reactions.',
    back: '- **$\\text{S}_\\text{N}1$ (solid curve):** **2 transition states** (2 humps) with an energy valley in between representing the **carbocation intermediate**; 1st hump is higher (RDS).\n- **$\\text{S}_\\text{N}2$ (dashed curve):** **Single transition state** (1 hump), zero intermediates.',
    diagram: 'chem-sn1-sn2'
  },
  {
    id: 'chem-haloalkanes-11',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Diagram',
    front: 'Examine the two energy profiles shown. Which curve corresponds to a reaction whose rate doubles when $[\\text{Nu}^-]$ is doubled, and which yields racemization?',
    back: '- **Dashed single-hump curve ($\\text{S}_\\text{N}2$):** Rate $= k[\\text{RX}][\\text{Nu}^-]$ $\\implies$ rate **doubles** when $[\\text{Nu}^-]$ is doubled; gives 100% Walden inversion.\n- **Solid two-hump curve ($\\text{S}_\\text{N}1$):** Rate $= k[\\text{RX}]$ (independent of $[\\text{Nu}^-]$); proceeds via planar carbocation valley $\\implies$ **racemization**.',
    frontDiagram: 'chem-sn1-sn2'
  },
  {
    id: 'chem-haloalkanes-12',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'Compare substrate reactivity orders in $\\text{S}_\\text{N}1$ vs $\\text{S}_\\text{N}2$ for standard alkyl halides.',
    back: '- **$\\text{S}_\\text{N}1$ (electronic / carbocation stability):**\n  $\\text{Ph}_3\\text{CX} > \\text{Ph}_2\\text{CHX} > 3^\\circ > \\text{benzyl} > \\text{allyl} > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$\n- **$\\text{S}_\\text{N}2$ (steric hindrance):**\n  $\\text{CH}_3\\text{X} > 1^\\circ\\,(\\text{EtX}) > 2^\\circ\\,(i\\text{-PrX}) \\gg 3^\\circ\\,(t\\text{-BuX, virtually unreactive!})$\n\n*Bonus:* $\\alpha$-haloketones ($\\text{PhCOCH}_2\\text{Br}$) are **extraordinarily fast in $\\text{S}_\\text{N}2$** (carbonyl $\\pi^*$ stabilizes the TS!).'
  },
  {
    id: 'chem-haloalkanes-13',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'What is the leaving group reactivity order in BOTH $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$ reactions?',
    back: '$\\text{R-OTs (tosylate)} > \\text{R-I} > \\text{R-Br} > \\text{R-Cl} \\gg \\text{R-F}$\n\n- **Rule:** A **weaker base** is a **better leaving group** (conjugate base of a stronger acid).\n- Because $\\text{C-X}$ breaks in the RDS of BOTH $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$, better leaving groups accelerate BOTH mechanisms!'
  },
  {
    id: 'chem-haloalkanes-14',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'How do Polar Protic vs Polar Aprotic solvents control $\\text{S}_\\text{N}1$ vs $\\text{S}_\\text{N}2$ pathways?',
    back: '- **Polar Protic** ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{HCOOH}, \\text{CH}_3\\text{COOH}$): Have acidic H; solvate BOTH cations and anions (via H-bonding) $\\implies$ stabilize developing carbocation & $\\text{X}^-$ $\\implies$ strongly favor **$\\text{S}_\\text{N}1$**.\n- **Polar Aprotic** (DMSO, DMF, acetone, $\\text{CH}_3\\text{CN}$, HMPA): Solvate cations only, leaving nucleophilic anions **naked & hyper-reactive** $\\implies$ strongly favor **$\\text{S}_\\text{N}2$**.'
  },
  {
    id: 'chem-haloalkanes-15',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'How does the nucleophilicity order of halide ions ($\\text{F}^-, \\text{Cl}^-, \\text{Br}^-, \\text{I}^-$) reverse between polar protic and polar aprotic solvents?',
    back: '- **Polar Protic solvent** ($\\text{H}_2\\text{O}, \\text{EtOH}$): $\\mathbf{\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-}$\n  *(Small $\\text{F}^-$ is heavily caged by H-bonds, lowering its mobility/nucleophilicity!)*\n- **Polar Aprotic solvent** (DMSO, DMF, acetone): $\\mathbf{\\text{F}^- > \\text{Cl}^- > \\text{Br}^- > \\text{I}^-}$\n  *(Anions are unsolvated, so nucleophilicity mirrors basicity!)*'
  },
  {
    id: 'chem-haloalkanes-16',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'Why are allylic ($\\text{CH}_2\\text{=CH-CH}_2\\text{X}$) and benzylic ($\\text{PhCH}_2\\text{X}$) halides exceptionally reactive in BOTH $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$?',
    back: '- **In $\\text{S}_\\text{N}1$:** Form **resonance-stabilized** allyl and benzyl carbocations $\\implies$ react rapidly with $\\text{AgNO}_3/\\text{EtOH}$.\n- **In $\\text{S}_\\text{N}2$:** $1^\\circ$ carbon has minimal steric hindrance AND the adjacent $\\pi$-system overlaps with the $p$-orbital of the pentacoordinate transition state, lowering $E_a$!'
  },
  {
    id: 'chem-haloalkanes-17',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'Why are vinyl halides, aryl halides, and bridgehead halides (like 1-bromobicyclo[2.2.1]heptane) UNREACTIVE toward BOTH $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$?',
    back: '1. **Vinyl / Aryl halides:** Partial double-bond character ($+M$) + strong $sp^2\\text{ C-X}$ bond; cannot form unstable vinyl/phenyl cation (no $\\text{S}_\\text{N}1$), and $\\pi$-cloud blocks backside attack (no $\\text{S}_\\text{N}2$).\n2. **Bridgehead halides:** Rigid cage blocks backside attack (no $\\text{S}_\\text{N}2$), AND the bridgehead carbon cannot flatten to a planar $sp^2$ carbocation (**Bredt\'s rule**, no $\\text{S}_\\text{N}1$!).'
  },
  {
    id: 'chem-haloalkanes-18',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'Neopentyl bromide, $(\\text{CH}_3)_3\\text{C-CH}_2\\text{Br}$, is a $1^\\circ$ halide — why is it $10^5$ times SLOWER than ethyl bromide in $\\text{S}_\\text{N}2$?',
    back: 'The bulky $\\beta$-*tert*-butyl group creates severe **steric crowding** blocking backside nucleophilic approach in $\\text{S}_\\text{N}2$!\n\nWhen forced into solvolysis ($\\text{S}_\\text{N}1$, e.g., with $\\text{AgNO}_3/\\text{EtOH}$), it undergoes concerted 1,2-methyl shift to yield rearranged **$t$-amyl ($3^\\circ$) products**.'
  },
  {
    id: 'chem-haloalkanes-19',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'Why does $\\text{R-X} + \\text{KCN}$ give alkyl cyanide ($\\text{R-CN}$), whereas $\\text{R-X} + \\text{AgCN}$ gives alkyl isocyanide ($\\text{R-NC}$)?',
    back: '$\\text{CN}^-$ is an **ambident nucleophile** (attacks via C or N):\n- **$\\text{KCN}$ (ionic):** Dissociates into free $\\text{CN}^-$; C attacks because the $\\text{C-C}$ bond is stronger than the $\\text{C-N}$ bond $\\implies$ **$\\text{R-CN}$** (nitrile).\n- **$\\text{AgCN}$ (predominantly covalent):** Ag is covalently bound to C, so only the **N lone pair** is free to donate $\\implies$ **$\\text{R-NC}$** (isonitrile).'
  },
  {
    id: 'chem-haloalkanes-20',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'Why does $\\text{R-X} + \\text{KNO}_2$ give alkyl nitrite ($\\text{R-O-N=O}$), whereas $\\text{R-X} + \\text{AgNO}_2$ gives nitroalkane ($\\text{R-NO}_2$)?',
    back: '$\\text{NO}_2^-$ is an ambident nucleophile:\n- **$\\text{KNO}_2$ (ionic):** Free $\\text{O}^-\\text{-N=O}$ attacks preferentially through the negatively charged **oxygen** $\\implies$ **alkyl nitrite ($\\text{R-O-N=O}$)**.\n- **$\\text{AgNO}_2$ (covalent $\\text{Ag-O-N=O}$):** O is bonded to Ag, so the lone pair on **nitrogen** attacks $\\implies$ **nitroalkane ($\\text{R-NO}_2$)**.'
  },
  {
    id: 'chem-haloalkanes-21',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'Summarize the mechanism and features of $\\text{E}1$ elimination.',
    back: '- **Steps:** 2 steps via **carbocation** intermediate (same RDS as $\\text{S}_\\text{N}1$!).\n- **Rate:** $\\text{Rate} = k[\\text{R-X}]$ (independent of base strength/concentration).\n- **Product:** Always **Saytzeff** (more stable alkene); carbocation **rearrangements** occur.\n- **Favored by:** $3^\\circ$ substrate, weak base (e.g., $\\text{H}_2\\text{O}, \\text{EtOH}$), polar protic solvent, **high temperature**.'
  },
  {
    id: 'chem-haloalkanes-22',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'What is the strict geometric requirement of an $\\text{E}2$ elimination, and how does it apply to cyclohexyl halides?',
    back: '- **Mechanism:** 1-step concerted, $\\text{Rate} = k[\\text{RX}][\\text{Base}]$, shows primary KIE ($k_\\text{H}/k_\\text{D} \\approx 2\\text{--}7$), NO rearrangements.\n- **Geometry:** Leaving group $\\text{X}$ and $\\beta\\text{-H}$ MUST be **anti-periplanar** ($180^\\circ$ dihedral angle, **trans-diaxial** in a cyclohexane chair!).\n- **Cyclohexane trap:** In *cis*-1-bromo-4-*t*-butylcyclohexane, $\\text{Br}$ is axial (trans-diaxial H available $\\implies$ **fast $\\text{E}2$**), whereas in the *trans* isomer $\\text{Br}$ is locked equatorial $\\implies$ **extremely slow $\\text{E}2$**!'
  },
  {
    id: 'chem-haloalkanes-23',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Shortcut',
    front: 'When does $\\text{E}2$ elimination switch from Saytzeff to Hofmann product?',
    back: 'Hofmann (less substituted terminal alkene) becomes major in $\\text{E}2$ when:\n1. **Sterically bulky base** is used ($t\\text{-BuOK}$, $\\text{DBU}$, $\\text{Et}_3\\text{N}$) — abstracts the more accessible $1^\\circ\\,\\beta\\text{-H}$.\n2. **Poor leaving group** ($\\text{R-F}$, $-\\text{N}^+\\text{Me}_3$, $-\\text{S}^+\\text{Me}_2$) — TS has carbanion character, favoring removal of the more acidic $1^\\circ\\,\\beta\\text{-H}$.\n3. Substrate itself is severely sterically branched.'
  },
  {
    id: 'chem-haloalkanes-24',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Shortcut',
    front: 'Give the quick decision matrix for $\\text{S}_\\text{N}1, \\text{S}_\\text{N}2, \\text{E}1, \\text{E}2$ competition on $1^\\circ, 2^\\circ, 3^\\circ$ alkyl halides.',
    back: '- **$1^\\circ$ $\\text{RX}$:** Good Nu / small base $\\to$ **$\\text{S}_\\text{N}2$**; bulky strong base ($t\\text{-BuOK}$) $\\to$ **$\\text{E}2$**.\n- **$2^\\circ$ $\\text{RX}$:** Strong Nu / weak base ($\\text{I}^-, \\text{CN}^-, \\text{RS}^-$) in aprotic $\\to$ **$\\text{S}_\\text{N}2$**; strong base ($\\text{alc. KOH}, \\text{EtO}^-$) $\\to$ **$\\text{E}2$**; weak Nu/base + protic $\\to$ $\\text{S}_\\text{N}1 + \\text{E}1$.\n- **$3^\\circ$ $\\text{RX}$:** Strong base $\\to$ **$\\text{E}2$ (100%)**; weak base/protic cold $\\to$ **$\\text{S}_\\text{N}1$**; weak base + heat $\\to$ **$\\text{E}1$**.\n- *Thermodynamic rule:* Higher temperature ALWAYS favors **Elimination** ($\\Delta S > 0$, $-T\\Delta S$ term grows!).'
  },
  {
    id: 'chem-haloalkanes-25',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'What is the $\\text{E}1\\text{cb}$ (unimolecular conjugate base) elimination mechanism and where is it seen in JEE?',
    back: '- **Step 1:** Base removes an acidic $\\beta\\text{-H}$ to form a stabilized **carbanion**.\n- **Step 2 (RDS):** Expulsion of a **poor leaving group** ($-\\text{OH}, -\\text{F}, -\\text{OR}$).\n- **Classic examples:** Base-catalyzed dehydration of **aldol** ($\\beta$-hydroxy carbonyl) products to $\\alpha,\\beta$-unsaturated carbonyls, and dehydrohalogenation of $\\text{CF}_3\\text{CHCl}_2$.'
  },
  {
    id: 'chem-haloalkanes-26',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'List the four NCERT reasons why aryl halides (e.g., chlorobenzene) are extremely unreactive toward nucleophilic substitution.',
    back: '1. **Resonance effect:** Lone pair on $\\text{Cl}$ delocalizes into benzene ring, giving the $\\text{C-Cl}$ bond **partial double-bond character** (harder to cleave).\n2. **Hybridization:** $\\text{C}$ is **$sp^2$** (higher % $s$-character) $\\implies$ shorter, stronger $\\text{C-Cl}$ bond ($169\\text{ pm}$ vs $177\\text{ pm}$ in $\\text{R-Cl}$).\n3. **Instability of phenyl cation:** Cannot form via $\\text{S}_\\text{N}1$.\n4. **Electronic repulsion:** Electron-rich benzene $\\pi$-cloud repels incoming electron-rich nucleophiles.'
  },
  {
    id: 'chem-haloalkanes-27',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'Write Dow\'s process for converting chlorobenzene to phenol and name its mechanism.',
    back: '$\\text{C}_6\\text{H}_5\\text{Cl} + \\text{NaOH} \\xrightarrow{623\\text{ K},\\,300\\text{ atm}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_5\\text{OH}$\n\n- Under such drastic basic conditions (or with $\\text{NaNH}_2/\\text{liq. NH}_3$), unactivated aryl halides react via an **Elimination-Addition (Benzyne) mechanism**!\n- *Proof:* ${}^{14}\\text{C}$-labeled chlorobenzene yields a **$50:50$ mixture** of ipso- and ortho-substituted products (cine-substitution).'
  },
  {
    id: 'chem-haloalkanes-28',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'How do *o/p*-$\\text{NO}_2$ groups activate $\\text{S}_\\text{N}\\text{Ar}$ in haloarenes, and what is the surprising halogen reactivity order?',
    back: 'Strong $-M$ groups ($-\\text{NO}_2$) at *ortho* and *para* positions stabilize the anionic **Meisenheimer complex** intermediate:\n- Chlorobenzene ($623\\text{ K}$) $\\to$ *p*-nitrochlorobenzene ($443\\text{ K}$) $\\to$ 2,4-dinitro ($368\\text{ K}$) $\\to$ **2,4,6-trinitrochlorobenzene** (warm $\\text{H}_2\\text{O}$ alone gives picric acid!).\n- **Halogen reactivity trap:** $\\mathbf{\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}}$ (OPPOSITE of $\\text{S}_\\text{N}1/\\text{S}_\\text{N}2$!), because nucleophile attack (forming the carbanion) is the RDS and electronegative $\\text{F}$ stabilizes it best!'
  },
  {
    id: 'chem-haloalkanes-29',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'JEE Trap',
    front: 'Why does a *meta*-$\\text{NO}_2$ group show virtually NO activating effect in $\\text{S}_\\text{N}\\text{Ar}$ of *m*-nitrochlorobenzene?',
    back: 'In the Meisenheimer carbanion intermediate formed by nucleophile attack at C1, the negative charge delocalizes ONLY onto the ***ortho* (C2, C6) and *para* (C4)** carbons — NEVER onto the *meta* (C3, C5) carbons!\n\nTherefore, a *meta*-$\\text{NO}_2$ cannot stabilize the carbanion by $-M$ resonance (only weak $-I$).'
  },
  {
    id: 'chem-haloalkanes-30',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'Compare the Wurtz-Fittig reaction and the Fittig reaction.',
    back: '- **Wurtz-Fittig reaction:** $\\text{Ar-X} + \\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{Ar-R} + 2\\text{NaX}$ (prepares alkylarenes, e.g., bromobenzene $+ \\text{CH}_3\\text{Br} \\to$ toluene).\n- **Fittig reaction:** $2\\text{Ar-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{Ar-Ar} \\text{ (biphenyl)} + 2\\text{NaX}$.'
  },
  {
    id: 'chem-haloalkanes-31',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'What is the Ullmann reaction, and how does chlorobenzene behave in EAS (nitration, sulfonation, Friedel-Crafts)?',
    back: '- **Ullmann reaction:** $2\\text{Ar-I} + 2\\text{Cu} \\xrightarrow{\\Delta} \\text{Ar-Ar (biphenyl)} + \\text{Cu}_2\\text{I}_2$ (works best with aryl iodides).\n- **EAS of chlorobenzene:** Chloro group is *o/p*-directing and weakly deactivating $\\implies$ nitration, sulfonation, chlorination, and Friedel-Crafts all give ***para* as major** and *ortho* as minor (due to steric hindrance at *ortho*).'
  },
  {
    id: 'chem-haloalkanes-32',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Concept',
    front: 'How is a Grignard reagent ($\\text{R-Mg-X}$) prepared, what is the reactivity order of halides, and why must the solvent be anhydrous dry ether?',
    back: '$\\text{R-X} + \\text{Mg} \\xrightarrow{\\text{dry ether / THF}} \\text{R}^{\\delta-}\\text{-Mg}^{\\delta+}\\text{-X}$\n\n- **Halide reactivity:** $\\text{R-I} > \\text{R-Br} > \\text{R-Cl} \\gg \\text{R-F}$ (aryl chlorides need THF).\n- **Role of dry ether:** (1) Solvates and stabilizes $\\text{Mg}^{2+}$ via lone-pair coordination, (2) Must be **moisture-free** because $\\text{R-MgX}$ is a super-strong base ($pK_a \\approx 50$) that is instantly destroyed by water!'
  },
  {
    id: 'chem-haloalkanes-33',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'Reaction',
    front: 'What happens when $\\text{CH}_3\\text{MgBr}$ reacts with any compound containing an active (acidic) hydrogen (Zerewitinoff test)?',
    back: '$\\text{CH}_3\\text{MgBr} + \\text{H-Z} \\longrightarrow \\mathbf{\\text{CH}_4\\uparrow} + \\text{Mg(Br)Z}$\n\n- **Active-H donors:** $\\text{H}_2\\text{O}, \\text{ROH}, \\text{PhOH}, \\text{RCOOH}, \\text{RSH}, \\text{NH}_3, \\text{RNH}_2, \\text{R}_2\\text{NH}, \\text{RC}\\equiv\\text{CH}$.\n- **Quantitative shortcut:** Each active H in a molecule liberates **1 mole of $\\text{CH}_4$** ($22.4\\text{ L}$ at STP). With $\\text{D}_2\\text{O}$, $\\text{R-MgX}$ gives **$\\text{R-D}$**!'
  },
  {
    id: 'chem-haloalkanes-34',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'Why is chloroform ($\\text{CHCl}_3$) stored in dark brown bottles filled to the brim with $1\\%$ ethanol added?',
    back: 'In the presence of light and air, chloroform slowly oxidizes to **extremely poisonous phosgene** (carbonyl chloride, $\\text{COCl}_2$):\n$2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\mathbf{\\text{COCl}_2} + 2\\text{HCl}$\n\n- Dark bottle excludes light; filling to the brim excludes air.\n- **$1\\%$ Ethanol** acts as a negative catalyst/scavenger, converting any trace phosgene into **harmless diethyl carbonate** ($\\text{CO(OC}_2\\text{H}_5)_2$).'
  },
  {
    id: 'chem-haloalkanes-35',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'Recall key NCERT facts about Iodoform ($\\text{CHI}_3$) and Carbon Tetrachloride ($\\text{CCl}_4$).',
    back: '- **Iodoform ($\\text{CHI}_3$):** Yellow crystalline solid with characteristic smell; its **antiseptic** property is due to **liberation of free $\\text{I}_2$** upon contact with skin (NOT iodoform itself!).\n- **$\\text{CCl}_4$ (Pyrene):** Used as fire extinguisher & solvent, but at high heat with steam forms toxic phosgene; causes liver cancer & **ozone layer depletion**.'
  },
  {
    id: 'chem-haloalkanes-36',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'Haloalkanes & Haloarenes',
    tag: 'NCERT Fact',
    front: 'What are Freon-12 and DDT, and how are they synthesized?',
    back: '- **Freon-12 ($\\text{CCl}_2\\text{F}_2$):** Prepared from $\\text{CCl}_4$ via Swarts reaction ($3\\text{CCl}_4 + 2\\text{SbF}_3 \\xrightarrow{\\text{SbCl}_5} 3\\text{CCl}_2\\text{F}_2 + 2\\text{SbCl}_3$). Initiates radical ozone depletion in the stratosphere.\n- **DDT** (*p,p\'*-dichlorodiphenyltrichloroethane, IUPAC: 2,2-bis(*p*-chlorophenyl)-1,1,1-trichloroethane): Prepared by condensing **chloral ($\\text{CCl}_3\\text{CHO}$) + 2 chlorobenzene** with conc. $\\text{H}_2\\text{SO}_4$. Non-biodegradable insecticide (has 5 $\\text{Cl}$ atoms!).'
  },

  // =========================================================================
  // CHAPTER 4: Alcohols, Phenols & Ethers (36 cards)
  // =========================================================================
  {
    id: 'chem-alcohols-01',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Shortcut',
    front: 'Given 3,3-dimethylbut-1-ene, what distinct alcohols are produced by (a) $\\text{H}_3\\text{O}^+$, (b) OM-DM, and (c) HBO?',
    back: '- **(a) $\\text{H}^+/\\text{H}_2\\text{O}$:** Rearranged $3^\\circ$ alcohol — **2,3-dimethylbutan-2-ol** (1,2-methyl shift!).\n- **(b) OM-DM ($\\text{Hg(OAc)}_2/\\text{H}_2\\text{O}, \\text{NaBH}_4$):** Unrearranged Markovnikov $2^\\circ$ alcohol — **3,3-dimethylbutan-2-ol**.\n- **(c) HBO ($\\text{BH}_3/\\text{THF}, \\text{H}_2\\text{O}_2/\\text{OH}^-$):** Unrearranged Anti-Markovnikov $1^\\circ$ alcohol — **3,3-dimethylbutan-1-ol**.'
  },
  {
    id: 'chem-alcohols-02',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What functional groups does $\\text{NaBH}_4$ (mild, chemoselective reducing agent) reduce vs NOT reduce?',
    back: '- **Reduces:** Aldehydes ($\\to 1^\\circ$ alcohol), Ketones ($\\to 2^\\circ$ alcohol), Acid chlorides ($\\to 1^\\circ$ alcohol), Imines ($\\to$ amines).\n- **Does NOT reduce:** Carboxylic acids, Esters, Amides, Nitriles, Nitro groups, Epoxides, isolated $\\text{C=C}$ / $\\text{C}\\equiv\\text{C}$.\n\n*Use:* Selectively reduces a ketone/aldehyde in the presence of an ester or $-\\text{COOH}$!'
  },
  {
    id: 'chem-alcohols-03',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What functional groups does $\\text{LiAlH}_4$ reduce, and what is the $\\text{C=C}$ conjugation trap?',
    back: '- **Reduces:** Aldehydes, ketones, carboxylic acids, esters, anhydrides, acid chlorides ($\\to$ alcohols); amides, nitriles, aliphatic nitro ($\\to$ amines); alkyl halides ($\\to$ alkanes).\n- **Does NOT reduce:** Isolated $\\text{C=C}$ or $\\text{C}\\equiv\\text{C}$!\n- **JEE Trap:** In **cinnamaldehyde** ($\\text{Ph-CH=CH-CHO}$), $\\text{LiAlH}_4$ reduces BOTH $\\text{C=O}$ AND the conjugated $\\text{C=C}$ to $\\text{PhCH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$, whereas **$\\text{NaBH}_4$** gives cinnamyl alcohol ($\\text{PhCH=CHCH}_2\\text{OH}$)!'
  },
  {
    id: 'chem-alcohols-04',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What is the Bouveault-Blanc reduction, and how does catalytic $\\text{H}_2/\\text{Ni}$ compare with $\\text{NaBH}_4$?',
    back: '- **Bouveault-Blanc reduction:** $\\text{R-COOR\'} + 4[\\text{H}] \\xrightarrow{\\text{Na/C}_2\\text{H}_5\\text{OH}} \\text{R-CH}_2\\text{OH} + \\text{R\'-OH}$ (reduces esters to $1^\\circ$ alcohols; also reduces aldehydes/ketones).\n- **Catalytic hydrogenation ($\\text{H}_2/\\text{Ni, Pt, Pd}$):** Reduces $\\text{C=C}$, $\\text{C}\\equiv\\text{C}$, $\\text{C=O}$, $-\\text{CN}$, $-\\text{NO}_2$, but does **NOT** reduce carboxylic acids or esters under mild conditions.'
  },
  {
    id: 'chem-alcohols-05',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'How do Grignard reagents ($\\text{RMgX}$, followed by $\\text{H}_3\\text{O}^+$) prepare $1^\\circ$, $2^\\circ$, and $3^\\circ$ alcohols from aldehydes and ketones?',
    back: '- **Formaldehyde ($\\text{HCHO}$)** $+ \\text{RMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\mathbf{\\text{R-CH}_2\\text{OH}}$ ($1^\\circ$ alcohol, $+1$ C)\n- **Any other aldehyde ($\\text{R\'CHO}$)** $+ \\text{RMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\mathbf{\\text{R\'-CH(OH)-R}}$ ($2^\\circ$ alcohol)\n- **Any ketone ($\\text{R\'COR\'\'}$)** $+ \\text{RMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\mathbf{\\text{R\'R\'\'C(OH)R}}$ ($3^\\circ$ alcohol).'
  },
  {
    id: 'chem-alcohols-06',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What alcohols are obtained when $\\text{RMgX}$ reacts with (a) an ester $\\text{R\'COOR\'\'}$, (b) ethyl formate $\\text{HCOOEt}$, and (c) ethylene oxide (epoxide)?',
    back: '- **(a) Ester / Acid chloride (2 equiv $\\text{RMgX}$):** Passes through ketone to give a **$3^\\circ$ alcohol** with two identical $\\text{R}$ groups: $\\text{R\'-C(OH)R}_2$.\n- **(b) Ethyl formate (2 equiv $\\text{RMgX}$):** Gives a symmetrical **$2^\\circ$ alcohol** ($\\text{R}_2\\text{CHOH}$).\n- **(c) Ethylene oxide (oxirane, 1 equiv $\\text{RMgX}$):** Ring opening yields a **$1^\\circ$ alcohol with $+2$ carbons** ($\\text{R-CH}_2\\text{CH}_2\\text{OH}$).'
  },
  {
    id: 'chem-alcohols-07',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'Explain the boiling point and water-solubility trends of alcohols compared to ethers, haloalkanes, and alkanes.',
    back: '- **Boiling point:** $\\text{Alcohols} \\gg \\text{Ethers} \\approx \\text{Alkanes}$ of comparable molar mass, due to extensive **intermolecular H-bonding**.\n- Among isomeric alcohols: **$1^\\circ > 2^\\circ > 3^\\circ$** (branching decreases surface area $\\implies$ weaker van der Waals forces).\n- **Water solubility:** Lower alcohols ($\\text{C}_1\\text{--C}_3$) are miscible due to H-bonding with $\\text{H}_2\\text{O}$; solubility drops as the hydrophobic alkyl chain grows (branching INCREASES water solubility for isomers!).'
  },
  {
    id: 'chem-alcohols-08',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'Why is *o*-nitrophenol steam-volatile (lower BP, less water-soluble) while *p*-nitrophenol is non-steam-volatile (higher BP)?',
    back: '- ***o*-Nitrophenol:** Forms **intramolecular H-bonding** (6-membered chelate ring), preventing association with other molecules or water $\\implies$ low BP, **steam-volatile**.\n- ***p*-Nitrophenol:** Forms extensive **intermolecular H-bonding** $\\implies$ molecular association $\\implies$ high BP, non-volatile.\n\nThis is why *o*- and *p*-nitrophenol are cleanly separated by **steam distillation**!'
  },
  {
    id: 'chem-alcohols-09',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'Compare the acidity of water ($\\text{H}_2\\text{O}$) and aliphatic alcohols ($\\text{CH}_3\\text{OH}, 1^\\circ, 2^\\circ, 3^\\circ$).',
    back: '**Acidity order:** $\\mathbf{\\text{CH}_3\\text{OH} > \\text{H}_2\\text{O} > 1^\\circ\\text{ ROH} > 2^\\circ\\text{ ROH} > 3^\\circ\\text{ ROH}}$!\n\n- **JEE Trap:** Water is a stronger acid than almost all alcohols (because $+I$ alkyl groups destabilize $\\text{RO}^-$), **EXCEPT methanol ($\\text{CH}_3\\text{OH}$, $pK_a = 15.5$) is slightly MORE acidic than water ($pK_a = 15.7$)**!\n- Consequently, alkoxides ($\\text{EtO}^-, t\\text{-BuO}^-$) are stronger bases than $\\text{OH}^-$ and hydrolyze completely in water.'
  },
  {
    id: 'chem-alcohols-10',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Concept',
    front: 'Explain why Phenol ($pK_a \\approx 10$) is $10^6$ times more acidic than Ethanol ($pK_a \\approx 16$) yet $10^5$ times weaker than Acetic Acid ($pK_a \\approx 4.8$).',
    back: '- **Phenol $>$ Ethanol:** Phenoxide ion ($\\text{PhO}^-$) is **resonance-stabilized** across the benzene ring (charge delocalized, no charge separation), whereas ethoxide ($\\text{EtO}^-$) has localized charge intensified by $+I$.\n- **Carboxylic acid $>$ Phenol:** Carboxylate ion ($\\text{RCOO}^-$) has **2 EQUIVALENT resonating structures** with negative charge strictly on electronegative **O atoms**, whereas in phenoxide the negative charge sits on less electronegative **C atoms**.'
  },
  {
    id: 'chem-alcohols-11',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'Arrange substituted phenols in decreasing order of acidity, highlighting the *p*-nitrophenol vs *o*-nitrophenol trap.',
    back: '**Picric acid (2,4,6-trinitro) $>$ 2,4-dinitrophenol $> \\mathbf{p\\text{-nitrophenol} > o\\text{-nitrophenol}} > m\\text{-nitrophenol} > \\text{phenol} > m\\text{-cresol} > p\\text{-cresol} > o\\text{-cresol}$.**\n\n- **Trap:** ***p*-Nitrophenol ($pK_a = 7.15$) is slightly MORE acidic than *o*-nitrophenol ($pK_a = 7.23$)** because intramolecular H-bonding in *o*-nitrophenol makes proton release slightly harder!\n- For **chlorophenols** ($-I$ dominates): $o\\text{-Cl} > m\\text{-Cl} > p\\text{-Cl} > \\text{phenol}$.'
  },
  {
    id: 'chem-alcohols-12',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'Describe the Lucas test ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$) for distinguishing $1^\\circ, 2^\\circ, 3^\\circ$ alcohols and its carbocation trap.',
    back: 'Alcohols are soluble in Lucas reagent, while formed $\\text{R-Cl}$ is insoluble (appears as **turbidity/cloudiness**):\n- **$3^\\circ$ alcohol:** **Immediate** turbidity.\n- **$2^\\circ$ alcohol:** Turbidity in **5 minutes**.\n- **$1^\\circ$ alcohol:** **No turbidity** at room temperature (only on heating).\n\n*JEE Trap:* **Allyl alcohol** and **benzyl alcohol** are $1^\\circ$ yet give **IMMEDIATE turbidity** because they form super-stable resonance carbocations!'
  },
  {
    id: 'chem-alcohols-13',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Shortcut',
    front: 'State the reagent sequence and color outcome of the Victor Meyer test for $1^\\circ, 2^\\circ, 3^\\circ$ alcohols.',
    back: '**Sequence:** $\\text{ROH} \\xrightarrow{\\text{P}+\\text{I}_2} \\text{RI} \\xrightarrow{\\text{AgNO}_2} \\text{RNO}_2 \\xrightarrow{\\text{HNO}_2} \\text{add aq. NaOH}$\n\n**RBC Mnemonic:**\n- **$1^\\circ$ alcohol** $\\to$ Nitrolic acid $\\xrightarrow{\\text{NaOH}}$ **R**ed blood-like color.\n- **$2^\\circ$ alcohol** $\\to$ Pseudonitrole $\\xrightarrow{\\text{NaOH}}$ **B**lue color.\n- **$3^\\circ$ alcohol** $\\to$ No reaction with $\\text{HNO}_2$ $\\to$ **C**olorless.'
  },
  {
    id: 'chem-alcohols-14',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Which oxidizing reagents selectively convert $1^\\circ$ alcohols to ALDEHYDES (without over-oxidation to acids)?',
    back: '- **PCC** (Pyridinium chlorochromate, $\\text{C}_5\\text{H}_5\\text{NH}^+\\text{CrO}_3\\text{Cl}^-$ in anhyd. $\\text{CH}_2\\text{Cl}_2$)\n- **PDC** (Pyridinium dichromate in $\\text{CH}_2\\text{Cl}_2$)\n- **Collins reagent** ($\\text{CrO}_3\\cdot 2\\text{py}$ in $\\text{CH}_2\\text{Cl}_2$) or anhydrous **$\\text{CrO}_3$**\n- **Swern oxidation** ($\\text{DMSO}/(\\text{COCl})_2/\\text{Et}_3\\text{N}$)\n\nAll oxidize $1^\\circ \\to$ aldehyde, $2^\\circ \\to$ ketone, $3^\\circ \\to$ no reaction (absence of water prevents aldehyde hydrate formation!).'
  },
  {
    id: 'chem-alcohols-15',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Compare strong oxidants ($\\text{KMnO}_4$, $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$, Jones reagent) vs $\\text{MnO}_2$ on alcohols.',
    back: '- **Strong oxidants** (acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, $\\text{KMnO}_4$, Jones reagent $\\text{CrO}_3/\\text{H}_2\\text{SO}_4/\\text{acetone}$):\n  - $1^\\circ$ alcohol $\\to$ **carboxylic acid**; $2^\\circ$ alcohol $\\to$ **ketone**; $3^\\circ$ alcohol $\\to$ no reaction (dehydrates/cleaves under harsh acidic heat).\n- **Active $\\text{MnO}_2$ (selective!):** Oxidizes **ONLY allylic and benzylic alcohols** to aldehydes/ketones, leaving ordinary saturated $1^\\circ/2^\\circ$ alcohols untouched!'
  },
  {
    id: 'chem-alcohols-16',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'What products form when vapors of $1^\\circ, 2^\\circ$, and $3^\\circ$ alcohols are passed over hot $\\text{Cu}$ at $573\\text{ K}$?',
    back: '- **$1^\\circ$ alcohol** $\\xrightarrow{\\text{Cu},\\,573\\text{ K}}$ **Aldehyde** $+ \\text{H}_2$ (dehydrogenation)\n- **$2^\\circ$ alcohol** $\\xrightarrow{\\text{Cu},\\,573\\text{ K}}$ **Ketone** $+ \\text{H}_2$ (dehydrogenation)\n- **$3^\\circ$ alcohol** $\\xrightarrow{\\text{Cu},\\,573\\text{ K}}$ **ALKENE $+ \\text{H}_2\\text{O}$ (DEHYDRATION!)**\n\n*Trap:* $3^\\circ$ alcohols have no $\\alpha$-H to lose $\\text{H}_2$, so they undergo dehydration instead!'
  },
  {
    id: 'chem-alcohols-17',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'How does temperature control the product when ethanol is heated with conc. $\\text{H}_2\\text{SO}_4$?',
    back: '- **At $413\\text{ K}$ ($140^\\circ\\text{C}$, excess ethanol):** Bimolecular dehydration ($\\text{S}_\\text{N}2$) $\\implies$ **Diethyl ether** ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$).\n- **At $443\\text{ K}$ ($170^\\circ\\text{C}$, excess acid):** Intramolecular elimination $\\implies$ **Ethene** ($\\text{CH}_2\\text{=CH}_2$).\n- *(With $\\text{Al}_2\\text{O}_3$: $513\\text{ K} \\to$ ether; $623\\text{ K} \\to$ ethene.)*'
  },
  {
    id: 'chem-alcohols-18',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Explain the Pinacol-Pinacolone rearrangement and how to decide which $-\\text{OH}$ leaves and which group migrates.',
    back: '$(\\text{CH}_3)_2\\text{C(OH)-C(OH)(CH}_3)_2 \\xrightarrow{\\text{H}^+,\\,\\Delta} \\text{CH}_3\\text{-CO-C(CH}_3)_3$ (pinacolone)\n\n**Two-step rule for unsymmetrical 1,2-diols:**\n1. Protonate and remove the $-\\text{OH}$ that gives the **MORE STABLE carbocation** (e.g., $\\text{Ph}_2\\text{C}^+ > \\text{Me}_2\\text{C}^+$).\n2. From the adjacent carbon, migrate the group with higher **migratory aptitude**: **$\\text{H}$ (in acyclic) / electron-rich aryl ($p\\text{-MeO-Ph} > p\\text{-Me-Ph} > \\text{Ph} > p\\text{-NO}_2\\text{-Ph}$) $> 3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}$**.'
  },
  {
    id: 'chem-alcohols-19',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Shortcut',
    front: 'What is the Malaprade oxidative cleavage of vicinal diols using $\\text{HIO}_4$ (periodic acid) or $\\text{Pb(OAc)}_4$?',
    back: 'Cleaves $\\text{C-C}$ bond between adjacent $-\\text{OH}$ (or $-\\text{OH}/\\text{C=O}$ or $-\\text{OH}/-\\text{NH}_2$) groups; each cleavage adds one $-\\text{OH}$ to each broken carbon:\n- Terminal $-\\text{CH}_2\\text{OH} \\to \\mathbf{\\text{HCHO}}$\n- Middle $-\\text{CH(OH)}- \\text{ (in polyols like glycerol/glucose)} \\to \\mathbf{\\text{HCOOH}}$\n- Single $2^\\circ$ $-\\text{CH(OH)R} \\to \\mathbf{\\text{RCHO}}$; $3^\\circ$ $-\\text{C(OH)R}_2 \\to \\mathbf{\\text{R}_2\\text{CO}}$.\n\n*Stereochem:* Cyclic *cis*-diols cleave much faster than *trans*-diols (cyclic periodate ester intermediate).'
  },
  {
    id: 'chem-alcohols-20',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'Write the Cumene process (most important industrial synthesis of phenol) and identify its valuable byproduct.',
    back: '1. Benzene $+$ propene $\\xrightarrow{\\text{H}_3\\text{PO}_4}$ **Cumene** (isopropylbenzene)\n2. Cumene $+ \\text{O}_2 \\text{ (air)} \\longrightarrow$ **Cumene hydroperoxide** ($\\text{Ph-C(CH}_3)_2\\text{OOH}$)\n3. Cumene hydroperoxide $\\xrightarrow{\\text{H}_3\\text{O}^+}$ **Phenol ($\\text{PhOH}$) $+$ Acetone ($\\text{CH}_3\\text{COCH}_3$)**!\n\n*Mechanism:* Acid-catalyzed 1,2-phenyl migration to electron-deficient oxygen.'
  },
  {
    id: 'chem-alcohols-21',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'List the three classic laboratory/industrial preparations of phenol besides the cumene process.',
    back: '1. **From Benzenesulfonic acid:** $\\text{PhSO}_3\\text{H} \\xrightarrow{\\text{molten NaOH},\\,573\\text{ K}} \\text{PhONa} \\xrightarrow{\\text{H}^+} \\text{PhOH}$.\n2. **From Diazonium salt:** $\\text{PhN}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\text{warm }(>283\\text{ K})} \\text{PhOH} + \\text{N}_2\\uparrow + \\text{HCl}$.\n3. **Dow\'s process:** $\\text{PhCl} + \\text{NaOH} \\xrightarrow{623\\text{ K},\\,300\\text{ atm}} \\xrightarrow{\\text{H}^+} \\text{PhOH}$.'
  },
  {
    id: 'chem-alcohols-22',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Write Kolbe\'s (Kolbe-Schmitt) reaction of phenol and state why sodium phenoxide is used instead of free phenol.',
    back: '$\\text{PhOH} \\xrightarrow{\\text{NaOH}} \\text{PhONa} \\xrightarrow{\\text{(i) CO}_2,\\,400\\text{ K},\\,4\\text{--}7\\text{ atm}\\;\\text{(ii) H}^+} \\mathbf{\\text{Salicylic acid}}$ (2-hydroxybenzoic acid)\n\n- Weak electrophile $\\text{CO}_2$ cannot attack neutral phenol, so phenol is converted to the much more reactive **phenoxide ion** ($\\text{PhO}^-$).\n- *Ortho* selectivity is guided by $\\text{Na}^+$ chelation! (Using $\\text{KOH}$ at higher $T$ favors *para*-hydroxybenzoic acid.)'
  },
  {
    id: 'chem-alcohols-23',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'Write the Reimer-Tiemann reaction, identify its active electrophile, and state what happens if $\\text{CCl}_4$ replaces $\\text{CHCl}_3$.',
    back: '- **With $\\text{CHCl}_3 + \\text{aq. NaOH}$, then $\\text{H}^+$:** Phenol $\\longrightarrow$ **Salicylaldehyde** (*o*-hydroxybenzaldehyde, major via H-bond/chelation).\n- **Active electrophile:** Neutral, electron-deficient **dichlorocarbene ($:\\text{CCl}_2$)** (6 valence $e^-$, singlet, $sp^2$) formed by $\\alpha$-elimination of $\\text{CHCl}_3$.\n- **With $\\text{CCl}_4 + \\text{aq. NaOH}$, then $\\text{H}^+$:** Gives **Salicylic acid**!'
  },
  {
    id: 'chem-alcohols-24',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'Why does bromination of phenol in $\\text{H}_2\\text{O}$ give 2,4,6-tribromophenol, whereas in $\\text{CS}_2/\\text{CHCl}_3$ ($273\\text{ K}$) it stops at monobromination?',
    back: '- **In $\\text{H}_2\\text{O}$ (polar):** Phenol ionizes to hyper-activating **phenoxide ion ($\\text{PhO}^-$)**, which reacts immediately with $\\text{Br}_2$ (even without $\\text{FeBr}_3$) to form a **white ppt of 2,4,6-tribromophenol**.\n- **In $\\text{CS}_2$ or $\\text{CHCl}_3$ (non-polar, $273\\text{ K}$):** Ionization is suppressed $\\implies$ less reactive neutral phenol gives ***p*-bromophenol (major)** $+ \\text{minor } o$-bromophenol.'
  },
  {
    id: 'chem-alcohols-25',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'Contrast nitration of phenol with dil. $\\text{HNO}_3$ vs conc. $\\text{HNO}_3$, and explain why picric acid is prepared via sulfonation first.',
    back: '- **Dilute $\\text{HNO}_3$ ($298\\text{ K}$):** Gives *o*-nitrophenol ($30\\text{--}40\\%$) + *p*-nitrophenol (separated by **steam distillation**).\n- **Conc. $\\text{HNO}_3$:** Gives **picric acid** (2,4,6-trinitrophenol) in **poor yield** because conc. $\\text{HNO}_3$ oxidizes the electron-rich phenol ring!\n- **Better synthesis of picric acid:** Treat phenol with conc. $\\text{H}_2\\text{SO}_4$ (forms phenol-2,4-disulfonic acid, protecting ring from oxidation) $\\xrightarrow{\\text{conc. HNO}_3}$ picric acid (high yield!).'
  },
  {
    id: 'chem-alcohols-26',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What are the products of phenol with (a) $\\text{Zn dust}/\\Delta$, (b) $\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$, and (c) $\\text{H}_2/\\text{Ni}, 433\\text{ K}$?',
    back: '- **(a) $\\text{Zn dust}, \\Delta$:** Reduction $\\to$ **Benzene** $+ \\text{ZnO}$.\n- **(b) $\\text{Na}_2\\text{Cr}_2\\text{O}_7 + \\text{H}_2\\text{SO}_4$:** Oxidation $\\to$ **Benzoquinone** (*p*-benzoquinone, conjugated diketone).\n- **(c) $\\text{H}_2/\\text{Ni}$ ($433\\text{ K}$):** Complete ring hydrogenation $\\to$ **Cyclohexanol**.'
  },
  {
    id: 'chem-alcohols-27',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'What is the neutral $\\text{FeCl}_3$ test and which compounds give it?',
    back: 'Phenols react with **neutral $\\text{FeCl}_3$** solution to form a **violet / purple / blue / green** colored complex $[\\text{Fe(OAr)}_6]^{3-}$:\n$6\\text{PhOH} + \\text{FeCl}_3 \\to [\\text{Fe(OPh)}_6]^{3-} + 3\\text{H}^+ + 3\\text{HCl}$\n\n- **Distinguishes:** Phenol (positive) from aliphatic alcohols & benzoic acid (negative).\n- *Trap:* Compounds with high **enol** content (e.g., acetylacetone, ethyl acetoacetate, salicylic acid) ALSO give a positive $\\text{FeCl}_3$ test!'
  },
  {
    id: 'chem-alcohols-28',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Recall the synthesis of Aspirin and Oil of Wintergreen from salicylic acid, plus Fries rearrangement.',
    back: '- **Aspirin** (acetylsalicylic acid): Salicylic acid $+ \\text{Ac}_2\\text{O} \\xrightarrow{\\text{H}^+}$ acetylates the phenolic $-\\text{OH}$!\n- **Oil of Wintergreen** (methyl salicylate): Salicylic acid $+ \\text{CH}_3\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4}$ esterifies the $-\\text{COOH}$!\n- **Fries rearrangement:** Phenyl acetate $+ \\text{anhyd. AlCl}_3 \\to$ *p*-hydroxyacetophenone (low $T$, kinetic/steric) or *o*-hydroxyacetophenone (high $T$, thermodynamic via chelation).'
  },
  {
    id: 'chem-alcohols-29',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'Write the Williamson ether synthesis and state the key substrate requirement.',
    back: '$\\text{R-O}^-\\text{Na}^+ + \\text{R\'-X} \\xrightarrow{\\text{S}_\\text{N}2} \\text{R-O-R\'} + \\text{NaX}$\n\n- **Rule:** Because it is an $\\text{S}_\\text{N}2$ reaction with a strong alkoxide base, the alkyl halide **$\\text{R\'-X}$ MUST be $1^\\circ$ (or $\\text{CH}_3\\text{X}$)**.\n- The alkoxide $\\text{R-O}^-$ can be $1^\\circ, 2^\\circ, 3^\\circ$, or phenoxide ($\\text{PhO}^-$)!'
  },
  {
    id: 'chem-alcohols-30',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'How do you prepare *tert*-butyl methyl ether via Williamson synthesis, and what happens if you pick the WRONG pair of reactants?',
    back: '- **CORRECT pair:** $(\\text{CH}_3)_3\\text{C-O}^-\\text{Na}^+ + \\text{CH}_3\\text{Br} \\xrightarrow{\\text{S}_\\text{N}2} (\\text{CH}_3)_3\\text{C-O-CH}_3$ (MTBE).\n- **WRONG pair:** $(\\text{CH}_3)_3\\text{C-Br} + \\text{CH}_3\\text{O}^-\\text{Na}^+ \\xrightarrow{\\text{E}2} \\mathbf{(\\text{CH}_3)_2\\text{C=CH}_2}$ (isobutylene alkene!) $+ \\text{CH}_3\\text{OH} + \\text{NaBr}$!\n\n*Also:* Aryl halides ($\\text{Ph-Br}$) CANNOT be used as $\\text{R\'-X}$; to make anisole, ALWAYS use $\\text{PhO}^-\\text{Na}^+ + \\text{CH}_3\\text{I}$!'
  },
  {
    id: 'chem-alcohols-31',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Concept',
    front: 'Why is acid-catalyzed dehydration of alcohols ($\\text{H}_2\\text{SO}_4, 413\\text{ K}$) suitable ONLY for symmetrical $1^\\circ$ ethers?',
    back: '1. It follows an $\\text{S}_\\text{N}2$ displacement of $\\text{H}_2\\text{O}$ by a second alcohol molecule: works cleanly for unhindered **$1^\\circ$ alcohols**.\n2. With **$2^\\circ$ or $3^\\circ$ alcohols**, elimination dominates, yielding **alkenes** instead of ethers.\n3. Mixing two different $1^\\circ$ alcohols produces a statistical mixture of **3 ethers** ($\\text{ROR}, \\text{R\'OR\'}, \\text{ROR\'}$).'
  },
  {
    id: 'chem-alcohols-32',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Reaction',
    front: 'What products form when an unsymmetrical dialkyl ether ($1^\\circ/2^\\circ$ groups only) is cleaved by 1 equiv of cold conc. $\\text{HI}$?',
    back: '$\\text{CH}_3\\text{-O-CH}_2\\text{CH}_3 + \\text{HI} \\xrightarrow{\\text{S}_\\text{N}2} \\mathbf{\\text{CH}_3\\text{I}} + \\mathbf{\\text{CH}_3\\text{CH}_2\\text{OH}}$\n\n- **Mechanism ($1^\\circ/2^\\circ$ only):** Protonated ether is attacked by $\\text{I}^-$ via **$\\text{S}_\\text{N}2$** at the **LESS sterically hindered (smaller)** alkyl group!\n- **Reactivity of HX:** $\\text{HI} > \\text{HBr} > \\text{HCl}$.'
  },
  {
    id: 'chem-alcohols-33',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'What happens when *tert*-butyl methyl ether OR benzyl methyl ether reacts with 1 equiv of $\\text{HI}$?',
    back: '- $(\\text{CH}_3)_3\\text{C-O-CH}_3 + \\text{HI} \\xrightarrow{\\text{S}_\\text{N}1} \\mathbf{(\\text{CH}_3)_3\\text{C-I}} + \\mathbf{\\text{CH}_3\\text{OH}}$!\n- $\\text{PhCH}_2\\text{-O-CH}_3 + \\text{HI} \\xrightarrow{\\text{S}_\\text{N}1} \\mathbf{\\text{PhCH}_2\\text{I}} + \\mathbf{\\text{CH}_3\\text{OH}}$!\n\n*Crucial JEE Trap:* Whenever one group can form a **stable carbocation ($3^\\circ$, benzyl, or allyl)**, the mechanism switches to **$\\text{S}_\\text{N}1$**, so $\\text{I}^-$ goes to the **LARGER ($3^\\circ$/benzyl) group**! *(Exception: in anhydrous non-polar solvents, $\\text{S}_\\text{N}2$ can compete, but in aqueous conc. $\\text{HI}$ NCERT/JEE always takes $\\text{S}_\\text{N}1$!)*'
  },
  {
    id: 'chem-alcohols-34',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'NCERT Fact',
    front: 'What is the product when anisole ($\\text{Ph-O-CH}_3$) is heated with conc. $\\text{HI}$ (even in excess)?',
    back: '$\\text{Ph-O-CH}_3 + \\text{HI} \\longrightarrow \\mathbf{\\text{Ph-OH (phenol)} + \\text{CH}_3\\text{I}}$\n\n- **NEVER** forms iodobenzene + methanol! The $\\text{Ar-O}$ bond is stronger due to resonance (partial double-bond character) and $sp^2$ carbon, and phenol does not react further with $\\text{HI}$.\n- Likewise, diphenyl ether ($\\text{Ph-O-Ph}$) is **NOT cleaved** by $\\text{HI}$!'
  },
  {
    id: 'chem-alcohols-35',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'Concept',
    front: 'What is Zeisel\'s method, and what happens when a dialkyl ether is heated with EXCESS conc. $\\text{HI}$?',
    back: '- **Excess hot conc. $\\text{HI}$:** The alcohol formed in Step 1 reacts further with $\\text{HI}$, converting $\\text{R-O-R\'}$ completely into **$\\text{R-I} + \\text{R\'-I} + \\text{H}_2\\text{O}$**.\n- **Zeisel\'s method:** Quantitative estimation of methoxy ($-\\text{OCH}_3$) groups! Heating with excess $\\text{HI}$ produces $\\text{CH}_3\\text{I}$, which is passed into alcoholic $\\text{AgNO}_3$ to precipitate **$\\text{AgI}$** ($1\\text{ mol AgI} = 1\\text{ mol }-\\text{OCH}_3$).'
  },
  {
    id: 'chem-alcohols-36',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'Alcohols, Phenols & Ethers',
    tag: 'JEE Trap',
    front: 'Compare ring-opening of an unsymmetrical epoxide (e.g., 2,2-dimethyloxirane) in (a) Basic ($\\text{MeO}^-/\\text{MeOH}$) vs (b) Acidic ($\\text{H}^+/\\text{MeOH}$) medium.',
    back: '- **(a) Basic/Neutral ($\\text{S}_\\text{N}2$):** Nucleophile $\\text{MeO}^-$ attacks the **LESS sterically hindered carbon**.\n- **(b) Acidic ($\\text{H}^+/\\text{MeOH}$, $\\text{S}_\\text{N}1$-like TS):** Protonated epoxide has greater $\\delta^+$ on the more substituted carbon, so $\\text{MeOH}$ attacks the **MORE substituted carbon**!\n- Both proceed with **strict *anti* (backside) stereochemistry**.\n- *(Also: $-\\text{OCH}_3$ in anisole is strongly $+M$, *o/p*-directing in EAS!)*'
  },

  // =========================================================================
  // CHAPTER 5: Aldehydes, Ketones & Carboxylic Acids (36 cards)
  // =========================================================================
  {
    id: 'chem-carbonyls-01',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Rosenmund reduction, explain the role of the catalyst poison, and state which aldehyde CANNOT be made by it.',
    back: '$\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4,\\text{ S or quinoline}} \\text{R-CHO} + \\text{HCl}$\n\n- **Role of S / quinoline (Lindlar poison):** Partially poisons $\\text{Pd}$ to **stop over-reduction** of the aldehyde to a $1^\\circ$ alcohol.\n- **Exception:** **Formaldehyde ($\\text{HCHO}$)** CANNOT be prepared because formyl chloride ($\\text{HCOCl}$) is unstable at room temperature!'
  },
  {
    id: 'chem-carbonyls-02',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Stephen reduction of nitriles to aldehydes and name its intermediate.',
    back: '$\\text{R-C}\\equiv\\text{N} \\xrightarrow{\\text{SnCl}_2 + \\text{HCl}} \\text{R-CH=NH}\\cdot\\text{HCl (imine hydrochloride)} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-CHO} + \\text{NH}_4\\text{Cl}$\n\n- Works for both aliphatic and aromatic nitriles (e.g., $\\text{PhCN} \\to \\text{PhCHO}$).\n- Ketones cannot be prepared by Stephen reduction.'
  },
  {
    id: 'chem-carbonyls-03',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'What is the chemoselective role of DIBAL-H ($\\text{AlH}(i\\text{-Bu})_2$) on nitriles and esters at low temperature?',
    back: 'At low temperature ($-78^\\circ\\text{C}$, 1 equiv, followed by $\\text{H}_2\\text{O}$):\n- **Nitriles:** $\\text{R-CN} \\xrightarrow{\\text{1. DIBAL-H}\\;\\text{2. H}_2\\text{O}} \\mathbf{\\text{R-CHO}}$\n- **Esters:** $\\text{R-COOR\'} \\xrightarrow{\\text{1. DIBAL-H}\\;\\text{2. H}_2\\text{O}} \\mathbf{\\text{R-CHO}} + \\text{R\'OH}$\n- **Key selectivity:** Does **NOT** reduce isolated $\\text{C=C}$ double bonds (e.g., $\\text{CH}_3\\text{CH=CHCH}_2\\text{CN} \\to \\text{CH}_3\\text{CH=CHCH}_2\\text{CHO}$!).'
  },
  {
    id: 'chem-carbonyls-04',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Compare the Etard reaction and the $\\text{CrO}_3/\\text{Ac}_2\\text{O}$ method for converting toluene to benzaldehyde.',
    back: '1. **Etard reaction:** Toluene $+ \\text{CrO}_2\\text{Cl}_2 \\text{ (chromyl chloride)} \\text{ in CS}_2/\\text{CCl}_4 \\to$ brown chromium complex $\\text{PhCH(OCrOHCl}_2)_2 \\xrightarrow{\\text{H}_3\\text{O}^+} \\mathbf{\\text{PhCHO}}$.\n2. **$\\text{CrO}_3/\\text{Ac}_2\\text{O}$ ($273\\text{--}283\\text{ K}$):** Forms **benzylidene diacetate** ($\\text{PhCH(OAc)}_2$), protecting against over-oxidation to benzoic acid; hydrolysis gives **$\\text{PhCHO}$**!'
  },
  {
    id: 'chem-carbonyls-05',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Compare the Gattermann-Koch reaction and commercial side-chain chlorination of toluene for making benzaldehyde.',
    back: '- **Gattermann-Koch:** Benzene $+ \\text{CO} + \\text{HCl} \\xrightarrow{\\text{anhyd. AlCl}_3/\\text{CuCl}} \\mathbf{\\text{Ph-CHO}}$ (electrophile: formyl cation $\\text{H-C}\\equiv\\text{O}^+$).\n- **Side-chain chlorination + hydrolysis:** Toluene $+ 2\\text{Cl}_2 \\xrightarrow{h\\nu} \\text{PhCHCl}_2 \\text{ (benzal chloride)} \\xrightarrow{\\text{H}_2\\text{O},\\,373\\text{ K}} \\mathbf{\\text{Ph-CHO}}$.'
  },
  {
    id: 'chem-carbonyls-06',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'List three clean syntheses of ketones that do NOT over-react to give $3^\\circ$ alcohols.',
    back: '1. **Dialkylcadmium + Acid chloride:** $2\\text{RCOCl} + \\text{R\'}_2\\text{Cd} \\to 2\\text{R-CO-R\'} + \\text{CdCl}_2$ ($\\text{R\'}_2\\text{Cd}$ is less reactive than $\\text{RMgX}$, so it stops at ketone!).\n2. **Nitrile + Grignard:** $\\text{R-CN} + \\text{R\'MgX} \\xrightarrow{\\text{ether}} \\text{imine salt} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-CO-R\'}$.\n3. **Gilman reagent:** $\\text{RCOCl} + \\text{R\'}_2\\text{CuLi} \\to \\text{R-CO-R\'}$, or **Friedel-Crafts acylation** ($\\text{ArH} + \\text{RCOCl}/\\text{AlCl}_3 \\to \\text{ArCOR}$).'
  },
  {
    id: 'chem-carbonyls-07',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'Why are aldehydes more reactive than ketones toward nucleophilic addition? Rank the classic series.',
    back: 'Two synergistic reasons:\n1. **Steric factor:** Aldehydes have one small $-\\text{H}$, while ketones have two bulky alkyl/aryl groups hindering tetrahedral approach.\n2. **Electronic factor:** Two $+I$ alkyl groups (or $+M$ phenyl ring) reduce the $\\delta^+$ electrophilicity of the ketone carbonyl carbon.\n\n**Reactivity order:** $\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{RCHO} > \\text{PhCHO} > \\text{CH}_3\\text{COCH}_3 > \\text{PhCOCH}_3 > \\text{PhCOPh}$.'
  },
  {
    id: 'chem-carbonyls-08',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'Explain the mechanism and pH dependence of cyanohydrin formation ($\\text{>C=O} + \\text{HCN}$).',
    back: '$\\text{R}_2\\text{C=O} + \\text{HCN} \\xrightarrow{\\text{trace OH}^-\\,(\\text{pH } 9\\text{--}10)} \\text{R}_2\\text{C(OH)CN}$\n\n- Pure $\\text{HCN}$ is a weak acid and reacts very slowly; a trace of base generates the strong nucleophile **$\\text{CN}^-$**, whose attack on $\\text{C=O}$ is the RDS.\n- If base is too concentrated, protonation of the alkoxide slows down.\n- *Stereochemistry:* Unsymmetrical carbonyl (e.g., $\\text{CH}_3\\text{CHO}$) forms a **racemic ($\\pm$) cyanohydrin**!'
  },
  {
    id: 'chem-carbonyls-09',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Which carbonyl compounds form a crystalline white adduct with $\\text{NaHSO}_3$, and why is this reaction useful?',
    back: '$\\text{RCHO} + \\text{NaHSO}_3 \\rightleftharpoons \\text{R-CH(OH)SO}_3^-\\text{Na}^+ \\text{ (white crystalline ppt)}$\n\n- **Positive:** **ALL aldehydes**, **aliphatic methyl ketones** ($\\text{RCOCH}_3$), and **cyclic ketones** (cyclohexanone).\n- **Negative (steric trap!):** Higher ketones (e.g., pentan-3-one) and **aromatic ketones** (acetophenone $\\text{PhCOCH}_3$, benzophenone) do **NOT** react!\n- **Use:** Separating and purifying aldehydes/methyl ketones (original carbonyl is regenerated with dil. acid or alkali).'
  },
  {
    id: 'chem-carbonyls-10',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Distinguish between Hemiacetals and Acetals (and cyclic ketals). Why are cyclic acetals used as protecting groups?',
    back: '- $\\text{RCHO} + 1\\,\\text{R\'OH} \\xrightleftharpoons{\\text{dry HCl}} \\text{R-CH(OH)(OR\')}$ (**hemiacetal**)\n- $+ 1\\,\\text{R\'OH} \\xrightleftharpoons{\\text{dry HCl}} \\text{R-CH(OR\')}_2 + \\text{H}_2\\text{O}$ (**acetal**, gem-dialkoxy).\n- Ketones react cleanly with **ethylene glycol** ($\\text{HOCH}_2\\text{CH}_2\\text{OH}$/dry $\\text{HCl}$ or $p$-TsOH) to form **cyclic ketals**.\n- **Protecting group:** Acetals/ketals are **completely stable to bases, Grignards, and $\\text{LiAlH}_4$**, yet instantly hydrolyze back to $\\text{C=O}$ with **dil. aqueous acid ($\\text{H}_3\\text{O}^+$)**!'
  },
  {
    id: 'chem-carbonyls-11',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'Why must addition of ammonia derivatives ($\\text{NH}_2\\text{-Z}$) to carbonyls be carried out at an optimum pH of $3.5\\text{--}4.5$? List the key derivatives.',
    back: '- **Too low pH ($< 3$):** Protonates the nucleophile to unreactive $\\text{H}_3\\text{N}^+\\text{-Z}$.\n- **Too high pH ($> 6$):** Insufficient $\\text{H}^+$ to protonate carbonyl oxygen and assist dehydration.\n\n**Key products ($\\text{>C=N-Z}$):**\n- $\\text{NH}_2\\text{OH} \\to$ **Oxime**; $\\text{NH}_2\\text{NH}_2 \\to$ **Hydrazone**; $\\text{PhNHNH}_2 \\to$ **Phenylhydrazone**.\n- **2,4-DNP (Brady\'s reagent):** Gives **yellow / orange / red crystalline ppt** — universal diagnostic test for ALL aldehydes and ketones!'
  },
  {
    id: 'chem-carbonyls-12',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Semicarbazide ($\\text{H}_2\\text{N}^a\\text{-NH-CO-N}^b\\text{H}_2$) has TWO $-\\text{NH}_2$ groups — which one reacts with a carbonyl compound and why?',
    back: 'ONLY the terminal hydrazine **$-\\text{N}^a\\text{H}_2$** reacts!\n\n*Reason:* The lone pair on the amide **$-\\text{N}^b\\text{H}_2$** is **delocalized by resonance into the adjacent $\\text{C=O}$ group**, making it non-nucleophilic, whereas the lone pair on $-\\text{N}^a\\text{H}_2$ is localized and freely nucleophilic.'
  },
  {
    id: 'chem-carbonyls-13',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Compare Clemmensen reduction vs Wolff-Kishner reduction for converting $\\text{>C=O} \\to \\text{>CH}_2$. How do you choose between them?',
    back: '- **Clemmensen:** $\\text{Zn-Hg} / \\text{conc. HCl}$ (**strongly ACIDIC**).\n- **Wolff-Kishner:** $\\text{NH}_2\\text{NH}_2$, $\\text{KOH}$ in ethylene glycol, $\\Delta$ (**strongly BASIC**).\n\n**Chemoselectivity choice:**\n- Molecule has **acid-sensitive groups** ($-\\text{OH}$, alkene, acetal, ether) $\\implies$ use **Wolff-Kishner**!\n- Molecule has **base-sensitive groups** (alkyl halide $-\\text{X}$, ester, $\\beta$-hydroxy ketone) $\\implies$ use **Clemmensen**!\n- *(Red $\\text{P} + \\text{HI}$ reduces almost every oxygen-containing functional group all the way to alkane!)*'
  },
  {
    id: 'chem-carbonyls-14',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'NCERT Fact',
    front: 'What is Tollens\' reagent, what visual result does it give, and which classes of compounds test POSITIVE?',
    back: '**Reagent:** Ammoniacal silver nitrate, $[\\text{Ag(NH}_3)_2]^+\\text{OH}^-$ (mild oxidizing agent).\n**Result:** **Silver mirror** (metallic $\\text{Ag}\\downarrow$) on test tube walls; aldehyde oxidizes to $\\text{RCOO}^-$.\n\n**Positive compounds:**\n1. **ALL aldehydes** (both aliphatic AND aromatic like benzaldehyde!)\n2. **$\\alpha$-Hydroxy ketones** (e.g., fructose, benzoin — isomerize in base)\n3. **Formic acid ($\\text{HCOOH}$)** & terminal hemiacetals (reducing sugars)\n4. *(Note: terminal alkynes give a **white ppt** of silver acetylide, NOT a silver mirror!)*'
  },
  {
    id: 'chem-carbonyls-15',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'How do Fehling\'s and Benedict\'s tests distinguish ALIPHATIC aldehydes from AROMATIC aldehydes (benzaldehyde)?',
    back: '**Fehling\'s solution:** Fehling A (aq. $\\text{CuSO}_4$) $+$ Fehling B (alkaline sodium potassium tartrate / Rochelle salt); **Benedict\'s** uses citrate.\n**Positive result:** **Reddish-brown ppt of $\\text{Cu}_2\\text{O}$**.\n\n- **Aliphatic aldehydes** (and $\\alpha$-hydroxy ketones, $\\text{HCOOH}$, reducing sugars): **POSITIVE**.\n- **Aromatic aldehydes (e.g., Benzaldehyde, $\\text{PhCHO}$):** **NEGATIVE!** (Fehling\'s is a weaker oxidant than Tollens\', and the benzene ring stabilizes $\\text{PhCHO}$ by $+M$!)'
  },
  {
    id: 'chem-carbonyls-16',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'State the structural requirement for the Haloform / Iodoform test ($\\text{I}_2 + \\text{NaOH} \\to$ yellow $\\text{CHI}_3\\downarrow$) and list the classic JEE traps.',
    back: '**Required motif:** Free **$\\text{CH}_3\\text{-CO-}$** (methyl ketone / acetaldehyde) OR **$\\text{CH}_3\\text{-CH(OH)-}$** (oxidizable in situ to $\\text{CH}_3\\text{CO-}$).\n- **Positive:** Acetaldehyde ($\\text{CH}_3\\text{CHO}$ — ONLY aldehyde!), ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$ — ONLY $1^\\circ$ alcohol!), 2-propanol, 2-butanol, acetone, acetophenone, pyruvic acid.\n- **JEE Traps (NEGATIVE!):** **Acetic acid ($\\text{CH}_3\\text{COOH}$)**, **acetyl chloride**, **acetamide**, and **ethyl acetate** (exception: ethyl acetate slowly hydrolyzes to ethanol in hot $\\text{NaOH}$, but simple acid derivatives with leaving group $\\text{Z}$ do NOT give iodoform directly!).'
  },
  {
    id: 'chem-carbonyls-17',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Aldol reaction and condensation, state its structural requirement, and identify the reactive intermediate.',
    back: '$2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO (aldol)} \\xrightarrow{\\Delta,\\,-\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH=CHCHO (crotonaldehyde)}$\n\n- **Requirement:** At least **one $\\alpha$-H** (for aldol addition); **two $\\alpha$-H** for dehydration to $\\alpha,\\beta$-unsaturated carbonyl.\n- **Intermediate:** Resonance-stabilized **enolate ion** ($\\text{CH}_2^-\\text{-CHO} \\leftrightarrow \\text{CH}_2\\text{=CH-O}^-$).\n- *Quick shortcut:* Remove $\\text{H}_2$ from $\\alpha$-C of donor and $=\\text{O}$ from carbonyl C of acceptor, then join with $\\text{C=C}$!'
  },
  {
    id: 'chem-carbonyls-18',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'Explain Cross-Aldol (Claisen-Schmidt) and Intramolecular Aldol condensations.',
    back: '- **Cross-Aldol:** Two different aldehydes both with $\\alpha$-H yield **4 aldol products** (2 self + 2 cross).\n- **Claisen-Schmidt:** One carbonyl has **NO $\\alpha$-H** (e.g., $\\text{PhCHO}$, $\\text{HCHO}$) + one with $\\alpha$-H (e.g., $\\text{CH}_3\\text{CHO}$ or $\\text{PhCOCH}_3$) $\\implies$ **1 major cross-condensation product** (e.g., cinnamaldehyde or chalcone).\n- **Intramolecular Aldol:** Dicarbonyls (1,4-, 1,5-, 1,6-, 1,7-diketones/dialdehydes) cyclize selectively to form **5- or 6-membered rings** (preferred over 3-, 4-, or 7-membered!).'
  },
  {
    id: 'chem-carbonyls-19',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Cannizzaro reaction, its requirement, and its rate-determining step.',
    back: '$2\\text{HCHO} + \\text{conc. NaOH (50\\%)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{OH} + \\text{HCOONa}$\n\n- **Requirement:** Aldehydes with **NO $\\alpha$-H** ($\\text{HCHO}, \\text{PhCHO}, \\text{Me}_3\\text{C-CHO}$, furfural, $\\text{CCl}_3\\text{CHO}$ — wait: $\\text{CCl}_3\\text{CHO}$ gives haloform $\\text{CHCl}_3 + \\text{HCOONa}$ instead!).\n- **Type:** Disproportionation (self redox: 1 reduced to alcohol, 1 oxidized to carboxylate).\n- **RDS:** Intermolecular **hydride ($\\text{H}^-$) transfer** from tetrahedral alkoxide to the second aldehyde ($\\text{Rate} = k[\\text{RCHO}]^2[\\text{OH}^-]$).'
  },
  {
    id: 'chem-carbonyls-20',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Predict the products of (a) Cross-Cannizzaro between $\\text{HCHO} + \\text{PhCHO}$ and (b) Intramolecular Cannizzaro of glyoxal ($\\text{OHC-CHO}$).',
    back: '- **(a) Cross-Cannizzaro:** The **more reactive (less hindered / more electrophilic) aldehyde** is preferentially attacked by $\\text{OH}^-$ and **OXIDIZED**!\n  - $\\text{HCHO} + \\text{PhCHO} \\xrightarrow{\\text{conc. NaOH}} \\mathbf{\\text{HCOONa} + \\text{PhCH}_2\\text{OH}}$ (formate + benzyl alcohol).\n- **(b) Intramolecular Cannizzaro:**\n  - $\\text{OHC-CHO (glyoxal)} \\xrightarrow{\\text{NaOH}} \\mathbf{\\text{HO-CH}_2\\text{-COONa}}$ (sodium glycolate).\n  - $\\text{Ph-CO-CHO (phenylglyoxal)} \\xrightarrow{\\text{NaOH}} \\mathbf{\\text{Ph-CH(OH)-COONa}}$ (mandelate — aldehyde oxidized, ketone reduced!).'
  },
  {
    id: 'chem-carbonyls-21',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'What is the Tishchenko reaction and how does it generalize the Cannizzaro reaction?',
    back: '$2\\text{R-CHO} \\xrightarrow{\\text{Al(OC}_2\\text{H}_5)_3} \\mathbf{\\text{R-COOCH}_2\\text{R}} \\text{ (ester)}$\n\n- Works for **ALL aldehydes** (both WITH and WITHOUT $\\alpha$-H!).\n- Example: $2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{Al(OEt)}_3} \\text{CH}_3\\text{COOC}_2\\text{H}_5$ (ethyl acetate).'
  },
  {
    id: 'chem-carbonyls-22',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Perkin reaction and Benzoin condensation of benzaldehyde.',
    back: '- **Perkin reaction:** $\\text{PhCHO} + (\\text{CH}_3\\text{CO})_2\\text{O} \\xrightarrow{\\text{CH}_3\\text{COONa},\\,453\\text{ K},\\text{ then H}_3\\text{O}^+} \\mathbf{\\text{Ph-CH=CH-COOH}}$ (**cinnamic acid**, $\\alpha,\\beta$-unsaturated acid).\n- **Benzoin condensation:** $2\\text{PhCHO} \\xrightarrow{\\text{alc. KCN},\\,\\Delta} \\mathbf{\\text{Ph-CH(OH)-CO-Ph}}$ (**benzoin**, $\\alpha$-hydroxy ketone; $\\text{CN}^-$ is a unique reversible umpolung catalyst!).'
  },
  {
    id: 'chem-carbonyls-23',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Summarize the Wittig reaction and Baeyer-Villiger oxidation.',
    back: '- **Wittig reaction:** $\\text{R}_2\\text{C=O} + \\text{Ph}_3\\text{P}^+\\text{-}\\bar{\\text{C}}\\text{HR\'} \\to \\mathbf{\\text{R}_2\\text{C=CHR\'}} + \\text{Ph}_3\\text{P=O}$. Regiospecifically converts $\\text{C=O}$ to $\\text{C=C}$ with **zero rearrangement** (driven by strong $\\text{P=O}$ bond!).\n- **Baeyer-Villiger oxidation:** Ketone $+ \\text{RCO}_3\\text{H}$ ($m$-CPBA) $\\to$ **Ester** (cyclic ketone $\\to$ **lactone**). Oxygen inserts next to the group with higher **migratory aptitude**: $\\mathbf{\\text{H} > 3^\\circ > 2^\\circ \\approx \\text{Ph} > 1^\\circ > \\text{Me}}$ (retention of configuration!).'
  },
  {
    id: 'chem-carbonyls-24',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Give the key laboratory preparations of carboxylic acids from nitriles, Grignard reagents, and $1^\\circ$ alcohols.',
    back: '1. **Hydrolysis of nitriles / amides:** $\\text{R-CN} \\xrightarrow{\\text{H}^+/\\text{H}_2\\text{O},\\,\\Delta} \\text{R-COOH} + \\text{NH}_4^+$ (mild $\\text{H}^+/\\text{H}_2\\text{O}$ stops at amide $\\text{RCONH}_2$).\n2. **Grignard + Dry Ice ($\\text{CO}_2$):** $\\text{R-MgX} + \\text{O=C=O} \\xrightarrow{\\text{dry ether}} \\text{RCOOMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\mathbf{\\text{R-COOH}}$ ($+1$ carbon, works for $3^\\circ$ & aryl acids too!).\n3. **Oxidation:** $1^\\circ$ alcohols / aldehydes / alkylbenzenes with $\\text{KMnO}_4$ or Jones reagent ($\\text{CrO}_3/\\text{H}_2\\text{SO}_4$).'
  },
  {
    id: 'chem-carbonyls-25',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'NCERT Fact',
    front: 'Why do carboxylic acids have HIGHER boiling points than alcohols of comparable molar mass, and what is their van\'t Hoff factor in benzene?',
    back: 'Carboxylic acids form very strong, symmetrical **8-membered cyclic H-bonded dimers** (2 H-bonds per pair) that persist even in the **vapor phase** and in **non-polar aprotic solvents like benzene**!\n\n- Therefore, BP order (similar $M$): $\\text{RCOOH} > \\text{ROH} > \\text{RCHO/RCOR} > \\text{ROR} > \\text{alkane}$.\n- In benzene: observed molar mass $= \\mathbf{2M}$, van\'t Hoff factor **$i \\approx 0.5$** (dimerization!).'
  },
  {
    id: 'chem-carbonyls-26',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'How do alkyl and halogen substituents control the acidity of aliphatic carboxylic acids?',
    back: '- **Alkyl ($+I$ decreases acidity):** $\\text{HCOOH}\\,(pK_a=3.75) > \\text{CH}_3\\text{COOH}\\,(4.76) > \\text{CH}_3\\text{CH}_2\\text{COOH} > \\text{Me}_3\\text{CCOOH}$.\n- **Halogens ($-I$ increases acidity):**\n  - Electronegativity: $\\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{BrCH}_2\\text{COOH} > \\text{ICH}_2\\text{COOH}$\n  - Number of halogens: $\\text{CF}_3\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{CHCl}_2\\text{COOH} > \\text{CH}_2\\text{ClCOOH} > \\text{CH}_3\\text{COOH}$\n  - Distance: $\\alpha\\text{-chloro} > \\beta\\text{-chloro} > \\gamma\\text{-chloro}$ ($-I$ fades rapidly with distance!).'
  },
  {
    id: 'chem-carbonyls-27',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Compare the acidities of Formic acid, Benzoic acid, and Acetic acid, plus substituted benzoic acids ($-\\text{NO}_2$ and $-\\text{CH}_3$).',
    back: '- **Classic Trap:** $\\mathbf{\\text{HCOOH}\\,(3.75) > \\text{PhCOOH}\\,(4.20) > \\text{CH}_3\\text{COOH}\\,(4.76)}$! (Benzoic acid is stronger than acetic acid because $sp^2$ Ph has $-I$ vs $sp^3$ $\\text{CH}_3$ $+I$, yet WEAKER than formic acid because Ph donates $+M$ into $-\\text{COOH}$!)\n- **Nitrobenzoic acids:** $o\\text{-NO}_2 > p\\text{-NO}_2 > m\\text{-NO}_2 > \\text{PhCOOH}$.\n- **Toluic acids ($-\\text{CH}_3$):** $o\\text{-Me (ortho effect!)} > \\text{PhCOOH} > m\\text{-Me} > p\\text{-Me}$.\n- **Hydroxybenzoic acids:** $o\\text{-OH (salicylic)} > m\\text{-OH} > \\text{PhCOOH} > p\\text{-OH}$.'
  },
  {
    id: 'chem-carbonyls-28',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Give the $pK_{a1}$ acidity order of dicarboxylic acids (OMSGAP) and explain Maleic acid vs Fumaric acid.',
    back: '- **OMSGAP ($K_{a1}$ order):** **O**xalic ($1.2$) $>$ **M**alonic ($2.8$) $>$ **S**uccinic ($4.2$) $>$ **G**lutaric ($4.3$) $>$ **A**dipic ($4.4$) $>$ **P**imelic (closer second $-\\text{COOH}$ exerts stronger $-I$!).\n- **Maleic (*cis*) vs Fumaric (*trans*) acid:**\n  - **$K_{a1}$:** **Maleic $>$ Fumaric** (maleate monoanion is stabilized by a strong 7-membered **intramolecular H-bond**).\n  - **$K_{a2}$:** **Fumaric $>$ Maleic** (removing the tightly chelated H from maleate monoanion is much harder!).'
  },
  {
    id: 'chem-carbonyls-29',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'In Fischer esterification ($\\text{RCOOH} + \\text{R\'}^{18}\\text{OH} \\xrightleftharpoons{\\text{H}^+} \\text{ester} + \\text{H}_2\\text{O}$), where does $^{18}\\text{O}$ end up, and what is the reactivity order of alcohols?',
    back: '$\\text{R-CO-OH} + \\text{H-}^{18}\\text{OR\'} \\xrightleftharpoons{\\text{H}^+} \\mathbf{\\text{R-CO-}^{18}\\text{OR\'}} + \\text{H}_2\\text{O}$\n\n- **Mechanism proof:** The $-\\text{OH}$ comes from the **carboxylic acid** and $-\\text{H}$ from the **alcohol** (tetrahedral acyl-oxygen cleavage!), so $^{18}\\text{O}$ stays in the **ESTER**.\n- **Reactivity (sterically governed):**\n  - Alcohols: $\\text{CH}_3\\text{OH} > 1^\\circ > 2^\\circ > 3^\\circ$\n  - Acids: $\\text{HCOOH} > \\text{CH}_3\\text{COOH} > \\text{RCH}_2\\text{COOH} > \\text{R}_2\\text{CHCOOH} > \\text{R}_3\\text{CCOOH}$.'
  },
  {
    id: 'chem-carbonyls-30',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Write the Hell-Volhard-Zelinsky (HVZ) reaction and state which acids FAIL to give it.',
    back: '$\\text{R-CH}_2\\text{-COOH} \\xrightarrow{\\text{(i) X}_2\\,(\\text{Cl}_2/\\text{Br}_2)\\,/\\,\\text{red P}\\;\\;\\text{(ii) H}_2\\text{O}} \\mathbf{\\text{R-CH(X)-COOH}} \\text{ (}\\alpha\\text{-halo carboxylic acid)}$\n\n- Proceeds via acid halide ($\\text{RCH}_2\\text{COX}$) enolization.\n- **Requirement:** Must have at least **one $\\alpha$-H** $\\implies$ **Formic acid ($\\text{HCOOH}$)**, **Benzoic acid ($\\text{PhCOOH}$)**, and **pivalic acid ($\\text{Me}_3\\text{CCOOH}$)** do **NOT** give the HVZ reaction!'
  },
  {
    id: 'chem-carbonyls-31',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'Why do $\\beta$-keto acids and malonic acid derivatives decarboxylate effortlessly on mild heating?',
    back: '$\\text{R-CO-CH}_2\\text{-COOH} \\xrightarrow{\\text{mild }\\Delta} \\text{R-C(OH)=CH}_2 + \\text{CO}_2\\uparrow \\longrightarrow \\mathbf{\\text{R-CO-CH}_3}$\n\n- Proceeds through a strain-free **6-membered cyclic transition state** directly forming an enol + $\\text{CO}_2$ (no high-energy free carbanion needed!).\n- **Trap:** Bridgehead $\\beta$-keto acids fail to decarboxylate if the resulting enol double bond violates **Bredt\'s rule**!'
  },
  {
    id: 'chem-carbonyls-32',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Shortcut',
    front: 'Summarize the action of heat on dicarboxylic acids (Blanc\'s Rule / OMS-GA-P)!',
    back: '- **Oxalic (C2, 1,2) & Malonic (C3, 1,3)** $\\xrightarrow{\\Delta}$ **Decarboxylation ($-\\text{CO}_2$):**\n  - Oxalic $\\to \\text{HCOOH} + \\text{CO}_2$ (or $\\text{CO} + \\text{CO}_2 + \\text{H}_2\\text{O}$)\n  - Malonic $\\to \\text{CH}_3\\text{COOH} + \\text{CO}_2$\n- **Succinic (C4, 1,4) & Glutaric (C5, 1,5)** $\\xrightarrow{\\Delta}$ **Dehydration ($-\\text{H}_2\\text{O}$) $\\to$ Cyclic Anhydride** (5- and 6-membered rings).\n- **Adipic (C6, 1,6) & Pimelic (C7, 1,7)** $\\xrightarrow{\\Delta}$ **$-\\text{CO}_2 - \\text{H}_2\\text{O}$ $\\to$ Cyclic Ketone** (cyclopentanone & cyclohexanone!).'
  },
  {
    id: 'chem-carbonyls-33',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Shortcut',
    front: 'What products form on heating $\\alpha$-, $\\beta$-, and $\\gamma$/$\\delta$-hydroxy carboxylic acids?',
    back: '- **$\\alpha$-Hydroxy acid** (e.g., lactic acid): Bimolecular esterification $\\to$ 6-membered cyclic diester (**Lactide**).\n- **$\\beta$-Hydroxy acid:** Intramolecular dehydration $\\to$ **$\\alpha,\\beta$-unsaturated carboxylic acid** (conjugated!).\n- **$\\gamma$- or $\\delta$-Hydroxy acid:** Intramolecular esterification $\\to$ 5- or 6-membered cyclic ester (**$\\gamma$- / $\\delta$-Lactone**).'
  },
  {
    id: 'chem-carbonyls-34',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Concept',
    front: 'Rank carboxylic acid derivatives in decreasing order of reactivity toward Nucleophilic Acyl Substitution and explain why.',
    back: '$\\mathbf{\\text{R-COCl} > (\\text{RCO})_2\\text{O} > \\text{R-COOR\'} > \\text{R-CONH}_2}$\n\n**Two reasons:**\n1. **Leaving group ability:** $\\text{Cl}^- > \\text{RCOO}^- > \\text{R\'O}^- > \\text{NH}_2^-$ (weaker base leaves faster).\n2. **Resonance stabilization of $\\text{C=O}$:** Strong $+M$ of $-\\text{NH}_2$ makes amide carbonyl least electrophilic; weak $+M$ / strong $-I$ of $-\\text{Cl}$ makes acid chloride most electrophilic.'
  },
  {
    id: 'chem-carbonyls-35',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'JEE Trap',
    front: 'Why does Formic acid ($\\text{H-COOH}$) behave as a reducing agent unlike all other carboxylic acids? List its special reactions.',
    back: 'Formic acid contains a built-in **aldehyde ($\\text{H-C=O}$) motif**!\n- Reduces **Tollens\' reagent** (silver mirror), **Fehling\'s solution** (red $\\text{Cu}_2\\text{O}$), **acidified $\\text{KMnO}_4$** (decolorizes), and **$\\text{HgCl}_2$** (white $\\text{Hg}_2\\text{Cl}_2$ ppt), getting oxidized to **$\\text{CO}_2 + \\text{H}_2\\text{O}$**.\n- Heated with **conc. $\\text{H}_2\\text{SO}_4$ ($373\\text{ K}$):** Dehydrates cleanly to **$\\text{CO}\\uparrow + \\text{H}_2\\text{O}$** (whereas oxalic acid gives $\\text{CO} + \\text{CO}_2 + \\text{H}_2\\text{O}$).'
  },
  {
    id: 'chem-carbonyls-36',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    tag: 'Reaction',
    front: 'How do Benzoic acid & Benzaldehyde behave in EAS, and what does dry distillation of calcium carboxylates give?',
    back: '- **EAS:** Both $-\\text{COOH}$ and $-\\text{CHO}$ are strongly **$-M$ deactivating and *meta*-directing** (e.g., nitration/bromination of $\\text{PhCOOH}$ gives *m*-nitro/*m*-bromobenzoic acid). Both **FAIL Friedel-Crafts** reactions (ring deactivated + carbonyl complexes with $\\text{AlCl}_3$).\n- **Dry distillation of Ca salts:** $(\\text{RCOO})_2\\text{Ca} \\xrightarrow{\\Delta} \\mathbf{\\text{R-CO-R}} + \\text{CaCO}_3$ (calcium formate alone $\\to \\text{HCHO}$; calcium formate $+$ calcium acetate $\\to \\text{CH}_3\\text{CHO}$).'
  },

  // =========================================================================
  // CHAPTER 6: Amines & Diazonium Salts (36 cards)
  // =========================================================================
  {
    id: 'chem-amines-01',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Concept',
    front: 'Describe the hybridization, geometry, umbrella inversion, and boiling point order of isomeric $1^\\circ, 2^\\circ, 3^\\circ$ amines.',
    back: '- **Structure:** $sp^3$ hybridized N, **pyramidal** geometry (bond angle $\\approx 107\\text{--}108^\\circ$ due to lone-pair repulsion).\n- **Amine inversion:** Chiral $3^\\circ$ amines ($\\text{NR}_1\\text{R}_2\\text{R}_3$) undergo rapid room-temperature **Walden/pyramidal inversion** $\\implies$ **NOT optically resolvable**! (Exception: **quaternary ammonium salts** $\\text{R}_1\\text{R}_2\\text{R}_3\\text{R}_4\\text{N}^+$ and rigid bicyclic amines like Tröger\'s base ARE resolvable!)\n- **BP of isomeric amines:** **$1^\\circ > 2^\\circ > 3^\\circ$** (number of $\\text{N-H}$ bonds for intermolecular H-bonding: $2 > 1 > 0$).'
  },
  {
    id: 'chem-amines-02',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Why is $\\text{Fe} + \\text{HCl}$ preferred over $\\text{Sn} + \\text{HCl}$ industrially for reducing nitrobenzene to aniline? How do you selectively reduce ONE $-\\text{NO}_2$ in *m*-dinitrobenzene?',
    back: '- **$\\text{Fe/HCl}$ advantage:** The $\\text{FeCl}_2$ formed during reduction **hydrolyzes** in water to regenerate **$\\text{HCl}$**, so only a **small catalytic amount of $\\text{HCl}$** is needed to initiate the reaction!\n- **Selective partial reduction:** Treating *m*-dinitrobenzene with **$\\text{NH}_4\\text{HS}$ (ammonium sulfide) or $\\text{Na}_2\\text{S}$** reduces ONLY ONE nitro group $\\implies$ ***m*-nitroaniline**!'
  },
  {
    id: 'chem-amines-03',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'What different products are formed when nitrobenzene ($\\text{PhNO}_2$) is reduced in acidic, neutral, alkaline media, and with $\\text{LiAlH}_4$?',
    back: '- **Acidic ($\\text{Fe/HCl}, \\text{Sn/HCl}$):** **Aniline** ($\\text{PhNH}_2$)\n- **Neutral ($\\text{Zn} + \\text{NH}_4\\text{Cl}/\\text{H}_2\\text{O}$):** **$N$-Phenylhydroxylamine** ($\\text{Ph-NHOH}$) *(rearranges with $\\text{H}_2\\text{SO}_4$ to *p*-aminophenol!)*\n- **Alkaline:** $\\text{Zn/alc. NaOH} \\to$ **Azobenzene** ($\\text{Ph-N=N-Ph}$); $\\text{Zn/aq. NaOH} \\to$ **Hydrazobenzene** ($\\text{PhNH-NHPh}$); $\\text{As}_2\\text{O}_3/\\text{NaOH} \\to$ Azoxybenzene.\n- **JEE Trap — $\\text{LiAlH}_4$:** Reduces aliphatic $\\text{RNO}_2 \\to \\text{RNH}_2$, but reduces **nitrobenzene ($\\text{PhNO}_2$) $\\to$ Azobenzene ($\\text{Ph-N=N-Ph}$)**!'
  },
  {
    id: 'chem-amines-04',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Write the Mendius reduction of nitriles and the $\\text{LiAlH}_4$ reduction of amides (compare the carbon count!).',
    back: '- **Mendius reduction:** $\\text{R-C}\\equiv\\text{N} + 4[\\text{H}] \\xrightarrow{\\text{Na/EtOH (or H}_2/\\text{Ni, LiAlH}_4)} \\mathbf{\\text{R-CH}_2\\text{NH}_2}$ (same number of carbons as nitrile; $+1$ C relative to $\\text{RX}$!).\n- **Amide reduction:** $\\text{R-CONH}_2 \\xrightarrow{\\text{LiAlH}_4,\\text{ then H}_2\\text{O}} \\mathbf{\\text{R-CH}_2\\text{NH}_2}$ (**SAME carbon count** as amide, unlike Hoffmann bromamide which loses 1 C!).'
  },
  {
    id: 'chem-amines-05',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Outline the Gabriel Phthalimide Synthesis and state what class of amines it produces.',
    back: 'Phthalimide $\\xrightarrow{\\text{alc. KOH}}$ Potassium phthalimide $\\xrightarrow{\\text{R-X (S}_\\text{N}2)}$ $N$-Alkylphthalimide $\\xrightarrow{\\text{aq. NaOH (or NH}_2\\text{NH}_2)}$ **Pure $1^\\circ$ ALIPHATIC amine ($\\text{R-NH}_2$)** $+ \\text{phthalate salt}$.\n\n- Advantage: Produces **100% pure $1^\\circ$ aliphatic amine** with zero contamination by $2^\\circ$ or $3^\\circ$ amines!'
  },
  {
    id: 'chem-amines-06',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'Why CANNOT aniline (aromatic $1^\\circ$ amines) or *tert*-butylamine be prepared by Gabriel phthalimide synthesis?',
    back: '1. **Aniline fails:** Aryl halides ($\\text{Ph-Cl}, \\text{Ph-Br}$) **do NOT undergo $\\text{S}_\\text{N}2$ nucleophilic substitution** with the potassium phthalimide anion!\n2. ***tert*-Butylamine fails:** $3^\\circ$ alkyl halides ($t\\text{-BuBr}$) undergo **$\\text{E}2$ elimination** (giving isobutylene) instead of $\\text{S}_\\text{N}2$ with phthalimide anion!'
  },
  {
    id: 'chem-amines-07',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Write the balanced Hoffmann Bromamide Degradation reaction and identify the key intermediates.',
    back: '$\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\xrightarrow{\\Delta} \\mathbf{\\text{R-NH}_2} + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$\n\n- **Step-down reaction:** Product $1^\\circ$ amine has **1 carbon LESS** than the starting amide (works for both aliphatic AND aromatic amides, e.g., benzamide $\\to$ aniline!).\n- **Key intermediates:** $N$-bromoamide ($\\text{RCONHBr}$) $\\to$ acyl nitrene/concerted shift $\\to$ **alkyl isocyanate ($\\text{R-N=C=O}$)** $\\xrightarrow{\\text{OH}^-} \\text{RNH}_2$.\n- *Stoichiometry fact:* Consumes **1 mol $\\text{Br}_2$ and 4 mol $\\text{NaOH}$** per mol amide!'
  },
  {
    id: 'chem-amines-08',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'What is the stereochemical outcome at a chiral migrating carbon in Hoffmann bromamide degradation, and how do aryl substituents affect its rate?',
    back: '- **Stereochemistry:** The 1,2-alkyl migration from C to N is **strictly intramolecular** and concerted, proceeding with **100% RETENTION of configuration** at the migrating chiral center (no free carbocation or radical forms!).\n- **Electronic effect on rate:** Migration of an electron-rich group is faster $\\implies$ **EDG ($-\\text{OMe}, -\\text{Me}$)** on the benzene ring of $\\text{ArCONH}_2$ **INCREASES** the rate; EWG ($-\\text{NO}_2$) decreases it!'
  },
  {
    id: 'chem-amines-09',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Describe ammonolysis of alkyl halides ($\\text{RX} + \\text{NH}_3$). How can $1^\\circ$ amine yield be maximized?',
    back: '$\\text{RX} \\xrightarrow{\\text{NH}_3} \\text{RNH}_2 \\xrightarrow{\\text{RX}} \\text{R}_2\\text{NH} \\xrightarrow{\\text{RX}} \\text{R}_3\\text{N} \\xrightarrow{\\text{RX}} \\text{R}_4\\text{N}^+\\text{X}^-$ (quaternary ammonium salt)\n\n- **Disadvantage:** Produces a mixture of $1^\\circ, 2^\\circ, 3^\\circ$ amines and $4^\\circ$ salt.\n- **To maximize $1^\\circ$ amine:** Use a **large excess of $\\text{NH}_3$**.\n- **Halide reactivity:** $\\text{R-I} > \\text{R-Br} > \\text{R-Cl}$.'
  },
  {
    id: 'chem-amines-10',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Which three other named rearrangements share the exact same isocyanate ($\\text{R-N=C=O}$) intermediate as Hoffmann bromamide to give $1^\\circ$ amines with 1 C less?',
    back: '1. **Curtius rearrangement:** $\\text{R-CON}_3 \\xrightarrow{\\Delta} \\text{R-N=C=O} + \\text{N}_2 \\xrightarrow{\\text{H}_2\\text{O}} \\text{R-NH}_2$.\n2. **Schmidt reaction:** $\\text{R-COOH} + \\text{HN}_3 \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{R-NH}_2 + \\text{CO}_2 + \\text{N}_2$.\n3. **Lossen rearrangement:** Hydroxamic acid ester $\\xrightarrow{\\text{base}} \\text{R-N=C=O} \\to \\text{R-NH}_2$.\n\nAll proceed with **100% retention of configuration**!'
  },
  {
    id: 'chem-amines-11',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Concept',
    front: 'Explain the three competing factors that control the basicity of aliphatic amines in AQUEOUS solution vs GAS phase.',
    back: '- **Gas phase (ONLY $+I$ effect):** $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$.\n- **Aqueous phase (3 competing factors):**\n  1. **$+I$ effect** favors $3^\\circ > 2^\\circ > 1^\\circ$.\n  2. **Solvation (H-bonding of conjugate acid $\\text{R}_n\\text{NH}_{4-n}^+$ with $\\text{H}_2\\text{O}$)** favors $1^\\circ > 2^\\circ > 3^\\circ$ (more $\\text{N-H}$ bonds $\\implies$ greater hydration energy).\n  3. **Steric hindrance** to protonation/solvation disfavors bulky $3^\\circ$ amines.'
  },
  {
    id: 'chem-amines-12',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Write the exact NCERT aqueous basicity orders ($K_b$ decreasing / $pK_b$ increasing) for methylamines and ethylamines.',
    back: '- **Methylamines ($\\text{R = CH}_3$) — "213":**\n  $(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$\n- **Ethylamines ($\\text{R = C}_2\\text{H}_5$) — "231":**\n  $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$\n\n*(When $\\text{R} = \\text{CH}_3$, small $+I$ lets solvation put $1^\\circ > 3^\\circ$; when $\\text{R} = \\text{C}_2\\text{H}_5$, stronger $+I$ pushes $3^\\circ > 1^\\circ$!)*'
  },
  {
    id: 'chem-amines-13',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Concept',
    front: 'Compare the basicity of Ethylamine, Ammonia, Benzylamine, Aniline, and Diphenylamine.',
    back: '$\\mathbf{\\text{EtNH}_2\\,(pK_b=3.3) > \\text{NH}_3\\,(4.75) \\approx \\text{PhCH}_2\\text{NH}_2\\,(4.70) > \\text{PhNH}_2\\,(9.38) > \\text{Ph}_2\\text{NH}\\,(13.2) > \\text{Ph}_3\\text{N}}$\n\n- **Aniline $\\ll$ Aliphatic amines:** N lone pair in aniline is **delocalized over the benzene ring** ($5$ RS), whereas protonated anilinium ion ($\\text{PhNH}_3^+$) has only $2$ Kekulé structures (loses resonance stabilization!).\n- **Benzylamine ($\\text{PhCH}_2\\text{NH}_2$) $\\gg$ Aniline:** The $-\\text{CH}_2-$ spacer **blocks resonance**, keeping the N lone pair localized!'
  },
  {
    id: 'chem-amines-14',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'Arrange aniline and *o, m, p*-anisidines ($-\\text{OCH}_3$) AND *o, m, p*-nitroanilines ($-\\text{NO}_2$) in order of basicity.',
    back: '- **Anisidines ($-\\text{OCH}_3$):** $p\\text{-MeO} > \\text{Aniline} > o\\text{-MeO} > m\\text{-MeO}$\n  - *Why $m\\text{-MeO} < \\text{Aniline}$?* At the *meta* position, $-\\text{OCH}_3$ CANNOT donate $+M$ — it only pulls electrons via **$-I$**!\n- **Nitroanilines ($-\\text{NO}_2$):** $\\text{Aniline} > m\\text{-NO}_2 > p\\text{-NO}_2 > o\\text{-NO}_2$\n  - *Why $m > p$?* At *para*, $-\\text{NO}_2$ pulls via BOTH $-M$ and $-I$; at *meta*, only $-I$; at *ortho*, $-M$, strongest $-I$, AND SIP!'
  },
  {
    id: 'chem-amines-15',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'Compare the basicity of Pyridine, Pyrrole, and Piperidine (cyclic nitrogen heterocycles).',
    back: '**Basicity order:** $\\mathbf{\\text{Piperidine } (pK_b \\approx 2.9) > \\text{Pyridine } (pK_b \\approx 8.8) \\gg \\text{Pyrrole } (pK_b \\approx 13.6)}$\n\n- **Piperidine:** Saturated $sp^3$ $2^\\circ$ amine (localized lone pair).\n- **Pyridine:** Aromatic $6\\pi$; N lone pair sits in an **$sp^2$ orbital perpendicular to the $\\pi$-ring** (available, though higher % $s$ reduces basicity vs piperidine).\n- **Pyrrole:** N lone pair is **PART of the $6\\pi$ aromatic sextet** — protonation destroys aromaticity $\\implies$ virtually non-basic!'
  },
  {
    id: 'chem-amines-16',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'How do $1^\\circ, 2^\\circ$, and $3^\\circ$ amines react with $\\text{CH}_3\\text{COCl}$ / $\\text{Ac}_2\\text{O}$ in pyridine, and why is acetylation of aniline synthetically vital?',
    back: '- **$1^\\circ$ & $2^\\circ$ amines:** Undergo **acylation** to form substituted amides ($\\text{RNHCOCH}_3$, $\\text{R}_2\\text{NCOCH}_3$); pyridine (stronger base than amide) neutralizes released $\\text{HCl}$.\n- **$3^\\circ$ amines ($\\text{R}_3\\text{N}$):** **NO reaction** (lack replaceable $\\text{N-H}$!).\n- **Protecting aniline:** Converting aniline $\\to$ **acetanilide** ($\\text{PhNHCOCH}_3$) delocalizes the N lone pair into $\\text{C=O}$, **moderating ring activation** so bromination/nitration gives clean ***para*-monosubstitution**!'
  },
  {
    id: 'chem-amines-17',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Write the Carbylamine (Isocyanide) test. Which amines give it, and what is the reactive intermediate?',
    back: '$\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH (alc.)} \\xrightarrow{\\Delta} \\mathbf{\\text{R-N}\\equiv\\text{C}} \\text{ (foul-smelling isocyanide)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$\n\n- **Specificity:** Given ONLY by **$1^\\circ$ amines** (both **aliphatic AND aromatic** like aniline!).\n- $2^\\circ$ and $3^\\circ$ amines do **NOT** give this test.\n- **Intermediate:** Neutral electrophilic **dichlorocarbene ($:\\text{CCl}_2$)**.'
  },
  {
    id: 'chem-amines-18',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Explain Hinsberg\'s test (benzenesulfonyl chloride, $\\text{PhSO}_2\\text{Cl}$) for distinguishing and separating $1^\\circ, 2^\\circ$, and $3^\\circ$ amines.',
    back: '1. **$1^\\circ$ amine ($\\text{RNH}_2$):** Forms $N$-alkylbenzenesulfonamide ($\\text{PhSO}_2\\text{NHR}$), which is **SOLUBLE in aq. $\\text{KOH}$** because the remaining $\\text{N-H}$ hydrogen is strongly acidic (next to $-\\text{SO}_2-$).\n2. **$2^\\circ$ amine ($\\text{R}_2\\text{NH}$):** Forms $N,N$-dialkylbenzenesulfonamide ($\\text{PhSO}_2\\text{NR}_2$), which has **no $\\text{N-H}$** $\\implies$ **INSOLUBLE in aq. $\\text{KOH}$** (ppt).\n3. **$3^\\circ$ amine ($\\text{R}_3\\text{N}$):** **Does NOT react** with $\\text{PhSO}_2\\text{Cl}$.\n\n*(Note: Modern lab uses $p$-toluenesulfonyl chloride / TsCl.)*'
  },
  {
    id: 'chem-amines-19',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'How do $1^\\circ$ ALIPHATIC amines react with $\\text{HNO}_2$ ($\\text{NaNO}_2 + \\text{HCl}$), and what is the rearrangement trap?',
    back: '$\\text{R-NH}_2 + \\text{HNO}_2 \\xrightarrow{0^\\circ\\text{C}} [\\text{R-N}_2^+\\text{Cl}^-] \\xrightarrow{\\text{H}_2\\text{O}} \\mathbf{\\text{R-OH} + \\text{N}_2\\uparrow} + \\text{HCl}$\n\n- Aliphatic diazonium salts are extremely unstable even at $0^\\circ\\text{C}$ and immediately lose **quantitative $\\text{N}_2$ gas** (used in Van Slyke estimation of amino groups!).\n- **Trap:** Proceeds via a **carbocation** $\\implies$ $n$-propylamine $+ \\text{HNO}_2$ gives a mixture of propan-1-ol, **propan-2-ol (rearranged!)**, and propene!'
  },
  {
    id: 'chem-amines-20',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Write the diazotization of aniline ($1^\\circ$ aromatic amine). What is the active electrophile, and why are $0\\text{--}5^\\circ\\text{C}$ and excess $\\text{HCl}$ required?',
    back: '$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{--}278\\text{ K}\\,(0\\text{--}5^\\circ\\text{C})} \\mathbf{\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-} + \\text{NaCl} + 2\\text{H}_2\\text{O}$\n\n- **Active electrophile:** Nitrosonium ion **$\\text{NO}^+$**.\n- **Low temp ($0\\text{--}5^\\circ\\text{C}$):** Above $5^\\circ\\text{C}$, $\\text{PhN}_2^+$ hydrolyzes rapidly to phenol $+ \\text{N}_2$.\n- **Excess $\\text{HCl}$ ($>2$ equiv):** Needed to (1) generate $\\text{HNO}_2$, (2) keep aniline protonated so free aniline doesn\'t **self-couple** with $\\text{PhN}_2^+$ to form diazoaminobenzene!'
  },
  {
    id: 'chem-amines-21',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'How do $2^\\circ$ amines (aliphatic or aromatic) react with $\\text{HNO}_2$, and what is Liebermann\'s nitroso test?',
    back: '$\\text{R}_2\\text{NH} + \\text{HONO} \\longrightarrow \\mathbf{\\text{R}_2\\text{N-N=O}} \\text{ (yellow oily } N\\text{-nitrosoamine)} + \\text{H}_2\\text{O}$\n\n- **Liebermann\'s nitroso test:** Warming the yellow oily $N$-nitrosoamine with **phenol + conc. $\\text{H}_2\\text{SO}_4$** gives a **green/blue** solution $\\xrightarrow{\\text{dilute with H}_2\\text{O}}$ **red** $\\xrightarrow{\\text{add NaOH}}$ **deep blue**!'
  },
  {
    id: 'chem-amines-22',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'Contrast the reaction of $3^\\circ$ ALIPHATIC amines vs $3^\\circ$ AROMATIC amines ($N,N$-dimethylaniline) with $\\text{HNO}_2$.',
    back: '- **$3^\\circ$ Aliphatic amine ($\\text{R}_3\\text{N}$):** Simply dissolves to form a water-soluble trialkylammonium nitrite salt ($\\text{R}_3\\text{NH}^+\\text{NO}_2^-$); no $\\text{N}_2$, no yellow oil.\n- **$3^\\circ$ Aromatic amine ($\\text{PhNMe}_2$):** Undergoes ring **EAS (nitrosation)** at the *para* position $\\implies$ **green *p*-nitroso-$N,N$-dimethylaniline**!'
  },
  {
    id: 'chem-amines-23',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'What is Hoffmann\'s Mustard Oil reaction, and which amines give it?',
    back: '$\\text{R-NH}_2 + \\text{CS}_2 \\xrightarrow{\\Delta} \\text{R-NH-CS-SH} \\xrightarrow{\\text{HgCl}_2} \\mathbf{\\text{R-N=C=S}} \\text{ (alkyl isothiocyanate, pungent mustard oil smell)} + \\text{HgS}\\downarrow\\text{(black)} + 2\\text{HCl}$\n\n- Given by **$1^\\circ$ aliphatic amines** (aromatic $1^\\circ$ amines like aniline form symmetrical diphenylthiourea instead!).'
  },
  {
    id: 'chem-amines-24',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'How does aniline react with $\\text{Br}_2/\\text{H}_2\\text{O}$, and what 3-step sequence prepares pure *p*-bromoaniline?',
    back: '- **Direct $\\text{Br}_2/\\text{H}_2\\text{O}$ at RT:** Because $-\\text{NH}_2$ is hyper-activating, aniline immediately gives a **white ppt of 2,4,6-tribromoaniline** (no catalyst needed!).\n- **Pure *p*-bromoaniline (3 steps):**\n  1. Protect: $\\text{PhNH}_2 + \\text{Ac}_2\\text{O/py} \\to \\text{PhNHCOCH}_3$ (acetanilide).\n  2. Brominate: $\\text{Br}_2/\\text{CH}_3\\text{COOH} \\to$ *p*-bromoacetanilide (major, steric bulk blocks *ortho*).\n  3. Deprotect: $\\text{H}^+/\\text{H}_2\\text{O}$ or $\\text{OH}^-/\\Delta \\to$ ***p*-bromoaniline**!'
  },
  {
    id: 'chem-amines-25',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'JEE Trap',
    front: 'Why does direct nitration of aniline ($\\text{conc. HNO}_3 + \\text{conc. H}_2\\text{SO}_4, 288\\text{ K}$) yield a surprisingly high **47% *meta*-nitroaniline**?',
    back: 'Exact NCERT product distribution: **51% *para*, 47% *meta*, 2% *ortho***!\n\n- **Reason:** In strongly acidic nitrating mixture, a large fraction of aniline is protonated to the **anilinium ion ($\\text{Ph-NH}_3^+$)**, which is strongly **$-I$ deactivating and *meta*-directing**!\n- **To get pure *p*-nitroaniline:** Acetylate aniline to **acetanilide**, nitrate ($\\text{conc. HNO}_3/\\text{H}_2\\text{SO}_4, 288\\text{ K}$), then hydrolyze!'
  },
  {
    id: 'chem-amines-26',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'What is the product of sulfonation of aniline ($\\text{conc. H}_2\\text{SO}_4, 453\\text{--}473\\text{ K}$), and why does it have a high melting point and no acid-base reaction with $\\text{NaHCO}_3$?',
    back: 'Aniline $+ \\text{conc. H}_2\\text{SO}_4 \\to$ anilinium hydrogensulfate $\\xrightarrow{453\\text{--}473\\text{ K}}$ **Sulfanilic acid** (*p*-aminobenzenesulfonic acid).\n\n- Exists predominantly as a dipolar **zwitterion ($^+\\text{H}_3\\text{N-C}_6\\text{H}_4\\text{-SO}_3^-$)**!\n- Therefore, it has a high MP (decomposes before melting), is insoluble in organic solvents, does NOT give Friedel-Crafts, and dissolves in $\\text{NaOH}$ (losing $\\text{H}^+$ from $-\\text{NH}_3^+$) but **NOT in dil. $\\text{HCl}$** ($-\\text{SO}_3^-$ is too weak a base to protonate!).'
  },
  {
    id: 'chem-amines-27',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'Why does aniline FAIL to undergo Friedel-Crafts alkylation or acylation?',
    back: 'Aniline (a Lewis base) reacts immediately with the Lewis acid catalyst **anhyd. $\\text{AlCl}_3$** to form an insoluble salt: **$\\text{Ph-NH}_2^+\\text{-AlCl}_3^-$**.\n\nThe positively charged N atom acts as a **strong electron-withdrawing ($-I$) deactivating group**, shutting down further electrophilic attack!'
  },
  {
    id: 'chem-amines-28',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Concept',
    front: 'Why are arenediazonium salts ($\\text{ArN}_2^+\\text{Cl}^-$) much more stable than aliphatic diazonium salts ($\\text{RN}_2^+\\text{Cl}^-$)? Which diazonium salt is stable even at room temperature?',
    back: '- **Resonance stabilization:** In $\\text{Ph-N}^+\\equiv\\text{N}$, the positive charge is **dispersed into the benzene ring** (creating partial $\\text{C=N}$ double-bond character that slows $\\text{N}_2$ loss), whereas aliphatic $\\text{R-N}_2^+$ has no resonance and loses $\\text{N}_2$ instantaneously.\n- **Room-temperature stable salt:** Benzenediazonium fluoroborate (**$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{BF}_4^-$**) is water-insoluble and stable as a dry solid at room temperature!'
  },
  {
    id: 'chem-amines-29',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Write the Sandmeyer reactions of benzenediazonium chloride ($\\text{PhN}_2^+\\text{Cl}^-$).',
    back: 'Replacement of $-\\text{N}_2^+$ using **Cu(I) salts** (free-radical mechanism):\n- $\\text{PhN}_2^+\\text{Cl}^- + \\text{CuCl/HCl} \\longrightarrow \\mathbf{\\text{Ph-Cl}} + \\text{N}_2$\n- $\\text{PhN}_2^+\\text{Cl}^- + \\text{CuBr/HBr} \\longrightarrow \\mathbf{\\text{Ph-Br}} + \\text{N}_2$\n- $\\text{PhN}_2^+\\text{Cl}^- + \\text{CuCN/KCN} \\longrightarrow \\mathbf{\\text{Ph-CN}} + \\text{N}_2$\n\n(Sandmeyer gives **better yields** than Gattermann!)'
  },
  {
    id: 'chem-amines-30',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Compare Gattermann reaction with Sandmeyer reaction, and state how iodobenzene ($\\text{Ph-I}$) is made from $\\text{PhN}_2^+\\text{Cl}^-$.',
    back: '- **Gattermann reaction:** Uses **Copper powder** $+ \\text{HCl}$ (or $\\text{HBr}$) instead of $\\text{CuCl/CuBr}$ $\\to \\text{PhCl}$ or $\\text{PhBr} + \\text{N}_2$.\n- **Iodobenzene ($\\text{Ph-I}$):** Simply shake $\\text{PhN}_2^+\\text{Cl}^-$ with **aqueous $\\text{KI}$** (NO Cu catalyst needed!): $\\text{PhN}_2^+\\text{Cl}^- + \\text{KI} \\to \\mathbf{\\text{Ph-I}} + \\text{KCl} + \\text{N}_2\\uparrow$.'
  },
  {
    id: 'chem-amines-31',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'Write the Balz-Schiemann reaction for fluorobenzene, and state how nitrobenzene is made from $\\text{PhN}_2^+\\text{BF}_4^-$.',
    back: '- **Balz-Schiemann (for $\\text{Ar-F}$):**\n  $\\text{ArN}_2^+\\text{Cl}^- + \\text{HBF}_4 \\to \\text{ArN}_2^+\\text{BF}_4^-\\downarrow \\xrightarrow{\\Delta} \\mathbf{\\text{Ar-F}} + \\text{BF}_3\\uparrow + \\text{N}_2\\uparrow$\n- **For $\\text{Ar-NO}_2$:**\n  $\\text{ArN}_2^+\\text{BF}_4^- + \\text{NaNO}_2 \\xrightarrow{\\text{Cu},\\,\\Delta} \\mathbf{\\text{Ar-NO}_2} + \\text{N}_2 + \\text{NaBF}_4$ (crucial for placing $-\\text{NO}_2$ at difficult positions like *m*- or 1,3,5-!).'
  },
  {
    id: 'chem-amines-32',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'How is the $-\\text{N}_2^+$ group replaced by $-\\text{H}$ (deamination), and what are the oxidized byproducts?',
    back: 'Two mild reducing agents convert $\\text{ArN}_2^+\\text{Cl}^- \\longrightarrow \\mathbf{\\text{Ar-H}}$:\n1. **Hypophosphorous acid ($\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$):** $\\text{H}_3\\text{PO}_2$ is oxidized to **$\\text{H}_3\\text{PO}_3$** (phosphorous acid).\n2. **Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$):** Ethanol is oxidized to **$\\text{CH}_3\\text{CHO}$** (acetaldehyde).\n\n*Classic JEE synthesis:* Aniline $\\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}}$ 2,4,6-tribromoaniline $\\xrightarrow{\\text{NaNO}_2/\\text{HCl}}$ $\\xrightarrow{\\text{H}_3\\text{PO}_2}$ **1,3,5-tribromobenzene**!'
  },
  {
    id: 'chem-amines-33',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'What happens when $\\text{PhN}_2^+\\text{Cl}^-$ reacts with (a) warm $\\text{H}_2\\text{O}$ and (b) benzene + aq. $\\text{NaOH}$ (Gomberg-Bachmann)?',
    back: '- **(a) Warm $\\text{H}_2\\text{O}$ ($>283\\text{ K}$):** $\\text{PhN}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\to \\mathbf{\\text{Ph-OH (phenol)}} + \\text{N}_2\\uparrow + \\text{HCl}$.\n- **(b) Gomberg-Bachmann reaction:** $\\text{PhN}_2^+\\text{Cl}^- + \\text{C}_6\\text{H}_6 \\xrightarrow{\\text{NaOH}} \\mathbf{\\text{Ph-Ph (biphenyl)}} + \\text{N}_2 + \\text{NaCl} + \\text{H}_2\\text{O}$ (free-radical aryl coupling).'
  },
  {
    id: 'chem-amines-34',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'State the exact pH, product, and dye color for azo coupling of $\\text{PhN}_2^+\\text{Cl}^-$ with PHENOL.',
    back: '$\\text{Ph-N}_2^+\\text{Cl}^- + \\text{Ph-OH} \\xrightarrow{\\text{weakly alkaline, pH } 9\\text{--}10} \\mathbf{\\text{Ph-N=N-C}_6\\text{H}_4\\text{-OH } (p\\text{-hydroxyazobenzene})}$\n\n- **Color:** **ORANGE dye** (with $\\beta$-naphthol in $\\text{NaOH}$ $\\to$ **scarlet-red dye**, standard diagnostic test for $1^\\circ$ aromatic amines!).\n- **Why pH $9\\text{--}10$?** Converts phenol to the much more nucleophilic **phenoxide ion ($\\text{PhO}^-$)**; if pH $> 11$, $\\text{PhN}_2^+$ turns into unreactive diazohydroxide ($\\text{PhN=NOH}$).'
  },
  {
    id: 'chem-amines-35',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'NCERT Fact',
    front: 'State the exact pH, product, and dye color for azo coupling of $\\text{PhN}_2^+\\text{Cl}^-$ with ANILINE.',
    back: '$\\text{Ph-N}_2^+\\text{Cl}^- + \\text{Ph-NH}_2 \\xrightarrow{\\text{weakly acidic, pH } 4\\text{--}5} \\mathbf{\\text{Ph-N=N-C}_6\\text{H}_4\\text{-NH}_2 \\text{ (}p\\text{-aminoazobenzene)}}$\n\n- **Color:** **YELLOW dye**.\n- **Why pH $4\\text{--}5$?** Acidic enough to keep $\\text{PhN}_2^+$ intact (and catalyze diazoamino rearrangement), yet mild enough so free aniline isn\'t completely protonated to unreactive $\\text{PhNH}_3^+$!\n- *Note:* Coupling is an **EAS** where $\\text{PhN}_2^+$ is a weak electrophile (faster when $\\text{PhN}_2^+$ carries EWG like $p\\text{-NO}_2$!).'
  },
  {
    id: 'chem-amines-36',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'Amines & Diazonium Salts',
    tag: 'Reaction',
    front: 'What is Hoffmann exhaustive methylation & elimination, and which alkene is always major?',
    back: '$\\text{R-NH}_2 \\xrightarrow{\\text{excess CH}_3\\text{I}} \\text{R-N}^+(\\text{CH}_3)_3\\text{I}^- \\xrightarrow{\\text{moist Ag}_2\\text{O}} \\text{R-N}^+(\\text{CH}_3)_3\\text{OH}^- \\xrightarrow{\\Delta} \\mathbf{\\text{Least substituted (Hofmann) alkene}} + \\text{Me}_3\\text{N} + \\text{H}_2\\text{O}$\n\n- Proceeds via **$\\text{E}2$** (*anti*-periplanar); the bulky, poor leaving group $-\\text{N}^+\\text{Me}_3$ creates carbanion character in the TS, preferentially abstracting the **most acidic, least hindered $\\beta\\text{-H}$** (terminal alkene major!).'
  },

  // =========================================================================
  // CHAPTER 7: Biomolecules & Purification Methods (36 cards)
  // =========================================================================
  {
    id: 'chem-biomolecules-01',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Classify carbohydrates by hydrolysis behavior with key NCERT examples of each class.',
    back: '1. **Monosaccharides** (cannot hydrolyze further): Glucose (aldohexose), Fructose (ketohexose), Ribose (aldopentose), Galactose.\n2. **Oligosaccharides** (2–10 monosaccharide units; esp. **Disaccharides**): **Sucrose** (Glu + Fru), **Maltose** (Glu + Glu), **Lactose** (Gal + Glu).\n3. **Polysaccharides** ($>10$ units, non-sugars): Starch, Cellulose, Glycogen.'
  },
  {
    id: 'chem-biomolecules-02',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'How is $\\text{D}$/$\\text{L}$ relative configuration assigned to a sugar, and does $\\text{D}$ mean dextrorotatory $(+)$?',
    back: '- Look at the **lowest (highest-numbered) chiral carbon** in the standard Fischer projection (most oxidized C at top):\n  - **$-\\text{OH}$ on the RIGHT $\\implies \\mathbf{\\text{D}}$-sugar** (related to $\\text{D}-(+)$-glyceraldehyde).\n  - **$-\\text{OH}$ on the LEFT $\\implies \\mathbf{\\text{L}}$-sugar**.\n- **JEE Trap:** $\\text{D}/\\text{L}$ has **NO relation** to optical rotation $(+)/(-)$! Example: **$\\text{D}-(-)$-Fructose** is $\\text{D}$-configuration yet strongly **laevorotatory** ($-92.4^\\circ$)!'
  },
  {
    id: 'chem-biomolecules-03',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'What structural evidence for open-chain D-glucose comes from its reactions with (a) $\\text{HI}/\\Delta$, (b) $\\text{NH}_2\\text{OH}$ / $\\text{HCN}$, and (c) $\\text{Ac}_2\\text{O}$?',
    back: '- **(a) Prolonged heating with $\\text{HI}$:** Yields ***n*-hexane** $\\implies$ all 6 carbons are in a **straight unbranched chain**.\n- **(b) $\\text{NH}_2\\text{OH}$ (oxime) & $\\text{HCN}$ (cyanohydrin):** Confirms **1 carbonyl ($\\text{C=O}$) group**.\n- **(c) Acetic anhydride ($\\text{Ac}_2\\text{O}$):** Gives **glucose pentaacetate** $\\implies$ **5 $-\\text{OH}$ groups** attached to 5 **different** carbons (since glucose is stable).'
  },
  {
    id: 'chem-biomolecules-04',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Reaction',
    front: 'Compare the oxidation of D-glucose with mild $\\text{Br}_2/\\text{H}_2\\text{O}$ vs strong $\\text{conc. HNO}_3$, and reduction with $\\text{NaBH}_4$.',
    back: '- **Mild oxidant ($\\text{Br}_2/\\text{H}_2\\text{O}$):** Oxidizes ONLY $-\\text{CHO} \\to \\mathbf{\\text{Gluconic acid}}$ (monocarboxylic acid $\\implies$ proves carbonyl is an **aldehyde**; does NOT oxidize fructose!).\n- **Strong oxidant ($\\text{conc. HNO}_3$):** Oxidizes BOTH $-\\text{CHO}$ and C6 $-\\text{CH}_2\\text{OH} \\to \\mathbf{\\text{Saccharic (glucaric) acid}}$ (dicarboxylic acid $\\implies$ proves one **$1^\\circ$ $-\\text{OH}$ group**!).\n- **Reduction ($\\text{NaBH}_4$ or $\\text{Na-Hg}/\\text{H}_2\\text{O}$):** Gives **D-sorbitol** (hexahydric alcohol).'
  },
  {
    id: 'chem-biomolecules-05',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'List the four NCERT facts proving that D-glucose exists predominantly as a CYCLIC hemiacetal rather than a free open-chain aldehyde.',
    back: '1. Despite having an aldehyde group, glucose **FAILS Schiff\'s test** and **FAILS the $\\text{NaHSO}_3$ bisulfite test**.\n2. **Glucose pentaacetate does NOT react with $\\text{NH}_2\\text{OH}$** (proving no free $-\\text{CHO}$ exists once the cyclic C1-OH is locked as acetate!).\n3. Exists in **two distinct crystalline forms**: $\\alpha$ (MP $419\\text{ K}$) and $\\beta$ (MP $423\\text{ K}$).\n4. Exhibits **mutarotation** in aqueous solution.'
  },
  {
    id: 'chem-biomolecules-06',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Concept',
    front: 'Distinguish between $\\alpha$-D-(+)-glucopyranose and $\\beta$-D-(+)-glucopyranose in Fischer, Haworth, and Chair conformations.',
    back: 'They are **C1 anomers** (diastereomers differing ONLY in configuration at the hemiacetal C1 anomeric carbon; ring is 6-membered C1–C5 pyranose):\n- **$\\alpha$-D-glucopyranose:** C1-OH is **right** (Fischer), **DOWN / *trans*** to $\\text{C6-CH}_2\\text{OH}$ (Haworth), and **AXIAL** in chair.\n- **$\\beta$-D-glucopyranose:** C1-OH is **left** (Fischer), **UP / *cis*** to $\\text{C6-CH}_2\\text{OH}$ (Haworth), and **EQUATORIAL** in chair (**ALL 5 ring substituents equatorial** $\\implies$ $\\beta$ is more stable in water, $64\\%$!).'
  },
  {
    id: 'chem-biomolecules-07',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'What is mutarotation? Give the equilibrium specific rotation and composition of D-glucose in water.',
    back: '**Mutarotation:** Spontaneous change in optical rotation of a freshly prepared aqueous solution of an optically active sugar until equilibrium is reached via the open-chain form.\n\n- $\\alpha$-D-glucose ($[\\alpha]_D = +111^\\circ$) $\\rightleftharpoons$ open-chain ($<0.1\\%$) $\\rightleftharpoons$ $\\beta$-D-glucose ($[\\alpha]_D = +19.2^\\circ$).\n- **Equilibrium rotation:** **$+52.5^\\circ$** ($\\approx 36\\%\\,\\alpha$ and $64\\%\\,\\beta$).\n- **Rule:** Only sugars with a **free hemiacetal/hemiketal** (reducing sugars) show mutarotation — **Sucrose does NOT mutarotate!**'
  },
  {
    id: 'chem-biomolecules-08',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Concept',
    front: 'Define Epimers and Anomers, and name the C2 and C4 epimers of D-glucose.',
    back: '- **Epimers:** Diastereomeric sugars differing in configuration at **ONLY ONE** chiral carbon.\n  - **C2 epimer of D-glucose:** **D-Mannose**\n  - **C4 epimer of D-glucose:** **D-Galactose**\n- **Anomers:** Special epimers that differ ONLY at the **anomeric (hemiacetal/hemiketal) carbon** (C1 in aldoses, C2 in ketoses) — e.g., $\\alpha$- and $\\beta$-D-glucose.'
  },
  {
    id: 'chem-biomolecules-09',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'Why do D-glucose, D-mannose, and D-fructose all form the EXACT SAME yellow crystalline osazone with excess phenylhydrazine ($\\text{PhNHNH}_2$)?',
    back: 'Osazone formation consumes **3 equivalents of $\\text{PhNHNH}_2$** (1 to form hydrazone, 1 to oxidize adjacent carbon, 1 to form the second hydrazone), converting **C1 and C2** into $sp^2$ hydrazones ($\\text{-CH=NNHPh}$ and $\\text{-C(=NNHPh)-}$).\n\nSince D-glucose, D-mannose, and D-fructose have **identical configurations at C3, C4, and C5**, destroying stereochemistry at C1 & C2 yields the **exact same glucosazone**! *(D-galactose differs at C4 $\\implies$ different osazone!)*'
  },
  {
    id: 'chem-biomolecules-10',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'Fructose is a KETOSE ($\\text{D}-(-)$-fructose, 5-membered furanose ring) — why does it still give POSITIVE Tollens\' and Fehling\'s tests?',
    back: 'In the **alkaline medium** of Tollens\' and Fehling\'s reagents, fructose undergoes **Lobry de Bruyn–van Ekenstein rearrangement** (enolization via a common **1,2-enediol** intermediate) to equilibrate with **D-glucose and D-mannose** (aldoses), which are then oxidized!\n\n- *Contrast:* With neutral/acidic **$\\text{Br}_2/\\text{H}_2\\text{O}$**, fructose does **NOT** isomerize and gives **NO reaction** (distinguishes glucose from fructose!).'
  },
  {
    id: 'chem-biomolecules-11',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Concept',
    front: 'What makes a sugar REDUCING vs NON-REDUCING? Classify all monosaccharides, maltose, lactose, and sucrose.',
    back: '- **Reducing sugar:** Contains a **free hemiacetal or hemiketal $-\\text{OH}$** at an anomeric carbon (can open to $-\\text{CHO}$ in water $\\implies$ reduces Tollens\'/Fehling\'s and shows mutarotation).\n  - Examples: **ALL monosaccharides** (glucose, fructose, galactose, ribose), **Maltose**, **Lactose**.\n- **Non-reducing sugar:** ALL anomeric carbons are locked in **acetal/glycosidic linkages** $\\implies$ cannot open in water.\n  - Examples: **Sucrose**, **Trehalose**, **Methyl glycosides**, Starch, Cellulose.'
  },
  {
    id: 'chem-biomolecules-12',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'State the exact glycosidic linkage in Sucrose and explain why hydrolyzed sucrose is called **Invert Sugar**.',
    back: '- **Linkage in Sucrose:** **$\\alpha$-D-glucose (C1) $\\longleftrightarrow$ $\\beta$-D-fructose (C2)** (both anomeric carbons tied up $\\implies$ **non-reducing**!).\n- **Invert Sugar:** Sucrose is dextrorotatory ($+66.5^\\circ$). Hydrolysis (by acid or **invertase**) gives an equimolar mixture of D-glucose ($+52.5^\\circ$) and D-fructose ($-92.4^\\circ$). Because laevorotation of fructose exceeds dextrorotation of glucose, net rotation **inverts sign** to **$-19.9^\\circ$**!'
  },
  {
    id: 'chem-biomolecules-13',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Compare the monomer units, glycosidic linkages, and reducing nature of Maltose and Lactose.',
    back: '- **Maltose (malt sugar):** **$\\alpha$-D-glucose (C1) $\\longrightarrow$ $\\alpha$-D-glucose (C4)** ($\\alpha$-1,4 linkage). C1 of 2nd glucose is free $\\implies$ **Reducing**.\n- **Lactose (milk sugar):** **$\\beta$-D-galactose (C1) $\\longrightarrow$ $\\beta$-D-glucose (C4)** ($\\beta$-1,4 linkage). C1 of glucose is free $\\implies$ **Reducing**!'
  },
  {
    id: 'chem-biomolecules-14',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Compare the two components of Starch: Amylose vs Amylopectin.',
    back: 'Starch is a polymer of **$\\alpha$-D-glucose**:\n1. **Amylose ($15\\text{--}20\\%$):** **Water-SOLUBLE**, **unbranched linear** chain of $\\alpha$-1,4-glycosidic bonds; helical shape traps $\\text{I}_2$ to give **deep blue color**.\n2. **Amylopectin ($80\\text{--}85\\%$):** **Water-INSOLUBLE**, **branched** polymer with $\\alpha$-1,4 chains and **$\\alpha$-1,6 branching** points.'
  },
  {
    id: 'chem-biomolecules-15',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Compare Cellulose and Glycogen with Starch in terms of monomer, linkage, and biological role.',
    back: '- **Cellulose:** Straight-chain polymer of **$\\beta$-D-glucose** joined exclusively by **$\\beta$-1,4-glycosidic linkages** (plant cell walls; humans lack cellulase enzyme to hydrolyze $\\beta$-1,4 bonds).\n- **Glycogen ("animal starch"):** Polymer of **$\\alpha$-D-glucose** similar to amylopectin ($\\alpha$-1,4 + $\\alpha$-1,6) but **even MORE highly branched**; stored in liver, muscles, and brain.'
  },
  {
    id: 'chem-biomolecules-16',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'State two stereochemical traps of natural $\\alpha$-amino acids regarding **Glycine** and **Cysteine**.',
    back: 'All 20 natural proteinogenic $\\alpha$-amino acids have the **$\\text{L}$-configuration** ($-\\text{NH}_2$ on LEFT in Fischer), with two famous JEE traps:\n1. **Glycine ($\\text{H}_2\\text{N-CH}_2\\text{-COOH}$):** The ONLY natural $\\alpha$-amino acid that is **ACHIRAL (optically INACTIVE)**!\n2. **L-Cysteine ($\\text{HS-CH}_2\\text{-CH(NH}_2)\\text{COOH}$):** The ONLY chiral L-amino acid with **$(R)$** absolute configuration (all others are $(S)$!) because sulfur in $-\\text{CH}_2\\text{SH}$ outranks $-\\text{COOH}$ in CIP priority!'
  },
  {
    id: 'chem-biomolecules-17',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Shortcut',
    front: 'What are the 10 Essential Amino Acids (must be supplied in diet) using the **PVT TIM HALL** mnemonic?',
    back: '**P**henylalanine, **V**aline, **T**hreonine, **T**ryptophan, **I**soleucine, **M**ethionine, **H**istidine*, **A**rginine*, **L**eucine, **L**ysine.\n\n- *(Note: Histidine and Arginine are semi-essential — needed especially for growing children; NCERT marks all 10 with asterisks as essential!)*\n- **Non-essential** (synthesized by body): Gly, Ala, Ser, Cys, Tyr, Asp, Asn, Glu, Gln, Pro.'
  },
  {
    id: 'chem-biomolecules-18',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Classify key amino acids as Acidic, Basic, Sulfur-containing, Aromatic, and Heterocyclic.',
    back: '- **Acidic** (more $-\\text{COOH}$ than $-\\text{NH}_2$): **Aspartic acid (Asp)**, **Glutamic acid (Glu)**.\n- **Basic** (more $-\\text{NH}_2$/N than $-\\text{COOH}$): **Lysine (Lys)**, **Arginine (Arg)**, **Histidine (His)**.\n- **Sulfur-containing:** **Cysteine** ($-\\text{SH}$), **Methionine** ($-\\text{S-CH}_3$).\n- **Aromatic:** Phenylalanine, Tyrosine (phenolic $-\\text{OH}$), Tryptophan (indole).\n- **Secondary cyclic amine:** **Proline** (pyrrolidine ring — gives yellow with ninhydrin!).'
  },
  {
    id: 'chem-biomolecules-19',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Formula',
    front: 'What is a Zwitterion and how do you calculate the Isoelectric Point ($pI$) of neutral, acidic, and basic amino acids?',
    back: '**Zwitterion:** Dipolar ion ($^+\\text{H}_3\\text{N-CH(R)-COO}^-$) — explains why amino acids are crystalline, water-soluble, high-melting, amphoteric solids.\n\n**Isoelectric point ($pI$, pH of zero net charge & zero migration in electric field):**\n- **Neutral amino acid:** $pI = \\frac{pK_{a1} + pK_{a2}}{2}$ ($\\approx 5.5\\text{--}6.3$)\n- **Acidic amino acid:** $pI = \\frac{pK_{a1} + pK_{aR}}{2}$ (average of the **two LOWEST** $pK_a$ values, $\\approx 3$)\n- **Basic amino acid:** $pI = \\frac{pK_{a2} + pK_{aR}}{2}$ (average of the **two HIGHEST** $pK_a$ values, $\\approx 8\\text{--}11$).\n- At $\\text{pH} < pI$: cation (moves to cathode); at $\\text{pH} > pI$: anion (moves to anode).'
  },
  {
    id: 'chem-biomolecules-20',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Concept',
    front: 'State key facts about the Peptide Bond ($-\\text{CO-NH}-$) and the diagnostic tests for amino acids & proteins.',
    back: '- **Peptide bond:** Formed by condensation ($-\\text{H}_2\\text{O}$) of $-\\text{COOH}$ and $-\\text{NH}_2$; $n$ amino acids have **$n - 1$ peptide linkages** (a tripeptide has 3 amino acids & 2 peptide bonds!). Has partial double-bond character (planar, *trans*).\n- **Ninhydrin test:** All $\\alpha$-amino acids give **Ruhemann\'s purple** (EXCEPT **proline/hydroxyproline $\\to$ yellow**).\n- **Biuret test ($\\text{CuSO}_4 + \\text{NaOH}$):** **Violet color** for compounds with **$\\ge 2$ peptide bonds** (tripeptides and proteins; dipeptides & free amino acids test negative!).\n- **Xanthoproteic test (conc. $\\text{HNO}_3$):** Yellow color for aromatic amino acids (Phe, Tyr, Trp).'
  },
  {
    id: 'chem-biomolecules-21',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Distinguish the four levels of Protein Structure ($1^\\circ, 2^\\circ, 3^\\circ, 4^\\circ$) and the forces stabilizing each.',
    back: '1. **Primary ($1^\\circ$):** Exact linear **sequence of amino acids** held by covalent **peptide bonds**.\n2. **Secondary ($2^\\circ$):** Local folding stabilized by **H-bonds** between $-\\text{CO}-$ and $-\\text{NH}-$:\n   - **$\\alpha$-Helix:** Right-handed coil with **intramolecular H-bonds** ($\\text{C=O}$ of $i$ to $\\text{N-H}$ of $i+4$).\n   - **$\\beta$-Pleated sheet:** Stretched chains held by **intermolecular H-bonds**.\n3. **Tertiary ($3^\\circ$):** Overall 3D folding stabilized by **H-bonds, disulfide ($-\\text{S-S}-$) linkages, ionic/salt bridges, and hydrophobic/van der Waals forces**.\n4. **Quaternary ($4^\\circ$):** Spatial arrangement of **multiple polypeptide subunits** (e.g., hemoglobin = $2\\alpha + 2\\beta$).'
  },
  {
    id: 'chem-biomolecules-22',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Compare Fibrous vs Globular proteins and state exactly what happens during **Denaturation** of a protein.',
    back: '- **Fibrous proteins:** Fiber-like parallel chains, **water-INSOLUBLE** (e.g., **keratin** in hair/wool/silk, **myosin** in muscles).\n- **Globular proteins:** Spherical coiled chains, **water-SOLUBLE** (e.g., **insulin**, **albumins**, **hemoglobin**, enzymes).\n- **Denaturation** (by heat, pH change, heavy metals): Uncoils globules & destroys **$2^\\circ, 3^\\circ$, and $4^\\circ$ structures** (loss of biological activity; e.g., boiling egg white, curdling milk), while the **$1^\\circ$ structure (peptide sequence) remains COMPLETELY INTACT**!'
  },
  {
    id: 'chem-biomolecules-23',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Summarize key NCERT properties of Enzymes and name the specific enzymes for sucrose, maltose, starch, and glucose fermentation.',
    back: '- Almost all enzymes are **globular proteins**; act as highly specific biocatalysts that lower activation energy $E_a$ (e.g., sucrose hydrolysis $E_a$ drops from $6.22$ to $2.15\\text{ kJ/mol}$!) without changing $\\Delta G$ or $K_{\\text{eq}}$.\n- **Key NCERT enzymes:**\n  - **Invertase:** Sucrose $\\to$ Glucose + Fructose\n  - **Maltase:** Maltose $\\to$ 2 Glucose\n  - **Diastase:** Starch $\\to$ Maltose\n  - **Zymase:** Glucose $\\to$ Ethanol + $\\text{CO}_2$\n  - **Urease:** Urea $\\to \\text{NH}_3 + \\text{CO}_2$.'
  },
  {
    id: 'chem-biomolecules-24',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'Classify Vitamins as Water-Soluble vs Fat-Soluble, and state the famous Vitamin $\\text{B}_{12}$ storage exception!',
    back: '- **Fat-soluble (ADEK):** Vitamins **A, D, E, K** — stored in **liver and adipose (fat) tissues**.\n- **Water-soluble:** **Vitamin B-complex** and **Vitamin C** — excreted readily in urine, must be supplied regularly in diet.\n- **JEE Trap:** **Vitamin $\\text{B}_{12}$ (cyanocobalamin)** is water-soluble YET it **CAN be stored in the human liver**! Also, it is the only vitamin containing a metal ion (**Cobalt, $\\text{Co}$**).'
  },
  {
    id: 'chem-biomolecules-25',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Recall the complete NCERT table of Vitamins, their chemical names, and their deficiency diseases.',
    back: '- **Vit A (Retinol):** Xerophthalmia (hardening of cornea), night blindness\n- **Vit $\\text{B}_1$ (Thiamine):** Beri-beri\n- **Vit $\\text{B}_2$ (Riboflavin):** Cheilosis (fissuring at mouth corners), digestive disorders\n- **Vit $\\text{B}_6$ (Pyridoxine):** Convulsions\n- **Vit $\\text{B}_{12}$ (Cyanocobalamin):** Pernicious anaemia (RBC deficient in Hb)\n- **Vit C (Ascorbic acid):** Scurvy (bleeding gums)\n- **Vit D (Calciferol):** Rickets (children), Osteomalacia (adults)\n- **Vit E (Tocopherol):** Increased fragility of RBCs & muscular weakness\n- **Vit K (Phylloquinone):** Increased blood clotting time.'
  },
  {
    id: 'chem-biomolecules-26',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Compare DNA and RNA in terms of pentose sugar, nitrogenous bases, and Nucleoside vs Nucleotide.',
    back: '- **Pentose sugar:** DNA = **$\\beta$-D-2-deoxyribose** (lacks $-\\text{OH}$ at C2); RNA = **$\\beta$-D-ribose**.\n- **Bases:**\n  - **Purines (bicyclic):** Adenine (**A**), Guanine (**G**) — in BOTH DNA & RNA.\n  - **Pyrimidines (monocyclic):** Cytosine (**C**) in both; **Thymine (T, 5-methyluracil)** ONLY in DNA; **Uracil (U)** ONLY in RNA.\n- **Nucleoside** = Sugar $+$ Base (at C1\').\n- **Nucleotide** = Sugar $+$ Base $+$ Phosphate (at C5\').'
  },
  {
    id: 'chem-biomolecules-27',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'State the backbone linkage, base-pairing H-bonds, and Chargaff\'s rule in the Watson-Crick DNA double helix.',
    back: '- **Backbone linkage:** **$3\'\\text{--}5\'$ phosphodiester linkage** joining C3\' of one pentose to C5\' of the next.\n- **Complementary H-bonding (antiparallel strands):**\n  - **A $=$ T** (**2 hydrogen bonds**)\n  - **G $\\equiv$ C** (**3 hydrogen bonds** $\\implies$ higher G–C content gives higher DNA melting temp $T_m$!).\n- **Chargaff\'s rule:** In double-stranded DNA, $[\\text{A}] = [\\text{T}]$ and $[\\text{G}] = [\\text{C}]$, so $\\frac{\\text{A}+\\text{G}}{\\text{T}+\\text{C}} = 1$.'
  },
  {
    id: 'chem-biomolecules-28',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Classify major human Hormones by chemical nature (NCERT) and note the deficiency disease of Thyroxine.',
    back: '1. **Steroids:** Estrogens (estradiol), Androgens (testosterone), Progesterone, Glucocorticoids/Mineralocorticoids (adrenal cortex).\n2. **Polypeptides:** **Insulin** (lowers blood glucose) & **Glucagon** (raises blood glucose), endorphins.\n3. **Amino acid derivatives:** **Epinephrine** (adrenaline), Norepinephrine, **Thyroxine** (iodinated derivative of **tyrosine** — iodine deficiency causes **hypothyroidism / goitre**!).'
  },
  {
    id: 'chem-biomolecules-29',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'When are Sublimation, Crystallization, and Differential Extraction used to purify organic compounds?',
    back: '- **Sublimation:** Separates **sublimable solids** (solid $\\rightleftharpoons$ vapor without melting) from non-sublimable impurities — e.g., **camphor, naphthalene, benzoic acid, anthracene, iodine**.\n- **Crystallization:** Based on difference in **solubility** of compound and impurities in a hot vs cold solvent.\n- **Differential extraction:** Extracts an organic compound from an **aqueous solution** by shaking in a separating funnel with an **immiscible organic solvent** (e.g., ether, $\\text{CHCl}_3$) in which it is much more soluble.'
  },
  {
    id: 'chem-biomolecules-30',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Match the four types of Distillation (Simple, Fractional, Reduced-Pressure/Vacuum, Steam) to their exact NCERT separation examples!',
    back: '1. **Simple distillation:** Liquids with large BP difference ($>30\\text{--}40\\text{ K}$) — e.g., **chloroform ($334\\text{ K}$) $+$ aniline ($457\\text{ K}$)**.\n2. **Fractional distillation:** Miscible liquids with **close BPs** — e.g., **crude petroleum fractions**, acetone + methanol.\n3. **Distillation under reduced pressure (vacuum):** High-BP liquids that **decompose at or below their normal BP** — e.g., **glycerol from spent-lye** in soap industry!\n4. **Steam distillation:** **Steam-volatile, water-immiscible** substances — e.g., ***o*-nitrophenol from *p*-nitrophenol**, **aniline–water mixture**.'
  },
  {
    id: 'chem-biomolecules-31',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Formula',
    front: 'Distinguish Adsorption vs Partition Chromatography, and state the Retardation Factor ($R_f$) formula and polarity rule.',
    back: '- **Adsorption chromatography:** Solid stationary phase (silica gel or alumina) + liquid mobile phase — **Column chromatography** & **Thin Layer Chromatography (TLC)**.\n- **Partition chromatography:** Liquid stationary phase (water trapped in paper) + liquid mobile phase — **Paper chromatography**.\n- **Retardation factor:** $R_f = \\frac{\\text{Distance moved by substance from baseline}}{\\text{Distance moved by solvent front from baseline}} \\le 1$\n- **Rule:** A **more polar** component is **more strongly adsorbed** on polar silica gel $\\implies$ travels slower $\\implies$ **LOWER $R_f$ value**!'
  },
  {
    id: 'chem-biomolecules-32',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'NCERT Fact',
    front: 'Summarize Lassaigne\'s Sodium Fusion Test (qualitative detection of N, S, N+S, and Halogens) with exact complex formulas & colors.',
    back: 'Fusing organic compound with metallic $\\text{Na}$ converts covalent N, S, X to ionic $\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$:\n- **Nitrogen ($\\text{NaCN}$):** Boil with $\\text{FeSO}_4$, then acidify with $\\text{H}_2\\text{SO}_4$ $\\to$ **Prussian blue** **$\\text{Fe}_4[\\text{Fe(CN)}_6]_3\\cdot x\\text{H}_2\\text{O}$** (iron(III) hexacyanoferrate(II)!).\n- **Sulfur ($\\text{Na}_2\\text{S}$):** (i) Sodium nitroprusside $\\to$ **violet** **$\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$**; (ii) Lead acetate/AcOH $\\to$ **black $\\text{PbS}\\downarrow$**.\n- **Both N & S together ($\\text{NaSCN}$):** With $\\text{Fe}^{3+} \\to$ **blood-red** **$[\\text{Fe(SCN)}]^{2+}$** (excess $\\text{Na}$ breaks $\\text{NaSCN}$ back into $\\text{NaCN} + \\text{Na}_2\\text{S}$!).\n- **Halogens:** Acidify with $\\text{HNO}_3 + \\text{AgNO}_3 \\to$ $\\text{AgCl}$ (white, soluble in $\\text{NH}_4\\text{OH}$), $\\text{AgBr}$ (pale yellow, sparingly soluble), $\\text{AgI}$ (yellow, insoluble).'
  },
  {
    id: 'chem-biomolecules-33',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'List the three classic JEE Traps in Lassaigne\'s test (hydrazine, diazonium salts, and boiling with conc. $\\text{HNO}_3$).',
    back: '1. **Hydrazine ($\\text{NH}_2\\text{NH}_2$):** Contains N but **NO carbon** $\\implies$ cannot form $\\text{NaCN}$ $\\implies$ **FAILS Lassaigne\'s N-test** (unless fused with an added carbon source!).\n2. **Diazonium salts ($\\text{ArN}_2^+\\text{Cl}^-$):** Decompose on heating, losing $\\text{N}_2$ gas before reacting with $\\text{Na}$ $\\implies$ **FAIL Lassaigne\'s N-test**!\n3. **Why boil Lassaigne\'s extract with conc. $\\text{HNO}_3$ before $\\text{AgNO}_3$ halide test?** To decompose interfering $\\text{NaCN}$ and $\\text{Na}_2\\text{S}$ into escaping $\\text{HCN}\\uparrow$ and $\\text{H}_2\\text{S}\\uparrow$ (otherwise $\\text{AgCN}$ white ppt or $\\text{Ag}_2\\text{S}$ black ppt interferes!).'
  },
  {
    id: 'chem-biomolecules-34',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Formula',
    front: 'Write Liebig\'s combustion formulas for quantitative estimation of % Carbon and % Hydrogen, and name the absorbents used.',
    back: 'Organic compound (mass $m$) is oxidized with $\\text{CuO}$ to $\\text{CO}_2$ and $\\text{H}_2\\text{O}$:\n- **Water** is absorbed in **anhydrous $\\text{CaCl}_2$** (or $\\text{Mg(ClO}_4)_2$); **$\\text{CO}_2$** is absorbed in **conc. $\\text{KOH}$**!\n- $\\%\\text{ C} = \\frac{12}{44} \\times \\frac{m_{\\text{CO}_2}}{m} \\times 100$\n- $\\%\\text{ H} = \\frac{2}{18} \\times \\frac{m_{\\text{H}_2\\text{O}}}{m} \\times 100$.'
  },
  {
    id: 'chem-biomolecules-35',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'JEE Trap',
    front: 'Compare Dumas method vs Kjeldahl\'s method for Nitrogen estimation (formulas + WHICH compounds FAIL Kjeldahl!).',
    back: '- **Dumas method (universal — works for ALL N-compounds):** Heats with $\\text{CuO}$ to liberate free $\\text{N}_2$ collected over $\\text{KOH}$: $\\%\\text{ N} = \\frac{28}{22400} \\times \\frac{V_{\\text{N}_2\\,(\\text{STP, mL})}}{m} \\times 100$.\n- **Kjeldahl\'s method:** Digests with conc. $\\text{H}_2\\text{SO}_4 \\to (\\text{NH}_4)_2\\text{SO}_4 \\xrightarrow{\\text{NaOH}} \\text{NH}_3$ absorbed in standard acid:\n  $\\%\\text{ N} = \\frac{1.4 \\times M_{\\text{acid}} \\times n_{\\text{basicity}} \\times V_{\\text{acid used (mL)}}}{m} = \\frac{1.4 \\times N \\times V}{m}$\n- **JEE Trap — Kjeldahl FAILS for:**\n  1. **Nitro** compounds ($-\\text{NO}_2$)\n  2. **Azo** compounds ($-\\text{N=N}-$)\n  3. **Nitrogen inside a ring** (e.g., **pyridine**, quinoline) — these do NOT convert to $(\\text{NH}_4)_2\\text{SO}_4$!'
  },
  {
    id: 'chem-biomolecules-36',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'Biomolecules & Purification Methods',
    tag: 'Formula',
    front: 'Write the Carius method quantitative formulas for Halogens ($\\text{X}$), Sulfur ($\\text{S}$), and Phosphorus ($\\text{P}$).',
    back: 'Compound (mass $m$) is heated with **fuming $\\text{HNO}_3$** in a sealed Carius tube:\n- **Halogens** ($+ \\text{AgNO}_3 \\to \\text{AgX}\\downarrow$): $\\%\\text{ X} = \\frac{\\text{At. mass of X}}{\\text{Molar mass of AgX}} \\times \\frac{m_{\\text{AgX}}}{m} \\times 100$\n- **Sulfur** ($\\to \\text{H}_2\\text{SO}_4 \\xrightarrow{\\text{BaCl}_2} \\text{BaSO}_4\\downarrow$, $M=233$): $\\%\\text{ S} = \\frac{32}{233} \\times \\frac{m_{\\text{BaSO}_4}}{m} \\times 100$\n- **Phosphorus** ($\\to \\text{H}_3\\text{PO}_4$):\n  - As $\\text{Mg}_2\\text{P}_2\\text{O}_7$ ($M=222$): $\\%\\text{ P} = \\frac{62}{222} \\times \\frac{m_{\\text{Mg}_2\\text{P}_2\\text{O}_7}}{m} \\times 100$\n  - As ammonium phosphomolybdate ($(\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3$, $M=1877$): $\\%\\text{ P} = \\frac{31}{1877} \\times \\frac{m_{\\text{ppt}}}{m} \\times 100$.'
  }
];

