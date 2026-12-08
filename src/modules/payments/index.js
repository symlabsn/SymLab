// Passerelle de paiement. Le prestataire (mobile money, carte) n'est pas encore
// choisi : chaque prestataire sera un adaptateur qui respecte PROVIDER_CONTRACT et
// traduit ses notifications au format de `applyNotification`.
export * from './lifecycle.js';

/** Ce que tout adaptateur de prestataire devra fournir. */
export const PROVIDER_CONTRACT = {
  createCheckout: 'Démarrer le paiement (page de paiement, ou demande de validation sur le téléphone) et renvoyer son identifiant chez le prestataire',
  verifyNotification: 'Vérifier la signature d’une notification reçue, puis la traduire en { id, type, amount, at }',
  fetchStatus: 'Demander l’état d’un paiement au prestataire (rapprochement, notification perdue)',
  refund: 'Demander un remboursement total ou partiel',
};
