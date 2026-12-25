const manifest = {
  id: 'assessments',
  name: 'Évaluations et examens',
  domain: 'Assessments and Evaluations',
  status: 'actif',
  summary: 'Format du BFEM et du BAC S1-S2, banque d’exercices rattachés au programme, tentatives et corrections.',
  owns: ['format des examens (épreuves, coefficients, barèmes)', 'banque d’exercices et épreuves blanches', 'tentatives des élèves et notes'],
  entries: ['index.js', 'correction.js'],
  dependsOn: ['shared', 'academic', 'content'],
  publishes: ['assessments.attempt-submitted', 'assessments.attempt-graded'],
  subscribes: ['content.retracted', 'academic.programme-updated'],
};

export default manifest;
