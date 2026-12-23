// Nymphe d'anophèle (≈ 4 mm), AGRANDIE 50 FOIS (1 mm = 0,05 m) : en virgule, grosse partie avant où
// l'on devine l'œil, les pattes et l'aile du futur adulte, deux trompettes respiratoires qui
// touchent la surface (y = 0), abdomen recourbé dessous terminé par deux palettes. Avant vers +x.
import { cone, ellipsoide, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

const MM = 0.05;
const v = (x, y, z) => [x * MM, y * MM, z * MM];
export const OS_NYMPHE = { corps: v(0.3, -1.1, 0), queue: v(-0.45, -0.95, 0), bout: v(-1.45, -1.7, 0) };
/** Abdomen recourbé : [x, y, rayon]. */
export const COURBE_NYMPHE = [
  [-0.35, -0.85, 0.42],
  [-0.8, -0.85, 0.38],
  [-1.2, -1.05, 0.35],
  [-1.5, -1.4, 0.32],
  [-1.6, -1.8, 0.29],
  [-1.5, -2.2, 0.25],
  [-1.25, -2.52, 0.2],
];
function formes() {
  return [
    ellipsoide(v(0.35, -1.12, 0), v(0.92, 0.82, 0.68), { os: 'corps', k: 0.006 }),
    ellipsoide(v(0.7, -1.3, 0), v(0.55, 0.62, 0.52), { os: 'corps', k: 0.01 }),
    [1, -1].map((s) => [
      ellipsoide(v(0.95, -1.12, 0.42 * s), v(0.2, 0.24, 0.12), { os: 'corps', matiere: 'oeil', k: 0.002 }),
      // Étui de l'aile et des pattes, en relief.
      ellipsoide(v(0.3, -1.35, 0.52 * s), v(0.42, 0.6, 0.16), { os: 'corps', matiere: 'etui', rot: [0, 0, 0.35], k: 0.004 }),
      cone(v(0.2, -0.42, 0.22 * s), v(0.12, -0.02, 0.38 * s), 0.06 * MM, 0.15 * MM, { os: 'corps', matiere: 'trompette', k: 0.002 }),
      cone(v(0.125, -0.12, 0.36 * s), v(0.11, 0.04, 0.39 * s), 0.02 * MM, 0.12 * MM, { os: 'corps', op: '-', k: 0.001 }),
      ellipsoide(v(-0.98, -2.72, 0.13 * s), v(0.3, 0.05, 0.17), { os: 'bout', matiere: 'palette', rot: [0, 0, -0.6], k: 0.002 }),
    ]),
    COURBE_NYMPHE.map(([x, y, r], i) => ellipsoide(v(x, y, 0), v(r * 0.86, r * 0.86, r), { os: i < 3 ? 'queue' : 'bout', matiere: 'abdomen', k: 0.004 })),
    tube(COURBE_NYMPHE.map(([x, y]) => v(x, y, 0)), COURBE_NYMPHE.map(([, , r]) => r * 0.8 * MM), { os: 'queue', matiere: 'abdomen', k: 0.004 }),
  ];
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
const T = { corps: hex('#8b744a'), sombre: hex('#3d2d1a'), pale: hex('#c4ad7a'), oeil: hex('#100b08'), palette: hex('#cdbb8f') };
function couleur([X, Y, Z], mat) {
  const [x, y, z] = [X / MM, Y / MM, Z / MM];
  let c = mix(T.corps, T.pale, lisse(0.1, 0.45, perlin3(x * 3, y * 3, z * 3)) * 0.5);
  if (mat.etui) c = mix(c, mix(T.sombre, T.corps, 0.5 + 0.5 * Math.sin((x * 0.9 + y * 0.45) * 26)), mat.etui * 0.6);
  if (mat.abdomen) c = mix(c, mix(T.corps, T.sombre, lisse(0.35, 0.9, Math.sin(Math.atan2(y + 1.7, x + 0.7) * 11)) * 0.7), mat.abdomen);
  if (mat.trompette) c = mix(c, T.sombre, mat.trompette * 0.8);
  if (mat.palette) c = mix(c, T.palette, mat.palette);
  if (mat.oeil) c = mix(c, T.oeil, mat.oeil * 0.85);
  return c;
}
const NYMPHE = {
  nom: 'nymphe',
  pas: 0.6,
  triangles: 8000,
  erreur: 0.002,
  poidsCouleur: 0.2,
  os: Object.keys(OS_NYMPHE),
  matieres: ['peau', 'oeil', 'etui', 'trompette', 'abdomen', 'palette'],
  occlusion: { pas: 0.003, n: 5, force: 1, etalon: true },
  influences: { douceur: 0.01 },
  formes,
  couleur,
};
export default NYMPHE;
