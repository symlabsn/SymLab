const manifest = {
  id: 'experiments',
  name: 'Séances d’expérience',
  domain: 'Experiment Sessions',
  status: 'actif',
  summary: 'Le travail de l’élève : hypothèses, mesures, conclusions et comptes rendus, rangés par année scolaire dans son cahier de labo.',
  owns: ['cahier de labo (séances, mesures, conclusions)', 'comptes rendus et auto-évaluation des compétences', 'archives par année scolaire'],
  entries: ['index.js'],
  // sync : le cahier, aujourd'hui sur l'appareil, sera synchronisé par la file de changements.
  dependsOn: ['academic', 'lab', 'sync'],
  publishes: ['experiments.session-completed', 'experiments.report-shared'],
  subscribes: ['academic.school-year-started', 'content.corrected'],
};

export default manifest;
