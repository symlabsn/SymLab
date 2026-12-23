// Mathématiques 5e, A6 : Représentation graphique d’un tableau de correspondance.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A6 = {
  ref: 'maths-5e:A6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Tracer un repère orthogonal ou orthonormé et y placer des points de coordonnées relatives et décimales.',
    'Lire les coordonnées d’un point dans un repère.',
    'Représenter un tableau de correspondance par des points et interpréter le graphique obtenu.',
  ],
  prerequis: ['Repérage sur une droite et dans le plan (6e).', 'Nombres décimaux relatifs (chapitre A5).'],
  cours: [
    {
      titre: '1. Repère du plan',
      texte: `Un **repère** est formé de deux droites graduées qui se coupent en l’**origine** O : l’**axe des abscisses** (horizontal) et l’**axe des ordonnées** (vertical). Les points I et J donnent l’unité de chaque axe.

- Le repère est **orthogonal** quand les axes sont perpendiculaires.
- Il est **orthonormé** quand, en plus, les deux unités ont la même longueur (OI = OJ).

Dans un repère orthogonal qui n’est pas orthonormé, on choisit une unité différente sur chaque axe, par exemple quand les valeurs à représenter sont très différentes.`,
    },
    {
      titre: '2. Coordonnées d’un point',
      texte: `Un point M est repéré par un couple de nombres relatifs, ses **coordonnées**, écrit M(x ; y) :
- x est l’**abscisse**, lue sur l’axe horizontal ;
- y est l’**ordonnée**, lue sur l’axe vertical.

L’ordre compte : A(2 ; 5) et B(5 ; 2) sont deux points différents. Un point de l’axe des abscisses a pour ordonnée 0 ; un point de l’axe des ordonnées a pour abscisse 0. L’origine a pour coordonnées (0 ; 0).`,
    },
    {
      titre: '3. Tableau de correspondance et graphique',
      texte: `Un **tableau de correspondance** associe à chaque valeur d’une grandeur une valeur d’une autre grandeur : par exemple l’âge d’un bébé (en mois) et sa masse (en kg).

Pour le représenter, on choisit un repère et des unités adaptées, puis on place **un point par colonne** : la valeur de la première ligne en abscisse, celle de la seconde ligne en ordonnée.

Le graphique permet de voir comment une grandeur évolue quand l’autre change. Si les points sont **alignés avec l’origine**, les deux grandeurs sont proportionnelles (chapitre A4). Entre deux points placés, on ne connaît pas les valeurs exactes : le graphique ne donne que les valeurs du tableau.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Abscisse et ordonnée', texte: 'Dans M(x ; y), x est l’abscisse (axe horizontal) et y l’ordonnée (axe vertical).' },
    { type: 'definition', titre: 'Repère orthonormé', texte: 'Axes perpendiculaires et même unité sur les deux axes. Orthogonal : axes perpendiculaires seulement.' },
    { type: 'methode', titre: 'Représenter un tableau', texte: 'Un point par colonne : première ligne en abscisse, seconde ligne en ordonnée, avec des unités adaptées.' },
    { type: 'propriete', titre: 'Proportionnalité', texte: 'Si les points sont alignés avec l’origine, les grandeurs sont proportionnelles.' },
  ],
  visualisations: [
    {
      widget: 'repere-plan',
      titre: 'Placer des points à coordonnées décimales',
      consigne: 'Déplace les points par pas de 0,5. Amène C sur l’axe des ordonnées : que vaut son abscisse ?',
      props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, pas: 0.5, points: [{ nom: 'A', x: 2, y: 3 }, { nom: 'B', x: -3, y: 1.5 }, { nom: 'C', x: -3.5, y: -2.5 }] },
    },
    {
      widget: 'proportionnalite',
      titre: 'Masse d’un bébé selon son âge (valeurs fictives)',
      consigne: 'Les points sont-ils alignés avec l’origine ? La masse est-elle proportionnelle à l’âge ?',
      props: { grandeurs: { x: 'Âge (mois)', y: 'Masse (kg)' }, valeurs: [[0, 3.4], [2, 5.5], [4, 7], [6, 8]] },
    },
  ],
  exemples: [
    {
      titre: 'Placer des points',
      enonce: 'Dans un repère orthonormé, place A(2 ; 3), B(−3 ; 1,5) et C(0 ; −2).',
      etapes: [
        'A : on avance de 2 unités vers la droite sur l’axe des abscisses, puis on monte de 3 unités.',
        'B : 3 unités vers la gauche (abscisse négative), puis 1,5 unité vers le haut.',
        'C : l’abscisse est 0, le point est sur l’axe des ordonnées, 2 unités sous l’origine.',
      ],
      conclusion: 'A est en haut à droite de O, B en haut à gauche et C sur l’axe des ordonnées, sous O.',
    },
    {
      titre: 'Représenter un tableau',
      enonce: 'Un robinet remplit un réservoir. Temps (min) : 0 ; 5 ; 10 ; 15. Volume d’eau (L) : 0 ; 40 ; 80 ; 120. Représente ce tableau et interprète.',
      etapes: [
        'On choisit 1 cm pour 5 minutes en abscisse et 1 cm pour 20 L en ordonnée : le repère est orthogonal.',
        'On place les points (0 ; 0), (5 ; 40), (10 ; 80) et (15 ; 120).',
        'Les points sont alignés avec l’origine : 40 : 5 = 8, 80 : 10 = 8 et 120 : 15 = 8.',
      ],
      conclusion: 'Le volume est proportionnel au temps : le robinet débite **8 L par minute**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle est l’abscisse du point P(−4 ; 2,5) ?',
      reponse: { type: 'nombre', valeur: -4 },
      corrige: ['L’abscisse est la première coordonnée : **−4**.'],
    },
    {
      niveau: 1,
      enonce: 'Un point est placé sur l’axe des abscisses. Quelle est son ordonnée ?',
      reponse: { type: 'nombre', valeur: 0 },
      corrige: ['Sur l’axe des abscisses, on n’est ni au-dessus ni au-dessous de l’origine : l’ordonnée est **0**.'],
    },
    {
      niveau: 2,
      enonce: 'Le point A a pour coordonnées (3 ; −2). Le point B est le symétrique de A par rapport à l’origine O. Quelle est l’abscisse de B ?',
      reponse: { type: 'nombre', valeur: -3 },
      indice: 'O est le milieu de [AB] : les coordonnées de B sont les opposées de celles de A.',
      corrige: ['O est le milieu de [AB] : B a pour coordonnées les opposés de celles de A, soit (−3 ; 2).', 'L’abscisse de B est **−3**.'],
    },
    {
      niveau: 2,
      enonce: 'Un robinet remplit un seau. Temps (s) : 0 ; 10 ; 20 ; 30. Volume (L) : 0 ; 1,5 ; 3 ; 4,5. Les points représentant ce tableau sont-ils alignés avec l’origine ? Réponds par oui ou non.',
      reponse: { type: 'texte', attendu: ['oui'] },
      corrige: ['1,5 : 10 = 0,15 ; 3 : 20 = 0,15 ; 4,5 : 30 = 0,15.', 'Les quotients sont égaux, le tableau est de proportionnalité : **oui**, les points sont alignés avec l’origine.'],
    },
    {
      niveau: 3,
      enonce: 'Avec le même robinet, combien de secondes faut-il pour remplir 9 L ?',
      reponse: { type: 'nombre', valeur: 60 },
      indice: 'Le robinet débite 0,15 L par seconde.',
      corrige: ['9 L, c’est 2 fois 4,5 L : il faut 2 fois 30 secondes.', 'On peut aussi calculer 9 : 0,15 = 60. Il faut **60 secondes**.'],
    },
  ],
  questions: [
    {
      question: 'Dans un repère orthogonal qui n’est pas orthonormé, un « carré » d’une unité sur chaque axe paraît-il carré ?',
      reponse: 'Non : les unités des deux axes n’ont pas la même longueur, il paraît rectangulaire.',
    },
    { question: 'Pourquoi l’ordre des coordonnées compte-t-il ?', reponse: '(2 ; 5) et (5 ; 2) sont deux points différents : la première coordonnée se lit toujours sur l’axe horizontal.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Place le point',
    objectif: 'Placer un point de coordonnées décimales négatives.',
    consignes: [
      'Déplace le point M jusqu’à ce qu’il ait pour coordonnées (−2,5 ; 1,5).',
      'Une aide s’affiche tant que le point n’est pas bien placé : lis-la pour corriger.',
      'Explique en une phrase comment tu as trouvé la position de M.',
    ],
    visualisation: { widget: 'repere-plan', titre: 'Ta cible', props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, pas: 0.5, cible: { nom: 'M', x: -2.5, y: 1.5 } } },
    questions: [
      { question: 'Dans quelle partie du repère se trouve M(−2,5 ; 1,5) ?', reponse: 'En haut à gauche : son abscisse est négative et son ordonnée positive.' },
      { question: 'Quel est le symétrique de M par rapport à l’origine ?', reponse: 'Le point de coordonnées (2,5 ; −1,5).' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: 'Dans le point K(−1 ; 4), l’ordonnée est :', options: ['−1', '4', '3', '−4'], correct: 1, explication: 'L’ordonnée est la seconde coordonnée.' },
    { question: 'Le point (0 ; −3) est situé :', options: ['sur l’axe des abscisses', 'sur l’axe des ordonnées', 'à l’origine', 'en haut à droite'], correct: 1, explication: 'Son abscisse est 0 : il est sur l’axe des ordonnées, sous l’origine.' },
    { question: 'Un repère orthonormé a :', options: ['des axes perpendiculaires et la même unité', 'des axes perpendiculaires et des unités différentes', 'des axes quelconques', 'une seule unité sur un seul axe'], correct: 0, explication: 'Orthonormé : orthogonal (axes perpendiculaires) et normé (même unité).' },
    { question: 'Des points représentant un tableau sont alignés avec l’origine. On peut dire que :', options: ['les grandeurs sont proportionnelles', 'les grandeurs sont égales', 'le tableau est faux', 'on ne peut rien dire'], correct: 0, explication: 'C’est la caractéristique graphique de la proportionnalité.' },
  ],
  references: references('Représentation graphique d’un tableau de correspondance', 'mathematique_5e_5'),
};

export default A6;
