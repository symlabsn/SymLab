// Mathématiques 6e, A1 : Nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A1 = {
  ref: 'maths-6e:A1',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Distinguer la partie entière et la partie décimale d’un nombre décimal.',
    'Donner le rang et la valeur de chaque chiffre : unités, dixièmes, centièmes, millièmes.',
    'Passer de l’écriture à virgule à une fraction décimale ou à une décomposition, et inversement.',
    'Repérer un nombre décimal sur une droite graduée en dixièmes ou en centièmes.',
  ],
  prerequis: [
    'Lire et écrire les nombres entiers (unités, dizaines, centaines, milliers).',
    'Savoir que 10 unités font une dizaine et que 10 dizaines font une centaine.',
  ],
  cours: [
    {
      titre: '1. Mesurer plus finement que l’unité',
      texte: `Sur une règle, entre 4 cm et 5 cm, on compte 10 petits intervalles de 1 mm. Un crayon qui mesure 4 cm et 7 mm mesure **4,7 cm** : 4 unités entières et 7 **dixièmes** de centimètre.

Quand on partage l’unité :
- en 10 parts égales, chaque part est un **dixième** : $\\frac{1}{10} = 0{,}1$ ;
- en 100 parts égales, chaque part est un **centième** : $\\frac{1}{100} = 0{,}01$ ;
- en 1 000 parts égales, chaque part est un **millième** : $\\frac{1}{1000} = 0{,}001$.`,
    },
    {
      titre: '2. Partie entière et partie décimale',
      texte: `Dans le nombre **23,817**, la virgule sépare deux parties :
- la **partie entière** : 23 ;
- la **partie décimale** : 0,817 (on lit « 817 millièmes »).

La virgule se place toujours juste après le chiffre des unités.`,
    },
    {
      titre: '3. Rang et valeur d’un chiffre',
      texte: `Chaque chiffre a un **rang**, et sa valeur dépend de ce rang :

| dizaines | unités | dixièmes | centièmes | millièmes |
|:---:|:---:|:---:|:---:|:---:|
| 2 | 3 | 8 | 1 | 7 |

Dans 23,817, le chiffre des dixièmes est **8** : il vaut 8 dixièmes, soit 0,8.

Ne confonds pas le **chiffre** des dixièmes et le **nombre** de dixièmes : 23 unités font 230 dixièmes, donc 23,817 contient **238 dixièmes** (et encore 17 millièmes).`,
    },
    {
      titre: '4. Plusieurs écritures d’un même nombre',
      texte: `Le nombre 3,04 peut s’écrire :
- avec une virgule : **3,04** (« trois virgule zéro quatre ») ;
- en décomposition : $3 + \\frac{4}{100}$ (3 unités et 4 centièmes) ;
- avec une **fraction décimale** : $\\frac{304}{100}$.

Les zéros placés à la fin de la partie décimale, ou au début de la partie entière, ne changent pas le nombre : 5,70 = 5,7 et 08,2 = 8,2. Mais un zéro placé entre la virgule et un autre chiffre compte : **5,07 n’est pas égal à 5,7**.`,
    },
    {
      titre: '5. Sur une droite graduée',
      texte: `Entre 2 et 3, si l’on partage l’unité en 10, chaque graduation avance d’un dixième : 2,1 ; 2,2 ; … ; 2,9.

Pour placer 2,37, on **zoome** sur l’intervalle entre 2,3 et 2,4, que l’on partage à nouveau en 10 : chaque graduation vaut alors un centième. C’est ce que montre la droite graduée de la partie 6.`,
    },
  ],
  essentiel: [
    {
      type: 'definition',
      titre: 'Nombre décimal arithmétique',
      texte: 'Un nombre décimal arithmétique est un nombre positif qui peut s’écrire sous la forme d’une **fraction décimale**, c’est-à-dire d’une fraction de dénominateur 10, 100, 1 000… Exemple : $2{,}06 = \\frac{206}{100}$.',
    },
    {
      type: 'regle',
      titre: 'Unités et sous-unités',
      texte: '1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes.',
    },
    {
      type: 'propriete',
      titre: 'Zéros inutiles',
      texte: 'On peut ajouter ou supprimer des zéros à droite de la partie décimale, ou à gauche de la partie entière, sans changer le nombre : 12,50 = 12,5 = 012,5.',
    },
    {
      type: 'methode',
      titre: 'D’une fraction décimale à l’écriture à virgule',
      texte: 'Le nombre de zéros du dénominateur donne le nombre de chiffres après la virgule : $\\frac{347}{100} = 3{,}47$ (deux zéros, deux chiffres) et $\\frac{5}{1000} = 0{,}005$ (trois zéros, trois chiffres).',
    },
  ],
  visualisations: [
    {
      widget: 'tableau-numeration',
      titre: 'Tableau de numération',
      consigne: 'Écris un nombre décimal : le tableau montre le chiffre de chaque rang, sa fraction décimale et sa décomposition.',
      props: { nombre: '23,817' },
    },
    {
      widget: 'droite-graduee',
      titre: 'Droite graduée avec zoom',
      consigne: 'Déplace le point, puis zoome ×10 pour voir les centièmes entre deux dixièmes.',
      props: { min: 2, max: 3, pas: 0.1, valeur: 2.4, zoomMax: 2 },
    },
  ],
  exemples: [
    {
      titre: 'Lire un nombre décimal',
      enonce: 'Pour le nombre 506,29, donne la partie entière, la partie décimale, le chiffre des dixièmes et le nombre de dixièmes.',
      etapes: [
        'Partie entière : ce qui est avant la virgule, **506**.',
        'Partie décimale : ce qui est après la virgule, **0,29** (29 centièmes).',
        'Chiffre des dixièmes : le premier chiffre après la virgule, **2**.',
        'Nombre de dixièmes : 506 unités font 5 060 dixièmes, et il y a encore 2 dixièmes, soit **5 062 dixièmes**.',
      ],
      conclusion: '506,29 a pour partie entière 506 ; il contient 5 062 dixièmes et 9 centièmes.',
    },
    {
      titre: 'Écrire avec une virgule',
      enonce: 'Écris avec une virgule le nombre $4 + \\frac{7}{10} + \\frac{5}{1000}$.',
      etapes: [
        'On range chaque chiffre à son rang : 4 unités, 7 dixièmes, 5 millièmes.',
        'Il n’y a pas de centièmes : on écrit un **0** au rang des centièmes pour que le 5 reste au rang des millièmes.',
      ],
      conclusion: '$4 + \\frac{7}{10} + \\frac{5}{1000} = 4{,}705$.',
    },
    {
      titre: 'Écrire une fraction décimale',
      enonce: 'Écris 2,06 sous la forme d’une fraction décimale.',
      etapes: [
        '2,06 a deux chiffres après la virgule : on compte en centièmes, le dénominateur est 100.',
        '2,06 = 206 centièmes.',
      ],
      conclusion: '$2{,}06 = \\frac{206}{100}$.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel est le chiffre des centièmes de 47,382 ?',
      reponse: { type: 'nombre', valeur: 8 },
      corrige: ['Après la virgule viennent les dixièmes (3), puis les centièmes (8), puis les millièmes (2).', 'Le chiffre des centièmes est **8**.'],
    },
    {
      niveau: 1,
      enonce: 'Écris avec une virgule : 7 unités et 3 centièmes.',
      reponse: { type: 'nombre', valeur: 7.03 },
      indice: 'Il n’y a pas de dixièmes : quel chiffre faut-il écrire au rang des dixièmes ?',
      corrige: ['7 unités : 7 avant la virgule.', '0 dixième, puis 3 centièmes : 0 puis 3 après la virgule.', 'Le nombre est **7,03**.'],
    },
    {
      niveau: 1,
      enonce: 'Écris $\\frac{125}{100}$ avec une virgule.',
      reponse: { type: 'nombre', valeur: 1.25 },
      corrige: ['Le dénominateur 100 a deux zéros : deux chiffres après la virgule.', '$\\frac{125}{100} = 1{,}25$.'],
    },
    {
      niveau: 2,
      enonce: 'Combien y a-t-il de dixièmes dans 36,48 ?',
      reponse: { type: 'nombre', valeur: 364 },
      indice: 'Commence par compter les dixièmes contenus dans 36 unités.',
      corrige: ['36 unités font 360 dixièmes.', 'Le chiffre des dixièmes est 4 : on ajoute 4 dixièmes.', 'Il y a **364 dixièmes** dans 36,48 (et encore 8 centièmes).'],
    },
    {
      niveau: 2,
      enonce: 'Complète : $0{,}045 = \\frac{\\dots}{1000}$. Écris le numérateur.',
      reponse: { type: 'nombre', valeur: 45 },
      corrige: ['0,045 a trois chiffres après la virgule : on compte en millièmes.', '0,045 = 45 millièmes, donc $0{,}045 = \\frac{45}{1000}$.'],
    },
    {
      niveau: 2,
      enonce: 'Lequel de ces nombres est égal à 9,50 ?',
      reponse: { type: 'choix', options: ['9,05', '9,5', '90,5', '0,95'], correct: 1 },
      corrige: ['Le zéro à la fin de la partie décimale peut être supprimé : 9,50 = 9,5.', '9,05 est différent : son 5 est au rang des centièmes.'],
    },
    {
      niveau: 3,
      enonce: 'Je suis un nombre décimal plus petit que 10. Mon chiffre des unités est 4. Mon chiffre des dixièmes est le double de mon chiffre des unités. Mon chiffre des centièmes est 0 et mon chiffre des millièmes est la moitié de mon chiffre des unités. Qui suis-je ?',
      reponse: { type: 'nombre', valeur: 4.802 },
      corrige: [
        'Plus petit que 10 : pas de dizaines. Unités : 4.',
        'Dixièmes : le double de 4, soit 8. Centièmes : 0. Millièmes : la moitié de 4, soit 2.',
        'Le nombre est **4,802**.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Une couturière mesure un coupon de tissu : 2 m et 35 cm. Écris cette longueur en mètres.',
      reponse: { type: 'nombre', valeur: 2.35, unite: 'm' },
      corrige: ['1 m = 100 cm, donc 1 cm est un centième de mètre.', '35 cm = 35 centièmes de mètre = 0,35 m.', 'La longueur est 2 + 0,35 = **2,35 m**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 3,5 et 3,50 sont-ils le même nombre ?',
      reponse: 'Le 0 de 3,50 compte 0 centième : il n’ajoute rien. 3,5 = 35 dixièmes = 350 centièmes = 3,50.',
    },
    {
      question: 'Dans 12,7, le chiffre des dixièmes est 7. Quel est le nombre de dixièmes ?',
      reponse: '12 unités font 120 dixièmes ; avec les 7 dixièmes, cela fait **127 dixièmes**.',
    },
    {
      question: 'Combien de millièmes y a-t-il dans une unité ?',
      reponse: '1 000 millièmes : l’unité est partagée en 1 000 parts égales.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Zoomer sur la droite graduée',
    objectif: 'Comprendre qu’entre deux dixièmes se cachent dix centièmes, et entre deux centièmes, dix millièmes.',
    consignes: [
      'Place le point sur 2,3.',
      'Appuie sur « Zoomer ×10 ». Entre quels nombres te trouves-tu maintenant ? Combien d’intervalles vois-tu ?',
      'Place le point sur 2,37.',
      'Zoome encore une fois et place le point sur 2,375.',
    ],
    visualisation: {
      widget: 'droite-graduee',
      titre: 'Ta droite graduée',
      props: { min: 2, max: 3, pas: 0.1, valeur: 2, zoomMax: 2 },
    },
    questions: [
      {
        question: 'Après le premier zoom, entre quels nombres es-tu et que vaut une graduation ?',
        reponse: 'Entre 2,3 et 2,4 ; l’intervalle est partagé en 10 : chaque graduation vaut un centième (0,01).',
      },
      {
        question: 'Pourquoi faut-il zoomer deux fois pour placer 2,375 ?',
        reponse: '2,375 a trois chiffres après la virgule : il faut des graduations en millièmes, donc partager deux fois de suite par 10.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec le tableau de numération et la droite graduée de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Dans 58,764, le chiffre 6 est le chiffre des…',
      options: ['dixièmes', 'centièmes', 'millièmes', 'unités'],
      correct: 1,
      explication: 'Après la virgule : 7 dixièmes, 6 centièmes, 4 millièmes.',
    },
    {
      question: '$\\frac{3}{100}$ s’écrit…',
      options: ['0,3', '0,03', '3,100', '0,003'],
      correct: 1,
      explication: 'Trois centièmes : le 3 est au deuxième rang après la virgule.',
    },
    {
      question: 'Quel nombre est égal à 12,40 ?',
      options: ['12,04', '1,240', '12,4', '124'],
      correct: 2,
      explication: 'Le zéro final de la partie décimale ne change rien : 12,40 = 12,4.',
    },
    {
      question: 'Combien y a-t-il de centièmes dans une unité ?',
      options: ['10', '100', '1 000', '1'],
      correct: 1,
      explication: '1 unité = 100 centièmes.',
    },
    {
      question: 'Quelle est la partie entière de 0,98 ?',
      options: ['0', '98', '9', '1'],
      correct: 0,
      explication: 'Avant la virgule, il y a 0 : la partie entière est 0.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Nombres décimaux arithmétiques »',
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

export default A1;
