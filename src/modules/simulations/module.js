const manifest = {
  id: 'simulations',
  name: 'Simulations',
  domain: 'Simulation Management',
  status: 'actif',
  summary: 'Catalogue des simulations rattachées aux chapitres du programme (6e d’abord), modèles scientifiques des labos 3D et missions.',
  owns: ['fiches des simulations (niveau, matière, chapitres, version)', 'paramètres réglables et valeurs par défaut'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'content'],
  publishes: [],
  subscribes: ['content.retracted'],
};

export default manifest;
