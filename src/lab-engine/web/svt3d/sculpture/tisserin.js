// Tisserin gendarme mâle en plumage nuptial (Ploceus cucullatus, ≈ 16 cm) : masque noir jusqu'à la
// poitrine, nuque marron, corps jaune d'or, dos taché de noir, ailes noires aux plumes lisérées de
// jaune, queue olive, gros bec conique noir, œil rouge, pattes brun rosé. Ailes repliées en
// couches de plumes étagées. Mètres, sol à y = 0, tête vers +x. Os : le corps, la tête, la queue.
import { cone, ellipsoide, groupe, plan, scene } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_TISSERIN = { corps: [0, 0.06, 0], tete: [0.03, 0.083, 0], queue: [-0.042, 0.0605, 0] };

/** Tronc seul (sert de moule aux couches de plumes des ailes). */
export function tronc() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    ellipsoide([0.013, 0.066, 0], [0.0275, 0.0232, 0.0212], c({ rot: [0, 0, 0.35], k: 0.012 })),
    ellipsoide([-0.006, 0.0655, 0], [0.034, 0.0212, 0.0212], c({ rot: [0, 0, 0.18], k: 0.014 })),
    ellipsoide([-0.008, 0.0735, 0], [0.031, 0.0135, 0.0175], c({ rot: [0, 0, 0.25], k: 0.012 })),
    ellipsoide([-0.026, 0.0555, 0], [0.021, 0.0135, 0.0145], c({ rot: [0, 0, 0.05], k: 0.012 })),
    cone([-0.022, 0.066, 0], [-0.046, 0.0598, 0], 0.0135, 0.0068, c({ aplat: [[0, 1, 0], 0.85], k: 0.01 })),
  ];
}

/** Couche de plumes de l'aile repliée : tronc gonflé, coupé par une ellipse vue de côté. */
function couche(s, e, c, r, rot, meta) {
  const region = ellipsoide([c[0], c[1], 0.028 * s], [r[0], r[1], 0.021], { rot: [0, 0, rot], op: '&', k: 0.0005 });
  const avant = plan([0.019, 0, 0], [1, 0, 0], { op: '&', k: 0.007 });
  return groupe([groupe(tronc(), { decalage: e }), region, avant], { os: 'corps', k: 0.0003, ...meta });
}
function aile(s) {
  return [
    // Pointes des primaires, qui dépassent au-dessus de la base de la queue.
    cone([-0.022, 0.069, 0.0125 * s], [-0.0545, 0.0628, 0.0052 * s], 0.0066, 0.0018, { os: 'corps', matiere: 'remige', aplat: [[0.12, 0, s], 0.3], k: 0.0006 }),
    couche(s, 0.0011, [-0.02, 0.0693], [0.0285, 0.0098], 0.2, { matiere: 'remige' }),
    couche(s, 0.0018, [-0.007, 0.0735], [0.0225, 0.0095], 0.24, { matiere: 'grande' }),
    couche(s, 0.0025, [0.003, 0.0768], [0.0145, 0.0072], 0.28, { matiere: 'petite' }),
  ];
}

function queue() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  const f = [ellipsoide([-0.046, 0.0598, 0], [0.0125, 0.006, 0.0075], q({ rot: [0, 0, 0.24], matiere: 'plume', k: 0.004 }))];
  for (const [s] of COTES)
    for (let i = 0; i < 4; i++) {
      const L = 0.0465 - i * 0.0012;
      const e = (0.012 + i * 0.05) * s;
      const b = [-0.044, 0.0592 - i * 0.0007, 0.0012 * (i + 0.5) * s];
      f.push(cone(b, [b[0] - Math.cos(0.22) * L, b[1] - Math.sin(0.22) * L, b[2] + Math.sin(e) * L], 0.0024, 0.0042, q({ aplat: [[-0.2, 1, 0.12 * s], 0.2], k: 0.0004 })));
    }
  return f;
}

const DOIGTS = [
  [0.05, 0.0145],
  [0.45, 0.0115],
  [-0.4, 0.0112],
  [Math.PI + 0.12, 0.0112],
];
function patte(s) {
  const z = 0.0098 * s;
  const j = (e) => ({ os: 'corps', ...e });
  const p = (e) => j({ matiere: 'patte', ...e });
  const f = [
    cone([0.004, 0.056, 0.0115 * s], [-0.002, 0.0375, z], 0.0095, 0.0052, j({ k: 0.006 })),
    ellipsoide([-0.0025, 0.0335, z], [0.0042, 0.0042, 0.0042], j({ k: 0.003 })),
    ellipsoide([-0.0032, 0.0282, z], [0.0019, 0.0021, 0.0018], p({ k: 0.0014 })),
    cone([-0.0031, 0.028, z], [0.0028, 0.0046, z], 0.0015, 0.0013, p({ k: 0.0009 })),
    ellipsoide([0.0032, 0.0028, z], [0.002, 0.0016, 0.0019], p({ k: 0.001 })),
  ];
  for (const [a, L] of DOIGTS) {
    const d = [Math.cos(a), 0, Math.sin(a) * s];
    const at = (u, y) => [0.0032 + d[0] * L * u, y, z + d[2] * L * u];
    f.push(cone(at(0, 0.0022), at(0.5, 0.0014), 0.0011, 0.00095, p({ k: 0.0006 })));
    f.push(cone(at(0.5, 0.0014), at(1, 0.0011), 0.00095, 0.0008, p({ k: 0.0005 })));
    f.push(ellipsoide(at(0.5, 0.0013), [0.00112, 0.0011, 0.0011], p({ k: 0.0004 })));
    f.push(cone(at(1, 0.0012), at(1.3, 0.0005), 0.00062, 0.0002, p({ matiere: 'griffe', k: 0.0003 })));
  }
  return f;
}

function tete() {
  const h = (e) => ({ os: 'tete', ...e });
  const bec = (e) => h({ matiere: 'bec', douceur: 0.0006, ...e });
  return [
    cone([0.017, 0.0755, 0], [0.036, 0.0862, 0], 0.0168, 0.0128, h({ aplat: [Z, 0.95], k: 0.01, douceur: 0.006 })),
    ellipsoide([0.0425, 0.0898, 0], [0.0138, 0.0117, 0.0113], h({ k: 0.006 })),
    ellipsoide([0.0498, 0.0888, 0], [0.0084, 0.0084, 0.0082], h({ k: 0.004 })),
    ellipsoide([0.0445, 0.0818, 0], [0.0105, 0.0078, 0.0092], h({ k: 0.005 })),
    // Bec : cône fort, arête droite, fente entre les deux mandibules, narines.
    cone([0.0545, 0.0876, 0], [0.0735, 0.0832, 0], 0.0054, 0.0006, bec({ aplat: [Z, 0.86], k: 0.0014 })),
    cone([0.0535, 0.0834, 0], [0.0715, 0.0823, 0], 0.0039, 0.0005, bec({ aplat: [Z, 0.95], k: 0.001 })),
    ellipsoide([0.0655, 0.0836, 0], [0.0095, 0.00022, 0.008], h({ rot: [0, 0, -0.13], op: '-', k: 0.00025 })),
    COTES.map(([s]) => ellipsoide([0.0582, 0.0886, 0.0033 * s], [0.0008, 0.0005, 0.0006], h({ op: '-', k: 0.0002 }))),
    // Paupières : fin bourrelet autour de l'œil.
    COTES.map(([s]) => ellipsoide([0.0482, 0.0902, 0.0092 * s], [0.0033, 0.0031, 0.0011], h({ matiere: 'orbite', k: 0.001 }))),
  ];
}
function formes() {
  return [tronc(), tete(), queue(), COTES.map(([s]) => aile(s)), COTES.map(([s]) => patte(s))];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const TEINTES = { jaune: hex('#e3b21a'), dore: hex('#c98f14'), noir: hex('#1c1814'), marron: hex('#7c3f14'), olive: hex('#6f6424'), lisere: hex('#d9b437'), patte: hex('#a07a6b'), griffe: hex('#4a3a33'), bec: hex('#1d1b1b') };
const T = TEINTES;

function couleur([x, y, z], mat) {
  // Jaune d'or ; masque noir qui descend en pointe sur la poitrine ; nuque marron ; dos taché.
  let c = mix(T.jaune, T.dore, lisse(0.062, 0.08, y) * 0.6);
  const flou = 0.0016 * perlin3(x * 700, y * 700, z * 700);
  const s = (x - 0.02) * 0.87 + (y - 0.07) * 0.5; // le long du cou
  const nuque = lisse(0.018, 0.022, s + flou) * lisse(0.04, 0.033, x - (y - 0.09) * 0.4 + flou);
  c = mix(c, T.marron, nuque * lisse(0.08, 0.088, y + flou));
  const gorge = lisse(0.021, 0.0245, x + (0.075 - y) * 0.75 + flou) * lisse(0.0625, 0.0665, y - Math.abs(z) * 0.55 + flou);
  const masque = lisse(0.037, 0.0405, x - (y - 0.09) * 0.25 + flou) * lisse(0.078, 0.081, y);
  c = mix(c, T.noir, Math.max(masque, gorge * lisse(0.0905, 0.086, y)));
  // Dos : plumes noires bordées de jaune, en deux bandes de part et d'autre de la colonne.
  const dos = lisse(0.07, 0.078, y + x * -0.25) * lisse(0.022, 0.014, x) * lisse(-0.036, -0.026, x);
  c = mix(c, T.noir, dos * lisse(-0.05, 0.25, Math.sin(x * 1500 + Math.sin(z * 900) * 1.4) * 0.6 + perlin3(x * 260, y * 260, z * 500)) * 0.8);
  // Ailes : plumes noires, fin liseré jaune le long de chaque plume, deux barres claires.
  const axe = (y - 0.07) * Math.cos(0.22) - (x + 0.015) * Math.sin(0.22);
  const plume = (n) => lisse(0.8, 0.96, Math.cos(axe * n + 0.6 * Math.sin(x * 120)));
  if (mat.remige) c = mix(c, mix(T.noir, T.lisere, plume(2600) * 0.85), mat.remige);
  const ecaille = lisse(0.55, 0.9, Math.cos(axe * 2100) * 0.5 + 0.5 - 0.65 * Math.cos((x - axe * 0.6) * 760));
  if (mat.grande) c = mix(c, mix(T.noir, T.lisere, ecaille * 0.9), mat.grande);
  if (mat.petite) c = mix(c, mix(T.noir, T.jaune, lisse(0.3, 0.8, 0.5 - 0.6 * Math.cos((x - axe * 0.5) * 1050) * Math.cos(axe * 1500))), mat.petite);
  if (mat.rectrice) c = mix(c, mix(T.olive, T.noir, 0.35 + 0.3 * Math.cos(z * 1700)), mat.rectrice);
  if (mat.orbite) c = mix(c, T.noir, mat.orbite);
  if (mat.bec) c = mix(c, T.bec, mat.bec);
  if (mat.patte) c = mix(c, mix(T.patte, T.griffe, lisse(0.7, 1, Math.sin((y + x * 0.4) * 5200)) * 0.35), mat.patte);
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  const g = 0.05 * Math.sin(x * 2200 + Math.sin(z * 1700) * 2) * Math.sin(y * 1900 + x * 700);
  return c.map((v) => v * (1 + g));
}

const TISSERIN = {
  nom: 'tisserin',
  pas: 0.36,
  triangles: 30000,
  erreur: 0.0012,
  poidsCouleur: 0.12,
  os: Object.keys(OS_TISSERIN),
  matieres: ['plume', 'remige', 'grande', 'petite', 'rectrice', 'orbite', 'bec', 'patte', 'griffe'],
  occlusion: { pas: 0.0018, n: 5, force: 1.2, etalon: true },
  influences: { douceur: 0.002 },
  formes,
  couleur,
};
export default TISSERIN;
export { formes };
export const champ = () => scene(formes());
