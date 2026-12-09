// Mathématiques 6e, G6 : Polygones.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G6 = {
  ref: 'maths-6e:G6',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître et construire les triangles particuliers : isocèle, équilatéral, rectangle, rectangle isocèle.',
    'Tracer les médiatrices, médianes, hauteurs et bissectrices d’un triangle et constater qu’elles sont concourantes.',
    'Reconnaître et construire les quadrilatères particuliers, utiliser les propriétés de leurs diagonales et calculer des périmètres.',
  ],
  prerequis: ['Médiatrice, droites perpendiculaires et parallèles (chapitre G3).', 'Mesurer un angle (chapitre G5).'],
  cours: [
    {
      titre: '1. Polygones et périmètre',
      texte: `Un **polygone** est une figure fermée formée de segments, ses **côtés** ; les extrémités des côtés sont ses **sommets**. Un triangle a 3 côtés, un quadrilatère 4, un pentagone 5, un hexagone 6.

On nomme un polygone en citant ses sommets dans l’ordre du tour : ABCD. Une **diagonale** joint deux sommets qui ne se suivent pas, comme [AC] et [BD].

Le **périmètre** d’un polygone est la somme des longueurs de ses côtés.`,
    },
    {
      titre: '2. Triangles particuliers',
      texte: `- Un triangle **isocèle** a deux côtés de même longueur. Le sommet commun à ces deux côtés est le **sommet principal**, le troisième côté est la **base** ; ses deux angles à la base ont la même mesure.
- Un triangle **équilatéral** a ses trois côtés de même longueur ; ses trois angles mesurent 60°.
- Un triangle **rectangle** a un angle droit.
- Un triangle **rectangle isocèle** a un angle droit et deux côtés de l’angle droit de même longueur.

Pour construire un triangle dont on connaît les trois longueurs, on trace un côté à la règle, puis on reporte les deux autres longueurs au compas depuis ses extrémités : le troisième sommet est à l’intersection des deux arcs.`,
    },
    {
      titre: '3. Droites remarquables du triangle',
      texte: `Dans un triangle ABC :
- les trois **médiatrices** des côtés se coupent en un même point O, centre du cercle qui passe par les trois sommets (OA = OB = OC) ;
- la **médiane** issue de A passe par A et par le milieu du côté opposé [BC] ; les trois médianes se coupent en un même point ;
- la **hauteur** issue de A passe par A et est perpendiculaire à (BC) ; les trois hauteurs se coupent en un même point ;
- les trois **bissectrices** des angles se coupent en un même point.

Des droites qui passent par un même point sont dites **concourantes**.`,
    },
    {
      titre: '4. Quadrilatères particuliers',
      texte: `- Un **trapèze** a deux côtés parallèles, ses **bases**. Un trapèze **rectangle** a un angle droit ; un trapèze **isocèle** a pour axe de symétrie la médiatrice de ses bases.
- Un **parallélogramme** a ses côtés opposés parallèles deux à deux ; ses diagonales se coupent en leur milieu.
- Un **rectangle** a quatre angles droits ; ses diagonales ont la même longueur et se coupent en leur milieu.
- Un **losange** a quatre côtés de même longueur ; ses diagonales sont perpendiculaires et se coupent en leur milieu.
- Un **carré** a quatre angles droits et quatre côtés de même longueur : c’est à la fois un rectangle et un losange.

Inversement, un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme ; si, de plus, ses diagonales ont la même longueur, c’est un rectangle ; si elles sont perpendiculaires, c’est un losange.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Triangles particuliers',
      texte: 'Isocèle : deux côtés de même longueur. Équilatéral : trois côtés de même longueur. Rectangle : un angle droit.',
    },
    {
      type: 'propriete',
      titre: 'Médiatrices d’un triangle',
      texte: 'Les trois médiatrices d’un triangle sont concourantes en O, centre du cercle qui passe par les trois sommets.',
    },
    {
      type: 'propriete',
      titre: 'Diagonales',
      texte: 'Rectangle : diagonales de même longueur, qui se coupent en leur milieu. Losange : diagonales perpendiculaires, qui se coupent en leur milieu. Carré : les deux à la fois.',
    },
    {
      type: 'formule',
      titre: 'Périmètres',
      texte: 'Carré de côté c : P = 4 × c. Rectangle de longueur L et de largeur l : P = 2 × (L + l). Triangle équilatéral de côté c : P = 3 × c.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Nature d’un triangle',
      consigne: 'Déplace les sommets pour obtenir un triangle isocèle, équilatéral, rectangle, puis rectangle isocèle.',
      props: { scene: 'triangle' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Quadrilatères particuliers et diagonales',
      consigne: 'Déplace les sommets pour obtenir un trapèze, un parallélogramme, un rectangle, un losange puis un carré ; observe les diagonales.',
      props: { scene: 'quadrilatere' },
    },
  ],
  exemples: [
    {
      titre: 'Périmètre d’un triangle isocèle',
      enonce: 'Le triangle ABC est isocèle en A, avec AB = 5 cm et BC = 3 cm. Calcule son périmètre.',
      etapes: ['Le triangle est isocèle en A : les côtés issus de A ont la même longueur, donc AC = AB = 5 cm.', 'Périmètre : 5 + 5 + 3 = 13.'],
      conclusion: 'Le périmètre de ABC est **13 cm**.',
    },
    {
      titre: 'Reconnaître un losange',
      enonce: 'Le quadrilatère EFGH a ses diagonales [EG] et [FH] qui se coupent en leur milieu et qui sont perpendiculaires. Quelle est sa nature ?',
      etapes: ['Ses diagonales se coupent en leur milieu : c’est un parallélogramme.', 'Elles sont en plus perpendiculaires : ses quatre côtés ont la même longueur.'],
      conclusion: 'EFGH est un **losange**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Un triangle qui a deux côtés de même longueur est :',
      reponse: { type: 'choix', options: ['équilatéral', 'isocèle', 'rectangle', 'quelconque'], correct: 1 },
      corrige: ['Deux côtés de même longueur : le triangle est **isocèle** (il est équilatéral si les trois côtés sont égaux).'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le périmètre d’un triangle équilatéral de côté 4,5 cm (en cm) ?',
      reponse: { type: 'nombre', valeur: 13.5 },
      corrige: ['Les trois côtés mesurent 4,5 cm : P = 3 × 4,5 = **13,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Un quadrilatère a ses quatre côtés de même longueur. C’est forcément :',
      reponse: { type: 'choix', options: ['un carré', 'un losange', 'un rectangle', 'un trapèze rectangle'], correct: 1 },
      corrige: ['Quatre côtés de même longueur : c’est un **losange**. Ce n’est un carré que s’il a en plus un angle droit.'],
    },
    {
      niveau: 2,
      enonce: 'Le triangle RST est isocèle en S, avec SR = 7 cm et RT = 5 cm. Calcule son périmètre (en cm).',
      reponse: { type: 'nombre', valeur: 19 },
      corrige: ['Isocèle en S : les côtés issus de S sont égaux, donc ST = SR = 7 cm.', 'P = 7 + 7 + 5 = **19 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'ABCD est un rectangle et ses diagonales se coupent en O. On sait que AC = 10 cm. Combien mesure OB (en cm) ?',
      reponse: { type: 'nombre', valeur: 5 },
      indice: 'Utilise les deux propriétés des diagonales d’un rectangle.',
      corrige: ['Les diagonales d’un rectangle ont la même longueur : BD = AC = 10 cm.', 'Elles se coupent en leur milieu : OB = 10 : 2 = **5 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Les trois médiatrices d’un triangle ABC se coupent en O, et OA = 3,2 cm. Combien mesure OC (en cm) ?',
      reponse: { type: 'nombre', valeur: 3.2 },
      corrige: ['O est sur la médiatrice de [AC] : il est à égale distance de A et de C.', 'Donc OC = OA = **3,2 cm** (et de même OB = 3,2 cm). Le cercle de centre O et de rayon 3,2 cm passe par A, B et C.'],
    },
  ],
  questions: [
    {
      question: 'Un carré est-il un rectangle ? un losange ?',
      reponse: 'Oui aux deux : il a quatre angles droits, comme un rectangle, et quatre côtés de même longueur, comme un losange.',
    },
    {
      question: 'Pourquoi le point de concours O des médiatrices d’un triangle ABC est-il le centre d’un cercle qui passe par A, B et C ?',
      reponse: 'O est sur chaque médiatrice, donc à égale distance des extrémités de chaque côté : OA = OB = OC.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Fabrique les quadrilatères particuliers',
    objectif: 'Relier la nature d’un quadrilatère aux propriétés de ses diagonales.',
    consignes: [
      'Déplace les sommets pour obtenir un trapèze, puis un parallélogramme.',
      'Transforme le parallélogramme en rectangle, puis en losange, puis en carré.',
      'À chaque étape, compare les longueurs AC et BD et regarde si les diagonales sont perpendiculaires.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'quadrilatere' },
    },
    questions: [
      {
        question: 'Pour quels quadrilatères les diagonales sont-elles perpendiculaires ?',
        reponse: 'Pour le losange et le carré.',
      },
      {
        question: 'Pour quels quadrilatères les diagonales ont-elles la même longueur ?',
        reponse: 'Pour le rectangle et le carré.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 et les instruments réels : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Un triangle dont les trois angles mesurent 60° est :',
      options: ['rectangle', 'équilatéral', 'isocèle seulement', 'quelconque'],
      correct: 1,
      explication: 'Les trois angles d’un triangle équilatéral mesurent 60°.',
    },
    {
      question: 'La médiane issue de A dans le triangle ABC passe par A et par :',
      options: ['le milieu de [BC]', 'le point B', 'le pied de la perpendiculaire à (BC)', 'le centre du cercle passant par A, B, C'],
      correct: 0,
      explication: 'Une médiane joint un sommet au milieu du côté opposé.',
    },
    {
      question: 'Un rectangle a pour longueur 6 cm et pour largeur 4 cm. Son périmètre est :',
      options: ['10 cm', '24 cm', '20 cm', '12 cm'],
      correct: 2,
      explication: 'P = 2 × (6 + 4) = 20.',
    },
    {
      question: 'Quel quadrilatère a des diagonales perpendiculaires et de même longueur ?',
      options: ['Le rectangle', 'Le losange', 'Le carré', 'Le trapèze'],
      correct: 2,
      explication: 'Le carré est à la fois rectangle (diagonales de même longueur) et losange (diagonales perpendiculaires).',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Polygones »',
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

export default G6;
