/**
 * Lames minces de roches magmatiques, dessinées par calcul : cristaux jointifs (roche grenue),
 * microlites et phénocristaux dans du verre (roche microlitique), verre seul. Champ = disque de rayon 1.
 */
export type Mineral = 'quartz' | 'feldspath' | 'mica' | 'pyroxene' | 'olivine';
export type Texture = 'grenue' | 'microlitique' | 'vitreuse';
export interface Cristal { pts: number[]; mineral: Mineral; phase: number; ton: number; grand: boolean }
export const MINERAUX: Record<Mineral, { nom: string; indice: string }> = {
  quartz: { nom: 'quartz', indice: 'incolore, sans fente, gris à blanc en lumière polarisée' },
  feldspath: { nom: 'feldspath', indice: 'clair, rayé de bandes grises et blanches en lumière polarisée' },
  mica: { nom: 'mica noir', indice: 'brun en lumière naturelle, avec de fines fentes parallèles' },
  pyroxene: { nom: 'pyroxène', indice: 'beige verdâtre, orange ou bleu en lumière polarisée' },
  olivine: { nom: 'olivine', indice: 'presque incolore, très vive en lumière polarisée' },
};
export interface Lame { id: string; nom: string; texture: Texture; champ: number; grains: [Mineral, number][]; n: number; phenos: [Mineral, number][]; fond: string; provenance: string }
export const LAMES: Lame[] = [
  { id: 'granite', nom: 'granite', texture: 'grenue', champ: 6, n: 40, grains: [['quartz', 0.32], ['feldspath', 0.52], ['mica', 0.16]], phenos: [], fond: '#efece4', provenance: 'roche plutonique claire' },
  { id: 'basalte', nom: 'basalte', texture: 'microlitique', champ: 3, n: 230, grains: [['feldspath', 0.86], ['pyroxene', 0.14]], phenos: [['olivine', 0.3], ['olivine', 0.17], ['pyroxene', 0.22]], fond: '#76695c', provenance: 'coulée de lave sombre' },
  { id: 'gabbro', nom: 'gabbro', texture: 'grenue', champ: 6, n: 46, grains: [['feldspath', 0.52], ['pyroxene', 0.48]], phenos: [], fond: '#e9e6da', provenance: 'roche plutonique sombre' },
  { id: 'obsidienne', nom: 'obsidienne', texture: 'vitreuse', champ: 3, n: 0, grains: [], phenos: [], fond: '#a3917c', provenance: 'lave refroidie d’un coup' },
  { id: 'andesite', nom: 'andésite', texture: 'microlitique', champ: 3, n: 210, grains: [['feldspath', 1]], phenos: [['feldspath', 0.3], ['feldspath', 0.22], ['feldspath', 0.19], ['pyroxene', 0.18], ['feldspath', 0.13]], fond: '#8d8478', provenance: 'lave grise' },
];
export const lame = (id: string) => LAMES.find((l) => l.id === id) ?? LAMES[0];

function hasard(graine: number) {
  let s = graine * 7919 + 17;
  return () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
}
/** Coupe un polygone par la médiatrice entre a et b, du côté de a. */
function couper(p: number[], ax: number, ay: number, bx: number, by: number): number[] {
  const [mx, my, nx, ny] = [(ax + bx) / 2, (ay + by) / 2, bx - ax, by - ay];
  const d = (i: number) => (p[i] - mx) * nx + (p[i + 1] - my) * ny;
  const r: number[] = [];
  for (let i = 0; i < p.length; i += 2) {
    const j = (i + 2) % p.length;
    const [u, v] = [d(i), d(j)];
    if (u <= 0) r.push(p[i], p[i + 1]);
    if (u * v < 0) { const t = u / (u - v); r.push(p[i] + t * (p[j] - p[i]), p[i + 1] + t * (p[j + 1] - p[i + 1])); }
  }
  return r;
}
export function dedans(p: number[], x: number, y: number): boolean {
  let q = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < ((p[j] - p[i]) * (y - p[i + 1])) / (p[j + 1] - p[i + 1]) + p[i]) q = !q;
  return q;
}
const tirer = (l: [Mineral, number][], h: number): Mineral => { let s = 0; for (const [m, w] of l) { s += w; if (h <= s) return m; } return l[l.length - 1][0]; };
const cache = new Map<string, Cristal[]>();
export function cristaux(id: string): Cristal[] {
  const deja = cache.get(id);
  if (deja) return deja;
  const l = lame(id);
  const h = hasard(LAMES.indexOf(l) + 3);
  const r: Cristal[] = [];
  if (l.texture === 'grenue') {
    const c: [number, number][] = [];
    for (let k = 0; c.length < l.n && k < 4000; k++) { const [x, y] = [h() * 2.6 - 1.3, h() * 2.6 - 1.3]; if (c.every(([a, b]) => Math.hypot(a - x, b - y) > 0.27)) c.push([x, y]); }
    c.forEach(([x, y], i) => {
      let p = [-1.4, -1.4, 1.4, -1.4, 1.4, 1.4, -1.4, 1.4];
      c.forEach(([a, b], j) => { if (i !== j && p.length) p = couper(p, x, y, a, b); });
      if (p.length >= 6) r.push({ pts: p, mineral: tirer(l.grains, (i * 0.618 + 0.13) % 1), phase: h() * Math.PI, ton: h(), grand: true });
    });
  } else {
    const places: [number, number][] = [[-0.36, 0.22], [0.42, -0.28], [0.3, 0.52], [-0.42, -0.5], [0.02, -0.68]];
    l.phenos.forEach(([mineral, t], i) => {
      const a0 = h() * 3;
      const cotes = mineral === 'feldspath' ? 4 : 6;
      const pts: number[] = [];
      for (let k = 0; k < cotes; k++) { const a = a0 + (k / cotes) * 6.283 + (h() - 0.5) * 0.25; const q = t * (0.85 + 0.3 * h()); const [u, v] = [q * Math.cos(a - a0) * (mineral === 'feldspath' ? 1.25 : 1.1), q * Math.sin(a - a0) * 0.85]; pts.push(places[i][0] + u * Math.cos(a0) - v * Math.sin(a0), places[i][1] + u * Math.sin(a0) + v * Math.cos(a0)); }
      r.push({ pts, mineral, phase: h() * Math.PI, ton: h(), grand: true });
    });
    for (let k = 0; k < l.n; k++) {
      const [x, y] = [h() * 2 - 1, h() * 2 - 1];
      if (r.some((c) => c.grand && dedans(c.pts, x, y))) continue;
      const a = 0.35 + (h() - 0.5) * 1.5;
      const [L, e] = [0.045 + 0.045 * h(), 0.008 + 0.006 * h()];
      const [cx, sx] = [Math.cos(a), Math.sin(a)];
      r.push({ pts: [[-L, -e], [L, -e], [L, e], [-L, e]].flatMap(([u, v]) => [x + u * cx - v * sx, y + u * sx + v * cx]), mineral: tirer(l.grains, h()), phase: a, ton: h(), grand: false });
    }
  }
  cache.set(id, r);
  return r;
}
/** Cristal visé, le plus grand d'abord (null : verre). */
export const viser = (id: string, x: number, y: number): Cristal | null => cristaux(id).find((c) => dedans(c.pts, x, y)) ?? null;

const NATUREL: Record<Mineral, [number, number, number]> = { quartz: [246, 246, 241], feldspath: [232, 226, 214], mica: [168, 108, 56], pyroxene: [205, 198, 160], olivine: [228, 236, 210] };
const POLARISE: Record<Mineral, [number, number, number][]> = { quartz: [[226, 230, 234], [250, 246, 226]], feldspath: [[196, 201, 208], [170, 177, 188]], mica: [[214, 128, 58], [122, 160, 84]], pyroxene: [[236, 146, 52], [62, 134, 214], [214, 88, 120]], olivine: [[232, 82, 158], [58, 180, 214], [250, 196, 58]] };
const css = (c: number[], k: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')})`;
/** Éclairement d'un cristal entre polariseurs croisés : il s'éteint quatre fois par tour. */
export const eclat = (c: Cristal, degres: number) => Math.sin(2 * ((degres * Math.PI) / 180 + c.phase)) ** 2;
export function couleurCristal(c: Cristal, polarise: boolean, degres: number): string {
  if (!polarise) return css(NATUREL[c.mineral], (0.93 + 0.1 * c.ton) * (c.mineral === 'mica' ? 0.8 + 0.4 * Math.abs(Math.cos((degres * Math.PI) / 180 + c.phase)) : 1));
  const l = POLARISE[c.mineral];
  return css(l[Math.floor(c.ton * l.length) % l.length], 0.07 + 0.93 * eclat(c, degres));
}
export const couleurFond = (id: string, polarise: boolean) => (polarise ? '#0b0b0d' : lame(id).fond);
/** Plus grand cristal du champ (mm). */
export function plusGrand(id: string): number {
  const l = lame(id);
  let t = 0;
  for (const c of cristaux(id)) { let [a, b] = [2, -2]; let [q, s] = [2, -2]; for (let i = 0; i < c.pts.length; i += 2) { const [x, y] = [Math.max(-1, Math.min(1, c.pts[i])), Math.max(-1, Math.min(1, c.pts[i + 1]))]; a = Math.min(a, x); b = Math.max(b, x); q = Math.min(q, y); s = Math.max(s, y); } t = Math.max(t, b - a, s - q); }
  return (t * l.champ) / 2;
}
