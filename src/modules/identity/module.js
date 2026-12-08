const manifest = {
  id: 'identity',
  name: 'Identité et accès',
  domain: 'Identity and Access Management',
  status: 'socle',
  summary: 'Comptes, connexion et rôles. Le labo et les cours restent utilisables sans compte, sur l’appareil.',
  owns: ['comptes et moyens de connexion', 'sessions', 'rôles et permissions'],
  entries: ['index.js'],
  dependsOn: ['shared'],
  publishes: ['identity.account-created', 'identity.role-granted', 'identity.role-revoked'],
  // Retrait du consentement « compte » : le compte est fermé et ses données effacées.
  subscribes: ['guardians.consent-withdrawn'],
};

export default manifest;
