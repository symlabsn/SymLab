const manifest = {
  id: 'security',
  name: 'Sécurité et audit',
  domain: 'Security and Audit',
  status: 'socle',
  summary: 'Journal d’audit des actions sensibles, politiques de sécurité, demandes d’accès et d’effacement des données.',
  owns: ['journal d’audit (qui a fait quoi, quand)', 'politiques de sécurité (en-têtes, limites de débit)', 'demandes d’accès et d’effacement des données personnelles'],
  entries: ['index.js'],
  dependsOn: ['shared'],
  publishes: ['security.incident-opened'],
  subscribes: [
    'identity.role-granted',
    'identity.role-revoked',
    'guardians.consent-granted',
    'guardians.consent-refused',
    'guardians.consent-withdrawn',
    'content.published',
    'content.retracted',
    'assessments.attempt-graded',
    'payments.payment-refunded',
    'payments.anomaly-detected',
  ],
};

export default manifest;
