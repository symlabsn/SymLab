// Corps du pigeon sans ses plumes, pour montrer les muscles : énormes pectoraux de chaque côté du
// bréchet (un cinquième du poids du corps), cou mince, bras et avant-bras charnus, main tendineuse.
// La tête et les pattes gardent leurs couleurs (../pigeon.js).
import { COU, aile, patte } from './anatomie/pigeon-reperes.js';
import { conduit } from './anatomie/outils.js';
import { COTES, couleurPigeon, formes as formesPigeon, pattePigeon } from './pigeon.js';
import { cone, ellipsoide } from './sdf.js';

const Y = [0, 1, 0];
const Z = [0, 0, 1];
const OS = ['corps', 'cou', 'tete', ...COTES.flatMap(([, c]) => [`hum${c}`, `ulna${c}`, `main${c}`, `cuisse${c}`, `jambe${c}`, `tarse${c}`, `doigts${c}`])];

function formes() {
  const c = (e) => ({ os: 'corps', douceur: 0.004, ...e });
  const f = [
    ellipsoide([-0.004, 0.0, 0], [0.05, 0.0245, 0.0245], c({ k: 0.01 })),
    ellipsoide([-0.034, -0.003, 0], [0.032, 0.022, 0.0195], c({ k: 0.01 })),
    cone([-0.05, 0.011, 0], [-0.088, 0.0085, 0], 0.0125, 0.0055, c({ aplat: [Y, 0.8], k: 0.01 })),
    conduit(COU, (t) => 0.0062 + 0.0072 * t * t, { os: 'cou', k: 0.008, douceur: 0.006 }, 18),
    // Tête d'origine (plumage ras).
    formesPigeon().flat(Infinity).filter((e) => e.os === 'tete'),
  ];
  for (const [s, k] of COTES) {
    const w = aile(s, k);
    const l = patte(s, k);
    f.push(
      ellipsoide([0.018, -0.0155, 0.0135 * s], [0.042, 0.0265, 0.0165], c({ rot: [0, 0, -0.1], k: 0.004 })),
      ellipsoide([0.026, 0.006, 0.021 * s], [0.022, 0.0165, 0.0115], c({ k: 0.006 })),
      // Bras, avant-bras (repli de peau tendu devant), main.
      cone(w.epaule, w.coude, 0.0092, 0.0062, { aplat: [Y, 0.72], os: `hum${k}`, k: 0.006, douceur: 0.006 }),
      cone([0.034, 0.024, 0.028 * s], [0.035, 0.024, 0.06 * s], 0.0065, 0.0035, { aplat: [Y, 0.7], os: `hum${k}`, k: 0.004, douceur: 0.006 }),
      cone(w.coude, w.poignet, 0.0064, 0.0036, { aplat: [Y, 0.72], os: `ulna${k}`, k: 0.003, douceur: 0.004 }),
      cone(w.poignet, w.bout, 0.0037, 0.0014, { aplat: [Y, 0.7], os: `main${k}`, k: 0.002, douceur: 0.003 }),
      cone([-0.006, -0.0005, 0.0205 * s], [0.011, -0.027, 0.0195 * s], 0.0125, 0.0095, { aplat: [Z, 0.7], os: `cuisse${k}`, k: 0.006, douceur: 0.004 }),
      cone([0.0125, -0.0335, 0.0165 * s], [-0.0005, -0.0525, 0.016 * s], 0.0088, 0.0038, { os: `jambe${k}`, k: 0.003, douceur: 0.004 }),
      cone([-0.0005, -0.0525, 0.016 * s], l.cheville, 0.0038, 0.0031, { os: `jambe${k}`, k: 0.002, douceur: 0.003 }),
      pattePigeon(s, k).flat(Infinity).slice(2),
    );
  }
  return f;
}
const chair = [0.9, 0.9, 0.9];
function couleur(p, mat, n) {
  const g = ['orbite', 'bec', 'cire', 'patte', 'griffe'].reduce((t, m) => t + (mat[m] ?? 0), 0);
  const t = Math.min(1, g + (p[0] + 0.5 * p[1] > 0.112 && p[1] > 0.04 ? 1 : 0));
  const c = couleurPigeon(p, mat, n);
  return chair.map((v, i) => v + (c[i] - v) * t);
}
const PIGEON_CORPS = {
  nom: 'pigeon-corps',
  pas: 0.75,
  triangles: 16000,
  erreur: 0.0012,
  os: OS,
  matieres: ['plume', 'orbite', 'bec', 'cire', 'patte', 'griffe'],
  occlusion: { pas: 0.004, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.004 },
  formes,
  couleur,
};
export default PIGEON_CORPS;
