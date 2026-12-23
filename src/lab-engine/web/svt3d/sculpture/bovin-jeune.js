// Jeune bovin (veau, fœtus) sculpté à partir de quelques points : la même anatomie sert au veau
// debout et au fœtus replié dans l'utérus, seuls les points et les proportions changent. Mètres.
import { conduit } from './anatomie/outils.js';
import { cone, ellipsoide, plan } from './sdf.js';
import { fbm3, lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
const mel = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/** Repère de la tête : origine sur la nuque, u vers le mufle, v vers le front. */
export function repereTete({ o, angle, taille, cote = 1 }) {
  const u = [Math.cos(angle), Math.sin(angle)];
  const v = [-u[1] * cote, u[0] * cote];
  return { u, v, angle, p: (a, b, z = 0) => [o[0] + (a * u[0] + b * v[0]) * taille, o[1] + (a * u[1] + b * v[1]) * taille, z * taille] };
}

/**
 * `J` : { axe: points du tronc (bassin → poitrail), rayon(t), plat, cou: [garrot, nuque], rCou,
 * tete: { o, angle, taille, cote }, crane (grosseur relative du crâne), avant / arriere: [hanche ou
 * épaule, coude ou grasset, genou ou jarret, boulet, bout du sabot, écartement z], patte (grosseur),
 * queue: points, sol }. Longueur de tête = `taille`.
 */
export function formesBovin(J) {
  const os = (o) => (e) => ({ os: o, ...e });
  const c = os('corps');
  const t = os('tete');
  const R = repereTete(J.tete);
  const s = J.tete.taille;
  const e = (u, v, z, r, o) => ellipsoide(R.p(u, v, z), r.map((x) => x * s), { rot: [0, 0, R.angle], ...o });
  const q = J.patte;
  const crane = J.crane ?? 1;
  const f = [
    conduit(J.axe, J.rayon, c({ aplat: [Z, J.plat ?? 0.8], k: 0.04 }), 14),
    conduit(J.cou, (x) => J.rCou[0] + (J.rCou[1] - J.rCou[0]) * x, os('cou')({ aplat: [Z, 0.72], k: 0.05 * (s / 0.25) }), 8),
    // Crâne rond, front bombé, chanfrein court, mufle large, mâchoire légère.
    e(0.2, 0.0, 0, [0.25 * crane, 0.2 * crane, 0.2 * crane], t({ k: 0.03 })),
    cone(R.p(0.33, -0.05), R.p(0.76, -0.1), 0.175 * s, 0.14 * s, t({ aplat: [Z, 0.95], k: 0.03 })),
    e(0.84, -0.1, 0, [0.095, 0.115, 0.152], t({ k: 0.03 })),
    COTES.map(([z]) => [
      e(0.3, -0.18, 0.1 * z, [0.18, 0.14, 0.07], t({ k: 0.03 })),
      cone(R.p(0.33, -0.26, 0.06 * z), R.p(0.78, -0.2, 0.035 * z), 0.07 * s, 0.062 * s, t({ k: 0.02 })),
      e(0.37, 0.04, 0.15 * z, [0.09, 0.07, 0.046], t({ k: 0.025 })),
      e(0.375, 0.035, 0.208 * z, [0.05, 0.036, 0.03], { op: '-', k: 0.006 }),
      // Naseaux, coin de la bouche.
      e(0.915, -0.05, 0.085 * z, [0.032, 0.022, 0.026], { op: '-', k: 0.004 }),
      // Oreille en feuille, portée de côté.
      J.oreille !== 0 && ellipsoide(add(R.p(0.03, 0.02, 0.33 * z), [0, 0, 0]), [0.075 * s * J.oreille, 0.11 * s * J.oreille, 0.24 * s * J.oreille], t({ rot: [0.35 * z, 0.25 * z, R.angle + 0.5], matiere: 'oreille', k: 0.008, creux: true })),
    ]),
    // Fente de la bouche.
    COTES.map(([z]) => ellipsoide(R.p(0.8, -0.175, 0.11 * z), [0.15 * s, 0.0075 * s, 0.045 * s], { rot: [0, 0, R.angle + 0.06], op: '-', k: 0.002 })),
    // Queue.
    J.queue && conduit(J.queue, (x) => (0.016 - 0.009 * x) * q, c({ k: 0.02 }), 8),
  ];
  for (const [z] of COTES) {
    for (const [nom, l] of [['avant', J.avant], ['arriere', J.arriere]]) {
      const L = Array.isArray(l[0][0]) ? l[z > 0 ? 0 : 1] : l;
      const [a, b, g, d, h, ec] = L;
      const zz = ec * z;
      const p = (x, k = 1) => [x[0], x[1], (x[2] ?? 0) + zz * k];
      const av = nom === 'avant';
      const dir = [h[0] - d[0], h[1] - d[1]];
      const n = Math.hypot(...dir) || 1;
      const ong = (w) => [d[0] + (dir[0] / n) * w, d[1] + (dir[1] / n) * w];
      f.push(
        cone(p(a, 0.75), p(b), (av ? 0.062 : 0.088) * q, (av ? 0.045 : 0.06) * q, c({ aplat: [Z, av ? 0.7 : 0.66], k: 0.08 * q })),
        cone(p(b), p(g), (av ? 0.04 : 0.046) * q, 0.0225 * q, c({ aplat: [Z, 0.85], k: 0.03 * q * q })),
        ellipsoide(p(g), [0.0255 * q, 0.031 * q, 0.0245 * q], c({ k: 0.022 * q * q })),
        cone(p(g), p(d), 0.0185 * q, 0.0155 * q, c({ k: 0.012 })),
        ellipsoide(p(d), [0.0205 * q, 0.022 * q, 0.021 * q], c({ k: 0.014 })),
        [1, -1].map((w) => {
          const m = [...ong(n * 0.55), zz + 0.0095 * w * q];
          return [cone([d[0], d[1], zz + 0.006 * w * q], m, 0.0145 * q, 0.0135 * q, c({ k: 0.006 })), cone(m, [h[0], h[1], zz + 0.011 * w * q], 0.0145 * q, 0.0115 * q, c({ aplat: [Z, 0.75], k: 0.003, matiere: 'corne' }))];
        }),
      );
    }
  }
  if (J.sol) f.push(plan([0, 0.001, 0], [0, -1, 0], { op: '&', k: 0.002 }));
  return f;
}
const add = (a, b) => a.map((v, i) => v + b[i]);

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export function robeBovin(J, T) {
  const R = repereTete(J.tete);
  const s = J.tete.taille;
  return ([x, y, z], mat, n) => {
    const a = [x - J.tete.o[0], y - J.tete.o[1]];
    const u = (a[0] * R.u[0] + a[1] * R.u[1]) / s;
    const v = (a[0] * R.v[0] + a[1] * R.v[1]) / s;
    const dansTete = Math.abs(z) < 0.3 * s && u > -0.2 && u < 1.2 && Math.abs(v) < 0.4;
    let c = mel(T.robe, T.ventre, lisse(0.1, -0.75, n[1]) * (T.ventreForce ?? 0.7));
    c = c.map((q) => q * (0.93 + 0.14 * fbm3(x * 14 / (s / 0.24), y * 14 / (s / 0.24), z * 14 / (s / 0.24))));
    if (T.veines) {
      // Peau du fœtus, encore presque sans poils : fins vaisseaux sous la peau.
      const w = Math.abs(fbm3(x * 26, y * 26, z * 26) - 0.5);
      c = mel(c, T.veines, lisse(0.02, 0.004, w) * 0.3);
    }
    if (dansTete) {
      c = mel(c, T.mufle, lisse(0.83, 0.88, u) * 0.92);
      const d = Math.hypot(u - 0.375, v - 0.04, Math.abs(z) / s - 0.18);
      c = mel(c, T.oeil, lisse(0.085, 0.055, d) * (T.oeilForce ?? 0.6));
      c = mel(c, T.creux, lisse(0.014, 0.006, Math.abs(v + 0.175 + (u - 0.8) * -0.06)) * lisse(0.63, 0.67, u) * 0.6);
    }
    if (mat.oreille) c = mel(c, T.creux, mat.oreille * lisse(0.2, 0.7, n[0] * R.u[0] + n[1] * R.u[1]) * 0.55);
    if (mat.corne) c = mel(c, T.sabot, mat.corne);
    return c;
  };
}

// ——— Veau debout, quelques heures après la naissance (0,72 m au garrot) ————————————————————————

export const VEAU_J = {
  axe: [[-0.31, 0.6, 0], [-0.2, 0.585, 0], [0, 0.565, 0], [0.18, 0.565, 0], [0.27, 0.57, 0]],
  rayon: (t) => 0.098 + 0.036 * Math.sin(Math.PI * Math.min(1, t * 1.05)),
  plat: 0.72,
  cou: [[0.22, 0.62, 0], [0.33, 0.74, 0], [0.4, 0.82, 0]],
  rCou: [0.1, 0.062],
  tete: { o: [0.4, 0.85], angle: -0.62, taille: 0.245 },
  crane: 1,
  oreille: 1,
  avant: [[0.2, 0.62], [0.17, 0.45], [0.185, 0.29], [0.18, 0.1], [0.205, 0.012], 0.068],
  arriere: [[-0.24, 0.6], [-0.18, 0.46], [-0.31, 0.31], [-0.285, 0.1], [-0.262, 0.012], 0.07],
  patte: 1,
  queue: [[-0.39, 0.66, 0], [-0.425, 0.58, 0], [-0.43, 0.42, 0], [-0.425, 0.3, 0]],
  sol: true,
};
export const OS_VEAU = { corps: [0, 0.55, 0], cou: [0.24, 0.63, 0], tete: [0.4, 0.83, 0] };
export const ANCRE_OEIL = (J) => (z) => repereTete(J.tete).p(0.375, 0.036, 0.168 * z);

// ——— Fœtus replié, tête fléchie vers les membres (longueur nuque-croupe ≈ 1 unité = 0,5 m) ——————

export const FOETUS_J = {
  axe: [[-0.2, 0.02, 0], [-0.17, 0.13, 0], [-0.06, 0.2, 0], [0.07, 0.2, 0], [0.16, 0.14, 0]],
  rayon: (t) => 0.062 + 0.036 * Math.sin(Math.PI * Math.min(1, t * 1.02)),
  plat: 0.8,
  cou: [[0.13, 0.2, 0], [0.225, 0.215, 0], [0.28, 0.165, 0]],
  rCou: [0.066, 0.046],
  tete: { o: [0.285, 0.165], angle: -2.05, taille: 0.2, cote: 1 },
  crane: 1.12,
  oreille: 0.55,
  avant: [[0.12, 0.13], [0.075, 0.02], [0.17, -0.035], [0.085, -0.095], [0.045, -0.1], 0.042],
  arriere: [[-0.17, 0.05], [-0.07, -0.0], [-0.175, -0.07], [-0.07, -0.135], [-0.03, -0.155], 0.043],
  patte: 0.66,
  queue: [[-0.235, -0.02, 0], [-0.24, -0.08, 0], [-0.2, -0.14, 0]],
};
export const OS_FOETUS = { corps: [0, 0.1, 0], cou: [0.2, 0.2, 0], tete: [0.28, 0.17, 0] };

export const VEAU_T = { robe: hex('#c79a68'), ventre: hex('#e8d5b5'), mufle: hex('#3a2b28'), oeil: hex('#4a3426'), oeilForce: 0.75, creux: hex('#6d4038'), sabot: hex('#4a3d30') };
export const FOETUS_T = { robe: hex('#d79a86'), ventre: hex('#e6b8a4'), ventreForce: 0.6, veines: hex('#a8423c'), mufle: hex('#c07f74'), oeil: hex('#5a3a44'), oeilForce: 0.75, creux: hex('#a65a52'), sabot: hex('#ecd9b8') };
