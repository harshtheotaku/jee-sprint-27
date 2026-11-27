import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

function pushHandcrafted(out, chapterId, cards, startIdx = 0) {
  cards.forEach((c, i) => {
    const tag = c.year ? { year: c.year, shift: c.shift } : shiftForIndex(startIdx + i);
    out.push(buildMcq({
      id: `${chapterId}-hc-${i + 1}`,
      chapterId,
      subject: 'chemistry',
      year: tag.year,
      shift: tag.shift,
      diff: c.diff || 'Moderate',
      question: c.q,
      correct: c.ok,
      distractors: c.d,
      solution: c.sol
    }));
  });
}

// ============================================================================
// CHAPTER 1: chem-periodic — Periodic Table & Periodicity
// ============================================================================
function buildPeriodic() {
  const out = [];
  const cid = 'chem-periodic';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT & Statement I/II MCQs (34)
  const hc = [
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'The correct order of first ionization enthalpy ($\\text{IE}_1$) for the second-period elements $\\text{Li, Be, B, C, N, O, F}$ is:',
      ok: '$\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F}$',
      d: [
        '$\\text{Li} < \\text{Be} < \\text{B} < \\text{C} < \\text{N} < \\text{O} < \\text{F}$',
        '$\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{N} < \\text{O} < \\text{F}$',
        '$\\text{Li} < \\text{Be} < \\text{B} < \\text{C} < \\text{O} < \\text{N} < \\text{F}$'
      ],
      sol: 'Across Period 2, $\\text{IE}_1$ increases generally, with two NCERT anomalies: $\\text{Be}(2s^2) > \\text{B}(2s^2 2p^1)$ due to greater penetration of $2s$ electrons, and $\\text{N}(2p^3) > \\text{O}(2p^4)$ due to half-filled stability of $2p^3$ and inter-electronic repulsion in $2p^4$. Hence $\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'The correct order of second ionization enthalpy ($\\text{IE}_2$) among $\\text{C, N, O}$ and $\\text{F}$ is:',
      ok: '$\\text{O} > \\text{F} > \\text{N} > \\text{C}$',
      d: [
        '$\\text{F} > \\text{O} > \\text{N} > \\text{C}$',
        '$\\text{F} > \\text{N} > \\text{O} > \\text{C}$',
        '$\\text{N} > \\text{O} > \\text{F} > \\text{C}$'
      ],
      sol: 'After removing one electron: $\\text{O}^+(2p^3)$ attains an extra-stable half-filled configuration, making its $\\text{IE}_2$ higher than $\\text{F}^+(2p^4)$. Thus $\\text{IE}_2$: $\\text{O} > \\text{F} > \\text{N} > \\text{C}$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'The correct order of magnitude of negative electron gain enthalpy ($|\\Delta_{eg}H|$) for halogens is:',
      ok: '$\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$',
      d: [
        '$\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$',
        '$\\text{Cl} > \\text{Br} > \\text{F} > \\text{I}$',
        '$\\text{I} > \\text{Br} > \\text{Cl} > \\text{F}$'
      ],
      sol: 'Adding an electron to the compact $2p$ subshell of $\\text{F}$ suffers significant inter-electronic repulsion compared to the larger $3p$ subshell of $\\text{Cl}$. Hence $\\Delta_{eg}H$: $\\text{Cl}(-349) > \\text{F}(-328) > \\text{Br}(-325) > \\text{I}(-295)\\text{ kJ mol}^{-1}$ in magnitude.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Among Group 16 elements ($\\text{O, S, Se, Te, Po}$), the element with the least negative electron gain enthalpy is:',
      ok: '$\\text{O}$',
      d: ['$\\text{Po}$', '$\\text{Te}$', '$\\text{S}$'],
      sol: 'Due to the very small size and high electron density of the $2p$ orbital in oxygen, incoming electron repulsion makes $\\Delta_{eg}H(\\text{O}) = -141\\text{ kJ mol}^{-1}$ the least negative in Group 16 ($\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$).'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> The atomic radius of $\\text{Ga}$ is smaller than that of $\\text{Al}$.<br><b>Statement II:</b> Presence of ten $3d$-electrons in $\\text{Ga}$ offers poor shielding of the nuclear charge.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Both Statement I and Statement II are true, but Statement II is not the correct explanation',
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true'
      ],
      sol: 'The atomic radius of $\\text{Ga}$ ($135\\text{ pm}$) is less than $\\text{Al}$ ($143\\text{ pm}$) because the $3d^{10}$ electrons in $\\text{Ga}$ shield the nuclear charge poorly, increasing $Z_{\\text{eff}}$ on the outer $4s^2 4p^1$ shell.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Which of the following elements has a positive (endothermic) first electron gain enthalpy ($\\Delta_{eg}H_1 > 0$)?',
      ok: '$\\text{N}$',
      d: ['$\\text{C}$', '$\\text{O}$', '$\\text{P}$'],
      sol: 'Nitrogen has a stable half-filled $2p^3$ configuration and small atomic size, so adding an electron requires energy ($\\Delta_{eg}H_1 > 0$). Noble gases and $\\text{Be, Mg}$ also have positive $\\Delta_{eg}H_1$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Among the noble gases, which element has the most positive electron gain enthalpy ($\\Delta_{eg}H$)?',
      ok: '$\\text{Ne}$',
      d: ['$\\text{He}$', '$\\text{Ar}$', '$\\text{Xe}$'],
      sol: 'According to NCERT data, $\\Delta_{eg}H$ values (in $\\text{kJ mol}^{-1}$) are: $\\text{He}(+48)$, $\\text{Ne}(+116)$, $\\text{Ar}(+96)$, $\\text{Kr}(+96)$, $\\text{Xe}(+77)$, $\\text{Rn}(+68)$. Thus $\\text{Ne}$ has the most positive $\\Delta_{eg}H$.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'Which pair of elements shows a diagonal relationship in the modern periodic table?',
      ok: '$\\text{Be}$ and $\\text{Al}$',
      d: ['$\\text{Na}$ and $\\text{Ca}$', '$\\text{Mg}$ and $\\text{Al}$', '$\\text{B}$ and $\\text{P}$'],
      sol: 'Period 2 elements show diagonal similarity with Period 3 elements of the next group due to comparable ionic charge-to-radius ratios: $\\text{Li-Mg}$, $\\text{Be-Al}$, and $\\text{B-Si}$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'The correct order of first ionization enthalpy ($\\text{IE}_1$) for Group 13 elements is:',
      ok: '$\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$',
      d: [
        '$\\text{B} > \\text{Al} > \\text{Ga} > \\text{In} > \\text{Tl}$',
        '$\\text{B} > \\text{Ga} > \\text{Al} > \\text{Tl} > \\text{In}$',
        '$\\text{B} > \\text{Al} > \\text{In} > \\text{Ga} > \\text{Tl}$'
      ],
      sol: 'NCERT $\\text{IE}_1$ values ($\\text{kJ mol}^{-1}$): $\\text{B}(801) > \\text{Tl}(589) > \\text{Ga}(579) > \\text{Al}(577) > \\text{In}(558)$. Poor shielding of $3d^{10}$ raises $\\text{Ga} > \\text{Al}$, and poor shielding of $4f^{14} 5d^{10}$ raises $\\text{Tl}$ above $\\text{Ga, Al, In}$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'The correct order of Pauling electronegativity in Group 13 is:',
      ok: '$\\text{B} > \\text{Tl} > \\text{In} > \\text{Ga} > \\text{Al}$',
      d: [
        '$\\text{B} > \\text{Al} > \\text{Ga} > \\text{In} > \\text{Tl}$',
        '$\\text{B} > \\text{Ga} > \\text{Al} > \\text{In} > \\text{Tl}$',
        '$\\text{Tl} > \\text{In} > \\text{Ga} > \\text{Al} > \\text{B}$'
      ],
      sol: 'NCERT electronegativity values for Group 13: $\\text{B}(2.0) > \\text{Tl}(1.8) > \\text{In}(1.7) > \\text{Ga}(1.6) > \\text{Al}(1.5)$. Electronegativity decreases from $\\text{B}$ to $\\text{Al}$ and then increases marginally down to $\\text{Tl}$ due to $d$- and $f$-orbital contractions.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'Mendeleev predicted the existence of "Eka-Aluminium" and "Eka-Silicon", which were later discovered as:',
      ok: 'Gallium and Germanium',
      d: ['Scandium and Gallium', 'Germanium and Indium', 'Gallium and Tin'],
      sol: 'Mendeleev left gaps below $\\text{B}$, $\\text{Al}$, and $\\text{Si}$: Eka-Boron = $\\text{Sc}$, Eka-Aluminium = $\\text{Ga}$, and Eka-Silicon = $\\text{Ge}$.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Easy',
      q: 'In Moseley\'s X-ray spectral law $\\sqrt{\\nu} = a(Z - b)$, the frequency $\\nu$ of characteristic X-rays plotted linearly against atomic number $Z$ proved that:',
      ok: 'Atomic number is a more fundamental property of an element than atomic mass',
      d: [
        'Atomic mass uniquely determines chemical periodicity',
        'Isotopes must occupy different positions in the periodic table',
        'Ionization enthalpy varies inversely with $Z$'
      ],
      sol: 'Henry Moseley showed a straight-line plot of $\\sqrt{\\nu}$ vs atomic number $Z$ (and not atomic mass), establishing the Modern Periodic Law.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Which of the following pairs of elements have nearly identical atomic radii due to lanthanoid contraction?',
      ok: '$\\text{Zr}$ and $\\text{Hf}$',
      d: ['$\\text{Ti}$ and $\\text{Zr}$', '$\\text{Fe}$ and $\\text{Co}$', '$\\text{Na}$ and $\\text{K}$'],
      sol: 'Because of poor shielding by fourteen $4f$ electrons preceding $\\text{Hf}$ ($Z=72$), $\\text{Zr}$ ($160\\text{ pm}$) and $\\text{Hf}$ ($159\\text{ pm}$) possess nearly identical atomic radii.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'The correct order of acidic strength of the oxides $\\text{Al}_2\\text{O}_3, \\text{SiO}_2, \\text{P}_4\\text{O}_{10}, \\text{SO}_3, \\text{Cl}_2\\text{O}_7$ is:',
      ok: '$\\text{Al}_2\\text{O}_3 < \\text{SiO}_2 < \\text{P}_4\\text{O}_{10} < \\text{SO}_3 < \\text{Cl}_2\\text{O}_7$',
      d: [
        '$\\text{Cl}_2\\text{O}_7 < \\text{SO}_3 < \\text{P}_4\\text{O}_{10} < \\text{SiO}_2 < \\text{Al}_2\\text{O}_3$',
        '$\\text{SiO}_2 < \\text{Al}_2\\text{O}_3 < \\text{P}_4\\text{O}_{10} < \\text{SO}_3 < \\text{Cl}_2\\text{O}_7$',
        '$\\text{Al}_2\\text{O}_3 < \\text{P}_4\\text{O}_{10} < \\text{SiO}_2 < \\text{SO}_3 < \\text{Cl}_2\\text{O}_7$'
      ],
      sol: 'Across Period 3, as electronegativity and highest oxidation state increase from $+3$ to $+7$, oxide character changes smoothly from amphoteric ($\\text{Al}_2\\text{O}_3$) to strongly acidic ($\\text{Cl}_2\\text{O}_7$).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Which set contains ONLY neutral oxides?',
      ok: '$\\text{CO, NO, N}_2\\text{O}$',
      d: [
        '$\\text{CO}_2, \\text{NO}_2, \\text{N}_2\\text{O}_5$',
        '$\\text{CO, NO, SO}_2$',
        '$\\text{ZnO, Al}_2\\text{O}_3, \\text{BeO}$'
      ],
      sol: 'The three classic NCERT neutral oxides are $\\text{CO}$, $\\text{NO}$, and $\\text{N}_2\\text{O}$. They react with neither acids nor bases to form salts.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'The correct order of second ionization enthalpy ($\\text{IE}_2$) among $\\text{Li, Be, B, C}$ is:',
      ok: '$\\text{Li} > \\text{B} > \\text{C} > \\text{Be}$',
      d: [
        '$\\text{C} > \\text{B} > \\text{Be} > \\text{Li}$',
        '$\\text{Li} > \\text{C} > \\text{B} > \\text{Be}$',
        '$\\text{Be} > \\text{B} > \\text{C} > \\text{Li}$'
      ],
      sol: 'Removing the second electron: $\\text{Li}^+(1s^2)$ breaks a noble gas core (highest $\\text{IE}_2$). Among the rest, $\\text{B}^+(2s^2) > \\text{C}^+(2s^2 2p^1) > \\text{Be}^+(2s^1)$. Thus $\\text{Li} > \\text{B} > \\text{C} > \\text{Be}$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> The second electron gain enthalpy ($\\Delta_{eg}H_2$) of oxygen to form $\\text{O}^{2-}(g)$ from $\\text{O}^-(g)$ is always endothermic.<br><b>Statement II:</b> Adding an electron to a negatively charged $\\text{O}^-$ ion overcomes strong electrostatic repulsion.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: 'While $\\Delta_{eg}H_1(\\text{O}) = -141\\text{ kJ mol}^{-1}$ is exothermic, $\\Delta_{eg}H_2(\\text{O}^- \\to \\text{O}^{2-}) = +780\\text{ kJ mol}^{-1}$ is strongly endothermic due to electrostatic repulsion between $\\text{O}^-$ and the incoming electron.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'The maximum covalency shown by Boron and Nitrogen in Period 2 compounds is:',
      ok: '$4$',
      d: ['$3$', '$5$', '$6$'],
      sol: 'Period 2 elements have only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$) and lack vacant $d$-orbitals; hence their maximum covalency is restricted to $4$ (e.g., $[\\text{BF}_4]^-$, $\\text{NH}_4^+$).'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'The correct order of ionic mobility in aqueous solution for alkali metal ions is:',
      ok: '$\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Rb}^+ < \\text{Cs}^+$',
      d: [
        '$\\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+$',
        '$\\text{Na}^+ > \\text{Li}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+$',
        '$\\text{K}^+ > \\text{Na}^+ > \\text{Rb}^+ > \\text{Cs}^+ > \\text{Li}^+$'
      ],
      sol: '$\\text{Li}^+$ has the smallest bare ionic radius and highest charge density, so it is most heavily hydrated in water (largest hydrated radius) and moves slowest. Thus aqueous mobility follows $\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Rb}^+ < \\text{Cs}^+$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Which of the following orders of first ionization enthalpy ($\\text{IE}_1$) for Period 3 elements is correct?',
      ok: '$\\text{Na} < \\text{Al} < \\text{Mg} < \\text{Si} < \\text{S} < \\text{P} < \\text{Cl} < \\text{Ar}$',
      d: [
        '$\\text{Na} < \\text{Mg} < \\text{Al} < \\text{Si} < \\text{P} < \\text{S} < \\text{Cl} < \\text{Ar}$',
        '$\\text{Na} < \\text{Al} < \\text{Mg} < \\text{Si} < \\text{P} < \\text{S} < \\text{Cl} < \\text{Ar}$',
        '$\\text{Na} < \\text{Mg} < \\text{Al} < \\text{Si} < \\text{S} < \\text{P} < \\text{Cl} < \\text{Ar}$'
      ],
      sol: 'Just like Period 2, Period 3 exhibits two anomalies: $\\text{Mg}(3s^2) > \\text{Al}(3s^2 3p^1)$ and $\\text{P}(3p^3) > \\text{S}(3p^4)$. Hence $\\text{Na} < \\text{Al} < \\text{Mg} < \\text{Si} < \\text{S} < \\text{P} < \\text{Cl} < \\text{Ar}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'For the species $\\text{I}^+, \\text{I}, \\text{I}^-$, the correct order of radius is:',
      ok: '$\\text{I}^- > \\text{I} > \\text{I}^+$',
      d: [
        '$\\text{I}^+ > \\text{I} > \\text{I}^-$',
        '$\\text{I} > \\text{I}^- > \\text{I}^+$',
        '$\\text{I}^- > \\text{I}^+ > \\text{I}$'
      ],
      sol: 'For the same nuclear charge $Z$, an anion has more electrons (lower $Z_{\\text{eff}}$ per electron, larger radius) whereas a cation has fewer electrons (higher $Z_{\\text{eff}}$, smaller radius). Hence $r(\\text{I}^-) > r(\\text{I}) > r(\\text{I}^+)$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'The correct order of acidic character among the oxides of manganese is:',
      ok: '$\\text{MnO} < \\text{MnO}_2 < \\text{Mn}_2\\text{O}_7$',
      d: [
        '$\\text{Mn}_2\\text{O}_7 < \\text{MnO}_2 < \\text{MnO}$',
        '$\\text{MnO}_2 < \\text{MnO} < \\text{Mn}_2\\text{O}_7$',
        '$\\text{MnO} < \\text{Mn}_2\\text{O}_7 < \\text{MnO}_2$'
      ],
      sol: 'For oxides of the same metal, acidic character increases with oxidation state: $\\text{MnO}$ ($+2$, basic) $< \\text{MnO}_2$ ($+4$, amphoteric) $< \\text{Mn}_2\\text{O}_7$ ($+7$, strongly acidic, forms $\\text{HMnO}_4$).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'The first ionization enthalpy of $\\text{Pb}$ is slightly higher than that of $\\text{Sn}$ primarily because of:',
      ok: 'Poor shielding by intervening $4f^{14}$ electrons (lanthanoid contraction)',
      d: [
        'Half-filled $6p^3$ subshell in $\\text{Pb}$',
        'Smaller principal quantum number of $\\text{Pb}$',
        'Higher metallic character of $\\text{Sn}$'
      ],
      sol: 'In Group 14, $\\text{IE}_1(\\text{Pb}) = 715\\text{ kJ mol}^{-1} > \\text{IE}_1(\\text{Sn}) = 708\\text{ kJ mol}^{-1}$ due to the poor shielding of the $4f^{14}$ electrons in $\\text{Pb}$ increasing $Z_{\\text{eff}}$.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Easy',
      q: 'Which of the following is the correct order of radii for covalent ($r_c$), metallic ($r_m$), and van der Waals ($r_v$) radii of an element?',
      ok: '$r_v > r_m > r_c$',
      d: ['$r_c > r_m > r_v$', '$r_m > r_v > r_c$', '$r_v > r_c > r_m$'],
      sol: 'Covalent bonding involves orbital overlap (shortest internuclear distance), metallic bonding has closer packing than non-bonded contacts, and van der Waals radius is half the distance between non-bonded adjacent molecules. Hence $r_v > r_m > r_c$.'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'Which of the following elements is a metalloid (semi-metal) as per NCERT?',
      ok: '$\\text{Ge}$',
      d: ['$\\text{Ga}$', '$\\text{Sn}$', '$\\text{Bi}$'],
      sol: 'The NCERT metalloids along the zig-zag line are $\\text{Si, Ge, As, Sb, Te}$ (and $\\text{B, Po}$ in some texts). $\\text{Ga, Sn, Bi}$ are metals.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Moderate',
      q: 'The correct order of second ionization enthalpy for $\\text{Cr, Mn, Fe}$ and $\\text{Cu}$ includes which key NCERT anomaly?',
      ok: '$\\text{Cu} > \\text{Zn}$ and $\\text{Cr} > \\text{Mn}$',
      d: [
        '$\\text{Mn} > \\text{Cr}$ and $\\text{Zn} > \\text{Cu}$',
        '$\\text{Fe} > \\text{Cr} > \\text{Cu}$',
        '$\\text{Mn} > \\text{Cu} > \\text{Cr}$'
      ],
      sol: '$\\text{Cr}^+$ has half-filled $3d^5$ and $\\text{Cu}^+$ has completely filled $3d^{10}$, so removing a second electron from $\\text{Cr}^+$ and $\\text{Cu}^+$ requires abnormally high energy: $\\text{IE}_2(\\text{Cr}) > \\text{IE}_2(\\text{Mn})$ and $\\text{IE}_2(\\text{Cu}) > \\text{IE}_2(\\text{Zn})$.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Easy',
      q: 'The element with electronic configuration $[\\text{Xe}]4f^{14} 5d^1 6s^2$ belongs to which block and period?',
      ok: '$f$-block (or lanthanoid series), Period $6$',
      d: [
        '$p$-block, Period $6$',
        '$s$-block, Period $6$',
        '$f$-block, Period $7$'
      ],
      sol: '$Z = 71$ is Lutetium ($\\text{Lu}$), the final member of the lanthanoid ($4f$) series in Period $6$, Group $3$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> $\\text{Li}$ is the strongest reducing agent among alkali metals in aqueous solution.<br><b>Statement II:</b> $\\text{Li}$ has the lowest first ionization enthalpy among alkali metals.',
      ok: 'Statement I is true, but Statement II is false',
      d: [
        'Both Statement I and Statement II are true',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: '$\\text{Li}$ actually has the HIGHEST $\\text{IE}_1$ among alkali metals ($520\\text{ kJ mol}^{-1}$), yet it is the strongest reducing agent in water ($E^\\circ = -3.04\\text{ V}$) because its extraordinarily high hydration enthalpy more than compensates for its $\\text{IE}_1$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'The correct order of decreasing basic character of oxides $\\text{Na}_2\\text{O}, \\text{MgO}, \\text{Al}_2\\text{O}_3, \\text{K}_2\\text{O}$ is:',
      ok: '$\\text{K}_2\\text{O} > \\text{Na}_2\\text{O} > \\text{MgO} > \\text{Al}_2\\text{O}_3$',
      d: [
        '$\\text{Na}_2\\text{O} > \\text{K}_2\\text{O} > \\text{MgO} > \\text{Al}_2\\text{O}_3$',
        '$\\text{K}_2\\text{O} > \\text{MgO} > \\text{Na}_2\\text{O} > \\text{Al}_2\\text{O}_3$',
        '$\\text{Al}_2\\text{O}_3 > \\text{MgO} > \\text{Na}_2\\text{O} > \\text{K}_2\\text{O}$'
      ],
      sol: 'Metallic character (and oxide basicity) increases down a group ($\\text{K}_2\\text{O} > \\text{Na}_2\\text{O}$) and decreases left-to-right across a period ($\\text{Na}_2\\text{O} > \\text{MgO} > \\text{Al}_2\\text{O}_3$).'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'Which of the following is the correct order of electronegativity on the Pauling scale?',
      ok: '$\\text{F} > \\text{O} > \\text{N} \\approx \\text{Cl} > \\text{C} > \\text{H}$',
      d: [
        '$\\text{F} > \\text{Cl} > \\text{O} > \\text{N} > \\text{C} > \\text{H}$',
        '$\\text{F} > \\text{O} > \\text{Cl} > \\text{C} > \\text{N} > \\text{H}$',
        '$\\text{O} > \\text{F} > \\text{N} > \\text{Cl} > \\text{C} > \\text{H}$'
      ],
      sol: 'Pauling electronegativities: $\\text{F}(4.0) > \\text{O}(3.5) > \\text{N}(3.0) \\approx \\text{Cl}(3.0) > \\text{C}(2.5) > \\text{H}(2.1)$.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Easy',
      q: 'In the modern periodic table, the total number of elements present in the 6th period is:',
      ok: '$32$',
      d: ['$18$', '$8$', '$50$'],
      sol: 'Period 6 fills the $6s$ (2), $4f$ (14), $5d$ (10), and $6p$ (6) subshells: $2 + 14 + 10 + 6 = 32$ elements ($Z = 55$ to $86$).'
    },
    {
      year: 2023, shift: '2023 Apr S2', diff: 'Moderate',
      q: 'The correct order of first electron gain enthalpy (more negative to less negative) for $\\text{C, N, O, F}$ is:',
      ok: '$\\text{F} > \\text{O} > \\text{C} > \\text{N}$',
      d: [
        '$\\text{F} > \\text{N} > \\text{O} > \\text{C}$',
        '$\\text{O} > \\text{F} > \\text{C} > \\text{N}$',
        '$\\text{F} > \\text{O} > \\text{N} > \\text{C}$'
      ],
      sol: 'NCERT $\\Delta_{eg}H$ values ($\\text{kJ mol}^{-1}$): $\\text{F}(-328)$, $\\text{O}(-141)$, $\\text{C}(-122)$, $\\text{N}(+7\\text{ or }\\approx 0$, endothermic due to $2p^3$). Hence $\\text{F} > \\text{O} > \\text{C} > \\text{N}$.'
    },
    {
      year: 2022, shift: '2022 Jun S1', diff: 'Moderate',
      q: 'Which of the following elements exhibits the highest metallic character among $\\text{B, Al, Mg, K}$?',
      ok: '$\\text{K}$',
      d: ['$\\text{Mg}$', '$\\text{Al}$', '$\\text{B}$'],
      sol: 'Metallic character increases down a group and decreases across a period. $\\text{K}$ (Group 1, Period 4) has the lowest ionization enthalpy and highest metallic character: $\\text{K} > \\text{Mg} > \\text{Al} > \\text{B}$.'
    },
    {
      year: 2022, shift: '2022 Jul S2', diff: 'Moderate',
      q: 'Why is the covalent radius of $\\text{Li}$ ($152\\text{ pm}$) smaller than that of $\\text{Na}$ ($186\\text{ pm}$), whereas $\\text{Li}^+$ has a larger hydrated radius than $\\text{Na}^+$?',
      ok: '$\\text{Li}^+$ has a higher charge-to-radius ratio, attracting more water dipoles strongly',
      d: [
        '$\\text{Li}^+$ has vacant $2d$ orbitals that coordinate water molecules',
        '$\\text{Na}^+$ does not undergo hydration in water',
        '$\\text{Li}^+$ forms covalent bonds with water'
      ],
      sol: 'Due to its tiny bare ionic radius ($76\\text{ pm}$), $\\text{Li}^+$ has very high surface charge density and attracts a large primary and secondary hydration shell, making its hydrated radius larger than $\\text{Na}^+$.'
    }
  ];
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: IUPAC Systematic Names & Official Names for Z = 101-118 (10 MCQ + 4 Num = 14)
  const superheavy = [
    { z: 101, sys: 'Unnilunium', sym: 'Unu', off: 'Mendelevium (Md)', grp: 3 },
    { z: 102, sys: 'Unnilbium', sym: 'Unb', off: 'Nobelium (No)', grp: 3 },
    { z: 103, sys: 'Unniltrium', sym: 'Unt', off: 'Lawrencium (Lr)', grp: 3 },
    { z: 104, sys: 'Unnilquadium', sym: 'Unq', off: 'Rutherfordium (Rf)', grp: 4 },
    { z: 105, sys: 'Unnilpentium', sym: 'Unp', off: 'Dubnium (Db)', grp: 5 },
    { z: 106, sys: 'Unnilhexium', sym: 'Unh', off: 'Seaborgium (Sg)', grp: 6 },
    { z: 107, sys: 'Unnilseptium', sym: 'Uns', off: 'Bohrium (Bh)', grp: 7 },
    { z: 108, sys: 'Unniloctium', sym: 'Uno', off: 'Hassium (Hs)', grp: 8 },
    { z: 109, sys: 'Unnilennium', sym: 'Une', off: 'Meitnerium (Mt)', grp: 9 },
    { z: 110, sys: 'Ununnillium', sym: 'Uun', off: 'Darmstadtium (Ds)', grp: 10 },
    { z: 112, sys: 'Ununbium', sym: 'Uub', off: 'Copernicium (Cn)', grp: 12 },
    { z: 114, sys: 'Ununquadium', sym: 'Uuq', off: 'Flerovium (Fl)', grp: 14 },
    { z: 117, sys: 'Ununseptium', sym: 'Uus', off: 'Tennessine (Ts)', grp: 17 },
    { z: 118, sys: 'Ununoctium', sym: 'Uuo', off: 'Oganesson (Og)', grp: 18 }
  ];
  superheavy.slice(0, 10).forEach((el, idx) => {
    const tag = nextTag();
    const others = superheavy.filter(x => x.z !== el.z);
    if (idx % 2 === 0) {
      out.push(buildMcq({
        id: `${cid}-iupac-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `What are the IUPAC systematic name and symbol for the element with atomic number $Z = ${el.z}$?`,
        correct: `${el.sys} (${el.sym})`,
        distractors: [
          `${others[(idx + 1) % others.length].sys} (${others[(idx + 1) % others.length].sym})`,
          `${others[(idx + 4) % others.length].sys} (${others[(idx + 4) % others.length].sym})`,
          `${others[(idx + 7) % others.length].sys} (${others[(idx + 7) % others.length].sym})`
        ],
        solution: `Using IUPAC digit roots ($0=\\text{nil}, 1=\\text{un}, 2=\\text{bi}, 3=\\text{tri}, 4=\\text{quad}, 5=\\text{pent}, 6=\\text{hex}, 7=\\text{sept}, 8=\\text{oct}, 9=\\text{enn}$), $Z = ${el.z}$ is named ${el.sys} with symbol $\\text{${el.sym}}$ (official name: ${el.off}).`
      }));
    } else {
      out.push(buildMcq({
        id: `${cid}-iupac-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `The IUPAC official name of the element having systematic symbol $\\text{${el.sym}}$ ($Z = ${el.z}$) is:`,
        correct: el.off,
        distractors: [
          others[(idx + 2) % others.length].off,
          others[(idx + 5) % others.length].off,
          others[(idx + 8) % others.length].off
        ],
        solution: `The symbol $\\text{${el.sym}}$ (${el.sys}) corresponds to atomic number $Z = ${el.z}$, whose IUPAC official name is ${el.off}.`
      }));
    }
  });
  superheavy.slice(10, 14).forEach((el, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-iupac-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `What is the atomic number ($Z$) of the element with IUPAC systematic name **${el.sys}** (symbol $\\text{${el.sym}}$)?`,
      answer: el.z,
      solution: `Decoding the IUPAC roots in ${el.sys} ($\\text{${el.sym}}$) gives the digits of $Z = ${el.z}$ (official name: ${el.off}, Group $${el.grp}$).`
    }));
  });

  // 3. Generator 2: Period, Group & Block Identification from Z (10 MCQ + 4 Num = 14)
  const zItems = [
    { z: 24, period: 4, group: 6, block: 'd', sym: 'Cr', cfg: '[Ar] 3d^5 4s^1' },
    { z: 31, period: 4, group: 13, block: 'p', sym: 'Ga', cfg: '[Ar] 3d^{10} 4s^2 4p^1' },
    { z: 35, period: 4, group: 17, block: 'p', sym: 'Br', cfg: '[Ar] 3d^{10} 4s^2 4p^5' },
    { z: 42, period: 5, group: 6, block: 'd', sym: 'Mo', cfg: '[Kr] 4d^5 5s^1' },
    { z: 50, period: 5, group: 14, block: 'p', sym: 'Sn', cfg: '[Kr] 4d^{10} 5s^2 5p^2' },
    { z: 56, period: 6, group: 2, block: 's', sym: 'Ba', cfg: '[Xe] 6s^2' },
    { z: 64, period: 6, group: 3, block: 'f', sym: 'Gd', cfg: '[Xe] 4f^7 5d^1 6s^2' },
    { z: 74, period: 6, group: 6, block: 'd', sym: 'W', cfg: '[Xe] 4f^{14} 5d^4 6s^2' },
    { z: 82, period: 6, group: 14, block: 'p', sym: 'Pb', cfg: '[Xe] 4f^{14} 5d^{10} 6s^2 6p^2' },
    { z: 114, period: 7, group: 14, block: 'p', sym: 'Fl', cfg: '[Rn] 5f^{14} 6d^{10} 7s^2 7p^2' },
    { z: 117, period: 7, group: 17, block: 'p', sym: 'Ts', cfg: '[Rn] 5f^{14} 6d^{10} 7s^2 7p^5' },
    { z: 119, period: 8, group: 1, block: 's', sym: 'Uue', cfg: '[Og] 8s^1' },
    { z: 79, period: 6, group: 11, block: 'd', sym: 'Au', cfg: '[Xe] 4f^{14} 5d^{10} 6s^1' },
    { z: 120, period: 8, group: 2, block: 's', sym: 'Ubn', cfg: '[Og] 8s^2' }
  ];
  zItems.slice(0, 10).forEach((el, idx) => {
    const tag = nextTag();
    const ans = `Period $${el.period}$, Group $${el.group}$, $${el.block}$-block`;
    const d1 = `Period $${el.period}$, Group $${el.group === 18 ? 17 : el.group + 1}$, $${el.block}$-block`;
    const d2 = `Period $${el.period - 1}$, Group $${el.group}$, $${el.block}$-block`;
    const altBlock = el.block === 'p' ? 'd' : el.block === 'd' ? 'p' : 'd';
    const d3 = `Period $${el.period}$, Group $${el.group}$, $${altBlock}$-block`;
    out.push(buildMcq({
      id: `${cid}-pos-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `An element has atomic number $Z = ${el.z}$. Identify its period, group number, and block in the modern periodic table.`,
      correct: ans,
      distractors: [d1, d2, d3],
      solution: `Electronic configuration of $Z = ${el.z}$ ($\\text{${el.sym}}$) is $${el.cfg}$. The highest principal quantum number gives Period $${el.period}$, last electron enters $${el.block}$-subshell, placing it in Group $${el.group}$.`
    }));
  });
  zItems.slice(10, 14).forEach((el, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-pos-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `For the element with atomic number $Z = ${el.z}$, find the sum of its Period number and Group number in the modern periodic table.`,
      answer: el.period + el.group,
      solution: `Configuration of $Z = ${el.z}$ is $${el.cfg}$. Hence Period $= ${el.period}$ and Group $= ${el.group}$. Sum $= ${el.period} + ${el.group} = ${el.period + el.group}$.`
    }));
  });

  // 4. Generator 3: Isoelectronic Series Ionic Radius & Electron Counts (6 MCQ + 4 Num = 10)
  const isoMcq = [
    {
      q: 'The correct order of ionic radii for the isoelectronic $10\\text{ e}^-$ species $\\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$ is:',
      ok: '$\\text{Al}^{3+} < \\text{Mg}^{2+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$',
      d: [
        '$\\text{O}^{2-} < \\text{F}^- < \\text{Na}^+ < \\text{Mg}^{2+} < \\text{Al}^{3+}$',
        '$\\text{Al}^{3+} < \\text{Mg}^{2+} < \\text{Na}^+ < \\text{O}^{2-} < \\text{F}^-$',
        '$\\text{Mg}^{2+} < \\text{Al}^{3+} < \\text{Na}^+ < \\text{F}^- < \\text{O}^{2-}$'
      ],
      sol: 'All five ions have $10$ electrons. For isoelectronic species, ionic radius decreases monotonically as nuclear charge $Z$ increases: $\\text{Al}^{3+}(13) < \\text{Mg}^{2+}(12) < \\text{Na}^+(11) < \\text{F}^-(9) < \\text{O}^{2-}(8)$.'
    },
    {
      q: 'The correct order of ionic radii for the $18\\text{ e}^-$ isoelectronic ions $\\text{P}^{3-}, \\text{S}^{2-}, \\text{Cl}^-, \\text{K}^+, \\text{Ca}^{2+}$ is:',
      ok: '$\\text{P}^{3-} > \\text{S}^{2-} > \\text{Cl}^- > \\text{K}^+ > \\text{Ca}^{2+}$',
      d: [
        '$\\text{Ca}^{2+} > \\text{K}^+ > \\text{Cl}^- > \\text{S}^{2-} > \\text{P}^{3-}$',
        '$\\text{Cl}^- > \\text{S}^{2-} > \\text{P}^{3-} > \\text{K}^+ > \\text{Ca}^{2+}$',
        '$\\text{P}^{3-} > \\text{Cl}^- > \\text{S}^{2-} > \\text{Ca}^{2+} > \\text{K}^+$'
      ],
      sol: 'All species possess $18$ electrons ($[\\text{Ar}]$ core). Radius varies inversely with nuclear charge $Z$: $Z(\\text{P}=15) < \\text{S}(16) < \\text{Cl}(17) < \\text{K}(19) < \\text{Ca}(20)$, so $\\text{P}^{3-} > \\text{S}^{2-} > \\text{Cl}^- > \\text{K}^+ > \\text{Ca}^{2+}$.'
    },
    {
      q: 'Among the isoelectronic $2\\text{ e}^-$ species $\\text{H}^-, \\text{Li}^+, \\text{Be}^{2+}, \\text{B}^{3+}$, which has the largest radius?',
      ok: '$\\text{H}^-$',
      d: ['$\\text{Li}^+$', '$\\text{Be}^{2+}$', '$\\text{B}^{3+}$'],
      sol: 'With $2$ electrons each, $\\text{H}^-$ has the lowest nuclear charge ($Z = 1$, $Z/e = 0.5$), giving it the largest ionic radius ($208\\text{ pm}$).'
    },
    {
      q: 'Which of the following pairs is NOT isoelectronic?',
      ok: '$\\text{Fe}^{2+}$ and $\\text{Mn}^{2+}$',
      d: [
        '$\\text{N}^{3-}$ and $\\text{Al}^{3+}$',
        '$\\text{S}^{2-}$ and $\\text{Sc}^{3+}$',
        '$\\text{Br}^-$ and $\\text{Sr}^{2+}$'
      ],
      sol: '$\\text{Fe}^{2+}$ has $26 - 2 = 24\\text{ e}^-$ while $\\text{Mn}^{2+}$ has $25 - 2 = 23\\text{ e}^-$, so they are not isoelectronic. The other pairs have $10, 18,$ and $36$ electrons respectively.'
    },
    {
      q: 'Arrange the isoelectronic $36\\text{ e}^-$ ions $\\text{Se}^{2-}, \\text{Br}^-, \\text{Rb}^+, \\text{Sr}^{2+}$ in increasing order of ionic radius:',
      ok: '$\\text{Sr}^{2+} < \\text{Rb}^+ < \\text{Br}^- < \\text{Se}^{2-}$',
      d: [
        '$\\text{Se}^{2-} < \\text{Br}^- < \\text{Rb}^+ < \\text{Sr}^{2+}$',
        '$\\text{Rb}^+ < \\text{Sr}^{2+} < \\text{Br}^- < \\text{Se}^{2-}$',
        '$\\text{Sr}^{2+} < \\text{Rb}^+ < \\text{Se}^{2-} < \\text{Br}^-$'
      ],
      sol: 'Each ion has $36$ electrons. Nuclear charges are $\\text{Sr}(38) > \\text{Rb}(37) > \\text{Br}(35) > \\text{Se}(34)$, so ionic radii follow $\\text{Sr}^{2+} < \\text{Rb}^+ < \\text{Br}^- < \\text{Se}^{2-}$.'
    },
    {
      q: 'Which of the following ions has the smallest ionic radius?',
      ok: '$\\text{Be}^{2+}$',
      d: ['$\\text{Li}^+$', '$\\text{Mg}^{2+}$', '$\\text{Na}^+$'],
      sol: '$\\text{Be}^{2+}$ ($31\\text{ pm}$) has only one inner $1s^2$ shell and $Z = 4$, making it smaller than $\\text{Li}^+$ ($76\\text{ pm}$), $\\text{Mg}^{2+}$ ($72\\text{ pm}$), and $\\text{Na}^+$ ($102\\text{ pm}$).'
    }
  ];
  isoMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-iso-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const isoNumSets = [
    {
      target: '$\\text{Ne}$ ($10\\text{ e}^-$)',
      list: ['$\\text{N}^{3-}$', '$\\text{O}^{2-}$', '$\\text{F}^-$', '$\\text{Na}^+$', '$\\text{S}^{2-}$', '$\\text{Mg}^{2+}$', '$\\text{Cl}^-$', '$\\text{Al}^{3+}$'],
      count: 6,
      why: '$\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$ each have $10$ electrons (total $6$); $\\text{S}^{2-}$ and $\\text{Cl}^-$ have $18$ electrons.'
    },
    {
      target: '$\\text{Ar}$ ($18\\text{ e}^-$)',
      list: ['$\\text{P}^{3-}$', '$\\text{S}^{2-}$', '$\\text{Cl}^-$', '$\\text{K}^+$', '$\\text{Ca}^{2+}$', '$\\text{Sc}^{3+}$', '$\\text{Ti}^{2+}$', '$\\text{F}^-$'],
      count: 6,
      why: '$\\text{P}^{3-}, \\text{S}^{2-}, \\text{Cl}^-, \\text{K}^+, \\text{Ca}^{2+}, \\text{Sc}^{3+}$ each have $18$ electrons (total $6$); $\\text{Ti}^{2+}$ has $20$ and $\\text{F}^-$ has $10$.'
    },
    {
      target: '$\\text{Kr}$ ($36\\text{ e}^-$)',
      list: ['$\\text{Se}^{2-}$', '$\\text{Br}^-$', '$\\text{Rb}^+$', '$\\text{Sr}^{2+}$', '$\\text{Y}^{3+}$', '$\\text{Zr}^{4+}$', '$\\text{I}^-$'],
      count: 6,
      why: '$\\text{Se}^{2-}(34+2), \\text{Br}^-(35+1), \\text{Rb}^+(37-1), \\text{Sr}^{2+}(38-2), \\text{Y}^{3+}(39-3), \\text{Zr}^{4+}(40-4)$ all have $36$ electrons (total $6$); $\\text{I}^-$ has $54$.'
    },
    {
      target: '$\\text{CO}$ ($14\\text{ e}^-$)',
      list: ['$\\text{N}_2$', '$\\text{CN}^-$', '$\\text{NO}^+$', '$\\text{C}_2^{2-}$', '$\\text{O}_2$', '$\\text{NO}$', '$\\text{BO}^-$'],
      count: 5,
      why: '$\\text{N}_2(14), \\text{CN}^-(6+7+1=14), \\text{NO}^+(7+8-1=14), \\text{C}_2^{2-}(12+2=14), \\text{BO}^-(5+8+1=14)$ are isoelectronic with $\\text{CO}$ (total $5$); $\\text{O}_2(16)$ and $\\text{NO}(15)$ are not.'
    }
  ];
  isoNumSets.forEach((s, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-iso-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `How many of the following species are isoelectronic with ${s.target}?<br>${s.list.join(', ')}`,
      answer: s.count,
      solution: s.why
    }));
  });

  // 5. Generator 4: Slater's Rules Z_eff Calculations (5 MCQ + 5 Num = 10)
  // Exact Slater formula for ns/np valence electron:
  // Period 2 (n=2): sigma = 0.35*(same_n - 1) + 0.85*(inner_n1 = 2)
  // Period 3 (n=3): sigma = 0.35*(same_n - 1) + 0.85*(n2 = 8) + 1.00*(n1 = 2)
  // 3d transition 4s electron: sigma = 0.35*(n4 - 1) + 0.85*(n3 = 8 + d) + 1.00*(10)
  const slaterCases = [
    { name: '$\\text{Li}$ ($Z=3$)', orb: '$2s$', z: 3, same: 0, nMinus1: 2, rest: 0 },
    { name: '$\\text{C}$ ($Z=6$)', orb: '$2p$', z: 6, same: 3, nMinus1: 2, rest: 0 },
    { name: '$\\text{N}$ ($Z=7$)', orb: '$2p$', z: 7, same: 4, nMinus1: 2, rest: 0 },
    { name: '$\\text{O}$ ($Z=8$)', orb: '$2p$', z: 8, same: 5, nMinus1: 2, rest: 0 },
    { name: '$\\text{F}$ ($Z=9$)', orb: '$2p$', z: 9, same: 6, nMinus1: 2, rest: 0 },
    { name: '$\\text{Na}$ ($Z=11$)', orb: '$3s$', z: 11, same: 0, nMinus1: 8, rest: 2 },
    { name: '$\\text{Mg}$ ($Z=12$)', orb: '$3s$', z: 12, same: 1, nMinus1: 8, rest: 2 },
    { name: '$\\text{P}$ ($Z=15$)', orb: '$3p$', z: 15, same: 4, nMinus1: 8, rest: 2 },
    { name: '$\\text{Cl}$ ($Z=17$)', orb: '$3p$', z: 17, same: 6, nMinus1: 8, rest: 2 },
    { name: '$\\text{Zn}$ ($Z=30$)', orb: '$4s$', z: 30, same: 1, nMinus1: 18, rest: 10 }
  ];
  slaterCases.forEach((sc, idx) => {
    const tag = nextTag();
    const sigma = Number(fmt(0.35 * sc.same + 0.85 * sc.nMinus1 + 1.0 * sc.rest, 2));
    const zeff = Number(fmt(sc.z - sigma, 2));
    const sol = `By Slater's rules for the ${sc.orb} electron of ${sc.name}: $\\sigma = (${sc.same} \\times 0.35) + (${sc.nMinus1} \\times 0.85)${sc.rest > 0 ? ` + (${sc.rest} \\times 1.00)` : ''} = ${fmt(sigma, 2)}$. Hence $Z_{\\text{eff}} = Z - \\sigma = ${sc.z} - ${fmt(sigma, 2)} = ${fmt(zeff, 2)}$.`;
    if (idx < 5) {
      const opts = numericOptions(zeff, '', [1.15, 0.85, 1.3, 0.7], 2);
      out.push(buildMcq({
        id: `${cid}-slater-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `Using Slater's rules, calculate the effective nuclear charge ($Z_{\\text{eff}}$) experienced by a valence ${sc.orb} electron in ${sc.name}.`,
        correct: opts.correct,
        distractors: opts.distractors,
        solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-slater-num-${idx - 4}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `Using Slater's rules, calculate the effective nuclear charge ($Z_{\\text{eff}}$) felt by a valence ${sc.orb} electron in ${sc.name}. (Answer up to two decimal places)`,
        answer: zeff,
        solution: sol
      }));
    }
  });

  // 6. Generator 5: Mulliken-Pauling Electronegativity Conversions (4 MCQ + 4 Num = 8)
  // Exact relation: chi_M = (IE + EA)/2 (in eV), chi_P = chi_M / 2.8 = (IE + EA) / 5.6
  const mpCases = [
    { ie: 13.0, ea: 3.8, label: 'Chlorine-like halogen' },
    { ie: 17.4, ea: 3.6, label: 'Fluorine-like atom' },
    { ie: 11.8, ea: 2.2, label: 'Element X' },
    { ie: 10.4, ea: 0.8, label: 'Element Y' },
    { ie: 13.6, ea: 0.4, label: 'Element A' },
    { ie: 14.5, ea: 2.3, label: 'Element B' },
    { ie: 8.3, ea: 0.1, label: 'Element C' },
    { ie: 15.2, ea: 1.6, label: 'Element D' }
  ];
  mpCases.forEach((c, idx) => {
    const tag = nextTag();
    const chiM = Number(fmt((c.ie + c.ea) / 2, 2));
    const chiP = Number(fmt(chiM / 2.8, 2));
    const sol = `Mulliken electronegativity $\\chi_M = \\frac{\\text{IE} + \\text{EA}}{2} = \\frac{${c.ie} + ${c.ea}}{2} = ${fmt(chiM, 2)}\\text{ eV}$. Converting to the Pauling scale: $\\chi_P = \\frac{\\chi_M}{2.8} = \\frac{${fmt(chiM, 2)}}{2.8} = ${fmt(chiP, 2)}$.`;
    if (idx < 4) {
      const opts = numericOptions(chiP, '', [1.25, 0.75, 1.5, 0.5], 2);
      out.push(buildMcq({
        id: `${cid}-mp-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `For an element (${c.label}), the ionization enthalpy is $${c.ie}\\text{ eV}$ and electron affinity is $${c.ea}\\text{ eV}$. Calculate its Pauling electronegativity using $\\chi_P = \\chi_M / 2.8$.`,
        correct: opts.correct,
        distractors: opts.distractors,
        solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-mp-num-${idx - 3}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `An element has ionization energy $${c.ie}\\text{ eV}$ and electron affinity $${c.ea}\\text{ eV}$. Find its electronegativity on the Pauling scale using $\\chi_P = \\frac{\\text{IE} + \\text{EA}}{5.6}$. (Round to 2 decimal places)`,
        answer: chiP,
        solution: sol
      }));
    }
  });

  // 7. Generator 6: Oxide Nature (Acidic, Basic, Amphoteric, Neutral) (8 MCQ + 2 Num = 10)
  const oxideMcq = [
    {
      q: 'Which of the following oxides is amphoteric in nature?',
      ok: '$\\text{Ga}_2\\text{O}_3$',
      d: ['$\\text{B}_2\\text{O}_3$', '$\\text{Na}_2\\text{O}$', '$\\text{Cl}_2\\text{O}_7$'],
      sol: 'In Group 13, $\\text{B}_2\\text{O}_3$ is acidic, $\\text{Al}_2\\text{O}_3$ and $\\text{Ga}_2\\text{O}_3$ are amphoteric, while $\\text{In}_2\\text{O}_3$ and $\\text{Tl}_2\\text{O}$ are basic.'
    },
    {
      q: 'Which of the following pairs consists of two amphoteric oxides?',
      ok: '$\\text{BeO}$ and $\\text{ZnO}$',
      d: ['$\\text{MgO}$ and $\\text{CaO}$', '$\\text{CO}$ and $\\text{NO}$', '$\\text{SO}_3$ and $\\text{N}_2\\text{O}_5$'],
      sol: '$\\text{BeO}$ and $\\text{ZnO}$ both react with acids as well as strong alkalis (forming beryllates and zincates), making them amphoteric.'
    },
    {
      q: 'Among the oxides of Group 15 elements, which one is amphoteric?',
      ok: '$\\text{As}_2\\text{O}_3$',
      d: ['$\\text{N}_2\\text{O}_5$', '$\\text{P}_4\\text{O}_{10}$', '$\\text{Bi}_2\\text{O}_3$'],
      sol: 'In Group 15 trioxides, $\\text{N}_2\\text{O}_3$ and $\\text{P}_4\\text{O}_6$ are acidic, $\\text{As}_2\\text{O}_3$ and $\\text{Sb}_2\\text{O}_3$ are amphoteric, and $\\text{Bi}_2\\text{O}_3$ is distinctly basic.'
    },
    {
      q: 'Which of the following chromium oxides is amphoteric?',
      ok: '$\\text{Cr}_2\\text{O}_3$',
      d: ['$\\text{CrO}$', '$\\text{CrO}_3$', '$\\text{K}_2\\text{CrO}_4$'],
      sol: 'For chromium oxides: $\\text{CrO}$ ($+2$) is basic, $\\text{Cr}_2\\text{O}_3$ ($+3$) is amphoteric, and $\\text{CrO}_3$ ($+6$) is acidic.'
    },
    {
      q: 'Identify the acidic oxide among the following:',
      ok: '$\\text{V}_2\\text{O}_5$ (predominantly acidic/amphoteric) vs strictly acidic $\\text{N}_2\\text{O}_5$ — choose the strictly strongly acidic oxide:',
      d: ['$\\text{N}_2\\text{O}$', '$\\text{BaO}$', '$\\text{PbO}$'],
      sol: '$\\text{N}_2\\text{O}_5$ is the anhydride of $\\text{HNO}_3$ and is strongly acidic. $\\text{N}_2\\text{O}$ is neutral, $\\text{BaO}$ is basic, and $\\text{PbO}$ is amphoteric.'
    },
    {
      q: 'Which of the following oxides reacts with both $\\text{HCl}$ and $\\text{NaOH}$?',
      ok: '$\\text{SnO}_2$',
      d: ['$\\text{CO}_2$', '$\\text{CaO}$', '$\\text{NO}$'],
      sol: '$\\text{SnO}_2$ (as well as $\\text{SnO, PbO, PbO}_2$) is amphoteric and dissolves in both acids and strong bases (forming stannates).'
    },
    {
      q: 'Which of the following is the most basic oxide?',
      ok: '$\\text{Cs}_2\\text{O}$',
      d: ['$\\text{Li}_2\\text{O}$', '$\\text{BeO}$', '$\\text{MgO}$'],
      sol: 'Basic strength of metal oxides increases with electropositive character down Group 1; $\\text{Cs}_2\\text{O}$ is the most basic among the choices.'
    },
    {
      q: 'Among $\\text{Cl}_2\\text{O}_7, \\text{SO}_3, \\text{CO}_2, \\text{SiO}_2$, which oxide produces the strongest oxyacid on dissolution in water?',
      ok: '$\\text{Cl}_2\\text{O}_7$',
      d: ['$\\text{SO}_3$', '$\\text{CO}_2$', '$\\text{SiO}_2$'],
      sol: '$\\text{Cl}_2\\text{O}_7 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HClO}_4$ (perchloric acid, the strongest mineral oxyacid).'
    }
  ];
  // Clean up question #5 wording cleanly before pushing
  oxideMcq[4].q = 'Identify the strongly acidic oxide among the following:';
  oxideMcq[4].ok = '$\\text{N}_2\\text{O}_5$';
  oxideMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-ox-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const oxNum = [
    {
      q: 'How many of the following oxides are amphoteric in nature?<br>$\\text{BeO}, \\text{MgO}, \\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{Na}_2\\text{O}, \\text{SnO}_2, \\text{PbO}_2, \\text{CO}, \\text{SO}_3$',
      ans: 5,
      sol: 'The amphoteric oxides in the list are $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{SnO}_2,$ and $\\text{PbO}_2$ (total $= 5$). $\\text{MgO}, \\text{Na}_2\\text{O}$ are basic, $\\text{CO}$ is neutral, and $\\text{SO}_3$ is acidic.'
    },
    {
      q: 'How many of the following oxides are neutral?<br>$\\text{CO}, \\text{CO}_2, \\text{NO}, \\text{NO}_2, \\text{N}_2\\text{O}, \\text{N}_2\\text{O}_5, \\text{SO}_2, \\text{ZnO}$',
      ans: 3,
      sol: 'Only $\\text{CO}, \\text{NO},$ and $\\text{N}_2\\text{O}$ are neutral oxides (total $= 3$). $\\text{CO}_2, \\text{NO}_2, \\text{N}_2\\text{O}_5, \\text{SO}_2$ are acidic and $\\text{ZnO}$ is amphoteric.'
    }
  ];
  oxNum.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-ox-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, answer: item.ans, solution: item.sol
    }));
  });

  // 8. Generator 7: Successive Ionization Energies -> Valence Electrons & Formula (6 MCQ)
  const succIE = [
    { ies: [496, 4562, 6912, 9543], ve: 1, grp: 1, formula: '$\\text{M}_2\\text{O}$', d: ['$\\text{MO}$', '$\\text{M}_2\\text{O}_3$', '$\\text{MO}_2$'] },
    { ies: [738, 1451, 7733, 10540], ve: 2, grp: 2, formula: '$\\text{MCl}_2$', d: ['$\\text{MCl}$', '$\\text{MCl}_3$', '$\\text{MCl}_4$'] },
    { ies: [577, 1816, 2745, 11577], ve: 3, grp: 13, formula: '$\\text{M}_2\\text{O}_3$', d: ['$\\text{MO}$', '$\\text{MO}_2$', '$\\text{M}_2\\text{O}$'] },
    { ies: [786, 1577, 3232, 4356, 16091], ve: 4, grp: 14, formula: '$\\text{MCl}_4$', d: ['$\\text{MCl}_2$', '$\\text{MCl}_3$', '$\\text{MCl}$'] },
    { ies: [520, 7298, 11815], ve: 1, grp: 1, formula: '$\\text{M}_2\\text{SO}_4$', d: ['$\\text{MSO}_4$', '$\\text{M}_2(\\text{SO}_4)_3$', '$\\text{M}(\\text{SO}_4)_2$'] },
    { ies: [590, 1145, 4912, 6474], ve: 2, grp: 2, formula: '$\\text{M}_3\\text{N}_2$', d: ['$\\text{MN}$', '$\\text{M}_3\\text{N}$', '$\\text{MN}_2$'] }
  ];
  succIE.forEach((s, idx) => {
    const tag = nextTag();
    const listStr = s.ies.map((v, i) => `$\\text{IE}_${i + 1} = ${v}$`).join(', ');
    out.push(buildMcq({
      id: `${cid}-sie-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `The successive ionization enthalpies (in $\\text{kJ mol}^{-1}$) of a representative element $\\text{M}$ are: ${listStr}. Predict the formula of its stable compound:`,
      correct: s.formula,
      distractors: s.d,
      solution: `A huge jump occurs between $\\text{IE}_{${s.ve}}$ ($${s.ies[s.ve - 1]}$) and $\\text{IE}_{${s.ve + 1}}$ ($${s.ies[s.ve]}$), indicating $${s.ve}$ valence electron(s) (Group $${s.grp}$, oxidation state $+${s.ve}$). Hence the formula is ${s.formula}.`
    }));
  });

  return out;
}

// ============================================================================
// CHAPTER 2: chem-bonding — Chemical Bonding & MOT
// ============================================================================
function buildBonding() {
  const out = [];
  const cid = 'chem-bonding';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT & Statement I/II MCQs (30)
  const hc = [
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> The net dipole moment of $\\text{NH}_3$ ($1.47\\text{ D}$) is much greater than that of $\\text{NF}_3$ ($0.23\\text{ D}$).<br><b>Statement II:</b> In $\\text{NH}_3$, the orbital dipole due to the lone pair reinforces the resultant of the three $\\text{N-H}$ bond dipoles, whereas in $\\text{NF}_3$ it opposes the resultant of the three $\\text{N-F}$ bond dipoles.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Both Statement I and Statement II are true, but Statement II is not the correct explanation',
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true'
      ],
      sol: 'In $\\text{NH}_3$, $\\text{N}$ is more electronegative than $\\text{H}$, so the three $\\text{N-H}$ bond dipoles point toward $\\text{N}$ in the same direction as the lone-pair orbital dipole. In $\\text{NF}_3$, $\\text{F}$ is more electronegative than $\\text{N}$, so $\\text{N-F}$ bond dipoles oppose the lone-pair dipole, drastically lowering $\\mu$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'According to Molecular Orbital Theory (MOT), the double bond in $\\text{C}_2$ molecule consists of:',
      ok: 'Two $\\pi$-bonds and zero $\\sigma$-bond',
      d: [
        'One $\\sigma$-bond and one $\\pi$-bond',
        'Two $\\sigma$-bonds and zero $\\pi$-bond',
        'One $\\sigma$-bond and two $\\pi$-bonds'
      ],
      sol: 'The MO configuration of $\\text{C}_2$ ($12\\text{ e}^-$) is $(\\sigma 1s)^2(\\sigma^* 1s)^2(\\sigma 2s)^2(\\sigma^* 2s)^2(\\pi 2p_x^2 = \\pi 2p_y^2)$. The four bonding electrons beyond cancelled $s$-shells reside exclusively in $\\pi 2p_x$ and $\\pi 2p_y$, giving two $\\pi$-bonds and no $\\sigma$-bond.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Which of the following molecules has a ZERO net dipole moment?',
      ok: '$\\text{XeF}_4$',
      d: ['$\\text{SF}_4$', '$\\text{ClF}_3$', '$\\text{BrF}_5$'],
      sol: '$\\text{XeF}_4$ is square planar ($sp^3d^2$, $2$ lone pairs trans to each other); all four $\\text{Xe-F}$ dipoles and both lone-pair dipoles cancel symmetrically, giving $\\mu = 0$. $\\text{SF}_4$ (see-saw), $\\text{ClF}_3$ (T-shaped), and $\\text{BrF}_5$ (square pyramidal) are polar.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'According to Fajan\'s rules, the correct order of increasing covalent character among lithium halides is:',
      ok: '$\\text{LiF} < \\text{LiCl} < \\text{LiBr} < \\text{LiI}$',
      d: [
        '$\\text{LiI} < \\text{LiBr} < \\text{LiCl} < \\text{LiF}$',
        '$\\text{LiCl} < \\text{LiF} < \\text{LiBr} < \\text{LiI}$',
        '$\\text{LiF} < \\text{LiBr} < \\text{LiCl} < \\text{LiI}$'
      ],
      sol: 'With a common polarizing cation $\\text{Li}^+$, anion polarizability increases with anion size: $\\text{F}^- < \\text{Cl}^- < \\text{Br}^- < \\text{I}^-$. Hence covalent character increases from $\\text{LiF}$ to $\\text{LiI}$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Why is $\\text{CuCl}$ more covalent (and has a lower melting point) than $\\text{NaCl}$ even though $\\text{Cu}^+$ and $\\text{Na}^+$ have similar ionic radii?',
      ok: '$\\text{Cu}^+$ has a pseudo-noble gas ($3d^{10}$) configuration with higher polarizing power than $\\text{Na}^+$ ($2s^2 2p^6$)',
      d: [
        '$\\text{Na}^+$ has a larger charge than $\\text{Cu}^+$',
        '$\\text{CuCl}$ forms extensive hydrogen bonding',
        '$\\text{Cl}^-$ is less polarizable in $\\text{CuCl}$'
      ],
      sol: 'Poorly shielding $d^{10}$ electrons in $\\text{Cu}^+$ cause a higher effective nuclear charge at the surface, imparting much stronger polarizing power than noble-gas-core $\\text{Na}^+$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'In the trigonal bipyramidal $\\text{PCl}_5$ molecule in the gas phase, why are the two axial $\\text{P-Cl}$ bonds ($240\\text{ pm}$) longer than the three equatorial $\\text{P-Cl}$ bonds ($202\\text{ pm}$)?',
      ok: 'Axial bond pairs experience three $90^\\circ$ repulsions from equatorial bonds, whereas equatorial bond pairs experience only two $90^\\circ$ repulsions',
      d: [
        'Equatorial bonds are purely ionic while axial bonds are covalent',
        'Axial chlorine atoms have larger atomic radii than equatorial ones',
        'Equatorial bonds use pure $d$-orbitals while axial bonds use pure $s$-orbitals'
      ],
      sol: 'In TBP geometry, an axial bond pair suffers three strong $90^\\circ$ bp–bp repulsions (vs only two $90^\\circ$ repulsions for an equatorial bond pair), stretching and weakening the axial bonds.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'In the solid state, $\\text{PCl}_5$ exists as an ionic solid consisting of $[\\text{PCl}_4]^+$ and $[\\text{PCl}_6]^-$ ions. The hybridizations of phosphorus in the cation and anion are respectively:',
      ok: '$sp^3$ and $sp^3d^2$',
      d: ['$sp^3d$ and $sp^3d^2$', '$sp^3$ and $sp^3d$', '$dsp^2$ and $sp^3d^2$'],
      sol: '$[\\text{PCl}_4]^+$ has $4$ bond pairs and $0$ lone pairs ($\\text{SN} = 4 \\Rightarrow sp^3$, tetrahedral), while $[\\text{PCl}_6]^-$ has $6$ bond pairs and $0$ lone pairs ($\\text{SN} = 6 \\Rightarrow sp^3d^2$, octahedral).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'The correct order of bond angle among $\\text{CH}_4, \\text{NH}_3,$ and $\\text{H}_2\\text{O}$ is:',
      ok: '$\\text{CH}_4 (109.5^\\circ) > \\text{NH}_3 (107^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ)$',
      d: [
        '$\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{CH}_4$',
        '$\\text{NH}_3 > \\text{CH}_4 > \\text{H}_2\\text{O}$',
        '$\\text{CH}_4 > \\text{H}_2\\text{O} > \\text{NH}_3$'
      ],
      sol: 'All three have $sp^3$ hybridization ($\\text{SN} = 4$) with $0, 1,$ and $2$ lone pairs respectively. Since $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$ repulsion, increasing lone pairs compresses the bond angle: $109.5^\\circ > 107^\\circ > 104.5^\\circ$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'The correct order of bond angle among $\\text{NO}_2^+, \\text{NO}_2,$ and $\\text{NO}_2^-$ is:',
      ok: '$\\text{NO}_2^+ > \\text{NO}_2 > \\text{NO}_2^-$',
      d: [
        '$\\text{NO}_2^- > \\text{NO}_2 > \\text{NO}_2^+$',
        '$\\text{NO}_2 > \\text{NO}_2^+ > \\text{NO}_2^-$',
        '$\\text{NO}_2^+ > \\text{NO}_2^- > \\text{NO}_2$'
      ],
      sol: '$\\text{NO}_2^+$ ($sp$, $0$ lp) is linear ($180^\\circ$); $\\text{NO}_2$ ($sp^2$, $1$ odd electron) has angle $\\approx 134^\\circ$; $\\text{NO}_2^-$ ($sp^2$, $1$ lone pair) exerts greater repulsion, reducing angle to $\\approx 115^\\circ$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'The correct order of bond angle among $\\text{OF}_2, \\text{H}_2\\text{O},$ and $\\text{Cl}_2\\text{O}$ is:',
      ok: '$\\text{OF}_2 < \\text{H}_2\\text{O} < \\text{Cl}_2\\text{O}$',
      d: [
        '$\\text{Cl}_2\\text{O} < \\text{H}_2\\text{O} < \\text{OF}_2$',
        '$\\text{H}_2\\text{O} < \\text{OF}_2 < \\text{Cl}_2\\text{O}$',
        '$\\text{OF}_2 < \\text{Cl}_2\\text{O} < \\text{H}_2\\text{O}$'
      ],
      sol: 'In $\\text{OF}_2$ ($103^\\circ$), highly electronegative $\\text{F}$ pulls bonding pairs away from $\\text{O}$, decreasing bp–bp repulsion below $\\text{H}_2\\text{O}$ ($104.5^\\circ$). In $\\text{Cl}_2\\text{O}$ ($111^\\circ$), steric repulsion between bulky $\\text{Cl}$ atoms (and $p\\pi\\text{-}d\\pi$ interaction) opens the angle widest.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'Why is $o$-nitrophenol steam volatile whereas $p$-nitrophenol is less volatile and has a higher boiling point?',
      ok: '$o$-nitrophenol exhibits intramolecular hydrogen bonding, whereas $p$-nitrophenol exhibits intermolecular hydrogen bonding',
      d: [
        '$o$-nitrophenol has a higher molecular mass than $p$-nitrophenol',
        '$p$-nitrophenol exhibits intramolecular hydrogen bonding',
        '$o$-nitrophenol forms ionic dimers in water'
      ],
      sol: 'Intramolecular H-bonding (chelation) in $o$-nitrophenol reduces intermolecular attractions (making it steam volatile), while intermolecular H-bonding in $p$-nitrophenol associates molecules strongly, elevating its boiling point.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Although the individual hydrogen bond in $\\text{HF}$ is stronger than that in $\\text{H}_2\\text{O}$, water has a higher boiling point ($373\\text{ K}$) than $\\text{HF}$ ($293\\text{ K}$) because:',
      ok: 'Each $\\text{H}_2\\text{O}$ molecule can form up to four H-bonds in a 3D tetrahedral network, whereas $\\text{HF}$ forms linear zig-zag chains with at most two H-bonds per molecule',
      d: [
        '$\\text{H}_2\\text{O}$ has a higher molar mass than $\\text{HF}$',
        '$\\text{O}$ is more electronegative than $\\text{F}$',
        '$\\text{HF}$ is completely non-polar in the liquid state'
      ],
      sol: 'Each $\\text{H}_2\\text{O}$ has $2$ H-atoms and $2$ lone pairs, forming an extensive 3D network of $4$ H-bonds per molecule, whereas $\\text{HF}$ (only $1$ H-atom) forms 1D chains ($2$ H-bonds/molecule).'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: '$\\text{KHF}_2$ exists as a stable salt, whereas $\\text{KHCl}_2$ does not exist because:',
      ok: 'Strong symmetrical hydrogen bonding forms the stable $[\\text{F-H-F}]^-$ ion, which $\\text{Cl}$ cannot form effectively',
      d: [
        '$\\text{HCl}$ is a weaker acid than $\\text{HF}$',
        '$\\text{F}^-$ is larger than $\\text{Cl}^-$',
        '$\\text{K}^+$ cannot stabilize $\\text{HCl}_2^-$ due to lattice geometry'
      ],
      sol: 'High electronegativity and small size of fluorine enable a very strong H-bond in $[\\text{F}\\cdots\\text{H}\\cdots\\text{F}]^-$, stabilizing $\\text{KHF}_2$; $\\text{Cl}$ does not form strong H-bonds.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Which of the following is the correct order of dipole moment?',
      ok: '$\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}$',
      d: [
        '$\\text{CH}_3\\text{F} > \\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}$',
        '$\\text{CH}_3\\text{I} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F}$',
        '$\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{F} > \\text{CH}_3\\text{I}$'
      ],
      sol: 'Dipole moment $\\mu = q \\times d$. Although $\\text{F}$ is more electronegative than $\\text{Cl}$, the much longer $\\text{C-Cl}$ bond length ($178\\text{ pm}$ vs $139\\text{ pm}$ for $\\text{C-F}$) makes $\\mu(\\text{CH}_3\\text{Cl}) = 1.86\\text{ D} > \\mu(\\text{CH}_3\\text{F}) = 1.85\\text{ D}$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'In Molecular Orbital Theory, for homonuclear diatomic molecules up to $\\text{N}_2$ ($Z \\le 7$), the relative energy order of $\\sigma 2p_z$ and $\\pi 2p_x, \\pi 2p_y$ orbitals is:',
      ok: '$(\\pi 2p_x = \\pi 2p_y) < \\sigma 2p_z$ due to $2s\\text{-}2p$ orbital mixing',
      d: [
        '$\\sigma 2p_z < (\\pi 2p_x = \\pi 2p_y)$ due to $2s\\text{-}2p$ orbital mixing',
        '$(\\pi^* 2p_x = \\pi^* 2p_y) < \\sigma 2p_z$',
        '$\\sigma 2p_z = \\pi 2p_x = \\pi 2p_y$'
      ],
      sol: 'In $\\text{B}_2, \\text{C}_2,$ and $\\text{N}_2$, the small energy gap between $2s$ and $2p$ orbitals causes $s\\text{-}p$ mixing, raising $\\sigma 2p_z$ above the degenerate $\\pi 2p_x = \\pi 2p_y$ MOs. This explains why $\\text{B}_2$ is paramagnetic and $\\text{C}_2$ is diamagnetic.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Which of the following pairs of species are BOTH paramagnetic according to MOT?',
      ok: '$\\text{B}_2$ and $\\text{O}_2$',
      d: ['$\\text{C}_2$ and $\\text{N}_2$', '$\\text{O}_2^{2-}$ and $\\text{F}_2$', '$\\text{CO}$ and $\\text{NO}^+$'],
      sol: '$\\text{B}_2$ ($10\\text{ e}^-$) has $(\\pi 2p_x^1, \\pi 2p_y^1)$ ($2$ unpaired $e^-$) and $\\text{O}_2$ ($16\\text{ e}^-$) has $(\\pi^* 2p_x^1, \\pi^* 2p_y^1)$ ($2$ unpaired $e^-$). All other pairs are diamagnetic.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'The correct order of $\\text{O-O}$ bond length in $\\text{O}_2^+, \\text{O}_2, \\text{O}_2^-,$ and $\\text{O}_2^{2-}$ is:',
      ok: '$\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$',
      d: [
        '$\\text{O}_2^{2-} < \\text{O}_2^- < \\text{O}_2 < \\text{O}_2^+$',
        '$\\text{O}_2 < \\text{O}_2^+ < \\text{O}_2^- < \\text{O}_2^{2-}$',
        '$\\text{O}_2^+ < \\text{O}_2^- < \\text{O}_2 < \\text{O}_2^{2-}$'
      ],
      sol: 'Bond orders are $\\text{O}_2^+(2.5) > \\text{O}_2(2.0) > \\text{O}_2^-(1.5) > \\text{O}_2^{2-}(1.0)$. Since bond length varies inversely with bond order, $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Which of the following transitions involves an INCREASE in bond order and a change from paramagnetic to diamagnetic?',
      ok: '$\\text{NO} \\rightarrow \\text{NO}^+$',
      d: [
        '$\\text{N}_2 \\rightarrow \\text{N}_2^+$',
        '$\\text{O}_2 \\rightarrow \\text{O}_2^-$',
        '$\\text{O}_2 \\rightarrow \\text{O}_2^+$'
      ],
      sol: '$\\text{NO}$ ($15\\text{ e}^-$, $\\text{BO}=2.5$, paramagnetic with $1$ unpaired $e^-$ in $\\pi^* 2p$) loses that antibonding electron to form $\\text{NO}^+$ ($14\\text{ e}^-$, $\\text{BO}=3.0$, diamagnetic).'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'The correct order of lattice enthalpy among the ionic solids $\\text{LiF}, \\text{NaF}, \\text{NaCl}, \\text{MgO}$ is:',
      ok: '$\\text{MgO} > \\text{LiF} > \\text{NaF} > \\text{NaCl}$',
      d: [
        '$\\text{LiF} > \\text{MgO} > \\text{NaF} > \\text{NaCl}$',
        '$\\text{MgO} > \\text{NaCl} > \\text{NaF} > \\text{LiF}$',
        '$\\text{NaCl} > \\text{NaF} > \\text{LiF} > \\text{MgO}$'
      ],
      sol: 'Lattice enthalpy $U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$. $\\text{MgO}$ has $|q_+ q_-| = 4$ (highest $U \\approx 3795\\text{ kJ mol}^{-1}$). Among $1:1$ halides, smaller internuclear distance gives $\\text{LiF} > \\text{NaF} > \\text{NaCl}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'In allene ($\\text{H}_2\\text{C=C=CH}_2$), the hybridizations of the three carbon atoms and the planarity of the molecule are:',
      ok: '$sp^2, sp, sp^2$; the two terminal $-\\text{CH}_2$ planes are mutually perpendicular (non-planar molecule)',
      d: [
        '$sp^2, sp^2, sp^2$; completely planar molecule',
        '$sp, sp, sp$; linear molecule',
        '$sp^2, sp, sp^2$; completely planar molecule'
      ],
      sol: 'The central carbon is $sp$-hybridized and uses two orthogonal unhybridized $p$-orbitals ($p_y$ and $p_z$) to form two perpendicular $\\pi$-bonds, forcing the two terminal $sp^2$ $-\\text{CH}_2$ groups into perpendicular planes.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Which of the following molecules does NOT exist according to Molecular Orbital Theory?',
      ok: '$\\text{Be}_2$',
      d: ['$\\text{Li}_2$', '$\\text{B}_2$', '$\\text{C}_2$'],
      sol: 'In $\\text{Be}_2$ ($8\\text{ e}^-$), $(\\sigma 1s)^2(\\sigma^* 1s)^2(\\sigma 2s)^2(\\sigma^* 2s)^2$ gives $N_b = 4, N_a = 4 \\Rightarrow \\text{BO} = \\frac{4-4}{2} = 0$, so $\\text{Be}_2$ is unstable/non-existent as a normal covalent diatomic.'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Easy',
      q: 'In which of the following species do all bond lengths NOT have identical values?',
      ok: '$\\text{SF}_4$',
      d: ['$\\text{SF}_6$', '$\\text{CO}_3^{2-}$', '$\\text{BF}_4^-$'],
      sol: '$\\text{SF}_4$ has a see-saw ($sp^3d$) geometry with two longer axial $\\text{S-F}$ bonds and two shorter equatorial $\\text{S-F}$ bonds. $\\text{SF}_6$, $\\text{CO}_3^{2-}$, and $\\text{BF}_4^-$ have all equivalent bonds.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Moderate',
      q: 'Which of the following pairs of molecules/ions are isostructural (have the exact same molecular geometry)?',
      ok: '$\\text{XeF}_2$ and $\\text{I}_3^-$',
      d: [
        '$\\text{BF}_3$ and $\\text{NH}_3$',
        '$\\text{SF}_4$ and $\\text{XeF}_4$',
        '$\\text{SO}_3$ and $\\text{SO}_3^{2-}$'
      ],
      sol: 'Both $\\text{XeF}_2$ and $\\text{I}_3^-$ have steric number $5$ ($2$ bond pairs + $3$ equatorial lone pairs, $sp^3d$), giving linear geometry.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Moderate',
      q: 'Why does acetic acid ($\\text{CH}_3\\text{COOH}$) exhibit an apparent molar mass of $\\approx 120\\text{ g mol}^{-1}$ in benzene?',
      ok: 'It forms cyclic dimers via two intermolecular hydrogen bonds in non-polar benzene',
      d: [
        'It ionizes completely into acetate and hydronium ions in benzene',
        'It reacts with benzene to form acetophenone',
        'It undergoes intramolecular hydrogen bonding'
      ],
      sol: 'In non-polar solvents like benzene, two $\\text{CH}_3\\text{COOH}$ ($M = 60$) molecules associate via two intermolecular $\\text{O-H}\\cdots\\text{O}$ hydrogen bonds to form a stable $8$-membered cyclic dimer ($M \\approx 120$).'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'In solid $\\text{N}_2\\text{O}_5$, the ionic species present and the hybridizations of nitrogen in them are:',
      ok: '$[\\text{NO}_2]^+$ ($sp$) and $[\\text{NO}_3]^-$ ($sp^2$)',
      d: [
        '$[\\text{NO}]^+$ ($sp$) and $[\\text{NO}_2]^-$ ($sp^2$)',
        '$[\\text{NO}_2]^+$ ($sp^2$) and $[\\text{NO}_3]^-$ ($sp^3$)',
        '$[\\text{N}_2\\text{O}_4]^{2+}$ and $\\text{O}^{2-}$'
      ],
      sol: 'Solid $\\text{N}_2\\text{O}_5$ exists as nitronium nitrate $[\\text{NO}_2]^+[\\text{NO}_3]^-$, where $\\text{NO}_2^+$ is linear ($sp$) and $\\text{NO}_3^-$ is trigonal planar ($sp^2$).'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Moderate',
      q: 'Which of the following species has the highest percentage of $s$-character in its hybrid orbitals?',
      ok: '$\\text{C}_2\\text{H}_2$',
      d: ['$\\text{C}_2\\text{H}_4$', '$\\text{CH}_4$', '$\\text{NH}_3$'],
      sol: 'Carbon in $\\text{C}_2\\text{H}_2$ is $sp$-hybridized ($50\\%$ $s$-character), compared to $sp^2$ ($33.3\\%$) in $\\text{C}_2\\text{H}_4$ and $sp^3$ ($25\\%$) in $\\text{CH}_4$ and $\\text{NH}_3$.'
    },
    {
      year: 2023, shift: '2023 Apr S2', diff: 'Moderate',
      q: 'Which of the following is the correct order of melting points among $\\text{NaCl}, \\text{MgCl}_2,$ and $\\text{AlCl}_3$?',
      ok: '$\\text{NaCl} > \\text{MgCl}_2 > \\text{AlCl}_3$',
      d: [
        '$\\text{AlCl}_3 > \\text{MgCl}_2 > \\text{NaCl}$',
        '$\\text{MgCl}_2 > \\text{NaCl} > \\text{AlCl}_3$',
        '$\\text{NaCl} > \\text{AlCl}_3 > \\text{MgCl}_2$'
      ],
      sol: 'By Fajan\'s rules, cation charge increases and radius decreases from $\\text{Na}^+$ to $\\text{Al}^{3+}$, so covalent character increases $\\text{NaCl} < \\text{MgCl}_2 < \\text{AlCl}_3$ and melting point drops sharply ($\\text{AlCl}_3$ sublimes at $180^\\circ\\text{C}$ as dimer $\\text{Al}_2\\text{Cl}_6$).'
    },
    {
      year: 2022, shift: '2022 Jun S1', diff: 'Moderate',
      q: 'Among the following molecules, which has a $d\\pi\\text{-}p\\pi$ bond?',
      ok: '$\\text{SO}_3$',
      d: ['$\\text{CO}_3^{2-}$', '$\\text{NO}_3^-$', '$\\text{BF}_3$'],
      sol: 'In $\\text{SO}_3$, sulphur uses its $3p$ and $3d$ orbitals to form one $p\\pi\\text{-}p\\pi$ and two $d\\pi\\text{-}p\\pi$ bonds with oxygen. $\\text{C, N, B}$ belong to Period 2 and have no $d$-orbitals.'
    },
    {
      year: 2022, shift: '2022 Jul S2', diff: 'Easy',
      q: 'Why does ice float on liquid water?',
      ok: 'Ice has an open cage-like hexagonal structure due to hydrogen bonding, making its density lower than that of liquid water',
      d: [
        'Water molecules expand covalently on melting',
        'Hydrogen bonds are absent in ice',
        'Liquid water has zero hydrogen bonds'
      ],
      sol: 'In ice, each $\\text{H}_2\\text{O}$ is tetrahedrally H-bonded to four neighbours, leaving vacant cage spaces that lower its density ($0.917\\text{ g cm}^{-3}$) relative to liquid water ($1.00\\text{ g cm}^{-3}$).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> In $\\text{ClF}_3$, the two lone pairs occupy equatorial positions of the trigonal bipyramid.<br><b>Statement II:</b> Placing lone pairs at equatorial positions minimizes $90^\\circ$ lone pair–bond pair repulsions.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: 'In TBP ($sp^3d$), equatorial positions have only two $90^\\circ$ neighbours (vs three for axial positions). Hence lone pairs always occupy equatorial sites, giving $\\text{ClF}_3$ its bent T-shape.'
    }
  ];
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: Comprehensive VSEPR Master Table (24 real molecules -> 14 Shape MCQ + 10 Hyb/LP MCQ + 6 Num = 30)
  const vsepr = [
    { f: '$\\text{BeCl}_2$', sn: 2, bp: 2, lp: 0, hyb: '$sp$', shape: 'Linear', polar: false },
    { f: '$\\text{BF}_3$', sn: 3, bp: 3, lp: 0, hyb: '$sp^2$', shape: 'Trigonal planar', polar: false },
    { f: '$\\text{SO}_2$', sn: 3, bp: 2, lp: 1, hyb: '$sp^2$', shape: 'Bent (V-shaped)', polar: true },
    { f: '$\\text{SO}_3$', sn: 3, bp: 3, lp: 0, hyb: '$sp^2$', shape: 'Trigonal planar', polar: false },
    { f: '$\\text{CO}_3^{2-}$', sn: 3, bp: 3, lp: 0, hyb: '$sp^2$', shape: 'Trigonal planar', polar: false },
    { f: '$\\text{NO}_2^+$', sn: 2, bp: 2, lp: 0, hyb: '$sp$', shape: 'Linear', polar: false },
    { f: '$\\text{NO}_2^-$', sn: 3, bp: 2, lp: 1, hyb: '$sp^2$', shape: 'Bent (V-shaped)', polar: true },
    { f: '$\\text{CH}_4$', sn: 4, bp: 4, lp: 0, hyb: '$sp^3$', shape: 'Tetrahedral', polar: false },
    { f: '$\\text{NH}_3$', sn: 4, bp: 3, lp: 1, hyb: '$sp^3$', shape: 'Trigonal pyramidal', polar: true },
    { f: '$\\text{H}_2\\text{O}$', sn: 4, bp: 2, lp: 2, hyb: '$sp^3$', shape: 'Bent (V-shaped)', polar: true },
    { f: '$\\text{ClO}_3^-$', sn: 4, bp: 3, lp: 1, hyb: '$sp^3$', shape: 'Trigonal pyramidal', polar: true },
    { f: '$\\text{PCl}_5$', sn: 5, bp: 5, lp: 0, hyb: '$sp^3d$', shape: 'Trigonal bipyramidal', polar: false },
    { f: '$\\text{SF}_4$', sn: 5, bp: 4, lp: 1, hyb: '$sp^3d$', shape: 'See-saw', polar: true },
    { f: '$\\text{ClF}_3$', sn: 5, bp: 3, lp: 2, hyb: '$sp^3d$', shape: 'T-shaped', polar: true },
    { f: '$\\text{XeF}_2$', sn: 5, bp: 2, lp: 3, hyb: '$sp^3d$', shape: 'Linear', polar: false },
    { f: '$\\text{I}_3^-$', sn: 5, bp: 2, lp: 3, hyb: '$sp^3d$', shape: 'Linear', polar: false },
    { f: '$\\text{SF}_6$', sn: 6, bp: 6, lp: 0, hyb: '$sp^3d^2$', shape: 'Octahedral', polar: false },
    { f: '$\\text{BrF}_5$', sn: 6, bp: 5, lp: 1, hyb: '$sp^3d^2$', shape: 'Square pyramidal', polar: true },
    { f: '$\\text{XeOF}_4$', sn: 6, bp: 5, lp: 1, hyb: '$sp^3d^2$', shape: 'Square pyramidal', polar: true },
    { f: '$\\text{XeF}_4$', sn: 6, bp: 4, lp: 2, hyb: '$sp^3d^2$', shape: 'Square planar', polar: false },
    { f: '$\\text{ICl}_4^-$', sn: 6, bp: 4, lp: 2, hyb: '$sp^3d^2$', shape: 'Square planar', polar: false },
    { f: '$\\text{IF}_7$', sn: 7, bp: 7, lp: 0, hyb: '$sp^3d^3$', shape: 'Pentagonal bipyramidal', polar: false },
    { f: '$\\text{XeF}_6$', sn: 7, bp: 6, lp: 1, hyb: '$sp^3d^3$', shape: 'Distorted octahedral', polar: true },
    { f: '$\\text{XeO}_3$', sn: 4, bp: 3, lp: 1, hyb: '$sp^3$', shape: 'Trigonal pyramidal', polar: true }
  ];
  const allShapes = ['Linear', 'Trigonal planar', 'Bent (V-shaped)', 'Tetrahedral', 'Trigonal pyramidal', 'Trigonal bipyramidal', 'See-saw', 'T-shaped', 'Octahedral', 'Square pyramidal', 'Square planar', 'Pentagonal bipyramidal', 'Distorted octahedral'];
  // 14 Shape MCQs (pick diverse high-yield ones)
  const shapeIndices = [2, 6, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22];
  shapeIndices.forEach((vIdx, idx) => {
    const v = vsepr[vIdx];
    const tag = nextTag();
    const dShapes = allShapes.filter(s => s !== v.shape);
    out.push(buildMcq({
      id: `${cid}-vsepr-sh-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `According to VSEPR theory, the molecular shape of ${v.f} is:`,
      correct: v.shape,
      distractors: [
        dShapes[(idx * 3) % dShapes.length],
        dShapes[(idx * 3 + 4) % dShapes.length],
        dShapes[(idx * 3 + 8) % dShapes.length]
      ],
      solution: `In ${v.f}, the central atom has steric number $\\text{SN} = ${v.sn}$ ($${v.bp}$ bond pairs $+ ${v.lp}$ lone pair(s)), corresponding to ${v.hyb} hybridization and **${v.shape}** molecular geometry.`
    }));
  });
  // 10 Hybridization + Lone Pair MCQs
  const hybIndices = [0, 1, 3, 4, 5, 8, 12, 13, 18, 23];
  const hybPool = ['$sp$', '$sp^2$', '$sp^3$', '$sp^3d$', '$sp^3d^2$', '$sp^3d^3$'];
  hybIndices.forEach((vIdx, idx) => {
    const v = vsepr[vIdx];
    const tag = nextTag();
    const ok = `${v.hyb} and $${v.lp}$`;
    const altHyb1 = hybPool[(hybPool.indexOf(v.hyb) + 1) % hybPool.length];
    const altHyb2 = hybPool[(hybPool.indexOf(v.hyb) + 2) % hybPool.length];
    out.push(buildMcq({
      id: `${cid}-vsepr-hyb-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `The hybridization of the central atom and the number of lone pairs on it in ${v.f} are respectively:`,
      correct: ok,
      distractors: [
        `${v.hyb} and $${v.lp === 0 ? 1 : v.lp - 1}$`,
        `${altHyb1} and $${v.lp}$`,
        `${altHyb2} and $${v.lp + 1}$`
      ],
      solution: `For ${v.f}: $\\text{SN} = ${v.bp}\\text{ bp} + ${v.lp}\\text{ lp} = ${v.sn}$, so the central atom is ${v.hyb}-hybridized with $${v.lp}$ lone pair(s) (shape: ${v.shape}).`
    }));
  });
  // 6 VSEPR Numerical Section-B questions (count lone pairs / count species)
  const vseprNum = [
    {
      q: 'What is the total number of lone pairs present on the central atoms (summed over all four species) in $\\text{XeF}_2, \\text{XeF}_4, \\text{XeF}_6,$ and $\\text{XeO}_3$?',
      ans: 3 + 2 + 1 + 1,
      sol: 'Lone pairs on $\\text{Xe}$: $\\text{XeF}_2 (3)$, $\\text{XeF}_4 (2)$, $\\text{XeF}_6 (1)$, $\\text{XeO}_3 (1)$. Total $= 3 + 2 + 1 + 1 = 7$.'
    },
    {
      q: 'Find the total number of species from the following list that have a **linear** shape:<br>$\\text{CO}_2, \\text{SO}_2, \\text{XeF}_2, \\text{I}_3^-, \\text{NO}_2^+, \\text{NO}_2^-, \\text{BeCl}_2, \\text{H}_2\\text{O}$',
      ans: 5,
      sol: 'Linear species are $\\text{CO}_2, \\text{XeF}_2, \\text{I}_3^-, \\text{NO}_2^+,$ and $\\text{BeCl}_2$ (total $= 5$). $\\text{SO}_2, \\text{NO}_2^-, \\text{H}_2\\text{O}$ are bent.'
    },
    {
      q: 'Find the total number of species from the following list that have a **square planar** or **square pyramidal** geometry:<br>$\\text{XeF}_4, \\text{ICl}_4^-, \\text{BrF}_5, \\text{XeOF}_4, \\text{SF}_4, \\text{PCl}_5, \\text{IF}_5$',
      ans: 5,
      sol: 'Square planar: $\\text{XeF}_4, \\text{ICl}_4^-$ ($2$). Square pyramidal: $\\text{BrF}_5, \\text{XeOF}_4, \\text{IF}_5$ ($3$). Total $= 5$ ($\\text{SF}_4$ is see-saw, $\\text{PCl}_5$ is TBP).'
    },
    {
      q: 'How many of the following molecules/ions have $sp^3d$ hybridization on the central atom?<br>$\\text{PCl}_5, \\text{SF}_4, \\text{ClF}_3, \\text{XeF}_2, \\text{I}_3^-, \\text{BrF}_5, \\text{XeF}_4, \\text{SF}_6$',
      ans: 5,
      sol: 'Steric number $5$ ($sp^3d$): $\\text{PCl}_5, \\text{SF}_4, \\text{ClF}_3, \\text{XeF}_2, \\text{I}_3^-$ (total $= 5$). $\\text{BrF}_5, \\text{XeF}_4, \\text{SF}_6$ are $sp^3d^2$.'
    },
    {
      q: 'What is the sum of the number of lone pairs on the central atom of $\\text{ClF}_3, \\text{SF}_4, \\text{ICl}_4^-,$ and $\\text{BrF}_5$?',
      ans: 2 + 1 + 2 + 1,
      sol: 'Central-atom lone pairs: $\\text{ClF}_3 (2)$, $\\text{SF}_4 (1)$, $\\text{ICl}_4^- (2)$, $\\text{BrF}_5 (1)$. Total $= 2 + 1 + 2 + 1 = 6$.'
    },
    {
      q: 'How many of the following molecules have ZERO dipole moment ($\\mu = 0$)?<br>$\\text{BF}_3, \\text{NH}_3, \\text{NF}_3, \\text{CCl}_4, \\text{SF}_6, \\text{XeF}_4, \\text{XeF}_2, \\text{SO}_2, \\text{CO}_2$',
      ans: 6,
      sol: 'Symmetrical non-polar ($\\mu = 0$): $\\text{BF}_3, \\text{CCl}_4, \\text{SF}_6, \\text{XeF}_4, \\text{XeF}_2, \\text{CO}_2$ (total $= 6$). $\\text{NH}_3, \\text{NF}_3, \\text{SO}_2$ are polar.'
    }
  ];
  vseprNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-vsepr-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 3. Generator 2: MOT Bond Order & Magnetism across 8-20 e- species (12 MCQ + 6 Num = 18)
  function motStats(ne) {
    // Exact MOT filling for Z <= 7 (ne <= 14: pi2p before sigma2p) and Z >= 8 (ne > 14: sigma2p before pi2p)
    const order = ne <= 14
      ? [
          { b: true, cap: 2 }, { b: false, cap: 2 }, // 1s
          { b: true, cap: 2 }, { b: false, cap: 2 }, // 2s
          { b: true, cap: 4, deg: 2 }, // pi 2p
          { b: true, cap: 2 }, // sigma 2p
          { b: false, cap: 4, deg: 2 }, // pi* 2p
          { b: false, cap: 2 } // sigma* 2p
        ]
      : [
          { b: true, cap: 2 }, { b: false, cap: 2 },
          { b: true, cap: 2 }, { b: false, cap: 2 },
          { b: true, cap: 2 }, // sigma 2p
          { b: true, cap: 4, deg: 2 }, // pi 2p
          { b: false, cap: 4, deg: 2 }, // pi* 2p
          { b: false, cap: 2 }
        ];
    let rem = ne, nb = 0, na = 0, unp = 0;
    for (const o of order) {
      if (rem <= 0) break;
      const fill = Math.min(rem, o.cap);
      if (o.b) nb += fill; else na += fill;
      if (o.deg === 2) {
        if (fill === 1 || fill === 3) unp += 1;
        else if (fill === 2) unp += 2;
      } else {
        if (fill === 1) unp += 1;
      }
      rem -= fill;
    }
    return { bo: (nb - na) / 2, unp, mag: unp > 0 ? 'Paramagnetic' : 'Diamagnetic' };
  }

  const motSpecies = [
    { f: '$\\text{B}_2$', ne: 10 },
    { f: '$\\text{C}_2$', ne: 12 },
    { f: '$\\text{C}_2^{2-}$', ne: 14 },
    { f: '$\\text{N}_2^+$', ne: 13 },
    { f: '$\\text{N}_2$', ne: 14 },
    { f: '$\\text{N}_2^-$', ne: 15 },
    { f: '$\\text{CO}$', ne: 14 },
    { f: '$\\text{CN}^-$', ne: 14 },
    { f: '$\\text{NO}^+$', ne: 14 },
    { f: '$\\text{NO}$', ne: 15 },
    { f: '$\\text{O}_2^+$', ne: 15 },
    { f: '$\\text{O}_2$', ne: 16 },
    { f: '$\\text{O}_2^-$', ne: 17 },
    { f: '$\\text{O}_2^{2-}$', ne: 18 },
    { f: '$\\text{F}_2$', ne: 18 },
    { f: '$\\text{Ne}_2$', ne: 20 }
  ];
  // 12 MOT MCQs
  const motMcqIdx = [0, 1, 3, 5, 6, 7, 9, 10, 11, 12, 13, 14];
  motMcqIdx.forEach((mIdx, idx) => {
    const sp = motSpecies[mIdx];
    const st = motStats(sp.ne);
    const tag = nextTag();
    const ok = `Bond order $= ${fmt(st.bo, 1)}$, ${st.mag}`;
    const otherMag = st.mag === 'Paramagnetic' ? 'Diamagnetic' : 'Paramagnetic';
    const d1 = `Bond order $= ${fmt(st.bo, 1)}$, ${otherMag}`;
    const bo2 = st.bo >= 2 ? st.bo - 0.5 : st.bo + 0.5;
    const bo3 = st.bo >= 1.5 ? st.bo - 1 : st.bo + 1;
    out.push(buildMcq({
      id: `${cid}-mot-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Using Molecular Orbital Theory, determine the bond order and magnetic character of ${sp.f} ($${sp.ne}\\text{ e}^-$).`,
      correct: ok,
      distractors: [
        d1,
        `Bond order $= ${fmt(bo2, 1)}$, ${st.mag}`,
        `Bond order $= ${fmt(bo3, 1)}$, ${otherMag}`
      ],
      solution: `For ${sp.f} ($${sp.ne}$ electrons), MOT gives $\\text{BO} = \\frac{N_b - N_a}{2} = ${fmt(st.bo, 1)}$ with $${st.unp}$ unpaired electron(s), hence it is **${st.mag}**.`
    }));
  });
  // 6 MOT Numericals
  const motNumList = [
    { q: 'What is the bond order of the superoxide ion $\\text{O}_2^-$ according to MOT?', ans: motStats(17).bo, sol: '$\\text{O}_2^-$ has $17$ electrons ($N_b = 10, N_a = 7$). $\\text{BO} = \\frac{10 - 7}{2} = 1.5$.' },
    { q: 'What is the bond order of $\\text{N}_2^+$ according to MOT?', ans: motStats(13).bo, sol: '$\\text{N}_2^+$ has $13$ electrons ($N_b = 9, N_a = 4$). $\\text{BO} = \\frac{9 - 4}{2} = 2.5$.' },
    { q: 'What is the sum of the bond orders of $\\text{CO}, \\text{O}_2^+,$ and $\\text{O}_2^{2-}$?', ans: motStats(14).bo + motStats(15).bo + motStats(18).bo, sol: '$\\text{BO}(\\text{CO}) = 3$, $\\text{BO}(\\text{O}_2^+) = 2.5$, $\\text{BO}(\\text{O}_2^{2-}) = 1$. Sum $= 3 + 2.5 + 1 = 6.5$.' },
    { q: 'How many of the following diatomic species are **paramagnetic** according to MOT?<br>$\\text{B}_2, \\text{C}_2, \\text{N}_2, \\text{N}_2^+, \\text{O}_2, \\text{O}_2^-, \\text{O}_2^{2-}, \\text{NO}, \\text{CO}$', ans: 5, sol: 'Paramagnetic species: $\\text{B}_2(2\\text{ unp}), \\text{N}_2^+(1), \\text{O}_2(2), \\text{O}_2^-(1), \\text{NO}(1)$ (total $= 5$). $\\text{C}_2, \\text{N}_2, \\text{O}_2^{2-}, \\text{CO}$ are diamagnetic.' },
    { q: 'How many of the following species have a bond order of **exactly $3$**?<br>$\\text{N}_2, \\text{CO}, \\text{CN}^-, \\text{NO}^+, \\text{C}_2^{2-}, \\text{O}_2^+, \\text{NO}$', ans: 5, sol: 'All $14\\text{ e}^-$ species have $\\text{BO} = 3$: $\\text{N}_2, \\text{CO}, \\text{CN}^-, \\text{NO}^+, \\text{C}_2^{2-}$ (total $= 5$). $\\text{O}_2^+$ and $\\text{NO}$ ($15\\text{ e}^-$) have $\\text{BO} = 2.5$.' },
    { q: 'Find the total number of antibonding electrons ($N_a$) present in the $\\text{O}_2$ molecule ($16\\text{ e}^-$).', ans: 6, sol: 'MO configuration of $\\text{O}_2$: $(\\sigma 1s)^2(\\sigma^* 1s)^2(\\sigma 2s)^2(\\sigma^* 2s)^2(\\sigma 2p_z)^2(\\pi 2p^4)(\\pi^* 2p^2)$. Total antibonding electrons $N_a = 2 + 2 + 2 = 6$.' }
  ];
  motNumList.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-mot-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 4. Generator 3: Resonance Bond Order & Formal Charge in Oxoanions (6 MCQ + 4 Num = 10)
  const oxo = [
    { f: '$\\text{CO}_3^{2-}$', bond: '$\\text{C-O}$', bo: 4 / 3, boStr: '$1.33$', fcO: '$-0.67$', totBonds: 4, atoms: 3 },
    { f: '$\\text{NO}_3^-$', bond: '$\\text{N-O}$', bo: 4 / 3, boStr: '$1.33$', fcO: '$-0.33$', totBonds: 4, atoms: 3 },
    { f: '$\\text{SO}_4^{2-}$', bond: '$\\text{S-O}$', bo: 1.5, boStr: '$1.50$', fcO: '$-0.50$', totBonds: 6, atoms: 4 },
    { f: '$\\text{PO}_4^{3-}$', bond: '$\\text{P-O}$', bo: 1.25, boStr: '$1.25$', fcO: '$-0.75$', totBonds: 5, atoms: 4 },
    { f: '$\\text{ClO}_4^-$', bond: '$\\text{Cl-O}$', bo: 1.75, boStr: '$1.75$', fcO: '$-0.25$', totBonds: 7, atoms: 4 },
    { f: '$\\text{ClO}_3^-$', bond: '$\\text{Cl-O}$', bo: 5 / 3, boStr: '$1.67$', fcO: '$-0.33$', totBonds: 5, atoms: 3 }
  ];
  oxo.forEach((o, idx) => {
    const tag = nextTag();
    const opts = numericOptions(Number(fmt(o.bo, 2)), '', [1.2, 0.8, 1.4, 0.6], 2);
    out.push(buildMcq({
      id: `${cid}-res-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Calculate the average ${o.bond} bond order in the resonance hybrid of ${o.f}.`,
      correct: opts.correct,
      distractors: opts.distractors,
      solution: `In ${o.f}, there are $${o.totBonds}$ total covalent bonds distributed equally across $${o.atoms}$ equivalent ${o.bond} linkages. Average $\\text{BO} = \\frac{${o.totBonds}}{${o.atoms}} = ${fmt(o.bo, 2)}$.`
    }));
  });
  const fcNums = [
    {
      q: 'What is the formal charge on the **central oxygen atom** in the Lewis structure of ozone ($\\text{O}_3$)?',
      ans: 1,
      sol: 'In $\\text{O}_3$ ($\\text{O}=\\text{O}^+-\\text{O}^-$), the central $\\text{O}$ has $6$ valence $e^-$, $2$ non-bonding $e^-$, and $6$ bonding $e^-$: $\\text{FC} = 6 - 2 - \\frac{6}{2} = +1$.'
    },
    {
      q: 'Calculate the average $\\text{Cl-O}$ bond order in the perchlorate ion $\\text{ClO}_4^-$. (Answer up to two decimal places)',
      ans: 1.75,
      sol: 'In $\\text{ClO}_4^-$, three $\\text{Cl=O}$ double bonds and one $\\text{Cl-O}^-$ single bond resonate over $4$ oxygen atoms: $\\text{BO} = \\frac{3(2)+1(1)}{4} = \\frac{7}{4} = 1.75$.'
    },
    {
      q: 'Calculate the average $\\text{P-O}$ bond order in the phosphate ion $\\text{PO}_4^{3-}$. (Answer up to two decimal places)',
      ans: 1.25,
      sol: 'In $\\text{PO}_4^{3-}$, one $\\text{P=O}$ and three $\\text{P-O}^-$ bonds resonate over $4$ equivalent linkages: $\\text{BO} = \\frac{2 + 3(1)}{4} = \\frac{5}{4} = 1.25$.'
    },
    {
      q: 'In the linear azide ion $\\text{N}_3^-$ ($[\\ddot{\\text{N}}=\\text{N}=\\ddot{\\text{N}}]^-$), what is the formal charge on the central nitrogen atom?',
      ans: 1,
      sol: 'The central $\\text{N}$ forms $4$ covalent bonds ($8$ bonding $e^-$) and has $0$ lone pairs: $\\text{FC} = 5 - 0 - \\frac{8}{2} = +1$.'
    }
  ];
  fcNums.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-res-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 5. Generator 4: Dipole Moment % Ionic Character & Disubstituted Benzene Resultants (4 MCQ + 4 Num = 8)
  const dipCases = [
    { mol: 'a diatomic molecule $\\text{AB}$', muObs: 1.2, muCalc: 6.0 },
    { mol: 'a polar diatomic $\\text{HX}$', muObs: 1.08, muCalc: 6.0 },
    { mol: 'a diatomic halide $\\text{XY}$', muObs: 1.92, muCalc: 4.8 },
    { mol: 'a diatomic hydride $\\text{MH}$', muObs: 1.5, muCalc: 5.0 }
  ];
  dipCases.forEach((c, idx) => {
    const tag = nextTag();
    const pct = Number(fmt((c.muObs / c.muCalc) * 100, 1));
    const sol = `$\\%\\text{ ionic character} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}} \\times 100 = \\frac{${c.muObs}}{${c.muCalc}} \\times 100 = ${fmt(pct, 1)}\\%$.`;
    if (idx < 2) {
      const opts = numericOptions(pct, '\\%', [0.5, 1.5, 2, 0.75], 1);
      out.push(buildMcq({
        id: `${cid}-dip-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `The observed dipole moment of ${c.mol} is $${c.muObs}\\text{ D}$ while its theoretical dipole moment for $100\\%$ ionic character is $${c.muCalc}\\text{ D}$. Calculate its percentage ionic character.`,
        correct: opts.correct, distractors: opts.distractors, solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-dip-num-${idx - 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `The observed dipole moment of ${c.mol} is $${c.muObs}\\text{ D}$, and the calculated value assuming complete ionic charge separation ($\\pm e$) is $${c.muCalc}\\text{ D}$. Find the percentage ionic character.`,
        answer: pct, solution: sol
      }));
    }
  });
  const benzCases = [
    { mu: 1.5, iso: 'meta-dichlorobenzene ($\\theta = 120^\\circ$)', cosT: -0.5, deg: 120 },
    { mu: 1.6, iso: 'para-dichlorobenzene ($\\theta = 180^\\circ$)', cosT: -1, deg: 180 },
    { mu: 2.0, iso: 'ortho-dichlorobenzene ($\\theta = 60^\\circ$)', cosT: 0.5, deg: 60 },
    { mu: 1.5, iso: 'ortho-dibromobenzene ($\\theta = 60^\\circ$)', cosT: 0.5, deg: 60 }
  ];
  benzCases.forEach((b, idx) => {
    const tag = nextTag();
    const res = Number(fmt(Math.sqrt(Math.max(0, 2 * b.mu * b.mu * (1 + b.cosT))), 2));
    const sol = `For two equal bond dipoles $\\mu = ${b.mu}\\text{ D}$ inclined at $\\theta = ${b.deg}^\\circ$, $\\mu_{\\text{net}} = \\sqrt{\\mu^2 + \\mu^2 + 2\\mu^2\\cos ${b.deg}^\\circ} = ${fmt(res, 2)}\\text{ D}$.`;
    if (idx < 2) {
      const opts = numericOptions(res, 'D', [1.73, 0.5, 2, 1.41], 2);
      out.push(buildMcq({
        id: `${cid}-dip-${idx + 3}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `If the dipole moment of chlorobenzene is $${b.mu}\\text{ D}$, estimate the dipole moment of ${b.iso}.`,
        correct: opts.correct, distractors: opts.distractors, solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-dip-num-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `If the monosubstituted benzene has a dipole moment of $${b.mu}\\text{ D}$, compute the theoretical dipole moment (in $\\text{D}$) of ${b.iso}. (Round to 2 decimal places)`,
        answer: res, solution: sol
      }));
    }
  });

  // 6. Generator 5: Sigma/Pi Bond Counts & Hybridization in Real Molecules (8 MCQ + 2 Num = 10)
  const spList = [
    { name: 'tetracyanoethylene, $\\text{C}_2(\\text{CN})_4$', sig: 9, pi: 9, note: '1 C=C + 4 C-C + 4 C$\\equiv$N gives $9\\sigma$ and $1 + 4(2) = 9\\pi$ bonds' },
    { name: 'benzene, $\\text{C}_6\\text{H}_6$', sig: 12, pi: 3, note: '6 C-C + 6 C-H gives $12\\sigma$ and $3\\pi$ bonds' },
    { name: 'carbon suboxide, $\\text{C}_3\\text{O}_2$ ($\\text{O=C=C=C=O}$)', sig: 4, pi: 4, note: '4 collinear $\\sigma$-bonds and 4 $\\pi$-bonds (all carbons $sp$-hybridized)' },
    { name: 'naphthalene, $\\text{C}_{10}\\text{H}_8$', sig: 19, pi: 5, note: '11 C-C + 8 C-H gives $19\\sigma$ and $5\\pi$ bonds' },
    { name: 'calcium carbide, $\\text{CaC}_2$ (in the $\\text{C}_2^{2-}$ anion)', sig: 1, pi: 2, note: '$[\\text{C}\\equiv\\text{C}]^{2-}$ contains $1\\sigma$ and $2\\pi$ bonds' },
    { name: 'pent-1-en-4-yne ($\\text{CH}_2=\\text{CH}-\\text{CH}_2-\\text{C}\\equiv\\text{CH}$)', sig: 10, pi: 3, note: '4 C-C + 6 C-H $= 10\\sigma$, and $1$ double + $1$ triple $= 3\\pi$ bonds' },
    { name: 'phosphorus pentoxide dimer, $\\text{P}_4\\text{O}_{10}$', sig: 16, pi: 4, note: '6 bridging $\\text{P-O-P}$ ($12\\sigma$) + 4 terminal $\\text{P=O}$ ($4\\sigma + 4\\pi$) gives $16\\sigma$ and $4\\pi$ bonds' },
    { name: 'cyclotrimetaphosphoric acid, $(\\text{HPO}_3)_3$', sig: 15, pi: 3, note: '3 bridging $\\text{P-O-P}$ ($6\\sigma$) + 3 $\\text{P-O-H}$ ($6\\sigma$) + 3 $\\text{P=O}$ ($3\\sigma + 3\\pi$) gives $15\\sigma$ and $3\\pi$ bonds' },
    { name: 'buta-1,3-diyne ($\\text{HC}\\equiv\\text{C}-\\text{C}\\equiv\\text{CH}$)', sig: 5, pi: 4, note: '3 C-C + 2 C-H $= 5\\sigma$ and two triple bonds $= 4\\pi$ bonds' },
    { name: 'cyanogen ($\\text{N}\\equiv\\text{C}-\\text{C}\\equiv\\text{N}$)', sig: 3, pi: 4, note: '1 C-C + 2 C-N $= 3\\sigma$ and two triple bonds $= 4\\pi$ bonds' }
  ];
  spList.slice(0, 8).forEach((m, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-sigpi-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `The numbers of $\\sigma$-bonds and $\\pi$-bonds present in ${m.name} are respectively:`,
      correct: `$${m.sig}$ and $${m.pi}$`,
      distractors: [
        `$${m.sig + 2}$ and $${m.pi}$`,
        `$${m.sig}$ and $${m.pi + 2}$`,
        m.sig === m.pi ? `$${m.sig + 1}$ and $${m.pi - 1}$` : `$${m.pi}$ and $${m.sig}$`
      ],
      solution: `${m.note}. Thus there are $${m.sig}\\,\\sigma$-bonds and $${m.pi}\\,\\pi$-bonds.`
    }));
  });
  spList.slice(8, 10).forEach((m, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-sigpi-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Find the total number of ($\\sigma + \\pi$) covalent bonds present in ${m.name}.`,
      answer: m.sig + m.pi,
      solution: `${m.note}. Total covalent bonds $= ${m.sig} + ${m.pi} = ${m.sig + m.pi}$.`
    }));
  });

  return out;
}

// ============================================================================
// CHAPTER 3: chem-pblock — p-Block Elements (Trends & Key Properties)
// ============================================================================
function buildPblock() {
  const out = [];
  const cid = 'chem-pblock';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT & Statement I/II MCQs (36)
  const hc = [
    // Group 13
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'The correct order of Lewis acidic strength of boron trihalides is:',
      ok: '$\\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3 > \\text{BF}_3$',
      d: [
        '$\\text{BF}_3 > \\text{BCl}_3 > \\text{BBr}_3 > \\text{BI}_3$',
        '$\\text{BCl}_3 > \\text{BF}_3 > \\text{BBr}_3 > \\text{BI}_3$',
        '$\\text{BF}_3 > \\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3$'
      ],
      sol: 'In $\\text{BF}_3$, strong $2p\\pi\\text{-}2p\\pi$ back-bonding from filled $2p$ orbitals of $\\text{F}$ into the vacant $2p$ orbital of $\\text{B}$ reduces its electron deficiency most effectively. Back-bonding weakens down to $\\text{I}$ ($5p\\text{-}2p$ mismatch), so Lewis acidity follows $\\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3 > \\text{BF}_3$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'In Group 13, the stability of the $+1$ oxidation state follows the order $\\text{Al} < \\text{Ga} < \\text{In} < \\text{Tl}$. Consequently, $\\text{TlCl}_3$ acts as a strong:',
      ok: 'Oxidizing agent, because $\\text{Tl}^+$ is much more stable than $\\text{Tl}^{3+}$ due to the inert pair effect',
      d: [
        'Reducing agent, because $\\text{Tl}^{3+}$ is more stable than $\\text{Tl}^+$',
        'Lewis base, because $\\text{Tl}$ has a lone pair in $\\text{TlCl}_3$',
        'Dehydrating agent due to strong $\\text{Tl-O}$ bonding'
      ],
      sol: 'Because of poor shielding by $4f^{14} 5d^{10}$ electrons, the $6s^2$ electrons of $\\text{Tl}$ remain reluctant to participate in bonding (inert pair effect). Thus $\\text{Tl}^{3+}$ readily reduces to $\\text{Tl}^+$, making $\\text{TlCl}_3$ a strong oxidizing agent.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'The compound $\\text{TlI}_3$ is isomorphous with $\\text{CsI}_3$ and actually exists as:',
      ok: '$\\text{Tl}^+(\\text{I}_3^-)$, where thallium is in the $+1$ oxidation state',
      d: [
        '$\\text{Tl}^{3+}(\\text{I}^-)_3$, where thallium is in the $+3$ oxidation state',
        'A covalent trigonal planar molecule with $\\text{Tl}$ in $+3$ state',
        'A dimeric $\\text{Tl}_2\\text{I}_6$ bridged molecule'
      ],
      sol: 'Due to the inert pair effect, $\\text{Tl}^{3+}$ oxidizes $\\text{I}^-$ to $\\text{I}_2$ (forming linear $\\text{I}_3^-$), so solid $\\text{TlI}_3$ contains $\\text{Tl}^+$ and $\\text{I}_3^-$ ions.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Which statement is INCORRECT regarding diborane ($\\text{B}_2\\text{H}_6$)?',
      ok: 'All six hydrogen atoms and two boron atoms lie in the same plane',
      d: [
        'Each boron atom is $sp^3$-hybridized',
        'It has four terminal $2c\\text{-}2e$ $\\text{B-H}$ bonds and two bridging $3c\\text{-}2e$ $\\text{B-H-B}$ banana bonds',
        'The two bridging $\\text{B-H}$ bonds are longer than the four terminal $\\text{B-H}$ bonds'
      ],
      sol: 'In $\\text{B}_2\\text{H}_6$, the two $\\text{B}$ atoms and four terminal $\\text{H}$ atoms lie in one plane, while the two bridging $\\text{H}$ atoms lie above and below this plane.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Orthoboric acid ($\\text{H}_3\\text{BO}_3$) acts as a:',
      ok: 'Weak monobasic Lewis acid by accepting an $\\text{OH}^-$ ion from water',
      d: [
        'Strong tribasic Brønsted acid releasing three $\\text{H}^+$ ions',
        'Dibasic Brønsted acid',
        'Strong amphoteric hydroxide'
      ],
      sol: '$\\text{B(OH)}_3 + 2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+$. It does not donate its own proton; rather, boron accepts an $\\text{OH}^-$ lone pair, making it a weak monobasic Lewis acid.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Easy',
      q: 'Why does aluminium become passive when dipped in concentrated $\\text{HNO}_3$?',
      ok: 'A thin, impervious protective oxide film of $\\text{Al}_2\\text{O}_3$ forms on its surface',
      d: [
        'Aluminium does not react with any acid',
        'Concentrated $\\text{HNO}_3$ forms an insoluble $\\text{Al(NO}_3)_3$ crust',
        'Aluminium forms an inert nitride coating $\\text{AlN}$'
      ],
      sol: 'Concentrated $\\text{HNO}_3$ oxidizes the surface of $\\text{Al}$ to a dense, non-porous protective layer of $\\text{Al}_2\\text{O}_3$ that stops further attack.'
    },
    // Group 14
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Easy',
      q: 'The correct order of catenation tendency among Group 14 elements is:',
      ok: '$\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn}$',
      d: [
        '$\\text{Si} > \\text{C} > \\text{Ge} > \\text{Sn}$',
        '$\\text{C} > \\text{Ge} > \\text{Si} > \\text{Sn}$',
        '$\\text{Pb} > \\text{Sn} > \\text{Ge} > \\text{Si} > \\text{C}$'
      ],
      sol: 'Because $\\text{C-C}$ single bond enthalpy ($348\\text{ kJ mol}^{-1}$) is exceptionally high compared to $\\text{Si-Si}$ ($297$) and $\\text{Ge-Ge}$ ($260$), catenation follows $\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn}$ (Pb does not show catenation).'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> $\\text{SiCl}_4$ undergoes rapid hydrolysis in water, whereas $\\text{CCl}_4$ does not hydrolyze under ordinary conditions.<br><b>Statement II:</b> Silicon has vacant $3d$ orbitals to accept a lone pair from $\\text{H}_2\\text{O}$, whereas carbon lacks vacant $d$-orbitals.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: '$\\text{SiCl}_4$ expands its coordination number via vacant $3d$ orbitals to coordinate $\\text{H}_2\\text{O}$, yielding $\\text{Si(OH)}_4 + 4\\text{HCl}$. Carbon in $\\text{CCl}_4$ has no $2d$ orbitals and is sterically shielded, so it resists hydrolysis.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Among Group 14 halides, $\\text{PbI}_4$ does not exist because:',
      ok: '$\\text{Pb}^{4+}$ is a strong oxidizing agent that oxidizes $\\text{I}^-$ to $\\text{I}_2$, and the $\\text{Pb-I}$ bond formed initially does not release enough energy to unpair $6s^2$ electrons',
      d: [
        'Lead cannot form any compound with iodine',
        '$\\text{I}^-$ is too small to fit around $\\text{Pb}^{4+}$',
        '$\\text{Pb}^{4+}$ is more stable than $\\text{Pb}^{2+}$'
      ],
      sol: 'Due to the inert pair effect, $\\text{Pb}^{2+}$ is far more stable than $\\text{Pb}^{4+}$; $\\text{Pb}^{4+}$ readily oxidizes $\\text{I}^-$ to $\\text{I}_2$, forming stable $\\text{PbI}_2$ instead of $\\text{PbI}_4$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'In buckminsterfullerene ($\\text{C}_{60}$), the numbers of six-membered and five-membered carbon rings are respectively:',
      ok: '$20$ six-membered and $12$ five-membered rings',
      d: [
        '$12$ six-membered and $20$ five-membered rings',
        '$24$ six-membered and $12$ five-membered rings',
        '$20$ six-membered and $10$ five-membered rings'
      ],
      sol: 'A $\\text{C}_{60}$ soccer-ball cage contains $20$ hexagons and $12$ pentagons (each carbon is $sp^2$-hybridized, with pentagons fused only to hexagons).'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Why is $\\text{CO}_2$ a discrete linear gas at room temperature whereas $\\text{SiO}_2$ is a high-melting 3D covalent network solid?',
      ok: 'Carbon forms strong $2p\\pi\\text{-}2p\\pi$ double bonds with oxygen, whereas silicon prefers four $\\text{Si-O}$ single bonds in a 3D tetrahedral lattice due to poor $3p\\pi\\text{-}2p\\pi$ overlap',
      d: [
        'Silicon is more electronegative than carbon',
        '$\\text{CO}_2$ forms ionic crystals only below $0\\text{ K}$',
        '$\\text{SiO}_2$ contains strong $\\text{Si=O}$ double bonds'
      ],
      sol: 'Effective $2p\\pi\\text{-}2p\\pi$ overlap stabilizes monomeric $\\text{O=C=O}$. Larger $3p$ orbitals of $\\text{Si}$ overlap poorly with $2p$ of $\\text{O}$, so each $\\text{Si}$ bonds tetrahedrally to four $\\text{O}$ atoms in $\\text{SiO}_2$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Which of the following is the thermodynamically most stable allotrope of carbon under standard conditions?',
      ok: 'Graphite',
      d: ['Diamond', 'Fullerene ($\\text{C}_{60}$)', 'Amorphous charcoal'],
      sol: 'Graphite has $\\Delta_f H^\\circ = 0\\text{ kJ mol}^{-1}$ (standard reference state), whereas diamond has $\\Delta_f H^\\circ = +1.90\\text{ kJ mol}^{-1}$ and fullerene $+38.1\\text{ kJ mol}^{-1}$.'
    },
    // Group 15
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'The correct order of boiling points of Group 15 hydrides is:',
      ok: '$\\text{PH}_3 < \\text{AsH}_3 < \\text{NH}_3 < \\text{SbH}_3 < \\text{BiH}_3$',
      d: [
        '$\\text{NH}_3 < \\text{PH}_3 < \\text{AsH}_3 < \\text{SbH}_3 < \\text{BiH}_3$',
        '$\\text{PH}_3 < \\text{AsH}_3 < \\text{SbH}_3 < \\text{BiH}_3 < \\text{NH}_3$',
        '$\\text{BiH}_3 < \\text{SbH}_3 < \\text{AsH}_3 < \\text{PH}_3 < \\text{NH}_3$'
      ],
      sol: 'NCERT boiling points (K): $\\text{PH}_3(185.5) < \\text{AsH}_3(210.6) < \\text{NH}_3(238.5) < \\text{SbH}_3(254.6) < \\text{BiH}_3(290)$. Intermolecular H-bonding raises $\\text{NH}_3$ above $\\text{PH}_3$ and $\\text{AsH}_3$, while high van der Waals dispersion forces place $\\text{SbH}_3$ and $\\text{BiH}_3$ above $\\text{NH}_3$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'The correct order of basic strength and $\\text{H-E-H}$ bond angle among Group 15 hydrides is:',
      ok: '$\\text{NH}_3 > \\text{PH}_3 > \\text{AsH}_3 > \\text{SbH}_3 > \\text{BiH}_3$',
      d: [
        '$\\text{BiH}_3 > \\text{SbH}_3 > \\text{AsH}_3 > \\text{PH}_3 > \\text{NH}_3$',
        '$\\text{PH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{SbH}_3 > \\text{BiH}_3$',
        '$\\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3 > \\text{SbH}_3 > \\text{BiH}_3$'
      ],
      sol: 'Down Group 15, central atom size increases, lone-pair electron density becomes more diffuse (decreasing basicity), and Drago\'s rule/lower electronegativity reduces bond angles from $107.8^\\circ$ ($\\text{NH}_3$) to $91.3^\\circ$ ($\\text{SbH}_3$).'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'The correct order of reducing character and thermal stability among Group 15 hydrides is:',
      ok: 'Reducing character increases $\\text{NH}_3 < \\text{PH}_3 < \\text{AsH}_3 < \\text{SbH}_3 < \\text{BiH}_3$, while thermal stability decreases in the same order',
      d: [
        'Both reducing character and thermal stability increase from $\\text{NH}_3$ to $\\text{BiH}_3$',
        'Both reducing character and thermal stability decrease from $\\text{NH}_3$ to $\\text{BiH}_3$',
        'Thermal stability increases while reducing character decreases from $\\text{NH}_3$ to $\\text{BiH}_3$'
      ],
      sol: 'As the $\\text{E-H}$ bond length increases down Group 15, $\\text{E-H}$ bond dissociation enthalpy decreases. Thus hydrides break more easily to liberate $\\text{H}_2$, lowering thermal stability and increasing reducing power.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Which is the ONLY well-characterized pentahalide of bismuth?',
      ok: '$\\text{BiF}_5$',
      d: ['$\\text{BiCl}_5$', '$\\text{BiBr}_5$', '$\\text{BiI}_5$'],
      sol: 'Due to the strong inert pair effect in $\\text{Bi}$, only the most electronegative and smallest halogen, fluorine, can stabilize $+5$ oxidation state in $\\text{BiF}_5$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Why is white phosphorus ($\\text{P}_4$) far more reactive than red phosphorus?',
      ok: 'White phosphorus consists of discrete tetrahedral $\\text{P}_4$ molecules with severe $60^\\circ$ bond-angle strain',
      d: [
        'White phosphorus is an ionic solid',
        'Red phosphorus has a smaller $\\text{P-P-P}$ angle than white phosphorus',
        'White phosphorus contains $\\text{P=P}$ double bonds'
      ],
      sol: 'White $\\text{P}_4$ has four $\\text{P}$ atoms at corners of a tetrahedron with $60^\\circ$ $\\text{P-P-P}$ angles (high angle strain), making it pyrophoric and soluble in $\\text{CS}_2$. Red $\\text{P}$ is polymeric and far less strained.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Dinitrogen ($\\text{N}_2$) is remarkably inert at room temperature primarily because of:',
      ok: 'The very high bond dissociation enthalpy ($941.4\\text{ kJ mol}^{-1}$) of its $\\text{N}\\equiv\\text{N}$ triple bond',
      d: [
        'Its high dipole moment',
        'Presence of vacant $2d$ orbitals on nitrogen',
        'Low ionization enthalpy of nitrogen'
      ],
      sol: 'Strong $2p\\pi\\text{-}2p\\pi$ overlap gives $\\text{N}\\equiv\\text{N}$ one of the highest bond dissociation enthalpies ($941.4\\text{ kJ mol}^{-1}$) of any diatomic molecule.'
    },
    // Group 16
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Easy',
      q: 'The correct order of boiling points of Group 16 hydrides is:',
      ok: '$\\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te} < \\text{H}_2\\text{O}$',
      d: [
        '$\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$',
        '$\\text{H}_2\\text{S} < \\text{H}_2\\text{O} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$',
        '$\\text{H}_2\\text{Te} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{S} < \\text{H}_2\\text{O}$'
      ],
      sol: 'Extensive intermolecular H-bonding gives $\\text{H}_2\\text{O}$ ($373\\text{ K}$) the highest boiling point. For the remaining hydrides, boiling point increases with molar mass (dispersion forces): $\\text{H}_2\\text{S}(213\\text{ K}) < \\text{H}_2\\text{Se}(232\\text{ K}) < \\text{H}_2\\text{Te}(269\\text{ K})$.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'The correct order of acidic strength of Group 16 hydrides in aqueous solution is:',
      ok: '$\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$',
      d: [
        '$\\text{H}_2\\text{Te} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{S} < \\text{H}_2\\text{O}$',
        '$\\text{H}_2\\text{O} < \\text{H}_2\\text{Te} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{S}$',
        '$\\text{H}_2\\text{S} < \\text{H}_2\\text{O} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$'
      ],
      sol: 'Down Group 16, $\\text{E-H}$ bond dissociation enthalpy decreases sharply as atomic size increases, facilitating proton release. Thus acidity increases $\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> $\\text{SF}_6$ is exceptionally inert towards hydrolysis by water, whereas $\\text{SF}_4$ hydrolyzes readily.<br><b>Statement II:</b> In $\\text{SF}_6$, the central sulphur atom is sterically protected by six fluorine atoms arranged octahedrally.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: 'Although $\\text{SF}_6$ hydrolysis is thermodynamically favorable, six $\\text{F}$ atoms tightly shield $\\text{S}$ against nucleophilic attack by $\\text{H}_2\\text{O}$ (kinetic inertness). $\\text{SF}_4$ (see-saw) is exposed and hydrolyzes vigorously to $\\text{SO}_2 + 4\\text{HF}$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'The bleaching action of moist $\\text{SO}_2$ is temporary, whereas that of $\\text{Cl}_2$ is permanent because:',
      ok: '$\\text{SO}_2$ bleaches by reduction (reversible by atmospheric $\\text{O}_2$), whereas $\\text{Cl}_2$ bleaches by oxidation',
      d: [
        '$\\text{SO}_2$ bleaches by oxidation while $\\text{Cl}_2$ bleaches by reduction',
        '$\\text{SO}_2$ does not react with water',
        '$\\text{Cl}_2$ forms an unstable adduct with dyes'
      ],
      sol: '$\\text{SO}_2 + 2\\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4 + 2[\\text{H}]$ (reduction; atmospheric $\\text{O}_2$ re-oxidizes the dye). $\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HCl} + [\\text{O}]$ (permanent oxidation).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'At elevated temperatures ($\\sim 1000\\text{ K}$), vapour-phase sulphur exists predominantly as $\\text{S}_2$, which is:',
      ok: 'Paramagnetic with two unpaired electrons, analogous to $\\text{O}_2$',
      d: [
        'Diamagnetic with a single $\\text{S-S}$ bond',
        'A crown-shaped octameric ring',
        'Diamagnetic with a triple bond'
      ],
      sol: 'At $\\sim 1000\\text{ K}$, $\\text{S}_2$ has the same valence MO configuration as $\\text{O}_2$ with two unpaired electrons in degenerate $\\pi^* 3p$ orbitals, making it paramagnetic.'
    },
    // Group 17
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'The correct decreasing order of bond dissociation enthalpy ($\\Delta_{\\text{diss}}H$) of halogens is:',
      ok: '$\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2$',
      d: [
        '$\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$',
        '$\\text{Cl}_2 > \\text{F}_2 > \\text{Br}_2 > \\text{I}_2$',
        '$\\text{I}_2 > \\text{Br}_2 > \\text{Cl}_2 > \\text{F}_2$'
      ],
      sol: 'NCERT BDE values ($\\text{kJ mol}^{-1}$): $\\text{Cl}_2(242.6) > \\text{Br}_2(192.8) > \\text{F}_2(158.8) > \\text{I}_2(151.1)$. Strong lone-pair–lone-pair repulsion across the very short $\\text{F-F}$ bond weakens $\\text{F}_2$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'The correct order of boiling points of hydrogen halides ($\\text{HX}$) is:',
      ok: '$\\text{HCl} < \\text{HBr} < \\text{HI} < \\text{HF}$',
      d: [
        '$\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$',
        '$\\text{HI} < \\text{HBr} < \\text{HCl} < \\text{HF}$',
        '$\\text{HCl} < \\text{HF} < \\text{HBr} < \\text{HI}$'
      ],
      sol: 'Strong intermolecular H-bonding gives $\\text{HF}$ ($293\\text{ K}$) the highest BP, while increasing molar mass governs $\\text{HCl}(189\\text{ K}) < \\text{HBr}(206\\text{ K}) < \\text{HI}(238\\text{ K})$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'The correct order of acidic strength of hydrogen halides in aqueous solution is:',
      ok: '$\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$',
      d: [
        '$\\text{HI} < \\text{HBr} < \\text{HCl} < \\text{HF}$',
        '$\\text{HF} < \\text{HI} < \\text{HBr} < \\text{HCl}$',
        '$\\text{HCl} < \\text{HF} < \\text{HBr} < \\text{HI}$'
      ],
      sol: 'The $\\text{H-X}$ bond dissociation enthalpy decreases from $\\text{HF}$ ($574\\text{ kJ mol}^{-1}$) to $\\text{HI}$ ($299\\text{ kJ mol}^{-1}$), making $\\text{HI}$ the strongest acid and $\\text{HF}$ a weak acid in water.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'When $\\text{Cl}_2$ reacts with (i) cold dilute $\\text{NaOH}$ and (ii) hot concentrated $\\text{NaOH}$, the chlorine-containing oxoanions formed are respectively:',
      ok: '$\\text{OCl}^-$ and $\\text{ClO}_3^-$',
      d: [
        '$\\text{ClO}_3^-$ and $\\text{OCl}^-$',
        '$\\text{ClO}_2^-$ and $\\text{ClO}_4^-$',
        '$\\text{OCl}^-$ and $\\text{ClO}_4^-$'
      ],
      sol: 'Cold dil. $\\text{NaOH}$: $2\\text{NaOH} + \\text{Cl}_2 \\rightarrow \\text{NaCl} + \\text{NaOCl} + \\text{H}_2\\text{O}$. Hot conc. $\\text{NaOH}$: $6\\text{NaOH} + 3\\text{Cl}_2 \\rightarrow 5\\text{NaCl} + \\text{NaClO}_3 + 3\\text{H}_2\\text{O}$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Fluorine is the strongest oxidizing agent among halogens in aqueous solution primarily because of:',
      ok: 'Its low $\\text{F-F}$ bond dissociation enthalpy and very high hydration enthalpy of $\\text{F}^-$ ion',
      d: [
        'Having the most negative electron gain enthalpy among all halogens',
        'Having the highest bond dissociation enthalpy',
        'Its ability to show $+7$ oxidation state'
      ],
      sol: 'Although $\\text{Cl}$ has a more negative $\\Delta_{eg}H$ than $\\text{F}$, $\\text{F}_2$ has a much lower BDE ($158.8\\text{ kJ mol}^{-1}$) and $\\text{F}^-$ has a far more exothermic hydration enthalpy ($-515\\text{ kJ mol}^{-1}$), giving $E^\\circ(\\text{F}_2/\\text{F}^-) = +2.87\\text{ V}$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Why are interhalogen compounds ($\\text{XX}\'$) generally more reactive than parent halogens ($\\text{X}_2$), EXCEPT $\\text{F}_2$?',
      ok: 'The heteronuclear $\\text{X-X}\'$ bond is polar and weaker than homonuclear $\\text{X-X}$ bonds (except the very weak $\\text{F-F}$ bond)',
      d: [
        'Interhalogens are purely ionic solids',
        'Interhalogens always contain fluorine',
        'The $\\text{X-X}\'$ bond is stronger than the $\\text{F-F}$ and $\\text{Cl-Cl}$ bonds'
      ],
      sol: 'Due to electronegativity difference and bond polarity, the $\\text{X-X}\'$ bond in interhalogens is weaker than $\\text{Cl-Cl}$, $\\text{Br-Br}$, and $\\text{I-I}$, making them more reactive (though $\\text{F}_2$ remains the most reactive of all).'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'When $\\text{F}_2$ reacts with water, the primary gaseous product evolved is:',
      ok: '$\\text{O}_2$ (along with traces of $\\text{O}_3$), because $\\text{F}_2$ oxidizes water',
      d: [
        '$\\text{HOF}$ and $\\text{HF}$ exclusively',
        '$\\text{H}_2$ gas and $\\text{OF}_2$',
        '$\\text{H}_2\\text{O}_2$ exclusively'
      ],
      sol: '$2\\text{F}_2(g) + 2\\text{H}_2\\text{O}(l) \\rightarrow 4\\text{H}^+(aq) + 4\\text{F}^-(aq) + \\text{O}_2(g)$. Unlike $\\text{Cl}_2$ and $\\text{Br}_2$ (which disproportionate in water to $\\text{HX} + \\text{HOX}$), $\\text{F}_2$ oxidizes water to $\\text{O}_2$.'
    },
    // Group 18
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'Neil Bartlett synthesized the first noble gas compound $\\text{Xe}^+[\\text{PtF}_6]^-$ after noting that:',
      ok: 'The first ionization enthalpy of $\\text{Xe}$ ($1170\\text{ kJ mol}^{-1}$) is nearly identical to that of molecular $\\text{O}_2$ ($1175\\text{ kJ mol}^{-1}$)',
      d: [
        '$\\text{Xe}$ has a lower boiling point than $\\text{O}_2$',
        '$\\text{Xe}$ and $\\text{Pt}$ have the same atomic radius',
        '$\\text{Xe}$ has a negative electron gain enthalpy'
      ],
      sol: 'Bartlett first prepared red $\\text{O}_2^+[\\text{PtF}_6]^-$. Realizing $\\text{IE}_1(\\text{Xe}) = 1170 \\approx \\text{IE}_1(\\text{O}_2) = 1175\\text{ kJ mol}^{-1}$, he reacted $\\text{Xe}$ with $\\text{PtF}_6$ to obtain the first xenon compound.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Complete hydrolysis of $\\text{XeF}_6$ with excess water yields:',
      ok: '$\\text{XeO}_3 + 6\\text{HF}$',
      d: [
        '$\\text{Xe} + \\text{O}_2 + \\text{HF}$',
        '$\\text{XeOF}_4 + 2\\text{HF}$',
        '$\\text{XeO}_2\\text{F}_2 + 4\\text{HF}$'
      ],
      sol: 'Complete hydrolysis: $\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\rightarrow \\text{XeO}_3 + 6\\text{HF}$ (non-redox; $\\text{Xe}$ remains in $+6$). Partial hydrolysis yields $\\text{XeOF}_4$ ($1\\text{ H}_2\\text{O}$) and $\\text{XeO}_2\\text{F}_2$ ($2\\text{ H}_2\\text{O}$).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Hydrolysis of $\\text{XeF}_4$ with water is a disproportionation reaction that yields:',
      ok: '$\\text{Xe}, \\text{XeO}_3, \\text{HF},$ and $\\text{O}_2$',
      d: [
        '$\\text{XeO}_2$ and $\\text{HF}$ only',
        '$\\text{XeOF}_4$ and $\\text{HF}$ only',
        '$\\text{Xe}, \\text{HF},$ and $\\text{O}_2$ only'
      ],
      sol: '$6\\text{XeF}_4 + 12\\text{H}_2\\text{O} \\rightarrow 4\\text{Xe} + 2\\text{XeO}_3 + 24\\text{HF} + 3\\text{O}_2$. Here $\\text{Xe}(+4)$ disproportionates into $\\text{Xe}(0)$ and $\\text{XeO}_3(+6)$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'Which noble gas is used as a diluent for oxygen in modern deep-sea diving apparatus because of its very low solubility in blood?',
      ok: '$\\text{He}$',
      d: ['$\\text{Ne}$', '$\\text{Ar}$', '$\\text{Kr}$'],
      sol: 'Helium has exceptionally low solubility in blood even under high pressure, preventing decompression sickness ("the bends").'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Easy',
      q: 'Why do the boiling points of noble gases increase steadily from $\\text{He}$ ($4.2\\text{ K}$) to $\\text{Rn}$ ($211\\text{ K}$)?',
      ok: 'Increasing atomic size and electron count increase polarizability and London dispersion forces',
      d: [
        'Increasing permanent dipole-dipole interactions',
        'Formation of covalent dimers down the group',
        'Decreasing ionization enthalpy increases metallic bonding'
      ],
      sol: 'Monoatomic noble gases interact solely through weak London dispersion forces, whose magnitude increases directly with polarizability (atomic size/molar mass) down Group 18.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Moderate',
      q: 'When $\\text{XeF}_2$ reacts with $\\text{PF}_5$, it acts as a fluoride ion donor to form:',
      ok: '$[\\text{XeF}]^+[\\text{PF}_6]^-$',
      d: [
        '$[\\text{XeF}_3]^-[\\text{PF}_4]^+$',
        '$\\text{Xe} + \\text{PF}_7$',
        '$[\\text{Xe}]^{2+}[\\text{PF}_6]_2^-$'
      ],
      sol: '$\\text{XeF}_2$ donates $\\text{F}^-$ to strong Lewis acids like $\\text{PF}_5, \\text{SbF}_5$: $\\text{XeF}_2 + \\text{PF}_5 \\rightarrow [\\text{XeF}]^+[\\text{PF}_6]^-$. By contrast, $\\text{XeF}_6$ acts as an $\\text{F}^-$ acceptor with alkali fluorides ($\\text{MF}$) to give $\\text{M}^+[\\text{XeF}_7]^-$.'
    }
  ];
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: Oxoacids of Phosphorus Master Table (12 MCQ + 6 Num = 18)
  const pOxo = [
    { f: '$\\text{H}_3\\text{PO}_2$', name: 'Hypophosphorous (phosphinic) acid', os: 1, bas: 1, ph: 2, poh: 1, po: 1, bridge: 'None' },
    { f: '$\\text{H}_3\\text{PO}_3$', name: 'Orthophosphorous (phosphonic) acid', os: 3, bas: 2, ph: 1, poh: 2, po: 1, bridge: 'None' },
    { f: '$\\text{H}_3\\text{PO}_4$', name: 'Orthophosphoric acid', os: 5, bas: 3, ph: 0, poh: 3, po: 1, bridge: 'None' },
    { f: '$\\text{H}_4\\text{P}_2\\text{O}_5$', name: 'Pyrophosphorous acid', os: 3, bas: 2, ph: 2, poh: 2, po: 2, bridge: '1 $\\text{P-O-P}$' },
    { f: '$\\text{H}_4\\text{P}_2\\text{O}_6$', name: 'Hypophosphoric acid', os: 4, bas: 4, ph: 0, poh: 4, po: 2, bridge: '1 $\\text{P-P}$' },
    { f: '$\\text{H}_4\\text{P}_2\\text{O}_7$', name: 'Pyrophosphoric acid', os: 5, bas: 4, ph: 0, poh: 4, po: 2, bridge: '1 $\\text{P-O-P}$' },
    { f: '$(\\text{HPO}_3)_3$', name: 'Cyclotrimetaphosphoric acid', os: 5, bas: 3, ph: 0, poh: 3, po: 3, bridge: '3 $\\text{P-O-P}$' }
  ];
  // 7 MCQs on basicity & P-H / P-OH bonds
  pOxo.forEach((a, idx) => {
    const tag = nextTag();
    const ok = `Basicity $= ${a.bas}$, $\\text{P-H}$ bonds $= ${a.ph}$, $\\text{P=O}$ bonds $= ${a.po}$`;
    out.push(buildMcq({
      id: `${cid}-poxo-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `For ${a.name}, ${a.f}, the basicity (proticity), number of $\\text{P-H}$ bonds, and number of $\\text{P=O}$ bonds are respectively:`,
      correct: ok,
      distractors: [
        `Basicity $= ${a.bas === 3 ? 2 : 3}$, $\\text{P-H}$ bonds $= ${a.ph === 0 ? 1 : 0}$, $\\text{P=O}$ bonds $= ${a.po}$`,
        `Basicity $= ${a.bas + 1}$, $\\text{P-H}$ bonds $= ${a.ph}$, $\\text{P=O}$ bonds $= ${a.po + 1}$`,
        `Basicity $= ${a.bas}$, $\\text{P-H}$ bonds $= ${a.ph + 1}$, $\\text{P=O}$ bonds $= ${a.po === 1 ? 2 : 1}$`
      ],
      solution: `${a.name} (${a.f}, $\\text{P}$ in $+${a.os}$ state) has $${a.poh}$ ionizable $\\text{P-OH}$ groups (basicity $= ${a.bas}$), $${a.ph}$ direct $\\text{P-H}$ bond(s), $${a.po}$ $\\text{P=O}$ bond(s), and linkage: ${a.bridge}.`
    }));
  });
  // 5 more conceptual MCQs on P-oxoacids
  const pOxoExtra = [
    {
      q: 'Which oxoacid of phosphorus contains a direct $\\text{P-P}$ single bond?',
      ok: '$\\text{H}_4\\text{P}_2\\text{O}_6$ (hypophosphoric acid)',
      d: ['$\\text{H}_4\\text{P}_2\\text{O}_7$ (pyrophosphoric acid)', '$\\text{H}_4\\text{P}_2\\text{O}_5$ (pyrophosphorous acid)', '$(\\text{HPO}_3)_3$ (cyclotrimetaphosphoric acid)'],
      sol: 'In $\\text{H}_4\\text{P}_2\\text{O}_6$ ($\\text{P}$ in $+4$), the two phosphorus atoms are directly linked by a $\\text{P-P}$ bond, whereas $\\text{H}_4\\text{P}_2\\text{O}_5$, $\\text{H}_4\\text{P}_2\\text{O}_7$, and $(\\text{HPO}_3)_3$ contain $\\text{P-O-P}$ bridges.'
    },
    {
      q: 'Why is $\\text{H}_3\\text{PO}_2$ a stronger reducing agent than $\\text{H}_3\\text{PO}_3$, whereas $\\text{H}_3\\text{PO}_4$ is non-reducing?',
      ok: 'Reducing power correlates with the number of direct $\\text{P-H}$ bonds ($2$ in $\\text{H}_3\\text{PO}_2$, $1$ in $\\text{H}_3\\text{PO}_3$, $0$ in $\\text{H}_3\\text{PO}_4$)',
      d: [
        '$\\text{H}_3\\text{PO}_2$ has three ionizable $\\text{P-OH}$ bonds',
        '$\\text{H}_3\\text{PO}_4$ has phosphorus in $+3$ oxidation state',
        '$\\text{H}_3\\text{PO}_2$ has two $\\text{P=O}$ bonds'
      ],
      sol: 'Direct $\\text{P-H}$ bonds confer reducing character (e.g., reducing $\\text{AgNO}_3$ to metallic $\\text{Ag}$). $\\text{H}_3\\text{PO}_2$ has $2$ $\\text{P-H}$ bonds, $\\text{H}_3\\text{PO}_3$ has $1$, and $\\text{H}_3\\text{PO}_4$ has $0$.'
    },
    {
      q: 'On heating orthophosphorous acid ($\\text{H}_3\\text{PO}_3$), it undergoes disproportionation to yield:',
      ok: '$\\text{H}_3\\text{PO}_4$ and $\\text{PH}_3$',
      d: ['$\\text{H}_3\\text{PO}_2$ and $\\text{P}_4$', '$\\text{HPO}_3$ and $\\text{H}_2\\text{O}$', '$\\text{P}_4\\text{O}_{10}$ and $\\text{H}_2$'],
      sol: '$4\\text{H}_3\\text{PO}_3 \\xrightarrow{\\Delta} 3\\text{H}_3\\text{PO}_4 (+5) + \\text{PH}_3 (-3)$. Phosphorus in intermediate $+3$ state disproportionates into $+5$ and $-3$.'
    },
    {
      q: 'The correct order of acid strength ($K_{a1}$) in water among $\\text{H}_3\\text{PO}_2, \\text{H}_3\\text{PO}_3,$ and $\\text{H}_3\\text{PO}_4$ is:',
      ok: '$\\text{H}_3\\text{PO}_2 > \\text{H}_3\\text{PO}_3 > \\text{H}_3\\text{PO}_4$ (nearly comparable, with $\\text{H}_3\\text{PO}_2$ slightly strongest)',
      d: [
        '$\\text{H}_3\\text{PO}_4 \\gg \\text{H}_3\\text{PO}_3 \\gg \\text{H}_3\\text{PO}_2$',
        '$\\text{H}_3\\text{PO}_3 > \\text{H}_3\\text{PO}_4 > \\text{H}_3\\text{PO}_2$',
        '$\\text{H}_3\\text{PO}_4 > \\text{H}_3\\text{PO}_2 > \\text{H}_3\\text{PO}_3$'
      ],
      sol: 'All three have exactly one non-protonated $\\text{P=O}$ group, so $pK_{a1}$ values are close: $\\text{H}_3\\text{PO}_2 (1.2) < \\text{H}_3\\text{PO}_3 (1.5) < \\text{H}_3\\text{PO}_4 (2.1)$, making $\\text{H}_3\\text{PO}_2$ slightly strongest!'
    },
    {
      q: 'The reaction of $\\text{P}_4$ with aqueous $\\text{NaOH}$ in an inert atmosphere produces $\\text{PH}_3$ and:',
      ok: '$\\text{NaH}_2\\text{PO}_2$ (sodium hypophosphite)',
      d: ['$\\text{Na}_2\\text{HPO}_3$', '$\\text{Na}_3\\text{PO}_4$', '$\\text{NaH}_2\\text{PO}_4$'],
      sol: '$\\text{P}_4 + 3\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow \\text{PH}_3 (-3) + 3\\text{NaH}_2\\text{PO}_2 (+1)$.'
    }
  ];
  pOxoExtra.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-poxo-ex-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  // 6 Numericals on P-oxoacids
  const pOxoNum = [
    { q: 'Find the sum of basicities of $\\text{H}_3\\text{PO}_2, \\text{H}_3\\text{PO}_3,$ and $\\text{H}_3\\text{PO}_4$.', ans: 1 + 2 + 3, sol: 'Basicities are $1$ ($\\text{H}_3\\text{PO}_2$), $2$ ($\\text{H}_3\\text{PO}_3$), and $3$ ($\\text{H}_3\\text{PO}_4$). Sum $= 1 + 2 + 3 = 6$.' },
    { q: 'What is the total number of $\\text{P-O-P}$ bridging linkages present in one molecule of cyclotrimetaphosphoric acid, $(\\text{HPO}_3)_3$?', ans: 3, sol: '$(\\text{HPO}_3)_3$ has a $6$-membered cyclic ring of alternating $\\text{P}$ and $\\text{O}$ atoms containing exactly $3$ $\\text{P-O-P}$ linkages.' },
    { q: 'What is the total number of $\\text{P-OH}$ bonds present in one molecule of pyrophosphoric acid ($\\text{H}_4\\text{P}_2\\text{O}_7$)?', ans: 4, sol: '$\\text{H}_4\\text{P}_2\\text{O}_7$ is $(\\text{HO})_2\\text{P(=O)-O-P(=O)(OH)}_2$, which contains $4$ $\\text{P-OH}$ bonds.' },
    { q: 'Find the oxidation state of phosphorus in hypophosphoric acid ($\\text{H}_4\\text{P}_2\\text{O}_6$).', ans: 4, sol: '$4(+1) + 2x + 6(-2) = 0 \\Rightarrow 2x = +8 \\Rightarrow x = +4$.' },
    { q: 'What is the total number of $\\text{P-H}$ bonds summed across one molecule each of $\\text{H}_3\\text{PO}_2, \\text{H}_3\\text{PO}_3, \\text{H}_4\\text{P}_2\\text{O}_5,$ and $\\text{H}_4\\text{P}_2\\text{O}_7$?', ans: 2 + 1 + 2 + 0, sol: '$\\text{P-H}$ counts: $\\text{H}_3\\text{PO}_2(2)$, $\\text{H}_3\\text{PO}_3(1)$, $\\text{H}_4\\text{P}_2\\text{O}_5(2)$, $\\text{H}_4\\text{P}_2\\text{O}_7(0)$. Sum $= 5$.' },
    { q: 'How many $\\text{P-O-P}$ bonds are present in one molecule of $\\text{P}_4\\text{O}_{10}$?', ans: 6, sol: 'In $\\text{P}_4\\text{O}_{10}$, an oxygen atom bridges each of the $\\binom{4}{2} = 6$ edges of the $\\text{P}_4$ tetrahedron, giving $6$ $\\text{P-O-P}$ linkages.' }
  ];
  pOxoNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-poxo-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 3. Generator 2: Oxoacids of Sulphur Master Table (10 MCQ + 6 Num = 16)
  const sOxoMcq = [
    {
      q: 'What is the oxidation state of sulphur in Caro\'s acid ($\\text{H}_2\\text{SO}_5$) and how many peroxy ($\\text{-O-O-}$) linkages does it contain?',
      ok: '$+6$ and $1$ peroxy linkage',
      d: ['$+8$ and $0$ peroxy linkages', '$+6$ and $2$ peroxy linkages', '$+4$ and $1$ peroxy linkage'],
      sol: 'Caro\'s acid is $\\text{HO-SO}_2\\text{-O-O-H}$ (peroxomonosulphuric acid). One peroxy $\\text{-O-O-}$ linkage has two $\\text{O}$ atoms in $-1$ state, giving $2(+1) + x + 3(-2) + 2(-1) = 0 \\Rightarrow x = +6$.'
    },
    {
      q: 'In Marshall\'s acid (peroxodisulphuric acid, $\\text{H}_2\\text{S}_2\\text{O}_8$), the oxidation state of each sulphur atom and the central linkage are:',
      ok: '$+6$ and a peroxy $\\text{S-O-O-S}$ linkage',
      d: ['$+7$ and an $\\text{S-O-S}$ linkage', '$+6$ and a direct $\\text{S-S}$ bond', '$+5$ and a peroxy $\\text{S-O-O-S}$ linkage'],
      sol: 'Marshall\'s acid is $\\text{HO-SO}_2\\text{-O-O-SO}_2\\text{-OH}$. Two peroxy oxygens ($-1$ each) and six normal oxygens ($-2$ each) give $\\text{OS}(\\text{S}) = +6$.'
    },
    {
      q: 'Which of the following oxoacids of sulphur contains a direct $\\text{S-S}$ bond?',
      ok: '$\\text{H}_2\\text{S}_2\\text{O}_6$ (dithionic acid)',
      d: ['$\\text{H}_2\\text{S}_2\\text{O}_7$ (oleum)', '$\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall\'s acid)', '$\\text{H}_2\\text{SO}_5$ (Caro\'s acid)'],
      sol: '$\\text{H}_2\\text{S}_2\\text{O}_6$ ($\\text{HO-SO}_2\\text{-SO}_2\\text{-OH}$) has a direct $\\text{S-S}$ bond; $\\text{H}_2\\text{S}_2\\text{O}_7$ has $\\text{S-O-S}$, while $\\text{H}_2\\text{S}_2\\text{O}_8$ and $\\text{H}_2\\text{SO}_5$ have $\\text{-O-O-}$.'
    },
    {
      q: 'Oleum (pyrosulphuric acid, $\\text{H}_2\\text{S}_2\\text{O}_7$) contains:',
      ok: 'One $\\text{S-O-S}$ linkage, four $\\text{S=O}$ bonds, and two $\\text{S-OH}$ bonds',
      d: [
        'One $\\text{S-S}$ bond, four $\\text{S=O}$ bonds, and two $\\text{S-OH}$ bonds',
        'One $\\text{S-O-O-S}$ bond and four $\\text{S=O}$ bonds',
        'Two $\\text{S-O-S}$ bonds and two $\\text{S=O}$ bonds'
      ],
      sol: 'Structurally, $\\text{H}_2\\text{S}_2\\text{O}_7$ is $\\text{HO-S(=O)}_2\\text{-O-S(=O)}_2\\text{-OH}$: $1$ $\\text{S-O-S}$ bridge, $4$ $\\text{S=O}$ bonds, and $2$ $\\text{S-OH}$ bonds.'
    },
    {
      q: 'In tetrathionate ion ($\\text{S}_4\\text{O}_6^{2-}$), the oxidation states of the four sulphur atoms are:',
      ok: '$+5, 0, 0, +5$',
      d: ['$+2.5, +2.5, +2.5, +2.5$ (all structurally equivalent)', '$+6, -1, -1, +6$', '$+4, +1, +1, +4$'],
      sol: 'Structure: $^-\\text{O-SO}_2\\text{-S-S-SO}_2\\text{-O}^-$. The two terminal $\\text{S}$ atoms bonded to three oxygens are $+5$, while the two central $\\text{S}$ atoms bonded only to sulphur are $0$ (average $= +2.5$).'
    },
    {
      q: 'In thiosulphate ion ($\\text{S}_2\\text{O}_3^{2-}$), the oxidation states of the central sulphur and terminal sulphur atoms are respectively:',
      ok: '$+6$ and $-2$ (or $+5$ and $-1$ depending on bond convention; average $+2$; standard NCERT/JEE tetrahedral $\\text{S}$ replacing $\\text{O}$ in $\\text{SO}_4^{2-}$ gives $+6$ and $-2$)',
      d: ['$+4$ and $0$', '$+2$ and $+2$', '$+4$ and $-2$'],
      sol: 'Replacing one $\\text{O}$ in $\\text{SO}_4^{2-}$ by $\\text{S}$ yields $\\text{S}_2\\text{O}_3^{2-}$ ($\\text{S}$ coordinated as $=\\text{S}$ with two electrons from central $\\text{S}$, giving $+6$ for central $\\text{S}$ and $-2$ for terminal $\\text{S}$, average $+2$).'
    },
    {
      q: 'In sulphurous acid ($\\text{H}_2\\text{SO}_3$), the hybridization of sulphur and the number of lone pairs on sulphur are:',
      ok: '$sp^3$ and $1$ lone pair',
      d: ['$sp^2$ and $1$ lone pair', '$sp^3$ and $0$ lone pairs', '$sp^3d$ and $1$ lone pair'],
      sol: 'In $\\text{H}_2\\text{SO}_3$ ($\\text{HO-S(=O)-OH}$), sulphur forms $3\\sigma$ bonds and holds $1$ lone pair ($\\text{SN} = 4 \\Rightarrow sp^3$, trigonal pyramidal).'
    },
    {
      q: 'Which of the following pairs of oxoacids BOTH contain a peroxy ($\\text{-O-O-}$) linkage?',
      ok: '$\\text{H}_2\\text{SO}_5$ and $\\text{H}_2\\text{S}_2\\text{O}_8$',
      d: ['$\\text{H}_2\\text{S}_2\\text{O}_7$ and $\\text{H}_2\\text{S}_2\\text{O}_8$', '$\\text{H}_2\\text{SO}_5$ and $\\text{H}_2\\text{S}_2\\text{O}_6$', '$\\text{H}_2\\text{SO}_4$ and $\\text{H}_2\\text{S}_2\\text{O}_7$'],
      sol: 'Caro\'s acid ($\\text{H}_2\\text{SO}_5$) and Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$) both contain one $\\text{-O-O-}$ peroxy linkage.'
    },
    {
      q: 'In the cyclic trimer of sulphur trioxide, $\\text{S}_3\\text{O}_9$, the numbers of $\\text{S-O-S}$ bridges and $\\text{S=O}$ bonds are respectively:',
      ok: '$3$ and $6$',
      d: ['$3$ and $3$', '$6$ and $3$', '$2$ and $6$'],
      sol: '$\\text{S}_3\\text{O}_9$ is a $6$-membered ring with $3$ bridging $\\text{S-O-S}$ linkages and two terminal $\\text{S=O}$ bonds on each $\\text{S}$ atom (total $6$ $\\text{S=O}$ bonds; $0$ $\\text{S-S}$ bonds).'
    },
    {
      q: 'The number of lone pairs on each sulphur atom in $\\text{S}_8$ (rhombic sulphur crown ring) and the hybridization of sulphur are:',
      ok: '$2$ lone pairs and $sp^3$',
      d: ['$1$ lone pair and $sp^3$', '$2$ lone pairs and $sp^2$', '$0$ lone pairs and $sp^3$'],
      sol: 'Each $\\text{S}$ atom in puckered crown $\\text{S}_8$ forms $2$ $\\text{S-S}$ single bonds and retains $2$ lone pairs ($\\text{SN} = 4 \\Rightarrow sp^3$).'
    }
  ];
  // Tighten option 6 wording to crisp JEE format
  sOxoMcq[5].ok = '$+6$ and $-2$';
  sOxoMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-soxo-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const sOxoNum = [
    { q: 'What is the total number of $\\text{S=O}$ double bonds present in one molecule of Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$)?', ans: 4, sol: '$\\text{HO-S(=O)}_2\\text{-O-O-S(=O)}_2\\text{-OH}$ has $2 + 2 = 4$ $\\text{S=O}$ bonds.' },
    { q: 'How many direct $\\text{S-S}$ single bonds are present in tetrathionic acid ($\\text{H}_2\\text{S}_4\\text{O}_6$)?', ans: 3, sol: 'In $\\text{HO-SO}_2\\text{-S-S-SO}_2\\text{-OH}$, the four sulphur atoms form a chain with $3$ direct $\\text{S-S}$ single bonds.' },
    { q: 'What is the oxidation state of sulphur in Caro\'s acid ($\\text{H}_2\\text{SO}_5$)?', ans: 6, sol: 'With one peroxy $\\text{-O-O-}$ group (two $\\text{O}$ in $-1$) and three normal $\\text{O}$ ($-2$), $\\text{OS}(\\text{S}) = +6$.' },
    { q: 'What is the difference between the highest and lowest oxidation states of sulphur atoms in tetrathionate ion ($\\text{S}_4\\text{O}_6^{2-}$)?', ans: 5, sol: 'In $\\text{S}_4\\text{O}_6^{2-}$, terminal $\\text{S}$ atoms are $+5$ and central $\\text{S}$ atoms are $0$. Difference $= 5 - 0 = 5$.' },
    { q: 'How many of the following oxoacids of sulphur contain at least one $\\text{S-S}$ bond?<br>$\\text{H}_2\\text{SO}_4, \\text{H}_2\\text{SO}_5, \\text{H}_2\\text{S}_2\\text{O}_3, \\text{H}_2\\text{S}_2\\text{O}_6, \\text{H}_2\\text{S}_2\\text{O}_7, \\text{H}_2\\text{S}_2\\text{O}_8, \\text{H}_2\\text{S}_4\\text{O}_6$', ans: 3, sol: '$\\text{H}_2\\text{S}_2\\text{O}_3$, $\\text{H}_2\\text{S}_2\\text{O}_6$, and $\\text{H}_2\\text{S}_4\\text{O}_6$ contain $\\text{S-S}$ bonds (total $= 3$). $\\text{H}_2\\text{S}_2\\text{O}_7$ has $\\text{S-O-S}$ and $\\text{H}_2\\text{SO}_5, \\text{H}_2\\text{S}_2\\text{O}_8$ have $\\text{-O-O-}$.' },
    { q: 'What is the total number of oxygen atoms in $-1$ oxidation state in one molecule each of $\\text{H}_2\\text{SO}_5$ and $\\text{H}_2\\text{S}_2\\text{O}_8$ combined?', ans: 4, sol: 'Each molecule has one peroxy $\\text{-O-O-}$ linkage containing $2$ oxygens in $-1$ state. Combined $= 2 + 2 = 4$.' }
  ];
  sOxoNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-soxo-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 4. Generator 3: Oxoacids of Chlorine & Interhalogens (10 MCQ + 4 Num = 14)
  const clInterMcq = [
    {
      q: 'The correct order of acidic strength of oxoacids of chlorine in water is:',
      ok: '$\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4$',
      d: [
        '$\\text{HClO}_4 < \\text{HClO}_3 < \\text{HClO}_2 < \\text{HOCl}$',
        '$\\text{HOCl} < \\text{HClO}_3 < \\text{HClO}_2 < \\text{HClO}_4$',
        '$\\text{HClO}_2 < \\text{HOCl} < \\text{HClO}_3 < \\text{HClO}_4$'
      ],
      sol: 'As the oxidation state of $\\text{Cl}$ increases ($+1 \\to +7$) and the number of terminal $\\text{Cl=O}$ groups increases ($0 \\to 3$), the conjugate base ($\\text{ClO}_n^-$) becomes progressively better resonance-stabilized, increasing acidity.'
    },
    {
      q: 'The correct order of oxidizing power of the oxoacids of chlorine in aqueous solution is:',
      ok: '$\\text{HOCl} > \\text{HClO}_2 > \\text{HClO}_3 > \\text{HClO}_4$',
      d: [
        '$\\text{HClO}_4 > \\text{HClO}_3 > \\text{HClO}_2 > \\text{HOCl}$',
        '$\\text{HClO}_3 > \\text{HClO}_4 > \\text{HClO}_2 > \\text{HOCl}$',
        '$\\text{HClO}_2 > \\text{HOCl} > \\text{HClO}_3 > \\text{HClO}_4$'
      ],
      sol: 'Thermal stability increases from $\\text{HOCl}$ to $\\text{HClO}_4$ due to stronger $\\text{Cl-O}$ $p\\pi\\text{-}d\\pi$ bonding. Consequently, $\\text{HOCl}$ decomposes/releases oxygen most readily, making oxidizing power $\\text{HOCl} > \\text{HClO}_2 > \\text{HClO}_3 > \\text{HClO}_4$.'
    },
    {
      q: 'The correct order of $\\text{Cl-O}$ bond length in the oxoanions $\\text{ClO}^-, \\text{ClO}_2^-, \\text{ClO}_3^-,$ and $\\text{ClO}_4^-$ is:',
      ok: '$\\text{ClO}^- > \\text{ClO}_2^- > \\text{ClO}_3^- > \\text{ClO}_4^-$',
      d: [
        '$\\text{ClO}_4^- > \\text{ClO}_3^- > \\text{ClO}_2^- > \\text{ClO}^-$',
        '$\\text{ClO}_2^- > \\text{ClO}^- > \\text{ClO}_3^- > \\text{ClO}_4^-$',
        '$\\text{ClO}^- > \\text{ClO}_3^- > \\text{ClO}_2^- > \\text{ClO}_4^-$'
      ],
      sol: 'Average $\\text{Cl-O}$ bond orders are $\\text{ClO}^-(1.00) < \\text{ClO}_2^-(1.50) < \\text{ClO}_3^-(1.67) < \\text{ClO}_4^-(1.75)$. Higher bond order means shorter bond length, so $\\text{ClO}^- > \\text{ClO}_2^- > \\text{ClO}_3^- > \\text{ClO}_4^-$.'
    },
    {
      q: 'Why does fluorine form ONLY one well-defined oxoacid, $\\text{HOF}$ (fluoric(I) acid / hypofluorous acid)?',
      ok: 'Due to its highest electronegativity, small size, and absence of vacant $d$-orbitals to expand its octet',
      d: [
        'Because fluorine cannot bond with oxygen',
        'Because $\\text{HFO}_4$ is a gas at room temperature',
        'Because fluorine exhibits $+1, +3, +5, +7$ states only with nitrogen'
      ],
      sol: 'Fluorine has no $2d$ orbitals and is more electronegative than oxygen, so it cannot form higher oxoacids like $\\text{HFO}_2, \\text{HFO}_3,$ or $\\text{HFO}_4$; only unstable $\\text{HOF}$ exists.'
    },
    {
      q: 'The correct order of acidic strength among $\\text{HOCl}, \\text{HOBr},$ and $\\text{HOI}$ is:',
      ok: '$\\text{HOCl} > \\text{HOBr} > \\text{HOI}$',
      d: [
        '$\\text{HOI} > \\text{HOBr} > \\text{HOCl}$',
        '$\\text{HOBr} > \\text{HOCl} > \\text{HOI}$',
        '$\\text{HOCl} > \\text{HOI} > \\text{HOBr}$'
      ],
      sol: 'Greater electronegativity of $\\text{Cl}$ pulls electron density away from the $\\text{O-H}$ bond more strongly than $\\text{Br}$ or $\\text{I}$, facilitating $\\text{H}^+$ release: $\\text{HOCl} > \\text{HOBr} > \\text{HOI}$.'
    },
    {
      q: 'Hydrolysis of the interhalogen compound $\\text{ICl}$ with water gives:',
      ok: '$\\text{HCl}$ and $\\text{HOI}$',
      d: ['$\\text{HI}$ and $\\text{HOCl}$', '$\\text{HCl}$ and $\\text{HIO}_3$', '$\\text{I}_2$ and $\\text{Cl}_2$'],
      sol: 'On hydrolysis of $\\text{XX}\'$ (where $\\text{X}$ is larger/less electronegative), $\\text{X}\'$ forms $\\text{HX}\'$ and $\\text{X}$ forms oxoacid $\\text{HOX}$: $\\text{ICl} + \\text{H}_2\\text{O} \\rightarrow \\text{HCl} + \\text{HOI}$.'
    },
    {
      q: 'Hydrolysis of $\\text{BrF}_5$ yields $\\text{HF}$ and which oxoacid of bromine?',
      ok: '$\\text{HBrO}_3$ (bromic acid)',
      d: ['$\\text{HOBr}$', '$\\text{HBrO}_2$', '$\\text{HBrO}_4$'],
      sol: 'Hydrolysis of $\\text{XX}\'_5$ preserves the $+5$ oxidation state of the larger halogen: $\\text{BrF}_5 + 3\\text{H}_2\\text{O} \\rightarrow \\text{HBrO}_3 + 5\\text{HF}$.'
    },
    {
      q: 'What are the hybridization and molecular shape of the interhalogen compound $\\text{IF}_7$?',
      ok: '$sp^3d^3$, pentagonal bipyramidal',
      d: [
        '$sp^3d^2$, octahedral',
        '$sp^3d^3$, distorted octahedral',
        '$sp^3d^2$, square pyramidal'
      ],
      sol: 'In $\\text{IF}_7$, iodine uses all $7$ valence electrons to form $7$ $\\text{I-F}$ bonds ($0$ lone pairs, $\\text{SN} = 7 \\Rightarrow sp^3d^3$, pentagonal bipyramidal).'
    },
    {
      q: 'The interhalogen $\\text{BrF}_3$ undergoes self-ionization in the liquid state to give which pair of ions?',
      ok: '$[\\text{BrF}_2]^+$ (bent) and $[\\text{BrF}_4]^-$ (square planar)',
      d: [
        '$[\\text{BrF}_2]^+$ (linear) and $[\\text{BrF}_4]^-$ (tetrahedral)',
        '$[\\text{BrF}]^{2+}$ and $[\\text{BrF}_5]^{2-}$',
        '$\\text{Br}^{3+}$ and $3\\text{F}^-$'
      ],
      sol: '$2\\text{BrF}_3 \\rightleftharpoons [\\text{BrF}_2]^+ + [\\text{BrF}_4]^-$. $[\\text{BrF}_2]^+$ has $2\\text{ bp} + 2\\text{ lp}$ (bent, $sp^3$) and $[\\text{BrF}_4]^-$ has $4\\text{ bp} + 2\\text{ lp}$ (square planar, $sp^3d^2$).'
    },
    {
      q: 'Which halogen oxide is widely used as a bleaching agent for paper pulp and textiles and in water treatment?',
      ok: '$\\text{ClO}_2$',
      d: ['$\\text{I}_2\\text{O}_5$', '$\\text{OF}_2$', '$\\text{Cl}_2\\text{O}_7$'],
      sol: 'NCERT highlights $\\text{ClO}_2$ as an industrial bleaching agent for paper pulp/textiles and water treatment, while $\\text{I}_2\\text{O}_5$ is used in the quantitative estimation of $\\text{CO}$.'
    }
  ];
  clInterMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-clint-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const clInterNum = [
    { q: 'How many $p\\pi\\text{-}d\\pi$ double bonds ($\text{Cl=O}$) are present in one molecule of perchloric acid ($\\text{HClO}_4$)?', ans: 3, sol: '$\\text{HClO}_4$ is $\\text{HO-Cl(=O)}_3$, containing $3$ $\\text{Cl=O}$ ($p\\pi\\text{-}d\\pi$) double bonds.' },
    { q: 'How many lone pairs are present on the central iodine atom in $\\text{IF}_5$?', ans: 1, sol: 'Iodine has $7$ valence electrons; $5$ form $\\text{I-F}$ bonds leaving $2$ electrons $= 1$ lone pair ($\\text{SN} = 6$, square pyramidal).' },
    { q: 'What is the number of $90^\\circ$ $\\text{F-I-F}$ bond angles in a regular pentagonal bipyramidal $\\text{IF}_7$ molecule?', ans: 10, sol: 'In pentagonal bipyramidal $\\text{IF}_7$, each of the $2$ axial $\\text{I-F}$ bonds makes $90^\\circ$ angles with all $5$ equatorial $\\text{I-F}$ bonds: $2 \\times 5 = 10$ angles of $90^\\circ$ (equatorial angles are $72^\\circ$).' },
    { q: 'In the estimation of $\\text{CO}$ using $\\text{I}_2\\text{O}_5$ ($\\text{I}_2\\text{O}_5 + 5\\text{CO} \\rightarrow \\text{I}_2 + 5\\text{CO}_2$), how many moles of $\\text{CO}$ are oxidized by $1\\text{ mol}$ of $\\text{I}_2\\text{O}_5$?', ans: 5, sol: 'Each $\\text{I}(+5)$ reduces to $\\text{I}(0)$ ($10\\text{ e}^-$ per $\\text{I}_2\\text{O}_5$), while each $\\text{CO}$ loses $2\\text{ e}^-$ to form $\\text{CO}_2$. Hence $5\\text{ mol}$ of $\\text{CO}$ are oxidized.' }
  ];
  // Fix accidental single backslash \text in clInterNum[0]
  clInterNum[0].q = 'How many $p\\pi\\text{-}d\\pi$ double bonds ($\\text{Cl=O}$) are present in one molecule of perchloric acid ($\\text{HClO}_4$)?';
  clInterNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-clint-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 5. Generator 4: Xenon Fluorides, Oxyfluorides & Oxides Master Table (8 MCQ + 4 Num = 12)
  const xeComp = [
    { f: '$\\text{XeF}_2$', os: 2, hyb: '$sp^3d$', lp: 3, shape: 'Linear', pi: 0 },
    { f: '$\\text{XeF}_4$', os: 4, hyb: '$sp^3d^2$', lp: 2, shape: 'Square planar', pi: 0 },
    { f: '$\\text{XeF}_6$', os: 6, hyb: '$sp^3d^3$', lp: 1, shape: 'Distorted octahedral', pi: 0 },
    { f: '$\\text{XeOF}_2$', os: 4, hyb: '$sp^3d$', lp: 2, shape: 'T-shaped', pi: 1 },
    { f: '$\\text{XeOF}_4$', os: 6, hyb: '$sp^3d^2$', lp: 1, shape: 'Square pyramidal', pi: 1 },
    { f: '$\\text{XeO}_2\\text{F}_2$', os: 6, hyb: '$sp^3d$', lp: 1, shape: 'See-saw', pi: 2 },
    { f: '$\\text{XeO}_3$', os: 6, hyb: '$sp^3$', lp: 1, shape: 'Trigonal pyramidal', pi: 3 },
    { f: '$\\text{XeO}_4$', os: 8, hyb: '$sp^3$', lp: 0, shape: 'Tetrahedral', pi: 4 }
  ];
  const xeShapes = ['Linear', 'Square planar', 'Distorted octahedral', 'T-shaped', 'Square pyramidal', 'See-saw', 'Trigonal pyramidal', 'Tetrahedral'];
  xeComp.forEach((x, idx) => {
    const tag = nextTag();
    const otherSh = xeShapes.filter(s => s !== x.shape);
    out.push(buildMcq({
      id: `${cid}-xe-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `For the xenon compound ${x.f}, the oxidation state of $\\text{Xe}$, its hybridization, and its molecular geometry are respectively:`,
      correct: `$+${x.os}$, ${x.hyb}, ${x.shape}`,
      distractors: [
        `$+${x.os}$, ${x.hyb}, ${otherSh[(idx + 1) % otherSh.length]}`,
        `$+${x.os === 6 ? 4 : 6}$, ${x.hyb}, ${x.shape}`,
        `$+${x.os}$, ${x.hyb === '$sp^3$' ? '$sp^3d$' : '$sp^3$'}, ${otherSh[(idx + 3) % otherSh.length]}`
      ],
      solution: `In ${x.f}, $\\text{Xe}$ is in $+${x.os}$ oxidation state with $${x.lp}$ lone pair(s) and $${x.pi}$ $\\text{Xe=O}$ $\\pi$-bond(s), giving ${x.hyb} hybridization and **${x.shape}** geometry.`
    }));
  });
  const xeNum = [
    { q: 'How many $\\text{Xe=O}$ ($p\\pi\\text{-}d\\pi$) double bonds are present in one molecule of $\\text{XeO}_2\\text{F}_2$?', ans: 2, sol: '$\\text{XeO}_2\\text{F}_2$ has two $\\text{Xe=O}$ double bonds, two $\\text{Xe-F}$ single bonds, and $1$ lone pair (see-saw, $sp^3d$).' },
    { q: 'What is the total number of $\\text{Xe=O}$ double bonds summed across $\\text{XeOF}_4, \\text{XeO}_2\\text{F}_2, \\text{XeO}_3,$ and $\\text{XeO}_4$?', ans: 1 + 2 + 3 + 4, sol: '$\\text{Xe=O}$ counts: $\\text{XeOF}_4(1) + \\text{XeO}_2\\text{F}_2(2) + \\text{XeO}_3(3) + \\text{XeO}_4(4) = 10$.' },
    { q: 'What is the oxidation state of xenon in the explosive oxide $\\text{XeO}_4$?', ans: 8, sol: '$x + 4(-2) = 0 \\Rightarrow x = +8$.' },
    { q: 'When $1\\text{ mol}$ of $\\text{XeF}_6$ reacts with $1\\text{ mol}$ of $\\text{H}_2\\text{O}$ (partial hydrolysis), how many moles of $\\text{HF}$ are released?', ans: 2, sol: '$\\text{XeF}_6 + \\text{H}_2\\text{O} \\rightarrow \\text{XeOF}_4 + 2\\text{HF}$. Thus $2\\text{ mol}$ of $\\text{HF}$ are formed.' }
  ];
  xeNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-xe-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 6. Generator 5: Oxides of Nitrogen & Group 13-18 Trends (8 MCQ + 2 Num = 10)
  const nOxides = [
    {
      q: 'Which of the following oxides of nitrogen is paramagnetic (contains an odd electron) and dimerizes on cooling into a colourless diamagnetic solid?',
      ok: '$\\text{NO}_2$ (brown gas $\\rightleftharpoons \\text{N}_2\\text{O}_4$ colourless)',
      d: ['$\\text{N}_2\\text{O}$', '$\\text{N}_2\\text{O}_5$', '$\\text{N}_2\\text{O}_3$'],
      sol: '$\\text{NO}_2$ ($17$ valence $e^-$, brown paramagnetic gas) readily dimerizes via an $\\text{N-N}$ bond to form planar diamagnetic $\\text{N}_2\\text{O}_4$.'
    },
    {
      q: 'Which oxide of nitrogen does NOT contain a direct $\\text{N-N}$ bond?',
      ok: '$\\text{N}_2\\text{O}_5$',
      d: ['$\\text{N}_2\\text{O}$', '$\\text{N}_2\\text{O}_3$', '$\\text{N}_2\\text{O}_4$'],
      sol: '$\\text{N}_2\\text{O}_5$ has an $\\text{O}_2\\text{N-O-NO}_2$ ($\\text{N-O-N}$) bridge, whereas $\\text{N}_2\\text{O}, \\text{N}_2\\text{O}_3,$ and $\\text{N}_2\\text{O}_4$ all contain direct $\\text{N-N}$ bonds.'
    },
    {
      q: 'Which oxide of nitrogen is the anhydride of nitrous acid ($\\text{HNO}_2$)?',
      ok: '$\\text{N}_2\\text{O}_3$',
      d: ['$\\text{N}_2\\text{O}$', '$\\text{NO}$', '$\\text{N}_2\\text{O}_5$'],
      sol: '$\\text{N}_2\\text{O}_3$ ($\\text{N}$ in $+3$ state) dissolves in water to form $\\text{HNO}_2$ ($+3$). $\\text{N}_2\\text{O}_5$ ($+5$) is the anhydride of $\\text{HNO}_3$.'
    },
    {
      q: 'Borazine ($\\text{B}_3\\text{N}_3\\text{H}_6$, "inorganic benzene") is isoelectronic and isostructural with benzene. Compared to benzene, borazine is:',
      ok: 'More reactive towards addition reactions (like $\\text{HCl}$) because the $\\text{B-N}$ bond is polar',
      d: [
        'Less reactive than benzene because $\\text{B-N}$ bonds are non-polar',
        'A non-planar chair-shaped molecule',
        'An ionic salt composed of $\\text{B}^{3+}$ and $\\text{N}^{3-}$'
      ],
      sol: 'Because $\\text{N}$ is more electronegative than $\\text{B}$, the $\\text{B}^{\\delta+}\\text{-N}^{\\delta-}$ ring bonds are polar, making borazine readily undergo polar addition with $\\text{HCl}$ unlike benzene.'
    },
    {
      q: 'In the vapour phase (around $200^\\circ\\text{C}$), anhydrous $\\text{AlCl}_3$ exists as a dimer $\\text{Al}_2\\text{Cl}_6$ in which:',
      ok: 'Each $\\text{Al}$ atom is $sp^3$-hybridized with two $3c\\text{-}4e$ chlorine bridges (coordinate bonds)',
      d: [
        'Each $\\text{Al}$ atom is $sp^2$-hybridized with $3c\\text{-}2e$ banana bonds',
        'There is a direct $\\text{Al-Al}$ covalent bond',
        'All six $\\text{Al-Cl}$ bond lengths are identical'
      ],
      sol: 'In $\\text{Al}_2\\text{Cl}_6$, bridging $\\text{Cl}$ atoms donate lone pairs to complete the octet of each $sp^3$ $\\text{Al}$ atom ($3c\\text{-}4e$ bridges); bridging $\\text{Al-Cl}$ bonds ($221\\text{ pm}$) are longer than terminal ones ($206\\text{ pm}$).'
    },
    {
      q: 'Which of the following is the correct order of thermal stability of Group 14 tetrahalides ($\\text{MX}_4$)?',
      ok: '$\\text{CCl}_4 > \\text{SiCl}_4 > \\text{GeCl}_4 > \\text{SnCl}_4 > \\text{PbCl}_4$',
      d: [
        '$\\text{PbCl}_4 > \\text{SnCl}_4 > \\text{GeCl}_4 > \\text{SiCl}_4 > \\text{CCl}_4$',
        '$\\text{SiCl}_4 > \\text{CCl}_4 > \\text{GeCl}_4 > \\text{SnCl}_4 > \\text{PbCl}_4$',
        '$\\text{GeCl}_4 > \\text{SiCl}_4 > \\text{CCl}_4 > \\text{SnCl}_4 > \\text{PbCl}_4$'
      ],
      sol: 'Down Group 14, the stability of $+4$ state decreases due to the inert pair effect and weakening $\\text{M-Cl}$ bonds, so $\\text{PbCl}_4$ decomposes readily to $\\text{PbCl}_2 + \\text{Cl}_2$.'
    },
    {
      q: 'Which statement correctly describes the trend of $\\text{MX}_2$ (dihalide) stability in Group 14?',
      ok: 'Stability of dihalides increases down the group: $\\text{GeX}_2 < \\text{SnX}_2 < \\text{PbX}_2$',
      d: [
        'Stability of dihalides decreases down the group: $\\text{GeX}_2 > \\text{SnX}_2 > \\text{PbX}_2$',
        '$\\text{PbCl}_2$ is a strong reducing agent whereas $\\text{SnCl}_2$ is a strong oxidizing agent',
        '$\\text{GeF}_2$ is more stable than $\\text{GeF}_4$'
      ],
      sol: 'Because of the inert pair effect, the $+2$ oxidation state becomes progressively more stable down Group 14: $\\text{GeX}_2 < \\text{SnX}_2 < \\text{PbX}_2$.'
    },
    {
      q: 'In the Contact Process for manufacturing $\\text{H}_2\\text{SO}_4$, $\\text{SO}_3$ is absorbed in concentrated $\\text{H}_2\\text{SO}_4$ rather than water directly because:',
      ok: 'Dissolving $\\text{SO}_3$ directly in water is highly exothermic and produces a dense acid mist that is difficult to condense',
      d: [
        '$\\text{SO}_3$ is completely insoluble in water',
        'Water oxidizes $\\text{SO}_3$ to $\\text{H}_2\\text{S}_2\\text{O}_8$',
        'Concentrated $\\text{H}_2\\text{SO}_4$ reduces $\\text{SO}_3$ to $\\text{SO}_2$'
      ],
      sol: '$\\text{SO}_3$ reacts violently with water forming a persistent fog/mist of $\\text{H}_2\\text{SO}_4$ droplets. Absorbing $\\text{SO}_3$ in $98\\%$ $\\text{H}_2\\text{SO}_4$ forms oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$), which is then smoothly diluted.'
    }
  ];
  nOxides.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-tr-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const trNum = [
    {
      q: 'How many of the following oxides of nitrogen contain a direct $\\text{N-N}$ bond?<br>$\\text{N}_2\\text{O}, \\text{NO}, \\text{N}_2\\text{O}_3, \\text{NO}_2, \\text{N}_2\\text{O}_4, \\text{N}_2\\text{O}_5$',
      ans: 3,
      sol: '$\\text{N}_2\\text{O}$, $\\text{N}_2\\text{O}_3$, and $\\text{N}_2\\text{O}_4$ contain direct $\\text{N-N}$ bonds (total $= 3$). $\\text{NO}$ and $\\text{NO}_2$ have only $1$ $\\text{N}$ atom, and $\\text{N}_2\\text{O}_5$ has an $\\text{N-O-N}$ bridge.'
    },
    {
      q: 'What is the total number of $3c\\text{-}2e$ (three-centre two-electron) banana bonds in one molecule of diborane ($\\text{B}_2\\text{H}_6$)?',
      ans: 2,
      sol: '$\\text{B}_2\\text{H}_6$ has $4$ regular $2c\\text{-}2e$ terminal $\\text{B-H}$ bonds and $2$ bridging $3c\\text{-}2e$ $\\text{B-H-B}$ banana bonds.'
    }
  ];
  trNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-tr-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  return out;
}

// ============================================================================
// CHAPTER 4: chem-dfblock — d & f-Block Elements
// ============================================================================
function buildDfblock() {
  const out = [];
  const cid = 'chem-dfblock';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT & Statement I/II MCQs (34)
  const hc = [
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In the $3d$ transition series ($\\text{Sc}$ to $\\text{Zn}$), which element is the ONLY one with a POSITIVE standard reduction potential $E^\\circ(\\text{M}^{2+}/\\text{M})$?',
      ok: '$\\text{Cu}$ ($+0.34\\text{ V}$)',
      d: ['$\\text{Zn}$', '$\\text{Ni}$', '$\\text{Mn}$'],
      sol: 'Copper ($E^\\circ = +0.34\\text{ V}$) is the only $3d$ metal with positive $E^\\circ(\\text{M}^{2+}/\\text{M})$ because the high energy required for atomization and ionization ($\\text{IE}_1 + \\text{IE}_2$) is not compensated by the hydration enthalpy of $\\text{Cu}^{2+}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> $\\text{Cr}^{2+}$ is a strong reducing agent, whereas $\\text{Mn}^{3+}$ is a strong oxidizing agent, even though both have a $3d^4$ configuration.<br><b>Statement II:</b> Oxidation of $\\text{Cr}^{2+}$ yields $\\text{Cr}^{3+}$ ($t_{2g}^3$, half-filled stability in aqueous medium), whereas reduction of $\\text{Mn}^{3+}$ yields $\\text{Mn}^{2+}$ ($3d^5$, half-filled stability).',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: '$E^\\circ(\\text{Cr}^{3+}/\\text{Cr}^{2+}) = -0.41\\text{ V}$ (making $\\text{Cr}^{2+}$ reducing as $d^4 \\to t_{2g}^3$), while $E^\\circ(\\text{Mn}^{3+}/\\text{Mn}^{2+}) = +1.57\\text{ V}$ (making $\\text{Mn}^{3+}$ strongly oxidizing as $d^4 \\to d^5$).'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Why does $\\text{Cu}^+$ ion undergo disproportionation ($2\\text{Cu}^+(aq) \\rightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$) in aqueous solution?',
      ok: 'The much more negative hydration enthalpy of $\\text{Cu}^{2+}$ more than compensates for the high second ionization enthalpy of copper',
      d: [
        '$\\text{Cu}^+$ has an incomplete $3d$ subshell',
        '$\\text{Cu}^{2+}$ has lower hydration enthalpy than $\\text{Cu}^+$',
        'The second ionization enthalpy of $\\text{Cu}$ is smaller than its first ionization enthalpy'
      ],
      sol: 'Although $\\text{Cu}^+$ has a stable $3d^{10}$ configuration in the gas phase, $\\text{Cu}^{2+}$ has much higher charge density and far more exothermic $\\Delta_{\\text{hyd}}H$, driving disproportionation in water.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'Which $4d$-series element has the unique ground-state electronic configuration $[\\text{Kr}]4d^{10} 5s^0$?',
      ok: 'Palladium ($\\text{Pd}$, $Z = 46$)',
      d: ['Silver ($\\text{Ag}$, $Z = 47$)', 'Rhodium ($\\text{Rh}$, $Z = 45$)', 'Cadmium ($\\text{Cd}$, $Z = 48$)'],
      sol: 'Palladium ($Z = 46$) is the only transition element in the periodic table with zero $s$-electrons in its valence shell: $[\\text{Kr}]4d^{10} 5s^0$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In the $3d$ transition series, why does manganese ($\\text{Mn}$) exhibit an anomalously low melting point and enthalpy of atomization compared to its neighbours $\\text{Cr}$ and $\\text{Fe}$?',
      ok: 'The stable half-filled $3d^5 4s^2$ configuration holds $d$-electrons tightly, reducing their participation in metallic bonding',
      d: [
        '$\\text{Mn}$ has no unpaired electrons',
        '$\\text{Mn}$ is a non-metal at room temperature',
        '$\\text{Mn}$ has the largest atomic mass in the $3d$ series'
      ],
      sol: 'Because of its stable half-filled $3d^5$ subshell, $\\text{Mn}$ forms weaker interatomic metallic bonds than $\\text{Cr}$ or $\\text{Fe}$, causing a sharp dip in melting point and $\\Delta_a H^\\circ$ (just like $\\text{Tc}$ in $4d$).'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'Why are $\\text{Zn, Cd,}$ and $\\text{Hg}$ NOT regarded as transition elements according to IUPAC/NCERT?',
      ok: 'They have completely filled $(n-1)d^{10}$ orbitals in both their ground atomic state and common $+2$ oxidation state',
      d: [
        'They do not form any coordination complexes',
        'They belong to the $p$-block of the periodic table',
        'They exhibit variable oxidation states from $+1$ to $+4$'
      ],
      sol: 'A transition element must have an incompletely filled $d$-orbital in its ground state or in any common oxidation state. $\\text{Zn, Cd, Hg}$ have $d^{10}$ in both $0$ and $+2$ states.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'The highest oxidation state of manganese in fluorides is $+4$ ($\\text{MnF}_4$), whereas in oxides it is $+7$ ($\\text{Mn}_2\\text{O}_7$). The reason is:',
      ok: 'Oxygen can form multiple ($p\\pi\\text{-}d\\pi$) bonds with metals, whereas fluorine forms only single bonds',
      d: [
        'Oxygen is more electronegative than fluorine',
        'Fluorine has a larger atomic radius than oxygen',
        '$\\text{MnF}_7$ is too volatile to isolate at $0\\text{ K}$'
      ],
      sol: 'Although $\\text{F}$ is more electronegative, $\\text{O}$ stabilizes the highest oxidation states (like $\\text{Mn}_2\\text{O}_7$, $\\text{OsO}_4$) via multiple covalent bonding, avoiding excessive steric crowding of seven $\\text{F}$ ligands.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'The intense purple colour of $\\text{MnO}_4^-$ and orange colour of $\\text{Cr}_2\\text{O}_7^{2-}$ (even though $\\text{Mn}^{7+}$ and $\\text{Cr}^{6+}$ are $d^0$) arises from:',
      ok: 'Ligand-to-metal charge transfer (LMCT) transitions from filled oxygen $2p$ orbitals to vacant metal $3d$ orbitals',
      d: [
        '$d\\text{-}d$ electronic transitions within split $3d$ orbitals',
        'Metal-to-ligand charge transfer (MLCT)',
        'Presence of unpaired $d$-electrons'
      ],
      sol: 'Both $\\text{Mn}^{7+}$ and $\\text{Cr}^{6+}$ have $3d^0$ configurations (so $d\\text{-}d$ transitions are impossible). Their intense colours result from Laporte-allowed LMCT ($\\text{O}^{2-} \\to \\text{M}$).'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'In aqueous solution, chromate ($\\text{CrO}_4^{2-}$) and dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$) ions are interconvertible by changing $\\text{pH}$. Specifically:',
      ok: 'Acidifying yellow $\\text{CrO}_4^{2-}$ gives orange $\\text{Cr}_2\\text{O}_7^{2-}$, and adding alkali converts orange $\\text{Cr}_2\\text{O}_7^{2-}$ back to yellow $\\text{CrO}_4^{2-}$',
      d: [
        'Acidifying orange $\\text{Cr}_2\\text{O}_7^{2-}$ gives yellow $\\text{CrO}_4^{2-}$',
        'Both ions are green in acidic medium',
        'The interconversion is a redox reaction changing the oxidation state of $\\text{Cr}$'
      ],
      sol: '$2\\text{CrO}_4^{2-} (\\text{yellow}) + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} (\\text{orange}) + \\text{H}_2\\text{O}$. Both have $\\text{Cr}$ in $+6$ state (non-redox equilibrium).'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'On heating $\\text{KMnO}_4$ strongly at $513\\text{ K}$, it decomposes to give:',
      ok: '$\\text{K}_2\\text{MnO}_4$ (green, paramagnetic), $\\text{MnO}_2$, and $\\text{O}_2$',
      d: [
        '$\\text{Mn}_2\\text{O}_3, \\text{K}_2\\text{O},$ and $\\text{O}_2$',
        '$\\text{K}_2\\text{MnO}_4$ (purple, diamagnetic) and $\\text{O}_2$ only',
        '$\\text{MnO}, \\text{KO}_2,$ and $\\text{O}_2$'
      ],
      sol: '$2\\text{KMnO}_4 \\xrightarrow{513\\text{ K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2$. Manganate ion ($\\text{MnO}_4^{2-}$, $\\text{Mn}^{6+}$, $d^1$) is green and paramagnetic ($1$ unpaired $e^-$).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Manganate ion ($\\text{MnO}_4^{2-}$) is stable only in strongly alkaline solution; in neutral or acidic solution it disproportionates into:',
      ok: '$\\text{MnO}_4^-$ ($+7$) and $\\text{MnO}_2$ ($+4$)',
      d: [
        '$\\text{MnO}_4^-$ ($+7$) and $\\text{Mn}^{2+}$ ($+2$)',
        '$\\text{Mn}_2\\text{O}_7$ and $\\text{MnO}$',
        '$\\text{MnO}_2$ and $\\text{Mn}^{2+}$'
      ],
      sol: '$3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\rightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'The permanganate ion ($\\text{MnO}_4^-$) and manganate ion ($\\text{MnO}_4^{2-}$) are BOTH tetrahedral. Which statement about their $\\pi$-bonding and magnetism is TRUE?',
      ok: '$\\text{MnO}_4^-$ is diamagnetic whereas $\\text{MnO}_4^{2-}$ is paramagnetic ($1$ unpaired $e^-$); both involve $p\\pi\\text{-}d\\pi$ bonding',
      d: [
        'Both $\\text{MnO}_4^-$ and $\\text{MnO}_4^{2-}$ are diamagnetic',
        '$\\text{MnO}_4^-$ is paramagnetic ($1$ unpaired $e^-$) whereas $\\text{MnO}_4^{2-}$ is diamagnetic',
        'Both ions are square planar with $dsp^2$ hybridization'
      ],
      sol: '$\\text{MnO}_4^-$ has $\\text{Mn}^{7+}$ ($3d^0$, diamagnetic) and $\\text{MnO}_4^{2-}$ has $\\text{Mn}^{6+}$ ($3d^1$, paramagnetic, $\\mu \\approx 1.73\\text{ BM}$). Both are tetrahedral with $\\text{O}(2p)\\to\\text{Mn}(3d)$ $\\pi$-bonding.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'Which of the following is NOT a characteristic property of interstitial compounds (such as $\\text{TiC}, \\text{Mn}_4\\text{N}, \\text{Fe}_3\\text{H}$)?',
      ok: 'They are chemically very reactive and have lower melting points than the pure parent metals',
      d: [
        'They have very high melting points, higher than pure metals',
        'They retain metallic conductivity',
        'They are very hard (some borides approach diamond in hardness) and chemically inert'
      ],
      sol: 'Interstitial compounds formed by trapping small $\\text{H, C, N, B}$ atoms in metal lattice voids are very hard, chemically inert, retain metallic conductivity, and have HIGHER melting points than pure metals.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Easy',
      q: 'Which catalyst is used in the Contact Process for oxidation of $\\text{SO}_2$ to $\\text{SO}_3$?',
      ok: '$\\text{V}_2\\text{O}_5$',
      d: ['$\\text{TiCl}_4 + \\text{Al}(\\text{CH}_3)_3$', '$\\text{PdCl}_2$', 'Finely divided $\\text{Fe}$'],
      sol: 'NCERT catalysts: $\\text{V}_2\\text{O}_5$ (Contact process), $\\text{Fe}$ (Haber process), $\\text{TiCl}_4 + \\text{Al}(\\text{CH}_3)_3$ (Ziegler-Natta polymerization), $\\text{PdCl}_2$ (Wacker process).'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'The ground-state electronic configuration of Gadolinium ($\\text{Gd}$, $Z = 64$) is:',
      ok: '$[\\text{Xe}]4f^7 5d^1 6s^2$',
      d: ['$[\\text{Xe}]4f^8 5d^0 6s^2$', '$[\\text{Xe}]4f^7 5d^2 6s^1$', '$[\\text{Xe}]4f^6 5d^2 6s^2$'],
      sol: 'To preserve the extra stability of the half-filled $4f^7$ subshell, the $64$th electron enters $5d$ rather than $4f$: $\\text{Gd} = [\\text{Xe}]4f^7 5d^1 6s^2$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Among lanthanoid ions, $\\text{Ce}^{4+}$ is a strong oxidizing agent whereas $\\text{Eu}^{2+}$ is a strong reducing agent because:',
      ok: 'Both tend to revert to the most stable common lanthanoid $+3$ oxidation state ($\\text{Ce}^{4+} \\to \\text{Ce}^{3+}$; $\\text{Eu}^{2+} \\to \\text{Eu}^{3+}$)',
      d: [
        '$\\text{Ce}^{4+}$ has a $4f^7$ configuration and $\\text{Eu}^{2+}$ has $4f^0$',
        '$\\text{Eu}^{2+}$ cannot exist in aqueous solution at all',
        'Lanthanoids show $+4$ as their most stable state'
      ],
      sol: 'Although $\\text{Ce}^{4+}$ ($4f^0$) and $\\text{Eu}^{2+}$ ($4f^7$) form due to empty/half-filled $4f$ stability, the $+3$ state is overwhelmingly favored in aqueous solution: $E^\\circ(\\text{Ce}^{4+}/\\text{Ce}^{3+}) = +1.74\\text{ V}$ (strong oxidant) and $\\text{Eu}^{2+}$ readily oxidizes to $\\text{Eu}^{3+}$ (strong reductant).'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Which of the following pairs of lanthanoid ions exhibits the $+4$ oxidation state (strong oxidants) and $+2$ oxidation state (strong reductants) respectively?',
      ok: '$\\text{Ce}^{4+}, \\text{Tb}^{4+}$ (oxidants) and $\\text{Eu}^{2+}, \\text{Yb}^{2+}$ (reductants)',
      d: [
        '$\\text{Eu}^{4+}, \\text{Yb}^{4+}$ (oxidants) and $\\text{Ce}^{2+}, \\text{Tb}^{2+}$ (reductants)',
        '$\\text{Gd}^{4+}, \\text{Lu}^{4+}$ (oxidants) and $\\text{La}^{2+}, \\text{Ce}^{2+}$ (reductants)',
        '$\\text{Sm}^{4+}, \\text{Pm}^{4+}$ (oxidants) and $\\text{Gd}^{2+}, \\text{Tb}^{2+}$ (reductants)'
      ],
      sol: 'NCERT explicitly highlights $\\text{Ce}^{4+}(4f^0)$ and $\\text{Tb}^{4+}(4f^7)$ as $+4$ oxidants, and $\\text{Eu}^{2+}(4f^7)$ and $\\text{Yb}^{2+}(4f^{14})$ as $+2$ reductants.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'As we move across the lanthanoid series from $\\text{La}$ ($Z=57$) to $\\text{Lu}$ ($Z=71$), the basic strength of lanthanoid hydroxides $\\text{Ln(OH)}_3$:',
      ok: 'Decreases steadily from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$ due to lanthanoid contraction',
      d: [
        'Increases steadily from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$',
        'Remains completely constant across the series',
        'First decreases up to $\\text{Gd}$ and then increases to $\\text{Lu}$'
      ],
      sol: 'Due to lanthanoid contraction, $\\text{Ln}^{3+}$ ionic radius decreases from $\\text{La}^{3+}$ to $\\text{Lu}^{3+}$, increasing covalent character of $\\text{Ln-OH}$ bonds (Fajan\'s rule) and decreasing basicity: $\\text{La(OH)}_3$ is most basic, $\\text{Lu(OH)}_3$ least basic.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'Mischmetall, an alloy used in Mg-based alloys to produce bullets, shells, and lighter flints, consists primarily of:',
      ok: 'About $95\\%$ lanthanoid metal and $5\\%$ iron (with traces of $\\text{S, C, Ca, Al}$)',
      d: [
        '$70\\%$ copper and $30\\%$ zinc',
        '$80\\%$ uranium and $20\\%$ thorium',
        '$50\\%$ chromium and $50\\%$ nickel'
      ],
      sol: 'NCERT composition of mischmetall: $\\approx 95\\%$ lanthanoid metal + $\\approx 5\\%$ iron + traces of $\\text{S, C, Ca,}$ and $\\text{Al}$.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Why do actinoids exhibit a much wider range of oxidation states (up to $+7$ in $\\text{Np, Pu}$) than lanthanoids (predominantly $+3$)?',
      ok: 'The $5f, 6d,$ and $7s$ subshells in actinoids have very comparable energies, allowing all of them to participate in bonding',
      d: [
        'Actinoids are non-radioactive and smaller than lanthanoids',
        '$5f$ electrons are more strongly shielded than $4f$ electrons',
        'Actinoids have higher ionization enthalpies than lanthanoids'
      ],
      sol: 'In actinoids, the energy gap among $5f, 6d,$ and $7s$ orbitals is very small, enabling multiple electrons to participate in bond formation (giving $+3, +4, +5, +6, +7$ states).'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Why is the actinoid contraction from element to element greater than the lanthanoid contraction?',
      ok: '$5f$ electrons are even poorer shielders of nuclear charge than $4f$ electrons',
      d: [
        '$5f$ electrons shield the nuclear charge better than $4f$ electrons',
        'Actinoids have smaller nuclear charge than lanthanoids',
        '$6d$ orbitals contract faster than $4f$ orbitals'
      ],
      sol: 'Because $5f$ orbitals are more spatially diffuse than $4f$ orbitals, their shielding of the increasing nuclear charge is even poorer, resulting in a steeper actinoid contraction.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Which actinoid has NO $5f$ electron in its ground-state electronic configuration?',
      ok: 'Thorium ($\\text{Th}$, $Z = 90$: $[\\text{Rn}]6d^2 7s^2$)',
      d: ['Uranium ($\\text{U}$, $Z = 92$)', 'Neptunium ($\\text{Np}$, $Z = 93$)', 'Protactinium ($\\text{Pa}$, $Z = 91$)'],
      sol: 'Thorium ($Z = 90$) has ground-state configuration $[\\text{Rn}]5f^0 6d^2 7s^2$. (Lawrencium $Z=103$ has $5f^{14} 6d^1 7s^2$.)'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'Which two elements in the $d$-block exhibit the highest oxidation state of $+8$ in their oxides?',
      ok: '$\\text{Ru}$ and $\\text{Os}$ ($\\text{RuO}_4$ and $\\text{OsO}_4$)',
      d: ['$\\text{Mn}$ and $\\text{Tc}$', '$\\text{Cr}$ and $\\text{Mo}$', '$\\text{Fe}$ and $\\text{Co}$'],
      sol: 'Ruthenium ($\\text{RuO}_4$) and Osmium ($\\text{OsO}_4$) in Group 8 achieve the maximum oxidation state of $+8$ in the $d$-block.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Moderate',
      q: 'In the $3d$ series, which two metals show ONLY a single stable non-zero oxidation state?',
      ok: '$\\text{Sc}$ (only $+3$) and $\\text{Zn}$ (only $+2$)',
      d: ['$\\text{Ti}$ and $\\text{Cu}$', '$\\text{Mn}$ and $\\text{Fe}$', '$\\text{Cr}$ and $\\text{Ni}$'],
      sol: 'Scandium forms only $\\text{Sc}^{3+}$ ($[\\text{Ar}]$) and Zinc forms only $\\text{Zn}^{2+}$ ($3d^{10}$); they do not exhibit variable oxidation states.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Moderate',
      q: 'The correct order of oxidizing power among the $d^0$ oxoanions $\\text{VO}_2^+, \\text{Cr}_2\\text{O}_7^{2-},$ and $\\text{MnO}_4^-$ in acidic medium is:',
      ok: '$\\text{VO}_2^+ < \\text{Cr}_2\\text{O}_7^{2-} < \\text{MnO}_4^-$',
      d: [
        '$\\text{MnO}_4^- < \\text{Cr}_2\\text{O}_7^{2-} < \\text{VO}_2^+$',
        '$\\text{Cr}_2\\text{O}_7^{2-} < \\text{VO}_2^+ < \\text{MnO}_4^-$',
        '$\\text{VO}_2^+ < \\text{MnO}_4^- < \\text{Cr}_2\\text{O}_7^{2-}$'
      ],
      sol: 'Stability of the reduced state increases across $\\text{V}^{5+} < \\text{Cr}^{6+} < \\text{Mn}^{7+}$ (with $E^\\circ$: $\\text{VO}_2^+\\approx 1.0\\text{ V} < \\text{Cr}_2\\text{O}_7^{2-} (1.33\\text{ V}) < \\text{MnO}_4^- (1.51\\text{ V})$).'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'Why is $\\text{HCl}$ NOT used to acidify $\\text{KMnO}_4$ in volumetric redox titrations?',
      ok: '$\\text{KMnO}_4$ oxidizes $\\text{Cl}^-$ ions from $\\text{HCl}$ to $\\text{Cl}_2$ gas, introducing error in the titration',
      d: [
        '$\\text{HCl}$ precipitates insoluble $\\text{MnCl}_2$',
        '$\\text{HCl}$ is too weak an acid to provide $\\text{H}^+$ ions',
        '$\\text{KMnO}_4$ forms explosive $\\text{MnO}_3\\text{Cl}$ with dil. $\\text{HCl}$'
      ],
      sol: 'Since $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = +1.51\\text{ V} > E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = +1.36\\text{ V}$, $\\text{KMnO}_4$ oxidizes $\\text{HCl}$ to $\\text{Cl}_2$. Hence dil. $\\text{H}_2\\text{SO}_4$ is used instead.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Easy',
      q: 'In the industrial preparation of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ from chromite ore ($\\text{FeCr}_2\\text{O}_4$), roasting with $\\text{Na}_2\\text{CO}_3$ in excess air first produces:',
      ok: 'Yellow sodium chromate ($\\text{Na}_2\\text{CrO}_4$) and $\\text{Fe}_2\\text{O}_3$',
      d: [
        'Orange $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ directly',
        'Green $\\text{Cr}_2\\text{O}_3$ and $\\text{FeO}$',
        'Blue $\\text{CrO}_5$ and $\\text{Na}_2\\text{O}$'
      ],
      sol: '$4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\rightarrow 8\\text{Na}_2\\text{CrO}_4 (\\text{yellow}) + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$. Acidifying gives $\\text{Na}_2\\text{Cr}_2\\text{O}_7$, which reacts with $\\text{KCl}$ to crystallize less soluble $\\text{K}_2\\text{Cr}_2\\text{O}_7$.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Moderate',
      q: 'Why is $\\text{K}_2\\text{Cr}_2\\text{O}_7$ preferred over $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ as a primary standard in volumetric analysis?',
      ok: '$\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is hygroscopic (absorbs moisture from air), whereas $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is non-hygroscopic and obtained in high purity',
      d: [
        '$\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is insoluble in water',
        '$\\text{K}_2\\text{Cr}_2\\text{O}_7$ is a stronger reducing agent than $\\text{Na}_2\\text{Cr}_2\\text{O}_7$',
        '$\\text{Na}_2\\text{Cr}_2\\text{O}_7$ decomposes at room temperature'
      ],
      sol: 'Primary standards must be non-hygroscopic so they can be weighed accurately. $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is deliquescent/hygroscopic, whereas $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is non-hygroscopic.'
    },
    {
      year: 2023, shift: '2023 Apr S2', diff: 'Moderate',
      q: 'In the $3d$ series, the enthalpy of atomization is LOWEST for:',
      ok: '$\\text{Zn}$ ($126\\text{ kJ mol}^{-1}$)',
      d: ['$\\text{Sc}$', '$\\text{Mn}$', '$\\text{Cu}$'],
      sol: 'Zinc ($3d^{10} 4s^2$) has zero unpaired $d$-electrons available for metallic bonding, giving it the lowest enthalpy of atomization ($126\\text{ kJ mol}^{-1}$) and lowest melting point in the $3d$ series.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Moderate',
      q: 'Which of the following is the correct composition of Brass and Bronze respectively?',
      ok: 'Brass: $\\text{Cu} + \\text{Zn}$; Bronze: $\\text{Cu} + \\text{Sn}$',
      d: [
        'Brass: $\\text{Cu} + \\text{Sn}$; Bronze: $\\text{Cu} + \\text{Zn}$',
        'Brass: $\\text{Cu} + \\text{Ni}$; Bronze: $\\text{Cu} + \\text{Al}$',
        'Brass: $\\text{Fe} + \\text{Cr}$; Bronze: $\\text{Cu} + \\text{Pb}$'
      ],
      sol: 'NCERT alloys: Brass is an alloy of copper and zinc ($\\text{Cu-Zn}$), while Bronze is an alloy of copper and tin ($\\text{Cu-Sn}$).'
    },
    {
      year: 2022, shift: '2022 Jun S1', diff: 'Moderate',
      q: 'When acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ reacts with $\\text{H}_2\\text{O}_2$ in ether, an intense deep-blue colour is formed due to $\\text{CrO}_5$. The oxidation state of $\\text{Cr}$ and the number of peroxy ($\\text{-O-O-}$) linkages in $\\text{CrO}_5$ are:',
      ok: '$+6$ and $2$ peroxy linkages',
      d: ['$+10$ and $0$ peroxy linkages', '$+6$ and $1$ peroxy linkage', '$+5$ and $2$ peroxy linkages'],
      sol: '$\\text{CrO}_5$ has a butterfly structure with one oxo ligand ($=\\text{O}$, $-2$) and two peroxy rings ($4$ peroxy $\\text{O}$ at $-1$ each): $x + (-2) + 4(-1) = 0 \\Rightarrow x = +6$.'
    },
    {
      year: 2022, shift: '2022 Jul S2', diff: 'Moderate',
      q: 'In the $3d$ series, the standard reduction potential $E^\\circ(\\text{M}^{3+}/\\text{M}^{2+})$ is HIGHEST (most positive) for:',
      ok: '$\\text{Co}$ ($+1.97\\text{ V}$)',
      d: ['$\\text{Mn}$ ($+1.57\\text{ V}$)', '$\\text{Fe}$ ($+0.77\\text{ V}$)', '$\\text{Cr}$ ($-0.41\\text{ V}$)'],
      sol: 'NCERT Table 8.4: $E^\\circ(\\text{Co}^{3+}/\\text{Co}^{2+}) = +1.97\\text{ V} > \\text{Mn}^{3+}/\\text{Mn}^{2+}(+1.57\\text{ V}) > \\text{Fe}^{3+}/\\text{Fe}^{2+}(+0.77\\text{ V}) > \\text{V}^{3+}/\\text{V}^{2+}(-0.26\\text{ V}) > \\text{Cr}^{3+}/\\text{Cr}^{2+}(-0.41\\text{ V})$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'Which lanthanoid element is radioactive (man-made/synthetic)?',
      ok: 'Promethium ($\\text{Pm}$, $Z = 61$)',
      d: ['Samarium ($\\text{Sm}$, $Z = 62$)', 'Europium ($\\text{Eu}$, $Z = 63$)', 'Gadolinium ($\\text{Gd}$, $Z = 64$)'],
      sol: 'Promethium ($Z = 61$) is the only radioactive lanthanoid element (all actinoids are radioactive).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Which of the following $3d$-metal oxides is ferromagnetic and used in magnetic recording tapes?',
      ok: '$\\text{CrO}_2$',
      d: ['$\\text{Cr}_2\\text{O}_3$', '$\\text{TiO}_2$', '$\\text{ZnO}$'],
      sol: 'Chromium(IV) oxide ($\\text{CrO}_2$) is a well-known ferromagnetic transition metal oxide (highlighted in NCERT).'
    }
  ];
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: 3d Ions — d^n Config, Unpaired e-, Spin-Only mu & NCERT Color (18 MCQ + 8 Num = 26)
  const dIons = [
    { f: '$\\text{Sc}^{3+}$', z: 21, d: 0, color: 'Colourless' },
    { f: '$\\text{Ti}^{4+}$', z: 22, d: 0, color: 'Colourless' },
    { f: '$\\text{Ti}^{3+}$', z: 22, d: 1, color: 'Purple' },
    { f: '$\\text{V}^{4+}$', z: 23, d: 1, color: 'Blue' },
    { f: '$\\text{V}^{3+}$', z: 23, d: 2, color: 'Green' },
    { f: '$\\text{V}^{2+}$', z: 23, d: 3, color: 'Violet' },
    { f: '$\\text{Cr}^{3+}$', z: 24, d: 3, color: 'Violet' },
    { f: '$\\text{Cr}^{2+}$', z: 24, d: 4, color: 'Blue' },
    { f: '$\\text{Mn}^{3+}$', z: 25, d: 4, color: 'Violet' },
    { f: '$\\text{Mn}^{2+}$', z: 25, d: 5, color: 'Pink' },
    { f: '$\\text{Fe}^{3+}$', z: 26, d: 5, color: 'Yellow' },
    { f: '$\\text{Fe}^{2+}$', z: 26, d: 6, color: 'Green' },
    { f: '$\\text{Co}^{2+}$', z: 27, d: 7, color: 'Pink' },
    { f: '$\\text{Ni}^{2+}$', z: 28, d: 8, color: 'Green' },
    { f: '$\\text{Cu}^{2+}$', z: 29, d: 9, color: 'Blue' },
    { f: '$\\text{Cu}^{+}$', z: 29, d: 10, color: 'Colourless' },
    { f: '$\\text{Zn}^{2+}$', z: 30, d: 10, color: 'Colourless' },
    { f: '$\\text{Ti}^{2+}$', z: 22, d: 2, color: 'Violet' }
  ];
  // 10 MCQs on spin-only magnetic moment mu = sqrt(n(n+2)) BM
  const muMcqIdx = [2, 4, 6, 7, 9, 10, 11, 12, 13, 14];
  const muPool = [0, 1.73, 2.84, 3.87, 4.90, 5.92];
  muMcqIdx.forEach((iIdx, idx) => {
    const ion = dIons[iIdx];
    const n = Math.min(ion.d, 10 - ion.d);
    const mu = Number(fmt(Math.sqrt(n * (n + 2)), 2));
    const tag = nextTag();
    const ok = `$${fmt(mu, 2)}\\text{ BM}$`;
    const dist = muPool
      .filter(v => Math.abs(v - mu) > 0.2)
      .slice(0, 3)
      .map(v => `$${fmt(v, 2)}\\text{ BM}$`);
    out.push(buildMcq({
      id: `${cid}-mu-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Calculate the spin-only magnetic moment ($\\mu = \\sqrt{n(n+2)}\\text{ BM}$) of aqueous ${ion.f} ($Z = ${ion.z}$).`,
      correct: ok,
      distractors: dist,
      solution: `${ion.f} has $3d^{${ion.d}}$ configuration with $n = ${n}$ unpaired electron(s). Thus $\\mu = \\sqrt{${n}(${n} + 2)} = \\sqrt{${n * (n + 2)}} \\approx ${fmt(mu, 2)}\\text{ BM}$.`
    }));
  });
  // 8 MCQs on aqueous colors & iso-magnetic pairs (NCERT Table 8.8)
  const colorMcq = [
    {
      q: 'Which of the following pairs of aqueous ions are BOTH colourless?',
      ok: '$\\text{Sc}^{3+}$ and $\\text{Zn}^{2+}$',
      d: ['$\\text{Ti}^{3+}$ and $\\text{Zn}^{2+}$', '$\\text{Cu}^{2+}$ and $\\text{Sc}^{3+}$', '$\\text{V}^{3+}$ and $\\text{Ti}^{4+}$'],
      sol: '$\\text{Sc}^{3+}$ ($3d^0$) and $\\text{Zn}^{2+}$ ($3d^{10}$) have no partially filled $d$-orbitals for $d\\text{-}d$ transitions, so both are colourless.'
    },
    {
      q: 'Which pair of aqueous ions has the EXACT SAME spin-only magnetic moment?',
      ok: '$\\text{Cr}^{3+}$ and $\\text{Co}^{2+}$',
      d: ['$\\text{Fe}^{2+}$ and $\\text{Fe}^{3+}$', '$\\text{Ni}^{2+}$ and $\\text{Cu}^{2+}$', '$\\text{Mn}^{2+}$ and $\\text{Cr}^{2+}$'],
      sol: '$\\text{Cr}^{3+}$ ($3d^3$) and $\\text{Co}^{2+}$ ($3d^7$, high spin) both have $n = 3$ unpaired electrons, giving $\\mu = \\sqrt{15} \\approx 3.87\\text{ BM}$.'
    },
    {
      q: 'Which pair of aqueous $3d$ ions both exhibit a **green** colour according to NCERT?',
      ok: '$\\text{Fe}^{2+}$ and $\\text{Ni}^{2+}$',
      d: ['$\\text{Mn}^{2+}$ and $\\text{Co}^{2+}$', '$\\text{Cu}^{2+}$ and $\\text{Ti}^{3+}$', '$\\text{Fe}^{3+}$ and $\\text{Cr}^{3+}$'],
      sol: 'Per NCERT Table 8.8, aqueous $\\text{V}^{3+}$, $\\text{Fe}^{2+}$, and $\\text{Ni}^{2+}$ are green, whereas $\\text{Mn}^{2+}$ and $\\text{Co}^{2+}$ are pink.'
    },
    {
      q: 'According to NCERT, the colours of aqueous $\\text{Ti}^{3+}$ ($3d^1$) and $\\text{Cu}^{2+}$ ($3d^9$) ions are respectively:',
      ok: 'Purple and Blue',
      d: ['Colourless and Green', 'Yellow and Pink', 'Green and Violet'],
      sol: 'Aqueous $[\\text{Ti}(\\text{H}_2\\text{O})_6]^{3+}$ is purple ($3d^1$) and aqueous $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ is blue ($3d^9$). Both have $1$ unpaired electron ($\\mu = 1.73\\text{ BM}$).'
    },
    {
      q: 'Which of the following pairs of ions BOTH have $5$ unpaired electrons ($\\mu = 5.92\\text{ BM}$)?',
      ok: '$\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}$',
      d: ['$\\text{Mn}^{3+}$ and $\\text{Fe}^{2+}$', '$\\text{Cr}^{2+}$ and $\\text{Mn}^{2+}$', '$\\text{Fe}^{3+}$ and $\\text{Co}^{3+}$'],
      sol: 'Both $\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}$ are $3d^5$ high-spin ions with $n = 5$ unpaired electrons ($\\mu = \\sqrt{35} = 5.92\\text{ BM}$).'
    },
    {
      q: 'Which of the following pairs of ions BOTH have $n = 2$ unpaired electrons ($\\mu = 2.84\\text{ BM}$)?',
      ok: '$\\text{V}^{3+}$ and $\\text{Ni}^{2+}$',
      d: ['$\\text{V}^{2+}$ and $\\text{Ni}^{2+}$', '$\\text{Ti}^{3+}$ and $\\text{Cu}^{2+}$', '$\\text{Fe}^{2+}$ and $\\text{Co}^{2+}$'],
      sol: '$\\text{V}^{3+}$ ($3d^2$) and $\\text{Ni}^{2+}$ ($3d^8$) each contain $n = 2$ unpaired electrons ($\\mu = \\sqrt{8} = 2.83\\text{-}2.84\\text{ BM}$).'
    },
    {
      q: 'Which of the following ions has the MAXIMUM spin-only magnetic moment among $3d$-series cations?',
      ok: '$\\text{Mn}^{2+}$',
      d: ['$\\text{Cr}^{2+}$', '$\\text{Fe}^{2+}$', '$\\text{Co}^{2+}$'],
      sol: '$\\text{Mn}^{2+}$ ($3d^5$) has the maximum possible $n = 5$ unpaired $d$-electrons, giving $\\mu = \\sqrt{35} = 5.92\\text{ BM}$.'
    },
    {
      q: 'A $3d$-metal dipositive ion $\\text{M}^{2+}$ in aqueous solution has a spin-only magnetic moment of $4.90\\text{ BM}$. The ion $\\text{M}^{2+}$ can be:',
      ok: '$\\text{Fe}^{2+}$ or $\\text{Cr}^{2+}$',
      d: ['$\\text{Mn}^{2+}$ or $\\text{Fe}^{2+}$', '$\\text{Co}^{2+}$ or $\\text{Ni}^{2+}$', '$\\text{V}^{2+}$ or $\\text{Cr}^{2+}$'],
      sol: '$\\mu = \\sqrt{n(n+2)} = 4.90 \\Rightarrow n = 4$ unpaired electrons, which corresponds to $3d^4$ ($\\text{Cr}^{2+}$) or $3d^6$ ($\\text{Fe}^{2+}$).'
    }
  ];
  colorMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-col-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  // 8 Numerical Section-B questions on mu, unpaired electrons, colorless count
  const dNum = [
    {
      q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $\\text{Fe}^{2+}$ ($Z = 26$) in aqueous solution.',
      ans: Number(fmt(Math.sqrt(4 * 6), 2)),
      sol: '$\\text{Fe}^{2+}$ has $3d^6$ configuration ($n = 4$ unpaired electrons). $\\mu = \\sqrt{4(4+2)} = \\sqrt{24} = 4.90\\text{ BM}$.'
    },
    {
      q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $\\text{Mn}^{2+}$ ($Z = 25$) in aqueous solution.',
      ans: Number(fmt(Math.sqrt(5 * 7), 2)),
      sol: '$\\text{Mn}^{2+}$ is $3d^5$ ($n = 5$). $\\mu = \\sqrt{5 \\times 7} = \\sqrt{35} = 5.92\\text{ BM}$.'
    },
    {
      q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $\\text{Cr}^{3+}$ ($Z = 24$) in aqueous solution.',
      ans: Number(fmt(Math.sqrt(3 * 5), 2)),
      sol: '$\\text{Cr}^{3+}$ is $3d^3$ ($n = 3$). $\\mu = \\sqrt{3 \\times 5} = \\sqrt{15} = 3.87\\text{ BM}$.'
    },
    {
      q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $\\text{Ni}^{2+}$ ($Z = 28$) in aqueous solution.',
      ans: Number(fmt(Math.sqrt(2 * 4), 2)),
      sol: '$\\text{Ni}^{2+}$ is $3d^8$ ($n = 2$). $\\mu = \\sqrt{2 \\times 4} = \\sqrt{8} = 2.83\\text{ BM}$.'
    },
    {
      q: 'How many of the following aqueous ions are **colourless**?<br>$\\text{Sc}^{3+}, \\text{Ti}^{4+}, \\text{Ti}^{3+}, \\text{V}^{3+}, \\text{Cu}^+, \\text{Cu}^{2+}, \\text{Zn}^{2+}, \\text{Mn}^{2+}$',
      ans: 4,
      sol: 'Colourless ions ($d^0$ or $d^{10}$): $\\text{Sc}^{3+}(d^0), \\text{Ti}^{4+}(d^0), \\text{Cu}^+(d^{10}), \\text{Zn}^{2+}(d^{10})$ (total $= 4$).'
    },
    {
      q: 'What is the total number of unpaired electrons in the ground-state gaseous $\\text{Cr}$ atom ($Z = 24$)?',
      ans: 6,
      sol: 'Ground-state $\\text{Cr}$ is $[\\text{Ar}]3d^5 4s^1$, which has $5 + 1 = 6$ unpaired electrons (the maximum in the $3d$ series!).'
    },
    {
      q: 'Find the sum of the number of unpaired electrons present in aqueous $\\text{V}^{2+}, \\text{Fe}^{3+},$ and $\\text{Cu}^{2+}$.',
      ans: 3 + 5 + 1,
      sol: 'Unpaired electrons: $\\text{V}^{2+}(3d^3 \\Rightarrow 3)$, $\\text{Fe}^{3+}(3d^5 \\Rightarrow 5)$, $\\text{Cu}^{2+}(3d^9 \\Rightarrow 1)$. Sum $= 3 + 5 + 1 = 9$.'
    },
    {
      q: 'How many of the following aqueous ions have a spin-only magnetic moment of $1.73\\text{ BM}$ ($n = 1$)?<br>$\\text{Ti}^{3+}, \\text{V}^{4+}, \\text{Cu}^{2+}, \\text{Cu}^+, \\text{Sc}^{3+}, \\text{MnO}_4^{2-}$',
      ans: 4,
      sol: '$n = 1$ ($\\mu = \\sqrt{3} = 1.73\\text{ BM}$): $\\text{Ti}^{3+}(d^1), \\text{V}^{4+}(d^1), \\text{Cu}^{2+}(d^9), \\text{MnO}_4^{2-}(d^1)$ (total $= 4$). $\\text{Cu}^+$ and $\\text{Sc}^{3+}$ have $n = 0$.'
    }
  ];
  dNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-dnum-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 3. Generator 2: KMnO4 & K2Cr2O7 Redox Stoichiometry & n-Factors (10 MCQ + 8 Num = 18)
  const redoxTable = [
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$)', nOx: 5, red: '$\\text{Fe}^{2+}$ (to $\\text{Fe}^{3+}$)', nRed: 1, molRed: 10 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{C}_2\\text{O}_4^{2-}$ (to $\\text{CO}_2$)', nRed: 2, molRed: 5 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{I}^-$ (to $\\text{I}_2$)', nRed: 1, molRed: 5 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{FeC}_2\\text{O}_4$ (to $\\text{Fe}^{3+} + \\text{CO}_2$)', nRed: 3, molRed: 5 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{NO}_2^-$ (to $\\text{NO}_3^-$)', nRed: 2, molRed: 10 },
    { ox: '$\\text{KMnO}_4$', med: 'neutral/faintly alkaline medium ($\\text{MnO}_4^- \\to \\text{MnO}_2$)', nOx: 3, red: '$\\text{I}^-$ (to $\\text{IO}_3^-$)', nRed: 6, molRed: 1 },
    { ox: '$\\text{KMnO}_4$', med: 'neutral/faintly alkaline medium ($\\text{MnO}_4^- \\to \\text{MnO}_2$)', nOx: 3, red: '$\\text{S}_2\\text{O}_3^{2-}$ (to $\\text{SO}_4^{2-}$)', nRed: 8, molRed: 3 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium ($\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$)', nOx: 6, red: '$\\text{Fe}^{2+}$ (to $\\text{Fe}^{3+}$)', nRed: 1, molRed: 12 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium', nOx: 6, red: '$\\text{FeC}_2\\text{O}_4$ (to $\\text{Fe}^{3+} + \\text{CO}_2$)', nRed: 3, molRed: 4 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium', nOx: 6, red: '$\\text{H}_2\\text{S}$ (to $\\text{S}$)', nRed: 2, molRed: 6 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium', nOx: 6, red: '$\\text{Sn}^{2+}$ (to $\\text{Sn}^{4+}$)', nRed: 2, molRed: 9 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{SO}_3^{2-}$ (to $\\text{SO}_4^{2-}$)', nRed: 2, molRed: 15 },
    { ox: '$\\text{KMnO}_4$', med: 'neutral/faintly alkaline medium', nOx: 3, red: '$\\text{Mn}^{2+}$ (to $\\text{MnO}_2$)', nRed: 2, molRed: 3 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium', nOx: 6, red: '$\\text{I}^-$ (to $\\text{I}_2$)', nRed: 1, molRed: 18 },
    { ox: '$\\text{KMnO}_4$', med: 'acidic medium', nOx: 5, red: '$\\text{H}_2\\text{S}$ (to $\\text{S}$)', nRed: 2, molRed: 5 },
    { ox: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$', med: 'acidic medium', nOx: 6, red: '$\\text{SO}_3^{2-}$ (to $\\text{SO}_4^{2-}$)', nRed: 2, molRed: 12 }
  ];
  redoxTable.slice(0, 8).forEach((r, idx) => {
    const tag = nextTag();
    const molOx = Number(fmt((r.molRed * r.nRed) / r.nOx, 2));
    const opts = numericOptions(molOx, '\\text{mol}', [0.5, 2, 1.5, 3], 2);
    out.push(buildMcq({
      id: `${cid}-redox-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `How many moles of ${r.ox} are required to completely oxidize $${r.molRed}\\text{ mol}$ of ${r.red} in ${r.med}?`,
      correct: opts.correct,
      distractors: opts.distractors,
      solution: `By equivalence: $n_{\\text{ox}} \\times \\text{mol}_{\\text{ox}} = n_{\\text{red}} \\times \\text{mol}_{\\text{red}} \\Rightarrow ${r.nOx} \\times \\text{mol}_{\\text{ox}} = ${r.nRed} \\times ${r.molRed} \\Rightarrow \\text{mol}_{\\text{ox}} = ${fmt(molOx, 2)}\\text{ mol}$.`
    }));
  });
  // 2 conceptual KMnO4 medium MCQs
  out.push(buildMcq({
    id: `${cid}-redox-9`, chapterId: cid, subject: 'chemistry', ...nextTag(), diff: 'Moderate',
    question: 'When $\\text{KMnO}_4$ oxidizes $\\text{KI}$ in (i) acidic medium and (ii) faintly alkaline/neutral medium, the iodine-containing products are respectively:',
    correct: '$\\text{I}_2$ and $\\text{IO}_3^-$',
    distractors: ['$\\text{IO}_3^-$ and $\\text{I}_2$', '$\\text{I}_2$ and $\\text{IO}_4^-$', '$\\text{IO}^-$ and $\\text{I}_2$'],
    solution: 'Acidic: $2\\text{MnO}_4^- + 10\\text{I}^- + 16\\text{H}^+ \\rightarrow 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}$. Neutral/faintly alkaline: $2\\text{MnO}_4^- + \\text{I}^- + \\text{H}_2\\text{O} \\rightarrow 2\\text{MnO}_2 + \\text{IO}_3^- + 2\\text{OH}^-$.'
  }));
  out.push(buildMcq({
    id: `${cid}-redox-10`, chapterId: cid, subject: 'chemistry', ...nextTag(), diff: 'Easy',
    question: 'The equivalent weights of $\\text{KMnO}_4$ (molar mass $M$) in acidic, neutral, and strongly alkaline media are respectively:',
    correct: '$\\frac{M}{5}, \\frac{M}{3}, \\frac{M}{1}$',
    distractors: ['$\\frac{M}{5}, \\frac{M}{2}, \\frac{M}{1}$', '$\\frac{M}{7}, \\frac{M}{4}, \\frac{M}{6}$', '$\\frac{M}{3}, \\frac{M}{5}, \\frac{M}{1}$'],
    solution: 'Change in oxidation state of $\\text{Mn}$ ($+7$): acidic $\\to \\text{Mn}^{2+}$ ($n=5$), neutral/faintly alkaline $\\to \\text{MnO}_2$ ($n=3$), strongly alkaline $\\to \\text{MnO}_4^{2-}$ ($n=1$).'
  }));
  // 8 Numerical stoichiometry questions from redoxTable.slice(8, 16)
  redoxTable.slice(8, 16).forEach((r, idx) => {
    const tag = nextTag();
    const molOx = Number(fmt((r.molRed * r.nRed) / r.nOx, 2));
    out.push(buildNum({
      id: `${cid}-redox-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `How many moles of ${r.ox} are required to completely oxidize $${r.molRed}\\text{ mol}$ of ${r.red} in ${r.med}?`,
      answer: molOx,
      solution: `$n_{\\text{ox}} = ${r.nOx}$, $n_{\\text{red}} = ${r.nRed}$. Moles of ${r.ox} $= \\frac{${r.molRed} \\times ${r.nRed}}{${r.nOx}} = ${fmt(molOx, 2)}$.`
    }));
  });

  // 4. Generator 3: Lanthanoid & Actinoid Configurations, Unpaired e- & Color Pairs (10 MCQ + 4 Num = 14)
  const lnIons = [
    { f: '$\\text{La}^{3+}$', z: 57, fn: 0, color: 'Colourless' },
    { f: '$\\text{Ce}^{4+}$', z: 58, fn: 0, color: 'Colourless' },
    { f: '$\\text{Ce}^{3+}$', z: 58, fn: 1, color: 'Colourless' },
    { f: '$\\text{Pr}^{3+}$', z: 59, fn: 2, color: 'Green' },
    { f: '$\\text{Nd}^{3+}$', z: 60, fn: 3, color: 'Lilac' },
    { f: '$\\text{Sm}^{3+}$', z: 62, fn: 5, color: 'Yellow' },
    { f: '$\\text{Eu}^{2+}$', z: 63, fn: 7, color: 'Pale yellow/colourless' },
    { f: '$\\text{Gd}^{3+}$', z: 64, fn: 7, color: 'Colourless' },
    { f: '$\\text{Tb}^{4+}$', z: 65, fn: 7, color: 'Brownish' },
    { f: '$\\text{Dy}^{3+}$', z: 66, fn: 9, color: 'Yellow' },
    { f: '$\\text{Yb}^{2+}$', z: 70, fn: 14, color: 'Colourless' },
    { f: '$\\text{Lu}^{3+}$', z: 71, fn: 14, color: 'Colourless' }
  ];
  lnIons.slice(0, 10).forEach((ln, idx) => {
    const tag = nextTag();
    const unp = Math.min(ln.fn, 14 - ln.fn);
    const ok = `$[\\text{Xe}]4f^{${ln.fn}}$ ($${unp}$ unpaired $e^-$)`;
    const fCands = [...new Set([ln.fn - 1, ln.fn + 1, ln.fn + 2, ln.fn - 2, 7, 0, 14].filter(x => x >= 0 && x <= 14 && x !== ln.fn))];
    const [f1, f2, f3] = fCands;
    out.push(buildMcq({
      id: `${cid}-ln-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `What is the $4f$ electronic configuration and number of unpaired electrons in the lanthanoid ion ${ln.f} ($Z = ${ln.z}$)?`,
      correct: ok,
      distractors: [
        `$[\\text{Xe}]4f^{${f1}}$ ($${Math.min(f1, 14 - f1)}$ unpaired $e^-$)`,
        `$[\\text{Xe}]4f^{${f2}}$ ($${Math.min(f2, 14 - f2)}$ unpaired $e^-$)`,
        `$[\\text{Xe}]4f^{${f3}}$ ($${Math.min(f3, 14 - f3)}$ unpaired $e^-$)`
      ],
      solution: `Removing valence $6s$ (and $5d$/$4f$) electrons from $Z = ${ln.z}$ gives ${ln.f} $= [\\text{Xe}]4f^{${ln.fn}}$, which has $\\min(${ln.fn}, 14 - ${ln.fn}) = ${unp}$ unpaired electron(s).`
    }));
  });
  const lnNum = [
    { q: 'What is the number of unpaired $4f$ electrons in $\\text{Gd}^{3+}$ ($Z = 64$)?', ans: 7, sol: '$\\text{Gd} = [\\text{Xe}]4f^7 5d^1 6s^2 \\Rightarrow \\text{Gd}^{3+} = [\\text{Xe}]4f^7$, which has $7$ unpaired electrons (maximum among $\\text{Ln}^{3+}$).' },
    { q: 'How many of the following lanthanoid ions are **diamagnetic**?<br>$\\text{La}^{3+}, \\text{Ce}^{4+}, \\text{Ce}^{3+}, \\text{Eu}^{2+}, \\text{Gd}^{3+}, \\text{Yb}^{2+}, \\text{Lu}^{3+}$', ans: 4, sol: 'Diamagnetic ($4f^0$ or $4f^{14}$): $\\text{La}^{3+}(f^0), \\text{Ce}^{4+}(f^0), \\text{Yb}^{2+}(f^{14}), \\text{Lu}^{3+}(f^{14})$ (total $= 4$).' },
    { q: 'Find the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $\\text{Eu}^{2+}$ ($Z = 63$, $4f^7$).', ans: Number(fmt(Math.sqrt(7 * 9), 2)), sol: '$\\text{Eu}^{2+}$ has $4f^7$ ($n = 7$ unpaired electrons). Spin-only $\\mu = \\sqrt{7(7+2)} = \\sqrt{63} = 7.94\\text{ BM}$.' },
    { q: 'What is the maximum oxidation state exhibited by Neptunium ($\\text{Np}$) and Plutonium ($\\text{Pu}$) in the actinoid series?', ans: 7, sol: 'Both $\\text{Np}$ and $\\text{Pu}$ exhibit a maximum oxidation state of $+7$ in the actinoid series (e.g., $\\text{NpO}_5^{3-}$).' }
  ];
  lnNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-ln-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 5. Generator 4: Structures & Max Oxidation States of 3d Compounds (10 MCQ + 4 Num = 14)
  const strMcq = [
    {
      q: 'In the dichromate ion ($\\text{Cr}_2\\text{O}_7^{2-}$), the number of equivalent terminal $\\text{Cr-O}$ bonds and the $\\text{Cr-O-Cr}$ bond angle are respectively:',
      ok: '$6$ equivalent terminal $\\text{Cr-O}$ bonds ($163\\text{ pm}$) and $\\angle\\text{Cr-O-Cr} = 126^\\circ$',
      d: [
        '$8$ equivalent $\\text{Cr-O}$ bonds and $\\angle\\text{Cr-O-Cr} = 180^\\circ$',
        '$4$ equivalent terminal $\\text{Cr-O}$ bonds and $\\angle\\text{Cr-O-Cr} = 109.5^\\circ$',
        '$6$ equivalent terminal $\\text{Cr-O}$ bonds and $\\angle\\text{Cr-O-Cr} = 90^\\circ$'
      ],
      sol: 'NCERT structure of $\\text{Cr}_2\\text{O}_7^{2-}$: two corner-sharing $\\text{CrO}_4$ tetrahedra with $6$ equivalent terminal $\\text{Cr-O}$ bonds ($163\\text{ pm}$), $2$ longer bridging $\\text{Cr-O}$ bonds ($179\\text{ pm}$), and $\\angle\\text{Cr-O-Cr} = 126^\\circ$.'
    },
    {
      q: 'The structure of $\\text{Mn}_2\\text{O}_7$ (a green oil) consists of:',
      ok: 'Two $\\text{MnO}_4$ tetrahedra sharing a corner oxygen atom ($1$ $\\text{Mn-O-Mn}$ bridge and $6$ terminal $\\text{Mn=O}$ bonds)',
      d: [
        'A direct $\\text{Mn-Mn}$ bond with $7$ terminal oxygens',
        'Two square planar $\\text{MnO}_4$ units linked by a peroxy bridge',
        'An ionic lattice of $\\text{Mn}^{7+}$ and $\\text{O}^{2-}$'
      ],
      sol: '$\\text{Mn}_2\\text{O}_7$ is covalent and isostructural with $\\text{Cr}_2\\text{O}_7^{2-}$: two tetrahedra sharing one bridging oxygen atom.'
    },
    {
      q: 'Among $3d$-metal halides, why is $\\text{CuI}_2$ NOT known (unstable) whereas $\\text{CuF}_2$ and $\\text{CuCl}_2$ are stable?',
      ok: '$\\text{Cu}^{2+}$ oxidizes $\\text{I}^-$ to $\\text{I}_2$, forming insoluble $\\text{Cu}_2\\text{I}_2$',
      d: [
        '$\\text{I}^-$ is too small to coordinate $\\text{Cu}^{2+}$',
        '$\\text{CuI}_2$ sublimes below $0^\\circ\\text{C}$',
        '$\\text{I}^-$ oxidizes $\\text{Cu}^{2+}$ to $\\text{Cu}^{3+}$'
      ],
      sol: '$2\\text{Cu}^{2+} + 4\\text{I}^- \\rightarrow \\text{Cu}_2\\text{I}_2(s) + \\text{I}_2$. This redox reaction is also the basis of iodometric estimation of copper.'
    },
    {
      q: 'Which of the following is the correct order of melting points among $\\text{Cr, Mn, Fe,}$ and $\\text{Zn}$?',
      ok: '$\\text{Cr} > \\text{Fe} > \\text{Mn} > \\text{Zn}$',
      d: [
        '$\\text{Mn} > \\text{Cr} > \\text{Fe} > \\text{Zn}$',
        '$\\text{Fe} > \\text{Mn} > \\text{Cr} > \\text{Zn}$',
        '$\\text{Zn} > \\text{Mn} > \\text{Fe} > \\text{Cr}$'
      ],
      sol: 'In the $3d$ series, $\\text{Cr}$ ($2180\\text{ K}$) has the highest melting point, followed by $\\text{V}$ and $\\text{Fe}$ ($1811\\text{ K}$), while $\\text{Mn}$ ($1519\\text{ K}$) dips anomalously and $\\text{Zn}$ ($693\\text{ K}$) is lowest.'
    },
    {
      q: 'Which of the following $3d$ elements has the HIGHEST density in the $3d$ series?',
      ok: '$\\text{Cu}$ ($8.9\\text{ g cm}^{-3}$)',
      d: ['$\\text{Zn}$ ($7.1\\text{ g cm}^{-3}$)', '$\\text{Fe}$ ($7.9\\text{ g cm}^{-3}$)', '$\\text{Cr}$ ($7.2\\text{ g cm}^{-3}$)'],
      sol: 'Density increases from $\\text{Sc}$ ($3.43$) across to $\\text{Cu}$ ($8.9\\text{ g cm}^{-3}$, highest in $3d$ series) and then drops at $\\text{Zn}$ ($7.1$) due to expansion of metallic radius.'
    },
    {
      q: 'In the $3d$ series, atomic radii decrease from $\\text{Sc}$ to $\\text{Cr}$, remain nearly constant from $\\text{Mn}$ to $\\text{Ni}$, and then INCREASE slightly at $\\text{Cu}$ and $\\text{Zn}$ because:',
      ok: 'Toward the end of the series ($d^9, d^{10}$), inter-electronic repulsion among paired $3d$ electrons outweighs the increase in nuclear charge',
      d: [
        'Nuclear charge decreases from $\\text{Ni}$ to $\\text{Zn}$',
        '$4p$ orbitals start filling at $\\text{Cu}$',
        'Lanthanoid contraction reverses at $\\text{Cu}$'
      ],
      sol: 'In $\\text{Cu}$ ($3d^{10} 4s^1$) and $\\text{Zn}$ ($3d^{10} 4s^2$), strong electron–electron repulsion in the fully filled $3d^{10}$ shell expands the electron cloud slightly.'
    },
    {
      q: 'Why do transition metals readily form alloys with one another?',
      ok: 'They have very similar atomic radii (within about $15\\%$) and similar crystal structures, allowing mutual substitution in the metallic lattice',
      d: [
        'They all have identical oxidation states',
        'They form covalent $\\pi$-bonds between different metal atoms',
        'They have very low melting points'
      ],
      sol: 'Hume-Rothery / NCERT rule: because transition metals possess nearly identical metallic radii (within $\\sim 15\\%$), atoms of one metal can easily substitute into the crystal lattice of another.'
    },
    {
      q: 'When $\\text{H}_2\\text{S}$ gas is passed through an acidified solution of $\\text{K}_2\\text{Cr}_2\\text{O}_7$, the solution turns green and a pale yellow turbidity appears due to the formation of:',
      ok: '$\\text{Cr}^{3+}$ (green) and elemental $\\text{S}$ (pale yellow)',
      d: [
        '$\\text{CrS}$ (black) and $\\text{SO}_2$',
        '$\\text{CrO}_4^{2-}$ (yellow) and $\\text{H}_2\\text{SO}_4$',
        '$\\text{Cr}^{2+}$ (blue) and $\\text{SO}_4^{2-}$'
      ],
      sol: '$\\text{Cr}_2\\text{O}_7^{2-} + 3\\text{H}_2\\text{S} + 8\\text{H}^+ \\rightarrow 2\\text{Cr}^{3+} (\\text{green}) + 3\\text{S}\\downarrow (\\text{yellow}) + 7\\text{H}_2\\text{O}$.'
    },
    {
      q: 'Which of the following elements is the heaviest/densest element in the entire $d$-block (and highest melting point metal respectively)?',
      ok: 'Densest: $\\text{Os}$ (and $\\text{Ir}$); Highest melting point metal: $\\text{W}$ (Tungsten)',
      d: [
        'Densest: $\\text{Fe}$; Highest melting point: $\\text{Cr}$',
        'Densest: $\\text{Hg}$; Highest melting point: $\\text{Os}$',
        'Densest: $\\text{Pt}$; Highest melting point: $\\text{Mo}$'
      ],
      sol: 'Osmium ($22.59\\text{ g cm}^{-3}$) is the densest element, and Tungsten ($\\text{W}$, $3695\\text{ K}$) has the highest melting point among all metals.'
    },
    {
      q: 'The reaction of $\\text{Ln}$ (lanthanoid metal) with (i) $\\text{N}_2$ on heating and (ii) $\\text{C}$ at $2773\\text{ K}$ gives respectively:',
      ok: '$\\text{LnN}$ and $\\text{LnC}_2$',
      d: [
        '$\\text{Ln}_3\\text{N}_2$ and $\\text{Ln}_4\\text{C}_3$',
        '$\\text{LnN}_3$ and $\\text{LnC}$',
        '$\\text{Ln}_2\\text{N}_3$ and $\\text{Ln}_2\\text{C}$'
      ],
      sol: 'NCERT Fig. 8.5 chemical reactions of lanthanoids: heating with $\\text{N}_2$ gives $\\text{LnN}$, with $\\text{C}$ at $2773\\text{ K}$ gives $\\text{LnC}_2$, with $\\text{S}$ gives $\\text{Ln}_2\\text{S}_3$, and with $\\text{H}_2\\text{O}$ gives $\\text{Ln(OH)}_3 + \\text{H}_2$.'
    }
  ];
  strMcq.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-str-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const strNum = [
    { q: 'How many equivalent terminal $\\text{Cr-O}$ bonds are present in one dichromate ion ($\\text{Cr}_2\\text{O}_7^{2-}$)?', ans: 6, sol: '$\\text{Cr}_2\\text{O}_7^{2-}$ has $6$ equivalent terminal $\\text{Cr-O}$ bonds ($163\\text{ pm}$) and $2$ longer bridging $\\text{Cr-O}$ bonds ($179\\text{ pm}$).' },
    { q: 'What is the sum of the highest common oxidation states exhibited by $\\text{Sc}, \\text{Ti}, \\text{V}, \\text{Cr},$ and $\\text{Mn}$ in their oxides?', ans: 3 + 4 + 5 + 6 + 7, sol: 'Highest oxide oxidation states: $\\text{Sc}_2\\text{O}_3(+3)$, $\\text{TiO}_2(+4)$, $\\text{V}_2\\text{O}_5(+5)$, $\\text{CrO}_3(+6)$, $\\text{Mn}_2\\text{O}_7(+7)$. Sum $= 3 + 4 + 5 + 6 + 7 = 25$.' },
    { q: 'How many peroxy ($\\text{-O-O-}$) linkages are present in one molecule of chromium(VI) peroxide ($\\text{CrO}_5$)?', ans: 2, sol: '$\\text{CrO}_5$ has a butterfly structure containing $2$ peroxy ($\\text{-O-O-}$) rings and $1$ oxo ($\\text{Cr=O}$) bond.' },
    { q: 'How many electrons are transferred per mole of $\\text{Cr}_2\\text{O}_7^{2-}$ when it acts as an oxidizing agent in acidic medium ($\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$)?', ans: 6, sol: 'Each of the two $\\text{Cr}(+6)$ atoms gains $3$ electrons to become $\\text{Cr}(+3)$: $2 \\times 3 = 6$ electrons ($n$-factor $= 6$).' }
  ];
  strNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-str-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  return out;
}

// ============================================================================
// CHAPTER 5: chem-coordination — Coordination Compounds
// ============================================================================
function buildCoordination() {
  const out = [];
  const cid = 'chem-coordination';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT & Statement I/II MCQs (30)
  const hc = [
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In the brown ring complex $[\\text{Fe}(\\text{H}_2\\text{O})_5(\\text{NO})]\\text{SO}_4$, the oxidation state of iron and the number of unpaired electrons on iron are respectively:',
      ok: '$+1$ and $3$ unpaired electrons ($\\mu \\approx 3.87\\text{ BM}$)',
      d: [
        '$+2$ and $4$ unpaired electrons',
        '$+3$ and $5$ unpaired electrons',
        '$+2$ and $0$ unpaired electrons'
      ],
      sol: 'In the brown ring complex, $\\text{NO}$ transfers an electron to $\\text{Fe}^{2+}$ and coordinates as nitrosonium $\\text{NO}^+$, leaving $\\text{Fe}$ in $+1$ state ($3d^7$, high spin with weak-field $\\text{H}_2\\text{O}$) with $3$ unpaired electrons ($\\mu = \\sqrt{15} = 3.87\\text{ BM}$).'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'Given below are two statements:<br><b>Statement I:</b> $[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$ and $[\\text{Co}(\\text{ox})_3]^{3-}$ are diamagnetic low-spin ($d^2sp^3$) complexes.<br><b>Statement II:</b> With $\\text{Co}^{3+}$ ($3d^6$), oxygen-donor ligands like $\\text{H}_2\\text{O}$ and $\\text{C}_2\\text{O}_4^{2-}$ produce a sufficiently large $\\Delta_o > P$ to pair all six $d$-electrons in $t_{2g}^6$.',
      ok: 'Both Statement I and Statement II are true, and Statement II is the correct explanation of Statement I',
      d: [
        'Statement I is true, but Statement II is false',
        'Statement I is false, but Statement II is true',
        'Both Statement I and Statement II are false'
      ],
      sol: 'A classic NCERT/JEE favourite: for $\\text{Co}^{3+}$ ($d^6$), $\\text{H}_2\\text{O}$ and $\\text{ox}^{2-}$ act as strong-field ligands ($\\Delta_o > P$), giving diamagnetic $t_{2g}^6 e_g^0$ ($d^2sp^3$). Only weaker halide ligands like $\\text{F}^-$ in $[\\text{CoF}_6]^{3-}$ give high-spin paramagnetic ($sp^3d^2$, $4$ unpaired $e^-$).'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'The correct order of $\\text{C-O}$ bond length in the isoelectronic metal carbonyls $[\\text{V}(\\text{CO})_6]^-$, $[\\text{Cr}(\\text{CO})_6]$, and $[\\text{Mn}(\\text{CO})_6]^+$ is:',
      ok: '$[\\text{V}(\\text{CO})_6]^- > [\\text{Cr}(\\text{CO})_6] > [\\text{Mn}(\\text{CO})_6]^+$',
      d: [
        '$[\\text{Mn}(\\text{CO})_6]^+ > [\\text{Cr}(\\text{CO})_6] > [\\text{V}(\\text{CO})_6]^-$',
        '$[\\text{Cr}(\\text{CO})_6] > [\\text{V}(\\text{CO})_6]^- > [\\text{Mn}(\\text{CO})_6]^+$',
        '$[\\text{V}(\\text{CO})_6]^- = [\\text{Cr}(\\text{CO})_6] = [\\text{Mn}(\\text{CO})_6]^+$'
      ],
      sol: 'Greater negative charge on the metal increases $d_\\pi \\to \\pi^*_{\\text{CO}}$ synergic back-bonding into the antibonding $\\pi^*$ orbital of $\\text{CO}$, lowering $\\text{C-O}$ bond order and lengthening the $\\text{C-O}$ bond: $[\\text{V}(\\text{CO})_6]^- > [\\text{Cr}(\\text{CO})_6] > [\\text{Mn}(\\text{CO})_6]^+$.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'The correct order of $\\text{M-C}$ bond strength (and $\\text{C-O}$ bond length) among $[\\text{Fe}(\\text{CO})_4]^{2-}$, $[\\text{Co}(\\text{CO})_4]^-$, and $[\\text{Ni}(\\text{CO})_4]$ is:',
      ok: '$[\\text{Fe}(\\text{CO})_4]^{2-} > [\\text{Co}(\\text{CO})_4]^- > [\\text{Ni}(\\text{CO})_4]$',
      d: [
        '$[\\text{Ni}(\\text{CO})_4] > [\\text{Co}(\\text{CO})_4]^- > [\\text{Fe}(\\text{CO})_4]^{2-}$',
        '$[\\text{Co}(\\text{CO})_4]^- > [\\text{Fe}(\\text{CO})_4]^{2-} > [\\text{Ni}(\\text{CO})_4]$',
        '$[\\text{Ni}(\\text{CO})_4] > [\\text{Fe}(\\text{CO})_4]^{2-} > [\\text{Co}(\\text{CO})_4]^-$'
      ],
      sol: 'Higher negative charge on the central metal ($\text{Fe}^{2-} > \text{Co}^- > \text{Ni}^0$) strengthens $\\pi$-back-bonding, which strengthens the $\\text{M-C}$ bond and weakens/lengthens the $\\text{C-O}$ bond.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'According to the spectrochemical series, the correct order of increasing crystal field splitting energy ($\\Delta_o$) for the ligands $\\text{Cl}^-, \\text{H}_2\\text{O}, \\text{NH}_3, \\text{en}, \\text{CN}^-$ is:',
      ok: '$\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^-$',
      d: [
        '$\\text{CN}^- < \\text{en} < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{Cl}^-$',
        '$\\text{Cl}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{en} < \\text{CN}^-$',
        '$\\text{H}_2\\text{O} < \\text{Cl}^- < \\text{NH}_3 < \\text{CN}^- < \\text{en}$'
      ],
      sol: 'NCERT spectrochemical series: $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'The correct order of wavelength of light absorbed ($\\lambda_{\\text{abs}}$) by the complexes $[\\text{Co}(\\text{NH}_3)_6]^{3+}$, $[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$, and $[\\text{Co}(\\text{CN})_6]^{3-}$ is:',
      ok: '$[\\text{Co}(\\text{CN})_6]^{3-} < [\\text{Co}(\\text{NH}_3)_6]^{3+} < [\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$',
      d: [
        '$[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+} < [\\text{Co}(\\text{NH}_3)_6]^{3+} < [\\text{Co}(\\text{CN})_6]^{3-}$',
        '$[\\text{Co}(\\text{NH}_3)_6]^{3+} < [\\text{Co}(\\text{CN})_6]^{3-} < [\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$',
        '$[\\text{Co}(\\text{CN})_6]^{3-} < [\\text{Co}(\\text{H}_2\\text{O})_6]^{3+} < [\\text{Co}(\\text{NH}_3)_6]^{3+}$'
      ],
      sol: 'Since $\\Delta_o = \\frac{hc}{\\lambda_{\\text{abs}}}$, stronger ligand field means larger $\\Delta_o$ and SHORTER absorbed wavelength $\\lambda_{\\text{abs}}$. Ligand strength $\\text{CN}^- > \\text{NH}_3 > \\text{H}_2\\text{O}$, so $\\lambda_{\\text{abs}}$ follows $\\text{CN}^- < \\text{NH}_3 < \\text{H}_2\\text{O}$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'Which of the following pairs of complexes exhibits **ionization isomerism**?',
      ok: '$[\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{Br}$ and $[\\text{Co}(\\text{NH}_3)_5\\text{Br}]\\text{SO}_4$',
      d: [
        '$[\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co}(\\text{NH}_3)_5(\\text{ONO})]\\text{Cl}_2$',
        '$[\\text{Co}(\\text{NH}_3)_6][\\text{Cr}(\\text{CN})_6]$ and $[\\text{Cr}(\\text{NH}_3)_6][\\text{Co}(\\text{CN})_6]$',
        '$[\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3$ and $[\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$'
      ],
      sol: '$[\\text{Co}(\\text{NH}_3)_5(\\text{SO}_4)]\\text{Br}$ gives pale yellow $\\text{AgBr}$ with $\\text{AgNO}_3$, whereas $[\\text{Co}(\\text{NH}_3)_5\\text{Br}]\\text{SO}_4$ gives white $\\text{BaSO}_4$ with $\\text{BaCl}_2$ — classic ionization isomers.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Easy',
      q: 'The yellow isomer $[\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and the red isomer $[\\text{Co}(\\text{NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ are examples of:',
      ok: 'Linkage isomerism (due to the ambidentate $\\text{NO}_2^-$ ligand)',
      d: ['Coordination isomerism', 'Ionization isomerism', 'Geometrical isomerism'],
      sol: 'Ambidentate $\\text{NO}_2^-$ can coordinate through $\\text{N}$ ($-\\text{NO}_2$, yellow) or through $\\text{O}$ ($-\\text{ONO}$, red), giving linkage isomers.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Which isomer of $[\\text{Co}(\\text{en})_2\\text{Cl}_2]^+$ is optically active?',
      ok: 'Only the *cis*-isomer (exists as a $d/l$ enantiomeric pair); the *trans*-isomer is optically inactive',
      d: [
        'Only the *trans*-isomer is optically active',
        'Both *cis*- and *trans*-isomers are optically active',
        'Neither *cis*- nor *trans*-isomer is optically active'
      ],
      sol: 'The *trans*-isomer possesses a plane of symmetry (superimposable mirror image, optically inactive), whereas the *cis*-isomer lacks any plane/centre of symmetry and exists as a chiral $d/l$ pair.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'The octahedral complex $[\\text{Co}(\\text{NH}_3)_3(\\text{NO}_2)_3]$ exhibits:',
      ok: 'Facial (*fac*) and meridional (*mer*) geometrical isomerism, and both isomers are optically inactive',
      d: [
        'Optical isomerism only',
        'Three geometrical isomers',
        '*fac*-isomer optically active and *mer*-isomer optically inactive'
      ],
      sol: 'An octahedral $[\\text{Ma}_3\\text{b}_3]$ complex forms two geometrical isomers — *fac* (three identical ligands on one triangular face) and *mer* (around a meridian) — both containing planes of symmetry (optically inactive).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'Why does a tetrahedral complex of the type $[\\text{Ma}_2\\text{b}_2]$ NOT show geometrical isomerism?',
      ok: 'All four ligand positions in a tetrahedron are symmetrically equivalent and equidistant ($109.5^\\circ$) from one another',
      d: [
        'Tetrahedral complexes are always unstable in solution',
        'Tetrahedral complexes have $dsp^2$ hybridization',
        'The ligands are too bulky to form *cis* and *trans* forms'
      ],
      sol: 'In a regular tetrahedron, the relative spatial position of any two ligands is identical ($109.5^\\circ$), so *cis*/*trans* isomerism cannot arise.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Which statement is TRUE regarding the three nickel complexes $[\\text{Ni}(\\text{CO})_4]$, $[\\text{Ni}(\\text{CN})_4]^{2-}$, and $[\\text{NiCl}_4]^{2-}$?',
      ok: '$[\\text{Ni}(\\text{CO})_4]$ ($sp^3$) and $[\\text{Ni}(\\text{CN})_4]^{2-}$ ($dsp^2$) are diamagnetic, whereas $[\\text{NiCl}_4]^{2-}$ ($sp^3$) is paramagnetic with $2$ unpaired electrons',
      d: [
        'All three are tetrahedral and diamagnetic',
        '$[\\text{Ni}(\\text{CO})_4]$ and $[\\text{NiCl}_4]^{2-}$ are both paramagnetic',
        '$[\\text{Ni}(\\text{CN})_4]^{2-}$ is tetrahedral and paramagnetic'
      ],
      sol: 'In $[\\text{Ni}(\\text{CO})_4]$, $\\text{Ni}(0)$ rearranges to $3d^{10}$ ($sp^3$, tetrahedral, $0$ unp). In $[\\text{Ni}(\\text{CN})_4]^{2-}$, $\\text{Ni}^{2+}$ ($3d^8$) pairs up under strong $\\text{CN}^-$ ($dsp^2$, square planar, $0$ unp). In $[\\text{NiCl}_4]^{2-}$, weak $\\text{Cl}^-$ leaves $2$ unpaired $e^-$ ($sp^3$, tetrahedral).'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'The chelate complex formed when $\\text{Ca}^{2+}$ or $\\text{Mg}^{2+}$ reacts with $\\text{EDTA}^{4-}$ (ethylenediaminetetraacetate) has denticity and number of chelate rings equal to:',
      ok: 'Denticity $= 6$ (hexadentate) and $5$ five-membered chelate rings',
      d: [
        'Denticity $= 4$ and $3$ chelate rings',
        'Denticity $= 6$ and $6$ chelate rings',
        'Denticity $= 6$ and $4$ chelate rings'
      ],
      sol: '$\\text{EDTA}^{4-}$ binds through $2$ nitrogen and $4$ carboxylate oxygen donor atoms (hexadentate, $\\text{CN} = 6$), closing $5$ five-membered chelate rings around the metal ion.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Which of the following is the thermodynamic driving force primarily responsible for the **chelate effect** (extra stability of chelate complexes over monodentate analogues)?',
      ok: 'A large positive entropy change ($\\Delta S^\\circ > 0$) due to an increase in the total number of independent particles in solution',
      d: [
        'A large decrease in entropy ($\\Delta S^\\circ < 0$)',
        'Complete absence of metal–ligand $\\sigma$-bonding',
        'Decrease in coordination number of the metal ion'
      ],
      sol: 'Replacing $6$ monodentate $\\text{H}_2\\text{O}$ ligands by $3$ bidentate $\\text{en}$ ligands increases the number of solute molecules ($4 \\to 7$), yielding a large positive $\\Delta S^\\circ$ and more negative $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In the polynuclear metal carbonyls $\\text{Mn}_2(\\text{CO})_{10}$ and $\\text{Co}_2(\\text{CO})_8$ (solid state), the numbers of bridging $\\text{CO}$ ligands are respectively:',
      ok: '$0$ in $\\text{Mn}_2(\\text{CO})_{10}$ and $2$ in $\\text{Co}_2(\\text{CO})_8$',
      d: [
        '$2$ in $\\text{Mn}_2(\\text{CO})_{10}$ and $0$ in $\\text{Co}_2(\\text{CO})_8$',
        '$2$ in $\\text{Mn}_2(\\text{CO})_{10}$ and $3$ in $\\text{Co}_2(\\text{CO})_8$',
        '$0$ in both complexes'
      ],
      sol: 'NCERT Fig. 9.13: $\\text{Mn}_2(\\text{CO})_{10}$ consists of two square-pyramidal $\\text{Mn}(\\text{CO})_5$ units linked by a $\\text{Mn-Mn}$ bond ($0$ bridging $\\text{CO}$); solid $\\text{Co}_2(\\text{CO})_8$ has $1$ $\\text{Co-Co}$ bond, $2$ bridging $\\text{CO}$, and $6$ terminal $\\text{CO}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'Which coordination compound is used as **Wilkinson\'s catalyst** for homogeneous hydrogenation of alkenes?',
      ok: '$[\\text{RhCl}(\\text{PPh}_3)_3]$',
      d: ['$[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]$', '$[\\text{Ni}(\\text{CO})_4]$', '$[\\text{Fe}(\\text{C}_5\\text{H}_5)_2]$'],
      sol: 'NCERT applications: $[\\text{RhCl}(\\text{PPh}_3)_3]$ is Wilkinson\'s catalyst (hydrogenation of alkenes), while *cis*-$[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]$ (*cis*-platin) inhibits tumour growth.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'In black-and-white photography, undeveloped $\\text{AgBr}$ is washed away by sodium thiosulphate (hypo) solution via formation of the soluble complex:',
      ok: '$[\\text{Ag}(\\text{S}_2\\text{O}_3)_2]^{3-}$',
      d: ['$[\\text{Ag}(\\text{NH}_3)_2]^+$', '$[\\text{Ag}(\\text{CN})_2]^-$', '$[\\text{Ag}(\\text{S}_2\\text{O}_3)_4]^{7-}$'],
      sol: '$\\text{AgBr} + 2\\text{Na}_2\\text{S}_2\\text{O}_3 \\rightarrow \\text{Na}_3[\\text{Ag}(\\text{S}_2\\text{O}_3)_2] + \\text{NaBr}$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Easy',
      q: 'Match the biologically vital coordination compounds with their central metal ions: Chlorophyll, Haemoglobin, Vitamin $\\text{B}_{12}$, Carboxypeptidase A:',
      ok: '$\\text{Mg}, \\text{Fe}, \\text{Co}, \\text{Zn}$',
      d: [
        '$\\text{Fe}, \\text{Mg}, \\text{Co}, \\text{Cu}$',
        '$\\text{Mg}, \\text{Fe}, \\text{Ni}, \\text{Zn}$',
        '$\\text{Ca}, \\text{Fe}, \\text{Co}, \\text{Mn}$'
      ],
      sol: 'NCERT Section 9.8: Chlorophyll ($\\text{Mg}$), Haemoglobin ($\\text{Fe}$), Vitamin $\\text{B}_{12}$/cyanocobalamin ($\\text{Co}$), Carboxypeptidase A ($\\text{Zn}$).'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'In an octahedral crystal field, the five degenerate $d$-orbitals split into lower-energy $t_{2g}$ and higher-energy $e_g$ sets. Which orbitals constitute the $e_g$ set and what is its energy relative to the barycentre?',
      ok: '$d_{x^2-y^2}$ and $d_{z^2}$, raised by $+\\frac{3}{5}\\Delta_o$ ($+0.6\\Delta_o$)',
      d: [
        '$d_{xy}, d_{yz}, d_{xz}$, raised by $+0.6\\Delta_o$',
        '$d_{x^2-y^2}$ and $d_{z^2}$, lowered by $-0.4\\Delta_o$',
        '$d_{xy}$ and $d_{z^2}$, raised by $+0.4\\Delta_o$'
      ],
      sol: 'In octahedral fields, ligands approach along the $x, y, z$ axes, directly repelling the axial $e_g$ orbitals ($d_{x^2-y^2}, d_{z^2}$) by $+0.6\\Delta_o$, while the inter-axial $t_{2g}$ orbitals ($d_{xy}, d_{yz}, d_{xz}$) are lowered by $-0.4\\Delta_o$.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
      q: 'Why do tetrahedral complexes almost ALWAYS form high-spin configurations?',
      ok: 'Because $\\Delta_t = \\frac{4}{9}\\Delta_o$ is always smaller than the electron pairing energy $P$',
      d: [
        'Because $\\Delta_t = \\frac{9}{4}\\Delta_o$ is much larger than $P$',
        'Because tetrahedral complexes have no $d$-orbital splitting',
        'Because ligands in tetrahedral complexes are always strong-field $\\pi$-acceptors'
      ],
      sol: 'With only $4$ ligands approaching between the axes (not directly along $d$-orbital lobes), $\\Delta_t = \\frac{4}{9}\\Delta_o \\ll P$, so electrons never pair prematurely.'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Easy',
      q: 'The violet $[\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3$ and grey-green $[\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ are examples of:',
      ok: 'Solvate (hydrate) isomerism',
      d: ['Linkage isomerism', 'Coordination isomerism', 'Optical isomerism'],
      sol: 'Hydrate isomers differ in the number of water molecules coordinated directly to the metal ion vs present as free lattice water.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Moderate',
      q: 'Which of the following complexes exhibits **Jahn–Teller distortion** (elongation/compression of axial bonds) most strongly in an octahedral field?',
      ok: '$[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ ($3d^9$: $t_{2g}^6 e_g^3$)',
      d: [
        '$[\\text{Cr}(\\text{NH}_3)_6]^{3+}$ ($t_{2g}^3 e_g^0$)',
        '$[\\text{Mn}(\\text{H}_2\\text{O})_6]^{2+}$ ($t_{2g}^3 e_g^2$)',
        '$[\\text{Ni}(\\text{H}_2\\text{O})_6]^{2+}$ ($t_{2g}^6 e_g^2$)'
      ],
      sol: 'Strong Jahn–Teller distortion occurs whenever the axial $e_g$ level is unsymmetrically occupied ($e_g^1$ or $e_g^3$), as in $d^9$ $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ ($t_{2g}^6 e_g^3$) or high-spin $d^4$ $[\\text{Cr}(\\text{H}_2\\text{O})_6]^{2+}$.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Moderate',
      q: 'Which of the following complexes is an **inner orbital complex** ($d^2sp^3$) as well as **paramagnetic**?',
      ok: '$[\\text{Fe}(\\text{CN})_6]^{3-}$',
      d: ['$[\\text{Fe}(\\text{CN})_6]^{4-}$', '$[\\text{CoF}_6]^{3-}$', '$[\\text{Co}(\\text{NH}_3)_6]^{3+}$'],
      sol: '$[\\text{Fe}(\\text{CN})_6]^{3-}$ has $\\text{Fe}^{3+}$ ($3d^5$) with strong-field $\\text{CN}^-$, giving $t_{2g}^5 e_g^0$ ($d^2sp^3$, inner orbital) with $1$ unpaired electron (paramagnetic). $[\\text{Fe}(\\text{CN})_6]^{4-}$ and $[\\text{Co}(\\text{NH}_3)_6]^{3+}$ are diamagnetic, and $[\\text{CoF}_6]^{3-}$ is outer orbital ($sp^3d^2$).'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Moderate',
      q: 'In the complex $[\\text{PtCl}_4]^{2-}$, platinum ($Z=78$, $5d$ series) is in $+2$ oxidation state ($5d^8$). Its geometry and magnetic nature are:',
      ok: 'Square planar ($dsp^2$) and diamagnetic',
      d: [
        'Tetrahedral ($sp^3$) and paramagnetic ($2$ unpaired $e^-$)',
        'Square planar ($dsp^2$) and paramagnetic ($2$ unpaired $e^-$)',
        'Tetrahedral ($sp^3$) and diamagnetic'
      ],
      sol: 'For $4d^8$ and $5d^8$ ions (like $\\text{Pd}^{2+}, \\text{Pt}^{2+}, \\text{Au}^{3+}$), crystal field splitting is very large even with weak ligands like $\\text{Cl}^-$, so $[\\text{PtCl}_4]^{2-}$ is strictly square planar ($dsp^2$) and diamagnetic!'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Easy',
      q: 'Which of the following complexes is **homoleptic**?',
      ok: '$[\\text{Co}(\\text{NH}_3)_6]^{3+}$',
      d: [
        '$[\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]^+$',
        '$[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]$',
        '$[\\text{Fe}(\\text{H}_2\\text{O})_5(\\text{NO})]^{2+}$'
      ],
      sol: 'A homoleptic complex is bound to only ONE kind of donor ligand. $[\\text{Co}(\\text{NH}_3)_6]^{3+}$ has only $\\text{NH}_3$ ligands; all others are heteroleptic.'
    },
    {
      year: 2023, shift: '2023 Apr S2', diff: 'Moderate',
      q: 'In $[\\text{Ni}(\\text{dmg})_2]$ (rosy-red precipitate used to confirm $\\text{Ni}^{2+}$), the coordination number of $\\text{Ni}^{2+}$, hybridization, and number of five-membered chelate rings (excluding H-bonded rings) are:',
      ok: '$\\text{CN} = 4$, $dsp^2$ (square planar), and $2$ five-membered chelate rings (plus $2$ six-membered H-bonded rings)',
      d: [
        '$\\text{CN} = 4$, $sp^3$ (tetrahedral), and $2$ chelate rings',
        '$\\text{CN} = 6$, $d^2sp^3$ (octahedral), and $3$ chelate rings',
        '$\\text{CN} = 2$, $sp$ (linear), and $1$ chelate ring'
      ],
      sol: 'Each $\\text{dmg}^-$ coordinates through two nitrogen atoms (bidentate), making $[\\text{Ni}(\\text{dmg})_2]$ square planar ($dsp^2$, diamagnetic) stabilized by two symmetrical intramolecular $\\text{O-H}\\cdots\\text{O}$ hydrogen bonds.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Moderate',
      q: 'Anhydrous $\\text{CuSO}_4$ is white, whereas $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ is blue because:',
      ok: 'In the absence of coordinated $\\text{H}_2\\text{O}$ ligands, $d$-orbital crystal field splitting does not occur, so no visible $d\\text{-}d$ absorption happens',
      d: [
        'Anhydrous $\\text{CuSO}_4$ contains $\\text{Cu}^+$ ($d^{10}$)',
        'Water itself is blue in crystal lattices',
        'Heating removes the $d$-electrons of copper'
      ],
      sol: 'NCERT explains: without ligands, the five $3d$ orbitals remain degenerate (no $d\\text{-}d$ splitting). Coordination by $\\text{H}_2\\text{O}$ splits the $d$-orbitals in $[\\text{Cu}(\\text{H}_2\\text{O})_4]\\text{SO}_4\\cdot\\text{H}_2\\text{O}$, giving the blue colour.'
    },
    {
      year: 2022, shift: '2022 Jun S1', diff: 'Moderate',
      q: 'In Werner\'s coordination theory, the **primary valency** and **secondary valency** of a central metal ion correspond respectively to:',
      ok: 'Oxidation state (ionizable, non-directional) and Coordination number (non-ionizable, directional)',
      d: [
        'Coordination number (directional) and Oxidation state (non-directional)',
        'Atomic number and Mass number',
        'Number of lone pairs and Number of $\\pi$-bonds'
      ],
      sol: 'Werner established that primary valencies are ionizable (satisfied by negative ions = oxidation state) and secondary valencies are non-ionizable and fixed in spatial direction (= coordination number, determining geometry).'
    },
    {
      year: 2022, shift: '2022 Jul S2', diff: 'Moderate',
      q: 'What is the oxidation state of iron in sodium nitroprusside, $\\text{Na}_2[\\text{Fe}(\\text{CN})_5(\\text{NO})]$?',
      ok: '$+2$ (since $\\text{NO}$ coordinates as $\\text{NO}^+$)',
      d: ['$+3$', '$+1$', '$0$'],
      sol: 'In $\\text{Na}_2[\\text{Fe}(\\text{CN})_5(\\text{NO})]$, the complex anion is $[\\text{Fe}(\\text{CN})_5(\\text{NO}^+)]^{2-}$. Thus $x + 5(-1) + (+1) = -2 \\Rightarrow x = +2$ ($d^6$, low-spin diamagnetic).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'For which $d^n$ octahedral configurations is the number of unpaired electrons IDENTICAL in both weak-field (high-spin) and strong-field (low-spin) ligands?',
      ok: '$d^1, d^2, d^3, d^8,$ and $d^9$ (plus $d^0, d^{10}$)',
      d: [
        '$d^4, d^5, d^6,$ and $d^7$',
        '$d^3, d^4, d^5,$ and $d^6$',
        'Only $d^5$ and $d^{10}$'
      ],
      sol: 'Only $d^4, d^5, d^6,$ and $d^7$ can have distinct high-spin vs low-spin states in octahedral geometry. For $d^1, d^2, d^3, d^8, d^9$, ligand strength does not change the electron distribution or unpaired count.'
    }
  ];
  // Clean up accidental single backslash in hc[3].sol
  hc[3].sol = 'Higher negative charge on the central metal ($\\text{Fe}^{2-} > \\text{Co}^- > \\text{Ni}^0$) strengthens $\\pi$-back-bonding, which strengthens the $\\text{M-C}$ bond and weakens/lengthens the $\\text{C-O}$ bond.';
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: Real Complex Master Table — VBT Hybridization, Geometry, Unpaired e- & Spin-Only mu (18 MCQ + 8 Num = 26)
  const complexes = [
    { f: '$[\\text{Ni}(\\text{CN})_4]^{2-}$', os: 2, dn: 8, hyb: '$dsp^2$', geom: 'Square planar', unp: 0, type: 'Inner/Low-spin' },
    { f: '$[\\text{NiCl}_4]^{2-}$', os: 2, dn: 8, hyb: '$sp^3$', geom: 'Tetrahedral', unp: 2, type: 'High-spin' },
    { f: '$[\\text{Ni}(\\text{CO})_4]$', os: 0, dn: 10, hyb: '$sp^3$', geom: 'Tetrahedral', unp: 0, type: 'Diamagnetic' },
    { f: '$[\\text{Fe}(\\text{CN})_6]^{4-}$', os: 2, dn: 6, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 0, type: 'Inner orbital' },
    { f: '$[\\text{Fe}(\\text{CN})_6]^{3-}$', os: 3, dn: 5, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 1, type: 'Inner orbital' },
    { f: '$[\\text{FeF}_6]^{3-}$', os: 3, dn: 5, hyb: '$sp^3d^2$', geom: 'Octahedral', unp: 5, type: 'Outer orbital' },
    { f: '$[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$', os: 2, dn: 6, hyb: '$sp^3d^2$', geom: 'Octahedral', unp: 4, type: 'Outer orbital' },
    { f: '$[\\text{CoF}_6]^{3-}$', os: 3, dn: 6, hyb: '$sp^3d^2$', geom: 'Octahedral', unp: 4, type: 'Outer orbital' },
    { f: '$[\\text{Co}(\\text{NH}_3)_6]^{3+}$', os: 3, dn: 6, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 0, type: 'Inner orbital' },
    { f: '$[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$', os: 3, dn: 6, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 0, type: 'Inner orbital' },
    { f: '$[\\text{Co}(\\text{ox})_3]^{3-}$', os: 3, dn: 6, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 0, type: 'Inner orbital' },
    { f: '$[\\text{PtCl}_4]^{2-}$', os: 2, dn: 8, hyb: '$dsp^2$', geom: 'Square planar', unp: 0, type: 'Low-spin (5d)' },
    { f: '$[\\text{Mn}(\\text{CN})_6]^{3-}$', os: 3, dn: 4, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 2, type: 'Inner orbital' },
    { f: '$[\\text{Mn}(\\text{CN})_6]^{4-}$', os: 2, dn: 5, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 1, type: 'Inner orbital' },
    { f: '$[\\text{MnBr}_4]^{2-}$', os: 2, dn: 5, hyb: '$sp^3$', geom: 'Tetrahedral', unp: 5, type: 'High-spin' },
    { f: '$[\\text{Cr}(\\text{NH}_3)_6]^{3+}$', os: 3, dn: 3, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 3, type: 'Inner orbital' },
    { f: '$[\\text{Cr}(\\text{H}_2\\text{O})_6]^{2+}$', os: 2, dn: 4, hyb: '$sp^3d^2$', geom: 'Octahedral', unp: 4, type: 'Outer orbital' },
    { f: '$[\\text{Ti}(\\text{H}_2\\text{O})_6]^{3+}$', os: 3, dn: 1, hyb: '$d^2sp^3$', geom: 'Octahedral', unp: 1, type: 'Inner orbital' }
  ];
  const hybOpts = ['$sp^3$', '$dsp^2$', '$d^2sp^3$', '$sp^3d^2$'];
  complexes.forEach((c, idx) => {
    const tag = nextTag();
    const mu = Number(fmt(Math.sqrt(c.unp * (c.unp + 2)), 2));
    const altHyb = hybOpts.filter(h => h !== c.hyb);
    out.push(buildMcq({
      id: `${cid}-vbt-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `For the coordination complex ${c.f}, determine the hybridization of the central metal and the number of unpaired electrons:`,
      correct: `${c.hyb} and $${c.unp}$ unpaired $e^-$`,
      distractors: [
        `${altHyb[0]} and $${c.unp}$ unpaired $e^-$`,
        `${c.hyb} and $${c.unp === 0 ? 2 : 0}$ unpaired $e^-$`,
        `${altHyb[1]} and $${c.unp === 4 ? 0 : c.unp + 2}$ unpaired $e^-$`
      ],
      solution: `In ${c.f}, the metal is in $+${c.os}$ state ($d^{${c.dn}}$), adopting ${c.hyb} hybridization (${c.geom}, ${c.type}) with $n = ${c.unp}$ unpaired electron(s) ($\\mu = ${fmt(mu, 2)}\\text{ BM}$).`
    }));
  });
  // 8 VBT/Magnetism Numericals
  const vbtNum = [
    { q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $[\\text{Mn}(\\text{CN})_6]^{3-}$.', ans: Number(fmt(Math.sqrt(2 * 4), 2)), sol: '$\\text{Mn}^{3+}$ ($3d^4$) with strong-field $\\text{CN}^-$ forms $t_{2g}^4 e_g^0$ ($n = 2$ unpaired electrons). $\\mu = \\sqrt{2(2+2)} = \\sqrt{8} = 2.83\\text{ BM}$.' },
    { q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $[\\text{FeF}_6]^{3-}$.', ans: Number(fmt(Math.sqrt(5 * 7), 2)), sol: '$\\text{Fe}^{3+}$ ($3d^5$) with weak-field $\\text{F}^-$ forms $t_{2g}^3 e_g^2$ ($n = 5$). $\\mu = \\sqrt{35} = 5.92\\text{ BM}$.' },
    { q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $[\\text{CoF}_6]^{3-}$.', ans: Number(fmt(Math.sqrt(4 * 6), 2)), sol: '$\\text{Co}^{3+}$ ($3d^6$) with weak-field $\\text{F}^-$ forms $t_{2g}^4 e_g^2$ ($n = 4$). $\\mu = \\sqrt{24} = 4.90\\text{ BM}$.' },
    { q: 'Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $[\\text{Fe}(\\text{CN})_6]^{3-}$.', ans: Number(fmt(Math.sqrt(1 * 3), 2)), sol: '$\\text{Fe}^{3+}$ ($3d^5$) with strong-field $\\text{CN}^-$ forms $t_{2g}^5 e_g^0$ ($n = 1$). $\\mu = \\sqrt{3} = 1.73\\text{ BM}$.' },
    { q: 'What is the total number of unpaired electrons summed across $[\\text{Ni}(\\text{CN})_4]^{2-}$, $[\\text{NiCl}_4]^{2-}$, $[\\text{Fe}(\\text{CN})_6]^{4-}$, and $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$?', ans: 0 + 2 + 0 + 4, sol: 'Unpaired electrons: $[\\text{Ni}(\\text{CN})_4]^{2-}(0)$, $[\\text{NiCl}_4]^{2-}(2)$, $[\\text{Fe}(\\text{CN})_6]^{4-}(0)$, $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}(4)$. Sum $= 6$.' },
    { q: 'How many of the following complexes are **diamagnetic**?<br>$[\\text{Ni}(\\text{CO})_4]$, $[\\text{Ni}(\\text{CN})_4]^{2-}$, $[\\text{NiCl}_4]^{2-}$, $[\\text{Fe}(\\text{CN})_6]^{4-}$, $[\\text{Co}(\\text{NH}_3)_6]^{3+}$, $[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$, $[\\text{CoF}_6]^{3-}$, $[\\text{PtCl}_4]^{2-}$', ans: 6, sol: 'Diamagnetic ($n=0$): $[\\text{Ni}(\\text{CO})_4]$, $[\\text{Ni}(\\text{CN})_4]^{2-}$, $[\\text{Fe}(\\text{CN})_6]^{4-}$, $[\\text{Co}(\\text{NH}_3)_6]^{3+}$, $[\\text{Co}(\\text{H}_2\\text{O})_6]^{3+}$, $[\\text{PtCl}_4]^{2-}$ (total $= 6$).' },
    { q: 'How many of the following octahedral complexes are **inner orbital ($d^2sp^3$)** complexes?<br>$[\\text{Cr}(\\text{NH}_3)_6]^{3+}$, $[\\text{Fe}(\\text{CN})_6]^{4-}$, $[\\text{Fe}(\\text{CN})_6]^{3-}$, $[\\text{FeF}_6]^{3-}$, $[\\text{CoF}_6]^{3-}$, $[\\text{Co}(\\text{NH}_3)_6]^{3+}$, $[\\text{Mn}(\\text{CN})_6]^{3-}$', ans: 5, sol: 'Inner orbital ($d^2sp^3$): $[\\text{Cr}(\\text{NH}_3)_6]^{3+}$, $[\\text{Fe}(\\text{CN})_6]^{4-}$, $[\\text{Fe}(\\text{CN})_6]^{3-}$, $[\\text{Co}(\\text{NH}_3)_6]^{3+}$, $[\\text{Mn}(\\text{CN})_6]^{3-}$ (total $= 5$). $[\\text{FeF}_6]^{3-}$ and $[\\text{CoF}_6]^{3-}$ are outer orbital ($sp^3d^2$).' },
    { q: 'Calculate the difference in the number of unpaired electrons between $[\\text{MnBr}_4]^{2-}$ and $[\\text{Mn}(\\text{CN})_6]^{4-}$.', ans: 5 - 1, sol: '$[\\text{MnBr}_4]^{2-}$ ($d^5$ tetrahedral) has $5$ unpaired electrons; $[\\text{Mn}(\\text{CN})_6]^{4-}$ ($d^5$ low-spin octahedral) has $1$ unpaired electron. Difference $= 5 - 1 = 4$.' }
  ];
  vbtNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-vbt-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 3. Generator 2: Oxidation State, Coordination Number & AgCl Precipitation (10 MCQ + 4 Num = 14)
  const osCnList = [
    { f: '$[\\text{Co}(\\text{en})_2\\text{Cl}_2]\\text{Cl}$', m: 'Co', os: 3, cn: 6, agcl: 1 },
    { f: '$\\text{K}_3[\\text{Fe}(\\text{C}_2\\text{O}_4)_3]$', m: 'Fe', os: 3, cn: 6, agcl: 0 },
    { f: '$\\text{K}_4[\\text{Fe}(\\text{CN})_6]$', m: 'Fe', os: 2, cn: 6, agcl: 0 },
    { f: '$[\\text{Ca}(\\text{EDTA})]^{2-}$', m: 'Ca', os: 2, cn: 6, agcl: 0 },
    { f: '$[\\text{Pt}(\\text{en})_2\\text{Cl}_2]\\text{Cl}_2$', m: 'Pt', os: 4, cn: 6, agcl: 2 },
    { f: '$[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2$', m: 'Co', os: 3, cn: 6, agcl: 2 },
    { f: '$[\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3$', m: 'Co', os: 3, cn: 6, agcl: 3 },
    { f: '$[\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]\\text{Cl}$', m: 'Cr', os: 3, cn: 6, agcl: 1 },
    { f: '$[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]$', m: 'Pt', os: 2, cn: 4, agcl: 0 },
    { f: '$\\text{K}_2[\\text{Zn}(\\text{OH})_4]$', m: 'Zn', os: 2, cn: 4, agcl: 0 }
  ];
  osCnList.forEach((c, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-oscn-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `What are the oxidation state (primary valency) and coordination number (secondary valency) of $\\text{${c.m}}$ in ${c.f}?`,
      correct: `$+${c.os}$ and $${c.cn}$`,
      distractors: [
        `$+${c.os === 3 ? 2 : 3}$ and $${c.cn}$`,
        `$+${c.os}$ and $${c.cn === 6 ? 4 : 6}$`,
        `$+${c.os + 1}$ and $${c.cn === 6 ? 3 : 2}$`
      ],
      solution: `In ${c.f}, balancing ligand and counter-ion charges gives $\\text{OS}(\\text{${c.m}}) = +${c.os}$, and counting donor atoms coordinated to $\\text{${c.m}}$ (remembering $\\text{en}, \\text{C}_2\\text{O}_4^{2-}$ are bidentate and $\\text{EDTA}^{4-}$ is hexadentate) gives $\\text{CN} = ${c.cn}$.`
    }));
  });
  const agclNum = [
    { q: 'When $1\\text{ mol}$ of $\\text{CoCl}_3\\cdot 5\\text{NH}_3$ is treated with excess $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ are precipitated?', ans: 2, sol: '$\\text{CoCl}_3\\cdot 5\\text{NH}_3$ is $[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2$, which has $2$ ionizable $\\text{Cl}^-$ counter-ions, precipitating $2\\text{ mol}$ of $\\text{AgCl}$.' },
    { q: 'When $1\\text{ mol}$ of $\\text{PtCl}_4\\cdot 2\\text{HCl}$ (chloroplatinic acid) is treated with excess $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ are precipitated?', ans: 0, sol: 'Its formula is $\\text{H}_2[\\text{PtCl}_6]$, in which all $6$ $\\text{Cl}^-$ ions are inside the coordination sphere ($0$ ionizable $\\text{Cl}^-$), giving $0\\text{ mol}$ of $\\text{AgCl}$.' },
    { q: 'When $1\\text{ mol}$ of $[\\text{Cr}(\\text{H}_2\\text{O})_6]\\text{Cl}_3$ reacts with excess $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ are precipitated?', ans: 3, sol: 'All $3$ chloride ions lie outside the coordination sphere as counter-ions, so $3\\text{ mol}$ of $\\text{AgCl}$ precipitate.' },
    { q: 'Find the sum of the oxidation state and coordination number of cobalt in $[\\text{Co}(\\text{en})_2\\text{Cl}(\\text{NO}_2)]\\text{Cl}$.', ans: 3 + 6, sol: 'OS of $\\text{Co}$: $x + 2(0) + (-1) + (-1) = +1 \\Rightarrow x = +3$. CN $= 2(2) + 1 + 1 = 6$. Sum $= 3 + 6 = 9$.' }
  ];
  agclNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-oscn-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 4. Generator 3: CFSE Calculations (Octahedral HS/LS & Tetrahedral Delta_t = 4/9 Delta_o) (8 MCQ + 6 Num = 14)
  // Compute exact CFSE = (-0.4*t2g + 0.6*eg)*Delta_o (neglecting P unless noted)
  const cfseOct = [
    { dn: 3, spin: 'high-spin/low-spin', t2g: 3, eg: 0, ex: '$[\\text{Cr}(\\text{H}_2\\text{O})_6]^{3+}$' },
    { dn: 4, spin: 'high-spin', t2g: 3, eg: 1, ex: '$[\\text{Cr}(\\text{H}_2\\text{O})_6]^{2+}$' },
    { dn: 4, spin: 'low-spin', t2g: 4, eg: 0, ex: '$[\\text{Mn}(\\text{CN})_6]^{3-}$' },
    { dn: 5, spin: 'high-spin', t2g: 3, eg: 2, ex: '$[\\text{Mn}(\\text{H}_2\\text{O})_6]^{2+}$' },
    { dn: 5, spin: 'low-spin', t2g: 5, eg: 0, ex: '$[\\text{Fe}(\\text{CN})_6]^{3-}$' },
    { dn: 6, spin: 'high-spin', t2g: 4, eg: 2, ex: '$[\\text{CoF}_6]^{3-}$' },
    { dn: 6, spin: 'low-spin', t2g: 6, eg: 0, ex: '$[\\text{Fe}(\\text{CN})_6]^{4-}$' },
    { dn: 7, spin: 'low-spin', t2g: 6, eg: 1, ex: 'low-spin $d^7$ octahedral complex' }
  ];
  cfseOct.forEach((c, idx) => {
    const tag = nextTag();
    const cfse = Number(fmt(-0.4 * c.t2g + 0.6 * c.eg, 1));
    const ok = cfse === 0 ? '$0\\,\\Delta_o$' : `$${fmt(cfse, 1)}\\,\\Delta_o$`;
    const cand = [-0.4, -0.6, -0.8, -1.2, -1.6, -1.8, -2.0, -2.4, 0]
      .filter(v => Math.abs(v - cfse) > 0.05)
      .slice(idx % 4, (idx % 4) + 3)
      .map(v => (v === 0 ? '$0\\,\\Delta_o$' : `$${fmt(v, 1)}\\,\\Delta_o$`));
    out.push(buildMcq({
      id: `${cid}-cfse-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `Calculate the crystal field stabilization energy (CFSE, excluding pairing energy $P$) for the ${c.spin} $d^{${c.dn}}$ octahedral complex ${c.ex}.`,
      correct: ok,
      distractors: cand,
      solution: `Configuration is $t_{2g}^{${c.t2g}} e_g^{${c.eg}}$. $\\text{CFSE} = (-0.4 \\times ${c.t2g} + 0.6 \\times ${c.eg})\\Delta_o = ${fmt(cfse, 1)}\\,\\Delta_o$.`
    }));
  });
  // 6 CFSE Numericals (including Delta_t = (4/9)*Delta_o and exact kJ/mol or cm^-1)
  const cfseNumCases = [
    {
      q: 'If the octahedral crystal field splitting energy $\\Delta_o$ for a metal–ligand pair is $18000\\text{ cm}^{-1}$, calculate the tetrahedral splitting energy $\\Delta_t$ (in $\\text{cm}^{-1}$) for the same metal and ligands.',
      ans: (4 / 9) * 18000,
      sol: '$\\Delta_t = \\frac{4}{9}\\Delta_o = \\frac{4}{9} \\times 18000 = 8000\\text{ cm}^{-1}$.'
    },
    {
      q: 'If $\\Delta_o = 27000\\text{ cm}^{-1}$ for an octahedral complex, calculate $\\Delta_t$ (in $\\text{cm}^{-1}$) for the corresponding tetrahedral complex.',
      ans: (4 / 9) * 27000,
      sol: '$\\Delta_t = \\frac{4}{9}\\Delta_o = \\frac{4}{9} \\times 27000 = 12000\\text{ cm}^{-1}$.'
    },
    {
      q: 'Calculate the magnitude of CFSE ($|\\text{CFSE}|$, in $\\text{cm}^{-1}$, neglecting pairing energy) for an octahedral $d^3$ complex having $\\Delta_o = 20000\\text{ cm}^{-1}$.',
      ans: 1.2 * 20000,
      sol: 'For $d^3$ ($t_{2g}^3 e_g^0$), $\\text{CFSE} = -1.2\\Delta_o = -1.2 \\times 20000 = -24000\\text{ cm}^{-1}$. Magnitude $= 24000\\text{ cm}^{-1}$.'
    },
    {
      q: 'Calculate the magnitude of CFSE ($|\\text{CFSE}|$, in $\\text{cm}^{-1}$, neglecting pairing energy) for a tetrahedral $d^7$ complex ($[\\text{CoCl}_4]^{2-}$) with $\\Delta_t = 4000\\text{ cm}^{-1}$.',
      ans: 1.2 * 4000,
      sol: 'In a tetrahedral field, $e$ lies at $-0.6\\Delta_t$ and $t_2$ at $+0.4\\Delta_t$. For $d^7$ ($e^4 t_2^3$): $\\text{CFSE} = (-0.6 \\times 4 + 0.4 \\times 3)\\Delta_t = -1.2\\Delta_t = -4800\\text{ cm}^{-1}$. Magnitude $= 4800\\text{ cm}^{-1}$.'
    },
    {
      q: 'For a low-spin octahedral $d^6$ complex with $\\Delta_o = 25000\\text{ cm}^{-1}$ and pairing energy $P = 15000\\text{ cm}^{-1}$, calculate the magnitude of total stabilization energy $|\\text{CFSE}| = |-2.4\\Delta_o + 2P|$ (in $\\text{cm}^{-1}$).',
      ans: Math.abs(-2.4 * 25000 + 2 * 15000),
      sol: 'Low-spin $d^6$ ($t_{2g}^6$) gains $2$ extra electron pairs compared to the free ion: $\\text{CFSE} = -2.4\\Delta_o + 2P = -2.4(25000) + 2(15000) = -60000 + 30000 = -30000\\text{ cm}^{-1}$. Magnitude $= 30000\\text{ cm}^{-1}$.'
    },
    {
      q: 'For a tetrahedral $d^2$ complex with $\\Delta_t = 6000\\text{ cm}^{-1}$, find the magnitude of CFSE (in $\\text{cm}^{-1}$).',
      ans: 1.2 * 6000,
      sol: 'Tetrahedral $d^2$ has configuration $e^2 t_2^0$. $\\text{CFSE} = -0.6(2)\\Delta_t = -1.2(6000) = -7200\\text{ cm}^{-1}$. Magnitude $= 7200\\text{ cm}^{-1}$.'
    }
  ];
  cfseNumCases.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-cfse-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 5. Generator 4: IUPAC Nomenclature & Stereoisomer Counting (8 MCQ + 4 Num = 12)
  const iupacComp = [
    {
      f: '$[\\text{Co}(\\text{NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{Cl}_2$',
      ok: 'Tetraammineaquachloridocobalt(III) chloride',
      d: [
        'Aquatetraamminechloridocobalt(III) chloride',
        'Tetraammineaquachloridocobaltate(III) chloride',
        'Chloridotetraammineaquacobalt(II) chloride'
      ],
      sol: 'Ligands alphabetically: ammine, aqua, chlorido. Cationic complex $\\Rightarrow$ cobalt(III) chloride.'
    },
    {
      f: '$\\text{K}_3[\\text{Fe}(\\text{C}_2\\text{O}_4)_3]$',
      ok: 'Potassium trioxalatoferrate(III)',
      d: [
        'Tripotassium trioxalatoiron(III)',
        'Potassium tris(oxalato)ferrate(II)',
        'Potassium trioxalatoiron(III)'
      ],
      sol: 'Counter-ion prefix "tri" is omitted; anionic complex uses "-ate" stem ("ferrate"); $\\text{Fe}$ is $+3$: Potassium trioxalatoferrate(III).'
    },
    {
      f: '$[\\text{CoCl}_2(\\text{en})_2]\\text{Cl}$',
      ok: 'Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride',
      d: [
        'Dichloridodi(ethane-1,2-diamine)cobalt(III) chloride',
        'Bis(ethane-1,2-diamine)dichloridocobalt(III) chloride',
        'Dichloridobis(ethane-1,2-diamine)cobaltate(III) chloride'
      ],
      sol: 'Alphabetically "chlorido" precedes "ethane-1,2-diamine"; since the ligand name contains a numerical prefix ("di"), "bis" is used.'
    },
    {
      f: '$\\text{K}_2[\\text{Zn}(\\text{OH})_4]$',
      ok: 'Potassium tetrahydroxidozincate(II)',
      d: [
        'Dipotassium tetrahydroxozinc(II)',
        'Potassium tetrahydroxidozinc(II)',
        'Potassium tetraaquazincate(II)'
      ],
      sol: 'Anionic complex gives "zincate(II)" with four $\\text{OH}^-$ ("tetrahydroxido"): Potassium tetrahydroxidozincate(II).'
    },
    {
      f: '$[\\text{Pt}(\\text{NH}_3)_2\\text{Cl}(\\text{NO}_2)]$',
      ok: 'Diamminechloridonitrito-N-platinum(II)',
      d: [
        'Diamminechloridonitrito-O-platinum(II)',
        'Chloridodiamminenitroplatinate(II)',
        'Diamminechloridonitrito-N-platinum(IV)'
      ],
      sol: 'Neutral complex ($\\text{Pt}^{2+}$); ligands alphabetically: ammine, chlorido, nitrito-N.'
    },
    {
      f: '$\\text{K}_3[\\text{Al}(\\text{C}_2\\text{O}_4)_3]$',
      ok: 'Potassium trioxalatoaluminate(III)',
      d: [
        'Potassium trioxalatoaluminium(III)',
        'Tripotassium trioxalatoaluminate(III)',
        'Potassium tris(oxalato)aluminate(II)'
      ],
      sol: 'Anionic complex uses "-ate" ("aluminate"), $\\text{Al}$ is $+3$: Potassium trioxalatoaluminate(III).'
    },
    {
      f: '$[\\text{Ni}(\\text{CO})_4]$',
      ok: 'Tetracarbonylnickel(0)',
      d: [
        'Tetracarbonylnickelate(0)',
        'Tetracarboxynickel(0)',
        'Tetracarbonylnickel(II)'
      ],
      sol: 'Neutral homoleptic carbonyl with $\\text{Ni}$ in $0$ state: Tetracarbonylnickel(0).'
    },
    {
      f: '$[\\text{Hg}][\\text{Co}(\\text{SCN})_4]$',
      ok: 'Mercury(II) tetrathiocyanato-S-cobaltate(II) (or tetrathiocyanatocobaltate(II))',
      d: [
        'Mercury(I) tetrathiocyanatocobalt(III)',
        'Mercurate(II) tetrathiocyanatocobalt(II)',
        'Mercury(II) tetraisothiocyanatocobalt(II)'
      ],
      sol: 'In $\\text{Hg}[\\text{Co}(\\text{SCN})_4]$, $\\text{Hg}^{2+}$ balances $[\\text{Co}(\\text{SCN})_4]^{2-}$ ($\\text{Co}$ in $+2$ state, anionic "-ate" stem): Mercury(II) tetrathiocyanato-S-cobaltate(II).'
    }
  ];
  iupacComp[7].ok = 'Mercury(II) tetrathiocyanato-S-cobaltate(II)';
  iupacComp.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-iupac-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Write the correct IUPAC name of the coordination compound ${item.f}:`,
      correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  const isoNum = [
    { q: 'What is the total number of stereoisomers (geometrical + optical) possible for an octahedral complex of the type $[\\text{M}(\\text{AA})_2\\text{b}_2]$, such as $[\\text{Co}(\\text{en})_2\\text{Cl}_2]^+$?', ans: 3, sol: 'It has $1$ optically inactive *trans*-isomer and $1$ *cis*-isomer that exists as a $d/l$ enantiomeric pair ($2$ optical isomers). Total stereoisomers $= 1 + 2 = 3$.' },
    { q: 'What is the total number of geometrical isomers possible for a square planar complex of the type $[\\text{Mabcd}]$ (e.g., $[\\text{Pt}(\\text{NH}_3)(\\text{Br})(\\text{Cl})(\\text{py})]$)?', ans: 3, sol: 'Fixing ligand $\\text{a}$, the ligand trans to $\\text{a}$ can be $\\text{b}$, $\\text{c}$, or $\\text{d}$, giving exactly $3$ geometrical isomers (all optically inactive).' },
    { q: 'What is the total number of stereoisomers (including enantiomers) possible for an octahedral complex of the type $[\\text{Ma}_2\\text{b}_2\\text{c}_2]$?', ans: 6, sol: 'An octahedral $[\\text{Ma}_2\\text{b}_2\\text{c}_2]$ complex has $5$ geometrical isomers; the *all-cis* isomer is chiral ($d/l$ pair), while the other $4$ are achiral. Total stereoisomers $= 4 + 2 = 6$.' },
    { q: 'What is the total number of stereoisomers possible for the octahedral complex $[\\text{Co}(\\text{en})_3]^{3+}$ ($[\\text{M}(\\text{AA})_3]$)?', ans: 2, sol: '$[\\text{Co}(\\text{en})_3]^{3+}$ has no geometrical isomers, but is chiral and exists as a pair of non-superimposable $d$ and $l$ enantiomers (total $= 2$).' }
  ];
  isoNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-iso-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 6. Generator 5: Effective Atomic Number (EAN) Calculations (8 MCQ + 2 Num = 10)
  const eanList = [
    { f: '$[\\text{Fe}(\\text{CN})_6]^{4-}$', m: 'Fe', z: 26, os: 2, cn: 6 },
    { f: '$[\\text{Fe}(\\text{CN})_6]^{3-}$', m: 'Fe', z: 26, os: 3, cn: 6 },
    { f: '$[\\text{Cr}(\\text{CO})_6]$', m: 'Cr', z: 24, os: 0, cn: 6 },
    { f: '$[\\text{Fe}(\\text{CO})_5]$', m: 'Fe', z: 26, os: 0, cn: 5 },
    { f: '$[\\text{Ni}(\\text{CO})_4]$', m: 'Ni', z: 28, os: 0, cn: 4 },
    { f: '$[\\text{Co}(\\text{NH}_3)_6]^{3+}$', m: 'Co', z: 27, os: 3, cn: 6 },
    { f: '$[\\text{PtCl}_6]^{2-}$', m: 'Pt', z: 78, os: 4, cn: 6 },
    { f: '$[\\text{Cr}(\\text{NH}_3)_6]^{3+}$', m: 'Cr', z: 24, os: 3, cn: 6 },
    { f: '$[\\text{V}(\\text{CO})_6]$', m: 'V', z: 23, os: 0, cn: 6 },
    { f: '$[\\text{Cu}(\\text{NH}_3)_4]^{2+}$', m: 'Cu', z: 29, os: 2, cn: 4 }
  ];
  eanList.slice(0, 8).forEach((e, idx) => {
    const tag = nextTag();
    const ean = e.z - e.os + 2 * e.cn;
    const dist = [`$${ean - 1}$`, `$${ean + 1}$`, `$${ean + 2}$`];
    out.push(buildMcq({
      id: `${cid}-ean-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Calculate the Effective Atomic Number (EAN) of the central metal $\\text{${e.m}}$ ($Z = ${e.z}$) in ${e.f}.`,
      correct: `$${ean}$`,
      distractors: dist,
      solution: `$\\text{EAN} = Z - \\text{OS} + 2 \\times \\text{CN} = ${e.z} - ${e.os} + 2(${e.cn}) = ${ean}$.`
    }));
  });
  eanList.slice(8, 10).forEach((e, idx) => {
    const tag = nextTag();
    const ean = e.z - e.os + 2 * e.cn;
    out.push(buildNum({
      id: `${cid}-ean-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `Calculate the Effective Atomic Number (EAN) of $\\text{${e.m}}$ ($Z = ${e.z}$) in the complex ${e.f}.`,
      answer: ean,
      solution: `$\\text{EAN} = Z - \\text{OS} + 2(\\text{CN}) = ${e.z} - ${e.os} + 2(${e.cn}) = ${ean}$.`
    }));
  });

  return out;
}

// ============================================================================
// CHAPTER 6: chem-salt — Practical Chemistry & Salt Analysis
// ============================================================================
function buildSalt() {
  const out = [];
  const cid = 'chem-salt';
  let seq = 0;
  const nextTag = () => shiftForIndex(seq++);

  // 1. Hand-crafted 2026/2025 Conceptual, NCERT Practical Chemistry & Salt Analysis MCQs (34)
  const hc = [
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In the chromyl chloride test for $\\text{Cl}^-$, heating a chloride salt with solid $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and conc. $\\text{H}_2\\text{SO}_4$ evolves deep red vapours of $\\text{CrO}_2\\text{Cl}_2$. Which of the following chlorides does **NOT** give the chromyl chloride test?',
      ok: '$\\text{HgCl}_2$ (and $\\text{AgCl}, \\text{PbCl}_2, \\text{SnCl}_2$)',
      d: ['$\\text{NaCl}$', '$\\text{KCl}$', '$\\text{NH}_4\\text{Cl}$'],
      sol: 'Covalent / sparingly soluble chlorides such as $\\text{AgCl}, \\text{HgCl}_2, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2,$ and $\\text{SnCl}_2$ do NOT produce $\\text{CrO}_2\\text{Cl}_2$ vapours because they fail to furnish free $\\text{Cl}^-$ ions readily.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'When red-orange vapours of chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) are passed into aqueous $\\text{NaOH}$ solution and then acidified with acetic acid followed by addition of lead acetate, the yellow precipitate formed is:',
      ok: '$\\text{PbCrO}_4$',
      d: ['$\\text{PbCl}_2$', '$\\text{Cr(OH)}_3$', '$\\text{PbCr}_2\\text{O}_7$'],
      sol: '$\\text{CrO}_2\\text{Cl}_2 + 4\\text{NaOH} \\rightarrow \\text{Na}_2\\text{CrO}_4 (\\text{yellow soln}) + 2\\text{NaCl} + 2\\text{H}_2\\text{O}$; $\\text{Na}_2\\text{CrO}_4 + \\text{Pb}(\\text{CH}_3\\text{COO})_2 \\rightarrow \\text{PbCrO}_4\\downarrow (\\text{yellow}) + 2\\text{CH}_3\\text{COONa}$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'In the confirmatory brown ring test for nitrate ion ($\\text{NO}_3^-$), adding freshly prepared $\\text{FeSO}_4$ followed by conc. $\\text{H}_2\\text{SO}_4$ along the test-tube wall forms a brown ring at the junction due to:',
      ok: '$[\\text{Fe}(\\text{H}_2\\text{O})_5(\\text{NO})]\\text{SO}_4$',
      d: [
        '$\\text{Fe}_2(\\text{SO}_4)_3\\cdot\\text{NO}$',
        '$[\\text{Fe}(\\text{CN})_5(\\text{NO})]^{2-}$',
        '$\\text{Fe}(\\text{NO}_3)_3$'
      ],
      sol: 'Concentrated $\\text{H}_2\\text{SO}_4$ + $\\text{Fe}^{2+}$ reduces $\\text{NO}_3^-$ to $\\text{NO}$, which coordinates to $[\\text{Fe}(\\text{H}_2\\text{O})_6]^{2+}$ forming the brown ring complex $[\\text{Fe}(\\text{H}_2\\text{O})_5(\\text{NO})]^{2+}$.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'In Lassaigne\'s test for nitrogen in an organic compound, the Prussian blue colour is due to the formation of:',
      ok: '$\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3$ (Iron(III) hexacyanoferrate(II))',
      d: [
        '$\\text{Fe}_3[\\text{Fe}(\\text{CN})_6]_2$',
        '$\\text{Na}_4[\\text{Fe}(\\text{CN})_5(\\text{NOS})]$',
        '$[\\text{Fe}(\\text{SCN})]^{2+}$'
      ],
      sol: 'Sodium fusion converts organic $\\text{N}$ to $\\text{NaCN}$. Boiling with $\\text{FeSO}_4$ gives $\\text{Na}_4[\\text{Fe}(\\text{CN})_6]$, which reacts with $\\text{Fe}^{3+}$ (in acid) to give Prussian blue $\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
      q: 'In Lassaigne\'s test for sulphur, adding freshly prepared sodium nitroprusside ($\\text{Na}_2[\\text{Fe}(\\text{CN})_5(\\text{NO})]$) to the sodium fusion extract produces a deep violet colour due to:',
      ok: '$\\text{Na}_4[\\text{Fe}(\\text{CN})_5(\\text{NOS})]$',
      d: [
        '$\\text{Na}_2[\\text{Fe}(\\text{CN})_5(\\text{SCN})]$',
        '$\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3$',
        '$\\text{PbS}$'
      ],
      sol: '$\\text{S}^{2-} + [\\text{Fe}(\\text{CN})_5(\\text{NO})]^{2-} \\rightarrow [\\text{Fe}(\\text{CN})_5(\\text{NOS})]^{4-}$ (deep violet/purple colour).'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      q: 'When BOTH nitrogen and sulphur are present in an organic compound, Lassaigne\'s extract reacts with neutral $\\text{FeCl}_3$ to give a blood-red colour due to $[\\text{Fe}(\\text{SCN})]^{2+}$. However, if fusion is carried out with **excess sodium**, the blood-red test is NOT obtained because:',
      ok: 'Excess sodium decomposes $\\text{NaSCN}$ into $\\text{NaCN}$ and $\\text{Na}_2\\text{S}$',
      d: [
        'Excess sodium oxidizes $\\text{Fe}^{3+}$ to $\\text{Fe}^{6+}$',
        'Excess sodium converts sulphur to $\\text{Na}_2\\text{SO}_4$',
        'Excess sodium prevents formation of $\\text{NaCN}$'
      ],
      sol: '$\\text{NaSCN} + 2\\text{Na} \\xrightarrow{\\Delta} \\text{NaCN} + \\text{Na}_2\\text{S}$. Hence excess $\\text{Na}$ breaks thiocyanate, allowing separate detection of $\\text{N}$ and $\\text{S}$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
      q: 'Which of the following nitrogen-containing compounds does **NOT** give a positive Lassaigne\'s test for nitrogen?',
      ok: 'Hydrazine ($\\text{NH}_2\\text{-NH}_2$)',
      d: ['Urea ($\\text{NH}_2\\text{CONH}_2$)', 'Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)', 'Pyridine ($\\text{C}_5\\text{H}_5\\text{N}$)' ],
      sol: 'Lassaigne\'s test requires carbon to form $\\text{NaCN}$ ($\\text{Na} + \\text{C} + \\text{N} \\to \\text{NaCN}$). Hydrazine ($\\text{N}_2\\text{H}_4$) contains no carbon atom, so it fails Lassaigne\'s test.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Before testing for halogens with $\\text{AgNO}_3$ in Lassaigne\'s extract (when $\\text{N}$ and/or $\\text{S}$ are present), the extract is first boiled with concentrated $\\text{HNO}_3$ in order to:',
      ok: 'Decompose $\\text{NaCN}$ and $\\text{Na}_2\\text{S}$ into volatile $\\text{HCN}$ and $\\text{H}_2\\text{S}$ so they do not form interfering $\\text{AgCN}$ (white) or $\\text{Ag}_2\\text{S}$ (black) precipitates',
      d: [
        'Oxidize $\\text{Cl}^-$ to $\\text{Cl}_2$ gas',
        'Precipitate $\\text{AgNO}_3$ completely',
        'Convert organic halogen into $\\text{Na}_2\\text{CO}_3$'
      ],
      sol: 'Without boiling with conc. $\\text{HNO}_3$, $\\text{CN}^-$ gives white $\\text{AgCN}$ and $\\text{S}^{2-}$ gives black $\\text{Ag}_2\\text{S}$, masking the $\\text{AgX}$ halide precipitate.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'In the $\\text{AgNO}_3$ test for halides, the precipitate colours and solubilities in aqueous $\\text{NH}_4\\text{OH}$ for $\\text{AgCl}$, $\\text{AgBr}$, and $\\text{AgI}$ are respectively:',
      ok: '$\\text{AgCl}$: curdy white (soluble in dil. $\\text{NH}_4\\text{OH}$); $\\text{AgBr}$: pale yellow (sparingly soluble in dil. $\\text{NH}_4\\text{OH}$); $\\text{AgI}$: yellow (insoluble in $\\text{NH}_4\\text{OH}$)',
      d: [
        'All three are white and completely soluble in dil. $\\text{NH}_4\\text{OH}$',
        '$\\text{AgCl}$: insoluble; $\\text{AgBr}$: soluble; $\\text{AgI}$: soluble in dil. $\\text{NH}_4\\text{OH}$',
        '$\\text{AgCl}$: yellow; $\\text{AgBr}$: white; $\\text{AgI}$: black'
      ],
      sol: 'Solubility product decreases $\\text{AgCl} > \\text{AgBr} > \\text{AgI}$. $\\text{AgCl}$ readily forms $[\\text{Ag}(\\text{NH}_3)_2]^+$, $\\text{AgBr}$ dissolves sparingly in dil. $\\text{NH}_4\\text{OH}$, and $\\text{AgI}$ ($K_{sp} \\approx 10^{-16}$) is insoluble.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'In qualitative cation analysis, why is solid $\\text{NH}_4\\text{Cl}$ added BEFORE adding $\\text{NH}_4\\text{OH}$ in Group III?',
      ok: 'To suppress the ionization of $\\text{NH}_4\\text{OH}$ via the common-ion effect ($\\text{NH}_4^+$), keeping $[\\text{OH}^-]$ low enough so only Group III hydroxides ($\\text{Fe(OH)}_3, \\text{Al(OH)}_3, \\text{Cr(OH)}_3$) precipitate',
      d: [
        'To increase $[\\text{OH}^-]$ so that $\\text{Mg(OH)}_2$ precipitates in Group III',
        'To oxidize $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$',
        'To convert Group III cations into soluble chloro complexes'
      ],
      sol: 'Group III hydroxides have very low $K_{sp}$ ($10^{-30}$ to $10^{-38}$). Suppressing $[\\text{OH}^-]$ by $\\text{NH}_4\\text{Cl}$ prevents premature precipitation of Group IV/VI hydroxides like $\\text{Zn(OH)}_2, \\text{Mn(OH)}_2, \\text{Mg(OH)}_2$.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Why is dilute $\\text{HCl}$ added before passing $\\text{H}_2\\text{S}$ gas in Group II cation analysis?',
      ok: 'Common ion $\\text{H}^+$ suppresses the dissociation of weak acid $\\text{H}_2\\text{S}$, keeping $[\\text{S}^{2-}]$ very low so only low-$K_{sp}$ Group II sulphides precipitate',
      d: [
        'To increase $[\\text{S}^{2-}]$ concentration maximally',
        'To precipitate Group IV cations ($\text{Zn}^{2+}, \\text{Ni}^{2+}$) first',
        'To dissolve $\\text{CuS}$ and $\\text{PbS}$'
      ],
      sol: 'In acidic medium, $\\text{H}_2\\text{S} \\rightleftharpoons 2\\text{H}^+ + \\text{S}^{2-}$ shifts left, keeping $[\\text{S}^{2-}]$ low enough to precipitate only Group II sulphides ($K_{sp} \\sim 10^{-27}$ to $10^{-52}$) while leaving Group IV sulphides in solution.'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'Before precipitating Group III cations with $\\text{NH}_4\\text{Cl}/\\text{NH}_4\\text{OH}$, the Group II filtrate is boiled with a few drops of concentrated $\\text{HNO}_3$ in order to:',
      ok: 'Oxidize $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$, because $\\text{Fe(OH)}_3$ has a much lower $K_{sp}$ and precipitates completely in Group III',
      d: [
        'Reduce $\\text{Fe}^{3+}$ to $\\text{Fe}^{2+}$',
        'Precipitate $\\text{BaSO}_4$',
        'Convert $\\text{Al}^{3+}$ into aluminate ion'
      ],
      sol: '$\text{H}_2\\text{S}$ in Group II reduces $\\text{Fe}^{3+}$ to $\\text{Fe}^{2+}$. Boiling with conc. $\\text{HNO}_3$ expels $\\text{H}_2\\text{S}$ and re-oxidizes $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ so $\\text{Fe(OH)}_3$ ($K_{sp} \\approx 10^{-38}$) precipitates completely.'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'Nessler\'s reagent is an alkaline solution of $\\text{K}_2[\\text{HgI}_4]$ (in $\\text{KOH}$). With $\\text{NH}_4^+$ (or $\\text{NH}_3$), it forms a brown precipitate of:',
      ok: 'Iodide of Millon\'s base ($\\text{H}_2\\text{N-Hg-O-Hg-I}$)',
      d: ['$\\text{HgI}_2$ (scarlet red)', '$\\text{Hg}_2\\text{I}_2$ (green)', '$\\text{NH}_4\\text{I}$ (white)'],
      sol: '$2\\text{K}_2[\\text{HgI}_4] + \\text{NH}_3 + 3\\text{KOH} \\rightarrow \\text{H}_2\\text{N-Hg-O-Hg-I}\\downarrow (\\text{brown}) + 7\\text{KI} + 2\\text{H}_2\\text{O}$.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Easy',
      q: 'Adding dimethylglyoxime (DMG) in ammoniacal medium to a solution containing $\\text{Ni}^{2+}$ produces a bright **rosy-red** precipitate of:',
      ok: '$[\\text{Ni}(\\text{dmg})_2]$',
      d: ['$[\\text{Ni}(\\text{NH}_3)_6]^{2+}$', '$\\text{NiS}$', '$\\text{Ni(OH)}_2$'],
      sol: 'DMG is the classic confirmatory reagent for $\\text{Ni}^{2+}$ (Group IV), forming the square planar rosy-red chelate $[\\text{Ni}(\\text{dmg})_2]$.'
    },
    {
      year: 2026, shift: '2026 Jan S1', diff: 'Easy',
      q: 'A salt containing $\\text{PO}_4^{3-}$ on warming with ammonium molybdate ($(\\text{NH}_4)_2\\text{MoO}_4$) and concentrated $\\text{HNO}_3$ gives a **canary yellow** precipitate of:',
      ok: 'Ammonium phosphomolybdate, $(\\text{NH}_4)_3[\\text{PMo}_{12}\\text{O}_{40}]$ (or $(\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3$)',
      d: [
        'Lead chromate, $\\text{PbCrO}_4$',
        'Cadmium sulphide, $\\text{CdS}$',
        'Silver iodide, $\\text{AgI}$'
      ],
      sol: '$\\text{Na}_2\\text{HPO}_4 + 12(\\text{NH}_4)_2\\text{MoO}_4 + 23\\text{HNO}_3 \\rightarrow (\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3\\downarrow (\\text{canary yellow}) + 2\\text{NaNO}_3 + 21\\text{NH}_4\\text{NO}_3 + 12\\text{H}_2\\text{O}$.'
    },
    {
      year: 2026, shift: '2026 Jan S2', diff: 'Easy',
      q: 'Which anion evolves a pungent gas with dilute $\\text{H}_2\\text{SO}_4$ that turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ filter paper from orange to **green**?',
      ok: '$\\text{SO}_3^{2-}$ (sulphite, evolves $\\text{SO}_2$)',
      d: ['$\\text{CO}_3^{2-}$', '$\\text{Cl}^-$', '$\\text{NO}_3^-$'],
      sol: '$\\text{SO}_3^{2-} + 2\\text{H}^+ \\rightarrow \\text{SO}_2\\uparrow + \\text{H}_2\\text{O}$; $\\text{Cr}_2\\text{O}_7^{2-} (\\text{orange}) + 3\\text{SO}_2 + 2\\text{H}^+ \\rightarrow 2\\text{Cr}^{3+} (\\text{green}) + 3\\text{SO}_4^{2-} + \\text{H}_2\\text{O}$.'
    },
    {
      year: 2026, shift: '2026 Apr S1', diff: 'Easy',
      q: 'When aqueous $\\text{Cu}^{2+}$ reacts with potassium ferrocyanide ($\\text{K}_4[\\text{Fe}(\\text{CN})_6]$), the characteristic precipitate formed is:',
      ok: 'Chocolate-brown $\\text{Cu}_2[\\text{Fe}(\\text{CN})_6]$',
      d: ['Prussian blue $\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3$', 'Canary yellow $\\text{CuI}$', 'White $\\text{Cu}(\\text{OH})_2$'],
      sol: '$2\\text{Cu}^{2+} + [\\text{Fe}(\\text{CN})_6]^{4-} \\rightarrow \\text{Cu}_2[\\text{Fe}(\\text{CN})_6]\\downarrow$ (chocolate-brown, confirmatory test for $\\text{Cu}^{2+}$).'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'Among Group I chlorides ($\\text{AgCl}, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2$), how is $\\text{PbCl}_2$ separated from $\\text{AgCl}$ and $\\text{Hg}_2\\text{Cl}_2$?',
      ok: 'By boiling with hot water, in which $\\text{PbCl}_2$ dissolves readily (and recrystallizes on cooling) while $\\text{AgCl}$ and $\\text{Hg}_2\\text{Cl}_2$ remain insoluble',
      d: [
        'By adding dil. $\\text{NH}_4\\text{OH}$, which dissolves only $\\text{PbCl}_2$',
        'By adding conc. $\\text{H}_2\\text{SO}_4$',
        'By passing $\\text{CO}_2$ gas'
      ],
      sol: '$\\text{PbCl}_2$ is soluble in hot water (giving yellow $\\text{PbI}_2$ with $\\text{KI}$ and yellow $\\text{PbCrO}_4$ with $\\text{K}_2\\text{CrO}_4$). $\\text{AgCl}$ dissolves in $\\text{NH}_4\\text{OH}$, while $\\text{Hg}_2\\text{Cl}_2$ turns black with $\\text{NH}_4\\text{OH}$ ($\\text{Hg} + \\text{Hg(NH}_2)\\text{Cl}$).'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'The **Kjeldahl method** for quantitative estimation of nitrogen is **NOT** applicable to compounds containing:',
      ok: 'Nitro groups ($-\\text{NO}_2$), azo groups ($-\\text{N=N}-$), or nitrogen inside a heterocyclic ring (like pyridine)',
      d: [
        'Primary aliphatic amines ($\\text{R-NH}_2$)',
        'Amides ($\\text{R-CONH}_2$) and urea',
        'Amino acids like glycine and alanine'
      ],
      sol: 'In the Kjeldahl method, nitro, azo, and ring-nitrogen (pyridine) compounds do NOT quantitatively convert their nitrogen into $(\\text{NH}_4)_2\\text{SO}_4$ on digestion with conc. $\\text{H}_2\\text{SO}_4$. (Dumas method works for all!)'
    },
    {
      year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
      q: 'In the titration of oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4$) against $\\text{KMnO}_4$ in acidic medium, the flask is heated to $60\\text{-}70^\\circ\\text{C}$ initially, yet the reaction becomes rapid after the first few drops because:',
      ok: 'The $\\text{Mn}^{2+}$ ions produced during the reaction act as an **autocatalyst**',
      d: [
        'Oxalic acid melts at $60^\\circ\\text{C}$',
        '$\\text{CO}_2$ evolved catalyzes the reaction',
        '$\\text{KMnO}_4$ decomposes to $\\text{MnO}_2$ at $60^\\circ\\text{C}$'
      ],
      sol: 'The $\\text{MnO}_4^- + \\text{C}_2\\text{O}_4^{2-}$ reaction is slow at room temperature; heating to $60\\text{-}70^\\circ\\text{C}$ starts it, and once $\\text{Mn}^{2+}$ forms, $\\text{Mn}^{2+}$ autocatalyzes the reduction rapidly. (Mohr\'s salt vs $\\text{KMnO}_4$ is rapid at room temperature and does NOT need heating!)'
    },
    {
      year: 2025, shift: '2025 Jan S1', diff: 'Easy',
      q: 'In the titration of Mohr\'s salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$) against standard $\\text{KMnO}_4$, why is no external indicator required?',
      ok: '$\\text{KMnO}_4$ acts as a **self-indicator** — a single excess drop imparts a persistent pale pink colour at the endpoint',
      d: [
        'Mohr\'s salt turns dark blue at the endpoint',
        'Phenolphthalein is already present inside Mohr\'s salt',
        'The endpoint is marked by a yellow precipitate'
      ],
      sol: 'Intensely purple $\\text{MnO}_4^-$ reduces to nearly colourless $\\text{Mn}^{2+}$; the very first drop in excess produces a permanent light pink tint, serving as a self-indicator.'
    },
    {
      year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
      q: 'Why is a small amount of dilute $\\text{H}_2\\text{SO}_4$ added while preparing a standard aqueous solution of Mohr\'s salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$)?',
      ok: 'To prevent hydrolysis of $\\text{Fe}^{2+}$ ions (and suppress aerial oxidation to basic ferric hydroxide)',
      d: [
        'To oxidize $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$ before titration',
        'To precipitate $(\\text{NH}_4)_2\\text{SO}_4$',
        'To make the solution strongly alkaline'
      ],
      sol: 'Adding dil. $\\text{H}_2\\text{SO}_4$ suppresses hydrolysis of $\\text{Fe}^{2+}$ ($\\text{Fe}^{2+} + 2\\text{H}_2\\text{O} \\rightleftharpoons \\text{Fe(OH)}_2 + 2\\text{H}^+$), keeping the solution clear and preventing turbidity.'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Easy',
      q: 'Which anion gives a **blood-red colour** with neutral $\\text{FeCl}_3$ solution (and a fruity ester smell on warming with ethanol + conc. $\\text{H}_2\\text{SO}_4$)?',
      ok: '$\\text{CH}_3\\text{COO}^-$ (acetate ion)',
      d: ['$\\text{C}_2\\text{O}_4^{2-}$', '$\\text{SO}_4^{2-}$', '$\\text{CO}_3^{2-}$'],
      sol: 'Acetate reacts with neutral $\\text{FeCl}_3$ to form blood-red $[\\text{Fe}_3(\\text{OH})_2(\\text{CH}_3\\text{COO})_6]^+$ (which precipitates brownish-red basic ferric acetate on boiling) and gives fruity ethyl acetate with $\\text{EtOH}/\\text{H}_2\\text{SO}_4$.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Easy',
      q: 'In the **Lucas test** (conc. $\\text{HCl} + \\text{anhydrous }\\text{ZnCl}_2$) for distinguishing alcohols at room temperature, the order of reactivity (appearance of turbidity) is:',
      ok: '$3^\\circ$ alcohol (immediate turbidity) $> 2^\\circ$ alcohol ($\\sim 5\\text{ min}$) $> 1^\\circ$ alcohol (no turbidity at room temperature)',
      d: [
        '$1^\\circ$ (immediate) $> 2^\\circ > 3^\\circ$',
        '$2^\\circ$ (immediate) $> 3^\\circ > 1^\\circ$',
        'All alcohols give immediate turbidity'
      ],
      sol: 'Lucas test proceeds via a carbocation intermediate ($S_N1$); tertiary carbocations form fastest, yielding immediate insoluble alkyl chloride turbidity.'
    },
    {
      year: 2024, shift: '2024 Apr S1', diff: 'Easy',
      q: 'Which reagent distinguishes **aldehydes** (both aliphatic and aromatic) from **ketones** by forming a bright silver mirror?',
      ok: 'Tollens\' reagent (ammoniacal $\\text{AgNO}_3$, $[\\text{Ag}(\\text{NH}_3)_2]^+$)',
      d: ['Fehling\'s solution (fails for aromatic aldehydes like benzaldehyde)', '2,4-DNP reagent (reacts with both aldehydes and ketones)', 'Lucas reagent'],
      sol: 'Tollens\' reagent oxidizes both aliphatic and aromatic aldehydes to carboxylates while reducing $\\text{Ag}^+$ to metallic $\\text{Ag}$ (silver mirror). Ketones do not respond.'
    },
    {
      year: 2024, shift: '2024 Jan S1', diff: 'Easy',
      q: 'In the **Hinsberg test** using benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$), how do $1^\\circ, 2^\\circ,$ and $3^\\circ$ amines behave?',
      ok: '$1^\\circ$ amine gives a sulphonamide soluble in aqueous $\\text{KOH}$; $2^\\circ$ gives a sulphonamide insoluble in $\\text{KOH}$; $3^\\circ$ does not react',
      d: [
        '$1^\\circ$ gives an insoluble sulphonamide; $2^\\circ$ gives a soluble sulphonamide',
        '$3^\\circ$ amine reacts fastest to give a soluble salt',
        'All three amines form $\\text{KOH}$-soluble sulphonamides'
      ],
      sol: '$1^\\circ$ amine yields $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NHR}$ (retains an acidic $\\text{N-H}$ proton, hence soluble in alkali); $2^\\circ$ gives $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NR}_2$ (no acidic $\\text{H}$, insoluble); $3^\\circ$ has no $\\text{N-H}$ and does not react.'
    },
    {
      year: 2024, shift: '2024 Jan S2', diff: 'Easy',
      q: 'Which functional group gives a **violet/purple** colouration with neutral $\\text{FeCl}_3$ solution?',
      ok: 'Phenolic $-\\text{OH}$ group (e.g., phenol, salicylic acid)',
      d: ['Aliphatic primary alcohol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)', 'Tertiary amine', 'Alkene'],
      sol: 'Phenols (and enols) form coloured iron(III) phenoxide complexes $[\\text{Fe}(\\text{OAr})_6]^{3-}$ (violet/blue/green) with neutral $\\text{FeCl}_3$, whereas simple aliphatic alcohols do not.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Easy',
      q: 'The **carbylamine test** (heating with $\\text{CHCl}_3$ and alcoholic $\\text{KOH}$, producing foul-smelling isocyanide $\\text{R-NC}$) is given ONLY by:',
      ok: 'Primary amines (both aliphatic and aromatic)',
      d: ['Secondary amines only', 'Tertiary amines only', 'Both primary and secondary amines'],
      sol: '$\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$. Only $1^\\circ$ amines give this test.'
    },
    {
      year: 2023, shift: '2023 Apr S2', diff: 'Moderate',
      q: 'In the **Lake test** for confirming $\\text{Al}^{3+}$ (Group III), $\\text{Al(OH)}_3$ precipitate is dissolved in dil. $\\text{HCl}$, blue litmus is added, followed by $\\text{NH}_4\\text{OH}$. A **blue floating lake** forms because:',
      ok: 'Gelatinous white $\\text{Al(OH)}_3$ re-precipitates and adsorbs the blue litmus dye onto its surface',
      d: [
        '$\\text{Al}^{3+}$ forms a covalent blue coordination complex with $\\text{NH}_3$',
        'Litmus reduces $\\text{Al}^{3+}$ to metallic $\\text{Al}$',
        '$\\text{AlCl}_3$ itself is intensely blue'
      ],
      sol: 'Freshly precipitated gelatinous $\\text{Al(OH)}_3$ strongly adsorbs the blue litmus indicator from the basic medium, floating as a blue lake over a colourless solution.'
    },
    {
      year: 2023, shift: '2023 Jan S1', diff: 'Moderate',
      q: 'Why does $\\text{BaSO}_4$ (white precipitate confirming $\\text{SO}_4^{2-}$) NOT dissolve in concentrated $\\text{HCl}$ or $\\text{HNO}_3$, unlike $\\text{BaCO}_3$ and $\\text{BaSO}_3$?',
      ok: '$\\text{H}_2\\text{SO}_4$ is a strong acid (so $\\text{SO}_4^{2-}$ is not protonated appreciably to a weak volatile acid) and $\\text{BaSO}_4$ has a very low $K_{sp}$ ($\\approx 10^{-10}$)',
      d: [
        '$\\text{BaSO}_4$ is a covalent molecular liquid',
        '$\\text{BaCO}_3$ has a much lower $K_{sp}$ than $\\text{BaSO}_4$',
        'Concentrated $\\text{HCl}$ precipitates more $\\text{SO}_4^{2-}$'
      ],
      sol: '$\\text{BaCO}_3$ and $\\text{BaSO}_3$ dissolve in dil. $\\text{HCl}$ evolving $\\text{CO}_2$ and $\\text{SO}_2$, whereas $\\text{BaSO}_4$ remains completely insoluble in mineral acids, uniquely confirming $\\text{SO}_4^{2-}$.'
    },
    {
      year: 2022, shift: '2022 Jun S1', diff: 'Moderate',
      q: 'What is the colour of the precipitate formed when $\\text{H}_2\\text{S}$ gas is passed through an acidified solution of $\\text{As}^{3+}$ or $\\text{Cd}^{2+}$ (Group II)?',
      ok: 'Yellow ($\\text{As}_2\\text{S}_3$ and $\\text{CdS}$)',
      d: ['Black', 'Orange', 'Dirty white'],
      sol: 'In Group II sulphides: $\\text{CdS}, \\text{As}_2\\text{S}_3,$ and $\\text{SnS}_2$ are yellow; $\\text{Sb}_2\\text{S}_3$ is orange; $\\text{SnS}$ is brown; $\\text{PbS}, \\text{CuS}, \\text{HgS}$ are black.'
    },
    {
      year: 2022, shift: '2022 Jul S2', diff: 'Moderate',
      q: 'In paper/thin-layer chromatography (TLC), the **retardation factor ($R_f$)** of a solute is defined as:',
      ok: '$R_f = \\frac{\\text{Distance moved by the substance from the base line}}{\\text{Distance moved by the solvent front from the base line}}$ (always $\\le 1$)',
      d: [
        '$R_f = \\frac{\\text{Distance moved by the solvent front}}{\\text{Distance moved by the substance}}$',
        '$R_f = \\text{Distance moved by substance} \\times \\text{Distance moved by solvent}$',
        '$R_f$ is always greater than $1$'
      ],
      sol: 'Since a solute cannot overtake the solvent front, $R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent}}} \\in [0, 1]$.'
    },
    {
      year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
      q: 'When aqueous $\\text{Fe}^{2+}$ reacts with potassium ferricyanide ($\\text{K}_3[\\text{Fe}(\\text{CN})_6]$), a deep blue precipitate (**Turnbull\'s blue**) is formed. Structurally, Turnbull\'s blue is:',
      ok: 'Identical to Prussian blue, $\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3$ (via rapid electron transfer between $\\text{Fe}^{2+}$ and $[\\text{Fe}^{3+}(\\text{CN})_6]^{3-}$)',
      d: [
        'A brown ferric hydroxide complex',
        'Red $\\text{Fe(SCN)}_3$',
        'White $\\text{K}_2\\text{Fe}[\\text{Fe}(\\text{CN})_6]$'
      ],
      sol: 'M\\"ossbauer spectroscopy confirmed that Prussian blue ($\\text{Fe}^{3+} + [\\text{Fe}^{2+}(\\text{CN})_6]^{4-}$) and Turnbull\'s blue ($\\text{Fe}^{2+} + [\\text{Fe}^{3+}(\\text{CN})_6]^{3-}$) have the exact same iron(III) hexacyanoferrate(II) framework.'
    },
    {
      year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
      q: 'Which reagent gives a **yellow precipitate** with BOTH $\\text{Pb}^{2+}$ (in hot aqueous extract) and $\\text{Ba}^{2+}$ (in acetic acid medium)?',
      ok: 'Potassium chromate ($\\text{K}_2\\text{CrO}_4$), forming yellow $\\text{PbCrO}_4$ and yellow $\\text{BaCrO}_4$',
      d: [
        'Ammonium oxalate ($(\\text{NH}_4)_2\\text{C}_2\\text{O}_4$)',
        'Sodium nitroprusside',
        'Potassium thiocyanate ($\\text{KSCN}$)'
      ],
      sol: 'Both $\\text{PbCrO}_4$ and $\\text{BaCrO}_4$ are insoluble yellow chromates. ($\\text{SrCrO}_4$ and $\\text{CaCrO}_4$ do NOT precipitate in dilute acetic acid, allowing separation of $\\text{Ba}^{2+}$ in Group V!)'
    }
  ];
  // Avoid LaTeX umlaut command \" inside plain text in hc[32].sol
  hc[32].sol = 'Spectroscopic studies confirmed that Prussian blue ($\\text{Fe}^{3+} + [\\text{Fe}^{2+}(\\text{CN})_6]^{4-}$) and Turnbull\'s blue ($\\text{Fe}^{2+} + [\\text{Fe}^{3+}(\\text{CN})_6]^{3-}$) have the exact same iron(III) hexacyanoferrate(II) framework.';
  // Fix accidental single backslash \text in hc[10].d[1] and hc[11].sol
  hc[10].d[1] = 'To precipitate Group IV cations ($\\text{Zn}^{2+}, \\text{Ni}^{2+}$) first';
  hc[11].sol = '$\\text{H}_2\\text{S}$ in Group II reduces $\\text{Fe}^{3+}$ to $\\text{Fe}^{2+}$. Boiling with conc. $\\text{HNO}_3$ expels $\\text{H}_2\\text{S}$ and re-oxidizes $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ so $\\text{Fe(OH)}_3$ ($K_{sp} \\approx 10^{-38}$) precipitates completely.';
  pushHandcrafted(out, cid, hc, 0);

  // 2. Generator 1: Flame Test & Borax Bead Test Master Table (14 MCQ)
  const flameTable = [
    { ion: '$\\text{Li}^+$', col: 'Crimson red', d: ['Golden yellow', 'Apple green', 'Lilac (pale violet)'] },
    { ion: '$\\text{Na}^+$', col: 'Golden yellow', d: ['Crimson red', 'Brick red', 'Apple green'] },
    { ion: '$\\text{K}^+$', col: 'Lilac / Pale violet', d: ['Golden yellow', 'Apple green', 'Brick red'] },
    { ion: '$\\text{Cs}^+$', col: 'Blue', d: ['Crimson red', 'Apple green', 'Golden yellow'] },
    { ion: '$\\text{Ca}^{2+}$', col: 'Brick red', d: ['Apple green', 'Crimson red', 'Lilac (pale violet)'] },
    { ion: '$\\text{Sr}^{2+}$', col: 'Crimson red', d: ['Brick red', 'Apple green', 'Golden yellow'] },
    { ion: '$\\text{Ba}^{2+}$', col: 'Apple green', d: ['Brick red', 'Crimson red', 'Blue'] },
    { ion: '$\\text{Cu}^{2+}$', col: 'Bluish-green (green with blue core)', d: ['Golden yellow', 'Brick red', 'Crimson red'] }
  ];
  flameTable.forEach((f, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-flame-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `What characteristic colour is imparted to a non-luminous Bunsen flame by a salt containing ${f.ion} in the flame test?`,
      correct: f.col,
      distractors: f.d,
      solution: `In the NCERT flame test, ${f.ion} imparts a characteristic **${f.col}** colour to the oxidizing Bunsen flame.`
    }));
  });
  const boraxTable = [
    { ion: '$\\text{Co}^{2+}$', flame: 'oxidizing flame (cold)', col: 'Deep blue', cmp: '$\\text{Co}(\\text{BO}_2)_2$', d: ['Green', 'Yellow', 'Violet'] },
    { ion: '$\\text{Cr}^{3+}$', flame: 'oxidizing flame (cold)', col: 'Green', cmp: '$\\text{Cr}(\\text{BO}_2)_3$', d: ['Deep blue', 'Violet', 'Reddish-brown'] },
    { ion: '$\\text{Cu}^{2+}$', flame: 'oxidizing flame (cold)', col: 'Sky blue (green when hot)', cmp: '$\\text{Cu}(\\text{BO}_2)_2$', d: ['Violet', 'Yellow', 'Colourless'] },
    { ion: '$\\text{Mn}^{2+}$', flame: 'oxidizing flame (cold)', col: 'Violet / Amethyst (colourless in reducing flame)', cmp: '$\\text{Mn}(\\text{BO}_2)_2$', d: ['Deep blue', 'Green', 'Red-opaque'] },
    { ion: '$\\text{Fe}^{3+}$', flame: 'oxidizing flame (cold)', col: 'Yellow (bottle-green in reducing flame)', cmp: '$\\text{Fe}(\\text{BO}_2)_3$', d: ['Deep blue', 'Violet', 'Pink'] },
    { ion: '$\\text{Ni}^{2+}$', flame: 'oxidizing flame (cold)', col: 'Reddish-brown (grey in reducing flame)', cmp: '$\\text{Ni}(\\text{BO}_2)_2$', d: ['Deep blue', 'Green', 'Amethyst violet'] }
  ];
  boraxTable.forEach((b, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-borax-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
      question: `In the borax bead test ($\\text{Na}_2\\text{B}_4\\text{O}_7\\cdot 10\\text{H}_2\\text{O} \\xrightarrow{\\Delta} 2\\text{NaBO}_2 + \\text{B}_2\\text{O}_3$), a salt of ${b.ion} produces what colour in the ${b.flame}?`,
      correct: b.col,
      distractors: b.d,
      solution: `$\\text{B}_2\\text{O}_3$ reacts with the metal oxide to form metaborate ${b.cmp}, giving a **${b.col}** borax bead in the ${b.flame}.`
    }));
  });

  // 3. Generator 2: Cation Group 0-VI Classification, Reagents & Precipitate Colors (18 MCQ + 4 Num = 22)
  const cations = [
    { ion: '$\\text{Pb}^{2+}$', grp: 'Group I (and Group II)', rg: 'Dil. $\\text{HCl}$', ppt: 'White $\\text{PbCl}_2$' },
    { ion: '$\\text{Ag}^+$', grp: 'Group I', rg: 'Dil. $\\text{HCl}$', ppt: 'Curdy white $\\text{AgCl}$' },
    { ion: '$\\text{Cu}^{2+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Black $\\text{CuS}$' },
    { ion: '$\\text{Hg}^{2+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Black $\\text{HgS}$' },
    { ion: '$\\text{Cd}^{2+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Yellow $\\text{CdS}$' },
    { ion: '$\\text{Sb}^{3+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Orange $\\text{Sb}_2\\text{S}_3$' },
    { ion: '$\\text{Bi}^{3+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Brown-black $\\text{Bi}_2\\text{S}_3$' },
    { ion: '$\\text{Sn}^{2+}$', grp: 'Group II', rg: '$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$', ppt: 'Brown $\\text{SnS}$' },
    { ion: '$\\text{Fe}^{3+}$', grp: 'Group III', rg: '$\\text{NH}_4\\text{OH}$ in presence of $\\text{NH}_4\\text{Cl}$', ppt: 'Reddish-brown $\\text{Fe(OH)}_3$' },
    { ion: '$\\text{Al}^{3+}$', grp: 'Group III', rg: '$\\text{NH}_4\\text{OH}$ in presence of $\\text{NH}_4\\text{Cl}$', ppt: 'Gelatinous white $\\text{Al(OH)}_3$' },
    { ion: '$\\text{Cr}^{3+}$', grp: 'Group III', rg: '$\\text{NH}_4\\text{OH}$ in presence of $\\text{NH}_4\\text{Cl}$', ppt: 'Green $\\text{Cr(OH)}_3$' },
    { ion: '$\\text{Zn}^{2+}$', grp: 'Group IV', rg: '$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'Dirty white $\\text{ZnS}$' },
    { ion: '$\\text{Mn}^{2+}$', grp: 'Group IV', rg: '$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'Buff / Flesh-pink $\\text{MnS}$' },
    { ion: '$\\text{Ni}^{2+}$', grp: 'Group IV', rg: '$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'Black $\\text{NiS}$' },
    { ion: '$\\text{Co}^{2+}$', grp: 'Group IV', rg: '$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'Black $\\text{CoS}$' },
    { ion: '$\\text{Ba}^{2+}$', grp: 'Group V', rg: '$(\\text{NH}_4)_2\\text{CO}_3$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'White $\\text{BaCO}_3$' },
    { ion: '$\\text{Ca}^{2+}$', grp: 'Group V', rg: '$(\\text{NH}_4)_2\\text{CO}_3$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'White $\\text{CaCO}_3$' },
    { ion: '$\\text{Mg}^{2+}$', grp: 'Group VI', rg: '$\\text{Na}_2\\text{HPO}_4$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$', ppt: 'White crystalline $\\text{Mg(NH}_4)\\text{PO}_4$' }
  ];
  const allGrps = ['Group I', 'Group II', 'Group III', 'Group IV', 'Group V', 'Group VI'];
  const allPpts = ['Black $\\text{CuS}$', 'Yellow $\\text{CdS}$', 'Orange $\\text{Sb}_2\\text{S}_3$', 'Reddish-brown $\\text{Fe(OH)}_3$', 'Gelatinous white $\\text{Al(OH)}_3$', 'Green $\\text{Cr(OH)}_3$', 'Dirty white $\\text{ZnS}$', 'Buff / Flesh-pink $\\text{MnS}$', 'White $\\text{BaCO}_3$', 'White crystalline $\\text{Mg(NH}_4)\\text{PO}_4$'];
  cations.forEach((c, idx) => {
    const tag = nextTag();
    if (idx % 2 === 0) {
      const dPpts = allPpts.filter(p => p !== c.ppt);
      out.push(buildMcq({
        id: `${cid}-cat-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `In systematic qualitative analysis, treating ${c.ion} with its analytical group reagent (${c.rg}) yields which characteristic precipitate?`,
        correct: c.ppt,
        distractors: [
          dPpts[idx % dPpts.length],
          dPpts[(idx + 3) % dPpts.length],
          dPpts[(idx + 6) % dPpts.length]
        ],
        solution: `${c.ion} belongs to **${c.grp}**. With ${c.rg}, it precipitates as **${c.ppt}**.`
      }));
    } else {
      const dGrps = allGrps.filter(g => !c.grp.startsWith(g));
      out.push(buildMcq({
        id: `${cid}-cat-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `To which analytical cation group does ${c.ion} belong, and what is its group precipitate?`,
        correct: `${c.grp} — ${c.ppt}`,
        distractors: [
          `${dGrps[0]} — ${c.ppt}`,
          `${dGrps[1]} — ${allPpts[(idx + 2) % allPpts.length]}`,
          `${dGrps[2]} — ${allPpts[(idx + 5) % allPpts.length]}`
        ],
        solution: `${c.ion} is precipitated in **${c.grp}** by ${c.rg} as **${c.ppt}**.`
      }));
    }
  });
  const catNum = [
    {
      q: 'How many of the following cations belong to **Group IV** (precipitated by $\\text{H}_2\\text{S}$ in ammoniacal medium)?<br>$\\text{Cu}^{2+}, \\text{Zn}^{2+}, \\text{Fe}^{3+}, \\text{Mn}^{2+}, \\text{Ni}^{2+}, \\text{Co}^{2+}, \\text{Ba}^{2+}, \\text{Cd}^{2+}$',
      ans: 4,
      sol: 'Group IV cations are $\\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Ni}^{2+},$ and $\\text{Co}^{2+}$ (total $= 4$). $\\text{Cu}^{2+}, \\text{Cd}^{2+}$ are Group II; $\\text{Fe}^{3+}$ is Group III; $\\text{Ba}^{2+}$ is Group V.'
    },
    {
      q: 'How many of the following cations give a **black** sulphide precipitate with $\\text{H}_2\\text{S}$ in their respective analytical group?<br>$\\text{Pb}^{2+}, \\text{Cu}^{2+}, \\text{Hg}^{2+}, \\text{Cd}^{2+}, \\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Ni}^{2+}, \\text{Co}^{2+}$',
      ans: 5,
      sol: 'Black sulphides: $\\text{PbS}, \\text{CuS}, \\text{HgS}, \\text{NiS}, \\text{CoS}$ (total $= 5$). $\\text{CdS}$ is yellow, $\\text{ZnS}$ is dirty white, and $\\text{MnS}$ is buff/flesh-pink.'
    },
    {
      q: 'How many of the following cations belong to **Group III** (precipitated as hydroxides by $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$)?<br>$\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}, \\text{Zn}^{2+}, \\text{Ca}^{2+}, \\text{Mg}^{2+}$',
      ans: 3,
      sol: 'Group III cations are $\\text{Fe}^{3+}, \\text{Al}^{3+},$ and $\\text{Cr}^{3+}$ (total $= 3$).'
    },
    {
      q: 'How many of the following cations belong to **Group V** (precipitated as white carbonates by $(\\text{NH}_4)_2\\text{CO}_3$ in presence of $\\text{NH}_4\\text{Cl}/\\text{NH}_4\\text{OH}$)?<br>$\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{Zn}^{2+}, \\text{Al}^{3+}$',
      ans: 3,
      sol: 'Group V cations are $\\text{Ba}^{2+}, \\text{Sr}^{2+},$ and $\\text{Ca}^{2+}$ (total $= 3$). $\\text{Mg}^{2+}$ is in Group VI because $\\text{MgCO}_3$ does not precipitate in presence of $\\text{NH}_4\\text{Cl}$.'
    }
  ];
  catNum.forEach((n, idx) => {
    const tag = nextTag();
    out.push(buildNum({
      id: `${cid}-cat-num-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: n.q, answer: n.ans, solution: n.sol
    }));
  });

  // 4. Generator 3: Volumetric Titration Calculations (KMnO4 vs Mohr's Salt & Oxalic Acid) (6 MCQ + 8 Num = 14)
  // Mohr's salt: M = 392 g/mol, n = 1; KMnO4: n = 5 => 5 * M_kmno4 * V_kmno4 = 1 * M_mohr * V_mohr
  // Oxalic acid dihydrate: M = 126 g/mol, n = 2; KMnO4: n = 5 => 5 * M_kmno4 * V_kmno4 = 2 * M_ox * V_ox
  const titCases = [
    { kind: 'mohr', mTit: 0.02, vTit: 20, vAnal: 20, ask: 'M_anal' },
    { kind: 'mohr', mTit: 0.04, vTit: 15, vAnal: 30, ask: 'M_anal' },
    { kind: 'ox', mTit: 0.02, vTit: 20, vAnal: 25, ask: 'M_anal' },
    { kind: 'ox', mTit: 0.05, vTit: 16, vAnal: 20, ask: 'M_anal' },
    { kind: 'mohr', mAnal: 0.1, vAnal: 25, mTit: 0.02, ask: 'V_tit' },
    { kind: 'ox', mAnal: 0.05, vAnal: 25, mTit: 0.02, ask: 'V_tit' },
    // Numericals (8)
    { kind: 'mohr_mass', mSol: 0.05, vSol: 250 },
    { kind: 'ox_mass', mSol: 0.05, vSol: 250 },
    { kind: 'mohr_mass', mSol: 0.1, vSol: 250 },
    { kind: 'ox_mass', mSol: 0.1, vSol: 500 },
    { kind: 'mohr', mAnal: 0.1, vAnal: 20, mTit: 0.02, ask: 'V_tit' },
    { kind: 'ox', mAnal: 0.1, vAnal: 25, mTit: 0.04, ask: 'V_tit' },
    { kind: 'mohr', mAnal: 0.05, vAnal: 40, mTit: 0.02, ask: 'V_tit' },
    { kind: 'ox', mAnal: 0.05, vAnal: 50, mTit: 0.04, ask: 'V_tit' }
  ];
  titCases.slice(0, 6).forEach((t, idx) => {
    const tag = nextTag();
    const nAnal = t.kind === 'mohr' ? 1 : 2;
    const analName = t.kind === 'mohr' ? "Mohr's salt ($\\text{Fe}^{2+}$)" : 'oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4$)';
    if (t.ask === 'M_anal') {
      const mAnal = Number(fmt((5 * t.mTit * t.vTit) / (nAnal * t.vAnal), 3));
      const opts = numericOptions(mAnal, 'M', [0.5, 2, 1.5, 0.25], 3);
      out.push(buildMcq({
        id: `${cid}-tit-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In a redox titration in acidic medium, $${t.vAnal}\\text{ mL}$ of ${analName} solution requires $${t.vTit}\\text{ mL}$ of $${t.mTit}\\text{ M}$ $\\text{KMnO}_4$ for complete oxidation. Calculate the molarity of the ${analName} solution.`,
        correct: opts.correct, distractors: opts.distractors,
        solution: `Equivalence law: $5 M_{\\text{KMnO}_4} V_{\\text{KMnO}_4} = ${nAnal} M_{\\text{anal}} V_{\\text{anal}} \\Rightarrow M_{\\text{anal}} = \\frac{5 \\times ${t.mTit} \\times ${t.vTit}}{${nAnal} \\times ${t.vAnal}} = ${fmt(mAnal, 3)}\\text{ M}$.`
      }));
    } else {
      const vTit = Number(fmt((nAnal * t.mAnal * t.vAnal) / (5 * t.mTit), 2));
      const opts = numericOptions(vTit, 'mL', [0.5, 2, 1.5, 0.8], 2);
      out.push(buildMcq({
        id: `${cid}-tit-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `What volume (in $\\text{mL}$) of $${t.mTit}\\text{ M}$ $\\text{KMnO}_4$ is required to completely titrate $${t.vAnal}\\text{ mL}$ of $${t.mAnal}\\text{ M}$ ${analName} in acidic medium?`,
        correct: opts.correct, distractors: opts.distractors,
        solution: `$5 M_{\\text{KMnO}_4} V_{\\text{KMnO}_4} = ${nAnal} M_{\\text{anal}} V_{\\text{anal}} \\Rightarrow V_{\\text{KMnO}_4} = \\frac{${nAnal} \\times ${t.mAnal} \\times ${t.vAnal}}{5 \\times ${t.mTit}} = ${fmt(vTit, 2)}\\text{ mL}$.`
      }));
    }
  });
  titCases.slice(6, 14).forEach((t, idx) => {
    const tag = nextTag();
    if (t.kind === 'mohr_mass' || t.kind === 'ox_mass') {
      const isMohr = t.kind === 'mohr_mass';
      const mw = isMohr ? 392 : 126;
      const name = isMohr
        ? "Mohr's salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$, $M = 392\\text{ g mol}^{-1}$)"
        : 'crystalline oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4\\cdot 2\\text{H}_2\\text{O}$, $M = 126\\text{ g mol}^{-1}$)';
      const mass = Number(fmt(t.mSol * (t.vSol / 1000) * mw, 2));
      out.push(buildNum({
        id: `${cid}-tit-num-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
        question: `Calculate the mass (in grams) of ${name} required to prepare $${t.vSol}\\text{ mL}$ of a $${t.mSol}\\text{ M}$ standard solution.`,
        answer: mass,
        solution: `$w = M \\times V(\\text{L}) \\times \\text{Molar mass} = ${t.mSol} \\times \\frac{${t.vSol}}{1000} \\times ${mw} = ${fmt(mass, 2)}\\text{ g}$.`
      }));
    } else {
      const nAnal = t.kind === 'mohr' ? 1 : 2;
      const analName = t.kind === 'mohr' ? "Mohr's salt" : 'oxalic acid';
      const vTit = Number(fmt((nAnal * t.mAnal * t.vAnal) / (5 * t.mTit), 2));
      out.push(buildNum({
        id: `${cid}-tit-num-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `Calculate the volume (in $\\text{mL}$) of $${t.mTit}\\text{ M}$ $\\text{KMnO}_4$ needed to reach the endpoint when titrating $${t.vAnal}\\text{ mL}$ of $${t.mAnal}\\text{ M}$ ${analName} in acidic medium.`,
        answer: vTit,
        solution: `$5 M_{\\text{KMnO}_4} V_{\\text{KMnO}_4} = ${nAnal} M_{\\text{anal}} V_{\\text{anal}} \\Rightarrow V_{\\text{KMnO}_4} = \\frac{${nAnal} \\times ${t.mAnal} \\times ${t.vAnal}}{5 \\times ${t.mTit}} = ${fmt(vTit, 2)}\\text{ mL}$.`
      }));
    }
  });

  // 5. Generator 4: Quantitative Organic Estimation — Kjeldahl, Dumas, Carius & Liebig (6 MCQ + 8 Num = 14)
  // Kjeldahl: %N = 1.4 * N * V / w
  const kjCases = [
    { w: 0.7, N: 0.5, V: 20 },   // 20%
    { w: 0.5, N: 0.5, V: 15 },   // 21%
    { w: 0.35, N: 0.25, V: 20 }, // 20%
    { w: 0.28, N: 0.2, V: 30 }   // 30%
  ];
  kjCases.forEach((k, idx) => {
    const tag = nextTag();
    const pct = Number(fmt((1.4 * k.N * k.V) / k.w, 2));
    const sol = `By Kjeldahl's formula, $\\%\\text{N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{acid}}}{w} = \\frac{1.4 \\times ${k.N} \\times ${k.V}}{${k.w}} = ${fmt(pct, 2)}\\%$.`;
    if (idx < 2) {
      const opts = numericOptions(pct, '\\%', [0.5, 1.5, 2, 0.75], 2);
      out.push(buildMcq({
        id: `${cid}-quant-${idx + 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In a Kjeldahl's estimation of nitrogen, the $\\text{NH}_3$ evolved from $${k.w}\\text{ g}$ of an organic compound neutralized $${k.V}\\text{ mL}$ of $${k.N}\\text{ N}$ $\\text{H}_2\\text{SO}_4$. Find the percentage of nitrogen in the compound.`,
        correct: opts.correct, distractors: opts.distractors, solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-quant-num-${idx - 1}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `During Kjeldahl's analysis, $${k.w}\\text{ g}$ of an organic compound evolved $\\text{NH}_3$ that completely neutralized $${k.V}\\text{ mL}$ of $${k.N}\\text{ N}$ $\\text{H}_2\\text{SO}_4$. Calculate the percentage of nitrogen ($\\text{in }\\%$).`,
        answer: pct, solution: sol
      }));
    }
  });

  // Dumas: %N = (28/22400) * (V_STP / w) * 100 = 0.125 * V_STP / w
  const dumasCases = [
    { w: 0.25, V: 40 }, // 20%
    { w: 0.30, V: 36 }, // 15%
    { w: 0.50, V: 56 }  // 14%
  ];
  dumasCases.forEach((d, idx) => {
    const tag = nextTag();
    const pct = Number(fmt((28 / 22400) * (d.V / d.w) * 100, 2));
    const sol = `In Dumas' method, $\\%\\text{N} = \\frac{28}{22400} \\times \\frac{V_{\\text{STP}}}{w} \\times 100 = \\frac{28 \\times ${d.V} \\times 100}{22400 \\times ${d.w}} = ${fmt(pct, 2)}\\%$.`;
    if (idx === 0) {
      const opts = numericOptions(pct, '\\%', [0.5, 1.5, 2, 0.75], 2);
      out.push(buildMcq({
        id: `${cid}-quant-3`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In Dumas' method for estimation of nitrogen, $${d.w}\\text{ g}$ of an organic compound yielded $${d.V}\\text{ mL}$ of $\\text{N}_2$ gas at STP ($1\\text{ mol} = 22400\\text{ mL}$). Calculate the percentage of nitrogen.`,
        correct: opts.correct, distractors: opts.distractors, solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-quant-num-${idx + 2}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In Dumas' estimation, $${d.w}\\text{ g}$ of an organic compound gave $${d.V}\\text{ mL}$ of $\\text{N}_2$ gas measured at STP ($22400\\text{ mL mol}^{-1}$). Find the percentage of nitrogen in the sample.`,
        answer: pct, solution: sol
      }));
    }
  });

  // Carius Halogen & Sulphur:
  // AgCl = 143.5 (Cl=35.5), AgBr = 188 (Br=80), AgI = 235 (I=127), BaSO4 = 233 (S=32)
  const cariusCases = [
    { el: 'chlorine', ppt: '$\\text{AgCl}$', at: 35.5, mw: 143.5, mPpt: 0.287, w: 0.20 }, // 35.5%
    { el: 'bromine', ppt: '$\\text{AgBr}$', at: 80, mw: 188, mPpt: 0.188, w: 0.20 },    // 40%
    { el: 'sulphur', ppt: '$\\text{BaSO}_4$', at: 32, mw: 233, mPpt: 0.466, w: 0.32 }, // 20%
    { el: 'iodine', ppt: '$\\text{AgI}$', at: 127, mw: 235, mPpt: 0.235, w: 0.254 },   // 50%
    { el: 'bromine', ppt: '$\\text{AgBr}$', at: 80, mw: 188, mPpt: 0.376, w: 0.50 },   // 32%
    { el: 'sulphur', ppt: '$\\text{BaSO}_4$', at: 32, mw: 233, mPpt: 0.233, w: 0.16 }  // 20%
  ];
  cariusCases.forEach((c, idx) => {
    const tag = nextTag();
    const pct = Number(fmt((c.at / c.mw) * (c.mPpt / c.w) * 100, 2));
    const sol = `By Carius method: $\\%\\text{ ${c.el}} = \\frac{${c.at}}{${c.mw}} \\times \\frac{${c.mPpt}}{${c.w}} \\times 100 = ${fmt(pct, 2)}\\%$.`;
    if (idx < 2) {
      const opts = numericOptions(pct, '\\%', [0.5, 1.5, 2, 0.75], 2);
      out.push(buildMcq({
        id: `${cid}-quant-${idx + 4}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In a Carius estimation of ${c.el}, $${c.w}\\text{ g}$ of an organic compound yielded $${c.mPpt}\\text{ g}$ of ${c.ppt}. Calculate the percentage of ${c.el} (atomic mass $= ${c.at}$, molar mass of ${c.ppt} $= ${c.mw}$).`,
        correct: opts.correct, distractors: opts.distractors, solution: sol
      }));
    } else {
      out.push(buildNum({
        id: `${cid}-quant-num-${idx + 3}`,
        chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Moderate',
        question: `In Carius estimation of ${c.el}, $${c.w}\\text{ g}$ of an organic compound gave $${c.mPpt}\\text{ g}$ of ${c.ppt} ($M = ${c.mw}$, atomic mass of ${c.el} $= ${c.at}$). Find the percentage of ${c.el}.`,
        answer: pct, solution: sol
      }));
    }
  });

  // Liebig C estimation (1 MCQ)
  {
    const tag = nextTag();
    const w = 0.2, mCO2 = 0.44;
    const pctC = Number(fmt((12 / 44) * (mCO2 / w) * 100, 2));
    const opts = numericOptions(pctC, '\\%', [0.5, 1.25, 0.75, 1.5], 2);
    out.push(buildMcq({
      id: `${cid}-quant-6`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: `On complete combustion of $${w}\\text{ g}$ of an organic compound in Liebig's apparatus, $${mCO2}\\text{ g}$ of $\\text{CO}_2$ was produced. Calculate the percentage of carbon in the compound.`,
      correct: opts.correct, distractors: opts.distractors,
      solution: `$\\%\\text{C} = \\frac{12}{44} \\times \\frac{${mCO2}}{${w}} \\times 100 = ${fmt(pctC, 2)}\\%$.`
    }));
  }

  // 6. Generator 5: Preparation of Compounds, Lyophilic/Lyophobic Sols & R_f Calculation (6 MCQ + 2 Num = 8)
  const pracExtra = [
    {
      q: 'What is the chemical formula of **Potash Alum**, a double salt prepared in the inorganic practical laboratory?',
      ok: '$\\text{K}_2\\text{SO}_4\\cdot\\text{Al}_2(\\text{SO}_4)_3\\cdot 24\\text{H}_2\\text{O}$',
      d: [
        '$\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$',
        '$\\text{K}_2\\text{SO}_4\\cdot\\text{Cr}_2(\\text{SO}_4)_3\\cdot 12\\text{H}_2\\text{O}$',
        '$\\text{Na}_2\\text{SO}_4\\cdot\\text{Al}_2(\\text{SO}_4)_3\\cdot 10\\text{H}_2\\text{O}$'
      ],
      sol: 'Potash alum is $\\text{K}_2\\text{SO}_4\\cdot\\text{Al}_2(\\text{SO}_4)_3\\cdot 24\\text{H}_2\\text{O}$ (or $\\text{KAl(SO}_4)_2\\cdot 12\\text{H}_2\\text{O}$), whereas $\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$ is Mohr\'s salt.'
    },
    {
      q: 'In the laboratory preparation of **acetanilide** from aniline, aniline is acetylated using:',
      ok: 'Acetic anhydride ($(\\text{CH}_3\\text{CO})_2\\text{O}$) in glacial acetic acid (with a pinch of Zn dust to prevent aerial oxidation)',
      d: [
        'Concentrated $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$ at $0^\\circ\\text{C}$',
        'Aqueous $\\text{NaOH}$ and $\\text{CHCl}_3$',
        'Benzoyl chloride in aqueous $\\text{NaOH}$ (which gives benzanilide)'
      ],
      sol: 'Aniline reacts smoothly with acetic anhydride in glacial acetic acid to give white crystals of acetanilide ($\\text{C}_6\\text{H}_5\\text{NHCOCH}_3$); Zn dust prevents oxidation of aniline.'
    },
    {
      q: 'In the laboratory preparation of **$p$-nitroacetanilide** from acetanilide using nitrating mixture (conc. $\\text{HNO}_3 + \\text{conc. H}_2\\text{SO}_4$), the reaction temperature is strictly kept below $10^\\circ\\text{C}$ in order to:',
      ok: 'Prevent hydrolysis of the $-\\text{NHCOCH}_3$ group and avoid formation of dinitro / oxidized side products',
      d: [
        'Solidify the benzene ring before nitration',
        'Convert $p$-nitroacetanilide into $m$-nitroaniline',
        'Ensure exclusive *ortho*-substitution'
      ],
      sol: 'Low temperature ($< 10^\\circ\\text{C}$) suppresses amide hydrolysis and polynitration, giving predominantly *para*-nitroacetanilide due to steric hindrance at the *ortho* positions.'
    },
    {
      q: 'In the laboratory preparation of **aniline yellow** ($p$-aminoazobenzene) via diazo coupling, benzenediazonium chloride reacts with aniline in:',
      ok: 'Weakly acidic medium ($\\text{pH } 4\\text{-}5$)',
      d: [
        'Strongly alkaline medium ($\\text{pH } 12\\text{-}13$)',
        'Concentrated $\\text{H}_2\\text{SO}_4$ at $100^\\circ\\text{C}$',
        'Anhydrous benzene without any solvent'
      ],
      sol: 'Coupling of $\\text{PhN}_2^+\\text{Cl}^-$ with aniline occurs optimally at $\\text{pH } 4\\text{-}5$ (weakly acidic), whereas coupling with phenol ($\\beta$-naphthol) requires weakly alkaline $\\text{pH } 9\\text{-}10$.'
    },
    {
      q: 'In the laboratory preparation of a **lyophobic ferric hydroxide sol** ($\\text{Fe(OH)}_3$ sol), freshly prepared $\\text{FeCl}_3$ solution is added dropwise to boiling distilled water. The colloidal $\\text{Fe(OH)}_3$ particles carry what charge?',
      ok: 'Positive charge (due to preferential adsorption of $\\text{Fe}^{3+}$ ions from solution)',
      d: [
        'Negative charge (due to adsorption of $\\text{Cl}^-$ ions)',
        'Zero charge (completely neutral)',
        'Negative charge (due to adsorption of $\\text{OH}^-$ ions)'
      ],
      sol: 'Hydrolysis of $\\text{FeCl}_3$ forms hydrated $\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$ sol particles that preferentially adsorb common $\\text{Fe}^{3+}$ ions, making $\\text{Fe(OH)}_3$ a positively charged lyophobic sol.'
    },
    {
      q: 'During the **iodoform preparation** from acetone (or ethanol) using $\\text{I}_2$ and aqueous $\\text{NaOH}$ (or $\\text{Na}_2\\text{CO}_3$), the characteristic yellow crystalline product formed has the formula:',
      ok: '$\\text{CHI}_3$ (antiseptic smell)',
      d: ['$\\text{CH}_3\\text{I}$', '$\\text{CI}_4$', '$\\text{CH}_2\\text{I}_2$'],
      sol: '$\\text{CH}_3\\text{COCH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\rightarrow \\text{CHI}_3\\downarrow (\\text{yellow}) + \\text{CH}_3\\text{COONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}$.'
    }
  ];
  pracExtra.forEach((item, idx) => {
    const tag = nextTag();
    out.push(buildMcq({
      id: `${cid}-prac-${idx + 1}`,
      chapterId: cid, subject: 'chemistry', year: tag.year, shift: tag.shift, diff: 'Easy',
      question: item.q, correct: item.ok, distractors: item.d, solution: item.sol
    }));
  });
  // 2 Numericals on R_f value & Potash alum water molecules
  out.push(buildNum({
    id: `${cid}-prac-num-1`, chapterId: cid, subject: 'chemistry', ...nextTag(), diff: 'Easy',
    question: 'In a thin-layer chromatography (TLC) experiment, a pigment spot travelled $4.5\\text{ cm}$ from the base line while the solvent front travelled $7.5\\text{ cm}$. Calculate the $R_f$ value of the pigment.',
    answer: Number(fmt(4.5 / 7.5, 2)),
    solution: '$R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent}}} = \\frac{4.5}{7.5} = 0.6$.'
  }));
  out.push(buildNum({
    id: `${cid}-prac-num-2`, chapterId: cid, subject: 'chemistry', ...nextTag(), diff: 'Easy',
    question: 'In a paper chromatography experiment to separate red and blue inks, the blue component moved $6.4\\text{ cm}$ while the solvent front moved $8.0\\text{ cm}$. Calculate its retardation factor $R_f$.',
    answer: Number(fmt(6.4 / 8.0, 2)),
    solution: '$R_f = \\frac{6.4}{8.0} = 0.8$.'
  }));

  return out;
}

export const CHAPTER_PYQ_BUILDERS = {
  'chem-periodic': buildPeriodic,
  'chem-bonding': buildBonding,
  'chem-pblock': buildPblock,
  'chem-dfblock': buildDfblock,
  'chem-coordination': buildCoordination,
  'chem-salt': buildSalt
};
