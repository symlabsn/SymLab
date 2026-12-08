const manifest = {
  id: 'users',
  name: 'Utilisateurs et profils',
  domain: 'Users and Profiles',
  status: 'socle',
  summary: 'Profils des élèves, parents et enseignants, réduits au nécessaire ; passage de classe à chaque rentrée.',
  owns: ['profils (prénom, classe, série, établissement)', 'préférences (langue, accessibilité)'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'identity'],
  publishes: ['users.profile-updated', 'users.class-changed'],
  subscribes: ['academic.school-year-started', 'identity.account-created'],
};

export default manifest;
