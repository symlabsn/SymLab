// Ver de terre sculpté (type Lumbricus, ≈ 15 cm) : une centaine d'anneaux, museau pointu
// (prostomium), clitellum lisse et renflé au premier tiers, queue un peu aplatie, vaisseau sanguin
// du dos visible sous la peau. Modelé tout droit, tête vers +x ; le site le courbe et fait courir
// les ondes de contraction avec une chaîne d'os. Mètres, sol à y = 0.
import { lisse, perlin2 } from '../bruit.js';

export const X0_VER = 0.075;
export const LONG_VER = 0.15;
export const CHAINE_VER = { x0: X0_VER - 0.002, pas: 0.146 / 21, n: 22 };
export const Y_VER = 0.0036;
const ANNEAUX = 112;
const CLIT = [0.225, 0.305];

const t = (x) => (X0_VER - x) / LONG_VER;
export const clitellum = (u) => lisse(CLIT[0] - 0.006, CLIT[0] + 0.006, u) * lisse(CLIT[1] + 0.006, CLIT[1] - 0.006, u);
/** Rayon du corps à la fraction u de sa longueur (0 : tête). */
export function rayonVer(u) {
  if (u <= 0 || u >= 1) return 0;
  const bouts = Math.sqrt(Math.min(1, u / 0.055)) * Math.pow(Math.min(1, (1 - u) / 0.08), 0.42);
  const c = clitellum(u);
  const corps = 0.0031 + 0.0004 * lisse(0.05, 0.2, u) - 0.0005 * lisse(0.35, 0.95, u);
  const a = Math.abs(Math.cos(u * Math.PI * ANNEAUX));
  // Sillon net entre deux anneaux ; le clitellum est presque lisse.
  return bouts * (corps + 0.00055 * c) * (1 - 0.085 * (1 - 0.8 * c) * Math.pow(a, 7));
}

const forme = {
  type: 'ver',
  os: 'corps',
  matiere: 'peau',
  k: 0.0005,
  boite: [X0_VER - LONG_VER, 0, -0.0042, X0_VER, 0.0078, 0.0042],
  d(x, y, z) {
    const u = t(x);
    const v = Math.min(0.999, Math.max(0.001, u));
    // Ventre un peu aplati, queue plus large que haute.
    const plat = 1 + 0.25 * lisse(0.75, 0.97, v);
    const dy = (y - Y_VER) * (y < Y_VER ? 1.1 : 1) * plat;
    const l = Math.hypot(dy, z / (1 + 0.12 * lisse(0.75, 0.97, v))) - rayonVer(v);
    const bout = u < 0.001 ? (0.001 - u) * LONG_VER : u > 0.999 ? (u - 0.999) * LONG_VER : 0;
    return (bout > 0 ? Math.hypot(Math.max(l, 0), bout) : l) * 0.72;
  },
};

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const TEINTES = { dos: hex('#7a4540'), rose: hex('#b8766a'), ventre: hex('#cf9d8d'), clitellum: hex('#c98d72'), vaisseau: hex('#5a2430'), sillon: hex('#5e3330'), tete: hex('#5f3036') };
const T = TEINTES;

function couleur([x, y, z]) {
  const u = t(x);
  const h = Math.atan2(y - Y_VER, Math.abs(z)); // -π/2 : ventre, π/2 : dos
  let c = mix(T.rose, T.dos, lisse(-0.1, 1.0, h));
  c = mix(c, T.ventre, lisse(-0.2, -1.0, h) * 0.85);
  c = mix(c, T.tete, lisse(0.16, 0.02, u) * lisse(-0.6, 0.7, h) * 0.75);
  c = mix(c, T.vaisseau, lisse(0.0009, 0.0003, Math.abs(z + 0.0003 * Math.sin(u * 160))) * lisse(0.3, 0.9, h) * 0.6);
  c = mix(c, T.sillon, Math.pow(Math.abs(Math.cos(u * Math.PI * ANNEAUX)), 9) * 0.4);
  c = mix(c, T.clitellum, clitellum(u) * (0.65 + 0.2 * lisse(-0.5, 0.5, h)));
  const g = 0.05 * perlin2(x * 900, h * 4);
  return c.map((v) => v * (1 + g));
}

const VER = {
  nom: 'ver',
  pas: 0.17,
  triangles: 26000,
  erreur: 0.0006,
  os: ['corps'],
  matieres: ['peau'],
  occlusion: { pas: 0.0004, n: 5, force: 1.3, etalon: true },
  influences: { douceur: 0.001 },
  formes: () => [forme],
  couleur,
};
export default VER;
