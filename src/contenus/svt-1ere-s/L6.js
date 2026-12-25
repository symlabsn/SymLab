// SVT Première S, L6 : les chromosomes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

/** Chromosome à deux chromatides : bras court p, bras long q. */
const chromo = (x, y, p, q, f = '#6366f1', e = 0.16) => [
  ['rect', x - e * 2, y, e * 1.7, p, { f, c: '#312e81' }], ['rect', x + e * 0.3, y, e * 1.7, p, { f, c: '#312e81' }],
  ['rect', x - e * 2, y - q, e * 1.7, q, { f, c: '#312e81' }], ['rect', x + e * 0.3, y - q, e * 1.7, q, { f, c: '#312e81' }],
  ['cer', x, y, e * 0.9, { f: 'r', c: 'r' }],
];
const TAILLES = [[1.1, 1.2], [0.95, 1.2], [0.85, 0.9], [0.5, 1.2], [0.5, 1.1], [0.55, 0.95], [0.5, 0.85], [0.42, 0.8], [0.4, 0.8], [0.35, 0.8], [0.45, 0.65], [0.3, 0.75], [0.12, 0.75], [0.12, 0.7], [0.12, 0.65], [0.35, 0.45], [0.25, 0.5], [0.2, 0.5], [0.3, 0.3], [0.28, 0.3], [0.1, 0.3], [0.1, 0.32]];

export default chapitre('svt-1ere-s:L6', {
  source: programme('Première S1 et S2', 'thème 2, chromosomes'),
  objectifs: T`
Décrire un chromosome et expliquer sa formation à partir de la chromatine.
Réaliser et lire un caryotype.
Distinguer autosomes et chromosomes sexuels, cellule diploïde et cellule haploïde.
Reconnaître une anomalie du nombre de chromosomes.
Calculer des longueurs et des quantités d’ADN.`,
  prerequis: T`
Noyau et ADN (leçons L2 et L5).
Gènes et chromosomes (3e).`,
  cours: T`
## 1. De la chromatine au chromosome
Entre deux divisions, le noyau colorable paraît rempli d’une substance fibreuse : la **chromatine**. Au moment où la cellule se divise, cette chromatine se **condense** en bâtonnets bien visibles : les **chromosomes**.

Chromatine et chromosomes sont donc **deux états d’une même matière** : de l’**ADN** enroulé autour de protéines, les **histones**.

[[condensation]]

Une cellule humaine contient environ **2 m d’ADN** dans un noyau de 6 µm de diamètre : sans cet enroulement, il n’y tiendrait pas.

## 2. La structure d’un chromosome
Le chromosome observé au milieu de la division est formé de deux **chromatides** identiques, réunies au niveau du **centromère**. Chaque chromatide contient **une** molécule d’ADN. Les deux chromatides d’un même chromosome portent les **mêmes gènes, avec la même information**.

[[structure]]

Après la division, chaque cellule reçoit des chromosomes à **une** chromatide. Un chromosome peut donc avoir une ou deux chromatides selon le moment.

Le centromère partage le chromosome en deux **bras**, court et long. Des colorants font apparaître des **bandes** sombres et claires, qui permettent de reconnaître chaque chromosome.

## 3. Le caryotype
**Définition.** Le **caryotype** est l’ensemble des chromosomes d’une cellule, photographiés puis classés par paires, selon la taille, la position du centromère et les bandes.

**Réalisation**

1. Prélever quelques gouttes de **sang** et cultiver les globules blancs.
2. Bloquer les divisions avec la **colchicine**, quand les chromosomes sont le plus visibles.
3. Placer les cellules dans une solution **hypotonique** : elles gonflent (osmose) et les chromosomes s’écartent.
4. Fixer, étaler, colorer, photographier.
5. Classer les chromosomes par paires, du plus grand au plus petit.

[[caryotype]]

**Dans l’espèce humaine : 46 chromosomes**, soit 23 paires :

- **22 paires d’autosomes**, les mêmes dans les deux sexes ;
- **une paire de chromosomes sexuels** (gonosomes) : **XX** chez la femme, **XY** chez l’homme.

Les deux chromosomes d’une paire sont dits **homologues** : même taille, mêmes gènes, mais parfois des versions (**allèles**) différentes. L’un vient du père, l’autre de la mère.

## 4. Diploïde et haploïde
- Une cellule **diploïde** contient des paires de chromosomes : $2n$. C’est le cas de presque toutes les cellules du corps. Chez l’être humain, $2n = 46$.
- Une cellule **haploïde** contient un seul chromosome de chaque paire : $n$. C’est le cas des **gamètes** : $n = 23$.

La **fécondation** réunit deux gamètes et rétablit $2n$.

**Formule chromosomique** : femme, $2n = 44 + XX$ ; homme, $2n = 44 + XY$ ; ovule, $n = 22 + X$ ; spermatozoïde, $n = 22 + X$ ou $n = 22 + Y$.

**Le nombre de chromosomes est constant dans une espèce** :

| Espèce | $2n$ | Espèce | $2n$ |
|---|---|---|---|
| Être humain | 46 | Mil | 14 |
| Chien | 78 | Riz | 24 |
| Bœuf | 60 | Arachide | 40 |
| Drosophile | 8 | Oignon | 16 |

Il ne dépend ni de la taille ni de la complexité de l’être vivant. Deux espèces peuvent avoir le même nombre de chromosomes, mais leurs gènes sont différents.

## 5. Anomalies du caryotype
Parfois, une paire ne se sépare pas lors de la formation d’un gamète.

- **Trisomie 21** (syndrome de Down) : trois chromosomes 21, donc 47 chromosomes. La personne a un visage caractéristique, un retard de développement et souvent des problèmes cardiaques ; bien accompagnée, elle apprend, travaille et vit avec les autres.
- **Syndrome de Turner** : un seul chromosome X, 45 chromosomes. Femme de petite taille, stérile en général.
- **Syndrome de Klinefelter** : XXY, 47 chromosomes. Homme stérile en général.

Le risque de trisomie 21 augmente avec l’**âge de la mère**, surtout après 35 à 40 ans. Le caryotype du fœtus peut être établi avant la naissance, si les parents le souhaitent.

## 6. Erreurs fréquentes
- Confondre **chromosomes homologues** (une paire) et **chromatides** (d’un seul chromosome).
- Compter les chromatides au lieu des **centromères** : il y a autant de chromosomes que de centromères.
- Croire que les chromosomes disparaissent entre deux divisions : ils se décondensent.`,
  figures: {
    condensation: { titre: 'De la molécule d’ADN au chromosome : des enroulements successifs.', vue: [-0.6, 16.6, -1.4, 4.4], l: 500, objets: [['par', (t) => [0.2 + t * 0.35, 1.8 + 0.35 * Math.sin(3 * t)], 0, 8.2, { c: 'b', e: 2.4 }], ['par', (t) => [0.2 + t * 0.35, 1.8 - 0.35 * Math.sin(3 * t)], 0, 8.2, { c: 'r', e: 2.4 }], ['txt', 1.6, 0.6, 'ADN (2 nm)', { s: 12 }], ['vec', 3.5, 1.8, 4.5, 1.8, '', { c: 'g', e: 2 }], ['poly', [[4.8, 1.8], [8.6, 1.8]], { ouvert: true, c: 'b', e: 2.4 }], ...[5.3, 6.3, 7.3, 8.3].map((x) => ['cer', x, 1.8, 0.33, { f: '#fde68a', c: 'o' }]), ['txt', 6.8, 0.6, 'ADN + histones (11 nm)', { s: 12 }], ['vec', 9, 1.8, 10, 1.8, '', { c: 'g', e: 2 }], ['par', (t) => [10.4 + t * 0.32, 1.8 + 0.75 * Math.sin(4 * t)], 0, 7.4, { c: '#4338ca', e: 5 }], ['txt', 11.6, 0.4, 'fibre de chromatine', { s: 12 }], ['vec', 13.1, 1.8, 14.1, 1.8, '', { c: 'g', e: 2 }], ...chromo(15.2, 2.1, 1.4, 1.7, '#6366f1', 0.3), ['txt', 15, -0.4, 'chromosome', { s: 12 }], ['txt', 15, -0.95, '(1 400 nm)', { s: 12 }]] },
    structure: { titre: 'Un chromosome à deux chromatides.', vue: [-3, 9, -0.6, 7], l: 360, objets: [...chromo(3, 4, 2.2, 3.4, '#818cf8', 0.45), ...[[5.2, 0.35], [2.4, 0.5], [1.4, 0.3]].flatMap(([y, h]) => [['rect', 2.1, y, 0.765, h, { f: '#312e81', c: '#312e81' }], ['rect', 3.135, y, 0.765, h, { f: '#312e81', c: '#312e81' }]]), ...legende([[2.1, 5.9, 0.6, 6.4, 'chromatide', 'end'], [3.9, 5.9, 5.2, 6.4, 'chromatide'], [3.35, 4, 5.2, 4.4, 'centromère'], [3.9, 5.4, 5.2, 5.4, 'bande colorée'], [2.1, 4.9, 0.6, 4.9, 'bras court', 'end'], [2.1, 1.2, 0.6, 1.2, 'bras long', 'end']], 13)] },
    caryotype: { titre: 'Caryotype humain (schéma) : 22 paires d’autosomes et une paire de chromosomes sexuels, ici XY.', vue: [-0.4, 16.4, -1.4, 13], l: 480, h: 390, objets: [...TAILLES.flatMap(([p, q], i) => { const r = [0, 8, 16].filter((k) => i >= k).length - 1; const x = 0.8 + (i - r * 8) * 2.05; const y = 10.9 - r * 4.4; return [...chromo(x - 0.35, y, p * 1.15, q * 1.15, i === 20 ? '#fb923c' : '#818cf8', 0.13), ...chromo(x + 0.35, y, p * 1.15, q * 1.15, i === 20 ? '#fb923c' : '#818cf8', 0.13), ['txt', x, y - 1.95, String(i + 1), { s: 12 }]]; }), ...chromo(13.1, 2.1, 0.7, 1, '#f472b6', 0.13), ...chromo(14.1, 2.1, 0.2, 0.5, '#38bdf8', 0.13), ['txt', 13.1, 0.15, 'X', { s: 13, c: 'r' }], ['txt', 14.1, 0.15, 'Y', { s: 13, c: 'b' }], ['txt', 13.6, -0.7, 'chromosomes sexuels', { s: 12, c: 'g' }]] },
  },
  essentiel: [
    ['p', 'Chromatine et chromosome', 'Deux états, décondensé et condensé, de la même matière : ADN et histones.'],
    ['d', 'Chromosome', 'Une ou deux chromatides ; les deux chromatides, identiques, sont unies par le centromère.'],
    ['d', 'Caryotype', 'Ensemble des chromosomes d’une cellule, classés par paires.'],
    ['p', 'Espèce humaine', T`$2n = 46$ : 22 paires d’autosomes et XX (femme) ou XY (homme). Gamètes : $n = 23$.`],
    ['p', 'Anomalies', 'Trisomie 21 : trois chromosomes 21, 47 chromosomes au total.'],
  ],
  exemples: [
    X('Lire un caryotype', T`Un caryotype montre 47 chromosomes : trois chromosomes 21 et les chromosomes X et Y. Donner le sexe et le diagnostic.`,
      T`XY : c’est un garçon. ¶ Trois chromosomes 21 au lieu de deux : trisomie 21. ¶ Un des gamètes des parents portait deux chromosomes 21.`,
      'Garçon atteint de trisomie 21 ; formule 45 + XY.'),
    X('Compter chromosomes, chromatides et molécules d’ADN', T`Combien de chromosomes, de chromatides et de molécules d’ADN contient une cellule humaine de la peau au milieu de sa division, quand chaque chromosome a deux chromatides ?`,
      T`46 centromères : 46 chromosomes. ¶ Deux chromatides par chromosome : $46 \times 2 = 92$ chromatides. ¶ Une molécule d’ADN par chromatide : 92 molécules.`,
      '46 chromosomes, 92 chromatides, 92 molécules d’ADN.'),
    X('Mesurer le compactage', T`La molécule d’ADN d’un chromosome mesure 8,5 cm étirée. Le chromosome condensé a une longueur de 10 µm. Combien de fois l’ADN est-il raccourci ?`,
      T`8,5 cm = 85 000 µm. ¶ $\dfrac{85000}{10} = 8500$.`,
      'L’ADN est 8 500 fois plus court une fois condensé.'),
  ],
  exercices: [
    C(1, 'Le nombre de chromosomes d’une cellule de peau humaine est :', '23 ¶ 44 ¶ 46 ¶ 92', 2, '23 paires.'),
    C(1, 'Les chromosomes sexuels d’un homme sont :', 'XX ¶ XY ¶ YY ¶ XXY', 1, 'L’Y vient toujours du père.'),
    N(1, 'Le mil possède 2n = 14 chromosomes. Combien y en a-t-il dans un grain de pollen (cellule reproductrice, haploïde) ?', 7, T`$n = \dfrac{14}{2} = 7$.`, { calc: () => 14 / 2 }),
    C(1, 'Les deux chromatides d’un chromosome :', 'viennent des deux parents ¶ portent la même information ¶ sont différentes ¶ sont toujours séparées', 1, 'Elles sont deux copies de la même molécule d’ADN.'),
    C(1, 'Pour bloquer les cellules pendant leur division, on utilise :', 'la colchicine ¶ l’eau iodée ¶ le sel ¶ un antibiotique', 0, 'Elle empêche la formation du fuseau.'),
    N(2, 'Une cellule de drosophile (2n = 8) est au milieu de sa division. Combien de chromatides contient-elle ?', 16, T`$8 \times 2 = 16$.`, { calc: () => 16 }),
    L(2, T`Écrire la formule chromosomique :

1. d’une cellule de foie d’une femme ;
2. d’un spermatozoïde (deux cas) ;
3. d’une cellule de peau d’une personne atteinte du syndrome de Turner ;
4. d’une cellule-œuf formée par un ovule et un spermatozoïde portant Y.`,
      T`$2n = 44 + XX$. ¶ $n = 22 + X$ ou $n = 22 + Y$. ¶ $44 + X$, soit **45 chromosomes**. ¶ $2n = 44 + XY$ : un garçon.`),
    L(2, T`Un élève observe le noyau d’une cellule qui ne se divise pas et n’y voit aucun chromosome. Il conclut : « Cette cellule n’a pas de chromosomes. »

1. Corriger son erreur.
2. Pourquoi les chromosomes ne sont-ils pas visibles ?
3. Pourquoi est-il utile que l’ADN soit décondensé entre deux divisions ? Et condensé pendant la division ?`,
      T`La cellule possède **tous** ses chromosomes. ¶ Ils sont **décondensés** : trop fins pour être vus séparément, ils forment la chromatine. ¶ Décondensé, l’ADN peut être **lu** (transcription) et copié ; condensé, il peut être **réparti** sans s’emmêler ni se casser.`),
    N(2, 'Le noyau d’une cellule humaine contient 2 m d’ADN répartis en 46 molécules. Quelle est la longueur moyenne d’une molécule, en centimètres ? Arrondir au dixième.', 4.3, T`$\dfrac{200}{46} \approx 4{,}3$ cm.`, { unite: 'cm', tol: 0.06, calc: () => 200 / 46 }),
    L(2, T`On compare des caryotypes : la pomme de terre et le chimpanzé ont tous deux 48 chromosomes.

1. Sont-ils de la même espèce ? Que manque-t-il pour les distinguer ?
2. Le nombre de chromosomes indique-t-il le degré de complexité ? Donner un exemple tiré du cours.
3. Sur quels critères classe-t-on les chromosomes d’un caryotype ?`,
      T`Évidemment non : leurs **gènes** sont différents ; il faut comparer la forme, les bandes et le contenu des chromosomes. ¶ Non : le chien en a 78, l’être humain 46. ¶ La **taille**, la position du **centromère** et les **bandes**.`),
    N(3, 'À Dakar, sur 40 000 naissances, on estime la fréquence de la trisomie 21 à 1 pour 800. Combien d’enfants concernés attend-on ?', 50, T`$\dfrac{40000}{800} = 50$.`, { calc: () => 40000 / 800 }),
    L(3, T`**Un couple consulte.** M. et Mme D. ont eu un enfant atteint de trisomie 21. Leur propre caryotype est normal. Voici le risque selon l’âge de la mère :

| Âge (ans) | 20 | 30 | 35 | 40 | 45 |
|---|---|---|---|---|---|
| Un cas pour | 1 500 | 900 | 350 | 100 | 30 |

1. Expliquer, à l’aide de la formation des gamètes, comment deux parents au caryotype normal peuvent avoir un enfant trisomique.
2. Construire l’allure de la courbe de la fréquence en fonction de l’âge et la commenter.
3. Combien de fois le risque est-il plus grand à 40 ans qu’à 20 ans ?
4. Quel examen permet de connaître le caryotype du fœtus ? À qui revient la décision de le faire ?`,
      T`Lors de la formation d’un gamète, les deux chromosomes 21 ne se sont pas séparés : ce gamète en porte **deux**. Avec celui de l’autre gamète, cela fait **trois**. ¶ La fréquence augmente lentement jusqu’à 35 ans, puis **très vite**. ¶ $\dfrac{1500}{100} = 15$ : **quinze fois** plus grand. ¶ Un prélèvement de cellules du fœtus (**amniocentèse**) suivi d’un caryotype ; la décision appartient aux **parents**, informés par le médecin.`),
  ],
  questions: [
    V('Pourquoi utilise-t-on des globules blancs et non des globules rouges pour un caryotype ?', 'Les globules rouges humains n’ont pas de noyau, donc pas de chromosomes.'),
    V('Qu’est-ce qu’une paire de chromosomes homologues ?', 'Deux chromosomes de même forme, portant les mêmes gènes dans le même ordre, l’un venant du père, l’autre de la mère.'),
    V('Pourquoi place-t-on les cellules dans une solution hypotonique ?', 'L’eau entre par osmose, la cellule gonfle et ses chromosomes s’écartent les uns des autres.'),
    V('Peut-on lire les gènes sur un caryotype ?', 'Non : il montre le nombre et la forme des chromosomes, pas la séquence de l’ADN. Une mutation comme celle de la drépanocytose n’y est pas visible.'),
  ],
  quiz: [
    Q('Un gamète humain contient :', '46 chromosomes ¶ 23 chromosomes ¶ 23 paires ¶ 92 chromatides', 1, 'C’est une cellule haploïde.'),
    Q('Les histones sont :', 'des gènes ¶ des protéines liées à l’ADN ¶ des chromatides ¶ des colorants', 1, 'L’ADN s’enroule autour d’elles.'),
    Q('Le sexe de l’enfant dépend :', 'de l’ovule ¶ du spermatozoïde ¶ de l’âge de la mère ¶ du nombre d’autosomes', 1, 'Il porte X ou Y.'),
    Q('Le nombre de chromosomes est le même que le nombre :', 'de chromatides ¶ de centromères ¶ de gènes ¶ de noyaux', 1, 'Chaque chromosome a un seul centromère.'),
    Q('La trisomie 21 se traduit par :', '45 chromosomes ¶ 46 chromosomes ¶ 47 chromosomes ¶ 48 chromosomes', 2, 'Un chromosome 21 en plus.'),
    Q('Entre deux divisions, l’ADN est sous forme de :', 'chromatine ¶ chromosomes condensés ¶ ARN ¶ protéines', 0, 'Il est alors décondensé.'),
  ],
  controles: [
    ['compactage', () => [85000 / 10, 8500, 0]],
  ],
});
