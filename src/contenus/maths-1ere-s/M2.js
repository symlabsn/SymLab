// Mathématiques Première S, M2 : applications. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const sagittal = (x0, titre, liens, n = 3, m = 3) => [
  ['ell', x0 + 1.2, 3.2, 1.15, 2.7, { f: 'b', c: 'b' }],
  ['ell', x0 + 5, 3.2, 1.15, 2.7, { f: 'o', c: 'o' }],
  ...Array.from({ length: n }, (_, i) => ['pt', x0 + 1.2, 5 - i * (3.6 / Math.max(1, n - 1)), String.fromCharCode(97 + i), 'o']),
  ...Array.from({ length: m }, (_, i) => ['pt', x0 + 5, 5 - i * (3.6 / Math.max(1, m - 1)), `${i + 1}`, 'e']),
  ...liens.map(([i, j]) => ['vec', x0 + 1.35, 5 - i * (3.6 / Math.max(1, n - 1)), x0 + 4.8, 5 - j * (3.6 / Math.max(1, m - 1)), '', { c: 'n', e: 1.6 }]),
  ['txt', x0 + 3.1, -0.3, titre, { s: 12 }],
];

export default chapitre('maths-1ere-s:M2', {
  source: source('chapitre M2'),
  objectifs: T`
Reconnaître une application et préciser ses ensembles de départ et d’arrivée.
Déterminer l’image directe et l’image réciproque d’une partie.
Démontrer qu’une application est injective, surjective ou bijective.
Déterminer l’application réciproque d’une bijection et construire sa courbe.
Composer des applications et utiliser une restriction.`,
  prerequis: T`
Fonctions de référence et lectures graphiques (Seconde, chapitre M8).
Équations du second degré (chapitre M1).
Intervalles, réunion et intersection.`,
  cours: T`
## 1. Notion d’application
**Définition.** Une **application** $f$ d’un ensemble $E$ (départ) dans un ensemble $F$ (arrivée) associe à **chaque** élément $x$ de $E$ **un et un seul** élément de $F$, noté $f(x)$ et appelé **image** de $x$. On note :

$$f : E \to F, \quad x \mapsto f(x)$$

Si $y = f(x)$, on dit que $x$ est un **antécédent** de $y$. Un élément de $F$ peut avoir zéro, un ou plusieurs antécédents.

**Fonction et application.** Une fonction associe à chaque élément **au plus** une image. Restreinte à son ensemble de définition, une fonction devient une application.

**Égalité.** Deux applications sont égales si elles ont le **même départ**, la **même arrivée** et si $f(x) = g(x)$ pour tout $x$.

**Restriction.** Si $A \subset E$, la restriction de $f$ à $A$ est l’application de $A$ dans $F$ qui à $x$ associe $f(x)$ : même formule, départ plus petit.

## 2. Image directe et image réciproque d’une partie
Soit $f : E \to F$, $A \subset E$ et $B \subset F$.

- **Image directe** de $A$ : $f(A) = \{f(x),\ x \in A\}$, l’ensemble des images des éléments de $A$.
- **Image réciproque** de $B$ : $f^{-1}(B) = \{x \in E,\ f(x) \in B\}$, l’ensemble des éléments dont l’image est dans $B$.

La notation $f^{-1}(B)$ a toujours un sens, même si $f$ n’a pas d’application réciproque.

**Lecture graphique.** Pour $f(x) = x^2$ :

[[images]]

$f([-1\,;\,2]) = [0\,;\,4]$ : on parcourt la courbe entre les abscisses −1 et 2 et on lit les ordonnées. $f^{-1}([1\,;\,4]) = [-2\,;\,-1] \cup [1\,;\,2]$ : on cherche les abscisses des points dont l’ordonnée est entre 1 et 4.

> Attention : $f([-1\,;\,2])$ n’est pas $[f(-1)\,;\,f(2)] = [1\,;\,4]$, car $f$ n’est pas monotone sur cet intervalle.

## 3. Injection, surjection, bijection
**Définitions.** Une application $f : E \to F$ est :
- **injective** si tout élément de $F$ a **au plus un** antécédent ;
- **surjective** si tout élément de $F$ a **au moins un** antécédent, c’est-à-dire $f(E) = F$ ;
- **bijective** si tout élément de $F$ a **exactement un** antécédent : elle est injective et surjective.

[[sagittaux]]

**Méthodes.**
- *Injective* : supposer $f(x) = f(x')$ et montrer que $x = x'$. Pour prouver qu’elle ne l’est **pas**, donner deux éléments différents de même image.
- *Surjective* : prendre $y$ quelconque dans $F$ et montrer que l’équation $f(x) = y$ a au moins une solution dans $E$.
- *Bijective* : montrer que, pour tout $y$ de $F$, l’équation $f(x) = y$ a une solution **unique** dans $E$.

**Lecture graphique.** On trace les droites horizontales $y = m$ avec $m \in F$. Si chacune coupe la courbe en un point au plus : injective ; en un point au moins : surjective ; en exactement un point : bijective.

**Propriété admise.** Une fonction continue et strictement monotone sur un intervalle $I$ réalise une bijection de $I$ sur $f(I)$ (chapitre M4).

Le choix des ensembles est essentiel. L’application $x \mapsto x^2$ n’est ni injective ni surjective de $\mathbb R$ dans $\mathbb R$, mais elle est **bijective** de $[0\,;\,+\infty[$ dans $[0\,;\,+\infty[$.

## 4. Composée de deux applications
Soit $f : E \to F$ et $g : F \to G$. La **composée** $g \circ f$ est l’application de $E$ dans $G$ définie par :

$$(g \circ f)(x) = g(f(x))$$

On applique d’abord $f$, puis $g$. En général $g \circ f \neq f \circ g$, mais $h \circ (g \circ f) = (h \circ g) \circ f$.

L’**identité** de $E$, notée $\text{Id}_E$, est l’application qui à $x$ associe $x$.

## 5. Application réciproque d’une bijection
Si $f : E \to F$ est bijective, l’application **réciproque** $f^{-1} : F \to E$ associe à chaque $y$ son unique antécédent :

$$y = f(x) \iff x = f^{-1}(y)$$

On a $f^{-1} \circ f = \text{Id}_E$, $f \circ f^{-1} = \text{Id}_F$ et $(f^{-1})^{-1} = f$.

**Méthode.** Résoudre $f(x) = y$ d’inconnue $x$. L’expression de $x$ en fonction de $y$ donne $f^{-1}(y)$. On échange ensuite les lettres.

**Courbe.** Dans un repère **orthonormé**, les courbes de $f$ et de $f^{-1}$ sont symétriques par rapport à la droite $y = x$.

[[reciproque]]

**Avec les transformations du plan.** Une translation, une symétrie, une rotation, une homothétie sont des bijections du plan dans lui-même. La réciproque de $t_{\vec u}$ est $t_{-\vec u}$ ; celle de l’homothétie $h(O\,;\,k)$ est $h\left(O\,;\,\dfrac1k\right)$ ; une symétrie est sa propre réciproque.

**Entre ensembles finis.** S’il existe une bijection de $E$ sur $F$, les deux ensembles ont le même nombre d’éléments. Si $E$ a plus d’éléments que $F$, aucune application de $E$ dans $F$ n’est injective : c’est le **principe des tiroirs**.

## 6. Erreurs fréquentes
- Confondre $f^{-1}(x)$ et $\dfrac{1}{f(x)}$.
- Oublier de préciser les ensembles : la même formule peut donner une bijection ou non.
- Composer dans le mauvais ordre : $g \circ f$ commence par $f$.
- Écrire que l’image d’un intervalle $[a\,;\,b]$ est toujours $[f(a)\,;\,f(b)]$.`,
  figures: {
    images: { titre: T`Image directe de $[-1\,;\,2]$ (en rouge) par la fonction carré.`, vue: [-3, 3, -0.8, 5.4], l: 340, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x, { c: 'g' }], [(x) => x * x, { c: 'b', de: -1, a: 2, e: 3.4 }]], objets: [['seg', -1, 0, 2, 0, { c: 'v', e: 5 }], ['seg', 0, 0, 0, 4, { c: 'r', e: 5 }], ['seg', 2, 0, 2, 4, { t: 1, c: 'g' }], ['seg', 0, 4, 2, 4, { t: 1, c: 'g' }], ['seg', -1, 0, -1, 1, { t: 1, c: 'g' }], ['pt', 2, 4, '', 'n', { c: 'b' }], ['pt', -1, 1, '', 'n', { c: 'b' }]] },
    sagittaux: { titre: 'Trois diagrammes : injection, surjection, bijection.', vue: [0, 21, -0.8, 6.4], l: 540, objets: [...sagittal(0, 'injective, non surjective', [[0, 0], [1, 2], [2, 3]], 3, 4), ...sagittal(7.2, 'surjective, non injective', [[0, 0], [1, 0], [2, 1], [3, 2]], 4, 3), ...sagittal(14.4, 'bijective', [[0, 1], [1, 0], [2, 2]], 3, 3)] },
    reciproque: { titre: T`$x \mapsto x^2$ sur $[0\,;\,+\infty[$ et sa réciproque $x \mapsto \sqrt x$ : courbes symétriques par rapport à $y = x$.`, vue: [-0.6, 5, -0.6, 5], l: 360, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x, { c: 'b', de: 0, nom: 'y = x²', en: 1.75, dx: -26, dy: -6 }], [(x) => Math.sqrt(x), { c: 'r', de: 0, nom: 'y = √x', en: 4, dy: 24 }], [(x) => x, { c: 'g', t: 1, nom: 'y = x', en: 4, dx: 24, dy: 12 }]], objets: [['pt', 1.5, 2.25, '', 'n', { c: 'b' }], ['pt', 2.25, 1.5, '', 'n', { c: 'r' }], ['seg', 1.5, 2.25, 2.25, 1.5, { t: 1, c: 'v' }]] },
  },
  essentiel: [
    ['d', 'Application', T`À chaque élément de $E$, elle associe un et un seul élément de $F$.`],
    ['d', 'Images d’une partie', T`$f(A)$ : ensemble des images des éléments de $A$ ; $f^{-1}(B)$ : ensemble des éléments dont l’image est dans $B$.`],
    ['v', 'Injective, surjective, bijective', T`Tout élément de $F$ a au plus un, au moins un, exactement un antécédent.`],
    ['p', 'Réciproque', T`$y = f(x) \iff x = f^{-1}(y)$ ; courbes symétriques par rapport à $y = x$ en repère orthonormé.`],
    ['f', 'Composée', T`$(g \circ f)(x) = g(f(x))$ : on applique $f$ d’abord.`],
  ],
  exemples: [
    X('Montrer une bijection et trouver sa réciproque', T`Soit $f : \mathbb R \setminus \{2\} \to \mathbb R \setminus \{3\}$, $f(x) = \dfrac{3x + 1}{x - 2}$. Montrer que $f$ est bijective et déterminer $f^{-1}$.`,
      T`Soit $y \neq 3$. $\dfrac{3x + 1}{x - 2} = y$ équivaut, pour $x \neq 2$, à $3x + 1 = yx - 2y$. ¶ $x(3 - y) = -2y - 1$, et comme $y \neq 3$ : $x = \dfrac{2y + 1}{y - 3}$. ¶ Cette valeur est différente de 2, car $2y + 1 = 2y - 6$ est impossible. ¶ L’équation a donc une solution unique.`,
      T`$f$ est bijective et $f^{-1}(x) = \dfrac{2x + 1}{x - 3}$, de $\mathbb R \setminus \{3\}$ dans $\mathbb R \setminus \{2\}$.`),
    X('Images directes et réciproques par le calcul', T`Soit $f : \mathbb R \to \mathbb R$, $f(x) = x^2 - 4x + 1$. Déterminer $f([0\,;\,3])$ et $f^{-1}(\{1\})$, puis $f^{-1}(]-\infty\,;\,-2])$.`,
      T`$f(x) = (x - 2)^2 - 3$ : décroissante sur $]-\infty\,;\,2]$, croissante ensuite, minimum $-3$ en 2. ¶ $f(0) = 1$, $f(2) = -3$, $f(3) = -2$ : $f([0\,;\,3]) = [-3\,;\,1]$. ¶ $f(x) = 1 \iff x(x - 4) = 0$ : $f^{-1}(\{1\}) = \{0\,;\,4\}$. ¶ $f(x) \leq -2 \iff (x - 2)^2 \leq 1 \iff 1 \leq x \leq 3$.`,
      T`$f([0\,;\,3]) = [-3\,;\,1]$, $f^{-1}(\{1\}) = \{0\,;\,4\}$, $f^{-1}(]-\infty\,;\,-2]) = [1\,;\,3]$.`),
    X('Choisir une restriction', T`L’application $f$ précédente est-elle bijective de $\mathbb R$ dans $\mathbb R$ ? Donner une restriction qui soit une bijection et sa réciproque.`,
      T`$f(0) = f(4) = 1$ : elle n’est pas injective. Le nombre $-5$ n’a pas d’antécédent : elle n’est pas surjective. ¶ Sur $[2\,;\,+\infty[$, $f$ est strictement croissante et prend une seule fois chaque valeur de $[-3\,;\,+\infty[$. ¶ $y = (x - 2)^2 - 3$ avec $x \geq 2$ donne $x - 2 = \sqrt{y + 3}$.`,
      T`La restriction de $f$ à $[2\,;\,+\infty[$ est une bijection sur $[-3\,;\,+\infty[$, de réciproque $x \mapsto 2 + \sqrt{x + 3}$.`),
  ],
  exercices: [
    C(1, T`L’application $f : \mathbb N \to \mathbb N$, $n \mapsto n + 1$ est :`, T`bijective ¶ injective mais pas surjective ¶ surjective mais pas injective ¶ ni injective ni surjective`, 1, '0 n’a pas d’antécédent dans ℕ ; deux entiers différents ont des images différentes.'),
    N(1, T`Soit $f(x) = 2x - 5$ et $g(x) = x^2$. Calculer $(g \circ f)(4)$.`, 9, T`$f(4) = 3$, puis $g(3) = 9$.`, { calc: () => (2 * 4 - 5) ** 2 }),
    N(1, T`Soit $f(x) = 4x + 7$, bijection de $\mathbb R$ dans $\mathbb R$. Calculer $f^{-1}(19)$.`, 3, T`$4x + 7 = 19$ donne $x = 3$.`, { calc: () => (19 - 7) / 4 }),
    C(1, T`Pour $f(x) = x^2$ sur $\mathbb R$, l’image directe de $[-3\,;\,1]$ est :`, T`$[1\,;\,9]$ ¶ $[0\,;\,9]$ ¶ $[-9\,;\,1]$ ¶ $[0\,;\,1]$`, 1, T`Le minimum 0 est atteint en 0, qui est dans l’intervalle.`),
    L(2, T`Pour chaque application, dire si elle est injective, surjective, bijective. Justifier.

1. $f : \mathbb R \to \mathbb R$, $f(x) = -3x + 2$
2. $g : \mathbb R \to [0\,;\,+\infty[$, $g(x) = \lvert x\rvert$
3. $h : [0\,;\,+\infty[\ \to \mathbb R$, $h(x) = \sqrt x$
4. $k : \mathbb Z \to \mathbb Z$, $k(n) = 2n$`,
      T`1. $-3x + 2 = y$ a une solution unique : **bijective**. ¶ 2. $g(-1) = g(1)$ : non injective ; tout $y \geq 0$ est l’image de $y$ : **surjective**. ¶ 3. $\sqrt x = \sqrt{x'}$ entraîne $x = x'$ : **injective** ; $-1$ n’a pas d’antécédent : non surjective. ¶ 4. $2n = 2n'$ entraîne $n = n'$ : **injective** ; 3 n’a pas d’antécédent : non surjective.`),
    N(2, T`Soit $f : \mathbb R \to \mathbb R$, $f(x) = x^2 - 6x + 5$. Combien d’éléments contient $f^{-1}(\{-3\,;\,-4\,;\,0\})$ ?`, 5, T`$f(x) = (x - 3)^2 - 4$. ¶ $f(x) = -4$ : une solution (3). $f(x) = -3$ : $(x - 3)^2 = 1$, deux solutions. $f(x) = 0$ : deux solutions (1 et 5). ¶ Au total 5.`, { calc: () => 1 + 2 + 2 }),
    L(2, T`Soit $f(x) = \dfrac{x}{x + 1}$ sur $\mathbb R \setminus \{-1\}$.

1. Quel réel n’a pas d’antécédent par $f$ ?
2. Montrer que $f$ réalise une bijection de $\mathbb R \setminus \{-1\}$ sur un ensemble à préciser.
3. Déterminer $f^{-1}$, puis calculer $f \circ f$ et son ensemble de définition.`,
      T`$\dfrac{x}{x + 1} = 1$ équivaut à $x = x + 1$, ce qui est impossible : **1** n’a pas d’antécédent. ¶ Pour $y \neq 1$ : $x = yx + y$, donc $x = \dfrac{y}{1 - y}$, unique et différent de −1. Bijection sur $\mathbb R \setminus \{1\}$. ¶ $f^{-1}(x) = \dfrac{x}{1 - x}$. $f(f(x)) = \dfrac{\frac{x}{x+1}}{\frac{x}{x+1} + 1} = \dfrac{x}{2x + 1}$, définie pour $x \neq -1$ et $x \neq -\dfrac12$.`),
    N(2, T`Dans une classe de 40 élèves, on est sûr que deux élèves au moins sont nés le même mois. D’après le principe des tiroirs, combien d’élèves au minimum sont nés le même mois ?`, 4, T`$40 = 12 \times 3 + 4$ : si chaque mois avait 3 élèves au plus, il y aurait 36 élèves au plus. ¶ Un mois compte donc au moins 4 élèves.`, { calc: () => Math.ceil(40 / 12) }),
    L(2, T`Soit $f$ et $g$ deux applications de $\mathbb R$ dans $\mathbb R$, $f(x) = ax + b$ avec $a \neq 0$ et $g(x) = 3x - 4$.

1. Trouver $a$ et $b$ pour que $f \circ g = g \circ f$ et $f(0) = 2$.
2. Vérifier avec $x = 1$.`,
      T`$f(g(x)) = 3ax - 4a + b$ et $g(f(x)) = 3ax + 3b - 4$. Il faut $-4a + b = 3b - 4$, soit $b = 2 - 2a$. ¶ $f(0) = b = 2$ donne $a = 0$, ce qui est **exclu** : il n’y a **pas de solution**. ¶ Si l’on prend par exemple $a = 2$ et $b = -2$, les deux applications commutent : $f(g(1)) = f(-1) = -4$ et $g(f(1)) = g(0) = -4$.`),
    L(3, T`Soit $f : [1\,;\,+\infty[\ \to \mathbb R$, $f(x) = x + \dfrac1x$.

1. Montrer que pour $x$ et $x'$ dans $[1\,;\,+\infty[$ : $f(x) - f(x') = (x - x')\left(1 - \dfrac{1}{xx'}\right)$.
2. En déduire que $f$ est injective.
3. Résoudre $f(x) = y$ dans $[1\,;\,+\infty[$ selon les valeurs de $y$. En déduire $f([1\,;\,+\infty[)$.
4. Définir une bijection à partir de $f$ et donner sa réciproque.`,
      T`$f(x) - f(x') = x - x' + \dfrac{x' - x}{xx'} = (x - x')\left(1 - \dfrac1{xx'}\right)$. ¶ Si $x \neq x'$, l’un des deux est strictement supérieur à 1, donc $xx' > 1$ et le second facteur n’est pas nul : $f(x) \neq f(x')$. ¶ $x^2 - yx + 1 = 0$ a des solutions si $y^2 \geq 4$, donc $y \geq 2$ ici ($x > 0$). Le produit des racines est 1 : une seule est supérieure ou égale à 1, $x = \dfrac{y + \sqrt{y^2 - 4}}{2}$. Donc $f([1\,;\,+\infty[) = [2\,;\,+\infty[$. ¶ $f$ est une bijection de $[1\,;\,+\infty[$ sur $[2\,;\,+\infty[$, de réciproque $x \mapsto \dfrac{x + \sqrt{x^2 - 4}}{2}$.`),
    L(3, T`**Coder un message.** On numérote les lettres de A (0) à Z (25). Pour coder, on remplace le numéro $n$ par le reste de la division de $5n + 8$ par 26.

1. Coder le mot DAKAR.
2. Montrer que deux lettres différentes ont des codes différents. (On pourra utiliser le fait que 26 et 5 n’ont pas de diviseur commun autre que 1.)
3. En déduire que le codage est une bijection de l’ensemble des 26 lettres dans lui-même.
4. Vérifier que l’on décode en prenant le reste de $21(m - 8)$ par 26. Décoder la lettre de code 15.
5. Pourquoi ne peut-on pas coder avec $2n + 8$ ?`,
      T`D = 3 : $15 + 8 = 23$ (X) ; A = 0 : 8 (I) ; K = 10 : 58, reste 6 (G) ; R = 17 : 93, reste 15 (P). DAKAR devient **XIGIP**. ¶ Si $5n + 8$ et $5n' + 8$ ont le même reste, 26 divise $5(n - n')$, donc divise $n - n'$ ; comme cette différence est comprise entre −25 et 25, elle est nulle. ¶ L’application est **injective** d’un ensemble de 26 éléments dans lui-même : les 26 codes sont tous atteints, elle est **bijective**. ¶ $21 \times 5 = 105 = 4 \times 26 + 1$ : multiplier par 21 annule la multiplication par 5. Pour $m = 15$ : $21 \times 7 = 147$, reste 17 : **R**. ¶ $2n + 8$ donne le même reste pour $n$ et $n + 13$ : A et N auraient le même code, ce n’est **pas injectif**.`),
  ],
  questions: [
    V('Une fonction constante sur ℝ est-elle injective ?', 'Non : tous les réels ont la même image.'),
    V(T`La courbe de $f^{-1}$ est-elle toujours symétrique de celle de $f$ par rapport à $y = x$ ?`, 'Oui, si le repère est orthonormé. Sinon la symétrie orthogonale ne convient plus.'),
    V('Comment rendre surjective une application qui ne l’est pas ?', T`On remplace l’ensemble d’arrivée par $f(E)$, l’ensemble des valeurs réellement prises.`),
    V('Comment rendre injective une application qui ne l’est pas ?', 'On restreint l’ensemble de départ à une partie où chaque valeur n’est prise qu’une fois, par exemple un intervalle où elle est strictement monotone.'),
  ],
  quiz: [
    Q('Une application est bijective si tout élément d’arrivée a :', T`au moins un antécédent ¶ au plus un antécédent ¶ exactement un antécédent ¶ deux antécédents`, 2, 'Elle est à la fois injective et surjective.'),
    Q(T`$(g \circ f)(x)$ signifie :`, T`$g(x) \times f(x)$ ¶ $f(g(x))$ ¶ $g(f(x))$ ¶ $g(x) + f(x)$`, 2, T`On applique $f$ d’abord.`),
    Q(T`Si $f(x) = 2x + 6$, alors $f^{-1}(x)$ vaut :`, T`$\dfrac{1}{2x + 6}$ ¶ $\dfrac x2 - 3$ ¶ $2x - 6$ ¶ $\dfrac x2 + 3$`, 1, T`$y = 2x + 6 \iff x = \dfrac{y - 6}{2}$.`),
    Q(T`$f^{-1}(\{0\})$ est l’ensemble :`, T`des inverses de 0 ¶ des solutions de $f(x) = 0$ ¶ vide ¶ égal à $f(0)$`, 1, 'C’est l’image réciproque d’un singleton.'),
    Q('Une application d’un ensemble de 6 éléments dans un ensemble de 5 éléments :', T`est toujours bijective ¶ peut être injective ¶ n’est jamais injective ¶ est toujours surjective`, 2, 'Deux éléments au moins ont la même image.'),
  ],
  controles: [
    ['codage', () => [3, 0, 10, 0, 17].map((n) => String.fromCharCode(65 + ((5 * n + 8) % 26))).join('') === 'XIGIP'],
    ['décodage', () => (21 * (15 - 8)) % 26 === 17],
  ],
});
