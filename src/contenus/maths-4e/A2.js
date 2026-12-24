// Mathématiques 4e, A2 : Calcul algébrique.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A2 = {
  ref: 'maths-4e:A2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Réduire une expression littérale et calculer sa valeur pour des valeurs données des lettres.',
    'Développer avec la distributivité simple et la double distributivité.',
    'Connaître et utiliser les trois identités remarquables, dans les deux sens.',
    'Factoriser une expression avec un facteur commun ou une identité remarquable.',
  ],
  prerequis: ['Distributivité simple (5e) : k(a + b) = ka + kb.', 'Calcul avec les nombres relatifs et les rationnels (A1).', 'Carré d’un nombre.'],
  cours: [
    {
      titre: '1. Expressions littérales : réduire et calculer',
      texte: `Une **expression littérale** contient des lettres qui représentent des nombres. On n’écrit pas le signe × devant une lettre ou une parenthèse : $3 \\times x = 3x$ et $x \\times x = x^2$.

**Réduire**, c’est regrouper les termes semblables : $5x^2 - 3x + 2x^2 + 7x - 4 = 7x^2 + 4x - 4$.

Supprimer des parenthèses : précédées de +, on les enlève sans rien changer ; précédées de −, on change le signe de chaque terme à l’intérieur : $8 - (3x - 5) = 8 - 3x + 5 = 13 - 3x$.

Pour **calculer la valeur** d’une expression, on remplace chaque lettre par sa valeur : pour $x = -2$, $7x^2 + 4x - 4 = 7 \\times 4 - 8 - 4 = 16$.`,
    },
    {
      titre: '2. Développer : simple et double distributivité',
      texte: `**Développer**, c’est transformer un produit en somme.

- Distributivité simple : $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$. Exemple : $-4x(3 - 2x) = -12x + 8x^2$.
- **Double distributivité** : $(a + b)(c + d) = ac + ad + bc + bd$. Chaque terme de la première parenthèse multiplie chaque terme de la seconde.

Exemple : $(2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15$.

On peut le voir avec des aires : un rectangle de côtés $a + b$ et $c + d$ est fait de quatre rectangles $ac$, $ad$, $bc$ et $bd$.`,
    },
    {
      titre: '3. Les identités remarquables',
      texte: `Pour tous nombres $a$ et $b$ :
- $(a + b)^2 = a^2 + 2ab + b^2$ ;
- $(a - b)^2 = a^2 - 2ab + b^2$ ;
- $(a + b)(a - b) = a^2 - b^2$.

Elles viennent de la double distributivité : $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2$.

Exemples : $(x + 3)^2 = x^2 + 6x + 9$ ; $(2x - 1)^2 = 4x^2 - 4x + 1$ ; $(5 + y)(5 - y) = 25 - y^2$.

Calcul mental : $102^2 = (100 + 2)^2 = 10\\,000 + 400 + 4 = 10\\,404$ et $49 \\times 51 = (50 - 1)(50 + 1) = 2\\,500 - 1 = 2\\,499$.`,
    },
    {
      titre: '4. Factoriser',
      texte: `**Factoriser**, c’est transformer une somme en produit : c’est le chemin inverse du développement.

- Avec un **facteur commun** : $ka + kb = k(a + b)$. Exemples : $6x^2 - 9x = 3x(2x - 3)$ ; $(x + 1)(2x - 5) + (x + 1)(x + 4) = (x + 1)(3x - 1)$.
- Avec une **identité remarquable** lue de droite à gauche : $x^2 + 10x + 25 = (x + 5)^2$ ; $9x^2 - 12x + 4 = (3x - 2)^2$ ; $16 - x^2 = (4 + x)(4 - x)$.

Pour vérifier une factorisation, on la redéveloppe : on doit retrouver l’expression de départ.`,
    },
  ],
  essentiel: [
    { type: 'regle', titre: 'Parenthèses précédées de −', texte: 'On les supprime en changeant le signe de chaque terme qu’elles contiennent.' },
    { type: 'propriete', titre: 'Double distributivité', texte: '(a + b)(c + d) = ac + ad + bc + bd.' },
    { type: 'formule', titre: 'Identités remarquables', texte: '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².' },
    { type: 'methode', titre: 'Factoriser', texte: 'Chercher un facteur commun, sinon reconnaître une identité remarquable ; vérifier en redéveloppant.' },
    { type: 'vocabulaire', titre: 'Développer et factoriser', texte: 'Développer : produit → somme. Factoriser : somme → produit.' },
  ],
  visualisations: [
    {
      widget: 'identites',
      titre: 'Les identités remarquables vues comme des aires',
      consigne: 'Change a et b : les deux calculs donnent-ils toujours le même résultat ? Pour (a + b)(a − b), déplace la bande.',
      props: { identite: 'carre-somme', a: 5, b: 2 },
    },
    {
      widget: 'identites',
      titre: 'La double distributivité',
      consigne: 'Règle a, b, c et d : retrouve les quatre produits ac, ad, bc et bd dans le grand rectangle.',
      props: { identite: 'double-distributivite', identites: ['double-distributivite'], a: 4, b: 2, c: 3, d: 1 },
    },
  ],
  exemples: [
    {
      titre: 'Développer et réduire',
      enonce: 'Développe et réduis E = (x − 4)² − (x + 2)(x − 3).',
      etapes: [
        'Identité remarquable : $(x - 4)^2 = x^2 - 8x + 16$.',
        'Double distributivité : $(x + 2)(x - 3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$.',
        'La parenthèse est précédée de − : $E = x^2 - 8x + 16 - x^2 + x + 6$.',
        'On réduit : $E = -7x + 22$.',
      ],
      conclusion: 'E = −7x + 22. Vérification pour x = 0 : (−4)² − 2 × (−3) = 16 + 6 = 22.',
    },
    {
      titre: 'Factoriser',
      enonce: 'Factorise F = (2x + 1)² − 9.',
      etapes: [
        'On reconnaît $a^2 - b^2$ avec $a = 2x + 1$ et $b = 3$.',
        '$F = (2x + 1 + 3)(2x + 1 - 3)$.',
        'On réduit chaque facteur : $F = (2x + 4)(2x - 2)$.',
      ],
      conclusion: 'F = (2x + 4)(2x − 2), que l’on peut aussi écrire 4(x + 2)(x − 1).',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule 3x² − 5x + 2 pour x = 4.',
      reponse: { type: 'nombre', valeur: 30 },
      corrige: ['3 × 4² − 5 × 4 + 2 = 3 × 16 − 20 + 2.', '48 − 20 + 2 = **30**.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le développement de (x + 6)² ?',
      reponse: { type: 'choix', options: ['x² + 36', 'x² + 6x + 36', 'x² + 12x + 36', '2x + 12'], correct: 2 },
      corrige: ['(a + b)² = a² + 2ab + b² avec a = x et b = 6.', 'On obtient **x² + 12x + 36** : il ne faut pas oublier le double produit 2 × x × 6.'],
    },
    {
      niveau: 2,
      enonce: 'On développe (3x − 2)(x + 5). Quel est le coefficient de x dans le résultat réduit ?',
      reponse: { type: 'nombre', valeur: 13 },
      corrige: ['(3x − 2)(x + 5) = 3x² + 15x − 2x − 10.', 'On réduit : 3x² + 13x − 10. Le coefficient de x est **13**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule 98² sans calculatrice en utilisant une identité remarquable.',
      reponse: { type: 'nombre', valeur: 9604 },
      corrige: ['98 = 100 − 2, donc 98² = 100² − 2 × 100 × 2 + 2².', '10 000 − 400 + 4 = **9 604**.'],
    },
    {
      niveau: 2,
      enonce: 'Factorise 25x² − 49 (écris le produit, par exemple (2x + 1)(2x − 1)).',
      reponse: { type: 'texte', attendu: ['(5x + 7)(5x − 7)', '(5x+7)(5x-7)', '(5x + 7)(5x - 7)', '(5x − 7)(5x + 7)', '(5x-7)(5x+7)', '(5x - 7)(5x + 7)'] },
      corrige: ['25x² = (5x)² et 49 = 7² : c’est a² − b² avec a = 5x et b = 7.', '25x² − 49 = **(5x + 7)(5x − 7)**.'],
    },
    {
      niveau: 3,
      enonce: 'Pour tout nombre n, on calcule (n + 1)² − n². Quel est le résultat pour n = 37 ? (Indice : simplifie d’abord l’expression.)',
      reponse: { type: 'nombre', valeur: 75 },
      indice: 'Développe (n + 1)².',
      corrige: ['(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1.', 'Pour n = 37 : 2 × 37 + 1 = **75**. La différence des carrés de deux entiers consécutifs est toujours un nombre impair.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi (a + b)² n’est-il pas égal à a² + b² ?',
      reponse: 'Parce qu’il manque les deux rectangles ab : (a + b)² = a² + 2ab + b². Par exemple (3 + 4)² = 49 alors que 3² + 4² = 25.',
    },
    {
      question: 'Comment savoir si une expression est développée ou factorisée ?',
      reponse: 'On regarde la dernière opération à effectuer : si c’est une multiplication, l’expression est un produit (forme factorisée) ; si c’est une addition ou une soustraction, c’est une somme (forme développée).',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le carré d’une différence',
    objectif: 'Comprendre pourquoi (a − b)² = a² − 2ab + b².',
    consignes: [
      'Choisis (a − b)² et règle a = 6 et b = 2.',
      'Repère le carré vert de côté a − b, les deux bandes et le petit carré b².',
      'Écris l’aire du carré vert de deux façons et compare avec le calcul affiché.',
    ],
    visualisation: { widget: 'identites', titre: 'Ton découpage', props: { identite: 'carre-difference', identites: ['carre-difference', 'somme-difference'], a: 6, b: 2 } },
    questions: [
      { question: 'Que vaut (6 − 2)² ? Et 6² − 2 × 6 × 2 + 2² ?', reponse: '(6 − 2)² = 4² = 16 et 36 − 24 + 4 = 16 : les deux calculs sont égaux.' },
      { question: 'Pourquoi ajoute-t-on b² à la fin ?', reponse: 'En retirant deux bandes a × b, on retire deux fois le petit carré b² ; il faut donc le rajouter une fois.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Quelle est la forme réduite de 4x − (x − 3) ?',
      options: ['3x − 3', '3x + 3', '5x − 3', '3x'],
      correct: 1,
      explication: 'La parenthèse est précédée de − : 4x − x + 3 = 3x + 3.',
    },
    {
      question: '(a + b)(a − b) est égal à :',
      options: ['a² + b²', 'a² − 2ab + b²', 'a² − b²', '(a − b)²'],
      correct: 2,
      explication: 'C’est la troisième identité remarquable : les termes −ab et +ab s’annulent.',
    },
    {
      question: 'Une factorisation de 6x² + 15x est :',
      options: ['3x(2x + 5)', '6x(x + 15)', '3(2x² + 5)', 'x(6 + 15x)'],
      correct: 0,
      explication: '3x est un facteur commun : 6x² = 3x × 2x et 15x = 3x × 5.',
    },
    {
      question: 'x² − 6x + 9 est égal à :',
      options: ['(x + 3)²', '(x − 3)²', '(x − 9)²', '(x + 3)(x − 3)'],
      correct: 1,
      explication: '(x − 3)² = x² − 2 × x × 3 + 3² = x² − 6x + 9.',
    },
  ],
  references: references('Calcul algébrique', 'A2'),
};

export default A2;
