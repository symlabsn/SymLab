// Articulations internes du pigeon (repère de ../pigeon.js, mètres, ailes étendues sur les côtés).
// Le tronc et la tête suivent le plan de la poule, réduits et redressés (atelier).
import { BRUT } from './poule-reperes.js';
import { atelier, mel } from './outils.js';

export const CORPS = { ...atelier({ s: 0.66, a: 0.155, de: [0, 0.273, 0], vers: [-0.004, 0.019, 0] }), brut: BRUT };
export const TETE = { ...atelier({ s: 0.78, a: 0, de: [0.141, 0.3755, 0], vers: [0.1005, 0.0645, 0] }), brut: BRUT };
export const COU = [[0.0915, 0.0565, 0], [0.083, 0.0485, 0], [0.0735, 0.038, 0], [0.062, 0.0265, 0], [0.05, 0.0195, 0], [0.036, 0.0185, 0]];
export const OSC = { tete: 'tete', cou: 'cou', corps: 'corps', queue: 'corps' };
const z = (p, s) => [p[0], p[1], p[2] * s];
export const aile = (s, c) => ({ epaule: z([0.03, 0.024, 0.0265], s), coude: z([0.03, 0.024, 0.069], s), poignet: z([0.03, 0.024, 0.124], s), bout: z([0.027, 0.023, 0.176], s), axe: [1, 0, 0], os: [`hum${c}`, `ulna${c}`, `main${c}`] });
const DOIGTS = [
  [0, 0.029, 3],
  [0.42, 0.024, 2],
  [-0.4, 0.022, 4],
  [Math.PI - 0.15, 0.016, 2],
];
export const patte = (s, c) => ({
  hanche: [-0.0125, 0.0025, 0.0225 * s],
  genou: [0.016, -0.034, 0.0165 * s],
  cheville: [-0.0036, -0.0595, 0.016 * s],
  pied: [0.0018, -0.0795, 0.016 * s],
  doigts: DOIGTS.map(([a, L, n]) => ({ a: [0.0022 + Math.cos(a) * 0.0025, -0.0819, (0.016 + Math.sin(a) * 0.0025) * s], b: [0.0022 + Math.cos(a) * (L + 0.002), -0.0828, (0.016 + Math.sin(a) * L) * s], n })),
  os: [`cuisse${c}`, `jambe${c}`, `tarse${c}`, `doigts${c}`],
});
/** Conduits du cou, devant la colonne : dy les décale, z les met de côté. */
export const conduitCou = (d, lat) => COU.map((p, i) => [p[0] + 0.0062 + d - (i > 3 ? 0.002 : 0), p[1] - 0.0062 - (i > 3 ? 0.005 : 0), lat]);
export { mel };
