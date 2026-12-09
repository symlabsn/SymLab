// Pages de chapitre de la bibliothèque V2, par référence « programme:code ».
// Chaque contenu est un brouillon original SymLab tant qu'il n'a pas été relu
// (statut dans src/modules/courses/fiches, relectures dans docs/curriculum/validation-log.md).
import maths6eA1 from './maths-6e/A1.js';

export const CONTENUS = {
  'maths-6e:A1': maths6eA1,
};

export const contenuDe = (ref) => CONTENUS[ref] || null;
