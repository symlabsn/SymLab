// Vache sculptée (vraie grandeur, mètres ; sol y = 0, tête vers +x, gauche vers +z) : zébu du
// Sénégal de type gobra (robe blanche, bosse sur le garrot, longues cornes en lyre, fanon pendant,
// membres longs), environ 1,28 m au garrot et 2,3 m du mufle à la base de la queue. La mâchoire
// inférieure a son propre os : elle s'ouvre et glisse de côté pendant la mastication.
import { conduit } from './anatomie/outils.js';
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { fbm3, lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

// Repère de la tête : O chignon, u du chignon vers le mufle, v vers le front. Partagé avec le
// crâne (anatomie/vache-crane.js).
export const O_TETE = [0.94, 1.4];
const L = Math.hypot(0.62, 0.785);
export const U_TETE = [0.62 / L, -0.785 / L];
export const V_TETE = [0.785 / L, 0.62 / L];
export const T = (u, v, z = 0) => [O_TETE[0] + u * U_TETE[0] + v * V_TETE[0], O_TETE[1] + u * U_TETE[1] + v * V_TETE[1], z];
export const ROT_TETE = Math.atan2(U_TETE[1], U_TETE[0]);
/** Articulation de la mâchoire (condyle), repère de la tête. */
export const CHARNIERE = [0.075, -0.075];
const PM = T(...CHARNIERE);

export const JOINTS = { corps: [0, 1, 0], cou: [0.52, 1.14, 0], tete: [0.9, 1.33, 0], machoire: PM, q1: [-0.73, 1.17, 0], q2: [-0.79, 0.85, 0] };
export const OS = Object.keys(JOINTS);

function anterieur(s) {
  const z = 0.125 * s;
  return [
    // Épaule, bras, coude.
    cone([0.36, 1.2, 0.13 * s], [0.52, 0.9, 0.185 * s], 0.085, 0.09, { aplat: [Z, 0.5], k: 0.1 }),
    cone([0.52, 0.92, 0.16 * s], [0.42, 0.77, 0.145 * s], 0.085, 0.07, { k: 0.08 }),
    ellipsoide([0.375, 0.775, z], [0.042, 0.05, 0.036], { k: 0.05 }),
    // Avant-bras, genou, canon et tendons, boulet.
    cone([0.42, 0.76, z], [0.44, 0.46, z], 0.062, 0.034, { aplat: [Z, 0.85], k: 0.06 }),
    ellipsoide([0.465, 0.67, z], [0.032, 0.09, 0.036], { k: 0.04 }),
    ellipsoide([0.445, 0.425, z], [0.038, 0.045, 0.038], { k: 0.035 }),
    cone([0.445, 0.39, z], [0.447, 0.15, z], 0.025, 0.023, { aplat: [Z, 0.9], k: 0.022 }),
    cone([0.419, 0.38, z], [0.424, 0.155, z], 0.015, 0.017, { k: 0.022 }),
    ellipsoide([0.445, 0.128, z], [0.032, 0.033, 0.033], { k: 0.022 }),
    // Deux onglons, deux ergots.
    [1, -1].map((t) => [
      cone([0.447, 0.118, z + 0.012 * t], [0.468, 0.058, z + 0.016 * t], 0.021, 0.022, { k: 0.014 }),
      cone([0.468, 0.05, z + 0.0175 * t], [0.497, 0.008, z + 0.018 * t], 0.0215, 0.0225, { aplat: [Z, 0.78], k: 0.006, matiere: 'corne' }),
      ellipsoide([0.413, 0.108, z + 0.013 * t], [0.011, 0.014, 0.01], { k: 0.01, matiere: 'corne' }),
    ]),
  ];
}
function posterieur(s) {
  const z = 0.13 * s;
  return [
    // Cuisse peu épaisse, grasset, jambe, corde du jarret.
    ellipsoide([-0.53, 0.97, 0.13 * s], [0.17, 0.235, 0.1], { rot: [0, 0, -0.32], k: 0.1 }),
    cone([-0.66, 1.05, 0.1 * s], [-0.6, 0.76, 0.12 * s], 0.075, 0.048, { aplat: [Z, 0.75], k: 0.08 }),
    ellipsoide([-0.35, 0.86, 0.145 * s], [0.085, 0.1, 0.06], { k: 0.1 }),
    cone([-0.42, 0.79, z], [-0.555, 0.52, z], 0.062, 0.036, { aplat: [Z, 0.78], k: 0.07 }),
    cone([-0.565, 0.72, z], [-0.605, 0.53, z], 0.02, 0.022, { aplat: [Z, 0.7], k: 0.07 }),
    // Jarret, canon, boulet, onglons.
    ellipsoide([-0.565, 0.48, z], [0.041, 0.05, 0.037], { k: 0.035 }),
    ellipsoide([-0.608, 0.525, z], [0.023, 0.028, 0.022], { k: 0.03 }),
    cone([-0.565, 0.45, z], [-0.53, 0.155, z], 0.026, 0.024, { aplat: [Z, 0.9], k: 0.024 }),
    cone([-0.593, 0.44, z], [-0.556, 0.16, z], 0.015, 0.017, { k: 0.024 }),
    ellipsoide([-0.529, 0.128, z], [0.032, 0.033, 0.033], { k: 0.022 }),
    [1, -1].map((t) => [
      cone([-0.526, 0.118, z + 0.012 * t], [-0.505, 0.058, z + 0.016 * t], 0.021, 0.022, { k: 0.014 }),
      cone([-0.505, 0.05, z + 0.0175 * t], [-0.478, 0.008, z + 0.018 * t], 0.0215, 0.0225, { aplat: [Z, 0.78], k: 0.006, matiere: 'corne' }),
      ellipsoide([-0.561, 0.108, z + 0.013 * t], [0.011, 0.014, 0.01], { k: 0.01, matiere: 'corne' }),
    ]),
  ];
}

/** Corne en lyre : part de côté, monte, s'écarte puis revient un peu, pointe vers l'arrière. */
export const CORNE = (s) => [T(0.0, 0.012, 0.075 * s), T(-0.02, 0.035, 0.15 * s), [0.975, 1.53, 0.265 * s], [0.995, 1.67, 0.335 * s], [0.98, 1.81, 0.335 * s], [0.925, 1.93, 0.285 * s], [0.87, 2.01, 0.27 * s]];
export const R_CORNE = (t) => 0.004 + 0.036 * (1 - t) ** 0.75;

/** Cornes du taureau : plus courtes et plus épaisses à la base. */
export const CORNE_TAUREAU = (s) => [T(0.0, 0.012, 0.08 * s), T(-0.02, 0.035, 0.17 * s), [0.98, 1.5, 0.29 * s], [1.01, 1.61, 0.35 * s], [0.99, 1.72, 0.345 * s], [0.95, 1.79, 0.32 * s]];

/** Fente de la bouche : sépare vraiment les deux lèvres, de la commissure (u0) au bout du museau. */
export const BOUCHE = { u0: 0.31, v: (u) => -0.099, demi: 0.0055 };
const fente = () => {
  const [a, b] = [T(BOUCHE.u0, BOUCHE.v(0.35)), T(0.58, BOUCHE.v(0.35))];
  return {
    op: '-',
    k: 0.003,
    type: 'fente',
    boite: [Math.min(a[0], b[0]) - 0.05, Math.min(a[1], b[1]) - 0.05, -0.2, Math.max(a[0], b[0]) + 0.05, Math.max(a[1], b[1]) + 0.05, 0.2],
    d(x, y) {
      const u = (x - O_TETE[0]) * U_TETE[0] + (y - O_TETE[1]) * U_TETE[1];
      const v = (x - O_TETE[0]) * V_TETE[0] + (y - O_TETE[1]) * V_TETE[1];
      return Math.max(Math.abs(v - BOUCHE.v(u)) - BOUCHE.demi, BOUCHE.u0 - u, u - 0.58);
    },
  };
};

export function tete({ corne = CORNE, rCorne = R_CORNE, large = 1 } = {}) {
  const t = (e) => ({ os: 'tete', ...e });
  const m = (e) => ({ os: 'machoire', ...e });
  const e = (u, v, z, r, o) => ellipsoide(T(u, v, z), r, { rot: [0, 0, ROT_TETE], ...o });
  return [
    // Chignon large, front plat, orbites saillantes, chanfrein, mufle épais.
    e(0.055, -0.02, 0, [0.09, 0.062, 0.088 * large], t({ k: 0.04 })),
    e(0.13, -0.022, 0, [0.12, 0.058, 0.09 * large], t({ k: 0.05 })),
    cone(T(0.2, -0.035), T(0.41, -0.05), 0.074, 0.06, t({ aplat: [Z, 0.98], k: 0.05 })),
    COTES.map(([s]) => [
      e(0.155, -0.012, 0.083 * s, [0.036, 0.028, 0.026], t({ k: 0.028 })),
      e(0.27, -0.06, 0.052 * s, [0.09, 0.034, 0.024], t({ k: 0.045 })),
    ]),
    e(0.44, -0.045, 0, [0.05, 0.057, 0.074], t({ k: 0.045 })),
    e(0.455, -0.07, 0, [0.036, 0.034, 0.07], t({ k: 0.03 })),
    // Mâchoire : joues (masséters), branche, menton, lèvre inférieure.
    COTES.map(([s]) => [
      e(0.13, -0.095, 0.052 * s, [0.085, 0.075, 0.036], m({ k: 0.06 })),
      cone(T(0.14, -0.148, 0.035 * s), T(0.38, -0.118, 0.022 * s), 0.036, 0.028, m({ k: 0.045 })),
    ]),
    e(0.415, -0.12, 0, [0.058, 0.026, 0.05], m({ k: 0.03 })),
    // Naseaux en virgule, orbites creusées, fente de la bouche.
    COTES.map(([s]) => [
      e(0.476, -0.012, 0.044 * s, [0.018, 0.011, 0.011], { rot: [0.5 * s, 0, ROT_TETE + 0.5], op: '-', k: 0.008 }),
      e(0.155, -0.003, 0.107 * s, [0.021, 0.0155, 0.02], { op: '-', k: 0.008 }),
    ]),
    e(0.37, -0.1, 0, [0.085, 0.024, 0.038], { op: '-', k: 0.006 }),
    fente(),
    // Cornes.
    COTES.map(([s]) => conduit(corne(s), rCorne, t({ k: 0.004, matiere: 'corne' }), 34)),
    COTES.map(([s]) => ellipsoide(T(0.0, 0.01, 0.075 * s), [0.045, 0.045, 0.03], t({ k: 0.03 }))),
  ];
}

export function formes({ taureau = false } = {}) {
  const corps = (e) => ({ os: 'corps', ...e });
  const c = (l) => l.flat(Infinity).map((e) => ({ os: 'corps', ...e }));
  return [
    // Tronc : poitrine profonde et étroite, ventre large, dos droit, croupe tombante, hanches.
    ellipsoide([0.18, 0.955, 0], [0.42, 0.3, 0.2], corps({ k: 0.1 })),
    ellipsoide([-0.2, 0.905, 0], [0.42, 0.31, 0.265], corps({ k: 0.16 })),
    ellipsoide([0.0, 0.88, 0.02], [0.36, 0.25, 0.24], corps({ k: 0.12 })),
    tube([[0.36, 1.18, 0], [0.05, 1.165, 0], [-0.25, 1.18, 0], [-0.5, 1.2, 0]], [0.085, 0.085, 0.085, 0.08], corps({ k: 0.08 })),
    COTES.map(([s]) => [
      ellipsoide([-0.42, 1.165, 0.175 * s], [0.045, 0.035, 0.035], corps({ k: 0.08 })),
      ellipsoide([-0.52, 1.07, 0.1 * s], [0.2, 0.15, 0.11], corps({ k: 0.1 })),
      ellipsoide([-0.7, 1.09, 0.07 * s], [0.035, 0.04, 0.03], corps({ k: 0.05 })),
    ]),
    cone([-0.45, 1.19, 0], [-0.7, 1.15, 0], 0.075, 0.05, corps({ k: 0.08 })),
    // Bosse du zébu sur le garrot, poitrail et brisket.
    ellipsoide([0.4, 1.255, 0], [0.12, 0.11, 0.066], corps({ rot: [0, 0, 0.3], k: 0.05 })),
    ellipsoide([0.35, 1.305, 0], [0.08, 0.07, 0.052], corps({ rot: [0, 0, 0.5], k: 0.05 })),
    ellipsoide([0.52, 0.86, 0], [0.12, 0.17, 0.1], corps({ k: 0.1 })),
    ellipsoide([0.58, 0.72, 0], [0.09, 0.075, 0.05], corps({ k: 0.08 })),
    // Le taureau : bosse très haute, encolure épaisse, poitrail large, bourses entre les cuisses.
    taureau && [
      ellipsoide([0.38, 1.32, 0], [0.17, 0.16, 0.105], corps({ rot: [0, 0, 0.35], k: 0.07 })),
      ellipsoide([0.31, 1.42, 0], [0.1, 0.09, 0.075], corps({ rot: [0, 0, 0.6], k: 0.06 })),
      ellipsoide([0.45, 0.98, 0], [0.2, 0.26, 0.225], corps({ k: 0.1 })),
      ellipsoide([0.56, 0.74, 0], [0.13, 0.11, 0.085], corps({ k: 0.08 })),
      ellipsoide([-0.545, 0.665, 0], [0.04, 0.085, 0.052], corps({ k: 0.03, matiere: 'pis' })),
      cone([0.44, 1.1, 0], [0.86, 1.28, 0], 0.25, 0.145, { aplat: [Z, 0.7], os: 'cou', k: 0.1 }),
      cone([0.46, 1.3, 0], [0.87, 1.385, 0], 0.12, 0.08, { aplat: [Z, 0.75], os: 'cou', k: 0.08 }),
      cone([0.6, 0.76, 0], [0.9, 1.12, 0], 0.15, 0.08, { aplat: [Z, 0.3], os: 'cou', k: 0.07 }),
    ],
    // Pis et trayons.
    !taureau && ellipsoide([-0.42, 0.7, 0], [0.12, 0.085, 0.095], corps({ k: 0.05 })),
    !taureau && COTES.map(([s]) => [-0.37, -0.45].map((x) => cone([x, 0.645, 0.04 * s], [x + 0.004, 0.585, 0.045 * s], 0.014, 0.011, corps({ k: 0.015, matiere: 'pis' })))),
    c(anterieur(1)),
    c(anterieur(-1)),
    c(posterieur(1)),
    c(posterieur(-1)),
    // Queue : fouet au bout (touffe ajoutée sur le site).
    cone([-0.7, 1.16, 0], [-0.775, 1.06, 0], 0.036, 0.028, { os: 'q1', k: 0.05 }),
    cone([-0.775, 1.06, 0], [-0.79, 0.85, 0], 0.028, 0.021, { os: 'q1', k: 0.01 }),
    cone([-0.79, 0.85, 0], [-0.785, 0.55, 0], 0.021, 0.013, { os: 'q2', k: 0.01 }),
    // Encolure plate, fanon mince qui pend de la gorge au poitrail.
    cone([0.46, 1.06, 0], [0.86, 1.29, 0], 0.18, 0.105, { aplat: [Z, 0.6], os: 'cou', k: 0.1 }),
    cone([0.44, 1.2, 0], [0.88, 1.37, 0], 0.07, 0.055, { aplat: [Z, 0.7], os: 'cou', k: 0.07 }),
    cone([0.62, 0.86, 0], [0.89, 1.17, 0], 0.115, 0.05, { aplat: [Z, 0.2], os: 'cou', k: 0.07 }),
    cone([0.5, 0.71, 0], [0.63, 0.83, 0], 0.075, 0.1, { aplat: [Z, 0.24], os: 'cou', k: 0.07 }),
    tete(taureau ? { corne: CORNE_TAUREAU, rCorne: (t) => 0.005 + 0.047 * (1 - t) ** 0.7, large: 1.12 } : {}),
    plan([0, 0.002, 0], [0, -1, 0], { op: '&', k: 0.003 }),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, t)));
const BLANC = hex('#e9e2d4');
const CREME = hex('#d6c8ae');
const GRIS = hex('#8f877c');
const PEAU = hex('#c9a08c');
const LEVRE = hex('#5a302c');
const MUFLE = hex('#2a2422');
const CORNE_B = hex('#b8a88c');
const CORNE_P = hex('#2b2520');
const ONGLON = hex('#37302a');

export function couleur([x, y, z], mat) {
  let c = mix(BLANC, CREME, lisse(0.95, 0.62, y) * 0.55 + 0.12);
  // Cou, bosse et tête un peu plus gris, articulations salies.
  c = mix(c, GRIS, lisse(0.42, 0.75, x) * 0.16 + lisse(1.2, 1.32, y) * lisse(0.6, 0.45, x) * 0.2);
  c = mix(c, GRIS, lisse(0.5, 0.1, y) * 0.22);
  c = c.map((q) => q * (0.95 + 0.1 * fbm3(x * 7, y * 7, z * 7)));
  const u = (x - O_TETE[0]) * U_TETE[0] + (y - O_TETE[1]) * U_TETE[1];
  const v = (x - O_TETE[0]) * V_TETE[0] + (y - O_TETE[1]) * V_TETE[1];
  if (x > 0.9 && y < 1.36) c = mix(c, MUFLE, lisse(0.415, 0.445, u) * 0.93);
  const dOeil = Math.hypot(u - 0.155, (v + 0.004) * 1.25, Math.abs(z) - 0.1);
  if (x > 0.85) c = mix(c, MUFLE, lisse(0.036, 0.02, dOeil) * 0.85);
  if (x > 0.95 && y < 1.36) c = mix(c, LEVRE, lisse(0.0125, 0.008, Math.abs(v - BOUCHE.v(u))) * lisse(BOUCHE.u0 - 0.005, BOUCHE.u0 + 0.01, u) * 0.9);
  // Mamelle rosée.
  if (y < 0.72 && x < -0.28 && x > -0.56 && Math.abs(z) < 0.1) c = mix(c, PEAU, lisse(0.7, 0.64, y) * lisse(0.105, 0.08, Math.abs(z)) * 0.8);
  c = mix(c, PEAU, (mat.pis ?? 0) * 0.9);
  const corne = mat.corne ?? 0;
  if (corne > 0) {
    const q = y > 1 ? mix(CORNE_B, CORNE_P, lisse(1.62, 1.95, y)).map((w) => w * (0.93 + 0.07 * Math.sin(y * 160))) : ONGLON;
    c = mix(c, q, corne);
  }
  return c;
}

const VACHE = {
  nom: 'vache',
  pas: 8,
  triangles: 56000,
  erreur: 0.0008,
  os: OS,
  matieres: ['robe', 'corne', 'pis'],
  occlusion: { pas: 0.032, n: 5, force: 1.3, sol: 0 },
  influences: { douceur: 0.02 },
  formes,
  couleur,
};
export default VACHE;

export function champ() {
  return scene(formes());
}
