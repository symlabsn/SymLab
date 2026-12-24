/**
 * Modèle « route des solutions » (Maths 3e, A2) : une moto roule sur une route graduée ; sa
 * position x est l'inconnue. On cherche les x qui vérifient |ax + b| = c, x² = c ou
 * (ax + b)(cx + d) = 0, puis les inéquations de même forme par l'étude des signes.
 * Les positions sont des demi-entiers : toutes les comparaisons sont exactes.
 */
export const VERSION_MODELE_SIGNES = '1.0.0';
export type Relation = '=' | '<' | '≤' | '>' | '≥';
export type GenreSigne = 'abs' | 'carre' | 'produit';
export interface Enonce {
  id: string;
  genre: GenreSigne;
  /** facteurs ax + b ; un seul pour une valeur absolue ou un carré */
  f: [number, number][];
  c: number;
  rel: Relation;
}
export const ENONCES: Enonce[] = [
  { id: 'abs1', genre: 'abs', f: [[1, -3]], c: 4, rel: '=' },
  { id: 'abs2', genre: 'abs', f: [[2, 3]], c: 5, rel: '=' },
  { id: 'vide', genre: 'abs', f: [[1, 2]], c: -1, rel: '=' },
  { id: 'carre', genre: 'carre', f: [[1, 0]], c: 16, rel: '=' },
  { id: 'prod', genre: 'produit', f: [[1, -2], [1, 3]], c: 0, rel: '=' },
  { id: 'zone', genre: 'abs', f: [[1, -3]], c: 4, rel: '≤' },
  { id: 'loin', genre: 'abs', f: [[1, 2]], c: 5, rel: '>' },
  { id: 'signe', genre: 'produit', f: [[1, -2], [1, 3]], c: 0, rel: '<' },
  { id: 'signe2', genre: 'produit', f: [[2, -5], [-1, 4]], c: 0, rel: '≥' },
  { id: 'carre2', genre: 'carre', f: [[1, 0]], c: 9, rel: '≥' },
];
export const XMAX = 9;
export interface Signes {
  enonce: string;
  x: number;
  /** drapeaux plantés aux positions où les deux membres sont égaux */
  drapeaux: number[];
  /** un nombre essayé par intervalle : clé = rang de l'intervalle */
  essais: { rang: number; x: number; vrai: boolean }[];
  /** les bornes font-elles partie des solutions ? */
  bornes: boolean | null;
  /** l'élève a annoncé que l'ensemble des solutions est vide */
  vide: boolean;
  resolues: string[];
}
export const signesDepart = (enonce = 'abs1', s: Partial<Signes> = {}): Signes => ({ enonce, x: 0, drapeaux: [], essais: [], bornes: null, vide: false, resolues: [], ...s });
export const enonceDe = (id: string) => ENONCES.find((e) => e.id === id) ?? ENONCES[0];
export const facteur = ([a, b]: [number, number], x: number) => a * x + b;
export function membreGauche(e: Enonce, x: number): number {
  if (e.genre === 'abs') return Math.abs(facteur(e.f[0], x));
  if (e.genre === 'carre') return x * x;
  return facteur(e.f[0], x) * facteur(e.f[1], x);
}
export const compare = (u: number, rel: Relation, v: number) => ({ '=': u === v, '<': u < v, '≤': u <= v, '>': u > v, '≥': u >= v })[rel];
/** Positions où les deux membres sont égaux, rangées. */
export function racines(e: Enonce): number[] {
  if (e.genre === 'produit') return [...new Set(e.f.map(([a, b]) => -b / a))].sort((p, q) => p - q);
  if (e.c < 0) return [];
  const [a, b] = e.f[0];
  const r = e.genre === 'carre' ? Math.sqrt(e.c) : e.c;
  return [...new Set([(-b - r) / a, (-b + r) / a])].sort((p, q) => p - q);
}
export const estInequation = (e: Enonce) => e.rel !== '=';
/** Rang de l'intervalle ouvert qui contient x, ou null si x est une borne. */
export const rangDe = (e: Enonce, x: number): number | null => {
  const r = racines(e);
  return r.includes(x) ? null : r.filter((v) => v < x).length;
};
const ajouter = (l: string[], k: string | false) => (k && !l.includes(k) ? [...l, k] : l);

export const changerEnonce = (m: Signes, id: string): Signes => signesDepart(id, { x: m.x, resolues: m.resolues });
export const placer = (m: Signes, x: number): Signes => ({ ...m, x: Math.min(XMAX, Math.max(-XMAX, Math.round(x * 2) / 2)) });
export const toutPlante = (m: Signes) => {
  const r = racines(enonceDe(m.enonce));
  return r.length > 0 && r.every((v) => m.drapeaux.includes(v));
};
/** Plante un drapeau là où se trouve la moto, seulement si les deux membres y sont égaux. */
export function planter(m: Signes): Signes {
  const e = enonceDe(m.enonce);
  if (!racines(e).includes(m.x) || m.drapeaux.includes(m.x)) return m;
  const s = { ...m, drapeaux: [...m.drapeaux, m.x].sort((p, q) => p - q) };
  return { ...s, resolues: ajouter(m.resolues, !estInequation(e) && toutPlante(s) && `eq:${e.id}`) };
}
export function annoncerVide(m: Signes): Signes {
  const e = enonceDe(m.enonce);
  return racines(e).length === 0 ? { ...m, vide: true, resolues: ajouter(m.resolues, `eq:${e.id}`) } : m;
}
/** Essaie le nombre x : il décide pour tout son intervalle. */
export function essayer(m: Signes): Signes {
  const e = enonceDe(m.enonce);
  const rang = rangDe(e, m.x);
  if (rang === null || !toutPlante(m)) return m;
  const vrai = compare(membreGauche(e, m.x), e.rel, e.c);
  return { ...m, essais: [...m.essais.filter((t) => t.rang !== rang), { rang, x: m.x, vrai }].sort((p, q) => p.rang - q.rang) };
}
export const toutEssaye = (m: Signes) => m.essais.length === racines(enonceDe(m.enonce)).length + 1;
export function deciderBornes(m: Signes, bornes: boolean): Signes {
  const e = enonceDe(m.enonce);
  const juste = bornes === (e.rel === '≤' || e.rel === '≥');
  return { ...m, bornes, resolues: ajouter(m.resolues, juste && toutEssaye(m) && `ineq:${e.id}`) };
}
export const bornesJustes = (m: Signes) => m.bornes === ['≤', '≥'].includes(enonceDe(m.enonce).rel);
