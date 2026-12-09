// Vérification des réponses des exercices (fonctions pures, testées dans
// tests/unit/chapitres.test.js).

const sansAccents = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Lit un nombre écrit par un élève : « 3,04 », « 3.04 », « 1 250 », « -2,5 », « 3/4 ». */
export function lireNombre(saisie) {
  const t = String(saisie ?? '').trim().replace(/\s+/g, '').replace(/−/g, '-');
  if (!t) return null;
  const fraction = t.match(/^(-?\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)$/);
  if (fraction) {
    const d = Number(fraction[2].replace(',', '.'));
    return d === 0 ? null : Number(fraction[1].replace(',', '.')) / d;
  }
  if (!/^-?(\d+([.,]\d+)?|[.,]\d+)$/.test(t)) return null;
  return Number(t.replace(',', '.'));
}

/** Compare deux textes sans tenir compte des majuscules, des accents ni des espaces en trop. */
export const normaliser = (t) => sansAccents(t).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();

/**
 * Vérifie une réponse. Renvoie 'juste', 'faux' ou 'illisible' (nombre mal écrit).
 * `reponse` suit le format des contenus : { type: 'nombre', valeur, tolerance } ou
 * { type: 'texte', attendu: [...] }.
 */
export function verifier(reponse, saisie) {
  if (reponse.type === 'nombre') {
    const n = lireNombre(saisie);
    if (n == null || !Number.isFinite(n)) return 'illisible';
    const tol = reponse.tolerance ?? 1e-9 * Math.max(1, Math.abs(reponse.valeur));
    return Math.abs(n - reponse.valeur) <= tol ? 'juste' : 'faux';
  }
  if (reponse.type === 'texte') {
    const s = normaliser(saisie);
    if (!s) return 'illisible';
    return reponse.attendu.some((a) => normaliser(a) === s) ? 'juste' : 'faux';
  }
  if (reponse.type === 'choix') return Number(saisie) === reponse.correct ? 'juste' : 'faux';
  return 'illisible';
}
