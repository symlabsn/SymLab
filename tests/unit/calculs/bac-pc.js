// Recalcul des sujets blancs de sciences physiques du BAC (n° 3 à 5).
import { bisect, deg, pres, rad } from './outils.js';

const { sqrt, log, log10, log2, exp, sin, cos, atan, hypot, PI, abs } = Math;
const [h, c, e, me, mp, NA, g] = [6.63e-34, 3e8, 1.6e-19, 9.11e-31, 1.67e-27, 6.02e23, 9.8];
const masse = (C, H, N = 0, O = 0) => 12 * C + H + 14 * N + 16 * O;

const caisse = (() => {
  const [m, d, v, f, a] = [50, 1.5, 1.2, 100, rad(20)];
  const acc = v ** 2 / (2 * d); const arret = v ** 2 / (2 * (g * sin(a) + f / m));
  return { 1: () => acc, 3: () => m * acc + f + m * g * sin(a), 4: () => 100 * arret, 5: () => sqrt(2 * (g * sin(a) - f / m) * (d + arret)) };
})();

const [R, L, C, U] = [100, 0.5, 2e-6, 5];
const Z = (f) => hypot(R, 2 * PI * f * L - 1 / (2 * PI * f * C));
const f0 = 1 / (2 * PI * sqrt(L * C));

const cesium = (() => {
  const E = (h * c) / 450e-9; const Ec = E - 1.9 * e;
  return { 1: () => ((h * c) / (1.9 * e)) * 1e9, 2: () => E / e, 3: () => Ec / e, 4: () => sqrt((2 * Ec) / me) / 1000, 5: () => (100 * (7.2e-6 / e)) / (2e-3 / E) };
})();

const lactique = (pH, conc) => { const x = 10 ** -pH - 10 ** (pH - 14); return { alpha: (100 * x) / conc, pKa: pH - log10(x / (conc - x)) }; };

const cyclotron = (() => {
  const v = (e * 1 * 0.5) / mp; const Ec = 0.5 * mp * v * v;
  return { 2: () => e / (2 * PI * mp) / 1e6, 3: () => Ec / e / 1e6, 4: () => (e * 40e3) / e / 1000, 5: () => Ec / (2 * e * 40e3) };
})();

const LAMBDA = log(2) / (8 * 86400);
const longueur = (eV) => ((h * c) / (eV * e)) * 1e9;

export const calculs = {
  'bac-pc-alcool-inconnu': {
    1: () => { for (let n = 1; n < 20; n += 1) if (abs((12 * n) / masse(n, 2 * n + 2, 0, 1) - 0.649) < 5e-4) return n; return NaN; },
    5: () => (((3.7 / masse(4, 10, 0, 1)) * 2) / 5 / 0.2) * 1000,
  },
  'bac-pc-dosage-detartrant': { 3: () => (0.05 * 16) / 20, 5: () => ((0.05 * 16) / 20) * 100 * 36.5 },
  'bac-pc-plan-incline-caisse': caisse,
  'bac-pc-resonance-rlc': {
    1: () => f0, 2: () => Z(200), 4: () => U / R / (C * 2 * PI * f0),
    5: () => { const demi = (f) => U / Z(f) - U / R / sqrt(2); return f0 / (bisect(demi, f0, 400) - bisect(demi, 20, f0)); },
  },
  'bac-pc-cellule-photoelectrique': cesium,
  'bac-pc-savon-arachide': { 3: () => (0.8 * 3 * (4420 / masse(57, 104, 0, 6)) * (masse(18, 33, 0, 2) + 23)) / 1000, 4: () => 3 * (4420 / masse(57, 104, 0, 6)) * 40 },
  'bac-pc-acide-lactique': { 3: () => lactique(2.97, 1e-2).pKa, 4: () => lactique(2.97, 1e-2).alpha, 5: () => lactique(3.52, 1e-3).alpha },
  'bac-pc-cyclotron-protons': cyclotron,
  'bac-pc-bobine-rl': { 3: () => 12 / 0.2 - 50, 4: () => 5e-3 * (12 / 0.2), 5: () => 1000 * 0.5 * 0.3 * 0.2 ** 2 },
  'bac-pc-fentes-young': { 3: () => ((0.4e-3 * (31.6e-3 / 10)) / 2) * 1e9, 5: () => ((532e-9 * 2) / 0.4e-3) * 1000 },
  'bac-pc-amine-composition': { 1: () => 14 / 0.192, 5: () => (7.3 / masse(4, 11, 1) / 2) * masse(6, 13, 1, 1) },
  'bac-pc-vinaigre-tampon': { 2: () => (10 * 0.1 * 20.4) / 20, 3: () => ((10 * 0.1 * 20.4) / 20) * 0.1 * masse(2, 4, 0, 2), 5: () => { const r = 10 ** (5.1 - 4.8); return (100 * r) / (1 + r); } },
  'bac-pc-barreau-laplace': { 2: () => 0.5 * 4 * 0.1, 3: () => 0.2 / 0.05, 4: () => deg(atan(0.2 / (0.05 * g))), 5: () => 0.5 / (4e-7 * PI * 1000), 6: () => 0.5 * 0.1 * 2 },
  'bac-pc-atome-hydrogene': { 1: () => 0 - -13.6 / 1 ** 2, 2: () => longueur(13.6 * (1 / 4 - 1 / 9)), 3: () => longueur(13.6 / 4), 6: () => 15 - 13.6 },
  'bac-pc-iode-131': { 2: () => LAMBDA, 3: () => (1e9 / LAMBDA / NA) * 131 * 1e6, 4: () => 8 * log2(100) },
};

/** pH d'un acide faible de concentration `conc` (résolution du bilan de charge). */
const pHacide = (pKa, conc) => bisect((pH) => 10 ** -pH - 10 ** (pH - 14) - conc / (1 + 10 ** (pKa - pH)), 0, 14);

export const identites = {
  'bac-pc-alcool-inconnu': {
    // Équation-bilan : C, H, O et charges se conservent.
    5: () => 5 * 10 + 6 * 3 === 5 * 8 + 14 * 2 && 5 + 2 * 4 + 6 === 5 + 14 && -2 + 6 === 2 * 2,
  },
  'bac-pc-dosage-detartrant': {
    2: () => [[0, 1.4], [4, 1.6], [8, 1.8], [12, 2.2], [14, 2.5], [15, 2.8]].every(([v, pH]) => abs(-log10((0.8 - 0.05 * v) / (20 + v)) - pH) <= 0.0501)
      && [[17, 11.1], [18, 11.4], [20, 11.7], [24, 12]].every(([v, pH]) => abs(14 + log10((0.05 * v - 0.8) / (20 + v)) - pH) <= 0.0501),
    4: () => abs(-log10(0.04) - 1.4) < 0.05,
  },
  'bac-pc-resonance-rlc': {
    2: () => abs((1000 * U) / Z(200) - 20) < 0.2,
    3: () => abs(deg(atan((400 * PI * L - 1 / (400 * PI * C)) / R)) - 66.5) < 0.1 && abs(rad(66.5) - 1.16) < 0.005,
    5: () => abs(U / Z(144) - U / R / sqrt(2)) < 5e-4 && abs(U / Z(176) - U / R / sqrt(2)) < 5e-4,
  },
  // Le pH donné est bien celui d'un acide de pKa 3,9, avant et après dilution.
  'bac-pc-acide-lactique': { 1: () => abs(pHacide(3.89, 1e-2) - 2.97) < 0.01, 5: () => abs(pHacide(3.89, 1e-3) - 3.52) < 0.01, 2: () => abs(1e-2 - 10 ** -2.97 - 8.93e-3) < 1e-5 },
  'bac-pc-cyclotron-protons': { 3: () => abs((e * 0.5) / mp - 4.8e7) < 2e5 },
  'bac-pc-bobine-rl': { 2: () => [0, 2e-3, 9e-3].every((t) => pres(((0.3 * 0.2) / 5e-3) * exp(-t / 5e-3) + 60 * 0.2 * (1 - exp(-t / 5e-3)), 12)) },
  'bac-pc-fentes-young': { 4: () => pres(7.9 / 3.16, 2.5) && cos((PI * 7.9) / 3.16) ** 2 < 1e-9 },
  'bac-pc-amine-composition': { 1: () => masse(4, 11, 1) === 73 && abs(14 / 73 - 0.192) < 5e-4 },
  'bac-pc-vinaigre-tampon': { 1: () => abs(14 + log10(sqrt((1e-14 / 10 ** -4.8) * ((0.102 * 20) / 40.4))) - 8.75) < 0.03 },
  'bac-pc-atome-hydrogene': { 4: () => pres(-13.6 + 12.75, -13.6 / 16), 5: () => [1, 2, 3, 4, 5].every((n) => abs(-2.6 + 13.6 / n ** 2) > 0.5) },
};
