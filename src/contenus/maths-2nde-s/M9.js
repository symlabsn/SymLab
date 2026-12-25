// Mathématiques Seconde S, M9 : équations, inéquations et systèmes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M9', {
  source: source('chapitre M9'),
  objectifs: T`
Écrire un trinôme du second degré sous forme canonique et résoudre une équation avec le discriminant.
Utiliser la somme et le produit des racines.
Étudier le signe d’un trinôme et résoudre une inéquation du second degré.
Résoudre des équations qui se ramènent au second degré.
Résoudre un système de deux équations à deux inconnues par substitution, combinaison ou déterminants.
Résoudre graphiquement un système d’inéquations et un problème de programmation linéaire.`,
  prerequis: T`
Identités remarquables et factorisation (4e et 3e).
Équations et inéquations du premier degré, systèmes simples (3e).
Équations de droites (chapitre M2).
Forme canonique et paraboles (chapitre M8).`,
  cours: T`
## 1. Trinôme et forme canonique
Un **trinôme du second degré** est une expression $f(x) = ax^2 + bx + c$ avec $a \neq 0$. Pour tout réel $x$ :

$$ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right] \qquad \text{avec } \Delta = b^2 - 4ac$$

Le nombre $\Delta$ (delta) est le **discriminant** du trinôme.

**Exemple.** $2x^2 - 8x + 5 = 2(x^2 - 4x) + 5 = 2\left[(x - 2)^2 - 4\right] + 5 = 2(x - 2)^2 - 3$.

## 2. Résoudre $ax^2 + bx + c = 0$
Une **racine** du trinôme est une solution de l’équation. Tout dépend du signe de $\Delta$ :

| Discriminant | Solutions réelles | Factorisation |
|---|---|---|
| $\Delta > 0$ | $x_1 = \dfrac{-b - \sqrt\Delta}{2a}$ et $x_2 = \dfrac{-b + \sqrt\Delta}{2a}$ | $a(x - x_1)(x - x_2)$ |
| $\Delta = 0$ | une racine double $x_0 = -\dfrac{b}{2a}$ | $a(x - x_0)^2$ |
| $\Delta < 0$ | aucune | aucune |

**Discriminant réduit.** Si $b = 2b'$, on calcule $\Delta' = b'^2 - ac$ et les racines sont $\dfrac{-b' \pm \sqrt{\Delta'}}{a}$.

**Exemple.** $3x^2 - 5x - 2 = 0$ : $\Delta = 25 + 24 = 49$, $x_1 = \dfrac{5 - 7}{6} = -\dfrac13$ et $x_2 = \dfrac{5 + 7}{6} = 2$. Donc $3x^2 - 5x - 2 = 3\left(x + \frac13\right)(x - 2)$.

> Si $a$ et $c$ sont de signes contraires, $\Delta > 0$ sans calcul : il y a toujours deux racines.

## 3. Somme et produit des racines
Si $\Delta \geq 0$, les racines $x_1$ et $x_2$ (distinctes ou confondues) vérifient :

$$S = x_1 + x_2 = -\frac ba \qquad P = x_1x_2 = \frac ca$$

- **Racine évidente.** Si $a + b + c = 0$, 1 est racine et l’autre est $\frac ca$. Si $a - b + c = 0$, $-1$ est racine et l’autre est $-\frac ca$.
- **Trouver deux nombres** de somme $S$ et de produit $P$ : ce sont les solutions de $X^2 - SX + P = 0$, si elles existent.
- **Signe des racines** sans les calculer : si $P < 0$, elles sont de signes contraires ; si $P > 0$, elles ont le signe de $S$.

## 4. Équations qui se ramènent au second degré
- **Bicarrée** $ax^4 + bx^2 + c = 0$ : on pose $X = x^2$, avec $X \geq 0$.
- **Rationnelle** : on donne les valeurs interdites, on multiplie par le dénominateur, puis on vérifie.
- **Avec un radical** : $\sqrt{A} = B$ équivaut à $B \geq 0$ et $A = B^2$.

**Exemple.** $x^4 - 5x^2 + 4 = 0$ : $X^2 - 5X + 4 = 0$ donne $X = 1$ ou $X = 4$, donc $x \in \{-2\,;\,-1\,;\,1\,;\,2\}$.

## 5. Signe du trinôme et inéquations
**Théorème.** $ax^2 + bx + c$ est du **signe de $a$** partout, sauf **entre les racines** lorsqu’elles existent.

| Discriminant | Signe de $ax^2 + bx + c$ |
|---|---|
| $\Delta < 0$ | signe de $a$ pour tout $x$ |
| $\Delta = 0$ | signe de $a$ pour tout $x \neq x_0$, nul en $x_0$ |
| $\Delta > 0$ | signe de $a$ à l’extérieur des racines, signe de $-a$ entre les racines |

[[signe]]

**Méthode pour une inéquation.** Tout ramener dans un membre, chercher les racines, dresser le tableau de signes, lire la réponse. Pour un quotient, exclure les valeurs qui annulent le dénominateur.

## 6. Systèmes de deux équations
$$\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$$

**Trois méthodes** : substitution, combinaison, ou **déterminants** (méthode de Cramer) avec $D = ab' - a'b$, $D_x = cb' - c'b$ et $D_y = ac' - a'c$.

- Si $D \neq 0$ : une solution unique $x = \dfrac{D_x}{D}$ et $y = \dfrac{D_y}{D}$. Les droites sont sécantes.
- Si $D = 0$ et $D_x \neq 0$ ou $D_y \neq 0$ : aucune solution. Les droites sont strictement parallèles.
- Si $D = D_x = D_y = 0$ (avec des coefficients non tous nuls) : une infinité de solutions, les points d’une même droite.

**Système non linéaire simple.** $x + y = S$ et $xy = P$ se résout avec l’équation $X^2 - SX + P = 0$.

## 7. Systèmes d’inéquations et programmation linéaire
La droite $(D) : ax + by + c = 0$ partage le plan en deux **demi-plans**. Dans chacun, $ax + by + c$ garde un signe constant : on teste **un seul point** hors de la droite, souvent $O(0\,;\,0)$.

Pour un système, on hachure ce qui ne convient pas ; la région restante est l’ensemble des solutions.

**Programmation linéaire.** On cherche à rendre maximale ou minimale une quantité $B = px + qy$ quand $x$ et $y$ respectent des **contraintes**. On admet que l’optimum est atteint en un **sommet** de la région des solutions, quand il existe.

[[programmation]]

## 8. Mettre un problème en équation
1. Choisir et nommer l’inconnue, avec son unité et ses valeurs possibles.
2. Traduire chaque phrase par une égalité ou une inégalité.
3. Résoudre.
4. Vérifier que la solution respecte le contexte et répondre par une phrase.

**Erreurs fréquentes.**
- Diviser les deux membres par $x$ : on perd la solution $x = 0$.
- Écrire $x^2 > 9$ donc $x > 3$ : on oublie $x < -3$.
- Chercher les racines d’un trinôme dont $\Delta < 0$ et conclure « pas de signe » : il garde le signe de $a$.
- Oublier que $X = x^2$ ne peut pas être négatif.`,
  figures: {
    signe: { titre: T`Pour $a > 0$, la parabole est au-dessous de l’axe seulement entre les racines $x_1$ et $x_2$.`, vue: [-2.4, 5, -3.2, 4], l: 380, axes: { sansNombres: 1 }, courbes: [[(x) => 0.8 * (x + 1) * (x - 3), {}]], objets: [['aire', (x) => 0.8 * (x + 1) * (x - 3), -1, 3, { f: 'r' }], ['pt', -1, 0, 'x_1', 'so', { c: 'r' }], ['pt', 3, 0, 'x_2', 'se', { c: 'r' }], ['txt', -1.75, 1.2, '+', { c: 'v', s: 24 }], ['txt', 3.8, 1.2, '+', { c: 'v', s: 24 }], ['txt', 1, -1.4, '−', { c: 'r', s: 24 }]] },
    programmation: { titre: T`Contraintes $x \geq 0$, $y \geq 0$, $x + y \leq 8$, $x + 3y \leq 15$ : la région verte a quatre sommets.`, vue: [-1, 11, -1, 9], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => 8 - x, { c: 'r', nom: 'x + y = 8', en: 1.7, dx: 48 }], [(x) => (15 - x) / 3, { c: 'b', nom: 'x + 3y = 15', en: 8.6, dy: -10 }]], objets: [['aire', (x) => Math.min(8 - x, (15 - x) / 3), 0, 8, { f: 'v' }], ['pt', 0, 0, 'O', 'so'], ['pt', 8, 0, 'A', 's'], ['pt', 4.5, 3.5, 'B', 'ne'], ['pt', 0, 5, 'C', 'no']] },
  },
  essentiel: [
    ['f', 'Discriminant', T`$\Delta = b^2 - 4ac$ ; si $\Delta > 0$ : $x = \dfrac{-b \pm \sqrt\Delta}{2a}$ ; si $\Delta = 0$ : $x_0 = -\dfrac{b}{2a}$.`],
    ['f', 'Somme et produit', T`$x_1 + x_2 = -\dfrac ba$ et $x_1x_2 = \dfrac ca$.`],
    ['p', 'Signe du trinôme', T`Signe de $a$ à l’extérieur des racines, signe contraire entre les racines.`],
    ['r', 'Équation bicarrée', T`On pose $X = x^2$ et l’on ne garde que les solutions $X \geq 0$.`],
    ['f', 'Système 2 × 2', T`$D = ab' - a'b$ ; si $D \neq 0$ : $x = \dfrac{cb' - c'b}{D}$ et $y = \dfrac{ac' - a'c}{D}$.`],
    ['m', 'Programmation linéaire', T`Tracer la région des contraintes, calculer la quantité à optimiser en chaque sommet, choisir le meilleur.`],
  ],
  exemples: [
    X('Résoudre une inéquation avec un quotient', T`Résoudre $\dfrac{x^2 - 5x + 6}{x - 1} \leq 0$.`,
      T`Valeur interdite : $x = 1$. ¶ $x^2 - 5x + 6$ : $\Delta = 25 - 24 = 1$, racines 2 et 3. Ce trinôme est négatif entre 2 et 3. ¶ $x - 1$ est négatif avant 1. ¶ Le quotient est négatif si les deux signes sont contraires : sur $]-\infty\,;\,1[$ (trinôme positif, dénominateur négatif) et sur $[2\,;\,3]$.`,
      T`$S = ]-\infty\,;\,1[\ \cup\ [2\,;\,3]$.`),
    X('Trouver les dimensions d’un rectangle', T`Un jardin rectangulaire a un périmètre de 46 m et une aire de 120 m². Trouver ses dimensions.`,
      T`Soit $L$ et $\ell$ les dimensions : $L + \ell = 23$ et $L\ell = 120$. ¶ Ce sont les solutions de $X^2 - 23X + 120 = 0$. ¶ $\Delta = 529 - 480 = 49$, donc $X = \dfrac{23 - 7}{2} = 8$ ou $X = \dfrac{23 + 7}{2} = 15$.`,
      T`Le jardin mesure 15 m sur 8 m. (Contrôle : $15 \times 8 = 120$.)`),
    X('Étudier une équation avec paramètre', T`Discuter, suivant les valeurs du réel $m$, le nombre de solutions de $x^2 - 4x + m = 0$, puis déterminer $m$ pour qu’une solution soit le triple de l’autre.`,
      T`$\Delta = 16 - 4m = 4(4 - m)$. ¶ Si $m < 4$ : deux solutions ; si $m = 4$ : une seule, $x = 2$ ; si $m > 4$ : aucune. ¶ $x_2 = 3x_1$ et $x_1 + x_2 = 4$ donnent $x_1 = 1$ et $x_2 = 3$. ¶ $m = x_1x_2 = 3$, qui est bien inférieur à 4.`,
      T`$m = 3$ ; les solutions sont alors 1 et 3.`),
  ],
  exercices: [
    N(1, T`Calculer le discriminant de $2x^2 - 3x - 5$.`, 49, T`$\Delta = (-3)^2 - 4 \times 2 \times (-5) = 9 + 40 = 49$.`, { calc: () => 9 + 40 }),
    C(1, T`Les solutions de $x^2 + 2x - 15 = 0$ sont :`, T`$3$ et $5$ ¶ $-3$ et $5$ ¶ $-5$ et $3$ ¶ aucune solution`, 2, T`$\Delta = 4 + 60 = 64$, donc $x = \dfrac{-2 - 8}{2} = -5$ ou $x = \dfrac{-2 + 8}{2} = 3$.`),
    N(1, T`L’équation $5x^2 - 7x + 2 = 0$ a pour racine évidente 1. Donner l’autre.`, 0.4, T`Le produit des racines vaut $\dfrac ca = \dfrac25$. ¶ L’autre racine est $\dfrac25 = 0{,}4$.`, { calc: () => 2 / 5 }),
    C(1, T`Le trinôme $-x^2 + x - 4$ est :`, T`toujours positif ¶ toujours négatif ¶ négatif entre ses racines ¶ positif entre ses racines`, 1, T`$\Delta = 1 - 16 = -15 < 0$ : il garde le signe de $a = -1$.`),
    N(2, T`Combien d’entiers relatifs vérifient $x^2 - 3x - 10 < 0$ ?`, 6, T`Les racines sont $-2$ et $5$. Le trinôme est strictement négatif sur $]-2\,;\,5[$. ¶ Les entiers sont $-1, 0, 1, 2, 3, 4$ : il y en a 6.`, { calc: () => Array.from({ length: 41 }, (_, i) => i - 20).filter((x) => x * x - 3 * x - 10 < 0).length }),
    N(2, T`$x$ et $y$ vérifient $3x + 2y = 16$ et $5x - y = 5$. Calculer $x$.`, 2, T`$D = 3 \times (-1) - 5 \times 2 = -13$ et $D_x = 16 \times (-1) - 5 \times 2 = -26$. ¶ $x = \dfrac{-26}{-13} = 2$ (et $y = 5$).`, { calc: () => -26 / -13 }),
    L(2, T`Résoudre dans $\mathbb{R}$ :

1. $x^4 - 7x^2 - 18 = 0$
2. $\dfrac{x}{x - 2} = \dfrac{3}{x}$
3. $\sqrt{x + 7} = x + 1$`,
      T`$X^2 - 7X - 18 = 0$ : $\Delta = 49 + 72 = 121$, $X = 9$ ou $X = -2$. Seul $X = 9$ convient : **$x = 3$ ou $x = -3$**. ¶ Valeurs interdites 0 et 2. $x^2 = 3(x - 2)$ donne $x^2 - 3x + 6 = 0$, $\Delta = 9 - 24 = -15$ : **aucune solution**. ¶ Il faut $x \geq -1$ et $x + 7 = x^2 + 2x + 1$, soit $x^2 + x - 6 = 0$ : $x = 2$ ou $x = -3$. Seul **$x = 2$** vérifie $x \geq -1$ ; contrôle : $\sqrt9 = 3$.`),
    N(2, T`Un élève achète 3 cahiers et 5 stylos pour 1 850 F. Son ami achète 4 cahiers et 2 stylos pour 1 580 F. Quel est le prix d’un cahier, en francs ?`, 300, T`$3x + 5y = 1850$ et $4x + 2y = 1580$. ¶ On multiplie la première par 2 et la seconde par 5 : $6x + 10y = 3700$ et $20x + 10y = 7900$. ¶ Par différence, $14x = 4200$ et $x = 300$. (Un stylo coûte 190 F.)`, { unite: 'F', calc: () => (7900 - 3700) / 14 }),
    L(2, T`Résoudre l’inéquation $\dfrac{2x - 1}{x + 3} \geq x - 1$.`,
      T`Valeur interdite : $-3$. On ramène dans un seul membre : $\dfrac{2x - 1 - (x - 1)(x + 3)}{x + 3} \geq 0$. ¶ $(x - 1)(x + 3) = x^2 + 2x - 3$, donc le numérateur est $-x^2 + 2$. ¶ $-x^2 + 2$ est positif sur $[-\sqrt2\,;\,\sqrt2]$ et négatif ailleurs ; $x + 3$ est positif après $-3$. ¶ Le quotient est positif ou nul sur **$]-\infty\,;\,-3[\ \cup\ [-\sqrt2\,;\,\sqrt2]$**.`),
    L(3, T`On considère l’équation $(E_m) : (m - 1)x^2 - 2mx + m + 2 = 0$, où $m$ est un réel.

1. Résoudre $(E_1)$.
2. On suppose $m \neq 1$. Discuter le nombre de solutions suivant les valeurs de $m$.
3. Pour quelles valeurs de $m$ l’équation a-t-elle deux solutions de signes contraires ?`,
      T`Pour $m = 1$ : $-2x + 3 = 0$, donc **$x = \frac32$**. ¶ Pour $m \neq 1$, $\Delta' = m^2 - (m - 1)(m + 2) = m^2 - (m^2 + m - 2) = 2 - m$. ¶ **Si $m < 2$ et $m \neq 1$ : deux solutions ; si $m = 2$ : une solution double, $x = 2$ ; si $m > 2$ : aucune.** ¶ Deux solutions de signes contraires : le produit $\dfrac{m + 2}{m - 1}$ est strictement négatif, donc **$-2 < m < 1$**. Dans ce cas, $m < 2$ et les racines existent bien.`),
    L(3, T`Trois nombres réels $x$, $y$ vérifient $x + y = 7$ et $x^2 + y^2 = 29$.

1. Calculer $xy$, puis $x$ et $y$.
2. En déduire les solutions du système $\begin{cases} a - b = 7 \\ a^2 + b^2 = 29 \end{cases}$.`.replace('Trois nombres réels', 'Deux nombres réels'),
      T`$(x + y)^2 = x^2 + y^2 + 2xy$ donne $49 = 29 + 2xy$, donc **$xy = 10$**. ¶ $X^2 - 7X + 10 = 0$ : $\Delta = 49 - 40 = 9$, $X = 2$ ou $X = 5$. **$(x\,;\,y) = (2\,;\,5)$ ou $(5\,;\,2)$**. ¶ On pose $x = a$ et $y = -b$ : on retrouve le premier système. ¶ **$(a\,;\,b) = (2\,;\,-5)$ ou $(5\,;\,-2)$**.`),
    L(3, T`**Problème : la coopérative de Kaolack.** Une coopérative fabrique chaque jour $x$ lots d’huile et $y$ lots de pâte d’arachide. Un lot d’huile demande 1 h de presse et 1 h de main-d’œuvre ; un lot de pâte demande 1 h de presse et 3 h de main-d’œuvre. On dispose de 8 h de presse et de 15 h de main-d’œuvre. Le bénéfice est de 6 000 F par lot d’huile et de 10 000 F par lot de pâte. Les lots peuvent être fractionnés.

1. Traduire les contraintes par un système d’inéquations et représenter l’ensemble des solutions.
2. Déterminer les sommets de cette région.
3. Quelle production donne le bénéfice maximal ? Calculer ce bénéfice.
4. Si l’on ne peut faire que des lots entiers, quelle production choisir ?`,
      T`$x \geq 0$, $y \geq 0$, $x + y \leq 8$ et $x + 3y \leq 15$ : c’est la région de la figure du cours. ¶ Sommets : $O(0\,;\,0)$, $A(8\,;\,0)$, $C(0\,;\,5)$ et $B$, solution de $x + y = 8$ et $x + 3y = 15$ : $2y = 7$, donc **$B(4{,}5\,;\,3{,}5)$**. ¶ Bénéfice $6000x + 10000y$ : 48 000 F en $A$, 50 000 F en $C$, et $27000 + 35000 = 62000$ F en $B$. **Maximum : 62 000 F pour 4,5 lots d’huile et 3,5 lots de pâte.** ¶ Lots entiers : on essaie les points proches de $B$. $(5\,;\,3)$ respecte $5 + 3 = 8$ et $5 + 9 = 14$, et rapporte $30000 + 30000 = 60000$ F. $(4\,;\,3)$ donne 54 000 F et $(3\,;\,4)$ donne $18000 + 40000 = 58000$ F. **Il faut choisir 5 lots d’huile et 3 lots de pâte.**`),
  ],
  questions: [
    V('Que signifie graphiquement un discriminant négatif ?', T`La parabole ne coupe pas l’axe des abscisses : elle est entièrement au-dessus (si $a > 0$) ou entièrement au-dessous (si $a < 0$).`),
    V('Pourquoi une équation bicarrée peut-elle avoir 0, 2, 3 ou 4 solutions ?', T`Chaque solution $X > 0$ donne deux valeurs de $x$, la solution $X = 0$ en donne une et une solution $X < 0$ n’en donne aucune.`),
    V('Pourquoi un seul point suffit-il pour savoir quel demi-plan choisir ?', T`Dans un demi-plan délimité par la droite, l’expression $ax + by + c$ ne change pas de signe : elle ne s’annule que sur la droite.`),
    V('Peut-on toujours trouver deux nombres réels connaissant leur somme et leur produit ?', T`Non : il faut $S^2 - 4P \geq 0$. Par exemple, il n’existe pas deux réels de somme 2 et de produit 5.`),
  ],
  quiz: [
    Q(T`Si $\Delta = 0$, le trinôme :`, T`n’a pas de racine ¶ a une racine double ¶ a deux racines opposées ¶ est nul pour tout $x$`, 1, T`$x_0 = -\dfrac{b}{2a}$ est la seule racine.`),
    Q(T`La somme des racines de $2x^2 - 6x + 1$ est :`, T`$-3$ ¶ 3 ¶ $\frac12$ ¶ 6`, 1, T`$-\dfrac ba = \dfrac62 = 3$.`),
    Q(T`L’ensemble des solutions de $x^2 \leq 16$ est :`, T`$]-\infty\,;\,4]$ ¶ $[0\,;\,4]$ ¶ $[-4\,;\,4]$ ¶ $\{4\}$`, 2, T`$x^2 - 16$ est négatif ou nul entre ses racines $-4$ et $4$.`),
    Q(T`Le système $\begin{cases} 2x - y = 3 \\ -4x + 2y = 1 \end{cases}$ a :`, T`une solution ¶ aucune solution ¶ deux solutions ¶ une infinité de solutions`, 1, T`$D = 0$ et les deux équations ne sont pas proportionnelles : droites strictement parallèles.`),
    Q(T`Le point $O(0\,;\,0)$ vérifie :`, T`$2x - y > 1$ ¶ $x + y \geq 3$ ¶ $3x - 2y + 4 > 0$ ¶ $x < 0$`, 2, T`$3 \times 0 - 2 \times 0 + 4 = 4 > 0$.`),
    Q(T`$x^2 - 5x + 6$ se factorise en :`, T`$(x - 2)(x - 3)$ ¶ $(x + 2)(x + 3)$ ¶ $(x - 1)(x - 6)$ ¶ $(x + 1)(x - 6)$`, 0, T`Les racines sont 2 et 3 : leur somme est 5 et leur produit 6.`),
  ],
  controles: [
    ['prix du stylo', () => [(1850 - 900) / 5, 190, 1e-9]],
    ['meilleur choix entier', () => { let m = 0; for (let x = 0; x <= 8; x += 1) for (let y = 0; y <= 5; y += 1) if (x + y <= 8 && x + 3 * y <= 15) m = Math.max(m, 6 * x + 10 * y); return m === 60; }],
    ['forme canonique du cours', () => [2 * (7 - 2) ** 2 - 3, 2 * 49 - 56 + 5, 1e-9]],
  ],
});
