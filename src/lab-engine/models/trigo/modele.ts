/**
 * Relations trigonométriques sur le terrain : une échelle contre un mur, un bras de 1 m sur une
 * planche graduée, un phare visé depuis la plage et une pirogue visée depuis le phare.
 * Longueurs en mètres, angles en degrés.
 */
export const VERSION_MODELE_TRIGO = '1.0.0';
export type Mode = 'echelle' | 'planche' | 'phare' | 'pirogue';
export const ECHELLES = [3, 4, 5, 6];
/** Hauteur du phare et hauteur de l'œil de l'élève (clinomètre sur trépied). */
export const PHARE = 20;
export const OEIL = 1.5;
/** Hauteur de l'œil du gardien au-dessus de l'eau. */
export const GARDIEN = 18;
export const PIROGUES = [25, 40, 60];
export const FENETRE = 4.7;
export interface Trigo {
  mode: Mode;
  longueur: number;
  angle: number;
  metre: boolean;
  bras: number;
  distance: number;
  pirogue: number;
  releves: { angle: number; longueur: number }[];
  lus: number[];
  resolues: string[];
}
export const trigoDepart = (mode: Mode = 'echelle', m?: Partial<Trigo>): Trigo => ({ mode, longueur: 4, angle: 60, metre: true, bras: 30, distance: 30, pirogue: 40, releves: [], lus: [], ...m, resolues: m?.resolues ?? [] });
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
export const sin = (d: number) => Math.sin(rad(d));
export const cos = (d: number) => Math.cos(rad(d));
export const tan = (d: number) => Math.tan(rad(d));
export const arrondi = (v: number, n: number) => Math.round(v * 10 ** n) / 10 ** n;

export type P2 = [number, number];
export interface Triangle {
  /** sommet de l'angle droit, sommet de l'angle étudié, troisième sommet */
  droit: P2;
  aigu: P2;
  haut: P2;
  angle: number;
  adjacent: number;
  oppose: number;
  hypotenuse: number;
}
export function triangle(m: Trigo): Triangle {
  if (m.mode === 'echelle') {
    const [d, h] = [m.longueur * cos(m.angle), m.longueur * sin(m.angle)];
    return { droit: [0, 0], aigu: [-d, 0], haut: [0, h], angle: m.angle, adjacent: d, oppose: h, hypotenuse: m.longueur };
  }
  if (m.mode === 'planche') return { droit: [cos(m.bras), 0], aigu: [0, 0], haut: [cos(m.bras), sin(m.bras)], angle: m.bras, adjacent: cos(m.bras), oppose: sin(m.bras), hypotenuse: 1 };
  const [adj, opp] = m.mode === 'phare' ? [m.distance, PHARE - OEIL] : [m.pirogue, GARDIEN];
  const y = m.mode === 'phare' ? OEIL : 0;
  const s = m.mode === 'phare' ? -1 : 1;
  return { droit: [0, y], aigu: [s * adj, y], haut: [0, y + opp], angle: arrondi(deg(Math.atan(opp / adj)), 1), adjacent: adj, oppose: opp, hypotenuse: Math.hypot(adj, opp) };
}
const borne = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ajoute = (m: Trigo, ...k: string[]) => [...m.resolues, ...k.filter((x) => !m.resolues.includes(x))];
export const changerMode = (m: Trigo, mode: Mode): Trigo => ({ ...m, mode });
export const choisirEchelle = (m: Trigo, longueur: number): Trigo => (ECHELLES.includes(longueur) ? { ...m, longueur } : m);
export const inclinerEchelle = (m: Trigo, angle: number): Trigo => ({ ...m, angle: Math.round(borne(angle, 40, 80)) });
export const mettreMetre = (m: Trigo, metre: boolean): Trigo => ({ ...m, metre });
/** Relevé des rapports : trois échelles différentes au même angle montrent qu'ils ne changent pas. */
export function releverEchelle(m: Trigo): Trigo {
  const releves = [...m.releves.filter((r) => !(r.angle === m.angle && r.longueur === m.longueur)), { angle: m.angle, longueur: m.longueur }].slice(-8);
  return { ...m, releves, resolues: releves.filter((r) => r.angle === m.angle).length >= 3 ? ajoute(m, 'rapport-constant') : m.resolues };
}
export const tournerBras = (m: Trigo, bras: number): Trigo => ({ ...m, bras: Math.round(borne(bras, 0, 90)) });
/** Lecture de la planche : deux angles complémentaires échangent sinus et cosinus. */
export function lirePlanche(m: Trigo): Trigo {
  const lus = [...m.lus.filter((a) => a !== m.bras), m.bras].slice(-6);
  return { ...m, lus, resolues: m.bras !== 45 && lus.includes(90 - m.bras) ? ajoute(m, 'complementaires') : m.resolues };
}
export const placerClinometre = (m: Trigo, d: number): Trigo => ({ ...m, distance: Math.round(borne(d, 10, 40) * 2) / 2 });
export const choisirPirogue = (m: Trigo, d: number): Trigo => (PIROGUES.includes(d) ? { ...m, pirogue: d } : m);

export type Question = 'pied' | 'carres' | 'hauteur' | 'large' | 'cos' | 'tan';
/** Réponse attendue et écart toléré (l'angle lu est arrondi au dixième de degré). */
export function attendu(m: Trigo, q: Question): [number, number] {
  if (q === 'pied') return [m.longueur * cos(m.angle), 0.02];
  if (q === 'carres') return [1, 0.001];
  if (q === 'hauteur') return [PHARE, 0.15];
  if (q === 'large') return [m.pirogue, 0.35];
  return q === 'cos' ? [0.8, 0.001] : [0.75, 0.001];
}
export const juste = (m: Trigo, q: Question, v: number) => Math.abs(v - attendu(m, q)[0]) <= attendu(m, q)[1];
export function repondre(m: Trigo, q: Question, v: number): Trigo {
  if (!juste(m, q, v)) return m;
  if (q === 'pied') return { ...m, metre: true, resolues: m.metre ? m.resolues : ajoute(m, 'pied') };
  return { ...m, resolues: ajoute(m, q === 'large' ? `large:${m.pirogue}` : q) };
}
