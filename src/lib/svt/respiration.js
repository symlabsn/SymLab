// Modèles des montages de SVT 5e sur la respiration : eau de chaux et bleu de bromothymol
// (BBT). Modèle qualitatif : le réactif change quand assez de dioxyde de carbone est passé.
// Durées indicatives pour un montage scolaire courant ; documentées dans
// docs/lab/equipment-catalog.md et testées dans tests/unit/svt-5e.test.js.

/** Teneurs moyennes de l'air en dioxygène et en dioxyde de carbone (% du volume). */
export const AIR = {
  inspire: { dioxygene: 21, dioxydeCarbone: 0.04 },
  expire: { dioxygene: 16, dioxydeCarbone: 4 },
};

/** Durée (min) pour troubler l'eau de chaux en soufflant doucement dans une paille. */
const MINUTES_AIR_EXPIRE = 0.5;

/**
 * Montages comparés. `minutes` : durée indicative avant le changement complet du réactif.
 * À débit d'air égal, cette durée est inversement proportionnelle à la teneur en dioxyde de
 * carbone : l'air de la salle (0,04 %) met 100 fois plus de temps que l'air expiré (4 %).
 * Les témoins n'ont pas de source de dioxyde de carbone : ils ne changent pas.
 */
export const MONTAGES_RESPIRATION = {
  'air-expire': { titre: 'Air expiré, soufflé doucement avec une paille', reactif: 'eau-de-chaux', minutes: MINUTES_AIR_EXPIRE },
  'air-ambiant': {
    titre: 'Air de la salle, envoyé avec une pompe au même débit',
    reactif: 'eau-de-chaux',
    minutes: (MINUTES_AIR_EXPIRE * AIR.expire.dioxydeCarbone) / AIR.inspire.dioxydeCarbone,
  },
  'bocal-criquets': { titre: 'Bocal fermé avec quelques criquets et un godet d’eau de chaux', reactif: 'eau-de-chaux', minutes: 60 },
  'bocal-temoin': { titre: 'Même bocal fermé sans animal (témoin)', reactif: 'eau-de-chaux', minutes: Infinity },
  'eau-poisson': { titre: 'Bocal d’eau avec un petit poisson et quelques gouttes de BBT', reactif: 'bbt', minutes: 30 },
  'eau-temoin': { titre: 'Même bocal d’eau sans poisson (témoin)', reactif: 'bbt', minutes: Infinity },
};

/** Avancement du changement du réactif, entre 0 et 1, après `t` minutes. */
export function avancement(id, t) {
  const m = MONTAGES_RESPIRATION[id];
  if (!m || !(t > 0)) return 0;
  return Math.min(1, t / m.minutes);
}

/**
 * État du réactif après `t` minutes.
 * Eau de chaux : limpide, puis légèrement troublée, puis troublée (précipité blanc de calcaire).
 * BBT : bleu-vert au départ, vert, puis jaune quand le dioxyde de carbone a acidifié l'eau.
 */
export function etatReactif(id, t) {
  const m = MONTAGES_RESPIRATION[id];
  const a = avancement(id, t);
  if (m?.reactif === 'bbt') return a >= 1 ? 'jaune' : a >= 0.5 ? 'vert' : 'bleu-vert';
  return a >= 1 ? 'troublée' : a >= 0.5 ? 'légèrement troublée' : 'limpide';
}

/** Vrai si le réactif montre la présence de dioxyde de carbone (changement complet). */
export const co2MisEnEvidence = (id, t) => avancement(id, t) >= 1;
