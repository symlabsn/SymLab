/**
 * Modèle « rectangle produit » (Maths 6e, A5 : multiplication des décimaux).
 * Un rectangle de longueur L et de largeur l (en dixièmes d'unité) est pavé par des plaques (1 × 1),
 * des barres (1 × 0,1) et des petits carrés (0,1 × 0,1). Le nombre de chaque pièce est compté par
 * le modèle ; l'aire du rectangle est le produit L × l.
 */
export const VERSION_MODELE_PRODUIT = '1.0.0';
export const MAX_L = 40; // 4 unités
export const MAX_LARG = 30; // 3 unités

export interface Produit {
  /** Longueur et largeur, en dixièmes (23 = 2,3). */
  L: number;
  l: number;
  /** Pièces affichées (sinon, seulement le contour quadrillé). */
  decoupe: boolean;
}

export const produitDepart = (L = 23, l = 12): Produit => ({ L, l, decoupe: false });
const borne = (v: number, max: number) => Math.max(1, Math.min(max, Math.round(v)));
export const regler = (p: Produit, k: 'L' | 'l', v: number): Produit => ({ ...p, [k]: borne(v, k === 'L' ? MAX_L : MAX_LARG) });
export const basculerDecoupe = (p: Produit): Produit => ({ ...p, decoupe: !p.decoupe });

export type Piece = 'plaque' | 'barre-l' | 'barre-L' | 'carre';
export interface PieceRect {
  type: Piece;
  /** Coin et taille, en dixièmes. */
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Pavage du rectangle : plaques en bas à gauche, barres, petits carrés dans le coin. */
export function pieces(p: Produit): PieceRect[] {
  const Le = Math.floor(p.L / 10);
  const Ld = p.L % 10;
  const le = Math.floor(p.l / 10);
  const ld = p.l % 10;
  const r: PieceRect[] = [];
  for (let i = 0; i < Le; i++) for (let j = 0; j < le; j++) r.push({ type: 'plaque', x: i * 10, y: j * 10, w: 10, h: 10 });
  // Barres verticales (0,1 de large, 1 de haut) dans la partie décimale de la longueur.
  for (let i = 0; i < Ld; i++) for (let j = 0; j < le; j++) r.push({ type: 'barre-l', x: Le * 10 + i, y: j * 10, w: 1, h: 10 });
  // Barres horizontales (1 de long, 0,1 de haut) dans la partie décimale de la largeur.
  for (let i = 0; i < Le; i++) for (let j = 0; j < ld; j++) r.push({ type: 'barre-L', x: i * 10, y: le * 10 + j, w: 10, h: 1 });
  for (let i = 0; i < Ld; i++) for (let j = 0; j < ld; j++) r.push({ type: 'carre', x: Le * 10 + i, y: le * 10 + j, w: 1, h: 1 });
  return r;
}

export function comptes(p: Produit) {
  const ps = pieces(p);
  return { plaques: ps.filter((x) => x.type === 'plaque').length, barres: ps.filter((x) => x.type.startsWith('barre')).length, carres: ps.filter((x) => x.type === 'carre').length };
}
/** Produit en centièmes (L et l sont en dixièmes). */
export const produitCentiemes = (p: Produit) => p.L * p.l;
export const texteDixiemes = (v: number) => (v % 10 ? `${Math.floor(v / 10)},${v % 10}` : String(v / 10));
