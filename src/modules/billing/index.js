// Abonnements. Les prix et le contenu des offres sont des décisions commerciales
// à prendre ; ce module fixe les règles de période et d'état. Le Sénégal vit à
// l'heure UTC toute l'année : les dates sont calculées en UTC.

import { NEW_YEAR_MONTH } from '../academic/niveaux.js';

export const PERIODS = {
  mois: 'Un mois',
  'annee-scolaire': 'Jusqu’à la fin de l’année scolaire (31 juillet)',
};

export const SUBSCRIPTION_STATES = ['en-attente', 'active', 'expiree', 'annulee'];

const daysInMonth = (year, month) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

/**
 * Fin (exclue) d'une période commencée à `start` : un mois plus tard (le 31 janvier
 * donne le 28 ou 29 février), ou le 1er août qui suit pour l'année scolaire.
 */
export function periodEnd(start, period) {
  const d = new Date(start);
  if (Number.isNaN(d.getTime())) throw new Error(`Date invalide : ${start}`);
  if (period === 'mois') {
    const y = d.getUTCFullYear() + (d.getUTCMonth() === 11 ? 1 : 0);
    const m = (d.getUTCMonth() + 1) % 12;
    const day = Math.min(d.getUTCDate(), daysInMonth(y, m));
    return new Date(Date.UTC(y, m, day, d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()));
  }
  if (period === 'annee-scolaire') {
    const endYear = d.getUTCFullYear() + (d.getUTCMonth() >= NEW_YEAR_MONTH ? 1 : 0);
    return new Date(Date.UTC(endYear, NEW_YEAR_MONTH, 1));
  }
  throw new Error(`Période inconnue : ${period}`);
}

/**
 * État d'un abonnement { paidAt, endsAt, cancelledAt } à la date `now`.
 * Une résiliation laisse l'accès jusqu'à la fin de la période payée.
 */
export function subscriptionState(sub, now = Date.now()) {
  if (!sub?.paidAt) return 'en-attente';
  const t = new Date(now).getTime();
  if (t >= new Date(sub.endsAt).getTime()) return sub.cancelledAt ? 'annulee' : 'expiree';
  return 'active';
}
