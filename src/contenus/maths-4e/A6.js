// Mathématiques 4e, A6 : Statistique.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
// Toutes les séries de ce chapitre sont fictives.
import { REDACTION, references } from './commun.js';

const A6 = {
  ref: 'maths-4e:A6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier la population, le caractère (qualitatif ou quantitatif) et les modalités d’une série.',
    'Dépouiller des données et dresser le tableau des effectifs, des fréquences et des effectifs cumulés.',
    'Représenter une série par un diagramme en bâtons ou un diagramme circulaire.',
    'Déterminer le mode et calculer la moyenne d’une série.',
  ],
  prerequis: ['Proportionnalité et pourcentages (5e).', 'Mesure et construction d’angles au rapporteur.'],
  cours: [
    {
      titre: '1. Vocabulaire',
      texte: `- La **population** est l’ensemble étudié (les élèves d’une classe, les familles d’un quartier) ; chaque élément est un **individu**.
- Le **caractère** est ce que l’on observe chez chaque individu. Il est **quantitatif** s’il se mesure par un nombre (une note, un âge, un nombre de frères) et **qualitatif** sinon (un moyen de transport, une couleur).
- Les **modalités** sont les valeurs possibles du caractère.
- L’**effectif** d’une modalité est le nombre d’individus qui ont cette modalité ; l’**effectif total** N est le nombre d’individus de la population.`,
    },
    {
      titre: '2. Dépouillement et tableau des effectifs',
      texte: `**Dépouiller** des données, c’est les compter modalité par modalité, souvent avec des bâtons ou des croix, pour remplir le tableau des effectifs.

La **fréquence** d’une modalité est le quotient de son effectif par l’effectif total. On l’exprime souvent en pourcentage : fréquence = effectif ÷ N × 100. La somme des fréquences vaut 1, soit 100 %.

Pour un caractère quantitatif rangé dans l’ordre croissant, l’**effectif cumulé** d’une valeur est la somme des effectifs de cette valeur et des valeurs plus petites : il indique combien d’individus ont une valeur inférieure ou égale.`,
    },
    {
      titre: '3. Diagrammes',
      texte: `- **Diagramme en bâtons** : pour chaque modalité, un bâton dont la hauteur est proportionnelle à l’effectif (ou à la fréquence).
- **Diagramme circulaire** : un disque partagé en secteurs ; l’angle de chaque secteur est proportionnel à l’effectif. Le disque entier (360°) représente l’effectif total, donc angle = 360° × effectif ÷ N.

Exemple : dans une classe fictive de 40 élèves, 18 viennent à pied. Le secteur « à pied » mesure 360 × 18 : 40 = 162°.`,
    },
    {
      titre: '4. Mode et moyenne',
      texte: `- Le **mode** est la modalité qui a le plus grand effectif (il peut y en avoir plusieurs).
- La **moyenne** d’une série quantitative est la somme de toutes les valeurs divisée par l’effectif total. Avec un tableau : on multiplie chaque valeur par son effectif, on additionne ces produits et on divise par N.

Exemple fictif : notes 8 (effectif 3), 10 (effectif 5), 14 (effectif 2). Moyenne = (8 × 3 + 10 × 5 + 14 × 2) : 10 = (24 + 50 + 28) : 10 = 10,2.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Population, caractère, modalités', texte: 'On étudie un caractère (quantitatif ou qualitatif) sur les individus d’une population ; ses valeurs possibles sont les modalités.' },
    { type: 'formule', titre: 'Fréquence', texte: 'Fréquence = effectif ÷ effectif total ; en pourcentage, × 100.' },
    { type: 'formule', titre: 'Angle d’un secteur', texte: 'Angle = 360° × effectif ÷ effectif total.' },
    { type: 'definition', titre: 'Mode et moyenne', texte: 'Le mode est la modalité de plus grand effectif ; la moyenne est la somme des valeurs divisée par l’effectif total.' },
  ],
  visualisations: [
    {
      widget: 'statistique',
      titre: 'Notes d’un devoir (classe fictive)',
      consigne: 'Lis le mode et la moyenne. Change un effectif : que deviennent les fréquences, les effectifs cumulés et la moyenne ?',
      props: { serie: 'notes', graphique: 'batons' },
    },
    {
      widget: 'statistique',
      titre: 'Moyens de transport (classe fictive)',
      consigne: 'Passe au diagramme circulaire et vérifie l’angle d’un secteur avec la formule 360 × effectif ÷ N.',
      props: { serie: 'transport', graphique: 'circulaire' },
    },
  ],
  exemples: [
    {
      titre: 'Du dépouillement au diagramme',
      enonce: 'On a demandé à 20 élèves (classe fictive) leur nombre de frères et sœurs : 2, 3, 1, 2, 4, 2, 0, 3, 2, 1, 5, 2, 3, 1, 2, 4, 3, 2, 1, 3. Dresse le tableau des effectifs et des fréquences.',
      etapes: [
        'Dépouillement : 0 apparaît 1 fois, 1 apparaît 4 fois, 2 apparaît 7 fois, 3 apparaît 5 fois, 4 apparaît 2 fois et 5 apparaît 1 fois.',
        'Contrôle : 1 + 4 + 7 + 5 + 2 + 1 = 20.',
        'Fréquences : 1 : 20 × 100 = 5, puis 20, 35, 25, 10 et 5 (en %).',
        'Le mode est 2 (effectif 7).',
      ],
      conclusion: 'Le diagramme en bâtons a 6 bâtons de hauteurs 1, 4, 7, 5, 2 et 1 ; le plus haut est celui de la valeur 2.',
    },
    {
      titre: 'Calculer une moyenne et des angles',
      enonce: 'Avec la série précédente, calcule le nombre moyen de frères et sœurs et l’angle du secteur de la valeur 3.',
      etapes: [
        'Somme des valeurs : 0 × 1 + 1 × 4 + 2 × 7 + 3 × 5 + 4 × 2 + 5 × 1 = 0 + 4 + 14 + 15 + 8 + 5 = 46.',
        'Moyenne : 46 : 20 = 2,3.',
        'Angle du secteur de la valeur 3 : 360 × 5 : 20 = 90°.',
      ],
      conclusion: 'En moyenne, ces élèves ont 2,3 frères et sœurs ; le secteur « 3 » est un quart de disque.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'On étudie la couleur préférée des élèves d’une classe. Le caractère est :',
      reponse: { type: 'choix', options: ['quantitatif', 'qualitatif'], correct: 1 },
      corrige: ['Une couleur ne se mesure pas par un nombre : le caractère est **qualitatif**.'],
    },
    {
      niveau: 1,
      enonce: 'Dans une série fictive de 50 réponses, la modalité « vélo » a un effectif de 8. Quelle est sa fréquence en pourcentage ?',
      reponse: { type: 'nombre', valeur: 16 },
      corrige: ['Fréquence = 8 ÷ 50 × 100.', '8 ÷ 50 = 0,16, soit **16 %**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un diagramme circulaire d’une série d’effectif total 36, quel est l’angle (en degrés) d’une modalité d’effectif 9 ?',
      reponse: { type: 'nombre', valeur: 90 },
      corrige: ['Angle = 360 × 9 ÷ 36.', '360 × 9 = 3 240 et 3 240 ÷ 36 = **90°**.'],
    },
    {
      niveau: 2,
      enonce: 'Moussa a eu 12, 9, 15 et 10 à ses quatre premiers devoirs (notes fictives). Quelle est sa moyenne ?',
      reponse: { type: 'nombre', valeur: 11.5 },
      corrige: ['Somme : 12 + 9 + 15 + 10 = 46.', 'Moyenne : 46 ÷ 4 = **11,5**.'],
    },
    {
      niveau: 3,
      enonce: 'Après quatre devoirs, Moussa a 11,5 de moyenne. Quelle note doit-il obtenir au cinquième devoir pour avoir 12 de moyenne ?',
      reponse: { type: 'nombre', valeur: 14 },
      indice: 'Calcule la somme des notes nécessaire pour avoir 12 de moyenne sur 5 devoirs.',
      corrige: ['Pour 12 de moyenne sur 5 devoirs, il faut 12 × 5 = 60 points.', 'Il a déjà 11,5 × 4 = 46 points.', 'Il lui faut 60 − 46 = **14** au cinquième devoir.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi ne calcule-t-on pas de moyenne pour un caractère qualitatif ?',
      reponse: 'Parce que ses modalités ne sont pas des nombres : on ne peut pas additionner « à pied » et « en car ». On peut seulement donner les effectifs, les fréquences et le mode.',
    },
    {
      question: 'Que vaut la somme des angles d’un diagramme circulaire ? Pourquoi ?',
      reponse: '360°, car le disque entier représente tout l’effectif : la somme des effectifs est N et 360 × N ÷ N = 360.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Faire bouger la moyenne',
    objectif: 'Voir comment la moyenne et le mode dépendent des effectifs.',
    consignes: [
      'Note la moyenne affichée pour la série de notes fictive.',
      'Augmente l’effectif de la note 16 : que devient la moyenne ?',
      'Change les effectifs pour que le mode devienne 12.',
    ],
    visualisation: { widget: 'statistique', titre: 'Ta série', props: { serie: 'notes', graphique: 'batons' } },
    questions: [
      { question: 'Pourquoi la moyenne augmente-t-elle quand on ajoute des notes 16 ?', reponse: 'On ajoute des valeurs plus grandes que la moyenne : la somme augmente plus vite que l’effectif total.' },
      { question: 'Le mode change-t-il forcément quand la moyenne change ?', reponse: 'Non : le mode dépend seulement de la modalité la plus fréquente, la moyenne de toutes les valeurs.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Le caractère « nombre d’enfants par famille » est :',
      options: ['qualitatif', 'quantitatif'],
      correct: 1,
      explication: 'Il se mesure par un nombre.',
    },
    {
      question: 'Une modalité d’effectif 15 dans une série d’effectif 60 a une fréquence de :',
      options: ['15 %', '25 %', '40 %', '4 %'],
      correct: 1,
      explication: '15 ÷ 60 = 0,25, soit 25 %.',
    },
    {
      question: 'La moyenne de 6, 8, 10 et 16 est :',
      options: ['9', '10', '40', '8'],
      correct: 1,
      explication: '(6 + 8 + 10 + 16) ÷ 4 = 40 ÷ 4 = 10.',
    },
  ],
  references: references('Statistique', 'A6'),
};

export default A6;
