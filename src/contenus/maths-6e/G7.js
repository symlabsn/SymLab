// Mathématiques 6e, G7 : Aires.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G7 = {
  ref: 'maths-6e:G7',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Calculer l’aire d’un rectangle, d’un carré, d’un triangle, d’un losange, d’un trapèze et d’un disque.',
    'Convertir des unités d’aire, y compris l’are et l’hectare.',
    'Distinguer aire et périmètre et résoudre des problèmes de la vie courante.',
  ],
  prerequis: ['Polygones particuliers (chapitre G6) et cercle (chapitre G2).', 'Multiplier et diviser des nombres décimaux.'],
  cours: [
    {
      titre: '1. Aire et unités d’aire',
      texte: `L’**aire** d’une surface mesure son étendue. Le **mètre carré** (m²) est l’aire d’un carré de 1 m de côté ; le cm² est l’aire d’un carré de 1 cm de côté.

Unités : km², hm², dam², m², dm², cm², mm². Pour passer d’une unité à l’unité immédiatement plus petite, on **multiplie par 100** : 1 m² = 100 dm² = 10 000 cm².

Pour les terrains, on utilise les **unités agraires** : 1 are (a) = 100 m² et 1 hectare (ha) = 100 a = 10 000 m².`,
    },
    {
      titre: '2. Rectangle, carré et triangle',
      texte: `- Rectangle de longueur L et de largeur l : A = L × l.
- Carré de côté c : A = c × c.
- Triangle rectangle : c’est la moitié d’un rectangle, A = (a × b) : 2, où a et b sont les côtés de l’angle droit.
- Triangle quelconque : A = (b × h) : 2, où b est un côté (la base) et h la **hauteur** relative à ce côté.

Les longueurs doivent être exprimées dans la même unité ; l’aire est alors dans l’unité carrée correspondante (cm × cm donne des cm²).`,
    },
    {
      titre: '3. Losange et trapèze',
      texte: `- Losange de diagonales D et d : A = (D × d) : 2.
- Trapèze de bases B et b et de hauteur h : A = ((B + b) × h) : 2.

La hauteur d’un trapèze est la distance entre ses deux bases parallèles.`,
    },
    {
      titre: '4. Disque, aire et périmètre',
      texte: `Disque de rayon r : A = π × r × r, avec π ≈ 3,14.

L’aire et le périmètre sont deux grandeurs différentes. Un rectangle de 6 cm sur 2 cm et un carré de 4 cm de côté ont le même périmètre (16 cm), mais pas la même aire : 12 cm² pour le rectangle, 16 cm² pour le carré.`,
    },
  ],
  essentiel: [
    {
      type: 'formule',
      titre: 'Rectangle, carré, triangle',
      texte: 'Rectangle : A = L × l. Carré : A = c × c. Triangle : A = (b × h) : 2.',
    },
    {
      type: 'formule',
      titre: 'Losange, trapèze, disque',
      texte: 'Losange : A = (D × d) : 2. Trapèze : A = ((B + b) × h) : 2. Disque : A = π × r × r.',
    },
    {
      type: 'regle',
      titre: 'Conversions',
      texte: 'Chaque unité d’aire vaut 100 fois l’unité immédiatement plus petite. 1 a = 100 m² ; 1 ha = 10 000 m².',
    },
    {
      type: 'propriete',
      titre: 'Aire et périmètre',
      texte: 'Deux figures de même périmètre peuvent avoir des aires différentes.',
    },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Compter les carreaux de 1 cm²',
      consigne: 'Choisis une forme, puis déplace C : compare l’aire calculée avec le nombre de carreaux de 1 cm² recouverts.',
      props: { scene: 'aire' },
    },
  ],
  exemples: [
    {
      titre: 'Aire d’un trapèze',
      enonce: 'Un trapèze a pour bases 9 cm et 5 cm, et pour hauteur 4 cm. Calcule son aire.',
      etapes: ['A = ((B + b) × h) : 2.', 'On calcule ((9 + 5) × 4) : 2 = (14 × 4) : 2 = 56 : 2 = 28.'],
      conclusion: 'L’aire du trapèze est **28 cm²**.',
    },
    {
      titre: 'Un champ en hectares',
      enonce: 'Un champ rectangulaire mesure 250 m sur 120 m. Calcule son aire en m², puis en hectares.',
      etapes: ['Aire : 250 × 120 = 30 000, soit 30 000 m².', '1 ha = 10 000 m² : on divise par 10 000.'],
      conclusion: 'Le champ mesure 30 000 m², soit **3 ha**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule l’aire d’un rectangle de 8 cm sur 3,5 cm (en cm²).',
      reponse: { type: 'nombre', valeur: 28 },
      corrige: ['A = L × l.', 'On calcule 8 × 3,5 = 28 : l’aire est **28 cm²**.'],
    },
    {
      niveau: 1,
      enonce: 'Combien de m² y a-t-il dans 1 hectare ?',
      reponse: { type: 'nombre', valeur: 10000 },
      corrige: ['1 ha = 100 a et 1 a = 100 m², donc 1 ha = **10 000 m²**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule l’aire d’un triangle de base 6 cm et de hauteur 4,5 cm (en cm²).',
      reponse: { type: 'nombre', valeur: 13.5 },
      corrige: ['A = (b × h) : 2.', 'On calcule (6 × 4,5) : 2 = 27 : 2 = 13,5 : l’aire est **13,5 cm²**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule l’aire d’un losange dont les diagonales mesurent 8 cm et 5 cm (en cm²).',
      reponse: { type: 'nombre', valeur: 20 },
      corrige: ['A = (D × d) : 2.', 'On calcule (8 × 5) : 2 = 40 : 2 = 20 : l’aire est **20 cm²**.'],
    },
    {
      niveau: 3,
      enonce: 'Un jardin carré de 12 m de côté contient un bassin circulaire de 2 m de rayon. Quelle aire reste-t-il à planter (en m²), avec π ≈ 3,14 ?',
      reponse: { type: 'nombre', valeur: 131.44 },
      indice: 'Calcule l’aire du jardin, puis celle du bassin.',
      corrige: ['Jardin : 12 × 12 = 144, soit 144 m².', 'Bassin : 3,14 × 2 × 2 = 12,56, soit environ 12,56 m².', 'Reste : 144 − 12,56 = 131,44, soit environ **131,44 m²**.'],
    },
    {
      niveau: 3,
      enonce: 'Un rectangle et un carré ont tous les deux un périmètre de 24 cm. Le rectangle a une longueur de 9 cm. De combien l’aire du carré dépasse-t-elle celle du rectangle (en cm²) ?',
      reponse: { type: 'nombre', valeur: 9 },
      corrige: [
        'Rectangle : la longueur et la largeur ensemble font la moitié du périmètre, 24 : 2 = 12 ; la largeur est donc 12 − 9 = 3 et l’aire 9 × 3 = 27, soit 27 cm².',
        'Carré : le côté est 24 : 4 = 6 et l’aire 6 × 6 = 36, soit 36 cm².',
        'Différence : 36 − 27 = 9, soit **9 cm²**.',
      ],
    },
  ],
  questions: [
    {
      question: 'Deux figures qui ont le même périmètre ont-elles forcément la même aire ?',
      reponse: 'Non : un rectangle de 6 cm sur 2 cm et un carré de 4 cm de côté ont tous deux un périmètre de 16 cm, mais leurs aires valent 12 cm² et 16 cm².',
    },
    {
      question: 'Pourquoi l’aire d’un triangle rectangle est-elle la moitié du produit des côtés de l’angle droit ?',
      reponse: 'Une diagonale partage un rectangle en deux triangles rectangles superposables : chacun a pour aire la moitié de celle du rectangle.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Compter les carreaux',
    objectif: 'Relier les formules d’aire au nombre de carreaux de 1 cm² recouverts.',
    consignes: [
      'Choisis « Rectangle » et forme un rectangle de 4 cm sur 3 cm : compte les carreaux et compare avec L × l.',
      'Choisis « Triangle rectangle » avec les mêmes côtés : combien de carreaux recouvre-t-il ?',
      'Choisis « Disque » et donne au rayon une longueur de 2 cm : compare l’aire affichée avec les carreaux recouverts.',
    ],
    visualisation: {
      widget: 'planche-geometrie',
      titre: 'Ta planche',
      props: { scene: 'aire' },
    },
    questions: [
      {
        question: 'Combien de carreaux de 1 cm² le rectangle de 4 cm sur 3 cm recouvre-t-il ?',
        reponse: '12 carreaux, car 4 × 3 = 12 : son aire est 12 cm².',
      },
      {
        question: 'Et le triangle rectangle dont les côtés de l’angle droit mesurent 4 cm et 3 cm ?',
        reponse: 'La moitié : 6 cm².',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la planche de géométrie de la partie 6 (formes sur quadrillage en centimètres) : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'L’aire d’un carré de 5 cm de côté est :',
      options: ['20 cm²', '25 cm²', '10 cm²', '25 cm'],
      correct: 1,
      explication: '5 × 5 = 25 ; une aire s’exprime dans une unité carrée, ici le cm².',
    },
    {
      question: '1 m² est égal à :',
      options: ['10 dm²', '100 dm²', '1 000 dm²', '100 cm²'],
      correct: 1,
      explication: 'Un carré de 1 m de côté contient 10 × 10 = 100 carrés de 1 dm de côté.',
    },
    {
      question: 'L’aire d’un triangle de base 10 cm et de hauteur 4 cm est :',
      options: ['40 cm²', '14 cm²', '20 cm²', '80 cm²'],
      correct: 2,
      explication: '(10 × 4) : 2 = 20.',
    },
    {
      question: 'Un terrain de 5 ha a une aire de :',
      options: ['500 m²', '5 000 m²', '50 000 m²', '500 000 m²'],
      correct: 2,
      explication: 'Un hectare vaut 10 000 m², donc 5 ha valent 50 000 m².',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Aires »',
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

export default G7;
