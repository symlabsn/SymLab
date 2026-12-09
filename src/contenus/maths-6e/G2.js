// Mathématiques 6e, G2 : Le cercle.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G2 = {
  ref: 'maths-6e:G2',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Connaître le vocabulaire du cercle : centre, rayon, diamètre, corde, arc, disque.',
    'Tracer un cercle au compas et situer un point par rapport à un cercle.',
    'Calculer le périmètre d’un cercle et l’aire d’un disque avec π ≈ 3,14.',
  ],
  prerequis: ['Segment, longueur et milieu (chapitre G1).', 'Multiplier des nombres décimaux.'],
  cours: [
    {
      titre: '1. Cercle, centre et rayon',
      texte: `Le **cercle** de centre O et de rayon r est formé de tous les points situés à la distance r du point O. On le trace au **compas** : la pointe sur le centre, l’écartement égal au rayon.

Pour un point M et un cercle de centre O et de rayon r :
- si OM = r, M est **sur** le cercle ;
- si OM < r, M est **à l’intérieur** du cercle ;
- si OM > r, M est **à l’extérieur** du cercle.

Le **disque** de centre O et de rayon r est formé du cercle et de tous les points situés à l’intérieur.`,
    },
    {
      titre: '2. Corde, diamètre et arc',
      texte: `Une **corde** est un segment qui joint deux points du cercle. Un **diamètre** est une corde qui passe par le centre : c’est la plus longue des cordes.

La longueur d d’un diamètre est le double du rayon : d = 2 × r. Le centre est le milieu de chaque diamètre.

Un **arc** est une partie du cercle comprise entre deux de ses points.`,
    },
    {
      titre: '3. Périmètre du cercle',
      texte: `La longueur d’un cercle (son **périmètre**) se calcule avec le nombre **π** (« pi ») : P = 2 × π × r, ou encore P = π × d.

π n’est pas un nombre décimal ; on utilise la valeur approchée **3,14**. Le résultat est alors une valeur approchée, que l’on écrit avec le signe ≈.

Pour un cercle de rayon 5 cm : P ≈ 2 × 3,14 × 5 = 31,4 ; le périmètre vaut environ 31,4 cm.`,
    },
    {
      titre: '4. Aire du disque',
      texte: `L’aire d’un disque de rayon r est A = π × r × r.

Pour un disque de rayon 3 cm : A ≈ 3,14 × 3 × 3 = 28,26 ; l’aire vaut environ 28,26 cm².

Attention : le périmètre est une longueur (en cm, m…), l’aire une surface (en cm², m²…).`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Cercle',
      texte: 'Le cercle de centre O et de rayon r est formé des points M tels que OM = r.',
    },
    {
      type: 'vocabulaire',
      titre: 'Corde, diamètre, arc',
      texte: 'Corde : segment qui joint deux points du cercle. Diamètre : corde qui passe par le centre (d = 2 × r). Arc : partie du cercle entre deux points.',
    },
    {
      type: 'formule',
      titre: 'Périmètre du cercle',
      texte: 'P = 2 × π × r = π × d, avec π ≈ 3,14.',
    },
    {
      type: 'formule',
      titre: 'Aire du disque',
      texte: 'A = π × r × r, avec π ≈ 3,14.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Rayon, diamètre et position d’un point',
      consigne: 'Déplace A pour changer le rayon, puis M : quand M est-il sur le cercle ? Lis aussi les valeurs approchées du périmètre et de l’aire.',
      props: { scene: 'cercle' },
    },
  ],
  exemples: [
    {
      titre: 'Situer des points',
      enonce: 'Un cercle de centre O a un rayon de 4 cm. On mesure OE = 3,5 cm, OF = 4 cm et OG = 5 cm. Où sont E, F et G ?',
      etapes: ['On compare chaque distance au rayon 4 cm.', '3,5 < 4 : E est à l’intérieur du cercle.', 'OF est égale au rayon : F est sur le cercle.', '5 > 4 : G est à l’extérieur du cercle.'],
      conclusion: 'E est à l’intérieur, F sur le cercle et G à l’extérieur.',
    },
    {
      titre: 'Tours de piste',
      enonce: 'Une piste circulaire a un rayon de 50 m. Awa en fait 2 tours. Quelle distance parcourt-elle environ ?',
      etapes: ['Un tour : P ≈ 2 × 3,14 × 50 = 314, soit environ 314 m.', 'Deux tours : 314 × 2 = 628.'],
      conclusion: 'Awa parcourt environ **628 m**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un cercle a un rayon de 4 cm. Combien mesure son diamètre (en cm) ?',
      reponse: { type: 'nombre', valeur: 8 },
      corrige: ['Le diamètre est le double du rayon : d = 2 × 4 = **8 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Le segment [AB] joint deux points d’un cercle sans passer par son centre. Comment l’appelle-t-on ?',
      reponse: { type: 'choix', options: ['Un rayon', 'Une corde', 'Un diamètre', 'Un arc'], correct: 1 },
      corrige: ['Un segment qui joint deux points du cercle est une **corde** ; il ne serait un diamètre que s’il passait par le centre.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule une valeur approchée du périmètre d’un cercle de rayon 5 cm, avec π ≈ 3,14 (en cm).',
      reponse: { type: 'nombre', valeur: 31.4 },
      corrige: ['P = 2 × π × r.', 'P ≈ 2 × 3,14 × 5 = 31,4, soit environ **31,4 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule une valeur approchée de l’aire d’un disque de rayon 3 cm, avec π ≈ 3,14 (en cm²).',
      reponse: { type: 'nombre', valeur: 28.26 },
      corrige: ['A = π × r × r.', 'A ≈ 3,14 × 3 × 3 = 28,26, soit environ **28,26 cm²**.'],
    },
    {
      niveau: 3,
      enonce: 'Une roue de vélo a un diamètre de 60 cm. Quelle distance parcourt-elle environ en 10 tours (en cm), avec π ≈ 3,14 ?',
      reponse: { type: 'nombre', valeur: 1884 },
      indice: 'En un tour, la roue avance de la longueur de son cercle : P = π × d.',
      corrige: ['Un tour : P ≈ 3,14 × 60 = 188,4, soit environ 188,4 cm.', 'Dix tours : 188,4 × 10 = 1 884.', 'La roue parcourt environ **1 884 cm**, soit environ 18,84 m.'],
    },
    {
      niveau: 3,
      enonce: 'Le périmètre d’un cercle vaut environ 62,8 cm (avec π ≈ 3,14). Quel est son rayon (en cm) ?',
      reponse: { type: 'nombre', valeur: 10 },
      corrige: ['P = 2 × π × r, donc r = P : (2 × π).', 'r ≈ 62,8 : (2 × 3,14) = 62,8 : 6,28 = 10.', 'Le rayon mesure **10 cm**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi écrit-on P ≈ 31,4 cm, et non P = 31,4 cm, pour un cercle de 5 cm de rayon ?',
      reponse: 'Parce que 3,14 n’est qu’une valeur approchée de π : le résultat du calcul est lui aussi une valeur approchée.',
    },
    {
      question: 'Un diamètre est-il une corde ?',
      reponse: 'Oui : c’est une corde qui passe par le centre. C’est la plus longue des cordes du cercle.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Sur, dedans ou dehors ?',
    objectif: 'Relier la position d’un point à la comparaison de sa distance au centre avec le rayon.',
    consignes: [
      'Déplace M pour le placer sur le cercle : vérifie que OM = OA.',
      'Place M à l’intérieur, puis à l’extérieur du cercle, et compare chaque fois OM au rayon OA.',
      'Place A pour que le rayon mesure 1,5 cm, puis 3 cm : compare les périmètres et les aires affichés.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'cercle' },
    },
    questions: [
      {
        question: 'Quand le rayon double, que devient le périmètre ?',
        reponse: 'Il double aussi, car P = 2 × π × r.',
      },
      {
        question: 'Et l’aire du disque ?',
        reponse: 'Elle est multipliée par 4 : on multiplie r par 2 deux fois dans π × r × r.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 et un vrai compas : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Un cercle a un diamètre de 10 cm. Son rayon mesure :',
      options: ['20 cm', '10 cm', '5 cm', '3,14 cm'],
      correct: 2,
      explication: 'Le rayon est la moitié du diamètre : 10 : 2 = 5.',
    },
    {
      question: 'Quelle formule donne le périmètre d’un cercle de rayon r ?',
      options: ['π × r × r', '2 × π × r', 'π + r', '2 × r'],
      correct: 1,
      explication: 'P = 2 × π × r ; π × r × r est l’aire du disque.',
    },
    {
      question: 'Un cercle de centre O a un rayon de 4 cm, et OM = 6 cm. Où est M ?',
      options: ['Sur le cercle', 'À l’intérieur du cercle', 'À l’extérieur du cercle', 'Au centre'],
      correct: 2,
      explication: '6 > 4 : M est plus loin du centre que les points du cercle.',
    },
    {
      question: 'Avec π ≈ 3,14, l’aire d’un disque de rayon 10 cm vaut environ :',
      options: ['62,8 cm²', '314 cm²', '31,4 cm²', '100 cm²'],
      correct: 1,
      explication: '3,14 × 10 × 10 = 314.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Le cercle »',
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

export default G2;
