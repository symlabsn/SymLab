// Organes internes du tilapia du Nil (mètres, repère de ../tilapia.js) : branchies rouges sous
// l'opercule (quatre arcs de chaque côté), cœur juste derrière elles, foie, estomac en sac, très
// long intestin enroulé (il mange des algues), vessie gazeuse sous la colonne, reins, gonades.
import { cone, ellipsoide } from '../sdf.js';
import { COTES, Z, add, conduit, courbe } from './outils.js';
import { nuance } from './oiseau.js';

const pas = 0.75;
const branchies = [];
const arcs = [];
for (const [s] of COTES)
  for (let i = 0; i < 4; i++) {
    const dx = -i * 0.0054;
    const pts = [[0.1005 + dx, 0.0105 - i * 0.0008, 0.0072 * s], [0.0965 + dx, 0.0, (0.0128 + i * 0.0002) * s], [0.099 + dx, -0.0135, 0.0118 * s], [0.108 + dx, -0.0225, 0.0058 * s]];
    arcs.push({ formes: conduit(pts, 0.00125, { k: 0.0004 }, 14) });
    // Double rangée de filaments fins : c'est là que l'oxygène passe dans le sang.
    const c = courbe(pts);
    const f = [];
    const N = 30;
    for (let k = 0; k < N; k++) {
      const u = 0.03 + (0.94 * k) / (N - 1);
      const p = c.pos(u);
      const L = 0.0092 * Math.sin(Math.PI * (0.12 + 0.76 * u));
      f.push(cone(p, add(p, [-L * 0.92, -L * 0.3, 0.0012 * s]), 0.00052, 0.00034, { aplat: [[0, 1, 0], 0.7], k: 0.00005 }));
    }
    branchies.push({ formes: f });
  }
const coeur = [
  ellipsoide([0.0815, -0.0302, 0], [0.0062, 0.0052, 0.0052], { rot: [0, 0, 0.3], k: 0.001 }),
  ellipsoide([0.0755, -0.0262, 0.001], [0.0044, 0.0044, 0.0058], { k: 0.001 }),
];
const bulbe = [cone([0.0868, -0.0292, 0], [0.0925, -0.0268, 0], 0.0029, 0.0011, { k: 0.001 }), conduit([[0.0925, -0.0268, 0], [0.101, -0.0225, 0], [0.11, -0.0195, 0]], 0.001, {}, 8)];
const aorte = [conduit([[0.094, 0.0075, 0], [0.075, 0.0075, 0], [0.04, 0.0085, 0], [-0.03, 0.0052, 0], [-0.09, -0.0016, 0]], (u) => 0.0011 - 0.0005 * u, {}, 26)];
const foie = [
  ellipsoide([0.057, -0.0195, 0.0085], [0.0165, 0.0105, 0.0052], { rot: [0, 0, 0.25], k: 0.003 }),
  ellipsoide([0.0395, -0.0165, 0.0112], [0.0165, 0.0062, 0.0036], { rot: [0, 0, 0.12], k: 0.003 }),
  ellipsoide([0.057, -0.0195, -0.0075], [0.014, 0.0095, 0.005], { k: 0.003 }),
];
const bile = [ellipsoide([0.0345, -0.0262, 0.0088], [0.0046, 0.0036, 0.0034], { k: 0.001 })];
const estomac = [conduit([[0.0735, -0.0075, 0.001], [0.0605, -0.0085, 0.003], [0.0445, -0.0065, 0.0055], [0.031, -0.0075, 0.0068]], (u) => 0.0024 + 0.0038 * Math.sin(Math.PI * Math.min(1, u * 0.75)), { k: 0.002 }, 14)];
/** Intestin en spirale plate, plusieurs tours, puis il rejoint l'anus. */
function intestin() {
  const pts = [[0.031, -0.0085, 0.0068]];
  const [cx, cy] = [0.0135, -0.0205];
  const tours = 4.6;
  const n = 60;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = 0.7 + u * tours * 2 * Math.PI;
    const r = 1 - 0.8 * u;
    pts.push([cx + 0.0215 * r * Math.cos(a), cy + 0.0148 * r * Math.sin(a), 0.0112 - 0.0025 * r]);
  }
  pts.push([0.006, -0.0215, 0.005], [-0.006, -0.0285, 0.0015], [-0.0165, -0.0385, 0]);
  return [conduit(pts, 0.0018, { k: 0.0002 }, 250)];
}
const vessie = [
  ellipsoide([0.033, -0.0002, 0], [0.036, 0.0064, 0.0088], { rot: [0, 0, 0.08], k: 0.003 }),
  ellipsoide([0.0, -0.003, 0], [0.0175, 0.0046, 0.0062], { rot: [0, 0, 0.12], k: 0.004 }),
];
const reins = COTES.map(([s]) => conduit([[0.076, 0.0072, 0.0028 * s], [0.04, 0.0078, 0.0022 * s], [0.0, 0.0058, 0.0016 * s], [-0.0155, 0.0022, 0.001 * s]], (u) => 0.0028 - 0.0016 * u, { aplat: [[0, 1, 0], 0.55], k: 0.001 }, 20));
const gonades = COTES.map(([s]) => ({ formes: conduit([[0.02, -0.0095, 0.0045 * s], [0.0, -0.0125, 0.0052 * s], [-0.0125, -0.021, 0.0034 * s], [-0.0168, -0.0335, 0.001 * s]], (u) => 0.0028 - 0.0018 * u * u, { k: 0.001 }, 14) }));
const cerveau = [
  COTES.map(([s]) => [ellipsoide([0.1035, 0.0225, 0.0021 * s], [0.0036, 0.003, 0.0025], { k: 0.0004 }), ellipsoide([0.1095, 0.0198, 0.0014 * s], [0.0028, 0.0021, 0.0018], { k: 0.0004 }), conduit([[0.107, 0.0195, 0.0014 * s], [0.115, 0.0165, 0.005 * s], [0.119, 0.0145, 0.0078 * s]], 0.0006, {}, 7)]),
  ellipsoide([0.0975, 0.0232, 0], [0.0032, 0.0032, 0.0026], { k: 0.0005 }),
];
const moelle = [conduit([[0.0965, 0.0225, 0], [0.087, 0.0165, 0], [0.076, 0.0135, 0], [0.05, 0.0152, 0], [0.015, 0.014, 0], [-0.025, 0.0108, 0], [-0.065, 0.006, 0], [-0.09, 0.003, 0]], (u) => 0.0014 - 0.0009 * u, {}, 36)];
void Z;

const TILAPIA_ORGANES = {
  nom: 'tilapia-organes',
  pas,
  erreur: 0.3,
  os: 'corps',
  pieces: [
    { id: 'branchies', os: 'tete', pas: 0.36, erreur: 0.5, couleur: nuance('#c22a20', '#a01c18', 260), lots: [...branchies, ...arcs.map((a) => ({ ...a, couleur: '#e0c9b4' }))] },
    { id: 'coeur', pas: 0.4, couleur: nuance('#8a1f1c', '#a5352c', 260), lots: [{ formes: coeur }, { formes: bulbe, couleur: '#d9b9a6' }] },
    { id: 'aorte', pas: 0.4, couleur: '#b3261f', lots: [{ formes: aorte }] },
    { id: 'foie', pas: 0.6, couleur: nuance('#8c4a2e', '#a35d38', 220), lots: [{ formes: foie }] },
    { id: 'bile', pas: 0.4, couleur: '#5e8a34', lots: [{ formes: bile }] },
    { id: 'estomac', pas: 0.5, couleur: nuance('#d2a08a', '#bd8570', 220), lots: [{ formes: estomac }] },
    { id: 'intestin', pas: 0.42, couleur: nuance('#8f8a5c', '#a59a70', 160), lots: [{ formes: intestin() }] },
    { id: 'vessie-gazeuse', pas: 0.6, couleur: nuance('#dcdfe2', '#c3cad0', 160), lots: [{ formes: vessie }] },
    { id: 'reins', pas: 0.5, couleur: nuance('#5c1d1a', '#74302a', 220), lots: [{ formes: reins }] },
    { id: 'gonades', pas: 0.5, couleur: nuance('#e3b15a', '#d59c48', 260), lots: gonades },
    { id: 'cerveau', os: 'tete', pas: 0.36, couleur: nuance('#d9a79b', '#e4bdb0', 400), lots: [{ formes: cerveau }] },
    { id: 'moelle', pas: 0.45, couleur: '#e0cb95', lots: [{ formes: moelle }] },
  ],
};
export default TILAPIA_ORGANES;
