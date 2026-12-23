// Organes internes du cheval (vraie grandeur, mètres), sculptés un par un à leur place dans le
// thorax et l'abdomen : cerveau, trachée, poumons, cœur et gros vaisseaux, diaphragme, œsophage,
// estomac (petit), foie, rate, intestin grêle (22 m, simplifié), caecum et côlon très gros où
// l'herbe fermente, reins, vessie.
import { cone, ellipsoide, groupe, plan } from '../sdf.js';
import { fbm3 } from '../../bruit.js';
import { T } from './cheval-squelette.js';
import { COTES, Z, add, bosses, conduit, hex, semer, teinter } from './outils.js';

const nuance = (a, b, f = 9) => ([x, y, z]) => teinter(hex(a), hex(b), 0.5 + 0.9 * (fbm3(x * f, y * f, z * f)));

/** Cavité du thorax : ce qui dépasse des côtes est coupé. */
const thorax = (r = 0) => ellipsoide([0.2, 1.13, 0], [0.44 + r, 0.27 + r, 0.205 + r], { op: '&', k: 0.01 });
/** Coupole du diaphragme (centre et rayons) : poumons devant, abdomen derrière. */
const DOME = [[-0.12, 1.08, 0], [0.32, 0.36, 0.26]];

function poumon(s) {
  return [
    ellipsoide([0.18, 1.18, 0.105 * s], [0.4, 0.17, 0.1], { rot: [0, 0, -0.12], k: 0.05 }),
    ellipsoide([0.42, 1.06, 0.09 * s], [0.13, 0.17, 0.075], { k: 0.05 }),
    ellipsoide([0.0, 1.24, 0.1 * s], [0.24, 0.075, 0.085], { k: 0.05 }),
    thorax(),
    // Place du cœur (échancrure cardiaque) et bord concave contre le diaphragme.
    ellipsoide([0.32, 0.97, 0.05 * s], [0.12, 0.12, 0.12], { op: '-', k: 0.02 }),
    ellipsoide(DOME[0], DOME[1], { op: '-', k: 0.02 }),
    // Scissure légère entre les lobes.
    cone([0.4, 1.27, 0.2 * s], [0.33, 1.05, 0.2 * s], 0.004, 0.004, { op: '-', k: 0.012 }),
  ];
}
const COEUR = { base: [0.38, 1.1, 0.0], pointe: [0.29, 0.92, 0.035] };
function coeur() {
  const { base, pointe } = COEUR;
  return [
    // Ventricules : cône musclé, pointe en bas ; oreillettes au-dessus ; sillon entre les deux.
    cone([0.355, 1.045, 0.005], pointe, 0.082, 0.034, { k: 0.03 }),
    ellipsoide([0.39, 1.02, 0.02], [0.065, 0.085, 0.06], { rot: [0, 0, -0.4], k: 0.04 }),
    ellipsoide([0.315, 1.115, 0.045], [0.052, 0.038, 0.042], { k: 0.015 }),
    ellipsoide([0.43, 1.11, -0.03], [0.055, 0.04, 0.045], { k: 0.015 }),
    ellipsoide([0.425, 1.1, 0.035], [0.035, 0.026, 0.03], { k: 0.015 }),
    void base,
  ];
}
function coronaires() {
  return [conduit([[0.43, 1.08, 0.062], [0.4, 1.02, 0.083], [0.36, 0.97, 0.082], [0.315, 0.925, 0.065]], (t) => 0.0052 - 0.003 * t), conduit([[0.415, 1.045, 0.08], [0.365, 1.04, 0.088], [0.33, 1.0, 0.083]], 0.0032), conduit([[0.385, 1.0, 0.084], [0.41, 0.965, 0.07]], 0.0028)];
}
function vaisseaux(genre) {
  if (genre === 'arteres')
    return [
      conduit([[0.37, 1.09, 0.0], [0.375, 1.19, 0.0], [0.33, 1.245, 0.01], [0.24, 1.27, 0.012], [0, 1.272, 0.012], [-0.3, 1.292, 0.012], [-0.5, 1.31, 0.01]], (t) => 0.024 - 0.011 * t, {}, 30),
      conduit([[0.375, 1.18, 0], [0.45, 1.2, 0.015], [0.62, 1.19, 0.03], [0.76, 1.33, 0.045], [0.92, 1.6, 0.045], [1.02, 1.76, 0.045]], (t) => 0.015 - 0.006 * t, {}, 26),
      COTES.map(([s]) => conduit([[-0.5, 1.31, 0.01 * s], [-0.6, 1.22, 0.09 * s], [-0.56, 1.0, 0.12 * s]], (t) => 0.012 - 0.005 * t)),
    ];
  return [
    conduit([[0.43, 1.12, -0.03], [0.5, 1.17, -0.03], [0.62, 1.15, -0.03], [0.75, 1.27, -0.05], [0.9, 1.52, -0.06], [1.03, 1.72, -0.06]], (t) => 0.019 - 0.007 * t, {}, 26),
    conduit([[0.41, 1.1, -0.03], [0.28, 1.13, -0.04], [0.14, 1.16, -0.05], [-0.1, 1.27, -0.03], [-0.5, 1.295, -0.012]], (t) => 0.021 - 0.006 * t, {}, 24),
  ];
}
function trachee() {
  const p = [[1.015, 1.665, 0], [0.9, 1.45, 0], [0.76, 1.23, 0], [0.62, 1.125, 0], [0.42, 1.165, 0]];
  const f = [conduit(p, 0.0225, {}, 26)];
  // Anneaux de cartilage, puis les deux bronches.
  for (const { p: q, d } of semer(p, 46)) f.push(cone(add(q, d, -0.0025), add(q, d, 0.0025), 0.0262, 0.0262, { k: 0.004 }));
  for (const [s] of COTES) f.push(conduit([[0.43, 1.165, 0], [0.36, 1.17, 0.04 * s], [0.25, 1.19, 0.08 * s]], (t) => 0.018 - 0.006 * t));
  f.push(ellipsoide([1.03, 1.69, 0], [0.04, 0.045, 0.034], { rot: [0, 0, 0.6], k: 0.02 }));
  return f;
}
const oesophage = [conduit([[1.045, 1.72, 0.012], [0.94, 1.55, 0.025], [0.8, 1.32, 0.045], [0.66, 1.19, 0.045], [0.5, 1.215, 0.03], [0.25, 1.23, 0.02], [0.13, 1.215, 0.03], [0.07, 1.2, 0.05]], 0.0135, {}, 34)];
function estomac() {
  return [
    conduit([[0.0, 1.235, 0.13], [-0.03, 1.13, 0.12], [0.02, 1.04, 0.06], [0.07, 1.05, -0.02], [0.05, 1.1, -0.08]], (t) => 0.082 - 0.052 * t * t, { k: 0.03 }, 14),
    cone([0.07, 1.2, 0.05], [0.03, 1.17, 0.09], 0.018, 0.03, { k: 0.02 }),
  ];
}
function foie() {
  return [
    // Lobes appliqués contre le diaphragme, plus gros à droite.
    ellipsoide([0.1, 1.12, -0.1], [0.1, 0.17, 0.12], { k: 0.03 }),
    ellipsoide([0.12, 1.0, 0.02], [0.085, 0.1, 0.12], { k: 0.03 }),
    ellipsoide([0.12, 1.02, 0.12], [0.075, 0.09, 0.075], { k: 0.03 }),
    ellipsoide(DOME[0], DOME[1].map((v) => v - 0.012), { op: '&', k: 0.01 }),
    ellipsoide([-0.03, 1.1, 0.03], [0.13, 0.17, 0.2], { op: '-', k: 0.02 }),
    cone([0.17, 0.93, 0.055], [0.1, 1.06, 0.06], 0.005, 0.005, { op: '-', k: 0.012 }),
    cone([0.17, 0.93, -0.03], [0.1, 1.06, -0.035], 0.005, 0.005, { op: '-', k: 0.012 }),
  ];
}
const rate = [semer([[-0.17, 1.28, 0.205], [-0.15, 1.18, 0.232], [-0.1, 1.07, 0.232], [-0.04, 0.99, 0.21]], 9).map(({ p, t }) => ellipsoide(p, [0.05 - 0.026 * t, 0.05 - 0.02 * t, 0.017], { rot: [0.12, 0, 0], k: 0.02 }))];
/** Anses de l'intestin grêle : lacets serrés, un peu irréguliers, dans le flanc gauche. */
function grele() {
  const pts = [[0.04, 1.11, -0.07]];
  for (let i = 0; i < 9; i++) {
    const x = -0.12 - i * 0.047;
    const b = i % 2;
    const y0 = 1.235 - 0.006 * i;
    const y1 = 1.075 + 0.012 * Math.sin(i * 2.1);
    const z = 0.155 + 0.035 * Math.sin(i * 1.7);
    pts.push([x, b ? y1 : y0, z], [x - 0.012, (y0 + y1) / 2, z + 0.03 * Math.cos(i * 2.3)], [x - 0.022, b ? y0 : y1, z - 0.02]);
  }
  pts.push([-0.52, 1.16, 0.02], [-0.45, 1.18, -0.1]);
  return [conduit(pts, 0.0225, { k: 0.002 }, 190)];
}
const caecum = [bosses([[-0.44, 1.24, -0.12], [-0.46, 1.14, -0.17], [-0.36, 1.0, -0.17], [-0.18, 0.92, -0.12], [0.02, 0.89, -0.05]], (t) => 0.1 - 0.055 * t, 13)];
function colon() {
  // Gros côlon replié en deux étages : ventral bosselé, courbure pelvienne étroite, dorsal large.
  return [
    bosses([[-0.38, 1.1, -0.1], [-0.2, 0.99, -0.06], [0.0, 0.93, 0.0], [0.08, 0.915, 0.07], [-0.02, 0.92, 0.125], [-0.2, 0.92, 0.135], [-0.38, 0.955, 0.13], [-0.5, 1.02, 0.12]], (t) => 0.09 - 0.035 * t * t, 19),
    conduit([[-0.5, 1.02, 0.12], [-0.55, 1.075, 0.1], [-0.5, 1.1, 0.08], [-0.34, 1.05, 0.1], [-0.16, 1.03, 0.1], [-0.02, 1.02, 0.02], [-0.06, 1.08, -0.09], [-0.2, 1.17, -0.06]], (t) => 0.048 + 0.03 * Math.sin(Math.min(1, t * 1.25) * Math.PI), { k: 0.02 }, 26),
  ];
}
const rectum = [bosses([[-0.2, 1.17, -0.06], [-0.34, 1.23, 0.02], [-0.5, 1.22, 0.04], [-0.64, 1.25, 0.01], [-0.8, 1.28, 0], [-0.93, 1.305, 0]], (t) => 0.036 - 0.004 * t, 24)];
const rein = (s) => [ellipsoide([-0.25 - 0.03 * s, 1.275, 0.09 * s], [0.075, 0.032, 0.05], { k: 0.01 }), ellipsoide([-0.25 - 0.03 * s, 1.27, 0.038 * s], [0.02, 0.02, 0.016], { op: '-', k: 0.015 })];
const ureteres = COTES.map(([s]) => conduit([[-0.25 - 0.03 * s, 1.27, 0.045 * s], [-0.42, 1.245, 0.05 * s], [-0.6, 1.17, 0.045 * s], [-0.68, 1.13, 0.02 * s]], 0.0045, {}, 16));
const vessie = [ellipsoide([-0.63, 1.105, 0], [0.085, 0.052, 0.056], { rot: [0, 0, -0.1], k: 0.02 }), cone([-0.7, 1.11, 0], [-0.8, 1.13, 0], 0.02, 0.009, { k: 0.02 })];
const diaphragme = [
  groupe([ellipsoide(...DOME)], { decalage: 0.008 }),
  ellipsoide(DOME[0], DOME[1], { op: '-', k: 0.001 }),
  plan([0.03, 1.1, 0], [-1, -0.45, 0], { op: '&', k: 0.004 }),
  ellipsoide([0.1, 1.12, 0], [0.5, 0.262, 0.208], { op: '&', k: 0.006 }),
];
function cerveau() {
  const f = [];
  for (const [s] of COTES) f.push(ellipsoide(T(0.09, -0.004, 0.02 * s), [0.052, 0.036, 0.028], { rot: [0, 0, -0.715], k: 0.006 }));
  // Circonvolutions : sillons creusés ; cervelet et bulbe derrière.
  for (const [s] of COTES)
    for (let i = 0; i < 6; i++) f.push(conduit([T(0.05 + i * 0.016, 0.03, 0.012 * s), T(0.058 + i * 0.016, 0.02, 0.032 * s), T(0.05 + i * 0.016, 0.0, 0.05 * s)], 0.0026, { op: '-', k: 0.004 }, 8));
  f.push(ellipsoide(T(0.022, -0.008, 0), [0.024, 0.024, 0.028], { k: 0.004 }), conduit([T(0.04, -0.03, 0), T(-0.0, -0.036, 0), T(-0.03, -0.045, 0)], 0.0125, {}, 6));
  return f;
}
const moelle = [conduit([T(-0.03, -0.045, 0), [0.94, 1.755, 0], [0.83, 1.545, 0], [0.7, 1.36, 0], [0.59, 1.262, 0], [0.46, 1.303, 0], [0.25, 1.346, 0], [0, 1.353, 0], [-0.25, 1.373, 0], [-0.5, 1.4, 0]], (t) => 0.0098 - 0.003 * t, {}, 44)];

const CHEVAL_ORGANES = {
  nom: 'cheval-organes',
  pas: 5,
  erreur: 0.25,
  os: 'corps',
  pieces: [
    { id: 'cerveau', os: 'tete', pas: 2, couleur: nuance('#c98f86', '#dcb0a2', 40), lots: [{ formes: cerveau() }] },
    { id: 'moelle', pas: 3.5, couleur: '#d9c48e', lots: [{ formes: moelle }] },
    { id: 'trachee', pas: 2.6, erreur: 0.35, couleur: nuance('#c9b9ae', '#b58f88', 30), lots: [{ formes: trachee() }] },
    { id: 'poumons', couleur: nuance('#d08e8a', '#b76a68', 22), lots: COTES.map(([s]) => ({ formes: poumon(s) })) },
    { id: 'coeur', pas: 3, couleur: nuance('#7e1d1c', '#98332a', 14), lots: [{ formes: coeur() }, { formes: coronaires(), pas: 2, couleur: '#b98a4a' }] },
    { id: 'arteres', pas: 4, couleur: '#b3261f', lots: [{ formes: vaisseaux('arteres') }] },
    { id: 'veines', pas: 4, couleur: '#3b4f8f', lots: [{ formes: vaisseaux('veines') }] },
    { id: 'diaphragme', pas: 3.6, erreur: 0.4, couleur: ([x, y]) => teinter(hex('#cbb39b'), hex('#8c2f28'), Math.hypot((y - 1.1) * 4.4, 0) + (x < 0.1 ? 0.5 : 0)), lots: [{ formes: diaphragme }] },
    { id: 'oesophage', pas: 4, couleur: '#a8625a', lots: [{ formes: oesophage }] },
    { id: 'estomac', couleur: nuance('#c98d7c', '#b06a5e', 12), lots: [{ formes: estomac() }] },
    { id: 'foie', pas: 4.5, couleur: nuance('#5a221b', '#6f3024', 16), lots: [{ formes: foie() }] },
    { id: 'rate', couleur: nuance('#5a3550', '#6d4460', 16), lots: [{ formes: rate }] },
    { id: 'grele', pas: 4.2, couleur: nuance('#cf9184', '#b86f66', 18), lots: [{ formes: grele() }] },
    { id: 'caecum', couleur: nuance('#8f7f56', '#a8926a', 10), lots: [{ formes: caecum }] },
    { id: 'colon', couleur: nuance('#a3856a', '#8a6a58', 10), lots: [{ formes: colon() }] },
    { id: 'rectum', pas: 4.5, couleur: nuance('#a87768', '#94604f', 14), lots: [{ formes: rectum }] },
    { id: 'reins', pas: 3.5, couleur: nuance('#6b2a22', '#81382c', 16), lots: COTES.map(([s]) => ({ formes: rein(s) })) },
    { id: 'vessie', pas: 3.5, couleur: nuance('#d3b08c', '#c39a78', 14), lots: [{ formes: vessie }, { formes: ureteres, pas: 2.5 }] },
  ],
};
void Z;
export default CHEVAL_ORGANES;
