// Pages de chapitre de la bibliothèque V2, par référence « programme:code ».
// Chaque contenu est un brouillon original SymLab tant qu'il n'a pas été relu
// (statut dans src/modules/courses/fiches, relectures dans docs/curriculum/validation-log.md).
import maths6eGeometriques from './maths-6e/geometriques.js';
import maths6eNumeriques from './maths-6e/numeriques.js';
import maths5e from './maths-5e/index.js';
import maths4e from './maths-4e/index.js';
import maths3e from './maths-3e/index.js';
import pc4e from './pc-4e/index.js';
import pc3e from './pc-3e/index.js';
import svt6e from './svt-6e/index.js';
import svt5e from './svt-5e/index.js';
import svt4e from './svt-4e/index.js';
import svt3e from './svt-3e/index.js';
import maths2ndeS from './maths-2nde-s/index.js';
import pc2ndeS from './pc-2nde-s/index.js';
import svt2ndeS from './svt-2nde-s/index.js';
import maths1ereS from './maths-1ere-s/index.js';
import pc1ereS from './pc-1ere-s/index.js';
import svt1ereS from './svt-1ere-s/index.js';
import { COMPLEMENTS, completer } from './complements/index.js';

const BRUTS = {
  ...maths6eNumeriques,
  ...maths6eGeometriques,
  ...svt6e,
  ...maths5e,
  ...svt5e,
  ...maths4e,
  ...pc4e,
  ...svt4e,
  ...maths3e,
  ...pc3e,
  ...svt3e,
  ...maths2ndeS,
  ...pc2ndeS,
  ...svt2ndeS,
  ...maths1ereS,
  ...pc1ereS,
  ...svt1ereS,
};

export const CONTENUS = Object.fromEntries(
  Object.entries(BRUTS).map(([ref, c]) => [ref, completer(c, COMPLEMENTS[ref])]),
);

export const contenuDe = (ref) => CONTENUS[ref] || null;

/** Chapitres qui utilisent une visualisation (dans la partie 6 ou dans l'activité). */
export function chapitresAvecVisualisation(widget) {
  return Object.values(CONTENUS)
    .filter((c) => [...(c.visualisations || []), c.activite?.visualisation].some((v) => v?.widget === widget))
    .map((c) => c.ref);
}
