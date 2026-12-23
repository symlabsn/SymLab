// Mathématiques 5e, G6 : Rectangle.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G6 = {
  ref: 'maths-5e:G6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître la définition et les propriétés du rectangle : angles, côtés, diagonales, centre.',
    'Démontrer qu’un quadrilatère est un rectangle.',
    'Construire un rectangle à partir de ses dimensions, de son périmètre ou de ses diagonales ; calculer son périmètre et son aire.',
  ],
  prerequis: ['Parallélogramme (chapitre G3).', 'Somme des angles et triangle rectangle (chapitre G4).'],
  cours: [
    {
      titre: '1. Définition et propriétés',
      texte: `Un **rectangle** est un quadrilatère qui a quatre angles droits.

Un rectangle est un parallélogramme particulier : il en a toutes les propriétés (côtés opposés parallèles et de même longueur, diagonales qui se coupent en leur milieu). De plus, **ses diagonales ont la même longueur**.

Le point d’intersection des diagonales est le centre du rectangle : il est à la même distance des quatre sommets.`,
    },
    {
      titre: '2. Reconnaître un rectangle',
      texte: `Un quadrilatère est un rectangle si l’une de ces conditions est vraie :
- il a **trois angles droits** (le quatrième l’est alors aussi, car la somme des angles d’un quadrilatère vaut 360°) ;
- c’est un **parallélogramme qui a un angle droit** ;
- c’est un **parallélogramme dont les diagonales ont la même longueur** ;
- ses diagonales ont **le même milieu et la même longueur**.`,
    },
    {
      titre: '3. Constructions, périmètre et aire',
      texte: `- Avec ses dimensions : on trace un côté, puis des perpendiculaires à ses extrémités, et on reporte la largeur.
- Avec ses diagonales : on trace deux segments de même longueur qui ont le même milieu ; leurs extrémités sont les sommets d’un rectangle.

Pour un rectangle de longueur L et de largeur l : **périmètre** P = 2 × (L + l) et **aire** A = L × l. Par exemple, un rectangle de 5 cm sur 4 cm a pour périmètre 2 × (5 + 4) = 18 et pour aire 5 × 4 = 20 : P = 18 cm et A = 20 cm².`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Rectangle', texte: 'Quadrilatère qui a quatre angles droits. C’est un parallélogramme particulier.' },
    { type: 'propriete', titre: 'Diagonales', texte: 'Les diagonales d’un rectangle se coupent en leur milieu et ont la même longueur.' },
    { type: 'methode', titre: 'Démontrer', texte: 'Trois angles droits ; ou parallélogramme avec un angle droit ; ou parallélogramme avec des diagonales de même longueur.' },
    { type: 'formule', titre: 'Périmètre et aire', texte: 'P = 2 × (L + l) ; A = L × l.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Un rectangle qui se déforme',
      consigne: 'Déplace A, B ou C : la figure reste un rectangle. Compare les diagonales AC et BD dans le tableau.',
      props: { scene: 'parallelogramme', options: { forme: 'rectangle' } },
    },
  ],
  exemples: [
    {
      titre: 'Démontrer qu’un parallélogramme est un rectangle',
      enonce: 'ABCD est un parallélogramme dont les diagonales mesurent AC = 7 cm et BD = 7 cm. Quelle est sa nature ?',
      etapes: ['ABCD est un parallélogramme.', 'Ses diagonales ont la même longueur.'],
      conclusion: 'Un parallélogramme dont les diagonales ont la même longueur est un rectangle : **ABCD est un rectangle**.',
    },
    {
      titre: 'Un rectangle de périmètre donné',
      enonce: 'Construis un rectangle de périmètre 18 cm et de longueur 5 cm, puis calcule son aire.',
      etapes: ['La longueur et la largeur ensemble font la moitié du périmètre : 18 : 2 = 9.', 'Largeur : 9 − 5 = 4, soit 4 cm. On construit un rectangle de 5 cm sur 4 cm.', 'Aire : 5 × 4 = 20.'],
      conclusion: 'Le rectangle mesure 5 cm sur 4 cm et son aire vaut **20 cm²**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'ABCD est un rectangle avec AC = 9 cm. Combien mesure BD (en cm) ?',
      reponse: { type: 'nombre', valeur: 9 },
      corrige: ['Les diagonales d’un rectangle ont la même longueur : BD = AC = **9 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule le périmètre d’un rectangle de 7,5 cm sur 4 cm (en cm).',
      reponse: { type: 'nombre', valeur: 23 },
      corrige: ['On calcule 2 × (7,5 + 4) = 2 × 11,5 = 23.', 'Le périmètre est **23 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'ABCD est un parallélogramme dont l’angle ABC est droit. Combien mesure l’angle CDA (en degrés) ?',
      reponse: { type: 'nombre', valeur: 90 },
      corrige: ['Un parallélogramme qui a un angle droit est un rectangle : ses quatre angles sont droits.', 'L’angle CDA mesure **90°**.'],
    },
    {
      niveau: 2,
      enonce: 'Un rectangle a une aire de 48 cm² et une longueur de 8 cm. Quelle est sa largeur (en cm) ?',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['A = L × l, donc l = A : L.', 'On calcule 48 : 8 = 6 : la largeur est **6 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Un rectangle a un périmètre de 30 cm et sa longueur est le double de sa largeur. Quelle est son aire (en cm²) ?',
      reponse: { type: 'nombre', valeur: 50 },
      indice: 'La longueur et la largeur ensemble font 15 cm : cela représente trois fois la largeur.',
      corrige: ['Longueur et largeur ensemble : 30 : 2 = 15.', 'La longueur vaut deux largeurs : trois largeurs font 15 cm, donc la largeur mesure 15 : 3 = 5 et la longueur 2 × 5 = 10.', 'Aire : 10 × 5 = 50, soit **50 cm²**.'],
    },
  ],
  questions: [
    {
      question: 'Un quadrilatère dont les diagonales ont la même longueur est-il un rectangle ?',
      reponse: 'Pas forcément : il faut aussi que les diagonales aient le même milieu. Un trapèze isocèle a des diagonales de même longueur sans être un rectangle.',
    },
    {
      question: 'Pourquoi suffit-il de vérifier trois angles droits ?',
      reponse: 'La somme des angles d’un quadrilatère vaut 360°. Si trois angles mesurent 90°, le quatrième mesure 360° − 270° = 90°.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Du parallélogramme au rectangle',
    objectif: 'Voir qu’un parallélogramme qui a un angle droit, ou des diagonales égales, est un rectangle.',
    consignes: [
      'Choisis « Parallélogramme », puis déplace C jusqu’à obtenir un angle droit en B : que dit la planche ?',
      'Choisis « Rectangle » : compare AC et BD dans le tableau.',
      'Déplace A ou B : les diagonales gardent-elles la même longueur ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'parallelogramme' } },
    questions: [
      { question: 'Que peut-on dire des diagonales d’un rectangle ?', reponse: 'Elles ont la même longueur et se coupent en leur milieu.' },
      { question: 'Un parallélogramme avec un angle droit est-il un rectangle ?', reponse: 'Oui : ses angles consécutifs sont supplémentaires et ses angles opposés égaux, donc ses quatre angles sont droits.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: 'Un parallélogramme dont les diagonales ont la même longueur est :', options: ['un losange', 'un rectangle', 'un trapèze', 'quelconque'], correct: 1, explication: 'C’est une propriété caractéristique du rectangle.' },
    { question: 'Le périmètre d’un rectangle de 6 cm sur 2 cm est :', options: ['12 cm', '16 cm', '8 cm', '14 cm'], correct: 1, explication: 'On calcule 2 × (6 + 2) = 16.' },
    { question: 'Les diagonales d’un rectangle sont toujours :', options: ['perpendiculaires', 'de même longueur', 'parallèles', 'égales aux côtés'], correct: 1, explication: 'Elles ont la même longueur et se coupent en leur milieu ; elles ne sont perpendiculaires que pour un carré.' },
    { question: 'L’aire d’un rectangle de 9 cm sur 4 cm est :', options: ['13 cm²', '26 cm²', '36 cm²', '36 cm'], correct: 2, explication: 'On calcule 9 × 4 = 36 ; une aire s’exprime en cm².' },
  ],
  references: references('Rectangle', 'mathematique_5e_11'),
};

export default G6;
