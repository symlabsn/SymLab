// Mathématiques Seconde S, M7 : calcul dans ℝ, intervalles et calcul approché. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M7', {
  source: source('chapitre M7'),
  objectifs: T`
Calculer avec des puissances et des racines carrées, et utiliser l’écriture scientifique.
Comparer deux réels.
Utiliser la valeur absolue pour calculer une distance et résoudre des équations et des inéquations.
Traduire une inégalité par un intervalle, et déterminer son centre et son rayon.
Encadrer une somme, une différence et un produit.
Donner une valeur approchée, un arrondi, la partie entière et un ordre de grandeur.`,
  prerequis: T`
Puissances, racines carrées et identités remarquables (4e et 3e).
Valeur absolue et intervalles : premières notions de 3e.
Équations et inéquations du premier degré.
Repérage sur une droite graduée.`,
  cours: T`
## 1. Les ensembles de nombres
$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$$

- $\mathbb{N}$ : entiers naturels ; $\mathbb{Z}$ : entiers relatifs.
- $\mathbb{D}$ : décimaux, qui s’écrivent $\frac{a}{10^n}$ avec $a$ entier relatif et $n$ entier naturel.
- $\mathbb{Q}$ : rationnels, quotients de deux entiers. Leur écriture décimale est finie ou **périodique** : $\frac13 = 0{,}333\ldots$
- $\mathbb{R}$ : tous les réels, repérés par les points d’une droite graduée. Un réel qui n’est pas rationnel est **irrationnel**, comme $\sqrt2$ ou $\pi$.

## 2. Puissances et écriture scientifique
Pour $a \neq 0$, $b \neq 0$ et $m$, $n$ entiers relatifs :

$$a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{mn} \qquad (ab)^n = a^nb^n \qquad a^{-n} = \frac{1}{a^n}$$

L’**écriture scientifique** d’un décimal positif est $a \times 10^n$ avec $1 \leq a < 10$ et $n \in \mathbb{Z}$. Elle donne l’**ordre de grandeur** : la puissance de 10 la plus proche.

**Exemple.** $\dfrac{(3 \times 10^{-2})^2 \times 4 \times 10^5}{6 \times 10^{-3}} = \dfrac{36 \times 10^1}{6 \times 10^{-3}} = 6 \times 10^4$.

## 3. Racines carrées
Pour $a \geq 0$, $\sqrt a$ est le réel **positif** dont le carré est $a$. Pour $a \geq 0$ et $b \geq 0$ :

$$\sqrt{ab} = \sqrt a\sqrt b \qquad \sqrt{\frac ab} = \frac{\sqrt a}{\sqrt b}\ (b \neq 0) \qquad (\sqrt a)^2 = a \qquad \sqrt{x^2} = |x| \text{ pour tout réel } x$$

**Rendre rationnel un dénominateur.** On multiplie par le **conjugué** : $\dfrac{1}{\sqrt5 - \sqrt3} = \dfrac{\sqrt5 + \sqrt3}{5 - 3} = \dfrac{\sqrt5 + \sqrt3}{2}$.

> $\sqrt{a + b}$ n’est pas égal à $\sqrt a + \sqrt b$ : $\sqrt{9 + 16} = 5$ alors que $\sqrt9 + \sqrt{16} = 7$.

## 4. Comparer deux réels
- **Différence.** $a > b$ équivaut à $a - b > 0$.
- **Carrés.** Si $a$ et $b$ sont **positifs**, $a < b$ équivaut à $a^2 < b^2$.
- **Inverses.** Si $a$ et $b$ sont strictement positifs, $a < b$ équivaut à $\frac1a > \frac1b$.

**Exemple.** Comparer $3\sqrt2$ et $2\sqrt5$ : les deux nombres sont positifs, $(3\sqrt2)^2 = 18$ et $(2\sqrt5)^2 = 20$, donc $3\sqrt2 < 2\sqrt5$.

**Trois comparaisons utiles pour un réel positif.** Si $x > 1$, alors $\sqrt x < x < x^2$. Si $0 < x < 1$, alors $x^2 < x < \sqrt x$.

## 5. Valeur absolue et distance
**Définition.** $|x| = x$ si $x \geq 0$ et $|x| = -x$ si $x \leq 0$. C’est la distance de $x$ à 0.

La **distance** de deux réels $a$ et $b$ est $d(a\,;\,b) = |a - b|$.

**Propriétés.** $|x| \geq 0$ ; $|-x| = |x|$ ; $|xy| = |x| \times |y|$ ; $\left|\frac xy\right| = \frac{|x|}{|y|}$ ; $|x|^2 = x^2$ ; $|x + y| \leq |x| + |y|$.

**Équations.**
- $|X| = c$ : si $c > 0$, $X = c$ ou $X = -c$ ; si $c = 0$, $X = 0$ ; si $c < 0$, aucune solution.
- $|X| = |Y|$ équivaut à $X = Y$ ou $X = -Y$.

**Inéquations** (avec $r > 0$).
- $|x - a| \leq r$ équivaut à $a - r \leq x \leq a + r$.
- $|x - a| \geq r$ équivaut à $x \leq a - r$ ou $x \geq a + r$.

[[distance]]

## 6. Intervalles
| Inégalité | Intervalle | Inégalité | Intervalle |
|---|---|---|---|
| $a \leq x \leq b$ | $[a\,;\,b]$ | $x \geq a$ | $[a\,;\,+\infty[$ |
| $a < x < b$ | $]a\,;\,b[$ | $x > a$ | $]a\,;\,+\infty[$ |
| $a \leq x < b$ | $[a\,;\,b[$ | $x \leq b$ | $]-\infty\,;\,b]$ |

L’intervalle $[a\,;\,b]$ a pour **centre** $c = \dfrac{a + b}{2}$, pour **rayon** $r = \dfrac{b - a}{2}$ et pour **amplitude** $b - a$. Il correspond à l’inégalité $|x - c| \leq r$.

L’**intersection** $I \cap J$ contient les réels qui sont dans $I$ **et** dans $J$ ; la **réunion** $I \cup J$ contient les réels qui sont dans $I$ **ou** dans $J$.

[[intervalles]]

## 7. Encadrements
Si $a \leq x \leq b$ et $c \leq y \leq d$ :

- **Somme** : $a + c \leq x + y \leq b + d$.
- **Opposé et différence** : $-d \leq -y \leq -c$, donc $a - d \leq x - y \leq b - c$. On n’enlève jamais les inégalités membre à membre.
- **Produit** (nombres **positifs**) : $ac \leq xy \leq bd$.
- **Inverse et quotient** (nombres strictement positifs) : $\frac1d \leq \frac1y \leq \frac1c$, donc $\frac ad \leq \frac xy \leq \frac bc$.

## 8. Valeurs approchées et partie entière
**Valeur approchée.** $a$ est une valeur approchée de $x$ à la précision $\varepsilon$ si $|x - a| \leq \varepsilon$. Elle est **par défaut** si $a \leq x$, **par excès** si $a \geq x$.

**Arrondi.** L’arrondi d’ordre $n$ de $x$ est le décimal à $n$ chiffres après la virgule le plus proche de $x$.

**Partie entière.** $E(x)$ est le plus grand entier inférieur ou égal à $x$ : $E(x) \leq x < E(x) + 1$. Ainsi, $E(3{,}7) = 3$ et $E(-2{,}3) = -3$ (et non $-2$).

**Exemple.** $\sqrt7 = 2{,}6457\ldots$ : l’encadrement au centième est $2{,}64 < \sqrt7 < 2{,}65$ et l’arrondi au centième est $2{,}65$.

> Dans un calcul à plusieurs étapes, on garde les valeurs exactes et on arrondit seulement à la **fin**.

## 9. Erreurs fréquentes
- Écrire que $\sqrt{(1 - \sqrt2)^2}$ vaut $1 - \sqrt2$ : ce nombre est négatif ! La réponse est $|1 - \sqrt2| = \sqrt2 - 1$.
- Comparer les carrés de deux nombres dont l’un est négatif : $-3 < 2$ mais $9 > 4$.
- Résoudre $|x| = -2$ : une valeur absolue n’est jamais négative.
- Oublier de changer le sens de l’inégalité en multipliant par un nombre négatif.`,
  figures: {
    distance: { titre: T`$|x - 2| \leq 3$ : les réels dont la distance à 2 est au plus 3 forment l’intervalle $[-1\,;\,5]$.`, vue: [-3, 7, -1, 1.2], objets: [['vec', -2.8, 0, 6.8, 0, '', { c: 'n', e: 1.5 }], ...[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((x) => ['txt', x, -0.55, String(x).replace('-', '−'), { s: 12 }]), ['seg', -1, 0, 5, 0, { c: 'r', e: 5 }], ['pt', -1, 0, '', 'n', { c: 'r' }], ['pt', 5, 0, '', 'n', { c: 'r' }], ['pt', 2, 0, '', 'n', { c: 'b' }], ['txt', 1, 0.45, 'centre', { c: 'b' }], ['vec', 2, 0.35, 5, 0.35, 'r = 3', { c: 'v', e: 1.6 }]] },
    intervalles: { titre: T`$I = [-2\,;\,3]$ et $J = ]1\,;\,5]$ : $I \cap J = ]1\,;\,3]$ et $I \cup J = [-2\,;\,5]$.`, vue: [-3.4, 6.6, -1.6, 1.5], objets: [['vec', -3.2, 0, 6.4, 0, '', { c: 'n', e: 1.5 }], ...[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) => ['txt', x, -0.42, String(x).replace('-', '−'), { s: 12 }]), ['seg', -2, 0.75, 3, 0.75, { c: 'b', e: 4, nom: 'I' }], ['txt', -2, 0.72, '[', { c: 'b', s: 24 }], ['txt', 3, 0.72, ']', { c: 'b', s: 24 }], ['seg', 1, -1.1, 5, -1.1, { c: 'o', e: 4, nom: 'J', dy: 20 }], ['txt', 1, -1.13, ']', { c: 'o', s: 24 }], ['txt', 5, -1.13, ']', { c: 'o', s: 24 }]] },
  },
  essentiel: [
    ['f', 'Puissances', T`$a^ma^n = a^{m+n}$ ; $\frac{a^m}{a^n} = a^{m-n}$ ; $(a^m)^n = a^{mn}$ ; $a^{-n} = \frac{1}{a^n}$.`],
    ['f', 'Racines carrées', T`$\sqrt{ab} = \sqrt a\sqrt b$ pour $a, b \geq 0$ ; $\sqrt{x^2} = \lvert x\rvert$.`],
    ['d', 'Valeur absolue', T`$\lvert a - b\rvert$ est la distance de $a$ à $b$.`],
    ['p', 'Inéquations avec valeur absolue', T`$\lvert x - a\rvert \leq r \iff x \in [a - r\,;\,a + r]$.`],
    ['f', 'Centre et rayon', T`$[a\,;\,b]$ : centre $\frac{a + b}{2}$, rayon $\frac{b - a}{2}$.`],
    ['r', 'Encadrer une différence', T`On encadre d’abord l’opposé, puis on ajoute : $a - d \leq x - y \leq b - c$.`],
    ['d', 'Partie entière', T`$E(x)$ est l’entier tel que $E(x) \leq x < E(x) + 1$.`],
  ],
  exemples: [
    X('Simplifier et comparer', T`On donne $A = \sqrt{45} - 2\sqrt{20} + \sqrt{80}$ et $B = \dfrac{1}{\sqrt3 - \sqrt2}$. Simplifier $A$ et $B$, puis comparer ces deux nombres.`,
      T`$A = 3\sqrt5 - 4\sqrt5 + 4\sqrt5 = 3\sqrt5$. ¶ $B = \dfrac{\sqrt3 + \sqrt2}{3 - 2} = \sqrt3 + \sqrt2$. ¶ Les deux nombres sont positifs : $A^2 = 45$ et $B^2 = 5 + 2\sqrt6$. ¶ $2\sqrt6 < 2 \times 3 = 6$, donc $B^2 < 11 < 45$.`,
      T`$A = 3\sqrt5$, $B = \sqrt3 + \sqrt2$ et $B < A$.`),
    X('Résoudre avec des valeurs absolues', T`Résoudre dans $\mathbb{R}$ : a) $|2x - 3| = 5$ ; b) $|x + 1| = |3 - x|$ ; c) $|x - 4| < 1{,}5$.`,
      T`a) $2x - 3 = 5$ ou $2x - 3 = -5$, donc $x = 4$ ou $x = -1$. ¶ b) $x + 1 = 3 - x$ donne $x = 1$ ; $x + 1 = -(3 - x)$ donne $x + 1 = x - 3$, impossible. ¶ c) $4 - 1{,}5 < x < 4 + 1{,}5$.`,
      T`a) $\{-1\,;\,4\}$ ; b) $\{1\}$ ; c) $]2{,}5\,;\,5{,}5[$.`),
    X('Encadrer une aire', T`Une parcelle rectangulaire a pour longueur $L$ et largeur $\ell$ avec $24{,}5 \leq L \leq 24{,}7$ et $12{,}2 \leq \ell \leq 12{,}4$ (en mètres). Encadrer son périmètre et son aire.`,
      T`$L + \ell$ est entre $36{,}7$ et $37{,}1$, donc le périmètre est entre $73{,}4$ m et $74{,}2$ m. ¶ Les nombres sont positifs : $24{,}5 \times 12{,}2 \leq L\ell \leq 24{,}7 \times 12{,}4$. ¶ $24{,}5 \times 12{,}2 = 298{,}9$ et $24{,}7 \times 12{,}4 = 306{,}28$.`,
      T`$73{,}4 \leq P \leq 74{,}2$ (en m) et $298{,}9 \leq A \leq 306{,}28$ (en m²).`),
  ],
  exercices: [
    N(1, T`Calculer $\dfrac{2^5 \times 3^4}{6^4}$.`, 2, T`$6^4 = 2^4 \times 3^4$. ¶ Il reste $\dfrac{2^5}{2^4} = 2$.`, { calc: () => (32 * 81) / 1296 }),
    C(1, T`$\sqrt{(2 - \sqrt7)^2}$ est égal à :`, T`$2 - \sqrt7$ ¶ $\sqrt7 - 2$ ¶ $2 + \sqrt7$ ¶ $-3$`, 1, T`$\sqrt{x^2} = |x|$ et $2 - \sqrt7 < 0$ car $\sqrt7 > 2$. ¶ Donc $|2 - \sqrt7| = \sqrt7 - 2$.`),
    N(1, T`Donner la partie entière de $-4{,}2$.`, -5, T`$-5 \leq -4{,}2 < -4$ : la partie entière est $-5$.`, { calc: () => Math.floor(-4.2) }),
    N(1, T`Quel est le rayon de l’intervalle $[-3{,}5\,;\,6{,}5]$ ?`, 5, T`$r = \dfrac{6{,}5 - (-3{,}5)}{2} = 5$ (et le centre est $1{,}5$).`, { calc: () => (6.5 + 3.5) / 2 }),
    C(2, T`L’ensemble des solutions de $|x + 2| \leq 3$ est :`, T`$[-1\,;\,5]$ ¶ $[-5\,;\,1]$ ¶ $]-\infty\,;\,1]$ ¶ $[1\,;\,5]$`, 1, T`$x + 2 = x - (-2)$ : le centre est $-2$ et le rayon 3. ¶ $[-2 - 3\,;\,-2 + 3] = [-5\,;\,1]$.`),
    N(2, T`Écrire $\sqrt{75} - \sqrt{48} + 2\sqrt{27}$ sous la forme $a\sqrt3$. Donner $a$.`, 7, T`$\sqrt{75} = 5\sqrt3$, $\sqrt{48} = 4\sqrt3$, $2\sqrt{27} = 6\sqrt3$. ¶ $5 - 4 + 6 = 7$ : $a = 7$.`, { tol: 1e-9, calc: () => (Math.sqrt(75) - Math.sqrt(48) + 2 * Math.sqrt(27)) / Math.sqrt(3) }),
    N(2, T`Une année-lumière est la distance parcourue par la lumière en un an ($3 \times 10^8$ m/s ; on prend 1 an $= 3{,}15 \times 10^7$ s). Cette distance s’écrit $a \times 10^{12}$ km. Donner $a$.`, 9.45, T`$3 \times 10^8 \times 3{,}15 \times 10^7 = 9{,}45 \times 10^{15}$ m. ¶ $1$ km $= 10^3$ m : la distance est $9{,}45 \times 10^{12}$ km.`, { calc: () => (3e8 * 3.15e7) / 1e15, tol: 1e-9 }),
    L(2, T`Comparer, sans calculatrice : 1. $5\sqrt3$ et $6\sqrt2$ ; 2. $\sqrt5 + \sqrt3$ et $\sqrt{15}$ ; 3. $\dfrac{1}{4 - \sqrt{15}}$ et $8$.`,
      T`$(5\sqrt3)^2 = 75$ et $(6\sqrt2)^2 = 72$, nombres positifs : **$5\sqrt3 > 6\sqrt2$**. ¶ $(\sqrt5 + \sqrt3)^2 = 8 + 2\sqrt{15}$ et $(\sqrt{15})^2 = 15$. Comme $2\sqrt{15} > 2 \times 3{,}5 = 7$ (car $3{,}5^2 = 12{,}25 < 15$), $8 + 2\sqrt{15} > 15$ : **$\sqrt5 + \sqrt3 > \sqrt{15}$**. ¶ $\dfrac{1}{4 - \sqrt{15}} = \dfrac{4 + \sqrt{15}}{16 - 15} = 4 + \sqrt{15}$. Comme $\sqrt{15} < 4$, ce nombre est **inférieur à 8**.`),
    L(2, T`On donne $I = ]-\infty\,;\,4]$, $J = [-1\,;\,6[$ et $K = \{x \in \mathbb{R},\ |x - 2| < 3\}$.

1. Écrire $K$ sous forme d’intervalle.
2. Déterminer $I \cap J$, $J \cup K$ et $I \cap K$.`,
      T`**$K = ]-1\,;\,5[$**. ¶ $I \cap J =$ **$[-1\,;\,4]$**. ¶ $J \cup K =$ **$[-1\,;\,6[$** (car $K$ est contenu dans $J$). ¶ $I \cap K =$ **$]-1\,;\,4]$**.`),
    L(3, T`On sait que $1{,}41 < \sqrt2 < 1{,}42$ et $1{,}73 < \sqrt3 < 1{,}74$.

1. Encadrer $\sqrt2 + \sqrt3$, $\sqrt3 - \sqrt2$ et $\sqrt6$.
2. Montrer que $\sqrt3 - \sqrt2 = \dfrac{1}{\sqrt3 + \sqrt2}$ et en déduire un encadrement plus précis de $\sqrt3 - \sqrt2$ au millième.
3. Pourquoi le second encadrement est-il meilleur ?`,
      T`**$3{,}14 < \sqrt2 + \sqrt3 < 3{,}16$**. $-1{,}42 < -\sqrt2 < -1{,}41$ donc **$0{,}31 < \sqrt3 - \sqrt2 < 0{,}33$**. $1{,}41 \times 1{,}73 < \sqrt6 < 1{,}42 \times 1{,}74$, soit **$2{,}4393 < \sqrt6 < 2{,}4708$**. ¶ $(\sqrt3 - \sqrt2)(\sqrt3 + \sqrt2) = 3 - 2 = 1$. ¶ $\frac{1}{3{,}16} < \sqrt3 - \sqrt2 < \frac{1}{3{,}14}$, avec $\frac{1}{3{,}16} \approx 0{,}3165$ et $\frac{1}{3{,}14} \approx 0{,}3185$ : **$0{,}316 < \sqrt3 - \sqrt2 < 0{,}319$**. ¶ La première amplitude est $0{,}02$, la seconde $0{,}003$. La différence de deux nombres proches garde toute l’incertitude des données, alors que l’inverse d’un nombre plus grand que 1 la réduit.`),
    L(3, T`Résoudre dans $\mathbb{R}$ : 1. $|x - 1| + |x + 2| = 7$ ; 2. $1 \leq |x - 3| \leq 4$.`,
      T`1. On sépare les cas avec les nombres $-2$ et $1$. Si $x \geq 1$ : $x - 1 + x + 2 = 7$, donc $2x = 6$ et $x = 3$, qui convient. ¶ Si $-2 \leq x \leq 1$ : $1 - x + x + 2 = 3$, ce qui n’est jamais égal à 7. ¶ Si $x \leq -2$ : $1 - x - x - 2 = 7$, donc $-2x = 8$ et $x = -4$, qui convient. **$S = \{-4\,;\,3\}$**. ¶ 2. $|x - 3| \leq 4$ donne $[-1\,;\,7]$ ; $|x - 3| \geq 1$ donne $x \leq 2$ ou $x \geq 4$. ¶ **$S = [-1\,;\,2] \cup [4\,;\,7]$**.`,
      { indice: T`Pour la première question, écris l’expression sans valeur absolue sur chacun des trois intervalles délimités par $-2$ et 1.` }),
    L(3, T`**Problème : la commande de carrelage.** Une salle de classe rectangulaire mesure 8,4 m sur 6,3 m, chaque dimension étant connue à 5 cm près.

1. Encadrer l’aire de la salle.
2. Un carreau est un carré de 30 cm de côté. Combien faut-il de carreaux au minimum pour être sûr de couvrir la plus grande aire possible (sans compter la découpe) ?
3. On ajoute 5 % pour les pertes. Un carton contient 12 carreaux et coûte 9 500 F. Calculer le coût.`,
      T`$8{,}35 \leq L \leq 8{,}45$ et $6{,}25 \leq \ell \leq 6{,}35$. L’aire est entre $8{,}35 \times 6{,}25 = 52{,}1875$ m² et $8{,}45 \times 6{,}35 = 53{,}6575$ m². ¶ Un carreau couvre $0{,}3^2 = 0{,}09$ m². $53{,}6575 \div 0{,}09 \approx 596{,}2$ : il faut **597 carreaux**. ¶ $597 \times 1{,}05 = 626{,}85$, donc 627 carreaux. $627 \div 12 = 52{,}25$, donc **53 cartons**. ¶ $53 \times 9500 =$ **503 500 F**.`),
  ],
  questions: [
    V('Pourquoi $0{,}999\\ldots$ est-il égal à 1 ?', T`$\frac13 = 0{,}333\ldots$ ; en multipliant par 3, on obtient $1 = 0{,}999\ldots$ La distance entre les deux nombres est plus petite que n’importe quel nombre positif : elle est nulle.`),
    V('Pourquoi $E(-2{,}3)$ vaut-il $-3$ et non $-2$ ?', T`La partie entière est l’entier **inférieur ou égal** au nombre. $-2$ est supérieur à $-2{,}3$, alors que $-3 \leq -2{,}3 < -2$.`),
    V('À quoi sert l’écriture scientifique ?', T`Elle montre immédiatement l’ordre de grandeur et permet de comparer des nombres très grands ou très petits, comme la distance de la Terre au Soleil et la taille d’un atome.`),
    V('Pourquoi arrondir seulement à la fin d’un calcul ?', T`Chaque arrondi ajoute une petite erreur, et ces erreurs peuvent s’accumuler ou être multipliées dans les étapes suivantes.`),
  ],
  quiz: [
    Q(T`$\left(10^{-3}\right)^2 \times 10^5$ est égal à :`, T`$10^{-1}$ ¶ $10^{4}$ ¶ $10^{11}$ ¶ $10^{-30}$`, 0, T`$10^{-6} \times 10^5 = 10^{-1}$.`),
    Q(T`La distance entre $-4$ et $7$ est :`, T`3 ¶ $-11$ ¶ 11 ¶ $-3$`, 2, T`$|-4 - 7| = 11$.`),
    Q(T`$|x| > 2$ équivaut à :`, T`$x > 2$ ¶ $x < -2$ ou $x > 2$ ¶ $-2 < x < 2$ ¶ $x > -2$`, 1, T`Les réels dont la distance à 0 dépasse 2 sont de part et d’autre.`),
    Q(T`$[-3\,;\,2[ \ \cap\ ]0\,;\,5]$ est :`, T`$[-3\,;\,5]$ ¶ $]0\,;\,2[$ ¶ $[0\,;\,2]$ ¶ $\{0\,;\,2\}$`, 1, T`0 est exclu par le second intervalle, 2 par le premier.`),
    Q(T`Si $2 \leq x \leq 3$ et $1 \leq y \leq 5$, alors :`, T`$1 \leq x - y \leq -2$ ¶ $-3 \leq x - y \leq 2$ ¶ $1 \leq x - y \leq 2$ ¶ $-2 \leq x - y \leq 1$`, 1, T`$2 - 5 \leq x - y \leq 3 - 1$.`),
    Q(T`L’écriture scientifique de $0{,}000\,47$ est :`, T`$47 \times 10^{-5}$ ¶ $4{,}7 \times 10^{-4}$ ¶ $0{,}47 \times 10^{-3}$ ¶ $4{,}7 \times 10^{4}$`, 1, T`Le nombre placé devant doit être compris entre 1 et 10.`),
  ],
  controles: [
    ['encadrement de l’inverse', () => 1 / 3.16 > 0.316 && 1 / 3.14 < 0.319],
    ['écriture scientifique du cours', () => [((3e-2) ** 2 * 4e5) / 6e-3, 6e4, 1e-6]],
    ['nombre de carreaux', () => Math.ceil(53.6575 / 0.09) === 597 && Math.ceil(597 * 1.05) === 627],
  ],
});
