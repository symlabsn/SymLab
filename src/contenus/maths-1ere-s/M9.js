// Mathématiques Première S, M9 : statistique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const NUAGE = [[10, 14], [12, 17], [15, 19], [18, 24], [20, 25], [24, 30], [26, 31], [30, 37]];

export default chapitre('maths-1ere-s:M9', {
  source: source('chapitre M9'),
  objectifs: T`
Construire un histogramme, même avec des classes d’amplitudes différentes.
Calculer la moyenne, la variance, l’écart type et la médiane d’une série regroupée en classes.
Exploiter un tableau à double entrée : effectifs marginaux et fréquences conditionnelles.
Représenter un nuage de points et placer le point moyen.
Ajuster un nuage par la méthode de Mayer et faire une estimation.`,
  prerequis: T`
Statistique à une variable (Seconde, chapitre M11).
Équation d’une droite passant par deux points (Seconde, chapitre M2).
Proportionnalité et pourcentages.`,
  cours: T`
## 1. Séries regroupées en classes
Quand un caractère est **continu** (taille, masse, durée) ou prend beaucoup de valeurs, on regroupe les données en **classes** $[a_i\,;\,a_{i+1}[$. Son **amplitude** est $a_{i+1} - a_i$ et son **centre** $c_i = \dfrac{a_i + a_{i+1}}{2}$.

**Histogramme.** Chaque classe est représentée par un rectangle dont l’**aire** est proportionnelle à l’effectif. Si les amplitudes sont différentes, on choisit une amplitude de référence et on calcule la **hauteur corrigée** :

$$h_i = \frac{\text{effectif}}{\text{amplitude}} \times \text{amplitude de référence}$$

**Exemple.** Durée du trajet vers l’école de 100 élèves :

| Durée (min) | [0 ; 10[ | [10 ; 20[ | [20 ; 40[ | [40 ; 80[ |
|---|---|---|---|---|
| Effectif | 20 | 35 | 30 | 15 |
| Amplitude | 10 | 10 | 20 | 40 |
| Hauteur corrigée (pour 10 min) | 20 | 35 | 15 | 3,75 |

[[histogramme]]

## 2. Paramètres d’une série
L’effectif total est $N$ ; $n_i$ et $f_i$ sont l’effectif et la fréquence de la valeur $x_i$ (ou du centre $c_i$).

**Moyenne** :

$$\bar x = \frac{1}{N}\sum n_i x_i = \sum f_i x_i$$

**Variance et écart type** : ils mesurent la **dispersion** autour de la moyenne.

$$V = \frac1N\sum n_i (x_i - \bar x)^2 = \frac1N\sum n_i x_i^2 - \bar x^2 \qquad \sigma = \sqrt V$$

L’écart type a la même unité que le caractère. Plus il est petit, plus la série est regroupée autour de sa moyenne.

**Médiane** : valeur qui partage la série ordonnée en deux moitiés. Pour des classes, on la lit sur le polygone des fréquences cumulées croissantes (ordonnée 0,5) ou on la calcule par **interpolation linéaire**.

**Exemple (suite).** Fréquences cumulées : 0,20 à 10 min ; 0,55 à 20 min. La médiane est entre 10 et 20 :

$$Me = 10 + 10 \times \frac{0{,}50 - 0{,}20}{0{,}55 - 0{,}20} \approx 18{,}6 \text{ min}$$

## 3. Séries à deux variables
On étudie deux caractères $X$ et $Y$ sur la même population. Les données peuvent être présentées :
- par une **liste de couples** $(x_i\,;\,y_i)$ ;
- par un **tableau à double entrée**, où $n_{ij}$ est l’effectif du couple $(x_i\,;\,y_j)$.

**Exemple.** 200 élèves selon le moyen de transport et le lieu d’habitation :

| | À pied | Bus | Autre | Total |
|---|---|---|---|---|
| Village | 48 | 22 | 10 | 80 |
| Ville | 42 | 60 | 18 | 120 |
| Total | 90 | 82 | 28 | 200 |

**Effectifs marginaux** : les totaux des lignes et des colonnes. **Fréquence marginale** de « à pied » : $\dfrac{90}{200} = 0{,}45$.

**Fréquence conditionnelle** : on se limite à une ligne ou à une colonne. Parmi les élèves du village, la fréquence de « à pied » est $\dfrac{48}{80} = 0{,}60$ ; parmi ceux qui viennent à pied, la fréquence des élèves du village est $\dfrac{48}{90} \approx 0{,}53$.

> Ces deux nombres répondent à deux questions différentes. Il faut toujours se demander : « parmi qui ? ».

## 4. Nuage de points et point moyen
Pour deux caractères numériques, on place les points $M_i(x_i\,;\,y_i)$ : c’est le **nuage**. Le **point moyen** est $G(\bar x\,;\,\bar y)$.

Si les points sont proches d’une droite, on parle de **corrélation linéaire** : positive si $y$ augmente avec $x$, négative dans le cas contraire. On peut alors remplacer le nuage par une **droite d’ajustement**.

## 5. Ajustement par la méthode de Mayer
1. Ranger les points par abscisses croissantes et former **deux groupes** de même effectif (à un près).
2. Calculer les points moyens $G_1$ et $G_2$ des deux groupes.
3. Tracer la droite $(G_1G_2)$ et calculer son équation $y = ax + b$. Elle passe par le point moyen $G$ de tout le nuage si les groupes ont le même effectif.

[[mayer]]

**Exemple.** Engrais répandu ($x$, en kg) et récolte de mil ($y$, en sacs) sur 8 parcelles :

| $x$ | 10 | 12 | 15 | 18 | 20 | 24 | 26 | 30 |
|---|---|---|---|---|---|---|---|---|
| $y$ | 14 | 17 | 19 | 24 | 25 | 30 | 31 | 37 |

$G_1(13{,}75\,;\,18{,}5)$ et $G_2(25\,;\,30{,}75)$. Pente : $a = \dfrac{30{,}75 - 18{,}5}{25 - 13{,}75} = \dfrac{12{,}25}{11{,}25} \approx 1{,}09$ ; $b \approx 18{,}5 - 1{,}09 \times 13{,}75 \approx 3{,}5$. Droite : $y = 1{,}09x + 3{,}5$.

**Estimer.** Pour 22 kg d’engrais : environ $1{,}09 \times 22 + 3{,}5 \approx 27{,}5$ sacs. Une estimation à l’intérieur du nuage (**interpolation**) est plus sûre qu’une estimation loin du nuage (**extrapolation**).

## 6. Erreurs fréquentes
- Prendre l’effectif comme hauteur d’un rectangle quand les classes sont inégales.
- Oublier de retirer $\bar x^2$ dans le calcul de la variance.
- Confondre fréquence marginale et fréquence conditionnelle.
- Conclure d’une corrélation à une **cause** : deux grandeurs peuvent varier ensemble à cause d’une troisième.`,
  figures: {
    histogramme: { titre: 'Durée du trajet de 100 élèves : l’aire de chaque rectangle est proportionnelle à l’effectif.', vue: [-6, 86, -6, 41], l: 460, h: 300, axes: { px: 10, py: 10, x: 'min', y: '' }, objets: [['rect', 0, 0, 10, 20, { f: 'b', c: 'b' }], ['rect', 10, 0, 10, 35, { f: 'b', c: 'b' }], ['rect', 20, 0, 20, 15, { f: 'b', c: 'b' }], ['rect', 40, 0, 40, 3.75, { f: 'b', c: 'b' }], ['txt', 5, 10, '20', { s: 12 }], ['txt', 15, 18, '35', { s: 12 }], ['txt', 30, 7.5, '30', { s: 12 }], ['txt', 60, 6.6, '15', { s: 12 }]] },
    mayer: { titre: T`Nuage des 8 parcelles, points moyens $G_1$ et $G_2$ des deux moitiés et droite de Mayer.`, vue: [-2, 34, -3, 42], l: 420, h: 340, axes: { px: 5, py: 10, x: 'kg', y: 'sacs' }, objets: [['dr', 13.75, 18.5, 25, 30.75, { c: 'r' }], ...NUAGE.map(([x, y]) => ['pt', x, y, '', 'n', { c: 'b' }]), ['pt', 13.75, 18.5, 'G_1', 'no', { c: 'r' }], ['pt', 25, 30.75, 'G_2', 'no', { c: 'r' }]] },
  },
  essentiel: [
    ['r', 'Histogramme', 'L’aire est proportionnelle à l’effectif : on corrige la hauteur si les amplitudes diffèrent.'],
    ['f', 'Variance', T`$V = \dfrac1N\sum n_i x_i^2 - \bar x^2$ et $\sigma = \sqrt V$`],
    ['d', 'Fréquence conditionnelle', 'Fréquence calculée dans une seule ligne ou une seule colonne du tableau.'],
    ['d', 'Point moyen', T`$G(\bar x\,;\,\bar y)$`],
    ['m', 'Méthode de Mayer', T`Deux groupes, deux points moyens $G_1$ et $G_2$, droite $(G_1G_2)$.`],
  ],
  exemples: [
    X('Moyenne et écart type avec des classes', T`Reprendre les durées de trajet du cours. Calculer la moyenne et l’écart type.`,
      T`Centres : 5, 15, 30, 60. ¶ $\bar x = \dfrac{20 \times 5 + 35 \times 15 + 30 \times 30 + 15 \times 60}{100} = \dfrac{2425}{100} = 24{,}25$. ¶ $\dfrac{20 \times 25 + 35 \times 225 + 30 \times 900 + 15 \times 3600}{100} = \dfrac{89375}{100} = 893{,}75$. ¶ $V = 893{,}75 - 24{,}25^2 \approx 305{,}7$.`,
      T`Moyenne : 24,25 min ; écart type : $\sqrt{305{,}7} \approx 17{,}5$ min. La moyenne dépasse la médiane (18,6 min) à cause des trajets très longs.`),
    X('Lire un tableau à double entrée', T`Avec le tableau des transports : a) quelle proportion d’élèves habite en ville ? b) parmi ceux de la ville, quelle proportion prend le bus ? c) le moyen de transport semble-t-il lié au lieu d’habitation ?`,
      T`a) $\dfrac{120}{200} = 0{,}60$. ¶ b) $\dfrac{60}{120} = 0{,}50$. ¶ c) Parmi ceux du village : bus $\dfrac{22}{80} = 0{,}275$.`,
      'Les fréquences conditionnelles du bus sont très différentes (50 % en ville, 27,5 % au village) : les deux caractères semblent liés.'),
    X('Ajuster par la méthode de Mayer', T`Une plante mesure 12, 15, 19, 22, 26 et 28 cm aux semaines 1, 2, 3, 4, 5 et 6. Déterminer la droite de Mayer et estimer la taille à la semaine 7.`,
      T`Trois premières semaines : $G_1\left(2\,;\,\dfrac{46}{3}\right)$, car $12 + 15 + 19 = 46$. ¶ Trois dernières : $G_2\left(5\,;\,\dfrac{76}{3}\right)$, car $22 + 26 + 28 = 76$. ¶ $a = \dfrac{1}{3} \times \dfrac{76 - 46}{3} = \dfrac{10}{3}$ ; $b = \dfrac{46}{3} - \dfrac{20}{3} = \dfrac{26}{3}$. ¶ Semaine 7 : $\dfrac{70}{3} + \dfrac{26}{3} = 32$.`,
      T`$y = \dfrac{10}{3}x + \dfrac{26}{3}$ : environ 32 cm à la semaine 7, si la croissance continue au même rythme.`),
  ],
  exercices: [
    N(1, T`Une classe $[20\,;\,50[$ a un effectif de 60. L’amplitude de référence est 10. Quelle est la hauteur corrigée du rectangle ?`, 20, T`$\dfrac{60}{30} \times 10 = 20$.`, { calc: () => (60 / 30) * 10 }),
    N(1, T`Pour une série, $\bar x = 12$ et la moyenne des carrés vaut 160. Calculer la variance.`, 16, T`$V = 160 - 12^2 = 16$, donc $\sigma = 4$.`, { calc: () => 160 - 144 }),
    C(1, T`Dans le tableau du cours, la fréquence des élèves de la ville parmi ceux qui prennent le bus est :`, T`$\dfrac{60}{200}$ ¶ $\dfrac{60}{120}$ ¶ $\dfrac{60}{82}$ ¶ $\dfrac{82}{200}$`, 2, 'On se limite à la colonne « Bus », de total 82.'),
    N(1, T`Les points d’un nuage ont pour coordonnées $(2\,;\,5)$, $(4\,;\,9)$, $(6\,;\,10)$ et $(8\,;\,16)$. Quelle est l’ordonnée du point moyen ?`, 10, T`$\dfrac{5 + 9 + 10 + 16}{4} = \dfrac{40}{4} = 10$.`, { calc: () => (5 + 9 + 10 + 16) / 4 }),
    L(2, T`Voici les masses (en kg) de 80 moutons d’un marché :

| Masse | [20 ; 30[ | [30 ; 40[ | [40 ; 50[ | [50 ; 70[ |
|---|---|---|---|---|
| Effectif | 12 | 28 | 24 | 16 |

1. Calculer les hauteurs corrigées pour un histogramme d’amplitude de référence 10 kg.
2. Calculer la masse moyenne.
3. Calculer la médiane par interpolation.`,
      T`12 ; 28 ; 24 ; et $\dfrac{16}{20} \times 10 = 8$. ¶ Centres 25, 35, 45, 60 : $\dfrac{300 + 980 + 1080 + 960}{80} = \dfrac{3320}{80} = 41{,}5$ kg. ¶ La moitié de l’effectif, 40, est atteinte exactement à la fin de la deuxième classe ($12 + 28 = 40$) : la médiane est **40 kg**.`),
    N(2, T`Un nuage a pour points moyens partiels $G_1(4\,;\,11)$ et $G_2(10\,;\,29)$. Donner l’ordonnée estimée pour $x = 12$ avec la droite de Mayer.`, 35, T`$a = \dfrac{29 - 11}{10 - 4} = 3$ ; $y = 3x - 1$. ¶ Pour $x = 12$ : $36 - 1 = 35$.`, { calc: () => 3 * 12 - 1 }),
    L(2, T`Un lycée compare les résultats au devoir commun de deux classes de 40 élèves. Classe A : moyenne 11, écart type 1,5. Classe B : moyenne 11, écart type 4.

1. Que peut-on dire des deux classes ?
2. Dans laquelle trouve-t-on probablement les meilleures et les plus mauvaises notes ?
3. Quelle classe est la plus homogène ?
4. On ajoute 1 point à toutes les notes de la classe B. Que deviennent sa moyenne et son écart type ?`,
      T`Même moyenne, donc même niveau global. ¶ Dans la **classe B**, dont les notes sont plus dispersées. ¶ La **classe A**. ¶ Moyenne 12 ; écart type **inchangé** (4) : les écarts à la moyenne ne changent pas.`),
    N(2, T`Dans un village, on interroge 150 familles : 90 ont l’électricité, 60 ont l’eau courante et 45 ont les deux. Parmi les familles qui ont l’électricité, quel est le pourcentage de celles qui ont l’eau courante ?`, 50, T`$\dfrac{45}{90} = 0{,}5$, soit 50 %.`, { unite: '%', calc: () => (45 / 90) * 100 }),
    L(3, T`Un commerçant de Kaolack note le prix d’un sac de charbon ($x$, en milliers de F CFA) et le nombre de sacs vendus dans la semaine ($y$).

| $x$ | 5 | 5,5 | 6 | 6,5 | 7 | 7,5 |
|---|---|---|---|---|---|---|
| $y$ | 60 | 55 | 47 | 42 | 36 | 30 |

1. Représenter le nuage. Que peut-on dire de la corrélation ?
2. Calculer les coordonnées du point moyen $G$.
3. Déterminer l’équation de la droite de Mayer (trois premiers points, trois derniers).
4. Estimer les ventes pour un prix de 6 250 F CFA.
5. Pour quel prix la recette $R(x) = x \times y$ estimée est-elle maximale ?`,
      T`Les points sont presque alignés ; $y$ diminue quand $x$ augmente : corrélation linéaire **négative**. ¶ $\bar x = \dfrac{37{,}5}{6} = 6{,}25$ ; $\bar y = \dfrac{270}{6} = 45$. ¶ $G_1(5{,}5\,;\,54)$ et $G_2(7\,;\,36)$ : $a = \dfrac{36 - 54}{1{,}5} = -12$ ; $b = 54 + 12 \times 5{,}5 = 120$. Droite $y = -12x + 120$. ¶ $-12 \times 6{,}25 + 120 = 45$ sacs : c’est le point moyen. ¶ $R(x) = -12x^2 + 120x$, maximale pour $x = \dfrac{120}{24} = 5$, soit **5 000 F CFA** le sac, recette estimée 300 000 F CFA. Pour des prix plus bas, l’estimation sortirait du nuage.`),
    L(3, T`**Une série que l’on transforme.** Une série $(x_i)$ a pour moyenne $\bar x$ et pour variance $V$. On pose $y_i = a x_i + b$.

1. Montrer que $\bar y = a\bar x + b$.
2. Montrer que $V(y) = a^2 V(x)$ et en déduire $\sigma(y)$.
3. *Application.* On a mesuré des températures en degrés Fahrenheit ; leur moyenne est 86 °F et leur écart type 5,4 °F. Sachant que $C = \dfrac59(F - 32)$, donner la moyenne et l’écart type en degrés Celsius.
4. *Calcul simplifié.* Pour les valeurs 1 205, 1 215, 1 225, 1 235 (effectifs 3, 5, 8, 4), poser $y_i = \dfrac{x_i - 1225}{10}$ et en déduire la moyenne et l’écart type.`,
      T`$\bar y = \dfrac1N\sum n_i(ax_i + b) = a\,\dfrac1N\sum n_i x_i + b = a\bar x + b$. ¶ $y_i - \bar y = a(x_i - \bar x)$ : en élevant au carré, $V(y) = a^2V(x)$ et $\sigma(y) = \lvert a\rvert\,\sigma(x)$. ¶ Moyenne : $\dfrac59 \times (86 - 32) = 30$ °C ; écart type : $\dfrac59 \times 5{,}4 = 3$ °C. ¶ $y$ : −2, −1, 0, 1. $\bar y = \dfrac{-6 - 5 + 0 + 4}{20} = -0{,}35$ ; moyenne des carrés $\dfrac{12 + 5 + 0 + 4}{20} = 1{,}05$ ; $V(y) = 1{,}05 - 0{,}35^2 = 0{,}9275$. Donc $\bar x = 1225 - 3{,}5 = 1221{,}5$ et $\sigma(x) = 10\sqrt{0{,}9275} \approx 9{,}6$.`),
  ],
  questions: [
    V('Pourquoi les calculs faits avec les centres des classes sont-ils approchés ?', 'On suppose que tous les individus d’une classe ont la valeur du centre, ce qui n’est pas exact.'),
    V('La médiane ou la moyenne ?', 'La médiane n’est pas influencée par quelques valeurs extrêmes ; la moyenne l’est. Pour des revenus, la médiane décrit mieux la situation courante.'),
    V('Une corrélation prouve-t-elle une cause ?', 'Non. Les ventes de glaces et les noyades augmentent ensemble, à cause de la chaleur.'),
    V('Pourquoi se méfier d’une extrapolation ?', 'La relation linéaire peut cesser hors des valeurs observées : trop d’engrais finit par diminuer la récolte.'),
  ],
  quiz: [
    Q('Dans un histogramme, l’effectif est proportionnel :', T`à la hauteur ¶ à la largeur ¶ à l’aire ¶ au périmètre`, 2, 'C’est la règle à respecter quand les classes sont inégales.'),
    Q('L’écart type mesure :', T`la valeur centrale ¶ la dispersion ¶ l’effectif ¶ la corrélation`, 1, 'Il mesure l’écart « habituel » à la moyenne.'),
    Q('La droite de Mayer passe par :', T`le premier et le dernier point ¶ l’origine ¶ les points moyens de deux groupes ¶ tous les points du nuage`, 2, 'C’est la définition de la méthode.'),
    Q('Un effectif marginal est :', T`le plus petit effectif ¶ le total d’une ligne ou d’une colonne ¶ une valeur extrême ¶ une erreur`, 1, 'On le lit dans la marge du tableau.'),
    Q(T`Si on multiplie toutes les valeurs d’une série par 3, l’écart type est :`, T`inchangé ¶ multiplié par 3 ¶ multiplié par 9 ¶ augmenté de 3`, 1, T`$\sigma(ax + b) = \lvert a\rvert\,\sigma(x)$.`),
  ],
  controles: [
    ['médiane', () => [10 + (10 * 0.3) / 0.35, 18.6, 0.05]],
    ['pente', () => [12.25 / 11.25, 1.09, 0.005]],
    ['moyennes', () => { const g = (t, k) => t.reduce((s, p) => s + p[k], 0) / t.length; return g(NUAGE.slice(0, 4), 0) === 13.75 && g(NUAGE.slice(0, 4), 1) === 18.5 && g(NUAGE.slice(4), 0) === 25 && g(NUAGE.slice(4), 1) === 30.75; }],
    ['variance', () => [893.75 - 24.25 ** 2, 305.7, 0.1]],
    ['transformée', () => [10 * Math.sqrt(0.9275), 9.6, 0.05]],
  ],
});
