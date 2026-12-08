// Manifeste du noyau partagé. Format des manifestes : docs/ARCHITECTURE.md.
const manifest = {
  id: 'shared',
  name: 'Noyau partagé',
  domain: 'Shared kernel',
  status: 'socle',
  summary: 'Outils communs sans logique métier : bus d’événements, montants en francs CFA.',
  owns: [],
  entries: ['index.js'],
  dependsOn: [],
  publishes: [],
  subscribes: [],
};

export default manifest;
