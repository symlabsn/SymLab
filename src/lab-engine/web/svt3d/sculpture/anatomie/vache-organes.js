// Tube digestif de la vache (vraie grandeur, mètres), simplifié : les quatre poches de l'estomac
// (la panse occupe tout le côté gauche du ventre), l'intestin grêle replié et le gros intestin à
// droite. Le vrai intestin mesure 40 à 50 m : ses replis sont représentés par quelques anses.
import { cone, ellipsoide } from '../sdf.js';
import { fbm3 } from '../../bruit.js';
import { bosses, conduit, hex, teinter } from './outils.js';
import { VACHE as V } from './trajets.js';

const nuance = (a, b, f = 14) => ([x, y, z]) => teinter(hex(a), hex(b), 0.5 + 0.9 * fbm3(x * f, y * f, z * f));
const lot = (formes, plus = {}) => [{ formes, ...plus }];

const panse = [
  // Sacs dorsal et ventral, séparés par un sillon, et leurs culs-de-sac arrière.
  ellipsoide([-0.12, 1.02, 0.085], [0.33, 0.135, 0.145], { k: 0.03 }),
  ellipsoide([-0.13, 0.82, 0.08], [0.33, 0.15, 0.15], { k: 0.02 }),
  ellipsoide([-0.42, 1.0, 0.09], [0.1, 0.1, 0.105], { k: 0.02 }),
  ellipsoide([-0.42, 0.83, 0.08], [0.1, 0.1, 0.1], { k: 0.02 }),
  ellipsoide([0.07, 0.93, 0.05], [0.09, 0.09, 0.09], { k: 0.04 }),
];
const bonnet = [ellipsoide([0.23, 0.82, 0.025], [0.08, 0.115, 0.1], { rot: [0, 0, 0.3], k: 0.02 }), ellipsoide([0.15, 0.93, 0.03], [0.05, 0.05, 0.05], { k: 0.04 })];
const feuillet = [ellipsoide([0.13, 0.9, -0.125], [0.085, 0.09, 0.062], { k: 0.01 }), cone([0.17, 0.84, -0.03], [0.14, 0.87, -0.08], 0.028, 0.03, { k: 0.02 })];
const caillette = [conduit([[0.16, 0.78, -0.09], [0.1, 0.715, -0.1], [0.0, 0.7, -0.115], [-0.1, 0.735, -0.14], [-0.15, 0.82, -0.16], [-0.16, 0.9, -0.17]], (t) => 0.062 - 0.036 * t, { k: 0.02 }, 18)];

const VACHE_ORGANES = {
  nom: 'vache-organes',
  pas: 7,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'oesophage', pas: 5, couleur: '#c08a78', lots: [{ formes: [conduit(V.oesophage.slice(0, 4), 0.017, {}, 18)], os: 'cou' }, { formes: [conduit(V.oesophage.slice(3), 0.017, {}, 16)] }] },
    { id: 'panse', pas: 8, couleur: nuance('#a9836a', '#8d6a54'), lots: lot(panse) },
    { id: 'bonnet', couleur: nuance('#b98f5e', '#9d7446'), lots: lot(bonnet) },
    { id: 'feuillet', couleur: nuance('#9c7f86', '#7f626c'), lots: lot(feuillet) },
    { id: 'caillette', couleur: nuance('#d08a80', '#ba6f69'), lots: lot(caillette) },
    { id: 'grele', pas: 5, couleur: nuance('#dba08c', '#c98872'), lots: lot([conduit(V.grele, 0.0185, { k: 0.004 }, 110)]) },
    { id: 'gros', pas: 6, couleur: nuance('#a4876a', '#8a6e54'), lots: lot([bosses(V.gros.slice(0, 4), 0.042, 9, {}), conduit(V.gros.slice(3), (t) => 0.026 - 0.004 * t, { k: 0.004 }, 70)]) },
  ],
};
export default VACHE_ORGANES;
