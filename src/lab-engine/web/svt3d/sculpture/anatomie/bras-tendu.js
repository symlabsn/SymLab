// Bras droit tendu, paume vers le haut, coude un peu fléchi (vraie grandeur, mètres) : l'épaule est à
// l'origine, les doigts vers +x, le pouce vers +z. Sert à prendre la tension et le pouls.
import { cone, ellipsoide } from '../sdf.js';
import { hex, teinter } from './outils.js';
import { fbm3, lisse } from '../../bruit.js';

const Y = [0, 1, 0];
const e = (c, r, o = {}) => ellipsoide(c, r, { k: 0.02, ...o });
const c = (a, b, ra, rb, o = {}) => cone(a, b, ra, rb, { k: 0.02, ...o });
function doigts() {
  const f = [];
  [[-0.0335, 0.058, 0.0074], [-0.012, 0.074, 0.0084], [0.0105, 0.08, 0.0087], [0.0325, 0.071, 0.0085]].forEach(([z, l, r], i) => {
    const x0 = 0.668 - (i === 0 ? 0.008 : 0) - (i === 3 ? 0.002 : 0);
    const ec = (z / 0.0335) * 0.006;
    const p = [[x0 - 0.02, 0.0, z * 0.92], [x0 + l * 0.42, 0.006, z + ec * 0.5], [x0 + l * 0.74, 0.0135, z + ec * 0.8], [x0 + l, 0.022, z + ec]];
    f.push(c(p[0], p[1], r * 1.12, r, { k: 0.004 }), c(p[1], p[2], r, r * 0.93, { k: 0.003 }), c(p[2], p[3], r * 0.93, r * 0.76, { k: 0.003 }));
    // plis des phalanges, côté paume
    [p[1], p[2]].forEach((q) => f.push(e([q[0], q[1] + r * 1.02, q[2]], [0.0011, 0.0014, r * 1.1], { op: '-', k: 0.0012 })));
  });
  return f;
}
const formes = [
  c([-0.03, 0.012, 0], [0.28, 0, 0], 0.05, 0.038),
  e([0.14, 0.016, 0.002], [0.1, 0.04, 0.04]),
  e([0.12, -0.02, -0.006], [0.12, 0.036, 0.038]),
  c([0.27, 0, 0], [0.33, 0.004, 0], 0.039, 0.04, { aplat: [Y, 0.86] }),
  e([0.38, 0.002, 0.016], [0.085, 0.034, 0.031]),
  e([0.38, -0.002, -0.014], [0.095, 0.033, 0.03]),
  c([0.33, 0.002, 0], [0.55, 0.001, 0], 0.04, 0.026, { aplat: [Y, 0.8] }),
  c([0.54, 0.001, 0], [0.6, 0, 0], 0.0262, 0.03, { aplat: [Y, 0.66], k: 0.014 }),
  e([0.632, -0.002, 0.0], [0.05, 0.0145, 0.043], { k: 0.014 }),
  e([0.612, 0.006, 0.026], [0.031, 0.0145, 0.0165], { rot: [0, -0.5, 0], k: 0.01 }),
  e([0.622, 0.005, -0.025], [0.034, 0.012, 0.014], { k: 0.01 }),
  c([0.6, 0.003, 0.034], [0.638, 0.011, 0.062], 0.0135, 0.0105, { k: 0.012 }),
  c([0.638, 0.011, 0.062], [0.67, 0.02, 0.0775], 0.0103, 0.0078, { k: 0.004 }),
  doigts(),
  // pli du coude et du poignet
  e([0.312, 0.0385, 0], [0.0016, 0.004, 0.03], { op: '-', k: 0.004 }),
  e([0.322, 0.0385, 0.002], [0.0012, 0.003, 0.024], { op: '-', k: 0.003 }),
  e([0.567, 0.0188, 0], [0.0011, 0.002, 0.022], { op: '-', k: 0.0018 }),
  e([0.634, 0.0135, 0.004], [0.026, 0.0016, 0.0012], { op: '-', rot: [0, 0.55, 0], k: 0.0016 }),
  e([0.65, 0.0125, -0.004], [0.026, 0.0014, 0.0012], { op: '-', rot: [0, -0.25, 0], k: 0.0016 }),
];
const [PEAU, PAUME, OMBRE] = ['#7a4a2e', '#c08a6c', '#5a3320'].map(hex);
function couleur([x, y, z], [, ny]) {
  const f = fbm3(x * 60, y * 60, z * 60);
  let s = teinter(PEAU, OMBRE, f * 0.3 + (ny < 0 ? 0.25 : 0));
  s = teinter(s, PAUME, lisse(0.55, 0.61, x) * lisse(-0.2, 0.55, ny) * 0.9);
  // veines à peine visibles à l'avant-bras
  s = teinter(s, hex('#5d4a4a'), lisse(0.035, 0.005, Math.abs(fbm3(x * 14, 2, z * 34) - 0.5)) * lisse(0.3, 0.8, ny) * lisse(0.34, 0.4, x) * 0.22);
  return s;
}
const BRAS = { nom: 'bras-tendu', pas: 1.7, erreur: 0.14, os: 'bras', couleur, pieces: [{ id: 'bras', lots: [{ formes: formes.flat(3) }] }] };
export default BRAS;
