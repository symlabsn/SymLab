/**
 * Modèle « droites remarquables » (Maths 4e, G3) : puits à égale distance de trois maisons
 * (médiatrices), plus courts sentiers vers les clôtures (hauteurs), plaque en équilibre (médianes),
 * bassin rond (bissectrices) et les quatre points ensemble. Mètres, sauf la plaque (1 = 10 cm).
 */
import { angleEn, auPas, borner, croisement, dist, distDroite, fois, milieu, normale, pied, plus, pt, unite, type P } from '../commun/plan';

export const VERSION_MODELE_REMARQUABLES = '1.0.0';
export type PosteR = 'puits' | 'sentiers' | 'plaque' | 'bassin' | 'quatre';
export type Famille = 'mediatrices' | 'hauteurs' | 'medianes' | 'bissectrices';
export const POSTES_R: [PosteR, string][] = [
  ['puits', 'Le puits des trois maisons'],
  ['sentiers', 'Les plus courts sentiers'],
  ['plaque', 'La plaque en équilibre'],
  ['bassin', 'Le bassin du jardin'],
  ['quatre', 'Les quatre points ensemble'],
];
export const FAMILLE: Record<PosteR, Famille | null> = { puits: 'mediatrices', sentiers: 'hauteurs', plaque: 'medianes', bassin: 'bissectrices', quatre: null };
export const NOM_FAMILLE: Record<Famille, string> = { mediatrices: 'médiatrice', hauteurs: 'hauteur', medianes: 'médiane', bissectrices: 'bissectrice' };
export type S3 = 'A' | 'B' | 'C';
export const SOMMETS: S3[] = ['A', 'B', 'C'];
export const CADRE_R = [-6.6, -4.6, 6.6, 5];
const ZONES: Record<S3, number[]> = { A: [-5.4, 0.4, 5.4, 4], B: [-5.4, -4, -1.2, 0.2], C: [1.2, -4, 5.4, 0.2] };
type Tri = Record<S3, P>;
const TRI: Record<PosteR, Tri> = {
  puits: { A: pt(-1, 3.4), B: pt(-3.6, -2.6), C: pt(4, -1.8) },
  sentiers: { A: pt(-0.8, 3.4), B: pt(-4.4, -2.6), C: pt(4.4, -2.6) },
  plaque: { A: pt(-1.8, 2.7), B: pt(-3.6, -2.1), C: pt(4.2, -1.5) },
  bassin: { A: pt(-1.4, 3.6), B: pt(-4.8, -2.8), C: pt(4.8, -2.4) },
  quatre: { A: pt(-2.2, 3.4), B: pt(-3.8, -2.6), C: pt(4.4, -2.2) },
};
export const PLAQUES: Tri[] = [TRI.plaque, { A: pt(2.4, 2.4), B: pt(-3.9, -1.2), C: pt(3.3, -2.4) }, { A: pt(0, 3), B: pt(-3.3, -1.8), C: pt(3.3, -1.8) }];
const DEPART_P: Record<PosteR, P> = { puits: pt(2.2, 1.8), sentiers: pt(2, 1), plaque: pt(1.6, 0.6), bassin: pt(1.4, -1.4), quatre: pt(9, 9) };
export type TypeTriangle = 'aigu' | 'rectangle' | 'obtus';
export interface ReleveR {
  poste: PosteR;
  type: TypeTriangle;
  p: P;
}
export interface Remarquables {
  poste: PosteR;
  pts: Tri;
  p: P;
  /** Droites tracées, désignées par leur sommet (ou par le côté opposé pour une médiatrice). */
  traces: S3[];
  plaque: number;
  releves: ReleveR[];
  resolues: string[];
}
export const remarquablesDepart = (poste: PosteR = 'puits', p: Partial<Remarquables> = {}): Remarquables => ({ poste, pts: TRI[poste], p: DEPART_P[poste], traces: [], plaque: 0, releves: [], resolues: [], ...p });
export const changer = (m: Remarquables, poste: PosteR): Remarquables => remarquablesDepart(poste, { releves: m.releves, resolues: m.resolues });
export const autres = (s: S3): [S3, S3] => (s === 'A' ? ['B', 'C'] : s === 'B' ? ['C', 'A'] : ['A', 'B']);

/** Point et vecteur directeur de la droite de la famille `f` associée au sommet `s`. */
export function droite(t: Tri, f: Famille, s: S3): [P, P] {
  const [b, c] = autres(s).map((k) => t[k]);
  const a = t[s];
  if (f === 'mediatrices') return [milieu(b, c), normale(unite(b, c))];
  if (f === 'hauteurs') return [a, normale(unite(b, c))];
  if (f === 'medianes') return [a, unite(a, milieu(b, c))];
  const v = plus(unite(a, b), unite(a, c));
  return [a, unite(pt(0, 0), v)];
}
export function concours(t: Tri, f: Famille): P {
  const [[p, u], [q, v]] = [droite(t, f, 'A'), droite(t, f, 'B')];
  return croisement(p, u, q, v)!;
}
export const point = (m: Remarquables): P => concours(m.pts, FAMILLE[m.poste] ?? 'medianes');
export const angles = (t: Tri) => SOMMETS.map((s) => angleEn(t[autres(s)[0]], t[s], t[autres(s)[1]]));
export const typeTriangle = (t: Tri): TypeTriangle => {
  const g = Math.max(...angles(t));
  return Math.abs(g - 90) < 0.05 ? 'rectangle' : g > 90 ? 'obtus' : 'aigu';
};
export const auPoint = (m: Remarquables) => dist(m.p, point(m)) < 1e-6;
export function deplacer(m: Remarquables, id: string, x: number, y: number): Remarquables {
  if (id === 'P') {
    if (m.poste === 'quatre') return m;
    let p = borner(pt(auPas(x, 0.05), auPas(y, 0.05)), CADRE_R);
    // Deux droites tracées se coupent : le point s'y accroche.
    if (m.traces.length >= 2 && dist(p, point(m)) < 0.28) p = point(m);
    return { ...m, p };
  }
  const s = id as S3;
  if (m.poste === 'plaque' || !SOMMETS.includes(s)) return m;
  let v = borner(pt(auPas(x), auPas(y)), ZONES[s]);
  // Tout près d'un angle droit, le triangle devient exactement rectangle.
  const [b, c] = autres(s).map((k) => m.pts[k]);
  const g = angles({ ...m.pts, [s]: v });
  const k = SOMMETS.find((_, i) => Math.abs(g[i] - 90) < 1.8);
  if (k === s) v = plus(milieu(b, c), fois(dist(b, c) / 2, unite(milieu(b, c), v)));
  else if (k) {
    const o = m.pts[k];
    const autre = autres(s).find((n) => n !== k)!;
    v = pied(v, o, plus(o, normale(unite(o, m.pts[autre]))));
  }
  const avant = auPoint(m);
  const n = { ...m, pts: { ...m.pts, [s]: v } };
  // Le puits déjà bien placé suit le point de concours : on voit où il part.
  return avant && m.traces.length === 3 ? { ...n, p: point(n) } : n;
}
export const tracer = (m: Remarquables, s: S3): Remarquables => (FAMILLE[m.poste] ? { ...m, traces: m.traces.includes(s) ? m.traces.filter((x) => x !== s) : [...m.traces, s] } : m);
export const placer = (m: Remarquables): Remarquables => (m.traces.length >= 2 ? { ...m, p: point(m) } : m);
export const autrePlaque = (m: Remarquables): Remarquables => {
  const plaque = (m.plaque + 1) % PLAQUES.length;
  return { ...m, plaque, pts: PLAQUES[plaque], traces: [], p: DEPART_P.plaque };
};
/** Distances utiles : aux trois sommets, aux trois côtés, ou sur la médiane issue de A. */
export function distances(m: Remarquables): number[] {
  const { A, B, C } = m.pts;
  if (m.poste === 'puits') return SOMMETS.map((s) => dist(m.p, m.pts[s]));
  if (m.poste === 'plaque') return [dist(A, m.p), dist(m.p, milieu(B, C)), dist(A, milieu(B, C))];
  if (m.poste === 'sentiers') return SOMMETS.map((s) => distDroite(m.pts[s], m.pts[autres(s)[0]], m.pts[autres(s)[1]]));
  const q = m.poste === 'quatre' ? concours(m.pts, 'bissectrices') : m.p;
  return SOMMETS.map((s) => distDroite(q, m.pts[autres(s)[0]], m.pts[autres(s)[1]]));
}
/** Inclinaison de la plaque (degrés) : elle penche du côté de son centre de gravité. */
export const penche = (m: Remarquables) => (auPoint(m) || dist(m.p, point(m)) < 0.06 ? 0 : Math.min(17, 4 + 9 * dist(m.p, point(m))));
export const dedans = (t: Tri, p: P) => {
  const s = SOMMETS.map((k) => {
    const [b, c] = autres(k).map((n) => t[n]);
    return Math.sign((c.x - b.x) * (p.y - b.y) - (c.y - b.y) * (p.x - b.x));
  });
  return s.every((v) => v === s[0]);
};
const avec = (l: string[], k: string) => (l.includes(k) ? l : [...l, k]);
/** Plus grand écart entre les quatre points remarquables. */
export function ecartPoints(t: Tri) {
  const l = (['mediatrices', 'hauteurs', 'medianes', 'bissectrices'] as Famille[]).map((f) => concours(t, f));
  return Math.max(...l.flatMap((p) => l.map((q) => dist(p, q))));
}
export function noter(m: Remarquables): Remarquables {
  if (m.poste === 'quatre') return { ...m, resolues: ecartPoints(m.pts) < 0.12 ? avec(m.resolues, 'equilateral') : m.resolues };
  const bon = m.poste === 'plaque' ? penche(m) === 0 : auPoint(m);
  if (!bon) return m;
  const type = typeTriangle(m.pts);
  let { resolues } = m;
  if (m.traces.length === 3) resolues = avec(avec(resolues, m.poste), `${m.poste}:${type}`);
  return { ...m, releves: [...m.releves, { poste: m.poste, type, p: m.p }].slice(-12), resolues };
}
export const moyenne = (l: number[]) => l.reduce((s, v) => s + v, 0) / l.length;
