// Programmes de mathématiques, de la 6e à la Terminale.
// Lignes : [code, titre] ou [code, titre, heures]. Les codes A (activités
// numériques) et G (activités géométriques) sont ceux des fascicules ADEM ;
// au lycée, les codes résument les rubriques du programme officiel.
// Au lycée, SymLab couvre la seconde S, puis les séries S1 et S2 (décision produit).

const ADEM = 'https://senprof.education.sn/ADEM/';

export const MATHEMATIQUES = [
  {
    id: 'maths-6e',
    level: '6e',
    source: 'adem',
    sourceUrl: `${ADEM}Math%C3%A9matiques%206e/`,
    confidence: 'officiel',
    parts: [
      ['Activités numériques', [
        ['A1', 'Nombres décimaux arithmétiques'],
        ['A2', 'Addition de deux nombres décimaux arithmétiques'],
        ['A3', 'Soustraction de deux nombres décimaux arithmétiques'],
        ['A4', 'Rangement des nombres décimaux arithmétiques'],
        ['A5', 'Multiplication de nombres décimaux arithmétiques'],
        ['A6', 'Division des nombres décimaux arithmétiques'],
        ['A7', 'Organisation d’un calcul'],
        ['A8', 'Proportionnalité'],
        ['A9', 'Nombres décimaux relatifs'],
        ['A10', 'Repérage sur la droite et le plan'],
      ]],
      // Neuf chapitres, comme le sommaire du fascicule v10.17 (« Angles », page 58,
      // manquait jusqu'au 9 décembre 2026 : voir docs/curriculum/validation-log.md).
      ['Activités géométriques', [
        ['G1', 'Introduction à la géométrie'],
        ['G2', 'Le cercle'],
        ['G3', 'Droites perpendiculaires et droites parallèles'],
        ['G4', 'Symétrie orthogonale par rapport à une droite donnée'],
        ['G5', 'Angles'],
        ['G6', 'Polygones'],
        ['G7', 'Aires'],
        ['G8', 'Géométrie dans l’espace'],
        ['G9', 'Repérage sur la sphère'],
      ]],
    ],
  },
  {
    id: 'maths-5e',
    level: '5e',
    source: 'adem',
    sourceUrl: `${ADEM}Math%C3%A9matiques%205e/`,
    confidence: 'officiel',
    parts: [
      ['Activités numériques', [
        ['A1', 'Puissances dans D'],
        ['A2', 'Multiples et diviseurs'],
        ['A3', 'Fractions'],
        ['A4', 'Proportionnalité'],
        ['A5', 'Nombres décimaux relatifs'],
        ['A6', 'Représentation graphique d’un tableau de correspondance'],
      ]],
      ['Activités géométriques', [
        ['G1', 'Symétrie centrale'],
        ['G2', 'Angles'],
        ['G3', 'Parallélogramme'],
        ['G4', 'Triangles'],
        ['G5', 'Trapèze'],
        ['G6', 'Rectangle'],
        ['G7', 'Losange'],
        ['G8', 'Carré'],
        ['G9', 'Géométrie dans l’espace'],
      ]],
    ],
  },
  {
    id: 'maths-4e',
    level: '4e',
    source: 'adem',
    sourceUrl: `${ADEM}Math%C3%A9matiques%204e/`,
    confidence: 'officiel',
    parts: [
      ['Activités numériques', [
        ['A1', 'Nombres rationnels'],
        ['A2', 'Calcul algébrique'],
        ['A3', 'Équations à une inconnue'],
        ['A4', 'Inéquations et systèmes de deux inéquations à une inconnue'],
        ['A5', 'Applications linéaires'],
        ['A6', 'Statistique'],
      ]],
      ['Activités géométriques', [
        ['G1', 'Distance'],
        ['G2', 'Droites des milieux'],
        ['G3', 'Droites remarquables dans un triangle'],
        ['G4', 'Triangle rectangle'],
        ['G5', 'Translations et vecteurs'],
        ['G6', 'Projection orthogonale dans le plan'],
        ['G7', 'Rotations, polygones réguliers'],
        ['G8', 'Géométrie dans l’espace'],
      ]],
    ],
  },
  {
    id: 'maths-3e',
    level: '3e',
    source: 'adem',
    sourceUrl: `${ADEM}Math%C3%A9matiques%203e/`,
    confidence: 'officiel',
    parts: [
      ['Activités numériques', [
        ['A1', 'Racine carrée'],
        ['A2', 'Équations et inéquations à une inconnue'],
        ['A3', 'Équations et systèmes d’équations à deux inconnues'],
        ['A4', 'Inéquations et systèmes d’inéquations à deux inconnues'],
        ['A5', 'Statistique'],
        ['A6', 'Applications affines et applications affines par intervalles'],
      ]],
      ['Activités géométriques', [
        ['G1', 'Théorème de Thalès'],
        ['G2', 'Angles inscrits'],
        ['G3', 'Relations trigonométriques dans un triangle rectangle'],
        ['G4', 'Géométrie dans l’espace'],
        ['G5', 'Vecteurs'],
        ['G6', 'Repérage dans le plan'],
        ['G7', 'Transformations du plan'],
      ]],
    ],
  },
  {
    id: 'maths-2nde-s',
    level: '2nde',
    series: ['S'],
    source: 'reussir-lycee-maths',
    confidence: 'a-verifier',
    parts: [
      ['Géométrie', [
        ['M1', 'Calcul vectoriel et barycentre'],
        ['M2', 'Repérage cartésien et équations de droites'],
        ['M3', 'Angles et trigonométrie'],
        ['M4', 'Produit scalaire'],
        ['M5', 'Transformations du plan'],
        ['M6', 'Géométrie dans l’espace'],
      ]],
      ['Algèbre et analyse', [
        ['M7', 'Calcul dans ℝ, intervalles et calcul approché'],
        ['M8', 'Fonctions numériques d’une variable réelle'],
        ['M9', 'Équations, inéquations et systèmes'],
        ['M10', 'Polynômes et fractions rationnelles'],
      ]],
      ['Organisation de données', [
        ['M11', 'Statistique'],
      ]],
    ],
  },
  {
    id: 'maths-1ere-s',
    level: '1ère',
    series: ['S1', 'S2'],
    source: 'reussir-lycee-maths',
    confidence: 'a-verifier',
    seriesNote: 'Les séries S1 et S2 suivent ici les mêmes chapitres.',
    parts: [
      ['Algèbre et analyse', [
        ['M1', 'Équations, inéquations et systèmes'],
        ['M2', 'Applications'],
        ['M3', 'Généralités sur les fonctions'],
        ['M4', 'Limites et continuité'],
        ['M5', 'Dérivation'],
        ['M6', 'Étude et représentation graphique de fonctions'],
        ['M7', 'Suites numériques'],
      ]],
      ['Organisation de données', [
        ['M8', 'Dénombrement'],
        ['M9', 'Statistique'],
      ]],
      ['Géométrie', [
        ['M10', 'Vecteurs et barycentre'],
        ['M11', 'Produit scalaire'],
        ['M12', 'Angles orientés et trigonométrie'],
        ['M13', 'Transformations du plan'],
        ['M14', 'Géométrie dans l’espace'],
      ]],
    ],
  },
  {
    id: 'maths-tle-s1',
    level: 'Tle',
    series: ['S1'],
    weeklyHours: 9,
    note: 'Programme officiel commun aux Terminales S1 et S3 ; SymLab ne couvre que S1.',
    source: 'officedubac-maths',
    confidence: 'officiel',
    parts: [
      ['Algèbre et arithmétique', [
        ['NC', 'Nombres complexes'],
        ['SYS', 'Systèmes d’équations linéaires'],
        ['ARI', 'Arithmétique : entiers, congruences, systèmes de numération'],
      ]],
      ['Analyse', [
        ['SUI', 'Suites numériques'],
        ['FON', 'Fonctions numériques'],
        ['INT', 'Calcul intégral'],
        ['EQD', 'Équations différentielles'],
      ]],
      ['Géométrie', [
        ['GP', 'Géométrie plane'],
        ['GE', 'Géométrie dans l’espace (produit mixte)'],
        ['CP', 'Courbes planes, courbes paramétrées'],
      ]],
      ['Probabilités', [
        ['PRO', 'Probabilités'],
      ]],
    ],
  },
  {
    id: 'maths-tle-s2',
    level: 'Tle',
    series: ['S2'],
    weeklyHours: 5,
    note: 'Programme officiel commun aux Terminales S2 et S4 ; SymLab ne couvre que S2.',
    source: 'officedubac-maths',
    confidence: 'officiel',
    parts: [
      ['Analyse', [
        ['FON', 'Fonctions : rappels et compléments, dérivées et primitives, fonctions usuelles'],
        ['SUI', 'Suites numériques'],
        ['INT', 'Calcul intégral'],
        ['EQD', 'Équations différentielles linéaires'],
      ]],
      ['Organisation de données', [
        ['STA', 'Statistiques'],
        ['PRO', 'Probabilités'],
      ]],
      ['Algèbre et géométrie', [
        ['NC', 'Nombres complexes'],
      ]],
    ],
  },
];
