/** Géométrie du plan pour les ateliers de 4e (coordonnées en mètres ou en centimètres). */
export interface P {
  x: number;
  y: number;
}
export const pt = (x: number, y: number): P => ({ x, y });
export const dist = (a: P, b: P) => Math.hypot(b.x - a.x, b.y - a.y);
export const milieu = (a: P, b: P): P => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export const plus = (a: P, b: P): P => ({ x: a.x + b.x, y: a.y + b.y });
export const moins = (a: P, b: P): P => ({ x: a.x - b.x, y: a.y - b.y });
export const fois = (k: number, a: P): P => ({ x: k * a.x, y: k * a.y });
export const scal = (a: P, b: P) => a.x * b.x + a.y * b.y;
export const croix = (a: P, b: P) => a.x * b.y - a.y * b.x;
export const unite = (a: P, b: P): P => fois(1 / (dist(a, b) || 1), moins(b, a));
export const normale = (u: P): P => ({ x: -u.y, y: u.x });
/** Pied de la perpendiculaire à (ab) passant par p. */
export const pied = (p: P, a: P, b: P): P => plus(a, fois(scal(moins(p, a), unite(a, b)), unite(a, b)));
export const distDroite = (p: P, a: P, b: P) => dist(p, pied(p, a, b));
/** Abscisse de p sur (ab) : 0 en a, 1 en b. */
export const abscisse = (p: P, a: P, b: P) => scal(moins(p, a), moins(b, a)) / (scal(moins(b, a), moins(b, a)) || 1);
export const tourner = (p: P, o: P, deg: number): P => {
  const t = (deg * Math.PI) / 180;
  const [c, s] = [Math.cos(t), Math.sin(t)];
  const v = moins(p, o);
  return { x: o.x + v.x * c - v.y * s, y: o.y + v.x * s + v.y * c };
};
/** Angle aob en degrés, entre 0 et 180. */
export const angleEn = (a: P, o: P, b: P) => (Math.acos(Math.max(-1, Math.min(1, scal(unite(o, a), unite(o, b))))) * 180) / Math.PI;
/** Direction de o vers p, en degrés de 0 à 360. */
export const cap = (o: P, p: P) => ((Math.atan2(p.y - o.y, p.x - o.x) * 180) / Math.PI + 360) % 360;
export const croisement = (a: P, u: P, b: P, v: P): P | null => {
  const k = croix(u, v);
  return Math.abs(k) < 1e-9 ? null : plus(a, fois(croix(moins(b, a), v) / k, u));
};
export const auPas = (v: number, pas = 0.1) => Math.round(Math.round(v / pas) * pas * 1e6) / 1e6;
export const borner = (p: P, [x0, y0, x1, y1]: number[]): P => ({ x: Math.min(x1, Math.max(x0, p.x)), y: Math.min(y1, Math.max(y0, p.y)) });
/** Partie de la droite passant par p, de vecteur directeur u, dans le rectangle donné. */
export function couper(p: P, u: P, [x0, y0, x1, y1]: number[]): [P, P] {
  let [t0, t1] = [-1e3, 1e3];
  for (const [o, d, a, b] of [[p.x, u.x, x0, x1], [p.y, u.y, y0, y1]]) {
    if (Math.abs(d) < 1e-9) continue;
    const [s, t] = [(a - o) / d, (b - o) / d].sort((m, n) => m - n);
    t0 = Math.max(t0, s);
    t1 = Math.min(t1, t);
  }
  return [plus(p, fois(t0, u)), plus(p, fois(t1, u))];
}
