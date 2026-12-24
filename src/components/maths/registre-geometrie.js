// Visualisations de géométrie (collège) : planche de géométrie, solides, repérage sur la
// sphère ; en 5e, prisme droit et cylindre.
// Contrat : docs/math/math-visualization-plan.md (section « Géométrie »).
export const WIDGETS_GEOMETRIE = {
  'planche-geometrie': () => import('./PlancheGeometrie'),
  solides: () => import('./Solides'),
  'sphere-reperage': () => import('./SphereReperage'),
  'prisme-cylindre': () => import('./PrismeCylindre'),
  'cone-pyramide': () => import('./ConePyramide'),
};

export const DEMOS_GEOMETRIE = {
  'planche-geometrie': {
    titre: 'Planche de géométrie',
    description: 'Une planche quadrillée en centimètres avec des points à déplacer : droites, cercle, perpendiculaires et parallèles, symétries, angles, triangles, quadrilatères et parallélogrammes, aires.',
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
  'prisme-cylindre': {
    titre: 'Prisme droit et cylindre',
    description: 'Un prisme droit à base triangulaire ou un cylindre en perspective, son patron, et les calculs de l’aire latérale et du volume avec les valeurs choisies.',
    props: { solide: 'cylindre', dimensions: { r: 2, h: 5 } },
  },
  'cone-pyramide': {
    titre: 'Cône et pyramide',
    description: 'Un cône ou une pyramide régulière en perspective, son patron et sa section par un plan parallèle à la base, avec les aires et les volumes.',
    props: { vue: 'section', solide: 'carree', base: 6, h: 8 },
  },
};
