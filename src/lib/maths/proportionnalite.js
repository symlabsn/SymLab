// Proportionnalité (6e) : quotients d'un tableau à deux lignes, coefficient, quatrième
// proportionnelle, pourcentages. Fonctions pures ; les résultats sont arrondis à 9 décimales
// pour effacer les erreurs des nombres à virgule flottante (0,1 × 3 = 0,30000000000000004).
import { arrondi } from './nombres';

const propre = (x) => arrondi(x, 9);

/** Quotient y : x de chaque colonne ([x, y]) ; null quand x vaut 0. */
export function quotients(valeurs) {
  return valeurs.map(([x, y]) => (x === 0 ? null : propre(y / x)));
}

/**
 * Le tableau est-il un tableau de proportionnalité ? Oui si y = k × x pour toutes les
 * colonnes, avec le même k (une colonne 0 → 0 convient). Il faut au moins une colonne où x
 * n'est pas 0 ; les produits en croix sont comparés à 1e-9 près (relatif).
 */
export function estProportionnel(valeurs) {
  const lisibles = valeurs.filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
  if (lisibles.length !== valeurs.length || !lisibles.some(([x]) => x !== 0)) return false;
  if (lisibles.some(([x, y]) => x === 0 && y !== 0)) return false;
  const [x0, y0] = lisibles.find(([x]) => x !== 0);
  return lisibles.every(([x, y]) => Math.abs(y * x0 - y0 * x) <= 1e-9 * Math.max(1, Math.abs(y * x0), Math.abs(y0 * x)));
}

/** Coefficient de proportionnalité (y = k × x), ou null si le tableau n'est pas proportionnel. */
export function coefficient(valeurs) {
  if (!estProportionnel(valeurs)) return null;
  const [x0, y0] = valeurs.find(([x]) => x !== 0);
  return propre(y0 / x0);
}

/** Quatrième proportionnelle : si a correspond à b, alors c correspond à b × c : a. */
export function quatriemeProportionnelle(a, b, c) {
  if (a === 0) return null;
  return propre((b * c) / a);
}

/** t % d'une valeur : valeur × t : 100. */
export function appliquerPourcentage(valeur, taux) {
  return propre((valeur * taux) / 100);
}

/** Valeur après une hausse (taux > 0) ou une baisse (taux < 0) de |taux| %. */
export function augmenterDe(valeur, taux) {
  return propre(valeur + (valeur * taux) / 100);
}
