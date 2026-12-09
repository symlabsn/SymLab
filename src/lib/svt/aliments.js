// Aliments (SVT 5e) : tests de mise en évidence des constituants et valeur énergétique d'un
// repas. Résultats classiques des manuels ; documentés dans docs/lab/equipment-catalog.md
// et testés dans tests/unit/svt-5e.test.js.

/** Réactifs : ce qu'ils mettent en évidence et ce qu'on observe. */
export const REACTIFS = {
  'eau-iodee': { nom: 'Eau iodée', cherche: 'amidon', positif: 'coloration bleu-noir', negatif: 'reste brun-jaune' },
  fehling: { nom: 'Liqueur de Fehling, chauffée', cherche: 'sucres comme le glucose ou le lactose', positif: 'précipité rouge brique', negatif: 'reste bleue' },
  papier: { nom: 'Frottement sur du papier, puis séchage', cherche: 'lipides (graisses)', positif: 'tache translucide qui ne disparaît pas en séchant', negatif: 'pas de tache translucide après séchage' },
  biuret: { nom: 'Réactif du biuret', cherche: 'protides (protéines)', positif: 'coloration violette', negatif: 'reste bleu' },
  'nitrate-argent': { nom: 'Nitrate d’argent', cherche: 'chlorures (sels minéraux)', positif: 'précipité blanc qui noircit à la lumière', negatif: 'reste limpide' },
};

/**
 * Échantillons et constituants détectables par ces réactifs. Le sucre de table (saccharose)
 * n'est pas proposé : il ne réagit pas avec la liqueur de Fehling, ce qui embrouillerait.
 */
export const ALIMENTS = {
  eau: { nom: 'Eau distillée (témoin)', constituants: [] },
  lait: { nom: 'Lait entier', constituants: ['sucres', 'lipides', 'protides', 'chlorures'] },
  huile: { nom: 'Huile d’arachide', constituants: ['lipides'] },
  glucose: { nom: 'Glucose en poudre dissous dans l’eau', constituants: ['sucres'] },
  amidon: { nom: 'Amidon (fécule) délayé dans l’eau', constituants: ['amidon'] },
  sel: { nom: 'Sel de cuisine dissous dans l’eau', constituants: ['chlorures'] },
};

const CIBLE = { 'eau-iodee': 'amidon', fehling: 'sucres', papier: 'lipides', biuret: 'protides', 'nitrate-argent': 'chlorures' };

/** Vrai si le réactif donne un résultat positif avec l'aliment. */
export function testPositif(aliment, reactif) {
  const a = ALIMENTS[aliment];
  return Boolean(a && CIBLE[reactif] && a.constituants.includes(CIBLE[reactif]));
}

/** Observation décrite pour un test. */
export function observationTest(aliment, reactif) {
  const r = REACTIFS[reactif];
  if (!r || !ALIMENTS[aliment]) return null;
  return testPositif(aliment, reactif) ? r.positif : r.negatif;
}

/** Énergie libérée par gramme de constituant, valeurs arrondies utilisées au collège (kJ/g). */
export const ENERGIE_KJ_PAR_G = { glucides: 17, lipides: 38, protides: 17 };

/** Valeur énergétique (kJ) d'une portion qui contient ces masses (g) de glucides, lipides, protides. */
export function valeurEnergetique({ glucides = 0, lipides = 0, protides = 0 } = {}) {
  const e = ENERGIE_KJ_PAR_G.glucides * glucides + ENERGIE_KJ_PAR_G.lipides * lipides + ENERGIE_KJ_PAR_G.protides * protides;
  return Math.round(e * 10) / 10;
}

/** Conversion en kilocalories (1 kcal = 4,18 kJ), à l'unité. */
export const enKilocalories = (kj) => Math.round(kj / 4.18);

/** Valeur énergétique de plusieurs portions et détail par portion. */
export function valeurRepas(portions) {
  const detail = portions.map((p) => ({ ...p, energie: valeurEnergetique(p) }));
  return { detail, total: Math.round(detail.reduce((s, p) => s + p.energie, 0) * 10) / 10 };
}
