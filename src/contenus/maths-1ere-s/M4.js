// Mathématiques Première S, M4 : limites et continuité. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M4', {
  source: source('chapitre M4'),
  objectifs: T`
Donner un sens intuitif à la limite d’une fonction en un réel et à l’infini.
Calculer des limites avec les opérations et lever une forme indéterminée.
Interpréter une limite par une asymptote verticale ou horizontale.
Étudier la continuité d’une fonction en un réel et sur un intervalle.
Utiliser l’image d’un intervalle et le théorème de la bijection.`,
  prerequis: T`
Fonctions de référence et leurs courbes (Seconde, chapitre M8).
Factorisation et expression conjuguée (Seconde, chapitres M7 et M10).
Bijection et réciproque (chapitre M2).`,
  cours: T`
## 1. Limite en un réel
### Approche
Soit $f(x) = \dfrac{x^2 - 9}{x - 3}$, définie pour $x \neq 3$. Calculons quelques images pour $x$ proche de 3 :

| $x$ | 2,9 | 2,99 | 2,999 | 3,001 | 3,01 | 3,1 |
|---|---|---|---|---|---|---|
| $f(x)$ | 5,9 | 5,99 | 5,999 | 6,001 | 6,01 | 6,1 |

Quand $x$ se rapproche de 3, $f(x)$ se rapproche de 6, aussi près que l’on veut. On écrit :

$$\lim_{x \to 3} f(x) = 6$$

**Propriété admise.** Si $f$ est une fonction polynôme, rationnelle, irrationnelle ou trigonométrique usuelle **définie en $a$**, alors $\displaystyle\lim_{x \to a} f(x) = f(a)$.

**Unicité.** Quand elle existe, la limite est unique.

### Limite infinie, limite à gauche et à droite
Pour $x$ proche de 0 et positif, $\dfrac1x$ devient plus grand que tout nombre fixé ; pour $x$ proche de 0 et négatif, il devient plus petit que tout nombre fixé :

$$\lim_{x \to 0^+} \frac1x = +\infty \qquad \lim_{x \to 0^-} \frac1x = -\infty$$

La fonction n’a **pas de limite** en 0, car les limites à droite et à gauche sont différentes. En revanche $\displaystyle\lim_{x \to 0} \frac{1}{x^2} = +\infty$.

[[verticale]]

**Asymptote verticale.** Si $f(x)$ tend vers $+\infty$ ou $-\infty$ quand $x$ tend vers $a$ (d’un côté au moins), la droite $x = a$ est **asymptote verticale** à la courbe.

## 2. Limite à l’infini
| Fonction | en $+\infty$ | en $-\infty$ |
|---|---|---|
| $x^2$, $x^4$… (exposant pair) | $+\infty$ | $+\infty$ |
| $x$, $x^3$… (exposant impair) | $+\infty$ | $-\infty$ |
| $\sqrt x$ | $+\infty$ | non définie |
| $\dfrac1x$, $\dfrac1{x^2}$, $\dfrac{1}{x^n}$ | 0 | 0 |

**Asymptote horizontale.** Si $\displaystyle\lim_{x \to +\infty} f(x) = b$, la droite $y = b$ est **asymptote horizontale** à la courbe en $+\infty$ (de même en $-\infty$). La position s’obtient avec le signe de $f(x) - b$.

[[horizontale]]

## 3. Opérations sur les limites
Les règles sont les mêmes en un réel, à gauche, à droite et à l’infini. $\ell$ et $\ell'$ sont des réels.

**Somme.** $\ell + \ell'$ ; $\ell + \infty$ donne $\infty$ ; $(+\infty) + (+\infty)$ donne $+\infty$ ; $(+\infty) + (-\infty)$ : **indéterminé**.

**Produit.** $\ell\ell'$ ; $\ell \times \infty$ avec $\ell \neq 0$ donne $\infty$ (règle des signes) ; $\infty \times \infty$ donne $\infty$ ; $0 \times \infty$ : **indéterminé**.

**Quotient.** $\dfrac{\ell}{\ell'}$ si $\ell' \neq 0$ ; $\dfrac{\ell}{\infty}$ donne 0 ; $\dfrac{\ell}{0}$ avec $\ell \neq 0$ donne $\infty$, le signe s’obtient en étudiant celui du dénominateur ; $\dfrac00$ et $\dfrac\infty\infty$ : **indéterminés**.

### Lever une indétermination
**À l’infini.**
- Un **polynôme** a la même limite que son terme de plus haut degré.
- Une fonction **rationnelle** a la même limite que le quotient des termes de plus haut degré.

**En un réel, forme $\dfrac00$.** Pour un quotient de polynômes, $x - a$ se met en facteur en haut et en bas : on simplifie. Avec une racine carrée, on multiplie par l’**expression conjuguée**.

**Exemple.**

$$\frac{\sqrt{x + 1} - 2}{x - 3} = \frac{(\sqrt{x + 1} - 2)(\sqrt{x + 1} + 2)}{(x - 3)(\sqrt{x + 1} + 2)} = \frac{x - 3}{(x - 3)(\sqrt{x + 1} + 2)} = \frac{1}{\sqrt{x + 1} + 2}$$

La limite en 3 est donc $\dfrac14$.

## 4. Continuité
**Définition.** Une fonction $f$ définie en $a$ est **continue en $a$** si $\displaystyle\lim_{x \to a} f(x) = f(a)$. Elle est continue sur un intervalle si elle l’est en tout point de cet intervalle. Sa courbe se trace alors « sans lever le crayon ».

Quand $f$ est donnée par deux formules de part et d’autre de $a$, on vérifie que :

$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$$

[[saut]]

**Propriétés admises.** Les fonctions polynômes, rationnelles, racine carrée, valeur absolue, sinus et cosinus sont continues sur chaque intervalle de leur ensemble de définition. La somme, le produit, le quotient (si le dénominateur ne s’annule pas) et la composée de fonctions continues sont continues.

**Prolongement** (complément). Si $f$ n’est pas définie en $a$ mais a une limite **finie** $\ell$ en $a$, on peut la prolonger en posant $f(a) = \ell$ : la nouvelle fonction est continue en $a$.

## 5. Image d’un intervalle et bijection
**Théorème admis.** L’image d’un intervalle par une fonction continue est un intervalle.

**Théorème de la bijection (admis).** Si $f$ est **continue** et **strictement monotone** sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur l’intervalle $f(I)$. Sa réciproque est continue et a le même sens de variation.

| $I$ | $f$ strictement croissante | $f$ strictement décroissante |
|---|---|---|
| $[a\,;\,b]$ | $[f(a)\,;\,f(b)]$ | $[f(b)\,;\,f(a)]$ |
| $]a\,;\,b[$ | $\left]\displaystyle\lim_{a^+} f\,;\,\lim_{b^-} f\right[$ | $\left]\displaystyle\lim_{b^-} f\,;\,\lim_{a^+} f\right[$ |

**Conséquence.** Si $m$ appartient à $f(I)$, l’équation $f(x) = m$ a une solution **unique** dans $I$. En particulier, si $f(a)$ et $f(b)$ sont de signes contraires, $f(x) = 0$ a une solution unique dans $]a\,;\,b[$. On l’encadre par **balayage** ou par **dichotomie**.

[[dichotomie]]

## 6. Erreurs fréquentes
- Écrire que $\dfrac{\ell}{0}$ donne $+\infty$ sans étudier le signe du dénominateur.
- Remplacer un polynôme par son terme de plus haut degré pour une limite en un **réel**.
- Croire qu’une courbe ne coupe jamais son asymptote horizontale : cela peut arriver.
- Utiliser le théorème de la bijection sans citer la continuité et la stricte monotonie.`,
  figures: {
    verticale: { titre: T`$y = \dfrac1x$ : limites à gauche et à droite de 0 différentes ; l’axe des ordonnées est asymptote verticale.`, vue: [-4.4, 4.4, -4.4, 4.4], l: 360, axes: { px: 1, py: 1 }, courbes: [[(x) => 1 / x, { c: 'b' }]], objets: [['vec', 0.55, 2.4, 0.33, 3.6, '', { c: 'r' }], ['vec', -0.55, -2.4, -0.33, -3.6, '', { c: 'r' }], ['txt', 1.6, 3.2, 'vers +∞', { c: 'r' }], ['txt', -1.7, -3.2, 'vers −∞', { c: 'r' }]] },
    horizontale: { titre: T`$y = 2 + \dfrac{3}{x}$ : la droite $y = 2$ est asymptote horizontale en $+\infty$ et en $-\infty$.`, vue: [-8, 10, -3, 7], l: 440, axes: { px: 2, py: 1 }, courbes: [[(x) => 2 + 3 / x, { c: 'b' }]], objets: [['dr', 0, 2, 1, 2, { t: 1, c: 'r', nom: 'y = 2', k: 0.06, dy: 22 }]] },
    saut: { titre: 'À gauche, une fonction continue en 1 ; à droite, une fonction qui « saute » en 1.', vue: [-1.4, 8.8, -0.8, 4.4], l: 480, courbes: [[(x) => 1 + x * x, { c: 'b', de: -0.9, a: 1 }]], objets: [['vec', -1, 0, 3.6, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, -0.6, 0, 4.2, '', { c: 'n', e: 1.4 }], ['vec', 4.4, 0, 8.7, 0, '', { c: 'n', e: 1.4 }], ['vec', 5.2, -0.6, 5.2, 4.2, '', { c: 'n', e: 1.4 }], ['seg', 1, 2, 3, 3, { c: 'b', e: 2.4 }], ['pt', 1, 2, '', 'n', { c: 'b' }], ['seg', 4.6, 0.8, 6.2, 1.6, { c: 'r', e: 2.4 }], ['seg', 6.2, 2.8, 8.2, 3.8, { c: 'r', e: 2.4 }], ['pt', 6.2, 2.8, '', 'n', { c: 'r' }], ['cer', 6.2, 1.6, 0.1, { c: 'r', f: '#FFFFFF' }], ['txt', 1, -0.45, '1'], ['txt', 6.2, -0.45, '1'], ['seg', 1, 0, 1, 2, { t: 1, c: 'g' }], ['seg', 6.2, 0, 6.2, 2.8, { t: 1, c: 'g' }]] },
    dichotomie: { titre: T`$f(x) = x^3 + x - 3$ est continue et strictement croissante : une seule solution de $f(x) = 0$, entre 1 et 1,5.`, vue: [-0.6, 2, -4, 5], l: 360, h: 320, axes: { px: 1, py: 1 }, courbes: [[(x) => x ** 3 + x - 3, { c: 'b' }]], objets: [['pt', 1, -1, 'A', 'se', { c: 'r' }], ['pt', 1.5, 1.875, 'B', 'o', { c: 'r' }], ['pt', 1.2134, 0, 'α', 'no', { c: 'v' }]] },
  },
  essentiel: [
    ['r', 'Limites à l’infini', 'Un polynôme se comporte comme son terme de plus haut degré ; une fonction rationnelle, comme le quotient des termes de plus haut degré.'],
    ['v', 'Formes indéterminées', T`$(+\infty) + (-\infty)$, $0 \times \infty$, $\dfrac00$, $\dfrac\infty\infty$ : on transforme l’écriture.`],
    ['p', 'Asymptotes', T`$f(x) \to \pm\infty$ quand $x \to a$ : droite $x = a$. $f(x) \to b$ quand $x \to \pm\infty$ : droite $y = b$.`],
    ['d', 'Continuité en a', T`$\displaystyle\lim_{x \to a} f(x) = f(a)$.`],
    ['p', 'Théorème de la bijection', T`$f$ continue et strictement monotone sur $I$ : bijection de $I$ sur $f(I)$ ; $f(x) = m$ a une solution unique si $m \in f(I)$.`],
  ],
  exemples: [
    X('Toutes les limites d’une fonction rationnelle', T`Soit $f(x) = \dfrac{2x^2 + 1}{x^2 - 4}$. Déterminer les limites aux bornes de l’ensemble de définition et les asymptotes.`,
      T`$D_f = \mathbb R \setminus \{-2\,;\,2\}$. ¶ À l’infini : même limite que $\dfrac{2x^2}{x^2} = 2$. ¶ En 2 : le numérateur tend vers 9, le dénominateur vers 0. $x^2 - 4 < 0$ entre −2 et 2, positif à l’extérieur : limite $-\infty$ en $2^-$ et $+\infty$ en $2^+$. ¶ La fonction est paire : $+\infty$ en $-2^-$ et $-\infty$ en $-2^+$.`,
      T`Asymptotes : $x = 2$, $x = -2$ et $y = 2$ (en $+\infty$ et en $-\infty$).`),
    X('Lever une forme 0/0', T`Calculer $\displaystyle\lim_{x \to 2} \frac{x^2 + x - 6}{x^2 - 4}$.`,
      T`En 2, numérateur et dénominateur sont nuls. ¶ $x^2 + x - 6 = (x - 2)(x + 3)$ et $x^2 - 4 = (x - 2)(x + 2)$. ¶ Pour $x \neq 2$ : quotient égal à $\dfrac{x + 3}{x + 2}$.`,
      T`La limite est $\dfrac54$.`),
    X('Continuité avec un paramètre', T`$f(x) = x^2 + a$ si $x \leq 1$ et $f(x) = \dfrac{3x - 1}{x}$ si $x > 1$. Déterminer $a$ pour que $f$ soit continue en 1. L’est-elle alors sur $\mathbb R$ ?`,
      T`$f(1) = 1 + a$, c’est aussi la limite à gauche. ¶ À droite : $\dfrac{3 - 1}{1} = 2$. ¶ Il faut $1 + a = 2$, donc $a = 1$.`,
      T`$a = 1$. $f$ est polynôme sur $]-\infty\,;\,1]$ et rationnelle définie sur $]1\,;\,+\infty[$ : elle est alors continue sur $\mathbb R$.`),
    X('Encadrer une solution', T`Montrer que $x^3 + x - 3 = 0$ a une solution unique $\alpha$ dans $[1\,;\,1{,}5]$ et l’encadrer à 0,1 près.`,
      T`$f(x) = x^3 + x - 3$ est continue ; elle est strictement croissante, comme somme de deux fonctions strictement croissantes. ¶ $f(1) = -1$ et $f(1{,}5) = 1{,}875$ : 0 est dans $f([1\,;\,1{,}5])$, solution unique. ¶ $f(1{,}2) = 1{,}728 + 1{,}2 - 3 = -0{,}072$ et $f(1{,}3) = 2{,}197 + 1{,}3 - 3 = 0{,}497$.`,
      T`$1{,}2 < \alpha < 1{,}3$.`),
  ],
  exercices: [
    N(1, T`Calculer $\displaystyle\lim_{x \to 2} (3x^2 - 5x + 1)$.`, 3, T`La fonction est définie en 2 : $12 - 10 + 1 = 3$.`, { calc: () => 12 - 10 + 1 }),
    C(1, T`$\displaystyle\lim_{x \to -\infty} (-2x^3 + 5x)$ vaut :`, T`$-\infty$ ¶ $+\infty$ ¶ 0 ¶ −2`, 1, T`Même limite que $-2x^3$ ; $x^3 \to -\infty$ et $-2 < 0$.`),
    N(1, T`Calculer $\displaystyle\lim_{x \to +\infty} \frac{6x - 1}{2x + 5}$.`, 3, T`Même limite que $\dfrac{6x}{2x}$, soit 3.`, { calc: () => 6 / 2 }),
    C(1, T`La courbe de $f(x) = \dfrac{x + 1}{x - 5}$ a pour asymptotes :`, T`$x = 5$ et $y = 1$ ¶ $x = -1$ et $y = 5$ ¶ $x = 5$ et $y = 0$ ¶ $x = 1$ et $y = 5$`, 0, 'Le dénominateur s’annule en 5 et la limite à l’infini est 1.'),
    L(2, T`Calculer les limites suivantes :

1. $\displaystyle\lim_{x \to 1} \frac{x^3 - 1}{x - 1}$
2. $\displaystyle\lim_{x \to 4} \frac{\sqrt x - 2}{x - 4}$
3. $\displaystyle\lim_{x \to -1^+} \frac{2x + 5}{x + 1}$
4. $\displaystyle\lim_{x \to +\infty} \frac{3x + 2}{x^2 + 1}$`,
      T`$x^3 - 1 = (x - 1)(x^2 + x + 1)$ : limite **3**. ¶ $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$ : limite $\dfrac14$. ¶ Numérateur : 3 ; dénominateur : $0^+$. Limite $+\infty$. ¶ Même limite que $\dfrac3x$ : **0**.`),
    N(2, T`Calculer $\displaystyle\lim_{x \to 3} \frac{x^2 - 9}{x^2 - 5x + 6}$.`, 6, T`$\dfrac{(x - 3)(x + 3)}{(x - 3)(x - 2)} = \dfrac{x + 3}{x - 2}$, de limite $\dfrac61 = 6$.`, { calc: () => 6 / 1 }),
    N(2, T`$f(x) = 2x + b$ si $x < 3$ et $f(x) = x^2 - 4$ si $x \geq 3$. Pour quelle valeur de $b$ la fonction est-elle continue en 3 ?`, -1, T`$f(3) = 5$ ; limite à gauche $6 + b$. ¶ $6 + b = 5$ donne $b = -1$.`, { calc: () => 9 - 4 - 6 }),
    L(2, T`Soit $f(x) = \sqrt{x^2 + 4x} - x$ sur $]0\,;\,+\infty[$.

1. Quelle forme indéterminée apparaît en $+\infty$ ?
2. Montrer que $f(x) = \dfrac{4}{\sqrt{1 + \frac4x} + 1}$.
3. En déduire la limite et l’interpréter.`,
      T`$(+\infty) + (-\infty)$. ¶ Avec le conjugué : $f(x) = \dfrac{4x}{\sqrt{x^2 + 4x} + x}$, et pour $x > 0$, $\sqrt{x^2 + 4x} = x\sqrt{1 + \dfrac4x}$ ; on simplifie par $x$. ¶ $\dfrac4x \to 0$ : la limite est $\dfrac42 = 2$. La droite $y = 2$ est **asymptote horizontale** en $+\infty$.`),
    L(2, T`Soit $f(x) = \dfrac{\lvert x - 2\rvert}{x - 2}$.

1. Calculer les limites à gauche et à droite en 2.
2. Peut-on prolonger $f$ par continuité en 2 ?
3. Même question pour $g(x) = \dfrac{x^2 - 4}{x - 2}$.`,
      T`Si $x > 2$ : $f(x) = 1$ ; si $x < 2$ : $f(x) = -1$. ¶ **Non**, les limites sont différentes. ¶ $g(x) = x + 2$ pour $x \neq 2$ ; la limite est 4 : **oui**, en posant $g(2) = 4$.`),
    L(3, T`Soit $f(x) = \dfrac{2x - 3}{x + 1}$ sur $I = ]-1\,;\,+\infty[$.

1. Écrire $f(x) = 2 - \dfrac{5}{x + 1}$ et en déduire le sens de variation.
2. Calculer les limites aux bornes de $I$.
3. Montrer que $f$ est une bijection de $I$ sur un intervalle $J$ à préciser.
4. Déterminer $f^{-1}$ et ses limites aux bornes de $J$.`,
      T`$2(x + 1) - 5 = 2x - 3$. $x \mapsto \dfrac{5}{x + 1}$ est décroissante sur $I$, donc $f$ est **strictement croissante**. ¶ En $-1^+$ : $-\infty$ ; en $+\infty$ : 2. ¶ $f$ est continue et strictement croissante : bijection de $I$ sur $J = ]-\infty\,;\,2[$. ¶ $f^{-1}(x) = \dfrac{x + 3}{2 - x}$. En $-\infty$ : $-1$ ; en $2^-$ : $+\infty$.`),
    L(3, T`**Une citerne à dimensionner.** Une citerne a la forme d’un pavé de base carrée de côté $x$ (en mètres) et de hauteur $x + 1$. On veut un volume de 20 m³.

1. Montrer que $x$ est solution de $x^3 + x^2 - 20 = 0$.
2. Montrer que $f(x) = x^3 + x^2 - 20$ est continue et strictement croissante sur $[0\,;\,+\infty[$.
3. En déduire que le problème a une solution unique, située entre 2 et 3.
4. Donner un encadrement au centimètre par balayage.`,
      T`$x^2(x + 1) = 20$. ¶ $f$ est un polynôme, donc continue ; $x^3$ et $x^2$ sont strictement croissantes sur $[0\,;\,+\infty[$, leur somme aussi. ¶ $f(2) = 8 + 4 - 20 = -8$ et $f(3) = 27 + 9 - 20 = 16$ : 0 est entre les deux, la solution est **unique**. ¶ $f(2{,}4) = 13{,}824 + 5{,}76 - 20 = -0{,}416$ ; $f(2{,}5) = 1{,}875$ ; puis $f(2{,}41) \approx -0{,}19$, $f(2{,}42) \approx 0{,}03$ : **entre 2,41 m et 2,42 m**.`),
  ],
  questions: [
    V('Une fonction peut-elle avoir une limite en un réel où elle n’est pas définie ?', T`Oui, par exemple $\dfrac{x^2 - 9}{x - 3}$ en 3. On regarde ce qui se passe **près** de 3, pas en 3.`),
    V('Une fonction définie en a a-t-elle toujours une limite en a ?', 'Non : la partie entière est définie en 2, mais ses limites à gauche (1) et à droite (2) sont différentes.'),
    V('Pourquoi parle-t-on de forme « indéterminée » ?', T`Parce que la règle ne suffit pas : $\dfrac{x^2}{x}$, $\dfrac{x}{x^2}$ et $\dfrac{3x}{x}$ ont la même forme à l’infini, mais des limites différentes.`),
    V('La fonction inverse est-elle continue sur ℝ privé de 0 ?', T`Elle est continue sur chacun des deux intervalles. Mais $\mathbb R \setminus \{0\}$ n’est pas un intervalle : on ne peut pas y appliquer le théorème de la bijection d’un seul coup.`),
  ],
  quiz: [
    Q(T`$\displaystyle\lim_{x \to +\infty} (x^2 - 100x)$ vaut :`, T`$-\infty$ ¶ $+\infty$ ¶ 0 ¶ −100`, 1, T`Même limite que $x^2$.`),
    Q(T`Laquelle de ces formes n’est pas indéterminée ?`, T`$\dfrac00$ ¶ $0 \times \infty$ ¶ $\dfrac{1}{\infty}$ ¶ $\dfrac\infty\infty$`, 2, 'Elle donne 0.'),
    Q(T`Si $\displaystyle\lim_{x \to -\infty} f(x) = 4$, la courbe a pour asymptote :`, T`$x = 4$ ¶ $y = 4$ ¶ $y = 4x$ ¶ $x = -4$`, 1, 'C’est une asymptote horizontale en −∞.'),
    Q(T`$f$ est continue en $a$ si :`, T`$f(a)$ existe ¶ la limite en $a$ existe ¶ la limite en $a$ est égale à $f(a)$ ¶ $f$ est croissante`, 2, 'C’est la définition.'),
    Q(T`Une fonction continue et strictement décroissante sur $[1\,;\,3]$, avec $f(1) = 5$ et $f(3) = -2$ :`, T`ne s’annule pas ¶ s’annule une seule fois ¶ s’annule deux fois ¶ s’annule en 2`, 1, T`0 appartient à $[-2\,;\,5]$, qui est l’image de l’intervalle.`),
  ],
  controles: [
    ['balayage', () => 2.41 ** 3 + 2.41 ** 2 < 20 && 2.42 ** 3 + 2.42 ** 2 > 20],
    ['valeurs', () => [2.41 ** 3 + 2.41 ** 2 - 20, -0.19, 0.01]],
    ['alpha', () => [1.2134 ** 3 + 1.2134, 3, 0.001]],
  ],
});
