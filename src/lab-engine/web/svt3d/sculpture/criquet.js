// Criquet sculpté (type criquet pèlerin, phase solitaire) : tête à face verticale et gros yeux
// composés, antennes courtes, pronotum en selle à carène médiane, élytres (ailes antérieures)
// tachetées repliées en toit au-dessus de l'abdomen et le dépassant, pattes avant et
// intermédiaires courtes, pattes sauteuses aux fémurs renflés (dessin en arêtes de poisson) et
// tibias rougeâtres repliés dessous. Environ 6 cm, ailes comprises. Mètres, sol à y = 0, tête
// vers +x.
import { cone, ellipsoide, groupe, plan, scene, tube } from './sdf.js';
import { semer } from './anatomie/outils.js';
import { lisse, perlin2 } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

/** Pattes sauteuses : hanche, genou, cheville, bout du tarse (côté gauche, z > 0). */
export const SAUTEUSE = {
  hanche: [0.0035, 0.0072, 0.0042],
  genou: [-0.0165, 0.0168, 0.0084],
  cheville: [-0.0042, 0.0012, 0.0101],
  tarse: [0.0032, 0.0004, 0.0105],
};
const z = (p, s) => [p[0], p[1], p[2] * s];

export const OS_CRIQUET = {
  corps: [0.008, 0.01, 0],
  tete: [0.0235, 0.0118, 0],
  antenneG: [0.0298, 0.0152, 0.0013],
  antenneD: [0.0298, 0.0152, -0.0013],
  femurG: SAUTEUSE.hanche,
  femurD: z(SAUTEUSE.hanche, -1),
  tibiaG: SAUTEUSE.genou,
  tibiaD: z(SAUTEUSE.genou, -1),
};

const OEIL = [0.0271, 0.0146, 0.0034];

function tete() {
  const t = (e) => ({ os: 'tete', ...e });
  return [
    // Capsule de la tête, face verticale, pièces buccales dessous.
    ellipsoide([0.0258, 0.0119, 0], [0.0047, 0.0064, 0.0037], t({ rot: [0, 0, 0.18], k: 0.0015 })),
    ellipsoide([0.0281, 0.0062, 0], [0.0016, 0.0015, 0.0021], t({ matiere: 'bouche', k: 0.001 })),
    COTES.map(([s]) => ellipsoide([0.028, 0.0056, 0.0017 * s], [0.0007, 0.0009, 0.0006], t({ matiere: 'bouche', k: 0.0004 }))),
    // Yeux composés, ovales, sur le haut des côtés.
    COTES.map(([s]) => ellipsoide(z(OEIL, s), [0.0021, 0.0029, 0.001], t({ matiere: 'oeil', rot: [0, 0, -0.25], k: 0.0008 }))),
    // Carène entre les antennes (front).
    ellipsoide([0.0302, 0.0128, 0], [0.0007, 0.0026, 0.0009], t({ k: 0.0008 })),
  ];
}

function antenne(s, nom) {
  const pts = [[0.0298, 0.0152, 0.0013], [0.0335, 0.0183, 0.0034], [0.0378, 0.0207, 0.006], [0.0418, 0.022, 0.0084], [0.0452, 0.0224, 0.0101]].map((p) => z(p, s));
  return tube(pts, [0.00038, 0.00032, 0.00028, 0.00025, 0.0002], { os: `antenne${nom}`, matiere: 'antenne', k: 0.00015 });
}

function pronotum() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    // Thorax sous le pronotum.
    ellipsoide([0.0132, 0.0097, 0], [0.0086, 0.0055, 0.0044], c({ k: 0.002 })),
    // Pronotum : bouclier en selle posé sur le thorax (bords nets), lobes latéraux au bord
    // inférieur droit, bord arrière avancé en angle obtus sur la base des ailes.
    groupe(
      [
        ellipsoide([0.0152, 0.0103, 0], [0.0079, 0.0062, 0.0046], { k: 0.001 }),
        plan([0.0226, 0, 0], [1, 0, -0.0], { op: '&', k: 0.0006 }),
        plan([0.0088, 0.0, 0], [-1, 0, 0], { op: '&', k: 0.0006 }),
        plan([0.0088, 0.0, 0.0], [-0.55, 0, 0.84], { op: '&', k: 0.0008 }),
        plan([0.0088, 0.0, 0.0], [-0.55, 0, -0.84], { op: '&', k: 0.0008 }),
        plan([0, 0.0066, 0], [0, -1, 0], { op: '&', k: 0.0005 }),
      ],
      c({ decalage: 0.00045, matiere: 'pronotum', k: 0.00025 }),
    ),
    // Carène médiane et deux sillons en travers du dessus.
    ellipsoide([0.0156, 0.0168, 0], [0.0066, 0.0006, 0.00045], c({ matiere: 'carene', k: 0.0006 })),
    [0.0172, 0.0137].map((x) => ellipsoide([x, 0.0172, 0], [0.00025, 0.0009, 0.0058], c({ op: '-', k: 0.0004 }))),
  ];
}

function abdomen({ femelle = false, larve = 0, ponte = false } = {}) {
  const c = (e) => ({ os: 'corps', ...e });
  const f = [];
  if (ponte) {
    // Pondeuse : l'abdomen s'étire et s'enfonce dans le sol ; une membrane claire entre les anneaux.
    const pts = semer([[0.004, 0.0094, 0], [-0.006, 0.0068, 0], [-0.0118, -0.002, 0], [-0.0138, -0.02, 0], [-0.0146, -0.045, 0], [-0.015, -0.074, 0]], 34);
    pts.forEach(({ p, t }, i) => f.push(ellipsoide(p, [0.0024, 0.0024, 0.0044 - 0.0014 * t].map((r, q) => (q < 2 ? 0.0043 - 0.0014 * t : r) * (i % 3 === 2 ? 0.84 : 1)), c({ matiere: 'abdomen', k: 0.0016 }))));
    for (const s of [1, -1]) f.push(cone([-0.0146, -0.0745, 0.0011 * s], [-0.0172, -0.0788, 0.0021 * s], 0.0011, 0.0002, c({ matiere: 'valve', k: 0.0004 })), cone([-0.0152, -0.0745, 0.001 * s], [-0.0138, -0.079, 0.002 * s], 0.001, 0.0002, c({ matiere: 'valve', k: 0.0004 })));
    return f;
  }
  if (femelle) {
    // Femelle : abdomen plus long et plus large, terminé par quatre valves dures (tarière).
    for (let i = 0; i < 10; i++) {
      const r = 0.0051 - i * 0.00027;
      f.push(ellipsoide([0.0045 - i * 0.0034, 0.0092 - i * 0.00042, 0], [0.0027, r * 0.98, r], c({ matiere: 'abdomen', k: 0.001 })));
    }
    for (const s of [1, -1]) f.push(cone([-0.0275, 0.0062, 0.001 * s], [-0.0338, 0.0083, 0.0013 * s], 0.0013, 0.0002, c({ matiere: 'valve', k: 0.0004 })), cone([-0.0275, 0.0042, 0.001 * s], [-0.0332, 0.0026, 0.0012 * s], 0.0012, 0.0002, c({ matiere: 'valve', k: 0.0004 })));
    return f;
  }
  if (larve) {
    const e = larve === 1 ? 0.0021 : 0.0026;
    for (let i = 0; i < 10; i++) {
      const r = (larve === 1 ? 0.0043 : 0.0046) - i * 0.0003;
      f.push(ellipsoide([0.0045 - i * e, 0.0098 + i * 0.00012, 0], [e * 0.86, r * 1.02, r * 0.96], c({ matiere: 'abdomen', k: 0.001 })));
    }
    f.push(cone([0.0045 - 9.4 * e, 0.011, 0], [0.0045 - 10.6 * e, 0.0112, 0], 0.0013, 0.0006, c({ matiere: 'abdomen', k: 0.0008 })));
    return f;
  }
  // Dix anneaux qui se rétrécissent vers l'arrière ; petit sillon entre deux anneaux.
  for (let i = 0; i < 10; i++) {
    const x = 0.0045 - i * 0.0029;
    const r = 0.0044 - i * 0.00026;
    f.push(ellipsoide([x, 0.0094 - i * 0.00022, 0], [0.0024, r * 0.96, r], c({ matiere: 'abdomen', k: 0.001 })));
  }
  f.push(cone([-0.0225, 0.0073, 0], [-0.0262, 0.0068, 0], 0.0016, 0.0007, c({ matiere: 'abdomen', k: 0.0008 })));
  return f;
}

/** Moignons d'ailes de la larve âgée : deux écailles courtes derrière le pronotum. */
const moignons = () => COTES.map(([s]) => [cone([0.0092, 0.0125, 0.0028 * s], [0.0006, 0.0126, 0.0036 * s], 0.0032, 0.0013, { os: 'corps', matiere: 'moignon', aplat: [[0, 0.5, 0.86 * s], 0.13], k: 0.0003 }), cone([0.0092, 0.0145, 0.0014 * s], [0.0022, 0.0146, 0.002 * s], 0.0024, 0.001, { os: 'corps', matiere: 'moignon', aplat: [[0, 0.75, 0.66 * s], 0.14], k: 0.0003 })]);

function elytres() {
  const f = [];
  for (const [s] of COTES) {
    // Aile antérieure (élytre) en toit : plan incliné, bord supérieur sur la ligne du dos.
    // Plan incliné qui couvre le haut du flanc ; les deux bords supérieurs se rejoignent sur le dos.
    const n = [0, 0.565, 0.824 * s];
    f.push(cone([0.0094, 0.012, 0.0021 * s], [-0.0352, 0.0094, 0.0009 * s], 0.0045, 0.0021, { os: 'corps', matiere: 'aile', aplat: [n, 0.075], k: 0.0004 }));
  }
  return f;
}

function petitesPattes(s) {
  const c = { os: 'corps', matiere: 'patte', k: 0.0004 };
  return [
    tube([[0.0152, 0.0062, 0.0026], [0.0182, 0.0043, 0.0062], [0.0214, 0.001, 0.0072], [0.0246, 0.0004, 0.0078]].map((p) => z(p, s)), [0.0008, 0.0007, 0.00055, 0.0004], c),
    tube([[0.0088, 0.0062, 0.003], [0.0077, 0.0046, 0.0074], [0.0047, 0.001, 0.0098], [0.0014, 0.0004, 0.0108]].map((p) => z(p, s)), [0.0008, 0.0007, 0.00055, 0.0004], c),
  ];
}

function sauteuse(s, nom) {
  const { hanche, genou, cheville, tarse } = SAUTEUSE;
  const fe = { os: `femur${nom}`, matiere: 'femur' };
  const ti = { os: `tibia${nom}`, matiere: 'tibia' };
  return [
    // Fémur en massue, aplati sur le côté, renflé près de la hanche.
    cone(z(hanche, s), z(genou, s), 0.0027, 0.0011, { ...fe, aplat: [[0, 0, 1], 0.62], k: 0.0008 }),
    ellipsoide(z([-0.0028, 0.0108, 0.0059], s), [0.0058, 0.0027, 0.0017], { ...fe, rot: [0, 0, -0.43], k: 0.002 }),
    ellipsoide(z(genou, s), [0.0011, 0.0009, 0.0008], { ...fe, matiere: 'genou', k: 0.0008 }),
    // Tibia fin replié sous le fémur, tarse posé au sol vers l'avant.
    cone(z([genou[0] + 0.0006, genou[1] - 0.0008, genou[2]], s), z(cheville, s), 0.0008, 0.00055, { ...ti, k: 0.0003 }),
    cone(z(cheville, s), z(tarse, s), 0.0005, 0.00035, { ...ti, matiere: 'patte', k: 0.0003 }),
  ];
}

function formes(options = {}) {
  const { larve = 0, ponte = false } = options;
  return [
    pronotum(),
    abdomen(options),
    // Rien sous le ventre plus bas que 4 mm (pattes mises à part, ajoutées après).
    !ponte && !options.femelle && plan([0, 0.0042, 0], [0, -1, 0], { os: 'corps', op: '&', k: 0.0008 }),
    tete(),
    larve === 5 ? moignons() : larve ? null : elytres(),
    COTES.map(([s, n]) => antenne(s, n)),
    COTES.map(([s]) => petitesPattes(s)),
    COTES.map(([s, n]) => sauteuse(s, n)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  corps: hex('#7f6e47'),
  dos: hex('#5a4b2e'),
  ventre: hex('#c4b384'),
  pale: hex('#d2c493'),
  sombre: hex('#3f3220'),
  aile: hex('#a08a5c'),
  tache: hex('#3f2f1c'),
  tibia: hex('#b4664c'),
  oeil: hex('#5e4630'),
};
const VALVE = hex('#1f1712');

const teinter = (T, larve = 0) => function couleur([x, y, zz], mat, n) {
  const az = Math.abs(zz);
  let c = mix(T.corps, T.dos, lisse(0.2, 0.8, n[1]) * 0.6);
  c = mix(c, T.ventre, lisse(-0.1, -0.6, n[1]));
  // Tête : bande sombre sous l'œil, face claire.
  if (x > 0.021) {
    c = mix(c, T.pale, lisse(0.3, 0.8, n[0]) * 0.45);
    c = mix(c, T.sombre, lisse(0.0009, 0.0002, Math.abs(x - 0.0272)) * lisse(0.0118, 0.0098, y) * lisse(0.0062, 0.008, y) * 0.6);
  }
  // Pronotum : bandes latérales claires, carène pâle.
  if (mat.pronotum) c = mix(c, mix(c, T.pale, lisse(0.0031, 0.0037, az) * lisse(0.0042, 0.0034, az) * 0.6), mat.pronotum);
  if (mat.carene) c = mix(c, T.pale, mat.carene * 0.6);
  if (mat.abdomen) c = mix(c, mix(T.corps, T.ventre, 0.35 + 0.1 * Math.sin(x * 2170)), mat.abdomen * 0.6);
  if (mat.aile) {
    // Élytre : brun pâle, nervures en long, taches sombres surtout vers le bout.
    const nerv = 0.06 * Math.sin((y * 0.8 + az) * 5200);
    const t = perlin2(x * 900 + 3, (y + az) * 900) + 0.5 * perlin2(x * 2100, (y - az) * 2100 + 9);
    const tache = lisse(0.15, 0.45, t) * (0.45 + 0.55 * lisse(0.0, -0.025, x));
    let a = mix(T.aile, T.tache, tache * 0.85).map((v) => v * (1 + nerv));
    a = mix(a, T.pale, lisse(0.0012, 0.0004, az) * 0.4);
    c = mix(c, a, mat.aile);
  }
  if (mat.femur) {
    // Fémur sauteur : face externe claire en arêtes de poisson, trois bandes sombres dessus.
    const u = x;
    const arete = lisse(0.55, 0.85, Math.abs(Math.sin((u * 1.9 + Math.abs(y - 0.012 + u * 0.43) * 2.6) * 1800)));
    let f = mix(T.pale, T.corps, arete * 0.55 * lisse(0.3, 0.7, Math.abs(n[2])));
    const bande = lisse(0.6, 0.9, Math.sin(u * 900 + 1.2)) * lisse(0.2, 0.7, n[1]);
    f = mix(f, T.sombre, bande * 0.6);
    c = mix(c, f, mat.femur);
  }
  if (mat.genou) c = mix(c, T.sombre, mat.genou * 0.85);
  if (mat.tibia) c = mix(c, T.tibia, mat.tibia);
  if (mat.patte) c = mix(c, mix(T.corps, T.pale, 0.3), mat.patte);
  if (mat.antenne) c = mix(c, mix(T.dos, T.pale, lisse(0.6, 0.95, Math.sin(x * 3800)) * 0.4), mat.antenne);
  if (mat.bouche) c = mix(c, mix(T.pale, T.sombre, 0.25), mat.bouche);
  if (mat.oeil) c = mix(c, mix(T.oeil, T.pale, lisse(0.5, 0.95, Math.sin(y * 4200)) * 0.35), mat.oeil);
  if (mat.valve) c = mix(c, VALVE, mat.valve);
  if (larve) {
    // Larve : taches noires sur le dos des anneaux, le pronotum et la tête.
    const nu = 1 - Math.min(1, (mat.femur ?? 0) + (mat.tibia ?? 0) + (mat.patte ?? 0) + (mat.antenne ?? 0) + (mat.oeil ?? 0));
    const t = perlin2(x * 760 + 5, (y + az * 0.6) * 760) + 0.25 * Math.sin(x * 2300);
    c = mix(c, T.sombre, lisse(0.08, 0.3, t) * nu * (larve === 1 ? 0.85 : 0.6));
    if (mat.moignon) c = mix(c, mix(T.sombre, T.pale, lisse(0.6, 0.9, Math.sin((y + az) * 6200)) * 0.35), mat.moignon * 0.85);
  }
  // Fin grain de la cuticule.
  const g = 0.05 * Math.sin(x * 4100 + Math.sin(zz * 3300) * 2) * Math.sin(y * 3700 + x * 900);
  return c.map((v) => v * (1 + g));
};
const couleur = teinter(TEINTES);

const LARVES = { ...TEINTES, corps: hex('#8f9a3c'), dos: hex('#74802c'), ventre: hex('#c9cf86'), pale: hex('#dfe0a0'), sombre: hex('#26241a'), tibia: hex('#a8a24a') };
/** Autres criquets sur les mêmes os : femelle, pondeuse, larves (criquet-<nom>.js). */
export const variante = (nom, options, reste = {}) => ({ ...CRIQUET, nom, matieres: [...CRIQUET.matieres, 'valve', 'moignon'], formes: () => formes(options), couleur: options.larve ? teinter(LARVES, options.larve) : couleur, ...reste });

const CRIQUET = {
  nom: 'criquet',
  pas: 0.15,
  triangles: 20000,
  erreur: 0.002,
  poidsCouleur: 0.4,
  os: Object.keys(OS_CRIQUET),
  matieres: ['cuticule', 'pronotum', 'carene', 'abdomen', 'aile', 'femur', 'genou', 'tibia', 'patte', 'antenne', 'bouche', 'oeil'],
  occlusion: { pas: 0.0005, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0004 },
  formes,
  couleur,
};
export default CRIQUET;

export { formes, OEIL };
export function champ() {
  return scene(formes());
}
