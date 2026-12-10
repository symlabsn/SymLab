/**
 * SymLab Virtual Lab Engine — modèle « constructions géométriques » (géométrie plane, 6e).
 *
 * La feuille est un plan rapporté au centimètre (x vers la droite, y vers le bas, comme sur
 * l'écran). Une droite est un point et une direction ; un cercle, un centre et un rayon.
 * Les instruments (règle, équerre, compas, rapporteur) créent ces objets par le calcul : une
 * perpendiculaire tracée à l'équerre est exactement perpendiculaire, une droite tracée à la
 * règle passe par les deux points choisis, même si elle « paraît » perpendiculaire.
 * Les lectures imitent les instruments de l'élève : règle graduée au millimètre, rapporteur
 * au degré. Aucune mesure n'est écrite d'avance. Sans rendu : React, SVG et tests s'en servent.
 * Documentation : docs/lab/modeles/constructions-geometriques.md.
 */

export const VERSION_MODELE_GEOMETRIE = '1.1.0';

/** Feuille de travail, en centimètres. */
export const FEUILLE = { largeur: 18, hauteur: 11 };

/** Tolérances de lecture des instruments. */
export const LECTURE = { regle: 0.1, rapporteur: 1 };

export type OutilConstruction = 'regle' | 'equerre' | 'parallele' | 'compas' | 'rapporteur';

export interface Point {
  id: string;
  nom: string;
  x: number;
  y: number;
  /** Donné par l'énoncé : ni déplaçable ni effaçable. */
  fixe?: boolean;
}

export interface Droite {
  id: string;
  nom: string;
  /** Point de passage (coordonnées) et direction unitaire. */
  x: number;
  y: number;
  dx: number;
  dy: number;
  /** Instrument qui l'a tracée et objets d'appui (droite de référence, points). */
  outil: OutilConstruction | 'enonce';
  /** Demi-droite d'origine (x ; y), dans le sens de (dx ; dy) ; sinon droite entière. */
  demi?: boolean;
  /** Segment : la demi-droite s'arrête à ce point (côté d'un polygone donné par l'énoncé). */
  jusqua?: { x: number; y: number };
  appuis: string[];
  fixe?: boolean;
}

export interface Cercle {
  id: string;
  nom: string;
  cx: number;
  cy: number;
  r: number;
  centre: string;
  /** Donné par l'énoncé : ne s'efface pas. */
  fixe?: boolean;
}

/** Ce que l'élève est en train de mesurer avec un instrument posé sur la figure. */
export type Instrument =
  | { type: 'longueur'; a: string; b: string }
  | { type: 'angle'; d1: string; d2: string }
  | { type: 'distance'; p: string; d: string }
  /** Angle AOB (de 0 à 180°) défini par trois points : un point de chaque côté et le sommet O. */
  | { type: 'angle3'; a: string; o: string; b: string }
  | null;

export interface Figure {
  points: Point[];
  droites: Droite[];
  cercles: Cercle[];
  instrument: Instrument;
  /** Instruments employés pour construire (un défi peut en interdire un). */
  outilsUtilises: OutilConstruction[];
  compteur: number;
}

export const NOMS_POINTS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const EPS = 1e-9;

export const norme = (x: number, y: number) => Math.hypot(x, y);

export function unitaire(dx: number, dy: number): [number, number] {
  const n = norme(dx, dy);
  return n < EPS ? [1, 0] : [dx / n, dy / n];
}

/** Angle géométrique entre deux droites, en degrés, entre 0 et 90. */
export function angleDroites(d1: Pick<Droite, 'dx' | 'dy'>, d2: Pick<Droite, 'dx' | 'dy'>): number {
  const c = Math.min(1, Math.abs(d1.dx * d2.dx + d1.dy * d2.dy));
  return (Math.acos(c) * 180) / Math.PI;
}

/** Distance d'un point à une droite. */
export function distancePointDroite(p: { x: number; y: number }, d: Droite): number {
  return Math.abs((p.x - d.x) * d.dy - (p.y - d.y) * d.dx);
}

/** Projeté orthogonal d'un point sur une droite (pied de la perpendiculaire). */
export function projete(p: { x: number; y: number }, d: Droite): { x: number; y: number } {
  const t = (p.x - d.x) * d.dx + (p.y - d.y) * d.dy;
  return { x: d.x + t * d.dx, y: d.y + t * d.dy };
}

/** Point d'intersection de deux droites (null si elles sont parallèles). */
export function intersection(d1: Droite, d2: Droite): { x: number; y: number } | null {
  const det = d1.dx * d2.dy - d1.dy * d2.dx;
  if (Math.abs(det) < 1e-7) return null;
  const t = ((d2.x - d1.x) * d2.dy - (d2.y - d1.y) * d2.dx) / det;
  return { x: d1.x + t * d1.dx, y: d1.y + t * d1.dy };
}

/** Points communs à deux cercles (0, 1 ou 2). */
export function intersectionCercles(c1: Cercle, c2: Cercle): { x: number; y: number }[] {
  const d = norme(c2.cx - c1.cx, c2.cy - c1.cy);
  if (d < EPS || d > c1.r + c2.r + 1e-9 || d < Math.abs(c1.r - c2.r) - 1e-9) return [];
  const a = (c1.r * c1.r - c2.r * c2.r + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, c1.r * c1.r - a * a));
  const mx = c1.cx + (a * (c2.cx - c1.cx)) / d;
  const my = c1.cy + (a * (c2.cy - c1.cy)) / d;
  if (h < 1e-9) return [{ x: mx, y: my }];
  const ox = (-(c2.cy - c1.cy) * h) / d;
  const oy = ((c2.cx - c1.cx) * h) / d;
  return [
    { x: mx + ox, y: my + oy },
    { x: mx - ox, y: my - oy },
  ];
}

/** Points communs à une droite et un cercle. */
export function intersectionDroiteCercle(d: Droite, c: Cercle): { x: number; y: number }[] {
  const h = projete({ x: c.cx, y: c.cy }, d);
  const dist = norme(h.x - c.cx, h.y - c.cy);
  if (dist > c.r + 1e-9) return [];
  const k = Math.sqrt(Math.max(0, c.r * c.r - dist * dist));
  if (k < 1e-9) return [h];
  return [
    { x: h.x + k * d.dx, y: h.y + k * d.dy },
    { x: h.x - k * d.dx, y: h.y - k * d.dy },
  ];
}

/** Lecture arrondie comme sur l'instrument (règle au mm, rapporteur au degré). */
export const lire = (v: number, pas: number) => Math.round(v / pas) * pas;

/** Les deux droites sont-elles perpendiculaires (à la précision du calcul) ? */
export const sontPerpendiculaires = (d1: Droite, d2: Droite) => Math.abs(angleDroites(d1, d2) - 90) < 1e-6;
export const sontParalleles = (d1: Droite, d2: Droite) => angleDroites(d1, d2) < 1e-6;
export const passePar = (d: Droite, p: { x: number; y: number }) => distancePointDroite(p, d) < 1e-6;
