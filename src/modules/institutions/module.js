const manifest = {
  id: 'institutions',
  name: 'Établissements',
  domain: 'Institution Management',
  status: 'prevu',
  summary: 'Collèges et lycées, leur rattachement (inspection d’académie, IEF), leurs personnels et les classes qu’ils offrent.',
  owns: ['établissements et leur rattachement administratif', 'personnels et leurs rôles dans l’établissement'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic'],
  publishes: ['institutions.institution-registered', 'institutions.staff-added'],
  subscribes: [],
};

export default manifest;
