// Roussette paillée africaine sculptée (Eidolon helvum) à plat ventre, ailes ouvertes (corps ≈ 19 cm,
// envergure ≈ 74 cm) : tête de petit renard, grands yeux, oreilles courtes, collier couleur paille,
// épaules et poitrine musclées, bras, avant-bras, pouce griffu, quatre longs doigts, pattes
// arrière à cinq griffes. La membrane des ailes est tendue par le site entre ces mêmes doigts.
// Mètres, tête vers +x, y vers le haut. Os : corps, tête, aile gauche et droite.
import { cone, ellipsoide, tube } from './sdf.js';
import { lisse, perlin3 } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
/** Articulations de l'aile et de la patte du côté s : elles tendent aussi la membrane. */
export function articulations(s) {
  const p = (x, y, z) => [x, y, z * s];
  return {
    S: p(0.034, 0.036, 0.021),
    E: p(0.012, 0.041, 0.108),
    W: p(0.052, 0.043, 0.195),
    // Doigts 2 à 5 : métacarpe, première et deuxième phalange, bout.
    D2: [p(0.052, 0.043, 0.195), p(0.096, 0.041, 0.236), p(0.118, 0.039, 0.258), p(0.132, 0.037, 0.272)],
    D3: [p(0.052, 0.043, 0.195), p(0.078, 0.043, 0.268), p(0.092, 0.039, 0.32), p(0.084, 0.031, 0.37)],
    D4: [p(0.052, 0.043, 0.195), p(0.03, 0.043, 0.262), p(0.004, 0.037, 0.308), p(-0.024, 0.028, 0.338)],
    D5: [p(0.052, 0.043, 0.195), p(0.012, 0.042, 0.223), p(-0.03, 0.034, 0.232), p(-0.066, 0.025, 0.226)],
    H: p(-0.046, 0.026, 0.0135),
    K: p(-0.05, 0.031, 0.043),
    A: p(-0.083, 0.024, 0.05),
  };
}
export const OS_ROUSSETTE = { corps: [0, 0.03, 0], tete: [0.066, 0.036, 0], aileG: [0.034, 0.036, 0.021], aileD: [0.034, 0.036, -0.021] };

function aile(s, c) {
  const a = articulations(s);
  const o = (e) => ({ os: `aile${c}`, matiere: 'peau', ...e });
  const milieu = (p, q, u) => p.map((v, i) => v + (q[i] - v) * u);
  const f = [
    // Bras et avant-bras : muscles fuselés, coude, poignet.
    tube([a.S, milieu(a.S, a.E, 0.35), a.E], [0.0094, 0.0072, 0.0039], o({ k: 0.006, matiere: 'poil' })),
    tube([a.E, milieu(a.E, a.W, 0.22), milieu(a.E, a.W, 0.6), a.W], [0.0041, 0.0054, 0.0032, 0.0024], o({ k: 0.003 })),
    ellipsoide(a.E, [0.0046, 0.0044, 0.0046], o({ k: 0.0025 })),
    ellipsoide(a.W, [0.0043, 0.0034, 0.0041], o({ k: 0.002 })),
    // Pouce libre et sa griffe crochue.
    tube([a.W, [0.067, 0.0465, 0.197 * s], [0.0775, 0.0455, 0.1925 * s]], [0.0021, 0.0016, 0.0013], o({ k: 0.0012 })),
    tube([[0.0775, 0.0455, 0.1925 * s], [0.082, 0.0447, 0.1905 * s], [0.0842, 0.0418, 0.1898 * s]], [0.0013, 0.001, 0.0004], o({ matiere: 'griffe', k: 0.0004 })),
  ];
  for (const d of [a.D2, a.D3, a.D4, a.D5]) {
    f.push(tube(d, [0.0019, 0.0014, 0.0011, 0.0007], o({ k: 0.0012 })));
    for (const q of [1, 2]) f.push(ellipsoide(d[q], [0.0019 - q * 0.0002, 0.0017 - q * 0.0002, 0.0019 - q * 0.0002], o({ k: 0.0008 })));
  }
  return f;
}
function patte(s) {
  const { H, K, A } = articulations(s);
  const o = (e) => ({ os: 'corps', matiere: 'peau', ...e });
  const f = [tube([H, K], [0.0078, 0.0044], o({ matiere: 'poil', k: 0.005 })), tube([K, A], [0.0038, 0.0024], o({ k: 0.0025 })), cone(A, [A[0] - 0.012, 0.0225, A[2] + 0.001 * s], 0.0028, 0.0024, o({ k: 0.0016 }))];
  for (let i = 0; i < 5; i++) {
    const e = (i - 2) * 0.24 * s;
    const b = [A[0] - 0.012, 0.0225, A[2] + (0.001 + (i - 2) * 0.0009) * s];
    const m = [b[0] - 0.0098 * Math.cos(e), 0.0222, b[2] + 0.0098 * Math.sin(e)];
    f.push(cone(b, m, 0.0012, 0.0009, o({ k: 0.0006 })));
    f.push(tube([m, [m[0] - 0.0038 * Math.cos(e), 0.0216, m[2] + 0.0038 * Math.sin(e)], [m[0] - 0.0052 * Math.cos(e), 0.0188, m[2] + 0.0052 * Math.sin(e)]], [0.0009, 0.0007, 0.0003], o({ matiere: 'griffe', k: 0.0003 })));
  }
  return f;
}
function tete() {
  const t = (e) => ({ os: 'tete', matiere: 'poil', ...e });
  const nu = (e) => t({ matiere: 'nu', ...e });
  return [
    // Crâne, joues, front ; museau long de renard, truffe à deux narines, mâchoire, fente.
    ellipsoide([0.083, 0.0402, 0], [0.0172, 0.0128, 0.0135], t({ k: 0.008 })),
    ellipsoide([0.0935, 0.0372, 0], [0.0125, 0.0098, 0.0112], t({ k: 0.006 })),
    cone([0.096, 0.0378, 0], [0.1185, 0.0338, 0], 0.0082, 0.0046, t({ k: 0.006 })),
    cone([0.09, 0.0325, 0], [0.114, 0.0296, 0], 0.0062, 0.0034, t({ k: 0.003 })),
    COTES.map(([s]) => ellipsoide([0.1222, 0.0353, 0.0021 * s], [0.0026, 0.0025, 0.0021], nu({ k: 0.0012 }))),
    COTES.map(([s]) => ellipsoide([0.1243, 0.0353, 0.0024 * s], [0.0011, 0.0009, 0.0008], nu({ op: '-', k: 0.0004 }))),
    ellipsoide([0.1105, 0.0312, 0], [0.0135, 0.0005, 0.0085], nu({ rot: [0, 0, -0.14], op: '-', k: 0.0006 })),
    COTES.map(([s]) => ellipsoide([0.0985, 0.0425, 0.0092 * s], [0.0052, 0.0048, 0.0022], nu({ k: 0.0016 }))),
    // Oreilles : cornets minces, dressés sur les côtés.
    COTES.map(([s]) => cone([0.0745, 0.0475, 0.0105 * s], [0.0725, 0.063, 0.0165 * s], 0.0062, 0.0032, nu({ aplat: [[1, 0, -0.25 * s], 0.42], matiere: 'oreille', k: 0.0022 }))),
    COTES.map(([s]) => cone([0.0785, 0.0505, 0.0122 * s], [0.0765, 0.0628, 0.0166 * s], 0.0042, 0.0018, nu({ aplat: [[1, 0, -0.25 * s], 0.5], matiere: 'oreille', op: '-', k: 0.0012 }))),
  ];
}
function formes() {
  const c = (e) => ({ os: 'corps', matiere: 'poil', ...e });
  return [
    ellipsoide([0.028, 0.0305, 0], [0.036, 0.0192, 0.0255], c({ k: 0.012 })),
    ellipsoide([-0.018, 0.028, 0], [0.042, 0.0162, 0.0205], c({ k: 0.016 })),
    ellipsoide([-0.052, 0.0245, 0], [0.021, 0.0108, 0.0135], c({ k: 0.012 })),
    COTES.map(([s]) => ellipsoide([0.037, 0.035, 0.0185 * s], [0.017, 0.0122, 0.0135], c({ k: 0.008 }))),
    // Collier de poils épais autour du cou.
    cone([0.048, 0.0335, 0], [0.074, 0.0382, 0], 0.0188, 0.0142, c({ k: 0.01 })),
    tete(),
    COTES.map(([s, n]) => aile(s, n)),
    COTES.map(([s]) => patte(s)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const TEINTES = { dos: hex('#6b5138'), ventre: hex('#a88353'), paille: hex('#d6a955'), tete: hex('#5d4330'), museau: hex('#3a2a20'), peau: hex('#33251d'), oreille: hex('#3f2e24'), griffe: hex('#1d1612') };
const T = TEINTES;
function couleur([x, y, z], mat) {
  const m = 0.004 * perlin3(x * 320, y * 320, z * 320);
  let c = mix(T.ventre, T.dos, lisse(0.022, 0.034, y));
  const collier = lisse(0.026, 0.042, x + m) * lisse(0.083, 0.071, x + m - Math.abs(z) * 0.2);
  c = mix(c, T.paille, collier * 0.95);
  c = mix(c, T.tete, lisse(0.072, 0.083, x + m));
  c = mix(c, T.museau, lisse(0.1, 0.116, x) * 0.8);
  // Mèches de poils, plus claires au bout.
  const g = Math.sin(x * 1500 + 3 * perlin3(x * 200, y * 200, z * 260)) * perlin3(x * 500, y * 500, z * 1100);
  c = c.map((v) => v * (1 + 0.28 * g));
  if (mat.nu) c = mix(c, T.museau, mat.nu);
  if (mat.peau) c = mix(c, T.peau, mat.peau);
  if (mat.oreille) c = mix(c, T.oreille, mat.oreille);
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  return c;
}
const ROUSSETTE = {
  nom: 'roussette',
  pas: 0.62,
  triangles: 34000,
  erreur: 0.0006,
  os: Object.keys(OS_ROUSSETTE),
  matieres: ['poil', 'nu', 'peau', 'oreille', 'griffe'],
  occlusion: { pas: 0.002, n: 5, force: 1.2, etalon: true },
  influences: { douceur: 0.004 },
  formes,
  couleur,
};
export default ROUSSETTE;
export { formes };
