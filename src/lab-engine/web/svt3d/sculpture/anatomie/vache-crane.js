// Crâne de la vache (vraie grandeur, mètres), posé dans la tête du zébu sculpté (../vache.js) :
// pas d'incisives en haut mais un bourrelet corné, huit incisives en bas (la canine leur
// ressemble), une longue barre vide, puis six dents jugales larges à crêtes d'émail par demi-mâchoire.
import { cone, ellipsoide } from '../sdf.js';
import { CORNE, COTES, ROT_TETE, T } from '../vache.js';
import { fbm3 } from '../../bruit.js';
import { Z, conduit, hex, teinter } from './outils.js';

const e = (u, v, z, r, m = {}) => ellipsoide(T(u, v, z), r, { rot: [0, 0, ROT_TETE], k: 0.02, ...m });
export const teinteOs = ([x, y, z]) => teinter(hex('#e6dcc2'), hex('#b79f78'), 0.35 + 0.8 * fbm3(x * 14, y * 14, z * 14));

function crane() {
  return [
    // Boîte crânienne sous un large front plat, chignon, chanfrein, maxillaire, os incisif.
    e(0.06, -0.03, 0, [0.075, 0.042, 0.06]),
    e(0.09, -0.012, 0, [0.1, 0.028, 0.076], { k: 0.03 }),
    cone(T(0.008, 0.002, -0.06), T(0.008, 0.002, 0.06), 0.026, 0.026, { k: 0.025 }),
    cone(T(0.16, -0.02), T(0.34, -0.03), 0.042, 0.027, { aplat: [Z, 1.15], k: 0.03 }),
    cone(T(0.17, -0.052), T(0.33, -0.058), 0.04, 0.031, { aplat: [Z, 1.05], k: 0.025 }),
    COTES.map(([s]) => [
      cone(T(0.31, -0.058, 0.026 * s), T(0.415, -0.068, 0.027 * s), 0.018, 0.011, { k: 0.016 }),
      cone(T(0.4, -0.067, 0.026 * s), T(0.446, -0.07, 0.013 * s), 0.0105, 0.008, { k: 0.012 }),
      // Bord des alvéoles où sont plantées les molaires, tubérosité de la joue.
      cone(T(0.145, -0.066, 0.043 * s), T(0.285, -0.07, 0.036 * s), 0.0165, 0.0135, { k: 0.014 }),
      e(0.225, -0.048, 0.046 * s, [0.036, 0.018, 0.012], { k: 0.02 }),
      // Os nasaux, qui finissent en pointe au-dessus de l'ouverture du nez.
      cone(T(0.3, -0.008, 0.009 * s), T(0.372, -0.02, 0.008 * s), 0.0105, 0.0045, { k: 0.01 }),
      // Cheville osseuse de la corne, arcade, tour de l'orbite.
      conduit(CORNE(s).slice(0, 4), (t) => 0.024 * (1 - 0.75 * t), { k: 0.012 }, 14),
      conduit([T(0.235, -0.052, 0.05 * s), T(0.19, -0.055, 0.069 * s), T(0.13, -0.052, 0.075 * s), T(0.075, -0.052, 0.06 * s)], (t) => 0.0098 - 0.002 * t, { aplat: [Z, 0.8], k: 0.012 }),
      conduit([T(0.196, -0.012, 0.056 * s), T(0.17, 0.008, 0.07 * s), T(0.132, 0.002, 0.077 * s), T(0.124, -0.028, 0.077 * s), T(0.126, -0.05, 0.074 * s)], 0.0078, { k: 0.012 }),
      e(0.158, -0.022, 0.078 * s, [0.026, 0.024, 0.032], { op: '-', k: 0.005 }),
      e(0.1, -0.035, 0.075 * s, [0.024, 0.022, 0.016], { op: '-', k: 0.015 }),
      // Condyles de la nuque.
      ellipsoide(T(0.012, -0.058, 0.018 * s), [0.02, 0.02, 0.015], { k: 0.02 }),
    ]),
    // Ouverture nasale.
    e(0.375, -0.036, 0, [0.055, 0.02, 0.021], { op: '-', k: 0.01 }),
  ];
}
/** Dents jugales : deux lobes par dent et des crêtes d'émail en croissant sur la table. */
function jugales(haut) {
  const f = [];
  for (const [s] of COTES)
    for (let i = 0; i < 6; i++) {
      const g = [1, 1, 0.98, 0.8, 0.72, 0.62][i];
      const u = 0.155 + [0, 0.029, 0.057, 0.0815, 0.1015, 0.119][i];
      const z = (haut ? 0.044 - i * 0.0014 : 0.0385 - i * 0.0012) * s;
      const [v0, v1] = haut ? [-0.076, -0.0965] : [-0.131, -0.1085];
      for (const du of i < 3 ? [-0.0068, 0.0068] : [0]) {
        const lu = (i < 3 ? 0.0083 : 0.0115) * g;
        f.push(cone(T(u + du * g, v0, z), T(u + du * g, v1 + (haut ? 0.004 : -0.004), z), lu, lu, { aplat: [Z, haut ? 1.25 : 0.85], k: 0.0018 }));
        // Croissants : deux petites arêtes en long par lobe.
        for (const dz of [-0.0045, 0.0045]) f.push(cone(T(u + (du - 0.004) * g, v1 + (haut ? 0.0025 : -0.0025), z + dz), T(u + (du + 0.004) * g, v1 + (haut ? 0.0025 : -0.0025), z + dz), 0.0019, 0.0019, { k: 0.0008 }));
      }
    }
  return f;
}
function incisives() {
  // Huit dents en éventail, larges et couchées vers l'avant.
  return COTES.map(([s]) => [0, 1, 2, 3].map((i) => cone(T(0.418 - i * i * 0.0022, -0.107, (0.0055 + i * 0.0095) * s), T(0.446 - i * i * 0.0032, -0.0895, (0.007 + i * 0.0118) * s), 0.0042, 0.0066, { aplat: [[-0.35, 0.93, 0], 0.55], k: 0.0008 })));
}
function mandibule() {
  return COTES.map(([s]) => [
    ellipsoide(T(0.075, -0.072, 0.066 * s), [0.013, 0.01, 0.018], { k: 0.01 }),
    cone(T(0.08, -0.08, 0.064 * s), T(0.105, -0.15, 0.052 * s), 0.022, 0.034, { aplat: [Z, 0.3], k: 0.015 }),
    cone(T(0.105, -0.06, 0.062 * s), T(0.115, -0.11, 0.058 * s), 0.008, 0.018, { aplat: [Z, 0.4], k: 0.012 }),
    cone(T(0.12, -0.15, 0.046 * s), T(0.285, -0.137, 0.034 * s), 0.027, 0.018, { aplat: [Z, 0.55], k: 0.02 }),
    cone(T(0.28, -0.13, 0.034 * s), T(0.4, -0.113, 0.014 * s), 0.0145, 0.011, { aplat: [Z, 0.7], k: 0.018 }),
    e(0.412, -0.109, 0.014 * s, [0.022, 0.008, 0.02], { k: 0.012 }),
  ]);
}
/** Bourrelet corné : coussin gencival dur, à la place des incisives du haut. */
const bourrelet = () => [e(0.442, -0.0755, 0, [0.021, 0.0105, 0.035], { k: 0.004 }), [-2, -1, 0, 1, 2].map((i) => cone(T(0.44 + i * 0.006, -0.0868, -0.024), T(0.44 + i * 0.006, -0.0868, 0.024), 0.0016, 0.0016, { op: '-', k: 0.002 }))];
/** Langue longue et râpeuse, qui enroule l'herbe. */
const langue = () => [conduit([T(0.12, -0.118), T(0.22, -0.112), T(0.33, -0.103), T(0.41, -0.098)], (t) => 0.018 - 0.004 * t, { aplat: [[0.785, 0.62, 0], 0.55], k: 0.01 }, 14)];

const lot = (formes, plus = {}) => [{ formes, ...plus }];
const VACHE_CRANE = {
  nom: 'vache-crane',
  pas: 3.4,
  erreur: 0.25,
  os: 'tete',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', lots: lot(crane()) },
    { id: 'mandibule', os: 'machoire', pas: 3, lots: lot(mandibule()) },
    { id: 'bourrelet', pas: 1.6, couleur: '#b98a7c', lots: lot(bourrelet()) },
    { id: 'incisives', os: 'machoire', pas: 1.2, couleur: '#efe6cd', lots: lot(incisives()) },
    { id: 'molaires', pas: 1.2, couleur: teinteDent, lots: [...lot(jugales(true)), ...lot(jugales(false), { os: 'machoire' })] },
    { id: 'langue', os: 'machoire', pas: 2.4, couleur: '#b5716c', lots: lot(langue()) },
  ],
};
function teinteDent([x, y, z]) {
  // Émail clair sur les crêtes, ivoire brun entre elles.
  return teinter(hex('#f1e9d2'), hex('#c2a673'), 0.35 + 0.9 * fbm3(x * 90, y * 90, z * 90));
}
export default VACHE_CRANE;
