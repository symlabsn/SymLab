// Squelette du tilapia du Nil (mètres, repère de ../tilapia.js) : crâne en coin et mâchoires,
// opercule (couvercle osseux des branchies), une trentaine de vertèbres aux longues épines, côtes
// autour de la cavité du ventre, rayons des nageoires : épines dures devant, rayons mous derrière.
import { cone, ellipsoide } from '../sdf.js';
import { osDe } from '../tilapia.js';
import { teinteOs } from './cheval-squelette.js';
import { COTES, Z, add, conduit, courbe, mel, vertebre } from './outils.js';

const pas = 0.75;
const t = (formes, plus = {}) => ({ formes, os: 'tete', ...plus });
const crane = [
  // Coin du crâne, crête où s'attachent les muscles du dos, museau.
  ellipsoide([0.1, 0.0195, 0], [0.026, 0.0115, 0.0098], { rot: [0, 0, -0.42], k: 0.004 }),
  cone([0.118, 0.012, 0], [0.139, 0.0005, 0], 0.0066, 0.0042, { k: 0.004 }),
  cone([0.082, 0.029, 0], [0.066, 0.044, 0], 0.0072, 0.0042, { aplat: [Z, 0.16], k: 0.003 }),
  cone([0.1, 0.0265, 0], [0.068, 0.044, 0], 0.0042, 0.0024, { aplat: [Z, 0.2], k: 0.003 }),
  COTES.map(([s]) => [
    // Orbite entourée d'un anneau de petits os.
    ellipsoide([0.124, 0.0125, 0.0092 * s], [0.0088, 0.0088, 0.0066], { op: '-', k: 0.001 }),
    conduit([[0.1335, 0.0165, 0.0068 * s], [0.128, 0.0215, 0.0078 * s], [0.1185, 0.021, 0.0092 * s], [0.1145, 0.0125, 0.0102 * s], [0.1185, 0.004, 0.0098 * s], [0.128, 0.0025, 0.0085 * s], [0.134, 0.0065, 0.0066 * s]], 0.0011, { k: 0.0012 }, 22),
    cone([0.093, 0.012, 0.0088 * s], [0.08, 0.017, 0.0105 * s], 0.003, 0.0018, { k: 0.002 }),
  ]),
];
const machoires = COTES.map(([s]) => [
  cone([0.1355, 0.002, 0.0026 * s], [0.1505, -0.0085, 0.002 * s], 0.0023, 0.0021, { k: 0.0015 }),
  conduit([[0.1508, -0.0088, 0.0015 * s], [0.1465, -0.0105, 0.0056 * s], [0.1385, -0.0112, 0.0078 * s]], 0.0017, { k: 0.0012 }, 9),
  conduit([[0.1495, -0.0165, 0.0013 * s], [0.1445, -0.0165, 0.0056 * s], [0.134, -0.0175, 0.0082 * s], [0.127, -0.0125, 0.0098 * s]], (u) => 0.0016 + 0.0011 * u, { k: 0.0015 }, 12),
]);
/** Petites dents en brosse sur les deux mâchoires. */
const dents = COTES.flatMap(([s]) => Array.from({ length: 9 }, (_, i) => { const u = i / 8; const x = 0.151 - 0.0125 * u * u - 0.001; const z = (0.0006 + 0.0072 * Math.sin(u * 1.45)) * s; return [cone([x, -0.0098 - 0.001 * u, z], [x + 0.0006, -0.0118 - 0.001 * u, z], 0.00055, 0.0002, { k: 0 }), cone([x - 0.0012, -0.015 - 0.0006 * u, z], [x - 0.0004, -0.0131 - 0.0004 * u, z], 0.00055, 0.0002, { k: 0 })]; }));
const opercules = COTES.map(([s]) => t([
  // Opercule, préopercule, sous-opercule : plaques minces en éventail.
  cone([0.1, 0.0125, 0.0138 * s], [0.087, -0.0055, 0.0178 * s], 0.0055, 0.0148, { aplat: [[0.22, -0.1, s], 0.085], k: 0.002 }),
  conduit([[0.103, 0.016, 0.0118 * s], [0.1035, -0.004, 0.0162 * s], [0.108, -0.0175, 0.0142 * s], [0.12, -0.0195, 0.0108 * s]], (u) => 0.0024 + 0.0014 * Math.sin(u * 3), { aplat: [Z, 0.4], k: 0.0015 }, 18),
  conduit([[0.075, -0.012, 0.0178 * s], [0.084, -0.0235, 0.0156 * s], [0.1, -0.0275, 0.0122 * s]], (u) => 0.0022 - 0.0008 * u, { aplat: [Z, 0.35], k: 0.0015 }, 12),
], { pas: 0.6 }));
// Ceinture des nageoires pectorales (cleithrum), juste derrière l'ouïe ; os du bassin.
const ceinture = [...COTES.map(([s]) => ({ formes: conduit([[0.083, 0.028, 0.0105 * s], [0.074, 0.012, 0.0158 * s], [0.071, -0.01, 0.0172 * s], [0.078, -0.029, 0.0105 * s], [0.092, -0.0385, 0.0018 * s]], (u) => 0.0014 + 0.0011 * Math.sin(u * 3.1), { k: 0.0015 }, 22), os: 'corps', pas: 0.55 })), ...COTES.map(([s]) => ({ formes: [cone([0.072, -0.037, 0.0035 * s], [0.052, -0.0425, 0.0062 * s], 0.0014, 0.0024, { aplat: [[0, 1, 0], 0.45], k: 0.002 })], os: 'corps', pas: 0.55 }))];

const EPINE = [[0.079, 0.0105, 0], [0.05, 0.0125, 0], [0.015, 0.0115, 0], [-0.025, 0.0085, 0], [-0.065, 0.004, 0], [-0.0945, 0.001, 0]];
const axe = courbe(EPINE);
const NV = 30;
const HAUT = (x) => (x > 0.02 ? 0.0435 : 0.0435 - (0.02 - x) * 0.29);
const vertebres = [];
const cotes = [];
for (let i = 0; i < NV; i++) {
  const u = i / (NV - 1);
  const p = axe.pos(u);
  const d = axe.dir(u);
  const h = Math.max(0.006, HAUT(p[0]) - 0.012);
  const f = [vertebre(p, d, { r: 0.0021, l: 0.0052, epine: 0, large: 0 })];
  f.push(conduit([add(p, [-0.0005, 0.0015, 0]), add(p, [-0.004, h * 0.45, 0]), add(p, [-0.0095, h * 0.94, 0])], (v) => 0.00095 - 0.0005 * v, { k: 0.0005 }, 7));
  // Vertèbres de la queue : une épine en dessous aussi (elle protège l'artère et la veine).
  if (p[0] < -0.012) f.push(conduit([add(p, [-0.0005, -0.0015, 0]), add(p, [-0.004, -h * 0.42, 0]), add(p, [-0.0095, -h * 0.88, 0])], (v) => 0.00095 - 0.0005 * v, { k: 0.0005 }, 7));
  vertebres.push({ formes: f, os: osDe(p[0]) === 'tete' ? 'corps' : osDe(p[0]), pas: 0.5 });
  if (p[0] >= -0.012 && i > 1)
    for (const [s] of COTES) {
      const g = Math.sin(Math.min(1, (p[0] + 0.02) / 0.08) * 1.5);
      cotes.push({ formes: conduit([add(p, [0, -0.001, 0.0018 * s]), add(p, [-0.002, -0.009, (0.009 + 0.006 * g) * s]), add(p, [-0.006, -0.026 * (0.6 + 0.4 * g), (0.0115 + 0.0065 * g) * s]), add(p, [-0.01, -0.0465 * (0.55 + 0.45 * g), (0.004 + 0.006 * g) * s])], (v) => 0.00085 - 0.0004 * v, { k: 0.0005 }, 12), os: osDe(p[0]) === 'tete' ? 'corps' : osDe(p[0]), pas: 0.45 });
    }
}
// Plaque de la queue (hypuraux).
const hypuraux = [{ formes: [-2, -1, 0, 1, 2].map((k) => cone([-0.0955, 0.001 + k * 0.001, 0], [-0.1055, k * 0.0062, 0], 0.0012, 0.0034, { aplat: [Z, 0.28], k: 0.0008 })), os: 'q4', pas: 0.5 }];

const rayons = [];
/** Rayon de nageoire porté par l'os `os` : épine dure (épaisse, pointue) ou rayon mou (fin). */
const rayon = (a, b, dure, os, plie = 0) => rayons.push({ formes: conduit([a, add(mel(a, b, 0.5), [plie * 0.4, 0, 0]), b], (u) => (dure ? 0.0011 - 0.0008 * u : 0.0006 - 0.00025 * u), { k: 0.0004 }, 5), os, pas: 0.42 });
const D = [[[0.066, 0.05, 0], [0.04, 0.056, 0], [0, 0.057, 0], [-0.04, 0.047, 0], [-0.07, 0.029, 0], [-0.089, 0.018, 0]], [[0.062, 0.063, 0], [0.036, 0.08, 0], [-0.004, 0.086, 0], [-0.046, 0.087, 0], [-0.088, 0.07, 0], [-0.118, 0.038, 0]]].map(courbe);
for (let i = 0; i < 29; i++) {
  const u = i / 28;
  const a = D[0].pos(u);
  rayon(add(a, [0, -0.001, 0]), mel(a, D[1].pos(u), i < 16 ? 0.93 : 0.98), i < 16, osDe(a[0]) === 'tete' ? 'corps' : osDe(a[0]));
  // Os interne qui porte chaque rayon entre les épines des vertèbres.
  if (i % 2 === 0) rayons.push({ formes: [cone(add(a, [0, -0.002, 0]), add(a, [0.004 * (1 - u), -0.013 * (1 - 0.5 * u), 0]), 0.0011, 0.0004, { k: 0 })], os: osDe(a[0]) === 'tete' ? 'corps' : osDe(a[0]), pas: 0.42 });
}
const A = [[[-0.018, -0.041, 0], [-0.05, -0.032, 0], [-0.084, -0.017, 0]], [[-0.026, -0.058, 0], [-0.07, -0.066, 0], [-0.11, -0.034, 0]]].map(courbe);
for (let i = 0; i < 12; i++) {
  const a = A[0].pos(i / 11);
  rayon(a, mel(a, A[1].pos(i / 11), i < 3 ? 0.9 : 0.98), i < 3, osDe(a[0]));
}
const Q = [[[-0.101, 0.017, 0], [-0.104, 0.008, 0], [-0.105, 0, 0], [-0.104, -0.008, 0], [-0.101, -0.017, 0]], [[-0.146, 0.04, 0], [-0.153, 0.02, 0], [-0.155, 0, 0], [-0.153, -0.02, 0], [-0.146, -0.04, 0]]].map(courbe);
for (let i = 0; i < 18; i++) rayon(Q[0].pos(i / 17), Q[1].pos(i / 17), false, 'q5');
for (const [s, c] of COTES) {
  const P = [[[0.066, -0.006, 0.022 * s], [0.0645, -0.011, 0.023 * s], [0.063, -0.016, 0.022 * s]], [[0.036, 0.003, 0.03 * s], [0.027, -0.012, 0.033 * s], [0.037, -0.027, 0.029 * s]]].map(courbe);
  for (let i = 0; i < 12; i++) rayon(P[0].pos(i / 11), P[1].pos(i / 11), false, `pect${c}`);
  const V = [[[0.056, -0.042, 0.006 * s], [0.05, -0.045, 0.007 * s]], [[0.02, -0.058, 0.014 * s], [0.024, -0.068, 0.011 * s]]];
  for (let i = 0; i < 6; i++) rayon(mel(V[0][0], V[0][1], i / 5), mel(V[1][0], V[1][1], i / 5), i === 0, `pelv${c}`);
}

const TILAPIA_SQUELETTE = {
  nom: 'tilapia-squelette',
  pas,
  erreur: 0.3,
  os: 'corps',
  couleur: teinteOs,
  pieces: [
    { id: 'crane', lots: [t(crane, { pas: 0.6 })] },
    { id: 'machoires', lots: [t(machoires, { pas: 0.5 })] },
    { id: 'dents', couleur: '#e6d9b2', lots: [t(dents, { pas: 0.22 })] },
    { id: 'opercule', lots: opercules },
    { id: 'ceinture', lots: ceinture },
    { id: 'colonne', lots: [...vertebres, ...hypuraux] },
    { id: 'cotes', lots: cotes },
    { id: 'rayons', couleur: '#cdbd97', lots: rayons },
  ],
};
export default TILAPIA_SQUELETTE;
