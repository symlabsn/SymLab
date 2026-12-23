// Crâne du lion (vraie grandeur, mètres), posé dans la tête du lion sculpté (../lion.js) : six
// petites incisives en haut comme en bas, quatre crocs de 5 à 6 cm, prémolaires pointues et
// carnassières tranchantes qui se croisent comme des ciseaux. La mâchoire pivote de haut en bas.
import { cone, ellipsoide } from '../sdf.js';
import { COTES, ROT_TETE, T } from '../lion.js';
import { Z, conduit, hex, teinter } from './outils.js';
import { teinteOs } from './vache-crane.js';

const e = (u, v, z, r, m = {}) => ellipsoide(T(u, v, z), r, { rot: [0, 0, ROT_TETE], k: 0.018, ...m });

function crane() {
  return [
    // Boîte crânienne étroite, crête sagittale, front, museau court et large.
    e(0.075, -0.005, 0, [0.075, 0.042, 0.043]),
    cone(T(-0.008, 0.026), T(0.1, 0.036), 0.013, 0.009, { aplat: [Z, 0.55], k: 0.03 }),
    cone(T(0.012, 0.006, -0.03), T(0.012, 0.006, 0.03), 0.014, 0.014, { k: 0.025 }),
    e(0.165, 0.008, 0, [0.055, 0.032, 0.05], { k: 0.025 }),
    cone(T(0.19, 0.0), T(0.31, -0.022), 0.042, 0.03, { aplat: [Z, 1.0], k: 0.025 }),
    cone(T(0.2, -0.038), T(0.315, -0.045), 0.034, 0.028, { aplat: [Z, 1.15], k: 0.02 }),
    COTES.map(([s]) => [
      // Arcades très écartées (place des muscles qui ferment la mâchoire).
      conduit([T(0.245, -0.045, 0.045 * s), T(0.2, -0.048, 0.077 * s), T(0.14, -0.045, 0.094 * s), T(0.09, -0.055, 0.082 * s), T(0.075, -0.06, 0.055 * s)], (t) => 0.0125 - 0.006 * Math.abs(t - 0.4), { aplat: [Z, 0.75], k: 0.012 }),
      conduit([T(0.215, 0.012, 0.045 * s), T(0.18, 0.022, 0.062 * s), T(0.165, 0.004, 0.072 * s)], (t) => 0.0098 - 0.006 * t, { k: 0.014 }),
      cone(T(0.178, -0.042, 0.082 * s), T(0.17, -0.014, 0.076 * s), 0.0085, 0.0035, { k: 0.016 }),
      e(0.198, -0.012, 0.062 * s, [0.026, 0.024, 0.026], { op: '-', k: 0.006 }),
      e(0.125, -0.02, 0.066 * s, [0.034, 0.03, 0.021], { op: '-', k: 0.014 }),
      // Logement renflé du croc.
      cone(T(0.3, -0.018, 0.031 * s), T(0.318, -0.052, 0.032 * s), 0.014, 0.0135, { k: 0.012 }),
      ellipsoide(T(0.02, -0.033, 0.015 * s), [0.02, 0.016, 0.013], { k: 0.02 }),
      ellipsoide(T(0.055, -0.058, 0.028 * s), [0.018, 0.013, 0.014], { k: 0.008 }),
    ]),
    e(0.345, -0.018, 0, [0.026, 0.02, 0.02], { op: '-', k: 0.008 }),
  ];
}
/** Croc courbe, de la gencive à la pointe. */
const croc = (haut) =>
  COTES.map(([s]) =>
    haut
      ? conduit([T(0.314, -0.045, 0.032 * s), T(0.326, -0.075, 0.034 * s), T(0.325, -0.1, 0.034 * s), T(0.314, -0.119, 0.033 * s)], (t) => 0.0105 * (1 - t) ** 0.65 + 0.0012, { aplat: [Z, 0.85], k: 0.004 }, 10)
      : conduit([T(0.312, -0.113, 0.0225 * s), T(0.33, -0.092, 0.024 * s), T(0.336, -0.07, 0.0245 * s), T(0.332, -0.053, 0.0245 * s)], (t) => 0.0095 * (1 - t) ** 0.65 + 0.0011, { aplat: [Z, 0.85], k: 0.004 }, 10),
  );
const incisives = (haut) =>
  COTES.map(([s]) => [0, 1, 2].map((i) => (haut ? cone(T(0.345 - i * i * 0.0016, -0.052, (0.0045 + i * 0.0076) * s), T(0.348 - i * i * 0.0016, -0.068 - i * 0.0015, (0.0045 + i * 0.0076) * s), 0.0038, 0.0024 + i * 0.0004, { k: 0.0005 }) : cone(T(0.33 - i * i * 0.001, -0.099, (0.0035 + i * 0.0052) * s), T(0.337 - i * i * 0.001, -0.086, (0.0035 + i * 0.0052) * s), 0.003, 0.0022, { k: 0.0005 }))));
/** Lame à pointes : une dent tranchante, mince, faite de cônes alignés dans le sens de la mâchoire. */
const lame = (u, z, base, pointes, ep) => pointes.map(([du, h, r]) => cone(T(u + du, base, z), T(u + du * 1.05, h, z * 1.0), r, 0.0013, { aplat: [Z, ep], k: 0.0035 }));
const premolaires = (haut) =>
  COTES.map(([s]) =>
    haut
      ? [lame(0.283, 0.036 * s, -0.056, [[0, -0.066, 0.0045]], 0.7), lame(0.257, 0.041 * s, -0.058, [[0, -0.081, 0.0095], [-0.009, -0.068, 0.005], [0.009, -0.066, 0.0045]], 0.6)]
      : [lame(0.272, 0.028 * s, -0.106, [[0, -0.086, 0.008], [-0.0085, -0.097, 0.004]], 0.6), lame(0.247, 0.0325 * s, -0.106, [[0, -0.083, 0.0095], [-0.01, -0.095, 0.0045], [0.0095, -0.097, 0.004]], 0.6)],
  );
const carnassieres = (haut) =>
  COTES.map(([s]) =>
    haut
      ? lame(0.222, 0.0465 * s, -0.058, [[0.004, -0.087, 0.0115], [-0.012, -0.078, 0.0085], [0.0165, -0.074, 0.006]], 0.42)
      : lame(0.217, 0.0375 * s, -0.106, [[0.0085, -0.081, 0.0105], [-0.0085, -0.0785, 0.0105]], 0.38),
  );
function mandibule() {
  return COTES.map(([s]) => [
    ellipsoide(T(0.09, -0.071, 0.068 * s), [0.009, 0.009, 0.021], { k: 0.01 }),
    // Haute apophyse où s'attache le muscle temporal.
    cone(T(0.115, -0.09, 0.06 * s), T(0.118, -0.018, 0.062 * s), 0.026, 0.013, { aplat: [Z, 0.26], k: 0.015 }),
    cone(T(0.1, -0.098, 0.06 * s), T(0.15, -0.112, 0.054 * s), 0.02, 0.022, { aplat: [Z, 0.35], k: 0.015 }),
    cone(T(0.15, -0.118, 0.052 * s), T(0.28, -0.122, 0.026 * s), 0.021, 0.0185, { aplat: [Z, 0.5], k: 0.02 }),
    e(0.306, -0.116, 0.014 * s, [0.026, 0.02, 0.018], { k: 0.016 }),
  ]);
}
const langue = () => [conduit([T(0.12, -0.1), T(0.2, -0.098), T(0.28, -0.096), T(0.32, -0.094)], (t) => 0.02 - 0.005 * t, { aplat: [[0.31, 0.95, 0], 0.5], k: 0.01 }, 12)];

const lot = (formes, plus = {}) => [{ formes, ...plus }];
const dent = ([, y]) => teinter(hex('#f0e6cc'), hex('#d8c08c'), 0.4 + 0.3 * Math.sin(y * 900));
const paire = (f) => [...lot(f(true)), ...lot(f(false), { os: 'machoire' })];
const LION_CRANE = {
  nom: 'lion-crane',
  pas: 2.6,
  erreur: 0.25,
  os: 'tete',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', lots: lot(crane()) },
    { id: 'mandibule', os: 'machoire', pas: 2.4, lots: lot(mandibule()) },
    { id: 'canines', pas: 1.2, couleur: dent, lots: paire(croc) },
    { id: 'incisives', pas: 0.7, couleur: dent, lots: paire(incisives) },
    { id: 'premolaires', pas: 0.9, couleur: dent, lots: paire(premolaires) },
    { id: 'carnassieres', pas: 0.9, couleur: dent, lots: paire(carnassieres) },
    { id: 'langue', os: 'machoire', pas: 2.2, couleur: '#b8635f', lots: lot(langue()) },
  ],
};
export default LION_CRANE;
