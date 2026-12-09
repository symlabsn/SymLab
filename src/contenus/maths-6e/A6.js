// Mathématiques 6e, A6 : Division des nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A6 = {
  ref: 'maths-6e:A6',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Effectuer une division euclidienne et écrire l’égalité dividende = diviseur × quotient + reste.',
    'Calculer un quotient décimal exact, ou approché par défaut et par excès à l’unité, au dixième, au centième.',
    'Diviser un nombre décimal par 10, 100, 1 000, et diviser par un nombre décimal.',
    'Passer d’une écriture fractionnaire à l’écriture décimale d’un quotient.',
    'Utiliser les critères de divisibilité par 2, 3, 5 et 9.',
  ],
  prerequis: [
    'Savoir multiplier des nombres décimaux (chapitre A5) et connaître les tables de multiplication.',
    'Savoir soustraire des nombres entiers (chapitre A3).',
  ],
  cours: [
    {
      titre: '1. La division euclidienne',
      texte: `Un commerçant range 250 mangues dans des cagettes de 12. Combien de cagettes pleines, et combien de mangues en trop ? On cherche combien de fois 12 est contenu dans 250 : 12 × 20 = 240 et 12 × 21 = 252, trop grand. Il remplit **20** cagettes et il reste 250 − 240 = **10** mangues.

On écrit : 250 = 12 × 20 + 10, avec 10 < 12.
- 250 est le **dividende**, 12 le **diviseur** ;
- 20 est le **quotient** (entier), 10 est le **reste**.

Le reste est toujours **plus petit que le diviseur** : sinon, on pourrait remplir une cagette de plus. Quand le reste est 0, on dit que le dividende est un **multiple** du diviseur, ou qu’il est **divisible** par le diviseur.`,
    },
    {
      titre: '2. Le quotient décimal',
      texte: `Quand on partage 17,5 L de jus dans 4 bidons, on peut continuer la division après la virgule. On pose 17,5 : 4 : dans 17, combien de fois 4 ? 4 fois, reste 1. On abaisse le 5, chiffre des dixièmes, et on **place la virgule** au quotient. On continue en ajoutant des zéros au dividende (17,5 = 17,500) jusqu’à un reste nul : 17,5 : 4 = **4,375**.

Contrôle : 4 × 4,375 = 17,5.

Parfois le reste n’est jamais nul : 10 : 3 donne 3,333… On donne alors une **valeur approchée** :
- **par défaut** (juste en dessous) : 3 à l’unité, 3,3 au dixième, 3,33 au centième ;
- **par excès** (juste au-dessus) : 4 à l’unité, 3,4 au dixième, 3,34 au centième.`,
    },
    {
      titre: '3. Diviser par 10, 100, 1 000 ou par un nombre décimal',
      texte: `Diviser par 10, 100 ou 1 000, c’est rendre le nombre 10, 100 ou 1 000 fois plus petit : la virgule se déplace de 1, 2 ou 3 rangs **vers la gauche**. 345,6 : 10 = 34,56 ; 345,6 : 100 = 3,456 ; 345,6 : 1 000 = 0,3456.

Pour diviser par un nombre décimal, on multiplie le dividende et le diviseur par 10, 100… pour que le **diviseur devienne entier** : le quotient ne change pas.
12,7 : 0,4 = 127 : 4 = 31,75.`,
    },
    {
      titre: '4. Écriture fractionnaire d’un quotient',
      texte: `Le quotient de 7 par 4 peut s’écrire $\\frac{7}{4}$ : c’est une **écriture fractionnaire**. 7 est le **numérateur**, 4 le **dénominateur** (il n’est jamais égal à 0).

Pour trouver l’écriture décimale, on effectue la division : $\\frac{7}{4} = 7 : 4 = 1{,}75$ et $\\frac{3}{8} = 3 : 8 = 0{,}375$.

À l’inverse, un nombre décimal a une écriture fractionnaire de dénominateur 10, 100, 1 000… : $7{,}25 = \\frac{725}{100}$.`,
    },
    {
      titre: '5. Critères de divisibilité',
      texte: `Un nombre entier est divisible :
- **par 2** si son chiffre des unités est 0, 2, 4, 6 ou 8 (il est pair) ;
- **par 5** si son chiffre des unités est 0 ou 5 ;
- **par 3** si la somme de ses chiffres est divisible par 3 ;
- **par 9** si la somme de ses chiffres est divisible par 9.

Exemples : 2 340 se termine par 0, il est divisible par 2 et par 5 ; la somme de ses chiffres est 2 + 3 + 4 + 0 = 9, il est donc divisible par 3 et par 9 (2 340 = 9 × 260). 465 se termine par 5 : divisible par 5 mais pas par 2 ; 4 + 6 + 5 = 15 : divisible par 3 mais pas par 9.

On ne divise jamais par 0 : 9 : 0 n’a pas de sens.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Division euclidienne',
      texte: 'Diviser $a$ par $b$ (entiers, $b \\neq 0$), c’est trouver le quotient $q$ et le reste $r$ tels que $a = b \\times q + r$ avec $r < b$.',
    },
    {
      type: 'methode',
      titre: 'Quotient décimal',
      texte: 'On pose la division ; quand on abaisse le chiffre des dixièmes, on place la virgule au quotient ; on peut ajouter des zéros à la partie décimale du dividende. Si le reste n’est jamais nul, on donne une valeur approchée par défaut ou par excès.',
    },
    {
      type: 'regle',
      titre: 'Diviser par 10, 100, 1 000 ou par un décimal',
      texte: 'Par 10, 100 ou 1 000 : la virgule se déplace de 1, 2 ou 3 rangs vers la gauche. Par un décimal : on multiplie dividende et diviseur par 10, 100… pour rendre le diviseur entier.',
    },
    {
      type: 'definition',
      titre: 'Écriture fractionnaire',
      texte: '$\\frac{a}{b} = a : b$ ; $a$ est le numérateur, $b$ le dénominateur ($b \\neq 0$).',
    },
    {
      type: 'regle',
      titre: 'Critères de divisibilité',
      texte: 'Par 2 : chiffre des unités pair. Par 5 : unités 0 ou 5. Par 3 (ou par 9) : la somme des chiffres est divisible par 3 (ou par 9).',
    },
  ],
  visualisations: [
    {
      widget: 'division-posee',
      titre: 'Division euclidienne posée',
      consigne: 'Avance pas à pas : à chaque étape, on cherche combien de fois le diviseur est contenu, on soustrait, puis on abaisse le chiffre suivant.',
      props: { dividende: '127', diviseur: '4', decimales: 0 },
    },
    {
      widget: 'division-posee',
      titre: 'Quotient décimal avec un diviseur décimal',
      consigne: 'Observe d’abord la multiplication par 10 qui rend le diviseur entier, puis le placement de la virgule au quotient. Change la précision pour comparer.',
      props: { dividende: '12,7', diviseur: '0,4', decimales: 2 },
    },
  ],
  exemples: [
    {
      titre: 'Division euclidienne',
      enonce: 'Effectue la division euclidienne de 127 par 4.',
      etapes: [
        'Dans 12, combien de fois 4 ? 3 fois : 3 × 4 = 12, reste 0. J’abaisse le 7.',
        'Dans 7, combien de fois 4 ? 1 fois : 1 × 4 = 4, reste 3.',
        'Contrôle : 4 × 31 + 3 = 124 + 3 = 127 et 3 < 4.',
      ],
      conclusion: 'Le quotient est **31**, le reste est **3** : 127 = 4 × 31 + 3.',
    },
    {
      titre: 'Diviser par un nombre décimal',
      enonce: 'Calcule 7,2 : 0,45.',
      etapes: [
        'Le diviseur a 2 chiffres après la virgule : on multiplie dividende et diviseur par 100.',
        '7,2 : 0,45 = 720 : 45.',
        '45 × 16 = 720 : la division tombe juste.',
      ],
      conclusion: '7,2 : 0,45 = **16**.',
    },
    {
      titre: 'Valeurs approchées',
      enonce: 'Donne les valeurs approchées par défaut et par excès de 200 : 7, à l’unité puis au dixième.',
      etapes: [
        'À l’unité : 7 × 28 = 196 et 7 × 29 = 203 ; 200 est entre les deux.',
        'Au dixième : 7 × 28,5 = 199,5 et 7 × 28,6 = 200,2 ; 200 est entre les deux.',
      ],
      conclusion: 'À l’unité : **28** par défaut et **29** par excès. Au dixième : **28,5** par défaut et **28,6** par excès.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans la division euclidienne de 95 par 7, quel est le reste ?',
      reponse: { type: 'nombre', valeur: 4 },
      indice: 'Cherche le plus grand multiple de 7 qui ne dépasse pas 95.',
      corrige: ['7 × 13 = 91 et 7 × 14 = 98, trop grand : le quotient est 13.', 'Reste : 95 − 91 = 4, et 4 < 7. Donc 95 = 7 × 13 + 4 : le reste est **4**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 52,8 : 100.',
      reponse: { type: 'nombre', valeur: 0.528 },
      corrige: ['Diviser par 100 : la virgule se déplace de 2 rangs vers la gauche.', '52,8 : 100 = **0,528**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule le quotient décimal exact de 23,4 par 6.',
      reponse: { type: 'nombre', valeur: 3.9 },
      corrige: [
        'Dans 23, combien de fois 6 ? 3 fois (18), reste 5. J’abaisse le 4 (dixièmes) et je place la virgule au quotient.',
        'Dans 54, combien de fois 6 ? 9 fois (54), reste 0.',
        '23,4 : 6 = **3,9** (contrôle : 6 × 3,9 = 23,4).',
      ],
    },
    {
      niveau: 2,
      enonce: 'Le nombre 1 233 est-il divisible par 9 ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 0 },
      corrige: ['Somme des chiffres : 1 + 2 + 3 + 3 = 9.', '9 est divisible par 9, donc **1 233 est divisible par 9** (1 233 = 9 × 137).'],
    },
    {
      niveau: 3,
      enonce: 'Trois amis se partagent 10 000 F en parts égales. Quelle est la part de chacun, arrondie au franc par défaut (en F) ?',
      reponse: { type: 'nombre', valeur: 3333 },
      corrige: [
        '10 000 : 3 ne tombe pas juste : 3 × 3 333 = 9 999 et il reste 1 F.',
        'Valeur approchée par défaut à l’unité : **3 333 F** chacun ; il reste 1 F à partager autrement.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Un ruban de 7,2 m est découpé en morceaux de 0,45 m. Combien de morceaux obtient-on ?',
      reponse: { type: 'nombre', valeur: 16 },
      corrige: ['On cherche combien de fois 0,45 est contenu dans 7,2 : on calcule 7,2 : 0,45.', 'On multiplie le dividende et le diviseur par 100 et on calcule 720 : 45 = 16, car 45 × 16 = 720.', 'On obtient **16 morceaux**, sans chute.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi, dans une division euclidienne, le reste doit-il être plus petit que le diviseur ?',
      reponse: 'Si le reste était égal ou plus grand que le diviseur, on pourrait encore y mettre le diviseur au moins une fois : le quotient ne serait pas le bon.',
    },
    {
      question: 'Lamine écrit 9 : 0 = 0. A-t-il raison ?',
      reponse: 'Non. Aucun nombre multiplié par 0 ne donne 9 : la division par 0 n’a pas de sens. En revanche, 0 : 9 = 0.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Une division qui ne s’arrête jamais',
    objectif: 'Voir quand un quotient décimal est exact et quand il faut une valeur approchée.',
    consignes: [
      'Pose 10 : 3 avec la précision « au dixième », puis « au centième », puis « au millième ».',
      'Que remarques-tu sur les restes successifs et sur les chiffres du quotient ?',
      'Pose ensuite 10 : 8 au millième : la division s’arrête-t-elle ?',
      'Écris les valeurs approchées par défaut et par excès de 10 : 3 au centième.',
    ],
    visualisation: {
      widget: 'division-posee',
      titre: 'Ta division',
      props: { dividende: '10', diviseur: '3', decimales: 1 },
    },
    questions: [
      {
        question: 'Que remarques-tu pour 10 : 3 ?',
        reponse: 'Le reste vaut toujours 1 et on abaisse toujours un 0 : le quotient s’écrit 3,333… sans fin. Au centième : 3,33 par défaut et 3,34 par excès.',
      },
      {
        question: 'Et pour 10 : 8 ?',
        reponse: 'La division s’arrête : 10 : 8 = 1,25 (le reste devient 0).',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la division posée pas à pas de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Dans l’égalité 47 = 6 × 7 + 5, quel est le reste ?',
      options: ['6', '7', '5', '47'],
      correct: 2,
      explication: 'Le reste est le nombre ajouté au produit, et il est plus petit que le diviseur : 5.',
    },
    {
      question: 'Combien vaut 8,4 : 10 ?',
      options: ['84', '0,84', '0,084', '8,40'],
      correct: 1,
      explication: 'Diviser par 10 déplace la virgule d’un rang vers la gauche : 0,84.',
    },
    {
      question: 'Lequel de ces nombres est divisible par 3 ?',
      options: ['124', '215', '231', '400'],
      correct: 2,
      explication: '2 + 3 + 1 = 6, divisible par 3 ; pour les autres, les sommes 7, 8 et 4 ne le sont pas.',
    },
    {
      question: 'Quelle est la valeur approchée par défaut au dixième de 22 : 7 ?',
      options: ['3,1', '3,2', '3,14', '3'],
      correct: 0,
      explication: '22 : 7 = 3,14… : au dixième, 3,1 par défaut et 3,2 par excès.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Division des nombres décimaux arithmétiques »',
      auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
      droits: 'lien seulement',
      note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
    },
    {
      titre: 'Cours, exemples, exercices et quiz de cette page',
      auteur: 'SymLab',
      droits: 'contenu original SymLab',
      note: 'Brouillon du 9 décembre 2026, à relire par un enseignant.',
    },
  ],
};

export default A6;
