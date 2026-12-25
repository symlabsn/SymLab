// SVT Seconde S, L9 : variation au sein des espèces. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

/** Moyenne, variance et écart-type d'une série [[valeur, effectif], …]. */
const stat = (s) => {
  const n = s.reduce((a, [, e]) => a + e, 0);
  const m = s.reduce((a, [x, e]) => a + x * e, 0) / n;
  const v = s.reduce((a, [x, e]) => a + e * (x - m) ** 2, 0) / n;
  return { n, m, v, s: Math.sqrt(v) };
};
const GRAINES = [[8, 4], [9, 10], [10, 22], [11, 30], [12, 20], [13, 10], [14, 4]];
const GOUSSES = [[13, 6], [15, 18], [17, 34], [19, 28], [21, 11], [23, 3]];

export default chapitre('svt-2nde-s:L9', {
  source: programme('Seconde S', 'leçon 9'),
  objectifs: T`
Distinguer caractères qualitatifs et caractères quantitatifs, variation continue et discontinue.
Construire un tableau d’effectifs, un diagramme en bâtons, un histogramme et un polygone de fréquences.
Calculer le mode, la moyenne, la variance et l’écart-type d’une série.
Interpréter une distribution unimodale ou plurimodale.
Distinguer variation héréditaire et variation due au milieu.`,
  prerequis: T`
Notion d’espèce et de population (leçon L8).
Statistique : effectifs, fréquences, moyenne (mathématiques, chapitre M11).
Lecture d’un graphique.`,
  cours: T`
## 1. La variabilité au sein d’une espèce
Dans un même champ, les plants de mil n’ont ni la même hauteur, ni le même épi. Dans une classe, les élèves n’ont pas la même taille ni le même groupe sanguin. Les individus d’une espèce se ressemblent, mais ils ne sont pas identiques : c’est la **variabilité**.

- Un caractère **qualitatif** ne se mesure pas : couleur d’une fleur, groupe sanguin, présence de cornes.
- Un caractère **quantitatif** se mesure ou se compte : taille, masse, nombre de graines.

Parmi les caractères quantitatifs, la variation est :
- **discontinue** si seules certaines valeurs sont possibles, souvent des nombres entiers : nombre de graines dans une gousse ;
- **continue** si toutes les valeurs d’un intervalle sont possibles : longueur d’une gousse, masse d’un nouveau-né. On regroupe alors les mesures en **classes**.

La **biométrie** est l’étude statistique des caractères mesurables des êtres vivants.

## 2. Étudier une variation discontinue
**Méthode.** On prélève **au hasard** un grand nombre d’individus, l’**échantillon**. On compte, puis on range les résultats.

**Exemple.** Nombre de graines dans 100 gousses de niébé :

| Nombre de graines $x_i$ | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|
| Nombre de gousses $n_i$ | 4 | 10 | 22 | 30 | 20 | 10 | 4 |

On représente ces données par un **diagramme en bâtons**. En joignant les sommets, on obtient le **polygone de fréquences**.

[[batons]]

## 3. Étudier une variation continue
**Exemple.** Longueur de 100 gousses de niébé, en centimètres :

| Classe | [12 ; 14[ | [14 ; 16[ | [16 ; 18[ | [18 ; 20[ | [20 ; 22[ | [22 ; 24[ |
|---|---|---|---|---|---|---|
| Centre $x_i$ | 13 | 15 | 17 | 19 | 21 | 23 |
| Effectif $n_i$ | 6 | 18 | 34 | 28 | 11 | 3 |

On trace un **histogramme** : des rectangles accolés, un par classe. Le polygone joint les milieux des sommets.

[[histo]]

## 4. Les paramètres d’une distribution
### Paramètres de position
- Le **mode** est la valeur (ou la classe) de plus grand effectif : 11 graines ; classe [16 ; 18[.
- La **moyenne** :

$$\overline{x} = \frac{\sum n_i x_i}{N}$$

Pour les graines : $\overline{x} = \dfrac{4 \times 8 + 10 \times 9 + 22 \times 10 + 30 \times 11 + 20 \times 12 + 10 \times 13 + 4 \times 14}{100} = 10{,}98$.

### Paramètres de dispersion
Deux séries peuvent avoir la même moyenne et être très différentes : l’une serrée autour de la moyenne, l’autre étalée.

- La **variance** est la moyenne des carrés des écarts à la moyenne :

$$V = \frac{\sum n_i (x_i - \overline{x})^2}{N} = \frac{\sum n_i x_i^2}{N} - \overline{x}^2$$

- L’**écart-type** est sa racine carrée ; il s’exprime dans l’unité du caractère :

$$\sigma = \sqrt{V}$$

**Présentation du calcul** pour les graines :

| $x_i$ | $n_i$ | $n_i x_i$ | $n_i x_i^2$ |
|---|---|---|---|
| 8 | 4 | 32 | 256 |
| 9 | 10 | 90 | 810 |
| 10 | 22 | 220 | 2 200 |
| 11 | 30 | 330 | 3 630 |
| 12 | 20 | 240 | 2 880 |
| 13 | 10 | 130 | 1 690 |
| 14 | 4 | 56 | 784 |
| **Total** | **100** | **1 098** | **12 250** |

$V = \dfrac{12250}{100} - 10{,}98^2 = 122{,}5 - 120{,}5604 \approx 1{,}94$ et $\sigma = \sqrt{1{,}94} \approx 1{,}39$ graine.

Un petit écart-type indique une population **homogène** ; un grand, une population **hétérogène**.

## 5. Interpréter une distribution
### La courbe en cloche
Quand on mesure un très grand nombre d’individus d’une population homogène, le polygone s’approche d’une courbe en cloche, symétrique : la **courbe de Gauss**. Alors :
- environ **68 %** des individus sont compris entre $\overline{x} - \sigma$ et $\overline{x} + \sigma$ ;
- environ **95 %** entre $\overline{x} - 2\sigma$ et $\overline{x} + 2\sigma$.

[[gauss]]

### Une ou plusieurs bosses
- Polygone **unimodal** (un seul sommet) : l’échantillon est probablement homogène.
- Polygone **bimodal** (deux sommets) : l’échantillon mélange deux groupes : deux variétés, deux espèces, mâles et femelles, ou deux classes d’âge.

[[bimodal]]

## 6. Hérédité ou milieu ?
La valeur d’un caractère dépend à la fois de l’**information génétique** et du **milieu**.

- **Variation due au milieu**, ou **somation** : elle **n’est pas héréditaire**. Deux boutures d’un même pied de manioc sont génétiquement identiques ; celle qui pousse sur un sol riche est plus grande, mais ses propres boutures, sur sol pauvre, resteront petites.
- **Variation héréditaire** : elle se transmet. Elle vient des **mutations** (modification brusque et rare de l’information génétique) et du **brassage** des caractères lors de la reproduction sexuée.

**L’expérience des lignées pures.** Au début du XXe siècle, le Danois Johannsen étudie la masse des graines de haricot, plante qui s’autoféconde.
1. Dans un lot du commerce, il choisit des graines lourdes et des graines légères et les sème : les descendants des graines lourdes sont en moyenne plus lourds. La sélection est **efficace** : le lot est un mélange de lignées.
2. Dans la descendance d’une **seule** graine autofécondée pendant plusieurs générations (**lignée pure**), il recommence : les graines lourdes et les graines légères donnent des descendants de **même moyenne**. La sélection est **inefficace** : les différences y étaient dues au milieu.

**Conclusion.** On ne sélectionne que ce qui est héréditaire. C’est la base de l’**amélioration des plantes** et des animaux.

## 7. Erreurs fréquentes
- Tracer un histogramme pour un caractère discontinu, ou des bâtons pour un caractère continu.
- Oublier de prendre la racine carrée : la variance n’est pas l’écart-type.
- Choisir les plus belles gousses : l’échantillon doit être pris au hasard.
- Conclure sur 10 individus : l’échantillon est trop petit.`,
  figures: {
    batons: { titre: 'Diagramme en bâtons et polygone de fréquences : nombre de graines par gousse.', vue: [7, 16.2, 0, 35], l: 420, h: 240, axes: { x: 'graines', y: 'gousses', px: 1, py: 5 }, objets: [...GRAINES.map(([x, n]) => ['seg', x, 0, x, n, { c: 'b', e: 6 }]), ['poly', GRAINES, { ouvert: true, c: 'r', t: 1 }]] },
    histo: { titre: 'Histogramme et polygone : longueur des gousses.', vue: [10, 30, 0, 40], l: 420, h: 240, axes: { x: 'longueur (cm)', y: 'gousses', px: 2, py: 10 }, objets: [...GOUSSES.map(([x, n]) => ['rect', x - 1, 0, 2, n, { f: 'v', c: 'v' }]), ['poly', [[11, 0], ...GOUSSES, [25, 0]], { ouvert: true, c: 'r', t: 1 }]] },
    gauss: { titre: T`Courbe de Gauss : environ 68 % des individus à moins d’un écart-type de la moyenne.`, vue: [-3.4, 3.4, -0.06, 0.46], l: 440, h: 230, courbes: [[(x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), { c: 'b' }]], objets: [['aire', (x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), -1, 1, { f: 'v' }], ['seg', -3.4, 0, 3.4, 0], ...[['m − 2σ', -2], ['m − σ', -1], ['m', 0], ['m + σ', 1], ['m + 2σ', 2]].flatMap(([t, x]) => [['seg', x, 0, x, Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), { t: 1, c: 'g' }], ['txt', x, -0.03, t, { s: 12 }]]), ['txt', 0, 0.17, '68 %', { s: 15, c: 'v' }]] },
    bimodal: { titre: 'Un polygone à deux sommets révèle un mélange de deux groupes.', vue: [0, 23, 0, 32], l: 420, h: 220, axes: { x: 'longueur (mm)', y: 'effectif', px: 4, py: 10 }, objets: [['poly', [[2, 0], [3, 5], [4, 14], [5, 24], [6, 17], [7, 8], [8, 4], [9, 6], [10, 13], [11, 21], [12, 28], [13, 18], [14, 8], [15, 2], [16, 0]], { ouvert: true, c: 'r', e: 2.4 }], ['txt', 5, 27, 'groupe 1', { s: 12, c: 'b' }], ['txt', 12.4, 30.6, 'groupe 2', { s: 12, c: 'v', a: 'start' }]] },
  },
  essentiel: [
    ['v', 'Variation', 'Discontinue : valeurs isolées, diagramme en bâtons. Continue : classes, histogramme.'],
    ['f', 'Moyenne', T`$\overline{x} = \dfrac{\sum n_i x_i}{N}$.`],
    ['f', 'Variance et écart-type', T`$V = \dfrac{\sum n_i x_i^2}{N} - \overline{x}^2$ ; $\sigma = \sqrt{V}$.`],
    ['p', 'Forme de la distribution', 'Unimodale : population sans doute homogène. Plurimodale : mélange de plusieurs groupes.'],
    ['p', 'Somation et mutation', 'La somation, due au milieu, ne se transmet pas. La mutation, modification de l’information génétique, peut se transmettre.'],
  ],
  exemples: [
    X('Calculer moyenne et écart-type d’une variation continue', T`Reprendre les longueurs des 100 gousses de niébé et calculer la moyenne, la variance et l’écart-type à l’aide des centres de classes.`,
      T`$\sum n_i x_i = 78 + 270 + 578 + 532 + 231 + 69 = 1758$, donc $\overline{x} = 17{,}58$ cm. ¶ $\sum n_i x_i^2 = 1014 + 4050 + 9826 + 10108 + 4851 + 1587 = 31436$. ¶ $V = 314{,}36 - 17{,}58^2 = 314{,}36 - 309{,}0564 \approx 5{,}30$. ¶ $\sigma = \sqrt{5{,}30} \approx 2{,}30$ cm.`,
      T`Moyenne 17,6 cm, écart-type 2,3 cm. La plupart des gousses mesurent entre 15,3 cm et 19,9 cm.`),
    X('Comparer deux variétés', T`Deux variétés de mil donnent des épis de même longueur moyenne, 42 cm. L’écart-type est de 2 cm pour la variété A et de 9 cm pour B. Laquelle un semencier préfère-t-il ?`,
      T`Même moyenne : les deux ont le même rendement attendu. ¶ A a un petit écart-type : ses épis sont presque tous entre 38 et 46 cm. ¶ B est très hétérogène, probablement un mélange de lignées.`,
      'Il préfère A pour une récolte régulière. B est plus intéressante pour sélectionner de nouvelles lignées.'),
    X('Milieu ou hérédité ?', T`On plante des boutures d’un même pied de manioc dans deux parcelles. Hauteur moyenne : 1,9 m sur sol fumé, 1,1 m sur sol pauvre. On reprend des boutures dans les deux parcelles et on les plante sur le même sol fumé : 1,9 m et 1,9 m. Interpréter.`,
      T`Les boutures d’un même pied ont la même information génétique. ¶ La différence de la première année vient donc du sol. ¶ Elle disparaît quand le milieu devient identique.`,
      'C’est une somation : elle n’est pas héréditaire.'),
  ],
  exercices: [
    C(1, 'Le nombre de pétales d’une fleur est un caractère :', T`qualitatif ¶ quantitatif à variation continue ¶ quantitatif à variation discontinue ¶ impossible à étudier`, 2, 'On compte des nombres entiers.'),
    C(1, 'Pour représenter la masse de 200 œufs, on trace :', T`un diagramme en bâtons ¶ un histogramme ¶ un diagramme circulaire ¶ une pyramide`, 1, 'La masse varie de façon continue : on fait des classes.'),
    N(1, 'Une série a une variance de 6,25. Calculer son écart-type.', 2.5, T`$\sigma = \sqrt{6{,}25} = 2{,}5$.`, { calc: () => Math.sqrt(6.25) }),
    N(1, 'Cinq tilapias mesurent 14, 16, 17, 18 et 20 cm. Calculer la longueur moyenne, en centimètres.', 17, T`$\dfrac{14 + 16 + 17 + 18 + 20}{5} = \dfrac{85}{5} = 17$ cm.`, { unite: 'cm', calc: () => 85 / 5 }),
    N(2, 'Calculer la variance de la série précédente : 14, 16, 17, 18 et 20 cm.', 4, T`Écarts à la moyenne : −3, −1, 0, 1, 3. ¶ $V = \dfrac{9 + 1 + 0 + 1 + 9}{5} = \dfrac{20}{5} = 4$.`, { calc: () => stat([[14, 1], [16, 1], [17, 1], [18, 1], [20, 1]]).v }),
    L(2, T`On compte les rayons de la nageoire dorsale de 50 poissons.

| Rayons | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|
| Poissons | 3 | 11 | 21 | 12 | 3 |

1. De quel type de variation s’agit-il ? Tracer le diagramme qui convient.
2. Donner le mode et calculer la moyenne.
3. Calculer la variance et l’écart-type.
4. La population semble-t-elle homogène ?`,
      T`Variation **discontinue** : diagramme en bâtons. ¶ Mode : **16**. $\overline{x} = \dfrac{42 + 165 + 336 + 204 + 54}{50} = \dfrac{801}{50} =$ **16,02**. ¶ $\sum n_i x_i^2 = 588 + 2475 + 5376 + 3468 + 972 = 12879$ ; $V = \dfrac{12879}{50} - 16{,}02^2 = 257{,}58 - 256{,}6404 \approx$ **0,94** ; $\sigma \approx$ **0,97**. ¶ Un seul sommet, distribution symétrique et resserrée : **oui**.`),
    L(2, T`On mesure la longueur de coquilles ramassées sur une plage.

| Longueur (mm) | [10 ; 14[ | [14 ; 18[ | [18 ; 22[ | [22 ; 26[ | [26 ; 30[ | [30 ; 34[ | [34 ; 38[ |
|---|---|---|---|---|---|---|---|
| Effectif | 8 | 31 | 14 | 6 | 19 | 36 | 10 |

1. Tracer l’histogramme et le polygone de fréquences.
2. Combien y a-t-il de modes ? Lesquels ?
3. Proposer deux hypothèses et une façon de les tester.`,
      T`On place sept rectangles accolés ; le polygone joint les milieux 12, 16, 20, 24, 28, 32, 36. ¶ **Deux** modes : les classes **[14 ; 18[** et **[30 ; 34[**. ¶ Hypothèses : deux **espèces** voisines, ou deux **classes d’âge** d’une même espèce. On examine la forme et la couleur des coquilles, les stries de croissance ; on refait la mesure à une autre date : un groupe d’âge aura grandi.`),
    N(2, T`Dans une population dont la taille suit une courbe de Gauss, la moyenne est 168 cm et l’écart-type 7 cm. Au-dessous de quelle taille, en centimètres, trouve-t-on environ 2,5 % des individus ?`, 154, T`95 % des individus sont entre $168 - 14$ et $168 + 14$. ¶ Il reste 5 %, soit 2,5 % de chaque côté. ¶ $168 - 2 \times 7 = 154$ cm.`, { unite: 'cm', calc: () => 168 - 14 }),
    L(2, T`Classer ces variations en « héréditaire », « due au milieu » ou « les deux » : le bronzage, le groupe sanguin, la masse d’un zébu, une cicatrice, la couleur des grains d’une variété de maïs, la taille d’un plant de mil. Justifier un cas « les deux ».`,
      T`Héréditaires : **groupe sanguin**, **couleur des grains**. ¶ Dues au milieu : **bronzage**, **cicatrice** (la capacité à bronzer, elle, est héréditaire). ¶ Les deux : **masse d’un zébu**, **taille du mil**. Une race a un potentiel de croissance héréditaire, mais il ne s’exprime que si l’animal est bien nourri.`),
    N(2, 'Un éleveur obtient les masses de 4 lots de poussins : 20 poussins de 38 g, 50 de 40 g, 20 de 42 g et 10 de 46 g. Calculer la masse moyenne, en grammes.', 40.6, T`$\dfrac{760 + 2000 + 840 + 460}{100} = \dfrac{4060}{100} = 40{,}6$ g.`, { unite: 'g', calc: () => stat([[38, 20], [40, 50], [42, 20], [46, 10]]).m, tol: 1e-9 }),
    L(3, T`**La sélection est-elle efficace ?** Un agronome sème des graines de niébé et pèse les graines récoltées (masse moyenne, en centigrammes).

| Origine | Graines semées | Masse semée | Masse moyenne récoltée |
|---|---|---|---|
| Lot du marché | légères | 12 | 15 |
| Lot du marché | lourdes | 26 | 22 |
| Lignée pure P | légères | 14 | 18,1 |
| Lignée pure P | lourdes | 23 | 17,9 |

1. Que montre l’expérience sur le lot du marché ?
2. Que montre-t-elle sur la lignée pure ? D’où viennent alors les différences entre graines de cette lignée ?
3. Pourquoi, dans le lot du marché, les graines issues de semences de 26 cg n’ont-elles pas une masse moyenne de 26 cg ?
4. Conseiller un paysan qui veut améliorer sa récolte par la sélection.`,
      T`La descendance des graines lourdes est plus lourde (22 contre 15) : la sélection est **efficace**, le lot est un **mélange** de lignées. ¶ Les deux descendances ont la **même moyenne** (18) : la sélection est **inefficace**. Les différences viennent du **milieu** (position dans la gousse, eau, lumière). ¶ La masse des semences choisies était due en partie au milieu favorable ; cette part **ne se transmet pas**. ¶ Choisir ses semences sur les **meilleurs pieds** d’une population variée, pendant plusieurs années, dans des conditions comparables ; dans une variété déjà pure, améliorer plutôt le **sol et l’eau**.`),
    L(3, T`**Étude biométrique complète.** On mesure la longueur des feuilles de deux palétuviers, 40 feuilles chacun.

| Longueur (cm) | [6 ; 8[ | [8 ; 10[ | [10 ; 12[ | [12 ; 14[ |
|---|---|---|---|---|
| Arbre 1 (au bord du chenal) | 2 | 8 | 20 | 10 |
| Arbre 2 (près du tanne) | 14 | 18 | 6 | 2 |

1. Calculer la longueur moyenne pour chaque arbre.
2. Calculer l’écart-type pour chaque arbre.
3. Comparer les deux distributions.
4. Proposer une hypothèse sur l’effet de la salinité, puis une expérience pour décider entre une cause génétique et une cause due au milieu.`,
      T`Arbre 1 : $\dfrac{2 \times 7 + 8 \times 9 + 20 \times 11 + 10 \times 13}{40} = \dfrac{436}{40} =$ **10,9 cm**. Arbre 2 : $\dfrac{98 + 162 + 66 + 26}{40} = \dfrac{352}{40} =$ **8,8 cm**. ¶ Arbre 1 : $V = \dfrac{98 + 648 + 2420 + 1690}{40} - 10{,}9^2 = 121{,}4 - 118{,}81 = 2{,}59$, $\sigma \approx$ **1,6 cm**. Arbre 2 : $V = \dfrac{686 + 1458 + 726 + 338}{40} - 8{,}8^2 = 80{,}2 - 77{,}44 = 2{,}76$, $\sigma \approx$ **1,7 cm**. ¶ Même dispersion, mais les feuilles de l’arbre 2 sont en moyenne **2,1 cm plus courtes**. ¶ La forte **salinité** freinerait la croissance. On prélève des propagules des deux arbres et on les cultive dans les mêmes conditions de salinité : si les feuilles deviennent semblables, la cause est le **milieu** ; sinon, elle est en partie **génétique**.`),
  ],
  questions: [
    V('Pourquoi faut-il un grand échantillon ?', 'Sur peu d’individus, le hasard peut donner une moyenne trompeuse. Plus l’échantillon est grand, plus il ressemble à la population.'),
    V('Que signifie un écart-type nul ?', 'Toutes les mesures sont égales : il n’y a aucune variation.'),
    V('Pourquoi des jumeaux vrais ne sont-ils pas parfaitement identiques ?', 'Ils ont la même information génétique, mais leur alimentation, leurs maladies et leurs activités diffèrent.'),
    V('Pourquoi la variabilité est-elle utile à une espèce ?', 'Si le milieu change, certains individus peuvent être mieux adaptés et assurer la survie de l’espèce.'),
  ],
  quiz: [
    Q('Le mode d’une série est :', T`la moyenne ¶ la valeur la plus fréquente ¶ la plus grande valeur ¶ l’écart-type`, 1, 'C’est le sommet du diagramme.'),
    Q('L’écart-type mesure :', T`la position ¶ la dispersion autour de la moyenne ¶ l’effectif total ¶ le nombre de classes`, 1, 'Il est petit quand la population est homogène.'),
    Q('Une somation est :', T`héréditaire ¶ due au milieu et non transmise ¶ une mutation ¶ une espèce nouvelle`, 1, 'L’information génétique n’a pas changé.'),
    Q('Un polygone à deux sommets indique souvent :', T`une erreur de calcul ¶ un mélange de deux groupes ¶ une lignée pure ¶ un échantillon homogène`, 1, 'Chaque groupe a son propre mode.'),
    Q('Dans une courbe de Gauss, la part des individus à moins de deux écarts-types de la moyenne est d’environ :', T`50 % ¶ 68 % ¶ 95 % ¶ 100 %`, 2, 'Il reste environ 5 % aux extrémités.'),
  ],
  controles: [
    ['graines, moyenne', () => [stat(GRAINES).m, 10.98, 1e-9]],
    ['graines, variance', () => [stat(GRAINES).v, 1.94, 0.005]],
    ['graines, écart-type', () => [stat(GRAINES).s, 1.39, 0.005]],
    ['gousses, moyenne', () => [stat(GOUSSES).m, 17.58, 1e-9]],
    ['gousses, écart-type', () => [stat(GOUSSES).s, 2.3, 0.005]],
    ['rayons', () => [stat([[14, 3], [15, 11], [16, 21], [17, 12], [18, 3]]).s, 0.97, 0.005]],
    ['arbre 1', () => [stat([[7, 2], [9, 8], [11, 20], [13, 10]]).s, 1.6, 0.05]],
    ['arbre 2', () => [stat([[7, 14], [9, 18], [11, 6], [13, 2]]).s, 1.7, 0.05]],
  ],
});
