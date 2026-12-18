// Tilapia du Nil sculpté (Oreochromis niloticus, ≈ 30 cm avec la nageoire caudale) : corps haut et
// comprimé, profil de la nuque qui monte vers la dorsale, pédoncule caudal épais, tête à bouche
// terminale et lèvres épaisses, opercule (couvercle des branchies) en relief, narines, orbite.
// Repère du squelette d'animation (svt3d/locomotion.jsx) : tête vers +x, dos vers +y, axe sur
// y ≈ 0 ; le corps est découpé en tranches qui suivent la chaîne d'os de la queue. Les nageoires
// restent des membranes fines à rayons, posées sur le site.
import { cone, ellipsoide, groupe } from './sdf.js';
import { lisse } from '../bruit.js';

const Z = [0, 0, 1];

/** Profil : [x, centre y, demi-hauteur, demi-épaisseur] du museau au pédoncule. */
const PROFIL = [
  [0.134, -0.007, 0.0105, 0.0072],
  [0.127, -0.004, 0.02, 0.0108],
  [0.118, -0.002, 0.029, 0.0142],
  [0.11, 0.0, 0.039, 0.0175],
  [0.096, 0.003, 0.045, 0.0195],
  [0.075, 0.006, 0.0515, 0.0215],
  [0.049, 0.007, 0.055, 0.0228],
  [0.025, 0.008, 0.0558, 0.0228],
  [0.003, 0.008, 0.0555, 0.0222],
  [-0.02, 0.0075, 0.051, 0.0205],
  [-0.035, 0.0068, 0.046, 0.019],
  [-0.05, 0.006, 0.04, 0.017],
  [-0.065, 0.0045, 0.031, 0.0145],
  [-0.085, 0.002, 0.021, 0.0105],
  [-0.096, 0.001, 0.0175, 0.008],
  [-0.106, 0.0, 0.0155, 0.0055],
];

/** Os qui porte une tranche (chaîne de la queue, tête devant x = 0,04). */
export function osDe(x) {
  if (x > 0.04) return 'tete';
  if (x > 0.02) return 'corps';
  if (x > -0.02) return 'q1';
  if (x > -0.055) return 'q2';
  if (x > -0.085) return 'q3';
  if (x > -0.103) return 'q4';
  return 'q5';
}

/** Centre, demi-hauteur et demi-épaisseur interpolés à l'abscisse x. */
export function profil(x) {
  if (x >= PROFIL[0][0]) return PROFIL[0].slice(1);
  for (let i = 1; i < PROFIL.length; i++)
    if (x >= PROFIL[i][0]) {
      const [a, b] = [PROFIL[i], PROFIL[i - 1]];
      const t = (x - a[0]) / (b[0] - a[0]);
      return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * t);
    }
  return PROFIL[PROFIL.length - 1].slice(1);
}

function tranches() {
  const f = [];
  for (let i = 0; i < PROFIL.length - 1; i++) {
    const [xa, ya, ra, ea] = PROFIL[i];
    const [xb, yb, rb, eb] = PROFIL[i + 1];
    f.push(cone([xa, ya, 0], [xb, yb, 0], ra, rb, { aplat: [Z, (ea / ra + eb / rb) / 2], os: osDe((xa + xb) / 2), k: 0.006, douceur: 0.01 }));
  }
  return f;
}

function formes() {
  const t = (e) => ({ os: 'tete', ...e });
  return [
    tranches(),
    // Ventre un peu plus rond sous les pectorales, dos légèrement caréné.
    ellipsoide([0.04, -0.03, 0], [0.06, 0.022, 0.017], { os: 'corps', k: 0.02, douceur: 0.012 }),
    // Préopercule (ligne courbe derrière l'œil) puis opercule, plus saillant : son bord arrière
    // dessine l'ouïe.
    groupe([groupe(tranches().slice(0, 7), { decalage: 0.0007 }), ellipsoide([0.105, -0.006, 0], [0.027, 0.031, 0.05], { op: '&', k: 0.0012 })], t({ k: 0.0008 })),
    groupe([groupe(tranches().slice(0, 7), { decalage: 0.0017 }), ellipsoide([0.093, -0.004, 0], [0.0165, 0.028, 0.05], { op: '&', k: 0.001 })], t({ k: 0.0006 })),
    // Lèvres épaisses (bouche terminale), fente et commissures de la bouche.
    cone([0.128, -0.0052, 0], [0.1525, -0.0094, 0], 0.0062, 0.0047, t({ aplat: [Z, 0.82], matiere: 'levre', k: 0.0022 })),
    cone([0.124, -0.0178, 0], [0.149, -0.0156, 0], 0.0056, 0.0043, t({ aplat: [Z, 0.82], matiere: 'levre', k: 0.0022 })),
    ellipsoide([0.1535, -0.0126, 0], [0.0068, 0.0014, 0.0058], t({ op: '-', k: 0.001 })),
    [1, -1].map((s) => ellipsoide([0.1385, -0.0126, 0.0069 * s], [0.0095, 0.001, 0.0043], t({ op: '-', k: 0.0008 }))),
    // Orbites (l'œil est posé sur le site), narines.
    [1, -1].map((s) => ellipsoide([0.124, 0.012, 0.0162 * s], [0.0071, 0.0071, 0.0036], t({ op: '-', k: 0.0015 }))),
    [1, -1].map((s) => ellipsoide([0.1335, 0.0052, 0.0079 * s], [0.0013, 0.0011, 0.0012], t({ op: '-', k: 0.0006 }))),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const DOS = hex('#646c58');
const FLANC = hex('#a2a99c');
const VENTRE = hex('#d9dbd0');
const BARRE = hex('#4f5648');
const TACHE = hex('#26251f');
const LEVRE = hex('#7c786b');
const ROSE = hex('#b98a7c');

/** Hauteur relative d'un point (−1 ventre, +1 dos) dans la tranche où il se trouve. */
export function hauteur(x, y) {
  const [yc, ry] = profil(x);
  return (y - yc) / ry;
}

function couleur([x, y, z], mat) {
  const h = hauteur(x, y);
  // Dos olive, flancs argentés, ventre blanc.
  let c = mix(FLANC, DOS, lisse(0.15, 0.75, h));
  c = mix(c, VENTRE, lisse(-0.25, -0.75, h));
  // Barres verticales sombres et discrètes (8 à 10 chez O. niloticus), surtout sur le haut des flancs.
  const ondule = x + 0.003 * Math.sin(y * 120);
  const barre = lisse(0.55, 0.95, 0.5 + 0.5 * Math.cos((ondule + 0.004) * ((2 * Math.PI) / 0.021)));
  c = mix(c, BARRE, barre * 0.32 * lisse(-0.5, 0.2, h) * lisse(0.085, 0.06, x) * lisse(-0.1, -0.085, x));
  // Gorge et joues un peu rosées, tache sombre au bord de l'opercule.
  c = mix(c, ROSE, 0.25 * lisse(-0.1, -0.6, h) * lisse(0.07, 0.11, x));
  c = mix(c, TACHE, 0.8 * lisse(0.0075, 0.004, Math.hypot(x - 0.081, y - 0.006)));
  // Tête un peu plus sombre au-dessus de l'œil.
  c = mix(c, DOS, 0.35 * lisse(0.1, 0.13, x) * lisse(0.0, 0.5, h));
  if (mat.levre) c = mix(c, LEVRE, mat.levre);
  const g = 0.04 * Math.sin(x * 700 + z * 300) * Math.sin(y * 500);
  return c.map((v) => v * (1 + g));
}

const TILAPIA = {
  nom: 'tilapia',
  pas: 0.6,
  triangles: 30000,
  erreur: 0.0006,
  os: ['tete', 'corps', 'q1', 'q2', 'q3', 'q4', 'q5'],
  matieres: ['ecaille', 'levre'],
  occlusion: { pas: 0.005, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.006 },
  formes,
  couleur,
};
export default TILAPIA;

export { formes };
