// Noyau partagé : ce dont plusieurs modules ont besoin, sans logique métier.
export { EVENT_NAME, createEventBus } from './events.js';
export { formatXOF, isAmountXOF } from './money.js';

/**
 * État d'un module :
 * - actif : son code sert déjà le site ;
 * - socle : règles métier codées et testées, pas encore branchées sur un service ;
 * - prevu : contrat défini (responsabilités, données, événements), code à venir.
 */
export const MODULE_STATUSES = ['actif', 'socle', 'prevu'];
