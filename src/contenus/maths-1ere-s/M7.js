// Mathématiques Première S, M7 : suites numériques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

// Escalier d'une suite récurrente u(n+1) = f(u(n)).
const escalier = (f, u0, n) => {
  const s = [];
  let u = u0;
  for (let k = 0; k < n; k += 1) {
    const v = f(u);
    s.push(['seg', u, k ? u : 0, u, v, { c: 'r', e: 1.8 }], ['seg', u, v, v, v, { c: 'r', e: 1.8 }]);
    u = v;
  }
  return s;
};

export default chapitre('maths-1ere-s:M7', {
  source: source('chapitre M7'),
  objectifs: T`
Définir une suite par une formule explicite ou par une relation de récurrence.
Représenter graphiquement les termes d’une suite.
Étudier le sens de variation d’une suite et montrer qu’elle est bornée.
Reconnaître une suite arithmétique ou géométrique et calculer une somme de termes.
Démontrer une propriété par récurrence et conjecturer une limite.`,
  prerequis: T`
Calculs avec les puissances et les fractions.
Fonctions de référence et sens de variation (chapitres M3 et M5).
Limites de fonctions à l’infini (chapitre M4).`,
  cours: T`
## 1. Définir une suite
**Définition.** Une **suite numérique** est une fonction définie sur $\mathbb N$ ou sur les entiers à partir d’un certain rang. On note $u_n$ le **terme** d’indice $n$ (ou de rang $n$) et $(u_n)$ la suite.

> $u_{n+1}$ est le terme qui **suit** $u_n$ ; $u_n + 1$ est le terme $u_n$ augmenté de 1. Ce n’est pas la même chose.

**Deux façons de la définir.**
- **Formule explicite** : $u_n = f(n)$. Exemple : $u_n = n^2 - 3n$ donne directement $u_{10} = 100 - 30 = 70$.
- **Récurrence** : on donne $u_0$ et une relation $u_{n+1} = f(u_n)$. Exemple : $u_0 = 2$ et $u_{n+1} = 3u_n - 1$ donne $u_1 = 5$, $u_2 = 14$, $u_3 = 41$. Il faut calculer les termes l’un après l’autre.

**Notation d’une somme.** $\displaystyle\sum_{k=1}^{n} u_k = u_1 + u_2 + \dots + u_n$. La somme $u_p + \dots + u_n$ compte $n - p + 1$ termes.

**Représentation graphique.**
- Suite explicite : les points $(n\,;\,u_n)$, **non reliés**.
- Suite récurrente $u_{n+1} = f(u_n)$ : on trace la courbe de $f$ et la droite $y = x$, puis l’« escalier » qui place $u_0$, $u_1$, $u_2$… sur l’axe des abscisses.

[[escalier]]

## 2. Sens de variation
**Définitions.** $(u_n)$ est **croissante** si $u_{n+1} \geq u_n$ pour tout $n$, **décroissante** si $u_{n+1} \leq u_n$ pour tout $n$, **constante** (stationnaire à partir d’un rang) si $u_{n+1} = u_n$.

**Trois méthodes.**
1. Étudier le signe de $u_{n+1} - u_n$.
2. Si tous les termes sont **strictement positifs**, comparer $\dfrac{u_{n+1}}{u_n}$ à 1.
3. Si $u_n = f(n)$, étudier les variations de $f$ sur $[0\,;\,+\infty[$.

**Suite bornée.** $(u_n)$ est majorée par $M$ si $u_n \leq M$ pour tout $n$, minorée par $m$ si $u_n \geq m$ pour tout $n$, bornée si elle est les deux.

**Suite périodique.** Il existe un entier $p > 0$ tel que $u_{n+p} = u_n$ pour tout $n$. Exemple : $(-1)^n$, de période 2.

## 3. Raisonnement par récurrence
Pour démontrer qu’une propriété $P_n$ est vraie pour tout entier $n \geq n_0$ :
1. **Initialisation** : vérifier $P_{n_0}$.
2. **Hérédité** : supposer $P_n$ vraie pour un certain $n \geq n_0$ et démontrer $P_{n+1}$.
3. **Conclusion.**

C’est comme une file de dominos : le premier tombe, et chacun fait tomber le suivant.

**Exemple.** $u_0 = 1$, $u_{n+1} = \sqrt{u_n + 2}$. Montrons que $0 < u_n < 2$. *Initialisation* : $0 < 1 < 2$. *Hérédité* : si $0 < u_n < 2$, alors $2 < u_n + 2 < 4$, donc $\sqrt2 < u_{n+1} < 2$, et $u_{n+1} > 0$. *Conclusion* : vrai pour tout $n$.

## 4. Suites arithmétiques
**Définition.** $u_{n+1} = u_n + r$ pour tout $n$ ; $r$ est la **raison**.

$$u_n = u_0 + nr \qquad u_n = u_p + (n - p)r$$

**Reconnaître** : $u_{n+1} - u_n$ est constant. **Variation** : croissante si $r > 0$, décroissante si $r < 0$. **Trois termes consécutifs** $a$, $b$, $c$ vérifient $a + c = 2b$.

**Somme de termes consécutifs** :

$$S = \text{nombre de termes} \times \frac{\text{premier terme} + \text{dernier terme}}{2}$$

En particulier $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$.

## 5. Suites géométriques
**Définition.** $u_{n+1} = q\,u_n$ pour tout $n$ ; $q$ est la **raison**.

$$u_n = u_0\,q^n \qquad u_n = u_p\,q^{n - p}$$

**Reconnaître** : montrer que $u_{n+1} = q\,u_n$ avec $q$ indépendant de $n$. **Trois termes consécutifs** vérifient $a \times c = b^2$.

**Somme de termes consécutifs**, si $q \neq 1$ :

$$S = \text{premier terme} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q}$$

[[comparaison]]

**Évolution en pourcentage.** Augmenter de $t\ \%$ à chaque étape, c’est multiplier par $1 + \dfrac{t}{100}$ : on obtient une suite géométrique.

**Trouver un seuil.** Pour savoir quand $u_n$ dépasse une valeur, on calcule les termes successifs à la calculatrice (les logarithmes viendront en Terminale).

## 6. Suites arithmético-géométriques
Si $u_{n+1} = a u_n + b$ avec $a \neq 1$, on cherche le réel $\ell$ tel que $\ell = a\ell + b$. La suite $v_n = u_n - \ell$ est **géométrique** de raison $a$. On en déduit $v_n$, puis $u_n = v_n + \ell$.

## 7. Notion de convergence
**Approche.** Une suite **converge** vers $\ell$ si $u_n$ devient aussi proche que l’on veut de $\ell$ pour $n$ assez grand. Sinon, elle **diverge**.

- Si $u_n = f(n)$ et $\displaystyle\lim_{x \to +\infty} f(x) = \ell$, alors $(u_n)$ converge vers $\ell$.
- $q^n \to 0$ si $-1 < q < 1$ ; $q^n \to +\infty$ si $q > 1$.
- Une suite arithmétique de raison non nulle diverge.
- Si $u_{n+1} = f(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$ (admis).

## 8. Erreurs fréquentes
- Se tromper sur le nombre de termes : de $u_0$ à $u_n$, il y en a $n + 1$.
- Conclure qu’une suite est arithmétique après avoir comparé seulement trois termes.
- Oublier l’initialisation dans une récurrence.
- Utiliser le quotient $\dfrac{u_{n+1}}{u_n}$ avec des termes négatifs.`,
  figures: {
    escalier: { titre: T`$u_0 = 0{,}5$ et $u_{n+1} = \sqrt{2u_n + 3}$ : l’escalier monte vers le point commun des deux courbes, d’abscisse 3.`, vue: [-0.4, 4.4, -0.4, 4.2], l: 440, axes: { px: 1, py: 1 }, courbes: [[(x) => Math.sqrt(2 * x + 3), { c: 'b', de: 0, nom: 'y = f(x)', en: 3.9, dy: 24 }], [(x) => x, { c: 'g', de: 0, nom: 'y = x', en: 3.7, dx: -30, dy: -8 }]], objets: [...escalier((x) => Math.sqrt(2 * x + 3), 0.5, 4), ['pt', 0.5, 0, 'u_0', 'ne', { c: 'r' }], ['pt', 2, 0, 'u_1', 'ne', { c: 'r' }], ['seg', 2, 0, 2, 2, { c: 'r', t: 1 }], ['pt', 3, 3, '', 'n', { c: 'v' }], ['seg', 3, 0, 3, 3, { c: 'v', t: 1 }]] },
    comparaison: { titre: T`Points $(n\,;\,u_n)$ : suite arithmétique $1 + 0{,}8n$ (bleu, alignés) et suite géométrique $1{,}3^n$ (rouge).`, vue: [-0.6, 9, -1, 11.5], l: 420, h: 340, axes: { px: 1, py: 2 }, objets: [...Array.from({ length: 9 }, (_, n) => ['pt', n, 1 + 0.8 * n, '', 'n', { c: 'b' }]), ...Array.from({ length: 9 }, (_, n) => ['pt', n, 1.3 ** n, '', 'n', { c: 'r' }])] },
  },
  essentiel: [
    ['m', 'Sens de variation', T`Signe de $u_{n+1} - u_n$, ou $\dfrac{u_{n+1}}{u_n}$ comparé à 1 si les termes sont strictement positifs.`],
    ['f', 'Suite arithmétique', T`$u_n = u_0 + nr$ ; somme = nombre de termes × moyenne du premier et du dernier.`],
    ['f', 'Suite géométrique', T`$u_n = u_0 q^n$ ; somme = premier terme $\times \dfrac{1 - q^{N}}{1 - q}$, où $N$ est le nombre de termes et $q \neq 1$.`],
    ['m', 'Récurrence', 'Initialisation, hérédité, conclusion.'],
    ['p', 'Limite de $q^n$', T`0 si $-1 < q < 1$ ; $+\infty$ si $q > 1$.`],
  ],
  exemples: [
    X('Étudier une suite explicite', T`$u_n = \dfrac{2n + 1}{n + 3}$. Étudier son sens de variation, montrer qu’elle est bornée et donner sa limite.`,
      T`$u_{n+1} - u_n = \dfrac{2n + 3}{n + 4} - \dfrac{2n + 1}{n + 3} = \dfrac{(2n + 3)(n + 3) - (2n + 1)(n + 4)}{(n + 4)(n + 3)} = \dfrac{5}{(n + 4)(n + 3)} > 0$. ¶ La suite est croissante, donc minorée par $u_0 = \dfrac13$. ¶ $2 - u_n = \dfrac{5}{n + 3} > 0$ : elle est majorée par 2.`,
      T`$\dfrac13 \leq u_n < 2$ et $(u_n)$ converge vers 2, limite de $\dfrac{2x + 1}{x + 3}$ en $+\infty$.`),
    X('Épargner chaque mois', T`Awa met 5 000 F CFA dans une tontine le premier mois, puis 500 F CFA de plus chaque mois. Combien a-t-elle versé en tout après 24 mois ?`,
      T`$u_n = 5000 + 500(n - 1)$ : suite arithmétique, $u_1 = 5000$, $r = 500$. ¶ $u_{24} = 5000 + 500 \times 23 = 16500$. ¶ $S = 24 \times \dfrac{5000 + 16500}{2} = 258000$.`,
      'Elle a versé 258 000 F CFA.'),
    X('Une suite arithmético-géométrique', T`$u_0 = 10$ et $u_{n+1} = 0{,}5u_n + 3$. Exprimer $u_n$ en fonction de $n$ et donner sa limite.`,
      T`$\ell = 0{,}5\ell + 3$ donne $\ell = 6$. On pose $v_n = u_n - 6$. ¶ $v_{n+1} = 0{,}5u_n + 3 - 6 = 0{,}5(u_n - 6) = 0{,}5v_n$ : géométrique, $v_0 = 4$. ¶ $v_n = 4 \times 0{,}5^n$.`,
      T`$u_n = 6 + 4 \times 0{,}5^n$. Comme $0{,}5^n \to 0$, la limite est 6.`),
  ],
  exercices: [
    N(1, T`$(u_n)$ est arithmétique, $u_0 = 7$ et $r = 4$. Calculer $u_{25}$.`, 107, T`$7 + 25 \times 4 = 107$.`, { calc: () => 7 + 25 * 4 }),
    N(1, T`$(u_n)$ est géométrique, $u_0 = 3$ et $q = 2$. Calculer $u_6$.`, 192, T`$3 \times 2^6 = 3 \times 64 = 192$.`, { calc: () => 3 * 2 ** 6 }),
    C(1, T`La somme $u_3 + u_4 + \dots + u_{20}$ compte :`, T`17 termes ¶ 18 termes ¶ 20 termes ¶ 23 termes`, 1, T`$20 - 3 + 1 = 18$.`),
    C(1, T`La suite $u_n = n^2 - 10n$ est :`, T`croissante ¶ décroissante ¶ croissante à partir du rang 5 ¶ constante`, 2, T`$u_{n+1} - u_n = 2n - 9$, positif dès que $n \geq 5$.`),
    N(2, T`Calculer $5 + 9 + 13 + \dots + 101$.`, 1325, T`Suite arithmétique de raison 4 ; $101 = 5 + 4 \times 24$, donc il y a 25 termes. ¶ $25 \times \dfrac{5 + 101}{2} = 1325$.`, { calc: () => { let s = 0; for (let k = 5; k <= 101; k += 4) s += k; return s; } }),
    N(2, T`Une suite géométrique à termes positifs vérifie $u_2 = 12$ et $u_4 = 108$. Calculer $u_0$ (arrondir au centième).`, 1.33, T`$q^2 = \dfrac{108}{12} = 9$, donc $q = 3$. ¶ $u_0 = \dfrac{12}{9} = \dfrac43 \approx 1{,}33$.`, { tol: 0.005, calc: () => 12 / 9 }),
    L(2, T`Démontrer par récurrence que, pour tout $n \geq 1$ : $1^2 + 2^2 + \dots + n^2 = \dfrac{n(n + 1)(2n + 1)}{6}$.`,
      T`Pour $n = 1$ : $\dfrac{1 \times 2 \times 3}{6} = 1$, vrai. ¶ Supposons l’égalité vraie au rang $n$. Alors la somme jusqu’à $(n + 1)^2$ vaut $\dfrac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 = \dfrac{(n + 1)(2n^2 + n + 6n + 6)}{6}$. ¶ Or $2n^2 + 7n + 6 = (n + 2)(2n + 3)$ : on obtient $\dfrac{(n + 1)(n + 2)(2n + 3)}{6}$, la formule au rang $n + 1$. ¶ L’égalité est vraie pour tout $n \geq 1$.`),
    L(2, T`$u_n = \dfrac{3^n}{n + 1}$ pour $n \geq 0$.

1. Calculer les quatre premiers termes.
2. Comparer $\dfrac{u_{n+1}}{u_n}$ à 1.
3. Conclure sur le sens de variation.`,
      T`$u_0 = 1$, $u_1 = \dfrac32$, $u_2 = 3$, $u_3 = \dfrac{27}{4}$. ¶ $\dfrac{u_{n+1}}{u_n} = \dfrac{3(n + 1)}{n + 2}$, et $3n + 3 > n + 2$ pour tout $n \geq 0$ : le quotient est supérieur à 1. ¶ Tous les termes sont strictement positifs : la suite est **strictement croissante**.`),
    N(2, T`Un village de 4 000 habitants voit sa population augmenter de 3 % par an. Quel est le plus petit nombre entier d’années au bout duquel elle dépasse 5 000 habitants ?`, 8, T`$P_n = 4000 \times 1{,}03^n$. ¶ $1{,}03^7 \approx 1{,}2299$, soit 4 919 habitants ; $1{,}03^8 \approx 1{,}2668$, soit 5 067. ¶ Il faut 8 ans.`, { calc: () => { let n = 0; while (4000 * 1.03 ** n <= 5000) n += 1; return n; } }),
    L(3, T`$u_0 = 5$ et $u_{n+1} = \dfrac{4u_n - 1}{u_n + 2}$.

1. Montrer par récurrence que $u_n > 1$ pour tout $n$.
2. Montrer que $u_{n+1} - u_n = -\dfrac{(u_n - 1)^2}{u_n + 2}$ et en déduire le sens de variation.
3. On pose $v_n = \dfrac{1}{u_n - 1}$. Montrer que $(v_n)$ est arithmétique.
4. En déduire $u_n$ en fonction de $n$ et la limite de la suite.`,
      T`$u_0 = 5 > 1$. Si $u_n > 1$ : $u_{n+1} - 1 = \dfrac{4u_n - 1 - u_n - 2}{u_n + 2} = \dfrac{3(u_n - 1)}{u_n + 2} > 0$. ¶ $\dfrac{4u_n - 1 - u_n^2 - 2u_n}{u_n + 2} = -\dfrac{u_n^2 - 2u_n + 1}{u_n + 2} < 0$ : **strictement décroissante**. ¶ $v_{n+1} = \dfrac{u_n + 2}{3(u_n - 1)} = \dfrac{(u_n - 1) + 3}{3(u_n - 1)} = \dfrac13 + v_n$ : raison $\dfrac13$, $v_0 = \dfrac14$. ¶ $v_n = \dfrac14 + \dfrac n3 = \dfrac{4n + 3}{12}$, donc $u_n = 1 + \dfrac{12}{4n + 3}$, de limite **1**.`),
    L(3, T`**Un médicament dans le sang.** Un malade reçoit une dose de 200 mg toutes les 8 heures. Entre deux prises, l’organisme élimine 60 % de la quantité présente. On note $u_n$ la quantité (en mg) juste après la prise numéro $n$, avec $u_1 = 200$.

1. Justifier que $u_{n+1} = 0{,}4u_n + 200$. Calculer $u_2$, $u_3$ et $u_4$.
2. Trouver $\ell$ tel que $\ell = 0{,}4\ell + 200$ et étudier $v_n = u_n - \ell$.
3. Exprimer $u_n$ en fonction de $n$. Vers quelle valeur se stabilise la quantité ?
4. Le médicament est dangereux au-delà de 350 mg. Le traitement est-il sûr ? Que se passe-t-il si le malade double une prise quand l’équilibre est atteint ?`,
      T`Il reste 40 % de la quantité, puis on ajoute 200 mg. $u_2 = 80 + 200 = 280$ ; $u_3 = 112 + 200 = 312$ ; $u_4 = 124{,}8 + 200 = 324{,}8$. ¶ $\ell = \dfrac{200}{0{,}6} = \dfrac{1000}{3} \approx 333$. $v_{n+1} = 0{,}4v_n$ : géométrique, $v_1 = 200 - \dfrac{1000}{3} = -\dfrac{400}{3}$. ¶ $u_n = \dfrac{1000}{3} - \dfrac{400}{3} \times 0{,}4^{n-1}$ : la quantité tend vers **333 mg** environ. ¶ La suite est croissante et reste inférieure à 334 mg : le traitement est **sûr**. Avec une dose double, on atteint environ $0{,}4 \times 333 + 400 \approx 533$ mg : **dangereux**. Il ne faut jamais doubler une prise sans avis médical.`),
  ],
  questions: [
    V('Pourquoi ne relie-t-on pas les points d’une suite ?', 'Une suite n’a de valeurs que pour des entiers. Entre deux entiers, il n’y a rien.'),
    V('Une suite peut-elle être à la fois arithmétique et géométrique ?', T`Oui, une suite constante : raison arithmétique 0 et raison géométrique 1 (si elle n’est pas nulle).`),
    V('Que se passe-t-il si l’on oublie l’initialisation ?', T`On peut « démontrer » des choses fausses. La propriété « $n = n + 1$ » est héréditaire (on ajoute 1 de chaque côté), mais jamais vraie.`),
    V('Une suite croissante tend-elle toujours vers +∞ ?', T`Non : $\dfrac{2n + 1}{n + 3}$ est croissante mais converge vers 2.`),
  ],
  quiz: [
    Q(T`Une suite telle que $u_{n+1} - u_n = -3$ est :`, T`géométrique de raison −3 ¶ arithmétique de raison −3 ¶ croissante ¶ constante`, 1, 'La différence de deux termes consécutifs est constante.'),
    Q(T`$1 + 2 + 3 + \dots + 100$ vaut :`, T`5 000 ¶ 5 050 ¶ 10 100 ¶ 4 950`, 1, T`$\dfrac{100 \times 101}{2}$.`),
    Q('Augmenter de 5 % chaque année correspond à une suite géométrique de raison :', T`5 ¶ 0,05 ¶ 1,05 ¶ 1,5`, 2, T`$1 + \dfrac{5}{100}$.`),
    Q(T`$\left(-\dfrac12\right)^n$ tend vers :`, T`0 ¶ $-\infty$ ¶ 1 ¶ elle n’a pas de limite`, 0, T`$-1 < -\dfrac12 < 1$.`),
    Q('L’hérédité consiste à montrer que :', T`$P_0$ est vraie ¶ si $P_n$ est vraie, alors $P_{n+1}$ l’est aussi ¶ $P_n$ est vraie pour tout $n$ ¶ $P_1$, $P_2$ et $P_3$ sont vraies`, 1, 'C’est la deuxième étape du raisonnement.'),
  ],
  controles: [
    ['suite homographique', () => { let u = 5; for (let k = 0; k < 7; k += 1) u = (4 * u - 1) / (u + 2); return [u, 1 + 12 / (4 * 7 + 3), 1e-9]; }],
    ['médicament', () => [0.4 * (1000 / 3) + 400, 533, 0.5]],
    ['population', () => [4000 * 1.03 ** 8, 5067, 1]],
  ],
});
