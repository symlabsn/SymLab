// Araignée sculptée (araignée-loup, Lycosidae) : céphalothorax en poire, tête relevée à huit
// yeux en trois rangées (deux grands yeux qui regardent devant), chélicères et pédipalpes, fin
// pédicelle, abdomen ovale à filières, huit pattes à sept articles (genoux au-dessus du corps,
// tarses posés). Corps ≈ 2,3 cm, envergure ≈ 5 cm. Mètres, sol à y = 0, tête vers +x.
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { lisse, perlin2 } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

export const OS_ARAIGNEE = {
  corps: [0.0035, 0.006, 0],
  abdomen: [-0.0016, 0.0062, 0],
};

/** Yeux : [centre (côté gauche), rayon]. Rangée avant, grands yeux, rangée arrière. */
export const YEUX = [
  [[0.0086, 0.0072, 0.0006], 0.00028],
  [[0.0084, 0.0071, 0.0017], 0.00026],
  [[0.0081, 0.0084, 0.0011], 0.00062],
  [[0.0069, 0.0092, 0.0019], 0.00048],
];

/** Pattes : angle de départ autour du céphalothorax, direction, longueur relative. */
export const PATTES = [
  { a0: 0.55, a: 0.55, L: 1.12 },
  { a0: 1.1, a: 1.12, L: 1.0 },
  { a0: 1.75, a: 1.95, L: 0.92 },
  { a0: 2.35, a: 2.55, L: 1.22 },
];

/** Articulations d'une patte du côté s : hanche, genou (au-dessus du corps), cheville, bout. */
export function articulations({ a0, a, L }, s) {
  const A = [0.0036 + Math.cos(a0) * 0.0036, 0.0046, Math.sin(a0) * 0.0032 * s];
  const d = [Math.cos(a), Math.sin(a) * s];
  const at = (r, y) => [A[0] + d[0] * r * L, y, A[2] + d[1] * r * L];
  return [A, at(0.0034, 0.0078), at(0.0078, 0.0112 + 0.0008 * L), at(0.0118, 0.0088), at(0.0168, 0.0042), at(0.0214, 0.0003)];
}

function pattes(s) {
  const f = [];
  for (const p of PATTES) {
    const pts = articulations(p, s);
    f.push(tube(pts, [0.00088, 0.0008, 0.00068, 0.00054, 0.0004, 0.00027], { os: 'corps', matiere: 'patte', k: 0.0003 }));
    // Genou (patella) à peine renflé.
    f.push(ellipsoide(pts[2], [0.00074, 0.0007, 0.0007], { os: 'corps', matiere: 'patte', k: 0.0005 }));
  }
  return f;
}

function formes() {
  const c = (e) => ({ os: 'corps', ...e });
  const ab = (e) => ({ os: 'abdomen', ...e });
  return [
    // Céphalothorax : plaque bombée en poire, tête plus haute devant ; dessous plat.
    ellipsoide([0.0036, 0.006, 0], [0.0052, 0.0029, 0.0041], c({ k: 0.002 })),
    ellipsoide([0.0064, 0.0071, 0], [0.0029, 0.0024, 0.0026], c({ k: 0.0022 })),
    plan([0, 0.0034, 0], [0, -1, 0], c({ op: '&', k: 0.0008 })),
    // Fovéa (petit creux au milieu du dos).
    ellipsoide([0.0026, 0.0089, 0], [0.0008, 0.0005, 0.00025], c({ op: '-', k: 0.0004 })),
    // Chélicères et pédipalpes.
    COTES.map(([s]) => ellipsoide([0.0083, 0.0054, 0.001 * s], [0.0014, 0.0021, 0.001], c({ matiere: 'chelicere', rot: [0, 0, 0.35], k: 0.0006 }))),
    COTES.map(([s]) => tube([[0.0074, 0.0049, 0.0016 * s], [0.0099, 0.0069, 0.0027 * s], [0.0119, 0.0046, 0.0031 * s], [0.0128, 0.0018, 0.0031 * s]], [0.00062, 0.00056, 0.00048, 0.00044], c({ matiere: 'patte', k: 0.0003 }))),
    // Yeux noirs et brillants.
    COTES.map(([s]) => YEUX.map(([p, r]) => ellipsoide([p[0], p[1], p[2] * s], [r, r, r], c({ matiere: 'oeil', k: 0.00015 })))),
    // Pédicelle étroit, abdomen ovale, filières.
    cone([-0.0011, 0.0057, 0], [-0.0022, 0.0062, 0], 0.0009, 0.0011, ab({ k: 0.0005 })),
    ellipsoide([-0.0082, 0.0074, 0], [0.0068, 0.0052, 0.005], ab({ matiere: 'abdomen', k: 0.001 })),
    COTES.map(([s]) => cone([-0.0142, 0.0064, 0.0005 * s], [-0.0156, 0.006, 0.0007 * s], 0.0005, 0.00025, ab({ matiere: 'abdomen', k: 0.0003 }))),
    COTES.map(([s]) => pattes(s)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  brun: hex('#4a3524'),
  sombre: hex('#21170f'),
  pale: hex('#a98c62'),
  gris: hex('#5d5040'),
  patte: hex('#5c4530'),
  oeil: hex('#050505'),
};
const T = TEINTES;

function couleur([x, y, z], mat, n) {
  const az = Math.abs(z);
  let c = T.brun;
  if (x > -0.0012) {
    // Céphalothorax : bande médiane claire (plus large sur la tête), stries rayonnantes
    // sombres, bandes claires sur les bords.
    const largeur = 0.0009 + 0.0007 * lisse(0.0035, 0.0072, x);
    const bande = lisse(largeur, largeur * 0.6, az);
    const ang = Math.atan2(z, x - 0.0026);
    const stries = lisse(0.55, 0.95, Math.abs(Math.sin(ang * 4.5))) * lisse(0.0012, 0.003, Math.hypot(x - 0.0026, z));
    c = mix(T.brun, T.sombre, 0.35 + stries * 0.4);
    c = mix(c, T.pale, bande * lisse(0.0, 0.5, n[1]) * 0.9);
    c = mix(c, T.pale, lisse(0.0024, 0.0031, az) * lisse(0.0041, 0.0033, az) * lisse(-0.2, 0.4, n[1]) * 0.7);
  }
  if (mat.abdomen) {
    // Abdomen : marque cardiaque sombre en lance devant, chevrons clairs derrière, mouchetures.
    const u = (x + 0.0015) / -0.0135;
    const lance = lisse(0.0012, 0.0005, az - 0.0006 * Math.sin(u * Math.PI)) * lisse(0.0, 0.1, u) * lisse(0.5, 0.4, u);
    const chev = lisse(0.6, 0.9, Math.sin((u - az * 90) * 32)) * lisse(0.42, 0.52, u) * lisse(0.0036, 0.0014, az);
    const mouche = lisse(0.35, 0.6, perlin2(x * 2600, z * 2600 + y * 1000));
    let a = mix(T.gris, T.brun, 0.4);
    a = mix(a, T.sombre, lance * 0.75);
    a = mix(a, T.pale, chev * 0.85);
    a = mix(a, T.pale, lisse(0.0011, 0.0005, az) * lisse(0.12, 0.2, u) * lisse(0.45, 0.35, u) * 0.5);
    a = mix(a, T.pale, mouche * 0.25);
    a = mix(a, T.pale, lisse(-0.2, -0.7, n[1]) * 0.45);
    c = mix(c, a, mat.abdomen);
  }
  if (mat.patte) {
    // Pattes annelées : anneaux sombres près des articulations, dessous plus clair.
    const r = Math.hypot(x - 0.0036, z);
    const anneau = lisse(0.4, 0.85, Math.sin(r * 1450 + 0.8));
    let p = mix(T.patte, T.sombre, anneau * 0.7);
    p = mix(p, T.pale, lisse(-0.2, -0.8, n[1]) * 0.35);
    c = mix(c, p, mat.patte);
  }
  if (mat.chelicere) c = mix(c, T.sombre, mat.chelicere * 0.8);
  if (mat.oeil) c = mix(c, T.oeil, mat.oeil);
  // Pilosité : fin grain.
  const g = 0.07 * Math.sin(x * 5200 + Math.sin(z * 4700) * 2) * Math.sin(z * 5600 + y * 2100);
  return c.map((v) => v * (1 + g));
}

const ARAIGNEE = {
  nom: 'araignee',
  pas: 0.13,
  triangles: 20000,
  erreur: 0.002,
  poidsCouleur: 0.4,
  os: Object.keys(OS_ARAIGNEE),
  matieres: ['cuticule', 'patte', 'abdomen', 'chelicere', 'oeil'],
  occlusion: { pas: 0.0004, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0006 },
  formes,
  couleur,
};
export default ARAIGNEE;

export { formes };
export function champ() {
  return scene(formes());
}
