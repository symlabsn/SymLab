// Mathématiques 6e, G5 : Angles.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G5 = {
  ref: 'maths-6e:G5',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Nommer un angle, le mesurer et le construire avec un rapporteur.',
    'Reconnaître les angles nul, aigu, droit, obtus et plat, ainsi que les angles adjacents, complémentaires et supplémentaires.',
    'Construire la bissectrice d’un angle et utiliser la somme des angles d’un triangle.',
  ],
  prerequis: ['Demi-droite (chapitre G1).', 'Droites perpendiculaires (chapitre G3).'],
  cours: [
    {
      titre: '1. Angle, sommet et côtés',
      texte: `Deux demi-droites de même origine O forment un **angle** de **sommet** O ; ces demi-droites sont ses **côtés**.

L’angle formé par [OA) et [OB) se note $\\widehat{AOB}$ : la lettre du sommet est toujours au milieu. Quand il n’y a pas d’ambiguïté, on peut écrire $\\widehat{O}$.

Prolonger les côtés ne change pas l’angle : sa mesure dépend seulement de l’« ouverture » entre les deux côtés.`,
    },
    {
      titre: '2. Mesurer et construire avec le rapporteur',
      texte: `Un angle se mesure en **degrés** (°) avec un **rapporteur**.

Pour mesurer $\\widehat{AOB}$ :
- on place le centre du rapporteur sur le sommet O ;
- on aligne la graduation 0 sur le côté [OA) ;
- on lit la mesure là où passe le côté [OB), sur la graduation qui part de ce 0.

Pour construire un angle de 50° à partir de [OA), on procède de la même façon : on marque la graduation 50, puis on trace la demi-droite d’origine O qui passe par cette marque.`,
    },
    {
      titre: '3. Nature d’un angle',
      texte: `Selon sa mesure, un angle est :
- **nul** s’il mesure 0° ;
- **aigu** s’il mesure entre 0° et 90° ;
- **droit** s’il mesure 90° ;
- **obtus** s’il mesure entre 90° et 180° ;
- **plat** s’il mesure 180° (ses côtés sont dans le prolongement l’un de l’autre).

Deux angles de même mesure sont **superposables**.`,
    },
    {
      titre: '4. Angles particuliers et bissectrice',
      texte: `Deux angles sont **adjacents** s’ils ont le même sommet, un côté commun, et s’ils sont situés de part et d’autre de ce côté commun.

Deux angles sont **complémentaires** si la somme de leurs mesures est 90°, **supplémentaires** si elle est 180°.

La **bissectrice** d’un angle est la demi-droite qui le partage en deux angles adjacents de même mesure. On la construit au rapporteur (moitié de la mesure) ou au compas.

Dans un triangle, la **somme des mesures des trois angles est 180°**.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Notation',
      texte: '$\\widehat{AOB}$ : angle de sommet O et de côtés [OA) et [OB). Le sommet est la lettre du milieu.',
    },
    {
      type: 'definition',
      titre: 'Nature d’un angle',
      texte: 'Nul : 0°. Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.',
    },
    {
      type: 'definition',
      titre: 'Complémentaires et supplémentaires',
      texte: 'Deux angles sont complémentaires si leur somme vaut 90°, supplémentaires si elle vaut 180°.',
    },
    {
      type: 'propriete',
      titre: 'Angles d’un triangle',
      texte: 'Dans un triangle, la somme des mesures des trois angles est égale à 180°.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Mesure, nature et bissectrice d’un angle',
      consigne: 'Déplace B pour obtenir un angle aigu, droit, obtus puis plat. Active le rapporteur pour voir comment lire la mesure, puis la bissectrice.',
      props: { scene: 'angle' },
    },
  ],
  exemples: [
    {
      titre: 'Complémentaire et supplémentaire',
      enonce: 'Un angle mesure 35°. Quelle est la mesure de son complémentaire ? de son supplémentaire ?',
      etapes: ['Deux angles complémentaires ont pour somme 90° : 90° − 35° = 55°.', 'Deux angles supplémentaires ont pour somme 180° : 180° − 35° = 145°.'],
      conclusion: 'Le complémentaire mesure **55°** et le supplémentaire **145°**.',
    },
    {
      titre: 'Le troisième angle d’un triangle',
      enonce: 'Dans le triangle ABC, $\\widehat{A}$ mesure 50° et $\\widehat{B}$ mesure 70°. Calcule la mesure de $\\widehat{C}$.',
      etapes: ['La somme des angles d’un triangle vaut 180°.', '50° + 70° = 120°, donc $\\widehat{C}$ mesure 180° − 120° = 60°.'],
      conclusion: '$\\widehat{C}$ mesure **60°**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un angle de 120° est :',
      reponse: { type: 'choix', options: ['aigu', 'droit', 'obtus', 'plat'], correct: 2 },
      corrige: ['120° est compris entre 90° et 180° : l’angle est **obtus**.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le sommet de l’angle $\\widehat{EFG}$ ?',
      reponse: { type: 'choix', options: ['E', 'F', 'G', 'On ne peut pas savoir'], correct: 1 },
      corrige: ['Le sommet est la lettre du milieu : **F**. Les côtés sont [FE) et [FG).'],
    },
    {
      niveau: 2,
      enonce: 'Un angle mesure 62°. Quelle est la mesure de son complémentaire (en degrés) ?',
      reponse: { type: 'nombre', valeur: 28 },
      corrige: ['Les deux mesures ont pour somme 90° : 90° − 62° = **28°**.'],
    },
    {
      niveau: 2,
      enonce: 'La bissectrice d’un angle de 130° le partage en deux angles. Combien mesure chacun d’eux (en degrés) ?',
      reponse: { type: 'nombre', valeur: 65 },
      corrige: ['La bissectrice partage l’angle en deux angles de même mesure : 130° : 2 = **65°**.'],
    },
    {
      niveau: 3,
      enonce: 'Dans le triangle RST, $\\widehat{R}$ est droit et $\\widehat{S}$ mesure 38°. Calcule la mesure de $\\widehat{T}$ (en degrés).',
      reponse: { type: 'nombre', valeur: 52 },
      corrige: ['Un angle droit mesure 90° : 90° + 38° = 128°.', 'La somme des angles vaut 180° : 180° − 128° = **52°**.'],
    },
    {
      niveau: 3,
      enonce: 'Les angles $\\widehat{xOy}$ et $\\widehat{yOz}$ sont adjacents et supplémentaires, et $\\widehat{xOy}$ mesure le triple de $\\widehat{yOz}$. Combien mesure $\\widehat{yOz}$ (en degrés) ?',
      reponse: { type: 'nombre', valeur: 45 },
      indice: 'Ensemble, les deux angles forment combien de fois $\\widehat{yOz}$ ?',
      corrige: ['Les deux angles ensemble mesurent 180°, soit 4 fois la mesure de $\\widehat{yOz}$.', '$\\widehat{yOz}$ mesure 180° : 4 = **45°** (et $\\widehat{xOy}$ mesure 135°).'],
    },
  ],
  questions: [
    {
      question: 'La mesure d’un angle dépend-elle de la longueur des côtés dessinés ?',
      reponse: 'Non : les côtés sont des demi-droites, illimitées. Prolonger les traits ne change pas l’ouverture, donc pas la mesure.',
    },
    {
      question: 'Deux angles complémentaires peuvent-ils être obtus ?',
      reponse: 'Non : un angle obtus mesure déjà plus de 90°, la somme dépasserait donc 90°.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Des angles de toutes les natures',
    objectif: 'Relier la mesure d’un angle à sa nature et comprendre le rôle de la bissectrice.',
    consignes: [
      'Déplace B pour obtenir successivement un angle aigu, droit, obtus puis plat ; note chaque mesure.',
      'Active le rapporteur et observe où se lit la mesure.',
      'Active la bissectrice : vérifie que chaque moitié mesure la moitié de l’angle.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'angle' },
    },
    questions: [
      {
        question: 'Quelle mesure obtiens-tu pour un angle droit ? pour un angle plat ?',
        reponse: '90° pour l’angle droit, 180° pour l’angle plat.',
      },
      {
        question: 'Un angle mesure 100°. Combien mesure chacun des angles délimités par sa bissectrice ?',
        reponse: '50° chacun.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 et un vrai rapporteur : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Deux angles supplémentaires ont pour somme :',
      options: ['90°', '180°', '360°', '100°'],
      correct: 1,
      explication: 'Supplémentaires : 180°. Complémentaires : 90°.',
    },
    {
      question: 'Pour mesurer un angle, on place le centre du rapporteur :',
      options: ['sur un point d’un côté', 'sur le sommet de l’angle', 'n’importe où', 'au milieu de l’angle'],
      correct: 1,
      explication: 'Le centre sur le sommet, le 0 sur un côté ; on lit la mesure sur l’autre côté.',
    },
    {
      question: 'Dans un triangle, deux angles mesurent 45° chacun. Le troisième mesure :',
      options: ['45°', '90°', '100°', '135°'],
      correct: 1,
      explication: '180° − 45° − 45° = 90° : le triangle est rectangle.',
    },
    {
      question: 'Un angle dont les côtés sont dans le prolongement l’un de l’autre est un angle :',
      options: ['nul', 'aigu', 'droit', 'plat'],
      correct: 3,
      explication: 'Il mesure 180° : c’est un angle plat.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Angles »',
      auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
      droits: 'lien seulement',
      note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
    },
    {
      titre: 'Cours, exemples, exercices et quiz de cette page',
      auteur: 'SymLab',
      droits: 'contenu original SymLab',
      note: 'Brouillon du 9 décembre 2026, à relire par un enseignant.',
    },
  ],
};

export default G5;
