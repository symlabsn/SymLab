// Mathématiques Première S, M6 : étude et représentation graphique de fonctions. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M6', {
  source: source('chapitre M6'),
  objectifs: T`
Mener l’étude complète d’une fonction polynôme, rationnelle, irrationnelle simple ou trigonométrique.
Réduire l’ensemble d’étude avec la parité, un centre, un axe ou la période.
Reconnaître et démontrer une asymptote oblique.
Tracer soigneusement une courbe avec ses tangentes et ses asymptotes.
Résoudre graphiquement une équation ou une inéquation, avec ou sans paramètre.`,
  prerequis: T`
Éléments de symétrie d’une courbe (chapitre M3).
Limites, asymptotes verticales et horizontales (chapitre M4).
Dérivée et sens de variation (chapitre M5).`,
  cours: T`
## 1. Plan d’étude d’une fonction
1. **Ensemble de définition.**
2. **Réduction de l’ensemble d’étude** : parité, période, axe ou centre de symétrie.
3. **Limites** aux bornes de l’ensemble d’étude et asymptotes.
4. **Dérivée**, son signe, sens de variation.
5. **Tableau de variation** complet : valeurs aux extremums et limites.
6. **Points utiles** : intersections avec les axes, tangentes particulières.
7. **Tracé**, dans l’ordre : axes, asymptotes, points remarquables, tangentes horizontales, puis courbe.

**Réduire l’ensemble d’étude.**

| Propriété | On étudie sur | On complète par |
|---|---|---|
| paire | $D_f \cap [0\,;\,+\infty[$ | symétrie d’axe $(Oy)$ |
| impaire | $D_f \cap [0\,;\,+\infty[$ | symétrie de centre $O$ |
| période $T$ | un intervalle de longueur $T$ | translations de vecteurs $kT\,\vec i$ |
| axe $x = a$ ou centre $\Omega(a\,;\,b)$ | $D_f \cap [a\,;\,+\infty[$ | la symétrie correspondante |

## 2. Branches infinies
On a déjà vu les asymptotes verticales et horizontales. Quand $f(x)$ tend vers l’infini lorsque $x$ tend vers l’infini, la courbe peut se rapprocher d’une droite oblique.

**Asymptote oblique.** La droite $(\Delta) : y = ax + b$ est asymptote à $(\mathcal C_f)$ en $+\infty$ si :

$$\lim_{x \to +\infty} [f(x) - (ax + b)] = 0$$

(de même en $-\infty$). Si $f(x) = ax + b + \varphi(x)$ avec $\varphi(x) \to 0$, l’asymptote se lit directement. Le signe de $f(x) - (ax + b)$ donne la **position** de la courbe par rapport à la droite.

**Méthode pour une fonction rationnelle.** Si le degré du numérateur dépasse de 1 celui du dénominateur, on fait la division : $\dfrac{x^2 - x + 1}{x - 2} = x + 1 + \dfrac{3}{x - 2}$.

[[oblique]]

**Vocabulaire** (complément). Si $\dfrac{f(x)}{x}$ tend vers $\pm\infty$, la courbe a une **branche parabolique** de direction $(Oy)$ : c’est le cas de $x^2$ et de $x^3$. Si $\dfrac{f(x)}{x}$ tend vers 0, la direction est $(Ox)$ : c’est le cas de $\sqrt x$.

## 3. Fonctions polynômes de degré 2 ou 3
Elles sont définies, continues et dérivables sur $\mathbb R$ ; pas d’asymptote. La courbe d’une fonction de degré 3 a toujours un **centre de symétrie**, au point d’abscisse $-\dfrac{b}{3a}$ si $f(x) = ax^3 + bx^2 + cx + d$.

## 4. Fonctions rationnelles : un exemple complet
$f(x) = \dfrac{x^2 - x + 1}{x - 2}$.

- $D_f = \mathbb R \setminus \{2\}$ et $f(x) = x + 1 + \dfrac{3}{x - 2}$.
- Limites : $-\infty$ en $-\infty$ et en $2^-$ ; $+\infty$ en $2^+$ et en $+\infty$. Asymptotes : $x = 2$ et $y = x + 1$.
- $f'(x) = 1 - \dfrac{3}{(x - 2)^2} = \dfrac{(x - 2)^2 - 3}{(x - 2)^2}$, nulle pour $x = 2 \pm \sqrt3$.
- $f$ est croissante sur $]-\infty\,;\,2 - \sqrt3]$, décroissante sur $[2 - \sqrt3\,;\,2[$ et $]2\,;\,2 + \sqrt3]$, croissante sur $[2 + \sqrt3\,;\,+\infty[$.
- Extremums relatifs : $3 - 2\sqrt3 \approx -0{,}46$ et $3 + 2\sqrt3 \approx 6{,}46$.
- Le point $\Omega(2\,;\,3)$, intersection des asymptotes, est centre de symétrie.

## 5. Fonctions irrationnelles simples
**Exemple.** $f(x) = \sqrt{x^2 - 4x}$, définie pour $x \leq 0$ ou $x \geq 4$. La droite $x = 2$ est axe de symétrie : on étudie sur $[4\,;\,+\infty[$.

- $f'(x) = \dfrac{x - 2}{\sqrt{x^2 - 4x}} > 0$ sur $]4\,;\,+\infty[$ : $f$ est croissante.
- En 4, le taux d’accroissement tend vers $+\infty$ : **tangente verticale**.
- $f(x) - (x - 2) = \dfrac{-4}{\sqrt{x^2 - 4x} + x - 2} \to 0$ : la droite $y = x - 2$ est asymptote en $+\infty$, et la courbe est au-dessous.

[[irrationnelle]]

(La dérivée de $\sqrt u$, soit $\dfrac{u'}{2\sqrt u}$, est donnée dans les énoncés.)

## 6. Fonctions trigonométriques
**Sinus et cosinus.** Période $2\pi$ ; sinus est impaire, cosinus est paire : on étudie sur $[0\,;\,\pi]$, puis on complète par symétrie et translation.

[[sinus]]

**Fonction $x \mapsto a\sin(\omega x + \varphi)$**, avec $\omega > 0$ : période $T = \dfrac{2\pi}{\omega}$, valeurs entre $-\lvert a\rvert$ et $\lvert a\rvert$. On la rencontre en physique : tension du secteur, son, oscillations.

**Tangente.** $\tan x = \dfrac{\sin x}{\cos x}$, définie si $x \neq \dfrac\pi2 + k\pi$, impaire, de période $\pi$. Sa dérivée est $1 + \tan^2 x = \dfrac{1}{\cos^2 x} > 0$ : elle est croissante sur $\left]-\dfrac\pi2\,;\,\dfrac\pi2\right[$. Les droites $x = \dfrac\pi2 + k\pi$ sont asymptotes.

## 7. Exploiter la courbe
- $f(x) = m$ : on fait glisser une droite **horizontale**.
- $f(x) = ax + m$ : on fait glisser une droite de coefficient directeur $a$, en repérant les tangentes parallèles.
- $f(x) \geq g(x)$ : on compare la position des deux courbes.

**Erreurs fréquentes**
- Tracer une courbe qui recoupe son asymptote verticale : c’est impossible.
- Oublier les limites dans le tableau, ou relier deux branches séparées par une valeur interdite.
- Annoncer une asymptote oblique sans démontrer que la différence tend vers 0.
- Oublier les tangentes horizontales aux extremums.`,
  figures: {
    oblique: { titre: T`$y = x + 1 + \dfrac{3}{x - 2}$, ses asymptotes $x = 2$ et $y = x + 1$, son centre $\Omega(2\,;\,3)$.`, vue: [-5, 10, -6, 12], l: 420, axes: { px: 2, py: 2 }, courbes: [[(x) => x + 1 + 3 / (x - 2), { c: 'b' }]], objets: [['dr', 2, 0, 2, 1, { t: 1, c: 'g', nom: 'x = 2', k: 0.04, dx: 26 }], ['dr', 0, 1, 1, 2, { t: 1, c: 'r', nom: 'y = x + 1', k: 0.16, dx: -10, dy: -22 }], ['pt', 2, 3, 'Ω', 'o', { c: 'r' }], ['pt', 2 + Math.sqrt(3), 3 + 2 * Math.sqrt(3), '', 'n', { c: 'v' }], ['pt', 2 - Math.sqrt(3), 3 - 2 * Math.sqrt(3), '', 'n', { c: 'v' }]] },
    irrationnelle: { titre: T`$y = \sqrt{x^2 - 4x}$ : tangentes verticales en 0 et 4, asymptotes obliques $y = x - 2$ et $y = -x + 2$.`, vue: [-4, 8, -2.4, 6], l: 440, axes: { px: 2, py: 2 }, courbes: [[(x) => Math.sqrt(x * x - 4 * x), { c: 'b', a: 0 }], [(x) => Math.sqrt(x * x - 4 * x), { c: 'b', de: 4 }]], objets: [['dr', 2, 0, 3, 1, { t: 1, c: 'r' }], ['dr', 2, 0, 1, 1, { t: 1, c: 'r' }], ['vec', 4, 0, 4, 1.5, '', { c: 'v' }], ['vec', 0, 0, 0, 1.5, '', { c: 'v' }]] },
    sinus: { titre: T`Courbes de sinus (bleu) et de cosinus (orange) ; graduations en radians, $\pi \approx 3{,}14$.`, vue: [-6.6, 6.9, -1.9, 1.9], l: 540, axes: { px: 1, py: 1 }, courbes: [[Math.sin, { c: 'b' }], [Math.cos, { c: 'o' }]], objets: [['pt', Math.PI, 0, 'π', 'ne', { c: 'b' }], ['pt', -Math.PI, 0, '−π', 'no', { c: 'b' }], ['pt', 2 * Math.PI, 0, '2π', 'ne', { c: 'b' }]] },
  },
  essentiel: [
    ['m', 'Plan d’étude', 'Définition, symétries ou période, limites et asymptotes, dérivée, tableau, points utiles, tracé.'],
    ['d', 'Asymptote oblique', T`$y = ax + b$ est asymptote en $+\infty$ si $f(x) - (ax + b) \to 0$ ; le signe de cette différence donne la position.`],
    ['p', 'Sinus et cosinus', T`Période $2\pi$ ; $a\sin(\omega x + \varphi)$ a pour période $\dfrac{2\pi}{\omega}$.`],
    ['f', 'Tangente', T`$(\tan x)' = 1 + \tan^2 x = \dfrac{1}{\cos^2 x}$ ; période $\pi$.`],
    ['m', 'Équation avec paramètre', T`Compter les points communs à la courbe et à la droite $y = m$, à partir du tableau de variation.`],
  ],
  exemples: [
    X('Étude d’une fonction de degré 3', T`Étudier et tracer $f(x) = \dfrac13x^3 - x^2 + 1$. Montrer que $\Omega\left(1\,;\,\dfrac13\right)$ est centre de symétrie.`,
      T`$f'(x) = x^2 - 2x = x(x - 2)$ : croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2]$, croissante sur $[2\,;\,+\infty[$. ¶ $f(0) = 1$, $f(2) = \dfrac83 - 4 + 1 = -\dfrac13$ ; limites $-\infty$ et $+\infty$. ¶ $f(1 + h) = \dfrac{1 + 3h + 3h^2 + h^3}{3} - 1 - 2h - h^2 + 1 = \dfrac{h^3}{3} - h + \dfrac13$ ; $f(1 + h) + f(1 - h) = \dfrac23$.`,
      T`$\Omega$ est centre de symétrie. La tangente en $\Omega$ a pour pente $f'(1) = -1$. L’équation $f(x) = 0$ a trois solutions, car 0 est entre $-\dfrac13$ et 1.`),
    X('Trouver une asymptote oblique', T`$f(x) = \dfrac{2x^2 + 3x - 1}{x + 2}$. Écrire $f(x) = ax + b + \dfrac{c}{x + 2}$ et en déduire les asymptotes et la position.`,
      T`$2x^2 + 3x - 1 = 2x(x + 2) - x - 1 = 2x(x + 2) - (x + 2) + 1$. ¶ $f(x) = 2x - 1 + \dfrac{1}{x + 2}$. ¶ $\dfrac{1}{x + 2} \to 0$ à l’infini ; en $-2$, limites $-\infty$ à gauche et $+\infty$ à droite.`,
      T`Asymptotes $y = 2x - 1$ et $x = -2$. La courbe est au-dessus de l’oblique pour $x > -2$ et au-dessous pour $x < -2$.`),
    X('Une fonction trigonométrique', T`Étudier $f(x) = \cos 2x - 2\cos x$ sur $[0\,;\,\pi]$.`,
      T`$f'(x) = -2\sin 2x + 2\sin x = -4\sin x\cos x + 2\sin x = 2\sin x\,(1 - 2\cos x)$. ¶ Sur $]0\,;\,\pi[$, $\sin x > 0$ ; $1 - 2\cos x > 0$ si $\cos x < \dfrac12$, soit $x > \dfrac\pi3$. ¶ $f(0) = -1$, $f\left(\dfrac\pi3\right) = -\dfrac12 - 1 = -\dfrac32$, $f(\pi) = 1 + 2 = 3$.`,
      T`$f$ décroît de $-1$ à $-\dfrac32$ sur $\left[0\,;\,\dfrac\pi3\right]$, puis croît jusqu’à 3. Elle est paire et de période $2\pi$ : on complète la courbe par symétrie et translation.`),
  ],
  exercices: [
    C(1, T`La courbe de $f(x) = 3x - 2 + \dfrac{5}{x^2}$ a pour asymptote oblique :`, T`$y = 3x$ ¶ $y = 3x - 2$ ¶ $y = 5x$ ¶ $y = -2$`, 1, T`$\dfrac{5}{x^2} \to 0$ à l’infini.`),
    N(1, T`Quelle est la période de $x \mapsto \sin(4\pi x)$ ?`, 0.5, T`$T = \dfrac{2\pi}{4\pi} = 0{,}5$.`, { calc: () => (2 * Math.PI) / (4 * Math.PI) }),
    N(1, T`Le centre de symétrie de la courbe de $f(x) = x^3 - 9x^2 + 5$ a pour abscisse :`, 3, T`$-\dfrac{b}{3a} = \dfrac{9}{3} = 3$.`, { calc: () => 9 / 3 }),
    C(1, T`Une fonction paire et de période $2\pi$ s’étudie sur :`, T`$[0\,;\,2\pi]$ ¶ $[0\,;\,\pi]$ ¶ $\mathbb R$ ¶ $\left[0\,;\,\dfrac\pi2\right]$`, 1, T`On prend $[-\pi\,;\,\pi]$, puis la moitié positive.`),
    L(2, T`Étudier $f(x) = -x^3 + 3x + 2$ : parité éventuelle, limites, variations, points d’intersection avec les axes. Discuter le nombre de solutions de $f(x) = m$.`,
      T`Ni paire ni impaire ; centre $(0\,;\,2)$, car $f(x) - 2$ est impaire. ¶ Limites $+\infty$ en $-\infty$ et $-\infty$ en $+\infty$. $f'(x) = 3(1 - x)(1 + x)$ : décroissante, croissante sur $[-1\,;\,1]$, décroissante ; $f(-1) = 0$, $f(1) = 4$. ¶ $f(x) = (x + 1)^2(2 - x)$ : points $(-1\,;\,0)$, $(2\,;\,0)$ et $(0\,;\,2)$. ¶ $m < 0$ ou $m > 4$ : 1 solution ; $m = 0$ ou $m = 4$ : 2 ; $0 < m < 4$ : 3.`),
    N(2, T`$f(x) = \dfrac{x^2 + 4}{x}$ sur $]0\,;\,+\infty[$. Quel est son minimum ?`, 4, T`$f(x) = x + \dfrac4x$, $f'(x) = \dfrac{x^2 - 4}{x^2}$, nulle en 2. ¶ $f(2) = 2 + 2 = 4$.`, { calc: () => 2 + 4 / 2 }),
    L(2, T`Étudier $f(x) = \dfrac{x}{x^2 + 1}$ : parité, limites, variations, tangente à l’origine et position de la courbe par rapport à cette tangente.`,
      T`Impaire, définie sur $\mathbb R$. ¶ Limite 0 en $\pm\infty$ : l’axe des abscisses est asymptote. ¶ $f'(x) = \dfrac{1 - x^2}{(x^2 + 1)^2}$ : croissante sur $[-1\,;\,1]$, décroissante ailleurs ; $f(1) = \dfrac12$, $f(-1) = -\dfrac12$. ¶ Tangente à l’origine : $y = x$. $f(x) - x = \dfrac{-x^3}{x^2 + 1}$ : courbe au-dessus pour $x < 0$, au-dessous pour $x > 0$.`),
    L(2, T`Étudier $f(x) = \sin x - \sqrt3\,\cos x$ sur $[0\,;\,2\pi]$ en utilisant l’égalité $f(x) = 2\sin\left(x - \dfrac\pi3\right)$, que l’on démontrera.`,
      T`$2\sin\left(x - \dfrac\pi3\right) = 2\left(\dfrac12\sin x - \dfrac{\sqrt3}{2}\cos x\right) = \sin x - \sqrt3\cos x$. ¶ $f'(x) = 2\cos\left(x - \dfrac\pi3\right)$, nulle pour $x = \dfrac{5\pi}{6}$ et $x = \dfrac{11\pi}{6}$. ¶ $f(0) = -\sqrt3$ ; croissante jusqu’à $f\left(\dfrac{5\pi}{6}\right) = 2$ ; décroissante jusqu’à $f\left(\dfrac{11\pi}{6}\right) = -2$ ; croissante jusqu’à $f(2\pi) = -\sqrt3$. La courbe est celle de $2\sin x$ décalée de $\dfrac\pi3$ vers la droite.`),
    L(3, T`Soit $f(x) = \dfrac{x^2 - 2x + 4}{x - 2}$ et $(\mathcal C)$ sa courbe.

1. Déterminer $a$, $b$, $c$ tels que $f(x) = ax + b + \dfrac{c}{x - 2}$.
2. Montrer que $(\mathcal C)$ a deux asymptotes et préciser sa position par rapport à l’oblique.
3. Dresser le tableau de variation.
4. Montrer que le point d’intersection des asymptotes est centre de symétrie.
5. Discuter graphiquement, puis par le calcul, le nombre de solutions de $x^2 - (m + 2)x + 2m + 4 = 0$.`,
      T`$x^2 - 2x + 4 = x(x - 2) + 4$ : $f(x) = x + \dfrac{4}{x - 2}$, donc $a = 1$, $b = 0$, $c = 4$. ¶ $x = 2$ et $y = x$ ; courbe au-dessus de $y = x$ pour $x > 2$, au-dessous pour $x < 2$. ¶ $f'(x) = \dfrac{(x - 2)^2 - 4}{(x - 2)^2} = \dfrac{x(x - 4)}{(x - 2)^2}$ : croissante sur $]-\infty\,;\,0]$, décroissante sur $[0\,;\,2[$ et $]2\,;\,4]$, croissante sur $[4\,;\,+\infty[$ ; $f(0) = -2$, $f(4) = 6$. ¶ $\Omega(2\,;\,2)$ : $f(2 + h) + f(2 - h) = 2 + h + \dfrac4h + 2 - h - \dfrac4h = 4$. ¶ L’équation équivaut à $f(x) = m$ (2 n’est pas solution). Deux solutions si $m < -2$ ou $m > 6$, une si $m = -2$ ou $m = 6$, aucune si $-2 < m < 6$. Par le calcul : $\Delta = (m + 2)^2 - 4(2m + 4) = m^2 - 4m - 12 = (m + 2)(m - 6)$, **même conclusion**.`),
    L(3, T`**La marée à Dakar.** On modélise la hauteur d’eau dans un port, en mètres, par $h(t) = 1{,}1 + 0{,}6\cos\left(\dfrac{\pi t}{6{,}2}\right)$, où $t$ est en heures après une pleine mer.

1. Donner la hauteur maximale et la hauteur minimale.
2. Calculer la période. Que représente-t-elle ?
3. À quel moment la mer descend-elle le plus vite ? Calculer cette vitesse en centimètres par heure.
4. Une pirogue chargée a besoin de 0,8 m d’eau. Pendant combien de temps ne peut-elle pas entrer au port à chaque marée ?`,
      T`Maximum $1{,}1 + 0{,}6 = 1{,}7$ m ; minimum $1{,}1 - 0{,}6 = 0{,}5$ m. ¶ $T = 2\pi \times \dfrac{6{,}2}{\pi} = 12{,}4$ h : durée entre deux pleines mers, soit 12 h 24 min. ¶ $h'(t) = -\dfrac{0{,}6\pi}{6{,}2}\sin\left(\dfrac{\pi t}{6{,}2}\right)$, minimale quand le sinus vaut 1 : $t = 3{,}1$ h. Vitesse : $\dfrac{0{,}6\pi}{6{,}2} \approx 0{,}304$ m/h, soit **30 cm/h** environ. ¶ $h(t) < 0{,}8$ équivaut à $\cos\left(\dfrac{\pi t}{6{,}2}\right) < -0{,}5$, soit $\dfrac{\pi t}{6{,}2}$ entre $\dfrac{2\pi}{3}$ et $\dfrac{4\pi}{3}$ : $t$ entre 4,13 h et 8,27 h, donc environ **4 h 08 min**.`),
  ],
  questions: [
    V('Une courbe peut-elle couper son asymptote oblique ?', T`Oui, si $f(x) - (ax + b)$ s’annule. Mais elle s’en rapproche autant que l’on veut à l’infini.`),
    V('Une fonction polynôme de degré 2 a-t-elle une asymptote ?', T`Non : $f(x) - (ax + b)$ est encore un polynôme de degré 2, il tend vers l’infini. La parabole a une branche parabolique.`),
    V('Pourquoi place-t-on les asymptotes avant de tracer la courbe ?', 'Elles guident la main : elles donnent la direction de la courbe aux bornes de l’ensemble de définition.'),
    V('Comment vérifier un tableau de variation ?', 'Les flèches, les valeurs et les limites doivent être cohérentes : une fonction ne peut pas croître de 5 à 2. On contrôle aussi quelques valeurs à la calculatrice.'),
  ],
  quiz: [
    Q(T`$y = x + 3$ est asymptote à $(\mathcal C_f)$ en $+\infty$ si :`, T`$f(x) \to 3$ ¶ $f(x) - x - 3 \to 0$ ¶ $f(x) \to +\infty$ ¶ $f(3) = 0$`, 1, 'La distance verticale entre la courbe et la droite tend vers 0.'),
    Q('La fonction tangente a pour période :', T`$2\pi$ ¶ $\pi$ ¶ $\dfrac\pi2$ ¶ 1`, 1, T`$\tan(x + \pi) = \tan x$.`),
    Q(T`Le centre de symétrie de $y = 2x - 1 + \dfrac{4}{x - 3}$ est :`, T`$(3\,;\,5)$ ¶ $(3\,;\,-1)$ ¶ $(-3\,;\,5)$ ¶ $(3\,;\,4)$`, 0, T`C’est l’intersection des asymptotes $x = 3$ et $y = 2x - 1$.`),
    Q('Une fonction polynôme de degré 3 :', T`est toujours croissante ¶ a une courbe avec un centre de symétrie ¶ a une asymptote ¶ a un axe de symétrie`, 1, T`Son abscisse est $-\dfrac{b}{3a}$.`),
    Q(T`La fonction $3\sin(2x)$ prend ses valeurs dans :`, T`$[-1\,;\,1]$ ¶ $[-2\,;\,2]$ ¶ $[-3\,;\,3]$ ¶ $[-6\,;\,6]$`, 2, 'L’amplitude est 3.'),
  ],
  controles: [
    ['marée', () => [(0.6 * Math.PI) / 6.2, 0.304, 0.001]],
    ['durée', () => [(6.2 * 2) / 3, 4.133, 0.001]],
    ['extremum', () => [3 - 2 * Math.sqrt(3), -0.464, 0.001]],
  ],
});
