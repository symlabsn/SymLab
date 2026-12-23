// Mathématiques 5e, A3 : Fractions.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A3 = {
  ref: 'maths-5e:A3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Simplifier une fraction jusqu’à une fraction irréductible.',
    'Comparer et ranger des fractions, comparer une fraction à 1 et l’encadrer par deux entiers.',
    'Additionner, soustraire et multiplier des fractions, et diviser une fraction par un entier.',
    'Calculer une fraction d’une quantité dans un problème.',
  ],
  prerequis: ['Multiples, diviseurs, PGCD et PPCM (chapitre A2).', 'Fraction d’une unité et quotient (6e).'],
  cours: [
    {
      titre: '1. Fractions égales et simplification',
      texte: `On ne change pas une fraction en multipliant (ou en divisant) son numérateur et son dénominateur par un même nombre non nul : $\\frac{3}{4} = \\frac{6}{8} = \\frac{9}{12}$.

**Simplifier** une fraction, c’est diviser son numérateur et son dénominateur par un même diviseur commun. Pour $\\frac{18}{24}$, on divise 18 et 24 par 6 : $\\frac{18}{24} = \\frac{3}{4}$. Une fraction est **irréductible** quand son numérateur et son dénominateur n’ont pas d’autre diviseur commun que 1 ; on l’obtient en une fois en divisant par leur PGCD.

Une fraction dont le numérateur est plus grand que le dénominateur est plus grande que 1. On peut l’écrire avec sa partie entière : $\\frac{17}{5} = 3 + \\frac{2}{5}$, car 17 = 5 × 3 + 2. Donc $\\frac{17}{5}$ est compris entre 3 et 4.`,
    },
    {
      titre: '2. Comparer des fractions',
      texte: `- **Même dénominateur** : la plus grande est celle qui a le plus grand numérateur.
- **Même numérateur** : la plus grande est celle qui a le plus petit dénominateur.
- Sinon, on les écrit avec un **même dénominateur** (un multiple commun des dénominateurs, souvent leur PPCM).

Exemple : $\\frac{2}{3} = \\frac{8}{12}$ et $\\frac{3}{4} = \\frac{9}{12}$, donc $\\frac{2}{3} < \\frac{3}{4}$.`,
    },
    {
      titre: '3. Additionner et soustraire',
      texte: `Avec le même dénominateur, on additionne (ou on soustrait) les numérateurs et on garde le dénominateur. Sinon, on met d’abord les fractions au même dénominateur.

- $\\frac{1}{6} + \\frac{3}{4} = \\frac{2}{12} + \\frac{9}{12} = \\frac{11}{12}$.
- $\\frac{5}{6} - \\frac{1}{4} = \\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$.
- Avec un entier : $2 + \\frac{3}{5} = \\frac{10}{5} + \\frac{3}{5} = \\frac{13}{5}$.

On simplifie le résultat quand c’est possible.`,
    },
    {
      titre: '4. Multiplier, diviser par un entier, fraction d’une quantité',
      texte: `Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. Exemple : $\\frac{2}{3} \\times \\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}$.

Diviser une fraction par un entier non nul revient à multiplier son dénominateur par cet entier : $\\frac{3}{4} : 2 = \\frac{3}{8}$.

Prendre une fraction d’une quantité, c’est multiplier la quantité par la fraction. Les $\\frac{3}{5}$ de 2 000 F : on calcule 2 000 × 3 : 5 = 1 200, soit 1 200 F.

Les priorités sont les mêmes qu’avec les autres nombres.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Fractions égales', texte: 'On ne change pas une fraction en multipliant ou en divisant son numérateur et son dénominateur par un même nombre non nul.' },
    { type: 'methode', titre: 'Comparer', texte: 'On écrit les fractions avec le même dénominateur, puis on compare les numérateurs.' },
    { type: 'regle', titre: 'Somme et différence', texte: 'Même dénominateur : on additionne ou on soustrait les numérateurs et on garde le dénominateur.' },
    { type: 'regle', titre: 'Produit', texte: '$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$. Les $\\frac{a}{b}$ d’une quantité Q valent Q × a : b.' },
  ],
  visualisations: [
    {
      widget: 'fractions',
      titre: 'Simplifier pas à pas',
      consigne: 'Change la fraction : elle est simplifiée par des diviseurs communs successifs. Les deux barres ont la même longueur colorée.',
      props: { mode: 'simplifier', a: [18, 24], modes: ['simplifier'] },
    },
    {
      widget: 'fractions',
      titre: 'Comparer, additionner, soustraire, multiplier',
      consigne: 'Choisis une opération et deux fractions : les barres sont recoupées en parts égales pour avoir le même dénominateur.',
      props: { mode: 'additionner', a: [1, 6], b: [3, 4] },
    },
  ],
  exemples: [
    {
      titre: 'Une fraction irréductible',
      enonce: 'Simplifie $\\frac{84}{126}$ jusqu’à obtenir une fraction irréductible.',
      etapes: ['84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. Leur PGCD est 2 × 3 × 7 = 42.', 'On divise numérateur et dénominateur par 42 : 84 : 42 = 2 et 126 : 42 = 3.'],
      conclusion: '$\\frac{84}{126} = \\frac{2}{3}$, et cette fraction est irréductible.',
    },
    {
      titre: 'Ce qui reste',
      enonce: 'Awa dépense $\\frac{1}{4}$ de son argent pour des cahiers et $\\frac{2}{5}$ pour un sac. Quelle fraction de son argent lui reste-t-il ?',
      etapes: [
        'Dépenses : $\\frac{1}{4} + \\frac{2}{5} = \\frac{5}{20} + \\frac{8}{20} = \\frac{13}{20}$.',
        'Tout son argent représente $\\frac{20}{20}$. Reste : $\\frac{20}{20} - \\frac{13}{20} = \\frac{7}{20}$.',
      ],
      conclusion: 'Il lui reste **les $\\frac{7}{20}$** de son argent.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Simplifie $\\frac{15}{35}$ jusqu’à obtenir une fraction irréductible. Écris-la sous la forme a/b.',
      reponse: { type: 'texte', attendu: ['3/7', '3 / 7'] },
      corrige: ['15 et 35 sont divisibles par 5 : on divise le numérateur et le dénominateur par 5.', '$\\frac{15}{35} = \\frac{3}{7}$ ; 3 et 7 n’ont pas d’autre diviseur commun que 1.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est la plus grande des fractions $\\frac{5}{8}$, $\\frac{3}{8}$ et $\\frac{7}{8}$ ? Écris-la sous la forme a/b.',
      reponse: { type: 'texte', attendu: ['7/8', '7 / 8'] },
      corrige: ['Elles ont le même dénominateur : on compare les numérateurs 5, 3 et 7.', 'La plus grande est **$\\frac{7}{8}$**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule $\\frac{2}{3} + \\frac{1}{6}$. Donne le résultat sous forme irréductible a/b.',
      reponse: { type: 'texte', attendu: ['5/6', '5 / 6'] },
      corrige: ['Même dénominateur 6 : $\\frac{2}{3} = \\frac{4}{6}$.', '$\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$, irréductible.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule $\\frac{4}{9} \\times \\frac{3}{8}$. Donne le résultat sous forme irréductible a/b.',
      reponse: { type: 'texte', attendu: ['1/6', '1 / 6'] },
      corrige: ['On multiplie les numérateurs et les dénominateurs : 4 × 3 = 12 et 9 × 8 = 72.', '$\\frac{12}{72} = \\frac{1}{6}$ (on divise 12 et 72 par 12).'],
    },
    {
      niveau: 3,
      enonce: 'Dans une classe de 40 élèves, les $\\frac{3}{8}$ viennent à pied, $\\frac{1}{5}$ vient en car et les autres viennent à vélo. Combien d’élèves viennent à vélo ?',
      reponse: { type: 'nombre', valeur: 17 },
      indice: 'Calcule d’abord le nombre d’élèves qui viennent à pied, puis en car.',
      corrige: ['À pied : 40 × 3 : 8 = 15 élèves.', 'En car : 40 : 5 = 8 élèves.', 'À vélo : 40 − 15 − 8 = **17 élèves**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi peut-on multiplier le numérateur et le dénominateur par un même nombre sans changer la fraction ?',
      reponse: 'Les parts deviennent plus petites, mais on en prend autant de fois plus : $\\frac{3}{4}$, c’est aussi 6 parts sur 8 ou 9 parts sur 12.',
    },
    {
      question: 'Peut-on calculer $\\frac{1}{2} + \\frac{1}{3}$ en additionnant les numérateurs et les dénominateurs ?',
      reponse: 'Non : on obtiendrait $\\frac{2}{5}$, plus petit que $\\frac{1}{2}$, alors qu’on ajoute un nombre positif. Il faut le même dénominateur : $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Des barres pour comprendre',
    objectif: 'Relier les règles de calcul sur les fractions au partage de barres et du carré unité.',
    consignes: [
      'Choisis « Comparer » avec 2/3 et 3/4 : quelle barre est la plus longue ?',
      'Choisis « Additionner » avec 1/6 et 3/4 : pourquoi faut-il couper les barres en 12 parts ?',
      'Choisis « Multiplier » avec 2/3 et 3/4 : combien de cases sont foncées, sur combien ?',
    ],
    visualisation: { widget: 'fractions', titre: 'Tes fractions', props: { mode: 'comparer', a: [2, 3], b: [3, 4] } },
    questions: [
      { question: 'Quelle est la plus grande des fractions 2/3 et 3/4 ?', reponse: '$\\frac{3}{4}$, car $\\frac{2}{3} = \\frac{8}{12}$ et $\\frac{3}{4} = \\frac{9}{12}$.' },
      { question: 'Combien de cases sont foncées pour 2/3 × 3/4 ?', reponse: '6 cases sur 12 : $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}$.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: '$\\frac{12}{16}$ est égale à :',
      options: ['$\\frac{3}{4}$', '$\\frac{2}{3}$', '$\\frac{6}{4}$', '$\\frac{4}{3}$'],
      correct: 0,
      explication: 'On divise 12 et 16 par 4.',
    },
    {
      question: 'Laquelle de ces fractions est plus grande que 1 ?',
      options: ['$\\frac{7}{9}$', '$\\frac{9}{9}$', '$\\frac{11}{9}$', '$\\frac{1}{9}$'],
      correct: 2,
      explication: 'Son numérateur est plus grand que son dénominateur.',
    },
    {
      question: '$\\frac{1}{3} + \\frac{1}{6}$ est égal à :',
      options: ['$\\frac{2}{9}$', '$\\frac{1}{2}$', '$\\frac{2}{6}$', '$\\frac{1}{9}$'],
      correct: 1,
      explication: '$\\frac{1}{3} = \\frac{2}{6}$, donc la somme vaut $\\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$.',
    },
    { question: 'Les $\\frac{2}{5}$ de 30 valent :', options: ['12', '6', '15', '75'], correct: 0, explication: 'On calcule 30 × 2 : 5 = 12.' },
  ],
  references: references('Fractions', 'mathematique_5e_2'),
};

export default A3;
