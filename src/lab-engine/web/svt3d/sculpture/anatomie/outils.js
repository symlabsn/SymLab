// Briques communes des squelettes et des organes sculptés : courbes lisses, os longs avec leurs
// têtes, vertèbres, côtes, tubes bosselés (intestins). Code pur, partagé par le script de
// sculpture (Node) et le site.
import { cone, ellipsoide, tube } from '../sdf.js';

export const Z = [0, 0, 1];
export const COTES = [
  [1, 'G'],
  [-1, 'D'],
];
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const mel = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const long = (v) => Math.hypot(v[0], v[1], v[2]);
export const unit = (v) => {
  const l = long(v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
export const croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Courbe lisse (Catmull-Rom) passant par les points : t de 0 à 1 → position ou direction. */
export function courbe(points) {
  const n = points.length - 1;
  const at = (i) => points[Math.max(0, Math.min(n, i))];
  const pos = (t) => {
    const u = Math.max(0, Math.min(1, t)) * n;
    const i = Math.min(n - 1, Math.floor(u));
    const f = u - i;
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return b.map((_, q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * f + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * f * f + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * f * f * f));
  };
  return { pos, dir: (t) => unit(add(pos(Math.min(1, t + 0.01)), pos(Math.max(0, t - 0.01)), -1)) };
}

/** Points régulièrement répartis (en longueur) le long d'une courbe. */
export function semer(points, n) {
  const c = courbe(points);
  const N = 200;
  const L = [0];
  let p = c.pos(0);
  for (let i = 1; i <= N; i++) {
    const q = c.pos(i / N);
    L.push(L[i - 1] + long(add(q, p, -1)));
    p = q;
  }
  const out = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const s = (L[N] * k) / Math.max(1, n - 1);
    while (j < N - 1 && L[j + 1] < s) j++;
    const t = (j + (s - L[j]) / Math.max(1e-9, L[j + 1] - L[j])) / N;
    out.push({ p: c.pos(t), d: c.dir(t), t });
  }
  return out;
}

/** Tube lisse le long d'une courbe ; rayon constant ou fonction de t. */
export function conduit(points, rayon, meta = {}, n = 0) {
  const pts = semer(points, n || Math.max(6, points.length * 4));
  const r = typeof rayon === 'function' ? pts.map((q) => rayon(q.t)) : rayon;
  return tube(pts.map((q) => q.p), r, { k: (typeof rayon === 'function' ? Math.min(...r) : rayon) * 0.3, ...meta });
}

/** Tube à bosses régulières (gros intestin, caecum) : sphères enfilées, étranglées entre elles. */
export function bosses(points, rayon, n, meta = {}) {
  const pts = semer(points, n);
  const r = typeof rayon === 'function' ? rayon : () => rayon;
  return pts.map((q) => ellipsoide(q.p, [r(q.t), r(q.t), r(q.t)], { k: r(q.t) * 0.28, ...meta }));
}

/**
 * Os long : diaphyse un peu creusée au milieu, deux têtes renflées à double condyle.
 * `ta`, `tb` : grosseur des têtes (× r) ; `e` : écart des condyles le long de l'axe `axe`.
 */
export function osLong(a, b, r, { ta = 1.6, tb = 1.6, axe = Z, e = 0.75, milieu = 0.82, ...meta } = {}) {
  const m = mel(a, b, 0.5);
  const u = unit(axe);
  const k = r * 0.9;
  const tete = (p, t) => {
    const g = r * t;
    return [1, -1].map((s) => ellipsoide(add(p, u, s * g * e * 0.75), [g * 0.72, g * 0.72, g * 0.72], { k: k * 0.7, ...meta }));
  };
  return [cone(mel(a, b, 0.05), m, r * 1.15, r * milieu, { k, ...meta }), cone(m, mel(a, b, 0.95), r * milieu, r * 1.15, { k, ...meta }), tete(a, ta), tete(b, tb)];
}

/**
 * Vertèbre au point p, d'axe d (tête → queue ou inverse) : corps en bobine, arc, apophyse
 * épineuse vers `haut` penchée de `penche` (le long de d), apophyses transverses.
 */
export function vertebre(p, d, { r, l, epine = 2, penche = 0, large = 1.6, haut = [0, 1, 0], ep = 0.32, meta = {} }) {
  const u = unit(d);
  const cote = unit(croix(u, haut));
  const h = unit(croix(cote, u));
  const a = add(p, u, -l / 2);
  const b = add(p, u, l / 2);
  const k = r * 0.35;
  const f = [
    cone(a, p, r, r * 0.8, { k: 0, ...meta }),
    cone(p, b, r * 0.8, r, { k, ...meta }),
    cone(add(add(p, h, r * 0.9), u, -l * 0.3), add(add(p, h, r * 0.9), u, l * 0.3), r * 0.62, r * 0.62, { k, ...meta }),
  ];
  if (epine) {
    const base = add(p, h, r * 1.1);
    const bout = add(add(p, h, r * (1.1 + epine)), u, penche * r * epine);
    // Lame plate dans le plan de symétrie.
    f.push(cone(base, bout, l * 0.3, l * 0.24, { aplat: [cote, Math.min(1, (ep * r) / (l * 0.27))], k, ...meta }));
  }
  if (large)
    for (const s of [1, -1]) f.push(cone(add(p, h, r * 0.35), add(add(p, cote, s * r * (1 + large)), h, r * 0.3), l * 0.26, l * 0.18, { aplat: [h, 0.5], k, ...meta }));
  return f;
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
/** Teinte sRGB (0..1) d'un code hexadécimal, et mélange de deux teintes. */
export { hex };
export const teinter = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, t)));

/**
 * Atelier de sculpture déplacé : les formes écrites dans le repère d'un animal modèle (la poule)
 * sont mises à l'échelle s, tournées de l'angle a (dans le plan de symétrie) et portées du point
 * `de` au point `vers`. Sert au pigeon, bâti sur le même plan que la poule.
 */
export function atelier({ s = 1, a = 0, de = [0, 0, 0], vers = [0, 0, 0] } = {}) {
  const [c, n] = [Math.cos(a), Math.sin(a)];
  const p = (q) => {
    const x = q[0] - de[0];
    const y = q[1] - de[1];
    return [vers[0] + s * (c * x - n * y), vers[1] + s * (n * x + c * y), (q[2] ?? 0) * s];
  };
  const v = (q) => [c * q[0] - n * q[1], n * q[0] + c * q[1], q[2]];
  const m = ({ k, aplat, ...r }) => ({ ...r, ...(k != null ? { k: k * s } : {}), ...(aplat ? { aplat: [v(aplat[0]), aplat[1]] } : {}) });
  const ray = (r) => (typeof r === 'function' ? (t) => r(t) * s : r * s);
  return {
    s,
    p,
    v,
    E: (q, r, { rot = [0, 0, 0], ...o } = {}) => ellipsoide(p(q), r.map((x) => x * s), { rot: [rot[0], rot[1], rot[2] + a], ...m({ k: 0.004, ...o }) }),
    C: (q, w, ra, rb, o = {}) => cone(p(q), p(w), ra * s, rb * s, m({ k: 0.003, ...o })),
    T: (pts, r, o = {}, nb = 0) => conduit(pts.map(p), ray(r), m(o), nb),
    B: (pts, r, nb, o = {}) => bosses(pts.map(p), ray(r), nb, m(o)),
    L: (q, w, r, o = {}) => osLong(p(q), p(w), r * s, m({ ...o, ...(o.axe ? { axe: v(o.axe) } : {}) })),
    V: (q, d, o) => vertebre(p(q), v(d), { ...o, r: o.r * s, l: o.l * s, haut: v(o.haut ?? [0, 1, 0]) }),
  };
}
