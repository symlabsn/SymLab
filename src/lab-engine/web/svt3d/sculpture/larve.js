// Larve d'anophèle au dernier stade (≈ 6 mm), AGRANDIE 50 FOIS (1 mm = 0,05 m) : tête brune,
// thorax large, abdomen à neuf anneaux, plaque respiratoire sur le dos du huitième : sans siphon,
// elle respire couchée À PLAT sous la surface (contrairement aux autres moustiques, qui pendent
// tête en bas). Allongée le long de x, tête vers +x, dos à y = 0 (la surface de l'eau).
import { ellipsoide, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

const MM = 0.05;
const v = (x, y, z) => [x * MM, y * MM, z * MM];
/** Chaîne d'os, de la tête à la queue (x en mm). */
export const CHAINE_LARVE = [2.35, 1.45, 0.6, -0.2, -1.0, -1.8, -2.6];
export const OS_LARVE = Object.fromEntries(CHAINE_LARVE.map((x, i) => [`l${i}`, v(x, -0.35, 0)]));
export const ANNEAUX_LARVE = [
  [1.65, 0.56, 0.42],
  [0.85, 0.36, 0.33],
  [0.35, 0.35, 0.32],
  [-0.15, 0.33, 0.31],
  [-0.65, 0.31, 0.3],
  [-1.15, 0.3, 0.29],
  [-1.65, 0.28, 0.28],
  [-2.12, 0.27, 0.27],
  [-2.58, 0.25, 0.25],
];
const os = (x) => {
  let k = 0;
  CHAINE_LARVE.forEach((a, i) => {
    if (Math.abs(a - x) < Math.abs(CHAINE_LARVE[k] - x)) k = i;
  });
  return `l${k}`;
};
function formes() {
  return [
    ellipsoide(v(2.55, -0.36, 0), v(0.42, 0.24, 0.33), { os: 'l0', matiere: 'tete', k: 0.002 }),
    [1, -1].map((s) => ellipsoide(v(2.55, -0.32, 0.27 * s), v(0.1, 0.1, 0.07), { os: 'l0', matiere: 'oeil', k: 0.001 })),
    [1, -1].map((s) => tube([v(2.8, -0.38, 0.16 * s), v(2.98, -0.44, 0.13 * s), v(3.05, -0.5, 0.03 * s)], [0.06 * MM, 0.07 * MM, 0.04 * MM], { os: 'l0', matiere: 'tete', k: 0.002 })),
    tube([v(2.3, -0.38, 0), v(1.9, -0.38, 0)], [0.15 * MM, 0.2 * MM], { os: 'l1', k: 0.004 }),
    ANNEAUX_LARVE.map(([x, rz, ry], i) => ellipsoide(v(x, -ry - 0.03, 0), v(i ? 0.33 : 0.62, ry, rz), { os: os(x), k: 0.004 })),
    // Huitième anneau : plaque respiratoire à fleur d'eau ; neuvième anneau et papilles.
    ellipsoide(v(-2.62, -0.05, 0), v(0.17, 0.07, 0.17), { os: 'l6', matiere: 'plaque', k: 0.0015 }),
    ellipsoide(v(-3.02, -0.36, 0), v(0.25, 0.17, 0.16), { os: 'l6', k: 0.004 }),
    [1, -1].map((s) => [0, 1].map((k) => tube([v(-3.2, -0.38 - 0.06 * k, 0.05 * s), v(-3.42, -0.42 - 0.12 * k, 0.12 * s), v(-3.58, -0.45 - 0.16 * k, 0.14 * s)], [0.055 * MM, 0.05 * MM, 0.02 * MM], { os: 'l6', matiere: 'papille', k: 0.0015 }))),
  ];
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
const T = { corps: hex('#8f8a5c'), pale: hex('#c9c093'), intestin: hex('#3f3a22'), tete: hex('#6b4423'), tache: hex('#33200f'), oeil: hex('#0d0a08'), plaque: hex('#2f2417'), papille: hex('#d8d3b4') };
function couleur([X, , Z], mat, n) {
  const x = X / MM;
  const z = Z / MM;
  let c = mix(T.corps, T.pale, lisse(0.12, 0.28, Math.abs(z)) * 0.6);
  c = mix(c, T.intestin, lisse(0.13, 0.05, Math.abs(z)) * lisse(2, 1.6, x) * 0.75 * lisse(-0.2, 0.5, n[1]));
  c = mix(c, T.tache, lisse(0.3, 0.5, perlin3(x * 5, n[1] * 2, z * 5)) * 0.35);
  if (mat.tete) c = mix(c, mix(T.tete, T.tache, lisse(0.1, 0.4, perlin3(x * 7, 0, z * 9 + 3)) * 0.8), mat.tete);
  if (mat.oeil) c = mix(c, T.oeil, mat.oeil);
  if (mat.plaque) c = mix(c, T.plaque, mat.plaque);
  if (mat.papille) c = mix(c, T.papille, mat.papille);
  return c;
}
const LARVE = {
  nom: 'larve',
  pas: 0.6,
  triangles: 9000,
  erreur: 0.002,
  poidsCouleur: 0.2,
  os: Object.keys(OS_LARVE),
  matieres: ['peau', 'tete', 'oeil', 'plaque', 'papille'],
  occlusion: { pas: 0.002, n: 5, force: 1, etalon: true },
  influences: { douceur: 0.012 },
  formes,
  couleur,
};
export default LARVE;
