// Mathématiques 4e, A3 : Équations à une inconnue.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A3 = {
  ref: 'maths-4e:A3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Savoir ce qu’est une équation, une inconnue et une solution ; tester si un nombre est solution.',
    'Résoudre dans ℚ une équation du premier degré à une inconnue, y compris avec des fractions.',
    'Mettre un problème en équation, le résoudre et vérifier la réponse.',
  ],
  prerequis: ['Calcul avec les rationnels (A1).', 'Réduire une expression et supprimer des parenthèses (A2).'],
  cours: [
    {
      titre: '1. Équation, inconnue, solution',
      texte: `Une **équation** est une égalité qui contient une lettre, l’**inconnue**, dont on cherche la valeur. Par exemple $3x + 4 = x + 10$.

Un nombre est **solution** de l’équation si l’égalité est vraie quand on remplace l’inconnue par ce nombre. Pour $x = 3$ : $3 \\times 3 + 4 = 13$ et $3 + 10 = 13$, donc 3 est solution. Pour $x = 2$ : $3 \\times 2 + 4 = 10$ et $2 + 10 = 12$. Les deux membres sont différents, donc 2 n’est pas solution.

**Résoudre** une équation, c’est trouver toutes ses solutions.`,
    },
    {
      titre: '2. Les deux règles de la balance',
      texte: `Une équation ressemble à une balance en équilibre : on garde l’équilibre en faisant **la même opération sur les deux membres**.

- On peut **ajouter ou retrancher** un même nombre (ou un même terme en $x$) aux deux membres.
- On peut **multiplier ou diviser** les deux membres par un même nombre **non nul**.

Ces règles donnent une équation qui a les mêmes solutions que la première.`,
    },
    {
      titre: '3. Résoudre ax + b = cx + d',
      texte: `Méthode : on regroupe les termes en $x$ dans un membre et les nombres dans l’autre, on réduit, puis on divise par le coefficient de $x$.

Exemple : $5x - 3 = 2x + 9$.
- On retranche $2x$ aux deux membres : $3x - 3 = 9$.
- On ajoute 3 aux deux membres : $3x = 12$.
- On divise par 3 : $x = 4$.

Vérification : $5 \\times 4 - 3 = 17$ et $2 \\times 4 + 9 = 17$. La solution est 4.

Cas particuliers : si les $x$ disparaissent, il reste une égalité entre deux nombres. Si elle est fausse (par exemple 0 d’un côté et 5 de l’autre), l’équation n’a **pas de solution** ; si elle est vraie (0 des deux côtés), **tout nombre** est solution.`,
    },
    {
      titre: '4. Équations avec des fractions',
      texte: `Quand il y a des dénominateurs, on peut multiplier les deux membres par un multiple commun des dénominateurs pour s’en débarrasser.

Exemple : $\\frac{x}{2} + \\frac{1}{3} = \\frac{3}{4}$. On multiplie par 12 : $6x + 4 = 9$, donc $6x = 5$ et $x = \\frac{5}{6}$.

La solution peut être un rationnel non décimal : on la laisse alors sous forme de fraction irréductible.`,
    },
    {
      titre: '5. Mettre un problème en équation',
      texte: `1. **Choisir l’inconnue** : écrire clairement ce que représente $x$.
2. **Traduire** l’énoncé par une équation.
3. **Résoudre** l’équation.
4. **Vérifier** et **répondre** à la question par une phrase, avec l’unité.

Exemple : Awa a 3 fois l’âge de son frère ; dans 10 ans, elle aura le double de son âge. Si $x$ est l’âge du frère, Awa a $3x$ ans et $3x + 10 = 2(x + 10)$, soit $3x + 10 = 2x + 20$, donc $x = 10$. Le frère a 10 ans et Awa 30 ans ; dans 10 ans, 40 est bien le double de 20.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Solution', texte: 'Un nombre est solution d’une équation si l’égalité est vraie quand on remplace l’inconnue par ce nombre.' },
    { type: 'regle', titre: 'Règles de transformation', texte: 'On peut ajouter (ou retrancher) un même nombre aux deux membres, et multiplier (ou diviser) les deux membres par un même nombre non nul.' },
    { type: 'methode', titre: 'Résoudre ax + b = cx + d', texte: 'Regrouper les x d’un côté et les nombres de l’autre, réduire, diviser par le coefficient de x, puis vérifier.' },
    { type: 'methode', titre: 'Problème', texte: 'Choisir l’inconnue, mettre en équation, résoudre, vérifier, conclure par une phrase.' },
  ],
  visualisations: [
    {
      widget: 'balance',
      titre: 'La balance des équations',
      consigne: 'Choisis une équation et fais la même opération sur les deux plateaux jusqu’à lire x. Puis essaie des valeurs de x avec le curseur.',
      props: { equations: [[3, 4, 1, 10], [2, 5, 0, 11], [5, 2, 2, 14]] },
    },
  ],
  exemples: [
    {
      titre: 'Une équation avec des parenthèses',
      enonce: 'Résous 4(x − 2) = 3 − (x + 1).',
      etapes: [
        'On développe : $4x - 8 = 3 - x - 1$, donc $4x - 8 = 2 - x$.',
        'On ajoute $x$ aux deux membres : $5x - 8 = 2$.',
        'On ajoute 8 : $5x = 10$, puis on divise par 5 : $x = 2$.',
        'Vérification : $4 \\times (2 - 2) = 0$ et $3 - (2 + 1) = 0$.',
      ],
      conclusion: 'La solution est 2.',
    },
    {
      titre: 'Un problème de partage',
      enonce: 'Trois amis se partagent 13 500 F : Moussa reçoit 1 500 F de plus que Fatou, et Ibou le double de Fatou. Combien reçoit Fatou ?',
      etapes: [
        'Soit $x$ la part de Fatou, en francs. Moussa reçoit $x + 1\\,500$ et Ibou $2x$.',
        'Équation : $x + (x + 1\\,500) + 2x = 13\\,500$, soit $4x + 1\\,500 = 13\\,500$.',
        '$4x = 12\\,000$, donc $x = 3\\,000$.',
        'Vérification : 3 000 + 4 500 + 6 000 = 13 500.',
      ],
      conclusion: 'Fatou reçoit 3 000 F, Moussa 4 500 F et Ibou 6 000 F.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le nombre 5 est-il solution de 2x − 3 = x + 2 ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 0 },
      corrige: ['Pour x = 5 : 2 × 5 − 3 = 7 et 5 + 2 = 7.', 'Les deux membres sont égaux : **oui**, 5 est solution.'],
    },
    {
      niveau: 1,
      enonce: 'Résous 7x + 4 = 25.',
      reponse: { type: 'nombre', valeur: 3 },
      corrige: ['On retranche 4 : 7x = 21.', 'On divise par 7 : **x = 3**. Vérification : 7 × 3 + 4 = 25.'],
    },
    {
      niveau: 2,
      enonce: 'Résous 6 − 3x = x + 18.',
      reponse: { type: 'nombre', valeur: -3 },
      corrige: ['On retranche x : 6 − 4x = 18.', 'On retranche 6 : −4x = 12, puis on divise par −4 : **x = −3**.', 'Vérification : 6 − 3 × (−3) = 15 et −3 + 18 = 15.'],
    },
    {
      niveau: 2,
      enonce: 'Résous 2x/3 − 1 = x/4 + 4 (tu peux donner une fraction).',
      reponse: { type: 'nombre', valeur: 12 },
      corrige: ['On multiplie par 12 : 8x − 12 = 3x + 48.', '5x = 60, donc **x = 12**.', 'Vérification : 2 × 12 : 3 − 1 = 7 et 12 : 4 + 4 = 7.'],
    },
    {
      niveau: 2,
      enonce: 'Combien de solutions a l’équation 3(x + 2) = 3x + 5 ?',
      reponse: { type: 'choix', options: ['Aucune', 'Une seule', 'Une infinité'], correct: 0 },
      corrige: ['On développe : 3x + 6 = 3x + 5.', 'En retranchant 3x, il reste 6 à gauche et 5 à droite : l’égalité est fausse quel que soit x, l’équation n’a **aucune** solution.'],
    },
    {
      niveau: 3,
      enonce: 'Un rectangle a un périmètre de 46 cm et sa longueur mesure 5 cm de plus que sa largeur. Quelle est sa largeur (en cm) ?',
      reponse: { type: 'nombre', valeur: 9 },
      indice: 'Appelle x la largeur : la longueur vaut x + 5.',
      corrige: ['Périmètre : 2(x + x + 5) = 46, soit 4x + 10 = 46.', '4x = 36, donc **x = 9** : la largeur mesure 9 cm et la longueur 14 cm.', 'Vérification : 2 × (9 + 14) = 46.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi n’a-t-on pas le droit de multiplier les deux membres par 0 ?',
      reponse: 'Parce qu’on obtiendrait 0 = 0 quelle que soit l’équation de départ : on perdrait toute l’information. La nouvelle équation n’aurait plus les mêmes solutions.',
    },
    {
      question: 'À quoi sert la vérification à la fin ?',
      reponse: 'À détecter une erreur de calcul : on remplace l’inconnue par la valeur trouvée dans l’équation de départ, et les deux membres doivent être égaux.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Équilibrer la balance',
    objectif: 'Comprendre les règles de résolution avec une balance.',
    consignes: [
      'Choisis l’équation 5x + 2 = 2x + 14.',
      'Enlève d’abord les boîtes x en trop, puis les masses de 1, puis partage.',
      'Avant de commencer, essaie x = 3 avec le curseur : de quel côté la balance penche-t-elle ?',
    ],
    visualisation: { widget: 'balance', titre: 'Ta balance', props: { equations: [[5, 2, 2, 14], [4, 3, 1, 15]] } },
    questions: [
      { question: 'Quelle est la solution de 5x + 2 = 2x + 14 ?', reponse: 'x = 4 : on obtient 3x + 2 = 14, puis 3x = 12, puis x = 4.' },
      { question: 'Avec x = 3, que montre la balance ?', reponse: 'À gauche 5 × 3 + 2 = 17, à droite 2 × 3 + 14 = 20 : elle penche à droite, donc 3 n’est pas solution.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Pour résoudre 4x = −20, on :',
      options: ['ajoute 4 aux deux membres', 'divise les deux membres par 4', 'multiplie par −20', 'retranche 4'],
      correct: 1,
      explication: 'On divise par 4 : x = −5.',
    },
    {
      question: 'La solution de x − 7 = −2 est :',
      options: ['−9', '9', '5', '−5'],
      correct: 2,
      explication: 'On ajoute 7 aux deux membres : x = −2 + 7 = 5.',
    },
    {
      question: 'L’équation 2x + 1 = 2x + 1 :',
      options: ['n’a pas de solution', 'a pour solution 0', 'a pour solution 1', 'admet tout nombre comme solution'],
      correct: 3,
      explication: 'Les deux membres sont toujours égaux : tout nombre est solution.',
    },
  ],
  references: references('Équations à une inconnue', 'A3'),
};

export default A3;
