// Organes internes de la grenouille (mètres, repère de ../grenouille.js), vus par le dos : deux
// poumons en ballon, cœur à trois cavités, gros foie à trois lobes et vésicule verte, estomac en
// J à gauche, intestin enroulé, reins plats contre le dos, corps gras jaunes, vessie, cloaque ;
// langue fixée à l'avant de la bouche.
import { ellipsoide } from '../sdf.js';
import { COTES, conduit } from './outils.js';
import { nuance } from './oiseau.js';

const E = ellipsoide;
const lot = (formes, plus = {}) => [{ formes, ...plus }];
const poumon = (s) => [E([0.0075, 0.0205, 0.0088 * s], [0.0092, 0.0036, 0.0042], { rot: [0, -0.18 * s, 0.1], k: 0.0015 }), E([-0.002, 0.0205, 0.0098 * s], [0.0052, 0.0027, 0.0031], { rot: [0, -0.1 * s, 0], k: 0.002 })];
const estomac = [conduit([[0.0165, 0.0152, 0.001], [0.0105, 0.0162, 0.0052], [0.003, 0.0162, 0.0083], [-0.0042, 0.0155, 0.0082], [-0.0078, 0.015, 0.0052]], (u) => 0.0014 + 0.0016 * Math.sin(Math.PI * Math.min(1, u * 0.95)), { k: 0.001 }, 16)];
function intestin() {
  const pts = [[-0.0078, 0.015, 0.0052], [-0.0045, 0.0158, 0.0032], [0.001, 0.016, 0.0036]];
  for (let i = 0; i < 6; i++) {
    const x = 0.0015 - i * 0.0021;
    const b = i % 2 ? 1 : -1;
    pts.push([x, 0.0168 + 0.0006 * Math.sin(i * 2), 0.0036 * -b], [x - 0.0006, 0.0172, 0], [x - 0.0012, 0.0168, 0.0042 * b]);
  }
  pts.push([-0.0125, 0.0166, 0.001]);
  return [conduit(pts, 0.00095, { k: 0.0001 }, 130)];
}
const rectum = [conduit([[-0.0125, 0.0166, 0.001], [-0.0155, 0.0167, 0], [-0.0205, 0.0172, 0], [-0.0245, 0.0182, 0]], (u) => 0.0019 - 0.0007 * u, { k: 0.0008 }, 10)];
const foie = [E([0.0085, 0.0132, -0.0068], [0.0078, 0.0026, 0.0045], { k: 0.001 }), E([0.0075, 0.013, 0.0055], [0.007, 0.0024, 0.0038], { k: 0.001 }), E([0.0025, 0.0138, -0.0055], [0.0062, 0.0026, 0.0048], { rot: [0, 0.3, 0], k: 0.0012 })];
const coeur = [E([0.0152, 0.0165, 0.0], [0.0032, 0.0024, 0.0026], { k: 0.0008 }), COTES.map(([s]) => E([0.018, 0.0172, 0.0016 * s], [0.0019, 0.0017, 0.0018], { k: 0.0003 }))];
const gras = COTES.flatMap(([s]) => [0, 1, 2, 3, 4].map((i) => ({ formes: conduit([[-0.0065, 0.0202, 0.0024 * s], [-0.0055 + i * 0.0006, 0.0203, (0.0045 + i * 0.0006) * s], [-0.0095 + i * 0.0034, 0.0202 - 0.0002 * i, (0.0088 + (i % 2) * 0.0008) * s]], (u) => 0.0005 + 0.00035 * u, { k: 0.0004 }, 8) })));
const cerveau = [COTES.map(([s]) => [E([0.0195, 0.0222, 0.0012 * s], [0.0024, 0.0012, 0.0011], { k: 0.0002 }), E([0.0158, 0.0222, 0.0014 * s], [0.0015, 0.0014, 0.0013], { k: 0.0002 }), conduit([[0.0215, 0.0222, 0.0009 * s], [0.0258, 0.0214, 0.0011 * s], [0.0295, 0.0202, 0.0018 * s]], 0.0004, {}, 7)]), E([0.0132, 0.0218, 0], [0.0017, 0.001, 0.0013], { k: 0.0004 })];

const GRENOUILLE_ORGANES = {
  nom: 'grenouille-organes',
  pas: 0.18,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'cerveau', pas: 0.12, couleur: nuance('#d9a79b', '#e8c4b6', 900), lots: lot(cerveau) },
    { id: 'moelle', pas: 0.14, couleur: '#e0cb95', lots: lot([conduit([[0.0122, 0.0217, 0], [0.0092, 0.0216, 0], [0.002, 0.0228, 0], [-0.0055, 0.0231, 0], [-0.013, 0.0222, 0]], (u) => 0.00055 - 0.0003 * u, {}, 20)]) },
    { id: 'langue', os: 'gorge', pas: 0.16, couleur: nuance('#d0716c', '#e09088', 700), lots: lot([E([0.0295, 0.0148, 0], [0.0058, 0.0011, 0.0036], { k: 0.0008 }), COTES.map(([s]) => E([0.0238, 0.015, 0.0018 * s], [0.0026, 0.001, 0.0014], { k: 0.0008 }))]) },
    { id: 'poumons', couleur: nuance('#dd8f88', '#c96a66', 900), lots: COTES.map(([s]) => ({ formes: poumon(s) })) },
    { id: 'coeur', pas: 0.14, couleur: nuance('#8a1f1c', '#a5352c', 700), lots: lot(coeur) },
    { id: 'vaisseaux', pas: 0.12, couleur: '#b3261f', lots: lot([COTES.map(([s]) => conduit([[0.0178, 0.0175, 0.0008 * s], [0.021, 0.0182, 0.0035 * s], [0.018, 0.0192, 0.0062 * s], [0.0105, 0.0194, 0.003 * s], [0.004, 0.0195, 0.0004 * s], [-0.0125, 0.0192, 0.0002 * s]], (u) => 0.0005 - 0.00015 * u, {}, 24))]) },
    { id: 'foie', couleur: nuance('#5a2a1c', '#74402a', 500), lots: lot(foie) },
    { id: 'bile', pas: 0.12, couleur: '#4f8a3a', lots: lot([E([0.004, 0.0158, -0.0012], [0.0017, 0.0015, 0.0016])]) },
    { id: 'estomac', couleur: nuance('#dcb3a0', '#c99683', 600), lots: lot(estomac) },
    { id: 'intestin', pas: 0.15, couleur: nuance('#d8a48e', '#c08a74', 500), lots: lot(intestin()) },
    { id: 'rectum', pas: 0.15, couleur: '#a98a72', lots: lot(rectum) },
    { id: 'reins', pas: 0.13, couleur: nuance('#7a2a20', '#94402f', 700), lots: COTES.map(([s]) => ({ formes: [E([-0.0122, 0.0193, 0.0024 * s], [0.0052, 0.0009, 0.0015], { rot: [0, 0.08 * s, 0.05], k: 0.0004 })] })) },
    { id: 'corps-gras', pas: 0.14, couleur: '#e5ab2b', lots: gras },
    { id: 'vessie', couleur: '#d9c2a6', lots: lot([COTES.map(([s]) => E([-0.0185, 0.0122, 0.0026 * s], [0.004, 0.0024, 0.0032], { k: 0.0008 }))]) },
  ],
};
export default GRENOUILLE_ORGANES;
