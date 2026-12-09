// Mathématiques 6e, A2 : Addition de deux nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A2 = {
  ref: 'maths-6e:A2',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître une somme et ses termes, et employer le bon vocabulaire.',
    'Poser et effectuer l’addition de deux nombres décimaux en alignant les virgules.',
    'Utiliser l’ordre et le regroupement des termes, et le rôle du zéro, pour calculer plus vite.',
    'Estimer une somme par un ordre de grandeur pour contrôler un résultat.',
  ],
  prerequis: [
    'Connaître le rang des chiffres d’un nombre décimal (chapitre A1 « Nombres décimaux arithmétiques »).',
    'Savoir additionner des nombres entiers en utilisant les retenues.',
  ],
  cours: [
    {
      titre: '1. Somme et termes',
      texte: `Pour coudre un boubou, une couturière utilise 2,75 m de tissu pour le corps et 1,4 m pour les manches. Pour connaître la longueur totale, elle **additionne** : 2,75 + 1,4 = 4,15. Il lui faut 4,15 m de tissu.

Dans l’égalité 2,75 + 1,4 = 4,15 :
- 2,75 et 1,4 sont les **termes** ;
- 4,15 est la **somme** de 2,75 et de 1,4.

On lit : « la somme de 2,75 et de 1,4 est égale à 4,15 ». Les termes et la somme s’expriment dans la même unité (ici, le mètre).`,
    },
    {
      titre: '2. Poser une addition',
      texte: `Pour additionner des nombres décimaux, on les écrit en colonnes, **virgule sous virgule** : les unités sont alors sous les unités, les dixièmes sous les dixièmes, et ainsi de suite. On peut compléter par des **zéros** à droite, qui ne changent pas le nombre : 1,4 = 1,40.

| | unités | , | dixièmes | centièmes |
|:---:|:---:|:---:|:---:|:---:|
| | 2 | , | 7 | 5 |
| + | 1 | , | 4 | 0 |
| = | 4 | , | 1 | 5 |

On calcule de droite à gauche :
- centièmes : 5 + 0 = 5 ;
- dixièmes : 7 + 4 = 11, on écrit 1 et on **retient** 1 ;
- unités : 2 + 1 + 1 = 4.

La virgule de la somme se place sous les autres virgules : 2,75 + 1,4 = **4,15**.`,
    },
    {
      titre: '3. Les propriétés de l’addition',
      texte: `- **On peut changer l’ordre des termes** : 4,7 + 2,8 = 2,8 + 4,7 = 7,5. On dit que l’addition est **commutative**.
- **On peut regrouper les termes comme on veut** : (1,6 + 3,4) + 2,9 = 5 + 2,9 = 7,9 et 1,6 + (3,4 + 2,9) = 1,6 + 6,3 = 7,9. On dit que l’addition est **associative**.
- **Ajouter 0 ne change rien** : 8,25 + 0 = 8,25. On dit que 0 est l’**élément neutre** de l’addition.

Grâce aux deux premières propriétés, dans une suite d’additions, on peut supprimer les parenthèses et additionner les termes dans l’ordre qui nous arrange.`,
    },
    {
      titre: '4. Calculer astucieusement',
      texte: `Pour calculer de tête une longue somme, on cherche des termes qui « vont bien ensemble », c’est-à-dire dont la somme est un nombre entier :

$3{,}7 + 8{,}45 + 6{,}3 + 1{,}55 = (3{,}7 + 6{,}3) + (8{,}45 + 1{,}55) = 10 + 10 = 20$.

Quelques paires utiles : 0,6 + 0,4 = 1 ; 0,25 + 0,75 = 1 ; 2,5 + 7,5 = 10.`,
    },
    {
      titre: '5. Ordre de grandeur',
      texte: `Avant ou après un calcul posé, on peut **estimer** le résultat : on remplace chaque terme par un nombre proche et simple, puis on calcule de tête.

Pour 48,7 + 21,15 : 48,7 est proche de 50 et 21,15 est proche de 20. L’**ordre de grandeur** de la somme est 50 + 20 = 70. Le calcul posé donne 69,85 : c’est cohérent.

Si l’on avait trouvé 698,5 ou 6,985, l’ordre de grandeur aurait montré tout de suite une erreur de virgule.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Somme et termes',
      texte: 'Dans l’égalité $a + b = s$, les nombres $a$ et $b$ sont les **termes** et $s$ est la **somme** de $a$ et de $b$.',
    },
    {
      type: 'methode',
      titre: 'Poser une addition',
      texte: 'On écrit les nombres **virgule sous virgule**, on complète par des zéros si besoin, puis on additionne de droite à gauche en reportant les retenues. La virgule de la somme se place sous les autres virgules.',
    },
    {
      type: 'propriete',
      titre: 'Commutativité et associativité',
      texte: 'On peut changer l’ordre des termes : $a + b = b + a$. On peut regrouper les termes comme on veut : $(a + b) + c = a + (b + c)$.',
    },
    {
      type: 'propriete',
      titre: 'Élément neutre',
      texte: 'Ajouter 0 ne change pas un nombre : $a + 0 = 0 + a = a$.',
    },
    {
      type: 'methode',
      titre: 'Ordre de grandeur',
      texte: 'Pour estimer une somme, on remplace chaque terme par un nombre proche et simple (arrondi à l’unité ou à la dizaine), puis on calcule de tête. On compare ensuite avec le résultat exact.',
    },
  ],
  visualisations: [
    {
      widget: 'operation-posee',
      titre: 'Addition posée pas à pas',
      consigne: 'Appuie sur « Étape suivante » : observe les virgules alignées, le zéro gris ajouté à 38,9 et les retenues. Change ensuite les deux nombres pour poser tes propres additions.',
      props: { operation: 'addition', a: '127,45', b: '38,9' },
    },
  ],
  exemples: [
    {
      titre: 'Poser une addition',
      enonce: 'Calcule 58,6 + 7,48.',
      etapes: [
        'On aligne les virgules et on écrit 58,6 sous la forme 58,60 : les deux nombres ont alors deux chiffres après la virgule.',
        'Centièmes : 0 + 8 = 8. Dixièmes : 6 + 4 = 10, on écrit 0 et on retient 1.',
        'Unités : 8 + 7 + 1 = 16, on écrit 6 et on retient 1. Dizaines : 5 + 1 = 6.',
        'Contrôle par l’ordre de grandeur : 58,6 est proche de 59 et 7,48 est proche de 7 ; 59 + 7 = 66.',
      ],
      conclusion: '58,6 + 7,48 = **66,08**.',
    },
    {
      titre: 'Calculer astucieusement',
      enonce: 'Calcule de tête : $A = 2{,}4 + 13{,}85 + 7{,}6 + 0{,}15$.',
      etapes: [
        'On repère les termes qui vont bien ensemble : 2,4 + 7,6 = 10 et 13,85 + 0,15 = 14.',
        'On change l’ordre des termes et on les regroupe : $A = (2{,}4 + 7{,}6) + (13{,}85 + 0{,}15)$.',
        'Donc $A = 10 + 14$.',
      ],
      conclusion: '$A = 24$.',
    },
    {
      titre: 'Estimer, puis calculer',
      enonce: 'Moussa pèse trois colis : 12,8 kg, 7,35 kg et 9,9 kg. Donne un ordre de grandeur de la masse totale, puis calcule-la.',
      etapes: [
        'Ordre de grandeur : 12,8 est proche de 13, 7,35 est proche de 7 et 9,9 est proche de 10. On trouve 13 + 7 + 10 = 30 kg.',
        'Calcul posé : 12,80 + 7,35 = 20,15, puis 20,15 + 9,90 = 30,05.',
        'Le résultat 30,05 est bien proche de 30 : le calcul est cohérent.',
      ],
      conclusion: 'La masse totale des colis est **30,05 kg**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans l’égalité 9,3 + 4,25 = 13,55, comment appelle-t-on le nombre 13,55 ?',
      reponse: { type: 'texte', attendu: ['somme', 'la somme', 'une somme'] },
      corrige: ['9,3 et 4,25 sont les nombres que l’on additionne : ce sont les termes.', '13,55 est le résultat de l’addition : c’est la **somme** de 9,3 et de 4,25.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 34,6 + 5,27.',
      reponse: { type: 'nombre', valeur: 39.87 },
      indice: 'Écris 34,6 sous la forme 34,60 pour aligner les virgules.',
      corrige: [
        'On aligne les virgules : 34,60 + 5,27.',
        'Centièmes : 0 + 7 = 7 ; dixièmes : 6 + 2 = 8 ; unités : 4 + 5 = 9 ; dizaines : 3.',
        '34,6 + 5,27 = **39,87**.',
      ],
    },
    {
      niveau: 1,
      enonce: 'Complète l’égalité : 3,45 + 6,9 = 6,9 + …',
      reponse: { type: 'nombre', valeur: 3.45 },
      corrige: ['On peut changer l’ordre des termes sans changer la somme : l’addition est commutative.', 'Donc 3,45 + 6,9 = 6,9 + **3,45** (les deux sommes valent 10,35).'],
    },
    {
      niveau: 2,
      enonce: 'Calcule 286,4 + 19,85.',
      reponse: { type: 'nombre', valeur: 306.25 },
      indice: 'Aligne les virgules et n’oublie pas les retenues : il y en a trois.',
      corrige: [
        'On écrit 286,40 + 19,85, virgule sous virgule.',
        'Centièmes : 0 + 5 = 5. Dixièmes : 4 + 8 = 12, j’écris 2 et je retiens 1. Unités : 6 + 9 + 1 = 16, j’écris 6 et je retiens 1.',
        'Dizaines : 8 + 1 + 1 = 10, j’écris 0 et je retiens 1. Centaines : 2 + 1 = 3.',
        '286,4 + 19,85 = **306,25**.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Calcule astucieusement : 4,3 + 17,9 + 5,7 + 2,1.',
      reponse: { type: 'nombre', valeur: 30 },
      indice: 'Cherche deux paires de termes dont la somme est un nombre entier.',
      corrige: [
        'On regroupe les termes qui vont bien ensemble : (4,3 + 5,7) + (17,9 + 2,1).',
        '4,3 + 5,7 = 10 et 17,9 + 2,1 = 20.',
        'La somme vaut 10 + 20 = **30**.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Sans poser l’opération, trouve le résultat de 49,8 + 30,35.',
      reponse: { type: 'choix', options: ['8,015', '80,15', '801,5', '70,15'], correct: 1 },
      corrige: [
        'Ordre de grandeur : 49,8 est proche de 50 et 30,35 est proche de 30 ; 50 + 30 = 80.',
        'Seul **80,15** est proche de 80 : 8,015 et 801,5 ont une virgule mal placée, et 70,15 est trop petit.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Un car fait trois trajets dans la journée : 12,6 km, 8,75 km et 15,4 km. Donne un ordre de grandeur de la distance parcourue, puis calcule-la.',
      reponse: { type: 'nombre', valeur: 36.75, unite: 'km' },
      corrige: [
        'Ordre de grandeur : 12,6 est proche de 13, 8,75 de 9 et 15,4 de 15 ; 13 + 9 + 15 = 37 km.',
        'Calcul : 12,60 + 8,75 = 21,35, puis 21,35 + 15,40 = 36,75.',
        'Le car a parcouru **36,75 km** : c’est bien proche de 37 km.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Dans cette suite, on passe d’un nombre au suivant en ajoutant toujours le même nombre : 2,5 ; 4,25 ; 6 ; 7,75 ; … Quel nombre vient après 7,75 ?',
      reponse: { type: 'nombre', valeur: 9.5 },
      indice: 'Cherche ce qu’il faut ajouter à 2,5 pour obtenir 4,25, puis vérifie avec les nombres suivants.',
      corrige: [
        '2,5 + 1,75 = 4,25 : on ajoute 1,75 à chaque fois.',
        'Vérification : 4,25 + 1,75 = 6 et 6 + 1,75 = 7,75.',
        'Le nombre suivant est 7,75 + 1,75 = **9,5**.',
      ],
    },
  ],
  questions: [
    {
      question: 'Pourquoi faut-il aligner les virgules quand on pose une addition ?',
      reponse: 'Pour additionner des chiffres de même rang : les unités avec les unités, les dixièmes avec les dixièmes, les centièmes avec les centièmes. Aligner les virgules place chaque rang dans la même colonne.',
    },
    {
      question: 'Ali trouve 1,60 pour la somme de 3,5 et de 1,25. Quelle erreur a-t-il faite ?',
      reponse: 'Il a aligné les nombres à droite, comme des nombres entiers, au lieu d’aligner les virgules. L’ordre de grandeur (environ 4 + 1 = 5) montre que 1,60 est impossible. Le bon résultat est 3,5 + 1,25 = 4,75.',
    },
    {
      question: 'Pourquoi peut-on calculer 1,7 + 6,4 + 0,3 en commençant par 1,7 + 0,3 ?',
      reponse: 'Parce qu’on peut changer l’ordre des termes (commutativité) et les regrouper comme on veut (associativité) : 1,7 + 0,3 = 2, puis 2 + 6,4 = 8,4.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Retenues et zéros de complément',
    objectif: 'Voir d’où viennent les retenues et pourquoi on aligne les virgules.',
    consignes: [
      'Avance pas à pas dans l’addition 45,8 + 6,75.',
      'Repère le zéro gris : à quel nombre a-t-il été ajouté, et pourquoi ?',
      'Note chaque retenue et la colonne dans laquelle elle est reportée.',
      'Remplace les nombres par 9,99 et 0,01, puis observe les retenues en cascade.',
    ],
    visualisation: {
      widget: 'operation-posee',
      titre: 'Ton addition posée',
      props: { operation: 'addition', a: '45,8', b: '6,75' },
    },
    questions: [
      {
        question: 'Dans 45,8 + 6,75, où se trouve le zéro gris et pourquoi est-il là ?',
        reponse: '45,8 n’a qu’un chiffre après la virgule : on l’écrit 45,80 pour avoir un chiffre des centièmes en face du 5 de 6,75. Ce zéro ne change pas le nombre. Le résultat est 52,55.',
      },
      {
        question: 'Combien de retenues y a-t-il dans 9,99 + 0,01 ? Quel est le résultat ?',
        reponse: 'Trois retenues : aux centièmes (9 + 1 = 10), aux dixièmes (9 + 0 + 1 = 10) et aux unités (9 + 0 + 1 = 10). Le résultat est 10,00, c’est-à-dire 10.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec l’addition posée pas à pas de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Dans 7,2 + 5,6 = 12,8, le nombre 5,6 est…',
      options: ['la somme', 'un terme', 'un facteur', 'une différence'],
      correct: 1,
      explication: 'Les nombres que l’on additionne sont les termes ; 12,8 est la somme.',
    },
    {
      question: 'Combien vaut 15,7 + 4,08 ?',
      options: ['19,15', '56,5', '19,78', '20,78'],
      correct: 2,
      explication: 'Virgule sous virgule : 15,70 + 4,08 = 19,78.',
    },
    {
      question: 'Quelle égalité montre que l’addition est commutative ?',
      options: ['$(1 + 2) + 3 = 1 + (2 + 3)$', '$6{,}5 + 0 = 6{,}5$', '$2{,}5 + 4 = 4 + 2{,}5$', '$2{,}5 + 2{,}5 = 5$'],
      correct: 2,
      explication: 'Commuter, c’est échanger l’ordre des termes : la somme ne change pas.',
    },
    {
      question: 'Quel est l’ordre de grandeur de 61,9 + 28,3 ?',
      options: ['9', '90', '900', '80'],
      correct: 1,
      explication: '61,9 est proche de 60 et 28,3 est proche de 30. Or 60 + 30 = 90 ; la somme exacte est 90,2.',
    },
    {
      question: 'Combien vaut 0,6 + 3,25 + 0,4 ?',
      options: ['3,31', '3,35', '4,52', '4,25'],
      correct: 3,
      explication: 'On regroupe 0,6 + 0,4 = 1, puis 1 + 3,25 = 4,25.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Addition de deux nombres décimaux arithmétiques »',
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

export default A2;
