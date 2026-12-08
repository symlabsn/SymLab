// Établissements. Un établissement relève d'une inspection d'académie (IA) et d'une
// inspection de l'éducation et de la formation (IEF), et offre un ou deux cycles.

import { LEVELS, LEVEL_CYCLE } from '../academic/niveaux.js';

export const INSTITUTION_KINDS = {
  cem: { label: 'Collège d’enseignement moyen (CEM)', cycles: ['college'] },
  lycee: { label: 'Lycée', cycles: ['lycee'] },
  'college-lycee': { label: 'Établissement avec collège et lycée', cycles: ['college', 'lycee'] },
};

export const SECTORS = { public: 'Public', prive: 'Privé' };

/** Classes qu'un type d'établissement peut accueillir. */
export function levelsOffered(kind) {
  const cycles = INSTITUTION_KINDS[kind]?.cycles || [];
  return LEVELS.filter((level) => cycles.includes(LEVEL_CYCLE[level]));
}
