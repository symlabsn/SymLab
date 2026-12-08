const manifest = {
  id: 'notifications',
  name: 'Notifications',
  domain: 'Notification Service',
  status: 'socle',
  summary: 'Messages dans l’application, par SMS, WhatsApp, e-mail ou notification du téléphone, selon les préférences et jamais la nuit.',
  owns: ['messages envoyés et leur état', 'préférences de réception', 'modèles de messages'],
  entries: ['index.js'],
  dependsOn: ['shared', 'users'],
  publishes: ['notifications.delivery-failed'],
  subscribes: [
    'guardians.consent-requested',
    'classrooms.assignment-given',
    'content.corrected',
    'billing.subscription-expired',
    'payments.payment-failed',
    'invoices.invoice-issued',
    'invoices.credit-note-issued',
    'security.incident-opened',
  ],
};

export default manifest;
