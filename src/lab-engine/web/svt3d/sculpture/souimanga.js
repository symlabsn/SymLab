// Souimanga à longue queue mâle en plumage nuptial (Cinnyris pulchellus, corps ≈ 8 cm, longues
// rectrices) : vert métallique, plastron rouge bordé de jaune, ventre noir, long bec fin arqué vers
// le bas. Sculpté sans les ailes, qui sont des plumes séparées pour pouvoir voler. Mètres, sol à
// y = 0, tête vers +x. Os : le corps, la tête, la queue.
import { cone, ellipsoide, scene } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

const Z = [0, 0, 1];
export const OS_SOUIMANGA = { corps: [0, 0.042, 0], tete: [0.019, 0.0565, 0], queue: [-0.027, 0.0405, 0] };
/** Bout du bec et épaule de l'aile, repère de l'animal. */
export const BEC_SOUIMANGA = [0.0545, 0.0565, 0];
export const EPAULE = [0.0105, 0.0515, 0.0118];

function tronc() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    ellipsoide([0.009, 0.0455, 0], [0.0172, 0.0146, 0.0134], c({ rot: [0, 0, 0.42], k: 0.008 })),
    ellipsoide([-0.004, 0.0445, 0], [0.0215, 0.0134, 0.0132], c({ rot: [0, 0, 0.24], k: 0.009 })),
    ellipsoide([-0.017, 0.0395, 0], [0.0135, 0.0088, 0.0095], c({ rot: [0, 0, 0.16], k: 0.008 })),
    cone([-0.014, 0.0435, 0], [-0.03, 0.0398, 0], 0.0088, 0.0042, c({ aplat: [[0, 1, 0], 0.85], k: 0.007 })),
  ];
}
function queue() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  const f = [ellipsoide([-0.0295, 0.0398, 0], [0.0085, 0.0038, 0.005], q({ rot: [0, 0, 0.16], matiere: 'plume', k: 0.003 }))];
  for (const s of [1, -1]) {
    for (let i = 0; i < 4; i++) {
      const L = 0.031 - i * 0.0014;
      const e = (0.02 + i * 0.075) * s;
      const b = [-0.0285, 0.0396 - i * 0.0005, 0.0009 * (i + 0.5) * s];
      f.push(cone(b, [b[0] - Math.cos(0.16) * L, b[1] - Math.sin(0.16) * L, b[2] + Math.sin(e) * L], 0.0016, 0.0028, q({ aplat: [[-0.15, 1, 0.12 * s], 0.2], k: 0.0003 })));
    }
    // Deux longues rectrices médianes.
    f.push(cone([-0.0285, 0.0402, 0.0007 * s], [-0.083, 0.0312, 0.0014 * s], 0.0016, 0.0013, q({ aplat: [[-0.15, 1, 0], 0.24], k: 0.0003 })));
  }
  return f;
}
const DOIGTS = [
  [0.05, 0.0088],
  [0.45, 0.007],
  [-0.4, 0.0068],
  [Math.PI + 0.12, 0.0068],
];
function patte(s) {
  const z = 0.0062 * s;
  const j = (e) => ({ os: 'corps', ...e });
  const p = (e) => j({ matiere: 'patte', ...e });
  const f = [
    cone([0.002, 0.037, 0.0072 * s], [-0.0015, 0.0245, z], 0.0062, 0.0032, j({ k: 0.004 })),
    cone([-0.002, 0.024, z], [0.0018, 0.003, z], 0.00115, 0.00085, p({ k: 0.0007 })),
    ellipsoide([0.002, 0.0018, z], [0.0013, 0.001, 0.0012], p({ k: 0.0007 })),
  ];
  for (const [a, L] of DOIGTS) {
    const d = [Math.cos(a), 0, Math.sin(a) * s];
    const at = (u, y) => [0.002 + d[0] * L * u, y, z + d[2] * L * u];
    f.push(cone(at(0, 0.0014), at(1, 0.0008), 0.0007, 0.0005, p({ k: 0.0004 })));
    f.push(cone(at(1, 0.0008), at(1.3, 0.0003), 0.0004, 0.00014, p({ matiere: 'griffe', k: 0.0002 })));
  }
  return f;
}
function tete() {
  const h = (e) => ({ os: 'tete', ...e });
  const bec = (e) => h({ matiere: 'bec', douceur: 0.0004, ...e });
  // Bec arqué : quatre tronçons qui s'affinent et plongent.
  const axe = [[0.0335, 0.0618], [0.0405, 0.0612], [0.0462, 0.0598], [0.0508, 0.058], [0.0545, 0.0557]];
  const r = [0.0021, 0.0013, 0.001, 0.00075, 0.0004];
  return [
    cone([0.0115, 0.052, 0], [0.0232, 0.0595, 0], 0.0108, 0.0084, h({ aplat: [Z, 0.95], k: 0.007, douceur: 0.004 })),
    ellipsoide([0.0268, 0.0622, 0], [0.0086, 0.0074, 0.0073], h({ k: 0.004 })),
    ellipsoide([0.0312, 0.0618, 0], [0.0052, 0.0047, 0.0046], h({ k: 0.003 })),
    axe.slice(0, 4).map((a, i) => cone([a[0], a[1], 0], [axe[i + 1][0], axe[i + 1][1], 0], r[i], r[i + 1], bec({ k: 0.0005 }))),
    [1, -1].map((s) => ellipsoide([0.0302, 0.0628, 0.0061 * s], [0.0021, 0.002, 0.0008], h({ matiere: 'orbite', k: 0.0006 }))),
  ];
}
export const formes = () => [tronc(), tete(), queue(), patte(1), patte(-1)];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const T = { vert: hex('#1f7d43'), clair: hex('#59b85a'), bleu: hex('#1c6f7d'), rouge: hex('#cf2a17'), jaune: hex('#f0c22a'), noir: hex('#14161a'), brun: hex('#3a2f2a'), bec: hex('#17161a'), griffe: hex('#2b2523') };
function couleur([x, y, z], mat) {
  const flou = 0.0009 * perlin3(x * 900, y * 900, z * 900);
  const ecaille = 0.5 + 0.5 * Math.sin(x * 3200 + Math.sin(z * 2600) * 1.5) * Math.cos(y * 2700 + z * 1400);
  let c = mix(mix(T.vert, T.clair, ecaille * 0.55), T.bleu, lisse(0.062, 0.069, y + flou) * 0.45);
  // Plastron : rouge au milieu, jaune sur les côtés ; ventre noir au-dessous.
  const cou = x * 0.8 - (y - 0.05) * 0.95; // croît du dos vers la poitrine
  const poitrine = lisse(0.0115, 0.0135, cou + flou) * lisse(0.0545, 0.0525, y + flou);
  c = mix(c, mix(T.rouge, T.jaune, lisse(0.0048, 0.0068, Math.abs(z) + flou)), poitrine * lisse(0.0375, 0.0405, y + x * 0.1 + flou));
  const ventre = lisse(0.041, 0.0375, y - x * 0.12 + flou) * lisse(0.022, 0.014, x);
  c = mix(c, T.noir, ventre);
  if (mat.rectrice) c = mix(c, mix(T.noir, T.vert, 0.4 + 0.2 * Math.cos(z * 2400)), mat.rectrice);
  if (mat.orbite) c = mix(c, T.noir, mat.orbite);
  if (mat.bec) c = mix(c, T.bec, mat.bec);
  if (mat.patte) c = mix(c, T.brun, mat.patte);
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  return c;
}
const SOUIMANGA = {
  nom: 'souimanga',
  pas: 0.27,
  triangles: 22000,
  erreur: 0.0012,
  poidsCouleur: 0.14,
  os: Object.keys(OS_SOUIMANGA),
  matieres: ['plume', 'rectrice', 'orbite', 'bec', 'patte', 'griffe'],
  occlusion: { pas: 0.0012, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0014 },
  formes,
  couleur,
};
export default SOUIMANGA;
export const champ = () => scene(formes());
