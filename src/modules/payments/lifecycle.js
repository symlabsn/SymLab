// Cycle de vie d'un paiement, indépendant du prestataire (mobile money, carte…).
//
// Le prestataire prévient SymLab par des notifications (webhooks). Elles peuvent
// arriver en double, en retard ou dans le désordre : `applyNotification` les rend
// sans danger. Règles :
// - une notification déjà traitée (même identifiant) ne change rien (doublon) ;
// - un succès crédite une seule fois, même renvoyé sous un autre identifiant ;
// - un échec ou une expiration qui arrive après un succès ne l'annule pas ;
// - un succès qui arrive après un échec ou une expiration est accepté (l'argent est
//   bien arrivé) et marqué `lateSuccess` pour le rapprochement ;
// - un remboursement reçu avant le succès n'est pas enregistré : le service répond
//   « à rejouer » et le prestataire le renverra ;
// - un montant inattendu n'est jamais crédité : il devient une anomalie à vérifier.
// Toutes ces fonctions sont pures : elles renvoient un nouvel objet.

import { isAmountXOF } from '../shared/index.js';

export const PAYMENT_STATES = ['en-attente', 'reussi', 'echoue', 'expire', 'rembourse-partiellement', 'rembourse'];

const PAID = ['reussi', 'rembourse-partiellement', 'rembourse'];

/**
 * Nouveau paiement en attente. `reference` est la clé d'idempotence côté SymLab
 * (une commande = un paiement) : la base doit la rendre unique, pour qu'un double
 * clic ne crée pas deux paiements.
 */
export function createPayment({ id, reference, amount, currency = 'XOF' }) {
  if (!id || !reference) throw new Error('Un paiement a un identifiant et une référence de commande.');
  if (currency !== 'XOF') throw new Error(`Devise non prise en charge : ${currency}`);
  if (!isAmountXOF(amount) || amount === 0) throw new Error(`Montant invalide : ${amount}`);
  return { id, reference, amount, currency, state: 'en-attente', paid: 0, refunded: 0, processed: [], anomalies: [] };
}

/** Vrai si l'argent a été reçu (même s'il a été remboursé ensuite, en tout ou en partie). */
export const isPaid = (payment) => PAID.includes(payment.state);

/** Montant gardé par SymLab : reçu moins remboursé. */
export const netAmount = (payment) => payment.paid - payment.refunded;

const record = (payment, n) => ({ ...payment, processed: [...payment.processed, n.id] });

function unchanged(payment, n, reason) {
  return { payment: record(payment, n), changed: false, reason, events: [] };
}

function anomaly(payment, n, reason) {
  const next = { ...record(payment, n), anomalies: [...payment.anomalies, { id: n.id, type: n.type, amount: n.amount, reason }] };
  return { payment: next, changed: false, reason, events: ['payments.anomaly-detected'] };
}

function changed(payment, n, patch, event) {
  return { payment: { ...record(payment, n), ...patch }, changed: true, reason: null, events: [event] };
}

/**
 * Applique une notification { id, type, amount, at } du prestataire, avec
 * type = 'succeeded' | 'failed' | 'expired' | 'refunded'.
 * Renvoie { payment, changed, reason, events } : `events` sont les événements à publier.
 */
export function applyNotification(payment, n) {
  if (!n?.id) throw new Error('Une notification de paiement a un identifiant.');
  if (payment.processed.includes(n.id)) return { payment, changed: false, reason: 'doublon', events: [] };

  switch (n.type) {
    case 'succeeded': {
      if (n.amount !== payment.amount) return anomaly(payment, n, 'montant-incorrect');
      if (isPaid(payment)) return unchanged(payment, n, 'deja-reussi');
      const late = payment.state !== 'en-attente';
      return changed(payment, n, { state: 'reussi', paid: n.amount, paidAt: n.at, ...(late ? { lateSuccess: true } : {}) }, 'payments.payment-succeeded');
    }
    case 'failed':
    case 'expired': {
      if (payment.state !== 'en-attente') return unchanged(payment, n, 'tardive');
      return n.type === 'failed'
        ? changed(payment, n, { state: 'echoue' }, 'payments.payment-failed')
        : changed(payment, n, { state: 'expire' }, 'payments.payment-expired');
    }
    case 'refunded': {
      if (!isPaid(payment)) return { payment, changed: false, reason: 'a-rejouer', events: [] };
      if (!isAmountXOF(n.amount) || n.amount === 0 || payment.refunded + n.amount > payment.paid) {
        return anomaly(payment, n, 'remboursement-excessif');
      }
      const refunded = payment.refunded + n.amount;
      return changed(payment, n, { refunded, state: refunded === payment.paid ? 'rembourse' : 'rembourse-partiellement' }, 'payments.payment-refunded');
    }
    default:
      return anomaly(payment, n, 'type-inconnu');
  }
}
