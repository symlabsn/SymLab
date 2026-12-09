// Visualisations « nombres et calculs » (collège) : opérations posées, division, aire
// d'un produit, arbre de calcul, proportionnalité, repère du plan ; en 5e, multiples et
// diviseurs, fractions.
// Contrat : docs/math/math-visualization-plan.md (section « Nombres et calculs »).
export const WIDGETS_NOMBRES = {
  'operation-posee': () => import('./OperationPosee'),
  'division-posee': () => import('./DivisionPosee'),
  'aire-multiplication': () => import('./AireMultiplication'),
  'arbre-calcul': () => import('./ArbreCalcul'),
  proportionnalite: () => import('./Proportionnalite'),
  'repere-plan': () => import('./ReperePlan'),
  diviseurs: () => import('./Diviseurs'),
  fractions: () => import('./Fractions'),
};

export const DEMOS_NOMBRES = {
  'operation-posee': {
    titre: 'Opération posée',
    description: 'Addition, soustraction ou multiplication de nombres décimaux, posée en colonnes et calculée pas à pas, avec les retenues.',
    props: { operation: 'addition', a: '125,7', b: '38,45' },
  },
  'division-posee': {
    titre: 'Division posée',
    description: 'Division à la française (potence) : quotient entier et reste, ou quotient décimal au dixième, au centième ou au millième.',
    props: { dividende: '127', diviseur: '4', decimales: 0 },
  },
  'aire-multiplication': {
    titre: 'Aire et multiplication des décimaux',
    description: 'Un rectangle de côtés décimaux sur un quadrillage en dixièmes : on compte les unités, les bandes et les petits carrés pour trouver le produit.',
    props: { a: '2,3', b: '1,4' },
  },
  'arbre-calcul': {
    titre: 'Arbre de calcul et priorités',
    description: 'Un calcul avec parenthèses, effectué pas à pas dans l’ordre des priorités, avec son arbre.',
    props: { expression: '3 + 4 × (5 − 2)' },
  },
  proportionnalite: {
    titre: 'Tableau de proportionnalité',
    description: 'Les quotients de chaque colonne, le coefficient de proportionnalité et les points alignés avec l’origine.',
    props: { grandeurs: { x: 'Nombre de cahiers', y: 'Prix (F CFA)' }, valeurs: [[1, 150], [2, 300], [5, 750], [8, 1200]] },
  },
  'repere-plan': {
    titre: 'Repère du plan',
    description: 'Placer des points et lire leurs coordonnées : abscisse sur l’axe horizontal, ordonnée sur l’axe vertical.',
    props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, points: [{ nom: 'A', x: 2, y: 3 }, { nom: 'B', x: -3, y: 1 }] },
  },
  diviseurs: {
    titre: 'Multiples et diviseurs',
    description: 'Les diviseurs d’un nombre rangés par paires (des jetons en rectangle), les nombres premiers et les critères de divisibilité expliqués.',
    props: { mode: 'diviseurs', nombre: 36 },
  },
  fractions: {
    titre: 'Fractions : simplifier, comparer, calculer',
    description: 'Des barres partagées en parts égales pour simplifier, comparer, additionner et soustraire deux fractions, et le carré unité pour les multiplier.',
    props: { mode: 'additionner', a: [1, 6], b: [3, 4] },
  },
};
