// Montants en francs CFA (XOF) : des entiers, le franc CFA n'ayant pas de centimes
// en usage. Les calculs se font toujours en entiers, jamais en nombres à virgule.

/** Vrai pour un montant payable : entier positif ou nul. */
export const isAmountXOF = (x) => Number.isSafeInteger(x) && x >= 0;

const FORMAT = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });

/** « 1 500 FCFA » (montant négatif accepté pour un avoir). */
export function formatXOF(amount) {
  if (!Number.isSafeInteger(amount)) throw new Error(`Montant en francs CFA invalide : ${amount}`);
  return `${FORMAT.format(amount)} FCFA`;
}
