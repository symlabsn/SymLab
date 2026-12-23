// Épervier shikra sculpté (Accipiter badius, mâle adulte), perché : dos gris bleuté, dessous
// blanc finement barré de roux (barres dessinées par le matériau, voir peaux.js), gorge blanche,
// arcade sourcilière saillante, bec crochu noir à cire jaune, longue queue carrée barrée de
// sombre, tarses jaunes, serres qui agrippent la branche. Environ 30 cm de la tête au bout de la
// queue. Mètres ; dessus de la branche à y = 0 (axe de la branche selon z), tête vers +x.
import { cone, ellipsoide, groupe, plan, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const OS_EPERVIER = {
  corps: [0, 0.1, 0],
  tete: [0.02, 0.198, 0],
  bec: [0.0445, 0.2176, 0],
  queue: [-0.02, 0.055, 0],
};
/** Inclinaison du corps sur la verticale (rad) et axes du corps (haut, avant). */
const PHI = 0.32;
export const HAUT = [Math.sin(PHI), Math.cos(PHI), 0];
export const AVANT = [Math.cos(PHI), -Math.sin(PHI), 0];
/** Branche : centre de la section (x, y) et rayon. */
export const BRANCHE = [0.011, -0.011, 0.011];

/** Tronc seul (moule des couches de plumes des ailes). */
export function tronc() {
  const c = (e) => ({ os: 'corps', ...e });
  return [
    ellipsoide([-0.002, 0.06, 0], [0.028, 0.04, 0.027], c({ rot: [0, 0, -0.25], k: 0.025 })),
    ellipsoide([0.004, 0.11, 0], [0.032, 0.062, 0.031], c({ rot: [0, 0, -PHI], k: 0.03 })),
    ellipsoide([0.016, 0.135, 0], [0.031, 0.045, 0.03], c({ rot: [0, 0, -PHI], k: 0.025 })),
    ellipsoide([-0.006, 0.13, 0], [0.026, 0.055, 0.033], c({ rot: [0, 0, -PHI], k: 0.025 })),
  ];
}

function couche(s, t, c, r, rot, meta) {
  const region = ellipsoide([c[0], c[1], 0.055 * s], [r[0], r[1], 0.04], { rot: [0, 0, rot], op: '&', k: 0.0012 });
  return groupe([groupe(tronc(), { decalage: t }), region], { os: 'corps', k: 0.0008, ...meta });
}

function aile(s) {
  // Plaque des primaires : normale vers l'extérieur et un peu vers l'arrière.
  const n = [-0.55, 0.1, s];
  return [
    // Secondaires (sous les couvertures), grandes puis petites couvertures et épaule.
    couche(s, 0.0026, [-0.004, 0.1], [0.028, 0.06], -0.28, { matiere: 'remige' }),
    couche(s, 0.0038, [0.003, 0.125], [0.026, 0.046], -0.3, { matiere: 'couverture' }),
    couche(s, 0.0048, [0.008, 0.148], [0.022, 0.03], -0.32, { matiere: 'couverture' }),
    // Primaires : longues lames qui descendent sur la queue, pointes croisées au-dessus d'elle.
    ...[0, 1, 2].map((i) =>
      cone(
        [-0.006 + i * 0.002, 0.11 - i * 0.008, (0.027 - i * 0.002) * s],
        [-0.03 + i * 0.0035, -0.004 + i * 0.008, (0.011 + i * 0.003) * s],
        0.0145 - i * 0.002,
        0.0058,
        { os: 'corps', aplat: [n, 0.26], matiere: 'primaire', k: 0.0012 },
      ),
    ),
  ];
}

/** Doigts qui s'enroulent sur la branche : [décalage latéral au bout, angle de départ, d'arrivée]. */
const DOIGTS = [
  [0.0, 1.45, 0.05],
  [0.0075, 1.45, 0.3],
  [-0.0065, 1.45, 0.25],
  [-0.003, 1.75, 3.05],
];

function patte(s) {
  const z = 0.017 * s;
  const c = (e) => ({ os: 'corps', ...e });
  const p = (e) => c({ matiere: 'patte', douceur: 0.0015, ...e });
  const formes = [
    // Culotte emplumée (barrée de roux), tarse jaune à écailles, coussinet sur la branche.
    ellipsoide([0.008, 0.047, z], [0.0145, 0.021, 0.0115], c({ rot: [0, 0, -0.15], k: 0.012 })),
    cone([0.0095, 0.03, z], [0.011, 0.0045, z], 0.0034, 0.003, p({ k: 0.004 })),
    ellipsoide([0.011, 0.003, z], [0.0046, 0.0032, 0.0043], p({ k: 0.0025 })),
  ];
  const [bx, by, R] = BRANCHE;
  const Rt = R + 0.0024;
  for (const [dz, a0, a1] of DOIGTS) {
    const at = (u) => {
      const a = a0 + (a1 - a0) * u;
      return [bx + Rt * Math.cos(a), by + Rt * Math.sin(a), z + dz * u * s];
    };
    const r0 = a1 > 2 ? 0.0026 : 0.0024;
    const n = 4;
    for (let k = 0; k < n; k++) formes.push(cone(at(k / n), at((k + 1) / n), r0 * (1 - k * 0.07), r0 * (1 - (k + 1) * 0.07), p({ k: 0.0012 })));
    // Serre noire, longue et très courbée, qui pique l'écorce.
    const a = a1;
    const sens = Math.sign(a1 - a0);
    const tg = [-Math.sin(a) * sens, Math.cos(a) * sens];
    const b = at(1);
    const m = [b[0] + tg[0] * 0.004 - Math.cos(a) * 0.0008, b[1] + tg[1] * 0.004 - Math.sin(a) * 0.0008, b[2]];
    const g = [m[0] + tg[0] * 0.0025 - Math.cos(a) * 0.0028, m[1] + tg[1] * 0.0025 - Math.sin(a) * 0.0028, b[2]];
    formes.push(cone(b, m, r0 * 0.72, r0 * 0.5, p({ matiere: 'serre', k: 0.0008 })));
    formes.push(cone(m, g, r0 * 0.5, 0.0003, p({ matiere: 'serre', k: 0.0005 })));
  }
  return formes;
}

function tete() {
  const t = (e) => ({ os: 'tete', ...e });
  const nu = (e) => t({ douceur: 0.0008, ...e });
  return [
    ellipsoide([0.012, 0.2, 0], [0.018, 0.02, 0.018], t({ k: 0.015, douceur: 0.01 })),
    ellipsoide([0.026, 0.221, 0], [0.0235, 0.0178, 0.019], t({ rot: [0, 0, -0.08], k: 0.01 })),
    ellipsoide([0.038, 0.226, 0], [0.012, 0.011, 0.0125], t({ k: 0.008 })),
    // Arcade sourcilière saillante (regard sévère des rapaces), joues.
    COTES.map(([s]) => ellipsoide([0.0372, 0.2292, 0.0134 * s], [0.0112, 0.0046, 0.0066], t({ rot: [0, 0, -0.15], k: 0.0035 }))),
    COTES.map(([s]) => ellipsoide([0.031, 0.214, 0.008 * s], [0.013, 0.01, 0.012], t({ k: 0.008 }))),
    // Cire jaune, bec crochu, mandibule ; fente du bec, narines.
    ellipsoide([0.0475, 0.2245, 0], [0.0056, 0.0058, 0.0056], nu({ matiere: 'cire', k: 0.003 })),
    cone([0.049, 0.225, 0], [0.0575, 0.2215, 0], 0.0052, 0.0034, nu({ matiere: 'bec', aplat: [Z, 0.78], k: 0.0018 })),
    cone([0.0575, 0.2215, 0], [0.0602, 0.2135, 0], 0.0034, 0.0007, nu({ matiere: 'bec', aplat: [Z, 0.72], k: 0.0012 })),
    cone([0.0462, 0.2172, 0], [0.0532, 0.2168, 0], 0.0034, 0.0013, nu({ os: 'bec', matiere: 'bec', aplat: [Z, 0.78], k: 0.0014 })),
    ellipsoide([0.0548, 0.2186, 0], [0.0058, 0.00045, 0.0062], t({ rot: [0, 0, -0.08], op: '-', k: 0.0004 })),
    COTES.map(([s]) => ellipsoide([0.0488, 0.2262, 0.0042 * s], [0.0013, 0.0012, 0.0012], t({ op: '-', k: 0.0004 }))),
  ];
}

function formes() {
  const q = (e) => ({ os: 'queue', matiere: 'rectrice', ...e });
  return [
    tronc(),
    cone([0.012, 0.16, 0], [0.02, 0.198, 0], 0.026, 0.02, { os: 'corps', k: 0.02, douceur: 0.012 }),
    tete(),
    // Queue longue et étroite, fermée, bout carré ; sus- et sous-caudales.
    cone([-0.018, 0.06, 0], [-0.047, -0.085, 0], 0.012, 0.0245, q({ aplat: [[0.98, -0.196, 0], 0.15], k: 0.006 })),
    ellipsoide([-0.021, 0.05, 0], [0.012, 0.026, 0.016], q({ rot: [0, 0, -0.2], matiere: 'couverture', k: 0.008 })),
    ellipsoide([-0.007, 0.034, 0], [0.013, 0.022, 0.0165], { os: 'corps', rot: [0, 0, -0.2], k: 0.008 }),
    COTES.map(([s]) => aile(s)),
    COTES.map(([s]) => patte(s)),
    plan([-0.0465, -0.081, 0], [-0.196, -0.98, 0], { op: '&', k: 0.003 }),
  ];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  dos: hex('#66707c'),
  calotte: hex('#5f6874'),
  joue: hex('#9aa2ac'),
  blanc: hex('#ecdccb'),
  gorge: hex('#f4f1eb'),
  primaire: hex('#4a5059'),
  pointe: hex('#30343a'),
  bande: hex('#3e434a'),
  cire: hex('#e9c33c'),
  bec: hex('#1d1e22'),
  base: hex('#56606c'),
  patte: hex('#e8c03c'),
  ecaille: hex('#c49a26'),
  serre: hex('#141416'),
};
const T = TEINTES;

function couleur([x, y, z], mat, n) {
  // Dessus gris bleuté, dessous blanc (les barres rousses sont ajoutées par le matériau).
  const v = n[0] * AVANT[0] + n[1] * AVANT[1];
  let c = mix(T.dos, T.blanc, lisse(-0.35, 0.2, v));
  // Tête : calotte et nuque grises, joues gris pâle, gorge blanche à trait gris central.
  const tete = lisse(0.185, 0.2, y);
  const dessus = lisse(-0.2, 0.4, n[1] - n[0] * 0.6);
  let ct = mix(T.joue, T.calotte, dessus);
  ct = mix(ct, T.gorge, lisse(0.214, 0.206, y) * lisse(0.02, 0.035, x));
  ct = mix(ct, T.joue, lisse(0.0022, 0.0008, Math.abs(z)) * lisse(0.214, 0.205, y) * lisse(0.03, 0.04, x) * 0.6);
  c = mix(c, ct, tete);
  const g = 0.035 * Math.sin(x * 900 + Math.sin(z * 700) * 2) * Math.sin(y * 800 + z * 300);
  c = c.map((w) => w * (1 + g));
  if (mat.couverture) c = mix(c, T.dos, mat.couverture);
  if (mat.remige) c = mix(c, mix(T.dos, T.primaire, 0.25), mat.remige);
  if (mat.primaire) c = mix(c, mix(T.primaire, T.pointe, lisse(0.04, 0.0, y)), mat.primaire);
  if (mat.rectrice) {
    // Queue grise à bandes sombres (plus nettes sur les plumes externes), liseré pâle au bout.
    const u = -(x + 0.047) * 0.196 - (y + 0.085) * 0.98;
    const bande = lisse(0.55, 0.8, Math.sin(u * 240 + 0.6)) * lisse(-0.002, 0.006, u) * (0.55 + 0.45 * lisse(0.004, 0.012, Math.abs(z)));
    let r = mix(T.dos, T.bande, bande * 0.85);
    r = mix(r, T.joue, lisse(0.006, 0.002, u));
    c = mix(c, r, mat.rectrice);
  }
  if (mat.cire) c = mix(c, T.cire, mat.cire);
  if (mat.bec) c = mix(c, mix(T.base, T.bec, lisse(0.051, 0.056, x)), mat.bec);
  if (mat.patte) {
    const sc = 0.5 + 0.5 * Math.sin(y * 2600);
    c = mix(c, mix(T.patte, T.ecaille, lisse(0.75, 1, sc) * 0.45), mat.patte);
  }
  if (mat.serre) c = mix(c, T.serre, mat.serre);
  return c;
}

const EPERVIER = {
  nom: 'epervier',
  pas: 0.55,
  triangles: 24000,
  erreur: 0.0005,
  os: Object.keys(OS_EPERVIER),
  matieres: ['plume', 'couverture', 'remige', 'primaire', 'rectrice', 'cire', 'bec', 'patte', 'serre'],
  occlusion: { pas: 0.003, n: 5, force: 1.15, etalon: true },
  influences: { douceur: 0.004 },
  formes,
  couleur,
};
export default EPERVIER;

export { formes };
export function champ() {
  return scene(formes());
}
