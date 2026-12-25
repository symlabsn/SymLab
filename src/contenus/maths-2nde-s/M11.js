// Mathématiques Seconde S, M11 : statistique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const moyenne = (x, n) => x.reduce((s, v, i) => s + v * n[i], 0) / n.reduce((a, b) => a + b);
const variance = (x, n) => moyenne(x.map((v) => v * v), n) - moyenne(x, n) ** 2;

export default chapitre('maths-2nde-s:M11', {
  source: source('chapitre M11'),
  objectifs: T`
Reconnaître une population, un caractère et sa nature.
Dresser un tableau d’effectifs, de fréquences et d’effectifs cumulés.
Construire et lire un diagramme en bâtons, un histogramme et un polygone des effectifs cumulés.
Calculer et interpréter le mode, la moyenne, la médiane et les quartiles.
Calculer et interpréter l’étendue, la variance et l’écart-type.
Comparer deux séries statistiques.`,
  prerequis: T`
Effectifs, fréquences, moyenne et médiane (collège).
Proportionnalité et pourcentages.
Racine carrée et utilisation de la calculatrice.`,
  cours: T`
## 1. Vocabulaire
- **Population** : l’ensemble étudié ; chaque élément est un **individu**. Un **échantillon** est une partie de la population.
- **Caractère** : ce que l’on observe. Il est **qualitatif** (couleur, langue parlée) ou **quantitatif** (mesuré par un nombre).
- Un caractère quantitatif est **discret** s’il prend des valeurs isolées (nombre d’enfants) et **continu** s’il peut prendre toutes les valeurs d’un intervalle (taille, masse). On regroupe alors les valeurs en **classes** $[a\,;\,b[$, d’amplitude $b - a$ et de **centre** $\frac{a + b}{2}$.

## 2. Effectifs, fréquences et cumuls
Pour une série de valeurs $x_1, x_2, \ldots, x_p$ d’effectifs $n_1, n_2, \ldots, n_p$ :

- **Effectif total** : $N = n_1 + n_2 + \cdots + n_p$, noté $N = \displaystyle\sum_{i=1}^{p} n_i$.
- **Fréquence** de $x_i$ : $f_i = \dfrac{n_i}{N}$, souvent en pourcentage. La somme des fréquences vaut 1.
- **Effectif cumulé croissant** (ECC) : nombre d’individus dont la valeur est inférieure ou égale à $x_i$ (ou à la borne supérieure de la classe).

Le symbole $\sum$ se lit « somme ». Par exemple, $\displaystyle\sum_{i=1}^{4} i^2 = 1 + 4 + 9 + 16 = 30$.

**Exemple suivi.** On a relevé la durée $x$ (en minutes) du trajet de 40 élèves d’un lycée de Pikine.

| Durée | $[0\,;\,10[$ | $[10\,;\,20[$ | $[20\,;\,30[$ | $[30\,;\,40[$ | $[40\,;\,60[$ |
|---|---|---|---|---|---|
| Effectif | 6 | 12 | 10 | 8 | 4 |
| Centre | 5 | 15 | 25 | 35 | 50 |
| Fréquence | 15 % | 30 % | 25 % | 20 % | 10 % |
| ECC | 6 | 18 | 28 | 36 | 40 |

## 3. Représentations graphiques
- **Diagramme en bâtons** : caractère discret ; la hauteur du bâton est l’effectif.
- **Diagramme circulaire** : caractère qualitatif ; l’angle du secteur est $360^\circ \times f_i$.
- **Histogramme** : caractère continu ; c’est l’**aire** du rectangle qui est proportionnelle à l’effectif. Si une classe a une amplitude double, on divise sa hauteur par 2.
- **Polygone des effectifs cumulés croissants** : on place les ECC aux **bornes supérieures** des classes et on joint par des segments.

[[histogramme]]

## 4. Paramètres de position
**Mode** : valeur du plus grand effectif ; pour des classes, la **classe modale** est celle qui a le rectangle le plus haut.

**Moyenne** : $\ \bar x = \dfrac{1}{N}\displaystyle\sum_{i=1}^{p} n_ix_i$. Pour des classes, $x_i$ est le centre.

Dans l’exemple : $\bar x = \dfrac{6 \times 5 + 12 \times 15 + 10 \times 25 + 8 \times 35 + 4 \times 50}{40} = \dfrac{940}{40} = 23{,}5$ min.

**Médiane** $Me$ : valeur qui partage la série **ordonnée** en deux groupes de même effectif.
- $N$ impair : c’est la valeur de rang $\frac{N + 1}{2}$ ; $N$ pair : la moyenne des valeurs de rangs $\frac N2$ et $\frac N2 + 1$.
- Pour des classes : on lit l’abscisse du point d’ordonnée $\frac N2$ sur le polygone des ECC, ou on la calcule par **interpolation linéaire** (proportionnalité dans la classe).

Dans l’exemple, $\frac N2 = 20$ est atteint dans la classe $[20\,;\,30[$ : $Me = 20 + 10 \times \dfrac{20 - 18}{28 - 18} = 22$ min.

**Quartiles** : $Q_1$ et $Q_3$ correspondent à 25 % et 75 % de l’effectif. L’**écart interquartile** $Q_3 - Q_1$ mesure l’étalement de la moitié centrale. Dans l’exemple, $Q_1 = 10 + 10 \times \dfrac{10 - 6}{12} \approx 13{,}3$ et $Q_3 = 30 + 10 \times \dfrac{30 - 28}{8} = 32{,}5$.

[[cumules]]

## 5. Paramètres de dispersion
Deux séries peuvent avoir la même moyenne et être très différentes.

**Étendue** : plus grande valeur moins plus petite.

**Variance** : moyenne des carrés des écarts à la moyenne.

$$V = \frac1N\sum_{i=1}^{p} n_i(x_i - \bar x)^2 = \frac1N\sum_{i=1}^{p} n_ix_i^2 - \bar x^{\,2}$$

**Écart-type** : $\sigma = \sqrt V$. Il s’exprime dans la **même unité** que les valeurs. Plus il est petit, plus les valeurs sont regroupées autour de la moyenne.

Dans l’exemple : $\dfrac{6 \times 25 + 12 \times 225 + 10 \times 625 + 8 \times 1225 + 4 \times 2500}{40} = \dfrac{28900}{40} = 722{,}5$, donc $V = 722{,}5 - 23{,}5^2 = 170{,}25$ et $\sigma \approx 13{,}0$ min.

**Interprétation.** Pour beaucoup de séries, une grande majorité des valeurs (souvent plus de 90 %) sont dans l’intervalle $[\bar x - 2\sigma\,;\,\bar x + 2\sigma]$. Une valeur située en dehors est inhabituelle et mérite une vérification.

## 6. Moyenne ou médiane ?
La **moyenne** utilise toutes les valeurs, mais elle est sensible aux valeurs extrêmes. La **médiane** résiste aux valeurs extrêmes. Pour des revenus, quelques salaires très élevés font monter la moyenne sans changer la médiane : la médiane décrit mieux la situation courante.

**Transformation des données.** Si l’on ajoute $b$ à toutes les valeurs, la moyenne augmente de $b$ et l’écart-type ne change pas. Si l’on multiplie toutes les valeurs par $a$, la moyenne est multipliée par $a$ et l’écart-type par $\lvert a\rvert$.

## 7. Erreurs fréquentes
- Calculer la moyenne des valeurs sans tenir compte des effectifs.
- Chercher la médiane dans une série **non ordonnée**.
- Construire un histogramme avec des hauteurs égales aux effectifs quand les classes n’ont pas la même amplitude.
- Oublier la racine carrée : la variance s’exprime en unités au carré (min², cm²…).`,
  figures: {
    histogramme: { titre: T`Histogramme des durées de trajet. La classe $[40\,;\,60[$ est deux fois plus large : sa hauteur est divisée par 2.`, vue: [-4, 82, -1.2, 14], l: 430, h: 270, axes: { x: 'durée (min)', y: 'effectif pour 10 min', px: 10, py: 2 }, objets: [[0, 10, 6], [10, 10, 12], [20, 10, 10], [30, 10, 8], [40, 20, 2]].map(([x, w, h]) => ['rect', x, 0, w, h, { f: 'b', c: 'b' }]) },
    cumules: { titre: T`Polygone des effectifs cumulés croissants : on lit $Q_1$, $Me$ et $Q_3$.`, vue: [-4, 66, -4, 44], l: 430, h: 290, axes: { x: 'durée (min)', y: 'ECC', px: 10, py: 10 }, objets: [['poly', [[0, 0], [10, 6], [20, 18], [30, 28], [40, 36], [60, 40]], { ouvert: true, c: 'b', e: 2.4 }], ...[[40 / 3, 10, 'Q_1', 'v'], [22, 20, 'Me', 'r'], [32.5, 30, 'Q_3', 'v']].flatMap(([x, y, n, c]) => [['seg', 0, y, x, y, { t: 1, c }], ['seg', x, y, x, 0, { t: 1, c }], ['pt', x, y, n, 'no', { c }]])] },
  },
  essentiel: [
    ['f', 'Moyenne', T`$\bar x = \dfrac1N\sum n_ix_i$ (centres des classes si les données sont regroupées).`],
    ['d', 'Médiane et quartiles', T`Ils partagent la série ordonnée en 50 %, 25 % et 75 % ; on les lit sur le polygone des ECC.`],
    ['f', 'Variance', T`$V = \dfrac1N\sum n_ix_i^2 - \bar x^{\,2}$ ; elle est toujours positive ou nulle.`],
    ['f', 'Écart-type', T`$\sigma = \sqrt V$, dans la même unité que les données.`],
    ['r', 'Histogramme', T`Aires proportionnelles aux effectifs : hauteur $=$ effectif $\div$ amplitude (au coefficient d’échelle près).`],
    ['p', 'Interprétation', T`Petit écart-type : valeurs regroupées. Grand écart-type : valeurs dispersées.`],
  ],
  exemples: [
    X('Calculer une moyenne et un écart-type', T`Les notes de 20 élèves à un devoir sont : 8 (3 élèves), 10 (5), 12 (7), 14 (4), 16 (1). Calculer la moyenne et l’écart-type au centième.`,
      T`$\sum n_ix_i = 24 + 50 + 84 + 56 + 16 = 230$, donc $\bar x = \dfrac{230}{20} = 11{,}5$. ¶ $\sum n_ix_i^2 = 3 \times 64 + 5 \times 100 + 7 \times 144 + 4 \times 196 + 256 = 2740$. ¶ $V = \dfrac{2740}{20} - 11{,}5^2 = 137 - 132{,}25 = 4{,}75$. ¶ $\sigma = \sqrt{4{,}75} \approx 2{,}18$.`,
      T`Moyenne 11,5 et écart-type environ 2,18 points.`),
    X('Déterminer une médiane par interpolation', T`Dans une exploitation, on a pesé 80 mangues : $[200\,;\,250[$ : 14 ; $[250\,;\,300[$ : 22 ; $[300\,;\,350[$ : 30 ; $[350\,;\,400[$ : 14 (masses en g). Calculer la médiane au gramme près.`,
      T`ECC : 14, 36, 66, 80. $\frac N2 = 40$ est dans la classe $[300\,;\,350[$. ¶ Dans cette classe, 30 mangues sont réparties sur 50 g. Il en faut $40 - 36 = 4$. ¶ $Me = 300 + 50 \times \dfrac{4}{30} \approx 306{,}7$.`,
      T`La médiane est d’environ 307 g : la moitié des mangues pèsent moins de 307 g.`),
    X('Comparer deux séries', T`Deux machines remplissent des sachets de bissap de 100 g. Machine A : moyenne 100,2 g, écart-type 1,5 g. Machine B : moyenne 100,1 g, écart-type 4 g. Quelle machine choisir ?`,
      T`Les moyennes sont presque égales : elles ne permettent pas de choisir. ¶ Pour A, la plupart des masses sont dans $[100{,}2 - 3\,;\,100{,}2 + 3] = [97{,}2\,;\,103{,}2]$. ¶ Pour B, dans $[100{,}1 - 8\,;\,100{,}1 + 8] = [92{,}1\,;\,108{,}1]$.`,
      T`La machine A est plus régulière : c’est elle qu’il faut choisir.`),
  ],
  exercices: [
    C(1, T`Le nombre de frères et sœurs d’un élève est un caractère :`, T`qualitatif ¶ quantitatif discret ¶ quantitatif continu ¶ ce n’est pas un caractère`, 1, 'Il se compte et prend des valeurs isolées : 0, 1, 2, 3…'),
    N(1, T`Série : 12, 7, 15, 9, 11, 8, 14. Quelle est la médiane ?`, 11, T`On ordonne : 7, 8, 9, 11, 12, 14, 15. ¶ Il y a 7 valeurs : la médiane est la quatrième, 11.`, { calc: () => [12, 7, 15, 9, 11, 8, 14].sort((a, b) => a - b)[3] }),
    N(1, T`Dans une classe de 48 élèves, 18 viennent à pied. Quel angle, en degrés, représente ce groupe dans un diagramme circulaire ?`, 135, T`$360 \times \dfrac{18}{48} = 135$.`, { unite: '°', calc: () => (360 * 18) / 48 }),
    N(1, T`Une série de 25 valeurs a pour moyenne 12 et la somme des carrés des valeurs est 3 825. Calculer sa variance.`, 9, T`$V = \dfrac{3825}{25} - 12^2 = 153 - 144 = 9$ (donc $\sigma = 3$).`, { calc: () => 3825 / 25 - 144 }),
    N(2, T`La moyenne de 30 élèves est 11. On ajoute la note d’un élève absent : 17. Calculer la nouvelle moyenne, au centième.`, 11.19, T`Somme des notes : $30 \times 11 = 330$. ¶ Nouvelle moyenne : $\dfrac{330 + 17}{31} = \dfrac{347}{31} \approx 11{,}19$.`, { tol: 0.005, calc: () => 347 / 31 }),
    C(2, T`On ajoute 2 points à toutes les notes d’une classe. L’écart-type :`, T`augmente de 2 ¶ est multiplié par 2 ¶ ne change pas ¶ augmente de 4`, 2, T`La moyenne augmente aussi de 2 : les écarts à la moyenne restent les mêmes.`),
    L(2, T`Le nombre d’enfants de 50 familles d’un quartier de Saint-Louis est :

| Enfants | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Familles | 4 | 9 | 13 | 12 | 8 | 4 |

1. Calculer le mode, la médiane et la moyenne.
2. Calculer la variance et l’écart-type au centième.
3. Quel est le pourcentage de familles dont le nombre d’enfants est dans $[\bar x - \sigma\,;\,\bar x + \sigma]$ ?`,
      T`**Mode : 3.** ECC : 4, 13, 26, 38, 46, 50. Les valeurs de rangs 25 et 26 sont 3 : **médiane 3**. $\sum n_ix_i = 4 + 18 + 39 + 48 + 40 + 24 = 173$ : **moyenne $3{,}46$**. ¶ $\sum n_ix_i^2 = 4 + 36 + 117 + 192 + 200 + 144 = 693$. $V = 13{,}86 - 3{,}46^2 = 13{,}86 - 11{,}9716 = 1{,}8884$ et **$\sigma \approx 1{,}37$**. ¶ L’intervalle est environ $[2{,}09\,;\,4{,}83]$ : il contient les valeurs 3 et 4, soit $13 + 12 = 25$ familles. **50 %**.`),
    N(2, T`Un histogramme représente les classes $[0\,;\,5[$ (effectif 10) et $[5\,;\,20[$ (effectif 15). Le premier rectangle a une hauteur de 6 cm. Quelle doit être la hauteur du second, en cm ?`, 3, T`Effectif par unité d’amplitude : $\frac{10}{5} = 2$ pour la première, $\frac{15}{15} = 1$ pour la seconde. ¶ La hauteur est deux fois plus petite : 3 cm.`, { unite: 'cm', calc: () => (6 * (15 / 15)) / (10 / 5) }),
    L(2, T`Démontrer que $\dfrac1N\sum n_i(x_i - \bar x)^2 = \dfrac1N\sum n_ix_i^2 - \bar x^{\,2}$.`,
      T`On développe : $n_i(x_i - \bar x)^2 = n_ix_i^2 - 2\bar x\,n_ix_i + n_i\bar x^{\,2}$. ¶ On additionne et on divise par $N$ : $\dfrac1N\sum n_ix_i^2 - 2\bar x \times \dfrac1N\sum n_ix_i + \bar x^{\,2} \times \dfrac1N\sum n_i$. ¶ Or $\dfrac1N\sum n_ix_i = \bar x$ et $\dfrac1N\sum n_i = 1$. ¶ On obtient $\dfrac1N\sum n_ix_i^2 - 2\bar x^{\,2} + \bar x^{\,2}$, soit **$\dfrac1N\sum n_ix_i^2 - \bar x^{\,2}$**.`),
    L(3, T`Une classe de 24 garçons a une moyenne de 10,5 et un écart-type de 2 à un devoir. Les 16 filles de la même classe ont une moyenne de 12,5 et un écart-type de 1,5.

1. Calculer la moyenne de la classe entière.
2. Calculer la moyenne des carrés des notes de chaque groupe.
3. En déduire l’écart-type de la classe entière, au centième.`,
      T`$\bar x = \dfrac{24 \times 10{,}5 + 16 \times 12{,}5}{40} = \dfrac{452}{40} =$ **11,3**. ¶ $V = \text{moyenne des carrés} - \bar x^{\,2}$. Garçons : $4 + 110{,}25 = 114{,}25$ ; filles : $2{,}25 + 156{,}25 = 158{,}5$. ¶ Classe : $\dfrac{24 \times 114{,}25 + 16 \times 158{,}5}{40} = \dfrac{5278}{40} = 131{,}95$. ¶ $V = 131{,}95 - 11{,}3^2 = 131{,}95 - 127{,}69 = 4{,}26$ et **$\sigma \approx 2{,}06$**.`),
    L(3, T`On a mesuré la pluie annuelle (en mm) dans une station pendant 30 ans :

| Pluie | $[200\,;\,300[$ | $[300\,;\,400[$ | $[400\,;\,500[$ | $[500\,;\,600[$ | $[600\,;\,800[$ |
|---|---|---|---|---|---|
| Années | 3 | 7 | 10 | 6 | 4 |

1. Calculer la moyenne et l’écart-type, à l’unité.
2. Calculer la médiane et les quartiles par interpolation.
3. Une année est dite sèche si la pluie est inférieure à $\bar x - \sigma$. Estimer le nombre d’années sèches.`,
      T`Centres : 250, 350, 450, 550, 700. $\sum n_ix_i = 750 + 2450 + 4500 + 3300 + 2800 = 13800$, donc **$\bar x = 460$ mm**. ¶ $\sum n_ix_i^2 = 187500 + 857500 + 2025000 + 1815000 + 1960000 = 6845000$. $V = \dfrac{6845000}{30} - 460^2 \approx 16567$ et **$\sigma \approx 129$ mm**. ¶ ECC : 3, 10, 20, 26, 30. $Me$ (rang 15) : $400 + 100 \times \dfrac{5}{10} =$ **450 mm**. $Q_1$ (rang 7,5) : $300 + 100 \times \dfrac{4{,}5}{7} \approx$ **364 mm**. $Q_3$ (rang 22,5) : $500 + 100 \times \dfrac{2{,}5}{6} \approx$ **542 mm**. ¶ $460 - 129 = 331$ mm. ECC estimé : $3 + 7 \times \dfrac{31}{100} \approx 5{,}2$ : **environ 5 années sèches**.`),
    L(3, T`**Problème : choisir un fournisseur d’ampoules.** Un lycée teste deux marques d’ampoules, 50 de chaque. Durées de vie en centaines d’heures :

| Durée | $[8\,;\,10[$ | $[10\,;\,12[$ | $[12\,;\,14[$ | $[14\,;\,16[$ |
|---|---|---|---|---|
| Marque A | 4 | 21 | 21 | 4 |
| Marque B | 13 | 12 | 12 | 13 |

1. Calculer la moyenne de chaque marque.
2. Calculer les écarts-types au centième.
3. Le lycée veut remplacer toutes les ampoules en même temps, avant la panne. Quelle marque conseiller ?
4. Un vendeur affirme : « les deux marques se valent, elles ont la même moyenne ». Que lui répondre ?`,
      T`Les deux séries sont symétriques autour de 12. A : $\dfrac{36 + 231 + 273 + 60}{50} = \dfrac{600}{50} = 12$ ; B : $\dfrac{117 + 132 + 156 + 195}{50} = \dfrac{600}{50} = 12$. **Moyenne 1 200 h pour les deux.** ¶ Écarts au centre : 3, 1, 1, 3. $V_A = \dfrac{8 \times 9 + 42 \times 1}{50} = 2{,}28$ et **$\sigma_A \approx 1{,}51$** ; $V_B = \dfrac{26 \times 9 + 24 \times 1}{50} = 5{,}16$ et **$\sigma_B \approx 2{,}27$**. ¶ **La marque A** : ses durées de vie sont plus regroupées, on peut prévoir la date de remplacement. ¶ La moyenne ne suffit pas : pour B, 13 ampoules sur 50 (26 %) durent moins de 1 000 h, contre 4 sur 50 (8 %) pour A.`),
  ],
  questions: [
    V('Pourquoi la moyenne calculée avec les centres des classes n’est-elle qu’une valeur approchée ?', T`En regroupant les données, on perd les valeurs exactes. On fait comme si tous les individus d’une classe étaient au centre de cette classe.`),
    V('Une variance peut-elle être négative ? nulle ?', T`Jamais négative : c’est une moyenne de carrés. Elle est nulle seulement si toutes les valeurs sont égales.`),
    V('Pourquoi utiliser l’écart-type plutôt que l’étendue ?', T`L’étendue ne dépend que des deux valeurs extrêmes : une seule valeur inhabituelle la change beaucoup. L’écart-type tient compte de toutes les valeurs.`),
    V('Que dire si la moyenne est nettement supérieure à la médiane ?', T`Quelques valeurs très grandes tirent la moyenne vers le haut : la série est étalée vers les grandes valeurs.`),
  ],
  quiz: [
    Q('Dans un histogramme, l’effectif d’une classe est proportionnel à :', T`la hauteur du rectangle ¶ la largeur du rectangle ¶ l’aire du rectangle ¶ le périmètre du rectangle`, 2, 'C’est l’aire : la hauteur seule ne suffit pas si les classes ont des amplitudes différentes.'),
    Q('La médiane d’une série de 20 valeurs ordonnées est :', T`la 10e valeur ¶ la 11e valeur ¶ la moyenne des 10e et 11e valeurs ¶ la valeur la plus fréquente`, 2, 'L’effectif est pair : on prend la moyenne des deux valeurs centrales.'),
    Q(T`$\displaystyle\sum_{i=1}^{3} 2i$ est égal à :`, T`6 ¶ 12 ¶ 8 ¶ 14`, 1, T`$2 + 4 + 6 = 12$.`),
    Q('Si la variance est exprimée en cm², l’écart-type est exprimé en :', T`cm² ¶ cm ¶ mm² ¶ il n’a pas d’unité`, 1, 'On prend la racine carrée.'),
    Q('On multiplie toutes les valeurs d’une série par 3. Sa variance est multipliée par :', T`3 ¶ 6 ¶ 9 ¶ 1`, 2, T`L’écart-type est multiplié par 3, donc la variance par $3^2 = 9$.`),
    Q('Le premier quartile est la valeur telle que :', T`25 % des valeurs lui sont inférieures ou égales ¶ 75 % des valeurs lui sont inférieures ¶ 25 % des valeurs lui sont supérieures ¶ elle vaut le quart de la moyenne`, 0, 'Un quart de la série ordonnée est au-dessous.'),
  ],
  controles: [
    ['écart-type du cours', () => [Math.sqrt(variance([5, 15, 25, 35, 50], [6, 12, 10, 8, 4])), 13.0, 0.05]],
    ['Q1 du cours', () => [10 + 40 / 12, 13.3, 0.05]],
    ['écart-type des notes', () => [Math.sqrt(4.75), 2.18, 0.005]],
    ['familles', () => [variance([1, 2, 3, 4, 5, 6], [4, 9, 13, 12, 8, 4]), 1.8884, 1e-9]],
    ['écart-type des familles', () => [Math.sqrt(1.8884), 1.37, 0.005]],
    ['classe entière', () => [Math.sqrt(4.26), 2.06, 0.005]],
    ['pluie', () => [Math.sqrt(variance([250, 350, 450, 550, 700], [3, 7, 10, 6, 4])), 129, 0.5]],
    ['ampoules', () => [Math.sqrt(2.28), 1.51, 0.005]],
    ['ampoules B', () => [Math.sqrt(5.16), 2.27, 0.005]],
  ],
});
