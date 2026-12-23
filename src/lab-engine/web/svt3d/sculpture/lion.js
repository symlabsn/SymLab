// Lion mâle sculpté (vraie grandeur, mètres ; sol y = 0, tête vers +x, gauche vers +z), type du
// parc du Niokolo-Koba : environ 1,05 m au garrot et 1,8 m du museau à la base de la queue,
// crinière courte. La mâchoire inférieure a son propre os (grande ouverture de haut en bas).
import { conduit } from './anatomie/outils.js';
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { alea, fbm3, lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
// Repère de la tête : O nuque, u vers la truffe, v vers le front. Partagé avec le crâne.
export const O_TETE = [0.77, 1.13];
const L = Math.hypot(0.95, 0.31);
export const U_TETE = [0.95 / L, -0.31 / L];
export const V_TETE = [0.31 / L, 0.95 / L];
export const T = (u, v, z = 0) => [O_TETE[0] + u * U_TETE[0] + v * V_TETE[0], O_TETE[1] + u * U_TETE[1] + v * V_TETE[1], z];
export const ROT_TETE = Math.atan2(U_TETE[1], U_TETE[0]);
export const CHARNIERE = [0.09, -0.07];

export const JOINTS = { corps: [0, 0.8, 0], cou: [0.45, 0.92, 0], tete: [0.76, 1.09, 0], machoire: T(...CHARNIERE), q1: [-0.66, 0.9, 0], q2: [-0.8, 0.62, 0], q3: [-0.86, 0.38, 0] };
const OS = Object.keys(JOINTS);

function pied(x, z, s) {
  // Quatre doigts serrés sur un gros coussinet, griffes rentrées.
  return [
    ellipsoide([x - 0.012, 0.045, z], [0.052, 0.042, 0.047], { k: 0.03 }),
    [-0.034, -0.012, 0.012, 0.034].map((t, i) => {
      const a = i === 1 || i === 2 ? 0.016 : 0;
      return ellipsoide([x + 0.045 + a, 0.03, z + t], [0.03, 0.027, 0.0155], { rot: [0, -t * 4, -0.12], k: 0.006 });
    }),
    void s,
  ];
}
function anterieur(s) {
  const z = 0.125 * s;
  return [
    cone([0.28, 1.0, 0.11 * s], [0.45, 0.72, 0.155 * s], 0.085, 0.085, { aplat: [Z, 0.5], k: 0.09 }),
    cone([0.44, 0.74, 0.14 * s], [0.32, 0.58, 0.135 * s], 0.085, 0.07, { k: 0.07 }),
    ellipsoide([0.275, 0.6, z], [0.04, 0.045, 0.036], { k: 0.04 }),
    cone([0.325, 0.57, z], [0.34, 0.27, z], 0.062, 0.041, { aplat: [Z, 0.9], k: 0.05 }),
    ellipsoide([0.36, 0.47, z], [0.036, 0.1, 0.042], { k: 0.04 }),
    ellipsoide([0.345, 0.225, z], [0.041, 0.045, 0.04], { k: 0.035 }),
    ellipsoide([0.302, 0.205, z], [0.014, 0.018, 0.014], { k: 0.018 }),
    cone([0.345, 0.2, z], [0.362, 0.08, z], 0.037, 0.039, { aplat: [Z, 1], k: 0.03 }),
    pied(0.375, z, s),
  ];
}
function posterieur(s) {
  const z = 0.115 * s;
  return [
    ellipsoide([-0.46, 0.75, 0.115 * s], [0.165, 0.21, 0.09], { rot: [0, 0, -0.35], k: 0.09 }),
    cone([-0.58, 0.83, 0.09 * s], [-0.5, 0.55, 0.11 * s], 0.07, 0.048, { aplat: [Z, 0.8], k: 0.07 }),
    ellipsoide([-0.3, 0.64, 0.12 * s], [0.08, 0.1, 0.055], { k: 0.09 }),
    cone([-0.35, 0.6, z], [-0.55, 0.32, z], 0.066, 0.036, { aplat: [Z, 0.8], k: 0.06 }),
    cone([-0.52, 0.52, z], [-0.595, 0.335, z], 0.022, 0.02, { aplat: [Z, 0.75], k: 0.06 }),
    ellipsoide([-0.565, 0.285, z], [0.036, 0.042, 0.033], { k: 0.03 }),
    ellipsoide([-0.603, 0.32, z], [0.021, 0.026, 0.02], { k: 0.025 }),
    cone([-0.567, 0.26, z], [-0.53, 0.08, z], 0.032, 0.034, { aplat: [Z, 0.95], k: 0.03 }),
    pied(-0.515, z, s),
  ];
}

/** Fente de la bouche : sépare vraiment les deux lèvres, de la commissure (u0) au bout du museau. */
export const BOUCHE = { u0: 0.205, v: (u) => -0.094 + (u - 0.3) * 0.1, demi: 0.0045 };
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

function tete() {
  const t = (e) => ({ os: 'tete', ...e });
  const m = (e) => ({ os: 'machoire', ...e });
  const e = (u, v, z, r, o) => ellipsoide(T(u, v, z), r, { rot: [0, 0, ROT_TETE], ...o });
  return [
    // Crâne large, pommettes, arcades, chanfrein épais, babines, truffe.
    e(0.075, 0.0, 0, [0.105, 0.075, 0.085], t({ k: 0.05 })),
    COTES.map(([s]) => [
      e(0.145, -0.04, 0.062 * s, [0.07, 0.06, 0.048], t({ k: 0.05 })),
      e(0.178, 0.028, 0.045 * s, [0.036, 0.02, 0.027], t({ k: 0.03 })),
      e(0.298, -0.06, 0.035 * s, [0.05, 0.042, 0.038], t({ k: 0.016 })),
    ]),
    cone(T(0.16, -0.004), T(0.312, -0.028), 0.05, 0.036, t({ aplat: [Z, 1.12], k: 0.03 })),
    e(0.335, -0.012, 0, [0.017, 0.013, 0.027], t({ k: 0.005, matiere: 'truffe' })),
    cone(T(0.345, -0.018), T(0.342, -0.036), 0.011, 0.004, t({ k: 0.004, matiere: 'truffe' })),
    // Mâchoire inférieure, menton clair et carré.
    COTES.map(([s]) => [
      e(0.13, -0.095, 0.045 * s, [0.075, 0.042, 0.033], m({ k: 0.045 })),
      cone(T(0.15, -0.118, 0.03 * s), T(0.29, -0.108, 0.016 * s), 0.028, 0.024, m({ k: 0.03 })),
    ]),
    e(0.303, -0.11, 0, [0.033, 0.026, 0.031], m({ k: 0.02 })),
    // Orbites tournées vers l'avant, narines, sillon entre les babines.
    COTES.map(([s]) => [
      e(0.202, 0.008, 0.068 * s, [0.02, 0.014, 0.017], { op: '-', k: 0.006 }),
      e(0.352, -0.016, 0.0165 * s, [0.009, 0.006, 0.007], { op: '-', k: 0.004 }),
    ]),
    cone(T(0.352, -0.042), T(0.34, -0.1), 0.0035, 0.0035, { op: '-', k: 0.01 }),
    e(0.265, -0.095, 0, [0.075, 0.026, 0.04], { op: '-', k: 0.006 }),
    fente(),
    // Oreilles rondes, à demi cachées dans la crinière.
    COTES.map(([s]) => [
      ellipsoide(T(0.045, 0.082, 0.082 * s), [0.017, 0.045, 0.036], t({ rot: [0.45 * s, 0.25 * s, ROT_TETE], k: 0.015 })),
      ellipsoide(T(0.064, 0.084, 0.088 * s), [0.012, 0.033, 0.025], { rot: [0.45 * s, 0.25 * s, ROT_TETE], op: '-', k: 0.006 }),
    ]),
  ];
}

/** Crinière : une masse autour du cou, puis des mèches couchées vers l'arrière et vers le bas. */
function criniere() {
  const c = (e) => ({ os: 'cou', matiere: 'criniere', ...e });
  const f = [
    cone([0.5, 0.92, 0], [0.76, 1.08, 0], 0.215, 0.165, c({ aplat: [Z, 0.86], k: 0.06 })),
    ellipsoide([0.56, 0.78, 0], [0.13, 0.17, 0.13], c({ k: 0.07 })),
    ellipsoide([0.42, 1.04, 0], [0.18, 0.08, 0.09], c({ k: 0.06 })),
  ];
  const h = alea(7);
  // Anneaux de mèches, de la face vers les épaules. Repère de l'encolure : axe d, haut h, côté z.
  const axe = [0.84, 0.54, 0];
  const haut = [-0.54, 0.84, 0];
  for (let r = 0; r < 7; r++) {
    const a = r / 6;
    const centre = [0.8 - 0.36 * a, 1.09 - 0.17 * a, 0];
    const R = 0.135 + 0.05 * Math.sin(a * Math.PI * 0.8) + 0.02 * a;
    const n = 19 + r;
    for (let i = 0; i < n; i++) {
      const g = ((i + (r % 2) * 0.5 + (h() - 0.5) * 0.5) / n) * Math.PI * 2;
      const hy = Math.cos(g);
      const cz = Math.sin(g);
      const bas = lisse(0.2, -0.9, hy);
      const p = [centre[0] + haut[0] * hy * R, centre[1] + haut[1] * hy * R, cz * R * 0.9];
      const l = (0.12 + 0.05 * h()) * (1 + 0.5 * bas);
      const dir = [-axe[0] * (0.85 - 0.45 * bas) + haut[0] * hy * 0.35, -axe[1] * 0.5 - 0.42 - 0.45 * bas + Math.max(0, hy) * 0.35, cz * (0.42 + 0.1 * h())];
      const k = Math.hypot(...dir);
      const q = dir.map((v) => v / k);
      const b = [p[0] + q[0] * l * 0.55, p[1] + q[1] * l * 0.55, p[2] + q[2] * l * 0.55];
      const e = [b[0] + q[0] * l * 0.5, b[1] + q[1] * l * 0.5 - 0.02, b[2] + q[2] * l * 0.3];
      f.push(conduit([p, b, e], (t) => 0.026 * (1 - t) + 0.004, c({ k: 0.012, os: r < 2 ? 'tete' : r > 5 ? 'corps' : 'cou' }), 5));
    }
  }
  return f;
}

export function formes({ crins = true } = {}) {
  const corps = (e) => ({ os: 'corps', ...e });
  const c = (l) => l.flat(Infinity).filter(Boolean).map((e) => ({ os: 'corps', ...e }));
  return [
    // Tronc long, poitrine profonde, ventre un peu relevé, dos droit.
    ellipsoide([0.18, 0.79, 0], [0.36, 0.235, 0.165], corps({ k: 0.09 })),
    ellipsoide([-0.18, 0.765, 0], [0.36, 0.185, 0.16], corps({ k: 0.14 })),
    tube([[0.32, 0.985, 0], [0.05, 0.94, 0], [-0.25, 0.945, 0], [-0.48, 0.94, 0]], [0.075, 0.075, 0.075, 0.075], corps({ k: 0.07 })),
    COTES.map(([s]) => [ellipsoide([-0.46, 0.86, 0.075 * s], [0.18, 0.13, 0.09], corps({ k: 0.08 })), ellipsoide([-0.38, 0.95, 0.075 * s], [0.04, 0.03, 0.03], corps({ k: 0.06 }))]),
    ellipsoide([0.46, 0.74, 0], [0.1, 0.13, 0.1], corps({ k: 0.08 })),
    c(anterieur(1)),
    c(anterieur(-1)),
    c(posterieur(1)),
    c(posterieur(-1)),
    // Queue longue, touffe noire.
    cone([-0.62, 0.91, 0], [-0.74, 0.78, 0], 0.036, 0.026, { os: 'q1', k: 0.05 }),
    cone([-0.74, 0.78, 0], [-0.8, 0.62, 0], 0.026, 0.021, { os: 'q1', k: 0.01 }),
    cone([-0.8, 0.62, 0], [-0.86, 0.38, 0], 0.021, 0.017, { os: 'q2', k: 0.01 }),
    cone([-0.86, 0.38, 0], [-0.93, 0.27, 0], 0.017, 0.014, { os: 'q3', k: 0.01 }),
    cone([-0.9, 0.31, 0], [-0.985, 0.215, 0], 0.03, 0.008, { os: 'q3', k: 0.02, matiere: 'touffe' }),
    // Encolure épaisse.
    cone([0.42, 0.88, 0], [0.78, 1.09, 0], 0.17, 0.115, { aplat: [Z, 0.8], os: 'cou', k: 0.08 }),
    crins ? criniere() : null,
    tete(),
    plan([0, 0.002, 0], [0, -1, 0], { op: '&', k: 0.004 }),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, t)));
const FAUVE = hex('#b98a4e');
const DOS = hex('#9c7040');
const PALE = hex('#dcc59c');
const CRIN = hex('#86602f');
const CRIN_SOMBRE = hex('#40260f');
const CRIN_CLAIR = hex('#b9864a');
const NOIR = hex('#1b1411');
const LEVRE = hex('#4a2220');
const TRUFFE = hex('#4e342f');
const BLANC = hex('#e9dfcb');

function couleur([x, y, z], mat) {
  let c = mix(FAUVE, DOS, lisse(0.88, 1.0, y) * 0.7);
  c = mix(c, PALE, lisse(0.72, 0.54, y) * lisse(0.17, 0.06, Math.abs(z)) * 0.8 + lisse(0.3, 0.05, y) * 0.25);
  c = c.map((q) => q * (0.94 + 0.12 * fbm3(x * 8, y * 8, z * 8)));
  const u = (x - O_TETE[0]) * U_TETE[0] + (y - O_TETE[1]) * U_TETE[1];
  const v = (x - O_TETE[0]) * V_TETE[0] + (y - O_TETE[1]) * V_TETE[1];
  if (u > 0.1) {
    // Babines, menton et dessous des yeux clairs, bord des yeux et des lèvres noir.
    c = mix(c, BLANC, lisse(-0.028, -0.055, v) * lisse(0.19, 0.27, u) * 0.85);
    c = mix(c, BLANC, lisse(0.04, 0.02, Math.hypot(u - 0.205, v + 0.022, Math.abs(z) - 0.066)) * 0.5);
    const d = Math.hypot(u - 0.205, (v - 0.008) * 1.2, Math.abs(z) - 0.068);
    c = mix(c, NOIR, lisse(0.028, 0.018, d) * 0.9);
    c = mix(c, NOIR, lisse(0.0075, 0.003, Math.abs(v + 0.094 - (u - 0.3) * 0.1)) * lisse(0.2, 0.24, u) * 0.75);
    c = mix(c, LEVRE, lisse(0.011, 0.0065, Math.abs(v - BOUCHE.v(u))) * lisse(BOUCHE.u0 - 0.005, BOUCHE.u0 + 0.01, u) * 0.92);
    // Points de base des moustaches, en rangs.
    const pu = Math.sin(u * 420) * Math.sin(v * 460);
    c = mix(c, NOIR, lisse(0.75, 0.95, pu) * lisse(0.05, 0.03, Math.hypot(u - 0.3, v + 0.055)) * 0.5);
  }
  const cr = mat.criniere ?? 0;
  if (cr > 0) {
    const n = fbm3(x * 16, y * 9, z * 16);
    let m = mix(CRIN, CRIN_SOMBRE, lisse(0.72, 0.45, x) * 0.6 + lisse(0.95, 0.7, y) * 0.45 + n * 0.5);
    m = mix(m, CRIN_CLAIR, lisse(0.72, 0.84, x) * 0.7);
    m = m.map((q) => q * (0.95 + 0.07 * Math.sin(x * 620 + y * 300 + z * 260)));
    c = mix(c, m, cr);
  }
  c = mix(c, TRUFFE, mat.truffe ?? 0);
  c = mix(c, NOIR, (mat.touffe ?? 0) * 0.92);
  return c;
}

const LION = {
  nom: 'lion',
  pas: 6.5,
  triangles: 80000,
  erreur: 0.0006,
  os: OS,
  matieres: ['robe', 'criniere', 'truffe', 'touffe'],
  occlusion: { pas: 0.024, n: 5, force: 1.4, sol: 0 },
  influences: { douceur: 0.018 },
  formes,
  couleur,
};
export default LION;

export function champ() {
  return scene(formes());
}
