// Jeune bélier sahélien sculpté (type touabire / peul-peul : haut sur pattes, poitrine étroite et
// profonde, poil ras, chanfrein busqué, longue queue fine) ; environ 0,70 m au garrot. Mètres,
// sol y = 0, tête vers +x. La robe (blanche, tête brune, pie) est appliquée sur le site : le
// fichier garde le poil en blanc et les parties sans poil (onglons, mufle) dans leur couleur.
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { lisse } from '../bruit.js';

export const JOINTS = { corps: [0, 0.55, 0], cou: [0.24, 0.585, 0], tete: [0.315, 0.83, 0], q1: [-0.352, 0.575, 0], q2: [-0.37, 0.43, 0] };
const OS = Object.keys(JOINTS);
const Z = [0, 0, 1];

function anterieure(s) {
  const z = 0.056 * s;
  return [
    cone([0.165, 0.645, 0.075 * s], [0.235, 0.5, 0.085 * s], 0.042, 0.046, { aplat: [Z, 0.5], k: 0.05 }),
    cone([0.235, 0.5, 0.07 * s], [0.19, 0.42, 0.062 * s], 0.043, 0.036, { k: 0.04 }),
    ellipsoide([0.175, 0.425, z], [0.022, 0.026, 0.02], { k: 0.025 }),
    cone([0.195, 0.42, z], [0.205, 0.255, z], 0.03, 0.016, { aplat: [Z, 0.85], k: 0.03 }),
    ellipsoide([0.215, 0.37, z], [0.016, 0.05, 0.018], { k: 0.02 }),
    ellipsoide([0.206, 0.235, z], [0.018, 0.021, 0.018], { k: 0.018 }),
    cone([0.206, 0.22, z], [0.208, 0.07, z], 0.0115, 0.0105, { aplat: [Z, 0.85], k: 0.012 }),
    cone([0.193, 0.215, z], [0.196, 0.075, z], 0.008, 0.0085, { k: 0.012 }),
    ellipsoide([0.206, 0.062, z], [0.015, 0.016, 0.014], { k: 0.012 }),
    cone([0.207, 0.058, z], [0.218, 0.028, z], 0.011, 0.0115, { k: 0.01 }),
    ellipsoide([0.193, 0.052, z], [0.006, 0.006, 0.006], { k: 0.006, matiere: 'corne' }),
    [1, -1].map((t) => cone([0.219, 0.026, z + 0.0065 * t], [0.232, 0.004, z + 0.0075 * t], 0.009, 0.0095, { aplat: [Z, 0.8], k: 0.004, matiere: 'corne' })),
  ];
}

function posterieure(s) {
  const z = 0.06 * s;
  return [
    ellipsoide([-0.255, 0.49, 0.068 * s], [0.095, 0.12, 0.058], { rot: [0, 0, -0.35], k: 0.06 }),
    ellipsoide([-0.16, 0.45, 0.068 * s], [0.05, 0.06, 0.04], { k: 0.06 }),
    cone([-0.205, 0.41, z], [-0.265, 0.275, z], 0.034, 0.021, { aplat: [Z, 0.8], k: 0.04 }),
    cone([-0.262, 0.37, z], [-0.29, 0.285, z], 0.011, 0.013, { aplat: [Z, 0.7], k: 0.035 }),
    ellipsoide([-0.268, 0.255, z], [0.02, 0.024, 0.018], { k: 0.02 }),
    ellipsoide([-0.292, 0.275, z], [0.012, 0.015, 0.011], { k: 0.018 }),
    cone([-0.268, 0.24, z], [-0.247, 0.07, z], 0.012, 0.0108, { aplat: [Z, 0.85], k: 0.012 }),
    cone([-0.282, 0.235, z], [-0.261, 0.075, z], 0.008, 0.0085, { k: 0.012 }),
    ellipsoide([-0.246, 0.062, z], [0.015, 0.016, 0.014], { k: 0.012 }),
    cone([-0.245, 0.058, z], [-0.233, 0.028, z], 0.011, 0.0115, { k: 0.01 }),
    ellipsoide([-0.26, 0.052, z], [0.006, 0.006, 0.006], { k: 0.006, matiere: 'corne' }),
    [1, -1].map((t) => cone([-0.232, 0.026, z + 0.0065 * t], [-0.219, 0.004, z + 0.0075 * t], 0.009, 0.0095, { aplat: [Z, 0.8], k: 0.004, matiere: 'corne' })),
  ];
}

function tete(s) {
  return [
    ellipsoide([0.365, 0.772, 0.026 * s], [0.048, 0.04, 0.022], { rot: [0, 0, -0.5], os: 'tete', k: 0.025 }),
    ellipsoide([0.372, 0.812, 0.04 * s], [0.018, 0.015, 0.013], { rot: [0, 0, -0.5], os: 'tete', k: 0.012 }),
  ];
}

function formes() {
  const corps = (e) => ({ os: 'corps', ...e });
  return [
    // Tronc.
    ellipsoide([0.08, 0.55, 0], [0.22, 0.148, 0.108], corps({ k: 0.06 })),
    ellipsoide([-0.12, 0.53, 0], [0.22, 0.15, 0.125], corps({ k: 0.1 })),
    tube([[0.21, 0.63, 0], [0.0, 0.625, 0], [-0.24, 0.635, 0]], [0.06, 0.07, 0.065], corps({ k: 0.06 })),
    ellipsoide([0.18, 0.66, 0], [0.07, 0.04, 0.032], corps({ k: 0.05 })),
    [1, -1].map((s) => ellipsoide([-0.24, 0.58, 0.05 * s], [0.125, 0.105, 0.072], corps({ k: 0.07 }))),
    cone([-0.14, 0.635, 0], [-0.33, 0.605, 0], 0.055, 0.042, corps({ k: 0.05 })),
    [1, -1].map((s) => ellipsoide([-0.17, 0.632, 0.082 * s], [0.028, 0.022, 0.022], corps({ k: 0.035 }))),
    ellipsoide([0.255, 0.5, 0], [0.065, 0.085, 0.06], corps({ k: 0.06 })),
    // Membres (rigides avec le tronc).
    anterieure(1).flat().map(corps),
    anterieure(-1).flat().map(corps),
    posterieure(1).flat().map(corps),
    posterieure(-1).flat().map(corps),
    // Queue longue et fine.
    cone([-0.33, 0.6, 0], [-0.362, 0.55, 0], 0.03, 0.025, { os: 'q1', k: 0.03 }),
    cone([-0.362, 0.55, 0], [-0.372, 0.43, 0], 0.025, 0.02, { os: 'q1', k: 0.01 }),
    cone([-0.372, 0.43, 0], [-0.372, 0.27, 0], 0.02, 0.013, { os: 'q2', k: 0.01 }),
    // Encolure et fanon léger.
    cone([0.2, 0.6, 0], [0.32, 0.77, 0], 0.08, 0.048, { aplat: [Z, 0.72], os: 'cou', k: 0.06 }),
    ellipsoide([0.28, 0.6, 0], [0.05, 0.06, 0.03], { os: 'cou', k: 0.05 }),
    // Tête : crâne, chanfrein busqué, joues, mufle, mâchoire.
    ellipsoide([0.335, 0.828, 0], [0.055, 0.044, 0.04], { rot: [0, 0, -0.4], os: 'tete', k: 0.03 }),
    tete(1),
    tete(-1),
    cone([0.35, 0.83, 0], [0.5, 0.75, 0], 0.042, 0.028, { aplat: [Z, 0.82], os: 'tete', k: 0.03 }),
    ellipsoide([0.43, 0.805, 0], [0.065, 0.03, 0.03], { rot: [0, 0, -0.45], os: 'tete', k: 0.03 }),
    ellipsoide([0.505, 0.735, 0], [0.03, 0.03, 0.027], { os: 'tete', k: 0.02 }),
    cone([0.34, 0.735, 0], [0.49, 0.71, 0], 0.024, 0.017, { aplat: [Z, 0.9], os: 'tete', k: 0.025 }),
    [1, -1].map((s) => ellipsoide([0.527, 0.742, 0.014 * s], [0.006, 0.01, 0.005], { rot: [0, 0, -0.7], op: '-', k: 0.005 })),
    [1, -1].map((s) => ellipsoide([0.375, 0.81, 0.052 * s], [0.011, 0.009, 0.009], { rot: [0, 0, -0.5], op: '-', k: 0.004 })),
    plan([0, 0.001, 0], [0, -1, 0], { op: '&', k: 0.002 }),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const BLANC = [1, 1, 1];
const ONGLON = hex('#2c2622');
const MUFLE = hex('#4a3c37');

/** Blanc = poil (robe choisie sur le site) ; autres couleurs gardées telles quelles. */
function couleur([x, y, z], mat) {
  let c = BLANC;
  if (x > 0.485 && y < 0.78) c = mix(c, MUFLE, lisse(0.485, 0.515, x));
  c = mix(c, ONGLON, mat.corne ?? 0);
  return c;
}

const MOUTON = {
  nom: 'mouton',
  pas: 4,
  triangles: 26000,
  erreur: 0.0008,
  os: OS,
  matieres: ['poil', 'corne'],
  occlusion: { pas: 0.016, n: 5, force: 1.3, sol: 0 },
  influences: { douceur: 0.012 },
  formes,
  couleur,
};
export default MOUTON;

export function champ() {
  return scene(formes());
}
