// Squelette du pigeon biset (voir oiseau.js et pigeon-reperes.js) : grand bréchet, longue aile.
import { membres, squelette } from './oiseau.js';
import { BRUT } from './poule-reperes.js';
import { CORPS, COU, OSC, TETE, aile, patte } from './pigeon-reperes.js';

const pas = 1.05;
const PIGEON_SQUELETTE = {
  nom: 'pigeon-squelette',
  pas,
  erreur: 0.25,
  os: 'corps',
  pieces: squelette({ corps: CORPS, tete: TETE, cou: COU, osc: OSC, pas, epaule: [0.0525, 0.2685, 0.036], vertebresCou: 13, rCou: 0.0021, lCou: 0.0058, brechet: 2.3, membres: membres({ aile, patte, r: 0.00155, pas, B: BRUT }) }),
};
export default PIGEON_SQUELETTE;
