// Corps de la poule sans ses plumes, pour montrer les muscles : poitrine bombée (les muscles qui
// abaissent l'aile), cou mince, aile repliée charnue, cuisse et pilon, croupion. La tête et les
// pattes, sans plumes chez l'animal vivant, gardent leur forme et leurs couleurs (../poule.js).
import { COTES, OS_POULE, couleurPoule, pattePoule, tete } from './poule.js';
import { conduit } from './anatomie/outils.js';
import { COU, aile, patte } from './anatomie/poule-reperes.js';
import { cone, ellipsoide } from './sdf.js';

const Z = [0, 0, 1];
/** Tête et pattes : matières d'origine, le reste est de la chair. */
const nu = (f) => f.flat(Infinity).filter(Boolean);

function formes() {
  const c = (e) => ({ os: 'corps', douceur: 0.006, ...e });
  const cou = (e) => ({ os: 'cou', douceur: 0.01, ...e });
  const f = [
    // Tronc : dos, ventre, bassin, croupion.
    ellipsoide([0.0, 0.232, 0], [0.078, 0.047, 0.043], c({ k: 0.02 })),
    ellipsoide([-0.05, 0.225, 0], [0.047, 0.047, 0.036], c({ k: 0.02 })),
    cone([-0.07, 0.266, 0], [-0.122, 0.3, 0], 0.021, 0.0095, { os: 'queue', k: 0.02, douceur: 0.008 }),
    conduit([...COU.slice(0, 1), ...COU.slice(1)], (t) => 0.0088 + 0.009 * t * t, cou({ k: 0.012 }), 20),
    nu(tete()).filter((e) => e.op !== '+' || e.matiere || true),
  ];
  for (const [s, k] of COTES) {
    const w = aile(s);
    const l = patte(s, k);
    const j = (e) => ({ os: `jambe${k}`, douceur: 0.012, ...e });
    f.push(
      // Pectoral : grosse masse de chaque côté du bréchet.
      ellipsoide([0.034, 0.2, 0.021 * s], [0.056, 0.041, 0.026], c({ rot: [0, 0, -0.18], k: 0.007 })),
      // Bras, avant-bras et main repliés contre le corps.
      cone(w.epaule, w.coude, 0.0125, 0.0095, c({ aplat: [Z, 0.75], k: 0.006 })),
      ellipsoide([0.035, 0.248, 0.036 * s], [0.026, 0.0125, 0.0085], c({ k: 0.005 })),
      cone(w.coude, w.poignet, 0.0092, 0.0052, c({ aplat: [Z, 0.75], k: 0.0025 })),
      cone(w.poignet, w.bout, 0.0052, 0.0022, c({ aplat: [Z, 0.7], k: 0.002 })),
      // Cuisse et pilon.
      cone([-0.008, 0.242, 0.033 * s], [0.022, 0.203, 0.041 * s], 0.026, 0.02, c({ aplat: [Z, 0.72], k: 0.01 })),
      cone([0.026, 0.196, 0.0455 * s], [0.0025, 0.139, l.cheville[2]], 0.0205, 0.0085, j({ k: 0.006 })),
      cone([0.0025, 0.139, l.cheville[2]], l.cheville, 0.0085, 0.0072, j({ k: 0.006 })),
      nu(pattePoule(s, k)).slice(2),
    );
  }
  return f;
}
const chair = [0.9, 0.9, 0.9];
function couleur(p, mat, n) {
  const g = ['crete', 'face', 'bec', 'patte', 'griffe'].reduce((t, m) => t + (mat[m] ?? 0), 0);
  const c = couleurPoule(p, mat, n);
  const t = Math.min(1, g + (p[0] + 0.5 * p[1] > 0.292 && p[1] > 0.33 ? 1 : 0));
  return chair.map((v, i) => v + (c[i] - v) * t);
}
const POULE_CORPS = {
  nom: 'poule-corps',
  pas: 1.1,
  triangles: 16000,
  erreur: 0.0012,
  os: Object.keys(OS_POULE),
  matieres: ['plume', 'couverture', 'remige', 'primaire', 'rectrice', 'crete', 'face', 'bec', 'patte', 'griffe'],
  occlusion: { pas: 0.006, n: 5, force: 1.0, etalon: true },
  influences: { douceur: 0.006 },
  formes,
  couleur,
};
export default POULE_CORPS;
