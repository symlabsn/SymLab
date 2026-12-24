// Kits des ateliers de 4e, chargés à la demande.
export const CHARGEURS_4E = {
  'echelle-rationnels': () => import('./rationnels'),
  'carreaux-algebriques': () => import('./tuiles'),
  'balance-equations': () => import('./balance'),
  'inequations-chargement': () => import('./inequations'),
  'application-lineaire': () => import('./lineaire'),
  'enquete-statistique': () => import('./enquete'),
  'distances-terrain': () => import('./distance'),
  'droites-milieux': () => import('./milieux'),
  'droites-remarquables': () => import('./remarquables'),
  'triangle-rectangle': () => import('./rectangle'),
  'translations-vecteurs': () => import('./translation'),
  'projection-orthogonale': () => import('./projection'),
  'rotations-polygones': () => import('./rotation'),
  'geometrie-espace': () => import('./espace'),
  'changements-etat': () => import('./etats'),
  'metrologie': () => import('./metrologie'),
};
