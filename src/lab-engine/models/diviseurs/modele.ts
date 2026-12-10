/**
 * Modèle « jetons et carrelage » (Maths 5e, A2 : multiples et diviseurs).
 * Deux paillasses :
 * - jetons : n jetons rangés en lignes de c colonnes. On obtient q lignes complètes et r jetons
 *   restants (r < c) : c'est la division euclidienne n = c × q + r. Le rangement forme un rectangle
 *   quand r = 0, c'est-à-dire quand c divise n.
 * - carrelage : un sol rectangulaire L × l (en cm) recouvert de carreaux carrés de côté c (en cm).
 *   Les carreaux tombent juste quand c divise L et l ; le plus grand tel carreau a pour côté le PGCD.
 * Tout est calculé avec des entiers ; aucune valeur n'est préprogrammée.
 */
export const VERSION_MODELE_DIVISEURS = '1.0.0';

export type Scene = 'jetons' | 'carrelage';
export interface Diviseurs {
  scene: Scene;
  n: number;
  colonnes: number;
  L: number;
  l: number;
  c: number;
}

export const LIMITES = { n: [1, 60], colonnes: [1, 60], L: [6, 120], l: [6, 120], c: [1, 120] } as const;
export const SOLS: [number, number][] = [
  [84, 36],
  [90, 60],
  [48, 30],
  [100, 75],
];

const entier = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, Math.round(Number.isFinite(v) ? v : a)));

export const diviseursDepart = (scene: Scene = 'jetons', n = 24, colonnes = 5): Diviseurs => ({ scene, n, colonnes, L: SOLS[0][0], l: SOLS[0][1], c: 5 });

export function regler(d: Diviseurs, k: keyof typeof LIMITES, v: number): Diviseurs {
  const x = { ...d, [k]: entier(v, LIMITES[k]) };
  x.colonnes = Math.min(x.colonnes, Math.max(1, x.n));
  x.c = Math.min(x.c, Math.max(x.L, x.l));
  return x;
}

export const changerScene = (d: Diviseurs, scene: Scene): Diviseurs => ({ ...d, scene });

/** Rangement des jetons : lignes complètes et reste. */
export function rangement(d: Pick<Diviseurs, 'n' | 'colonnes'>) {
  const lignes = Math.floor(d.n / d.colonnes);
  const reste = d.n - lignes * d.colonnes;
  return { lignes, reste, rectangle: reste === 0 };
}

/** Pose des carreaux : carreaux entiers le long de chaque côté et chute (bande à couper). */
export function carrelage(d: Pick<Diviseurs, 'L' | 'l' | 'c'>) {
  const nL = Math.floor(d.L / d.c);
  const nl = Math.floor(d.l / d.c);
  const resteL = d.L - nL * d.c;
  const restel = d.l - nl * d.c;
  return { nL, nl, entiers: nL * nl, resteL, restel, exact: resteL === 0 && restel === 0 };
}

export const diviseurs = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => n % k === 0);
export const estPremier = (n: number) => diviseurs(n).length === 2;
export const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));
