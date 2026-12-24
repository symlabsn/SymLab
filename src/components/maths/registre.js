// Visualisations de mathématiques que les pages de chapitre savent afficher. Chaque
// entrée est chargée à la demande (le code d'une visualisation n'est téléchargé que si
// le chapitre l'utilise). Les calculs sont dans src/lib/maths, séparés du rendu.
// Contrat de chaque visualisation (props, comportement) : docs/math/math-visualization-plan.md.
import { DEMOS_GEOMETRIE, WIDGETS_GEOMETRIE } from './registre-geometrie';
import { DEMOS_NOMBRES, WIDGETS_NOMBRES } from './registre-nombres';
import { WIDGETS_SVT, WIDGET_IDS_SVT } from '@/components/svt/registre-svt';
import { WIDGETS_PC, WIDGET_IDS_PC } from '@/components/pc/registre-pc';

export const WIDGETS = {
  'droite-graduee': () => import('./DroiteGraduee'),
  'tableau-numeration': () => import('./TableauNumeration'),
  ...WIDGETS_NOMBRES,
  ...WIDGETS_GEOMETRIE,
  ...WIDGETS_SVT,
  ...WIDGETS_PC,
};

/** Identifiants que les contenus peuvent utiliser : le contrat du plan des visualisations. */
export const WIDGET_IDS = [
  'droite-graduee',
  'tableau-numeration',
  'operation-posee',
  'division-posee',
  'aire-multiplication',
  'arbre-calcul',
  'proportionnalite',
  'repere-plan',
  'planche-geometrie',
  'solides',
  'sphere-reperage',
  // 5e : multiples et diviseurs, fractions, prisme droit et cylindre.
  'diviseurs',
  'fractions',
  'prisme-cylindre',
  // 4e : identités remarquables, balance, inéquations, statistique.
  'identites',
  'balance',
  'intervalles',
  'statistique',
  // 3e : droites et demi-plans, série en classes, cône et pyramide.
  'droites-plan',
  'histogramme',
  'cone-pyramide',
  // Activités et matériel de SVT (démonstrations dans src/components/svt/registre-svt.js).
  ...WIDGET_IDS_SVT,
  // Matériel de physique-chimie (démonstrations dans src/components/pc/registre-pc.js).
  ...WIDGET_IDS_PC,
];

/** Démonstration de chaque visualisation de maths (page /maths/visualisations/[id]). */
export const DEMOS = {
  'droite-graduee': {
    titre: 'Droite graduée avec zoom',
    description: 'Placer un nombre décimal, puis zoomer ×10 pour voir les dixièmes, les centièmes et les millièmes.',
    props: { min: 0, max: 5, pas: 1, valeur: 2, zoomMax: 3 },
  },
  'tableau-numeration': {
    titre: 'Tableau de numération',
    description: 'Le chiffre de chaque rang, la fraction décimale et la décomposition d’un nombre décimal.',
    props: { nombre: '305,27' },
  },
  ...DEMOS_NOMBRES,
  ...DEMOS_GEOMETRIE,
};
