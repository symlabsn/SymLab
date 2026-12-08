const manifest = {
  id: 'lab',
  name: 'Moteur de laboratoire scientifique',
  domain: 'Scientific Laboratory Engine',
  status: 'actif',
  summary: 'La démarche d’investigation : catalogue des investigations, modèles scientifiques des paillasses, statistiques de mesure.',
  owns: ['définitions des investigations (étapes, colonnes, prédictions, analyses)', 'modèles scientifiques des paillasses', 'statistiques et format des mesures'],
  entries: ['index.js'],
  // academic : chaque investigation cite les chapitres du programme qu'elle sert (champ refs).
  dependsOn: ['academic', 'content'],
  publishes: [],
  subscribes: [],
};

export default manifest;
