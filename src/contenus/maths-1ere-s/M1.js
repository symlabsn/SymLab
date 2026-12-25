// Mathématiques Première S, M1 : équations, inéquations et systèmes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M1', {
  source: source('chapitre M1'),
  objectifs: T`
Résoudre des équations et des inéquations qui se ramènent au second degré.
Résoudre une équation irrationnelle en écrivant les conditions d’équivalence.
Discuter une équation ou une inéquation du second degré suivant un paramètre.
Résoudre un système de trois équations par la méthode du pivot de Gauss.
Résoudre un problème de programmation linéaire.`,
  prerequis: T`
Équations et inéquations du second degré, signe du trinôme (Seconde, chapitre M9).
Factorisation d’un polynôme par $x - \alpha$ (Seconde, chapitre M10).
Équations de droites et demi-plans (Seconde, chapitres M2 et M9).`,
  cours: T`
## 1. Se ramener au second degré
**Rappel.** Pour $ax^2 + bx + c = 0$ avec $a \neq 0$, on calcule $\Delta = b^2 - 4ac$. Si $\Delta \geq 0$, les racines sont $\dfrac{-b \pm \sqrt\Delta}{2a}$, leur somme est $S = -\dfrac ba$ et leur produit $P = \dfrac ca$. Le trinôme a le signe de $a$, sauf entre les racines.

### Changement d’inconnue
Une équation **bicarrée** $ax^4 + bx^2 + c = 0$ se résout en posant $X = x^2$, avec la condition $X \geq 0$.

**Exemple.** $x^4 - 5x^2 + 4 = 0$ devient $X^2 - 5X + 4 = 0$, dont les solutions sont 1 et 4. Donc $x^2 = 1$ ou $x^2 = 4$ : l’ensemble des solutions est $\{-2\,;\,-1\,;\,1\,;\,2\}$.

D’autres changements sont utiles : $X = \sqrt x$, $X = \lvert x\rvert$, $X = x + \dfrac1x$, $X = x^2 + x$.

### Équation de degré 3 dont on connaît une racine
Si $\alpha$ est une racine de $P$, alors $P(x) = (x - \alpha)\,Q(x)$ où $Q$ est de degré 2. On trouve $Q$ par identification ou par division, puis on résout $Q(x) = 0$.

On cherche une racine **évidente** parmi 1, −1, 2, −2, 3…

### Équations et inéquations rationnelles
1. Écrire l’ensemble de validité : aucun dénominateur ne doit s’annuler.
2. Tout ramener dans un membre et réduire au même dénominateur.
3. Factoriser, puis conclure (numérateur nul, ou tableau de signes).

On ne multiplie **jamais** une inéquation par une expression dont on ne connaît pas le signe.

## 2. Équations irrationnelles
Élever au carré peut créer de fausses solutions : $-3 \neq 3$, mais $(-3)^2 = 3^2$. On utilise les équivalences suivantes.

$$\sqrt{f(x)} = g(x) \iff \begin{cases} g(x) \geq 0 \\ f(x) = [g(x)]^2 \end{cases}$$

$$\sqrt{f(x)} = \sqrt{g(x)} \iff \begin{cases} f(x) \geq 0 \\ f(x) = g(x) \end{cases}$$

Dans la première, la condition $f(x) \geq 0$ est automatique, puisque $f(x)$ est égal à un carré. Dans la seconde, on peut choisir la plus simple des deux conditions, $f(x) \geq 0$ ou $g(x) \geq 0$.

[[irrationnelle]]

**Lecture graphique.** Les solutions de $\sqrt{x + 2} = x$ sont les abscisses des points communs à la courbe de $x \mapsto \sqrt{x + 2}$ et à la droite $y = x$ : il n’y en a qu’un. L’élévation au carré donne aussi −1, qui correspond à la courbe symétrique.

## 3. Équations et inéquations avec paramètre
Soit une équation $a(m)x^2 + b(m)x + c(m) = 0$, où $m$ est un réel donné, le **paramètre**. **Discuter** l’équation, c’est donner ses solutions, ou leur nombre, selon les valeurs de $m$.

**Méthode.**
1. Traiter à part les valeurs de $m$ qui annulent $a(m)$ : l’équation est alors du premier degré.
2. Sinon, calculer $\Delta$ en fonction de $m$ et étudier son **signe** dans un tableau.
3. Pour le **signe des solutions**, étudier aussi le signe de $P = \dfrac ca$ puis de $S = -\dfrac ba$ :
   - $P < 0$ : deux solutions de signes contraires (et $\Delta > 0$ automatiquement) ;
   - $\Delta > 0$ et $P > 0$ : deux solutions de même signe, celui de $S$.
4. Rassembler les résultats dans une conclusion.

**Trinôme de signe constant.** $ax^2 + bx + c > 0$ pour tout réel $x$ si et seulement si $a > 0$ et $\Delta < 0$.

[[discussion]]

**Discussion graphique.** Si l’on peut écrire l’équation $f(x) = m$, le nombre de solutions est le nombre de points communs à la courbe de $f$ et à la droite horizontale $y = m$.

## 4. Systèmes linéaires et pivot de Gauss
On résout un système de trois équations à trois inconnues en le rendant **triangulaire**. Ses solutions ne changent pas si l’on :
- échange deux lignes ;
- multiplie une ligne par un réel **non nul** ;
- ajoute à une ligne un multiple d’une autre.

**Exemple.**

$$\begin{cases} x + y + z = 6 & (L_1) \\ 2x - y + z = 3 & (L_2) \\ x + 2y - z = 2 & (L_3) \end{cases}$$

On élimine $x$ : $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$.

$$\begin{cases} x + y + z = 6 \\ -3y - z = -9 \\ y - 2z = -4 \end{cases}$$

On élimine $y$ : $L_3 \leftarrow 3L_3 + L_2$ donne $-7z = -21$, donc $z = 3$. On remonte : $-3y = -9 + 3 = -6$, donc $y = 2$, puis $x = 6 - 2 - 3 = 1$.

Solution : $(1\,;\,2\,;\,3)$. On **vérifie** dans les trois équations de départ.

**Cas particuliers.** Une ligne $0 = 5$ : aucune solution. Une ligne $0 = 0$ : le système a une infinité de solutions (ou aucune, selon les autres lignes) ; on exprime deux inconnues en fonction de la troisième.

**Système somme-produit.** Deux réels $x$ et $y$ tels que $x + y = S$ et $xy = P$ sont les racines de $t^2 - St + P = 0$, si $S^2 - 4P \geq 0$.

## 5. Programmation linéaire
Il s’agit de rendre **maximale** ou **minimale** une expression $ax + by$, la **fonction économique**, sous des contraintes du premier degré.

**Propriété admise.** Quand la région des contraintes est un polygone, l’optimum est atteint en un **sommet** (ou sur tout un côté).

**Méthode.**
1. Choisir les inconnues et traduire chaque contrainte par une inéquation.
2. Représenter la région des contraintes.
3. Calculer les coordonnées des sommets.
4. Calculer la fonction économique en chaque sommet et conclure par une phrase.

[[programmation]]

**Exemple de la figure.** Contraintes : $x \geq 0$, $y \geq 0$, $x + y \leq 8$, $x + 3y \leq 18$. Bénéfice : $B = 2x + 3y$. Les sommets sont $(0\,;\,0)$, $(8\,;\,0)$, $(3\,;\,5)$ et $(0\,;\,6)$, où $B$ vaut 0, 16, 21 et 18. Le maximum est 21, pour $x = 3$ et $y = 5$.

## 6. Erreurs fréquentes
- Oublier la condition $X \geq 0$ quand on pose $X = x^2$ ou $X = \sqrt x$.
- Élever au carré sans condition de signe.
- Diviser par $a(m)$ sans étudier le cas où il est nul.
- Oublier que les quantités doivent parfois être des **entiers** en programmation linéaire.`,
  figures: {
    irrationnelle: { titre: T`La demi-parabole $y = \sqrt{x+2}$ coupe la droite $y = x$ au seul point d’abscisse 2.`, vue: [-3, 5, -2.4, 4], l: 420, axes: { px: 1, py: 1 }, courbes: [[(x) => Math.sqrt(x + 2), { c: 'b', de: -2, nom: 'y = √(x + 2)', en: 3.6, dy: 24 }], [(x) => -Math.sqrt(x + 2), { c: 'b', t: 1, de: -2 }], [(x) => x, { c: 'r', nom: 'y = x', en: 3.2, dx: -28 }]], objets: [['pt', 2, 2, '', 'n', { c: 'v' }], ['seg', 2, 0, 2, 2, { t: 1, c: 'v' }], ['pt', -1, -1, '', 'n', { c: 'g' }]] },
    discussion: { titre: T`Nombre de solutions de $x^2 - 2x = m$ : aucune si $m < -1$, une si $m = -1$, deux si $m > -1$.`, vue: [-2.4, 4.4, -2.4, 4.4], l: 380, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x - 2 * x, { c: 'b' }]], objets: [['dr', 0, 2, 1, 2, { c: 'v', nom: 'm = 2', k: 0.93 }], ['dr', 0, -1, 1, -1, { c: 'o', nom: 'm = −1', k: 0.91 }], ['dr', 0, -2, 1, -2, { c: 'r', nom: 'm = −2', k: 0.91 }], ['pt', 1, -1, '', 'n', { c: 'o' }], ['pt', 1 - Math.sqrt(3), 2, '', 'n', { c: 'v' }], ['pt', 1 + Math.sqrt(3), 2, '', 'n', { c: 'v' }]] },
    programmation: { titre: T`Région des contraintes et droite $2x + 3y = 21$ qui passe par le sommet optimal.`, vue: [-1, 12, -1, 9.4], l: 430, axes: { px: 2, py: 2 }, objets: [['poly', [[0, 0], [8, 0], [3, 5], [0, 6]], { f: 'v', c: 'v' }], ['dr', 8, 0, 0, 8, { c: 'b', nom: 'x + y = 8', k: 0.9, dx: 34 }], ['dr', 0, 6, 18, 0, { c: 'o', nom: 'x + 3y = 18', k: 0.12, dx: 20, dy: 26 }], ['dr', 3, 5, 6, 3, { c: 'r', t: 1, nom: '2x + 3y = 21', k: 0.86, dx: -8, dy: -14 }], ['pt', 3, 5, '(3 ; 5)', 'e', { c: 'r' }]] },
  },
  essentiel: [
    ['m', 'Changement d’inconnue', T`Bicarrée : $X = x^2$ avec $X \geq 0$ ; ne garder que les valeurs positives.`],
    ['p', 'Équation irrationnelle', T`$\sqrt{f(x)} = g(x) \iff g(x) \geq 0$ et $f(x) = [g(x)]^2$.`],
    ['m', 'Discussion', T`Traiter $a(m) = 0$ à part, puis étudier le signe de $\Delta$, de $P$ et de $S$.`],
    ['m', 'Pivot de Gauss', 'Rendre le système triangulaire par des opérations sur les lignes, puis remonter.'],
    ['p', 'Programmation linéaire', 'L’optimum est atteint en un sommet de la région des contraintes.'],
  ],
  exemples: [
    X('Une équation de degré 3', T`Résoudre $2x^3 - 3x^2 - 11x + 6 = 0$, sachant que 3 est une racine. En déduire les solutions de $2x^3 - 3x^2 - 11x + 6 < 0$.`,
      T`Vérification : $2 \times 27 - 3 \times 9 - 33 + 6 = 0$. ¶ On cherche $Q(x) = 2x^2 + bx - 2$ : le terme en $x^2$ donne $b - 6 = -3$, donc $b = 3$. Le terme en $x$ : $-2 - 3b = -11$, exact. ¶ $2x^2 + 3x - 2 = 0$ : $\Delta = 9 + 16 = 25$, racines $\dfrac{-3 - 5}{4} = -2$ et $\dfrac{-3 + 5}{4} = 0{,}5$. ¶ $P(x) = 2(x + 2)(x - 0{,}5)(x - 3)$ ; pour $x > 3$, $P(x) > 0$, puis le signe alterne.`,
      T`Solutions de l’équation : $\left\{-2\,;\,\dfrac12\,;\,3\right\}$. Inéquation : $]-\infty\,;\,-2[\ \cup\ \left]\dfrac12\,;\,3\right[$.`),
    X('Une équation irrationnelle', T`Résoudre $\sqrt{2x + 7} = x + 2$.`,
      T`Condition : $x + 2 \geq 0$, soit $x \geq -2$. ¶ $2x + 7 = (x + 2)^2 = x^2 + 4x + 4$, donc $x^2 + 2x - 3 = 0$. ¶ Racines : 1 et −3. ¶ $-3 < -2$ : à rejeter.`,
      T`$S = \{1\}$. Vérification : $\sqrt9 = 3$ et $1 + 2 = 3$.`),
    X('Discuter suivant un paramètre', T`Discuter, suivant $m$, le nombre et le signe des solutions de $(m - 1)x^2 - 2mx + m + 3 = 0$.`,
      T`Si $m = 1$ : $-2x + 4 = 0$, une solution, $x = 2$. ¶ Si $m \neq 1$ : $\Delta' = m^2 - (m - 1)(m + 3) = m^2 - (m^2 + 2m - 3) = 3 - 2m$. ¶ $\Delta' < 0$ si $m > 1{,}5$ : aucune solution. $\Delta' = 0$ si $m = 1{,}5$ : une solution double, $\dfrac{m}{m - 1} = \dfrac{1{,}5}{0{,}5} = 3$. ¶ Si $m < 1{,}5$ et $m \neq 1$ : deux solutions. $P = \dfrac{m + 3}{m - 1}$ et $S = \dfrac{2m}{m - 1}$. ¶ $P < 0$ pour $-3 < m < 1$ : signes contraires. Pour $m < -3$ : $P > 0$ et $S > 0$, deux solutions positives. Pour $1 < m < 1{,}5$ : $P > 0$ et $S > 0$, deux solutions positives. Pour $m = -3$ : solutions 0 et 1,5.`,
      T`Aucune solution si $m > 1{,}5$ ; une si $m = 1$ ou $m = 1{,}5$ ; deux dans les autres cas, avec les signes indiqués.`),
    X('Programmation linéaire', T`Une couturière fabrique des boubous et des chemises. Un boubou demande 4 m de tissu et 3 h de travail, une chemise 2 m et 3 h. Elle dispose de 40 m de tissu et de 45 h. Le bénéfice est de 8 000 F CFA par boubou et de 5 000 F CFA par chemise. Combien doit-elle en fabriquer ?`,
      T`$x$ boubous et $y$ chemises : $x \geq 0$, $y \geq 0$, $4x + 2y \leq 40$, soit $2x + y \leq 20$ ; $3x + 3y \leq 45$, soit $x + y \leq 15$. ¶ Sommets : $(0\,;\,0)$, $(10\,;\,0)$, $(0\,;\,15)$ et l’intersection de $2x + y = 20$ et $x + y = 15$ : $x = 5$, $y = 10$. ¶ $B = 8000x + 5000y$ : 0 ; 80 000 ; 75 000 ; $40000 + 50000 = 90000$.`,
      '5 boubous et 10 chemises, pour un bénéfice maximal de 90 000 F CFA. Tout le tissu et tout le temps sont utilisés.'),
  ],
  exercices: [
    C(1, T`L’équation $x^4 + 3x^2 - 4 = 0$ a pour ensemble de solutions :`, T`$\{1\,;\,-4\}$ ¶ $\{-1\,;\,1\}$ ¶ $\{-2\,;\,-1\,;\,1\,;\,2\}$ ¶ $\varnothing$`, 1, T`$X^2 + 3X - 4 = 0$ donne $X = 1$ ou $X = -4$. Seul $X = 1$ convient.`),
    N(1, T`Donner la solution de $\sqrt{3x + 1} = 4$.`, 5, T`$4 \geq 0$, donc $3x + 1 = 16$ et $x = 5$.`, { calc: () => 15 / 3 }),
    N(1, T`Pour quelle valeur de $m$ l’équation $x^2 - 6x + m = 0$ a-t-elle une solution double ?`, 9, T`$\Delta = 36 - 4m = 0$ donne $m = 9$.`, { calc: () => 36 / 4 }),
    L(1, T`Résoudre dans $\mathbb R$ :

1. $x^4 - 13x^2 + 36 = 0$
2. $x - 5\sqrt x + 6 = 0$
3. $\dfrac{x}{x - 2} = \dfrac{3}{x + 1}$`,
      T`$X^2 - 13X + 36 = 0$ : $X = 4$ ou $X = 9$. $S = \{-3\,;\,-2\,;\,2\,;\,3\}$. ¶ $X = \sqrt x$ : $X^2 - 5X + 6 = 0$, $X = 2$ ou $X = 3$. $S = \{4\,;\,9\}$. ¶ $x \neq 2$ et $x \neq -1$ ; $x(x + 1) = 3(x - 2)$, soit $x^2 - 2x + 6 = 0$ ; $\Delta = 4 - 24 = -20 < 0$ : $S = \varnothing$.`),
    N(2, T`Résoudre le système $x + y + z = 4$ ; $x - y + 2z = 7$ ; $2x + y - z = -1$. Donner la valeur de $z$.`, 3, T`$L_2 - L_1$ : $-2y + z = 3$. $L_3 - 2L_1$ : $-y - 3z = -9$, donc $y = 9 - 3z$. ¶ $-2(9 - 3z) + z = 3$, soit $7z = 21$ et $z = 3$. ¶ Puis $y = 0$ et $x = 1$.`, { calc: () => 21 / 7 }),
    L(2, T`Résoudre les équations irrationnelles :

1. $\sqrt{x^2 - 3x} = \sqrt{x + 5}$
2. $\sqrt{x + 6} = x$
3. $\sqrt{x^2 + 5} = x - 1$`,
      T`$x + 5 \geq 0$ et $x^2 - 3x = x + 5$, soit $x^2 - 4x - 5 = 0$ : $x = 5$ ou $x = -1$, toutes deux supérieures à −5. $S = \{-1\,;\,5\}$. ¶ $x \geq 0$ et $x^2 - x - 6 = 0$ : $x = 3$ ou $x = -2$. $S = \{3\}$. ¶ $x \geq 1$ et $x^2 + 5 = x^2 - 2x + 1$, donc $x = -2$, à rejeter : $S = \varnothing$.`),
    N(2, T`Deux nombres ont pour somme 17 et pour produit 60. Donner le plus grand.`, 12, T`Ils sont racines de $t^2 - 17t + 60 = 0$ : $\Delta = 289 - 240 = 49$. ¶ $t = \dfrac{17 - 7}{2} = 5$ ou $t = \dfrac{17 + 7}{2} = 12$.`, { calc: () => (17 + Math.sqrt(289 - 240)) / 2 }),
    L(2, T`Déterminer les valeurs de $m$ pour lesquelles $x^2 + 2mx + m + 6 > 0$ pour tout réel $x$.`,
      T`Le coefficient de $x^2$ est positif ; il faut $\Delta' < 0$. ¶ $\Delta' = m^2 - m - 6$, de racines $-2$ et $3$. ¶ $\Delta' < 0$ pour $m \in\ ]-2\,;\,3[$.`),
    L(2, T`Un marchand vend des mangues, des oranges et des papayes. 1 mangue, 1 orange et 1 papaye coûtent 650 F CFA ; 2 mangues et 3 oranges coûtent 600 F CFA ; 1 mangue, 2 oranges et 2 papayes coûtent 1 150 F CFA. Trouver le prix de chaque fruit par la méthode de Gauss.`,
      T`$m + o + p = 650$ ; $2m + 3o = 600$ ; $m + 2o + 2p = 1150$. ¶ $L_2 - 2L_1$ : $o - 2p = -700$. $L_3 - L_1$ : $o + p = 500$. ¶ Par différence : $3p = 1200$, donc $p = 400$, $o = 100$ et $m = 150$. ¶ Mangue **150 F CFA**, orange **100 F CFA**, papaye **400 F CFA**. Vérification : $2 \times 150 + 3 \times 100 = 600$.`),
    L(3, T`On considère l’équation $(E_m)$ : $x^2 - 2(m + 1)x + m^2 - 3 = 0$.

1. Pour quelles valeurs de $m$ admet-elle deux solutions distinctes ?
2. Trouver $m$ pour que 1 soit solution, puis donner l’autre solution dans chaque cas.
3. Trouver $m$ pour que les solutions $x_1$ et $x_2$ vérifient $x_1^2 + x_2^2 = 18$.`,
      T`$\Delta' = (m + 1)^2 - (m^2 - 3) = 2m + 4 > 0$, soit $m > -2$. ¶ $1 - 2m - 2 + m^2 - 3 = 0$, soit $m^2 - 2m - 4 = 0$ : $m = 1 \pm \sqrt5$. Les deux valeurs conviennent car elles sont supérieures à −2. L’autre solution vaut $2(m + 1) - 1 = 2m + 1$ : $3 + 2\sqrt5$ ou $3 - 2\sqrt5$. ¶ $x_1^2 + x_2^2 = S^2 - 2P = 4(m + 1)^2 - 2(m^2 - 3) = 2m^2 + 8m + 10$. On résout $2m^2 + 8m + 10 = 18$, soit $m^2 + 4m - 4 = 0$ : $m = -2 \pm 2\sqrt2$. Comme $m > -2$, $m =$ $-2 + 2\sqrt2$.`),
    L(3, T`**Une ration pour le bétail.** Un éleveur mélange deux aliments. 1 kg de fane d’arachide apporte 90 g de protéines et 8 g de calcium et coûte 100 F CFA. 1 kg de tourteau apporte 450 g de protéines et 2 g de calcium et coûte 250 F CFA. Une vache a besoin chaque jour d’au moins 900 g de protéines et 24 g de calcium, et ne peut pas manger plus de 10 kg.

1. Traduire les contraintes, avec $x$ kg de fane et $y$ kg de tourteau.
2. Représenter la région des contraintes et calculer ses sommets.
3. Déterminer la ration la moins chère.
4. Le prix du tourteau tombe à 150 F CFA. La ration optimale change-t-elle ?`,
      T`$90x + 450y \geq 900$, soit $x + 5y \geq 10$ ; $8x + 2y \geq 24$, soit $4x + y \geq 12$ ; $x + y \leq 10$ ; $x \geq 0$ ; $y \geq 0$. ¶ Sommets : $x + 5y = 10$ et $4x + y = 12$ donnent $\left(\dfrac{50}{19}\,;\,\dfrac{28}{19}\right)$, soit environ (2,63 ; 1,47) ; $x + y = 10$ et $4x + y = 12$ donnent $\left(\dfrac23\,;\,\dfrac{28}{3}\right)$ ; et le point $(10\,;\,0)$. ¶ Coût $C = 100x + 250y$ : environ 632 F CFA au premier sommet, 2 400 au deuxième, 1 000 au troisième. La ration optimale est d’environ **2,6 kg de fane et 1,5 kg de tourteau**. ¶ $C = 100x + 150y$ : environ 484, 1 467 et 1 000. C’est encore le **même sommet**.`),
  ],
  questions: [
    V('Pourquoi une équation peut-elle gagner des solutions quand on élève au carré ?', T`$A = B$ entraîne $A^2 = B^2$, mais $A^2 = B^2$ signifie $A = B$ ou $A = -B$. On ajoute les solutions de $A = -B$.`),
    V('Pourquoi un paramètre n’est-il pas une inconnue ?', 'On le suppose fixé. On cherche x en fonction de m ; on ne cherche pas m, sauf si une condition est imposée.'),
    V('Que représente, dans l’espace, un système de trois équations à trois inconnues ?', 'L’intersection de trois plans : un point, une droite, un plan ou rien du tout.'),
    V('Pourquoi suffit-il de tester les sommets en programmation linéaire ?', 'La droite de niveau se déplace parallèlement à elle-même ; le dernier point de la région qu’elle touche est un sommet, ou un côté entier.'),
  ],
  quiz: [
    Q(T`Pour résoudre $x^4 - 7x^2 + 12 = 0$, on pose :`, T`$X = x^4$ ¶ $X = x^2$ ¶ $X = \sqrt x$ ¶ $X = 2x$`, 1, T`On obtient $X^2 - 7X + 12 = 0$.`),
    Q(T`$\sqrt{f(x)} = g(x)$ impose :`, T`$g(x) \geq 0$ ¶ $f(x) \leq 0$ ¶ $g(x) = 0$ ¶ $f(x) \neq 0$`, 0, 'Une racine carrée est positive ou nulle.'),
    Q(T`Si le produit des racines d’un trinôme est négatif, alors :`, T`il n’y a pas de racine ¶ les racines sont de signes contraires ¶ les racines sont négatives ¶ la racine est double`, 1, T`$P < 0$ entraîne même $\Delta > 0$.`),
    Q('Dans la méthode du pivot, il est interdit de :', T`échanger deux lignes ¶ multiplier une ligne par 0 ¶ ajouter deux lignes ¶ multiplier une ligne par −1`, 1, 'On perdrait une équation.'),
    Q('En programmation linéaire, l’optimum est cherché :', T`au centre de la région ¶ aux sommets de la région ¶ à l’extérieur ¶ à l’origine`, 1, 'C’est la propriété admise du cours.'),
  ],
  controles: [
    ['ration', () => [100 * (50 / 19) + 250 * (28 / 19), 632, 0.5]],
    ['ration 2', () => [100 * (50 / 19) + 150 * (28 / 19), 484, 0.5]],
    ['paramètre', () => { const m = -2 + 2 * Math.sqrt(2); const S = 2 * (m + 1); const P = m * m - 3; return [S * S - 2 * P, 18, 1e-9]; }],
  ],
});
