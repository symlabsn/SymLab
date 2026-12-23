/**
 * Modèle « balance et équations » (Maths 4e, A3). Équation a·x + b = c·x + d : à gauche a sacs de
 * masse inconnue x et b poids de 1 kg, à droite c sacs et d poids. Enlever la même chose des deux
 * côtés garde l'équilibre ; enlever d'un seul côté fait pencher la balance.
 */
import { quotient, reduire, valeur, type Q } from '../rationnels/fraction';

export const VERSION_MODELE_BALANCE = '1.0.0';
export interface Eq {
  a: number;
  b: number;
  c: number;
  d: number;
}
export type Verdict = 'une' | 'aucune' | 'toutes';
export type Cote = 'g' | 'd';
export interface Probleme {
  id: string;
  nom: string;
  enonce: string;
  inconnue: string;
  eq: Eq;
  reponse: string;
}
export interface Essai {
  x: Q;
  gauche: number;
  droite: number;
}
export interface Balance {
  depart: Eq;
  eq: Eq;
  /** nombre de parts après « Partager » (1 tant qu'on n'a pas partagé) */
  parts: number;
  journal: string[];
  essais: Essai[];
  reponse: { x: Q; juste: boolean } | null;
  verdict: Verdict | null;
  probleme: string | null;
  traduction: { eq: Eq; juste: boolean } | null;
  resolues: string[];
}
const e = (a: number, b: number, c: number, d: number): Eq => ({ a, b, c, d });
export const EQUATIONS: Eq[] = [e(3, 2, 1, 8), e(2, 5, 0, 11), e(5, 1, 2, 7), e(4, 1, 1, 6), e(1, 9, 4, 3), e(2, 3, 2, 5), e(3, 4, 3, 4)];
export const PROBLEMES: Probleme[] = [
  { id: 'quantite', nom: 'Les sacs de riz', enonce: 'Trois sacs de riz identiques et 2 kg de sucre pèsent autant qu’un sac de riz et 10 kg de sucre. Combien pèse un sac ?', inconnue: 'masse d’un sac, en kg', eq: e(3, 2, 1, 10), reponse: 'Un sac pèse 4 kg.' },
  { id: 'age', nom: 'L’âge d’Awa', enonce: 'Dans 12 ans, Awa aura le triple de son âge d’aujourd’hui. Quel âge a-t-elle ?', inconnue: 'âge d’Awa aujourd’hui, en années', eq: e(1, 12, 3, 0), reponse: 'Awa a 6 ans : dans 12 ans elle aura 18 ans, le triple de 6.' },
  { id: 'budget', nom: 'Les cahiers', enonce: 'Modou achète 5 cahiers au même prix et un stylo à 400 F. Il paie 1 900 F. Quel est le prix d’un cahier ? Compte en centaines de francs.', inconnue: 'prix d’un cahier, en centaines de francs', eq: e(5, 4, 0, 19), reponse: 'Un cahier coûte 3 centaines de francs, soit 300 F.' },
];
export const MAX = { sacs: 6, kg: 20 };

export function membre(k: number, n: number) {
  const x = k ? `${k === 1 ? '' : k}x` : '';
  return x ? (n ? `${x} + ${n}` : x) : String(n);
}
export const ecrireEq = (q: Eq) => `${membre(q.a, q.b)} = ${membre(q.c, q.d)}`;
export const nature = (q: Eq): Verdict => (q.a !== q.c ? 'une' : q.b === q.d ? 'toutes' : 'aucune');
/** Solution exacte, ou null s'il n'y en a pas une seule. */
export const solution = (q: Eq): Q | null => (q.a === q.c ? null : quotient({ n: q.d - q.b, d: 1 }, { n: q.a - q.c, d: 1 }));
/** Masse réelle d'un sac sur la balance ; 3 kg si l'équation n'a pas une seule solution. */
export const masseSac = (m: Balance) => valeur(solution(m.depart) ?? { n: 3, d: 1 });
export const plateau = (m: Balance, cote: Cote) => (cote === 'g' ? m.eq.a * masseSac(m) + m.eq.b : m.eq.c * masseSac(m) + m.eq.d) / m.parts;
/** Écart gauche − droite, en kg (0 : équilibre). */
export const ecart = (m: Balance) => {
  const v = plateau(m, 'g') - plateau(m, 'd');
  return Math.abs(v) < 1e-9 ? 0 : v;
};
export const equationValide = (q: Eq) => [q.a, q.c].every((k) => Number.isInteger(k) && k >= 0 && k <= MAX.sacs) && [q.b, q.d].every((k) => Number.isInteger(k) && k >= 0 && k <= MAX.kg) && q.a + q.c > 0 && (solution(q) === null || valeur(solution(q)!) >= 0);

export const balanceDepart = (eq: Eq = EQUATIONS[0], p: Partial<Balance> = {}): Balance => ({ depart: eq, eq, parts: 1, journal: [ecrireEq(eq)], essais: [], reponse: null, verdict: null, probleme: null, traduction: null, resolues: [], ...p });
/** Nouvelle équation : on garde seulement ce que l'élève a déjà résolu. */
export const charger = (m: Balance, eq: Eq): Balance => balanceDepart(eq, { resolues: m.resolues });
export const ouvrirProbleme = (m: Balance, id: string): Balance => ({ ...balanceDepart(e(0, 0, 0, 0), { resolues: m.resolues }), probleme: id, journal: [] });
export function traduire(m: Balance, eq: Eq): Balance | null {
  const p = PROBLEMES.find((x) => x.id === m.probleme);
  if (!p || !equationValide(eq)) return null;
  const egal = (u: Eq, v: Eq) => u.a === v.a && u.b === v.b && u.c === v.c && u.d === v.d;
  const juste = egal(eq, p.eq) || egal({ a: eq.c, b: eq.d, c: eq.a, d: eq.b }, p.eq);
  return juste ? { ...balanceDepart(eq, { resolues: m.resolues, probleme: m.probleme }), traduction: { eq, juste } } : { ...m, traduction: { eq, juste } };
}

/** Enlève (n < 0) ou ajoute des sacs ou des poids d'un côté ; null si le geste est impossible. */
export function bouger(m: Balance, cote: Cote, objet: 'sac' | 'kg', n: number): Balance | null {
  if (m.parts > 1) return null;
  const k = cote === 'g' ? (objet === 'sac' ? 'a' : 'b') : objet === 'sac' ? 'c' : 'd';
  const v = m.eq[k] + n;
  if (v < 0 || v > (objet === 'sac' ? MAX.sacs : MAX.kg)) return null;
  const s = { ...m, eq: { ...m.eq, [k]: v } };
  // Le journal garde seulement les étapes en équilibre d'une équation qui a une solution.
  if (nature(m.depart) === 'une' && ecart(s) !== 0) return s;
  const { a, b, c, d } = s.eq;
  const memes = nature(m.depart) === 'une' || (a - c === m.depart.a - m.depart.c && b - d === m.depart.b - m.depart.d);
  const t = ecrireEq(s.eq);
  return memes && s.journal.at(-1) !== t ? { ...s, journal: [...s.journal, t].slice(-7) } : s;
}
/** Parts égales possibles : un seul côté a des sacs, l'autre seulement des poids. */
export const partage = (m: Balance): { k: number; total: number } | null => {
  const { a, b, c, d } = m.eq;
  if (m.parts > 1 || ecart(m) !== 0) return null;
  if (a > 1 && !b && !c) return { k: a, total: d };
  if (c > 1 && !d && !a) return { k: c, total: b };
  return null;
};
export function partager(m: Balance): Balance | null {
  const p = partage(m);
  if (!p) return null;
  const x = reduire({ n: p.total, d: p.k });
  return { ...m, parts: p.k, journal: [...m.journal, `x = ${x.d === 1 ? x.n : `${x.n}/${x.d}`}`] };
}
export function essayer(m: Balance, x: Q): Balance {
  const v = valeur(x);
  const { a, b, c, d } = m.depart;
  return { ...m, essais: [...m.essais, { x, gauche: a * v + b, droite: c * v + d }].slice(-6) };
}
const resolue = (m: Balance) => {
  const t = m.probleme ?? ecrireEq(m.depart);
  return m.resolues.includes(t) ? m.resolues : [...m.resolues, t];
};
export function repondre(m: Balance, x: Q): Balance {
  const s = solution(m.depart);
  const juste = !!s && s.n * x.d === x.n * s.d;
  return { ...m, reponse: { x, juste }, resolues: juste ? resolue(m) : m.resolues };
}
export const juger = (m: Balance, v: Verdict): Balance => ({ ...m, verdict: v, resolues: v !== 'une' && v === nature(m.depart) ? resolue(m) : m.resolues });
export const recommencer = (m: Balance): Balance => ({ ...m, eq: m.depart, parts: 1, journal: [ecrireEq(m.depart)], reponse: null });
