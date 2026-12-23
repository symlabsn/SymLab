/**
 * Prisme droit en carton : base polygonale, hauteur, patron, aires et volume.
 * Longueurs en centimètres. Le côté 0 de la base est posé sur la table (axe des x).
 */
import type { Pt } from '../figures/modele';

export const VERSION_MODELE_PRISME = '1.0.0';
export type Base = 'triangle-rectangle' | 'triangle' | 'rectangle' | 'trapeze' | 'losange' | 'hexagone';
export const BASES: Base[] = ['triangle-rectangle', 'triangle', 'rectangle', 'trapeze', 'losange', 'hexagone'];
export const NOM_BASE: Record<Base, string> = {
  'triangle-rectangle': 'triangle rectangle',
  triangle: 'triangle isocèle',
  rectangle: 'rectangle',
  trapeze: 'trapèze isocèle',
  losange: 'losange',
  hexagone: 'hexagone régulier',
};
export type Role = 'base' | 'laterale';
/** Feuille de carton dans laquelle le patron est découpé. */
export const FEUILLE = { x: 40, y: 28 };
export const PAS = 0.5;
export const BORNES = { a: [3, 10], b: [3, 10], h: [3, 14] } as const;

export interface Prisme {
  station: 'etabli' | 'objet';
  base: Base;
  /** a : côté posé sur la table ; b : hauteur de la base (sans effet pour l'hexagone). */
  a: number;
  b: number;
  h: number;
  /** 0 : solide fermé, 1 : patron à plat. */
  depliage: number;
  /** true : posé sur une base ; false : posé sur une face latérale. */
  debout: boolean;
  /** Nombre de couches de 1 cm d'épaisseur rangées dans le solide. */
  couches: number;
  montrer: boolean;
  /** Réponses justes de l'élève : rôle de chaque face touchée. */
  roles: Record<string, Role>;
  patronVu: boolean;
  /** Toutes les faces d'au moins un solide ont été reconnues. */
  facesReconnues: boolean;
}

export const prismeDepart = (): Prisme => ({ station: 'etabli', base: 'triangle-rectangle', a: 4, b: 3, h: 10, depliage: 0, debout: false, couches: 0, montrer: true, roles: {}, patronVu: false, facesReconnues: false });

const borne = (v: number, [x, y]: readonly [number, number]) => Math.min(y, Math.max(x, Math.round(v / PAS) * PAS));

/** Sommets de la base, dans le sens direct, à partir du côté posé sur la table. */
export function polygone(p: Pick<Prisme, 'base' | 'a' | 'b'>): Pt[] {
  const { a, b } = p;
  const pt = (x: number, y: number): Pt => ({ x, y });
  switch (p.base) {
    case 'triangle-rectangle':
      return [pt(0, 0), pt(a, 0), pt(0, b)];
    case 'triangle':
      return [pt(0, 0), pt(a, 0), pt(a / 2, b)];
    case 'rectangle':
      return [pt(0, 0), pt(a, 0), pt(a, b), pt(0, b)];
    case 'trapeze':
      return [pt(0, 0), pt(a, 0), pt(0.75 * a, b), pt(0.25 * a, b)];
    case 'losange': {
      const v = Math.min(b, a);
      const d = Math.sqrt(Math.max(0, a * a - v * v));
      return [pt(0, 0), pt(a, 0), pt(a + d, v), pt(d, v)];
    }
    default: {
      const r3 = Math.sqrt(3);
      return [pt(0, 0), pt(a, 0), pt(1.5 * a, (a * r3) / 2), pt(a, a * r3), pt(0, a * r3), pt(-0.5 * a, (a * r3) / 2)];
    }
  }
}

export interface Dimensions {
  cotes: number[];
  perimetre: number;
  aireBase: number;
  aireLaterale: number;
  aireTotale: number;
  volume: number;
  faces: number;
  aretes: number;
  sommets: number;
  /** Encombrement du patron à plat et comparaison avec la feuille de carton. */
  patron: { longueur: number; largeur: number; tient: boolean };
}
export function dimensions(p: Prisme): Dimensions {
  const P = polygone(p);
  const n = P.length;
  const cotes = P.map((u, i) => Math.hypot(P[(i + 1) % n].x - u.x, P[(i + 1) % n].y - u.y));
  const perimetre = cotes.reduce((x, y) => x + y, 0);
  const aireBase = Math.abs(P.reduce((s, u, i) => s + u.x * P[(i + 1) % n].y - P[(i + 1) % n].x * u.y, 0)) / 2;
  const aireLaterale = perimetre * p.h;
  const longueur = perimetre;
  const largeur = p.h + 2 * Math.max(...P.map((u) => u.y));
  const e = 1e-9;
  return {
    cotes,
    perimetre,
    aireBase,
    aireLaterale,
    aireTotale: aireLaterale + 2 * aireBase,
    volume: aireBase * p.h,
    faces: n + 2,
    aretes: 3 * n,
    sommets: 2 * n,
    patron: { longueur, largeur, tient: longueur <= FEUILLE.x + e && largeur <= FEUILLE.y + e },
  };
}

/** Faces latérales dépliées de part et d'autre de la face 0 : numéros vers la droite, puis vers la gauche. */
export function chaines(n: number): { droite: number[]; gauche: number[] } {
  const nd = Math.ceil((n - 1) / 2);
  return { droite: Array.from({ length: nd }, (_, i) => i + 1), gauche: Array.from({ length: n - 1 - nd }, (_, i) => n - 1 - i) };
}
/** Angle dont tourne la face i par rapport à sa voisine : angle extérieur au sommet Pi (degrés). */
export function angleExterieur(P: Pt[], i: number): number {
  const n = P.length;
  const u = { x: P[i % n].x - P[(i + n - 1) % n].x, y: P[i % n].y - P[(i + n - 1) % n].y };
  const v = { x: P[(i + 1) % n].x - P[i % n].x, y: P[(i + 1) % n].y - P[i % n].y };
  return (Math.atan2(u.x * v.y - u.y * v.x, u.x * v.x + u.y * v.y) * 180) / Math.PI;
}

export const NOMS_BASES = ['base-1', 'base-2'];
export const roleDe = (face: string): Role => (face.startsWith('base') ? 'base' : 'laterale');
export const nomsFaces = (p: Prisme): string[] => [...NOMS_BASES, ...polygone(p).map((_, i) => `face-${i + 1}`)];
export const rolesFinis = (p: Prisme) => nomsFaces(p).every((f) => p.roles[f]);

export function choisirBase(p: Prisme, base: Base): Prisme {
  return base === p.base ? p : { ...p, base, roles: {}, couches: 0 };
}
export function regler(p: Prisme, dim: 'a' | 'b' | 'h', v: number): Prisme {
  if (!Number.isFinite(v)) return p;
  const q = { ...p, [dim]: borne(v, BORNES[dim]) };
  // Dans un losange, la hauteur ne dépasse pas le côté.
  if (q.base === 'losange' && q.b > q.a) q.b = q.a;
  return { ...q, couches: Math.min(q.couches, Math.floor(q.h)) };
}
/** Déplier vide le solide : les couches sortent de la boîte. */
export function deplier(p: Prisme, t: number): Prisme {
  const depliage = Math.min(1, Math.max(0, t));
  return { ...p, depliage, couches: depliage > 0 ? 0 : p.couches, patronVu: p.patronVu || depliage === 1 };
}
export function remplir(p: Prisme, n: number): Prisme {
  const couches = Math.min(Math.floor(p.h), Math.max(0, p.couches + n));
  return { ...p, couches, debout: couches > 0 ? true : p.debout, depliage: couches > 0 ? 0 : p.depliage };
}
export function classer(p: Prisme, face: string, role: Role): { prisme: Prisme; juste: boolean } {
  const juste = roleDe(face) === role;
  if (!juste) return { prisme: p, juste };
  const q = { ...p, roles: { ...p.roles, [face]: role } };
  return { prisme: { ...q, facesReconnues: p.facesReconnues || rolesFinis(q) }, juste };
}

/** Masse d'arachides grillées contenue : environ 0,6 g par cm³ en vrac. */
export const MASSE_VRAC = 0.6;
export const masseArachides = (volume: number) => Math.round((volume * MASSE_VRAC) / 10) * 10;
