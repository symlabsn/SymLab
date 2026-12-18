// Vipère heurtante sculptée (Bitis arietans, savane du Sénégal), allongée tout droit : tête large,
// plate et triangulaire bien distincte du cou, narines tournées vers le haut au bout du museau,
// arcades au-dessus des yeux, lèvres claires ; corps très épais à ventre plat ; queue courte et
// pointue. Dos jaune brun à chevrons sombres bordés de jaune pâle, pointe vers la queue ; ventre
// crème à grandes écailles transversales. 1 m. Mètres, sol à y = 0, museau à x = 0, queue vers −x.
// Le site courbe ce corps le long du chemin du serpent (une chaîne d'os, voir savane.jsx).
import { cone, ellipsoide, plan, scene } from './sdf.js';
import { lisse } from '../bruit.js';

const Y = [0, 1, 0];
export const LONGUEUR = 1;
export const RAYON = 0.036;
/** Chaîne d'os le long du corps : premier os (tête), espacement. */
export const CHAINE = { x0: -0.03, pas: 0.03, n: 33 };

/** Rayon du corps (m) à l'abscisse x (0 au museau, −1 au bout de la queue). */
export function rayon(x) {
  const t = -x / LONGUEUR;
  if (t < 0.075) return 0.0128;
  if (t < 0.2) return 0.0128 + (RAYON * 0.85 - 0.0128) * lisse(0.075, 0.2, t);
  if (t < 0.84) return RAYON * (0.85 + 0.15 * Math.sin(((t - 0.2) / 0.64) * Math.PI));
  return RAYON * 0.85 * Math.pow(Math.max(0, 1 - (t - 0.84) / 0.16), 0.85) + 0.0015 * (1 - t);
}

function formes() {
  const c = (e) => ({ os: 'corps', ...e });
  const f = [];
  // Corps : section ovale, plus large que haute, posée à plat.
  const xs = [];
  for (let x = -0.06; x > -LONGUEUR + 0.002; x -= 0.02) xs.push(x);
  xs.push(-LONGUEUR + 0.002);
  for (let i = 0; i < xs.length - 1; i++) {
    const [a, b] = [xs[i], xs[i + 1]];
    const ra = rayon(a);
    const rb = rayon(b);
    f.push(cone([a, ra * 0.62, 0], [b, rb * 0.62, 0], ra, rb, c({ aplat: [Y, 0.7], k: 0.008 })));
  }
  // Tête : large en arrière (angles des mâchoires), plate, museau arrondi ; cou étroit.
  f.push(cone([-0.043, 0.0112, 0], [-0.009, 0.0104, 0], 0.028, 0.0118, c({ aplat: [Y, 0.42], k: 0.007 })));
  f.push(ellipsoide([-0.0075, 0.0098, 0], [0.0085, 0.0066, 0.0112], c({ k: 0.005 })));
  for (const s of [1, -1]) {
    f.push(ellipsoide([-0.036, 0.0088, 0.0168 * s], [0.0125, 0.0078, 0.0098], c({ k: 0.006 })));
    // Arcade au-dessus de l'œil.
    f.push(ellipsoide([-0.0215, 0.0152, 0.0128 * s], [0.0065, 0.0026, 0.0045], c({ k: 0.0025 })));
  }
  f.push(cone([-0.05, 0.0088, 0], [-0.075, 0.0085, 0], 0.0128, 0.0126, c({ aplat: [Y, 0.66], k: 0.01 })));
  // Fente de la bouche le long des lèvres, narines vers le haut.
  for (const s of [1, -1]) {
    f.push(cone([-0.003, 0.0062, 0.0085 * s], [-0.04, 0.0054, 0.025 * s], 0.0007, 0.0006, c({ op: '-', k: 0.0006 })));
    f.push(ellipsoide([-0.0045, 0.0142, 0.0046 * s], [0.0016, 0.0014, 0.0013], c({ op: '-', k: 0.0006 })));
  }
  // Ventre plat.
  f.push(plan([0, 0.0008, 0], [0, -1, 0], { op: '&', k: 0.004 }));
  return f;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const TEINTES = {
  fond: hex('#9c7d45'),
  dore: hex('#c2a057'),
  pale: hex('#eadb98'),
  chevron: hex('#2c1d10'),
  noir: hex('#150e08'),
  ventre: hex('#e5dcc0'),
  tache: hex('#5b4a33'),
  tete: hex('#9c8256'),
  levre: hex('#dfd2ab'),
};
const T = TEINTES;

function couleur([x, y, z], mat, n) {
  const r = rayon(x);
  const yc = r * 0.62;
  // Angle autour du corps : 0 sur le dos, ±π/2 sur les flancs.
  const lat = Math.abs(Math.atan2(z, y - yc * 0.6));
  let c = mix(T.fond, T.dore, 0.35 + 0.25 * Math.sin(x * 37));
  if (x < -0.075 && x > -0.985) {
    // Chevrons sombres pointés vers la queue, bordés de jaune pâle ; barres sombres sur les flancs.
    const u = (x - lat * 0.026) / 0.056;
    const fr = u - Math.floor(u);
    const sombre = lisse(0.2, 0.24, fr) * lisse(0.58, 0.54, fr);
    const bord = Math.max(lisse(0.12, 0.17, fr) * lisse(0.24, 0.2, fr), lisse(0.54, 0.58, fr) * lisse(0.66, 0.61, fr));
    const dos = lisse(1.35, 1.05, lat);
    c = mix(c, T.pale, bord * dos * 0.9);
    c = mix(c, mix(T.chevron, T.noir, lisse(0.3, 0.45, fr) * lisse(0.5, 0.4, fr)), sombre * dos * 0.95);
    const v = (x + 0.028) / 0.056;
    const fv = v - Math.floor(v);
    const flanc = lisse(1.0, 1.25, lat) * lisse(1.75, 1.55, lat);
    c = mix(c, T.chevron, lisse(0.3, 0.36, fv) * lisse(0.6, 0.54, fv) * flanc * 0.7);
  } else if (x >= -0.075) {
    // Tête : bande sombre entre les yeux, barres obliques sous l'œil, lèvres claires.
    c = mix(T.tete, T.dore, 0.25);
    c = mix(c, T.chevron, lisse(0.004, 0.0015, Math.abs(x + 0.024)) * lisse(0.6, 0.85, n[1]) * 0.85);
    const barre = Math.abs(x + 0.024 + (0.012 - y) * 0.9);
    c = mix(c, T.chevron, lisse(0.0035, 0.0015, barre) * lisse(0.4, 0.1, n[1]) * lisse(0.006, 0.0075, y) * 0.8);
    c = mix(c, T.levre, lisse(0.0075, 0.0058, y) * lisse(0.0, -0.2, n[1] - 0.1) * 0.85);
    c = mix(c, T.chevron, lisse(-0.055, -0.07, x) * lisse(0.5, 0.9, n[1]) * 0.6);
  }
  // Ventre crème à grandes écailles transversales, petites taches sur les côtés.
  const ventre = lisse(-0.15, -0.55, n[1]) + lisse(0.004, 0.0015, y);
  const scute = lisse(0.8, 0.95, Math.cos(x * 950));
  const tache = lisse(0.6, 0.95, Math.sin(x * 210) * Math.sin(z * 900)) * lisse(0.3, 0.7, Math.abs(n[2]));
  const cv = mix(mix(T.ventre, T.tache, tache * 0.6), T.fond, scute * 0.25);
  c = mix(c, cv, Math.min(1, ventre));
  return c;
}

const VIPERE = {
  nom: 'vipere',
  pas: 0.9,
  triangles: 22000,
  erreur: 0.0006,
  os: ['corps'],
  matieres: ['ecaille'],
  occlusion: { pas: 0.004, n: 5, force: 1.05, etalon: true },
  influences: { douceur: 0.01 },
  formes,
  couleur,
};
export default VIPERE;

export { formes };
export function champ() {
  return scene(formes());
}
