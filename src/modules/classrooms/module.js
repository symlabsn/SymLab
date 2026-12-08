const manifest = {
  id: 'classrooms',
  name: 'Classes',
  domain: 'Classroom Management',
  status: 'prevu',
  summary: 'Les classes d’une année scolaire, leurs élèves et enseignants, et les travaux donnés (investigations, exercices, épreuves blanches).',
  owns: ['classes d’une année scolaire', 'inscriptions des élèves', 'enseignants par matière', 'travaux donnés et dates limites'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'institutions', 'users'],
  publishes: ['classrooms.student-enrolled', 'classrooms.assignment-given'],
  // Retrait du consentement « partage-enseignant » : les résultats de l'élève ne sont plus montrés.
  subscribes: ['academic.school-year-started', 'guardians.consent-withdrawn'],
};

export default manifest;
