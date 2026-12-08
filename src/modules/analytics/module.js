const manifest = {
  id: 'analytics',
  name: 'Statistiques et rapports',
  domain: 'Analytics and Reporting',
  status: 'socle',
  summary: 'Progression par chapitre pour l’élève, tableaux de bord de classe et d’établissement, rapports agrégés sans ré-identification possible.',
  owns: ['indicateurs de progression (élève, classe, établissement)', 'rapports agrégés et anonymisés', 'mesure d’audience du site'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'classrooms', 'institutions'],
  publishes: [],
  subscribes: [
    'experiments.session-completed',
    'assessments.attempt-graded',
    'courses.chapter-completed',
    'classrooms.student-enrolled',
  ],
};

export default manifest;
