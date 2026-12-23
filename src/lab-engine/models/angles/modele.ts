/**
 * SymLab Virtual Lab Engine — modèle « angles » (Maths 5e, G2).
 * Deux montages : trois demi-droites de même origine O (angles adjacents, complémentaires,
 * supplémentaires), et deux droites (d1), (d2) coupées en A et B par une sécante (s) (angles
 * opposés, correspondants, alternes). Toutes les mesures viennent des directions des droites.
 * Documentation : docs/lab/modeles/angles.md.
 */
import type { Pt } from '../figures/modele';

export const VERSION_MODELE_ANGLES = '1.0.0';

export type Relation = 'opposes' | 'correspondants' | 'alternes-internes' | 'alternes-externes' | 'supplementaires' | 'autre';
export const RELATIONS: Relation[] = ['opposes', 'correspondants', 'alternes-internes', 'alternes-externes', 'supplementaires'];
export const NOM_RELATION: Record<Relation, string> = {
  opposes: 'opposés par le sommet',
  correspondants: 'correspondants',
  'alternes-internes': 'alternes-internes',
  'alternes-externes': 'alternes-externes',
  supplementaires: 'adjacents supplémentaires',
  autre: 'autre paire',
};

export interface Angles {
  station: 'point' | 'secante' | 'objet';
  /** Directions des demi-droites [OA), [OB), [OC), en degrés, dans l'ordre. */
  rayons: [number, number, number];
  /** Inclinaisons de (d1) et (d2), direction de la sécante (degrés). */
  d1: number;
  d2: number;
  s: number;
  /** Caler tous les 5° (sinon 1°). */
  aimant: boolean;
  montrer: boolean;
  /** Deux angles choisis, de 1 à 8. */
  paire: number[];
  /** Relations bien nommées par l'élève. */
  trouvees: Relation[];
}

/** Distance entre (d1) et (d2), en cm, quand elles sont parallèles et horizontales. */
export const ECART = 6;
export const ORIGINE: Pt = { x: 0, y: -4 };
export const LONG_RAYON = 8.5;

export const anglesDepart = (): Angles => ({ station: 'point', rayons: [0, 40, 110], d1: 0, d2: 15, s: 60, aimant: true, montrer: true, paire: [], trouvees: [] });

const borne = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const cale = (a: Angles, v: number) => (a.aimant ? Math.round(v / 5) * 5 : Math.round(v));
const rad = (d: number) => (d * Math.PI) / 180;
export const vers = (o: Pt, d: number, l: number): Pt => ({ x: o.x + l * Math.cos(rad(d)), y: o.y + l * Math.sin(rad(d)) });
export const direction = (o: Pt, p: Pt) => (Math.atan2(p.y - o.y, p.x - o.x) * 180) / Math.PI;

/** Points d'intersection de la sécante avec (d1) (en haut) et (d2) (en bas). */
export const intersections = (a: Angles): { A: Pt; B: Pt } => {
  const l = ECART / 2 / Math.sin(rad(a.s));
  return { A: vers({ x: 0, y: 0 }, a.s, l), B: vers({ x: 0, y: 0 }, a.s, -l) };
};

/** Fait tourner la demi-droite i (0, 1, 2) ; elles gardent leur ordre et 5° d'écart au moins. */
export function tournerRayon(a: Angles, i: number, degres: number): Angles {
  const d = degres < -90 ? 180 : degres;
  const r = [...a.rayons] as Angles['rayons'];
  r[i] = borne(cale(a, d), i === 0 ? 0 : r[i - 1] + 5, i === 2 ? 180 : r[i + 1] - 5);
  return { ...a, rayons: r };
}
const replier = (d: number) => {
  let x = d;
  while (x > 90) x -= 180;
  while (x <= -90) x += 180;
  return x;
};
export function tournerDroite(a: Angles, n: 'd1' | 'd2', degres: number): Angles {
  return { ...a, [n]: borne(cale(a, replier(degres)), -25, 25) };
}
export function tournerSecante(a: Angles, degres: number): Angles {
  const d = degres < 0 ? degres + 180 : degres;
  return { ...a, s: borne(cale(a, d), 45, 135) };
}

export const parallelesOui = (a: Angles) => a.d1 === a.d2;

/** Les angles 1 à 4 sont en A, 5 à 8 en B, dans le même ordre autour du sommet. */
export function mesureAngle(a: Angles, n: number): number {
  const d = n <= 4 ? a.d1 : a.d2;
  const x = a.s - d;
  return (n - 1) % 2 === 0 ? x : 180 - x;
}
/** Secteur de l'angle n : sommet, direction de départ, ouverture. */
export function secteur(a: Angles, n: number): { o: Pt; debut: number; ouverture: number } {
  const { A, B } = intersections(a);
  const d = n <= 4 ? a.d1 : a.d2;
  const k = (n - 1) % 4;
  const debut = [d, a.s, d + 180, a.s + 180][k];
  return { o: n <= 4 ? A : B, debut, ouverture: mesureAngle(a, n) };
}

export function relationDe(i: number, j: number): Relation {
  const [p, q] = [Math.min(i, j), Math.max(i, j)];
  const memeSommet = p <= 4 === q <= 4;
  if (memeSommet) return (q - p) % 2 === 0 ? 'opposes' : 'supplementaires';
  if (q - p === 4) return 'correspondants';
  const cle = `${p}-${q}`;
  if (cle === '3-5' || cle === '4-6') return 'alternes-internes';
  if (cle === '1-7' || cle === '2-8') return 'alternes-externes';
  return 'autre';
}

/** Choisit un angle ; quand la paire est complète, un nouveau toucher commence une nouvelle paire. */
export function choisirAngle(a: Angles, n: number): Angles {
  if (a.paire.length === 2) return { ...a, paire: [n] };
  if (a.paire.includes(n)) return { ...a, paire: a.paire.filter((x) => x !== n) };
  return { ...a, paire: [...a.paire, n] };
}
export function nommer(a: Angles, r: Relation): { angles: Angles; juste: boolean } {
  if (a.paire.length !== 2) return { angles: a, juste: false };
  const juste = relationDe(a.paire[0], a.paire[1]) === r;
  return { angles: juste && !a.trouvees.includes(r) ? { ...a, trouvees: [...a.trouvees, r] } : a, juste };
}
/** Somme de deux angles adjacents : nom particulier. */
export const nomSomme = (v: number) => (v === 90 ? 'complémentaires' : v === 180 ? 'supplémentaires' : null);
/** Troisième angle du triangle formé par les trois droites ; null si (d1) et (d2) sont parallèles. */
export const angleRencontre = (a: Angles) => (parallelesOui(a) ? null : Math.abs(a.d1 - a.d2));
