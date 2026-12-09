// Mathématiques 6e, A5 : Multiplication de nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A5 = {
  ref: 'maths-6e:A5',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître un produit et ses facteurs, et employer le bon vocabulaire.',
    'Multiplier un nombre décimal par 10, 100, 1 000 et par 0,1 ; 0,01 ; 0,001.',
    'Poser et effectuer le produit de deux nombres décimaux, puis placer la virgule.',
    'Utiliser les propriétés de la multiplication (ordre, regroupement, distributivité) pour calculer plus vite.',
    'Calculer le carré et le cube d’un nombre, et estimer un produit par un ordre de grandeur.',
  ],
  prerequis: [
    'Connaître les tables de multiplication et savoir multiplier deux nombres entiers.',
    'Connaître le rang des chiffres d’un nombre décimal (chapitre A1).',
  ],
  cours: [
    {
      titre: '1. Produit et facteurs',
      texte: `Au marché, le mètre de tissu wax coûte 1 200 F. Pour 3,5 m, on paie 3,5 fois 1 200 F : on **multiplie**. 3,5 × 1 200 = 4 200 : on paie 4 200 F.

Dans l’égalité 3,5 × 1 200 = 4 200 :
- 3,5 et 1 200 sont les **facteurs** ;
- 4 200 est le **produit** de 3,5 par 1 200.`,
    },
    {
      titre: '2. Multiplier par 10, 100, 1 000 ou par 0,1 ; 0,01 ; 0,001',
      texte: `Multiplier par 10, 100 ou 1 000, c’est rendre le nombre 10, 100 ou 1 000 fois plus grand : chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus grande. La virgule se déplace de 1, 2 ou 3 rangs **vers la droite** (on complète par des zéros si besoin) :
- 4,7 × 10 = 47 ; 4,7 × 100 = 470 ; 4,7 × 1 000 = 4 700.

Multiplier par 0,1 ; 0,01 ou 0,001, c’est prendre un dixième, un centième ou un millième du nombre. La virgule se déplace de 1, 2 ou 3 rangs **vers la gauche** :
- 36,5 × 0,1 = 3,65 ; 36,5 × 0,01 = 0,365 ; 36,5 × 0,001 = 0,0365.`,
    },
    {
      titre: '3. Poser une multiplication de deux décimaux',
      texte: `Pour calculer 2,14 × 3,5 :
1. on multiplie **sans tenir compte des virgules** : 214 × 35 = 7 490 ;
2. on compte les chiffres après la virgule des deux facteurs : 2 dans 2,14 et 1 dans 3,5, soit 2 + 1 = 3 ;
3. le produit a autant de chiffres après la virgule : on place la virgule en comptant 3 chiffres à partir de la droite. 2,14 × 3,5 = 7,490 = **7,49**.

Attention : on n’aligne pas les virgules dans une multiplication posée, contrairement à l’addition.`,
    },
    {
      titre: '4. Les propriétés de la multiplication',
      texte: `- **On peut changer l’ordre des facteurs** : 2,5 × 4 = 4 × 2,5 = 10 (la multiplication est commutative).
- **On peut regrouper les facteurs comme on veut** : 2,5 × 7,3 × 4 = (2,5 × 4) × 7,3 = 10 × 7,3 = 73 (elle est associative).
- **Multiplier par 1 ne change rien** : 8,6 × 1 = 8,6. **Multiplier par 0 donne 0** : 8,6 × 0 = 0.
- **Distributivité** : multiplier une somme, c’est multiplier chacun de ses termes. 4,5 × (7,3 + 2,7) = 4,5 × 7,3 + 4,5 × 2,7. De même avec une différence : 12 × (100 − 1) = 12 × 100 − 12 × 1 = 1 200 − 12 = 1 188.`,
    },
    {
      titre: '5. Carré, cube et ordre de grandeur',
      texte: `Le **carré** d’un nombre est le produit de ce nombre par lui-même : 1,2 × 1,2 = 1,44. On l’écrit $1{,}2^2$ et on lit « 1,2 au carré ».

Le **cube** d’un nombre est le produit de trois facteurs égaux à ce nombre : 0,5 × 0,5 × 0,5 = 0,125. On l’écrit $0{,}5^3$.

Pour estimer un produit, on remplace chaque facteur par un nombre proche et simple : 19,8 × 5,1 est proche de 20 × 5 = 100. Le calcul posé donne 100,98 : c’est cohérent.

Multiplier par un nombre plus petit que 1 donne un produit plus petit que le premier facteur : 2,4 × 0,5 = 1,2.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Produit et facteurs',
      texte: 'Dans l’égalité $a \\times b = p$, les nombres $a$ et $b$ sont les **facteurs** et $p$ est le **produit** de $a$ par $b$.',
    },
    {
      type: 'regle',
      titre: 'Multiplier par 10, 100, 1 000 ou par 0,1 ; 0,01 ; 0,001',
      texte: 'Par 10, 100 ou 1 000 : la virgule se déplace de 1, 2 ou 3 rangs vers la droite. Par 0,1 ; 0,01 ou 0,001 : elle se déplace de 1, 2 ou 3 rangs vers la gauche.',
    },
    {
      type: 'methode',
      titre: 'Multiplication posée',
      texte: 'On multiplie sans tenir compte des virgules. Le produit a autant de chiffres après la virgule que les deux facteurs réunis.',
    },
    {
      type: 'propriete',
      titre: 'Propriétés',
      texte: '$a \\times b = b \\times a$ ; $(a \\times b) \\times c = a \\times (b \\times c)$ ; $a \\times 1 = a$ ; $a \\times 0 = 0$ ; $k \\times (a + b) = k \\times a + k \\times b$ et $k \\times (a - b) = k \\times a - k \\times b$.',
    },
    {
      type: 'definition',
      titre: 'Carré et cube',
      texte: 'Le carré de $a$ est $a^2 = a \\times a$ ; le cube de $a$ est $a^3 = a \\times a \\times a$.',
    },
  ],
  visualisations: [
    {
      widget: 'aire-multiplication',
      titre: 'Le produit 2,3 × 1,4 vu comme une aire',
      consigne: 'Le grand carré bleu vaut 1. Compte les carrés unités, les bandes (0,1 chacune) et les petits carrés (0,01 chacun), puis change la longueur et la largeur.',
      props: { a: '2,3', b: '1,4' },
    },
    {
      widget: 'operation-posee',
      titre: 'Multiplication posée pas à pas',
      consigne: 'Suis les produits partiels, puis la place de la virgule. Essaie ensuite tes propres facteurs.',
      props: { operation: 'multiplication', a: '3,45', b: '2,6' },
    },
  ],
  exemples: [
    {
      titre: 'Poser une multiplication',
      enonce: 'Calcule 3,45 × 2,6.',
      etapes: [
        'On multiplie sans les virgules : 345 × 6 = 2 070 et 345 × 20 = 6 900.',
        'On additionne les produits partiels : 2 070 + 6 900 = 8 970.',
        '3,45 a 2 chiffres après la virgule et 2,6 en a 1 : le produit en a 2 + 1 = 3. On écrit 8,970.',
        'Ordre de grandeur : 3 × 3 = 9. Le résultat est proche de 9 : c’est cohérent.',
      ],
      conclusion: '3,45 × 2,6 = 8,970 = **8,97**.',
    },
    {
      titre: 'Multiplier par 0,01',
      enonce: 'Calcule 254,3 × 0,01.',
      etapes: ['Multiplier par 0,01, c’est prendre un centième du nombre.', 'La virgule se déplace de 2 rangs vers la gauche : 254,3 devient 2,543.'],
      conclusion: '254,3 × 0,01 = **2,543**.',
    },
    {
      titre: 'Calculer astucieusement',
      enonce: 'Calcule de tête $B = 4{,}5 \\times 7{,}3 + 4{,}5 \\times 2{,}7$.',
      etapes: [
        'Les deux produits ont le facteur commun 4,5 : on utilise la distributivité « à l’envers ».',
        '$B = 4{,}5 \\times (7{,}3 + 2{,}7) = 4{,}5 \\times 10$.',
      ],
      conclusion: '$B = 45$.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Calcule 6,3 × 100.',
      reponse: { type: 'nombre', valeur: 630 },
      corrige: ['Multiplier par 100 : la virgule se déplace de 2 rangs vers la droite.', '6,3 devient 630 (on complète avec un zéro) : 6,3 × 100 = **630**.'],
    },
    {
      niveau: 1,
      enonce: 'Par quel nombre faut-il multiplier 45,2 pour obtenir 0,452 ?',
      reponse: { type: 'nombre', valeur: 0.01 },
      indice: 'De 45,2 à 0,452, de combien de rangs la virgule s’est-elle déplacée, et dans quel sens ?',
      corrige: ['La virgule s’est déplacée de 2 rangs vers la gauche.', 'C’est l’effet d’une multiplication par 0,01 : 45,2 × **0,01** = 0,452.'],
    },
    {
      niveau: 2,
      enonce: 'Pose et calcule 23,6 × 4,5.',
      reponse: { type: 'nombre', valeur: 106.2 },
      indice: 'Calcule d’abord 236 × 45, puis place la virgule.',
      corrige: [
        'Sans les virgules : 236 × 5 = 1 180 et 236 × 40 = 9 440, donc 236 × 45 = 10 620.',
        '23,6 a 1 chiffre après la virgule et 4,5 en a 1 : le produit en a 2. On écrit 106,20.',
        '23,6 × 4,5 = **106,2** (ordre de grandeur : 24 × 4 = 96, c’est cohérent).',
      ],
    },
    {
      niveau: 2,
      enonce: 'Calcule astucieusement 0,5 × 17,3 × 20.',
      reponse: { type: 'nombre', valeur: 173 },
      corrige: ['On regroupe les facteurs 0,5 et 20 : 0,5 × 20 = 10.', 'Donc 0,5 × 17,3 × 20 = 10 × 17,3 = **173**.'],
    },
    {
      niveau: 3,
      enonce: 'Fatou achète 2,5 kg de riz à 450 F le kilogramme et 1,5 L d’huile à 1 200 F le litre. Combien paie-t-elle en tout (en F) ?',
      reponse: { type: 'nombre', valeur: 2925 },
      corrige: [
        'Prix du riz : 2,5 × 450 = 1 125 F.',
        'Prix de l’huile : 1,5 × 1 200 = 1 800 F.',
        'Total : 1 125 + 1 800 = **2 925 F**.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Un jardin carré a 12,5 m de côté. Calcule le carré de 12,5 (c’est l’aire du jardin en m²).',
      reponse: { type: 'nombre', valeur: 156.25 },
      corrige: [
        'Le carré de 12,5 est 12,5 × 12,5.',
        'Sans les virgules : 125 × 125 = 15 625 ; le produit a 1 + 1 = 2 chiffres après la virgule.',
        '12,5 × 12,5 = **156,25** : le jardin a une aire de 156,25 m².',
      ],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 2,4 × 0,5 est-il plus petit que 2,4 ?',
      reponse: 'Parce que 0,5 est plus petit que 1 : on prend la moitié de 2,4. Multiplier par un nombre plus petit que 1 rend le nombre plus petit : 2,4 × 0,5 = 1,2.',
    },
    {
      question: 'Pour 0,3 × 0,2, Awa trouve 0,6. Quelle est son erreur ?',
      reponse: 'Elle a placé la virgule comme dans une addition. 3 × 2 = 6, et les deux facteurs ont en tout 2 chiffres après la virgule : 0,3 × 0,2 = 0,06.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le produit de deux décimaux sur un quadrillage',
    objectif: 'Comprendre pourquoi le produit de deux dixièmes est un centième, et retrouver la règle de la virgule.',
    consignes: [
      'Règle la longueur à 1,5 et la largeur à 1,5 : compte les carrés unités, les bandes et les petits carrés.',
      'Écris l’aire sous la forme « … × 1 + … × 0,1 + … × 0,01 », puis compare avec 1,5 × 1,5 = 2,25.',
      'Règle la longueur à 0,3 et la largeur à 0,2 : combien de petits carrés ? Quel est le produit 0,3 × 0,2 ?',
      'Explique avec la figure pourquoi 0,1 × 0,1 = 0,01.',
    ],
    visualisation: {
      widget: 'aire-multiplication',
      titre: 'Ton rectangle',
      props: { a: '1,5', b: '1,5' },
    },
    questions: [
      {
        question: 'Pour 1,5 × 1,5, combien y a-t-il de carrés unités, de bandes et de petits carrés ?',
        reponse: '1 carré unité, 10 bandes (5 verticales et 5 horizontales) et 25 petits carrés : 1 + 10 × 0,1 + 25 × 0,01 = 1 + 1 + 0,25 = 2,25.',
      },
      {
        question: 'Pour 0,3 × 0,2, que montre la figure ?',
        reponse: 'Il n’y a ni carré unité ni bande : seulement 3 × 2 = 6 petits carrés de 0,01. Donc 0,3 × 0,2 = 0,06.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec le quadrillage et la multiplication posée de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Combien vaut 7,25 × 10 ?',
      options: ['0,725', '72,5', '725', '7,250'],
      correct: 1,
      explication: 'Multiplier par 10 déplace la virgule d’un rang vers la droite : 72,5.',
    },
    {
      question: 'Combien le produit 1,25 × 0,3 a-t-il de chiffres après la virgule (avant de supprimer d’éventuels zéros) ?',
      options: ['1', '2', '3', '4'],
      correct: 2,
      explication: '1,25 en a 2 et 0,3 en a 1 : 2 + 1 = 3. En effet 125 × 3 = 375 et 1,25 × 0,3 = 0,375.',
    },
    {
      question: 'Quel est le carré de 0,9 ?',
      options: ['1,8', '0,81', '8,1', '0,18'],
      correct: 1,
      explication: '0,9 × 0,9 : 9 × 9 = 81 et deux chiffres après la virgule, donc 0,81.',
    },
    {
      question: 'Quel est l’ordre de grandeur de 49,7 × 3,1 ?',
      options: ['15', '150', '1 500', '50'],
      correct: 1,
      explication: '49,7 est proche de 50 et 3,1 de 3 : 50 × 3 = 150. Le produit exact est 154,07.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Multiplication de nombres décimaux arithmétiques »',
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

export default A5;
