// Pigeon biset sculpté (Columba livia, forme « barres bleues » des villes) : corps, cou, tête, bec
// et cire, pattes rouges. Environ 32 cm du bec au bout de la queue, 300 g. Mètres ; repère du
// squelette d'animation (svt3d/locomotion.jsx) : corps à l'origine, horizontal, tête vers +x ;
// l'oiseau posé est relevé de 19° par l'animation, ses pieds touchent alors le sol.
// Les ailes déployées et la queue en éventail restent des plumes séparées (vol) ; les ailes
// repliées et la queue fermée de l'oiseau posé sont sculptées à part (pigeon-plis.js).
import { cone, ellipsoide, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Z = [0, 0, 1];
const Y = [0, 1, 0];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
const OS = ['corps', 'cou', 'tete', ...COTES.flatMap(([, c]) => [`jambe${c}`, `tarse${c}`, `doigts${c}`])];

/** Doigts : [angle dans le plan du sol (rad, 0 = vers l'avant), longueur sans la griffe]. */
const DOIGTS = [
  [0, 0.029],
  [0.42, 0.024],
  [-0.4, 0.022],
  [Math.PI - 0.15, 0.016],
];

function patte(s, c) {
  const z = 0.016 * s;
  const j = (e) => ({ os: `jambe${c}`, ...e });
  const t = (e) => ({ os: `tarse${c}`, matiere: 'patte', ...e });
  const d = (e) => ({ os: `doigts${c}`, matiere: 'patte', ...e });
  const formes = [
    // Cuisse et jambe emplumées, fondues dans le ventre ; touffe jusqu'à l'articulation.
    cone([0.016, -0.03, 0.0155 * s], [0.004, -0.051, z], 0.0098, 0.0056, j({ k: 0.012, douceur: 0.006 })),
    ellipsoide([-0.0005, -0.0555, z], [0.0052, 0.0046, 0.0052], j({ k: 0.004 })),
    // Articulation intertarsienne, tarse écailleux, coussinet.
    ellipsoide([-0.0038, -0.0602, z], [0.003, 0.0033, 0.0029], t({ k: 0.0025 })),
    cone([-0.0035, -0.0605, z], [0.002, -0.0812, z], 0.0026, 0.0022, t({ k: 0.0018 })),
    ellipsoide([0.0022, -0.0818, z], [0.0034, 0.0022, 0.0033], d({ k: 0.002 })),
  ];
  for (const [a, L] of DOIGTS) {
    const dir = [Math.cos(a), 0, Math.sin(a) * s];
    const at = (u, dy) => [0.0022 + dir[0] * L * u, -0.0821 + dy, z + dir[2] * L * u];
    const r0 = a > 1 ? 0.0017 : 0.0019;
    // Trois phalanges, articulations un peu renflées.
    formes.push(cone(at(0, 0), at(0.36, -0.0002), r0, r0 * 0.86, d({ k: 0.0012 })));
    formes.push(cone(at(0.36, -0.0002), at(0.7, -0.0004), r0 * 0.86, r0 * 0.76, d({ k: 0.001 })));
    formes.push(cone(at(0.7, -0.0004), at(1, -0.0006), r0 * 0.76, r0 * 0.66, d({ k: 0.001 })));
    for (const u of [0.36, 0.7]) formes.push(ellipsoide(at(u, -0.0002), [r0 * 0.95, r0 * 0.92, r0 * 0.95], d({ k: 0.0008 })));
    // Griffe sombre, courbée vers le sol.
    const b = at(1, -0.0006);
    const g = [b[0] + dir[0] * 0.0042, b[1] - 0.0011, b[2] + dir[2] * 0.0042];
    formes.push(cone(b, g, r0 * 0.6, 0.00055, d({ matiere: 'griffe', k: 0.0006 })));
  }
  return formes;
}

/** Tronc seul (sert aussi de moule aux ailes repliées, voir pigeon-plis.js). */
export function tronc() {
  const corps = (e) => ({ os: 'corps', ...e });
  return [
    // Bréchet et poitrine bombée, dos, ventre, croupion effilé vers la queue, sous-caudales.
    ellipsoide([0.018, -0.005, 0], [0.06, 0.043, 0.0355], corps({ rot: [0, 0, -0.12], k: 0.02 })),
    ellipsoide([-0.01, 0.011, 0], [0.068, 0.026, 0.0325], corps({ k: 0.03 })),
    ellipsoide([-0.035, -0.012, 0], [0.048, 0.029, 0.03], corps({ k: 0.03 })),
    cone([-0.045, 0.006, 0], [-0.086, 0.0065, 0], 0.024, 0.0105, corps({ aplat: [Y, 0.75], k: 0.025 })),
    ellipsoide([-0.071, -0.005, 0], [0.027, 0.011, 0.014], corps({ rot: [0, 0, 0.15], k: 0.02 })),
  ];
}

function formes() {
  const cou = (e) => ({ os: 'cou', douceur: 0.008, ...e });
  const tete = (e) => ({ os: 'tete', ...e });
  const nu = (e) => tete({ douceur: 0.0008, ...e });
  return [
    tronc(),
    // Cou épais (plumes du cou), jabot.
    cone([0.046, 0.016, 0], [0.08, 0.046, 0], 0.029, 0.0185, cou({ aplat: [Z, 0.88], k: 0.022 })),
    cone([0.08, 0.046, 0], [0.096, 0.0575, 0], 0.0185, 0.0148, cou({ aplat: [Z, 0.9], k: 0.012 })),
    ellipsoide([0.073, 0.029, 0], [0.021, 0.017, 0.018], cou({ k: 0.016 })),
    // Tête ronde : crâne, front, joues et menton.
    ellipsoide([0.101, 0.0635, 0], [0.0185, 0.0158, 0.0132], tete({ k: 0.01 })),
    ellipsoide([0.1125, 0.0632, 0], [0.0102, 0.0096, 0.0086], tete({ k: 0.008 })),
    ellipsoide([0.1095, 0.0548, 0], [0.012, 0.0076, 0.0086], tete({ k: 0.008 })),
    // Cercle orbitaire (peau nue autour de l'œil).
    COTES.map(([s]) => ellipsoide([0.1055, 0.0655, 0.0108 * s], [0.0056, 0.0056, 0.0024], nu({ matiere: 'orbite', k: 0.002 }))),
    // Bec fin un peu crochu, mandibule inférieure, cire blanche en deux lobes.
    cone([0.1155, 0.0587, 0], [0.1405, 0.0525, 0], 0.0037, 0.0011, nu({ matiere: 'bec', aplat: [Z, 0.78], k: 0.0026 })),
    ellipsoide([0.1401, 0.0518, 0], [0.0019, 0.0017, 0.0011], nu({ matiere: 'bec', k: 0.001 })),
    cone([0.1145, 0.0545, 0], [0.1372, 0.0511, 0], 0.003, 0.0009, nu({ matiere: 'bec', aplat: [Z, 0.8], k: 0.0018 })),
    COTES.map(([s]) => ellipsoide([0.1218, 0.0603, 0.0021 * s], [0.0058, 0.0031, 0.0028], nu({ matiere: 'cire', rot: [0, 0, -0.22], k: 0.0015 }))),
    COTES.map(([s, c]) => patte(s, c)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  tete: hex('#6c7684'),
  vert: hex('#4d6a5d'),
  pourpre: hex('#6a5274'),
  poitrine: hex('#7f7a8a'),
  ventre: hex('#8b939f'),
  manteau: hex('#97a0ab'),
  croupion: hex('#aeb4bc'),
  dessous: hex('#7a828e'),
  bec: hex('#2a2829'),
  pointe: hex('#4b4746'),
  cire: hex('#e6e2d9'),
  orbite: hex('#a3878d'),
  patte: hex('#c4525a'),
  ecaille: hex('#9c3a43'),
  griffe: hex('#2a2420'),
};
const T = TEINTES;

/** Part « cou irisé » d'un point (0 à 1), pour la couleur et le reflet du matériau. */
export function irise(x, y) {
  // Axe du cou : de la base (0,05 ; 0,018) à la nuque (0,092 ; 0,056).
  const u = ((x - 0.05) * 0.042 + (y - 0.018) * 0.038) / (0.042 * 0.042 + 0.038 * 0.038);
  return lisse(-0.25, 0.1, u) * (1 - lisse(0.82, 1.02, u));
}

function couleur([x, y, z], mat, n) {
  // Plumage : tête ardoise, cou vert et pourpre, poitrine vineuse, dos clair, croupion pâle.
  let c = T.ventre;
  c = mix(c, T.manteau, lisse(0.005, 0.03, y) * lisse(0.06, -0.01, x) * lisse(-0.09, -0.04, x));
  c = mix(c, T.croupion, lisse(-0.045, -0.06, x) * lisse(0.0, 0.014, y));
  c = mix(c, T.dessous, lisse(-0.055, -0.07, x) * lisse(-0.002, -0.01, y));
  c = mix(c, T.poitrine, lisse(0.02, 0.045, x) * lisse(0.01, -0.01, y));
  const k = irise(x, y);
  const pourpre = lisse(0.035, 0.012, y + 0.25 * Math.abs(z)) * 0.8;
  c = mix(c, mix(T.vert, T.pourpre, pourpre), k);
  c = mix(c, T.tete, lisse(0.086, 0.095, x + 0.35 * (y - 0.056)));
  // Léger moutonnement des plumes.
  const g = 0.035 * Math.sin(x * 900 + Math.sin(z * 700) * 2) * Math.sin(y * 800 + x * 300);
  c = c.map((v) => v * (1 + g));
  // Parties nues.
  if (mat.orbite) c = mix(c, T.orbite, mat.orbite);
  if (mat.bec) c = mix(c, mix(T.bec, T.pointe, lisse(0.133, 0.141, x)), mat.bec);
  if (mat.cire) c = mix(c, T.cire, mat.cire);
  if (mat.patte) {
    // Écailles (scutelles) en travers du tarse et des doigts.
    const sc = 0.5 + 0.5 * Math.sin((y * 0.9 + x * 0.4) * 2600);
    c = mix(c, mix(T.patte, T.ecaille, lisse(0.75, 1, sc) * 0.55 * (n[1] > 0.7 ? 0.5 : 1)), mat.patte);
  }
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  return c;
}

const PIGEON = {
  nom: 'pigeon',
  pas: 0.7,
  triangles: 36000,
  erreur: 0.0006,
  os: OS,
  matieres: ['plume', 'bec', 'cire', 'orbite', 'patte', 'griffe'],
  occlusion: { pas: 0.004, n: 5, force: 1.2, etalon: true },
  influences: { douceur: 0.004 },
  formes,
  couleur,
};
export default PIGEON;

export { formes, OS as OS_PIGEON, patte as pattePigeon, couleur as couleurPigeon };
export function champ() {
  return scene(formes());
}
