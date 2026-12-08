// Simulations. Le catalogue existant (src/app/simulations/curriculum.js) range les
// simulations par clés de niveau ; ce module les relie aux niveaux du programme et
// fixe le contrat qu'une fiche de simulation devra respecter.

import { findItem, SUBJECTS } from '../academic/index.js';
import { editorialProblems } from '../content/index.js';

/** Clés de niveau du catalogue existant → niveaux du programme. */
export const LEVEL_KEYS = {
  sixieme: '6e',
  cinquieme: '5e',
  quatrieme: '4e',
  troisieme: '3e',
  seconde: '2nde',
  premiere: '1ère',
  terminale: 'Tle',
};

export const levelOfKey = (key) => LEVEL_KEYS[key] || null;

/**
 * Champs d'une fiche de simulation : `refs` la rattache aux chapitres du programme
 * (« pc-tle-s:P11 »), `version` et `status` au circuit éditorial, `offline` dit si
 * elle fonctionne sans réseau.
 */
export const SIMULATION_FIELDS = ['id', 'title', 'level', 'subject', 'refs', 'version', 'status', 'offline'];

export * from './catalogue6e.js';
export * as solides from './modeles/solides.js';
export * as sphere from './modeles/sphere.js';
export * as photosynthese from './modeles/photosynthese.js';
export * as cellule from './modeles/cellule.js';

/**
 * Problèmes d'une fiche de simulation : champs obligatoires, circuit éditorial,
 * rattachement à des chapitres qui existent au niveau et dans la matière annoncés.
 */
export function ficheProblems(fiche) {
  const problems = [...editorialProblems(fiche)];
  for (const f of SIMULATION_FIELDS) if (fiche?.[f] === undefined) problems.push(`champ manquant : ${f}`);
  if (!SUBJECTS[fiche?.subject]) problems.push(`matière inconnue : ${fiche?.subject}`);
  if (!Array.isArray(fiche?.refs) || fiche.refs.length === 0) problems.push('aucun chapitre rattaché');
  for (const ref of fiche?.refs || []) {
    const found = findItem(ref);
    if (!found) problems.push(`chapitre introuvable : ${ref}`);
    else {
      if (found.programme.level !== fiche.level) problems.push(`${ref} n’est pas au niveau ${fiche.level}`);
      if (found.programme.subject !== fiche.subject) problems.push(`${ref} n’est pas en ${fiche.subject}`);
    }
  }
  if (fiche?.kind === 'labo3d') {
    if (!fiche.missions?.length) problems.push('labo 3D sans mission');
    for (const m of fiche.missions || []) if (typeof m.reussie !== 'function' || !m.texte) problems.push(`mission incomplète : ${m.id}`);
  } else if (!fiche?.href) problems.push('simulation classique sans lien');
  return problems;
}
