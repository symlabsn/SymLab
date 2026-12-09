// Mathématiques 5e, G4 : Triangles.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G4 = {
  ref: 'maths-5e:G4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Utiliser la somme des angles d’un triangle et les propriétés des triangles isocèles, équilatéraux et rectangles.',
    'Construire un triangle connaissant trois longueurs, deux longueurs et un angle, ou une longueur et deux angles.',
    'Tracer les hauteurs, les médiatrices et les bissectrices d’un triangle ; construire le cercle circonscrit.',
  ],
  prerequis: ['Médiatrice d’un segment, perpendiculaires, bissectrice (6e).', 'Angles complémentaires et supplémentaires (chapitre G2).'],
  cours: [
    {
      titre: '1. Somme des angles d’un triangle',
      texte: `**Dans un triangle, la somme des mesures des trois angles vaut 180°.** On peut le justifier en traçant, par un sommet, la parallèle au côté opposé : les angles alternes-internes reconstituent un angle plat.

Conséquences :
- si deux angles mesurent 50° et 70°, le troisième mesure 180° − 50° − 70° = 60° ;
- dans un triangle **rectangle**, les deux angles aigus sont complémentaires ;
- dans un triangle **isocèle**, les angles à la base ont la même mesure ;
- dans un triangle **équilatéral**, chaque angle mesure 60°.`,
    },
    {
      titre: '2. Construire un triangle',
      texte: `- **Trois longueurs** : on trace un côté, puis deux arcs de cercle au compas depuis ses extrémités ; ils se coupent au troisième sommet. La construction n’est possible que si la plus grande longueur est plus petite que la somme des deux autres.
- **Deux longueurs et l’angle compris entre elles** : on trace l’angle au rapporteur, puis on reporte les longueurs sur ses côtés.
- **Une longueur et deux angles** : on trace le côté, puis les deux angles à ses extrémités ; leurs côtés se coupent au troisième sommet.`,
    },
    {
      titre: '3. Droites remarquables',
      texte: `- Une **hauteur** est la droite qui passe par un sommet et qui est perpendiculaire au côté opposé. Les trois hauteurs se coupent en un point, l’**orthocentre**.
- La **médiatrice** d’un côté est la perpendiculaire à ce côté en son milieu. Les trois médiatrices se coupent en un point O, à égale distance des trois sommets : c’est le centre du **cercle circonscrit**, qui passe par les trois sommets.
- La **bissectrice** d’un angle le partage en deux angles de même mesure. Les trois bissectrices se coupent en un point.`,
    },
    {
      titre: '4. Triangle rectangle et cercle',
      texte: `Si un triangle est inscrit dans un cercle et qu’un de ses côtés est un **diamètre** de ce cercle, alors ce triangle est **rectangle**, et l’angle droit est opposé au diamètre.

Réciproquement, le centre du cercle circonscrit à un triangle rectangle est le **milieu de l’hypoténuse**.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Somme des angles', texte: 'Dans un triangle, la somme des mesures des angles vaut 180°.' },
    { type: 'propriete', titre: 'Triangles particuliers', texte: 'Rectangle : angles aigus complémentaires. Isocèle : angles à la base égaux. Équilatéral : trois angles de 60°.' },
    { type: 'definition', titre: 'Droites remarquables', texte: 'Hauteurs (orthocentre), médiatrices (centre du cercle circonscrit), bissectrices : dans chaque famille, les trois droites se coupent en un même point.' },
    { type: 'propriete', titre: 'Cercle et triangle rectangle', texte: 'Un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Les angles d’un triangle',
      consigne: 'Déplace les sommets et additionne les trois angles du tableau. Rends le triangle isocèle, puis rectangle.',
      props: { scene: 'triangle' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer le troisième angle',
      enonce: 'Dans un triangle ABC, l’angle en A mesure 48° et l’angle en B mesure 77°. Calcule l’angle en C.',
      etapes: ['La somme des angles vaut 180°.', 'Angle en C : 180° − 48° − 77° = 55°.'],
      conclusion: 'L’angle en C mesure **55°**.',
    },
    {
      titre: 'Un triangle isocèle',
      enonce: 'Un triangle isocèle a un angle au sommet principal de 40°. Calcule ses angles à la base.',
      etapes: ['Les deux angles à la base ont la même mesure et ensemble ils mesurent 180° − 40° = 140°.', 'Chacun mesure 140° : 2 = 70°.'],
      conclusion: 'Les angles à la base mesurent **70°** chacun.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un triangle a deux angles de 45° et 65°. Combien mesure le troisième (en degrés) ?',
      reponse: { type: 'nombre', valeur: 70 },
      corrige: ['On calcule 180 − 45 − 65 = 70.', 'Le troisième angle mesure **70°**.'],
    },
    {
      niveau: 1,
      enonce: 'Combien mesure chaque angle d’un triangle équilatéral (en degrés) ?',
      reponse: { type: 'nombre', valeur: 60 },
      corrige: ['Ses trois angles ont la même mesure et leur somme vaut 180°.', 'On calcule 180 : 3 = 60 : chaque angle mesure **60°**.'],
    },
    {
      niveau: 2,
      enonce: 'ABC est un triangle rectangle en A et l’angle ABC mesure 34°. Combien mesure l’angle ACB (en degrés) ?',
      reponse: { type: 'nombre', valeur: 56 },
      corrige: ['Dans un triangle rectangle, les angles aigus sont complémentaires.', 'On calcule 90 − 34 = 56 : l’angle ACB mesure **56°**.'],
    },
    {
      niveau: 2,
      enonce: 'Un triangle isocèle a un angle au sommet principal de 100°. Combien mesure chacun de ses angles à la base (en degrés) ?',
      reponse: { type: 'nombre', valeur: 40 },
      corrige: ['Les angles à la base mesurent ensemble 180 − 100 = 80.', 'Chacun mesure 80 : 2 = 40, soit **40°**.'],
    },
    {
      niveau: 3,
      enonce: 'Un triangle ABC est inscrit dans un cercle de rayon 4 cm, et [BC] est un diamètre de ce cercle. Quelle est la mesure de l’angle BAC (en degrés) ?',
      reponse: { type: 'nombre', valeur: 90 },
      indice: 'Que sait-on d’un triangle inscrit dans un cercle dont un côté est un diamètre ?',
      corrige: ['[BC] est un diamètre du cercle qui passe par A, B et C.', 'Le triangle est donc rectangle en A, le sommet opposé au diamètre : l’angle BAC mesure **90°**.'],
    },
  ],
  questions: [
    { question: 'Un triangle peut-il avoir deux angles obtus ?', reponse: 'Non : deux angles obtus mesureraient ensemble plus de 180°, alors que les trois angles d’un triangle ont pour somme 180°.' },
    { question: 'Où se trouve le centre du cercle circonscrit à un triangle rectangle ?', reponse: 'Au milieu de l’hypoténuse, le côté opposé à l’angle droit.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'La somme des angles',
    objectif: 'Constater que la somme des angles d’un triangle vaut toujours 180°.',
    consignes: [
      'Déplace les sommets A, B et C : relève les trois angles dans le tableau et additionne-les.',
      'Rends le triangle rectangle : que vaut la somme des deux autres angles ?',
      'Rends-le isocèle : quels angles sont égaux ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'triangle' } },
    questions: [
      { question: 'Que vaut toujours la somme des trois angles ?', reponse: '180°, aux arrondis près.' },
      { question: 'Dans un triangle rectangle, que dire des deux angles aigus ?', reponse: 'Ils sont complémentaires : leur somme vaut 90°.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les triangles se travaillent sur la planche de géométrie de la partie 6 et avec la règle, l’équerre, le compas et le rapporteur : une scène 3D n’aiderait pas davantage.',
  quiz: [
    { question: 'La somme des angles d’un triangle vaut :', options: ['90°', '180°', '360°', 'cela dépend du triangle'], correct: 1, explication: 'C’est vrai pour tous les triangles.' },
    { question: 'Les trois hauteurs d’un triangle se coupent en :', options: ['l’orthocentre', 'le centre du cercle circonscrit', 'le milieu d’un côté', 'aucun point'], correct: 0, explication: 'Le point de concours des hauteurs s’appelle l’orthocentre.' },
    { question: 'Le centre du cercle circonscrit est le point de concours :', options: ['des hauteurs', 'des médiatrices', 'des bissectrices', 'des côtés'], correct: 1, explication: 'Il est à égale distance des trois sommets, donc sur les trois médiatrices.' },
    { question: 'Un triangle a deux angles de 30° et 60°. Il est :', options: ['isocèle', 'équilatéral', 'rectangle', 'obtusangle'], correct: 2, explication: 'Le troisième angle mesure 180° − 30° − 60° = 90°.' },
  ],
  references: references('Triangles', 'mathematique_5e_9'),
};

export default G4;
