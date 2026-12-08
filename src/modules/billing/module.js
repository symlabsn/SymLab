const manifest = {
  id: 'billing',
  name: 'Abonnements et facturation',
  domain: 'Subscription and Billing',
  status: 'socle',
  summary: 'Offres et abonnements des familles, calés sur l’année scolaire ; un abonnement ne s’active qu’à la réception du paiement.',
  owns: ['offres et prix', 'abonnements et leurs périodes', 'droits ouverts par un abonnement'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'payments'],
  publishes: ['billing.subscription-activated', 'billing.subscription-renewed', 'billing.subscription-expired', 'billing.subscription-cancelled'],
  subscribes: ['payments.payment-succeeded', 'payments.payment-failed', 'payments.payment-expired', 'payments.payment-refunded'],
};

export default manifest;
