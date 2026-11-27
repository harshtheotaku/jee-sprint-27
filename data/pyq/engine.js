import { sortLatestFirst } from './helpers.js';

const MODULE_MAP = {
  // Physics 1
  'phy-units': './physics_1.js',
  'phy-kinematics': './physics_1.js',
  'phy-nlm': './physics_1.js',
  'phy-wep': './physics_1.js',
  'phy-com': './physics_1.js',
  'phy-rotation': './physics_1.js',
  'phy-gravitation': './physics_1.js',
  'phy-solids-fluids': './physics_1.js',
  // Physics 2
  'phy-thermo': './physics_2.js',
  'phy-shm': './physics_2.js',
  'phy-waves': './physics_2.js',
  'phy-electrostatics': './physics_2.js',
  'phy-capacitors': './physics_2.js',
  'phy-current': './physics_2.js',
  'phy-magnetism': './physics_2.js',
  // Physics 3
  'phy-emi': './physics_3.js',
  'phy-ac': './physics_3.js',
  'phy-ray-optics': './physics_3.js',
  'phy-wave-optics': './physics_3.js',
  'phy-modern': './physics_3.js',
  'phy-semiconductors': './physics_3.js',
  'phy-experimental': './physics_3.js',
  // Chemistry 1
  'chem-mole': './chemistry_1.js',
  'chem-atomic': './chemistry_1.js',
  'chem-thermo': './chemistry_1.js',
  'chem-equilibrium': './chemistry_1.js',
  'chem-solutions': './chemistry_1.js',
  'chem-electro': './chemistry_1.js',
  'chem-kinetics': './chemistry_1.js',
  // Chemistry 2
  'chem-periodic': './chemistry_2.js',
  'chem-bonding': './chemistry_2.js',
  'chem-pblock': './chemistry_2.js',
  'chem-dfblock': './chemistry_2.js',
  'chem-coordination': './chemistry_2.js',
  'chem-salt': './chemistry_2.js',
  // Chemistry 3
  'chem-goc': './chemistry_3.js',
  'chem-hydrocarbons': './chemistry_3.js',
  'chem-haloalkanes': './chemistry_3.js',
  'chem-alcohols': './chemistry_3.js',
  'chem-carbonyls': './chemistry_3.js',
  'chem-amines': './chemistry_3.js',
  'chem-biomolecules': './chemistry_3.js',
  // Maths 1
  'math-sets': './maths_1.js',
  'math-quadratic': './maths_1.js',
  'math-complex': './maths_1.js',
  'math-seq': './maths_1.js',
  'math-pnc': './maths_1.js',
  'math-binomial': './maths_1.js',
  'math-matrices': './maths_1.js',
  // Maths 2
  'math-prob': './maths_2.js',
  'math-stats': './maths_2.js',
  'math-trig': './maths_2.js',
  'math-lines': './maths_2.js',
  'math-circles': './maths_2.js',
  'math-conics': './maths_2.js',
  'math-vectors': './maths_2.js',
  // Maths 3
  'math-lcd': './maths_3.js',
  'math-aod': './maths_3.js',
  'math-indef': './maths_3.js',
  'math-def': './maths_3.js',
  'math-area': './maths_3.js',
  'math-de': './maths_3.js',
  'math-3d': './maths_3.js'
};

const cache = new Map();

/**
 * Lazily loads & caches the verified 100+ PYQ bank for any chapterId,
 * strictly sorted latest-first (2026 -> 2025 -> 2024 -> 2023 -> 2022).
 */
export async function loadChapterPyqs(chapterId) {
  if (cache.has(chapterId)) return cache.get(chapterId);
  const path = MODULE_MAP[chapterId];
  if (!path) return [];
  const mod = await import(path);
  const builder = mod.CHAPTER_PYQ_BUILDERS?.[chapterId];
  if (typeof builder !== 'function') return [];
  const list = sortLatestFirst(builder());
  cache.set(chapterId, list);
  return list;
}

export function getAllPyqChapterIds() {
  return Object.keys(MODULE_MAP);
}
