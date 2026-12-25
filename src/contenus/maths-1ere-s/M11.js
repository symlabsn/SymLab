// Mathématiques Première S, M11 : produit scalaire. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M11', {
  source: source('chapitre M11'),
  objectifs: T`
Calculer un produit scalaire dans le plan et dans l’espace.
Utiliser les relations métriques dans un triangle : médiane, Al-Kashi, aire.
Calculer une distance, un angle, et déterminer une équation de droite, de cercle ou de sphère.
Déterminer des lignes de niveau.
Utiliser une base orthonormée de l’espace et l’équation d’un plan.`,
  prerequis: T`
Produit scalaire dans le plan (Seconde, chapitre M4).
Équations de droites (Seconde, chapitre M2).
Barycentre (chapitre M10).`,
  cours: T`
## 1. Rappels et règles de calcul
$$\vec u \cdot \vec v = \lVert\vec u\rVert \times \lVert\vec v\rVert \times \cos(\vec u, \vec v) = \tfrac12\left(\lVert\vec u + \vec v\rVert^2 - \lVert\vec u\rVert^2 - \lVert\vec v\rVert^2\right)$$

- $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overline{AB} \times \overline{AH}$, où $H$ est le **projeté orthogonal** de $C$ sur $(AB)$.
- $\vec u \perp \vec v \iff \vec u \cdot \vec v = 0$.
- $\vec u \cdot (\vec v + \vec w) = \vec u \cdot \vec v + \vec u \cdot \vec w$ et $(k\vec u) \cdot \vec v = k(\vec u \cdot \vec v)$.
- $(\vec u + \vec v)^2 = \vec u^2 + 2\vec u \cdot \vec v + \vec v^2$, où $\vec u^2 = \lVert\vec u\rVert^2$.

En **base orthonormée** du plan : $\vec u \cdot \vec v = xx' + yy'$ et $\lVert\vec u\rVert = \sqrt{x^2 + y^2}$.

## 2. Relations métriques
**Al-Kashi.** Dans un triangle $ABC$ avec $a = BC$, $b = CA$, $c = AB$ :

$$a^2 = b^2 + c^2 - 2bc\cos\widehat A$$

**Aire et sinus.** $\mathcal S = \dfrac12 bc\sin\widehat A$ et $\dfrac{a}{\sin\widehat A} = \dfrac{b}{\sin\widehat B} = \dfrac{c}{\sin\widehat C}$.

**Théorème de la médiane.** Si $I$ est le milieu de $[AB]$, pour tout point $M$ :

$$MA^2 + MB^2 = 2MI^2 + \frac{AB^2}{2} \qquad MA^2 - MB^2 = 2\,\overrightarrow{AB} \cdot \overrightarrow{IM} \qquad \overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$$

[[mediane]]

## 3. Droites et cercles
**Vecteur normal.** La droite $ax + by + c = 0$ a pour vecteur normal $\vec n(a\,;\,b)$ : elle est l’ensemble des points $M$ tels que $\overrightarrow{AM} \cdot \vec n = 0$, où $A$ est un point de la droite.

**Distance d’un point à une droite** : si $M_0(x_0\,;\,y_0)$ et $(D) : ax + by + c = 0$,

$$d(M_0, D) = \frac{\lvert ax_0 + by_0 + c\rvert}{\sqrt{a^2 + b^2}}$$

**Cercle.** Centre $\Omega(a\,;\,b)$, rayon $r$ : $(x - a)^2 + (y - b)^2 = r^2$. Cercle de **diamètre** $[AB]$ : ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.

L’équation $x^2 + y^2 - 2ax - 2by + c = 0$ s’écrit $(x - a)^2 + (y - b)^2 = a^2 + b^2 - c$ : cercle si le second membre est positif, un point s’il est nul, ensemble vide s’il est négatif.

**Tangente** au cercle en $T$ : droite passant par $T$ de vecteur normal $\overrightarrow{\Omega T}$. Une droite est tangente si sa distance au centre est égale au rayon.

**Puissance d’un point.** Si une droite passant par $M$ coupe le cercle de centre $\Omega$ et de rayon $r$ en $A$ et $B$ :

$$\overrightarrow{MA} \cdot \overrightarrow{MB} = M\Omega^2 - r^2$$

Elle ne dépend pas de la droite choisie. Si $(MT)$ est tangente en $T$ : $MT^2 = M\Omega^2 - r^2$.

[[puissance]]

## 4. Lignes de niveau
| Condition sur $M$ | Ensemble dans le plan |
|---|---|
| $\overrightarrow{AM} \cdot \vec u = k$ | droite perpendiculaire à $\vec u$ |
| $MA^2 - MB^2 = k$ | droite perpendiculaire à $(AB)$ |
| $MA^2 + MB^2 = k$ ou $\overrightarrow{MA} \cdot \overrightarrow{MB} = k$ | cercle de centre $I$, point $I$ ou ensemble vide |

**Avec un barycentre** : si $G$ est le barycentre de $(A\,;\,a)$, $(B\,;\,b)$ avec $a + b \neq 0$,

$$a\,MA^2 + b\,MB^2 = (a + b)\,MG^2 + a\,GA^2 + b\,GB^2$$

## 5. Produit scalaire dans l’espace
Deux vecteurs de l’espace sont toujours dans un même plan : on définit leur produit scalaire comme dans ce plan. Les règles sont les mêmes.

**Base orthonormée** $(\vec i, \vec j, \vec k)$ : trois vecteurs de norme 1, deux à deux orthogonaux.

$$\vec u \cdot \vec v = xx' + yy' + zz' \qquad \lVert\vec u\rVert = \sqrt{x^2 + y^2 + z^2}$$

[[espace]]

- **Sphère** de centre $\Omega(a\,;\,b\,;\,c)$ et de rayon $r$ : $(x - a)^2 + (y - b)^2 + (z - c)^2 = r^2$.
- **Plan** passant par $A$ et de vecteur normal $\vec n(a\,;\,b\,;\,c)$ : ensemble des points $M$ tels que $\overrightarrow{AM} \cdot \vec n = 0$ ; son équation est $ax + by + cz + d = 0$.
- **Distance** du point $M_0$ à ce plan : $\dfrac{\lvert ax_0 + by_0 + cz_0 + d\rvert}{\sqrt{a^2 + b^2 + c^2}}$.
- Une droite est orthogonale à un plan si son vecteur directeur est orthogonal à **deux vecteurs non colinéaires** du plan.

## 6. Erreurs fréquentes
- Simplifier $\vec u \cdot \vec v = \vec u \cdot \vec w$ en $\vec v = \vec w$ : c’est faux ; on a seulement $\vec u \perp (\vec v - \vec w)$.
- Utiliser $xx' + yy'$ dans une base qui n’est pas orthonormée.
- Oublier la valeur absolue dans une distance.
- Écrire l’équation d’un cercle sans vérifier que $a^2 + b^2 - c > 0$.`,
  figures: {
    mediane: { titre: T`Théorème de la médiane : $MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$.`, vue: [-0.8, 9, -0.9, 5.8], l: 380, objets: [['poly', [[0, 0], [8, 0], [5.6, 5]], { f: 'b', c: 'b' }], ['seg', 4, 0, 5.6, 5, { c: 'r' }], ['pt', 0, 0, 'A', 'so'], ['pt', 8, 0, 'B', 'se'], ['pt', 4, 0, 'I', 's', { c: 'r' }], ['pt', 5.6, 5, 'M', 'n']] },
    puissance: { titre: T`Puissance de $M$ : $MA \times MB = MT^2 = M\Omega^2 - r^2$.`, vue: [-3, 8.6, -3, 3.6], l: 440, objets: [['cer', 0, 0, 2.5, { c: 'b', f: 'b' }], ['pt', 0, 0, 'Ω', 'so', { c: 'b' }], ['pt', 7, 0, 'M', 'e'], ['seg', 7, 0, 0.8929, 2.3351, { c: 'r' }], ['pt', 0.8929, 2.3351, 'T', 'n', { c: 'r' }], ['seg', 0, 0, 0.8929, 2.3351, { t: 1, c: 'g' }], ['droit', 0.8929, 2.3351, 249.08], ['seg', 0, 0, 7, 0, { t: 1, c: 'g' }], ['seg', 7, 0, -1.8923, -1.6338, { c: 'v' }], ['pt', -1.8923, -1.6338, 'B', 'so', { c: 'v' }], ['pt', 2.3473, -0.8601, 'A', 'se', { c: 'v' }]] },
    espace: { titre: T`Repère orthonormé de l’espace : le point $M(3\,;\,4\,;\,3)$ et ses projections.`, vue: [-3.4, 6.4, -2.6, 5], l: 400, objets: [['vec', 0, 0, -2.8, -2, '', { c: 'n', e: 1.4 }], ['vec', 0, 0, 6, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, 0, 0, 4.7, '', { c: 'n', e: 1.4 }], ['txt', -3.1, -1.8, 'x'], ['txt', 6.1, -0.4, 'y'], ['txt', 0.35, 4.6, 'z'], ['poly', [[0, 0], [-1.8, -1.3], [2.2, -1.3], [4, 0]], { f: 'b', c: 'b', t: 1 }], ['seg', 2.2, -1.3, 2.2, 1.7, { t: 1, c: 'g' }], ['seg', 0, 3, 2.2, 1.7, { t: 1, c: 'g' }], ['seg', 0, 0, 2.2, 1.7, { c: 'r' }], ['pt', 2.2, 1.7, 'M', 'ne', { c: 'r' }], ['pt', -1.8, -1.3, '3', 'no', { c: 'b' }], ['pt', 4, 0, '4', 'n', { c: 'b' }], ['pt', 0, 3, '3', 'o', { c: 'b' }], ['pt', 0, 0, 'O', 'no']] },
  },
  essentiel: [
    ['f', 'Al-Kashi', T`$a^2 = b^2 + c^2 - 2bc\cos\widehat A$`],
    ['f', 'Médiane', T`$MA^2 + MB^2 = 2MI^2 + \dfrac{AB^2}{2}$`],
    ['f', 'Distance à une droite', T`$\dfrac{\lvert ax_0 + by_0 + c\rvert}{\sqrt{a^2 + b^2}}$ en repère orthonormé`],
    ['p', 'Cercle de diamètre [AB]', T`Ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.`],
    ['f', 'Dans l’espace', T`$\vec u \cdot \vec v = xx' + yy' + zz'$ ; le plan $ax + by + cz + d = 0$ a pour vecteur normal $(a\,;\,b\,;\,c)$.`],
  ],
  exemples: [
    X('Résoudre un triangle', T`$AB = 5$, $AC = 8$ et $\widehat A = 60°$. Calculer $BC$, l’aire du triangle et l’angle $\widehat B$.`,
      T`$BC^2 = 25 + 64 - 2 \times 5 \times 8 \times \dfrac12 = 49$ : $BC = 7$. ¶ $\mathcal S = \dfrac12 \times 5 \times 8 \times \dfrac{\sqrt3}{2} = 10\sqrt3$. ¶ $\cos\widehat B = \dfrac{25 + 49 - 64}{2 \times 5 \times 7} = \dfrac{10}{70} = \dfrac17$.`,
      T`$BC = 7$, aire $10\sqrt3 \approx 17{,}3$ et $\widehat B \approx 81{,}8°$.`),
    X('Cercle et tangentes', T`Soit $(\mathcal C) : x^2 + y^2 - 4x + 2y - 20 = 0$. Trouver son centre et son rayon, puis l’équation de la tangente en $T(5\,;\,3)$. La droite $3x + 4y + 23 = 0$ est-elle tangente ?`,
      T`$(x - 2)^2 + (y + 1)^2 = 25$ : $\Omega(2\,;\,-1)$, $r = 5$. ¶ $T$ est sur le cercle : $9 + 16 = 25$. $\overrightarrow{\Omega T}(3\,;\,4)$ : $3(x - 5) + 4(y - 3) = 0$, soit $3x + 4y - 27 = 0$. ¶ Distance de $\Omega$ à la droite : $\dfrac{\lvert 6 - 4 + 23\rvert}{5} = 5$.`,
      T`Tangente en $T$ : $3x + 4y - 27 = 0$. La seconde droite est aussi tangente, car sa distance au centre est égale au rayon.`),
    X('Une ligne de niveau', T`$A$ et $B$ sont distants de 6 cm, $I$ est le milieu de $[AB]$. Déterminer l’ensemble des points $M$ tels que $MA^2 + MB^2 = 50$, puis tels que $MA^2 - MB^2 = 12$.`,
      T`$2MI^2 + \dfrac{36}{2} = 50$, donc $MI^2 = 16$. ¶ $2\,\overrightarrow{AB} \cdot \overrightarrow{IM} = 12$ : si $H$ est le projeté de $M$ sur $(AB)$, $\overline{AB} \times \overline{IH} = 6$, donc $\overline{IH} = 1$.`,
      T`Cercle de centre $I$ et de rayon 4 cm ; droite perpendiculaire à $(AB)$ au point $H$ situé à 1 cm de $I$, du côté de $B$.`),
    X('Un plan dans l’espace', T`Déterminer une équation du plan passant par $A(1\,;\,2\,;\,-1)$ et de vecteur normal $\vec n(2\,;\,-1\,;\,2)$, puis la distance de $B(4\,;\,0\,;\,3)$ à ce plan.`,
      T`$2(x - 1) - (y - 2) + 2(z + 1) = 0$, soit $2x - y + 2z + 2 = 0$. ¶ $\dfrac{\lvert 8 - 0 + 6 + 2\rvert}{\sqrt{4 + 1 + 4}} = \dfrac{16}{3}$.`,
      T`Plan $2x - y + 2z + 2 = 0$ ; distance $\dfrac{16}{3} \approx 5{,}33$.`),
  ],
  exercices: [
    N(1, T`$\vec u(3\,;\,-2\,;\,1)$ et $\vec v(4\,;\,5\,;\,k)$ sont orthogonaux. Calculer $k$.`, -2, T`$12 - 10 + k = 0$ donne $k = -2$.`, { calc: () => 10 - 12 }),
    N(1, T`Calculer la distance du point $M(4\,;\,1)$ à la droite $3x - 4y + 7 = 0$.`, 3, T`$\dfrac{\lvert 12 - 4 + 7\rvert}{5} = \dfrac{15}{5} = 3$.`, { calc: () => Math.abs(12 - 4 + 7) / 5 }),
    C(1, T`L’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est :`, T`la médiatrice de $[AB]$ ¶ le cercle de diamètre $[AB]$ ¶ la droite $(AB)$ ¶ le milieu de $[AB]$`, 1, T`L’angle $\widehat{AMB}$ est droit, ou $M$ est en $A$ ou en $B$.`),
    N(1, T`Dans un triangle, $AB = 6$, $AC = 4$ et $\widehat A = 120°$. Calculer $BC^2$.`, 76, T`$36 + 16 - 2 \times 6 \times 4 \times (-0{,}5) = 76$.`, { calc: () => 36 + 16 + 24 }),
    N(2, T`$ABC$ est un triangle avec $AB = 7$, $AC = 9$, $BC = 8$. Calculer la longueur de la médiane $[AI]$.`, 7, T`$AB^2 + AC^2 = 2AI^2 + \dfrac{BC^2}{2}$ : $130 = 2AI^2 + 32$, donc $AI^2 = 49$.`, { calc: () => Math.sqrt((49 + 81 - 32) / 2) }),
    L(2, T`$A(1\,;\,1)$, $B(5\,;\,3)$, $C(2\,;\,6)$.

1. Déterminer une équation de la hauteur issue de $A$.
2. Déterminer une équation de la médiatrice de $[AB]$.
3. Calculer la distance de $A$ à $(BC)$ et l’aire du triangle.`,
      T`$\overrightarrow{BC}(-3\,;\,3)$ est normal à la hauteur : $-3(x - 1) + 3(y - 1) = 0$, soit $y = x$. ¶ Milieu $(3\,;\,2)$, $\overrightarrow{AB}(4\,;\,2)$ : $4(x - 3) + 2(y - 2) = 0$, soit $2x + y - 8 = 0$. ¶ $(BC) : x + y - 8 = 0$ ; distance $\dfrac{6}{\sqrt2} = 3\sqrt2$ ; $BC = 3\sqrt2$ ; aire $\dfrac12 \times 3\sqrt2 \times 3\sqrt2 = 9$.`),
    L(2, T`Déterminer, suivant $m$, la nature de l’ensemble $(E_m) : x^2 + y^2 - 2mx + 4y + m + 6 = 0$.`,
      T`$(x - m)^2 + (y + 2)^2 = m^2 + 4 - m - 6 = m^2 - m - 2 = (m + 1)(m - 2)$. ¶ $m < -1$ ou $m > 2$ : cercle de centre $(m\,;\,-2)$ et de rayon $\sqrt{m^2 - m - 2}$. ¶ $m = -1$ ou $m = 2$ : un point. ¶ $-1 < m < 2$ : ensemble vide.`),
    N(2, T`Un point $M$ est à 13 cm du centre d’un cercle de rayon 5 cm. Quelle est la longueur de la tangente issue de $M$, en cm ?`, 12, T`$MT^2 = 169 - 25 = 144$.`, { unite: 'cm', calc: () => Math.sqrt(169 - 25) }),
    L(2, T`$ABCDEFGH$ est un cube d’arête 1. On prend $A$ pour origine et $(\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$ pour base orthonormée.

1. Donner les coordonnées de $G$, $B$, $D$ et $E$.
2. Montrer que $(AG)$ est orthogonale au plan $(BDE)$.
3. Écrire une équation de ce plan et calculer la distance de $A$ à $(BDE)$.`,
      T`$G(1\,;\,1\,;\,1)$, $B(1\,;\,0\,;\,0)$, $D(0\,;\,1\,;\,0)$, $E(0\,;\,0\,;\,1)$. ¶ $\overrightarrow{BD}(-1\,;\,1\,;\,0)$ et $\overrightarrow{BE}(-1\,;\,0\,;\,1)$ : leurs produits scalaires avec $\overrightarrow{AG}(1\,;\,1\,;\,1)$ sont nuls, et ils ne sont pas colinéaires. ¶ $x + y + z - 1 = 0$ ; distance $\dfrac{1}{\sqrt3} = \dfrac{\sqrt3}{3}$, soit le tiers de la diagonale $AG = \sqrt3$.`),
    L(3, T`$A$ et $B$ sont deux points tels que $AB = 6$.

1. Construire $G$, barycentre de $(A\,;\,1)$ et $(B\,;\,2)$. Calculer $GA$ et $GB$.
2. Montrer que $MA^2 + 2MB^2 = 3MG^2 + 24$.
3. Déterminer l’ensemble $(\Gamma)$ des points $M$ tels que $MA^2 + 2MB^2 = 51$.
4. Déterminer l’ensemble des points $M$ tels que $\dfrac{MA}{MB} = 2$. (Écrire $MA^2 - 4MB^2 = 0$ et utiliser un produit scalaire.)`,
      T`$\overrightarrow{AG} = \dfrac23\overrightarrow{AB}$ : $GA = 4$, $GB = 2$. ¶ $GA^2 + 2GB^2 = 16 + 8 = 24$, d’où la formule. ¶ $3MG^2 = 27$ : **cercle de centre** $G$ **et de rayon 3**. ¶ $(\overrightarrow{MA} - 2\overrightarrow{MB}) \cdot (\overrightarrow{MA} + 2\overrightarrow{MB}) = 0$. Avec $K$ barycentre de $(A\,;\,1)$, $(B\,;\,-2)$ : $\overrightarrow{MA} - 2\overrightarrow{MB} = -\overrightarrow{MK}$ et $\overrightarrow{MA} + 2\overrightarrow{MB} = 3\overrightarrow{MG}$. Donc $\overrightarrow{MK} \cdot \overrightarrow{MG} = 0$ : **cercle de diamètre** $[GK]$, où $K$ est le symétrique de $A$ par rapport à $B$.`),
    L(3, T`**Tirer une remorque.** Deux personnes tirent une pirogue échouée avec des cordes. Les forces ont pour intensités $F_1 = 400$ N et $F_2 = 300$ N et font entre elles un angle de 50°.

1. Exprimer $\lVert\vec F_1 + \vec F_2\rVert^2$ avec un produit scalaire et calculer l’intensité de la résultante.
2. Quel angle la résultante fait-elle avec $\vec F_1$ ?
3. La pirogue avance de 12 m dans la direction de la résultante. Calculer le travail de chaque force et vérifier que leur somme est le travail de la résultante.
4. Pour quel angle entre les cordes la résultante vaudrait-elle 500 N ?`,
      T`$F^2 = 400^2 + 300^2 + 2 \times 400 \times 300 \times \cos 50° \approx 404269$ : $F \approx 636$ N. ¶ $\vec F_1 \cdot \vec F = F_1^2 + \vec F_1 \cdot \vec F_2 \approx 160000 + 77135 = 237135$ ; $\cos\alpha \approx \dfrac{237135}{400 \times 635{,}8} \approx 0{,}932$, donc $\alpha \approx 21°$. ¶ $W_1 \approx 400 \times 12 \times 0{,}932 \approx 4475$ J ; angle de $\vec F_2$ : environ 29°, $W_2 \approx 3155$ J ; somme : environ 7 630 J, et $635{,}8 \times 12 \approx 7630$ J. ¶ $500^2 = 400^2 + 300^2$ : il faut $\cos\theta = 0$, soit un angle de **90°**.`),
  ],
  questions: [
    V('Que devient la formule d’Al-Kashi si l’angle est droit ?', 'Le cosinus est nul : on retrouve le théorème de Pythagore.'),
    V('Comment reconnaître un angle obtus avec un produit scalaire ?', 'Le produit scalaire des vecteurs qui portent les côtés est négatif.'),
    V(T`Pourquoi le vecteur $(a\,;\,b)$ est-il normal à la droite $ax + by + c = 0$ ?`, T`Un vecteur directeur est $(-b\,;\,a)$, et $a \times (-b) + b \times a = 0$.`),
    V('Dans l’espace, l’ensemble des points à 3 cm d’un point est-il un cercle ?', 'Non, c’est une sphère. Dans le plan, c’est un cercle.'),
  ],
  quiz: [
    Q(T`$\vec u \cdot \vec v = 0$ avec deux vecteurs non nuls signifie qu’ils sont :`, T`colinéaires ¶ égaux ¶ orthogonaux ¶ opposés`, 2, 'C’est la caractérisation de l’orthogonalité.'),
    Q(T`Le centre du cercle $x^2 + y^2 + 6x - 8y = 0$ est :`, T`$(6\,;\,-8)$ ¶ $(3\,;\,-4)$ ¶ $(-3\,;\,4)$ ¶ $(-6\,;\,8)$`, 2, T`$(x + 3)^2 + (y - 4)^2 = 25$.`),
    Q(T`Un vecteur normal au plan $x - 2y + 5 = 0$ (dans l’espace) est :`, T`$(1\,;\,-2\,;\,5)$ ¶ $(1\,;\,-2\,;\,0)$ ¶ $(2\,;\,1\,;\,0)$ ¶ $(0\,;\,0\,;\,1)$`, 1, T`Le coefficient de $z$ est 0 ; 5 est la constante.`),
    Q(T`L’ensemble des points $M$ tels que $MA^2 - MB^2 = 5$ est :`, T`un cercle ¶ une droite perpendiculaire à $(AB)$ ¶ un segment ¶ vide`, 1, T`$2\,\overrightarrow{AB} \cdot \overrightarrow{IM} = 5$.`),
    Q('Si une droite coupe un cercle, sa distance au centre est :', T`égale au rayon ¶ supérieure au rayon ¶ inférieure au rayon ¶ nulle`, 2, 'Égale au rayon : elle est tangente.'),
  ],
  controles: [
    ['point de tangence', () => { const [x, y] = [0.8929, 2.3351]; return Math.abs(x * x + y * y - 6.25) < 0.01 && Math.abs((x - 7) * x + y * y) < 0.01; }],
    ['points A et B', () => [[-1.8923, -1.6338], [2.3473, -0.8601]].every(([x, y]) => Math.abs(Math.hypot(x, y) - 2.5) < 0.01)],
    ['alignement', () => [(-1.6338) / (-1.8923 - 7), -0.8601 / (2.3473 - 7), 0.002]],
    ['résultante', () => [Math.sqrt(250000 + 240000 * Math.cos((50 * Math.PI) / 180)), 635.8, 0.1]],
    ['travaux', () => { const a = (50 * Math.PI) / 180; const F = Math.sqrt(250000 + 240000 * Math.cos(a)); const w1 = (12 * (160000 + 120000 * Math.cos(a))) / F; return [w1, 4475, 2]; }],
    ['angle B', () => [(Math.acos(1 / 7) * 180) / Math.PI, 81.8, 0.05]],
  ],
});
