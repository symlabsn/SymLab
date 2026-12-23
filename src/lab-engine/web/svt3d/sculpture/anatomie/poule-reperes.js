// Articulations internes de la poule (repère de ../poule.js, mètres), communes au squelette, aux
// organes et au corps sans plumes.
import { atelier, conduit, courbe } from './outils.js';
import { cone, ellipsoide } from '../sdf.js';
import { osLong, vertebre } from './outils.js';

/** Constructeurs sans déplacement, pour les points déjà placés dans le repère de l'animal. */
export const BRUT = { E: ellipsoide, C: cone, T: conduit, L: osLong, V: vertebre };
const id = atelier();
export const CORPS = { ...id, brut: BRUT };
export const TETE = { ...id, brut: BRUT };
export const COU = [[0.127, 0.3665, 0], [0.1165, 0.349, 0], [0.1085, 0.326, 0], [0.1025, 0.303, 0], [0.094, 0.2805, 0], [0.0785, 0.264, 0], [0.0605, 0.2615, 0]];
export const OSC = { tete: 'tete', cou: 'cou', corps: 'corps', queue: 'queue' };
export const aile = (s) => ({ epaule: [0.06, 0.247, 0.034 * s], coude: [-0.022, 0.237, 0.0575 * s], poignet: [0.05, 0.226, 0.0615 * s], bout: [-0.018, 0.2205, 0.0665 * s], axe: [0, 1, 0], os: ['corps', 'corps', 'corps'] });
const DOIGTS = [
  [0.04, 0.056, 4],
  [0.5, 0.048, 5],
  [-0.45, 0.044, 3],
  [Math.PI + 0.25, 0.028, 2],
];
export const patte = (s, c) => ({
  hanche: [-0.017, 0.2505, 0.0365 * s],
  genou: [0.034, 0.1985, 0.0475 * s],
  cheville: [-0.0025, 0.1145, 0.046 * s],
  pied: [0.0085, 0.0165, 0.046 * s],
  doigts: DOIGTS.map(([a, L, n]) => ({ a: [0.0105 + Math.cos(a) * 0.006, 0.0068, (0.046 + Math.sin(a) * 0.006) * s], b: [0.0105 + Math.cos(a) * L, 0.0034, (0.046 + Math.sin(a) * L) * s], n })),
  os: ['corps', `jambe${c}`, `jambe${c}`, `jambe${c}`],
});
export const couDe = courbe(COU);
