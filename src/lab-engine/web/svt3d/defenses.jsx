'use client';
// Organes de défense dans le corps transparent d'un enfant (bibliothèque SVT) : os et moelle rouge, thymus, amygdales,
// ganglions, rate, vaisseaux de la lymphe, cœur et gros vaisseaux. Mètres ; x vers la droite de l'écran (gauche du corps),
// y vers le haut, z vers l'élève.
import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { fbm3 } from './bruit';
import { boyau } from './corps';
import { fusionner } from './geometrie';
import { Habitant } from './habitants';
import { useSculpture } from './sculpture/charger';
import { materiauVerre } from './verrerie';

const nu = (g) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal'].includes(k)) n.deleteAttribute(k); return n; };
const souder = (l) => fusionner(l.map(nu));
const deuxCotes = (f) => [-1, 1].flatMap(f);
/** Boule bosselée placée en `c`, de rayons `r`. */
const masse = (c, r, { bosse = 0.12, f = 1.6, tourne = [0, 0, 0], creux = null, seg = 36 } = {}) => {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.72)); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)]; const k = 1 + bosse * fbm3(x * f + c[1] * 9, y * f, z * f + c[0] * 9, 3); const q = creux ? creux(x, y, z) : 1; p.setXYZ(i, x * r[0] * k * q, y * r[1] * k, z * r[2] * k * q); }
  g.rotateX(tourne[0]); g.rotateY(tourne[1]); g.rotateZ(tourne[2]); g.translate(...c); g.computeVertexNormals(); return g;
};
const VERT = Array.from({ length: 17 }, (_, i) => { const y = 0.655 + i * 0.0262; const u = (y - 0.655) / 0.42; return [y, -0.046 - 0.01 * Math.sin(u * 7.2 + 0.3) + 0.022 * Math.max(0, u - 0.72), 0.0128 - 0.0042 * u]; });
/** Point d'une côte : `i` son rang, `a` de l'arrière (0) à l'avant (1), `s` le côté. */
const cote = (i, a, s) => { const R = 0.05 + 0.034 * Math.sin(Math.min(1, (i + 0.8) / 4.6) * 1.57); const w = -1.42 + a * 2.72; return [s * R * Math.cos(w), 1.004 - i * 0.0195 - 0.036 * a * (0.55 + i * 0.05), 0.002 + (0.05 + i * 0.0012) * Math.sin(w)]; };
/** Places des ganglions : cou, clavicules, aisselles, poitrine, ventre, aine. */
const LIEUX = [
  ...deuxCotes((s) => [[0.035, 1.082, 0.018], [0.038, 1.068, 0.01], [0.034, 1.054, 0.014], [0.037, 1.04, 0.004], [0.031, 1.03, 0.014], [0.04, 1.092, 0.002], [0.024, 1.096, 0.034]].map(([x, y, z]) => [s * x, y, z, 0.0052])),
  ...deuxCotes((s) => [[0.045, 1.014, 0.02], [0.06, 1.01, 0.018]].map(([x, y, z]) => [s * x, y, z, 0.0044])),
  ...deuxCotes((s) => [[0.09, 0.972, 0.012], [0.096, 0.96, 0.002], [0.088, 0.953, 0.016], [0.094, 0.942, 0.008], [0.084, 0.938, 0]].map(([x, y, z]) => [s * x, y, z, 0.0056])),
  ...deuxCotes((s) => [[0.014, 0.93, -0.012], [0.02, 0.918, -0.01], [0.012, 0.85, -0.018], [0.014, 0.82, -0.018], [0.013, 0.79, -0.016], [0.015, 0.76, -0.014], [0.018, 0.73, -0.012], [0.028, 0.705, -0.006]].map(([x, y, z]) => [s * x, y, z, 0.004])),
  ...[[0.012, 0.8, 0.03], [-0.016, 0.79, 0.034], [0.02, 0.77, 0.036], [-0.008, 0.76, 0.038], [0.004, 0.742, 0.036]].map((p) => [...p, 0.0034]),
  ...deuxCotes((s) => [[0.05, 0.668, 0.044], [0.058, 0.658, 0.044], [0.046, 0.652, 0.048], [0.055, 0.643, 0.048], [0.064, 0.648, 0.04]].map(([x, y, z]) => [s * x, y, z, 0.0054])),
];
export const N_GANGLIONS = LIEUX.length;
let geos = null;
function GEOS() {
  if (geos) return geos;
  const os = []; const rouge = [];
  VERT.forEach(([y, z, r]) => { const c = new THREE.CylinderGeometry(r, r, 0.0178, 20); const a = c.attributes.position; for (let k = 0; k < a.count; k++) { const h = Math.abs(a.getY(k)) / 0.0089; a.setX(k, a.getX(k) * (0.9 + 0.14 * h)); a.setZ(k, a.getZ(k) * (0.78 + 0.12 * h)); } c.computeVertexNormals(); c.translate(0, y, z); os.push(c, boyau([[-r * 2.2, y + 0.001, z - 0.01], [0, y, z - 0.008], [r * 2.2, y + 0.001, z - 0.01]], (u) => 0.0022 + 0.0024 * Math.sin(Math.PI * u), 12, 8), boyau([[0, y, z - 0.01], [0, y - 0.006, z - 0.027]], 0.003, 6, 8)); const m = new THREE.CylinderGeometry(r * 0.68, r * 0.68, 0.0125, 16); m.scale(1, 1, 0.76); m.translate(0, y, z); rouge.push(m); });
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const fin = i < 7 ? 1 : 0.86 - (i - 7) * 0.12; os.push(boyau(Array.from({ length: 13 }, (_, k) => cote(i, (k / 12) * fin, s)), (u) => 0.0033 * (1 - 0.2 * u), 44, 8)); rouge.push(boyau(Array.from({ length: 9 }, (_, k) => cote(i, 0.08 + (k / 8) * fin * 0.72, s)), 0.0014, 30, 6)); }
  // Sternum, clavicules, omoplates
  const st = boyau([[0, 0.994, 0.045], [0, 0.965, 0.053], [0, 0.93, 0.056], [0, 0.89, 0.055], [0, 0.872, 0.052]], (u) => 0.0115 - 0.004 * u + 0.002 * Math.sin(u * 14), 40, 16); { const p = st.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.052 + (p.getZ(i) - 0.052) * 0.55); st.computeVertexNormals(); } os.push(st);
  { const g = boyau([[0, 0.988, 0.0475], [0, 0.93, 0.0545], [0, 0.88, 0.0535]], 0.0062, 30, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.053 + (p.getZ(i) - 0.053) * 0.55); rouge.push(g); }
  for (const s of [-1, 1]) {
    os.push(boyau([[s * 0.01, 0.996, 0.045], [s * 0.035, 1.004, 0.042], [s * 0.065, 1.008, 0.022], [s * 0.096, 1.012, 0.002]], (u) => 0.0042 + 0.001 * Math.cos(u * 6), 30, 10));
    const om = masse([s * 0.062, 0.962, -0.05], [0.026, 0.04, 0.0055], { bosse: 0.05, tourne: [0.1, s * 0.35, s * 0.18], creux: (x, y) => 1 - 0.45 * Math.max(0, -y) }); os.push(om);
    // Humérus, fémur : tête ronde et fût
    os.push(masse([s * 0.106, 1.004, -0.004], [0.0125, 0.0125, 0.0125], { bosse: 0.05 }), boyau([[s * 0.11, 0.998, -0.005], [s * 0.121, 0.93, -0.008], [s * 0.131, 0.85, -0.011], [s * 0.139, 0.795, -0.012]], (u) => 0.0072 + 0.0035 * (2 * u - 1) ** 4, 40, 14));
    rouge.push(masse([s * 0.107, 1.003, -0.004], [0.009, 0.0095, 0.009], { bosse: 0.05 }), boyau([[s * 0.11, 0.996, -0.005], [s * 0.115, 0.965, -0.006]], (u) => 0.0055 * (1 - u * 0.8), 16, 10));
    os.push(masse([s * 0.051, 0.652, -0.002], [0.014, 0.014, 0.014], { bosse: 0.04 }), boyau([[s * 0.051, 0.652, -0.002], [s * 0.066, 0.64, -0.002], [s * 0.071, 0.62, 0], [s * 0.069, 0.56, 0.002], [s * 0.068, 0.5, 0.003]], (u) => 0.0098 - 0.0018 * Math.sin(u * 3), 40, 14));
    rouge.push(masse([s * 0.051, 0.652, -0.002], [0.0104, 0.0104, 0.0104], { bosse: 0.04 }), boyau([[s * 0.053, 0.651, -0.002], [s * 0.066, 0.64, -0.002], [s * 0.071, 0.618, 0], [s * 0.07, 0.6, 0]], (u) => 0.0066 * (1 - 0.7 * u), 20, 10));
  }
  // Bassin : deux ailes et le pubis ; sacrum
  const aile = (() => { const g = nu(new THREE.SphereGeometry(1, 40, 26, 0, Math.PI * 1.05, 0.5, 1.25)); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const [x, y, z] = [a.getX(i), a.getY(i), a.getZ(i)]; a.setXYZ(i, x * 0.05 * (1 + 0.1 * Math.sin(y * 5)), y * 0.062, -z * 0.05); } g.rotateY(-1.9); g.rotateZ(-0.35); g.translate(0.036, 0.635, -0.016); g.computeVertexNormals(); return g; })();
  const miroir = (o) => { const m = o.clone(); for (const k of ['position', 'normal']) { const a = m.attributes[k]; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)); for (let i = 0; i < a.count; i += 3) { const [x, y, z] = [a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)]; a.setXYZ(i + 1, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, x, y, z); } } return m; };
  os.push(aile, miroir(aile), boyau([[-0.05, 0.62, 0.012], [-0.02, 0.604, 0.034], [0, 0.603, 0.036], [0.02, 0.604, 0.034], [0.05, 0.62, 0.012]], 0.0062, 30, 10), masse([0, 0.636, -0.05], [0.02, 0.028, 0.009], { bosse: 0.06, creux: (x, y) => 1 + 0.35 * y }));
  const crete = boyau([[0.03, 0.686, -0.052], [0.052, 0.694, -0.038], [0.07, 0.69, -0.012], [0.072, 0.676, 0.012]], (u) => 0.0034 + 0.0036 * Math.sin(Math.PI * u), 40, 12); rouge.push(crete, miroir(nu(crete)), masse([0, 0.636, -0.049], [0.013, 0.02, 0.0065], { bosse: 0.06 }));
  // Thymus : deux lobes bosselés, derrière le sternum
  const thymus = [masse([0.0085, 0.963, 0.036], [0.011, 0.028, 0.0075], { bosse: 0.42, f: 3.2, tourne: [0.1, 0, 0.1], seg: 60 }), masse([-0.0095, 0.959, 0.0365], [0.0115, 0.031, 0.0075], { bosse: 0.42, f: 3.4, tourne: [0.1, 0, -0.12], seg: 60 })];
  const rate = masse([0.0575, 0.853, -0.012], [0.0135, 0.031, 0.021], { bosse: 0.1, f: 2.2, tourne: [0.35, -0.3, -0.25], seg: 60, creux: (x, y) => 1 - 0.18 * Math.max(0, -x) * Math.exp(-y * y * 8) });
  const amygdales = deuxCotes((s) => [masse([s * 0.0135, 1.098, 0.03], [0.0062, 0.0098, 0.0068], { bosse: 0.36, f: 4, seg: 44 })]);
  const gorge = [boyau([[0, 1.112, 0.05], [0, 1.108, 0.028], [0, 1.09, 0.014], [0, 1.05, 0.011], [0, 1.0, 0.008], [0, 0.965, 0.004]], (u) => 0.0072 + Math.sin(u * 120) * 0.0005, 90, 14)];
  // Cœur et gros vaisseaux
  const coeur = masse([0.012, 0.915, 0.012], [0.021, 0.027, 0.02], { bosse: 0.12, tourne: [0.2, 0, 0.45] });
  const aorte = [boyau([[0.004, 0.932, 0.01], [0.003, 0.965, 0.006], [0.01, 0.978, -0.01], [0.008, 0.95, -0.026], [0.006, 0.85, -0.028], [0.005, 0.76, -0.026], [0.004, 0.712, -0.022]], (u) => 0.0062 - 0.0012 * u, 70, 14), ...deuxCotes((s) => [boyau([[0.004, 0.716, -0.022], [0.004 + s * 0.014, 0.69, -0.016], [s * 0.038, 0.655, 0.012], [s * 0.05, 0.62, 0.026], [s * 0.056, 0.5, 0.022]], (u) => 0.0042 - 0.001 * u, 40, 10), boyau([[0.004, 0.976, 0], [s * 0.014, 1.0, 0], [s * 0.021, 1.04, 0.006], [s * 0.024, 1.085, 0.012]], 0.0032, 30, 10), boyau([[0.004 + s * 0.004, 0.978, -0.004], [s * 0.04, 0.998, 0.004], [s * 0.085, 0.98, 0], [s * 0.118, 0.9, -0.004], [s * 0.134, 0.8, -0.004]], (u) => 0.0034 - 0.001 * u, 50, 10)])];
  const cave = [boyau([[-0.012, 0.98, 0.006], [-0.012, 0.93, 0.006], [-0.011, 0.88, -0.016], [-0.011, 0.8, -0.024], [-0.009, 0.712, -0.024]], (u) => 0.0068 - 0.0008 * u, 60, 14), ...deuxCotes((s) => [boyau([[-0.009, 0.716, -0.024], [-0.005 + s * 0.015, 0.69, -0.022], [s * 0.034, 0.655, 0.006], [s * 0.043, 0.62, 0.021], [s * 0.048, 0.5, 0.017]], (u) => 0.0046 - 0.001 * u, 40, 10), boyau([[-0.012, 0.978, 0.006], [s * 0.012, 0.992, 0.012], [s * 0.03, 1.01, 0.012], [s * 0.03, 1.085, 0.008]], 0.0036, 34, 10)])];
  // Vaisseaux de la lymphe
  const L = []; const v = (p, r = 0.0013) => L.push(boyau(p, (u) => r * (1 + 0.16 * Math.sin(u * p.length * 14)), p.length * 10, 7));
  for (const s of [-1, 1]) {
    v([[s * 0.024, 1.096, 0.034], [s * 0.035, 1.082, 0.018], [s * 0.034, 1.054, 0.014], [s * 0.031, 1.03, 0.014], [s * 0.03, 1.006, 0.018]], 0.0016); v([[s * 0.04, 1.092, 0.002], [s * 0.038, 1.068, 0.01], [s * 0.037, 1.04, 0.004], [s * 0.034, 1.008, 0.012]], 0.0014);
    v([[s * 0.05, 1.165, 0.01], [s * 0.05, 1.125, 0.006], [s * 0.04, 1.092, 0.002]]); v([[s * 0.034, 1.13, 0.062], [s * 0.034, 1.11, 0.05], [s * 0.024, 1.096, 0.034]]);
    v([[s * 0.084, 0.938, 0], [s * 0.09, 0.972, 0.012], [s * 0.076, 0.996, 0.016], [s * 0.06, 1.01, 0.018], [s * 0.045, 1.014, 0.02], [s * 0.03, 1.006, 0.018]], 0.0016);
    v([[s * 0.142, 0.79, 0.006], [s * 0.132, 0.85, 0.008], [s * 0.118, 0.91, 0.01], [s * 0.094, 0.942, 0.008]]); v([[s * 0.13, 0.79, 0.014], [s * 0.122, 0.86, 0.016], [s * 0.106, 0.92, 0.016], [s * 0.088, 0.953, 0.016]]); v([[s * 0.06, 0.8, 0.052], [s * 0.074, 0.86, 0.05], [s * 0.084, 0.91, 0.034], [s * 0.088, 0.953, 0.016]]); v([[s * 0.035, 0.87, 0.062], [s * 0.056, 0.9, 0.056], [s * 0.078, 0.93, 0.034], [s * 0.094, 0.942, 0.008]]);
    v([[s * 0.066, 0.5, 0.034], [s * 0.066, 0.58, 0.044], [s * 0.058, 0.658, 0.044], [s * 0.044, 0.69, 0.02], [s * 0.028, 0.705, -0.006], [s * 0.018, 0.73, -0.012], [s * 0.013, 0.79, -0.016], [s * 0.012, 0.85, -0.018], [s * 0.004, 0.872, -0.022]], 0.0016); v([[s * 0.05, 0.5, 0.04], [s * 0.05, 0.6, 0.048], [s * 0.046, 0.652, 0.048], [s * 0.05, 0.668, 0.044]]); v([[s * 0.082, 0.5, 0.02], [s * 0.078, 0.6, 0.036], [s * 0.064, 0.648, 0.04]]); v([[s * 0.03, 0.75, 0.062], [s * 0.046, 0.71, 0.056], [s * 0.05, 0.668, 0.044]]);
    v([[s * 0.02, 0.918, -0.01], [s * 0.014, 0.93, -0.012], [s * 0.016, 0.97, -0.008], [s * 0.03, 1.006, 0.018]]);
  }
  v([[0.0, 0.872, -0.022], [0.001, 0.92, -0.026], [0.006, 0.97, -0.02], [0.02, 1.004, 0.0], [0.03, 1.006, 0.018]], 0.0024);
  for (const [a, b] of [[[0.012, 0.8, 0.03], [0.004, 0.84, 0.0]], [[-0.016, 0.79, 0.034], [-0.004, 0.84, 0.0]], [[0.02, 0.77, 0.036], [0.012, 0.8, 0.03]], [[-0.008, 0.76, 0.038], [-0.016, 0.79, 0.034]], [[0.004, 0.742, 0.036], [0.02, 0.77, 0.036]]]) v([a, [(a[0] + b[0]) / 2 + 0.003, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 + 0.004], b]);
  const haricot = masse([0, 0, 0], [0.72, 1, 0.66], { bosse: 0.1, seg: 20, creux: (x, y) => 1 - 0.3 * Math.max(0, x) * Math.exp(-y * y * 5) });
  return (geos = { os: souder(os), rouge: souder(rouge), thymus: souder(thymus), rate, amygdales: souder(amygdales), gorge: gorge[0], coeur, aorte: souder(aorte), cave: souder(cave), lymphe: souder(L), haricot });
}
/** Voyages dans le corps : points datés [avancée, x, y, z]. */
export const TRAJETS_BLANCS = {
  B: [[0, 0.062, 0.689, -0.02], [0.2, 0.068, 0.688, -0.008], [0.4, 0.052, 0.69, -0.03], [0.45, 0.018, 0.692, -0.022], [0.5, -0.01, 0.76, -0.024], [0.55, -0.011, 0.86, -0.018], [0.59, 0.01, 0.91, 0.012], [0.63, 0.004, 0.97, 0.002], [0.68, 0.02, 1.03, 0.006], [0.72, 0.034, 1.054, 0.014], [1, 0.035, 1.058, 0.015]],
  T: [[0, 0.062, 0.689, -0.02], [0.18, 0.052, 0.69, -0.03], [0.21, 0.018, 0.692, -0.022], [0.25, -0.01, 0.76, -0.024], [0.29, -0.011, 0.86, -0.018], [0.32, 0.01, 0.91, 0.012], [0.36, 0.006, 0.948, 0.036], [0.42, 0.01, 0.972, 0.038], [0.48, -0.01, 0.976, 0.038], [0.55, -0.009, 0.948, 0.038], [0.62, 0.007, 0.95, 0.037], [0.67, 0.01, 0.915, 0.012], [0.71, 0.004, 0.975, 0], [0.75, 0.05, 0.99, 0.004], [0.8, 0.09, 0.97, 0.012], [1, 0.094, 0.944, 0.008]],
  phagocyte: [[0, -0.062, 0.689, -0.02], [0.18, -0.068, 0.688, -0.008], [0.35, -0.052, 0.69, -0.03], [0.4, -0.02, 0.692, -0.022], [0.46, -0.01, 0.76, -0.024], [0.52, -0.011, 0.86, -0.018], [0.56, 0.01, 0.91, 0.012], [0.6, 0.004, 0.975, 0], [0.64, -0.05, 0.99, 0.003], [0.69, -0.112, 0.92, -0.004], [0.74, -0.127, 0.86, 0.004], [1, -0.137, 0.832, 0.022]],
};
const chemins = {};
function chemin(v) { return (chemins[v] ??= new THREE.CatmullRomCurve3(TRAJETS_BLANCS[v].map(([, x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal')); }
export function surTrajet(v, u, cible) {
  const l = TRAJETS_BLANCS[v]; let i = 0; while (i < l.length - 2 && u > l[i + 1][0]) i++;
  const k = Math.min(1, Math.max(0, (u - l[i][0]) / (l[i + 1][0] - l[i][0]))); return chemin(v).getPoint((i + k) / (l.length - 1), cible);
}
const BILLE = new THREE.SphereGeometry(1, 18, 14);
/** Globule blanc lumineux et sa trace dans le corps. `avance` : fonction qui donne u, de 0 à 1. */
function Voyageur({ type, avance, couleur }) {
  const point = useRef(); const halo = useRef(); const trace = useRef(); const v = useMemo(() => new THREE.Vector3(), []); const o = useMemo(() => new THREE.Object3D(), []); const N = 90;
  useAnime((t) => {
    const u = avance(); surTrajet(type, u, v); point.current.position.copy(v); halo.current.position.copy(v); halo.current.scale.setScalar(0.0125 * (1 + 0.16 * Math.sin(t * 5)));
    for (let i = 0; i < N; i++) { const w = (i / N) * u; surTrajet(type, w, v); o.position.copy(v); o.scale.setScalar(u > 0.01 ? 0.0017 : 1e-5); o.updateMatrix(); trace.current.setMatrixAt(i, o.matrix); } trace.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <instancedMesh ref={trace} args={[BILLE, undefined, N]} frustumCulled={false} raycast={() => null} renderOrder={20}><meshBasicMaterial color={couleur} toneMapped={false} depthTest={false} transparent opacity={0.8} /></instancedMesh>
      <mesh ref={halo} geometry={BILLE} raycast={() => null} renderOrder={21}><meshBasicMaterial color={couleur} transparent opacity={0.35} depthTest={false} toneMapped={false} /></mesh>
      <mesh ref={point} geometry={BILLE} scale={0.0072} raycast={() => null} renderOrder={22}><meshBasicMaterial color="#ffffff" depthTest={false} transparent toneMapped={false} /></mesh>
    </group>
  );
}
function Ganglions({ mat, lieux = LIEUX }) {
  const g = GEOS(); const poser = (e) => { if (!e) return; const o = new THREE.Object3D(); lieux.forEach(([x, y, z, r], i) => { o.position.set(x, y, z); o.rotation.set(i * 0.7, x > 0 ? Math.PI : 0, (i % 5) * 0.4 - 0.8); o.scale.setScalar(r); o.updateMatrix(); e.setMatrixAt(i, o.matrix); }); e.instanceMatrix.needsUpdate = true; e.computeBoundingSphere(); };
  return <instancedMesh ref={poser} args={[g.haricot, mat, lieux.length]} castShadow frustumCulled={false} />;
}
const Nue = ({ children }) => children;
/**
 * Corps transparent coupé entre `bas` et le haut de la tête. `choisi` : organe éclairé ; `Partie` : enveloppe qui rend un organe
 * sélectionnable (id) ; `voyage` : { type, avance, couleur } ou null ; `plans` : plans de coupe dans le monde.
 */
export function CorpsDefenses({ choisi = '', Partie = Nue, voyage = null, plans = [], ...props }) {
  const g = GEOS(); const { gl } = useThree(); const { donnees } = useSculpture('homme-crane');
  useEffect(() => { gl.localClippingEnabled = true; }, [gl]);
  const m = useMemo(() => {
    const p = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.4, clippingPlanes: plans, ...o });
    const peau = materiauVerre({ teinte: '#a9cbe6', opacite: 0.12, bord: 0.78 }); peau.clippingPlanes = plans;
    return { peau, os: p('#efe6d2', { roughness: 0.7, clearcoat: 0.1, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }), crane: p('#efe6d2', { roughness: 0.7, clearcoat: 0.1, transparent: true, opacity: 0.3, depthWrite: false }), moelle: p('#d3202c', { emissive: '#a50f18', emissiveIntensity: 0.45 }), thymus: p('#efa79c'), rate: p('#7c2c48'), amygdales: p('#e4574e'), ganglions: p('#8ec46c'), lymphe: p('#a7d98a', { transparent: true, opacity: 0.85 }), gorge: p('#e8c9b8', { transparent: true, opacity: 0.5, depthWrite: false }), coeur: p('#b22a2a'), aorte: p('#d0281f', { transparent: true, opacity: 0.55 }), cave: p('#4a5fae', { transparent: true, opacity: 0.55 }) };
  }, [plans]);
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  const cib = useRef(choisi); cib.current = choisi; const base = useRef({});
  useAnime((t) => { for (const k of ['moelle', 'thymus', 'rate', 'amygdales', 'ganglions']) { base.current[k] ??= [m[k].emissive.clone(), m[k].emissiveIntensity]; const on = cib.current === k; if (on) { m[k].emissive.set('#ffd23c'); m[k].emissiveIntensity = 0.42 + 0.22 * Math.sin(t * 4); } else { m[k].emissive.copy(base.current[k][0]); m[k].emissiveIntensity = base.current[k][1]; } } });
  return (
    <group {...props}>
      <group rotation={[0, -Math.PI / 2, 0]}><Habitant qui="enfant" matiere={m.peau} pose="debout" detail="proche" fige />{donnees && <mesh geometry={donnees.geo} material={m.crane} raycast={() => null} renderOrder={2} />}</group>
      <mesh geometry={g.os} material={m.os} raycast={() => null} renderOrder={3} />
      <mesh geometry={g.gorge} material={m.gorge} raycast={() => null} /><mesh geometry={g.coeur} material={m.coeur} castShadow raycast={() => null} /><mesh geometry={g.aorte} material={m.aorte} raycast={() => null} /><mesh geometry={g.cave} material={m.cave} raycast={() => null} />
      <mesh geometry={g.lymphe} material={m.lymphe} raycast={() => null} />
      <Partie id="moelle"><mesh geometry={g.rouge} material={m.moelle} castShadow /></Partie>
      <Partie id="thymus"><mesh geometry={g.thymus} material={m.thymus} castShadow /></Partie>
      <Partie id="rate"><mesh geometry={g.rate} material={m.rate} castShadow /></Partie>
      <Partie id="amygdales"><mesh geometry={g.amygdales} material={m.amygdales} castShadow /></Partie>
      <Partie id="ganglions"><Ganglions mat={m.ganglions} /></Partie>
      {voyage && <Voyageur {...voyage} />}
    </group>
  );
}
