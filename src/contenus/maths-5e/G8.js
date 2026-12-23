// Mathématiques 5e, G8 : Carré.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G8 = {
  ref: 'maths-5e:G8',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître les propriétés du carré, qui est à la fois un rectangle et un losange.',
    'Démontrer qu’un quadrilatère est un carré.',
    'Construire un carré à partir d’un côté, d’une diagonale ou de son centre, et utiliser ses symétries.',
  ],
  prerequis: ['Rectangle (chapitre G6) et losange (chapitre G7).', 'Symétries (chapitre G1 et 6e).'],
  cours: [
    {
      titre: '1. Définition et propriétés',
      texte: `Un **carré** est un quadrilatère qui a quatre angles droits et quatre côtés de même longueur.

Un carré est à la fois un **rectangle** et un **losange** : il a toutes leurs propriétés. Ses diagonales se coupent en leur milieu, ont **la même longueur** et sont **perpendiculaires**.

Un carré a un **centre de symétrie** (le point d’intersection de ses diagonales) et **quatre axes de symétrie** : les deux médiatrices de ses côtés et ses deux diagonales.`,
    },
    {
      titre: '2. Reconnaître un carré',
      texte: `Un quadrilatère est un carré si l’une de ces conditions est vraie :
- c’est un **rectangle qui a deux côtés consécutifs de même longueur** ;
- c’est un **losange qui a un angle droit** ;
- c’est un **losange dont les diagonales ont la même longueur** ;
- ses diagonales **se coupent en leur milieu, ont la même longueur et sont perpendiculaires**.`,
    },
    {
      titre: '3. Constructions',
      texte: `- Avec un côté : on trace le côté, des perpendiculaires à ses extrémités, et on reporte la même longueur.
- Avec une diagonale : on trace [AC], sa médiatrice, et on place B et D sur la médiatrice à la même distance du milieu I que A et C.
- Avec son centre O et un sommet A : on place C symétrique de A par rapport à O, puis B et D sur la perpendiculaire à (AC) en O, avec OB = OD = OA.

Rappels : périmètre P = 4 × c et aire A = c × c, où c est la longueur du côté.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Carré', texte: 'Quadrilatère qui a quatre angles droits et quatre côtés de même longueur : c’est un rectangle et un losange.' },
    { type: 'propriete', titre: 'Diagonales', texte: 'Elles se coupent en leur milieu, ont la même longueur et sont perpendiculaires.' },
    { type: 'methode', titre: 'Démontrer', texte: 'Rectangle avec deux côtés consécutifs égaux ; ou losange avec un angle droit ; ou losange avec des diagonales égales.' },
    { type: 'propriete', titre: 'Symétries', texte: 'Un centre de symétrie et quatre axes de symétrie.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Un carré qui tourne',
      consigne: 'Déplace A ou B : la figure reste un carré. Vérifie que les diagonales sont égales et perpendiculaires.',
      props: { scene: 'parallelogramme', options: { forme: 'carre' } },
    },
  ],
  exemples: [
    {
      titre: 'Construire un carré avec sa diagonale',
      enonce: 'Construis un carré ABCD dont la diagonale [AC] mesure 6 cm.',
      etapes: [
        'On trace [AC] de 6 cm et sa médiatrice, qui coupe [AC] en son milieu I.',
        'Sur la médiatrice, on place B et D de part et d’autre de I, avec IB = ID = 3 cm.',
        'Les diagonales [AC] et [BD] ont le même milieu, la même longueur et sont perpendiculaires.',
      ],
      conclusion: '**ABCD est un carré** de diagonale 6 cm.',
    },
    {
      titre: 'Démontrer qu’un losange est un carré',
      enonce: 'ABCD est un losange dont l’angle en A est droit. Quelle est sa nature ?',
      etapes: ['Un losange est un parallélogramme : ses angles consécutifs sont supplémentaires et ses angles opposés égaux.', 'Avec un angle droit, ses quatre angles sont droits : c’est aussi un rectangle.'],
      conclusion: 'Un losange qui a un angle droit est **un carré**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un carré a un périmètre de 22 cm. Combien mesure un côté (en cm) ?',
      reponse: { type: 'nombre', valeur: 5.5 },
      corrige: ['Le périmètre vaut quatre fois le côté.', 'On calcule 22 : 4 = 5,5 : un côté mesure **5,5 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Combien un carré a-t-il d’axes de symétrie ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['Les deux médiatrices de ses côtés et ses deux diagonales : **4** axes.'],
    },
    {
      niveau: 2,
      enonce: 'ABCD est un carré de centre O avec AC = 8 cm. Combien mesure OB (en cm) ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['Les diagonales d’un carré ont la même longueur : BD = 8 cm.', 'Elles se coupent en leur milieu : OB = 8 : 2 = 4, soit **4 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'O est le centre du carré ABCD. Quelle est la mesure de l’angle OAB (en degrés) ?',
      reponse: { type: 'nombre', valeur: 45 },
      indice: 'Un carré est un losange : que fait la diagonale [AC] de l’angle droit en A ?',
      corrige: ['La diagonale [AC] partage l’angle droit DAB en deux angles égaux (propriété du losange).', 'On calcule 90 : 2 = 45 : l’angle OAB mesure **45°**.'],
    },
    {
      niveau: 3,
      enonce: 'Un carré a la même aire qu’un rectangle de 16 cm sur 4 cm. Combien mesure le côté du carré (en cm) ?',
      reponse: { type: 'nombre', valeur: 8 },
      indice: 'Calcule l’aire du rectangle, puis cherche le nombre dont le carré vaut cette aire.',
      corrige: ['Aire du rectangle : 16 × 4 = 64, soit 64 cm².', 'On cherche c tel que c × c = 64 : comme 8 × 8 = 64, le côté mesure **8 cm**.'],
    },
  ],
  questions: [
    { question: 'Un rectangle est-il toujours un carré ?', reponse: 'Non : il faut en plus que deux côtés consécutifs aient la même longueur.' },
    {
      question: 'Pourquoi un carré a-t-il plus d’axes de symétrie qu’un rectangle ?',
      reponse: 'Comme un rectangle, il a pour axes les médiatrices de ses côtés ; comme un losange, ses diagonales sont aussi des axes. Cela fait quatre axes.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Rectangle et losange à la fois',
    objectif: 'Passer du rectangle ou du losange au carré.',
    consignes: [
      'Choisis « Carré » et déplace A ou B : quelles propriétés restent vraies ?',
      'Choisis « Rectangle », puis rends AB = BC : que dit la planche ?',
      'Choisis « Losange », puis rends l’angle ABC droit : que dit la planche ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'parallelogramme', options: { forme: 'carre' } } },
    questions: [
      { question: 'Que peut-on dire des diagonales d’un carré ?', reponse: 'Elles se coupent en leur milieu, ont la même longueur et sont perpendiculaires.' },
      { question: 'Un rectangle dont deux côtés consécutifs sont égaux est-il un carré ?', reponse: 'Oui : ses quatre côtés sont alors égaux et il a quatre angles droits.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: 'Un losange qui a un angle droit est :', options: ['seulement un rectangle', 'un carré', 'un trapèze', 'un parallélogramme quelconque'], correct: 1, explication: 'Il a quatre côtés égaux et, avec un angle droit, quatre angles droits.' },
    {
      question: 'Les diagonales d’un carré :',
      options: ['sont perpendiculaires et de même longueur', 'sont seulement perpendiculaires', 'ont seulement la même longueur', 'ne se coupent pas en leur milieu'],
      correct: 0,
      explication: 'Le carré a les propriétés du rectangle et du losange.',
    },
    { question: 'Le nombre d’axes de symétrie d’un carré est :', options: ['2', '4', '1', '0'], correct: 1, explication: 'Les deux médiatrices des côtés et les deux diagonales.' },
    { question: 'L’aire d’un carré de côté 2,5 cm est :', options: ['10 cm²', '6,25 cm²', '5 cm²', '6,5 cm²'], correct: 1, explication: 'On calcule 2,5 × 2,5 = 6,25.' },
  ],
  references: references('Carré', 'mathematique_5e_13'),
};

export default G8;
