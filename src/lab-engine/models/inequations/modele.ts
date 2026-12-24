/**
 * Modèle « inéquations et chargement » (Maths 4e, A4). Chaque inéquation a·x + b ⋈ c·x + d est
 * résolue exactement ; l'élève pose une borne, un côté et un crochet, puis cherche la partie
 * commune à deux conditions. La pirogue s'enfonce selon la masse chargée.
 */
import { comparer, quotient, valeur, type Q } from '../rationnels/fraction';

export const VERSION_MODELE_INEQUATIONS = '1.0.0';
export type Signe = '<' | '<=' | '>' | '>=';
export interface Ineq {
  a: number;
  b: number;
  s: Signe;
  c: number;
  d: number;
}
/** Demi-droite de solutions : à gauche (g) ou à droite (d) de la borne, comprise ou non. */
export interface Demi {
  borne: Q;
  cote: 'g' | 'd';
  inclus: boolean;
}
export interface Situation {
  id: string;
  nom: string;
  enonce: string;
  inconnue: string;
  min: number;
  max: number;
  pas: number;
  ineqs: Ineq[];
  phrases: string[];
}
const i = (a: number, b: number, s: Signe, c: number, d: number): Ineq => ({ a, b, s, c, d });
export const PIROGUE = { fixe: 250, sac: 50, max: 650, surface: 6, gain: 500, frais: 2000, but: 500 };
export const SITUATIONS: Situation[] = [
  { id: 'pirogue', nom: 'Charger la pirogue', enonce: 'Le piroguier, le moteur et le carburant pèsent 250 kg ; un sac pèse 50 kg ; la pirogue porte au plus 650 kg. Un sac transporté rapporte 500 F, le voyage coûte 2 000 F et on veut gagner au moins 500 F.', inconnue: 'nombre de sacs', min: 0, max: 14, pas: 1, ineqs: [i(50, 250, '<=', 0, 650), i(500, -2000, '>=', 0, 500)], phrases: ['charge en kg', 'gain en francs'] },
  { id: 'simple', nom: '2x + 1 < 7', enonce: 'Résous 2x + 1 < 7.', inconnue: 'nombre cherché', min: -7, max: 7, pas: 0.5, ineqs: [i(2, 1, '<', 0, 7)], phrases: ['inéquation'] },
  { id: 'negatif', nom: '−3x ≤ 12', enonce: 'Résous −3x ≤ 12. Attention : on divise par un nombre négatif.', inconnue: 'nombre cherché', min: -7, max: 7, pas: 0.5, ineqs: [i(-3, 0, '<=', 0, 12)], phrases: ['inéquation'] },
  { id: 'fraction', nom: '1 − 4x < 2x − 8', enonce: 'Résous 1 − 4x < 2x − 8. La borne n’est pas un entier.', inconnue: 'nombre cherché', min: -7, max: 7, pas: 0.5, ineqs: [i(-4, 1, '<', 2, -8)], phrases: ['inéquation'] },
  { id: 'systeme', nom: 'Système : 2x + 3 ≥ −5 et −x + 4 > 1', enonce: 'Résous le système formé de 2x + 3 ≥ −5 et −x + 4 > 1.', inconnue: 'nombre cherché', min: -7, max: 7, pas: 0.5, ineqs: [i(2, 3, '>=', 0, -5), i(-1, 4, '>', 0, 1)], phrases: ['inéquation (1)', 'inéquation (2)'] },
  { id: 'vide', nom: 'Système : x − 3 > 2 et 2x ≤ 4', enonce: 'Résous le système formé de x − 3 > 2 et 2x ≤ 4.', inconnue: 'nombre cherché', min: -7, max: 7, pas: 0.5, ineqs: [i(1, -3, '>', 0, 2), i(2, 0, '<=', 0, 4)], phrases: ['inéquation (1)', 'inéquation (2)'] },
  { id: 'budget', nom: 'Les mangues d’Awa', enonce: 'Awa a 5 000 F. Le transport coûte 800 F et le kilogramme de mangues 350 F. Il lui faut strictement plus de 8 kg de mangues. Quelles masses peut-elle acheter ?', inconnue: 'masse de mangues, en kg', min: 0, max: 14, pas: 0.5, ineqs: [i(350, 800, '<=', 0, 5000), i(1, 0, '>', 0, 8)], phrases: ['dépense en francs', 'masse en kg'] },
];
export const situation = (id: string) => SITUATIONS.find((s) => s.id === id) ?? SITUATIONS[0];

const SIGNES: Record<Signe, string> = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' };
const groupe = (n: number) => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const nb = (n: number) => `${n < 0 ? '−' : ''}${groupe(n)}`;
const terme = (k: number) => (k === 1 ? 'x' : k === -1 ? '−x' : `${nb(k)}x`);
export function membre(k: number, n: number) {
  if (!k) return nb(n);
  if (k < 0 && n > 0) return `${nb(n)} − ${k === -1 ? '' : groupe(k)}x`;
  return n ? `${terme(k)} ${n < 0 ? '−' : '+'} ${groupe(n)}` : terme(k);
}
export const ecrireIneq = (q: Ineq) => `${membre(q.a, q.b)} ${SIGNES[q.s]} ${membre(q.c, q.d)}`;
export function vraie(q: Ineq, x: number) {
  const [g, d] = [q.a * x + q.b, q.c * x + q.d];
  return q.s === '<' ? g < d : q.s === '<=' ? g <= d : q.s === '>' ? g > d : g >= d;
}
/** Solutions exactes ; diviser par un nombre négatif change le sens. */
export function solutions(q: Ineq): Demi {
  const k = q.a - q.c;
  const plusPetit = q.s[0] === '<';
  return { borne: quotient({ n: q.d - q.b, d: 1 }, { n: k, d: 1 })!, cote: plusPetit === k > 0 ? 'g' : 'd', inclus: q.s.length === 2 };
}
const fq = (q: Q) => (q.d === 1 ? nb(q.n) : `${nb(q.n)}/${q.d}`);
export const ecrireDemi = (h: Demi) => `x ${h.cote === 'g' ? (h.inclus ? '≤' : '<') : h.inclus ? '≥' : '>'} ${fq(h.borne)}`;
export const intervalle = (h: Demi) => (h.cote === 'g' ? `]−∞ ; ${fq(h.borne)}${h.inclus ? ']' : '['}` : `${h.inclus ? '[' : ']'}${fq(h.borne)} ; +∞[`);
export const dedans = (h: Demi, x: number) => {
  const v = valeur(h.borne);
  return h.cote === 'g' ? (h.inclus ? x <= v : x < v) : h.inclus ? x >= v : x > v;
};
export interface Commun {
  bas: Demi | null;
  haut: Demi | null;
  vide: boolean;
  texte: string;
}
/** Partie commune à une ou deux demi-droites. */
export function intersection(l: Demi[]): Commun {
  const fort = (c: 'g' | 'd') =>
    l
      .filter((h) => h.cote === c)
      .sort((u, v) => (c === 'g' ? 1 : -1) * comparer(u.borne, v.borne) || Number(u.inclus) - Number(v.inclus))[0] ?? null;
  const [bas, haut] = [fort('d'), fort('g')];
  const vide = !!bas && !!haut && (comparer(bas.borne, haut.borne) > 0 || (comparer(bas.borne, haut.borne) === 0 && !(bas.inclus && haut.inclus)));
  const texte = vide ? 'aucun nombre' : bas && haut ? `${bas.inclus ? '[' : ']'}${fq(bas.borne)} ; ${fq(haut.borne)}${haut.inclus ? ']' : '['}` : intervalle((bas ?? haut)!);
  return { bas, haut, vide, texte };
}

export interface Chargement {
  sit: string;
  /** nombre essayé (ou nombre de sacs chargés) */
  x: number;
  poses: { demi: Demi; pose: boolean; juste: boolean | null }[];
  essais: { sit: string; x: number; ok: boolean[] }[];
  /** réponse sur la partie commune : 'oui' (il y en a) ou 'aucun' */
  verdict: 'oui' | 'aucun' | null;
  /** nombre de demi-tours faits avec la réglette × (−1) */
  tours: number;
  resolues: string[];
}
const vierge = (s: Situation) => s.ineqs.map(() => ({ demi: { borne: { n: Math.round((s.min + s.max) / 2), d: 1 }, cote: 'd' as const, inclus: false }, pose: false, juste: null }));
export const chargementDepart = (sit = 'pirogue', p: Partial<Chargement> = {}): Chargement => ({ sit, x: situation(sit).id === 'pirogue' ? 2 : 0, poses: vierge(situation(sit)), essais: [], verdict: null, tours: 0, resolues: [], ...p });
export const ouvrir = (m: Chargement, sit: string): Chargement => chargementDepart(sit, { tours: m.tours, resolues: m.resolues, essais: m.essais });
export function essayer(m: Chargement, v: number): Chargement {
  const s = situation(m.sit);
  const x = Math.min(s.max, Math.max(s.min, Math.round(v / s.pas) * s.pas));
  return { ...m, x };
}
export const noter = (m: Chargement): Chargement => ({ ...m, essais: [...m.essais, { sit: m.sit, x: m.x, ok: situation(m.sit).ineqs.map((q) => vraie(q, m.x)) }].slice(-12) });
export function poser(m: Chargement, k: number, p: Partial<Demi>): Chargement {
  if (!m.poses[k]) return m;
  return { ...m, verdict: null, poses: m.poses.map((o, j) => (j === k ? { demi: { ...o.demi, ...p }, pose: true, juste: null } : o)) };
}
export const pareilles = (u: Demi, v: Demi) => comparer(u.borne, v.borne) === 0 && u.cote === v.cote && u.inclus === v.inclus;
export function verifier(m: Chargement, k: number): Chargement {
  const o = m.poses[k];
  if (!o?.pose) return m;
  const juste = pareilles(o.demi, solutions(situation(m.sit).ineqs[k]));
  const poses = m.poses.map((p, j) => (j === k ? { ...p, juste } : p));
  const cles = [juste ? `${m.sit}:${k}` : '', poses.every((p) => p.juste) ? m.sit : ''].filter((c) => c && !m.resolues.includes(c));
  return { ...m, poses, resolues: [...m.resolues, ...cles] };
}
/** Enfoncement supplémentaire de la coque (cm) pour une masse (kg) : masse / (1000 kg/m³ × surface). */
export const enfoncement = (masse: number) => masse / (10 * PIROGUE.surface);
export const masseChargee = (m: Chargement) => PIROGUE.fixe + PIROGUE.sac * (m.sit === 'pirogue' ? m.x : 3);
