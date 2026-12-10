// Physique-chimie 4e : poids et masse. P = m × g, avec g l'intensité de la pesanteur
// (N/kg). Valeurs usuelles arrondies : 9,8 N/kg sur Terre (9,78 à Dakar), 1,6 sur la Lune,
// 3,7 sur Mars. Fiche du matériel : docs/lab/equipment-catalog.md.
import { arrondi } from '@/lib/maths/nombres';

export const ASTRES = {
  terre: { nom: 'Terre', g: 9.8 },
  lune: { nom: 'Lune', g: 1.6 },
  mars: { nom: 'Mars', g: 3.7 },
};

/** Masses marquées disponibles, en grammes. */
export const MASSES_MARQUEES = [50, 100, 200, 500];

/** Poids (N) d'une masse en kilogrammes. */
export const poids = (mKg, g) => mKg * g;

/** Masse (kg) à partir du poids. */
export const masseDepuisPoids = (P, g) => P / g;

/**
 * Lecture d'un dynamomètre de calibre `calibre` (N) gradué tous les `pas` N : au-delà du
 * calibre, le ressort risque d'être abîmé et la mesure est impossible.
 */
export function lireDynamometre(P, { calibre = 10, pas = 0.1 } = {}) {
  if (P > calibre + 1e-9) return { depasse: true, valeur: calibre };
  return { depasse: false, valeur: arrondi(Math.round(P / pas) * pas, 6) };
}

/** Ligne du tableau de mesures : m (kg), P lu (N) et quotient P/m (N/kg). */
export function mesure(mGrammes, astre = 'terre', options) {
  const m = mGrammes / 1000;
  const lu = lireDynamometre(poids(m, ASTRES[astre].g), options);
  return { m, P: lu.valeur, depasse: lu.depasse, quotient: m > 0 && !lu.depasse ? arrondi(lu.valeur / m, 1) : null };
}
