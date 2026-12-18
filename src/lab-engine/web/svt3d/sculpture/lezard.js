// Margouillat sculpté (agame des colons, Agama agama), mâle en livrée : grosse tête triangulaire
// aux joues musclées, oreille (tympan) bordée d'épines, petite crête sur la nuque, corps aplati,
// pattes longues à cinq doigts griffus, queue fine et très longue. Environ 38 cm du museau au
// bout de la queue. Mètres, sol à y = 0, museau vers +x ; la colonne suit celle du squelette de
// radiographie (SQUELETTE_MARGOUILLAT, plus bas). La femelle est recolorée par le site.
import { cone, ellipsoide, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Y = [0, 1, 0];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_LEZARD = {
  corps: [0.0, 0.035, 0],
  tete: [0.126, 0.038, 0],
  queue1: [-0.075, 0.027, 0],
  queue2: [-0.2, 0.015, 0.018],
};

/** Colonne (museau → bout de la queue) et demi-largeur, demi-hauteur du corps le long d'elle. */
const COLONNE = [
  [0.124, 0.038, 0],
  [0.1, 0.039, 0],
  [0.07, 0.039, 0],
  [0.03, 0.037, 0],
  [-0.01, 0.034, 0],
  [-0.045, 0.031, 0],
  [-0.075, 0.027, 0.002],
  [-0.11, 0.023, 0.008],
  [-0.14, 0.02, 0.013],
  [-0.18, 0.016, 0.018],
  [-0.22, 0.013, 0.02],
  [-0.26, 0.011, 0.016],
  [-0.3, 0.009, 0.005],
  [-0.34, 0.008, -0.008],
  [-0.38, 0.007, -0.02],
];
const SECTION = [
  [0.0125, 0.0105],
  [0.0145, 0.0112],
  [0.019, 0.0128],
  [0.0228, 0.0138],
  [0.0235, 0.0135],
  [0.0205, 0.0122],
  [0.0125, 0.0098],
  [0.0092, 0.0078],
  [0.0075, 0.0066],
  [0.006, 0.0055],
  [0.0049, 0.0045],
  [0.0039, 0.0036],
  [0.003, 0.0028],
  [0.002, 0.0019],
  [0.0007, 0.0007],
];

function osColonne(x) {
  if (x > 0.118) return 'tete';
  if (x > -0.075) return 'corps';
  if (x > -0.2) return 'queue1';
  return 'queue2';
}

/** Articulations d'une patte du côté s (±1) et doigts [direction, longueur]. */
function articulations(s, avant) {
  const z = (v) => v * s;
  if (avant) {
    const [epaule, coude, poignet, main] = [[0.075, 0.034, z(0.012)], [0.085, 0.03, z(0.045)], [0.095, 0.012, z(0.055)], [0.099, 0.0035, z(0.059)]];
    const doigts = [0, 1, 2, 3, 4].map((k) => [0.95 - k * 0.42, [0.006, 0.0105, 0.0135, 0.0125, 0.008][k]]);
    return { epaule, coude, poignet, main, doigts };
  }
  const [hanche, genou, cheville, pied] = [[-0.055, 0.03, z(0.011)], [-0.03, 0.03, z(0.055)], [-0.05, 0.012, z(0.07)], [-0.057, 0.0035, z(0.073)]];
  // Quatrième orteil le plus long, comme chez tous les agames.
  const doigts = [0, 1, 2, 3, 4].map((k) => [1.15 - k * 0.36, [0.007, 0.012, 0.017, 0.024, 0.012][k]]);
  return { hanche, genou, cheville, pied, doigts };
}

function patte(s, avant) {
  const c = (e) => ({ os: 'corps', ...e });
  const p = (e) => c({ matiere: 'patte', ...e });
  const f = [];
  if (avant) {
    const { epaule, coude, poignet, main, doigts } = articulations(s, true);
    f.push(cone(epaule, coude, 0.0072, 0.0052, c({ k: 0.006 })));
    f.push(cone(coude, poignet, 0.005, 0.0034, p({ k: 0.003 })));
    f.push(cone(poignet, main, 0.0031, 0.0026, p({ k: 0.002 })));
    // Main : cinq doigts écartés vers l'avant et le dehors.
    for (const [a, L] of doigts) f.push(...doigt(main, a, L, s, 0.0013));
  } else {
    const { hanche, genou, cheville, pied, doigts } = articulations(s, false);
    f.push(cone(hanche, genou, 0.0105, 0.0066, c({ k: 0.008 })));
    f.push(cone(genou, cheville, 0.0064, 0.0038, p({ k: 0.003 })));
    f.push(cone(cheville, pied, 0.0035, 0.003, p({ k: 0.002 })));
    // Pied à cinq orteils.
    for (const [a, L] of doigts) f.push(...doigt(pied, a, L, s, 0.0015));
  }
  return f;
}

/** Doigt posé au sol : direction a (0 = vers +x, + vers le dehors), longueur L, griffe. */
function doigt(base, a, L, s, r) {
  const d = [Math.cos(a), 0, Math.sin(a) * s];
  const at = (u, y) => [base[0] + d[0] * L * u, y, base[2] + d[2] * L * u];
  const p = { os: 'corps', matiere: 'patte', douceur: 0.0008 };
  const bout = at(1, r * 0.9);
  const griffe = [bout[0] + d[0] * 0.0028, 0.0004, bout[2] + d[2] * 0.0028];
  return [
    cone(at(0, base[1]), at(0.5, r * 1.05), r * 1.1, r * 0.9, { ...p, k: 0.0012 }),
    cone(at(0.5, r * 1.05), bout, r * 0.9, r * 0.7, { ...p, k: 0.0008 }),
    cone(bout, griffe, r * 0.55, 0.00025, { ...p, matiere: 'griffe', k: 0.0004 }),
  ];
}

function tete() {
  const t = (e) => ({ os: 'tete', ...e });
  const f = [
    // Crâne, joues musclées larges en arrière, museau, mâchoire et gorge.
    ellipsoide([0.148, 0.0388, 0], [0.025, 0.0096, 0.0118], t({ k: 0.006 })),
    cone([0.15, 0.0368, 0], [0.1715, 0.032, 0], 0.0098, 0.0052, t({ aplat: [Y, 0.66], k: 0.006 })),
    ellipsoide([0.147, 0.0288, 0], [0.023, 0.0072, 0.0106], t({ k: 0.006 })),
    ellipsoide([0.132, 0.03, 0], [0.012, 0.009, 0.0098], t({ k: 0.006 })),
  ];
  for (const [s] of COTES) {
    f.push(ellipsoide([0.134, 0.0342, 0.0092 * s], [0.015, 0.0098, 0.009], t({ k: 0.005 })));
    // Paupières et arcade au-dessus de l'œil.
    f.push(ellipsoide([0.1555, 0.0418, 0.0088 * s], [0.0056, 0.0046, 0.0034], t({ k: 0.002 })));
    f.push(ellipsoide([0.1545, 0.0452, 0.0074 * s], [0.0068, 0.0014, 0.0032], t({ rot: [0, 0, -0.1], k: 0.0025 })));
    // Fente de la bouche, narine, tympan creusé et ses épines.
    f.push(cone([0.1735, 0.0298, 0.003 * s], [0.127, 0.0302, 0.0152 * s], 0.0007, 0.0007, t({ op: '-', k: 0.0005 })));
    f.push(ellipsoide([0.168, 0.0354, 0.0046 * s], [0.0013, 0.0011, 0.0011], t({ op: '-', k: 0.0004 })));
    f.push(ellipsoide([0.1255, 0.0368, 0.0142 * s], [0.0028, 0.0034, 0.0016], t({ op: '-', k: 0.0008 })));
    for (const [dy, dx] of [[0.0055, 0.002], [0.0062, -0.0018], [-0.005, 0.0015]]) {
      const b = [0.1255 + dx, 0.0372 + dy, 0.0138 * s];
      f.push(cone(b, [b[0] - 0.0028, b[1] + Math.sign(dy) * 0.0022, b[2] + 0.0018 * s], 0.0011, 0.0002, t({ k: 0.0006 })));
    }
  }
  // Crête de la nuque : petites épines sur la ligne du dos.
  for (let x = 0.128; x > 0.088; x -= 0.0065) f.push(cone([x, 0.0485, 0], [x - 0.002, 0.0525, 0], 0.0011, 0.0002, { os: x > 0.118 ? 'tete' : 'corps', k: 0.0007 }));
  return f;
}

/**
 * Squelette de radiographie (format de Squelette, especes.jsx) : vertèbres le long de la même
 * colonne que la peau, crâne, ceintures, os des pattes et phalanges sur les mêmes articulations.
 */
export const SQUELETTE_MARGOUILLAT = (() => {
  const os = [];
  const phalanges = (base, doigts, s) => {
    for (const [a, L] of doigts) os.push([[[base[0], base[1] * 0.8, base[2]], [base[0] + Math.cos(a) * L * 0.95, 0.0012, base[2] + Math.sin(a) * L * 0.95 * s]], 0.00045]);
  };
  for (const [s] of COTES) {
    const av = articulations(s, true);
    os.push([[[0.08, 0.037, 0.003 * s], [0.077, 0.032, 0.009 * s], av.epaule], 0.0013]);
    os.push([[av.epaule, av.coude], 0.0019]);
    os.push([[av.coude, av.poignet, av.main], 0.0014]);
    phalanges(av.main, av.doigts, s);
    const ar = articulations(s, false);
    os.push([[[-0.04, 0.032, 0.002 * s], [-0.05, 0.03, 0.008 * s], ar.hanche], 0.0014]);
    os.push([[ar.hanche, ar.genou], 0.0022]);
    os.push([[ar.genou, ar.cheville, ar.pied], 0.0016]);
    phalanges(ar.pied, ar.doigts, s);
  }
  return {
    vertebres: [COLONNE.slice(1).map(([x, y, z]) => [x, y + (x > -0.075 ? 0.002 : 0), z]), 44, 0.0034],
    crane: [[0.148, 0.036, 0], [0.024, 0.0075, 0.0095]],
    os,
  };
})();

function formes() {
  const f = [];
  // Corps et queue : cônes aplatis le long de la colonne, chacun porté par son os.
  for (let i = 0; i < COLONNE.length - 1; i++) {
    const a = COLONNE[i];
    const b = COLONNE[i + 1];
    const [wa, ha] = SECTION[i];
    const [wb, hb] = SECTION[i + 1];
    f.push(cone(a, b, wa, wb, { os: osColonne((a[0] + b[0]) / 2), aplat: [Y, ((ha / wa + hb / wb) / 2) * 0.95], k: i < 6 ? 0.012 : 0.004, douceur: 0.01 }));
  }
  // Épaules et bassin un peu saillants.
  f.push(ellipsoide([0.078, 0.037, 0], [0.02, 0.0125, 0.0185], { os: 'corps', k: 0.01 }));
  f.push(ellipsoide([-0.048, 0.031, 0], [0.022, 0.0115, 0.0165], { os: 'corps', k: 0.01 }));
  f.push(tete());
  for (const [s] of COTES) f.push(patte(s, true), patte(s, false));
  return f;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  tete: hex('#d9592a'),
  calotte: hex('#e9853a'),
  gorge: hex('#eea766'),
  dos: hex('#1a2246'),
  flanc: hex('#25366b'),
  ventre: hex('#6f7896'),
  queueBase: hex('#a9b4c8'),
  queueOrange: hex('#df8a3c'),
  queueBout: hex('#2b221d'),
  patte: hex('#2b3f80'),
  griffe: hex('#3a3028'),
};
const T = TEINTES;

/** Position le long de l'animal (0 museau, 1 bout de la queue), d'après x. */
export const longueurRel = (x) => (0.178 - x) / 0.558;

function couleur([x, y, z], mat, n) {
  const t = longueurRel(x);
  // Corps bleu nuit (dos plus sombre), ventre bleu gris ; tête et cou orange vif.
  let c = mix(T.flanc, T.dos, lisse(0.3, 0.85, n[1]));
  c = mix(c, T.ventre, lisse(-0.2, -0.7, n[1]));
  const tete = lisse(0.112, 0.124, x);
  let ct = mix(T.tete, T.calotte, lisse(0.2, 0.8, n[1]));
  ct = mix(ct, T.gorge, lisse(-0.2, -0.7, n[1]));
  c = mix(c, ct, tete);
  // Queue : base pâle, milieu orange, bout sombre.
  if (x < -0.075) {
    let cq = mix(T.queueBase, T.queueOrange, lisse(0.54, 0.6, t));
    cq = mix(cq, T.queueBout, lisse(0.84, 0.93, t));
    c = mix(c, cq, lisse(-0.07, -0.09, x));
  }
  // Petites taches bleu clair sur les flancs.
  const point = lisse(0.75, 0.95, Math.sin(x * 900) * Math.sin(y * 1300 + z * 700)) * lisse(0.6, 0.1, Math.abs(n[1])) * (1 - tete) * lisse(-0.08, -0.06, x);
  c = mix(c, hex('#5a73b0'), point * 0.6);
  if (mat.patte) c = mix(c, mix(T.patte, T.dos, 0.35), mat.patte);
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  // Écailles carénées : léger grain.
  const g = 0.06 * Math.sin(x * 2600 + Math.sin(z * 2000) * 2) * Math.sin(z * 2400 + y * 900);
  return c.map((v) => v * (1 + g));
}

const LEZARD = {
  nom: 'lezard',
  pas: 0.4,
  triangles: 24000,
  erreur: 0.0003,
  os: Object.keys(OS_LEZARD),
  matieres: ['peau', 'patte', 'griffe'],
  occlusion: { pas: 0.002, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.004 },
  formes,
  couleur,
};
export default LEZARD;

export { formes };
export function champ() {
  return scene(formes());
}
