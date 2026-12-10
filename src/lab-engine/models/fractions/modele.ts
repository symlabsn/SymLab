/**
 * Modèle « bandes de fractions » (Maths 5e, A3 : fractions).
 * Deux bandes A et B ; chaque unité est coupée en d parts égales, n parts sont coloriées : la bande
 * montre la fraction n/d. Gestes :
 * - couper chaque part en k : n/d devient (n×k)/(d×k), même longueur coloriée (fraction égale) ;
 * - regrouper les parts par k : possible seulement si k divise n et d (simplification) ;
 * - mettre bout à bout (somme) ou retirer (différence) : possible seulement quand les parts des deux
 *   bandes ont la même taille (même dénominateur).
 * Tout est calculé avec des entiers ; aucune valeur n'est préprogrammée.
 */
export const VERSION_MODELE_FRACTIONS = '1.0.0';

export interface Frac {
  n: number;
  d: number;
}
export type Nom = 'a' | 'b';
export interface Fractions {
  a: Frac;
  b: Frac;
  resultat: (Frac & { op: '+' | '−' }) | null;
  refus: string | null;
  /** Bande sur laquelle portent les gestes couper et regrouper. */
  active: Nom;
}

export const D_MAX = 60;
export const UNITES_MAX = 2;

export const pgcd = (x: number, y: number): number => (y === 0 ? x : pgcd(y, x % y));
export const valeur = (f: Frac) => f.n / f.d;
export const irreductible = (f: Frac) => pgcd(f.n, f.d) === 1;
export const texteFrac = (f: Frac) => `${f.n}/${f.d}`;
/** −1, 0 ou 1 : comparaison exacte par produits en croix. */
export const comparer = (x: Frac, y: Frac) => Math.sign(x.n * y.d - y.n * x.d);

export const fractionsDepart = (a: Frac = { n: 12, d: 18 }, b: Frac = { n: 3, d: 4 }): Fractions => ({ a, b, resultat: null, refus: null, active: 'a' });

export function choisir(f: Fractions, nom: Nom, n: number, d: number): Fractions {
  const dd = Math.min(D_MAX, Math.max(1, Math.round(d) || 1));
  const nn = Math.min(UNITES_MAX * dd, Math.max(0, Math.round(n) || 0));
  return { ...f, [nom]: { n: nn, d: dd }, resultat: null, refus: null };
}

export function couper(f: Fractions, nom: Nom, k: number): Fractions {
  const x = f[nom];
  if (x.d * k > D_MAX) return { ...f, refus: `Les parts seraient trop petites : au plus ${D_MAX} parts par unité.` };
  return { ...f, [nom]: { n: x.n * k, d: x.d * k }, resultat: null, refus: null };
}

export function regrouper(f: Fractions, nom: Nom, k: number): Fractions {
  const x = f[nom];
  if (x.d % k !== 0 || x.n % k !== 0) return { ...f, refus: `On ne peut pas regrouper les parts par ${k} : ${k} doit diviser à la fois ${x.n} et ${x.d}.` };
  return { ...f, [nom]: { n: x.n / k, d: x.d / k }, resultat: null, refus: null };
}

export function assembler(f: Fractions, op: '+' | '−'): Fractions {
  if (f.a.d !== f.b.d) return { ...f, refus: 'Les parts des deux bandes n’ont pas la même taille : coupe-les d’abord pour avoir le même dénominateur.' };
  const n = op === '+' ? f.a.n + f.b.n : f.a.n - f.b.n;
  if (n < 0) return { ...f, refus: 'La bande B est plus longue que la bande A : on ne peut pas la retirer.' };
  if (n > UNITES_MAX * f.a.d * 2) return { ...f, refus: 'Résultat trop long pour la table.' };
  return { ...f, resultat: { n, d: f.a.d, op }, refus: null };
}

/** Partie entière et encadrement par deux entiers consécutifs. */
export const encadrement = (x: Frac) => {
  const e = Math.floor(x.n / x.d);
  return [e, x.n % x.d === 0 ? e : e + 1] as const;
};

export const activer = (f: Fractions, nom: Nom): Fractions => ({ ...f, active: nom, refus: null });
