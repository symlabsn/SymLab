// Mathématiques 6e, A3 : Soustraction de deux nombres décimaux arithmétiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const A3 = {
  ref: 'maths-6e:A3',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître une différence et ses termes.',
    'Poser et effectuer la soustraction de deux nombres décimaux en alignant les virgules.',
    'Trouver le terme manquant d’une addition et contrôler une soustraction par une addition.',
    'Savoir qu’on ne peut pas échanger ni regrouper librement les termes d’une soustraction, mais qu’une différence ne change pas si l’on ajoute le même nombre à ses deux termes.',
    'Estimer une différence par un ordre de grandeur.',
  ],
  prerequis: [
    'Poser une addition de nombres décimaux (chapitre A2 « Addition de deux nombres décimaux arithmétiques »).',
    'Connaître le rang des chiffres d’un nombre décimal (chapitre A1).',
  ],
  cours: [
    {
      titre: '1. Différence et termes',
      texte: `Un bidon contient 18,5 L d’eau. On en verse 6,2 L dans une marmite. Pour savoir ce qui reste, on **soustrait** : 18,5 − 6,2 = 12,3. Il reste 12,3 L dans le bidon.

Dans l’égalité 18,5 − 6,2 = 12,3 :
- 18,5 et 6,2 sont les **termes** ;
- 12,3 est la **différence** de 18,5 et de 6,2.

Avec les nombres décimaux arithmétiques, on ne peut retrancher qu’un nombre plus petit que le premier (ou égal) : « 6,2 − 18,5 » n’a pas de sens ici. Il faudra les nombres relatifs du chapitre A9.`,
    },
    {
      titre: '2. Soustraction et addition',
      texte: `La différence 18,5 − 6,2 est le nombre qu’il faut **ajouter** à 6,2 pour obtenir 18,5. En effet, 6,2 + 12,3 = 18,5.

Ce lien sert dans deux cas :
- **trouver un terme manquant** : pour compléter « 6,2 + … = 18,5 », on calcule 18,5 − 6,2 ;
- **contrôler une soustraction** : on ajoute la différence au nombre retranché ; on doit retrouver le premier terme.`,
    },
    {
      titre: '3. Poser une soustraction',
      texte: `On écrit le plus grand nombre en haut, **virgule sous virgule**, et on complète par des zéros. Pour 20 − 7,35, on pose 20,00 − 7,35.

| | dizaines | unités | , | dixièmes | centièmes |
|:---:|:---:|:---:|:---:|:---:|:---:|
| | 2 | 0 | , | 0 | 0 |
| − | | 7 | , | 3 | 5 |
| = | 1 | 2 | , | 6 | 5 |

On calcule de droite à gauche. Quand le chiffre du haut est trop petit, on utilise la **compensation** : on ajoute 10 au chiffre du haut et 1 au chiffre suivant du bas (c’est la retenue).
- centièmes : 0 − 5 est impossible ; 10 − 5 = 5, et le 3 du bas devient 4 ;
- dixièmes : 10 − 4 = 6, et le 7 du bas devient 8 ;
- unités : 10 − 8 = 2, et on reporte une retenue au rang des dizaines ;
- dizaines : 2 − 1 = 1.

Donc 20 − 7,35 = **12,65**. Contrôle : 12,65 + 7,35 = 20.`,
    },
    {
      titre: '4. Ce qui change par rapport à l’addition',
      texte: `- **On ne peut pas échanger les termes** : 9 − 4 = 5, mais « 4 − 9 » n’a pas de sens avec les nombres décimaux arithmétiques. La soustraction n’est pas commutative.
- **On ne peut pas regrouper les termes comme on veut** : (10 − 4) − 3 = 6 − 3 = 3, alors que 10 − (4 − 3) = 10 − 1 = 9. La soustraction n’est pas associative : sans parenthèses, on calcule de gauche à droite.
- **Une différence ne change pas si l’on ajoute (ou retranche) le même nombre à ses deux termes** : 15,3 − 6,8 = (15,3 + 0,2) − (6,8 + 0,2) = 15,5 − 7 = 8,5. C’est très utile en calcul mental.
- Enfin, $a - 0 = a$ et $a - a = 0$.`,
    },
    {
      titre: '5. Ordre de grandeur et contrôle',
      texte: `Prenons 302,6 − 48,9. Le nombre 302,6 est proche de 300 et 48,9 est proche de 50. L’**ordre de grandeur** de la différence est donc 300 − 50 = 250.

Le calcul posé donne 302,6 − 48,9 = 253,7 : c’est cohérent. On contrôle par une addition : 253,7 + 48,9 = 302,6.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Différence et termes',
      texte: 'Dans l’égalité $a - b = d$, les nombres $a$ et $b$ sont les **termes** et $d$ est la **différence** de $a$ et de $b$. Avec les nombres décimaux arithmétiques, il faut que $a$ soit plus grand que $b$, ou égal à $b$.',
    },
    {
      type: 'definition',
      titre: 'Lien avec l’addition',
      texte: '$a - b$ est le nombre qu’il faut ajouter à $b$ pour obtenir $a$ : si $a - b = d$, alors $b + d = a$.',
    },
    {
      type: 'methode',
      titre: 'Poser une soustraction',
      texte: 'Le plus grand nombre en haut, **virgule sous virgule**, des zéros pour compléter. On soustrait de droite à gauche ; si le chiffre du haut est trop petit, on lui ajoute 10 et on ajoute une retenue de 1 au chiffre suivant du bas.',
    },
    {
      type: 'propriete',
      titre: 'Ajouter le même nombre aux deux termes',
      texte: 'Une différence ne change pas si l’on ajoute (ou si l’on retranche) le même nombre à ses deux termes : $12{,}7 - 4{,}9 = 12{,}8 - 5 = 7{,}8$.',
    },
    {
      type: 'regle',
      titre: 'Ordre des termes',
      texte: 'La soustraction n’est ni commutative ni associative : on ne peut pas échanger ses termes, et dans une suite de soustractions sans parenthèses, on calcule de gauche à droite.',
    },
  ],
  visualisations: [
    {
      widget: 'operation-posee',
      titre: 'Soustraction posée pas à pas',
      consigne: 'Avance étape par étape : observe le zéro ajouté à 250,4 et la compensation (dix de plus en haut, une retenue en bas). Change ensuite les deux nombres.',
      props: { operation: 'soustraction', a: '250,4', b: '86,75' },
    },
  ],
  exemples: [
    {
      titre: 'Poser une soustraction avec des zéros',
      enonce: 'Calcule 35 − 8,62.',
      etapes: [
        'On écrit 35 sous la forme 35,00 et on aligne les virgules : 35,00 − 8,62.',
        'Centièmes : 10 − 2 = 8, et le 6 du bas devient 7. Dixièmes : 10 − 7 = 3, et le 8 du bas devient 9.',
        'Unités : 15 − 9 = 6, et on reporte une retenue au rang des dizaines. Dizaines : 3 − 1 = 2.',
        'Contrôle : 26,38 + 8,62 = 35.',
      ],
      conclusion: '35 − 8,62 = **26,38**.',
    },
    {
      titre: 'Trouver un terme manquant',
      enonce: 'Complète : 14,75 + … = 32,4.',
      etapes: [
        'Le nombre cherché est ce qu’il faut ajouter à 14,75 pour obtenir 32,4 : c’est la différence 32,4 − 14,75.',
        'On pose 32,40 − 14,75 et on trouve 17,65.',
        'Contrôle : 14,75 + 17,65 = 32,4.',
      ],
      conclusion: '14,75 + **17,65** = 32,4.',
    },
    {
      titre: 'Calculer de tête',
      enonce: 'Calcule de tête 63,4 − 19,8.',
      etapes: [
        '19,8 est proche de 20. On ajoute 0,2 aux deux termes : la différence ne change pas.',
        '63,4 − 19,8 = (63,4 + 0,2) − (19,8 + 0,2) = 63,6 − 20.',
        'Et 63,6 − 20 = 43,6.',
      ],
      conclusion: '63,4 − 19,8 = **43,6**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans l’égalité 27,5 − 9,2 = 18,3, comment appelle-t-on le nombre 18,3 ?',
      reponse: { type: 'texte', attendu: ['différence', 'la différence', 'une différence'] },
      corrige: ['27,5 et 9,2 sont les termes de la soustraction.', '18,3 est le résultat de la soustraction : c’est la **différence** de 27,5 et de 9,2.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 48,7 − 15,3.',
      reponse: { type: 'nombre', valeur: 33.4 },
      corrige: ['On aligne les virgules : 48,7 − 15,3.', 'Dixièmes : 7 − 3 = 4 ; unités : 8 − 5 = 3 ; dizaines : 4 − 1 = 3.', '48,7 − 15,3 = **33,4**.'],
    },
    {
      niveau: 1,
      enonce: 'Calcule 9,6 − 4,25.',
      reponse: { type: 'nombre', valeur: 5.35 },
      indice: 'Écris 9,6 sous la forme 9,60.',
      corrige: [
        'On pose 9,60 − 4,25.',
        'Centièmes : 10 − 5 = 5, et le 2 du bas devient 3. Dixièmes : 6 − 3 = 3. Unités : 9 − 4 = 5.',
        '9,6 − 4,25 = **5,35**.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Calcule 400 − 137,6.',
      reponse: { type: 'nombre', valeur: 262.4 },
      indice: 'Écris 400 sous la forme 400,0 : il faudra plusieurs retenues.',
      corrige: [
        'On pose 400,0 − 137,6.',
        'Dixièmes : 10 − 6 = 4 (le 7 du bas devient 8). Unités : 10 − 8 = 2 (le 3 du bas devient 4). Dizaines : 10 − 4 = 6 (le 1 du bas devient 2). Centaines : 4 − 2 = 2.',
        '400 − 137,6 = **262,4**. Contrôle : 262,4 + 137,6 = 400.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Complète : … + 7,85 = 20.',
      reponse: { type: 'nombre', valeur: 12.15 },
      corrige: ['Le nombre cherché est la différence 20 − 7,85.', 'On pose 20,00 − 7,85 et on trouve 12,15.', 'Contrôle : **12,15** + 7,85 = 20.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule de tête 85,3 − 29,7 en ajoutant le même nombre aux deux termes.',
      reponse: { type: 'nombre', valeur: 55.6 },
      indice: 'Ajoute 0,3 aux deux termes pour que le nombre retranché devienne un nombre entier.',
      corrige: ['On ajoute 0,3 aux deux termes : la différence ne change pas.', '85,3 − 29,7 = 85,6 − 30.', 'Et 85,6 − 30 = **55,6**.'],
    },
    {
      niveau: 3,
      enonce: 'Je pense à un nombre. Je lui ajoute 4,6, puis je retranche 2,35 au résultat. Je trouve 10. Quel est mon nombre ?',
      reponse: { type: 'nombre', valeur: 7.75 },
      indice: 'Remonte les étapes à l’envers : que faut-il faire pour annuler « retrancher 2,35 » ?',
      corrige: [
        'Avant de retrancher 2,35, on avait 10 + 2,35 = 12,35.',
        'Avant d’ajouter 4,6, on avait 12,35 − 4,6 = 7,75.',
        'Le nombre est **7,75**. Contrôle : 7,75 + 4,6 − 2,35 = 10.',
      ],
    },
    {
      niveau: 3,
      enonce: 'Lors d’une course de 5 km, Moussa a déjà couru 1,75 km, puis 2,4 km. Quelle distance lui reste-t-il à parcourir ?',
      reponse: { type: 'nombre', valeur: 0.85, unite: 'km' },
      corrige: ['Distance déjà courue : 1,75 + 2,4 = 4,15 km.', 'Distance restante : 5 − 4,15 = 0,85 km.', 'Il reste **0,85 km** à parcourir, soit 850 m.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi ne peut-on pas calculer « 3,5 − 7,2 » avec les nombres décimaux arithmétiques ?',
      reponse: 'Parce que 3,5 est plus petit que 7,2 : aucun nombre décimal arithmétique ajouté à 7,2 ne donne 3,5. Les nombres relatifs du chapitre A9 permettront de donner un sens à ce calcul.',
    },
    {
      question: 'Comment vérifier, sans refaire la soustraction, que 52,3 − 17,85 = 34,45 ?',
      reponse: 'On calcule 34,45 + 17,85. On trouve 52,3, le premier terme : la soustraction est juste.',
    },
    {
      question: 'Les calculs (20 − 8) − 5 et 20 − (8 − 5) donnent-ils le même résultat ?',
      reponse: 'Non : (20 − 8) − 5 = 12 − 5 = 7, alors que 20 − (8 − 5) = 20 − 3 = 17. On ne peut pas déplacer les parenthèses dans une soustraction.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Les retenues de la soustraction',
    objectif: 'Comprendre la compensation et le rôle des zéros quand le premier nombre est entier.',
    consignes: [
      'Avance pas à pas dans la soustraction 60 − 23,47.',
      'À chaque retenue, note le chiffre du haut augmenté de 10 et le chiffre du bas augmenté de 1.',
      'Contrôle le résultat sur ton cahier : ajoute-lui 23,47.',
      'Échange les deux nombres (23,47 en haut, 60 en bas). Que t’indique la visualisation ?',
    ],
    visualisation: {
      widget: 'operation-posee',
      titre: 'Ta soustraction posée',
      props: { operation: 'soustraction', a: '60', b: '23,47' },
    },
    questions: [
      {
        question: 'Combien de retenues faut-il pour calculer 60 − 23,47 ? Quel est le résultat ?',
        reponse: 'Trois retenues (aux centièmes, aux dixièmes et aux unités), car 60,00 n’a que des zéros à droite du 6. Le résultat est 36,53. Contrôle : 36,53 + 23,47 = 60.',
      },
      {
        question: 'Pourquoi ne peut-on pas poser « 23,47 − 60 » ?',
        reponse: 'Parce que 23,47 est plus petit que 60 : la visualisation te prévient que le premier nombre doit être le plus grand. Cette différence n’existe pas parmi les nombres décimaux arithmétiques.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre se travaille avec la soustraction posée pas à pas de la partie 6 : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Dans 14,6 − 5,3 = 9,3, le nombre 9,3 est…',
      options: ['un terme', 'la somme', 'la différence', 'le produit'],
      correct: 2,
      explication: 'Le résultat d’une soustraction est la différence ; 14,6 et 5,3 sont les termes.',
    },
    {
      question: 'Combien vaut 12 − 4,7 ?',
      options: ['7,3', '8,7', '8,3', '7,7'],
      correct: 0,
      explication: 'On pose 12,0 − 4,7 = 7,3. Contrôle : 7,3 + 4,7 = 12.',
    },
    {
      question: 'Quel nombre complète « 3,8 + … = 10 » ?',
      options: ['7,2', '6,2', '13,8', '6,8'],
      correct: 1,
      explication: 'Le nombre cherché est la différence 10 − 3,8 = 6,2.',
    },
    {
      question: 'Quelle égalité est vraie ?',
      options: ['$9{,}5 - 3{,}9 = 9{,}4 - 4$', '$9{,}5 - 3{,}9 = 3{,}9 - 9{,}5$', '$9{,}5 - 3{,}9 = 9{,}5 - 4$', '$9{,}5 - 3{,}9 = 9{,}6 - 4$'],
      correct: 3,
      explication: 'On a ajouté 0,1 aux deux termes : la différence ne change pas (elle vaut 5,6).',
    },
    {
      question: 'Quel est l’ordre de grandeur de 89,6 − 41,2 ?',
      options: ['5', '130', '50', '500'],
      correct: 2,
      explication: '89,6 est proche de 90 et 41,2 est proche de 40. Or 90 − 40 = 50 ; la différence exacte est 48,4.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Soustraction de deux nombres décimaux arithmétiques »',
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

export default A3;
