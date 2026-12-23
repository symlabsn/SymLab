// Terrain du bassin versant (SVT 5e, L2) : collines, rivière qui descend de gauche à droite, lagune.
// Fonctions pures lues par la maquette 3D et par la carte 2D.
// Repère : x de -6 à 6, z de -4 (fond) à 4 (devant). Les 20 km de rivière tiennent dans la maquette.
import { alea, clamp, fbm2, lisse, melange } from '../svt3d/bruit';

export const L = 12;
export const P = 8;
export const BAS = -0.95;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const C = Object.fromEntries(Object.entries({ sable: '#cbb084', herbe: '#8f9448', vert: '#64803a', roche: '#a07a55', humide: '#5b4a30', champ: '#94683f', cour: '#c0a276', vase: '#6b5d43' }).map(([k, v]) => [k, hex(v)]));

// ——— Tracé de la rivière ——————————————————————————————————————————————————————————————————————
const PTS = [[-6.6, -2.6], [-6, -2.4], [-4.2, -1.9], [-2.4, -0.6], [-0.6, 0.1], [1.2, 0], [2.8, 0.9], [4.2, 1.7], [6, 2], [6.6, 2.1]];
/** Ordonnée de la rivière à l'abscisse x (courbe lisse passant par les points). */
export function riviere(x) {
  let i = 1;
  while (i < PTS.length - 3 && x > PTS[i + 1][0]) i++;
  const [a, b, c, d] = [PTS[i - 1], PTS[i], PTS[i + 1], PTS[i + 2]];
  const h = c[0] - b[0];
  const t = clamp((x - b[0]) / h);
  const mb = (c[1] - a[1]) / (c[0] - a[0]);
  const mc = (d[1] - b[1]) / (d[0] - b[0]);
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * h * mb + (-2 * t3 + 3 * t2) * c[1] + (t3 - t2) * h * mc;
}
/** Niveau de l'eau : la rivière descend jusqu'à la lagune (niveau 0). */
export const niveauEau = (x) => 1.12 * Math.max(0, (3.1 - x) / 9.1) ** 1.3;
export const demiLargeur = (x) => 0.12 + 0.14 * clamp((x + 6) / 10);
export const X0 = -5.72;
const X20 = 4.55;
const TABLE = (() => {
  const l = [{ x: -6, s: 0 }];
  for (let i = 1; i <= 480; i++) {
    const x = -6 + (i / 480) * 12;
    const p = l[i - 1];
    l.push({ x, s: p.s + Math.hypot(x - p.x, riviere(x) - riviere(p.x)) });
  }
  return l;
})();
const longueurA = (x) => {
  const u = clamp((x + 6) / 12) * 480;
  const i = Math.min(479, Math.floor(u));
  return TABLE[i].s + (TABLE[i + 1].s - TABLE[i].s) * (u - i);
};
const S0 = longueurA(X0);
const PAR_KM = (longueurA(X20) - S0) / 20;
export const kmDe = (x) => (longueurA(x) - S0) / PAR_KM;
/** Point de la rivière au kilomètre km : position, niveau de l'eau, direction. */
export function pointKm(km) {
  const s = S0 + km * PAR_KM;
  let a = 0;
  let b = 480;
  while (b - a > 1) {
    const m = (a + b) >> 1;
    if (TABLE[m].s < s) a = m;
    else b = m;
  }
  const t = clamp((s - TABLE[a].s) / (TABLE[b].s - TABLE[a].s));
  const x = TABLE[a].x + (TABLE[b].x - TABLE[a].x) * t;
  const z = riviere(x);
  const pente = (riviere(x + 0.05) - riviere(x - 0.05)) / 0.1;
  const n = Math.hypot(1, pente);
  return { x, z, y: niveauEau(x), dx: 1 / n, dz: pente / n };
}

export const LAGUNE = { x: 4.75, z: 2.35, rx: 1.75, rz: 1.45 };
/** Replats où l'on construit : centre, demi-tailles, hauteur au-dessus de l'eau voisine. */
export const REPLATS = {
  champ: { x: -4.35, z: 0.15, l: 1.25, p: 1.05, y: 0.98 },
  village: { x: -2.35, z: 1.6, l: 0.75, p: 1.0, y: 0.72 },
  quartier: { x: -1.75, z: -2.35, l: 1.35, p: 0.95, y: 0.78 },
  usine: { x: -0.15, z: 1.75, l: 1.0, p: 0.75, y: 0.5 },
  decharge: { x: 1.35, z: -1.3, l: 0.8, p: 0.55, y: 0.45 },
  ecole: { x: 3.55, z: -1.35, l: 1.05, p: 0.7, y: 0.5 },
  pecheurs: { x: 2.35, z: 2.9, l: 0.62, p: 0.7, y: 0.2 },
};
export function hauteur(x, z) {
  const r = riviere(x);
  const ye = niveauEau(x);
  const pente = (riviere(x + 0.05) - riviere(x - 0.05)) / 0.1;
  const d = Math.abs(z - r) / Math.hypot(1, pente);
  const n = fbm2(x * 0.7 + 4, z * 0.7 + 1, { octaves: 4 });
  const mont = clamp((3.5 - x) / 8);
  let y = ye + 0.09 + lisse(0.2, 3.4, d) * (0.32 + 0.62 * mont) + n * 0.1;
  // Collines du fond et de l'amont : le bord du bassin versant.
  y += 0.95 * Math.exp(-(((x + 4.7) / 1.5) ** 2) - ((z + 4.1) / 0.95) ** 2) + 0.6 * Math.exp(-(((x - 0.1) / 1.5) ** 2) - ((z + 4.4) / 0.8) ** 2) + 0.42 * Math.exp(-(((x + 5.8) / 1.0) ** 2) - ((z - 3.2) / 1.5) ** 2);
  for (const q of Object.values(REPLATS)) y = melange(q.y, y, lisse(1.0, 1.42, Math.max(Math.abs(x - q.x) / q.l, Math.abs(z - q.z) / q.p)));
  const w = demiLargeur(x);
  y = melange(ye - 0.13, y, lisse(w * 0.75, w * 1.55, d));
  const g = Math.hypot((x - LAGUNE.x) / LAGUNE.rx, (z - LAGUNE.z) / LAGUNE.rz) * (1 + 0.1 * fbm2(x * 0.9, z * 0.9 + 7, { octaves: 2 }));
  return melange(-0.42, y, lisse(0.62, 1.08, g));
}
const dans = (q, x, z, k = 1) => Math.abs(x - q.x) < q.l * k && Math.abs(z - q.z) < q.p * k;
export function couleurSol(x, z, y) {
  const n = fbm2(x * 1.3 + 3, z * 1.3, { octaves: 3 });
  let q = mix(C.herbe, C.sable, clamp(0.45 + n * 1.1));
  q = mix(q, C.roche, lisse(1.25, 1.85, y) * 0.75);
  const d = Math.abs(z - riviere(x));
  q = mix(q, C.vert, lisse(1.1, 0.35, d) * 0.7);
  q = mix(q, C.vase, lisse(demiLargeur(x) * 1.5, demiLargeur(x), d));
  if (y < 0.06) q = mix(q, C.vase, lisse(0.06, -0.1, y));
  if (dans(REPLATS.champ, x, z)) q = mix(C.champ, C.humide, 0.3 + 0.3 * Math.sin(z * 38));
  for (const k of ['quartier', 'usine', 'decharge', 'ecole', 'village', 'pecheurs']) if (dans(REPLATS[k], x, z, 1.05)) q = mix(q, C.cour, 0.75);
  return q;
}
export const COUCHES = [[0, '#8f7a4e'], [0.16, '#a4602c'], [0.5, '#c08a5c'], [1.1, '#97908a']];

// ——— Emplacements ———————————————————————————————————————————————————————————————————————————————
export const BATIMENTS = [];
{
  let k = 0;
  for (const z of [-1.75, -2.5, -3.15]) for (let i = 0; i < 4; i++) BATIMENTS.push(['maison', -2.8 + i * 0.66, z, 0.03 * (i - 2), 0.86, 1, 1, k++ % 4]);
  for (const [x, z, a] of [[-2.75, 1.15, 0], [-1.95, 1.35, 1], [-2.6, 2.05, 2], [-1.95, 2.25, 0]]) BATIMENTS.push(['case', x, z, a, 0.95, 1, 1, 0]);
  BATIMENTS.push(['ecole', 3.55, -1.4, 0, 0.92, 1, 1, 0]);
  for (const [x, z] of [[2.1, 2.7], [2.45, 3.3]]) BATIMENTS.push(['case', x, z, 0.4, 0.85, 1, 1, 0]);
}
export const USINE = [-0.3, 1.85];
export const EPURATION = [-0.62, -1.05];
export const FILTRE = [-0.95, 1.15];
export const TAS = [[1.0, -1.25], [1.4, -1.05], [1.8, -1.3], [1.2, -1.6], [1.65, -1.65], [0.85, -1.55], [1.35, -1.38]];
export const BACS = [[1.0, -1.1], [1.55, -1.1]];
/** Chemin du rejet, de la source à la rivière (point d'arrivée au kilomètre de la source). */
export const REJETS = { champ: [-4.0, -0.95], quartier: [-1.75, -1.35], usine: [-0.35, 1.2], decharge: [1.35, -0.8] };
export const ECOLE = [3.55, -1.4];

const libre = (x, z, marge = 0.1) => {
  if (Math.abs(x) > 5.75 || Math.abs(z) > 3.75) return false;
  if (Math.abs(z - riviere(x)) < 0.42 + demiLargeur(x)) return false;
  if (Math.hypot((x - LAGUNE.x) / LAGUNE.rx, (z - LAGUNE.z) / LAGUNE.rz) < 1.14) return false;
  if (Math.hypot(x - EPURATION[0], z - EPURATION[1]) < 0.7) return false;
  if (Object.values(REPLATS).some((q) => Math.abs(x - q.x) < q.l + marge && Math.abs(z - q.z) < q.p + marge)) return false;
  return !Object.values(REJETS).some(([a, b]) => Math.hypot(a - x, b - z) < 0.45);
};
export const ARBRES = (() => {
  const r = alea(12);
  const l = [];
  for (let i = 0; i < 5000 && l.length < 62; i++) {
    const x = (r() - 0.5) * 11.5;
    const z = (r() - 0.5) * 7.5;
    if (!libre(x, z) || l.some((a) => Math.hypot(a.x - x, a.z - z) < 0.44)) continue;
    // Devant la rivière, peu d'arbres hauts : ils cacheraient l'eau.
    const devant = z > riviere(x);
    if (devant && (z < riviere(x) + 1.2 || l.filter((t) => t.z > riviere(t.x)).length > 13)) continue;
    const type = ['acacia', 'feuillu', 'acacia', 'buisson', 'feuillu', 'palmier'][l.length % 6];
    l.push({ type: type === 'palmier' && x < 1 ? 'acacia' : type, x, z, y: hauteur(x, z) - 0.01, e: (devant ? 0.55 : 0.75) + r() * 0.3, a: r() * 6.28, avant: 1, apres: 1 });
  }
  return l;
})();
export const HERBES = (() => {
  const r = alea(21);
  const l = [];
  for (let i = 0; i < 9000 && l.length < 900; i++) {
    const x = (r() - 0.5) * 11.8;
    const z = (r() - 0.5) * 7.8;
    const d = Math.abs(z - riviere(x)) - demiLargeur(x);
    if (d < 0.1 || (d > 1.1 && r() > 0.45)) continue;
    if (Object.values(REPLATS).some((q) => dans(q, x, z, 1.04)) || hauteur(x, z) < 0.05) continue;
    l.push({ x, z, y: hauteur(x, z), e: 0.6 + r() * 0.7, a: r() * 6.28, avant: 1, apres: 1 });
  }
  return l;
})();
/** Bande de roseaux entre le champ et la rivière. */
export const ROSEAUX = (() => {
  const r = alea(5);
  return Array.from({ length: 95 }, () => {
    const x = -5.55 + r() * 2.5;
    const z = riviere(x) + demiLargeur(x) + 0.09 + r() * 0.3;
    return { x, z, y: hauteur(x, z) - 0.02, e: 0.5 + r() * 0.35, a: r() * 6, avant: 1, apres: 1 };
  });
})();
export const CHOUX = (() => {
  const q = REPLATS.champ;
  const l = [];
  const r = alea(3);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 11; j++) l.push({ x: q.x - q.l + 0.1 + i * 0.137, z: q.z - q.p + 0.12 + j * 0.184, y: q.y + 0.005, e: 0.85 + r() * 0.4, a: r() * 6, avant: 1, apres: 1 });
  return l;
})();
/** Où se tient l'épingle d'une station, sur la berge. */
export function bergeStation(km) {
  const p = pointKm(km);
  return km >= 20 ? [4.35, 1.95] : [p.x, p.z];
}
