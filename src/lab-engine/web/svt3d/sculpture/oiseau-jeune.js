// Poussin et embryon de poulet sculptés à partir de quelques points : la même anatomie sert au
// poussin debout, au poussin replié dans la coquille et à l'embryon de dix jours. Mètres.
import { conduit } from './anatomie/outils.js';
import { cone, ellipsoide, plan } from './sdf.js';
import { repereTete } from './bovin-jeune.js';
import { fbm3, lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
const mel = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

/**
 * `J` : { axe (croupion → poitrine), rayon(t), plat, cou, rCou, tete: { o: centre du crâne, angle,
 * taille: rayon du crâne }, oeil (grosseur), bec (longueur), aile: [épaule, coude, bout, z, grosseur],
 * patte: [hanche, genou, talon, pied, z], doigts: longueur, g: grosseur des pattes, sol }.
 */
export function formesOiseau(J) {
  const os = (o) => (e) => ({ os: o, ...e });
  const c = os('corps');
  const t = os('tete');
  const R = repereTete(J.tete);
  const s = J.tete.taille;
  const K = s / 0.0165;
  const e = (u, v, z, r, o) => ellipsoide(R.p(u, v, z), r.map((x) => x * s), { rot: [0, 0, R.angle], ...o });
  const b = J.bec;
  const f = [
    conduit(J.axe, J.rayon, c({ aplat: [Z, J.plat ?? 0.9], k: 0.006 * K }), 10),
    conduit(J.cou, (x) => J.rCou[0] + (J.rCou[1] - J.rCou[0]) * x, os('cou')({ k: 0.007 * K }), 8),
    e(0, 0, 0, [1.04, 0.98, 0.92], t({ k: 0.006 * K })),
    e(0.45, -0.1, 0, [0.7, 0.62, 0.62], t({ k: 0.006 * K })),
    COTES.map(([z]) => e(0.28, 0.08, J.zOeil * z, [0.42 * J.oeil, 0.4 * J.oeil, 0.3 * J.oeil], t({ matiere: 'oeil', k: 0.004 * K }))),
    // Bec : mandibules du haut et du bas, diamant (petite pointe claire qui perce la coquille).
    cone(R.p(0.85, -0.02), R.p(1 + b, -0.2), 0.3 * s, 0.05 * s, t({ matiere: 'bec', aplat: [Z, 0.85], k: 0.0025 * K })),
    cone(R.p(0.8, -0.26), R.p(0.9 + b * 0.85, -0.3), 0.2 * s, 0.05 * s, t({ matiere: 'bec', aplat: [Z, 0.85], k: 0.001 * K })),
    J.diamant && ellipsoide(R.p(0.86 + b * 0.8, 0.02), [0.07 * s, 0.06 * s, 0.05 * s], t({ matiere: 'diamant', k: 0.0006 * K })),
    // Croupion.
    J.queue && cone(J.axe[0], J.queue, J.rayon(0) * 0.7, 0.002 * K, c({ k: 0.008 * K })),
  ];
  for (const [z] of COTES) {
    const [ep, co, bo, az, ag] = J.aile;
    f.push(cone([...ep, az * z], [...co, (az + 0.001) * z], 0.0058 * ag, 0.005 * ag, c({ aplat: [Z, 0.5], matiere: 'aile', k: 0.0014 * K })), cone([...co, (az + 0.001) * z], [...bo, az * z], 0.005 * ag, 0.0022 * ag, c({ aplat: [Z, 0.45], matiere: 'aile', k: 0.0014 * K })));
    const [h, g, ta, pi, pz] = J.patte;
    const q = J.g;
    const p = (x, k = 1) => [x[0], x[1], pz * z * k];
    const pt = (o) => c({ matiere: 'patte', ...o });
    f.push(
      cone(p(h, 0.8), p(g), 0.0095 * q, 0.0068 * q, c({ k: 0.008 * K })),
      cone(p(g), p(ta), 0.0062 * q, 0.0026 * q, c({ k: 0.004 * K })),
      ellipsoide(p(ta), [0.0023 * q, 0.0023 * q, 0.0022 * q], pt({ k: 0.0015 * K })),
      cone(p(ta), p(pi), 0.0019 * q, 0.0018 * q, pt({ k: 0.001 * K })),
    );
    // Doigts dans le plan du pied : perpendiculaire à la patte (debout) ou repliés dans l'œuf.
    const L = J.doigts;
    const a0 = J.angleDoigts ?? 0;
    for (const [a, l] of [[0, 1], [0.55, 0.82], [-0.5, 0.78], [Math.PI + 0.2, 0.42]]) {
      const d = [Math.cos(a) * Math.cos(a0), Math.cos(a) * Math.sin(a0), Math.sin(a) * z];
      const m = [pi[0] + d[0] * L * l * 0.55, pi[1] + d[1] * L * l * 0.55, pz * z + d[2] * L * l * 0.55];
      const x = [pi[0] + d[0] * L * l, pi[1] + d[1] * L * l, pz * z + d[2] * L * l];
      f.push(cone(p(pi), m, 0.0015 * q, 0.0013 * q, pt({ k: 0.0008 * K })), cone(m, x, 0.0013 * q, 0.0007 * q, pt({ k: 0.0006 * K })));
    }
  }
  if (J.sol) f.push(plan([0, 0.0002, 0], [0, -1, 0], { op: '&', k: 0.0004 }));
  return f;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export function robeOiseau(J, T) {
  const R = repereTete(J.tete);
  const s = J.tete.taille;
  return ([x, y, z], mat, n) => {
    const a = [x - J.tete.o[0], y - J.tete.o[1]];
    const u = (a[0] * R.u[0] + a[1] * R.u[1]) / s;
    const v = (a[0] * R.v[0] + a[1] * R.v[1]) / s;
    const f = 60 * (0.0165 / s);
    let c = mel(T.duvet, T.ventre, lisse(0.2, -0.6, n[1]) * 0.7);
    c = c.map((q) => q * (0.92 + 0.16 * fbm3(x * f * 2, y * f * 2, z * f * 2)));
    if (T.raies) {
      // Raies brunes du poussin de race locale : une large sur le dos, deux fines à côté.
      const w = Math.abs(z) + 0.0012 * Math.sin(x * 500);
      const dos = lisse(0.35, 0.7, n[1]);
      c = mel(c, T.raies, dos * Math.max(lisse(0.0055, 0.0035, w), lisse(0.0016, 0.0008, Math.abs(w - 0.0105))) * 0.8);
    }
    if (T.veines) c = mel(c, T.veines, lisse(0.02, 0.004, Math.abs(fbm3(x * f * 7, y * f * 7, z * f * 7) - 0.5)) * 0.35);
    if (mat.oeil) {
      const d = Math.hypot(u - 0.28, v - 0.08) / (0.4 * J.oeil);
      c = mel(c, mel(T.oeil, T.paupiere, lisse(0.55, 0.95, d)), mat.oeil);
    }
    if (mat.aile) c = mel(c, T.aile, mat.aile * 0.6);
    if (mat.bec) c = mel(c, T.bec, mat.bec);
    if (mat.diamant) c = mel(c, hex('#fbf6e6'), mat.diamant);
    if (mat.patte) c = mel(c, mel(T.patte, T.ecaille, lisse(0.4, 0.9, Math.sin((x + y) * 5200 * (0.0165 / s))) * 0.35), mat.patte);
    return c;
  };
}

/** Poussin d'un jour, debout : 9 cm de haut. */
export const POUSSIN_J = {
  axe: [[-0.026, 0.047, 0], [-0.008, 0.044, 0], [0.012, 0.046, 0], [0.02, 0.052, 0]],
  rayon: (t) => 0.0165 + 0.0085 * Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.08)),
  plat: 0.95,
  cou: [[0.016, 0.055, 0], [0.024, 0.066, 0], [0.028, 0.076, 0]],
  rCou: [0.0155, 0.011],
  tete: { o: [0.031, 0.082], angle: 0.02, taille: 0.0152 },
  oeil: 0.42,
  zOeil: 0.8,
  bec: 0.5,
  diamant: true,
  aile: [[0.008, 0.052], [-0.012, 0.043], [-0.028, 0.045], 0.0243, 1.15],
  patte: [[-0.002, 0.036], [0.007, 0.027], [-0.004, 0.0185], [0.001, 0.0018], 0.0115],
  doigts: 0.0185,
  g: 1,
  queue: [-0.044, 0.056, 0],
  sol: true,
};
/** Poussin replié dans l'œuf (grand axe = x, gros bout du côté +x) : bec vers la chambre à air. */
export const REPLIE_J = {
  axe: [[-0.0145, 0.0035, 0], [-0.005, 0.0078, 0], [0.0045, 0.0082, 0], [0.01, 0.0065, 0]],
  rayon: (t) => 0.0082 + 0.0028 * Math.sin(Math.PI * Math.min(1, t + 0.02)),
  plat: 1.05,
  cou: [[0.0105, 0.0078, 0], [0.0182, 0.0045, 0], [0.0168, -0.0035, 0]],
  rCou: [0.0062, 0.0046],
  tete: { o: [0.0118, -0.0078], angle: 2.85, taille: 0.0078, cote: -1 },
  oeil: 0.6,
  zOeil: 0.8,
  bec: 0.55,
  diamant: true,
  aile: [[0.006, 0.006], [-0.004, 0.0015], [-0.015, 0.0025], 0.0112, 0.85],
  patte: [[-0.008, 0.0], [-0.0005, -0.0055], [-0.0135, -0.0085], [-0.0015, -0.0148], 0.0078],
  doigts: 0.0088,
  angleDoigts: 0.35,
  g: 0.62,
};
/** Embryon d'une dizaine de jours : grosse tête, œil énorme, ailes et pattes déjà formées. */
export const EMBRYON10_J = {
  axe: [[-0.0098, -0.0058, 0], [-0.0108, 0.0005, 0], [-0.0072, 0.006, 0], [-0.0022, 0.0082, 0]],
  rayon: (t) => 0.0032 + 0.0026 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.15)),
  plat: 0.95,
  cou: [[-0.002, 0.0088, 0], [0.0035, 0.0098, 0], [0.0075, 0.007, 0]],
  rCou: [0.0038, 0.0032],
  tete: { o: [0.0088, 0.0035], angle: -1.95, taille: 0.0056 },
  oeil: 1.15,
  zOeil: 0.65,
  bec: 0.4,
  diamant: true,
  aile: [[-0.0035, 0.0055], [-0.0012, 0.0005], [-0.0052, -0.0018], 0.0062, 0.42],
  patte: [[-0.0085, -0.0035], [-0.0025, -0.0048], [-0.0062, -0.0098], [-0.0012, -0.0118], 0.0036],
  doigts: 0.0042,
  angleDoigts: -0.1,
  g: 0.34,
  queue: [-0.0088, -0.0105, 0],
};
export const OS_OISEAU = (J) => ({ corps: J.axe[1], cou: J.cou[0], tete: J.cou[J.cou.length - 1] });
export const POUSSIN_T = { duvet: hex('#dfb350'), ventre: hex('#efd793'), raies: hex('#5c371a'), oeil: hex('#0f0b09'), paupiere: hex('#7a5426'), aile: hex('#b98a3c'), bec: hex('#d9a566'), patte: hex('#d8a24e'), ecaille: hex('#b57c34') };
export const REPLIE_T = { ...POUSSIN_T, duvet: hex('#c79a4c'), ventre: hex('#dcb87c') };
export const EMBRYON_T = { duvet: hex('#e0a08c'), ventre: hex('#efc0ac'), veines: hex('#a9322c'), oeil: hex('#1b1720'), paupiere: hex('#6d4a50'), aile: hex('#dd9a88'), bec: hex('#efd2b0'), patte: hex('#e3a48e'), ecaille: hex('#cf8878') };
