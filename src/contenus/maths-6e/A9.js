// Mathématiques 6e, A9 : Nombres décimaux relatifs.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. Les températures et les scores
// sont inventés pour les exercices. À relire par un enseignant.
const A9 = {
  ref: 'maths-6e:A9',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Utiliser des nombres relatifs pour décrire des températures, des altitudes, des gains et des pertes.',
    'Connaître le vocabulaire : signe, nombre positif, nombre négatif, opposé, valeur absolue, entiers relatifs (ℤ), décimaux relatifs (𝔻).',
    'Repérer un nombre relatif sur une droite graduée et comparer deux nombres relatifs.',
    'Additionner et soustraire deux nombres décimaux relatifs.',
  ],
  prerequis: ['Savoir additionner, soustraire et comparer des nombres décimaux (chapitres A2 à A4).', 'Savoir lire une droite graduée (chapitre A1).'],
  cours: [
    {
      titre: '1. Des nombres avec un signe',
      texte: `Dans un congélateur, la température peut être de 18 degrés **en dessous** de zéro : on écrit −18 °C. Un plongeur à 12 m sous la surface de la mer est à l’altitude −12 m. Dans un jeu, gagner 5 points s’écrit +5 et perdre 3 points s’écrit −3.

- Un nombre précédé du signe + est **positif** ; on peut omettre ce signe : +7 = 7.
- Un nombre précédé du signe − est **négatif**.
- 0 est à la fois positif et négatif.

Les nombres entiers positifs et négatifs (…, −2, −1, 0, 1, 2, …) forment l’ensemble **ℤ** des **entiers relatifs**. Avec les décimaux positifs et négatifs (−3,5 ; +2,75…), on obtient l’ensemble **𝔻** des **décimaux relatifs**.`,
    },
    {
      titre: '2. Droite graduée, opposé et valeur absolue',
      texte: `Sur une droite graduée, les nombres négatifs sont à gauche de 0 et les positifs à droite. Le nombre qui repère un point est son **abscisse**.

Deux nombres qui ne diffèrent que par leur signe sont **opposés** : l’opposé de −4,5 est +4,5, l’opposé de 3 est −3. Sur la droite, ils sont à la même distance de 0, de part et d’autre.

La **valeur absolue** d’un nombre relatif est sa distance à zéro, c’est-à-dire le nombre sans son signe : la valeur absolue de −4,5 est 4,5 ; celle de +3 est 3.`,
    },
    {
      titre: '3. Comparer deux nombres relatifs',
      texte: `Sur une droite graduée orientée vers la droite, le plus grand des deux nombres est le plus à droite.
- Un nombre positif est plus grand qu’un nombre négatif : 0,5 > −8.
- Deux nombres positifs se comparent comme d’habitude : 3,2 < 4.
- De deux nombres négatifs, le plus grand est celui qui a la plus petite valeur absolue : −2 > −5 (il fait plus chaud à −2 °C qu’à −5 °C).

Ordre croissant de −3 ; 2 ; −5,5 ; 0 : −5,5 < −3 < 0 < 2.`,
    },
    {
      titre: '4. Additionner deux nombres relatifs',
      texte: `**Même signe** : on additionne les valeurs absolues et on garde le signe commun.
(+2,5) + (+4) = +6,5 ; (−4,3) + (−2,7) = −7 (perdre 4,3 puis perdre 2,7, c’est perdre 7).

**Signes contraires** : on soustrait la plus petite valeur absolue de la plus grande, et on prend le signe du nombre qui a la plus grande valeur absolue.
(−8) + (+13) = +5 (on perd 8 et on gagne 13 : on a gagné 5) ; (+4,2) + (−9) = −4,8.

La somme de deux nombres opposés est 0 : (−3,5) + (+3,5) = 0.`,
    },
    {
      titre: '5. Soustraire un nombre relatif',
      texte: `Soustraire un nombre, c’est **ajouter son opposé** :
- (+3) − (+7) = (+3) + (−7) = −4 ;
- (−4) − (−9) = (−4) + (+9) = +5 ;
- (−2,5) − (+1,5) = (−2,5) + (−1,5) = −4.

On ramène ainsi toute soustraction à une addition de nombres relatifs.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Nombres relatifs',
      texte: 'Un nombre relatif a un signe (+ ou −) et une valeur absolue (sa distance à zéro). ℤ : entiers relatifs ; 𝔻 : décimaux relatifs. Deux nombres opposés ont la même valeur absolue et des signes contraires.',
    },
    {
      type: 'regle',
      titre: 'Comparer',
      texte: 'Un positif est plus grand qu’un négatif. De deux négatifs, le plus grand est celui qui a la plus petite valeur absolue.',
    },
    {
      type: 'regle',
      titre: 'Additionner',
      texte: 'Même signe : on additionne les valeurs absolues et on garde le signe. Signes contraires : on soustrait les valeurs absolues et on prend le signe de celui qui a la plus grande valeur absolue.',
    },
    {
      type: 'regle',
      titre: 'Soustraire',
      texte: 'Soustraire un nombre, c’est ajouter son opposé : $a - b = a + (\\text{opposé de } b)$.',
    },
  ],
  visualisations: [
    {
      widget: 'droite-graduee',
      titre: 'Les nombres relatifs sur une droite graduée',
      consigne: 'Déplace le point : les nombres négatifs sont à gauche de 0. Place-le sur −3, puis sur son opposé. Zoome pour placer −2,5.',
      props: { min: -5, max: 5, pas: 1, valeur: -3, zoomMax: 2 },
    },
    {
      widget: 'arbre-calcul',
      titre: 'Des additions et des soustractions de relatifs',
      consigne: 'Suis le calcul pas à pas, puis écris tes propres calculs avec des parenthèses : (−8) + (+13), (+3) − (+7)…',
      props: { expression: '(−8) + (+13) − (−2)' },
    },
  ],
  exemples: [
    {
      titre: 'Comparer et ranger',
      enonce: 'Range dans l’ordre croissant : −1,5 ; 4 ; −7 ; 0 ; −1,05.',
      etapes: [
        'Les négatifs sont les plus petits. Valeurs absolues : 1,5 ; 7 ; 1,05. Le plus petit négatif est celui qui a la plus grande valeur absolue : −7.',
        'Puis −1,5 (1,5 > 1,05), puis −1,05, puis 0, puis 4.',
      ],
      conclusion: '−7 < −1,5 < −1,05 < 0 < 4.',
    },
    {
      titre: 'Additionner',
      enonce: 'Calcule (+4,2) + (−9).',
      etapes: ['Les signes sont contraires : on soustrait les valeurs absolues, 9 − 4,2 = 4,8.', 'Le nombre qui a la plus grande valeur absolue est −9 : le résultat est négatif.'],
      conclusion: '(+4,2) + (−9) = **−4,8**.',
    },
    {
      titre: 'Soustraire',
      enonce: 'Calcule (−4) − (−9).',
      etapes: ['Soustraire −9, c’est ajouter son opposé +9 : (−4) − (−9) = (−4) + (+9).', 'Signes contraires : 9 − 4 = 5, et le signe est celui de +9.'],
      conclusion: '(−4) − (−9) = **+5**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel est l’opposé de −7,4 ?',
      reponse: { type: 'nombre', valeur: 7.4 },
      corrige: ['L’opposé a la même valeur absolue et le signe contraire.', 'L’opposé de −7,4 est **+7,4**.'],
    },
    {
      niveau: 1,
      enonce: 'Range dans l’ordre croissant : −3 ; 2 ; −5,5 ; 0.',
      reponse: { type: 'choix', options: ['−5,5 ; −3 ; 0 ; 2', '−3 ; −5,5 ; 0 ; 2', '0 ; −3 ; 2 ; −5,5', '2 ; 0 ; −3 ; −5,5'], correct: 0 },
      corrige: ['Parmi les négatifs, −5,5 est le plus petit car sa valeur absolue est la plus grande.', 'Ordre croissant : **−5,5 < −3 < 0 < 2**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule (−6,5) + (−3,5).',
      reponse: { type: 'nombre', valeur: -10 },
      corrige: ['Même signe : on additionne les valeurs absolues, 6,5 + 3,5 = 10.', 'On garde le signe − : (−6,5) + (−3,5) = **−10**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule (+4,2) + (−1,7).',
      reponse: { type: 'nombre', valeur: 2.5 },
      corrige: ['Signes contraires : 4,2 − 1,7 = 2,5.', 'La plus grande valeur absolue est celle de +4,2 : (+4,2) + (−1,7) = **+2,5**.'],
    },
    {
      niveau: 3,
      enonce: 'Calcule (−5) − (−11).',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['Soustraire −11, c’est ajouter +11 : (−5) − (−11) = (−5) + (+11).', 'Signes contraires : 11 − 5 = 6, signe +. Résultat : **+6**.'],
    },
    {
      niveau: 3,
      enonce: 'Le matin, un thermomètre indique −3 °C. La température monte de 8 °C dans la journée, puis baisse de 6 °C le soir. Quelle est la température le soir (en °C) ?',
      reponse: { type: 'nombre', valeur: -1 },
      corrige: ['Calcul : (−3) + (+8) + (−6).', '(−3) + (+8) = +5, puis (+5) + (−6) = −1.', 'Le soir, il fait **−1 °C**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi −2 est-il plus grand que −5 ?',
      reponse: 'Sur la droite graduée, −2 est à droite de −5. On peut aussi penser aux températures : il fait moins froid à −2 °C qu’à −5 °C.',
    },
    {
      question: 'Que vaut la somme d’un nombre et de son opposé ? Pourquoi ?',
      reponse: 'Elle vaut 0 : les deux nombres ont la même valeur absolue et des signes contraires, comme gagner puis perdre le même nombre de points.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Se déplacer sur la droite graduée',
    objectif: 'Interpréter l’addition d’un nombre relatif comme un déplacement sur la droite graduée.',
    consignes: [
      'Place le point sur −3. Ajouter +5, c’est avancer de 5 graduations vers la droite : où arrives-tu ?',
      'Repars de −3. Ajouter −2, c’est reculer de 2 graduations : où arrives-tu ?',
      'Vérifie tes réponses avec l’arbre de calcul : (−3) + (+5) et (−3) + (−2).',
    ],
    visualisation: {
      widget: 'droite-graduee',
      titre: 'Ta droite graduée',
      props: { min: -6, max: 6, pas: 1, valeur: -3, zoomMax: 1 },
    },
    questions: [
      {
        question: 'Où arrives-tu en partant de −3 et en ajoutant +5 ?',
        reponse: 'En +2 : (−3) + (+5) = +2.',
      },
      {
        question: 'Et en ajoutant −2 ?',
        reponse: 'En −5 : (−3) + (−2) = −5.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la droite graduée et l’arbre de calcul de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Quel est le plus grand de ces nombres ?',
      options: ['−8', '−2', '−5', '−10'],
      correct: 1,
      explication: 'Ce sont tous des négatifs : le plus grand a la plus petite valeur absolue, c’est −2.',
    },
    {
      question: 'Combien vaut (−7) + (+4) ?',
      options: ['−11', '+3', '−3', '+11'],
      correct: 2,
      explication: 'Signes contraires : 7 − 4 = 3, et le signe est celui de −7 : −3.',
    },
    {
      question: 'Quelle est la valeur absolue de −6,5 ?',
      options: ['−6,5', '6,5', '0', '65'],
      correct: 1,
      explication: 'La valeur absolue est la distance à zéro : 6,5.',
    },
    {
      question: 'Combien vaut (+2) − (+5) ?',
      options: ['+3', '−3', '+7', '−7'],
      correct: 1,
      explication: '(+2) − (+5) = (+2) + (−5) = −3.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Nombres décimaux relatifs »',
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

export default A9;
