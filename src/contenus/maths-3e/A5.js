// Mathématiques 3e, A5 : Statistique. Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A5 = {
  ref: 'maths-3e:A5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Regrouper une série en classes ; connaître l’amplitude, le centre et l’effectif d’une classe.',
    'Construire un histogramme, un diagramme circulaire et le polygone des effectifs cumulés.',
    'Déterminer la classe modale et calculer une moyenne avec les centres des classes.',
    'Déterminer la médiane et les quartiles, par le calcul ou graphiquement, et les interpréter.',
  ],
  prerequis: ['Vocabulaire de la statistique, effectifs et fréquences (4e).', 'Moyenne et effectifs cumulés (4e).', 'Proportionnalité et pourcentages.'],
  cours: [
    {
      titre: '1. Rappels : population, caractère, effectif',
      texte: `Une étude statistique porte sur une **population** ; chaque élément est un **individu**. On étudie un **caractère** :
- **qualitatif** s’il ne se mesure pas (moyen de transport, langue parlée) ;
- **quantitatif** s’il s’exprime par un nombre (taille, masse, note).

L’**effectif** d’une valeur est le nombre d’individus qui ont cette valeur. La **fréquence** est le quotient de l’effectif par l’**effectif total** $N$ ; on l’écrit souvent en pourcentage.

Exemple : sur 40 mangues, 16 pèsent entre 300 g et 350 g. La fréquence est $\\frac{16}{40} = 0{,}4$, soit 40 %.`,
    },
    {
      titre: '2. Regrouper en classes',
      texte: `Quand les valeurs sont nombreuses et différentes, on les regroupe en **classes**, des intervalles qui ne se chevauchent pas. La classe $[300\\,;\\,350[$ contient 300, mais pas 350 : chaque valeur appartient à **une seule** classe.

- L’**amplitude** de la classe $[a\\,;\\,b[$ est $b - a$. Ici, $350 - 300 = 50$.
- Le **centre** est la moyenne des bornes, $\\frac{a + b}{2}$. Ici, $(300 + 350) : 2 = 325$.
- La **classe modale** est celle qui a le plus grand effectif, quand les classes ont la même amplitude.

| Masse (g) | [200 ; 250[ | [250 ; 300[ | [300 ; 350[ | [350 ; 400[ | [400 ; 450[ | [450 ; 500[ |
|---|---|---|---|---|---|---|
| Effectif | 2 | 6 | 16 | 10 | 4 | 2 |

La classe modale est $[300\\,;\\,350[$.`,
    },
    {
      titre: '3. Histogramme et diagramme circulaire',
      texte: `Dans un **histogramme**, chaque classe est représentée par un rectangle dont la base est la classe. Les rectangles se touchent. Quand les classes ont la même amplitude, la **hauteur est proportionnelle à l’effectif** ; dans tous les cas, c’est l’**aire** qui est proportionnelle à l’effectif.

Dans un **diagramme circulaire**, l’angle de chaque secteur est proportionnel à l’effectif : $\\text{angle} = \\frac{\\text{effectif}}{N} \\times 360°$. Pour 16 mangues sur 40 : $\\frac{16}{40} \\times 360 = 144$, donc 144°.`,
    },
    {
      titre: '4. Moyenne d’une série regroupée en classes',
      texte: `On fait comme si tous les individus d’une classe avaient pour valeur le **centre** de la classe. On multiplie chaque centre par son effectif, on additionne et on divise par l’effectif total.

Pour les 40 mangues :

$$225 \\times 2 + 275 \\times 6 + 325 \\times 16 + 375 \\times 10 + 425 \\times 4 + 475 \\times 2 = 13700$$

La moyenne est $13700 : 40 = 342{,}5$ g. C’est une **approximation** : la vraie moyenne demande les 40 masses exactes.`,
    },
    {
      titre: '5. Effectifs cumulés',
      texte: `L’**effectif cumulé croissant** d’une classe est le nombre d’individus dont la valeur est **inférieure à la borne supérieure** de la classe. L’effectif cumulé **décroissant** est le nombre d’individus dont la valeur est supérieure ou égale à la borne inférieure.

| Masse (g) | [200 ; 250[ | [250 ; 300[ | [300 ; 350[ | [350 ; 400[ | [400 ; 450[ | [450 ; 500[ |
|---|---|---|---|---|---|---|
| Effectif | 2 | 6 | 16 | 10 | 4 | 2 |
| Cumulé croissant | 2 | 8 | 24 | 34 | 38 | 40 |
| Cumulé décroissant | 40 | 38 | 32 | 16 | 6 | 2 |

On lit que 24 mangues pèsent moins de 350 g et que 16 pèsent au moins 350 g.

Le **polygone des effectifs cumulés croissants** joint les points $(200\\,;\\,0)$, $(250\\,;\\,2)$, $(300\\,;\\,8)$, $(350\\,;\\,24)$, $(400\\,;\\,34)$, $(450\\,;\\,38)$ et $(500\\,;\\,40)$.`,
    },
    {
      titre: '6. Médiane',
      texte: `La **médiane** partage la série **rangée** en deux parties de même effectif.

**Série de valeurs isolées.** On range les valeurs.
- $N$ impair : la médiane est la valeur du milieu. Pour 3 ; 5 ; 8 ; 9 ; 14, c’est 8.
- $N$ pair : on prend la moyenne des deux valeurs du milieu. Pour 4 ; 7 ; 10 ; 13, c’est $(7 + 10) : 2 = 8{,}5$.

**Série en classes.** La **classe médiane** est celle où l’effectif cumulé atteint $\\frac{N}{2}$. On trouve la valeur par proportionnalité, ce que justifie le théorème de Thalès sur le polygone.

Pour les mangues, $\\frac{40}{2} = 20$. L’effectif cumulé vaut 8 à 300 g et 24 à 350 g : la classe médiane est $[300\\,;\\,350[$. Il faut avancer de 12 mangues sur les 16 de la classe :

$$300 + 50 \\times \\frac{12}{16} = 337{,}5$$

La moitié des mangues pèsent moins de 337,5 g.`,
    },
    {
      titre: '7. Quartiles',
      texte: `Les **quartiles** partagent la série rangée en quatre parties de même effectif.
- $Q_1$ : le quart des individus ont une valeur inférieure à $Q_1$ ;
- $Q_2$ est la médiane ;
- $Q_3$ : les trois quarts des individus ont une valeur inférieure à $Q_3$.

On les cherche comme la médiane, avec $\\frac{N}{4}$ et $\\frac{3N}{4}$. Pour les mangues, 10 et 30 :
- premier quartile $Q_1$ : $300 + 50 \\times \\frac{2}{16} = 306{,}25$ g ;
- troisième quartile $Q_3$ : $350 + 50 \\times \\frac{6}{10} = 380$ g.

La moitié centrale du lot pèse entre 306,25 g et 380 g. Plus l’écart $Q_3 - Q_1$ est petit, plus la série est **regroupée** autour de sa médiane.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour une médiane en classes** :
- calculer les effectifs cumulés croissants ;
- calculer la moitié de l’effectif total ;
- repérer la classe où cette moitié est atteinte ;
- compter combien d’individus il faut prendre dans cette classe, puis calculer par proportionnalité ;
- vérifier que le résultat est bien dans la classe.

**Erreurs fréquentes** :
- oublier de ranger les valeurs avant de chercher la médiane ;
- confondre la classe modale et son effectif : la classe modale est un intervalle ;
- diviser la somme des centres par le nombre de classes, sans tenir compte des effectifs ;
- laisser des espaces entre les rectangles d’un histogramme ;
- croire que la médiane est toujours égale à la moyenne.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Classe', texte: '[a ; b[ contient a, mais pas b. Amplitude : b − a. Centre : (a + b)/2.' },
    { type: 'definition', titre: 'Classe modale', texte: 'C’est la classe de plus grand effectif, pour des classes de même amplitude.' },
    { type: 'formule', titre: 'Moyenne', texte: 'Somme des produits « centre × effectif », divisée par l’effectif total.' },
    { type: 'definition', titre: 'Médiane', texte: 'Elle partage la série rangée en deux moitiés. En classes, on la cherche à N/2 sur les effectifs cumulés.' },
    { type: 'definition', titre: 'Quartiles', texte: 'Q1 correspond à N/4, Q3 à 3N/4 : entre les deux se trouve la moitié de la population.' },
    { type: 'propriete', titre: 'Histogramme', texte: 'L’aire de chaque rectangle est proportionnelle à l’effectif de la classe.' },
  ],
  visualisations: [
    {
      widget: 'histogramme',
      titre: 'L’histogramme des masses',
      consigne: 'Change les effectifs et observe la classe modale, la moyenne et la forme de l’histogramme.',
      props: { titre: 'Masse de 40 mangues (g)', classes: [[200, 250], [250, 300], [300, 350], [350, 400], [400, 450], [450, 500]], effectifs: [2, 6, 16, 10, 4, 2], vue: 'histogramme', modifiable: true },
    },
    {
      widget: 'histogramme',
      titre: 'La médiane et les quartiles sur le polygone',
      consigne: 'Le polygone des effectifs cumulés croissants donne Q1, la médiane et Q3. Change les effectifs : lequel des trois bouge le plus ?',
      props: { titre: 'Masse de 40 mangues (g)', classes: [[200, 250], [250, 300], [300, 350], [350, 400], [400, 450], [450, 500]], effectifs: [2, 6, 16, 10, 4, 2], vue: 'cumules', modifiable: true, quartiles: true },
    },
  ],
  exemples: [
    {
      titre: 'Les tailles d’une équipe',
      enonce: 'Douze joueuses mesurent, en cm : 158, 161, 163, 164, 166, 167, 169, 170, 172, 174, 177, 183. Trouve la médiane et l’effectif de chaque classe d’amplitude 10 à partir de 155 cm.',
      etapes: ['La série est rangée et N = 12, un nombre pair : les deux valeurs du milieu sont la 6e et la 7e, 167 et 169.', 'Médiane : (167 + 169)/2 = 168 cm.', '[155 ; 165[ : 158, 161, 163, 164, donc 4 joueuses.', '[165 ; 175[ : 166, 167, 169, 170, 172, 174, donc 6 joueuses ; [175 ; 185[ : 177 et 183, donc 2 joueuses.'],
      conclusion: 'La médiane est 168 cm et la classe modale est [165 ; 175[.',
    },
    {
      titre: 'Temps de trajet',
      enonce: 'Pour venir au collège, 50 élèves mettent : [0 ; 10[ min : 12 élèves ; [10 ; 20[ : 18 ; [20 ; 30[ : 14 ; [30 ; 40[ : 6. Calcule la moyenne et la médiane.',
      etapes: ['Centres : 5, 15, 25 et 35 min.', 'Somme : 5 × 12 + 15 × 18 + 25 × 14 + 35 × 6 = 890. Moyenne : 890 : 50 = 17,8 min.', 'Effectifs cumulés : 12 ; 30 ; 44 ; 50. La moitié de 50 est 25, atteinte dans [10 ; 20[.', 'Il faut avancer de 25 − 12 = 13 élèves sur 18 : 10 + 10 × 13/18 ≈ 17,2 min.'],
      conclusion: 'La durée moyenne est 17,8 min et la médiane est d’environ 17,2 min.',
    },
    {
      titre: 'Comparer deux classes',
      enonce: 'En 3e A, le premier quartile est 8, la médiane 11 et le troisième quartile 13. En 3e B, ces trois nombres sont 6, 11 et 15. Compare les deux classes.',
      etapes: ['Les médianes sont égales : dans les deux classes, la moitié des élèves ont moins de 11.', 'Écart entre quartiles : 13 − 8 = 5 en 3e A et 15 − 6 = 9 en 3e B.', 'Les notes de 3e A sont plus regroupées autour de la médiane.'],
      conclusion: 'Les deux classes ont le même niveau médian, mais la 3e A est plus homogène.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quel est le centre de la classe [12 ; 20[ ?', reponse: { type: 'nombre', valeur: 16 }, corrige: ['(12 + 20)/2 = **16**.'] },
    { niveau: 1, enonce: 'Quelle est la médiane de la série 9 ; 4 ; 15 ; 7 ; 12 ?', reponse: { type: 'nombre', valeur: 9 }, corrige: ['On range : 4 ; 7 ; 9 ; 12 ; 15.', 'La valeur du milieu est **9**.'] },
    { niveau: 1, enonce: 'Dans quelle classe range-t-on une taille de 1,60 m ?', reponse: { type: 'choix', options: ['[1,50 ; 1,60[', '[1,60 ; 1,70[', 'dans les deux', 'dans aucune'], correct: 1 }, corrige: ['[1,50 ; 1,60[ ne contient pas 1,60 : c’est **[1,60 ; 1,70[**.'] },
    { niveau: 2, enonce: 'Une série a pour effectifs 5, 9, 14, 8 et 4. Quel est l’effectif cumulé croissant de la troisième classe ?', reponse: { type: 'nombre', valeur: 28 }, corrige: ['5 + 9 + 14 = **28**.'] },
    { niveau: 2, enonce: 'Dans la série précédente, combien d’individus sont dans la quatrième classe ou dans la cinquième ?', reponse: { type: 'nombre', valeur: 12 }, corrige: ['8 + 4 = **12** : c’est l’effectif cumulé décroissant de la quatrième classe.'] },
    { niveau: 2, enonce: 'Notes sur 20 : [0 ; 5[ : 3 élèves ; [5 ; 10[ : 9 ; [10 ; 15[ : 10 ; [15 ; 20[ : 3. Calcule la moyenne avec les centres.', reponse: { type: 'nombre', valeur: 10.1 }, corrige: ['Centres : 2,5 ; 7,5 ; 12,5 ; 17,5. Effectif total : 25.', '2,5 × 3 + 7,5 × 9 + 12,5 × 10 + 17,5 × 3 = 252,5.', '252,5 : 25 = **10,1**.'] },
    { niveau: 2, enonce: '18 personnes sur 72 parlent le pulaar dans un quartier. Quel est l’angle du secteur qui les représente, en degrés ?', reponse: { type: 'nombre', valeur: 90 }, corrige: ['18/72 = 1/4 : le secteur est le quart du disque.', '360 : 4 = **90**°.'] },
    { niveau: 2, enonce: 'Pour 80 ampoules, les effectifs cumulés sont 10 à 500 h, 30 à 1 000 h, 70 à 1 500 h et 80 à 2 000 h. Quelle est la médiane, en heures ?', reponse: { type: 'nombre', valeur: 1125 }, corrige: ['La moitié de 80 est 40, atteinte dans [1 000 ; 1 500[.', 'Il faut avancer de 10 ampoules sur 40 : 1 000 + 500 × 10/40 = **1 125** h.'] },
    { niveau: 2, enonce: 'Avec les mêmes ampoules, calcule Q1, en heures.', reponse: { type: 'nombre', valeur: 750 }, corrige: ['Le quart de 80 est 20, atteint dans [500 ; 1 000[.', '500 + 500 × 10/20 = **750** h.'] },
    { niveau: 3, enonce: 'La moyenne de cinq nombres est 12. Quatre d’entre eux sont 9, 10, 13 et 15. Quel est le cinquième ?', reponse: { type: 'nombre', valeur: 13 }, corrige: ['La somme des cinq nombres est 5 × 12 = 60.', '9 + 10 + 13 + 15 = 47, et 60 − 47 = **13**.'] },
    { niveau: 3, enonce: 'Dans une entreprise, 9 personnes gagnent 100 000 F et le directeur 1 100 000 F. Quel nombre décrit le mieux le salaire habituel ?', reponse: { type: 'choix', options: ['la moyenne, 200 000 F', 'la médiane, 100 000 F', 'le plus grand salaire', 'aucun des deux'], correct: 1 }, corrige: ['La somme est 900 000 + 1 100 000 = 2 000 000 F, donc la moyenne est 200 000 F : personne ne gagne cette somme.', 'La **médiane** n’est pas modifiée par une valeur très grande : elle vaut 100 000 F.'] },
    { niveau: 3, enonce: 'Dans [0 ; 20[ il y a 15 personnes, dans [20 ; 40[ x personnes et dans [40 ; 60[ 10 personnes. La médiane est 25. Combien vaut x ?', reponse: { type: 'nombre', valeur: 10 }, indice: 'La médiane 25 est au quart de la classe [20 ; 40[ : combien de personnes sont en dessous ?', corrige: ['Sous 25, il y a les 15 personnes de la première classe et le quart de x.', 'C’est la moitié de l’effectif total : 15 + x/4 = (25 + x)/2.', 'On multiplie par 4 : 60 + x = 50 + 2x, donc x = **10**. Vérification : 35 personnes, et 15 + 10/4 = 17,5, la moitié de 35.'] },
  ],
  questions: [
    { question: 'Pourquoi la moyenne calculée avec des classes n’est-elle qu’approchée ?', reponse: 'Parce qu’on remplace chaque valeur par le centre de sa classe. On perd l’information sur la valeur exacte ; plus les classes sont larges, plus l’erreur peut être grande.' },
    { question: 'Pourquoi les rectangles d’un histogramme se touchent-ils, contrairement aux bâtons d’un diagramme en bâtons ?', reponse: 'Parce que le caractère est continu : les classes se suivent sans trou. Les bâtons représentent des valeurs isolées.' },
    { question: 'La médiane est-elle toujours une valeur de la série ?', reponse: 'Non. Quand l’effectif est pair, on prend la moyenne des deux valeurs du milieu ; en classes, on calcule une valeur par proportionnalité.' },
    { question: 'Deux lots ont la même médiane. Comment dire lequel est le plus régulier ?', reponse: 'On compare les écarts entre Q3 et Q1 : le plus petit écart correspond au lot le plus régulier.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Une enquête dans la classe',
    objectif: 'Recueillir une série de mesures et la résumer.',
    consignes: ['Mesure la longueur de la main de 20 camarades volontaires, en millimètres, sans noter les noms.', 'Choisis des classes d’amplitude 10 mm et complète un tableau d’effectifs et d’effectifs cumulés.', 'Construis l’histogramme, puis trouve la classe modale, la moyenne et la médiane.'],
    visualisation: { widget: 'histogramme', titre: 'Ta série', props: { titre: 'Longueur de la main (mm)', classes: [[140, 150], [150, 160], [160, 170], [170, 180], [180, 190]], effectifs: [2, 5, 7, 4, 2], vue: 'histogramme', modifiable: true } },
    questions: [
      { question: 'Que se passe-t-il si tu choisis une amplitude de 50 mm ?', reponse: 'Presque toutes les mesures tombent dans la même classe : l’histogramme ne montre plus rien d’utile.' },
      { question: 'Et une amplitude de 1 mm ?', reponse: 'Il y a trop de classes, souvent vides ou avec un seul individu : on ne voit plus la forme de la série.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'L’amplitude de la classe [35 ; 50[ est :', options: ['42,5', '15', '85', '50'], correct: 1, explication: '50 − 35 = 15. Le centre est 42,5.' },
    { question: 'La médiane de 2 ; 6 ; 7 ; 11 est :', options: ['6', '7', '6,5', '26'], correct: 2, explication: 'Les deux valeurs du milieu sont 6 et 7 : (6 + 7)/2 = 6,5.' },
    { question: 'Le premier quartile Q1 est la valeur telle que :', options: ['le quart de la population a une valeur plus petite', 'le quart de la population a cette valeur', 'la moitié a une valeur plus petite', 'tous ont une valeur plus grande'], correct: 0, explication: 'Q1 correspond au quart de l’effectif total.' },
    { question: 'Les effectifs sont 3, 8 et 5. L’effectif cumulé croissant de la deuxième classe est :', options: ['8', '11', '13', '16'], correct: 1, explication: '3 + 8 = 11.' },
    { question: 'Dans un histogramme à classes égales, la classe modale correspond au rectangle :', options: ['le plus à droite', 'le plus haut', 'le plus proche de la moyenne', 'le plus large'], correct: 1, explication: 'Sa hauteur représente le plus grand effectif.' },
  ],
  references: references('Statistique'),
};

export default A5;
