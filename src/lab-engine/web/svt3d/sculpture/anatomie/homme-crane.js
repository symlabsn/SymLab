// Crâne humain d'un élève de 12 ans (vraie grandeur, mètres), posé dans la tête de l'enfant sculpté
// (../enfant.js) : 28 dents peu spécialisées, en deux arcs serrés, sans barre ni croc. La mâchoire
// s'ouvre de haut en bas et glisse un peu de côté.
import { cone, ellipsoide } from '../sdf.js';
import { articulationsPersonne } from '../personne.js';
import { Z, conduit, hex, teinter } from './outils.js';
import { teinteOs } from './vache-crane.js';

const A = articulationsPersonne({ H: 1.26, tete: 1.12, enfant: true });
export const DEMI = 0.122 * 1.12 * (1.26 / 1.7) * 1.12;
const h = DEMI;
const [tx, ty] = A.tete;
export const T = (x, y, z = 0) => [tx + x * h, ty + 0.62 * h + y * h, z * h];
export const JOINTS = { tete: A.tete, machoire: T(-0.08, -0.24) };
const r = (x, y, z) => [x * h, y * h, z * h];
const COTES = [[1], [-1]];
const e = (x, y, z, q, m = {}) => ellipsoide(T(x, y, z), r(...q), { k: 0.012, ...m });
const c = (a, b, ra, rb, m = {}) => cone(T(...a), T(...b), ra * h, rb * h, { k: 0.008, ...m });

function crane() {
  return [
    e(-0.12, 0.24, 0, [0.7, 0.62, 0.52]),
    e(0.24, 0.12, 0, [0.28, 0.36, 0.42], { k: 0.03 }),
    e(0.3, -0.2, 0, [0.24, 0.26, 0.24], { k: 0.02 }),
    c([0.34, -0.4, 0], [0.3, -0.42, 0], 0.17, 0.2, { k: 0.02 }),
    COTES.map(([s]) => [
      // Arcade des sourcils, pommette, arcade zygomatique, mastoïde.
      conduit([T(0.52, 0.05, 0.05 * s), T(0.55, 0.12, 0.2 * s), T(0.46, 0.08, 0.38 * s), T(0.38, -0.08, 0.42 * s), T(0.42, -0.22, 0.32 * s), T(0.5, -0.24, 0.16 * s)], 0.055 * h, { k: 0.01 }),
      conduit([T(0.38, -0.16, 0.41 * s), T(0.16, -0.2, 0.5 * s), T(-0.06, -0.16, 0.48 * s)], 0.045 * h, { k: 0.008 }),
      e(-0.2, -0.3, 0.4 * s, [0.11, 0.17, 0.09]),
      e(0.46, -0.06, 0.215 * s, [0.24, 0.135, 0.14], { op: '-', k: 0.006 }),
      e(0.18, -0.1, 0.46 * s, [0.2, 0.18, 0.1], { op: '-', k: 0.02 }),
    ]),
    c([0.54, 0.02, 0], [0.62, -0.12, 0], 0.05, 0.035),
    e(0.6, -0.26, 0, [0.12, 0.12, 0.075], { op: '-', k: 0.006 }),
  ];
}
/** Arc dentaire : 7 dents par côté, de l'incisive centrale à la 2e molaire. */
const DENTS = [
  { g: 'incisives', x: 0.575, z: 0.045, l: 0.042, e: 0.55 },
  { g: 'incisives', x: 0.555, z: 0.125, l: 0.036, e: 0.6 },
  { g: 'canines', x: 0.512, z: 0.194, l: 0.037, e: 0.95, pointe: true },
  { g: 'premolaires', x: 0.443, z: 0.236, l: 0.036, e: 1.15, bosses: 2 },
  { g: 'premolaires', x: 0.367, z: 0.262, l: 0.036, e: 1.15, bosses: 2 },
  { g: 'molaires', x: 0.272, z: 0.284, l: 0.052, e: 1.0, bosses: 4 },
  { g: 'molaires', x: 0.158, z: 0.3, l: 0.05, e: 1.0, bosses: 4 },
];
function dents(groupe, haut) {
  const f = [];
  for (const [s] of COTES)
    for (const d of DENTS) {
      if (d.g !== groupe) continue;
      const [y0, y1] = haut ? [-0.46, -0.56] : [-0.67, -0.572];
      const x = d.x - (haut ? 0 : 0.03);
      const z = (d.z - (haut ? 0 : 0.012)) * s;
      const fin = haut ? 1 : 0.9;
      if (d.bosses) {
        f.push(c([x, y0, z], [x, y1 + (haut ? 0.02 : -0.02), z], d.l * 0.92 * fin, d.l * fin, { aplat: [Z, d.e], k: 0.0006 }));
        for (let i = 0; i < d.bosses; i++) {
          const dx = d.bosses === 4 ? (i < 2 ? -0.024 : 0.024) : 0;
          const dz = i % 2 ? 0.02 : -0.02;
          f.push(e(x + dx, y1 + (haut ? 0.016 : -0.016), z + dz, [0.024, 0.024, 0.021], { k: 0.0008 }));
        }
      } else {
        // Incisives en biseau, canine à peine pointue.
        const n = [Math.cos(d.z * 5), 0, Math.sin(d.z * 5) * s];
        f.push(cone(T(x - 0.02, y0, z * 0.94), T(x, y1, z), d.l * h * fin, d.l * h * fin * (d.pointe ? 0.42 : 0.88), { aplat: [n, d.e * 0.7], k: 0.0006 }));
      }
    }
  return f;
}
function mandibule() {
  return COTES.map(([s]) => [
    e(-0.08, -0.25, 0.44 * s, [0.05, 0.045, 0.075]),
    c([-0.08, -0.28, 0.44 * s], [-0.04, -0.62, 0.38 * s], 0.055, 0.1, { aplat: [Z, 0.45] }),
    c([0.1, -0.24, 0.42 * s], [0.06, -0.55, 0.38 * s], 0.035, 0.09, { aplat: [Z, 0.45], k: 0.012 }),
    conduit([T(-0.02, -0.7, 0.36 * s), T(0.22, -0.78, 0.29 * s), T(0.42, -0.82, 0.16 * s), T(0.5, -0.83, 0.03 * s)], 0.085 * h, { k: 0.01 }),
    conduit([T(0.12, -0.7, 0.3 * s), T(0.36, -0.7, 0.235 * s), T(0.5, -0.7, 0.1 * s), T(0.52, -0.7, 0.01 * s)], 0.052 * h, { k: 0.01 }),
    e(0.55, -0.86, 0.04 * s, [0.06, 0.07, 0.08]),
  ]);
}
const lot = (formes, plus = {}) => [{ formes, ...plus }];
const dent = ([, y]) => teinter(hex('#f3ecd9'), hex('#e2d3ae'), 0.4 + 0.2 * Math.sin(y * 2100));
const deux = (g) => [...lot(dents(g, true)), ...lot(dents(g, false), { os: 'machoire' })];
const HOMME_CRANE = {
  nom: 'homme-crane',
  pas: 1.5,
  erreur: 0.25,
  os: 'tete',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', lots: lot(crane()) },
    { id: 'mandibule', os: 'machoire', pas: 1.4, lots: lot(mandibule()) },
    { id: 'incisives', pas: 0.45, couleur: dent, lots: deux('incisives') },
    { id: 'canines', pas: 0.45, couleur: dent, lots: deux('canines') },
    { id: 'premolaires', pas: 0.45, couleur: dent, lots: deux('premolaires') },
    { id: 'molaires', pas: 0.45, couleur: dent, lots: deux('molaires') },
    { id: 'langue', os: 'machoire', pas: 1.3, couleur: '#c06f6a', lots: lot([conduit([T(0.05, -0.68), T(0.25, -0.63), T(0.42, -0.64)], (t) => (0.13 - 0.04 * t) * h, { aplat: [[0, 1, 0], 0.55], k: 0.006 }, 10)]) },
  ],
};
export default HOMME_CRANE;
