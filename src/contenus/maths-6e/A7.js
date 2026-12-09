// Mathématiques 6e, A7 : Organisation d'un calcul.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A7 = {
  ref: 'maths-6e:A7',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Effectuer une suite d’opérations en respectant les priorités et les parenthèses.',
    'Représenter un calcul par un schéma (arbre de calcul) et reconnaître sa dernière opération.',
    'Traduire un énoncé ou un problème par une écriture en ligne, puis la calculer.',
  ],
  prerequis: [
    'Savoir additionner, soustraire, multiplier et diviser des nombres décimaux (chapitres A2, A3, A5 et A6).',
  ],
  cours: [
    {
      titre: '1. Suite d’opérations sans parenthèses',
      texte: `**Additions et soustractions seulement** : on calcule de gauche à droite.
20 − 8 − 2 = 12 − 2 = 10 (et non 14).

**Avec des multiplications ou des divisions** : on effectue d’abord les multiplications et les divisions (de gauche à droite), puis les additions et les soustractions (de gauche à droite). On dit que la multiplication et la division sont **prioritaires**.
3 + 4 × 5 = 3 + 20 = 23 ; 18 − 6 : 3 = 18 − 2 = 16.`,
    },
    {
      titre: '2. Les parenthèses',
      texte: `Les **parenthèses** indiquent les calculs à faire en premier.
(3 + 4) × 5 = 7 × 5 = 35, alors que 3 + 4 × 5 = 23.

Quand il y a des parenthèses dans des parenthèses, on commence par les plus intérieures :
2 × (10 − (3 + 4)) = 2 × (10 − 7) = 2 × 3 = 6.`,
    },
    {
      titre: '3. Schéma de calcul et nom d’une expression',
      texte: `Un **schéma de calcul** (ou arbre de calcul) montre l’ordre des opérations : les nombres sont en haut, chaque opération se place sous les deux nombres qu’elle utilise, et le résultat final est tout en bas.

La **dernière opération** effectuée donne le nom de l’expression :
- 3 + 4 × 5 est une **somme** (on ajoute 3 à la fin) ;
- (3 + 4) × 5 est un **produit** ;
- (12 − 4) : 2 est un **quotient** ;
- 9 − 2 × 3 est une **différence**.`,
    },
    {
      titre: '4. Traduire un problème par un calcul',
      texte: `Aïda achète 4 cahiers à 350 F l’un et 3 stylos à 150 F l’un. Elle paie avec un billet de 2 000 F.

- Dépense : 4 × 350 + 3 × 150 = 1 400 + 450 = 1 850 F.
- Monnaie rendue, en une seule écriture en ligne : 2 000 − (4 × 350 + 3 × 150) = 2 000 − 1 850 = 150 F.

Les parenthèses sont indispensables : sans elles, on soustrairait seulement le prix des cahiers.

On traduit aussi des phrases : « le produit de 5 par la somme de 2 et de 3 » s’écrit 5 × (2 + 3), qui vaut 25.`,
    },
  ],
  essentiel: [
    {
      type: 'regle',
      titre: 'Priorités opératoires',
      texte: '1. Les calculs entre parenthèses (les plus intérieures d’abord). 2. Les multiplications et les divisions, de gauche à droite. 3. Les additions et les soustractions, de gauche à droite.',
    },
    {
      type: 'vocabulaire',
      titre: 'Nom d’une expression',
      texte: 'Une expression est une somme, une différence, un produit ou un quotient selon la **dernière** opération effectuée.',
    },
    {
      type: 'methode',
      titre: 'Traduire un problème',
      texte: 'On repère les quantités et les opérations, on écrit le calcul en ligne en plaçant des parenthèses autour de chaque résultat intermédiaire utilisé ensuite, puis on calcule en respectant les priorités.',
    },
  ],
  visualisations: [
    {
      widget: 'arbre-calcul',
      titre: 'Un calcul pas à pas et son arbre',
      consigne: 'Avance étape par étape : l’opération surlignée est celle qu’on effectue. Écris ensuite tes propres calculs, avec ou sans parenthèses.',
      props: { expression: '3 + 4 × (5 − 2)' },
    },
    {
      widget: 'arbre-calcul',
      titre: 'Avec une division et des décimaux',
      consigne: 'Quelle est la dernière opération ? Regarde le bas de l’arbre.',
      props: { expression: '(12 − 4) : 2 + 3 × 1,5' },
    },
  ],
  exemples: [
    {
      titre: 'Sans parenthèses',
      enonce: 'Calcule A = 18 − 6 : 3 + 2 × 4.',
      etapes: ['Priorité à la division et à la multiplication : 6 : 3 = 2 et 2 × 4 = 8.', 'A = 18 − 2 + 8.', 'De gauche à droite : 18 − 2 = 16, puis 16 + 8 = 24.'],
      conclusion: '**A = 24**.',
    },
    {
      titre: 'Avec des parenthèses',
      enonce: 'Calcule B = 5 × (14 − 2 × 3).',
      etapes: ['Dans la parenthèse, la multiplication d’abord : 2 × 3 = 6.', 'Puis la soustraction : 14 − 6 = 8.', 'Enfin B = 5 × 8.'],
      conclusion: '**B = 40**.',
    },
    {
      titre: 'Un problème en une écriture en ligne',
      enonce: 'Un car transporte 45 élèves qui paient chacun 500 F. La location du car coûte 15 000 F et le carburant 4 500 F. Quel bénéfice fait la coopérative scolaire ?',
      etapes: [
        'Recette : 45 × 500. Dépenses : 15 000 + 4 500.',
        'Bénéfice : 45 × 500 − (15 000 + 4 500).',
        'Calcul : 22 500 − 19 500 = 3 000.',
      ],
      conclusion: 'La coopérative gagne **3 000 F**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule 25 − 10 − 5.',
      reponse: { type: 'nombre', valeur: 10 },
      corrige: ['Seulement des soustractions : on calcule de gauche à droite.', '25 − 10 = 15, puis 15 − 5 = **10**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 7 + 3 × 6.',
      reponse: { type: 'nombre', valeur: 25 },
      corrige: ['La multiplication est prioritaire : 3 × 6 = 18.', '7 + 18 = **25**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule (7 + 3) × 6 − 4 : 2.',
      reponse: { type: 'nombre', valeur: 58 },
      corrige: ['Parenthèses : 7 + 3 = 10.', 'Multiplication et division : 10 × 6 = 60 et 4 : 2 = 2.', 'Soustraction : 60 − 2 = **58**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule 2 × (15 − (4 + 6)).',
      reponse: { type: 'nombre', valeur: 10 },
      corrige: ['Parenthèses intérieures : 4 + 6 = 10.', 'Puis 15 − 10 = 5.', 'Enfin 2 × 5 = **10**.'],
    },
    {
      niveau: 3,
      enonce: 'Écris en ligne puis calcule : « le quotient de la somme de 17 et de 3 par 4 ».',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['La somme de 17 et de 3 s’écrit 17 + 3 ; on la divise par 4 : il faut des parenthèses.', '(17 + 3) : 4 = 20 : 4 = **5**.'],
    },
    {
      niveau: 3,
      enonce: 'Moussa a 5 000 F. Il achète 3 kg de sucre à 650 F le kg et 2 pains à 175 F. Écris en une seule ligne ce qu’il lui reste, puis calcule-le (en F).',
      reponse: { type: 'nombre', valeur: 2700 },
      corrige: [
        'Dépense : 3 × 650 + 2 × 175. Reste : 5 000 − (3 × 650 + 2 × 175).',
        'Calcul : 3 × 650 = 1 950 et 2 × 175 = 350, donc la dépense est 1 950 + 350 = 2 300.',
        'Reste : 5 000 − 2 300 = **2 700 F**.',
      ],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 20 − 8 − 2 ne vaut-il pas 14 ?',
      reponse: 'Avec seulement des soustractions, on calcule de gauche à droite : 20 − 8 = 12, puis 12 − 2 = 10. Trouver 14 revient à calculer 20 − (8 − 2), un autre calcul.',
    },
    {
      question: 'Comment savoir si une expression est une somme ou un produit ?',
      reponse: 'On cherche la dernière opération effectuée en respectant les priorités : c’est elle qui donne le nom. 2 × 3 + 1 est une somme ; 2 × (3 + 1) est un produit.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Les parenthèses changent-elles le résultat ?',
    objectif: 'Comparer des calculs qui ont les mêmes nombres et les mêmes opérations, avec et sans parenthèses.',
    consignes: [
      'Écris 3 + 4 × 5 dans l’arbre de calcul et note le résultat.',
      'Écris (3 + 4) × 5 : compare les deux arbres. Quelle est la dernière opération dans chaque cas ?',
      'Essaie 24 : 4 : 2, puis 24 : (4 : 2). Le résultat change-t-il ?',
      'Essaie 10 − 4 + 1, puis 10 − (4 + 1).',
    ],
    visualisation: {
      widget: 'arbre-calcul',
      titre: 'Ton calcul',
      props: { expression: '3 + 4 × 5' },
    },
    questions: [
      {
        question: 'Que trouves-tu pour 3 + 4 × 5 et (3 + 4) × 5 ?',
        reponse: '3 + 4 × 5 = 23 (une somme) et (3 + 4) × 5 = 35 (un produit) : les parenthèses changent l’ordre, donc le résultat.',
      },
      {
        question: 'Et pour 24 : 4 : 2 et 24 : (4 : 2) ?',
        reponse: '24 : 4 : 2 se calcule de gauche à droite : 6 : 2 = 3. Avec les parenthèses : 24 : 2 = 12. Les résultats sont différents.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec l’arbre de calcul de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Combien vaut 12 − 4 + 2 ?',
      options: ['6', '10', '14', '8'],
      correct: 1,
      explication: 'De gauche à droite : 12 − 4 = 8, puis 8 + 2 = 10.',
    },
    {
      question: 'Combien vaut 2 + 3 × 4 ?',
      options: ['20', '14', '24', '9'],
      correct: 1,
      explication: 'La multiplication d’abord : 3 × 4 = 12, puis 2 + 12 = 14.',
    },
    {
      question: 'Laquelle de ces expressions est un produit ?',
      options: ['3 + 4 × 5', '(3 + 4) × 5', '3 × 4 + 5', '3 + 4 + 5'],
      correct: 1,
      explication: 'Dans (3 + 4) × 5, la dernière opération effectuée est la multiplication.',
    },
    {
      question: 'Combien vaut 36 : (6 − 2) ?',
      options: ['4', '9', '2', '4,5'],
      correct: 1,
      explication: 'Parenthèses d’abord : 6 − 2 = 4, puis 36 : 4 = 9.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Organisation d’un calcul »',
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

export default A7;
