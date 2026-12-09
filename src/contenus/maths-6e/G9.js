// Mathématiques 6e, G9 : Repérage sur la sphère.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G9 = {
  ref: 'maths-6e:G9',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Connaître le vocabulaire de la sphère et du globe terrestre : centre, rayon, axe des pôles, équateur, hémisphères.',
    'Définir les méridiens, les parallèles, la latitude et la longitude d’un point.',
    'Lire les coordonnées géographiques d’un point et placer un point de coordonnées données.',
  ],
  prerequis: ['Cercle (chapitre G2) et angles (chapitre G5).', 'Repérage dans le plan (chapitre A10).'],
  cours: [
    {
      titre: '1. Sphère et boule',
      texte: `La **sphère** de centre O et de rayon r est formée de tous les points de l’espace situés à la distance r de O. La **boule** est formée de la sphère et de tous les points situés à l’intérieur.

Un **grand cercle** est un cercle tracé sur la sphère qui a pour centre le centre O de la sphère.

La Terre a à peu près la forme d’une boule ; on la représente par un **globe terrestre**.`,
    },
    {
      titre: '2. Pôles, équateur, méridiens et parallèles',
      texte: `La Terre tourne autour de l’**axe des pôles**, qui passe par le **pôle Nord** et le **pôle Sud**.

L’**équateur** est le grand cercle perpendiculaire à l’axe des pôles : il partage le globe en deux **hémisphères**, Nord et Sud.

Un **méridien** est un demi-grand cercle qui joint les deux pôles. Le **méridien d’origine** est celui qui passe par Greenwich, près de Londres.

Un **parallèle** est un cercle du globe parallèle à l’équateur. Les parallèles sont de plus en plus petits quand on s’approche des pôles.`,
    },
    {
      titre: '3. Latitude et longitude',
      texte: `La **latitude** d’un point indique de combien de degrés il est au nord (N) ou au sud (S) de l’équateur : elle va de 0° (sur l’équateur) à 90° (aux pôles). Tous les points d’un même parallèle ont la même latitude.

La **longitude** d’un point indique de combien de degrés son méridien est à l’est (E) ou à l’ouest (O) du méridien de Greenwich : elle va de 0° à 180°. Tous les points d’un même méridien ont la même longitude.`,
    },
    {
      titre: '4. Coordonnées géographiques',
      texte: `Les **coordonnées géographiques** d’un point sont sa latitude puis sa longitude : on écrit par exemple P(15° N ; 17° O). Ce point P se trouve près de Dakar, dans l’hémisphère Nord, à l’ouest du méridien de Greenwich.

Le point où l’équateur coupe le méridien de Greenwich a pour coordonnées (0° ; 0°).

Sur un **planisphère** (carte du monde à plat), l’équateur et le méridien de Greenwich jouent le rôle des deux axes d’un repère du plan.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Sphère',
      texte: 'La sphère de centre O et de rayon r est formée des points de l’espace situés à la distance r de O.',
    },
    {
      type: 'vocabulaire',
      titre: 'Équateur, méridiens, parallèles',
      texte: 'Équateur : grand cercle perpendiculaire à l’axe des pôles. Méridien : demi-grand cercle d’un pôle à l’autre. Parallèle : cercle parallèle à l’équateur.',
    },
    {
      type: 'definition',
      titre: 'Latitude et longitude',
      texte: 'Latitude : de 0° à 90°, Nord ou Sud de l’équateur. Longitude : de 0° à 180°, Est ou Ouest du méridien de Greenwich.',
    },
    {
      type: 'regle',
      titre: 'Écrire des coordonnées',
      texte: 'On écrit la latitude, puis la longitude : P(15° N ; 17° O).',
    },
  ],
  visualisations: [
    {
      widget: 'sphere-reperage',
      titre: 'Le globe, ses méridiens et ses parallèles',
      consigne: 'Fais tourner le globe et déplace le point P : lis sa latitude et sa longitude. Passe en vue « Planisphère » pour retrouver un repère du plan.',
      props: { points: [{ nom: 'P', lat: 15, lon: -17 }], vue: 'globe' },
    },
  ],
  exemples: [
    {
      titre: 'Lire des coordonnées',
      enonce: 'Un point A est situé 30° au sud de l’équateur, sur un méridien situé 45° à l’est du méridien de Greenwich. Écris ses coordonnées géographiques.',
      etapes: ['Latitude : 30° au sud de l’équateur, soit 30° S.', 'Longitude : 45° à l’est de Greenwich, soit 45° E.'],
      conclusion: 'A(30° S ; 45° E), dans l’hémisphère Sud.',
    },
    {
      titre: 'Même parallèle ou même méridien ?',
      enonce: 'Les points B(20° N ; 10° O) et C(20° N ; 60° E) sont-ils sur le même parallèle ? sur le même méridien ?',
      etapes: ['B et C ont la même latitude, 20° N : ils sont sur le même parallèle.', 'Leurs longitudes sont différentes : ils ne sont pas sur le même méridien.'],
      conclusion: 'B et C sont sur le **même parallèle**, mais sur des méridiens différents.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Comment s’appelle le grand cercle qui partage le globe en hémisphère Nord et hémisphère Sud ?',
      reponse: { type: 'choix', options: ['Le méridien de Greenwich', 'L’équateur', 'Un parallèle quelconque', 'L’axe des pôles'], correct: 1 },
      corrige: ['C’est **l’équateur**, perpendiculaire à l’axe des pôles.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est la latitude du pôle Nord (en degrés) ?',
      reponse: { type: 'nombre', valeur: 90 },
      corrige: ['La latitude va de 0° sur l’équateur à **90°** aux pôles : le pôle Nord est à 90° N.'],
    },
    {
      niveau: 2,
      enonce: 'Des points situés sur un même méridien ont forcément la même :',
      reponse: { type: 'choix', options: ['latitude', 'longitude', 'latitude et longitude', 'distance à l’équateur'], correct: 1 },
      corrige: ['Un méridien correspond à une longitude : ses points ont la même **longitude**, mais des latitudes différentes.'],
    },
    {
      niveau: 2,
      enonce: 'Un point est sur l’équateur, 25° à l’ouest du méridien de Greenwich. Quelles sont ses coordonnées géographiques ?',
      reponse: { type: 'choix', options: ['(0° ; 25° O)', '(25° O ; 0°)', '(25° N ; 0°)', '(0° ; 25° E)'], correct: 0 },
      corrige: ['Sur l’équateur, la latitude est 0° ; la longitude est 25° O.', 'On écrit d’abord la latitude : **(0° ; 25° O)**.'],
    },
    {
      niveau: 3,
      enonce: 'Le point D a pour coordonnées (10° N ; 20° E). On se déplace vers le sud, le long de son méridien, de 25°. Quelle est la nouvelle latitude, en degrés au sud de l’équateur ?',
      reponse: { type: 'nombre', valeur: 15 },
      indice: 'Il faut d’abord parcourir 10° pour atteindre l’équateur.',
      corrige: ['De 10° N à l’équateur : 10°.', 'Il reste 25° − 10° = 15° à parcourir au sud de l’équateur.', 'Nouvelle position : **15° S**, toujours à 20° E.'],
    },
    {
      niveau: 3,
      enonce: 'Deux points E et F sont sur l’équateur, E à 40° E et F à 30° O. De combien de degrés faut-il tourner autour de l’axe des pôles pour aller de l’un à l’autre, par le méridien de Greenwich ?',
      reponse: { type: 'nombre', valeur: 70 },
      corrige: ['De F au méridien de Greenwich : 30° ; du méridien de Greenwich à E : 40°.', 'Au total : 30° + 40° = **70°**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi la longitude n’a-t-elle pas de sens au pôle Nord ?',
      reponse: 'Parce que tous les méridiens se rejoignent aux pôles : le pôle Nord est sur tous les méridiens à la fois.',
    },
    {
      question: 'Tous les parallèles ont-ils la même longueur ?',
      reponse: 'Non : l’équateur est le plus grand ; les parallèles rapetissent quand on s’approche des pôles.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Promenade sur le globe',
    objectif: 'Relier les déplacements sur le globe aux changements de latitude et de longitude.',
    consignes: [
      'Déplace P vers le nord, le long de son méridien : quelle coordonnée change ?',
      'Déplace P vers l’est, le long de son parallèle : quelle coordonnée change ?',
      'Place P au point (0° ; 0°), puis passe en vue « Planisphère » pour le retrouver.',
    ],
    visualisation: {
      widget: 'sphere-reperage',
      titre: 'Ton globe',
      props: { points: [{ nom: 'P', lat: 15, lon: -17 }], vue: 'globe' },
    },
    questions: [
      {
        question: 'Quand P se déplace le long d’un méridien, quelle coordonnée change ?',
        reponse: 'La latitude ; la longitude reste la même.',
      },
      {
        question: 'Où se trouve le point (0° ; 0°) ?',
        reponse: 'À l’intersection de l’équateur et du méridien de Greenwich.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Le globe se manipule dans la visualisation de la partie 6 (rotation, déplacement du point, vue planisphère) ; une simulation 3D séparée n’est pas encore prévue pour ce chapitre.',
  quiz: [
    {
      question: 'Un méridien relie :',
      options: ['deux points de l’équateur', 'le pôle Nord au pôle Sud', 'Dakar à Greenwich', 'deux parallèles'],
      correct: 1,
      explication: 'Un méridien est un demi-grand cercle qui va d’un pôle à l’autre.',
    },
    {
      question: 'La latitude d’un point de l’équateur est :',
      options: ['0°', '90°', '180°', '45°'],
      correct: 0,
      explication: 'La latitude se mesure à partir de l’équateur : elle y vaut 0°.',
    },
    {
      question: 'Dans l’écriture P(15° N ; 17° O), que vaut la longitude ?',
      options: ['15° N', '17° O', '15° O', '17° N'],
      correct: 1,
      explication: 'On écrit d’abord la latitude (15° N), puis la longitude (17° O).',
    },
    {
      question: 'Des points situés sur un même parallèle ont la même :',
      options: ['longitude', 'latitude', 'longitude et latitude', 'aucune des deux'],
      correct: 1,
      explication: 'Un parallèle correspond à une latitude.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Repérage sur la sphère »',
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

export default G9;
