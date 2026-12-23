// Coq de village sculpté, sur les mêmes os que la poule (poule.js) : crête haute et dentelée, longs
// barbillons, camail et selle dorés, poitrine noire, faucilles vertes recourbées à la queue, ergots
// pointus aux pattes. Mêmes repères que la poule ; la scène l'agrandit d'environ un cinquième.
import { COTES, OS_POULE, TEINTES, aile, pattePoule, teinter, tete, tronc } from './poule.js';
import { conduit } from './anatomie/outils.js';
import { cone, ellipsoide, scene } from './sdf.js';

const Z = [0, 0, 1];

/** Queue : rectrices relevées, puis grandes faucilles qui montent et retombent en arc. */
function queue() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  const f = [ellipsoide([-0.128, 0.312, 0], [0.042, 0.034, 0.03], q({ rot: [0, 0, -0.85], matiere: 'couverture', k: 0.012 }))];
  for (const [s] of COTES) {
    for (let i = 0; i < 5; i++) {
      const u = i / 4;
      const a = 0.6 + u * 0.65;
      const L = 0.115 + Math.sin(u * Math.PI) * 0.02;
      const b = [-0.118, 0.296 + u * 0.01, 0.012 * s];
      f.push(cone(b, [b[0] - Math.cos(a) * L, b[1] + Math.sin(a) * L, (0.004 + 0.034 * (1 - u)) * s], 0.0068, 0.0112, q({ aplat: [[0, 0.3 * (1 - u), s], 0.2], k: 0.0014 })));
    }
    // Faucilles : cinq par côté, de la plus haute à la plus basse.
    for (let i = 0; i < 5; i++) {
      const g = 1 - i * 0.145;
      const z = (0.004 + i * 0.0085) * s;
      const pts = [[-0.115, 0.305, z * 0.5], [-0.135 - 0.01 * i, 0.305 + 0.095 * g, z], [-0.195 - 0.004 * i, 0.31 + 0.135 * g - 0.012 * i, z * 1.25], [-0.262, 0.3 + 0.09 * g - 0.022 * i, z * 1.4], [-0.298 + 0.006 * i, 0.262 + 0.03 * g - 0.022 * i, z * 1.5]];
      f.push(conduit(pts, (t) => 0.0052 + 0.0072 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12)), q({ aplat: [[0, 0.15, s], 0.2], k: 0.0005 }), 26));
    }
  }
  return f;
}
/** Ergots : une pointe cornée derrière chaque patte, tournée vers l'autre. */
const ergots = () => COTES.map(([s, c]) => cone([-0.003, 0.05, 0.043 * s], [-0.024, 0.056, 0.034 * s], 0.0046, 0.0008, { os: `jambe${c}`, matiere: 'griffe', k: 0.002, douceur: 0.003 }));

function formes() {
  const cou = (e) => ({ os: 'cou', douceur: 0.012, ...e });
  return [
    tronc(),
    // Camail plus long et plus fourni que celui de la poule.
    ellipsoide([0.07, 0.284, 0], [0.05, 0.042, 0.06], cou({ k: 0.03 })),
    cone([0.068, 0.268, 0], [0.11, 0.333, 0], 0.052, 0.034, cou({ aplat: [Z, 0.88], k: 0.03 })),
    cone([0.11, 0.333, 0], [0.13, 0.362, 0], 0.034, 0.0245, cou({ k: 0.015 })),
    tete({ coq: true }),
    queue(),
    COTES.map(([s]) => aile(s)),
    COTES.map(([s, c]) => pattePoule(s, c)),
    ergots(),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const base = teinter({
  ...TEINTES,
  roux: hex('#7a2f12'),
  dos: hex('#9a3a12'),
  ventre: hex('#1d1a16'),
  poitrine: hex('#1f1b17'),
  camail: hex('#e0962c'),
  meche: hex('#8a3d10'),
  tete: hex('#c9782a'),
  couverture: hex('#7c260f'),
  remige: hex('#241a14'),
  baie: hex('#b4622a'),
  rectrice: hex('#12201b'),
});
const VERT = hex('#1f4a3a');
const DORE = hex('#d3842a');
function couleur(p, mat, n) {
  let c = base(p, mat, n);
  const [x, y, z] = p;
  // Selle : lancettes dorées devant la queue.
  const nu = (mat.crete ?? 0) + (mat.face ?? 0) + (mat.patte ?? 0) + (mat.bec ?? 0) + (mat.griffe ?? 0) + (mat.rectrice ?? 0);
  const selle = Math.max(0, 1 - Math.hypot((x + 0.085) / 0.045, (y - 0.292) / 0.035)) * (1 - Math.min(1, nu));
  c = mix(c, DORE, Math.min(0.85, selle * 1.6) * (0.6 + 0.4 * Math.sin(Math.atan2(z, 0.05) * 40 + x * 200)));
  if (mat.rectrice) c = mix(c, VERT, mat.rectrice * (0.35 + 0.35 * Math.sin(x * 70 + y * 90)));
  return c;
}

const COQ = {
  nom: 'coq',
  pas: 1,
  triangles: 30000,
  erreur: 0.0008,
  os: Object.keys(OS_POULE),
  matieres: ['plume', 'couverture', 'remige', 'primaire', 'rectrice', 'crete', 'face', 'bec', 'patte', 'griffe'],
  occlusion: { pas: 0.006, n: 5, force: 1.15, etalon: true },
  influences: { douceur: 0.006 },
  formes,
  couleur,
};
export default COQ;
export function champ() {
  return scene(formes());
}
