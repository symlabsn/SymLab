const manifest = {
  id: 'sync',
  name: 'Synchronisation hors connexion',
  domain: 'Offline Synchronization',
  status: 'actif',
  summary: 'Le site fonctionne sans réseau après une première visite ; les changements faits hors connexion attendent dans une file pour être envoyés.',
  owns: ['préparation du hors-connexion (service worker public/sw.js)', 'file des changements à envoyer', 'règles de fusion en cas de conflit'],
  entries: ['index.js'],
  dependsOn: ['shared'],
  publishes: ['sync.completed', 'sync.conflict-detected'],
  subscribes: [],
};

export default manifest;
