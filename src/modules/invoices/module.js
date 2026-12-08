const manifest = {
  id: 'invoices',
  name: 'Factures',
  domain: 'Invoice Management',
  status: 'socle',
  summary: 'Une facture pour chaque paiement reçu, un avoir pour chaque remboursement, avec une numérotation continue.',
  owns: ['factures et avoirs', 'numérotation continue', 'mentions légales'],
  entries: ['index.js'],
  dependsOn: ['shared', 'billing'],
  publishes: ['invoices.invoice-issued', 'invoices.credit-note-issued'],
  subscribes: ['billing.subscription-activated', 'billing.subscription-renewed', 'payments.payment-refunded'],
};

export default manifest;
