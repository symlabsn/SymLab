// Mathématiques 4e, G7 : Rotations et polygones réguliers.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G7 = {
  ref: 'maths-4e:G7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un angle au centre et l’arc qu’il intercepte ; calculer la longueur d’un arc.',
    'Construire l’image d’un point et d’une figure par une rotation (centre, angle, sens).',
    'Utiliser les propriétés de conservation de la rotation.',
    'Construire un polygone régulier inscrit dans un cercle et calculer ses angles.',
  ],
  prerequis: ['Cercle, rapporteur et compas (6e) ; périmètre du cercle 2 × π × R.', 'Symétrie centrale (5e) ; triangles isocèle et équilatéral.'],
  cours: [
    {
      titre: '1. Angle au centre et longueur d’un arc',
      texte: `Dans un cercle de centre O, un **angle au centre** est un angle dont le sommet est O. L’angle AOB **intercepte** l’arc AB situé entre ses côtés.

La longueur d’un arc est proportionnelle à l’angle au centre qui l’intercepte. Le cercle entier correspond à 360° et mesure 2 × π × R. Pour un angle au centre de α degrés :

$\\ell = \\dfrac{2 \\pi R \\alpha}{360} = \\dfrac{\\pi R \\alpha}{180}$.

Exemple : R = 4 cm et α = 45°. On a 4 × 45 = 180, donc ℓ = π × 180 ÷ 180 = π ≈ 3,14 cm.`,
    },
    {
      titre: '2. Rotation',
      texte: `Une **rotation** est définie par un **centre** O, un **angle** α et un **sens** :
- le sens **direct** est le sens contraire des aiguilles d’une montre ;
- le sens **indirect** est le sens des aiguilles d’une montre.

L’image d’un point M (différent de O) est le point M′ tel que **OM′ = OM** et que l’angle MOM′ mesure α, en tournant dans le sens choisi. Le centre O est sa propre image.

Construction : on trace l’arc de cercle de centre O passant par M, puis on reporte l’angle α au rapporteur à partir de [OM).

Une rotation d’angle 180° est la **symétrie de centre O** : dans ce cas, le sens ne compte pas.`,
    },
    {
      titre: '3. Ce que conserve une rotation',
      texte: `Une rotation conserve :
- les **longueurs** (A′B′ = AB) et les **aires** ;
- les **angles** ;
- l’**alignement** et le **milieu**.

L’image d’une droite est une droite (qui n’est pas parallèle à la première en général, sauf pour l’angle 180°). L’image d’un cercle est un cercle de même rayon dont le centre est l’image du centre.`,
    },
    {
      titre: '4. Polygones réguliers',
      texte: `Un **polygone régulier** a tous ses côtés de même longueur et tous ses angles de même mesure : triangle équilatéral, carré, pentagone régulier, hexagone régulier…

Ses sommets sont sur un cercle de centre O, son **cercle circonscrit**. Pour un polygone régulier à n côtés :
- l’**angle au centre** entre deux sommets consécutifs mesure 360° ÷ n ;
- on passe d’un sommet au suivant par la rotation de centre O et d’angle 360° ÷ n ;
- chaque angle du polygone mesure 180° − 360° ÷ n.

Exemple : pour le pentagone régulier, 360° ÷ 5 = 72° et chaque angle mesure 180° − 72° = 108°.

Pour l’**hexagone** régulier, l’angle au centre mesure 360° ÷ 6 = 60° : les triangles formés par O et deux sommets consécutifs sont équilatéraux, donc le côté est égal au rayon. On le construit en reportant six fois le rayon au compas sur le cercle.`,
    },
  ],
  essentiel: [
    { type: 'formule', titre: 'Longueur d’un arc', texte: 'Un arc intercepté par un angle au centre de α degrés dans un cercle de rayon R mesure π × R × α ÷ 180.' },
    { type: 'definition', titre: 'Rotation', texte: 'L’image de M par la rotation de centre O, d’angle α, dans un sens donné, est le point M′ tel que OM′ = OM et que l’angle MOM′ mesure α dans ce sens.' },
    { type: 'propriete', titre: 'Conservation', texte: 'Une rotation conserve les longueurs, les angles, les aires, l’alignement et le milieu.' },
    { type: 'formule', titre: 'Polygone régulier à n côtés', texte: 'Angle au centre : 360° ÷ n. Angle du polygone : 180° − 360° ÷ n.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Faire tourner un triangle',
      consigne: 'Choisis l’angle et le sens, puis déplace le centre O ou les sommets du triangle. Compare OA et OA′, puis AB et A′B′.',
      props: { scene: 'rotation' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Polygones réguliers inscrits dans un cercle',
      consigne: 'Choisis le nombre de côtés et déplace A pour changer le rayon. Lis l’angle au centre, l’angle du polygone et la longueur d’un arc.',
      props: { scene: 'polygone-regulier' },
    },
  ],
  exemples: [
    {
      titre: 'Image d’un point par une rotation',
      enonce: 'Construis l’image A′ du point A par la rotation de centre O, d’angle 60°, dans le sens direct.',
      etapes: [
        'On trace l’arc de cercle de centre O et de rayon OA.',
        'Avec le rapporteur, on construit l’angle de 60° de sommet O à partir de [OA), en tournant dans le sens contraire des aiguilles d’une montre.',
        'Le côté obtenu coupe l’arc en A′.',
      ],
      conclusion: 'On a OA′ = OA et l’angle AOA′ mesure 60° : le triangle OAA′ est équilatéral.',
    },
    {
      titre: 'Les angles d’un octogone régulier',
      enonce: 'Calcule l’angle au centre et l’angle d’un octogone régulier.',
      etapes: ['Angle au centre : 360° ÷ 8 = 45°.', 'Angle du polygone : 180° − 45° = 135°.'],
      conclusion: 'Chaque angle de l’octogone régulier mesure 135°.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle est la mesure (en degrés) de l’angle au centre d’un pentagone régulier ?',
      reponse: { type: 'nombre', valeur: 72 },
      corrige: ['Les 5 angles au centre se partagent le tour complet : 360° ÷ 5 = **72°**.'],
    },
    {
      niveau: 1,
      enonce: 'Par une rotation, le segment [AB] de 4,5 cm a pour image le segment [A′B′]. Combien mesure A′B′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 4.5 },
      corrige: ['Une rotation conserve les longueurs : A′B′ = AB = **4,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Par la rotation de centre O et d’angle 180°, quelle est l’image d’un point A ?',
      reponse: {
        type: 'choix',
        options: ['le symétrique de A par rapport à O', 'le point A lui-même', 'le symétrique de A par rapport à une droite', 'le point O'],
        correct: 0,
      },
      corrige: ['OA′ = OA et l’angle AOA′ est plat : O est le milieu de [AA′].', 'A′ est le **symétrique de A par rapport à O**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un cercle de rayon 5 cm, calcule la longueur de l’arc intercepté par un angle au centre de 72°. Donne une valeur arrondie au centième (en cm).',
      reponse: { type: 'nombre', valeur: 6.28, tolerance: 0.01 },
      corrige: ['On applique ℓ = π × R × α ÷ 180 avec R = 5 et α = 72.', 'On a 5 × 72 = 360 et 360 ÷ 180 = 2, donc ℓ = 2π ≈ **6,28 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Un hexagone régulier est inscrit dans un cercle de rayon 4 cm. Quel est son périmètre (en cm) ?',
      reponse: { type: 'nombre', valeur: 24 },
      indice: 'Regarde le triangle formé par le centre et deux sommets consécutifs.',
      corrige: [
        'Angle au centre : 360° ÷ 6 = 60°.',
        'Le triangle OAB est isocèle en O (OA = OB) et son angle en O mesure 60° : il est équilatéral, donc AB = OA = 4 cm.',
        'Périmètre : 6 × 4 = **24 cm**.',
      ],
    },
  ],
  questions: [
    {
      question: 'Quelle différence entre le sens direct et le sens indirect ?',
      reponse: 'Le sens direct est le sens contraire des aiguilles d’une montre, le sens indirect celui des aiguilles. Pour un angle de 180°, les deux sens donnent le même point.',
    },
    {
      question: 'Pourquoi le côté de l’hexagone régulier est-il égal au rayon de son cercle ?',
      reponse: 'L’angle au centre mesure 60° ; le triangle formé par le centre et deux sommets consécutifs est isocèle avec un angle de 60°, il est donc équilatéral.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Du pentagone à l’octogone',
    objectif: 'Relier le nombre de côtés d’un polygone régulier à son angle au centre et à ses angles.',
    consignes: [
      'Choisis le pentagone, puis l’hexagone, puis l’octogone.',
      'Pour chacun, note l’angle au centre et l’angle du polygone.',
      'Vérifie que leur somme vaut toujours 180°.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'polygone-regulier', options: { n: '5' } } },
    questions: [
      { question: 'Que devient l’angle au centre quand le nombre de côtés augmente ?', reponse: 'Il diminue : 360° est partagé en plus de parts.' },
      { question: 'Pourquoi l’angle au centre et l’angle du polygone ont-ils une somme de 180° ?', reponse: 'L’angle du polygone est la somme de deux angles à la base de triangles isocèles dont l’angle au sommet est l’angle au centre.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les rotations et les polygones réguliers se construisent sur la planche de géométrie de la partie 6 ; une scène 3D n’apporterait rien de plus.',
  quiz: [
    {
      question: 'Une rotation conserve :',
      options: ['les longueurs et les angles', 'seulement les longueurs', 'seulement les angles', 'ni les longueurs ni les angles'],
      correct: 0,
      explication: 'La figure tourne sans se déformer.',
    },
    {
      question: 'L’angle au centre d’un hexagone régulier mesure :',
      options: ['60°', '120°', '90°', '45°'],
      correct: 0,
      explication: 'On calcule 360° ÷ 6 = 60°.',
    },
    {
      question: 'Dans un cercle de rayon R, l’arc intercepté par un angle au centre de 180° mesure :',
      options: ['π × R', '2 × π × R', 'R', 'π × R²'],
      correct: 0,
      explication: 'C’est un demi-cercle : la moitié de 2 × π × R.',
    },
  ],
  references: references('Rotations et polygones réguliers', 'G7'),
};

export default G7;
