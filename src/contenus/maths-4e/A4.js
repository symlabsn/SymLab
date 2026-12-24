// Mathématiques 4e, A4 : Inéquations et systèmes de deux inéquations à une inconnue.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A4 = {
  ref: 'maths-4e:A4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Traduire une phrase par une inéquation et tester si un nombre est solution.',
    'Résoudre dans ℚ une inéquation du premier degré à une inconnue, en changeant le sens quand on multiplie ou divise par un nombre négatif.',
    'Représenter les solutions sur une droite graduée et les écrire sous forme d’intervalle.',
    'Résoudre un système de deux inéquations à une inconnue.',
  ],
  prerequis: ['Ordre et opérations dans ℚ (A1).', 'Résolution des équations du premier degré (A3).'],
  cours: [
    {
      titre: '1. Inéquation et solutions',
      texte: `Une **inéquation** est une inégalité ($<$, $>$, $\\le$ ou $\\ge$) qui contient une inconnue. Exemple : « le double d’un nombre augmenté de 1 est inférieur à 7 » se traduit par $2x + 1 < 7$.

Un nombre est **solution** si l’inégalité est vraie quand on remplace l’inconnue par ce nombre. Pour $x = 2$ : $2 \\times 2 + 1 = 5$ et $5 < 7$, donc 2 est solution. Pour $x = 3$ : $2 \\times 3 + 1 = 7$, et 7 n’est pas strictement inférieur à 7 : 3 n’est pas solution.

En général, une inéquation a une **infinité** de solutions.`,
    },
    {
      titre: '2. Les règles de résolution',
      texte: `- On peut **ajouter ou retrancher** un même nombre (ou un même terme en $x$) aux deux membres : le **sens ne change pas**.
- On peut **multiplier ou diviser** les deux membres par un même nombre **positif** non nul : le **sens ne change pas**.
- Si on multiplie ou divise par un nombre **négatif**, le **sens de l’inégalité change** : $<$ devient $>$, $\\le$ devient $\\ge$.

Exemple : $-3x \\le 12$. On divise par −3, nombre négatif : $x \\ge -4$.`,
    },
    {
      titre: '3. Représenter et écrire les solutions',
      texte: `On colorie les solutions sur une droite graduée. À la borne, un **crochet tourné vers les solutions** indique qu’elle est comprise ($\\le$ ou $\\ge$) ; un crochet tourné vers l’extérieur indique qu’elle est exclue ($<$ ou $>$).

On écrit aussi les solutions sous forme d’**intervalle** :
- $x < 3$ : $]-\\infty\\,;\\,3[$ ;
- $x \\ge -4$ : $[-4\\,;\\,+\\infty[$ ;
- $-2 < x \\le 5$ : $]-2\\,;\\,5]$.

Le symbole ∞ se lit « infini » ; le crochet est toujours ouvert de son côté.`,
    },
    {
      titre: '4. Systèmes de deux inéquations',
      texte: `Résoudre un **système** de deux inéquations, c’est trouver les nombres qui vérifient **les deux à la fois**.

Méthode : on résout chaque inéquation, on représente les deux ensembles de solutions sur la même droite graduée, puis on garde la partie **commune** (l’intersection).

Exemple : $x + 2 > 1$ donne $x > -1$ ; $x - 1 < 10$ donne $x < 11$. Les solutions du système sont les nombres tels que $-1 < x < 11$, soit l’intervalle $]-1\\,;\\,11[$.

Si les deux ensembles n’ont aucun nombre en commun, le système n’a pas de solution.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Solution d’une inéquation', texte: 'Nombre qui rend l’inégalité vraie quand on le met à la place de l’inconnue.' },
    { type: 'regle', titre: 'Changement de sens', texte: 'Multiplier ou diviser les deux membres par un nombre négatif change le sens de l’inégalité.' },
    { type: 'regle', titre: 'Sens conservé', texte: 'Ajouter ou retrancher un même nombre, multiplier ou diviser par un nombre positif non nul : le sens ne change pas.' },
    { type: 'methode', titre: 'Système', texte: 'Résoudre chaque inéquation, puis prendre les nombres communs aux deux ensembles de solutions.' },
  ],
  visualisations: [
    {
      widget: 'intervalles',
      titre: 'Résoudre une inéquation pas à pas',
      consigne: 'Règle a, b, c, d et le signe. Repère l’étape où l’on divise par un nombre négatif, puis teste quelques nombres avec le curseur.',
      props: { mode: 'resoudre', a: -3, b: 5, signe: '>=', c: 4, d: -1 },
    },
    {
      widget: 'intervalles',
      titre: 'Système de deux inéquations',
      consigne: 'Compare les solutions de (1), celles de (2) et la partie commune. Change de système.',
      props: { mode: 'systeme' },
    },
  ],
  exemples: [
    {
      titre: 'Une inéquation où le sens change',
      enonce: 'Résous 4 − 5x > 2x + 18 et représente les solutions.',
      etapes: [
        'On retranche $2x$ aux deux membres : $4 - 7x > 18$.',
        'On retranche 4 : $-7x > 14$.',
        'On divise par −7, nombre négatif, donc le sens change : $x < -2$.',
        'Sur la droite graduée, on colorie à gauche de −2, avec un crochet tourné vers l’extérieur (−2 est exclu).',
      ],
      conclusion: 'Les solutions sont les nombres strictement inférieurs à −2 : x ∈ ]−∞ ; −2[.',
    },
    {
      titre: 'Un système',
      enonce: 'Résous le système formé de 3x − 1 ≤ 8 et 2x + 7 > 1.',
      etapes: [
        'Première inéquation : $3x \\le 9$, donc $x \\le 3$.',
        'Seconde inéquation : $2x > -6$, donc $x > -3$.',
        'On garde les nombres qui vérifient les deux : $-3 < x \\le 3$.',
      ],
      conclusion: 'Les solutions du système sont les nombres de l’intervalle ]−3 ; 3].',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le nombre −1 est-il solution de 3x + 5 ≥ 2 ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 0 },
      corrige: ['Pour x = −1 : 3 × (−1) + 5 = 2.', 'L’inégalité 2 ≥ 2 est vraie (supérieur **ou égal**) : **oui**, −1 est solution.'],
    },
    {
      niveau: 1,
      enonce: 'On résout −2x < 8. Quelle est la bonne conclusion ?',
      reponse: { type: 'choix', options: ['x < −4', 'x > −4', 'x < 4', 'x > 4'], correct: 1 },
      corrige: ['On divise par −2, nombre négatif : le sens change.', '8 : (−2) donne −4, donc **x > −4**.'],
    },
    {
      niveau: 2,
      enonce: 'Résous 5x − 3 ≤ 2x + 9. Quel est le plus grand nombre solution ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['On retranche 2x : 3x − 3 ≤ 9 ; on ajoute 3 : 3x ≤ 12.', 'On divise par 3 (positif) : x ≤ 4. Le plus grand nombre solution est **4**.'],
    },
    {
      niveau: 2,
      enonce: 'Quel est le plus petit nombre entier solution du système formé de x + 4 > 1 et 2x ≤ 10 ?',
      reponse: { type: 'nombre', valeur: -2 },
      corrige: ['x + 4 > 1 donne x > −3 ; 2x ≤ 10 donne x ≤ 5.', 'Les solutions sont les nombres tels que −3 < x ≤ 5. −3 est exclu : le plus petit entier solution est **−2**.'],
    },
    {
      niveau: 3,
      enonce: 'Un taxi demande 500 F de prise en charge plus 250 F par kilomètre. Avec 3 000 F, quel est le nombre maximal de kilomètres que l’on peut parcourir ?',
      reponse: { type: 'nombre', valeur: 10 },
      indice: 'Appelle x le nombre de kilomètres et écris que le prix ne dépasse pas 3 000 F.',
      corrige: ['Prix : 500 + 250x ≤ 3 000.', '250x ≤ 2 500, donc x ≤ 10.', 'On peut parcourir au plus **10 km**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi le sens change-t-il quand on multiplie par un nombre négatif ?',
      reponse: 'Parce que multiplier par un négatif « retourne » la droite graduée : 2 < 5 mais −2 > −5. L’ordre des nombres est inversé.',
    },
    {
      question: 'Quelle différence entre les solutions de x < 4 et de x ≤ 4 ?',
      reponse: 'Seul le nombre 4 change : il est solution de x ≤ 4 mais pas de x < 4. Sur la droite, le crochet en 4 est tourné vers les solutions dans le second cas.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le piège du signe négatif',
    objectif: 'Voir quand le sens de l’inégalité change.',
    consignes: [
      'Règle l’inéquation 2x + 1 < 7 (a = 2, b = 1, c = 0, d = 7) : lis les étapes.',
      'Change seulement a en −2 : quelle étape change, et comment ?',
      'Teste les nombres 0 et 5 dans les deux cas avec le curseur.',
    ],
    visualisation: { widget: 'intervalles', titre: 'Ton inéquation', props: { mode: 'resoudre', a: 2, b: 1, signe: '<', c: 0, d: 7 } },
    questions: [
      { question: 'Quelles sont les solutions de 2x + 1 < 7 ? Et de −2x + 1 < 7 ?', reponse: 'x < 3 pour la première ; pour la seconde, −2x < 6 donne x > −3 : le sens a changé.' },
      { question: '0 est-il solution des deux inéquations ?', reponse: 'Oui : 2 × 0 + 1 = 1 et 1 < 7 ; de même pour la seconde.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Si a < b, alors :',
      options: ['−a < −b', '−a > −b', 'a − 1 > b − 1', '2a > 2b'],
      correct: 1,
      explication: 'Multiplier par −1 change le sens : −a > −b.',
    },
    {
      question: 'L’intervalle des nombres x tels que x ≥ 2 s’écrit :',
      options: [']2 ; +∞[', '[2 ; +∞[', ']−∞ ; 2]', ']−∞ ; 2['],
      correct: 1,
      explication: '2 est compris : le crochet est tourné vers les solutions, [2 ; +∞[.',
    },
    {
      question: 'Le système formé de x > 4 et x < 1 :',
      options: ['a pour solutions 1 < x < 4', 'a une infinité de solutions', 'n’a pas de solution', 'a pour solution 2,5'],
      correct: 2,
      explication: 'Aucun nombre n’est à la fois plus grand que 4 et plus petit que 1.',
    },
  ],
  references: references('Inéquations et systèmes de deux inéquations à une inconnue', 'A4'),
};

export default A4;
