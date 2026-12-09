// Mathématiques 4e, G4 : Triangle rectangle.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G4 = {
  ref: 'maths-4e:G4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître le vocabulaire du triangle rectangle et la propriété de son cercle circonscrit.',
    'Utiliser le théorème de Pythagore pour calculer une longueur.',
    'Utiliser la réciproque du théorème de Pythagore pour démontrer qu’un triangle est rectangle (ou ne l’est pas).',
    'Calculer la hauteur relative à l’hypoténuse avec les aires.',
  ],
  prerequis: ['Carré d’un nombre ; aire d’un triangle (6e).', 'Cercle circonscrit et médiatrices (G3).'],
  cours: [
    {
      titre: '1. Vocabulaire et cercle circonscrit',
      texte: `Dans un triangle ABC rectangle en A, le côté [BC], opposé à l’angle droit, est l’**hypoténuse** : c’est le plus grand côté. Les côtés [AB] et [AC] sont les côtés de l’angle droit.

**Propriété** : le centre du cercle circonscrit à un triangle rectangle est le **milieu de l’hypoténuse**. Si O est le milieu de [BC], alors $OA = OB = OC = \\frac{BC}{2}$.

**Réciproque** : si un triangle est inscrit dans un cercle qui a pour diamètre l’un de ses côtés, il est rectangle ; l’angle droit est opposé à ce diamètre.`,
    },
    {
      titre: '2. Le théorème de Pythagore',
      texte: `**Théorème** : si un triangle ABC est rectangle en A, alors $BC^2 = AB^2 + AC^2$. Le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.

Avec des aires : l’aire du carré construit sur l’hypoténuse est égale à la somme des aires des carrés construits sur les côtés de l’angle droit.

Exemple : ABC rectangle en A, AB = 6 cm, AC = 8 cm. $BC^2 = 6^2 + 8^2 = 36 + 64 = 100$. BC est le nombre positif dont le carré vaut 100 : BC = 10 cm.

Quand le carré n’est pas un carré parfait, on lit une valeur approchée avec la touche √ de la calculatrice : si $BC^2 = 13$, alors BC ≈ 3,6 cm.`,
    },
    {
      titre: '3. Calculer un côté de l’angle droit',
      texte: `Si l’on connaît l’hypoténuse et un côté, on isole le carré cherché.

Exemple : EFG rectangle en G, EF = 13 cm et FG = 5 cm. L’hypoténuse est [EF] : $EF^2 = EG^2 + FG^2$, donc $EG^2 = 13^2 - 5^2 = 169 - 25 = 144$, et EG = 12 cm.`,
    },
    {
      titre: '4. La réciproque du théorème de Pythagore',
      texte: `**Réciproque** : si, dans un triangle ABC, $BC^2 = AB^2 + AC^2$, alors le triangle est **rectangle en A**.

Méthode : on repère le plus grand côté, on calcule séparément son carré et la somme des carrés des deux autres côtés, puis on compare.
- S’ils sont égaux, le triangle est rectangle (le sommet de l’angle droit est opposé au plus grand côté).
- S’ils sont différents, le triangle n’est pas rectangle (sinon l’égalité de Pythagore serait vraie).

Exemple : côtés 20 cm, 21 cm et 29 cm. $29^2 = 841$ et $20^2 + 21^2 = 400 + 441 = 841$ : le triangle est rectangle.`,
    },
    {
      titre: '5. La hauteur relative à l’hypoténuse',
      texte: `Dans le triangle ABC rectangle en A, soit H le pied de la hauteur issue de A. On calcule l’aire de deux façons :
$\\text{aire} = \\frac{AB \\times AC}{2}$ et $\\text{aire} = \\frac{BC \\times AH}{2}$, donc $AH = \\frac{AB \\times AC}{BC}$.

Avec AB = 6 cm, AC = 8 cm et BC = 10 cm : AH = 6 × 8 : 10 = 4,8 cm.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Hypoténuse', texte: 'Le côté opposé à l’angle droit ; c’est le plus grand côté du triangle rectangle.' },
    { type: 'propriete', titre: 'Cercle circonscrit', texte: 'Son centre est le milieu de l’hypoténuse.' },
    { type: 'propriete', titre: 'Théorème de Pythagore', texte: 'Si ABC est rectangle en A, alors BC² = AB² + AC².' },
    { type: 'propriete', titre: 'Réciproque', texte: 'Si BC² = AB² + AC², alors ABC est rectangle en A.' },
    { type: 'formule', titre: 'Hauteur', texte: 'AH = AB × AC ÷ BC, où H est le pied de la hauteur issue de l’angle droit.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Les carrés de Pythagore',
      consigne: 'Déplace B ou C : l’aire du carré vert reste égale à la somme des deux autres. Désactive « Garder l’angle droit » et cherche un autre triangle rectangle.',
      props: { scene: 'pythagore' },
    },
  ],
  exemples: [
    {
      titre: 'La diagonale d’un rectangle',
      enonce: 'Un terrain rectangulaire mesure 40 m sur 30 m. Quelle est la longueur de sa diagonale ?',
      etapes: [
        'La diagonale partage le rectangle en deux triangles rectangles ; elle en est l’hypoténuse.',
        'D’après le théorème de Pythagore : $d^2 = 40^2 + 30^2 = 1\\,600 + 900 = 2\\,500$.',
        'Le nombre positif dont le carré est 2 500 est 50.',
      ],
      conclusion: 'La diagonale mesure 50 m.',
    },
    {
      titre: 'Le triangle est-il rectangle ?',
      enonce: 'Un triangle RST a pour côtés RS = 7 cm, ST = 9 cm et RT = 11 cm. Est-il rectangle ?',
      etapes: [
        'Le plus grand côté est [RT] : $RT^2 = 121$.',
        '$RS^2 + ST^2 = 49 + 81 = 130$.',
        '121 et 130 sont différents.',
      ],
      conclusion: 'L’égalité de Pythagore n’est pas vérifiée : le triangle RST n’est pas rectangle.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'ABC est rectangle en B. Quelle égalité est juste ?',
      reponse: { type: 'choix', options: ['AB² + BC² = AC²', 'AB² + AC² = BC²', 'AC² + BC² = AB²', 'AB + BC = AC'], correct: 0 },
      corrige: ['L’angle droit est en B : l’hypoténuse est le côté opposé, [AC].', 'Donc **AB² + BC² = AC²**.'],
    },
    {
      niveau: 1,
      enonce: 'Un triangle est rectangle ; les côtés de l’angle droit mesurent 9 cm et 12 cm. Combien mesure l’hypoténuse (en cm) ?',
      reponse: { type: 'nombre', valeur: 15 },
      corrige: ['9² + 12² = 81 + 144 = 225.', 'Le nombre positif dont le carré est 225 est **15**.'],
    },
    {
      niveau: 2,
      enonce: 'Une échelle de 5 m est posée contre un mur vertical ; son pied est à 1,4 m du mur. À quelle hauteur (en m) touche-t-elle le mur ?',
      reponse: { type: 'nombre', valeur: 4.8 },
      corrige: ['Le mur, le sol et l’échelle forment un triangle rectangle d’hypoténuse 5 m.', 'h² = 5² − 1,4² = 25 − 1,96 = 23,04.', 'h = **4,8 m**, car 4,8² = 23,04.'],
    },
    {
      niveau: 2,
      enonce: 'Un triangle a des côtés de 1,5 cm, 2 cm et 2,5 cm. Est-il rectangle ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 0 },
      corrige: ['Plus grand côté : 2,5² = 6,25.', '1,5² + 2² = 2,25 + 4 = 6,25.', 'L’égalité est vraie : d’après la réciproque, le triangle est **rectangle**.'],
    },
    {
      niveau: 3,
      enonce: 'EFG est rectangle en E avec EF = 5 cm et EG = 12 cm. Calcule la hauteur EH issue de E (en cm, au dixième près).',
      reponse: { type: 'nombre', valeur: 4.6, tolerance: 0.05 },
      indice: 'Calcule d’abord FG, puis écris l’aire de deux façons.',
      corrige: ['FG² = 5² + 12² = 25 + 144 = 169, donc FG = 13 cm.', 'EH = EF × EG ÷ FG = 60 ÷ 13.', 'EH ≈ **4,6 cm**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi le théorème de Pythagore ne s’applique-t-il qu’aux triangles rectangles ?',
      reponse: 'Parce que l’égalité BC² = AB² + AC² n’est vraie que si l’angle en A est droit : si l’angle est aigu, BC² est plus petit que AB² + AC² ; s’il est obtus, il est plus grand.',
    },
    {
      question: 'À quoi sert la réciproque, et à quoi sert le théorème ?',
      reponse: 'Le théorème part d’un triangle rectangle et sert à calculer une longueur. La réciproque part de trois longueurs et sert à démontrer qu’un triangle est rectangle.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Retrouver l’angle droit',
    objectif: 'Utiliser la réciproque de Pythagore sur la planche.',
    consignes: [
      'Désactive « Garder l’angle droit en A ».',
      'Déplace les points pour obtenir un triangle dont les carrés vérifient l’égalité de Pythagore.',
      'Vérifie alors l’angle dans le tableau de mesures.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'pythagore', options: { rectangle: false } } },
    questions: [
      { question: 'Un triangle de côtés 3 cm, 4 cm et 5 cm est-il rectangle ?', reponse: 'Oui : 5² = 25 et 3² + 4² = 9 + 16 = 25.' },
      { question: 'Où est alors l’angle droit ?', reponse: 'Au sommet opposé au plus grand côté, celui de 5 cm.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le théorème de Pythagore se vérifie avec les carrés de la planche de géométrie de la partie 6 ; une scène 3D n’apporterait rien de plus pour ce chapitre.',
  quiz: [
    {
      question: 'Dans un triangle rectangle, l’hypoténuse est :',
      options: ['le plus petit côté', 'le côté opposé à l’angle droit', 'la hauteur', 'un côté de l’angle droit'],
      correct: 1,
      explication: 'L’hypoténuse est opposée à l’angle droit ; c’est le plus grand côté.',
    },
    {
      question: 'Les côtés de l’angle droit mesurent 5 cm et 12 cm. L’hypoténuse mesure :',
      options: ['17 cm', '13 cm', '7 cm', '169 cm'],
      correct: 1,
      explication: '5² + 12² = 169 et 13² = 169.',
    },
    {
      question: 'Le centre du cercle circonscrit à un triangle rectangle est :',
      options: ['le sommet de l’angle droit', 'le milieu de l’hypoténuse', 'le centre de gravité', 'hors du cercle'],
      correct: 1,
      explication: 'L’hypoténuse est un diamètre de ce cercle.',
    },
  ],
  references: references('Triangle rectangle', 'G4'),
};

export default G4;
