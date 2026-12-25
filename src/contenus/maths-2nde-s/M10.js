// Mathématiques Seconde S, M10 : polynômes et fractions rationnelles. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M10', {
  source: source('chapitre M10'),
  objectifs: T`
Reconnaître un polynôme, son degré et ses coefficients.
Utiliser l’égalité de deux polynômes pour identifier des coefficients.
Vérifier qu’un réel est un zéro d’un polynôme et factoriser par $(x - a)$.
Étudier le signe d’un polynôme et résoudre une inéquation.
Simplifier une fraction rationnelle, donner son ensemble de définition et étudier son signe.
Effectuer une division euclidienne et décomposer une fraction rationnelle.`,
  prerequis: T`
Développement, factorisation, identités remarquables (collège).
Équations du second degré et signe du trinôme (chapitre M9).
Ensemble de définition d’une fonction (chapitre M8).`,
  cours: T`
## 1. Polynômes : vocabulaire
Un **monôme** est une expression $ax^n$ avec $a$ réel et $n$ entier naturel. Un **polynôme** est une somme de monômes. Une fois réduit et ordonné :

$$P(x) = a_nx^n + a_{n-1}x^{n-1} + \cdots + a_1x + a_0 \qquad (a_n \neq 0)$$

- $n$ est le **degré** de $P$, noté $\deg P$ ; $a_n$ est le coefficient **dominant** ; $a_0$ est le terme constant.
- Un polynôme constant non nul est de degré 0. Le polynôme nul n’a pas de degré.

**Exemple.** $P(x) = 4x^3 - x + 7$ est de degré 3 ; le coefficient de $x^2$ est 0.

$\sqrt x + 1$, $\frac1x$ et $\lvert x\rvert$ ne sont **pas** des polynômes.

**Opérations.** $\deg(PQ) = \deg P + \deg Q$. Pour la somme, $\deg(P + Q)$ est au plus le plus grand des deux degrés : les termes dominants peuvent se simplifier.

## 2. Égalité de deux polynômes
**Propriété.** Deux polynômes réduits sont égaux si, et seulement si, ils ont le même degré et les mêmes coefficients.

C’est la méthode d’**identification**. Pour trouver $a$ et $b$ tels que $2x^2 + 5x - 3 = (x + 3)(ax + b)$ pour tout $x$, on développe le second membre : $ax^2 + (3a + b)x + 3b$. On identifie : $a = 2$, $3a + b = 5$ et $3b = -3$, donc $a = 2$ et $b = -1$.

## 3. Zéros et factorisation
Un réel $a$ est un **zéro** (ou une racine) de $P$ si $P(a) = 0$.

**Théorème.** $a$ est un zéro de $P$ si, et seulement si, $P(x)$ est factorisable par $(x - a)$ : il existe un polynôme $Q$, de degré $n - 1$, tel que $P(x) = (x - a)Q(x)$.

Un polynôme de degré $n$ a donc **au plus** $n$ zéros.

**Chercher un zéro.** Pour un polynôme à coefficients entiers, on essaie $1$, $-1$, $2$, $-2$, $3$, $-3$… : un zéro entier divise toujours le terme constant. Raccourcis : $P(1)$ est la somme des coefficients ; $P(-1)$ se calcule en changeant le signe des termes de degré impair.

**Trois méthodes** pour trouver $Q$, illustrées avec $P(x) = x^3 - 2x^2 - 5x + 6$, qui a pour zéro 1 (car $1 - 2 - 5 + 6 = 0$) :

1. **Identification** : $P(x) = (x - 1)(ax^2 + bx + c)$.
2. **Tableau de Horner** : on recopie le premier coefficient, puis on multiplie par $a$ et on ajoute le coefficient suivant.

| | $x^3$ | $x^2$ | $x$ | constante |
|---|---|---|---|---|
| Coefficients de $P$ | 1 | −2 | −5 | 6 |
| Produits par 1 | | 1 | −1 | −6 |
| Coefficients de $Q$ | **1** | **−1** | **−6** | reste **0** |

3. **Division euclidienne** (paragraphe 6).

On obtient $Q(x) = x^2 - x - 6 = (x + 2)(x - 3)$, donc $P(x) = (x - 1)(x + 2)(x - 3)$.

## 4. Signe d’un polynôme
On factorise, puis on dresse un **tableau de signes** avec une ligne par facteur. Pour $P(x) = (x - 1)(x + 2)(x - 3)$ :

| $x$ | $-\infty$ à $-2$ | $-2$ à $1$ | $1$ à $3$ | $3$ à $+\infty$ |
|---|---|---|---|---|
| $x + 2$ | − | + | + | + |
| $x - 1$ | − | − | + | + |
| $x - 3$ | − | − | − | + |
| $P(x)$ | **−** | **+** | **−** | **+** |

[[signe]]

Un trinôme sans racine garde le signe de son coefficient dominant : il ne change pas le signe du produit. Un facteur $(x - a)^2$ est positif et ne change pas non plus le signe.

## 5. Fractions rationnelles
Une **fraction rationnelle** est un quotient de deux polynômes $F(x) = \dfrac{A(x)}{B(x)}$, avec $B$ non nul. Elle est définie pour les réels tels que $B(x) \neq 0$.

- **Zéros de $F$** : les zéros de $A$ qui appartiennent à $D_F$.
- **Simplifier** : on factorise $A$ et $B$, puis on simplifie par les facteurs communs. L’ensemble de définition reste celui de **départ**.

**Exemple.** $F(x) = \dfrac{x^2 - 4}{x^2 - 5x + 6} = \dfrac{(x - 2)(x + 2)}{(x - 2)(x - 3)}$, avec $D_F = \mathbb{R} \setminus \{2\,;\,3\}$. Pour $x \in D_F$, $F(x) = \dfrac{x + 2}{x - 3}$. Le seul zéro est $-2$.

## 6. Division euclidienne
**Théorème (admis).** Soit $A$ et $B$ deux polynômes, $B$ non nul. Il existe un unique couple $(Q\,;\,R)$ tel que

$$A(x) = B(x) \times Q(x) + R(x) \qquad \text{avec } \deg R < \deg B \text{ ou } R = 0$$

On pose la division comme avec des entiers, en ordonnant suivant les puissances décroissantes.

**Exemple.** Division de $A(x) = 2x^3 - 3x^2 + 4x - 1$ par $B(x) = x^2 + 1$ :
1. $2x^3 \div x^2 = 2x$ ; on retire $2x(x^2 + 1)$ : il reste $-3x^2 + 2x - 1$.
2. $-3x^2 \div x^2 = -3$ ; on retire $-3(x^2 + 1)$ : il reste $2x + 2$.
3. $\deg(2x + 2) = 1 < 2$ : on s’arrête.

Donc $2x^3 - 3x^2 + 4x - 1 = (x^2 + 1)(2x - 3) + 2x + 2$.

**Division par $(x - a)$.** Le reste est une constante, égale à $P(a)$.

**Décomposition.** En divisant par $B(x)$ : $\dfrac{A(x)}{B(x)} = Q(x) + \dfrac{R(x)}{B(x)}$. Par exemple, $\dfrac{x^2 + 3x - 1}{x - 1} = x + 4 + \dfrac{3}{x - 1}$.

## 7. Erreurs fréquentes
- Simplifier des **termes** au lieu de facteurs : $\dfrac{x^2 + 3}{x^2 + 5}$ ne se simplifie pas.
- Donner l’ensemble de définition après simplification : la valeur 2 de l’exemple reste interdite.
- Oublier un coefficient nul dans le tableau de Horner : $x^3 - 8$ a pour coefficients $1, 0, 0, -8$.
- S’arrêter à un zéro trouvé sans factoriser complètement.`,
  figures: {
    signe: { titre: T`$P(x) = (x - 1)(x + 2)(x - 3)$ : la courbe coupe l’axe en chacun des zéros.`, vue: [-3, 4.4, -6, 10], l: 400, h: 330, axes: { px: 1, py: 2 }, courbes: [[(x) => (x - 1) * (x + 2) * (x - 3), {}]], objets: [['pt', -2, 0, '', 'n', { c: 'r' }], ['pt', 1, 0, '', 'n', { c: 'r' }], ['pt', 3, 0, '', 'n', { c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Zéro d’un polynôme', T`$a$ est un zéro de $P$ si $P(a) = 0$ ; alors $P(x) = (x - a)Q(x)$.`],
    ['p', 'Égalité', T`Deux polynômes réduits sont égaux s’ils ont les mêmes coefficients.`],
    ['m', 'Horner', T`On recopie le premier coefficient, on multiplie par $a$, on ajoute le coefficient suivant. La dernière case est $P(a)$.`],
    ['r', 'Fraction rationnelle', T`Donner $D_F$ avant de simplifier ; simplifier seulement par des facteurs.`],
    ['f', 'Division euclidienne', T`$A = BQ + R$ avec $\deg R < \deg B$ ; donc $\dfrac AB = Q + \dfrac RB$.`],
    ['p', 'Reste', T`Le reste de la division de $P(x)$ par $(x - a)$ est $P(a)$.`],
  ],
  exemples: [
    X('Factoriser et résoudre une inéquation', T`$P(x) = 2x^3 + 3x^2 - 11x - 6$. Vérifier que 2 est un zéro, factoriser $P(x)$, puis résoudre $P(x) > 0$.`,
      T`$P(2) = 16 + 12 - 22 - 6 = 0$. ¶ Horner avec 2 : $2$ ; $3 + 4 = 7$ ; $-11 + 14 = 3$ ; $-6 + 6 = 0$. Donc $P(x) = (x - 2)(2x^2 + 7x + 3)$. ¶ $\Delta = 49 - 24 = 25$ : racines $-3$ et $-\frac12$. $P(x) = (x - 2)(x + 3)(2x + 1)$. ¶ Signes : − avant $-3$, + entre $-3$ et $-\frac12$, − entre $-\frac12$ et 2, + après 2.`,
      T`$S = \left]-3\,;\,-\frac12\right[\ \cup\ ]2\,;\,+\infty[$.`),
    X('Décomposer une fraction rationnelle', T`$F(x) = \dfrac{x^2 - 3x + 5}{x - 2}$. Trouver $a$, $b$, $c$ tels que $F(x) = ax + b + \dfrac{c}{x - 2}$ pour tout $x \neq 2$.`,
      T`On met au même dénominateur : $\dfrac{(ax + b)(x - 2) + c}{x - 2} = \dfrac{ax^2 + (b - 2a)x - 2b + c}{x - 2}$. ¶ On identifie : $a = 1$ ; $b - 2a = -3$, donc $b = -1$ ; $-2b + c = 5$, donc $c = 3$.`,
      T`$F(x) = x - 1 + \dfrac{3}{x - 2}$. On retrouve $c = P(2) = 4 - 6 + 5 = 3$.`),
    X('Trouver un polynôme avec des conditions', T`Déterminer le polynôme $P$ de degré 2 tel que $P(0) = 3$, $P(1) = 0$ et $P(-1) = 10$.`,
      T`$P(x) = ax^2 + bx + c$ avec $c = P(0) = 3$. ¶ $P(1) = a + b + 3 = 0$ et $P(-1) = a - b + 3 = 10$. ¶ En ajoutant : $2a + 6 = 10$, donc $a = 2$, puis $b = -5$.`,
      T`$P(x) = 2x^2 - 5x + 3$.`),
  ],
  exercices: [
    N(1, T`Quel est le degré de $(x^2 - 1)(3x^3 + x - 4)$ ?`, 5, T`$\deg(PQ) = \deg P + \deg Q = 2 + 3 = 5$.`, { calc: () => 2 + 3 }),
    N(1, T`$P(x) = x^3 - 4x^2 + x + 1$. Calculer $P(-2)$.`, -25, T`$-8 - 16 - 2 + 1 = -25$.`, { calc: () => -8 - 16 - 2 + 1 }),
    C(1, T`Lequel de ces nombres est un zéro de $x^3 - 3x^2 - x + 3$ ?`, T`0 ¶ 2 ¶ 3 ¶ $-3$`, 2, T`$27 - 27 - 3 + 3 = 0$.`),
    C(1, T`L’ensemble de définition de $\dfrac{x - 1}{x^2 - x}$ est :`, T`$\mathbb{R} \setminus \{0\}$ ¶ $\mathbb{R} \setminus \{1\}$ ¶ $\mathbb{R} \setminus \{0\,;\,1\}$ ¶ $\mathbb{R}$`, 2, T`$x^2 - x = x(x - 1)$ s’annule en 0 et en 1. La valeur 1 reste interdite même si la fraction se simplifie en $\frac1x$.`),
    N(2, T`Quel est le reste de la division de $x^4 - 3x^2 + 2x - 5$ par $x - 2$ ?`, 3, T`Le reste est $P(2) = 16 - 12 + 4 - 5 = 3$.`, { calc: () => 16 - 12 + 4 - 5 }),
    N(2, T`Pour quelle valeur de $m$ le polynôme $x^3 + mx^2 - 4x + 3$ est-il factorisable par $(x - 3)$ ?`, -2, T`Il faut $P(3) = 0$ : $27 + 9m - 12 + 3 = 0$. ¶ $9m = -18$, donc $m = -2$.`, { calc: () => -18 / 9 }),
    L(2, T`$P(x) = x^3 - 6x^2 + 11x - 6$.

1. Trouver un zéro évident et factoriser $P(x)$ complètement.
2. Résoudre $P(x) \leq 0$.
3. En déduire les solutions de $(x^2)^3 - 6(x^2)^2 + 11x^2 - 6 = 0$.`,
      T`$1 - 6 + 11 - 6 = 0$ : 1 est un zéro. Horner : $1, -5, 6, 0$, donc $P(x) = (x - 1)(x^2 - 5x + 6)$, soit **$(x - 1)(x - 2)(x - 3)$**. ¶ Tableau de signes : $P$ est négatif avant 1, positif entre 1 et 2, négatif entre 2 et 3, positif après 3. **$S = ]-\infty\,;\,1] \cup [2\,;\,3]$**. ¶ On pose $X = x^2$ : $P(X) = 0$ donne $X \in \{1\,;\,2\,;\,3\}$. **$x \in \{-\sqrt3\,;\,-\sqrt2\,;\,-1\,;\,1\,;\,\sqrt2\,;\,\sqrt3\}$**.`),
    L(2, T`$F(x) = \dfrac{x^3 - x}{x^2 + x - 2}$.

1. Déterminer $D_F$.
2. Simplifier $F(x)$ et trouver ses zéros.
3. Étudier le signe de $F(x)$.`,
      T`$x^2 + x - 2 = (x - 1)(x + 2)$ : **$D_F = \mathbb{R} \setminus \{-2\,;\,1\}$**. ¶ $x^3 - x = x(x - 1)(x + 1)$, donc **$F(x) = \dfrac{x(x + 1)}{x + 2}$** pour $x \in D_F$. Zéros : **0 et $-1$**. ¶ $x(x + 1)$ est négatif entre $-1$ et 0, $x + 2$ est négatif avant $-2$. ¶ **$F(x) < 0$ sur $]-\infty\,;\,-2[$ et $]-1\,;\,0[$ ; $F(x) > 0$ sur $]-2\,;\,-1[$, $]0\,;\,1[$ et $]1\,;\,+\infty[$.**`),
    L(2, T`Effectuer la division euclidienne de $A(x) = x^4 - 2x^3 + x - 3$ par $B(x) = x^2 - x + 2$ et écrire $\dfrac{A(x)}{B(x)}$ sous forme décomposée.`,
      T`$x^4 \div x^2 = x^2$ ; $A - x^2B = -x^3 - 2x^2 + x - 3$. ¶ $-x^3 \div x^2 = -x$ ; il reste $-3x^2 + 3x - 3$. ¶ $-3x^2 \div x^2 = -3$ ; il reste $3$. ¶ **$A(x) = (x^2 - x + 2)(x^2 - x - 3) + 3$** et **$\dfrac{A(x)}{B(x)} = x^2 - x - 3 + \dfrac{3}{x^2 - x + 2}$**. ¶ Contrôle en $x = 0$ : $2 \times (-3) + 3 = -3 = A(0)$.`),
    L(3, T`$P(x) = 2x^4 - 3x^3 - 9x^2 - x + 3$.

1. Montrer que $-1$ et 3 sont des zéros de $P$.
2. En déduire une factorisation $P(x) = (x + 1)(x - 3)Q(x)$ et déterminer $Q$.
3. Résoudre $P(x) < 0$.`,
      T`$P(-1) = 2 + 3 - 9 + 1 + 3 = 0$ et $P(3) = 162 - 81 - 81 - 3 + 3 = 0$. ¶ Horner avec $-1$ : $2, -5, -4, 3, 0$. Puis avec 3 sur $2, -5, -4, 3$ : $2, 1, -1, 0$. **$Q(x) = 2x^2 + x - 1$**. ¶ $\Delta = 1 + 8 = 9$ : racines $-1$ et $\frac12$. $Q(x) = (x + 1)(2x - 1)$ et $P(x) = (x + 1)^2(x - 3)(2x - 1)$. ¶ $(x + 1)^2 \geq 0$ : le signe est celui de $(x - 3)(2x - 1)$, négatif entre $\frac12$ et 3. **$S = \left]\frac12\,;\,3\right[$** ($-1$ n’est pas dans cet intervalle).`),
    L(3, T`1. Trouver deux réels $a$ et $b$ tels que, pour tout $x$ différent de 0 et $-1$, $\dfrac{1}{x(x + 1)} = \dfrac ax + \dfrac{b}{x + 1}$.
2. En déduire la valeur de $S = \dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dfrac{1}{3 \times 4} + \cdots + \dfrac{1}{99 \times 100}$.`,
      T`$\dfrac ax + \dfrac{b}{x + 1} = \dfrac{(a + b)x + a}{x(x + 1)}$. On identifie : $a + b = 0$ et $a = 1$. **$a = 1$ et $b = -1$.** ¶ Donc $\dfrac{1}{n(n + 1)} = \dfrac1n - \dfrac{1}{n + 1}$. ¶ $S = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac{1}{99} - \frac{1}{100}\right)$ : tous les termes intermédiaires s’annulent. ¶ **$S = 1 - \frac{1}{100} = 0{,}99$**.`),
    L(3, T`**Problème : une boîte sans couvercle.** On découpe un carré de côté $x$ (en dm) à chaque coin d’une plaque de tôle carrée de 6 dm de côté, puis on relève les bords pour former une boîte.

1. Montrer que le volume est $V(x) = 4x^3 - 24x^2 + 36x$ pour $0 < x < 3$.
2. Vérifier que $V(1) = 16$ et factoriser $V(x) - 16$.
3. En déduire que le volume ne peut pas dépasser 16 dm³. Pour quelle découpe est-il maximal ?`,
      T`Le fond est un carré de côté $6 - 2x$ et la hauteur est $x$ : $V(x) = x(6 - 2x)^2 = x(36 - 24x + 4x^2)$, soit **$4x^3 - 24x^2 + 36x$**. ¶ $V(1) = 4 - 24 + 36 = 16$. $V(x) - 16 = 4(x^3 - 6x^2 + 9x - 4)$. 1 est un zéro ; Horner : $1, -5, 4, 0$. ¶ $x^2 - 5x + 4 = (x - 1)(x - 4)$, donc **$V(x) - 16 = 4(x - 1)^2(x - 4)$**. ¶ Pour $0 < x < 3$, $x - 4 < 0$ et $(x - 1)^2 \geq 0$ : $V(x) - 16 \leq 0$. **Le volume maximal est 16 dm³, obtenu pour $x = 1$ dm.**`),
  ],
  questions: [
    V('Pourquoi un polynôme de degré 3 a-t-il au plus trois zéros ?', T`Chaque zéro $a$ permet de mettre $(x - a)$ en facteur. Avec quatre zéros différents, le produit aurait un degré au moins égal à 4.`),
    V('Pourquoi ne peut-on pas simplifier $\\dfrac{x + 5}{x}$ par $x$ ?', T`$x$ n’est pas un facteur du numérateur, c’est un terme. On peut seulement écrire $\dfrac{x + 5}{x} = 1 + \dfrac5x$.`),
    V('Comment contrôler rapidement une factorisation ?', T`On compare les coefficients dominants et les termes constants, puis on calcule les deux expressions pour une valeur simple de $x$, par exemple $x = 0$ ou $x = 1$.`),
    V('Quel est le lien entre Horner et la valeur $P(a)$ ?', T`La dernière case du tableau est le reste de la division par $(x - a)$, donc $P(a)$. Si elle vaut 0, $a$ est un zéro.`),
  ],
  quiz: [
    Q(T`Laquelle de ces expressions est un polynôme ?`, T`$\frac{1}{x} + 2$ ¶ $\sqrt x - 1$ ¶ $x^2 - \sqrt3\,x + 1$ ¶ $\lvert x\rvert + x^2$`, 2, T`$\sqrt3$ est un coefficient réel : c’est permis.`),
    Q(T`$P(x) = 5x^3 - 2x^2 - 3$. $P(1)$ vaut :`, T`6 ¶ 0 ¶ $-3$ ¶ 10`, 1, T`$5 - 2 - 3 = 0$ : 1 est un zéro.`),
    Q(T`Si $P(x) = (x - 4)Q(x) + 7$, alors $P(4)$ vaut :`, T`0 ¶ 4 ¶ 7 ¶ 28`, 2, T`Le premier terme s’annule pour $x = 4$.`),
    Q(T`$\dfrac{x^2 - 9}{x + 3}$, pour $x \neq -3$, est égal à :`, T`$x + 3$ ¶ $x - 3$ ¶ $x - 9$ ¶ $x^2 - 3$`, 1, T`$x^2 - 9 = (x - 3)(x + 3)$.`),
    Q(T`Le quotient de $x^3 - 1$ par $x - 1$ est :`, T`$x^2 + 1$ ¶ $x^2 - x + 1$ ¶ $x^2 + x + 1$ ¶ $x^2 - 1$`, 2, T`Horner avec 1 : $1, 1, 1, 0$.`),
    Q(T`Le polynôme $(x + 1)^2(x - 2)$ est strictement négatif :`, T`sur $]-1\,;\,2[$ seulement ¶ pour $x < 2$ et $x \neq -1$ ¶ pour $x > 2$ ¶ jamais`, 1, T`Le carré est positif ; il ne reste que le signe de $x - 2$.`),
  ],
  controles: [
    ['division du cours', () => [0, 1, 2, 5].every((x) => (x * x + 1) * (2 * x - 3) + 2 * x + 2 === 2 * x ** 3 - 3 * x * x + 4 * x - 1)],
    ['division de l’exercice', () => [0, 1, 2, -3].every((x) => (x * x - x + 2) * (x * x - x - 3) + 3 === x ** 4 - 2 * x ** 3 + x - 3)],
    ['factorisation du degré 4', () => [0, 1, 2, -2].every((x) => (x + 1) ** 2 * (x - 3) * (2 * x - 1) === 2 * x ** 4 - 3 * x ** 3 - 9 * x * x - x + 3)],
    ['somme télescopique', () => [Array.from({ length: 99 }, (_, i) => 1 / ((i + 1) * (i + 2))).reduce((a, b) => a + b), 0.99, 1e-9]],
  ],
});
