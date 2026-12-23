// Tube digestif du lion (vraie grandeur, mètres), simplifié : un estomac simple, extensible, et un
// intestin court (environ 7 m, contre 40 à 50 m chez la vache).
import { ellipsoide } from '../sdf.js';
import { fbm3 } from '../../bruit.js';
import { bosses, conduit, hex, teinter } from './outils.js';
import { LION as L } from './trajets.js';

const nuance = (a, b, f = 18) => ([x, y, z]) => teinter(hex(a), hex(b), 0.5 + 0.9 * fbm3(x * f, y * f, z * f));
const lot = (formes, plus = {}) => [{ formes, ...plus }];
const LION_ORGANES = {
  nom: 'lion-organes',
  pas: 5,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'oesophage', pas: 4, couleur: '#c08a78', lots: [{ formes: [conduit(L.oesophage.slice(0, 3), 0.014, {}, 14)], os: 'cou' }, { formes: [conduit(L.oesophage.slice(2), 0.014, {}, 18)] }] },
    { id: 'estomac', couleur: nuance('#d1857a', '#b96a62'), lots: lot([conduit(L.estomac, (t) => 0.078 - 0.05 * t * t, { k: 0.03 }, 16), ellipsoide([0.0, 0.79, 0.06], [0.08, 0.075, 0.06], { k: 0.03 })]) },
    { id: 'grele', pas: 4, couleur: nuance('#dba08c', '#c98872'), lots: lot([conduit(L.grele, 0.0175, { k: 0.004 }, 70)]) },
    { id: 'gros', pas: 4.5, couleur: nuance('#a9806a', '#8f6854'), lots: lot([bosses(L.gros, (t) => 0.024 - 0.004 * t, 26, {})]) },
  ],
};
export default LION_ORGANES;
