// Tube digestif de l'épervier (vraie grandeur, mètres), simplifié : jabot, estomac aux sucs très
// acides, gésier mince (il ne broie pas : os, poils et plumes y forment une pelote recrachée),
// intestin court.
import { ellipsoide } from '../sdf.js';
import { fbm3 } from '../../bruit.js';
import { conduit, hex, teinter } from './outils.js';
import { EPERVIER as E } from './trajets.js';

const nuance = (a, b, f = 130) => ([x, y, z]) => teinter(hex(a), hex(b), 0.5 + 0.9 * fbm3(x * f, y * f, z * f));
const lot = (formes, plus = {}) => [{ formes, ...plus }];
const EPERVIER_ORGANES = {
  nom: 'epervier-organes',
  pas: 0.7,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'oesophage', pas: 0.5, couleur: '#c08a78', lots: [{ formes: [conduit(E.oesophage, 0.0024, {}, 16)], os: 'tete' }, { formes: [conduit(E.suite, 0.0024, {}, 12)] }] },
    { id: 'jabot', couleur: nuance('#cf9a84', '#c18a63'), lots: lot([ellipsoide(E.jabot, [0.0085, 0.0105, 0.0095], { rot: [0, 0, -0.3], k: 0.004 })]) },
    { id: 'estomac', couleur: nuance('#d1857a', '#b96a62'), lots: lot([ellipsoide(E.estomac, [0.0085, 0.0125, 0.0085], { rot: [0, 0, -0.3], k: 0.004 })]) },
    { id: 'gesier', couleur: nuance('#b98a70', '#9c6d58'), lots: lot([ellipsoide(E.gesier, [0.0115, 0.0105, 0.0105], { k: 0.004 })]) },
    { id: 'grele', pas: 0.5, couleur: nuance('#dba08c', '#c98872'), lots: lot([conduit(E.grele, 0.0021, { k: 0.0004 }, 80)]) },
    { id: 'gros', pas: 0.5, couleur: nuance('#a9806a', '#8f6854'), lots: lot([conduit(E.gros, 0.0031, {}, 14)]) },
  ],
};
export default EPERVIER_ORGANES;
