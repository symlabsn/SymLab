// Mathématiques 5e, A5 : Nombres décimaux relatifs.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A5 = {
  ref: 'maths-5e:A5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Utiliser l’opposé et la distance à zéro (valeur absolue) d’un nombre relatif ; comparer et ranger des relatifs.',
    'Additionner et soustraire des nombres relatifs et calculer une somme algébrique.',
    'Multiplier et diviser des nombres relatifs avec la règle des signes, y compris pour une puissance.',
    'Utiliser la distributivité et résoudre une équation simple.',
  ],
  prerequis: ['Nombres relatifs de 6e : droite graduée, opposé, comparaison.', 'Puissances (chapitre A1).'],
  cours: [
    {
      titre: '1. Opposé, distance à zéro, comparaison',
      texte: `Deux nombres **opposés** sont à la même distance de 0, de part et d’autre : l’opposé de −3,5 est 3,5 et l’opposé de 7 est −7. L’opposé de l’opposé d’un nombre est ce nombre.

La **distance à zéro** d’un nombre relatif, appelée aussi **valeur absolue**, est le nombre sans son signe : $|-4| = 4$ et $|2{,}5| = 2{,}5$.

Comparer : un nombre négatif est plus petit qu’un nombre positif. Entre deux négatifs, le plus petit est le plus éloigné de 0 : −7 < −2.`,
    },
    {
      titre: '2. Addition, soustraction, somme algébrique',
      texte: `- **Même signe** : on additionne les distances à zéro et on garde le signe. (−3) + (−5) = −8.
- **Signes contraires** : on soustrait les distances à zéro et on prend le signe du nombre le plus éloigné de 0. (−7) + (+4) = −3 et (+6) + (−2) = +4.

**Soustraire un nombre, c’est ajouter son opposé** : (+3) − (−5) = (+3) + (+5) = +8.

Dans une **somme algébrique** comme 5 − 8 + 2 − 4, on peut regrouper les termes positifs (5 + 2 = 7) et les termes négatifs (−8 − 4 = −12), puis calculer 7 − 12 = −5.`,
    },
    {
      titre: '3. Multiplication, division et règle des signes',
      texte: `Le produit (ou le quotient) de deux nombres relatifs :
- de **même signe** est positif : (−3) × (−4) = +12 et (−15) : (−5) = +3 ;
- de **signes contraires** est négatif : (−2,5) × 4 = −10 et (−12) : (+3) = −4.

Avec plusieurs facteurs, le produit est positif si le nombre de facteurs négatifs est pair, négatif s’il est impair. Pour les puissances : (−2)³ = −8 et (−3)² = 9.`,
    },
    {
      titre: '4. Distributivité et équations',
      texte: `**Distributivité** : $k \\times (a + b) = k \\times a + k \\times b$. Par exemple −2 × (3 + 5) = −2 × 3 + (−2) × 5 = −16. Lue de droite à gauche, l’égalité permet de **factoriser**.

**Équation** : trouver le nombre $x$ qui rend une égalité vraie.
- $x + 7 = 3$ : on soustrait 7 aux deux membres, $x = 3 - 7$, donc $x = -4$.
- $2 \\times x = -10$ : on divise les deux membres par 2, donc $x = -5$.

On vérifie en remplaçant : −4 + 7 = 3 et 2 × (−5) = −10.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Opposé et distance à zéro', texte: 'Deux nombres opposés sont à la même distance de 0. La distance à zéro (valeur absolue) est le nombre sans son signe.' },
    { type: 'regle', titre: 'Addition', texte: 'Même signe : on additionne les distances à zéro. Signes contraires : on les soustrait et on prend le signe du plus éloigné de 0.' },
    { type: 'methode', titre: 'Soustraction', texte: 'Soustraire un nombre, c’est ajouter son opposé.' },
    { type: 'regle', titre: 'Règle des signes', texte: 'Produit ou quotient de deux nombres de même signe : positif. De signes contraires : négatif.' },
  ],
  visualisations: [
    {
      widget: 'droite-graduee',
      titre: 'Opposés et distance à zéro',
      consigne: 'Place le point sur −3, puis sur son opposé : à quelle distance de 0 sont-ils ? Zoome pour placer −2,5.',
      props: { min: -5, max: 5, pas: 1, valeur: -3, zoomMax: 2 },
    },
    {
      widget: 'arbre-calcul',
      titre: 'Calculer avec la règle des signes',
      consigne: 'Suis le calcul pas à pas, puis écris tes propres calculs avec des relatifs entre parenthèses.',
      props: { expression: '(−3) × (−4) + (−15) : (+5)' },
    },
  ],
  exemples: [
    {
      titre: 'Une somme algébrique',
      enonce: 'Calcule A = −3 + 8 − 12 + 5 − 1.',
      etapes: ['Les termes positifs : 8 + 5 = 13.', 'Les termes négatifs : −3 − 12 − 1 = −16.', 'On regroupe : 13 − 16 = −3.'],
      conclusion: 'A = **−3**.',
    },
    {
      titre: 'La règle des signes',
      enonce: 'Calcule B = (−2) × (−5) × (−3) et C = (−24) : (−6).',
      etapes: ['B a trois facteurs négatifs, un nombre impair : B est négatif. 2 × 5 × 3 = 30.', 'C est le quotient de deux négatifs : C est positif. 24 : 6 = 4.'],
      conclusion: 'B = **−30** et C = **4**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule (−7) + (+12).',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['Signes contraires : on soustrait les distances à zéro, 12 − 7 = 5.', '+12 est plus éloigné de 0 : le résultat est positif, **5**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule (−4) × (+2,5).',
      reponse: { type: 'nombre', valeur: -10 },
      corrige: ['Signes contraires : le produit est négatif.', '4 × 2,5 = 10, donc le produit vaut **−10**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule (+3) − (−9) + (−5).',
      reponse: { type: 'nombre', valeur: 7 },
      corrige: ['Soustraire −9, c’est ajouter +9 : (+3) + (+9) + (−5).', '3 + 9 = 12, puis 12 − 5 = 7. Le résultat est **7**.'],
    },
    {
      niveau: 2,
      enonce: 'Quel est le plus petit des nombres −2,5 ; 1,8 ; −3 ; 0 et −0,5 ?',
      reponse: { type: 'nombre', valeur: -3 },
      corrige: ['Les négatifs sont plus petits que 0 et que 1,8.', 'Parmi −2,5, −3 et −0,5, le plus éloigné de 0 est −3 : le plus petit est **−3**.'],
    },
    {
      niveau: 3,
      enonce: 'La température d’un congélateur est de −18 °C. On le débranche : elle monte de 12 °C. On le rebranche : elle baisse de 9 °C. Quelle est alors la température (en °C) ?',
      reponse: { type: 'nombre', valeur: -15 },
      indice: 'Monter de 12 °C, c’est ajouter 12 ; baisser de 9 °C, c’est soustraire 9.',
      corrige: ['On calcule −18 + 12 − 9.', '−18 + 12 = −6, puis −6 − 9 = −15.', 'La température est de **−15 °C**.'],
    },
    {
      niveau: 3,
      enonce: 'Trouve le nombre $x$ tel que $x + 6{,}5 = 2$.',
      reponse: { type: 'nombre', valeur: -4.5 },
      corrige: ['On soustrait 6,5 aux deux membres : $x = 2 - 6{,}5$.', 'Donc $x = -4{,}5$. Vérification : −4,5 + 6,5 = 2.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi le produit (−3) × (−4) est-il positif ?',
      reponse: 'Multiplier par un nombre négatif change le signe : (−3) × (−4) est l’opposé de 3 × (−4) = −12. C’est donc +12.',
    },
    { question: 'La somme de deux nombres négatifs peut-elle être positive ?', reponse: 'Non : on additionne leurs distances à zéro et on garde le signe −.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le signe d’une puissance',
    objectif: 'Découvrir, avec l’arbre de calcul, le signe d’une puissance d’un nombre négatif.',
    consignes: [
      'Suis le calcul (−2)³ + (−2)⁴ pas à pas : quel est le signe de chaque puissance ?',
      'Écris (−1)⁵ puis (−1)⁶ : que remarques-tu ?',
      'Écris −2² sans parenthèses : que te répond l’arbre de calcul ?',
    ],
    visualisation: { widget: 'arbre-calcul', titre: 'Ton arbre de calcul', props: { expression: '(−2)³ + (−2)⁴' } },
    questions: [
      { question: 'Quel est le signe de (−2)³ et de (−2)⁴ ?', reponse: '(−2)³ = −8 est négatif (trois facteurs négatifs) et (−2)⁴ = 16 est positif (quatre facteurs négatifs).' },
      { question: 'Pourquoi faut-il des parenthèses pour élever −2 au carré ?', reponse: 'Sans parenthèses, −2² désigne l’opposé de 2², c’est-à-dire −4. Le carré de −2 s’écrit (−2)² et vaut 4.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: '(−6) + (+2) est égal à :', options: ['−8', '−4', '+4', '+8'], correct: 1, explication: 'Signes contraires : 6 − 2 = 4, avec le signe de −6, plus éloigné de 0.' },
    { question: '(−5) × (−6) est égal à :', options: ['−30', '+30', '−11', '+11'], correct: 1, explication: 'Deux facteurs de même signe : le produit est positif, 5 × 6 = 30.' },
    { question: 'Le plus petit de ces nombres est :', options: ['−1,5', '−2', '0', '−0,8'], correct: 1, explication: 'Parmi les négatifs, le plus petit est le plus éloigné de 0.' },
    { question: '(+4) − (−3) est égal à :', options: ['+1', '+7', '−7', '−1'], correct: 1, explication: 'Soustraire −3, c’est ajouter +3 : 4 + 3 = 7.' },
  ],
  references: references('Nombres décimaux relatifs', 'mathematique_5e_4'),
};

export default A5;
