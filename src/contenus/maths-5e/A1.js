// Mathématiques 5e, A1 : Puissances dans D.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A1 = {
  ref: 'maths-5e:A1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Écrire un produit de facteurs égaux sous la forme d’une puissance et calculer une puissance d’un nombre décimal.',
    'Utiliser les puissances de 10 pour multiplier un nombre décimal.',
    'Utiliser les règles de calcul sur les puissances de même base, de même exposant et la puissance d’une puissance.',
    'Calculer une expression qui contient des puissances en respectant les priorités.',
  ],
  prerequis: ['Multiplier des nombres décimaux (6e).', 'Priorités opératoires et parenthèses (6e, organisation d’un calcul).'],
  cours: [
    {
      titre: '1. Puissance d’un nombre décimal',
      texte: `Pour un nombre décimal $a$ et un entier naturel $n$ au moins égal à 2, la **puissance** $a^n$ est le produit de $n$ facteurs égaux à $a$ :
$a^n = a \\times a \\times \\dots \\times a$. On lit « $a$ exposant $n$ » ou « $a$ puissance $n$ ». Le nombre $n$ est l’**exposant**.

- $a^2$ se lit « $a$ au carré » et $a^3$ « $a$ au cube ».
- Par convention, $a^1 = a$.

Exemples : 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 ; 0,5² = 0,5 × 0,5 = 0,25 ; 1,5³ = 1,5 × 1,5 × 1,5 = 3,375.

Attention : 2³ n’est pas 2 × 3. On a 2³ = 2 × 2 × 2 = 8, alors que 2 × 3 = 6.`,
    },
    {
      titre: '2. Puissances de 10',
      texte: `$10^n$ s’écrit avec un 1 suivi de $n$ zéros : 10² = 100, 10³ = 1 000, 10⁶ = 1 000 000.

Multiplier un nombre décimal par $10^n$, c’est décaler sa virgule de $n$ rangs vers la droite (en ajoutant des zéros si besoin) : 3,7 × 10² = 370 et 0,045 × 10³ = 45.`,
    },
    {
      titre: '3. Règles de calcul',
      texte: `**Produit de deux puissances de même base.** 2³ × 2² = 2 × 2 × 2 × 2 × 2 = 2⁵. On ajoute les exposants :
$a^n \\times a^p = a^{n+p}$.

**Puissance d’une puissance.** (2³)² = 2³ × 2³ = 2⁶. On multiplie les exposants : $(a^n)^p = a^{n \\times p}$.

**Puissance d’un produit.** (2 × 5)³ = 2³ × 5³ = 1 000. En général, $(a \\times b)^n = a^n \\times b^n$.

Ces règles ne valent pas pour une somme : 2³ + 2² = 8 + 4 = 12, alors que 2⁵ = 32.`,
    },
    {
      titre: '4. Priorités avec des puissances',
      texte: `Dans un calcul, on effectue d’abord ce qui est entre parenthèses, puis les **puissances**, puis les multiplications et les divisions, enfin les additions et les soustractions.

- 5 + 2³ × 4 = 5 + 8 × 4 = 5 + 32 = 37.
- (5 + 2)² = 7² = 49, alors que 5² + 2² = 25 + 4 = 29.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Puissance', texte: '$a^n$ est le produit de $n$ facteurs égaux à $a$ ; $n$ est l’exposant. Par exemple 3⁴ = 3 × 3 × 3 × 3 = 81.' },
    { type: 'regle', titre: 'Puissances de 10', texte: '$10^n$ s’écrit 1 suivi de $n$ zéros. Multiplier par $10^n$ décale la virgule de $n$ rangs vers la droite.' },
    { type: 'propriete', titre: 'Règles de calcul', texte: '$a^n \\times a^p = a^{n+p}$ ; $(a^n)^p = a^{n \\times p}$ ; $(a \\times b)^n = a^n \\times b^n$.' },
    { type: 'regle', titre: 'Priorités', texte: 'Parenthèses, puis puissances, puis × et :, puis + et −.' },
  ],
  visualisations: [
    {
      widget: 'arbre-calcul',
      titre: 'Les puissances passent avant la multiplication',
      consigne: 'Suis le calcul pas à pas : la puissance est calculée en premier. Écris ensuite tes propres calculs avec les boutons x², x³ ou avec ^ (par exemple 2^5).',
      props: { expression: '5 + 2³ × 4' },
    },
    {
      widget: 'arbre-calcul',
      titre: 'Parenthèses, puissances et division',
      consigne: 'Ici, les parenthèses d’abord, puis les puissances, puis la division.',
      props: { expression: '(1,2 + 0,8)⁴ : 2³' },
    },
  ],
  exemples: [
    {
      titre: 'Puissance d’un nombre décimal',
      enonce: 'Calcule 0,3³.',
      etapes: ['0,3³ est le produit de trois facteurs égaux à 0,3.', '0,3 × 0,3 = 0,09, puis 0,09 × 0,3 = 0,027.'],
      conclusion: '0,3³ = **0,027**. Chaque facteur a une décimale : le résultat en a trois.',
    },
    {
      titre: 'Écrire avec une seule puissance',
      enonce: 'Écris A = 7² × 7⁴, B = (3²)⁵ et C = 2⁴ × 5⁴ avec une seule puissance.',
      etapes: [
        'A : même base 7, on ajoute les exposants (2 et 4). A = 7⁶.',
        'B : puissance d’une puissance, on multiplie les exposants (2 et 5). B = 3¹⁰.',
        'C : même exposant 4. C = 2⁴ × 5⁴ = (2 × 5)⁴ = 10⁴ = 10 000.',
      ],
      conclusion: 'A = **7⁶**, B = **3¹⁰** et C = **10⁴**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule 3⁴.',
      reponse: { type: 'nombre', valeur: 81 },
      corrige: ['3⁴ est le produit de quatre facteurs égaux à 3.', '3⁴ = 3 × 3 × 3 × 3 = **81**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 0,2³.',
      reponse: { type: 'nombre', valeur: 0.008 },
      corrige: ['0,2³ = 0,2 × 0,2 × 0,2 = 0,008.', 'Trois facteurs à une décimale donnent un résultat à trois décimales : **0,008**.'],
    },
    {
      niveau: 2,
      enonce: 'On écrit 5³ × 5⁴ sous la forme d’une seule puissance de 5. Quel est l’exposant ?',
      reponse: { type: 'nombre', valeur: 7 },
      indice: 'Écris chaque puissance comme un produit, puis compte les facteurs égaux à 5.',
      corrige: ['Même base : on ajoute les exposants. 3 + 4 = 7.', 'Donc 5³ × 5⁴ = 5⁷ : l’exposant est **7**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule 4 + 3² × 2.',
      reponse: { type: 'nombre', valeur: 22 },
      corrige: ['Les puissances d’abord : 3² = 9.', 'Puis la multiplication : 9 × 2 = 18.', 'Enfin l’addition : 4 + 18 = **22**.'],
    },
    {
      niveau: 3,
      enonce: 'Un message est envoyé à 3 personnes. Chacune le renvoie à 3 nouvelles personnes, qui font de même, et ainsi de suite. Combien de personnes reçoivent le message lors de la 5e vague d’envoi ?',
      reponse: { type: 'nombre', valeur: 243 },
      indice: 'À chaque vague, le nombre de personnes est multiplié par 3.',
      corrige: ['1re vague : 3 personnes. 2e vague : 3 × 3 = 3² = 9 personnes.', 'À la 5e vague : 3⁵ = 3 × 3 × 3 × 3 × 3 = 243.', 'Le message est reçu par **243 personnes** lors de la 5e vague.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 2³ n’est-il pas égal à 2 × 3 ?',
      reponse: 'L’exposant 3 compte les facteurs égaux à 2 : 2³ = 2 × 2 × 2 = 8. Le produit 2 × 3 vaut 6.',
    },
    {
      question: 'Peut-on ajouter les exposants dans 2³ + 2⁴ ?',
      reponse: 'Non. La règle ne vaut que pour un produit de puissances de même base. Ici, 2³ + 2⁴ = 8 + 16 = 24, qui n’est pas une puissance de 2.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Carré d’une somme ou somme des carrés ?',
    objectif: 'Voir, avec l’arbre de calcul, que (a + b)² et a² + b² ne sont pas égaux.',
    consignes: [
      'Suis le calcul (5 + 2)² pas à pas : que calcule-t-on en premier ?',
      'Remplace-le par 5² + 2² : compare les deux résultats.',
      'Écris 10^6 (ou 10 puis le bouton d’exposant) : combien de zéros a le résultat ?',
    ],
    visualisation: { widget: 'arbre-calcul', titre: 'Ton arbre de calcul', props: { expression: '(5 + 2)²' } },
    questions: [
      { question: 'Que valent (5 + 2)² et 5² + 2² ?', reponse: '(5 + 2)² = 7² = 49 et 5² + 2² = 25 + 4 = 29 : les deux résultats sont différents.' },
      { question: 'Combien de zéros a 10⁶ ?', reponse: 'Six zéros : 10⁶ = 1 000 000.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les puissances se travaillent avec l’arbre de calcul de la partie 6, qui écrit chaque puissance comme un produit de facteurs égaux : une scène 3D n’aiderait pas davantage.',
  quiz: [
    { question: '2⁴ est égal à :', options: ['8', '16', '6', '24'], correct: 1, explication: '2⁴ = 2 × 2 × 2 × 2 = 16.' },
    { question: '0,1³ est égal à :', options: ['0,3', '0,001', '0,01', '0,0001'], correct: 1, explication: '0,1 × 0,1 × 0,1 = 0,001.' },
    { question: '7³ × 7² s’écrit :', options: ['7⁶', '7⁵', '49⁵', '14⁵'], correct: 1, explication: 'Même base : on ajoute les exposants, 3 + 2 = 5.' },
    {
      question: 'Dans 3 + 2 × 5², on calcule d’abord :',
      options: ['3 + 2', '2 × 5', '5²', 'de gauche à droite'],
      correct: 2,
      explication: 'Les puissances passent avant la multiplication et l’addition : 3 + 2 × 5² = 3 + 2 × 25 = 3 + 50 = 53.',
    },
  ],
  references: references('Puissances dans D', 'mathematique_5e'),
};

export default A1;
