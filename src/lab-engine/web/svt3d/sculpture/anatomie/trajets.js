// Trajet des aliments dans le tube digestif des animaux de l'atelier « régimes alimentaires »
// (SVT 5e, L3) : points placés dans le repère de chaque animal sculpté (mètres), avec l'organe
// traversé. Sert à sculpter les organes, à faire avancer la bouchée et à placer les légendes.
import { T as TV } from '../vache.js';
import { T as TL } from '../lion.js';

const o = (organe, ...points) => points.map((p) => ({ p, organe }));

/** Intestin replié : `n` anses en zigzag dans un rectangle (x0..x1, y0..y1), épaisseur z ± e. */
export function anses(x0, x1, y0, y1, z, e, n) {
  const l = [];
  for (let i = 0; i < n; i++) {
    const y = y0 + ((y1 - y0) * i) / Math.max(1, n - 1);
    for (let k = 0; k <= 4; k++) {
      const f = i % 2 ? 1 - k / 4 : k / 4;
      l.push([x0 + (x1 - x0) * f, y + (k % 2 ? 0.25 : -0.25) * ((y1 - y0) / n), z + e * Math.sin(k * 1.7 + i * 2.1)]);
    }
  }
  return l;
}
/** Côlon enroulé en disque (ruminants) : spirale qui se resserre. */
export const spirale = (c, R0, R1, tours, z = 0) => Array.from({ length: Math.round(tours * 9) + 1 }, (_, i) => {
  const t = i / Math.round(tours * 9);
  const a = t * tours * Math.PI * 2;
  const R = R0 + (R1 - R0) * t;
  return [c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R, c[2] + z * t];
});

export const VACHE = {
  oesophage: [TV(0.1, -0.1), [0.86, 1.2, 0.01], [0.74, 1.1, 0.01], [0.58, 1.03, 0.01], [0.38, 1.02, 0.01], [0.2, 1.0, 0.02], [0.13, 0.95, 0.03]],
  grele: [[-0.16, 0.9, -0.17], ...anses(-0.1, -0.44, 0.88, 0.68, -0.145, 0.03, 6)],
  gros: [[-0.47, 0.7, -0.1], [-0.5, 0.82, -0.1], [-0.42, 0.95, -0.1], ...spirale([-0.27, 0.93, -0.085], 0.13, 0.04, 1.6, -0.03), [-0.24, 1.04, -0.05], [-0.45, 1.06, -0.03], [-0.64, 1.06, 0], [-0.72, 1.06, 0]],
};
VACHE.trajet = [
  ...o('bouche', TV(0.4, -0.1), TV(0.24, -0.1)),
  ...o('oesophage', ...VACHE.oesophage),
  ...o('panse', [0.02, 1.0, 0.07], [-0.2, 1.02, 0.08], [-0.36, 0.95, 0.08], [-0.3, 0.8, 0.08], [-0.08, 0.77, 0.07]),
  ...o('bonnet', [0.12, 0.78, 0.03], [0.2, 0.83, 0.02]),
  ...o('remontee', [0.17, 0.95, 0.03], ...[...VACHE.oesophage].reverse().slice(1)),
  ...o('rumination', TV(0.2, -0.1), TV(0.24, -0.1)),
  ...o('descente', ...VACHE.oesophage),
  ...o('bonnet2', [0.17, 0.86, -0.02]),
  ...o('feuillet', [0.13, 0.88, -0.12]),
  ...o('caillette', [0.15, 0.75, -0.08], [0.0, 0.7, -0.12], [-0.13, 0.76, -0.15]),
  ...o('grele', ...VACHE.grele),
  ...o('gros', ...VACHE.gros),
];

export const LION = {
  oesophage: [TL(0.1, -0.09), [0.72, 1.0, 0], [0.55, 0.88, 0], [0.38, 0.86, 0], [0.18, 0.85, 0.01], [0.05, 0.83, 0.03]],
  estomac: [[0.04, 0.82, 0.05], [-0.02, 0.76, 0.06], [0.0, 0.69, 0.04], [0.06, 0.67, -0.02], [0.05, 0.71, -0.07]],
  grele: [[0.03, 0.74, -0.08], [-0.05, 0.78, -0.08], ...anses(-0.1, -0.34, 0.76, 0.67, 0.0, 0.05, 4)],
  gros: [[-0.33, 0.7, -0.05], [-0.26, 0.8, -0.06], [-0.18, 0.86, -0.02], [-0.3, 0.875, 0.01], [-0.48, 0.87, 0], [-0.62, 0.87, 0]],
};
LION.trajet = [
  ...o('bouche', TL(0.32, -0.09), TL(0.2, -0.09)),
  ...o('oesophage', ...LION.oesophage),
  ...o('estomac', ...LION.estomac),
  ...o('grele', ...LION.grele),
  ...o('gros', ...LION.gros),
];

export const EPERVIER = {
  oesophage: [[0.044, 0.2165, 0], [0.028, 0.208, 0.001], [0.024, 0.19, 0.002], [0.028, 0.176, 0.002]],
  jabot: [0.0305, 0.166, 0.002],
  suite: [[0.029, 0.158, 0.002], [0.02, 0.142, 0], [0.014, 0.126, 0]],
  estomac: [0.011, 0.112, 0.002],
  gesier: [0.008, 0.093, 0.004],
  grele: [[0.007, 0.082, 0.0], ...anses(0.016, -0.006, 0.078, 0.062, 0, 0.007, 5)],
  gros: [[-0.004, 0.06, 0], [-0.008, 0.052, 0], [-0.012, 0.042, 0], [-0.0145, 0.036, 0]],
};
EPERVIER.trajet = [
  ...o('bouche', [0.056, 0.217, 0], [0.048, 0.2172, 0]),
  ...o('oesophage', ...EPERVIER.oesophage),
  ...o('jabot', EPERVIER.jabot),
  ...o('oesophage2', ...EPERVIER.suite),
  ...o('estomac', EPERVIER.estomac),
  ...o('gesier', EPERVIER.gesier),
  ...o('grele', ...EPERVIER.grele),
  ...o('gros', ...EPERVIER.gros),
];

export const CRIQUET = {
  oesophage: [[0.0288, 0.0052, 0], [0.0268, 0.0072, 0], [0.0248, 0.0098, 0], [0.0222, 0.0104, 0]],
  jabot: [[0.0222, 0.0104, 0], [0.018, 0.0103, 0], [0.0135, 0.01, 0], [0.0105, 0.0098, 0]],
  gesier: [[0.0105, 0.0098, 0], [0.0085, 0.0098, 0]],
  moyen: [[0.0085, 0.0098, 0], [0.004, 0.0096, 0], [-0.001, 0.0094, 0], [-0.0055, 0.0092, 0]],
  gros: [[-0.0055, 0.0092, 0], [-0.0095, 0.0088, 0.0008], [-0.0125, 0.0092, -0.0007], [-0.016, 0.0086, 0.0004], [-0.0195, 0.0082, 0], [-0.0245, 0.0073, 0]],
};
CRIQUET.trajet = [
  ...o('bouche', [0.0291, 0.0035, 0], [0.0288, 0.0052, 0]),
  ...o('oesophage', ...CRIQUET.oesophage),
  ...o('jabot', ...CRIQUET.jabot),
  ...o('gesier', ...CRIQUET.gesier),
  ...o('grele', ...CRIQUET.moyen),
  ...o('gros', ...CRIQUET.gros),
];

/** Poule : points relevés sur ses organes sculptés (poule-organes.js). */
export const POULE = {
  trajet: [
    ...o('bouche', [0.184, 0.362, 0], [0.168, 0.3625, 0]),
    ...o('oesophage', [0.148, 0.362, 0], [0.125, 0.352, 0], [0.112, 0.325, 0], [0.104, 0.3, 0], [0.097, 0.27, 0.004]),
    ...o('jabot', [0.0885, 0.2385, 0.0075]),
    ...o('oesophage2', [0.065, 0.2315, 0.004], [0.04, 0.236, 0.003], [0.02, 0.2345, 0.004]),
    ...o('estomac', [0.0, 0.225, 0.012]),
    ...o('gesier', [-0.026, 0.2005, 0.029]),
    ...o('grele', [-0.042, 0.182, 0.0275], [-0.062, 0.1855, 0.0225], [-0.04, 0.2, -0.015], [-0.06, 0.205, -0.02], [-0.03, 0.21, -0.02], [-0.055, 0.22, -0.012]),
    ...o('gros', [-0.077, 0.236, 0.004], [-0.09, 0.246, 0.002], [-0.1, 0.25, 0]),
  ],
};
/** Homme : mêmes points que la maquette transparente du corps (svt3d/corps.jsx). */
export const HOMME = {
  trajet: [
    ...o('bouche', [0.07, 1.118, 0], [0.045, 1.112, 0]),
    ...o('oesophage', [0.002, 1.088, 0], [-0.006, 1.02, 0], [-0.012, 0.95, 0], [0.005, 0.88, -0.012]),
    ...o('estomac', [0.025, 0.855, -0.04], [0.035, 0.825, -0.035]),
    ...o('grele', [0.012, 0.79, -0.02], [0.03, 0.785, -0.045], ...Array.from({ length: 5 }, (_, j) => Array.from({ length: 7 }, (_, i) => [0.024 + 0.014 * Math.cos((i - 3) * 1.7 + j), 0.772 - j * 0.0165 + 0.006 * Math.sin((i - 3) * 2.1), (j % 2 ? -1 : 1) * (i - 3) * 0.0165])).flat()),
    ...o('gros', [0.01, 0.69, 0.055], [0.012, 0.73, 0.068], [0.012, 0.79, 0.064], [0.03, 0.805, 0.03], [0.034, 0.798, -0.02], [0.012, 0.805, -0.064], [0.01, 0.74, -0.068], [0.004, 0.69, -0.045], [-0.012, 0.665, -0.005], [-0.014, 0.63, 0]),
  ],
};
export const TRAJETS = { vache: VACHE, lion: LION, homme: HOMME, poule: POULE, epervier: EPERVIER, criquet: CRIQUET };
