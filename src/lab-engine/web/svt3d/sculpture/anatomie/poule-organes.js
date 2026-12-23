// Organes internes de la poule pondeuse (voir oiseau.js et poule-reperes.js).
import { organes } from './oiseau.js';
import { CORPS, OSC, TETE } from './poule-reperes.js';

const devant = (dx, z = 0) => [[0.144 + dx * 0.4, 0.3555, z], [0.1335 + dx, 0.343, z], [0.1235 + dx, 0.32, z], [0.1165 + dx, 0.298, z], [0.107 + dx, 0.276, z], [0.089 + dx * 0.4, 0.2525, z * 0.5], [0.064, 0.238, 0], [0.05, 0.236, 0]];
const tr = devant(0);
const oe = devant(-0.0055, 0.006).slice(0, 5).concat([[0.094, 0.253, 0.009]]);
const POULE = {
  nom: 'poule-organes',
  pas: 1.4,
  erreur: 0.25,
  os: 'corps',
  pieces: organes({
    corps: CORPS,
    tete: TETE,
    osc: OSC,
    pas: 1.4,
    ponte: true,
    rTrachee: 0.0029,
    trachee: [{ pts: tr.slice(0, 5), os: 'cou' }, { pts: tr.slice(4), os: 'corps' }],
    oesophage: [{ pts: oe.slice(0, 5), os: 'cou' }, { pts: oe.slice(4), os: 'corps' }],
    carotide: tr,
  }),
};
export default POULE;
