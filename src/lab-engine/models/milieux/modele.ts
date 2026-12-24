/**
 * Modèle « droites des milieux » (Maths 4e, G2). Mètres. Marigot infranchissable mesuré avec les
 * milieux de deux cordes, charpente (réciproque, avec un niveau à bulle), fanion coupé en quatre,
 * champ à quatre côtés.
 */
import { abscisse, auPas, borner, croix, dist, milieu, moins, plus, fois, pt, type P } from '../commun/plan';

export const VERSION_MODELE_MILIEUX = '1.0.0';
export type PosteM = 'marigot' | 'charpente' | 'fanion' | 'etang' | 'champ';
export const POSTES_M: [PosteM, string][] = [
  ['marigot', 'La largeur du marigot'],
  ['charpente', 'La pièce de charpente'],
  ['fanion', 'La voile d’ombrage en quatre morceaux'],
  ['etang', 'Un autre marigot'],
  ['champ', 'Le champ à quatre côtés'],
];
export type Sommet = 'A' | 'B' | 'C' | 'D';
type Pts = Record<Sommet, P>;
const O = pt(0, 0);
const DEPART: Record<PosteM, Pts> = {
  marigot: { A: pt(-1.5, -3.8), B: pt(-3.6, 0.9), C: pt(3.6, 3), D: O },
  charpente: { A: pt(-0.6, 4.2), B: pt(-3, 2.4), C: pt(3, 2.4), D: O },
  fanion: { A: pt(-1, 3.4), B: pt(-4, -2.4), C: pt(4, -1.8), D: O },
  etang: { A: pt(1.4, -3.8), B: pt(-2.9, 2.9), C: pt(3.1, 0.4), D: O },
  champ: { A: pt(-3.6, 2.6), B: pt(-4.2, -2.2), C: pt(3.8, -3), D: pt(2.2, 3.2) },
};
/** Zone où un sommet mobile peut aller : [xmin, ymin, xmax, ymax]. */
export const ZONES: Partial<Record<PosteM, Partial<Record<Sommet, number[]>>>> = {
  marigot: { A: [-5, -4.2, 4.6, -1.8] },
  etang: { A: [-4, -4.2, 5, -2] },
  fanion: { A: [-3.4, 1.4, 3.4, 4.2], B: [-5.4, -3.6, -2, 0], C: [2, -3.6, 5.4, 0] },
  champ: { A: [-5.4, 0.8, -1, 4.2], B: [-5.4, -4, -1, -0.8], C: [1, -4, 5.4, -0.8], D: [1, 0.8, 5.4, 4.2] },
};
export const CADRES: Record<'sol' | 'mur', number[]> = { sol: [-6.6, -4.6, 6.6, 4.8], mur: [-4.6, -0.3, 4.6, 5.6] };
export interface ReleveM {
  poste: PosteM;
  a: P;
  ij: number;
  milieux: boolean;
}
export interface Milieux {
  poste: PosteM;
  pts: Pts;
  /** Position de I sur [AB] et de J sur [AC], depuis A (0) jusqu'à l'autre bout (1). */
  ti: number;
  tj: number;
  tours: Sommet[];
  releves: ReleveM[];
  essais: P[][];
  verdict: { choix: string; juste: boolean } | null;
  resolues: string[];
}
export const milieuxDepart = (poste: PosteM = 'marigot', p: Partial<Milieux> = {}): Milieux => ({ poste, pts: DEPART[poste], ti: poste === 'charpente' ? 0.5 : 0.3, tj: poste === 'charpente' ? 0.75 : 0.68, tours: [], releves: [], essais: [], verdict: null, resolues: [], ...p });
export const changer = (m: Milieux, poste: PosteM): Milieux => milieuxDepart(poste, { releves: m.releves, essais: m.essais, resolues: m.resolues });
const sur = (a: P, b: P, t: number) => plus(a, fois(t, moins(b, a)));
export const pointI = (m: Milieux) => sur(m.pts.A, m.pts.B, m.ti);
export const pointJ = (m: Milieux) => sur(m.pts.A, m.pts.C, m.tj);
export const auxMilieux = (m: Milieux) => m.ti === 0.5 && m.tj === 0.5;
/** Angle entre (IJ) et (BC), en degrés de 0 à 90. */
export function ecart(m: Milieux) {
  const [u, v] = [moins(pointJ(m), pointI(m)), moins(m.pts.C, m.pts.B)];
  return (Math.asin(Math.min(1, Math.abs(croix(u, v)) / (dist(O, u) * dist(O, v) || 1))) * 180) / Math.PI;
}
/** Pente signée de la pièce [IJ], en degrés (charpente). */
export const penteIJ = (m: Milieux) => (Math.atan2(pointJ(m).y - pointI(m).y, pointJ(m).x - pointI(m).x) * 180) / Math.PI;
export function deplacer(m: Milieux, id: string, x: number, y: number): Milieux {
  if (id === 'I' || id === 'J') {
    if (m.poste === 'fanion' || m.poste === 'champ' || (m.poste === 'charpente' && id === 'I')) return m;
    let t = Math.min(0.95, Math.max(0.05, Math.round(abscisse(pt(x, y), m.pts.A, id === 'I' ? m.pts.B : m.pts.C) * 200) / 200));
    if (Math.abs(t - 0.5) < 0.026) t = 0.5;
    return { ...m, [id === 'I' ? 'ti' : 'tj']: t, verdict: null };
  }
  const zone = ZONES[m.poste]?.[id as Sommet];
  if (!zone) return m;
  return { ...m, pts: { ...m.pts, [id]: borner(pt(auPas(x), auPas(y)), zone) }, verdict: null };
}
export const hausser = (m: Milieux, h: number): Milieux => ({ ...m, pts: { ...m.pts, A: pt(-0.6, 2.4 + Math.min(2.6, Math.max(1.2, h))) }, verdict: null });
/** Milieux des côtés du fanion : I de [AB], J de [AC], K de [BC]. */
export const milieuxFanion = ({ pts: { A, B, C } }: Milieux) => ({ I: milieu(A, B), J: milieu(A, C), K: milieu(B, C) });
export const milieuxChamp = ({ pts: { A, B, C, D } }: Milieux) => [milieu(A, B), milieu(B, C), milieu(C, D), milieu(D, A)];
export const perimetre = (l: P[]) => l.reduce((s, p, i) => s + dist(p, l[(i + 1) % l.length]), 0);
export const tourner180 = (m: Milieux, s: Sommet): Milieux => ({ ...m, tours: m.tours.includes(s) ? m.tours.filter((x) => x !== s) : [...m.tours, s] });
const avec = (l: string[], k: string) => (l.includes(k) ? l : [...l, k]);
export const largeur = (m: Milieux) => dist(m.pts.B, m.pts.C);
export function noter(m: Milieux): Milieux {
  const { A, B, C } = m.pts;
  let { resolues } = m;
  if (m.poste === 'fanion') return m.tours.length === 3 ? { ...m, resolues: avec(resolues, 'fanion') } : m;
  if (m.poste === 'champ') {
    const l = [A, B, C, m.pts.D];
    const neuf = m.essais.every((e) => e.some((p, i) => dist(p, l[i]) > 0.8));
    return neuf ? { ...m, essais: [...m.essais, l].slice(-6) } : m;
  }
  const r = { poste: m.poste, a: A, ij: dist(pointI(m), pointJ(m)), milieux: auxMilieux(m) };
  const releves = [...m.releves, r].slice(-12);
  if (m.poste === 'charpente' && auxMilieux(m)) resolues = avec(resolues, 'charpente');
  if (m.poste === 'marigot') {
    const bons = releves.filter((o) => o.poste === 'marigot' && o.milieux);
    if (bons.length) resolues = avec(resolues, 'milieux');
    if (bons.some((o) => dist(o.a, bons[0].a) > 1)) resolues = avec(resolues, 'deuxieme');
  }
  return { ...m, releves, resolues };
}
/** Réponse de l'élève : largeur du marigot, ou nature du quadrilatère des milieux. */
export function repondre(m: Milieux, v: number | string): Milieux {
  const juste = m.poste === 'champ' ? v === 'parallelogramme' && m.essais.length >= 3 : typeof v === 'number' && Math.abs(v - largeur(m)) < 0.06;
  return { ...m, verdict: { choix: String(v), juste }, resolues: juste ? avec(m.resolues, m.poste) : m.resolues };
}
