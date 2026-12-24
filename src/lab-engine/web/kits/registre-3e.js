// Kits des ateliers de 3e, chargés à la demande.
export const CHARGEURS_3E = {
  'racine-carree': () => import('./racine'),
  'route-solutions': () => import('./signes'),
  'commandes-marche': () => import('./systeme'),
  'jardin-contraintes': () => import('./demiplans'),
  'mangues-calibre': () => import('./calibre'),
  'chateau-eau': () => import('./chateau'),
  'thales-terrain': () => import('./thales'),
  'angle-inscrit': () => import('./inscrits'),
  'trigonometrie-terrain': () => import('./trigo'),
  'cone-pyramide': () => import('./bougies'),
  'vecteurs-deplacements': () => import('./drone'),
  'reperage-plan': () => import('./fouilles'),
  'transformations-plan': () => import('./pagne'),
  'lentilles-minces': () => import('./lentilles'),
  'dispersion-lumiere': () => import('./dispersion'),
  'forces-equilibre': () => import('./forces'),
};
