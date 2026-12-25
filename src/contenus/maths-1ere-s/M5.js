// Mathématiques Première S, M5 : dérivation. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M5', {
  source: source('chapitre M5'),
  objectifs: T`
Calculer un nombre dérivé et écrire l’équation d’une tangente.
Dériver les fonctions usuelles, sommes, produits et quotients.
Étudier les variations d’une fonction avec le signe de sa dérivée.
Déterminer un extremum et résoudre un problème d’optimisation.
Utiliser une approximation affine.`,
  prerequis: T`
Équation et coefficient directeur d’une droite (Seconde, chapitre M2).
Limites et continuité (chapitre M4).
Signe d’un trinôme et tableau de signes (chapitre M1).`,
  cours: T`
## 1. Nombre dérivé
**Taux d’accroissement.** Entre $a$ et $x$, le taux d’accroissement de $f$ est $\dfrac{f(x) - f(a)}{x - a}$. C’est le coefficient directeur de la sécante $(AM)$ avec $A(a\,;\,f(a))$ et $M(x\,;\,f(x))$.

**Définition.** $f$ est **dérivable en $a$** si ce taux a une limite **finie** quand $x$ tend vers $a$. Cette limite est le **nombre dérivé** de $f$ en $a$ :

$$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$

[[secante]]

**Tangente.** Quand $M$ se rapproche de $A$, la sécante se rapproche de la **tangente** en $A$. Son coefficient directeur est $f'(a)$ et son équation :

$$y = f'(a)(x - a) + f(a)$$

Si $f'(a) = 0$, la tangente est horizontale.

**Exemple.** $f(x) = x^2$ en 3 : $\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$, de limite 6. Tangente : $y = 6(x - 3) + 9 = 6x - 9$.

### Dérivabilité à gauche et à droite
Si les limites du taux à gauche et à droite existent mais sont différentes, la courbe a deux **demi-tangentes** : c’est un **point anguleux**. C’est le cas de $\lvert x\rvert$ en 0 (−1 à gauche, 1 à droite). Si le taux a une limite infinie, la tangente est **verticale** : c’est le cas de $\sqrt x$ en 0.

**Dérivable et continue.** Une fonction dérivable en $a$ est continue en $a$. La réciproque est **fausse** : $\lvert x\rvert$ est continue en 0 mais n’y est pas dérivable.

[[anguleux]]

## 2. Fonctions dérivées
La **fonction dérivée** $f'$ associe à chaque $x$ le nombre dérivé $f'(x)$.

| $f(x)$ | $f'(x)$ | Dérivable sur |
|---|---|---|
| $k$ (constante) | $0$ | $\mathbb R$ |
| $x$ | $1$ | $\mathbb R$ |
| $x^n$ ($n \geq 2$) | $n x^{n-1}$ | $\mathbb R$ |
| $\dfrac1x$ | $-\dfrac{1}{x^2}$ | $]-\infty\,;\,0[$ et $]0\,;\,+\infty[$ |
| $\sqrt x$ | $\dfrac{1}{2\sqrt x}$ | $]0\,;\,+\infty[$ |
| $\sin x$ | $\cos x$ | $\mathbb R$ |
| $\cos x$ | $-\sin x$ | $\mathbb R$ |

**Opérations.** $u$ et $v$ sont dérivables sur $I$ et $k$ est un réel :

| Fonction | Dérivée |
|---|---|
| $u + v$ | $u' + v'$ |
| $ku$ | $ku'$ |
| $uv$ | $u'v + uv'$ |
| $\dfrac1v$ | $-\dfrac{v'}{v^2}$ |
| $\dfrac uv$ | $\dfrac{u'v - uv'}{v^2}$ |
| $x \mapsto u(ax + b)$ | $a\,u'(ax + b)$ |

Les fonctions polynômes et rationnelles sont dérivables sur leur ensemble de définition. Pour $\sqrt{ax + b}$ : dérivée $\dfrac{a}{2\sqrt{ax + b}}$ là où $ax + b > 0$. Pour $(ax + b)^n$ : $n\,a\,(ax + b)^{n-1}$.

## 3. Dérivée et sens de variation
**Théorème (admis).** Soit $f$ dérivable sur un **intervalle** $I$.
- Si $f' > 0$ sur $I$ (sauf peut-être en quelques points où elle s’annule), $f$ est **strictement croissante** sur $I$.
- Si $f' < 0$ sur $I$ (même remarque), $f$ est **strictement décroissante** sur $I$.
- Si $f' = 0$ sur $I$, $f$ est **constante** sur $I$.

**Méthode.** Calculer $f'(x)$, la **factoriser**, étudier son signe, dresser le tableau de variation avec les valeurs et les limites.

**Extremum.** Si $f'$ s’annule en $a$ **en changeant de signe**, $f(a)$ est un extremum relatif : maximum si $f'$ passe du positif au négatif, minimum dans le cas contraire. Si $f'$ s’annule sans changer de signe, il n’y a pas d’extremum ($x^3$ en 0).

[[variation]]

**Bijection.** Avec la dérivée, on obtient la stricte monotonie nécessaire au théorème de la bijection (chapitre M4).

## 4. Optimiser
1. Choisir l’inconnue $x$ et préciser son intervalle.
2. Exprimer la grandeur à optimiser en fonction de $x$ seul.
3. Dériver, étudier les variations.
4. Conclure en revenant au problème, avec les unités.

## 5. Approximation affine
Pour $h$ proche de 0, la courbe est très proche de sa tangente :

$$f(a + h) \approx f(a) + h\,f'(a)$$

**Exemples.** Pour $h$ proche de 0 : $(1 + h)^2 \approx 1 + 2h$, $\dfrac{1}{1 + h} \approx 1 - h$, $\sqrt{1 + h} \approx 1 + \dfrac h2$. Ainsi $\sqrt{1{,}06} \approx 1{,}03$ (la calculatrice donne 1,0296).

**En physique.** Si $x(t)$ est la position d’un mobile, $x'(t)$ est sa **vitesse** instantanée ; si $q(t)$ est la charge qui a traversé un fil, $q'(t)$ est l’intensité.

## 6. Erreurs fréquentes
- Écrire $(uv)' = u'v'$ : c’est faux, essayer avec $u = v = x$.
- Étudier le signe de $f$ au lieu de celui de $f'$.
- Conclure sur $\mathbb R \setminus \{0\}$ : le théorème s’applique **intervalle par intervalle**.
- Confondre $f(a)$ (ordonnée du point) et $f'(a)$ (pente de la tangente).`,
  figures: {
    secante: { titre: T`Quand $M$ se rapproche de $A$, la sécante $(AM)$ tend vers la tangente en $A$.`, vue: [-1, 5, -1.4, 6], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => 0.3 * x * x + 0.4, { c: 'b' }]], objets: [['dr', 1, 0.7, 2, 1.3, { c: 'r', nom: 'tangente', k: 0.93, dy: 22 }], ['dr', 1, 0.7, 4, 5.2, { c: 'g', t: 1, nom: 'sécante', k: 0.95, dx: -34 }], ['dr', 1, 0.7, 2.5, 2.275, { c: 'g', t: 1 }], ['pt', 1, 0.7, 'A', 's', { c: 'r' }], ['pt', 4, 5.2, 'M', 'e', { c: 'n' }], ['pt', 2.5, 2.275, 'M’', 'no', { c: 'n' }]] },
    anguleux: { titre: T`À gauche, $\lvert x\rvert$ a un point anguleux en 0. À droite, $\sqrt x$ a une tangente verticale en 0.`, vue: [-3, 9.4, -0.8, 3.4], l: 480, objets: [['vec', -2.8, 0, 3, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, -0.6, 0, 3.2, '', { c: 'n', e: 1.4 }], ['seg', -2.6, 2.6, 0, 0, { c: 'b', e: 2.4 }], ['seg', 0, 0, 2.6, 2.6, { c: 'b', e: 2.4 }], ['vec', 4.4, 0, 9.3, 0, '', { c: 'n', e: 1.4 }], ['vec', 5, -0.6, 5, 3.2, '', { c: 'n', e: 1.4 }], ...Array.from({ length: 40 }, (_, i) => { const u = (i / 40) * 2; const v = ((i + 1) / 40) * 2; return ['seg', 5 + u * u, u, 5 + v * v, v, { c: 'b', e: 2.4 }]; }), ['vec', 5, 0, 5, 1.5, '', { c: 'r' }]] },
    variation: { titre: T`$f(x) = x^3 - 3x + 1$ : maximum relatif 3 en −1, minimum relatif −1 en 1.`, vue: [-2.6, 2.6, -3.4, 4.4], l: 360, axes: { px: 1, py: 1 }, courbes: [[(x) => x ** 3 - 3 * x + 1, { c: 'b' }]], objets: [['seg', -1.8, 3, -0.2, 3, { c: 'r', e: 2 }], ['seg', 0.2, -1, 1.8, -1, { c: 'r', e: 2 }], ['pt', -1, 3, '', 'n', { c: 'r' }], ['pt', 1, -1, '', 'n', { c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Nombre dérivé', T`$f'(a) = \displaystyle\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ ; c’est la pente de la tangente en $a$.`],
    ['f', 'Tangente', T`$y = f'(a)(x - a) + f(a)$`],
    ['f', 'Produit et quotient', T`$(uv)' = u'v + uv'$ ; $\left(\dfrac uv\right)' = \dfrac{u'v - uv'}{v^2}$`],
    ['p', 'Variations', T`Sur un intervalle : $f' > 0$, $f$ croissante ; $f' < 0$, $f$ décroissante.`],
    ['r', 'Approximation affine', T`$f(a + h) \approx f(a) + h f'(a)$ pour $h$ proche de 0.`],
  ],
  exemples: [
    X('Dériver', T`Dériver $f(x) = 3x^4 - 2x^2 + 7$, $g(x) = (2x - 1)\sqrt x$ sur $]0\,;\,+\infty[$ et $h(x) = \dfrac{x^2 + 1}{x - 2}$.`,
      T`$f'(x) = 12x^3 - 4x$. ¶ $g'(x) = 2\sqrt x + \dfrac{2x - 1}{2\sqrt x} = \dfrac{4x + 2x - 1}{2\sqrt x} = \dfrac{6x - 1}{2\sqrt x}$. ¶ $h'(x) = \dfrac{2x(x - 2) - (x^2 + 1)}{(x - 2)^2} = \dfrac{x^2 - 4x - 1}{(x - 2)^2}$.`,
      'On laisse le dénominateur au carré sous forme factorisée : il est positif, seul le numérateur compte pour le signe.'),
    X('Étudier les variations', T`Étudier les variations de $f(x) = x^3 - 6x^2 + 9x + 2$ sur $[-1\,;\,5]$. Donner le maximum et le minimum.`,
      T`$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. ¶ $f' > 0$ sur $[-1\,;\,1[$ et $]3\,;\,5]$, $f' < 0$ sur $]1\,;\,3[$. ¶ $f(-1) = -14$, $f(1) = 6$, $f(3) = 2$, $f(5) = 22$.`,
      T`$f$ croît de $-14$ à 6, décroît de 6 à 2, puis croît de 2 à 22. Maximum : 22 en 5 ; minimum : $-14$ en $-1$. Le nombre 6 n’est qu’un maximum **relatif**.`),
    X('Optimiser', T`Dans une plaque carrée de 30 cm de côté, on découpe à chaque coin un carré de côté $x$, puis on relève les bords pour former une boîte sans couvercle. Pour quelle valeur de $x$ le volume est-il maximal ?`,
      T`$0 < x < 15$ et $V(x) = x(30 - 2x)^2$. ¶ $V'(x) = (30 - 2x)^2 - 4x(30 - 2x) = (30 - 2x)(30 - 6x)$. ¶ Sur $]0\,;\,15[$, $30 - 2x > 0$ ; $V'(x)$ a le signe de $30 - 6x$, positif avant 5 et négatif après.`,
      T`Le volume est maximal pour $x = 5$ cm : $V(5) = 5 \times 20^2 = 2000$ cm³.`),
    X('Un point anguleux', T`$f(x) = x^2$ si $x \leq 1$ et $f(x) = 2 - x$ si $x > 1$. Étudier la continuité et la dérivabilité en 1.`,
      T`$f(1) = 1$ ; à droite, $2 - x \to 1$ : $f$ est continue en 1. ¶ À gauche : $\dfrac{x^2 - 1}{x - 1} = x + 1 \to 2$. ¶ À droite : $\dfrac{2 - x - 1}{x - 1} = -1$.`,
      'Les nombres dérivés à gauche (2) et à droite (−1) sont différents : f n’est pas dérivable en 1, la courbe a un point anguleux.'),
  ],
  exercices: [
    N(1, T`$f(x) = x^3 - 4x$. Calculer $f'(2)$.`, 8, T`$f'(x) = 3x^2 - 4$, donc $f'(2) = 12 - 4 = 8$.`, { calc: () => 3 * 4 - 4 }),
    C(1, T`La dérivée de $\dfrac{1}{x}$ est :`, T`$\dfrac{1}{x^2}$ ¶ $-\dfrac{1}{x^2}$ ¶ $-\dfrac1x$ ¶ $1$`, 1, T`C’est une formule du tableau.`),
    N(1, T`La tangente à la courbe de $f(x) = x^2 - 3x + 5$ au point d’abscisse 1 a pour équation $y = -x + b$. Calculer $b$.`, 4, T`$f(1) = 3$ et $f'(1) = -1$ : $y = -(x - 1) + 3 = -x + 4$.`, { calc: () => 3 + 1 }),
    L(1, T`Dériver sur un intervalle convenable :

1. $f(x) = 5x^3 - 2x + \dfrac3x$
2. $g(x) = (3x + 1)^4$
3. $h(x) = \sqrt{2x + 6}$
4. $k(x) = 3\cos x - 2\sin x$`,
      T`$f'(x) = 15x^2 - 2 - \dfrac{3}{x^2}$ ¶ $g'(x) = 4 \times 3 \times (3x + 1)^3 = 12(3x + 1)^3$ ¶ $h'(x) = \dfrac{2}{2\sqrt{2x + 6}} = \dfrac{1}{\sqrt{2x + 6}}$ sur $]-3\,;\,+\infty[$ ¶ $k'(x) = -3\sin x - 2\cos x$`),
    N(2, T`$f(x) = \dfrac{2x + 1}{x + 3}$. Calculer $f'(2)$.`, 0.2, T`$f'(x) = \dfrac{2(x + 3) - (2x + 1)}{(x + 3)^2} = \dfrac{5}{(x + 3)^2}$. ¶ $f'(2) = \dfrac{5}{25} = 0{,}2$.`, { calc: () => 5 / 25 }),
    L(2, T`Dresser le tableau de variation de $f(x) = \dfrac{x^2 - 3x + 6}{x - 2}$ sur $\mathbb R \setminus \{2\}$, avec les limites.`,
      T`$f'(x) = \dfrac{(2x - 3)(x - 2) - (x^2 - 3x + 6)}{(x - 2)^2} = \dfrac{x^2 - 4x}{(x - 2)^2} = \dfrac{x(x - 4)}{(x - 2)^2}$. ¶ $f' > 0$ sur $]-\infty\,;\,0[$ et $]4\,;\,+\infty[$ ; $f' < 0$ sur $]0\,;\,2[$ et $]2\,;\,4[$. ¶ $f(0) = -3$ (maximum relatif) ; $f(4) = 5$ (minimum relatif). ¶ Limites : $-\infty$ en $-\infty$ et en $2^-$ ; $+\infty$ en $2^+$ et en $+\infty$. Le maximum relatif est inférieur au minimum relatif : ce sont des extremums **locaux**.`),
    N(2, T`Avec une approximation affine, donner une valeur approchée de $\sqrt{4{,}12}$ (au centième).`, 2.03, T`$f(x) = \sqrt x$, $a = 4$, $h = 0{,}12$ : $f'(4) = \dfrac14$. ¶ $2 + \dfrac{0{,}12}{4} = 2{,}03$.`, { tol: 0.001, calc: () => 2 + 0.12 / 4 }),
    L(2, T`Déterminer les réels $a$ et $b$ pour que la courbe de $f(x) = ax + \dfrac bx$ passe par $A(1\,;\,5)$ avec une tangente horizontale en ce point. Vérifier qu’il s’agit d’un extremum sur $]0\,;\,+\infty[$.`,
      T`$f(1) = a + b = 5$ et $f'(1) = a - b = 0$, donc $a = b = 2{,}5$. ¶ $f'(x) = 2{,}5\left(1 - \dfrac{1}{x^2}\right) = \dfrac{2{,}5(x^2 - 1)}{x^2}$, négative avant 1, positive après : **minimum** égal à 5.`),
    N(2, T`Un mobile a pour position $x(t) = t^3 - 6t^2 + 15t$ (mètres, secondes). Quelle est sa vitesse minimale, en m/s ?`, 3, T`$v(t) = 3t^2 - 12t + 15 = 3(t - 2)^2 + 3$. ¶ Elle est minimale à $t = 2$ s et vaut 3 m/s.`, { unite: 'm/s', calc: () => 3 * 4 - 24 + 15 }),
    L(3, T`Soit $f(x) = x^3 - 3x^2 - 9x + 5$.

1. Dresser le tableau de variation de $f$ sur $\mathbb R$.
2. Discuter, suivant $m$, le nombre de solutions de $f(x) = m$.
3. Écrire l’équation de la tangente $(T)$ au point d’abscisse 1. Étudier la position de la courbe par rapport à $(T)$.
4. Existe-t-il des tangentes parallèles à la droite $y = -9x$ ?`,
      T`$f'(x) = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3)$. Croissante sur $]-\infty\,;\,-1]$, décroissante sur $[-1\,;\,3]$, croissante sur $[3\,;\,+\infty[$ ; $f(-1) = 10$, $f(3) = -22$ ; limites $-\infty$ et $+\infty$. ¶ $m > 10$ ou $m < -22$ : une solution ; $m = 10$ ou $m = -22$ : deux ; $-22 < m < 10$ : trois. ¶ $f(1) = -6$, $f'(1) = -12$ : $y = -12x + 6$. $f(x) - (-12x + 6) = x^3 - 3x^2 + 3x - 1 = (x - 1)^3$ : courbe **au-dessous** avant 1, **au-dessus** après ; elle traverse sa tangente. ¶ $f'(x) = -9$ : $3x^2 - 6x = 0$, $x = 0$ ou $x = 2$ : **deux tangentes**, aux points $(0\,;\,5)$ et $(2\,;\,-17)$.`),
    L(3, T`**Une boîte de conserve économique.** Une boîte cylindrique doit contenir 500 cm³. On note $r$ son rayon et $h$ sa hauteur, en centimètres.

1. Exprimer $h$ en fonction de $r$.
2. Montrer que l’aire totale de métal est $A(r) = 2\pi r^2 + \dfrac{1000}{r}$.
3. Montrer que $A'(r) = \dfrac{4\pi r^3 - 1000}{r^2}$ et étudier les variations.
4. Donner le rayon optimal au millimètre et la hauteur correspondante. Quelle relation simple y a-t-il entre $h$ et $r$ ?`,
      T`$\pi r^2 h = 500$, donc $h = \dfrac{500}{\pi r^2}$. ¶ Deux disques et la surface latérale : $2\pi r^2 + 2\pi r h = 2\pi r^2 + \dfrac{1000}{r}$. ¶ $A'(r) = 4\pi r - \dfrac{1000}{r^2}$ ; elle s’annule pour $r^3 = \dfrac{250}{\pi}$, négative avant, positive après : **minimum**. ¶ $r^3 \approx 79{,}58$, donc $r \approx 4{,}3$ cm et $h \approx 8{,}6$ cm. Comme $\pi r^3 = 250$, on a $h = \dfrac{2\pi r^3}{\pi r^2} = 2r$ : la hauteur est égale au **diamètre**.`),
  ],
  questions: [
    V('La tangente ne touche-t-elle la courbe qu’en un point ?', T`Pas toujours. Elle peut recouper la courbe plus loin, ou même la traverser au point de contact, comme pour $x^3$ en 0.`),
    V(T`Si $f'(a) = 0$, y a-t-il forcément un extremum en $a$ ?`, T`Non. Il faut que $f'$ change de signe en $a$. Contre-exemple : $x^3$ en 0.`),
    V('Pourquoi doit-on travailler sur un intervalle pour les variations ?', T`$\dfrac1x$ a une dérivée négative partout où elle existe, mais $\dfrac{1}{-1} < \dfrac11$ : elle n’est pas décroissante sur l’ensemble $\mathbb R \setminus \{0\}$.`),
    V('Quel est l’intérêt pratique de l’approximation affine ?', 'Elle remplace un calcul compliqué par un calcul du premier degré ; en physique, elle donne l’effet d’une petite variation.'),
  ],
  quiz: [
    Q(T`$f'(a)$ est :`, T`l’ordonnée du point d’abscisse $a$ ¶ le coefficient directeur de la tangente en $a$ ¶ l’aire sous la courbe ¶ l’ordonnée à l’origine de la tangente`, 1, 'C’est l’interprétation graphique du nombre dérivé.'),
    Q(T`La dérivée de $u \times v$ est :`, T`$u'v'$ ¶ $u'v - uv'$ ¶ $u'v + uv'$ ¶ $u' + v'$`, 2, 'Formule du produit.'),
    Q(T`Si $f'(x) = (x - 2)^2$, alors $f$ est sur $\mathbb R$ :`, T`décroissante ¶ strictement croissante ¶ constante ¶ maximale en 2`, 1, T`$f'$ est positive et ne s’annule qu’en 2.`),
    Q(T`Une fonction dérivable en $a$ est :`, T`continue en $a$ ¶ croissante en $a$ ¶ nulle en $a$ ¶ maximale en $a$`, 0, 'La réciproque est fausse.'),
    Q(T`La dérivée de $(5x - 2)^3$ est :`, T`$3(5x - 2)^2$ ¶ $15(5x - 2)^2$ ¶ $5(5x - 2)^3$ ¶ $15x^2$`, 1, T`$n\,a\,(ax + b)^{n - 1}$ avec $n = 3$ et $a = 5$.`),
  ],
  controles: [
    ['boîte', () => [Math.cbrt(250 / Math.PI), 4.3, 0.05]],
    ['hauteur', () => [500 / (Math.PI * Math.cbrt(250 / Math.PI) ** 2), 8.6, 0.05]],
    ['racine', () => [Math.sqrt(1.06), 1.0296, 0.0001]],
  ],
});
