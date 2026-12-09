// Statistique (4e) : dépouillement, effectifs, fréquences, effectifs cumulés, mode, moyenne
// et angles du diagramme circulaire. Fonctions pures, testées dans tests/unit/maths-4e.test.js.
import { arrondi } from './nombres';

/** Dépouille une liste de valeurs : modalités rangées et leurs effectifs. */
export function depouiller(valeurs) {
  const compte = new Map();
  for (const v of valeurs) compte.set(v, (compte.get(v) || 0) + 1);
  const modalites = [...compte.keys()].sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'fr')));
  return { modalites, effectifs: modalites.map((m) => compte.get(m)) };
}

export const effectifTotal = (effectifs) => effectifs.reduce((s, n) => s + n, 0);

/** Fréquences en pourcentage, arrondies au dixième (leur somme peut différer de 100 d'un dixième). */
export function frequences(effectifs, decimales = 1) {
  const N = effectifTotal(effectifs);
  return effectifs.map((n) => (N ? arrondi((100 * n) / N, decimales) : 0));
}

/** Effectifs cumulés croissants. */
export function effectifsCumules(effectifs) {
  let s = 0;
  return effectifs.map((n) => (s += n));
}

/** Moyenne d'une série à caractère quantitatif : Σ(n × x) ÷ N. */
export function moyenne(modalites, effectifs, decimales = 2) {
  const N = effectifTotal(effectifs);
  if (!N) return NaN;
  const somme = modalites.reduce((s, x, i) => s + x * effectifs[i], 0);
  return arrondi(somme / N, decimales);
}

/** Mode(s) : modalité(s) de plus grand effectif. */
export function modes(modalites, effectifs) {
  const max = Math.max(...effectifs);
  if (!(max > 0)) return [];
  return modalites.filter((_, i) => effectifs[i] === max);
}

/** Angles du diagramme circulaire, en degrés (360 × n ÷ N), arrondis au dixième. */
export function angles(effectifs, decimales = 1) {
  const N = effectifTotal(effectifs);
  return effectifs.map((n) => (N ? arrondi((360 * n) / N, decimales) : 0));
}

/** Secteurs du diagramme circulaire : angles de début et de fin (degrés, sens des aiguilles d'une montre depuis midi). */
export function secteurs(effectifs) {
  const N = effectifTotal(effectifs);
  let debut = 0;
  return effectifs.map((n) => {
    const a = N ? (360 * n) / N : 0;
    const s = { debut, fin: debut + a };
    debut += a;
    return s;
  });
}
