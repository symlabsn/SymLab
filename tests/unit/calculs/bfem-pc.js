// Recalcul des sujets blancs de sciences physiques du BFEM (n° 2 à 5).
import { options } from './outils.js';

const Vm = 24;
export const calculs = {
  'bfem-pc-dosage-acide-soude': { 4: () => (0.1 * 15) / 20, 5: () => ((0.1 * 15) / 20) * (1 + 35.5) },
  'bfem-pc-pompe-puits': (() => {
    const W = 500 * 10 * 12;
    return { 1: () => 500 * 10, 2: () => W, 3: () => W / 150, 4: () => (W / 150 / 500) * 100, 6: () => (500 / 1000) * 3 * 30 * 82 };
  })(),
  'bfem-pc-metaux-gouttiere': { 3: () => 6.5 / 65, 4: () => (6.5 / 65) * Vm, 6: () => 16.8 + (16.8 / 56) * (2 / 3) * 32 },
  'bfem-pc-caracteristique-ohm': { 3: () => 2 / 0.05, 4: () => (5 / (6 / 0.15)) * 1000, 5: () => 12 / (40 + 60), 6: () => 1 / (1 / 40 + 1 / 60) },
  'bfem-pc-biogaz-methane': { 2: () => 12 + 4, 4: () => 1200 / Vm, 5: () => (1200 / Vm) * (12 + 32), 6: () => (2 * 1200) / (1 / 5) },
  'bfem-pc-charrette-forces': { 1: () => 40 * 10, 3: () => 150 * 400, 4: () => (150 * 400) / (5 * 60) },
  'bfem-pc-sels-rehydratation': {
    2: () => 6 * 12 + 12 + 6 * 16, 3: () => 13.5 / 180, 4: () => 2.6 / (23 + 35.5), 5: () => (13.5 + 2.6 + 4.4) / 0.5, 6: () => (0.015 * 200) / 0.075,
  },
  'bfem-pc-loupe-couleurs': { A1: () => 1 / 0.1, A3: () => { const p = 1 / (1 / 10 - 1 / 6); return Math.abs(p) / 6; } },
};

export const identites = {
  'bfem-pc-dosage-acide-soude': { 6: () => 0.1 * 20 > 0.075 * 20 && Math.abs(0.1 * 0.02 - 0.075 * 0.02 - 0.0005) < 1e-12 },
  'bfem-pc-loupe-couleurs': { A4: () => 1 / (1 / 10 - 1 / 6) < 0 }, // image du même côté que l'objet : virtuelle
};

export const choix = {
  'bfem-pc-qcm-1': { 1: () => options(10 / 0.5, [5, 20, 50]), 5: () => options(100 / 5, [20, 5, 50]), 8: () => options(12 / 0.5, [6, 12.5, 24]) },
  'bfem-pc-qcm-2': {
    1: () => options(0.2 / 0.4, [0.08, 0.5, 2]), 6: () => options(20 * 5, [100, 4, 25]), 7: () => options((400 / 500) * 100, [125, 80, 20]), 8: () => options(0.5 * 120, [1, 60, 0.25]),
  },
  'bfem-pc-qcm-3': {
    4: () => [[2, 6], [2, 2], [2, 4]].map(([c, h]) => c === 2 && h === 4), 6: () => options(0.25 * 10, [25, 2.5, 2500]), 7: () => options(10 + 15, [6, 150, 25]), 8: () => options(0.06 * 3, [0.18, 20, 180]),
  },
  'bfem-pc-qcm-4': { 4: () => options(2 * 5 + 2, [10, 12, 8]), 6: () => options(3000 / 10, [300, 30000, 3010]), 8: () => options(1 / (1 / 20 + 1 / 20), [40, 10, 20]) },
};
