// Mathématiques Première S, M3 : généralités sur les fonctions. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M3', {
  source: source('chapitre M3'),
  objectifs: T`
Déterminer un ensemble de définition, comparer deux fonctions, reconnaître une fonction bornée.
Construire les courbes des fonctions associées à une fonction.
Démontrer qu’une droite est axe de symétrie ou qu’un point est centre de symétrie d’une courbe.
Construire la courbe de la réciproque d’une bijection.
Résoudre graphiquement des équations et des inéquations.`,
  prerequis: T`
Fonctions de référence (Seconde, chapitre M8).
Changement d’origine d’un repère (Seconde, chapitre M2).
Applications et bijections (chapitre M2).`,
  cours: T`
## 1. Compléments sur les fonctions
**Ensemble de définition** : on écrit toutes les conditions (dénominateur non nul, radicande positif), puis on prend l’intersection.

**Opérations.** $f + g$, $fg$ sont définies sur $D_f \cap D_g$ ; $\dfrac fg$ est définie sur $D_f \cap D_g$ privé des zéros de $g$.

**Comparer.** $f \leq g$ sur $I$ si $f(x) \leq g(x)$ pour tout $x \in I$. La courbe de $f$ est alors **au-dessous** de celle de $g$. On étudie le signe de $f(x) - g(x)$.

**Fonction majorée, minorée, bornée** sur $I$ :
- majorée par $M$ si $f(x) \leq M$ pour tout $x \in I$ ;
- minorée par $m$ si $f(x) \geq m$ pour tout $x \in I$ ;
- **bornée** si elle est majorée et minorée.

Un **maximum** est un majorant **atteint**. La fonction $x \mapsto \dfrac{1}{x^2 + 1}$ est bornée par 0 et 1 ; 1 est son maximum (en 0), mais 0 n’est pas un minimum, car il n’est jamais atteint.

## 2. Fonctions associées
On connaît la courbe $(\mathcal C_f)$ dans un repère $(O\,;\,\vec i, \vec j)$.

| Fonction | Sa courbe se déduit de $(\mathcal C_f)$ par |
|---|---|
| $x \mapsto f(x) + b$ | la translation de vecteur $b\,\vec j$ |
| $x \mapsto f(x - a)$ | la translation de vecteur $a\,\vec i$ |
| $x \mapsto f(x - a) + b$ | la translation de vecteur $a\,\vec i + b\,\vec j$ |
| $x \mapsto -f(x)$ | la symétrie par rapport à l’axe des abscisses |
| $x \mapsto f(-x)$ | la symétrie par rapport à l’axe des ordonnées |
| $x \mapsto -f(-x)$ | la symétrie de centre $O$ |

[[translation]]

> Attention au signe : la courbe de $x \mapsto f(x - 3)$ est décalée de 3 unités vers la **droite**.

**Avec une valeur absolue** (complément) :
- $x \mapsto \lvert f(x)\rvert$ : on garde la partie située au-dessus de l’axe des abscisses et on prend le symétrique de l’autre ;
- $x \mapsto f(\lvert x\rvert)$ : on garde la partie d’abscisses positives et on la complète par symétrie par rapport à l’axe des ordonnées.

[[absolue]]

### Applications aux fonctions de référence
**Second degré.** Sous forme canonique $f(x) = a(x - \alpha)^2 + \beta$, la courbe est l’image de la parabole $y = ax^2$ par la translation de vecteur $\alpha\,\vec i + \beta\,\vec j$. Son sommet est $S(\alpha\,;\,\beta)$.

**Fonction homographique.** $f(x) = \dfrac{ax + b}{cx + d}$ s’écrit $f(x) = \beta + \dfrac{k}{x - \alpha}$. La courbe est l’image de l’hyperbole $y = \dfrac kx$ par la translation de vecteur $\alpha\,\vec i + \beta\,\vec j$. Son centre est $\Omega(\alpha\,;\,\beta)$.

**Exemple.** $\dfrac{2x - 1}{x - 3} = \dfrac{2(x - 3) + 5}{x - 3} = 2 + \dfrac{5}{x - 3}$ : centre $\Omega(3\,;\,2)$, asymptotes $x = 3$ et $y = 2$.

## 3. Éléments de symétrie d’une courbe
**Axe de symétrie.** Dans un repère orthogonal, la droite $x = a$ est un axe de symétrie de $(\mathcal C_f)$ si et seulement si, pour tout $h$ tel que $a + h \in D_f$ : $a - h \in D_f$ et

$$f(a - h) = f(a + h)$$

**Centre de symétrie.** Le point $\Omega(a\,;\,b)$ est un centre de symétrie de $(\mathcal C_f)$ si et seulement si, pour tout $h$ tel que $a + h \in D_f$ : $a - h \in D_f$ et

$$\frac{f(a - h) + f(a + h)}{2} = b$$

[[symetrie]]

**Cas particuliers.** $a = 0$ : $f$ est **paire**. $a = b = 0$ : $f$ est **impaire**.

**Autre méthode.** On prend $\Omega$ (ou un point de l’axe) comme nouvelle origine : on pose $x = a + X$, $y = b + Y$. On montre que $Y$ est une fonction impaire (ou paire) de $X$.

**Intérêt.** On étudie la fonction sur la moitié de son ensemble de définition, puis on complète la courbe par symétrie.

**Fonction périodique** (complément). $f$ est périodique de période $T > 0$ si $f(x + T) = f(x)$ pour tout $x \in D_f$. La courbe se répète par translation de vecteur $T\,\vec i$. Les fonctions sinus et cosinus ont pour période $2\pi$.

## 4. Courbe de la réciproque d’une bijection
Si $f$ est une bijection de $I$ sur $J$, la courbe de $f^{-1}$ est l’image de $(\mathcal C_f)$ par la symétrie orthogonale d’axe $y = x$, en repère orthonormé. $f$ et $f^{-1}$ ont le **même sens de variation**.

## 5. Résolutions graphiques
- $f(x) = m$ : points communs à $(\mathcal C_f)$ et à la droite $y = m$.
- $f(x) = g(x)$ : abscisses des points communs aux deux courbes.
- $f(x) \geq g(x)$ : abscisses des points de $(\mathcal C_f)$ situés au-dessus de $(\mathcal C_g)$.

Une lecture graphique donne en général des valeurs **approchées** : on contrôle par le calcul quand c’est possible.

## 6. Erreurs fréquentes
- Décaler la courbe de $f(x + 2)$ vers la droite : c’est vers la gauche.
- Vérifier une symétrie sur une ou deux valeurs seulement : il faut le faire pour **tout** $h$.
- Oublier de vérifier que l’ensemble de définition est lui-même symétrique.
- Confondre majorant et maximum.`,
  figures: {
    translation: { titre: T`De $y = x^2$ à $y = (x - 3)^2 - 2$ : translation de vecteur $3\vec i - 2\vec j$.`, vue: [-3, 6.4, -2.8, 5.4], l: 440, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x, { c: 'g', t: 1, nom: 'y = x²', en: -1.8, dx: -30 }], [(x) => (x - 3) ** 2 - 2, { c: 'b', nom: 'y = (x − 3)² − 2', en: 4.4, dx: -44, dy: -26 }]], objets: [['vec', 0, 0, 3, -2, '>u', { c: 'r', dx: 6 }], ['vec', 1, 1, 4, -1, '', { c: 'r' }], ['pt', 3, -2, 'S', 's', { c: 'b' }]] },
    absolue: { titre: T`Courbe de $f(x) = x^2 - 4$ (pointillés) et de $\lvert f(x)\rvert$ (trait plein).`, vue: [-3.6, 3.6, -4.4, 5.4], l: 340, axes: { px: 1, py: 2 }, courbes: [[(x) => x * x - 4, { c: 'g', t: 1 }], [(x) => Math.abs(x * x - 4), { c: 'b' }]] },
    symetrie: { titre: T`Centre de symétrie : $\Omega$ est le milieu des points d’abscisses $a - h$ et $a + h$.`, vue: [-1, 7, -2, 6.4], l: 380, axes: { px: 1, py: 1 }, courbes: [[(x) => 2 + 3 / (x - 3), { c: 'b' }]], objets: [['dr', 3, 0, 3, 1, { t: 1, c: 'g' }], ['dr', 0, 2, 1, 2, { t: 1, c: 'g' }], ['pt', 3, 2, 'Ω', 'se', { c: 'r' }], ['pt', 5, 3.5, 'M', 'ne', { c: 'v' }], ['pt', 1, 0.5, 'M’', 'so', { c: 'v' }], ['seg', 1, 0.5, 5, 3.5, { c: 'v' }]] },
  },
  essentiel: [
    ['r', 'Fonctions associées', T`$f(x - a) + b$ : translation de vecteur $a\vec i + b\vec j$ ; $-f(x)$ : symétrie d’axe $(Ox)$ ; $f(-x)$ : symétrie d’axe $(Oy)$.`],
    ['p', 'Axe de symétrie', T`$x = a$ est axe si $f(a - h) = f(a + h)$ pour tout $h$ convenable.`],
    ['p', 'Centre de symétrie', T`$\Omega(a\,;\,b)$ est centre si $f(a - h) + f(a + h) = 2b$ pour tout $h$ convenable.`],
    ['d', 'Fonction bornée', T`Il existe $m$ et $M$ tels que $m \leq f(x) \leq M$ pour tout $x$.`],
    ['p', 'Réciproque', T`Les courbes de $f$ et de $f^{-1}$ sont symétriques par rapport à $y = x$ en repère orthonormé.`],
  ],
  exemples: [
    X('Un centre de symétrie', T`Montrer que $\Omega(1\,;\,-2)$ est centre de symétrie de la courbe de $f(x) = x^3 - 3x^2$.`,
      T`$D_f = \mathbb R$. $f(1 + h) = (1 + h)^3 - 3(1 + h)^2 = 1 + 3h + 3h^2 + h^3 - 3 - 6h - 3h^2 = h^3 - 3h - 2$. ¶ En remplaçant $h$ par $-h$ : $f(1 - h) = -h^3 + 3h - 2$. ¶ Somme : $f(1 + h) + f(1 - h) = -4 = 2 \times (-2)$.`,
      T`$\Omega(1\,;\,-2)$ est bien un centre de symétrie.`),
    X('Construire une hyperbole', T`Construire la courbe de $f(x) = \dfrac{x - 4}{x - 2}$ à partir d’une courbe de référence.`,
      T`$\dfrac{x - 4}{x - 2} = \dfrac{(x - 2) - 2}{x - 2} = 1 - \dfrac{2}{x - 2}$. ¶ On trace $y = -\dfrac2x$, croissante sur chacun des deux intervalles. ¶ On la translate du vecteur $2\,\vec i + \vec j$.`,
      T`Hyperbole de centre $\Omega(2\,;\,1)$, d’asymptotes $x = 2$ et $y = 1$ ; elle coupe l’axe des abscisses en $x = 4$ et l’axe des ordonnées en $y = 2$.`),
    X('Montrer qu’une fonction est bornée', T`Montrer que, pour tout réel $x$, $-1 \leq \dfrac{2x}{x^2 + 1} \leq 1$. Ces bornes sont-elles atteintes ?`,
      T`$1 - \dfrac{2x}{x^2 + 1} = \dfrac{x^2 - 2x + 1}{x^2 + 1} = \dfrac{(x - 1)^2}{x^2 + 1} \geq 0$. ¶ $\dfrac{2x}{x^2 + 1} + 1 = \dfrac{(x + 1)^2}{x^2 + 1} \geq 0$. ¶ Égalités pour $x = 1$ et $x = -1$.`,
      'La fonction est bornée ; son maximum est 1 (en 1) et son minimum −1 (en −1).'),
  ],
  exercices: [
    C(1, T`La courbe de $x \mapsto f(x + 4)$ se déduit de celle de $f$ par la translation de vecteur :`, T`$4\vec i$ ¶ $-4\vec i$ ¶ $4\vec j$ ¶ $-4\vec j$`, 1, T`$f(x + 4) = f(x - (-4))$.`),
    N(1, T`La courbe de $f(x) = x^2 - 10x + 3$ a un axe de symétrie $x = a$. Donner $a$.`, 5, T`$f(x) = (x - 5)^2 - 22$ : l’axe est $x = 5$.`, { calc: () => 10 / 2 }),
    C(1, T`Si $f$ est impaire et $f(3) = -7$, alors $f(-3)$ vaut :`, T`−7 ¶ 7 ¶ 3 ¶ 0`, 1, T`$f(-3) = -f(3)$.`),
    N(1, T`L’hyperbole d’équation $y = \dfrac{5x + 1}{x - 2}$ a pour centre $\Omega(2\,;\,b)$. Donner $b$.`, 5, T`$\dfrac{5x + 1}{x - 2} = 5 + \dfrac{11}{x - 2}$.`, { calc: () => 5 }),
    L(2, T`Déterminer l’ensemble de définition de :

1. $f(x) = \sqrt{x^2 - 9}$
2. $g(x) = \dfrac{\sqrt{4 - x}}{x^2 - 1}$
3. $h(x) = \sqrt{\dfrac{x + 1}{x - 3}}$`,
      T`$x^2 \geq 9$ : $]-\infty\,;\,-3] \cup [3\,;\,+\infty[$. ¶ $x \leq 4$ et $x \neq \pm1$ : $]-\infty\,;\,-1[\ \cup\ ]-1\,;\,1[\ \cup\ ]1\,;\,4]$. ¶ Le quotient est positif à l’extérieur de $]-1\,;\,3[$, avec $x \neq 3$ : $]-\infty\,;\,-1] \cup\ ]3\,;\,+\infty[$.`),
    L(2, T`La courbe de $f$ passe par les points $A(-2\,;\,1)$, $B(0\,;\,3)$ et $C(4\,;\,-1)$. Donner les points correspondants sur les courbes de :

1. $g(x) = f(x) - 2$
2. $h(x) = f(x - 1)$
3. $k(x) = -f(x)$
4. $l(x) = \lvert f(x)\rvert$`,
      T`$g$ : $(-2\,;\,-1)$, $(0\,;\,1)$, $(4\,;\,-3)$. ¶ $h$ : $(-1\,;\,1)$, $(1\,;\,3)$, $(5\,;\,-1)$. ¶ $k$ : $(-2\,;\,-1)$, $(0\,;\,-3)$, $(4\,;\,1)$. ¶ $l$ : $(-2\,;\,1)$, $(0\,;\,3)$, $(4\,;\,1)$.`),
    N(2, T`Le point $\Omega(2\,;\,b)$ est centre de symétrie de la courbe de $f(x) = x^3 - 6x^2 + 5x + 1$. Calculer $b$.`, -5, T`Le centre est sur la courbe : $f(2) = 8 - 24 + 10 + 1 = -5$.`, { calc: () => 8 - 24 + 10 + 1 }),
    L(2, T`Montrer que la droite $x = 1$ est un axe de symétrie de la courbe de $f(x) = \dfrac{1}{x^2 - 2x + 5}$. Montrer ensuite que $0 < f(x) \leq \dfrac14$ pour tout réel $x$.`,
      T`$x^2 - 2x + 5 = (x - 1)^2 + 4$, jamais nul : $D_f = \mathbb R$. ¶ $f(1 + h) = \dfrac{1}{h^2 + 4} = f(1 - h)$ : la droite $x = 1$ est un axe de symétrie. ¶ $(x - 1)^2 + 4 \geq 4$, donc $0 < f(x) \leq \dfrac14$ ; la valeur $\dfrac14$ est atteinte en 1.`),
    N(2, T`Résoudre $f(x) = g(x)$ avec $f(x) = x^2 - 3x$ et $g(x) = x + 5$. Donner la somme des solutions.`, 4, T`$x^2 - 4x - 5 = 0$ : solutions $-1$ et $5$, de somme 4.`, { calc: () => -1 + 5 }),
    L(3, T`Soit $f(x) = \dfrac{x^2 - 4x + 5}{x - 2}$, définie sur $\mathbb R \setminus \{2\}$.

1. Trouver $a$, $b$, $c$ tels que $f(x) = ax + b + \dfrac{c}{x - 2}$.
2. Montrer que $\Omega(2\,;\,0)$ est centre de symétrie de la courbe.
3. Étudier la position de la courbe par rapport à la droite $(D) : y = x - 2$.
4. Résoudre $f(x) = m$ et discuter le nombre de solutions.`,
      T`$x^2 - 4x + 5 = (x - 2)^2 + 1$, donc $f(x) = x - 2 + \dfrac{1}{x - 2}$. ¶ $f(2 + h) = h + \dfrac1h$ et $f(2 - h) = -h - \dfrac1h$ : la somme est nulle, $\Omega(2\,;\,0)$ est centre. ¶ $f(x) - (x - 2) = \dfrac{1}{x - 2}$ : courbe **au-dessus** de $(D)$ pour $x > 2$, **au-dessous** pour $x < 2$. ¶ Avec $X = x - 2$ : $X^2 - mX + 1 = 0$, $\Delta = m^2 - 4$. Deux solutions si $m < -2$ ou $m > 2$ ; une si $m = \pm2$ ; aucune si $-2 < m < 2$.`),
    L(3, T`**Trajectoire d’un ballon.** Un ballon est tiré du sol ; sa hauteur en mètres après une distance horizontale $x$ (en mètres) est $h(x) = -0{,}02x^2 + 0{,}8x$.

1. Mettre $h(x)$ sous forme canonique. En déduire la hauteur maximale et la distance correspondante.
2. À quelle distance le ballon retombe-t-il ?
3. Par quelle transformation la trajectoire se déduit-elle de la parabole $y = -0{,}02x^2$ ?
4. Un mur de 5 m de haut se trouve à 8 m du tireur. Le ballon passe-t-il au-dessus ?
5. Le même tir est effectué depuis une butte de 1,2 m, 3 m plus loin. Donner la nouvelle fonction.`,
      T`$h(x) = -0{,}02(x^2 - 40x) = -0{,}02(x - 20)^2 + 8$ : **8 m** à **20 m**. ¶ Par symétrie autour de $x = 20$, il retombe à **40 m**. ¶ Par la translation de vecteur $20\,\vec i + 8\,\vec j$. ¶ $h(8) = -0{,}02 \times 64 + 6{,}4 = 5{,}12$ m : **oui**, de 12 cm. ¶ $k(x) = h(x - 3) + 1{,}2 = -0{,}02(x - 23)^2 + 9{,}2$.`),
  ],
  questions: [
    V(T`Pourquoi la courbe de $f(x - a)$ est-elle décalée vers la droite quand $a > 0$ ?`, T`Pour retrouver la valeur $f(x_0)$, il faut prendre $x = x_0 + a$ : chaque point est déplacé de $a$ vers la droite.`),
    V('Une fonction peut-elle être à la fois paire et impaire ?', T`Oui, la fonction nulle : $f(x) = f(-x) = -f(x)$ entraîne $f(x) = 0$.`),
    V('Une fonction strictement croissante sur ℝ peut-elle avoir un axe de symétrie vertical ?', T`Non : on aurait $f(a - h) = f(a + h)$ avec $a - h < a + h$, ce qui contredit la croissance.`),
    V('Que devient le tableau de variation quand on prend l’opposé d’une fonction ?', 'Les flèches changent de sens et les valeurs changent de signe : un maximum devient un minimum.'),
  ],
  quiz: [
    Q(T`La courbe de $-f$ se déduit de celle de $f$ par symétrie :`, T`d’axe $(Oy)$ ¶ d’axe $(Ox)$ ¶ de centre $O$ ¶ d’axe $y = x$`, 1, 'Chaque ordonnée change de signe.'),
    Q(T`$\Omega(a\,;\,b)$ est centre de symétrie si $f(a - h) + f(a + h)$ vaut :`, T`$0$ ¶ $b$ ¶ $2b$ ¶ $2a$`, 2, 'La moyenne des deux images est b.'),
    Q(T`Le sommet de la parabole $y = 2(x + 1)^2 - 5$ est :`, T`$(1\,;\,-5)$ ¶ $(-1\,;\,-5)$ ¶ $(-1\,;\,5)$ ¶ $(2\,;\,-5)$`, 1, T`$x + 1 = x - (-1)$.`),
    Q('Une fonction bornée est :', T`croissante ¶ majorée et minorée ¶ constante ¶ paire`, 1, 'Sa courbe est comprise entre deux droites horizontales.'),
    Q(T`Si $f$ est une bijection décroissante, alors $f^{-1}$ est :`, T`croissante ¶ décroissante ¶ constante ¶ non monotone`, 1, 'Une bijection et sa réciproque ont le même sens de variation.'),
  ],
  controles: [['ballon', () => [-0.02 * 64 + 0.8 * 8, 5.12, 1e-9]]],
});
