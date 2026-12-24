/** Nombres rationnels exacts : numérateur entier, dénominateur strictement positif. */
export interface Q {
  n: number;
  d: number;
}
export const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : Math.abs(a));
export const ppcm = (a: number, b: number) => Math.abs(a * b) / pgcd(a, b);
/** Écriture telle quelle, avec le signe au numérateur ; null si elle n'a pas de sens. */
export function fraction(n: number, d: number): Q | null {
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
  return d < 0 ? { n: n ? -n : 0, d: -d } : { n, d };
}
export function reduire({ n, d }: Q): Q {
  const g = pgcd(n, d) || 1;
  return { n: n / g || 0, d: d / g };
}
export const irreductible = (q: Q) => pgcd(q.n, q.d) === 1;
export const somme = (a: Q, b: Q) => reduire({ n: a.n * b.d + b.n * a.d, d: a.d * b.d });
export const oppose = (a: Q): Q => ({ n: a.n ? -a.n : 0, d: a.d });
export const difference = (a: Q, b: Q) => somme(a, oppose(b));
export const produit = (a: Q, b: Q) => reduire({ n: a.n * b.n, d: a.d * b.d });
/** Quotient ; b doit être non nul. */
export const quotient = (a: Q, b: Q) => reduire(b.n < 0 ? { n: -a.n * b.d, d: a.d * -b.n } : { n: a.n * b.d, d: a.d * b.n });
export const comparer = (a: Q, b: Q) => Math.sign(a.n * b.d - b.n * a.d);
export const egal = (a: Q, b: Q) => comparer(a, b) === 0;
export const valeur = (q: Q) => q.n / q.d;
/** Écriture en ligne : « −3/4 », « 2 ». */
export const ecrire = (q: Q) => `${q.n < 0 ? '−' : ''}${Math.abs(q.n)}${q.d === 1 ? '' : `/${q.d}`}`;
/** La fraction tombe-t-elle sur une graduation quand l'unité est coupée en g parts ? */
export const surGraduation = (q: Q, g: number) => (q.n * g) % q.d === 0;
/** Même nombre, écrit avec le dénominateur g (g multiple du dénominateur réduit). */
export const enParts = (q: Q, g: number): Q => ({ n: (q.n * g) / q.d, d: g });
