// Escargot achatine sculpté (achatine d'Afrique de l'Ouest, Achatina achatina) : coquille
// conique allongée de sept tours en spirale logarithmique dextre (sutures peu profondes, ouverture
// tournée vers le pied et remplie par la chair), pied musclé à sole plate et à peau granuleuse, bourrelet
// du manteau, tête aux deux grands tentacules oculaires (yeux au bout) et aux deux petits
// tentacules tactiles. Pied ≈ 14 cm, coquille ≈ 9 cm. Mètres, sol à y = 0, tête vers +x.
import { cone, ellipsoide, plan, scene, tube } from './sdf.js';
import { lisse, perlin2, perlin3 } from '../bruit.js';

export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];

export const OS_ESCARGOT = {
  corps: [0.0, 0.01, 0],
  tete: [0.05, 0.015, 0],
  tentG: [0.062, 0.022, 0.005],
  tentD: [0.062, 0.022, -0.005],
};

// Coquille : spirale logarithmique autour de l'axe local Y (pointe en +Y), calculée dans un repère
// tassé selon Y puis étirée de S : les tours ont une section ovale (plus haute que large), comme
// une vraie achatine, et se recouvrent (sutures peu profondes). R(t) : distance de la spirale à
// l'axe ; tube de rayon RHO·R ; descente de D·R.
export const TOURS = 6.5;
export const THETA = TOURS * 2 * Math.PI;
const W = 1.5; // croissance par tour
const KS = Math.log(W) / (2 * Math.PI);
export const RMAX = 0.0128;
const D = 4.6;
const RHO = 1.05;
const S = 1.38;
const Y0 = D * RMAX;
const T0 = 0.5;
const R = (t) => RMAX * Math.exp(KS * (t - THETA));
/** Centre du tube au paramètre t, repère tassé. */
const centre = (t) => [R(t) * Math.cos(t), Y0 - D * R(t), R(t) * Math.sin(t)];
/** Centre du tube au paramètre t, repère de la coquille (étiré). */
export const spirale = (t) => {
  const c = centre(t);
  return [c[0], c[1] * S, c[2]];
};

// Pose de la coquille sur le dos : pointe vers l'arrière et vers le haut, un peu penchée ; l'axe
// local Z (sens d'enroulement à l'ouverture) regarde vers le bas, donc l'ouverture vers le pied.
const norme = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return v.map((c) => c / l);
};
const vect = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const EY = norme([-0.8, 0.5, -0.1]);
// Bas (0, -1, 0) rendu perpendiculaire à l'axe, puis tourné de PSI autour de l'axe.
const EZ0 = norme([EY[1] * EY[0], EY[1] * EY[1] - 1, EY[1] * EY[2]]);
const PSI = 0.35;
const EX0 = vect(EY, EZ0);
const EZ = EZ0.map((c, i) => Math.cos(PSI) * c + Math.sin(PSI) * EX0[i]);
const EX = vect(EY, EZ);
export const POSE = [0.004, 0.0305, 0.003];
/** Repère de la coquille → monde. */
export function versMonde([x, y, z]) {
  return [0, 1, 2].map((i) => POSE[i] + x * EX[i] + y * EY[i] + z * EZ[i]);
}
/** Monde → repère de la coquille. */
export function versCoquille(p) {
  const q = [p[0] - POSE[0], p[1] - POSE[1], p[2] - POSE[2]];
  const pr = (e) => q[0] * e[0] + q[1] * e[1] + q[2] * e[2];
  return [pr(EX), pr(EY), pr(EZ)];
}
/** Pointe (apex) et centre de l'ouverture, dans le monde. */
export const APEX = versMonde(spirale(T0));
export const OUVERTURE = versMonde(spirale(THETA));

/**
 * Coquille dans le repère tassé : tube spiralé, noyé dans un cône plein un peu plus étroit que les
 * tours. Les sutures restent peu profondes : une spire lisse et conique, pas un chapelet de perles.
 */
function coquilleTassee() {
  const pts = [];
  const rayons = [];
  for (let t = T0; t < THETA; t += Math.PI / 9) {
    pts.push(centre(t));
    rayons.push(RHO * R(t));
  }
  pts.push(centre(THETA));
  rayons.push(RHO * R(THETA) * 0.94);
  const haut = R(T0);
  const bas = R(THETA - Math.PI * 1.15);
  const large = (1 + RHO) * 0.9;
  return [tube(pts, rayons, { k: 0.0004 }), cone([0, Y0 - D * haut, 0], [0, Y0 - D * bas, 0], large * haut, large * bas, { k: 0.0009 })];
}

let tassee = null;
function coquille() {
  tassee ??= scene(coquilleTassee());
  // Boîte : celle du tube, passée dans le monde.
  const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (let t = T0; t <= THETA; t += 0.05) {
    const p = versMonde(spirale(t));
    const r = RHO * R(t) * S;
    for (let i = 0; i < 3; i++) {
      b[i] = Math.min(b[i], p[i] - r);
      b[i + 3] = Math.max(b[i + 3], p[i] + r);
    }
  }
  return [
    {
      type: 'coquille',
      os: 'corps',
      matiere: 'coquille',
      k: 0.0005,
      boite: b,
      d(x, y, z) {
        const [a, h, c] = versCoquille([x, y, z]);
        return tassee.d(a, h / S, c);
      },
    },
  ];
}

function corps() {
  const c = (e) => ({ os: 'corps', matiere: 'peau', ...e });
  const t = (e) => ({ os: 'tete', matiere: 'peau', ...e });
  // Pied : long, sole plate, queue effilée ; le cou se relève vers la tête.
  const f = [
    tube(
      [[0.05, 0.0135, 0], [0.034, 0.0135, 0], [0.016, 0.0122, 0], [-0.006, 0.0102, 0], [-0.03, 0.0076, 0], [-0.05, 0.0046, 0], [-0.066, 0.0022, 0]],
      [0.0092, 0.0112, 0.0121, 0.0118, 0.0095, 0.0058, 0.0016],
      c({ k: 0.003 }),
    ),
    // Bord du pied un peu évasé sur le sol.
    ellipsoide([-0.004, 0.0028, 0], [0.058, 0.003, 0.0132], c({ matiere: 'sole', k: 0.004 })),
    plan([0, 0.0002, 0], [0, -1, 0], c({ op: '&', k: 0.0012 })),
    // Tête : mufle arrondi, fente de la bouche.
    ellipsoide([0.056, 0.0128, 0], [0.0108, 0.0085, 0.0092], t({ k: 0.004 })),
    ellipsoide([0.066, 0.0068, 0], [0.0026, 0.001, 0.0034], t({ op: '-', k: 0.001 })),
  ];
  for (const [s, n] of COTES) {
    const g = { os: `tent${n}`, matiere: 'tentacule' };
    // Grands tentacules oculaires, bouton de l'œil au bout ; petits tentacules en bas.
    f.push(tube([[0.06, 0.0195, 0.0046 * s], [0.0665, 0.0305, 0.0072 * s], [0.0725, 0.0405, 0.0102 * s], [0.0765, 0.0478, 0.0124 * s]], [0.0029, 0.002, 0.00155, 0.00135], { ...g, k: 0.0015 }));
    f.push(ellipsoide([0.077, 0.0487, 0.0126 * s], [0.0021, 0.0019, 0.0019], { ...g, matiere: 'oeil', k: 0.0008 }));
    f.push(tube([[0.0635, 0.0098, 0.0045 * s], [0.0695, 0.0084, 0.0072 * s], [0.0738, 0.0066, 0.0088 * s]], [0.0021, 0.0016, 0.0013], t({ matiere: 'tentacule', k: 0.0012 })));
  }
  return f;
}

/** Bourrelet du manteau : la chair sort de l'ouverture et rejoint le pied. */
function manteau() {
  const o = versMonde(spirale(THETA));
  const q = versMonde(spirale(THETA - 0.12));
  const l = Math.hypot(...o.map((v, i) => v - q[i]));
  const av = (d) => o.map((v, i) => v + ((v - q[i]) / l) * d);
  const m = { os: 'corps', matiere: 'manteau' };
  return [cone(av(0.002), [o[0] + 0.004, 0.0125, 0], 0.0112, 0.0112, { ...m, k: 0.008 })];
}

function formes() {
  return [coquille(), corps(), manteau()];
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  ocre: hex('#c8a35c'),
  flamme: hex('#4b2b18'),
  brun: hex('#86592f'),
  apex: hex('#e6d4b2'),
  bord: hex('#ece2cf'),
  peau: hex('#6d6253'),
  sillon: hex('#3a3129'),
  sole: hex('#aa9f8c'),
  oeil: hex('#1a1511'),
};
const T = TEINTES;

/** Position sur la coquille : [tour déroulé θ, travers du tour v ∈ [-1, 1] (suture à suture)]. */
export function surCoquille(p) {
  const [x, ye, z] = versCoquille(p);
  const y = ye / S;
  const phi = Math.atan2(z, x);
  const Rest = Math.max(1e-5, (Y0 - y) / D);
  const test = THETA + Math.log(Rest / RMAX) / KS;
  const th = phi + 2 * Math.PI * Math.round((test - phi) / (2 * Math.PI));
  return [th, (test - th) / Math.PI];
}

function couleurCoquille(p) {
  const [th, v] = surCoquille(p);
  const u = Math.min(1, Math.max(0, th / THETA));
  // Flammes brunes axiales en zigzag (parallèles au bord de l'ouverture, comme les lignes de
  // croissance), plus serrées et irrégulières sur le dernier tour ; stries de croissance fines ;
  // pointe pâle ; bord de l'ouverture clair, intérieur nacré bleuté.
  const zig = th * 7.5 + 0.9 * Math.abs(((v * 2.2 + 10) % 2) - 1) * 2 + 1.6 * perlin2(th * 0.9, v * 1.3);
  const flamme = lisse(0.2, 0.75, Math.sin(zig)) * lisse(0.12, 0.32, u);
  const strie = 0.07 * Math.sin(th * 46 + perlin2(th * 3, v * 2) * 2);
  const bande = lisse(0.55, 0.9, v) * 0.25;
  let c = mix(T.ocre, T.brun, 0.2 + 0.3 * lisse(0.6, 1, u) + bande);
  c = mix(c, T.flamme, flamme * 0.8);
  c = mix(c, T.apex, lisse(0.24, 0.06, u) * 0.85);
  c = mix(c, T.bord, lisse(THETA - 0.22, THETA - 0.06, th) * 0.8);
  // Au-delà du bord de l'ouverture : la chair qui la remplit.
  c = mix(c, mix(T.peau, T.ocre, 0.12), lisse(THETA + 0.0, THETA + 0.05, th));
  return c.map((x) => x * (1 + strie));
}

let parties = null;
/** Vrai si le point (au repos) est sur la coquille plutôt que sur le corps. */
export function estCoquille(x, y, z) {
  parties ??= { coq: scene(coquille()), corps: scene([corps(), manteau()]) };
  return parties.coq.d(x, y, z) < parties.corps.d(x, y, z);
}

function couleur(p, mat, n) {
  const [x, y, z] = p;
  // Coquille : poids de matière, ou (passage de simplification, sans matières) la forme la plus
  // proche.
  const wc = mat.coquille ?? (estCoquille(x, y, z) ? 1 : 0);
  // Peau : gris brun, réseau de sillons sombres entre les tubercules, sole plus claire.
  const g = perlin3(x * 1500, y * 1500, z * 1500);
  const res = 1 - Math.abs(g);
  let c = mix(T.peau, T.sillon, lisse(0.86, 0.97, res) * 0.6);
  c = mix(c, mix(T.peau, T.sole, 0.65), lisse(0.0045, 0.0015, y));
  c = mix(c, mix(T.peau, T.ocre, 0.2), (mat.manteau ?? 0) * 0.5);
  c = mix(c, mix(T.peau, T.sillon, 0.3), (mat.tentacule ?? 0) * 0.6);
  c = mix(c, T.oeil, (mat.oeil ?? 0) * 0.9);
  c = mix(c, couleurCoquille(p), wc);
  return c;
}

const ESCARGOT = {
  nom: 'escargot',
  pas: 0.36,
  triangles: 26000,
  erreur: 0.002,
  poidsCouleur: 0.4,
  os: Object.keys(OS_ESCARGOT),
  matieres: ['peau', 'sole', 'manteau', 'tentacule', 'oeil', 'coquille'],
  occlusion: { pas: 0.0015, n: 5, force: 1.1, etalon: true },
  influences: { douceur: 0.0015 },
  formes,
  couleur,
};
export default ESCARGOT;
export { formes };
