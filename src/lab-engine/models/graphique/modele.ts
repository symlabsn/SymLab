/**
 * Modèle « du tableau au graphique » (Maths 5e, A6 : représentation graphique d'un tableau de
 * correspondance). Une plaque carrée dont on règle le côté c (cm) : son périmètre vaut 4 × c et son
 * aire c × c. L'élève remplit le tableau par ses mesures, choisit l'unité de l'axe des ordonnées
 * (valeur d'un carreau) pour que ses points tiennent dans le repère, puis place lui-même les points
 * (côté en abscisse, grandeur en ordonnée). Le modèle vérifie chaque point ; il ne le place jamais.
 */
export const VERSION_MODELE_GRAPHIQUE = '1.0.0';

export type Grandeur = 'perimetre' | 'aire';
export interface Pt {
  x: number;
  y: number;
}
export interface Graphique {
  cote: number;
  grandeur: Grandeur;
  /** valeur d'un carreau sur l'axe des ordonnées */
  pasY: number;
  points: Record<Grandeur, Pt[]>;
}

export const COTE = { min: 0.5, max: 6, pas: 0.5 };
export const X_MAX = 6;
export const CARREAUX_Y = 10;
export const PAS_Y = [1, 2, 5, 10];
export const NOMS: Record<Grandeur, string> = { perimetre: 'périmètre', aire: 'aire' };
export const UNITES: Record<Grandeur, string> = { perimetre: 'cm', aire: 'cm²' };

const r2 = (v: number) => Math.round(v * 100) / 100;
export const valeur = (g: Grandeur, c: number) => r2(g === 'perimetre' ? 4 * c : c * c);
export const yMax = (g: Graphique) => g.pasY * CARREAUX_Y;

export const graphiqueDepart = (): Graphique => ({ cote: 1, grandeur: 'aire', pasY: 1, points: { perimetre: [], aire: [] } });

export function reglerCote(g: Graphique, c: number): Graphique {
  const v = Math.round(c / COTE.pas) * COTE.pas;
  return { ...g, cote: Math.min(COTE.max, Math.max(COTE.min, Number.isFinite(v) ? v : COTE.min)) };
}
export const choisirGrandeur = (g: Graphique, x: Grandeur): Graphique => ({ ...g, grandeur: x });
export const choisirPas = (g: Graphique, p: number): Graphique => (PAS_Y.includes(p) ? { ...g, pasY: p } : g);

export type Verdict = { ok: true; g: Graphique } | { ok: false; g: Graphique; raison: string };
/** L'élève place le point (x ; y) sur le graphique de la grandeur choisie. */
export function placer(g: Graphique, x: number, y: number): Verdict {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false, g, raison: 'Écris deux nombres.' };
  if (x < 0 || x > X_MAX) return { ok: false, g, raison: `L’abscisse doit être entre 0 et ${X_MAX}.` };
  if (y < 0 || y > yMax(g)) return { ok: false, g, raison: `Ce point sort du repère : l’axe des ordonnées va de 0 à ${yMax(g)}. Choisis un carreau qui vaut plus.` };
  const liste = g.points[g.grandeur].filter((p) => p.x !== x);
  const ng = { ...g, points: { ...g.points, [g.grandeur]: [...liste, { x, y }].sort((a, b) => a.x - b.x) } };
  return { ok: true, g: ng };
}
export const juste = (gr: Grandeur, p: Pt) => Math.abs(valeur(gr, p.x) - p.y) < 1e-9;
export const effacerPoints = (g: Graphique): Graphique => ({ ...g, points: { ...g.points, [g.grandeur]: [] } });

/** Les points justes sont-ils alignés avec l'origine ? (au moins 3 points) */
export function alignesOrigine(pts: Pt[]) {
  const p = pts.filter((q) => q.x > 0);
  if (p.length < 3) return null;
  const k = p[0].y / p[0].x;
  return p.every((q) => Math.abs(q.y - k * q.x) < 1e-9);
}
