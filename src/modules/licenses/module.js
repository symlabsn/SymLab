const manifest = {
  id: 'licenses',
  name: 'Licences',
  domain: 'License Management',
  status: 'socle',
  summary: 'Licences d’établissement : un nombre de places pour une année scolaire, attribuées aux élèves.',
  owns: ['licences d’établissement (places, année scolaire)', 'attribution des places aux élèves', 'codes d’activation'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'billing', 'institutions'],
  publishes: ['licenses.seat-assigned', 'licenses.seat-released', 'licenses.license-expired'],
  subscribes: ['billing.subscription-activated', 'academic.school-year-started'],
};

export default manifest;
