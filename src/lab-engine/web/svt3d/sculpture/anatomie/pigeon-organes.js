// Organes internes du pigeon biset (voir oiseau.js et pigeon-reperes.js) : jabot à deux poches.
import { organes } from './oiseau.js';
import { atelier } from './outils.js';
import { CORPS as TRONC, OSC, TETE, conduitCou } from './pigeon-reperes.js';

// Les organes sont un peu plus petits et plus hauts que le tronc de la poule réduit : le pigeon a
// un ventre court.
const CORPS = { ...atelier({ s: 0.6, a: 0.155, de: [0, 0.273, 0], vers: [-0.002, 0.0205, 0] }), brut: TRONC.brut };

const [p1, p2, p3] = [[0.064, 0.238, 0], [0.05, 0.236, 0], [0.0905, 0.255, 0]].map(CORPS.p);
const tr = conduitCou(0, 0);
const oe = conduitCou(-0.0022, 0.0035);
const PIGEON_ORGANES = {
  nom: 'pigeon-organes',
  pas: 0.95,
  erreur: 0.25,
  os: 'corps',
  pieces: organes({
    corps: CORPS,
    tete: TETE,
    osc: OSC,
    pas: 0.95,
    ponte: false,
    rTrachee: 0.0019,
    trachee: [{ pts: tr.slice(0, 5), os: 'cou' }, { pts: [tr[4], p1, p2], os: 'corps' }],
    oesophage: [{ pts: oe.slice(0, 4), os: 'cou' }, { pts: [oe[3], [p3[0], p3[1], 0.002]], os: 'corps' }],
    carotide: tr,
  }),
};
export default PIGEON_ORGANES;
