/**
 * Modèle « fractions » (Maths 5e, A3). Trois tables, un seul montage :
 * - pain : deux tartines A et B (une unité = une demi-baguette) coupées en d parts égales, dont n
 *   sont tartinées ; - gateau : les mêmes fractions montrées par des gâteaux ronds, que l'on peut
 *   superposer ; - recette : les quantités pour n personnes sont n/12 des quantités de la recette.
 * Gestes sur les parts :
 * - couper chaque part en k : n/d devient (n×k)/(d×k), même quantité (fraction égale) ;
 * - regrouper les parts par k : possible seulement si k divise n et d (simplification) ;
 * - mettre bout à bout (somme) ou retirer (différence) : possible seulement quand les parts des deux
 *   bandes ont la même taille (même dénominateur).
 * Tout est calculé avec des entiers ; aucune valeur n'est préprogrammée.
 */
export const VERSION_MODELE_FRACTIONS = '2.0.0';

export type Scene = 'pain' | 'gateau' | 'recette';

export interface Frac {
  n: number;
  d: number;
}
export type Nom = 'a' | 'b';
export interface Fractions {
  scene: Scene;
  /** Gâteaux : B posé en transparence sur A. */
  superposer: boolean;
  /** Recette : nombre de personnes à servir. */
  personnes: number;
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

export const fractionsDepart = (a: Frac = { n: 12, d: 18 }, b: Frac = { n: 3, d: 4 }): Fractions => ({ scene: 'pain', superposer: false, personnes: 12, a, b, resultat: null, refus: null, active: 'a' });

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
  if (f.a.d !== f.b.d) return { ...f, refus: 'Les parts de A et de B n’ont pas la même taille : coupe-les d’abord pour avoir le même dénominateur.' };
  const n = op === '+' ? f.a.n + f.b.n : f.a.n - f.b.n;
  if (n < 0) return { ...f, refus: 'B est plus grand que A : on ne peut pas le retirer.' };
  if (n > UNITES_MAX * f.a.d * 2) return { ...f, refus: 'Résultat trop long pour la table.' };
  return { ...f, resultat: { n, d: f.a.d, op }, refus: null };
}

/** Partie entière et encadrement par deux entiers consécutifs. */
export const encadrement = (x: Frac) => {
  const e = Math.floor(x.n / x.d);
  return [e, x.n % x.d === 0 ? e : e + 1] as const;
};

export const activer = (f: Fractions, nom: Nom): Fractions => ({ ...f, active: nom, refus: null });

// ——— Recette ——————————————————————————————————————————————————————————————————————————————————

/** Beignets pour 12 personnes ; quantités choisies pour des calculs exacts. */
export const RECETTE = { personnes: 12, ingredients: [
  { id: 'farine', nom: 'Farine', q: 600, unite: 'g' },
  { id: 'sucre', nom: 'Sucre', q: 180, unite: 'g' },
  { id: 'beurre', nom: 'Beurre', q: 120, unite: 'g' },
  { id: 'lait', nom: 'Lait', q: 300, unite: 'mL' },
] } as const;
export const PERSONNES = [1, 24] as const;
export const reglerPersonnes = (f: Fractions, p: number): Fractions => ({ ...f, personnes: Math.min(PERSONNES[1], Math.max(PERSONNES[0], Math.round(p) || 1)) });
export const simplifier = (x: Frac): Frac => {
  const g = pgcd(x.n, x.d) || 1;
  return { n: x.n / g, d: x.d / g };
};
/** Fraction de la recette et quantités : (n × Q) : d. */
export const part = (f: Pick<Fractions, 'personnes'>): Frac => ({ n: f.personnes, d: RECETTE.personnes });
export const quantites = (f: Pick<Fractions, 'personnes'>) => RECETTE.ingredients.map((i) => ({ ...i, v: (i.q * f.personnes) / RECETTE.personnes }));
