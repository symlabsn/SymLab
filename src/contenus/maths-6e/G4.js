// Mathématiques 6e, G4 : Symétrie orthogonale par rapport à une droite donnée.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G4 = {
  ref: 'maths-6e:G4',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Construire le symétrique d’un point, d’un segment, d’une droite, d’un cercle et d’une figure par rapport à une droite.',
    'Utiliser les propriétés de conservation de la symétrie orthogonale.',
    'Reconnaître et tracer les axes de symétrie d’une figure.',
  ],
  prerequis: ['Médiatrice d’un segment (chapitre G3).', 'Tracer une perpendiculaire à l’équerre et reporter une longueur au compas.'],
  cours: [
    {
      titre: '1. Symétrique d’un point',
      texte: `Deux points M et M′ sont **symétriques par rapport à la droite (Δ)** lorsque (Δ) est la **médiatrice** du segment [MM′]. On dit que M′ est le symétrique de M, et (Δ) est l’**axe** de la symétrie.

Si M est sur (Δ), son symétrique est M lui-même.

Construction : on trace la perpendiculaire à (Δ) passant par M ; elle coupe (Δ) en H ; on place M′ de l’autre côté de (Δ), sur cette perpendiculaire, tel que HM′ = HM (au compas). Sur un quadrillage, on peut compter les carreaux.`,
    },
    {
      titre: '2. Symétrique d’une figure',
      texte: `Pour construire le symétrique d’une figure, on construit les symétriques de ses points importants (sommets, centre d’un cercle…), puis on trace.

Par pliage le long de l’axe, une figure et sa symétrique se **superposent** exactement.

Le symétrique d’un segment est un segment, celui d’une droite est une droite, celui d’un cercle est un cercle de même rayon, dont le centre est le symétrique du centre.`,
    },
    {
      titre: '3. Ce que la symétrie conserve',
      texte: `La symétrie orthogonale **conserve** :
- les longueurs (le symétrique d’un segment de 5 cm mesure 5 cm) ;
- l’alignement des points ;
- les mesures des angles ;
- les périmètres et les aires.

Une figure et sa symétrique sont donc **superposables**.`,
    },
    {
      titre: '4. Axes de symétrie d’une figure',
      texte: `Une droite (Δ) est un **axe de symétrie** d’une figure si le symétrique de la figure par rapport à (Δ) est la figure elle-même : par pliage le long de (Δ), les deux moitiés se superposent.

Quelques exemples :
- un segment : 2 axes (sa médiatrice et la droite qui le porte) ;
- un triangle isocèle : 1 axe ; un triangle équilatéral : 3 axes ;
- un rectangle (non carré) : 2 axes ; un losange (non carré) : 2 axes, ses diagonales ; un carré : 4 axes ;
- un cercle : une infinité d’axes, toutes les droites qui passent par son centre.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Points symétriques',
      texte: 'M et M′ sont symétriques par rapport à (Δ) lorsque (Δ) est la médiatrice de [MM′]. Un point de l’axe est son propre symétrique.',
    },
    {
      type: 'propriete',
      titre: 'Conservation',
      texte: 'La symétrie orthogonale conserve les longueurs, l’alignement, les angles, les périmètres et les aires.',
    },
    {
      type: 'definition',
      titre: 'Axe de symétrie d’une figure',
      texte: 'Droite le long de laquelle on peut plier la figure pour que ses deux moitiés se superposent.',
    },
    {
      type: 'methode',
      titre: 'Construire le symétrique d’un point',
      texte: 'Perpendiculaire à l’axe passant par le point, puis report de la même distance de l’autre côté de l’axe.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Le symétrique d’un triangle',
      consigne: 'Déplace les sommets A, B, C ou les points P et Q de l’axe : observe le triangle symétrique A′B′C′ et compare les longueurs.',
      props: { scene: 'symetrie' },
    },
  ],
  exemples: [
    {
      titre: 'Sur un quadrillage',
      enonce: 'Sur un quadrillage, l’axe (Δ) suit une ligne verticale. Le point A est situé 3 carreaux à gauche de l’axe. Où placer son symétrique A′ ?',
      etapes: ['[AA′] doit être perpendiculaire à (Δ) : A′ est sur la même ligne horizontale que A.', '(Δ) passe par le milieu de [AA′] : A′ est situé 3 carreaux à droite de l’axe.'],
      conclusion: 'A′ est sur la même ligne que A, **3 carreaux à droite** de l’axe.',
    },
    {
      titre: 'Utiliser la conservation des longueurs',
      enonce: 'Le triangle A′B′C′ est le symétrique du triangle ABC par rapport à une droite. AB = 4 cm, BC = 5 cm et AC = 6 cm. Calcule le périmètre de A′B′C′.',
      etapes: ['La symétrie conserve les longueurs : A′B′ = 4 cm, B′C′ = 5 cm et A′C′ = 6 cm.', 'Périmètre de A′B′C′ = 4 + 5 + 6 = 15.'],
      conclusion: 'Le périmètre de A′B′C′ est **15 cm**, comme celui de ABC.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le point M est sur l’axe (Δ). Où est son symétrique par rapport à (Δ) ?',
      reponse: { type: 'choix', options: ['En M lui-même', 'De l’autre côté de l’axe, à 1 cm', 'Il n’existe pas', 'Sur une droite parallèle à (Δ)'], correct: 0 },
      corrige: ['Un point de l’axe est son **propre symétrique**.'],
    },
    {
      niveau: 1,
      enonce: 'Combien d’axes de symétrie un carré possède-t-il ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['Les 2 diagonales et les 2 médiatrices de ses côtés : **4 axes**.'],
    },
    {
      niveau: 2,
      enonce: 'Le segment [EF] mesure 7,4 cm. Combien mesure son symétrique [E′F′] par rapport à une droite (en cm) ?',
      reponse: { type: 'nombre', valeur: 7.4 },
      corrige: ['La symétrie orthogonale conserve les longueurs : E′F′ = EF = **7,4 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Le point A est à 2,5 cm de l’axe (Δ) et A′ est son symétrique. Combien mesure AA′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['(Δ) est la médiatrice de [AA′] : A et A′ sont chacun à 2,5 cm de l’axe, de part et d’autre.', 'AA′ = 2 × 2,5 = **5 cm**.'],
    },
    {
      niveau: 3,
      enonce: '[A′B′] est le symétrique du segment [AB] par rapport à (Δ), avec AB = 3 cm. On trace aussi [AA′] et [BB′], qui mesurent 4 cm et 8 cm. Calcule le périmètre du quadrilatère ABB′A′ (en cm).',
      reponse: { type: 'nombre', valeur: 18 },
      indice: 'Quelle est la longueur de [A′B′] ?',
      corrige: ['La symétrie conserve les longueurs : A′B′ = AB = 3 cm.', 'Périmètre = AB + BB′ + B′A′ + A′A = 3 + 8 + 3 + 4 = **18 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Laquelle de ces figures a exactement 2 axes de symétrie ?',
      reponse: { type: 'choix', options: ['Un carré', 'Un rectangle qui n’est pas un carré', 'Un cercle', 'Un triangle équilatéral'], correct: 1 },
      corrige: ['Carré : 4 axes ; cercle : une infinité ; triangle équilatéral : 3 axes.', 'Le **rectangle** (non carré) en a 2 : les médiatrices de ses côtés.'],
    },
  ],
  questions: [
    {
      question: 'Comment vérifier, sans instrument, que deux figures sont symétriques par rapport à une droite tracée sur une feuille ?',
      reponse: 'En pliant la feuille le long de la droite : les deux figures doivent se superposer exactement.',
    },
    {
      question: 'Le symétrique d’un segment de 6 cm peut-il mesurer 3 cm ?',
      reponse: 'Non : la symétrie orthogonale conserve les longueurs, il mesure aussi 6 cm.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'L’axe est une médiatrice',
    objectif: 'Vérifier que l’axe est la médiatrice de chaque segment [MM′] et que les longueurs sont conservées.',
    consignes: [
      'Déplace A : vérifie que l’axe (Δ) reste perpendiculaire à [AA′] et passe par son milieu.',
      'Place un sommet du triangle sur l’axe : où est son symétrique ?',
      'Incline l’axe en déplaçant P ou Q, puis compare AB et A′B′, BC et B′C′.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'symetrie' },
    },
    questions: [
      {
        question: 'Où est le symétrique d’un point placé sur l’axe ?',
        reponse: 'C’est le point lui-même.',
      },
      {
        question: 'Les longueurs changent-elles quand on incline l’axe ?',
        reponse: 'Non : AB = A′B′ et BC = B′C′, quelle que soit la position de l’axe.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6, le pliage et les instruments réels : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: '(Δ) est la médiatrice du segment [MM′]. Alors :',
      options: ['M et M′ sont symétriques par rapport à (Δ)', 'M et M′ sont sur (Δ)', 'M et M′ sont confondus', '(Δ) est parallèle à (MM′)'],
      correct: 0,
      explication: 'C’est la définition de deux points symétriques par rapport à une droite.',
    },
    {
      question: 'Combien d’axes de symétrie un cercle possède-t-il ?',
      options: ['Aucun', 'Un', 'Deux', 'Une infinité'],
      correct: 3,
      explication: 'Toute droite qui passe par le centre est un axe de symétrie du cercle.',
    },
    {
      question: 'La symétrie orthogonale conserve :',
      options: ['seulement les longueurs', 'seulement les angles', 'les longueurs, les angles et les aires', 'aucune mesure'],
      correct: 2,
      explication: 'Une figure et sa symétrique sont superposables : toutes leurs mesures sont égales.',
    },
    {
      question: 'Combien d’axes de symétrie un rectangle qui n’est pas un carré possède-t-il ?',
      options: ['0', '1', '2', '4'],
      correct: 2,
      explication: 'Les médiatrices de ses côtés ; ses diagonales ne sont pas des axes de symétrie.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Symétrie orthogonale par rapport à une droite donnée »',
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

export default G4;
