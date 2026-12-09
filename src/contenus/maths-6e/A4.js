// Mathématiques 6e, A4 : Rangement des nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A4 = {
  ref: 'maths-6e:A4',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Comparer deux nombres décimaux et utiliser les symboles <, > et =.',
    'Ranger une liste de nombres décimaux dans l’ordre croissant ou décroissant.',
    'Relier l’ordre des nombres à la position de leurs points sur une droite graduée.',
    'Intercaler un nombre entre deux décimaux et encadrer un décimal à l’unité, au dixième ou au centième près.',
  ],
  prerequis: [
    'Connaître le rang des chiffres : unités, dixièmes, centièmes, millièmes (chapitre A1 « Nombres décimaux arithmétiques »).',
    'Savoir qu’on peut ajouter des zéros à droite de la partie décimale sans changer le nombre.',
  ],
  cours: [
    {
      titre: '1. Comparer deux nombres décimaux',
      texte: `Pour comparer deux nombres décimaux, on regarde d’abord leur **partie entière** : le plus grand nombre est celui qui a la plus grande partie entière. Ainsi, 12,05 est plus grand que 9,87, car 12 est plus grand que 9.

Si les parties entières sont égales, on compare les chiffres **rang par rang** : d’abord les dixièmes, puis les centièmes, puis les millièmes.

Exemple : 7,38 et 7,4 ont la même partie entière, 7. Leurs chiffres des dixièmes sont 3 et 4 ; comme 3 est plus petit que 4, **7,38 est plus petit que 7,4**.

Attention : 7,38 a plus de chiffres que 7,4, mais il n’est pas plus grand ! Pour éviter ce piège, on écrit les deux nombres avec autant de chiffres après la virgule : 7,38 et 7,40, soit 738 centièmes et 740 centièmes.`,
    },
    {
      titre: '2. Les symboles < et >',
      texte: `- $a < b$ se lit « $a$ est **inférieur** à $b$ » (plus petit que) ;
- $a > b$ se lit « $a$ est **supérieur** à $b$ » (plus grand que).

La pointe du symbole est toujours tournée vers le plus petit nombre : 7,38 < 7,4 et 12,05 > 9,87.

**Ranger** des nombres dans l’ordre **croissant**, c’est les écrire du plus petit au plus grand, avec le symbole < : 0,9 < 1,08 < 1,8. Dans l’ordre **décroissant**, on va du plus grand au plus petit, avec le symbole > : 1,8 > 1,08 > 0,9.`,
    },
    {
      titre: '3. Sur une droite graduée',
      texte: `Sur une droite graduée orientée de gauche à droite, les nombres sont rangés dans l’ordre croissant : **plus un point est à droite, plus son nombre est grand**.

Sur une droite graduée de 5 à 6, en dixièmes, le point de 5,7 est à droite du point de 5,2, donc 5,2 < 5,7. Le nombre 5,25 se trouve entre 5,2 et 5,3 : pour le placer, on partage cet intervalle en dix centièmes (on « zoome »).`,
    },
    {
      titre: '4. Intercaler un nombre',
      texte: `Entre deux nombres décimaux différents, on peut **toujours** trouver un autre nombre décimal. Par exemple, entre 3,4 et 3,5 : on écrit 3,40 et 3,50, et on trouve 3,41 ; 3,42 ; … ; 3,49.

Entre 3,45 et 3,46, on écrit 3,450 et 3,460, et on trouve 3,451 ; 3,452 ; … ; 3,459.

Il n’y a donc pas de « nombre décimal suivant » 3,4 : entre 3,4 et n’importe quel nombre plus grand, on peut toujours en glisser un autre.`,
    },
    {
      titre: '5. Encadrer un nombre',
      texte: `**Encadrer** un nombre, c’est trouver un nombre plus petit et un nombre plus grand que lui. Pour 8,617 :
- **à l’unité près** : 8 < 8,617 < 9 (deux entiers consécutifs) ;
- **au dixième près** : 8,6 < 8,617 < 8,7 (deux dixièmes consécutifs) ;
- **au centième près** : 8,61 < 8,617 < 8,62 (deux centièmes consécutifs).

Plus l’encadrement est précis, plus les deux bornes sont proches du nombre.`,
    },
    {
      titre: '6. Comparer des mesures',
      texte: `Pour comparer des longueurs, des masses ou des prix, on les exprime d’abord dans la **même unité**.

Par exemple, pour comparer 1,2 m et 95 cm, on convertit : 1,2 m = 120 cm. Comme 120 > 95, la longueur 1,2 m est la plus grande.`,
    },
  ],
  essentiel: [
    {
      type: 'methode',
      titre: 'Comparer deux décimaux',
      texte: 'On compare d’abord les parties entières. Si elles sont égales, on compare les dixièmes, puis les centièmes, puis les millièmes, jusqu’à trouver deux chiffres différents.',
    },
    {
      type: 'vocabulaire',
      titre: 'Symboles et ordre',
      texte: '$a < b$ : « $a$ est inférieur à $b$ » ; $a > b$ : « $a$ est supérieur à $b$ ». L’ordre **croissant** va du plus petit au plus grand ; l’ordre **décroissant**, du plus grand au plus petit.',
    },
    {
      type: 'propriete',
      titre: 'Droite graduée',
      texte: 'Sur une droite graduée orientée vers la droite, de deux nombres, le plus grand est celui dont le point est le plus à droite.',
    },
    {
      type: 'propriete',
      titre: 'Intercaler',
      texte: 'Entre deux nombres décimaux différents, on peut toujours trouver un autre nombre décimal : entre 1,5 et 1,6, il y a par exemple 1,55.',
    },
    {
      type: 'definition',
      titre: 'Encadrement',
      texte: 'Encadrer un nombre, c’est l’écrire entre un nombre plus petit et un nombre plus grand. $4{,}2 < 4{,}27 < 4{,}3$ est l’encadrement de 4,27 **au dixième près** : les bornes sont deux dixièmes consécutifs.',
    },
  ],
  visualisations: [
    {
      widget: 'droite-graduee',
      titre: 'Comparer sur la droite graduée',
      consigne: 'Les points jaunes marquent 5,2 ; 5,25 et 5,7. Place le point sur chacun d’eux (pour 5,25, zoome entre 5,2 et 5,3). Lequel est le plus à droite ?',
      props: { min: 5, max: 6, pas: 0.1, valeur: 5, zoomMax: 2, cibles: [5.2, 5.25, 5.7] },
    },
    {
      widget: 'tableau-numeration',
      titre: 'Comparer rang par rang',
      consigne: 'Écris 5,247, puis 5,3 : compare les chiffres de chaque rang en commençant par la gauche. Au rang des dixièmes, 2 < 3, donc 5,247 < 5,3.',
      props: { nombre: '5,247' },
    },
  ],
  exemples: [
    {
      titre: 'Comparer deux nombres',
      enonce: 'Compare 12,9 et 12,85.',
      etapes: [
        'Les parties entières sont égales : 12 et 12.',
        'On compare les dixièmes : 9 pour 12,9 et 8 pour 12,85. Comme 9 > 8, le premier nombre est le plus grand.',
        'Autre façon : 12,9 = 12,90, soit 1 290 centièmes, contre 1 285 centièmes pour 12,85.',
      ],
      conclusion: '12,9 > 12,85.',
    },
    {
      titre: 'Ranger dans l’ordre croissant',
      enonce: 'Range dans l’ordre croissant : 3,5 ; 3,05 ; 3,55 ; 3,505 ; 3,15.',
      etapes: [
        'Toutes les parties entières valent 3. On écrit les nombres avec trois chiffres après la virgule : 3,500 ; 3,050 ; 3,550 ; 3,505 ; 3,150.',
        'On compare les parties décimales, en millièmes : 50 < 150 < 500 < 505 < 550.',
        'On revient aux écritures de départ.',
      ],
      conclusion: '3,05 < 3,15 < 3,5 < 3,505 < 3,55.',
    },
    {
      titre: 'Encadrer un nombre',
      enonce: 'Encadre 26,483 à l’unité près, au dixième près, puis au centième près.',
      etapes: [
        'À l’unité près, on cherche deux entiers consécutifs : 26 < 26,483 < 27.',
        'Au dixième près, deux dixièmes consécutifs : 26,4 < 26,483 < 26,5.',
        'Au centième près, deux centièmes consécutifs : 26,48 < 26,483 < 26,49.',
      ],
      conclusion: 'Plus on va loin après la virgule, plus l’encadrement de 26,483 est précis.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel est le plus grand des deux nombres : 6,7 ou 6,68 ?',
      reponse: { type: 'nombre', valeur: 6.7 },
      corrige: ['Les parties entières sont égales (6).', 'Aux dixièmes, 6,7 a un 7 et 6,68 a un 6 ; or 7 > 6.', 'Le plus grand est **6,7** : 6,7 > 6,68.'],
    },
    {
      niveau: 1,
      enonce: 'Quel symbole faut-il écrire entre 0,45 et 0,405 ?',
      reponse: { type: 'choix', options: ['<', '>', '='], correct: 1 },
      corrige: ['On écrit les deux nombres avec trois chiffres après la virgule : 0,450 et 0,405.', '450 millièmes contre 405 millièmes : **0,45 > 0,405**.'],
    },
    {
      niveau: 1,
      enonce: 'Complète l’encadrement par deux entiers consécutifs : 37 < 37,82 < …',
      reponse: { type: 'nombre', valeur: 38 },
      corrige: ['37,82 a pour partie entière 37 : il est compris entre 37 et l’entier suivant.', 'L’entier qui suit 37 est **38**, donc 37 < 37,82 < 38.'],
    },
    {
      niveau: 2,
      enonce: 'Range dans l’ordre croissant : 2,09 ; 2,9 ; 2,019 ; 2,19. Quel nombre est en troisième position ?',
      reponse: { type: 'nombre', valeur: 2.19 },
      indice: 'Écris tous les nombres avec trois chiffres après la virgule.',
      corrige: [
        'Avec trois chiffres après la virgule : 2,090 ; 2,900 ; 2,019 ; 2,190.',
        'Ordre croissant : 2,019 < 2,09 < 2,19 < 2,9.',
        'Le troisième nombre est **2,19**.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Complète l’encadrement au centième près : … < 9,374 < 9,38.',
      reponse: { type: 'nombre', valeur: 9.37 },
      indice: 'Les deux bornes doivent être deux centièmes consécutifs.',
      corrige: ['Au centième près, les bornes ont deux chiffres après la virgule et se suivent.', 'Le centième qui précède 9,38 est 9,37, donc **9,37** < 9,374 < 9,38.'],
    },
    {
      niveau: 2,
      enonce: 'Écris le nombre compris entre 4,7 et 4,8 qui a deux chiffres après la virgule et dont le chiffre des centièmes est 5.',
      reponse: { type: 'nombre', valeur: 4.75 },
      corrige: [
        'Entre 4,7 et 4,8, les nombres à deux chiffres après la virgule sont 4,71 ; 4,72 ; … ; 4,79.',
        'Celui dont le chiffre des centièmes est 5 est **4,75**, et l’on a bien 4,7 < 4,75 < 4,8.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Au saut en longueur, Awa saute 2,8 m, Fatou 2,85 m, Khady 2,08 m et Ndèye 275 cm. Qui a sauté le plus loin ?',
      reponse: { type: 'texte', attendu: ['Fatou'] },
      indice: 'Exprime d’abord toutes les longueurs dans la même unité.',
      corrige: ['En centimètres : Awa 280 cm, Fatou 285 cm, Khady 208 cm, Ndèye 275 cm.', 'Ordre croissant : 208 < 275 < 280 < 285.', 'C’est **Fatou** qui a sauté le plus loin.'],
    },
    {
      niveau: 3,
      enonce: 'Je suis un nombre qui a deux chiffres après la virgule. Je suis compris entre 15,3 et 15,4. Mon chiffre des centièmes est le triple de mon chiffre des dixièmes. Qui suis-je ?',
      reponse: { type: 'nombre', valeur: 15.39 },
      indice: 'Commence par trouver la partie entière et le chiffre des dixièmes.',
      corrige: [
        'Entre 15,3 et 15,4, les nombres à deux chiffres après la virgule vont de 15,31 à 15,39 : partie entière 15, chiffre des dixièmes 3.',
        'Le chiffre des centièmes est le triple de 3, soit 9.',
        'Le nombre est **15,39**, et l’on a bien 15,3 < 15,39 < 15,4.',
      ],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 4,9 est-il plus grand que 4,123, alors qu’il a moins de chiffres ?',
      reponse: 'On compare rang par rang : même partie entière (4), puis 9 dixièmes contre 1 dixième. Le nombre de chiffres ne compte pas : 4,9 = 4,900 et 4,900 > 4,123.',
    },
    {
      question: 'Existe-t-il un nombre décimal « juste après » 2,5 ?',
      reponse: 'Non. Entre 2,5 et n’importe quel nombre plus grand, on peut toujours intercaler un autre nombre décimal : 2,51 ; 2,501 ; 2,5001…',
    },
    {
      question: 'Que veut dire « encadrer 6,58 au dixième près » ?',
      reponse: 'C’est trouver deux dixièmes consécutifs qui entourent 6,58 : 6,5 < 6,58 < 6,6.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Ranger sur la droite graduée',
    objectif: 'Utiliser la position des points pour ranger des nombres, puis pour intercaler un nombre.',
    consignes: [
      'Les points jaunes marquent quatre nombres entre 0 et 1. Place le point sur chacun d’eux et note sa valeur (zoome si besoin).',
      'Range les quatre nombres dans l’ordre croissant.',
      'Place le point sur 0,45, puis zoome deux fois : tu vois les millièmes entre 0,45 et 0,46.',
      'Place le point sur un nombre compris entre 0,45 et 0,46.',
    ],
    visualisation: {
      widget: 'droite-graduee',
      titre: 'Ta droite graduée',
      props: { min: 0, max: 1, pas: 0.1, valeur: 0, zoomMax: 2, cibles: [0.3, 0.45, 0.8, 0.85] },
    },
    questions: [
      {
        question: 'Dans quel ordre as-tu rangé les quatre nombres ?',
        reponse: '0,3 < 0,45 < 0,8 < 0,85 : c’est l’ordre des points, de gauche à droite.',
      },
      {
        question: 'Quel nombre as-tu trouvé entre 0,45 et 0,46 ?',
        reponse: 'Par exemple 0,453. Après le deuxième zoom, chaque graduation vaut un millième : on peut choisir 0,451 ; 0,452 ; … ; 0,459.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la droite graduée et le tableau de numération de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Quel est le plus grand nombre ?',
      options: ['5,09', '5,08', '5,009', '5,1'],
      correct: 3,
      explication: 'Même partie entière ; aux dixièmes, 5,1 a un 1 et les autres ont un 0.',
    },
    {
      question: 'Quel symbole convient : 0,7 … 0,69 ?',
      options: ['<', '>', '=', 'on ne peut pas savoir'],
      correct: 1,
      explication: '0,7 = 0,70 et 70 centièmes est plus grand que 69 centièmes, donc 0,7 > 0,69.',
    },
    {
      question: 'Quelle suite est rangée dans l’ordre croissant ?',
      options: ['1,3 < 1,25 < 1,2', '1,2 < 1,25 < 1,3', '1,25 < 1,2 < 1,3', '1,2 < 1,3 < 1,25'],
      correct: 1,
      explication: 'Avec deux chiffres après la virgule : 1,20 < 1,25 < 1,30.',
    },
    {
      question: 'Quel encadrement de 3,862 est au centième près ?',
      options: ['3,8 < 3,862 < 3,9', '3 < 3,862 < 4', '3,86 < 3,862 < 3,87', '3,85 < 3,862 < 3,86'],
      correct: 2,
      explication: 'Au centième près, les bornes sont deux centièmes consécutifs qui entourent 3,862.',
    },
    {
      question: 'Quel nombre est compris entre 7,3 et 7,4 ?',
      options: ['7,03', '7,35', '7,45', '73,5'],
      correct: 1,
      explication: 'Avec deux chiffres après la virgule : 7,30 < 7,35 < 7,40.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Rangement des nombres décimaux arithmétiques »',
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

export default A4;
