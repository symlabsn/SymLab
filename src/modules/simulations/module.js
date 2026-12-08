const manifest = {
  id: 'simulations',
  name: 'Simulations',
  domain: 'Simulation Management',
  status: 'prevu',
  summary: 'Catalogue des simulations (src/app/simulations, src/components), à rattacher aux programmes et au circuit éditorial.',
  owns: ['fiches des simulations (niveau, matière, chapitres, version)', 'paramètres réglables et valeurs par défaut'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'content'],
  publishes: [],
  subscribes: ['content.retracted'],
};

export default manifest;
