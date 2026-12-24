// Cœur humain adulte ouvert par une coupe de face (vraie grandeur, mètres) : on voit les quatre cavités,
// la cloison, l'artère pulmonaire et l'aorte ouvertes jusqu'à leur sortie. Gauche de l'image = droite de
// la personne. Les vaisseaux sont un peu écartés pour rester lisibles (aorte derrière l'artère pulmonaire).
import { cone, ellipsoide, scene } from '../sdf.js';
import { conduit, hex, teinter } from './outils.js';
import { fbm3, lisse } from '../../bruit.js';
import { TRAJETS } from './coeur-trajets.js';

const C = (p) => p.map((v) => v / 100);
const el = (c, r, o = {}) => ellipsoide(C(c), C(r), { k: 0.004, ...o });
const co = (a, b, ra, rb, o = {}) => cone(C(a), C(b), ra / 100, rb / 100, { k: 0.004, ...o });
const tu = (pts, r, o = {}) => conduit(pts.map(C), typeof r === 'function' ? (t) => r(t) / 100 : r / 100, { k: 0.003, ...o }, 18);
const T = TRAJETS;
const MUSCLE = [
  co([2.0, 0.6, -0.1], [2.55, -4.5, 0], 2.75, 0.85, { k: 0.008 }),
  co([-2.0, 0.4, 0], [1.25, -3.75, 0.1], 2.05, 0.95, { k: 0.008 }),
  el([-3.25, 3.7, -0.1], [2.0, 1.95, 1.9], { k: 0.008 }),
  el([3.2, 3.9, -0.2], [1.9, 1.65, 1.75], { k: 0.008 }),
  // Oreillette : petite poche plissée sur le devant (auricule), coupée avec le reste.
  el([0, 2.2, -0.9], [2.6, 1.3, 1.1], { k: 0.008 }),
];
const VAISSEAUX = [
  tu(T.aorte.slice(1), (t) => 0.84 - 0.12 * lisse(0.45, 0.8, t)),
  tu([[1.5, 8.2, -0.6], [1.25, 9.2, -0.5], [0.9, 10.2, -0.4]], 0.36),
  tu([[2.4, 8.6, -0.9], [2.45, 9.4, -0.9], [2.5, 10.3, -0.8]], 0.32),
  tu([[3.2, 8.4, -1.3], [3.6, 9.3, -1.3], [4.0, 10.1, -1.2]], 0.32),
  tu(T.pulmonaire.slice(1), 0.8),
  tu(T.pulmonaireG, (t) => 0.66 - 0.12 * t),
  tu(T.pulmonaireD, (t) => 0.66 - 0.12 * t),
  tu(T.caveSup, 0.82),
  tu(T.caveInf, 0.84),
  tu(T.veineH, 0.56),
  tu(T.veineB, 0.56),
];
const moins = (l) => l.flat(Infinity).map((e) => ({ ...e, op: '-', k: 0.0015 }));
const CREUX_D = [
  co([-2.0, 0.3, 0], [0.55, -3.2, 0.1], 1.55, 0.45),
  el([-3.3, 3.75, 0], [1.6, 1.55, 1.5]),
  co([-2.7, 2.8, 0], [-2.3, 1.0, 0], 1.0, 1.05),
  tu(T.pulmonaire, 0.57),
  tu(T.pulmonaireG, (t) => 0.46 - 0.08 * t),
  tu(T.pulmonaireD, (t) => 0.46 - 0.08 * t),
  tu(T.caveSup, 0.62),
  tu(T.caveInf, 0.64),
];
const CREUX_G = [
  co([2.15, 0.35, 0], [2.75, -2.95, 0], 1.32, 0.45),
  el([3.25, 3.9, 0], [1.5, 1.25, 1.35]),
  co([2.95, 3.2, 0], [2.5, 1.1, 0], 0.88, 0.92),
  tu(T.aorte, (t) => 0.6 - 0.1 * lisse(0.45, 0.8, t)),
  tu(T.veineH, 0.38),
  tu(T.veineB, 0.38),
];
/** Colonnes charnues : reliefs du fond des ventricules et petits piliers des cordages. */
const PILIERS = [
  co([3.1, -3.0, -0.55], [2.95, -1.2, -0.5], 0.42, 0.26, { k: 0.002 }),
  co([1.75, -2.4, -0.5], [1.75, -1.0, -0.45], 0.36, 0.22, { k: 0.002 }),
  co([-0.2, -2.6, -0.45], [-0.9, -1.0, -0.5], 0.36, 0.22, { k: 0.002 }),
  co([-2.7, -0.9, -0.75], [-2.6, -0.1, -0.6], 0.34, 0.2, { k: 0.002 }),
  ...[[-1.5, -1.6, -1.1, -0.6, -2.7, -0.7], [-2.6, -0.6, -1.3, -1.2, -1.9, -1.0], [-0.9, -0.9, -1.35, 0.1, -2.6, -0.65], [2.3, -0.7, -1.15, 2.6, -2.7, -0.5], [2.8, -0.6, -1.1, 3.0, -2.5, -0.5]].map(([a, b, c, d, e, f]) => co([a, b, c], [d, e, f], 0.16, 0.12, { k: 0.0018 })),
];
/** Coupe : enlève l'avant (z > 0) sous la sortie des vaisseaux ; au-dessus, les tubes restent entiers. */
const COUPE = { type: 'coupe', boite: null, op: '-', k: 0.0006, d: (x, y, z) => Math.max(-z + 0.0002 * (fbm3(x * 420, y * 420, 3) - 0.5), y - 0.0515) };
/** Bouts des vaisseaux coupés net : on voit qu'ils sont creux. */
const BOUTS = [[-3.9, 10.3, -0.1], [-5.0, -5.3, -0.6], [7.55, 4.95, -0.35], [7.55, 3.05, -0.35], [7.3, 6.65, -0.4], [-7.1, 6.55, -1.1], [4.7, -5.2, -3.1], [0.8, 10.6, -0.35], [2.5, 10.75, -0.8], [4.12, 10.5, -1.2]].map((c, i) => el(c, i < 7 ? [0.95, 0.95, 0.95] : [0.55, 0.55, 0.55], { op: '-', k: 0.0006 }));
const dedansD = scene(CREUX_D);
const dedansG = scene(CREUX_G);
const vaisseau = [scene([tu(T.aorte.slice(2), 0.84), tu([[1.5, 8.2, -0.6], [0.9, 10.2, -0.4]], 0.4), tu([[2.4, 8.6, -0.9], [2.5, 10.3, -0.8]], 0.4), tu([[3.2, 8.4, -1.3], [4.0, 10.1, -1.2]], 0.4)]), scene([tu(T.pulmonaire.slice(2), 0.8), tu(T.pulmonaireG, 0.66), tu(T.pulmonaireD, 0.66)]), scene([tu(T.caveSup, 0.82), tu(T.caveInf, 0.84)]), scene([tu(T.veineH, 0.56), tu(T.veineB, 0.56)])];
const COUL = ['#d8483f', '#5f7fc4', '#4a68ad', '#d9574c'].map(hex);
const [CHAIR, GRAS, COUPEE, ENDO_D, ENDO_G] = ['#9c2f2a', '#e8c47c', '#c8615a', '#7b6fa6', '#d4635c'].map(hex);
function couleur([x, y, z], [, , nz]) {
  const f = fbm3(x * 260, y * 260, z * 260);
  const [dd, dg] = [dedansD.d(x, y, z), dedansG.d(x, y, z)];
  const tranche = lisse(-0.0008, -0.0001, z) * lisse(0.85, 0.97, nz) * lisse(0.0525, 0.0505, y);
  let c = teinter(CHAIR, hex('#b8463c'), f);
  // Graisse et petites artères du dehors, dans le sillon.
  c = teinter(c, GRAS, lisse(0.52, 0.72, fbm3(x * 90 + 4, y * 90, z * 90)) * 0.7 * lisse(0.012, 0.03, y + 0.02));
  const v = vaisseau.map((s) => s.d(x, y, z));
  const i = v.indexOf(Math.min(...v));
  c = teinter(c, COUL[i], lisse(0.0022, -0.0005, v[i]));
  const fibres = 0.5 + 0.5 * Math.sin((x * 0.35 + y) * 5200 + f * 9);
  const chair = teinter(COUPEE, hex('#e08d80'), fibres * 0.35 + f * 0.25);
  if (tranche > 0) c = teinter(c, teinter(chair, teinter(COUL[i], [1, 1, 1], 0.25), lisse(0.0012, -0.0004, v[i]) * lisse(0.028, 0.034, y)), tranche);
  const dans = lisse(0.0011, 0.0002, Math.min(dd, dg)) * (1 - tranche);
  if (dans > 0) c = teinter(c, teinter(dd < dg ? ENDO_D : ENDO_G, dd < dg ? hex('#9a8cc0') : hex('#e98d80'), f), dans);
  return c;
}
const COEUR = {
  nom: 'coeur-coupe',
  pas: 0.9,
  erreur: 0.1,
  os: 'corps',
  couleur,
  pieces: [{ id: 'coeur', lots: [{ formes: [...MUSCLE, ...VAISSEAUX, ...moins(CREUX_D), ...moins(CREUX_G), ...PILIERS, ...BOUTS, COUPE] }] }],
};
export default COEUR;
