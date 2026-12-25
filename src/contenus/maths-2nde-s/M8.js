// Mathématiques Seconde S, M8 : fonctions numériques d'une variable réelle. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M8', {
  source: source('chapitre M8'),
  objectifs: T`
Déterminer l’ensemble de définition d’une fonction.
Lire sur une courbe des images, des antécédents, un sens de variation et des extremums.
Étudier un sens de variation avec le taux de variation et dresser un tableau de variation.
Étudier la parité et reconnaître un axe ou un centre de symétrie.
Composer deux fonctions simples.
Étudier et tracer les fonctions de référence : carré, second degré, cube, inverse, homographique, racine carrée, partie entière.`,
  prerequis: T`
Fonctions linéaires et affines (4e et 3e).
Intervalles et valeur absolue (chapitre M7).
Changement d’origine d’un repère (chapitre M2).
Factorisation et tableau de signes d’un produit.`,
  cours: T`
## 1. Fonction et ensemble de définition
Une **fonction** $f$ de $\mathbb{R}$ vers $\mathbb{R}$ associe à chaque réel $x$ **au plus un** réel, noté $f(x)$, l’**image** de $x$. Si $f(x) = y$, $x$ est un **antécédent** de $y$.

**Ensemble de définition** $D_f$ : l’ensemble des réels qui ont une image. Une fonction définie sur tout l’ensemble de départ est une **application**.

| Forme de $f(x)$ | Condition |
|---|---|
| $\dfrac{A(x)}{B(x)}$ | $B(x) \neq 0$ |
| $\sqrt{A(x)}$ | $A(x) \geq 0$ |
| $\dfrac{A(x)}{\sqrt{B(x)}}$ | $B(x) > 0$ |

**Exemple.** $f(x) = \dfrac{\sqrt{x + 3}}{x - 1}$ existe si $x + 3 \geq 0$ et $x \neq 1$ : $D_f = [-3\,;\,1[\ \cup\ ]1\,;\,+\infty[$.

Deux fonctions sont **égales** si elles ont le même ensemble de définition et les mêmes images.

## 2. Courbe et lectures graphiques
La **courbe représentative** $(\mathcal C_f)$ est l’ensemble des points $M(x\,;\,f(x))$ avec $x \in D_f$. Toute droite parallèle à l’axe des ordonnées la coupe en un point **au plus**.

- **Image de $a$** : ordonnée du point de la courbe d’abscisse $a$.
- **Antécédents de $b$** : abscisses des points de la courbe d’ordonnée $b$.
- **$f(x) = g(x)$** : abscisses des points communs aux deux courbes.
- **$f(x) \leq g(x)$** : abscisses des points où $(\mathcal C_f)$ est au-dessous de $(\mathcal C_g)$, ou la touche.

[[lecture]]

## 3. Sens de variation
Soit $f$ définie sur un intervalle $I$.

- $f$ est **croissante** sur $I$ si, pour tous $a$, $b$ de $I$ : $a \leq b$ entraîne $f(a) \leq f(b)$. L’ordre est conservé.
- $f$ est **décroissante** sur $I$ si $a \leq b$ entraîne $f(a) \geq f(b)$. L’ordre est inversé.

**Taux de variation.** Pour $a \neq b$ dans $I$, $\ T(a\,;\,b) = \dfrac{f(b) - f(a)}{b - a}$. Si $T(a\,;\,b)$ est toujours strictement positif sur $I$, $f$ est strictement croissante ; s’il est toujours strictement négatif, elle est strictement décroissante.

**Exemple.** $f(x) = x^2 - 6x$ : $f(b) - f(a) = (b - a)(b + a - 6)$, donc $T(a\,;\,b) = a + b - 6$. Sur $[3\,;\,+\infty[$, $a + b > 6$ : $f$ est croissante. Sur $]-\infty\,;\,3]$, $a + b < 6$ : $f$ est décroissante.

**Extremums.** $f(a)$ est le **maximum** de $f$ sur $I$ si $f(x) \leq f(a)$ pour tout $x$ de $I$ ; le **minimum** si $f(x) \geq f(a)$. Le **tableau de variation** résume ces résultats.

## 4. Parité et symétries
- $f$ est **paire** si $D_f$ est symétrique par rapport à 0 et $f(-x) = f(x)$ : la courbe est symétrique par rapport à l’**axe des ordonnées** (repère orthogonal).
- $f$ est **impaire** si $D_f$ est symétrique par rapport à 0 et $f(-x) = -f(x)$ : la courbe est symétrique par rapport à l’**origine**.

Dans les deux cas, on étudie la fonction sur les réels positifs et on complète par symétrie.

**Cas général.** Avec le changement d’origine $x = X + a$, $y = Y + b$, la droite $x = a$ est un axe de symétrie si la fonction obtenue est paire ; le point $\Omega(a\,;\,b)$ est un centre de symétrie si elle est impaire.

## 5. Composée de deux fonctions
La **composée** $g \circ f$ est définie par $(g \circ f)(x) = g(f(x))$ : on applique d’abord $f$, puis $g$. Il faut que $x \in D_f$ **et** que $f(x) \in D_g$.

**Exemple.** $f(x) = x - 5$ et $g(x) = \sqrt x$ : $(g \circ f)(x) = \sqrt{x - 5}$, définie sur $[5\,;\,+\infty[$ ; $(f \circ g)(x) = \sqrt x - 5$, définie sur $[0\,;\,+\infty[$. En général, $g \circ f \neq f \circ g$.

## 6. Fonctions du second degré
**Fonction $x \mapsto ax^2$** ($a \neq 0$). Elle est paire. Sa courbe est une **parabole** de sommet $O$, tournée vers le haut si $a > 0$, vers le bas si $a < 0$.

**Fonction $x \mapsto ax^2 + bx + c$.** On écrit la **forme canonique** $f(x) = a(x - \alpha)^2 + \beta$ avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$. La courbe est la parabole $y = ax^2$ translatée : son **sommet** est $S(\alpha\,;\,\beta)$ et son axe la droite $x = \alpha$.

- Si $a > 0$ : $f$ est décroissante puis croissante, $\beta$ est le **minimum**.
- Si $a < 0$ : $f$ est croissante puis décroissante, $\beta$ est le **maximum**.

[[parabole]]

## 7. Fonctions cube, racine carrée et partie entière
**Cube** $x \mapsto x^3$ : impaire et strictement croissante sur $\mathbb{R}$.

**Racine carrée** $x \mapsto \sqrt x$ : définie et strictement croissante sur $[0\,;\,+\infty[$. Dans un repère orthonormé, sa courbe est symétrique d’une demi-parabole par rapport à la droite $y = x$.

**Partie entière** $x \mapsto E(x)$ : constante sur chaque intervalle $[n\,;\,n + 1[$ avec $n \in \mathbb{Z}$. Sa courbe est en « marches d’escalier ».

[[references]]

## 8. Fonction inverse et fonctions homographiques
**Fonction $x \mapsto \dfrac kx$** ($k \neq 0$), définie sur $\mathbb{R}^* = \mathbb{R} \setminus \{0\}$. Elle est impaire. Sa courbe est une **hyperbole** de centre $O$. Si $k > 0$, la fonction est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ ; si $k < 0$, elle est croissante sur chacun de ces intervalles. Les axes sont les **asymptotes** : la courbe s’en approche autant que l’on veut.

**Fonction homographique** $f(x) = \dfrac{ax + b}{cx + d}$, avec $c \neq 0$ et $ad - bc \neq 0$. En divisant, on l’écrit $f(x) = \beta + \dfrac{k}{x - \alpha}$ avec $\alpha = -\dfrac dc$ et $\beta = \dfrac ac$. C’est l’hyperbole $Y = \frac kX$ dans le repère d’origine $\Omega(\alpha\,;\,\beta)$. Ses asymptotes sont les droites $x = \alpha$ et $y = \beta$.

**Exemple.** $f(x) = \dfrac{2x - 1}{x - 1} = \dfrac{2(x - 1) + 1}{x - 1} = 2 + \dfrac{1}{x - 1}$. Centre $\Omega(1\,;\,2)$, asymptotes $x = 1$ et $y = 2$, fonction décroissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$.

[[hyperbole]]

> La fonction inverse est décroissante **sur chacun** des deux intervalles, mais pas sur $\mathbb{R}^*$ : $-1 < 1$ et pourtant $\frac{1}{-1} < \frac11$.

## 9. Tracer une courbe : la méthode
1. Déterminer $D_f$, puis la parité pour réduire l’étude.
2. Étudier les variations et dresser le tableau.
3. Placer les points remarquables : sommet, points d’intersection avec les axes, asymptotes.
4. Calculer un tableau de valeurs, puis tracer à main levée une courbe régulière, sans segments de droite.`,
  figures: {
    lecture: { titre: T`Lecture : $f(x) = g(x)$ pour $x = -1$ et $x = 2$ ; $f(x) \leq g(x)$ sur $[-1\,;\,2]$.`, vue: [-2.4, 3.3, -2.5, 3.6], l: 380, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x - 2, { nom: 'C_f', en: 2.2, dx: 22, dy: 6 }], [(x) => x, { c: 'r', nom: 'C_g', en: 3, dx: -4, dy: -12 }]], objets: [['aire', (x) => x * x - 2, -1, 2, { g: (x) => x, f: 'j' }], ['pt', -1, -1, 'A', 'no'], ['pt', 2, 2, 'B', 'no']] },
    parabole: { titre: T`$f(x) = x^2 - 2x - 3 = (x - 1)^2 - 4$ : sommet $S(1\,;\,-4)$, axe $x = 1$.`, vue: [-2.6, 4.8, -4.8, 4.4], l: 360, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x - 2 * x - 3, {}]], objets: [['dr', 1, -4, 1, 3, { c: 'o', t: 1 }], ['pt', 1, -4, 'S', 'se', { c: 'r' }], ['pt', -1, 0, '', 'n', { c: 'v' }], ['pt', 3, 0, '', 'n', { c: 'v' }]] },
    references: { titre: T`Les fonctions $x \mapsto x^3$ (bleu), $x \mapsto \sqrt x$ (rouge) et $x \mapsto E(x)$ (vert).`, vue: [-2.4, 4.4, -2.6, 3.4], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => x ** 3, {}], [(x) => Math.sqrt(x), { c: 'r', de: 0 }]], objets: [-2, -1, 0, 1, 2, 3].flatMap((n) => [['seg', n, n, n + 1, n, { c: 'v', e: 3 }], ['pt', n, n, '', 'n', { c: 'v' }]]) },
    hyperbole: { titre: T`$f(x) = 2 + \dfrac{1}{x - 1}$ : hyperbole de centre $\Omega(1\,;\,2)$ et ses asymptotes.`, vue: [-3.2, 5.2, -2.4, 6.2], l: 380, axes: { px: 1, py: 1 }, courbes: [[(x) => 2 + 1 / (x - 1), { a: 0.99 }], [(x) => 2 + 1 / (x - 1), { de: 1.01 }]], objets: [['dr', 1, 0, 1, 1, { c: 'o', t: 1 }], ['dr', 0, 2, 1, 2, { c: 'o', t: 1 }], ['pt', 1, 2, 'Ω', 'se', { c: 'o' }]] },
  },
  essentiel: [
    ['d', 'Ensemble de définition', T`Dénominateur non nul, expression sous un radical positive ou nulle.`],
    ['r', 'Taux de variation', T`$T(a\,;\,b) = \dfrac{f(b) - f(a)}{b - a}$ : positif, la fonction est croissante ; négatif, elle est décroissante.`],
    ['p', 'Parité', T`Paire : $f(-x) = f(x)$, symétrie par rapport à l’axe des ordonnées. Impaire : $f(-x) = -f(x)$, symétrie par rapport à l’origine.`],
    ['f', 'Second degré', T`$ax^2 + bx + c = a(x - \alpha)^2 + \beta$, avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$ ; sommet $S(\alpha\,;\,\beta)$.`],
    ['f', 'Fonction homographique', T`$\dfrac{ax + b}{cx + d} = \beta + \dfrac{k}{x - \alpha}$, avec $\alpha = -\dfrac dc$ et $\beta = \dfrac ac$ ; asymptotes $x = \alpha$ et $y = \beta$.`],
    ['d', 'Composée', T`$(g \circ f)(x) = g(f(x))$ : $f$ agit en premier.`],
  ],
  exemples: [
    X('Étudier une fonction du second degré', T`Étudier $f(x) = -x^2 + 4x + 1$ et préciser les variations et l’extremum.`,
      T`$\alpha = -\dfrac{4}{2 \times (-1)} = 2$ et $\beta = f(2) = -4 + 8 + 1 = 5$. ¶ Forme canonique : $f(x) = -(x - 2)^2 + 5$. ¶ $a = -1 < 0$ : la parabole est tournée vers le bas.`,
      T`$f$ est croissante sur $]-\infty\,;\,2]$, décroissante sur $[2\,;\,+\infty[$, et son maximum est 5, atteint pour $x = 2$.`),
    X('Étudier une fonction homographique', T`$f(x) = \dfrac{3x + 1}{x + 2}$. Déterminer $D_f$, l’écriture $\beta + \dfrac{k}{x - \alpha}$, les variations et les asymptotes.`,
      T`$x + 2 \neq 0$ : $D_f = \mathbb{R} \setminus \{-2\}$. ¶ $3x + 1 = 3(x + 2) - 5$, donc $f(x) = 3 - \dfrac{5}{x + 2}$. ¶ $k = -5 < 0$ : $f$ est croissante sur chacun des intervalles de $D_f$.`,
      T`Asymptotes : $x = -2$ et $y = 3$ ; $\Omega(-2\,;\,3)$ est centre de symétrie.`),
    X('Montrer qu’une droite est un axe de symétrie', T`Montrer que la droite $x = 3$ est un axe de symétrie de la courbe de $g(x) = \lvert x - 3\rvert + (x - 3)^2$.`,
      T`On prend $\Omega(3\,;\,0)$ : $x = X + 3$ et $y = Y$. ¶ L’équation devient $Y = \lvert X\rvert + X^2$. ¶ La fonction $X \mapsto \lvert X\rvert + X^2$ est définie sur $\mathbb{R}$ et $\lvert -X\rvert + (-X)^2 = \lvert X\rvert + X^2$ : elle est paire.`,
      T`La droite $X = 0$, c’est-à-dire $x = 3$, est un axe de symétrie.`),
  ],
  exercices: [
    C(1, T`L’ensemble de définition de $f(x) = \dfrac{1}{x^2 - 4}$ est :`, T`$\mathbb{R}$ ¶ $\mathbb{R} \setminus \{2\}$ ¶ $\mathbb{R} \setminus \{-2\,;\,2\}$ ¶ $[2\,;\,+\infty[$`, 2, T`$x^2 - 4 = (x - 2)(x + 2)$ s’annule pour $x = 2$ et $x = -2$.`),
    N(1, T`$f(x) = 2x^2 - 3x + 1$. Calculer $f(-2)$.`, 15, T`$2 \times 4 + 6 + 1 = 15$.`, { calc: () => 2 * 4 + 6 + 1 }),
    C(1, T`La fonction $f(x) = x^3 - 2x$ est :`, T`paire ¶ impaire ¶ ni paire ni impaire ¶ constante`, 1, T`$f(-x) = -x^3 + 2x = -f(x)$ et $D_f = \mathbb{R}$ : elle est impaire.`),
    N(1, T`Quelle est l’abscisse du sommet de la parabole $y = 3x^2 - 12x + 5$ ?`, 2, T`$\alpha = -\dfrac{b}{2a} = \dfrac{12}{6} = 2$.`, { calc: () => 12 / 6 }),
    N(2, T`Quel est le minimum de $f(x) = 2x^2 + 8x - 3$ ?`, -11, T`$\alpha = -\dfrac84 = -2$. ¶ $f(-2) = 8 - 16 - 3 = -11$. ¶ $a = 2 > 0$ : c’est bien un minimum.`, { calc: () => 2 * 4 - 16 - 3 }),
    C(2, T`$f(x) = x^2 + 1$ et $g(x) = 2x - 3$. $(g \circ f)(x)$ est égal à :`, T`$(2x - 3)^2 + 1$ ¶ $2x^2 - 1$ ¶ $2x^2 - 2$ ¶ $(x^2 + 1)(2x - 3)$`, 1, T`$g(f(x)) = 2(x^2 + 1) - 3 = 2x^2 - 1$.`),
    L(2, T`Déterminer l’ensemble de définition de : 1. $f(x) = \sqrt{5 - 2x}$ ; 2. $g(x) = \dfrac{x}{\sqrt{x + 1}}$ ; 3. $h(x) = \dfrac{\sqrt{4 - x}}{x^2 - 9}$.`,
      T`$5 - 2x \geq 0$ donne $x \leq 2{,}5$ : **$D_f = ]-\infty\,;\,2{,}5]$**. ¶ $x + 1 > 0$ : **$D_g = ]-1\,;\,+\infty[$**. ¶ $4 - x \geq 0$ donne $x \leq 4$, et $x^2 - 9 \neq 0$ exclut $-3$ et $3$ : **$D_h = ]-\infty\,;\,-3[\ \cup\ ]-3\,;\,3[\ \cup\ ]3\,;\,4]$**.`),
    L(2, T`Soit $f(x) = \dfrac{4}{x - 2}$ définie sur $]2\,;\,+\infty[$.

1. Montrer que, pour $a$ et $b$ distincts dans cet intervalle, $T(a\,;\,b) = \dfrac{-4}{(a - 2)(b - 2)}$.
2. En déduire le sens de variation de $f$.`,
      T`$f(b) - f(a) = \dfrac{4(a - 2) - 4(b - 2)}{(a - 2)(b - 2)} = \dfrac{-4(b - a)}{(a - 2)(b - 2)}$. On divise par $b - a$. ¶ Sur $]2\,;\,+\infty[$, $a - 2 > 0$ et $b - 2 > 0$ : le taux est strictement négatif. **$f$ est strictement décroissante.**`),
    N(2, T`Un taxi facture $E(x) + 1$ tranches de 150 F pour une course de $x$ km. Quel est le prix, en francs, d’une course de 7,4 km ?`, 1200, T`$E(7{,}4) = 7$, donc 8 tranches. ¶ $8 \times 150 = 1200$ F.`, { unite: 'F', calc: () => (Math.floor(7.4) + 1) * 150 }),
    L(3, T`Soit $f(x) = \dfrac{2x + 3}{x + 1}$ et $(\mathcal H)$ sa courbe dans un repère orthonormé.

1. Déterminer $D_f$ et écrire $f(x)$ sous la forme $\beta + \dfrac{k}{x + 1}$.
2. Donner le tableau de variation, les asymptotes et le centre de symétrie.
3. Calculer les coordonnées des points d’intersection de $(\mathcal H)$ avec les axes, puis avec la droite $y = x + 2$.`,
      T`$D_f = \mathbb{R} \setminus \{-1\}$ et $f(x) = \dfrac{2(x + 1) + 1}{x + 1} =$ **$2 + \dfrac{1}{x + 1}$**. ¶ $k = 1 > 0$ : $f$ est **décroissante** sur $]-\infty\,;\,-1[$ et sur $]-1\,;\,+\infty[$. Asymptotes $x = -1$ et $y = 2$ ; centre $\Omega(-1\,;\,2)$. ¶ $f(0) = 3$ : point $(0\,;\,3)$. $f(x) = 0$ pour $x = -1{,}5$ : point $(-1{,}5\,;\,0)$. ¶ $2 + \dfrac{1}{x + 1} = x + 2$ donne $x(x + 1) = 1$, soit $x^2 + x - 1 = 0$. En écrivant $\left(x + \frac12\right)^2 = \frac54$, on obtient $x = \dfrac{-1 + \sqrt5}{2}$ ou $x = \dfrac{-1 - \sqrt5}{2}$. ¶ Les points ont pour ordonnée $x + 2$ : **environ $(0{,}62\,;\,2{,}62)$ et $(-1{,}62\,;\,0{,}38)$**.`),
    L(3, T`Soit $f(x) = x^2 - 4\lvert x\rvert + 3$ définie sur $\mathbb{R}$.

1. Étudier la parité de $f$.
2. Écrire $f(x)$ sans valeur absolue sur $[0\,;\,+\infty[$ et dresser le tableau de variation de $f$ sur $\mathbb{R}$.
3. Déterminer, suivant les valeurs du réel $m$, le nombre de solutions de l’équation $f(x) = m$.`,
      T`$D_f = \mathbb{R}$ et $f(-x) = f(x)$ : **$f$ est paire**. ¶ Sur $[0\,;\,+\infty[$, $f(x) = x^2 - 4x + 3 = (x - 2)^2 - 1$ : décroissante sur $[0\,;\,2]$, croissante sur $[2\,;\,+\infty[$, avec $f(0) = 3$ et $f(2) = -1$. ¶ Par symétrie, $f$ est décroissante sur $]-\infty\,;\,-2]$, croissante sur $[-2\,;\,0]$, décroissante sur $[0\,;\,2]$, croissante sur $[2\,;\,+\infty[$. ¶ On coupe la courbe par la droite $y = m$ : **aucune solution** si $m < -1$ ; **2** si $m = -1$ ; **4** si $-1 < m < 3$ ; **3** si $m = 3$ ; **2** si $m > 3$.`,
      { fig: { titre: T`Courbe de $f(x) = x^2 - 4\lvert x\rvert + 3$.`, vue: [-4.6, 4.6, -1.7, 4.6], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x - 4 * Math.abs(x) + 3, {}]] } }),
    L(3, T`**Problème : le champ au bord du fleuve.** Un agriculteur de Podor dispose de 120 m de clôture pour entourer un champ rectangulaire dont un côté est le fleuve (ce côté n’a pas besoin de clôture). On note $x$ la largeur, perpendiculaire au fleuve, en mètres.

1. Exprimer la longueur, puis l’aire $A(x)$ en fonction de $x$. Quel est l’ensemble des valeurs possibles de $x$ ?
2. Écrire $A(x)$ sous forme canonique et dresser le tableau de variation de $A$.
3. Pour quelles dimensions l’aire est-elle maximale ? Quelle est cette aire ?
4. Pour quelles valeurs de $x$ l’aire est-elle au moins égale à 1 600 m² ?`,
      T`La longueur est $120 - 2x$ et **$A(x) = x(120 - 2x) = -2x^2 + 120x$**, avec $x \in\ ]0\,;\,60[$. ¶ $\alpha = \dfrac{120}{4} = 30$ et $A(30) = 1800$ : **$A(x) = -2(x - 30)^2 + 1800$**, croissante sur $]0\,;\,30]$ et décroissante sur $[30\,;\,60[$. ¶ L’aire est maximale pour une **largeur de 30 m et une longueur de 60 m : 1 800 m²**. ¶ $-2(x - 30)^2 + 1800 \geq 1600$ équivaut à $(x - 30)^2 \leq 100$, soit $\lvert x - 30\rvert \leq 10$ : **$20 \leq x \leq 40$**.`),
  ],
  questions: [
    V('Comment voir qu’une courbe n’est pas celle d’une fonction ?', T`Une droite verticale la coupe en deux points ou plus : un même $x$ aurait plusieurs images. C’est le cas d’un cercle.`),
    V('Une fonction peut-elle être à la fois paire et impaire ?', T`Oui, une seule sur un ensemble donné : la fonction nulle. En effet $f(x) = f(-x) = -f(x)$ entraîne $f(x) = 0$.`),
    V('Pourquoi la fonction inverse n’est-elle pas décroissante sur $\\mathbb{R}^*$ tout entier ?', T`$\mathbb{R}^*$ n’est pas un intervalle. En passant d’un nombre négatif à un nombre positif, l’image augmente : $f(-1) = -1$ et $f(1) = 1$.`),
    V('Que peut-on lire directement sur la forme canonique ?', T`Le sommet de la parabole, son axe de symétrie, le sens de variation et l’extremum.`),
  ],
  quiz: [
    Q(T`$f$ est croissante sur $[1\,;\,5]$. Alors :`, T`$f(2) \geq f(4)$ ¶ $f(2) \leq f(4)$ ¶ $f(2) = f(4)$ ¶ on ne peut rien dire`, 1, 'Une fonction croissante conserve l’ordre.'),
    Q(T`La courbe de $x \mapsto (x + 2)^2 - 5$ est l’image de la parabole $y = x^2$ par la translation de vecteur :`, T`$(2\,;\,-5)$ ¶ $(-2\,;\,-5)$ ¶ $(-2\,;\,5)$ ¶ $(2\,;\,5)$`, 1, T`Le sommet passe de $O$ à $(-2\,;\,-5)$.`),
    Q(T`Les asymptotes de $f(x) = \dfrac{5x - 1}{x - 3}$ sont :`, T`$x = 3$ et $y = 5$ ¶ $x = -3$ et $y = 5$ ¶ $x = 5$ et $y = 3$ ¶ $x = 3$ et $y = -1$`, 0, T`$x = -\dfrac dc = 3$ et $y = \dfrac ac = 5$.`),
    Q(T`Une fonction paire vérifie $f(3) = 7$. Alors $f(-3)$ vaut :`, T`$-7$ ¶ 7 ¶ $-3$ ¶ 0`, 1, T`$f(-3) = f(3)$.`),
    Q(T`$E(2{,}9) + E(-0{,}1)$ est égal à :`, T`2 ¶ 1 ¶ 3 ¶ 0`, 1, T`$2 + (-1) = 1$.`),
    Q(T`Graphiquement, les solutions de $f(x) = 0$ sont :`, T`les ordonnées des points de la courbe sur l’axe des ordonnées ¶ les abscisses des points de la courbe sur l’axe des abscisses ¶ les coordonnées du sommet ¶ l’image de 0`, 1, 'On cherche les points d’ordonnée nulle.'),
  ],
  controles: [
    ['points de H et de la droite', () => [(-1 + Math.sqrt(5)) / 2, 0.62, 0.005]],
    ['second point', () => [2 + 1 / ((-1 - Math.sqrt(5)) / 2 + 1), 0.38, 0.005]],
  ],
});
