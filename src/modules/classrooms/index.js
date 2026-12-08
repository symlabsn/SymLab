// Classes : une classe existe pour une année scolaire, dans un niveau et, au
// lycée, dans une série couverte (« Tle S2 A »).

import { isCovered } from '../academic/niveaux.js';

/** Ce qu'un enseignant peut donner à faire à sa classe. */
export const ASSIGNMENT_KINDS = {
  investigation: 'Investigation du labo',
  exercice: 'Exercice',
  'epreuve-blanche': 'Épreuve blanche (BFEM ou BAC)',
  chapitre: 'Chapitre de cours à étudier',
};

/** Nom affiché d'une classe : « 4e B », « Tle S2 A ». Une classe non couverte est refusée. */
export function classroomName({ level, series, group } = {}) {
  if (!isCovered(level, series || undefined)) {
    throw new Error(`Classe non couverte par SymLab : ${[level, series].filter(Boolean).join(' ') || '(vide)'}`);
  }
  return [level, series, group].filter(Boolean).join(' ');
}
