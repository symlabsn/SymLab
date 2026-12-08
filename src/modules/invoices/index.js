// Factures et avoirs. Montants en francs CFA entiers. Le régime de TVA des services
// éducatifs en ligne et les mentions légales (NINEA, RCCM) sont à confirmer avec
// l'expert-comptable : le taux est donc un paramètre, jamais une constante cachée.

import { isAmountXOF } from '../shared/index.js';

export const DOCUMENT_PREFIXES = { facture: 'FA', avoir: 'AV' };

/** Numéro continu par année : « FA-2026-000042 » (facture), « AV-2026-000003 » (avoir). */
export function invoiceNumber(kind, year, seq) {
  const prefix = DOCUMENT_PREFIXES[kind];
  if (!prefix) throw new Error(`Type de document inconnu : ${kind}`);
  if (!Number.isInteger(year) || !Number.isInteger(seq) || seq < 1 || seq > 999999) {
    throw new Error(`Numérotation invalide : ${year} / ${seq}`);
  }
  return `${prefix}-${year}-${String(seq).padStart(6, '0')}`;
}

/**
 * Totaux d'une facture : lignes { label, quantity, unitPrice } hors taxe, TVA
 * arrondie au franc sur le total (pas ligne par ligne).
 */
export function invoiceTotals(lines, vatRate) {
  if (!(vatRate >= 0 && vatRate < 1)) throw new Error(`Taux de TVA invalide : ${vatRate}`);
  let ht = 0;
  for (const { quantity, unitPrice } of lines) {
    if (!Number.isInteger(quantity) || quantity < 1 || !isAmountXOF(unitPrice)) {
      throw new Error('Chaque ligne a une quantité entière et un prix en francs CFA entiers.');
    }
    ht += quantity * unitPrice;
  }
  const vat = Math.round(ht * vatRate);
  return { ht, vat, ttc: ht + vat };
}
