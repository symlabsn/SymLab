// Mathématiques 6e, G1 : Introduction à la géométrie.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G1 = {
  ref: 'maths-6e:G1',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Connaître et noter les objets de base : point, droite, segment, demi-droite.',
    'Utiliser les symboles ∈ et ∉, et reconnaître des points alignés.',
    'Mesurer un segment, construire son milieu et coder une figure.',
  ],
  prerequis: ['Savoir utiliser une règle graduée.'],
  cours: [
    {
      titre: '1. Points et droites',
      texte: `Un **point** se représente par une petite croix et se nomme par une lettre majuscule : le point A.

Une **droite** est illimitée des deux côtés : on n’en dessine qu’une partie. On la nomme par deux de ses points, (AB), ou par une lettre entre parenthèses, (d).
- Par un point passent une **infinité** de droites.
- Par deux points distincts passe **une seule** droite.

Deux droites qui ont un seul point commun sont **sécantes** ; ce point est leur **point d’intersection**.`,
    },
    {
      titre: '2. Segments et demi-droites',
      texte: `Le **segment** [AB] est la partie de la droite (AB) comprise entre A et B ; A et B sont ses **extrémités**. Sa **longueur**, notée AB (sans crochets), se mesure à la règle : AB = 5 cm.

La **demi-droite** [AB) est la partie de la droite (AB) qui commence en A (son **origine**) et passe par B ; elle est illimitée du côté de B.

Attention aux notations : (AB) est une droite, [AB] un segment, [AB) une demi-droite et AB une longueur.`,
    },
    {
      titre: '3. Appartenance et alignement',
      texte: `Si le point C est sur la droite (AB), on dit qu’il **appartient** à (AB) et on écrit C ∈ (AB). Sinon, on écrit C ∉ (AB). Les symboles ∈ et ∉ s’utilisent aussi avec un segment ou une demi-droite.

Des points sont **alignés** quand ils sont sur une même droite. Trois points A, B, C sont alignés lorsque C ∈ (AB).

Un point peut appartenir à la droite (AB) sans appartenir au segment [AB] : c’est le cas quand il est « au-delà » de A ou de B.`,
    },
    {
      titre: '4. Milieu d’un segment et codage',
      texte: `Le **milieu** M du segment [AB] est le point de [AB] situé à égale distance de A et de B : M ∈ [AB] et MA = MB. Si AB = 7 cm, alors AM = MB = 3,5 cm.

On **code** une figure pour montrer des longueurs égales : on marque les segments de même longueur avec le même petit signe (un trait, deux traits…).`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Notations',
      texte: '(AB) : droite ; [AB] : segment d’extrémités A et B ; [AB) : demi-droite d’origine A passant par B ; AB : longueur du segment [AB].',
    },
    {
      type: 'propriete',
      titre: 'Droites et points',
      texte: 'Par deux points distincts passe une seule droite. Par un point passent une infinité de droites.',
    },
    {
      type: 'definition',
      titre: 'Points alignés',
      texte: 'Des points sont alignés s’ils appartiennent à une même droite.',
    },
    {
      type: 'definition',
      titre: 'Milieu',
      texte: 'Le milieu M de [AB] est le point tel que $M \\in [AB]$ et $MA = MB$.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Droite, segment, demi-droite et alignement',
      consigne: 'Choisis droite, segment ou demi-droite, puis déplace C : quand appartient-il à l’objet tracé ? Quand A, B et C sont-ils alignés ?',
      props: { scene: 'droites' },
    },
  ],
  exemples: [
    {
      titre: 'Appartenir à une droite mais pas à un segment',
      enonce: 'A, B et C sont alignés dans cet ordre. Complète avec ∈ ou ∉ : C … (AB) ; C … [AB] ; C … [AB).',
      etapes: ['C est sur la droite (AB) : C ∈ (AB).', 'C est au-delà de B, donc en dehors du segment : C ∉ [AB].', 'La demi-droite [AB) part de A et passe par B : elle contient C. C ∈ [AB).'],
      conclusion: 'C ∈ (AB), C ∉ [AB] et C ∈ [AB).',
    },
    {
      titre: 'Longueurs de points alignés',
      enonce: 'A, B, C sont alignés dans cet ordre, avec AB = 4,5 cm et BC = 3 cm. Calcule AC.',
      etapes: ['B est entre A et C : AC = AB + BC.', 'AC = 4,5 + 3 = 7,5.'],
      conclusion: '**AC = 7,5 cm**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Combien de droites passent par deux points distincts A et B ?',
      reponse: { type: 'nombre', valeur: 1 },
      corrige: ['Par deux points distincts passe **une seule** droite : la droite (AB).'],
    },
    {
      niveau: 1,
      enonce: 'Comment note-t-on la demi-droite d’origine E qui passe par F ?',
      reponse: { type: 'choix', options: ['[EF)', '(EF)', '[EF]', '[FE)'], correct: 0 },
      corrige: ['On écrit d’abord l’origine, avec un crochet de son côté, puis le point de passage avec une parenthèse : **[EF)**.'],
    },
    {
      niveau: 2,
      enonce: 'Le segment [AB] mesure 7 cm et M est son milieu. Combien mesure AM (en cm) ?',
      reponse: { type: 'nombre', valeur: 3.5 },
      corrige: ['Le milieu partage le segment en deux segments de même longueur.', 'AM = 7 : 2 = **3,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'A, B et C sont alignés dans cet ordre ; AC = 10 cm et AB = 6,2 cm. Calcule BC (en cm).',
      reponse: { type: 'nombre', valeur: 3.8 },
      corrige: ['B est entre A et C : AB + BC = AC.', 'BC = 10 − 6,2 = **3,8 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'E, G, F sont alignés dans cet ordre, EF = 9 cm et EG est le double de GF. Calcule GF (en cm).',
      reponse: { type: 'nombre', valeur: 3 },
      indice: 'EG + GF = 9 et EG vaut deux fois GF : EF contient trois fois GF.',
      corrige: ['EG + GF = EF = 9 et EG = 2 × GF.', 'Donc 2 × GF + GF = 3 × GF = 9.', 'GF = 9 : 3 = **3 cm** (et EG = 6 cm).'],
    },
    {
      niveau: 3,
      enonce: 'On place quatre points A, B, C, D, trois d’entre eux n’étant jamais alignés. Combien de droites différentes passent par deux de ces points ?',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['On les liste sans doublon : (AB), (AC), (AD), (BC), (BD), (CD).', 'Il y a **6 droites**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi ne peut-on pas mesurer la longueur d’une droite ?',
      reponse: 'Parce qu’une droite est illimitée des deux côtés. On ne peut mesurer que des segments.',
    },
    {
      question: 'Quelle différence y a-t-il entre [AB] et AB ?',
      reponse: '[AB] désigne le segment (un objet géométrique) ; AB désigne sa longueur (un nombre, avec une unité).',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Où placer C ?',
    objectif: 'Distinguer droite, segment et demi-droite à l’aide de l’appartenance.',
    consignes: [
      'Choisis « Segment [AB] » et place C pour que C ∈ [AB].',
      'Choisis « Demi-droite [AB) » et place C pour que C ∈ [AB) mais C ∉ [AB].',
      'Choisis « Droite (AB) » et place C pour que C ∈ (AB) mais C ∉ [AB).',
      'Dans chaque cas, vérifie que A, B et C sont alignés.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'droites' },
    },
    questions: [
      {
        question: 'Où est C quand C ∈ [AB) mais C ∉ [AB] ?',
        reponse: 'Sur la droite (AB), au-delà de B (du côté opposé à A).',
      },
      {
        question: 'Où est C quand C ∈ (AB) mais C ∉ [AB) ?',
        reponse: 'Sur la droite (AB), avant A (du côté opposé à B).',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 et les instruments réels (règle, crayon) : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Combien de droites passent par un point donné ?',
      options: ['Une seule', 'Deux', 'Une infinité', 'Aucune'],
      correct: 2,
      explication: 'Par un point passent une infinité de droites ; par deux points distincts, une seule.',
    },
    {
      question: 'Que désigne la notation [AB] ?',
      options: ['Une droite', 'Un segment', 'Une demi-droite', 'Une longueur'],
      correct: 1,
      explication: '[AB] est le segment d’extrémités A et B ; sa longueur se note AB.',
    },
    {
      question: 'A, B, C sont alignés dans cet ordre. Laquelle de ces écritures est fausse ?',
      options: ['B ∈ [AC]', 'C ∈ (AB)', 'A ∈ [BC]', 'C ∈ [AB)'],
      correct: 2,
      explication: 'A est en dehors du segment [BC], puisque B est entre A et C : A ∉ [BC].',
    },
    {
      question: 'M est le milieu de [AB] et AB = 12 cm. Combien mesure MB ?',
      options: ['12 cm', '24 cm', '6 cm', '3 cm'],
      correct: 2,
      explication: 'MB = 12 : 2 = 6 : le milieu partage [AB] en deux segments de 6 cm.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Introduction à la géométrie »',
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

export default G1;
