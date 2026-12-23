// Squelette de la grenouille assise (mètres, repère de ../grenouille.js) : crâne plat et large aux
// grandes orbites, neuf vertèbres sans côtes, urostyle, longs iliums, os de la jambe soudés, deux
// longs os du tarse et cinq orteils : un ressort fait pour sauter ; quatre doigts devant.
import { articulationsArriere, articulationsAvant } from '../grenouille.js';
import { cone, ellipsoide } from '../sdf.js';
import { teinteOs } from './cheval-squelette.js';
import { COTES, add, conduit, mel, osLong, semer, vertebre } from './outils.js';

const Y = [0, 1, 0];
const os = (formes, plus = {}) => ({ formes, ...plus });
const crane = [
  ellipsoide([0.019, 0.0212, 0], [0.0095, 0.0023, 0.0036], { k: 0.0012 }),
  cone([0.026, 0.0203, 0], [0.0365, 0.0165, 0], 0.0028, 0.0018, { aplat: [Y, 0.6], k: 0.0015 }),
  cone([0.0115, 0.0205, -0.004], [0.0115, 0.0205, 0.004], 0.0017, 0.0017, { aplat: [Y, 0.8], k: 0.0015 }),
  COTES.map(([s]) => [
    // Mâchoire supérieure en arc, barre devant et derrière l'orbite.
    conduit([[0.0382, 0.0162, 0.0008 * s], [0.0345, 0.0163, 0.0055 * s], [0.025, 0.0162, 0.0112 * s], [0.0125, 0.0165, 0.0142 * s]], 0.0008, { k: 0.0008 }, 14),
    conduit([[0.0275, 0.0195, 0.002 * s], [0.0285, 0.0182, 0.0055 * s], [0.0275, 0.0165, 0.0096 * s]], 0.0009, { k: 0.0008 }, 8),
    conduit([[0.013, 0.0208, 0.0035 * s], [0.012, 0.0198, 0.0088 * s], [0.0125, 0.0166, 0.014 * s]], 0.001, { k: 0.0008 }, 9),
  ]),
];
const mandibule = [COTES.map(([s]) => conduit([[0.0375, 0.0137, 0.0004 * s], [0.0338, 0.0136, 0.0055 * s], [0.0245, 0.0134, 0.011 * s], [0.0125, 0.0145, 0.0138 * s]], 0.00075, { k: 0.0006 }, 14))];
const colonne = semer([[0.0092, 0.0205, 0], [0.002, 0.0215, 0], [-0.0055, 0.0219, 0]], 9).map(({ p, d }, i) => os([vertebre(p, d, { r: 0.00092, l: 0.0017, epine: 0.7, large: [1.6, 2.6, 3.8, 3.6, 2.6, 2.4, 2.4, 2.6, 3.6][i] }), i === 8 ? COTES.map(([s]) => cone(p, add(p, [-0.0012, 0, 0.0043 * s]), 0.0009, 0.0011, { aplat: [Y, 0.6], k: 0.0006 })) : null]));
const urostyle = os([cone([-0.0068, 0.0218, 0], [-0.0222, 0.0196, 0], 0.00095, 0.0005, { k: 0.0005 }), cone([-0.0075, 0.0226, 0], [-0.0165, 0.0212, 0], 0.0006, 0.0002, { k: 0.0008 })]);
const P = { bassin: [], femur: [], jambe: [], tarse: [], orteils: [], ceinture: [], humerus: [], avantBras: [], doigts: [] };
for (const [s, c] of COTES) {
  const { hanche, genou, cheville, talon, pied, bouts } = articulationsArriere(s);
  const cotyle = [-0.0195, 0.0152, 0.0028 * s];
  P.bassin.push(os([conduit([[-0.0062, 0.0215, 0.0046 * s], [-0.0125, 0.0202, 0.0047 * s], [-0.0182, 0.0165, 0.0032 * s]], (u) => 0.00075 + 0.0005 * u, { k: 0.0005 }, 12), ellipsoide([-0.0205, 0.0148, 0.0011 * s], [0.0028, 0.0034, 0.0013], { k: 0.0012 }), ellipsoide(add(cotyle, [0, 0, 0.0002 * s]), [0.0015, 0.0015, 0.0012], { k: 0.0006 })]));
  P.femur.push(os([osLong(add(cotyle, [0.0006, 0, 0.0012 * s]), mel(cotyle, genou, 0.5).map((v, i) => v + [0, 0.0004, 0.0022 * s][i]), 0.00085, { ta: 1.35, tb: 0.9 }), osLong(mel(cotyle, genou, 0.5).map((v, i) => v + [0, 0.0004, 0.0022 * s][i]), add(genou, [-0.0006, 0, 0]), 0.00085, { ta: 0.9, tb: 1.45 })], { os: `cuisse${c}` }));
  // Tibia et péroné soudés : un seul os, avec un sillon.
  P.jambe.push(os([osLong(add(genou, [-0.0006, -0.0004, 0.0007 * s]), cheville, 0.00095, { ta: 1.45, tb: 1.35, axe: Y }), cone(mel(genou, cheville, 0.65), mel(genou, cheville, 0.98), 0.00025, 0.0003, { op: '-', k: 0.0005 })], { os: `jambe${c}` }));
  P.tarse.push(...[-1, 1].map((q) => os([osLong(add(talon, [0.0008, 0, 0.0008 * q]), mel(talon, pied, 0.62).map((v, i) => v + [0, 0, 0.0008 * q][i]), 0.00052, { ta: 1.5, tb: 1.4, axe: Y })], { os: `pied${c}` })));
  bouts.forEach((b, k) => {
    const base = mel(talon, pied, 0.66);
    const n = [2, 2, 3, 4, 3][k] + 1;
    for (let i = 0; i < n; i++) P.orteils.push(os([osLong(mel(base, b, i / n + 0.02), mel(base, b, (i + 1) / n - 0.02), 0.00036 - i * 0.00003, { ta: 1.4, tb: 1.4, axe: Y })], { pas: 0.12, os: `pied${c}` }));
  });
  const { epaule, coude, main, bouts: doigts } = articulationsAvant(s);
  P.ceinture.push(os([cone([0.0085, 0.0215, 0.0045 * s], [0.0135, 0.0175, 0.0088 * s], 0.002, 0.001, { aplat: [[0.3, 0.7, s], 0.3], k: 0.0008 }), conduit([[0.0145, 0.0155, 0.0092 * s], [0.0165, 0.0118, 0.0052 * s], [0.0158, 0.0102, 0.0]], (u) => 0.0006 + 0.0003 * u, { k: 0.0006 }, 9), conduit([[0.0145, 0.0152, 0.0092 * s], [0.0115, 0.0112, 0.0052 * s], [0.0112, 0.0098, 0.0]], (u) => 0.0007 + 0.0005 * u, { k: 0.0006 }, 9)]));
  P.humerus.push(os([osLong(add(epaule, [-0.0006, 0, -0.0008 * s]), coude, 0.0009, { ta: 1.4, tb: 1.4 })], { os: `bras${c}` }));
  P.avantBras.push(os([osLong(coude, main, 0.00085, { ta: 1.3, tb: 1.3, axe: Y })], { os: `avantBras${c}` }));
  P.avantBras.push(os([-1, 0, 1].map((q) => ellipsoide(add(main, [0.0004, 0, q * 0.0007]), [0.0006, 0.0005, 0.0005], { k: 0.0001 })), { pas: 0.14, os: `avantBras${c}` }));
  doigts.forEach((b, k) => {
    const n = [3, 3, 4, 4][k];
    for (let i = 0; i < n; i++) P.doigts.push(os([osLong(mel(main, b, i / n + 0.05), mel(main, b, (i + 1) / n - 0.02), 0.00033 - i * 0.00003, { ta: 1.35, tb: 1.35, axe: Y })], { pas: 0.12, os: `avantBras${c}` }));
  });
}
const sternum = os([cone([0.0205, 0.0098, 0], [0.0165, 0.0096, 0], 0.0008, 0.0005, { k: 0.0004 }), cone([0.0115, 0.0092, 0], [0.0055, 0.0088, 0], 0.0006, 0.0013, { aplat: [Y, 0.4], k: 0.0006 })]);

const GRENOUILLE_SQUELETTE = {
  nom: 'grenouille-squelette',
  pas: 0.18,
  erreur: 0.3,
  os: 'corps',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', lots: [os(crane)] },
    { id: 'mandibule', os: 'gorge', lots: [os(mandibule)] },
    { id: 'colonne', lots: colonne },
    { id: 'urostyle', lots: [urostyle] },
    { id: 'bassin', lots: P.bassin },
    { id: 'femur', lots: P.femur },
    { id: 'tibia', lots: P.jambe },
    { id: 'tarse', pas: 0.14, lots: P.tarse },
    { id: 'orteils', lots: P.orteils },
    { id: 'omoplate', lots: [...P.ceinture, sternum] },
    { id: 'humerus', lots: P.humerus },
    { id: 'radius', lots: P.avantBras },
    { id: 'doigts', lots: P.doigts },
  ],
};
export default GRENOUILLE_SQUELETTE;
