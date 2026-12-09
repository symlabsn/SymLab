// Visualisations de géométrie (collège) : planche de géométrie, solides, repérage sur la sphère.
// Contrat : docs/math/math-visualization-plan.md (section « Géométrie »).
export const WIDGETS_GEOMETRIE = {
  'planche-geometrie': () => import('./PlancheGeometrie'),
  solides: () => import('./Solides'),
  'sphere-reperage': () => import('./SphereReperage'),
};

export const DEMOS_GEOMETRIE = {
  'planche-geometrie': {
    titre: 'Planche de géométrie',
    description: 'Une planche quadrillée en centimètres avec des points à déplacer : droites, cercle, perpendiculaires et parallèles, symétrie, angles, triangles, quadrilatères, aires.',
    props: { scene: 'triangle' },
  },
  solides: {
    titre: 'Cube et pavé droit',
    description: 'Un solide en perspective à faire tourner, avec ses faces, arêtes et sommets, et son patron que l’on déplie.',
    props: { solide: 'pave', dimensions: { longueur: 4, largeur: 3, hauteur: 2 }, patron: true, volume: true },
  },
  'sphere-reperage': {
    titre: 'Repérage sur la sphère',
    description: 'Un globe quadrillé par les parallèles et les méridiens, et le planisphère : lire et placer un point par sa latitude et sa longitude.',
    props: { points: [{ nom: 'P', lat: 15, lon: -17 }], vue: 'globe' },
  },
};
