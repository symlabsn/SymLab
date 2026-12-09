// Visualisations de mathématiques que les pages de chapitre savent afficher. Chaque
// entrée est chargée à la demande (le code d'une visualisation n'est téléchargé que si
// le chapitre l'utilise). Les calculs sont dans src/lib/maths, séparés du rendu.
export const WIDGETS = {
  'droite-graduee': () => import('./DroiteGraduee'),
  'tableau-numeration': () => import('./TableauNumeration'),
};

export const WIDGET_IDS = Object.keys(WIDGETS);
