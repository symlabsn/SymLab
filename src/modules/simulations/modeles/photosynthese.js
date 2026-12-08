// Production d'aliments par les végétaux chlorophylliens (SVT 6e, L4).
// Modèle qualitatif du facteur limitant (Blackman) : la production suit le
// facteur le plus faible ; sans chlorophylle (partie blanche d'une feuille
// panachée) il n'y a pas de production. Chaque facteur est un pourcentage 0–100
// de ce dont la plante a besoin ; au-delà du seuil SATURATION, il ne limite plus.

export const FACTEURS = {
  lumiere: 'Lumière',
  co2: 'Dioxyde de carbone (CO₂)',
  eau: 'Eau',
  chlorophylle: 'Chlorophylle',
};

export const SATURATION = 70;

const borne = (x) => Math.min(100, Math.max(0, Number(x) || 0));

/**
 * Taux de photosynthèse (0–1) et facteur limitant pour des conditions données.
 * `facteurLimitant` vaut null quand tous les facteurs sont suffisants.
 */
export function tauxPhotosynthese({ lumiere, co2, eau, chlorophylle = true }) {
  if (!chlorophylle) return { taux: 0, facteurLimitant: 'chlorophylle' };
  const f = {
    lumiere: Math.min(1, borne(lumiere) / SATURATION),
    co2: Math.min(1, borne(co2) / SATURATION),
    eau: Math.min(1, borne(eau) / SATURATION),
  };
  const [cle, min] = Object.entries(f).reduce((a, b) => (b[1] < a[1] ? b : a));
  return { taux: min, facteurLimitant: min < 1 ? cle : null };
}

/** Bulles de dioxygène par minute (expérience de l'élodée), au maximum 40. */
export const bullesParMinute = (taux) => Math.round(40 * Math.min(1, Math.max(0, taux)));

/**
 * Amidon accumulé dans la feuille (0–100) après `dt` secondes : il se forme à la
 * lumière et la plante le consomme (respiration, transport) en permanence.
 */
export function evoluerAmidon(amidon, taux, dt, { production = 8, consommation = 1.5 } = {}) {
  const a = amidon + (production * taux - consommation) * dt;
  return Math.min(100, Math.max(0, a));
}

/** Test à l'eau iodée : bleu-noir si la feuille contient assez d'amidon. */
export function testEauIodee(amidon) {
  if (amidon >= 40) return { couleur: 'bleu-noir', conclusion: 'La feuille contient de l’amidon.' };
  if (amidon >= 15) return { couleur: 'bleu léger', conclusion: 'Un peu d’amidon : la production a commencé.' };
  return { couleur: 'jaune-orangé', conclusion: 'Pas d’amidon détectable.' };
}
