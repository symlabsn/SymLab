/**
 * Modèle « repère du plan » (Maths 6e, A10 : repérage sur la droite et le plan).
 * Un repère orthogonal gradué de −6 à 6 sur chaque axe (unité : un carreau). L'élève choisit un
 * nom de point puis le place (toucher le quadrillage ou saisir ses coordonnées) ; le modèle arrondit
 * au demi-carreau. Un point « mystère » E est déjà placé : l'élève doit lire ses coordonnées.
 */
export const VERSION_MODELE_REPERE = '1.0.0';
export const BORNE = 6;
export const NOMS = ['A', 'B', 'C', 'D', 'F', 'G'] as const;
export const MYSTERE = { nom: 'E', x: 5, y: -2 };

export interface Point {
  x: number;
  y: number;
}

export interface Repere {
  points: Record<string, Point>;
  actif: string;
  /** Nombre de points placés hors du repère (refusés). */
  hors: number;
}

export const repereDepart = (): Repere => ({ points: {}, actif: 'A', hors: 0 });

const demi = (v: number) => Math.round(v * 2) / 2;
export const dans = (p: Point) => Math.abs(p.x) <= BORNE && Math.abs(p.y) <= BORNE;

export const choisir = (r: Repere, nom: string): Repere => ((NOMS as readonly string[]).includes(nom) ? { ...r, actif: nom } : r);

export function placer(r: Repere, x: number, y: number): Repere {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return r;
  const p = { x: demi(x), y: demi(y) };
  if (!dans(p)) return { ...r, hors: r.hors + 1 };
  return { ...r, points: { ...r.points, [r.actif]: p } };
}

export function effacer(r: Repere): Repere {
  const points = { ...r.points };
  delete points[r.actif];
  return { ...r, points };
}

export const texteNb = (v: number) => String(v).replace('.', ',').replace('-', '−');
/** « A(3 ; −2) ». */
export const texteCoord = (nom: string, p: Point) => `${nom}(${texteNb(p.x)} ; ${texteNb(p.y)})`;

/** Où se trouve le point : sur un axe, à l'origine, ou dans quel quart du plan. */
export function position(p: Point): string {
  if (p.x === 0 && p.y === 0) return 'à l’origine';
  if (p.x === 0) return 'sur l’axe des ordonnées';
  if (p.y === 0) return 'sur l’axe des abscisses';
  const h = p.y > 0 ? 'en haut' : 'en bas';
  const g = p.x > 0 ? 'à droite' : 'à gauche';
  return `${h} ${g}`;
}
