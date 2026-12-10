/**
 * SymLab Virtual Lab Engine — modèle « pavé droit » (Maths 6e, G8).
 *
 * Un pavé droit de dimensions entières L × l × h (cm) que l'on déplie en patron (la croix
 * classique : la base au centre, quatre faces latérales autour, le couvercle accroché à la face
 * arrière) et que l'on remplit de cubes unité de 1 cm³. Le volume n'est jamais écrit : c'est le
 * nombre de cubes posés quand la boîte est pleine. Documentation : docs/lab/modeles/pave-droit.md.
 */
export const VERSION_MODELE_PAVE = '1.0.0';
export const DIM_MIN = 1;
export const DIM_MAX = 6;

export type Face = 'dessous' | 'avant' | 'arriere' | 'gauche' | 'droite' | 'dessus';
export const FACES: Face[] = ['dessous', 'avant', 'arriere', 'gauche', 'droite', 'dessus'];

export interface Pave {
  L: number;
  l: number;
  h: number;
  /** 0 : boîte fermée ; 1 : patron à plat. */
  depliage: number;
  /** Nombre de cubes unité posés (remplis couche par couche, rangée par rangée). */
  cubes: number;
  /** Faces que l'élève a touchées (pour compter les faces). */
  facesVues: Face[];
  /** La boîte a déjà été entièrement dépliée (patron vu à plat). */
  patronVu: boolean;
}

export const paveDepart = (L = 4, l = 3, h = 2): Pave => ({ L, l, h, depliage: 0, cubes: 0, facesVues: [], patronVu: false });

const borner = (x: number) => Math.min(DIM_MAX, Math.max(DIM_MIN, Math.round(x)));

/** Changer une dimension vide la boîte (les cubes ne tiendraient plus). */
export function regler(p: Pave, dim: 'L' | 'l' | 'h', v: number): Pave {
  const n = borner(v);
  return n === p[dim] ? p : { ...p, [dim]: n, cubes: 0 };
}

export function deplier(p: Pave, t: number): Pave {
  const depliage = Math.min(1, Math.max(0, t));
  return { ...p, depliage, patronVu: p.patronVu || depliage === 1 };
}

export const capacite = (p: Pave) => p.L * p.l * p.h;

/** Ajoute n cubes (une couche = L × l cubes) ; on ne remplit qu'une boîte fermée. */
export function ajouterCubes(p: Pave, n: number): Pave {
  if (p.depliage > 0) return p;
  return { ...p, cubes: Math.min(capacite(p), Math.max(0, p.cubes + n)) };
}

export const vider = (p: Pave): Pave => ({ ...p, cubes: 0 });

export function toucherFace(p: Pave, f: Face): Pave {
  return p.facesVues.includes(f) ? p : { ...p, facesVues: [...p.facesVues, f] };
}

/** Dimensions (largeur × hauteur, cm) de chaque face sur le patron. */
export function dimensionsFace(p: Pave, f: Face): [number, number] {
  if (f === 'dessous' || f === 'dessus') return [p.L, p.l];
  if (f === 'avant' || f === 'arriere') return [p.L, p.h];
  return [p.l, p.h];
}

/** Position du cube n° i (0 = premier posé) : rangées le long de L, puis de l, couche par couche. */
export function positionCube(p: Pave, i: number): [number, number, number] {
  const parCouche = p.L * p.l;
  const z = Math.floor(i / parCouche);
  const r = i % parCouche;
  return [r % p.L, Math.floor(r / p.L), z];
}
