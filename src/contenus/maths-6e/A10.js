// Mathématiques 6e, A10 : Repérage sur la droite et le plan.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A10 = {
  ref: 'maths-6e:A10',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Repérer un point sur une droite graduée par son abscisse, et calculer la distance entre deux points.',
    'Connaître le vocabulaire du repère du plan : origine, axes, abscisse, ordonnée, coordonnées.',
    'Placer un point de coordonnées données et lire les coordonnées d’un point.',
  ],
  prerequis: ['Connaître les nombres relatifs et savoir les comparer (chapitre A9).', 'Savoir tracer des droites perpendiculaires (chapitre G3).'],
  cours: [
    {
      titre: '1. Repérage sur une droite graduée',
      texte: `Une **droite graduée** a une origine O (d’abscisse 0), un sens (vers la droite) et une unité de longueur reportée régulièrement. Chaque point est repéré par un nombre relatif, son **abscisse** : on écrit A(−2) pour « A a pour abscisse −2 ».

La distance entre deux points est la différence entre la plus grande et la plus petite abscisse : si A(−2) et B(3), alors AB = 3 − (−2) = 5 unités. On peut aussi compter les graduations de A à B.`,
    },
    {
      titre: '2. Le repère du plan',
      texte: `Deux droites graduées perpendiculaires qui se coupent en leur origine O forment un **repère orthonormé** du plan (même unité sur les deux axes) :
- l’axe horizontal est l’**axe des abscisses** ;
- l’axe vertical est l’**axe des ordonnées** ;
- O est l’**origine** du repère. On note souvent I le point de l’axe des abscisses d’abscisse 1, et J celui de l’axe des ordonnées d’ordonnée 1 : on parle du repère (O, I, J).`,
    },
    {
      titre: '3. Coordonnées d’un point',
      texte: `Chaque point du plan est repéré par deux nombres relatifs, ses **coordonnées** : d’abord l’**abscisse** (lue sur l’axe horizontal), puis l’**ordonnée** (lue sur l’axe vertical). On écrit A(2 ; −1) : l’abscisse de A est 2 et son ordonnée est −1.

Pour **placer** A(2 ; −1) : depuis O, on avance de 2 unités vers la droite, puis on descend de 1 unité.
Pour **lire** les coordonnées d’un point : on trace les parallèles aux axes passant par ce point et on lit où elles coupent les axes.

Cas particuliers : l’origine est O(0 ; 0) ; un point de l’axe des abscisses a une ordonnée nulle, par exemple (3 ; 0) ; un point de l’axe des ordonnées a une abscisse nulle, par exemple (0 ; 3).`,
    },
    {
      titre: '4. Lire une figure dans un repère',
      texte: `Avec un repère, on décrit une figure par les coordonnées de ses sommets. Pour A(1 ; 3) et B(7 ; 1), le milieu M de [AB] se construit à la règle ; on lit M(4 ; 2). On remarque que son abscisse est à mi-chemin entre 1 et 7, puisque (1 + 7) : 2 = 4, et son ordonnée à mi-chemin entre 3 et 1, puisque (3 + 1) : 2 = 2.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Abscisse sur une droite graduée',
      texte: 'Le nombre relatif qui repère un point d’une droite graduée est son abscisse. La distance entre deux points est la différence entre la plus grande et la plus petite abscisse.',
    },
    {
      type: 'vocabulaire',
      titre: 'Repère du plan',
      texte: 'Origine O, axe des abscisses (horizontal), axe des ordonnées (vertical). Repère orthonormé : axes perpendiculaires et même unité.',
    },
    {
      type: 'definition',
      titre: 'Coordonnées',
      texte: 'A(x ; y) : $x$ est l’abscisse de A (lue sur l’axe horizontal), $y$ est son ordonnée (lue sur l’axe vertical). L’abscisse s’écrit toujours en premier.',
    },
  ],
  visualisations: [
    {
      widget: 'repere-plan',
      titre: 'Lire et déplacer des points',
      consigne: 'Déplace A et B : les pointillés montrent où lire l’abscisse et l’ordonnée. Amène A sur l’axe des ordonnées : que vaut son abscisse ?',
      props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, points: [{ nom: 'A', x: 2, y: 3 }, { nom: 'B', x: -3, y: -1 }] },
    },
    {
      widget: 'repere-plan',
      titre: 'Place le point B(3 ; −2)',
      consigne: 'Déplace le point B jusqu’à ce qu’il ait pour coordonnées (3 ; −2). Une aide s’affiche tant qu’il n’est pas bien placé.',
      props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, cible: { nom: 'B', x: 3, y: -2 } },
    },
  ],
  exemples: [
    {
      titre: 'Distance sur une droite graduée',
      enonce: 'Sur une droite graduée, E a pour abscisse −3,5 et F a pour abscisse 1,5. Calcule EF.',
      etapes: ['La plus grande abscisse est 1,5 et la plus petite −3,5.', 'EF = 1,5 − (−3,5) = 1,5 + 3,5 = 5.'],
      conclusion: '**EF = 5** unités.',
    },
    {
      titre: 'Placer un point',
      enonce: 'Place le point C(−4 ; 2) dans un repère orthonormé.',
      etapes: ['Depuis O, on se déplace de 4 unités vers la gauche (abscisse −4).', 'Puis on monte de 2 unités (ordonnée 2).'],
      conclusion: 'C est à gauche de l’axe des ordonnées et au-dessus de l’axe des abscisses.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Sur une droite graduée, A a pour abscisse −2 et B a pour abscisse 3. Calcule la distance AB.',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['AB = 3 − (−2) = 3 + 2 = 5.', 'On peut aussi compter 5 graduations de A à B : **AB = 5**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est l’ordonnée du point P(4 ; −1) ?',
      reponse: { type: 'nombre', valeur: -1 },
      corrige: ['Dans P(4 ; −1), le premier nombre est l’abscisse et le second l’ordonnée.', 'L’ordonnée de P est **−1**.'],
    },
    {
      niveau: 2,
      enonce: 'Où se trouve le point R(−3 ; 2) ?',
      reponse: {
        type: 'choix',
        options: [
          'À gauche de l’axe des ordonnées et au-dessus de l’axe des abscisses',
          'À droite de l’axe des ordonnées et au-dessus de l’axe des abscisses',
          'À gauche de l’axe des ordonnées et au-dessous de l’axe des abscisses',
          'À droite de l’axe des ordonnées et au-dessous de l’axe des abscisses',
        ],
        correct: 0,
      },
      corrige: ['Abscisse −3, négative : R est à gauche de l’axe des ordonnées.', 'Ordonnée 2, positive : R est **au-dessus de l’axe des abscisses**.'],
    },
    {
      niveau: 2,
      enonce: 'Le point K est sur l’axe des ordonnées et son ordonnée est 3. Quelles sont ses coordonnées ?',
      reponse: { type: 'choix', options: ['(0 ; 3)', '(3 ; 0)', '(3 ; 3)', '(−3 ; 0)'], correct: 0 },
      corrige: ['Un point de l’axe des ordonnées a une abscisse nulle.', 'Donc **K(0 ; 3)**.'],
    },
    {
      niveau: 3,
      enonce: 'On donne A(1 ; 3) et B(7 ; 1). Quelles sont les coordonnées du milieu M de [AB] ?',
      reponse: { type: 'choix', options: ['(4 ; 2)', '(3 ; 1)', '(8 ; 4)', '(6 ; −2)'], correct: 0 },
      corrige: ['On place A et B, on construit le milieu de [AB] à la règle et on lit ses coordonnées.', 'L’abscisse de M est à mi-chemin entre 1 et 7 : 4 ; son ordonnée est à mi-chemin entre 3 et 1 : 2. Donc **M(4 ; 2)**.'],
    },
    {
      niveau: 3,
      enonce: 'On donne A(−2 ; 1), B(3 ; 1) et C(3 ; −2). Quelles sont les coordonnées du point D tel que ABCD soit un rectangle ?',
      reponse: { type: 'choix', options: ['(−2 ; −2)', '(−2 ; 2)', '(2 ; −2)', '(3 ; 1)'], correct: 0 },
      corrige: [
        '[AB] est horizontal (même ordonnée 1) et [BC] est vertical (même abscisse 3).',
        'D doit être sous A (même abscisse −2) et à la hauteur de C (même ordonnée −2) : **D(−2 ; −2)**.',
      ],
    },
  ],
  questions: [
    {
      question: 'Les points (2 ; 5) et (5 ; 2) sont-ils le même point ?',
      reponse: 'Non. L’ordre compte : le premier a pour abscisse 2 et pour ordonnée 5, le second pour abscisse 5 et pour ordonnée 2. Ce sont deux points différents.',
    },
    {
      question: 'Que peut-on dire de tous les points d’ordonnée 0 ?',
      reponse: 'Ils sont tous sur l’axe des abscisses.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le jeu de la cible',
    objectif: 'Placer des points de coordonnées données, avec une aide quand on se trompe.',
    consignes: [
      'Place B(3 ; −2). Lis l’aide si tu te trompes : elle te dit quelle coordonnée corriger.',
      'Un camarade te dicte d’autres coordonnées, par exemple (−4 ; 0) ou (0 ; −3) : place-les avec le premier repère.',
      'Échangez les rôles. Qui a fait le moins d’erreurs ?',
    ],
    visualisation: {
      widget: 'repere-plan',
      titre: 'Ta cible',
      props: { xmin: -5, xmax: 5, ymin: -4, ymax: 4, cible: { nom: 'B', x: 3, y: -2 } },
    },
    questions: [
      {
        question: 'Quelle erreur fait-on si l’on place B en (−2 ; 3) ?',
        reponse: 'On a inversé l’abscisse et l’ordonnée. L’abscisse (3) se lit sur l’axe horizontal et s’écrit en premier.',
      },
      {
        question: 'Où est le point (−4 ; 0) ?',
        reponse: 'Sur l’axe des abscisses, à 4 unités à gauche de l’origine.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec le repère interactif de la partie 6 : une scène 3D n’aiderait pas davantage. Le repérage sur la sphère est au chapitre G9.',
  quiz: [
    {
      question: 'Dans A(5 ; −2), le nombre 5 est…',
      options: ['l’abscisse de A', 'l’ordonnée de A', 'la distance OA', 'l’origine du repère'],
      correct: 0,
      explication: 'Le premier nombre des coordonnées est l’abscisse.',
    },
    {
      question: 'Quelles sont les coordonnées de l’origine O ?',
      options: ['(1 ; 1)', '(0 ; 0)', '(0 ; 1)', '(1 ; 0)'],
      correct: 1,
      explication: 'L’origine est à l’intersection des deux axes : O(0 ; 0).',
    },
    {
      question: 'Sur une droite graduée, quelle est la distance entre les points d’abscisses −4 et 1 ?',
      options: ['3', '5', '−3', '−5'],
      correct: 1,
      explication: '1 − (−4) = 5. Une distance n’est jamais négative.',
    },
    {
      question: 'Un point d’ordonnée 0 est…',
      options: ['sur l’axe des abscisses', 'sur l’axe des ordonnées', 'toujours l’origine', 'au-dessus de l’axe des abscisses'],
      correct: 0,
      explication: 'Les points d’ordonnée 0 sont sur l’axe horizontal, l’axe des abscisses.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Repérage sur la droite et le plan »',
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

export default A10;
