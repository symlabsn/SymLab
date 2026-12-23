// Tube digestif et pièces buccales du criquet (vraie grandeur, mètres) : le tube est presque
// droit ; le jabot stocke, le gésier denté broie, des caecums en doigts de gant versent les sucs
// digestifs. Devant la bouche : lèvre supérieure, deux mandibules dentées qui se referment de
// côté, mâchoires et palpes qui goûtent et poussent la nourriture.
import { cone, ellipsoide } from '../sdf.js';
import { COTES } from '../criquet.js';
import { bosses, conduit, hex, teinter } from './outils.js';
import { CRIQUET as C } from './trajets.js';

const lot = (formes, plus = {}) => [{ formes, ...plus }];
/** Charnière d'une mandibule (elle tourne autour de l'axe x, donc s'ouvre sur le côté). */
export const CHARNIERE_MANDIBULE = (s) => [0.0286, 0.0066, 0.0018 * s];
export const mandibule = (s) => [
  ellipsoide([0.0288, 0.0055, 0.0011 * s], [0.0009, 0.0014, 0.00085], { k: 0.0004 }),
  // Bord coupant à quatre dents, puis surface qui broie, vers le milieu.
  [0, 1, 2, 3].map((i) => cone([0.0294 - i * 0.00042, 0.0046, 0.00075 * s], [0.0295 - i * 0.00044, 0.0039 + i * 0.00012, 0.00012 * s], 0.00034, 0.0001, { k: 0.00012 })),
  [0, 1].map((i) => ellipsoide([0.0287 - i * 0.0006, 0.0052, 0.0003 * s], [0.00028, 0.0004, 0.00028], { k: 0.0002 })),
];
const CRIQUET_ORGANES = {
  nom: 'criquet-organes',
  pas: 0.17,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'oesophage', os: 'tete', pas: 0.12, couleur: '#c08a78', lots: lot([conduit(C.oesophage, 0.00055, {}, 14)]) },
    { id: 'jabot', couleur: '#93a05a', lots: lot([conduit(C.jabot, (t) => 0.0014 + 0.0012 * Math.sin(Math.PI * Math.min(1, t * 1.15)), {}, 16)]) },
    { id: 'gesier', pas: 0.12, couleur: '#8a4a3a', lots: lot([conduit(C.gesier, (t) => 0.0013 + 0.0006 * Math.sin(Math.PI * t), {}, 8)]) },
    { id: 'caecums', pas: 0.12, couleur: '#d9b36c', lots: lot(Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.3; const [y, z] = [Math.cos(a), Math.sin(a)]; return [conduit([[0.0084, 0.0098 + y * 0.0012, z * 0.0012], [0.0098, 0.0098 + y * 0.0022, z * 0.0022], [0.0118, 0.0098 + y * 0.0025, z * 0.0025]], (t) => 0.00055 - 0.0003 * t, {}, 8), conduit([[0.0084, 0.0098 + y * 0.0012, z * 0.0012], [0.0066, 0.0098 + y * 0.0021, z * 0.0021], [0.0046, 0.0097 + y * 0.0022, z * 0.0022]], (t) => 0.0005 - 0.0003 * t, {}, 8)]; })) },
    { id: 'grele', couleur: '#d99a78', lots: lot([bosses(C.moyen, 0.0016, 11, {})]) },
    { id: 'gros', pas: 0.14, couleur: '#a07a58', lots: lot([conduit(C.gros, (t) => 0.00085 + 0.0006 * Math.max(0, (t - 0.7) / 0.3), {}, 26)]) },
    { id: 'labre', os: 'tete', pas: 0.07, couleur: '#a48f5c', lots: lot([ellipsoide([0.03, 0.0062, 0], [0.0004, 0.0016, 0.0016], { rot: [0, 0, 0.12], k: 0.0003 }), cone([0.0301, 0.0056, 0], [0.03, 0.0046, 0], 0.00025, 0.0002, { op: '-', k: 0.0002 })]) },
    { id: 'mandibules', pas: 0.06, couleur: ([, y]) => teinter(hex('#1d130c'), hex('#7d5e34'), (y - 0.0044) / 0.0016), lots: COTES.map(([s, c]) => ({ formes: mandibule(s), os: `mand${c}` })) },
    { id: 'palpes', os: 'tete', pas: 0.07, couleur: '#b8a36c', lots: lot(COTES.map(([s]) => [conduit([[0.0275, 0.0058, 0.0019 * s], [0.0281, 0.0043, 0.0026 * s], [0.0292, 0.0032, 0.0024 * s], [0.03, 0.0022, 0.0021 * s]], 0.00027, {}, 10), conduit([[0.0268, 0.0052, 0.001 * s], [0.0271, 0.0036, 0.0014 * s], [0.028, 0.0026, 0.0012 * s]], 0.00025, {}, 8)])) },
    { id: 'levre', os: 'tete', pas: 0.08, couleur: '#a48f5c', lots: lot([ellipsoide([0.0268, 0.0048, 0], [0.0005, 0.0014, 0.0013], { rot: [0, 0, 0.35], k: 0.0003 })]) },
  ],
};
export default CRIQUET_ORGANES;
