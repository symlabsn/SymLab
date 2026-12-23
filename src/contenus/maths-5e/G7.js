// Mathématiques 5e, G7 : Losange.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G7 = {
  ref: 'maths-5e:G7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître la définition et les propriétés du losange : côtés, diagonales.',
    'Démontrer qu’un quadrilatère est un losange.',
    'Construire un losange à partir de ses diagonales ou d’un côté et d’un angle ; calculer son périmètre et son aire.',
  ],
  prerequis: ['Parallélogramme (chapitre G3).', 'Médiatrice d’un segment (6e).'],
  cours: [
    {
      titre: '1. Définition et propriétés',
      texte: `Un **losange** est un quadrilatère qui a quatre côtés de même longueur.

Un losange est un parallélogramme particulier : ses côtés opposés sont parallèles et ses diagonales se coupent en leur milieu. De plus, **ses diagonales sont perpendiculaires**, et chaque diagonale partage en deux angles égaux les angles dont elle relie les sommets (elle en est la bissectrice).

Chaque diagonale est la médiatrice de l’autre.`,
    },
    {
      titre: '2. Reconnaître un losange',
      texte: `Un quadrilatère est un losange si l’une de ces conditions est vraie :
- ses **quatre côtés ont la même longueur** ;
- c’est un **parallélogramme qui a deux côtés consécutifs de même longueur** ;
- c’est un **parallélogramme dont les diagonales sont perpendiculaires** ;
- ses diagonales **se coupent en leur milieu et sont perpendiculaires**.`,
    },
    {
      titre: '3. Constructions, périmètre et aire',
      texte: `- Avec ses diagonales : on trace la première diagonale [AC], puis sa médiatrice ; sur la médiatrice, on place B et D de part et d’autre du milieu I, avec IB = ID = la moitié de la seconde diagonale.
- Avec un côté et un angle : on trace l’angle, on reporte le côté sur ses deux côtés, puis on complète au compas.

**Périmètre** : P = 4 × côté. **Aire** (rappel de 6e) : A = (D × d) : 2, où D et d sont les longueurs des diagonales.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Losange', texte: 'Quadrilatère qui a quatre côtés de même longueur. C’est un parallélogramme particulier.' },
    { type: 'propriete', titre: 'Diagonales', texte: 'Les diagonales d’un losange se coupent en leur milieu et sont perpendiculaires.' },
    { type: 'methode', titre: 'Démontrer', texte: 'Quatre côtés égaux ; ou parallélogramme avec deux côtés consécutifs égaux ; ou parallélogramme avec des diagonales perpendiculaires.' },
    { type: 'formule', titre: 'Périmètre et aire', texte: 'P = 4 × côté ; A = (D × d) : 2.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Un losange qui se déforme',
      consigne: 'Déplace A, B ou C : les quatre côtés restent égaux. Regarde l’angle droit au centre I.',
      props: { scene: 'parallelogramme', options: { forme: 'losange' } },
    },
  ],
  exemples: [
    {
      titre: 'Construire un losange avec ses diagonales',
      enonce: 'Construis un losange ABCD de diagonales AC = 8 cm et BD = 6 cm, puis calcule son périmètre et son aire.',
      etapes: [
        'On trace [AC] de 8 cm et sa médiatrice, qui coupe [AC] en son milieu I.',
        'Sur la médiatrice, on place B et D avec IB = ID = 3 cm (la moitié de 6 cm).',
        'On mesure un côté : 5 cm. Périmètre : 4 × 5 = 20. Aire : (8 × 6) : 2 = 24.',
      ],
      conclusion: 'Le losange a un périmètre de **20 cm** et une aire de **24 cm²**.',
    },
    {
      titre: 'Démontrer qu’un parallélogramme est un losange',
      enonce: 'EFGH est un parallélogramme tel que EF = FG. Quelle est sa nature ?',
      etapes: ['Dans un parallélogramme, les côtés opposés ont la même longueur : GH = EF et HE = FG.', 'Comme EF = FG, les quatre côtés ont la même longueur.'],
      conclusion: '**EFGH est un losange.**',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un losange a un côté de 4,5 cm. Calcule son périmètre (en cm).',
      reponse: { type: 'nombre', valeur: 18 },
      corrige: ['Ses quatre côtés ont la même longueur.', 'On calcule 4 × 4,5 = 18 : le périmètre est **18 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est la mesure de l’angle formé par les diagonales d’un losange (en degrés) ?',
      reponse: { type: 'nombre', valeur: 90 },
      corrige: ['Les diagonales d’un losange sont perpendiculaires : elles forment un angle de **90°**.'],
    },
    {
      niveau: 2,
      enonce: 'Un losange a un périmètre de 26 cm. Combien mesure un côté (en cm) ?',
      reponse: { type: 'nombre', valeur: 6.5 },
      corrige: ['Le périmètre vaut quatre fois le côté.', 'On calcule 26 : 4 = 6,5 : un côté mesure **6,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Les diagonales d’un losange mesurent 10 cm et 7 cm. Calcule son aire (en cm²).',
      reponse: { type: 'nombre', valeur: 35 },
      corrige: ['A = (D × d) : 2.', 'On calcule (10 × 7) : 2 = 70 : 2 = 35 : l’aire est **35 cm²**.'],
    },
    {
      niveau: 3,
      enonce: 'ABCD est un losange de centre O. L’angle OAB mesure 35°. Combien mesure l’angle ABO (en degrés) ?',
      reponse: { type: 'nombre', valeur: 55 },
      indice: 'Quel est l’angle entre les diagonales ? Regarde le triangle AOB.',
      corrige: ['Les diagonales sont perpendiculaires : le triangle AOB est rectangle en O.', 'Ses angles aigus sont complémentaires : 90 − 35 = 55. L’angle ABO mesure **55°**.'],
    },
  ],
  questions: [
    { question: 'Un carré est-il un losange ?', reponse: 'Oui : ses quatre côtés ont la même longueur.' },
    {
      question: 'Un quadrilatère dont les diagonales sont perpendiculaires est-il un losange ?',
      reponse: 'Pas forcément : il faut aussi que ses diagonales se coupent en leur milieu (on peut dessiner un « cerf-volant » dont les diagonales sont perpendiculaires sans être un losange).',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Des diagonales perpendiculaires',
    objectif: 'Observer les propriétés du losange et retrouver un losange à partir d’un parallélogramme.',
    consignes: [
      'Choisis « Losange » et déplace B ou C : les quatre côtés restent-ils égaux ?',
      'Regarde le codage au centre I : quel angle forment les diagonales ?',
      'Choisis « Parallélogramme », puis rends AB = BC : que dit la planche ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'parallelogramme', options: { forme: 'losange' } } },
    questions: [
      { question: 'Quel angle forment les diagonales d’un losange ?', reponse: 'Un angle droit : elles sont perpendiculaires.' },
      { question: 'Un parallélogramme qui a deux côtés consécutifs égaux est-il un losange ?', reponse: 'Oui : ses côtés opposés sont égaux, donc ses quatre côtés sont égaux.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Les diagonales d’un losange :',
      options: ['sont perpendiculaires et se coupent en leur milieu', 'ont toujours la même longueur', 'ne se coupent pas', 'sont parallèles'],
      correct: 0,
      explication: 'Elles ne sont de même longueur que si le losange est un carré.',
    },
    { question: 'Un parallélogramme qui a deux côtés consécutifs de même longueur est :', options: ['un rectangle', 'un losange', 'un trapèze', 'quelconque'], correct: 1, explication: 'C’est une propriété caractéristique du losange.' },
    { question: 'Le périmètre d’un losange de côté 7 cm est :', options: ['14 cm', '21 cm', '28 cm', '49 cm'], correct: 2, explication: 'On calcule 4 × 7 = 28.' },
    { question: 'L’aire d’un losange de diagonales 6 cm et 4 cm est :', options: ['24 cm²', '12 cm²', '10 cm²', '20 cm²'], correct: 1, explication: 'On calcule (6 × 4) : 2 = 12.' },
  ],
  references: references('Losange', 'mathematique_5e_12'),
};

export default G7;
