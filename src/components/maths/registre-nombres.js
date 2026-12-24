// Visualisations « nombres et calculs » (collège) : opérations posées, division, aire
// d'un produit, arbre de calcul, proportionnalité, repère du plan ; en 5e, multiples et
// diviseurs, fractions ; en 4e, identités remarquables, balance (équations), inéquations,
// statistique ; en 3e, droites du plan et histogramme.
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
  identites: () => import('./Identites'),
  balance: () => import('./Balance'),
  intervalles: () => import('./Intervalles'),
  statistique: () => import('./Statistique'),
  'droites-plan': () => import('./DroitesPlan'),
  histogramme: () => import('./Histogramme'),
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
  identites: {
    titre: 'Identités remarquables et double distributivité',
    description: 'Un carré ou un rectangle découpé en morceaux : (a + b)², (a − b)², (a + b)(a − b) et (a + b)(c + d) lus comme des aires, avec le calcul pour les valeurs choisies.',
    props: { identite: 'carre-somme', a: 5, b: 2 },
  },
  balance: {
    titre: 'Balance et équations',
    description: 'Une balance en équilibre avec des boîtes de masse x et des masses de 1 : la même opération sur les deux plateaux jusqu’à trouver x, et l’essai d’une valeur.',
    props: { equations: [[3, 4, 1, 10], [2, 5, 0, 11], [5, 2, 2, 14]] },
  },
  intervalles: {
    titre: 'Inéquations et systèmes',
    description: 'Les étapes de la résolution de ax + b < cx + d (le sens change quand on divise par un nombre négatif) et les solutions coloriées sur une droite graduée.',
    props: { mode: 'resoudre', a: -3, b: 5, signe: '>=', c: 4, d: -1 },
  },
  statistique: {
    titre: 'Statistique : tableaux et diagrammes',
    description: 'Effectifs, fréquences, effectifs cumulés, mode et moyenne d’une série fictive, en diagramme en bâtons ou en diagramme circulaire.',
    props: { serie: 'notes', graphique: 'batons' },
  },
  'droites-plan': {
    titre: 'Droites, systèmes et demi-plans',
    description: 'Une ou deux droites y = ax + b à régler, leur point commun, les demi-plans solutions d’une inéquation à deux inconnues, et les applications affines par intervalles.',
    props: { droites: [{ a: 1, b: -1 }, { a: -0.5, b: 2 }] },
  },
  histogramme: {
    titre: 'Histogramme et effectifs cumulés',
    description: 'Une série regroupée en classes : histogramme, polygone des effectifs, effectifs cumulés, classe modale, moyenne, médiane et quartiles.',
    props: {},
  },
};
