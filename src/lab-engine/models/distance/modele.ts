/**
 * Modèle « distances sur le terrain » (Maths 4e, G1). Six situations en mètres : chemin et
 * inégalité triangulaire, trois cordes, distance d'un point à une droite, droite et cercle,
 * points à égale distance de deux points (médiatrice) ou de deux droites (bissectrice), détour.
 */
import { abscisse, auPas, borner, dist, distDroite, fois, milieu, normale, pied, plus, pt, tourner, unite, type P } from '../commun/plan';

export const VERSION_MODELE_DISTANCE = '1.0.0';
export type PosteD = 'chemin' | 'cordes' | 'route' | 'arroseur' | 'fontaine' | 'lampe' | 'detour';
export const POSTES_D: [PosteD, string][] = [
  ['chemin', 'Le chemin le plus court'],
  ['cordes', 'Trois cordes, un triangle ?'],
  ['route', 'Le tuyau jusqu’à la route'],
  ['arroseur', 'L’arroseur et le sentier'],
  ['fontaine', 'La fontaine entre deux maisons'],
  ['lampe', 'Le lampadaire du carrefour'],
  ['detour', 'De la maison au puits par la route'],
];
export const CADRE = [-6.6, -4.4, 6.6, 5];
export const A = pt(-5, -2.5);
export const C = pt(5, 1.5);
const DIR = pt(0.96, 0.28);
export const H = pt(0.8, -1.6);
export const ROUTE: [P, P] = [plus(H, fois(-7.4, DIR)), plus(H, fois(6.2, DIR))];
export const surRoute = (s: number) => plus(H, fois(s, DIR));
export const M = plus(H, fois(5, normale(DIR)));
/** Second point du détour, à 2 m de la route ; le pied de sa perpendiculaire est à 4,9 m de H. */
export const N = plus(surRoute(4.9), fois(2, normale(DIR)));
export const O = pt(0, 1);
export const SENTIER = -2.5;
export const FA = pt(-4, -2);
export const FB = pt(2.4, 2.8);
export const S = pt(-5, -2.5);
export const RUES: [P, P] = [plus(S, pt(1, 0)), tourner(plus(S, pt(1, 0)), S, 50)];

export type VerdictCercle = 'secante' | 'tangente' | 'disjointe';
export interface Releve {
  poste: PosteD;
  x: number;
  y: number;
  valeurs: number[];
  ok: boolean;
}
export interface Distance {
  poste: PosteD;
  p: P;
  r: number;
  cordes: [number, number, number];
  releves: Releve[];
  verdict: { poste: PosteD; choix: string; juste: boolean } | null;
  resolues: string[];
}
const DEPART: Record<PosteD, P> = { chemin: pt(-1, 4), cordes: pt(0, 0), route: surRoute(-4), arroseur: O, fontaine: pt(-2.5, 3.6), lampe: pt(2, -1.2), detour: surRoute(-3) };
export const distanceDepart = (poste: PosteD = 'chemin', p: Partial<Distance> = {}): Distance => ({ poste, p: DEPART[poste], r: 2, cordes: [3, 4, 6], releves: [], verdict: null, resolues: [], ...p });
export const changer = (m: Distance, poste: PosteD): Distance => distanceDepart(poste, { resolues: m.resolues, releves: m.releves });
export const abscisseRoute = (p: P) => (p.x - H.x) * DIR.x + (p.y - H.y) * DIR.y;
/** Position du point mobile : au pas de 5 cm, attirée par la position remarquable toute proche. */
export function placer(m: Distance, x: number, y: number): Distance {
  let p = borner(pt(auPas(x, 0.05), auPas(y, 0.05)), CADRE);
  if (m.poste === 'chemin') {
    const h = pied(p, A, C);
    const k = abscisse(h, A, C);
    if (dist(p, h) < 0.28 && k > 0 && k < 1) p = h;
  }
  if (m.poste === 'route' || m.poste === 'detour') {
    let s = auPas(Math.min(6, Math.max(-6, abscisseRoute(pt(x, y)))), 0.1);
    const mieux = m.poste === 'route' ? 0 : 3.5;
    if (Math.abs(s - mieux) < 0.16) s = mieux;
    p = surRoute(s);
  }
  if (m.poste === 'fontaine') {
    const mi = milieu(FA, FB);
    const h = pied(p, mi, plus(mi, normale(unite(FA, FB))));
    if (dist(p, h) < 0.22) p = h;
  }
  if (m.poste === 'lampe') {
    const h = pied(p, S, tourner(plus(S, pt(1, 0)), S, 25));
    if (dist(p, h) < 0.22 && h.x > S.x + 0.5) p = h;
  }
  return { ...m, p, verdict: null };
}
/** Longueurs utiles de la situation et propriété cherchée. */
export function longueurs(m: Distance): { noms: string[]; valeurs: number[]; ok: boolean } {
  const { p } = m;
  if (m.poste === 'chemin') {
    const v = [dist(A, p), dist(p, C), dist(A, C)];
    return { noms: ['AB', 'BC', 'AC'], valeurs: v, ok: v[0] + v[1] - v[2] < 1e-6 };
  }
  if (m.poste === 'cordes') {
    const [a, b, c] = m.cordes;
    return { noms: ['a', 'b', 'c'], valeurs: m.cordes, ok: 2 * Math.max(a, b, c) < a + b + c };
  }
  if (m.poste === 'route') return { noms: ['MP'], valeurs: [dist(M, p)], ok: Math.abs(abscisseRoute(p)) < 1e-6 };
  if (m.poste === 'detour') return { noms: ['MP', 'PN'], valeurs: [dist(M, p), dist(p, N)], ok: Math.abs(abscisseRoute(p) - 3.5) < 1e-6 };
  if (m.poste === 'arroseur') return { noms: ['d', 'r'], valeurs: [O.y - SENTIER, m.r], ok: m.r === O.y - SENTIER };
  const v = m.poste === 'fontaine' ? [dist(p, FA), dist(p, FB)] : [distDroite(p, S, RUES[0]), distDroite(p, S, RUES[1])];
  return { noms: m.poste === 'fontaine' ? ['FA', 'FB'] : ['LE', 'LK'], valeurs: v, ok: Math.abs(v[0] - v[1]) < 1e-6 && v[0] > 0 };
}
const avec = (l: string[], k: string) => (l.includes(k) ? l : [...l, k]);
/** Relevés justes d'une situation, à plus de 1,2 m les uns des autres. */
export const egaux = (m: Pick<Distance, 'releves'>, poste: PosteD) => m.releves.filter((r) => r.poste === poste && r.ok).reduce<Releve[]>((l, r) => (l.every((o) => dist(o, r) > 1.2) ? [...l, r] : l), []);
export function noter(m: Distance): Distance {
  const l = longueurs(m);
  const s = { ...m, releves: [...m.releves, { poste: m.poste, x: m.p.x, y: m.p.y, valeurs: l.valeurs, ok: l.ok }].slice(-16) };
  const fini = m.poste === 'fontaine' || m.poste === 'lampe' ? egaux(s, m.poste).length >= 3 : l.ok && ['chemin', 'route', 'detour'].includes(m.poste);
  return fini ? { ...s, resolues: avec(s.resolues, m.poste) } : s;
}
export const positionCercle = (r: number): VerdictCercle => (r > O.y - SENTIER ? 'secante' : r === O.y - SENTIER ? 'tangente' : 'disjointe');
export function juger(m: Distance, choix: string): Distance {
  const bon = m.poste === 'arroseur' ? positionCercle(m.r) : longueurs(m).ok ? 'oui' : 'non';
  const juste = choix === bon;
  return { ...m, verdict: { poste: m.poste, choix, juste }, resolues: juste ? avec(m.resolues, `${m.poste}:${bon}`) : m.resolues };
}
/** Sommet du triangle construit avec les cordes a (depuis A), b (depuis B) et la base c. */
export function sommet([a, b, c]: number[]): P | null {
  const x = (a * a - b * b + c * c) / (2 * c);
  const y2 = a * a - x * x;
  return y2 > 1e-9 ? pt(x - c / 2, Math.sqrt(y2) - 2) : null;
}
