const manifest = {
  id: 'courses',
  name: 'Cours',
  domain: 'Course Management',
  status: 'socle',
  summary: 'Catalogue des cours, rattachés aux programmes officiels, et progression de l’élève dans les chapitres.',
  owns: ['rattachement des cours aux programmes', 'progression dans les chapitres'],
  entries: ['index.js'],
  dependsOn: ['shared', 'academic', 'content'],
  publishes: ['courses.chapter-completed'],
  subscribes: ['content.retracted', 'content.corrected', 'academic.programme-updated'],
};

export default manifest;
