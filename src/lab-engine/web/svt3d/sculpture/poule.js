// Poule de village sculptée (Gallus gallus domesticus, race locale du Sénégal, robe rousse) :
// poitrine ronde, camail doré, ailes repliées en plaques de plumes étagées, queue en toit
// (rectrices noires à reflets verts), crête simple dentelée, barbillons, oreillons et face
// rouges, bec corné, pattes jaunes écailleuses à quatre doigts. Environ 40 cm du sol au sommet
// de la crête, 1,3 kg. Mètres, sol à y = 0, tête vers +x. Os : le corps pivote aux hanches
// (picorer), le cou et la tête plient, les jambes balancent (marche), la queue frémit.
import { cone, ellipsoide, groupe, plan, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_POULE = {
  corps: [0, 0.17, 0],
  cou: [0.085, 0.27, 0],
  tete: [0.135, 0.362, 0],
  bec: [0.1615, 0.3625, 0],
  queue: [-0.112, 0.288, 0],
  jambeG: [0, 0.16, 0.046],
  jambeD: [0, 0.16, -0.046],
};
const OS = Object.keys(OS_POULE);

/** Tronc seul (sert de moule aux couches de plumes des ailes). */
export function tronc() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    // Poitrine ronde et basse, corps, dos qui remonte vers la queue, ventre duveteux.
    ellipsoide([0.045, 0.214, 0], [0.08, 0.071, 0.07], c({ rot: [0, 0, -0.35], k: 0.04 })),
    ellipsoide([-0.01, 0.235, 0], [0.115, 0.074, 0.082], c({ k: 0.05 })),
    ellipsoide([-0.04, 0.268, 0], [0.095, 0.04, 0.066], c({ rot: [0, 0, 0.12], k: 0.04 })),
    ellipsoide([-0.085, 0.207, 0], [0.06, 0.057, 0.064], c({ k: 0.04 })),
    // Selle et croupion qui portent la queue.
    cone([-0.085, 0.268, 0], [-0.128, 0.302, 0], 0.048, 0.028, c({ aplat: [Z, 0.75], k: 0.03 })),
  ];
}

/**
 * Couche de plumes de l'aile repliée : le tronc gonflé de t, coupé par une ellipse vue de côté
 * (bord net : pointes des plumes) et, vers l'avant, par un plan au fondu large (l'aile se glisse
 * sous les plumes de la poitrine et de l'épaule).
 */
function couche(s, t, c, r, rot, meta) {
  const region = ellipsoide([c[0], c[1], 0.1 * s], [r[0], r[1], 0.07], { rot: [0, 0, rot], op: '&', k: 0.0015 });
  const avant = plan([0.05, 0, 0], [1, 0, 0], { op: '&', k: 0.022 });
  return groupe([groupe(tronc(), { decalage: t }), region, avant], { os: 'corps', k: 0.001, ...meta });
}

export function aile(s) {
  return [
    // Rémiges primaires repliées : seules leurs pointes dépassent, derrière les secondaires.
    couche(s, 0.0032, [-0.09, 0.2285], [0.054, 0.0165], 0.05, { matiere: 'primaire' }),
    // Secondaires et tertiaires (grande plaque), grandes couvertures, petites couvertures et épaule.
    couche(s, 0.0047, [-0.035, 0.238], [0.081, 0.042], -0.1, { matiere: 'remige' }),
    couche(s, 0.006, [-0.004, 0.25], [0.063, 0.032], -0.07, { matiere: 'couverture' }),
    couche(s, 0.0072, [0.026, 0.262], [0.046, 0.024], -0.02, { matiere: 'couverture' }),
  ];
}

/** Queue en toit : deux demi-éventails de rectrices relevées à 30-65°, jointes en haut. */
function queue() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  const formes = [
    // Sus-caudales : couvrent la base des rectrices.
    ellipsoide([-0.13, 0.31, 0], [0.04, 0.03, 0.026], q({ rot: [0, 0, -0.75], matiere: 'couverture', k: 0.012 })),
  ];
  for (const [s] of COTES)
    for (let i = 0; i < 6; i++) {
      const u = i / 5;
      const a = 0.55 + u * 0.6;
      const L = 0.105 + Math.sin(u * Math.PI) * 0.02;
      const b = [-0.118, 0.292 + u * 0.01, 0.012 * s];
      const z = (0.004 + 0.036 * (1 - u)) * s;
      const p = [b[0] - Math.cos(a) * L, b[1] + Math.sin(a) * L, z];
      formes.push(cone(b, p, 0.0068, 0.0112, q({ aplat: [[0, 0.3 * (1 - u), s], 0.2], k: 0.0014 })));
    }
  return formes;
}

/** Doigts : [angle dans le plan du sol (rad, + vers l'extérieur), longueur sans la griffe]. */
const DOIGTS = [
  [0.04, 0.05],
  [0.5, 0.042],
  [-0.45, 0.038],
  [Math.PI + 0.25, 0.022],
];

function patte(s, c) {
  const z = 0.046 * s;
  const j = (e) => ({ os: `jambe${c}`, ...e });
  const p = (e) => j({ matiere: 'patte', douceur: 0.003, ...e });
  const formes = [
    // Pilon emplumé fondu dans le ventre, « culotte » de plumes jusqu'au jarret.
    cone([0.006, 0.2, 0.05 * s], [0.0, 0.14, z], 0.034, 0.022, j({ k: 0.03, douceur: 0.02 })),
    ellipsoide([-0.001, 0.134, z], [0.021, 0.0175, 0.019], j({ k: 0.014 })),
    // Jarret, tarse écailleux un peu aplati, ergot rudimentaire, coussinet.
    ellipsoide([-0.003, 0.112, z], [0.0085, 0.009, 0.0078], p({ k: 0.006 })),
    cone([-0.0025, 0.112, z], [0.008, 0.02, z], 0.0068, 0.0058, p({ aplat: [Z, 0.86], k: 0.004 })),
    ellipsoide([0.0003, 0.047, z - 0.0035 * s], [0.0032, 0.0026, 0.0026], p({ k: 0.002 })),
    ellipsoide([0.01, 0.012, z], [0.0092, 0.0068, 0.0086], p({ k: 0.004 })),
  ];
  for (const [a, L] of DOIGTS) {
    const dir = [Math.cos(a), 0, Math.sin(a) * s];
    const r0 = a > 2 ? 0.0036 : 0.0043;
    const at = (u, dy) => [0.01 + dir[0] * L * u, r0 * 0.92 + dy, z + dir[2] * L * u];
    formes.push(cone(at(0, 0.002), at(0.36, 0), r0, r0 * 0.88, p({ k: 0.0022 })));
    formes.push(cone(at(0.36, 0), at(0.7, -0.0002), r0 * 0.88, r0 * 0.78, p({ k: 0.0016 })));
    formes.push(cone(at(0.7, -0.0002), at(1, -0.0004), r0 * 0.78, r0 * 0.66, p({ k: 0.0014 })));
    for (const u of [0.36, 0.7]) formes.push(ellipsoide(at(u, 0), [r0 * 0.98, r0 * 0.95, r0 * 1.02], p({ k: 0.0012 })));
    // Griffe cornée, pointue, recourbée vers le sol.
    const b = at(1, -0.0004);
    const g = [b[0] + dir[0] * 0.0075, b[1] - r0 * 0.75, b[2] + dir[2] * 0.0075];
    formes.push(cone(b, g, r0 * 0.6, 0.0007, p({ matiere: 'griffe', k: 0.0009 })));
  }
  return formes;
}

export function tete({ coq = false } = {}) {
  const t = (e) => ({ os: 'tete', ...e });
  const nu = (e) => t({ douceur: 0.0012, ...e });
  const formes = [
    // Crâne, front, gorge.
    ellipsoide([0.143, 0.373, 0], [0.026, 0.022, 0.0188], t({ k: 0.012 })),
    ellipsoide([0.157, 0.375, 0], [0.0145, 0.013, 0.0118], t({ k: 0.008 })),
    ellipsoide([0.15, 0.356, 0], [0.017, 0.011, 0.0128], t({ k: 0.01 })),
    // Face rouge nue autour de l'œil, oreillons.
    COTES.map(([s]) => ellipsoide([0.1535, 0.371, 0.0134 * s], [0.0152, 0.0106, 0.0058], nu({ matiere: 'face', k: 0.004 }))),
    COTES.map(([s]) => ellipsoide([0.133, 0.361, 0.0168 * s], [0.0056, 0.0066, 0.0026], nu({ matiere: 'crete', k: 0.002 }))),
    // Bec corné court et fort, pointe recourbée, mandibule ; fente du bec, narines.
    cone([0.162, 0.373, 0], [0.19, 0.3598, 0], 0.0086, 0.0013, nu({ matiere: 'bec', aplat: [Z, 0.74], k: 0.003 })),
    ellipsoide([0.1893, 0.3588, 0], [0.0024, 0.0028, 0.0016], nu({ matiere: 'bec', k: 0.0012 })),
    cone([0.161, 0.3625, 0], [0.1835, 0.3572, 0], 0.0066, 0.0012, nu({ os: 'bec', matiere: 'bec', aplat: [Z, 0.8], k: 0.0022 })),
    ellipsoide([0.177, 0.3622, 0], [0.0135, 0.0006, 0.014], t({ rot: [0, 0, -0.27], op: '-', k: 0.0005 })),
    COTES.map(([s]) => ellipsoide([0.1685, 0.3712, 0.0052 * s], [0.0021, 0.0011, 0.0015], t({ op: '-', k: 0.0006 }))),
    // Barbillons charnus sous le bec.
    COTES.map(([s]) =>
      coq
        ? ellipsoide([0.1655, 0.3335, 0.0052 * s], [0.0112, 0.0235, 0.0036], nu({ matiere: 'crete', rot: [0, 0, 0.12], k: 0.004 }))
        : ellipsoide([0.1645, 0.3455, 0.0043 * s], [0.0074, 0.0118, 0.0031], nu({ matiere: 'crete', rot: [0, 0, 0.2], k: 0.003 })),
    ),
    // Crête simple : lame charnue et cinq dents (haute et profondément dentelée chez le coq).
    coq
      ? [ellipsoide([0.144, 0.405, 0], [0.034, 0.017, 0.0046], nu({ matiere: 'crete', rot: [0, 0, 0.04], k: 0.005 })), ellipsoide([0.116, 0.403, 0], [0.016, 0.011, 0.004], nu({ matiere: 'crete', rot: [0, 0, 0.5], k: 0.005 }))]
      : ellipsoide([0.146, 0.398, 0], [0.025, 0.0105, 0.0034], nu({ matiere: 'crete', rot: [0, 0, 0.06], k: 0.004 })),
  ];
  if (coq) {
    for (const [x, h] of [[0.171, 0.017], [0.158, 0.026], [0.144, 0.03], [0.129, 0.027], [0.115, 0.018]]) {
      const b = [x, 0.412 - Math.abs(x - 0.144) * 0.18, 0];
      formes.push(cone(b, [x - 0.006, b[1] + h, 0], 0.0072, 0.0018, nu({ matiere: 'crete', aplat: [Z, 0.55], k: 0.003 })));
    }
    return formes;
  }
  const DENTS = [
    [0.163, 0.009],
    [0.154, 0.0125],
    [0.145, 0.014],
    [0.136, 0.0125],
    [0.127, 0.009],
  ];
  for (const [x, h] of DENTS) {
    const b = [x, 0.401 + (0.146 - x) * 0.06, 0];
    formes.push(cone(b, [x - 0.002, b[1] + h, 0], 0.0047, 0.0019, nu({ matiere: 'crete', aplat: [Z, 0.62], k: 0.0026 })));
  }
  return formes;
}

function formes() {
  const cou = (e) => ({ os: 'cou', douceur: 0.012, ...e });
  return [
    tronc(),
    // Camail : plumes du cou longues, épaisses à la base et étalées sur les épaules.
    ellipsoide([0.072, 0.285, 0], [0.042, 0.036, 0.052], cou({ k: 0.03 })),
    cone([0.07, 0.268, 0], [0.11, 0.331, 0], 0.047, 0.03, cou({ aplat: [Z, 0.86], k: 0.03 })),
    cone([0.11, 0.331, 0], [0.13, 0.36, 0], 0.03, 0.0235, cou({ k: 0.015 })),
    tete(),
    queue(),
    COTES.map(([s]) => aile(s)),
    COTES.map(([s, c]) => patte(s, c)),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  roux: hex('#8c4519'),
  dos: hex('#a3521d'),
  ventre: hex('#6c3c22'),
  poitrine: hex('#86421a'),
  camail: hex('#c98c3c'),
  meche: hex('#6a3412'),
  tete: hex('#b06529'),
  couverture: hex('#7b3414'),
  remige: hex('#3b2416'),
  baie: hex('#a85a26'),
  primaire: hex('#2a1e15'),
  rectrice: hex('#1f1b16'),
  crete: hex('#c2261d'),
  face: hex('#c33a2c'),
  bec: hex('#d7b462'),
  arete: hex('#a17f3d'),
  patte: hex('#cbb36a'),
  ecaille: hex('#a68f4e'),
  griffe: hex('#8e7d5c'),
};
/** Axe du cou (base → nuque) : position 0..1 le long du camail. */
export function camail(x, y) {
  const u = ((x - 0.065) * 0.065 + (y - 0.26) * 0.1) / (0.065 * 0.065 + 0.1 * 0.1);
  return lisse(-0.15, 0.1, u) * (1 - lisse(0.95, 1.1, u));
}

export const teinter = (T) => function couleur([x, y, z], mat, n) {
  // Plumage : roux, dos et selle plus vifs, ventre terne, camail doré à mèches sombres.
  let c = T.roux;
  c = mix(c, T.dos, lisse(0.255, 0.29, y) * lisse(0.06, 0.0, x));
  c = mix(c, T.ventre, lisse(0.19, 0.155, y) * lisse(0.06, -0.02, x));
  c = mix(c, T.poitrine, lisse(0.03, 0.07, x) * lisse(0.26, 0.22, y));
  // Le camail couvre le cou et retombe sur les épaules, pas sur la poitrine ; bord frangé.
  const bord = (x - 0.115) * 0.212 + (y - 0.285) * 0.977 + 0.004 * Math.sin(z * 320 + x * 260);
  const k = camail(x, y) * lisse(-0.004, 0.012, bord);
  const fil = Math.sin(Math.atan2(z, y - 0.3) * 26 + Math.sin(x * 300) * 1.5);
  c = mix(c, mix(T.camail, T.meche, lisse(0.55, 0.95, fil) * 0.55), k);
  c = mix(c, T.tete, lisse(0.128, 0.138, x + 0.4 * (y - 0.36)));
  // Bord des plumes un peu plus clair : léger écaillage du plumage.
  const g = 0.05 * Math.sin(x * 520 + Math.sin(z * 400) * 2) * Math.sin(y * 480 + x * 200);
  c = c.map((v) => v * (1 + g));
  if (mat.couverture) c = mix(c, T.couverture, mat.couverture * (1 - k));
  if (mat.remige) {
    // Secondaires sombres, bord externe roux : la « baie » de l'aile repliée.
    const baie = lisse(0.36, 0.8, Math.sin((x + 0.25 * y) * 330)) * lisse(0.215, 0.235, y);
    c = mix(c, mix(T.remige, T.baie, baie * 0.8), mat.remige);
  }
  if (mat.primaire) {
    // Primaires brun noir, liserés plus clairs entre les plumes.
    const fente = lisse(0.8, 0.97, Math.sin((y - 0.04 * x) * 1300));
    c = mix(c, mix(T.primaire, T.couverture, fente * 0.45), mat.primaire);
  }
  if (mat.rectrice) {
    // Rectrices noires, rachis (tige) un peu plus clair.
    const rachis = lisse(0.9, 0.99, Math.cos((x + 0.75 * y) * 260));
    c = mix(c, mix(T.rectrice, hex('#3a3128'), rachis * 0.5), mat.rectrice);
  }
  // Parties nues.
  if (mat.face) c = mix(c, T.face, mat.face);
  if (mat.crete) c = mix(c, mix(T.crete, hex('#9e1a15'), 0.3 * lisse(0.6, -0.6, n[1])), mat.crete);
  if (mat.bec) c = mix(c, mix(T.bec, T.arete, lisse(0.365, 0.375, y) * 0.6), mat.bec);
  if (mat.patte) {
    // Scutelles en travers du tarse et des doigts.
    const sc = 0.5 + 0.5 * Math.sin((y * 0.95 + x * 0.3) * 1500);
    c = mix(c, mix(T.patte, T.ecaille, lisse(0.7, 1, sc) * 0.6 * (n[1] > 0.7 ? 0.5 : 1)), mat.patte);
  }
  if (mat.griffe) c = mix(c, T.griffe, mat.griffe);
  return c;
};
const couleur = teinter(TEINTES);

const POULE = {
  nom: 'poule',
  pas: 1,
  triangles: 26000,
  erreur: 0.0008,
  os: OS,
  matieres: ['plume', 'couverture', 'remige', 'primaire', 'rectrice', 'crete', 'face', 'bec', 'patte', 'griffe'],
  occlusion: { pas: 0.006, n: 5, force: 1.15, etalon: true },
  influences: { douceur: 0.006 },
  formes,
  couleur,
};
export default POULE;

export { formes, patte as pattePoule, couleur as couleurPoule };
export function champ() {
  return scene(formes());
}
