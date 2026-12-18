// Souris des champs sculptée (rongeur de la savane : rat à mamelles ou souris, Mastomys / Mus) :
// corps en poire, dos brun « agouti », ventre crème, museau pointu à truffe rose et coussinets à
// moustaches, grandes oreilles minces, yeux noirs saillants, pattes roses à doigts fins, longue
// queue écailleuse. Environ 8 cm sans la queue (8 cm de plus), 20 g. Mètres, sol à y = 0, tête
// vers +x. Os : corps, tête (elle flaire), queue (elle ondule).
import { cone, ellipsoide, scene, tube } from './sdf.js';
import { lisse } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_SOURIS = {
  corps: [0, 0.016, 0],
  tete: [0.03, 0.019, 0],
  queue: [-0.04, 0.012, 0],
};

function pattes(s) {
  const p = (e) => ({ os: 'corps', matiere: 'patte', douceur: 0.0006, ...e });
  const z = 0.0075 * s;
  const formes = [
    // Avant : bras sous le poitrail, poignet, main à quatre doigts.
    cone([0.023, 0.009, z], [0.027, 0.0028, 0.0085 * s], 0.0021, 0.0013, p({ matiere: undefined, k: 0.002 })),
    ellipsoide([0.0285, 0.0013, 0.0088 * s], [0.0022, 0.0011, 0.0018], p({ k: 0.0008 })),
  ];
  for (let k = 0; k < 4; k++) {
    const a = -0.55 + k * 0.37;
    const b = [0.029, 0.0011, 0.0088 * s];
    formes.push(cone(b, [b[0] + Math.cos(a) * 0.0032, 0.0006, b[2] + Math.sin(a) * 0.0032 * s], 0.0006, 0.00035, p({ k: 0.0004 })));
  }
  // Arrière : cuisse ronde dans le flanc, long pied posé à plat, cinq orteils.
  const zh = 0.0118 * s;
  formes.push(ellipsoide([-0.019, 0.011, 0.0105 * s], [0.0125, 0.009, 0.0062], { os: 'corps', k: 0.006 }));
  formes.push(cone([-0.022, 0.0028, zh], [-0.0075, 0.0013, 0.0128 * s], 0.0018, 0.0012, p({ k: 0.0012 })));
  for (let k = 0; k < 5; k++) {
    const a = -0.5 + k * 0.25;
    const b = [-0.0075, 0.0011, 0.0128 * s];
    const L = k === 0 ? 0.0022 : 0.0034;
    formes.push(cone(b, [b[0] + Math.cos(a) * L, 0.0006, b[2] + Math.sin(a) * L * s], 0.00062, 0.00035, p({ k: 0.0004 })));
  }
  return formes;
}

function formes() {
  const c = (e) => ({ os: 'corps', ...e });
  const t = (e) => ({ os: 'tete', ...e });
  const nu = (e) => t({ douceur: 0.0005, ...e });
  return [
    // Corps en poire : croupe large, flancs, poitrail.
    ellipsoide([-0.017, 0.0172, 0], [0.025, 0.0172, 0.0172], c({ k: 0.01 })),
    ellipsoide([0.004, 0.0172, 0], [0.0225, 0.0146, 0.0145], c({ k: 0.012 })),
    ellipsoide([-0.008, 0.0255, 0], [0.024, 0.0095, 0.0118], c({ k: 0.012 })),
    ellipsoide([0.021, 0.0158, 0], [0.0155, 0.0118, 0.0118], c({ k: 0.01 })),
    // Tête : crâne, museau pointu, coussinets à moustaches, truffe rose ; bouche.
    ellipsoide([0.035, 0.019, 0], [0.0138, 0.0108, 0.0099], t({ k: 0.008, douceur: 0.004 })),
    ellipsoide([0.0385, 0.0232, 0], [0.008, 0.0055, 0.0072], t({ k: 0.004 })),
    cone([0.038, 0.0172, 0], [0.0525, 0.0136, 0], 0.0086, 0.0027, t({ k: 0.004 })),
    COTES.map(([s]) => ellipsoide([0.0465, 0.0132, 0.0039 * s], [0.0058, 0.0042, 0.0038], t({ k: 0.002 }))),
    ellipsoide([0.0534, 0.0137, 0], [0.0017, 0.0016, 0.0021], nu({ matiere: 'nez', k: 0.001 })),
    ellipsoide([0.0505, 0.0103, 0], [0.0042, 0.0004, 0.0025], t({ op: '-', k: 0.0004 })),
    // Paupières (bourrelet autour de l'œil).
    COTES.map(([s]) => ellipsoide([0.0402, 0.0214, 0.0076 * s], [0.0036, 0.0033, 0.0021], t({ k: 0.0015 }))),
    // Grandes oreilles rondes et minces, pavillon creusé vers l'avant.
    COTES.map(([s]) => [
      ellipsoide([0.0305, 0.0305, 0.0088 * s], [0.0059, 0.0068, 0.0012], nu({ matiere: 'oreille', rot: [0.45 * s, 0.55 * s, 0], k: 0.0025 })),
      ellipsoide([0.0314, 0.0305, 0.0093 * s], [0.0046, 0.0055, 0.0008], t({ rot: [0.45 * s, 0.55 * s, 0], op: '-', k: 0.0006 })),
    ]),
    COTES.map(([s]) => pattes(s)),
    // Queue longue, fine, effilée, posée au sol en courbe.
    tube(
      [
        [-0.04, 0.0118, 0],
        [-0.052, 0.0066, 0.001],
        [-0.066, 0.0032, 0.005],
        [-0.084, 0.0023, 0.0095],
        [-0.103, 0.002, 0.005],
        [-0.12, 0.0016, -0.005],
      ],
      [0.0026, 0.0021, 0.0017, 0.0013, 0.001, 0.0006],
      { os: 'queue', matiere: 'queue', k: 0.0015, douceur: 0.003 },
    ),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  dos: hex('#5b4939'),
  raie: hex('#46382b'),
  flanc: hex('#7f664f'),
  ventre: hex('#e2d8c7'),
  nez: hex('#cf8e8a'),
  oreille: hex('#b88a80'),
  patte: hex('#d2aca2'),
  queue: hex('#a8877b'),
};
const T = TEINTES;

function couleur([x, y, z], mat, n) {
  // Dos brun agouti (raie plus sombre), flancs plus fauves, ventre crème à limite nette.
  let c = mix(T.flanc, T.dos, lisse(0.2, 0.75, n[1]));
  c = mix(c, T.raie, lisse(0.006, 0.0, Math.abs(z)) * lisse(0.5, 0.9, n[1]) * 0.6);
  const ventre = lisse(-0.05, -0.45, n[1] + 0.25 * lisse(0.03, 0.05, x)) * lisse(0.012, 0.006, y);
  c = mix(c, T.ventre, ventre);
  // Museau un peu plus clair, poils tiquetés (pointes claires et sombres).
  c = mix(c, T.flanc, lisse(0.044, 0.05, x) * 0.5);
  const g = 0.07 * Math.sin(x * 2300 + Math.sin(z * 1900) * 3) * Math.sin(y * 2100 + z * 800);
  c = c.map((v) => v * (1 + g));
  if (mat.nez) c = mix(c, T.nez, mat.nez);
  if (mat.oreille) c = mix(c, T.oreille, mat.oreille);
  if (mat.patte) c = mix(c, T.patte, mat.patte);
  if (mat.queue) {
    // Anneaux d'écailles de la queue, dessus plus sombre.
    const anneau = lisse(0.6, 1, Math.sin(x * 4200));
    c = mix(c, mix(mix(T.queue, T.dos, lisse(0.3, 0.9, n[1]) * 0.45), T.raie, anneau * 0.25), mat.queue);
  }
  return c;
}

const SOURIS = {
  nom: 'souris',
  pas: 0.22,
  triangles: 16000,
  erreur: 0.0002,
  os: Object.keys(OS_SOURIS),
  matieres: ['poil', 'nez', 'oreille', 'patte', 'queue'],
  occlusion: { pas: 0.0012, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0015 },
  formes,
  couleur,
};
export default SOURIS;

export { formes };
export function champ() {
  return scene(formes());
}
