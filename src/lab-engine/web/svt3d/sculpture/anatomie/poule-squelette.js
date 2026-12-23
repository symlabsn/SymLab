// Squelette de la poule (voir oiseau.js et poule-reperes.js).
import { membres, squelette } from './oiseau.js';
import { BRUT, CORPS, COU, OSC, TETE, aile, patte } from './poule-reperes.js';

const pas = 1.6;
const POULE = {
  nom: 'poule-squelette',
  pas,
  erreur: 0.25,
  os: 'corps',
  pieces: squelette({ corps: CORPS, tete: TETE, cou: COU, osc: OSC, pas, vertebresCou: 14, rCou: 0.0034, lCou: 0.0105, brechet: 2.1, membres: membres({ aile, patte, r: 0.0026, pas, B: BRUT }) }),
};
export default POULE;
