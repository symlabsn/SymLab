const manifest = {
  id: 'guardians',
  name: 'Tuteurs et consentement parental',
  domain: 'Guardian and Parental Consent',
  status: 'socle',
  summary: 'Lien entre un élève mineur et son parent ou tuteur, et consentements par finalité, avec leur historique.',
  owns: ['liens parent-élève', 'consentements par finalité et leur historique'],
  entries: ['index.js'],
  dependsOn: ['shared', 'users'],
  publishes: ['guardians.consent-requested', 'guardians.consent-granted', 'guardians.consent-refused', 'guardians.consent-withdrawn'],
  subscribes: [],
};

export default manifest;
