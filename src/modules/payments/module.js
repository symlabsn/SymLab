const manifest = {
  id: 'payments',
  name: 'Passerelle de paiement',
  domain: 'Payment Gateway',
  status: 'socle',
  summary: 'Paiements (mobile money, carte) indépendants du prestataire : cycle de vie, notifications sans risque de double crédit, remboursements.',
  owns: ['paiements et leur état', 'notifications reçues des prestataires', 'remboursements', 'anomalies à vérifier'],
  entries: ['index.js'],
  dependsOn: ['shared'],
  publishes: [
    'payments.payment-succeeded',
    'payments.payment-failed',
    'payments.payment-expired',
    'payments.payment-refunded',
    'payments.anomaly-detected',
  ],
  subscribes: [],
};

export default manifest;
