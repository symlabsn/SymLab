// Mathématiques 5e, G1 : Symétrie centrale.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G1 = {
  ref: 'maths-5e:G1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Construire le symétrique d’un point, d’un segment, d’une droite, d’un cercle et d’une figure par rapport à un point.',
    'Utiliser les propriétés de la symétrie centrale : conservation des longueurs, des angles, de l’alignement, du parallélisme et des aires.',
    'Reconnaître le centre de symétrie d’une figure et lire les coordonnées du symétrique d’un point par rapport à l’origine.',
  ],
  prerequis: ['Milieu d’un segment et symétrie par rapport à une droite (6e).', 'Compas et report de longueurs.'],
  cours: [
    {
      titre: '1. Symétrique d’un point',
      texte: `Soit O un point. Le **symétrique** d’un point A par rapport à O est le point A′ tel que **O soit le milieu de [AA′]**. Le symétrique de O est O lui-même.

Construction : on trace la demi-droite [AO), puis, au compas, on reporte la longueur OA de l’autre côté de O. On obtient A′ avec OA′ = OA.

La symétrie de centre O fait faire à une figure un **demi-tour** autour de O.`,
    },
    {
      titre: '2. Symétriques des figures usuelles',
      texte: `- Le symétrique d’un **segment** est un segment de même longueur.
- Le symétrique d’une **droite** est une droite **parallèle** à la première (ou la même droite si elle passe par O).
- Le symétrique d’un **cercle** est un cercle de même rayon ; son centre est le symétrique du centre.
- Le symétrique d’un **angle** est un angle de même mesure.

Pour construire le symétrique d’un polygone, on construit les symétriques de ses sommets, puis on les relie dans le même ordre.`,
    },
    {
      titre: '3. Ce que la symétrie centrale conserve',
      texte: `La symétrie centrale conserve :
- les **longueurs** et les **aires** ;
- les **angles** (donc aussi les angles droits) ;
- l’**alignement** : les symétriques de points alignés sont alignés ;
- le **parallélisme** : les symétriques de deux droites parallèles sont parallèles.

On s’en sert pour justifier : si B′ et C′ sont les symétriques de B et C par rapport à O, alors B′C′ = BC et (B′C′) // (BC).`,
    },
    {
      titre: '4. Centre de symétrie d’une figure',
      texte: `Un point O est un **centre de symétrie** d’une figure si le symétrique de la figure par rapport à O est la figure elle-même.

- Un segment a pour centre de symétrie son milieu ; un cercle, son centre.
- Un parallélogramme a pour centre de symétrie le point d’intersection de ses diagonales.
- Un triangle n’a pas de centre de symétrie.

Dans un repère, le symétrique du point M(x ; y) par rapport à l’origine est M′(−x ; −y) : par exemple, le symétrique de A(3 ; −2) est A′(−3 ; 2).`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Symétrique d’un point', texte: 'A′ est le symétrique de A par rapport à O quand O est le milieu de [AA′].' },
    { type: 'propriete', titre: 'Conservation', texte: 'La symétrie centrale conserve les longueurs, les angles, les aires, l’alignement et le parallélisme.' },
    { type: 'propriete', titre: 'Droites', texte: 'Le symétrique d’une droite par rapport à un point est une droite qui lui est parallèle.' },
    { type: 'definition', titre: 'Centre de symétrie', texte: 'O est un centre de symétrie d’une figure si la figure est sa propre image par la symétrie de centre O.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Le demi-tour autour de O',
      consigne: 'Déplace O ou les sommets du triangle. Vérifie dans le tableau que les longueurs et les angles sont conservés.',
      props: { scene: 'symetrie-centrale' },
    },
  ],
  exemples: [
    {
      titre: 'Construire le symétrique d’un triangle',
      enonce: 'Construis le symétrique du triangle ABC par rapport au point O.',
      etapes: [
        'On trace [AO) et on place A′ de l’autre côté de O avec OA′ = OA (compas). On fait de même pour B et C.',
        'On relie A′, B′ et C′ : A′B′C′ est le symétrique de ABC.',
        'On code les segments égaux : O est le milieu de [AA′], de [BB′] et de [CC′].',
      ],
      conclusion: 'Le triangle A′B′C′ a les mêmes longueurs et les mêmes angles que ABC.',
    },
    {
      titre: 'Justifier un parallélisme',
      enonce: 'B′ et C′ sont les symétriques de B et C par rapport à O. Que peut-on dire des droites (BC) et (B′C′) ?',
      etapes: ['La droite (B′C′) est la symétrique de la droite (BC) par rapport à O.', 'Le symétrique d’une droite par rapport à un point est une droite parallèle.'],
      conclusion: '(B′C′) // (BC), et de plus B′C′ = BC.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'A′ est le symétrique de A par rapport à O, et OA = 4,5 cm. Combien mesure AA′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 9 },
      corrige: ['O est le milieu de [AA′] : AA′ = 2 × OA.', 'On calcule 2 × 4,5 = 9 : AA′ = **9 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Le symétrique d’un segment de 6 cm par rapport à un point mesure combien (en cm) ?',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['La symétrie centrale conserve les longueurs : le segment symétrique mesure aussi **6 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un repère, M a pour coordonnées (−2 ; 5). Quelle est l’ordonnée du symétrique de M par rapport à l’origine ?',
      reponse: { type: 'nombre', valeur: -5 },
      corrige: ['Le symétrique de M(x ; y) par rapport à l’origine a pour coordonnées (−x ; −y).', 'Ici, c’est le point (2 ; −5) : son ordonnée est **−5**.'],
    },
    {
      niveau: 2,
      enonce: 'Le symétrique d’un angle de 38° par rapport à un point est un angle de combien de degrés ?',
      reponse: { type: 'nombre', valeur: 38 },
      corrige: ['La symétrie centrale conserve les angles : l’angle symétrique mesure aussi **38°**.'],
    },
    {
      niveau: 3,
      enonce: 'ABC est un triangle avec AB = 5 cm. I est le milieu de [BC] et D est le symétrique de A par rapport à I. Combien mesure CD (en cm) ?',
      reponse: { type: 'nombre', valeur: 5 },
      indice: 'Quel est le symétrique de B par rapport à I ?',
      corrige: [
        'I est le milieu de [BC] : C est le symétrique de B par rapport à I. Et D est le symétrique de A.',
        'Le segment [DC] est donc le symétrique de [AB] : la symétrie conserve les longueurs.',
        'CD = AB = **5 cm**. On remarque aussi que ABDC est un parallélogramme.',
      ],
    },
  ],
  questions: [
    {
      question: 'Quelle différence y a-t-il entre la symétrie par rapport à une droite et la symétrie par rapport à un point ?',
      reponse: 'Par rapport à une droite, on retourne la figure en la pliant le long de l’axe. Par rapport à un point, on lui fait faire un demi-tour autour du centre. Dans les deux cas, les longueurs, les angles et les aires sont conservés.',
    },
    {
      question: 'Un triangle équilatéral a-t-il un centre de symétrie ?',
      reponse: 'Non. Son image par un demi-tour autour de n’importe quel point a la « pointe » dans l’autre sens et ne se superpose pas à lui. Il a trois axes de symétrie, mais pas de centre de symétrie.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le demi-tour',
    objectif: 'Observer ce que la symétrie centrale conserve.',
    consignes: [
      'Déplace le centre O : O reste-t-il le milieu de [AA′], [BB′] et [CC′] ?',
      'Compare AB et A′B′, puis les angles ABC et A′B′C′ dans le tableau de mesures.',
      'Place O sur la droite (AB) : que deviennent les droites (AB) et (A′B′) ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'symetrie-centrale' } },
    questions: [
      { question: 'Les droites (AB) et (A′B′) sont-elles toujours parallèles ?', reponse: 'Oui, sauf quand O est sur la droite (AB) : (A′B′) est alors la même droite.' },
      { question: 'Pourquoi A′B′ = AB ?', reponse: 'La symétrie centrale conserve les longueurs.' },
    ],
  },
  simulation: null,
  sansSimulation: 'La symétrie centrale se travaille sur la planche de géométrie de la partie 6, où l’on déplace le centre et la figure : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Si A′ est le symétrique de A par rapport à O, alors :',
      options: ['O est le milieu de [AA′]', 'OA′ = 2 × OA', 'A′ est sur la perpendiculaire à (OA) en O', 'O est sur [AA′] sans en être le milieu'],
      correct: 0,
      explication: 'C’est la définition du symétrique d’un point par rapport à un point.',
    },
    {
      question: 'Le symétrique d’une droite par rapport à un point est :',
      options: ['une droite perpendiculaire', 'une droite parallèle (ou la même droite)', 'un segment', 'un cercle'],
      correct: 1,
      explication: 'La symétrie centrale transforme une droite en une droite parallèle ; si la droite passe par le centre, c’est la même.',
    },
    {
      question: 'Le symétrique d’un cercle de rayon 3 cm est :',
      options: ['un cercle de rayon 6 cm', 'un cercle de rayon 3 cm', 'un cercle de rayon 1,5 cm', 'une droite'],
      correct: 1,
      explication: 'Les longueurs sont conservées : le rayon reste 3 cm.',
    },
    {
      question: 'Laquelle de ces figures a un centre de symétrie ?',
      options: ['un triangle équilatéral', 'un parallélogramme', 'un triangle isocèle', 'un trapèze isocèle'],
      correct: 1,
      explication: 'Le point d’intersection des diagonales d’un parallélogramme est son centre de symétrie.',
    },
  ],
  references: references('Symétrie centrale', 'mathematique_5e_6'),
};

export default G1;
