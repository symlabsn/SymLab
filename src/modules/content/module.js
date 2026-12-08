const manifest = {
  id: 'content',
  name: 'Gestion des contenus',
  domain: 'Content Management',
  status: 'actif',
  summary: 'Circuit éditorial commun à tous les contenus : versions, statut publié ou retiré, historique des corrections, crédits.',
  owns: ['versions et historique des corrections', 'statut de publication et retrait immédiat', 'crédits et licences des ressources'],
  entries: ['index.js'],
  dependsOn: [],
  publishes: ['content.published', 'content.retracted', 'content.corrected'],
  subscribes: [],
};

export default manifest;
