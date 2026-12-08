const manifest = {
  id: 'academic',
  name: 'Gestion académique',
  domain: 'Academic Management',
  status: 'actif',
  summary: 'Niveaux et séries couverts, années scolaires, référentiel des programmes officiels du Sénégal.',
  owns: ['niveaux et séries couverts', 'années scolaires', 'référentiel des programmes (chapitres, horaires, sources)'],
  // niveaux.js est une entrée légère : le cahier de labo s'en sert sans charger tout le référentiel.
  entries: ['index.js', 'niveaux.js'],
  dependsOn: [],
  publishes: ['academic.school-year-started', 'academic.programme-updated'],
  subscribes: [],
};

export default manifest;
