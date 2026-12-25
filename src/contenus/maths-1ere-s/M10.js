// Mathématiques Première S, M10 : vecteurs et barycentre. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-1ere-s:M10', {
  source: source('chapitre M10'),
  objectifs: T`
Calculer avec des vecteurs dans le plan et dans l’espace.
Construire le barycentre de deux, trois ou quatre points pondérés.
Utiliser les barycentres partiels pour montrer un alignement ou un concours de droites.
Réduire une somme de vecteurs et déterminer un ensemble de points.
Trouver le centre d’inertie d’une plaque homogène, pleine ou évidée.`,
  prerequis: T`
Calcul vectoriel et barycentre de deux points (Seconde, chapitre M1).
Coordonnées et colinéarité (Seconde, chapitre M2).
Milieux, centre de gravité d’un triangle.`,
  cours: T`
## 1. Vecteurs du plan et de l’espace
Les règles vues dans le plan restent vraies dans l’espace : relation de Chasles, règle du parallélogramme, multiplication par un réel, colinéarité.

$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$$

$\vec u$ et $\vec v$ sont **colinéaires** s’il existe un réel $k$ tel que $\vec v = k\vec u$ (ou $\vec u = \vec 0$). Les points $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.

$I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{IA} + \overrightarrow{IB} = \vec 0$ ; alors, pour tout point $M$ : $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$.

## 2. Barycentre
**Point pondéré** : un couple $(A\,;\,a)$ formé d’un point et d’un réel, son **coefficient**.

**Théorème et définition.** Si $a + b + c \neq 0$, il existe un unique point $G$ tel que :

$$a\,\overrightarrow{GA} + b\,\overrightarrow{GB} + c\,\overrightarrow{GC} = \vec 0$$

C’est le **barycentre** de $(A\,;\,a)$, $(B\,;\,b)$, $(C\,;\,c)$. (Même définition pour deux ou quatre points.) Si les coefficients sont égaux, $G$ est l’**isobarycentre**.

**Construire.** En choisissant $A$ comme origine :

$$\overrightarrow{AG} = \frac{b}{a + b + c}\,\overrightarrow{AB} + \frac{c}{a + b + c}\,\overrightarrow{AC}$$

Pour deux points : $\overrightarrow{AG} = \dfrac{b}{a + b}\,\overrightarrow{AB}$, donc $G$ est sur la droite $(AB)$.

**Propriétés.**
- **Homogénéité** : on ne change pas $G$ en multipliant tous les coefficients par un même réel non nul.
- **Coordonnées** : $x_G = \dfrac{a x_A + b x_B + c x_C}{a + b + c}$, et de même pour $y_G$ (et $z_G$).

## 3. Propriété fondamentale et réduction
Si $G$ est le barycentre et si $M$ est un point **quelconque** :

$$a\,\overrightarrow{MA} + b\,\overrightarrow{MB} + c\,\overrightarrow{MC} = (a + b + c)\,\overrightarrow{MG}$$

**Cas où la somme des coefficients est nulle.** Le vecteur $a\,\overrightarrow{MA} + b\,\overrightarrow{MB} + c\,\overrightarrow{MC}$ ne dépend pas de $M$ : il est **constant**. On le calcule en plaçant $M$ en $A$, par exemple.

**Lignes de niveau.** Ces écritures réduites permettent de trouver des ensembles de points :
- $\lVert\overrightarrow{MG}\rVert = r$ : cercle de centre $G$ et de rayon $r$ (sphère dans l’espace) ;
- $\lVert\overrightarrow{MG}\rVert = \lVert\overrightarrow{MH}\rVert$ : médiatrice de $[GH]$ (plan médiateur dans l’espace).

## 4. Barycentres partiels
**Théorème.** On ne change pas le barycentre de trois points (ou plus) en remplaçant deux d’entre eux par **leur barycentre**, affecté de la **somme** de leurs coefficients (non nulle).

**Exemple.** $G$ barycentre de $(A\,;\,1)$, $(B\,;\,2)$, $(C\,;\,3)$. Soit $H$ le barycentre de $(A\,;\,1)$, $(B\,;\,2)$ : $G$ est le barycentre de $(H\,;\,3)$ et $(C\,;\,3)$, donc le **milieu** de $[HC]$.

[[partiels]]

**Applications.**
- **Alignement** : montrer qu’un point est barycentre des deux autres.
- **Droites concourantes** : montrer que chacune passe par le même barycentre $G$.
- **Centre de gravité** d’un triangle : isobarycentre des sommets, aux $\dfrac23$ de chaque médiane en partant du sommet.
- **Tétraèdre** : l’isobarycentre des quatre sommets est sur chaque segment qui joint un sommet au centre de gravité de la face opposée, aux $\dfrac34$ en partant du sommet.

## 5. Centre d’inertie d’une plaque homogène
On considère une plaque mince homogène, d’épaisseur constante : sa masse est proportionnelle à son **aire**.

1. Si la plaque a un centre ou un axe de symétrie, son centre d’inertie est ce centre, ou se trouve sur cet axe.
2. Plaque triangulaire : c’est le centre de gravité du triangle.
3. Plaque formée de deux morceaux d’aires $\mathcal A_1$ et $\mathcal A_2$, de centres $G_1$ et $G_2$ : barycentre de $(G_1\,;\,\mathcal A_1)$ et $(G_2\,;\,\mathcal A_2)$.
4. Plaque **évidée** : on compte le morceau retiré avec un coefficient **négatif**, barycentre de $(G_1\,;\,\mathcal A_1)$ et $(G_2\,;\,-\mathcal A_2)$.

[[evidee]]

## 6. Erreurs fréquentes
- Parler de barycentre alors que la somme des coefficients est nulle.
- Se tromper de sens : $G$ est plus proche du point qui a le plus grand coefficient (coefficients positifs).
- Regrouper deux points en oubliant d’additionner leurs coefficients.
- Écrire $\lVert\vec u + \vec v\rVert = \lVert\vec u\rVert + \lVert\vec v\rVert$ : c’est faux en général.`,
  figures: {
    partiels: { titre: T`$H$ est le barycentre de $(A\,;\,1)$, $(B\,;\,2)$ ; $G$, barycentre de $(H\,;\,3)$, $(C\,;\,3)$, est le milieu de $[HC]$.`, vue: [-0.6, 9.6, -0.8, 6.8], l: 400, objets: [['poly', [[0, 0], [9, 0], [3, 6]], { f: 'b', c: 'b' }], ['pt', 0, 0, 'A', 'so'], ['pt', 9, 0, 'B', 'se'], ['pt', 3, 6, 'C', 'n'], ['pt', 6, 0, 'H', 's', { c: 'o' }], ['seg', 6, 0, 3, 6, { c: 'o' }], ['pt', 4.5, 3, 'G', 'e', { c: 'r' }]] },
    evidee: { titre: T`Un carré de côté 6 dont on a retiré un carré de côté 3 : $G$ est le barycentre de $(O\,;\,36)$ et $(K\,;\,-9)$.`, vue: [-0.6, 6.8, -0.6, 6.8], l: 340, objets: [['poly', [[0, 0], [6, 0], [6, 3], [3, 3], [3, 6], [0, 6]], { f: 'j', c: 'n' }], ['seg', 3, 6, 6, 6, { t: 1, c: 'g' }], ['seg', 6, 6, 6, 3, { t: 1, c: 'g' }], ['dr', 0, 0, 1, 1, { t: 1, c: 'g' }], ['pt', 3, 3, 'O', 'e', { c: 'b' }], ['pt', 4.5, 4.5, 'K', 'e', { c: 'o' }], ['pt', 2.5, 2.5, 'G', 'o', { c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Barycentre', T`$a\overrightarrow{GA} + b\overrightarrow{GB} + c\overrightarrow{GC} = \vec 0$ avec $a + b + c \neq 0$.`],
    ['p', 'Réduction', T`$a\overrightarrow{MA} + b\overrightarrow{MB} + c\overrightarrow{MC} = (a + b + c)\overrightarrow{MG}$ pour tout point $M$.`],
    ['p', 'Barycentres partiels', 'On remplace deux points par leur barycentre, avec la somme de leurs coefficients.'],
    ['f', 'Coordonnées', T`$x_G = \dfrac{a x_A + b x_B + c x_C}{a + b + c}$`],
    ['r', 'Plaque évidée', 'On affecte la partie retirée d’une aire négative.'],
  ],
  exemples: [
    X('Montrer un alignement', T`$ABC$ est un triangle. $I$ est le milieu de $[BC]$, $K$ le milieu de $[AI]$ et $J$ le point tel que $\overrightarrow{AJ} = \dfrac13\overrightarrow{AC}$. Montrer que $B$, $K$ et $J$ sont alignés.`,
      T`$I$ est l’isobarycentre de $B$ et $C$ ; $K$ est donc le barycentre de $(A\,;\,2)$, $(B\,;\,1)$, $(C\,;\,1)$. ¶ $\overrightarrow{AJ} = \dfrac13\overrightarrow{AC}$ : $J$ est le barycentre de $(A\,;\,2)$, $(C\,;\,1)$. ¶ On regroupe $A$ et $C$ : $K$ est le barycentre de $(J\,;\,3)$ et $(B\,;\,1)$.`,
      T`$K$ est sur la droite $(BJ)$ : les trois points sont alignés, et $\overrightarrow{JK} = \dfrac14\overrightarrow{JB}$.`),
    X('Un ensemble de points', T`$ABC$ est un triangle équilatéral de côté 6 cm, de centre de gravité $G$. Déterminer l’ensemble des points $M$ du plan tels que $\lVert\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC}\rVert = 9$, puis tels que $\lVert\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC}\rVert = \lVert 2\overrightarrow{MA} - \overrightarrow{MB} - \overrightarrow{MC}\rVert$.`,
      T`$\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC} = 3\overrightarrow{MG}$ : la première condition s’écrit $MG = 3$. ¶ La somme $2 - 1 - 1$ est nulle : le vecteur est constant. En $M = A$ : $-\overrightarrow{AB} - \overrightarrow{AC} = -2\overrightarrow{AI}$, avec $I$ milieu de $[BC]$. ¶ $AI = 6 \times \dfrac{\sqrt3}{2} = 3\sqrt3$, donc sa norme est $6\sqrt3$. ¶ $3MG = 6\sqrt3$, soit $MG = 2\sqrt3$. Or $AG = \dfrac23 AI = 2\sqrt3$.`,
      'Premier ensemble : cercle de centre G et de rayon 3 cm. Second : cercle de centre G passant par A, c’est-à-dire le cercle circonscrit.'),
    X('Une plaque évidée', T`Retrouver la position du centre d’inertie $G$ de la plaque de la figure (carré de 6 cm, carré retiré de 3 cm).`,
      T`Aires : 36 et 9. Dans le repère d’origine $A$, coin en bas à gauche : $O(3\,;\,3)$ et $K(4{,}5\,;\,4{,}5)$. ¶ $x_G = \dfrac{36 \times 3 - 9 \times 4{,}5}{36 - 9} = \dfrac{108 - 40{,}5}{27} = 2{,}5$. ¶ Par symétrie, $y_G = 2{,}5$.`,
      T`$G(2{,}5\,;\,2{,}5)$. *Vérification* : la plaque est formée de trois carrés de côté 3, de centres $(1{,}5\,;\,1{,}5)$, $(4{,}5\,;\,1{,}5)$, $(1{,}5\,;\,4{,}5)$ ; moyenne des abscisses : $\dfrac{7{,}5}{3} = 2{,}5$.`),
  ],
  exercices: [
    N(1, T`$A(1\,;\,2)$, $B(5\,;\,-2)$ et $C(3\,;\,6)$. Calculer l’abscisse du barycentre de $(A\,;\,1)$, $(B\,;\,2)$, $(C\,;\,1)$.`, 3.5, T`$\dfrac{1 + 10 + 3}{4} = 3{,}5$.`, { calc: () => (1 + 10 + 3) / 4 }),
    C(1, T`Si $\overrightarrow{AG} = \dfrac35\overrightarrow{AB}$, alors $G$ est le barycentre de :`, T`$(A\,;\,3)$, $(B\,;\,2)$ ¶ $(A\,;\,2)$, $(B\,;\,3)$ ¶ $(A\,;\,3)$, $(B\,;\,5)$ ¶ $(A\,;\,5)$, $(B\,;\,3)$`, 1, T`$\overrightarrow{AG} = \dfrac{b}{a + b}\overrightarrow{AB}$ avec $b = 3$ et $a + b = 5$.`),
    C(1, T`Pour tout point $M$, le vecteur $3\overrightarrow{MA} - \overrightarrow{MB} - 2\overrightarrow{MC}$ :`, T`est nul ¶ est égal à $6\overrightarrow{MG}$ ¶ ne dépend pas de $M$ ¶ n’existe pas`, 2, T`$3 - 1 - 2 = 0$ : la somme des coefficients est nulle.`),
    N(1, T`$G$ est le centre de gravité du triangle $ABC$ et $I$ le milieu de $[BC]$. Si $AI = 12$ cm, combien vaut $AG$, en cm ?`, 8, T`$AG = \dfrac23 \times 12 = 8$.`, { unite: 'cm', calc: () => (2 / 3) * 12 }),
    L(2, T`$ABC$ est un triangle. Construire le barycentre $G$ de $(A\,;\,2)$, $(B\,;\,1)$, $(C\,;\,-1)$, d’abord avec une relation vectorielle, puis avec un barycentre partiel. Que peut-on dire des droites $(AG)$ et $(BC)$ ?`,
      T`La somme vaut 2 : $\overrightarrow{AG} = \dfrac12\overrightarrow{AB} - \dfrac12\overrightarrow{AC} = \dfrac12\overrightarrow{CB}$. ¶ Barycentre partiel de $(A\,;\,2)$ et $(B\,;\,1)$ : $H$ tel que $\overrightarrow{AH} = \dfrac13\overrightarrow{AB}$, de coefficient 3 ; puis $\overrightarrow{HG} = \dfrac{-1}{2}\overrightarrow{HC}$. ¶ $\overrightarrow{AG} = \dfrac12\overrightarrow{CB}$ : les droites sont **parallèles**.`),
    N(2, T`Un quadrilatère $ABCD$ a pour isobarycentre $G$. $I$ est le milieu de $[AB]$ et $J$ celui de $[CD]$. Si $IJ = 14$ cm, combien vaut $IG$, en cm ?`, 7, T`$G$ est le barycentre de $(I\,;\,2)$, $(J\,;\,2)$ : c’est le milieu de $[IJ]$.`, { unite: 'cm', calc: () => 14 / 2 }),
    L(2, T`$ABC$ est un triangle ; $P$, $Q$, $R$ sont définis par $\overrightarrow{BP} = \dfrac23\overrightarrow{BC}$, $\overrightarrow{CQ} = \dfrac13\overrightarrow{CA}$ et $R$ est le milieu de $[AB]$. Trouver trois coefficients pour que $P$, $Q$, $R$ soient des barycentres partiels, puis montrer que $(AP)$, $(BQ)$ et $(CR)$ sont concourantes.`,
      T`$P$ : $(B\,;\,1)$, $(C\,;\,2)$. $Q$ : $\overrightarrow{CQ} = \dfrac13\overrightarrow{CA}$ donne $(C\,;\,2)$, $(A\,;\,1)$. $R$ : $(A\,;\,1)$, $(B\,;\,1)$. ¶ Soit $G$ le barycentre de $(A\,;\,1)$, $(B\,;\,1)$, $(C\,;\,2)$. En regroupant $B$ et $C$ : $G \in (AP)$ ; $A$ et $C$ : $G \in (BQ)$ ; $A$ et $B$ : $G \in (CR)$. ¶ Les trois droites passent par $G$ : elles sont **concourantes**.`),
    N(2, T`Une plaque rectangulaire de 10 cm sur 4 cm est prolongée par une plaque carrée de 4 cm, du même matériau, collée sur le côté de 4 cm. À quelle distance du bord gauche se trouve le centre d’inertie de l’ensemble ?`, 7, T`Aires 40 et 16, centres à 5 cm et 12 cm du bord gauche. ¶ $\dfrac{40 \times 5 + 16 \times 12}{56} = \dfrac{392}{56} = 7$. On retrouve un rectangle de 14 cm de long.`, { unite: 'cm', calc: () => (40 * 5 + 16 * 12) / 56 }),
    L(2, T`$A$ et $B$ sont deux points distants de 8 cm. Déterminer et construire l’ensemble des points $M$ du plan tels que :

1. $\lVert\overrightarrow{MA} + 3\overrightarrow{MB}\rVert = 12$
2. $\lVert\overrightarrow{MA} + 3\overrightarrow{MB}\rVert = \lVert 3\overrightarrow{MA} + \overrightarrow{MB}\rVert$`,
      T`$G$ barycentre de $(A\,;\,1)$, $(B\,;\,3)$ : $\overrightarrow{AG} = \dfrac34\overrightarrow{AB}$, à 6 cm de $A$. $4MG = 12$ : **cercle de centre** $G$ **et de rayon 3 cm**. ¶ $H$ barycentre de $(A\,;\,3)$, $(B\,;\,1)$, à 2 cm de $A$ : $MG = MH$, **médiatrice de** $[GH]$, qui est aussi celle de $[AB]$.`),
    L(3, T`$ABCD$ est un tétraèdre ; $G_1$ est le centre de gravité du triangle $BCD$ et $G$ l’isobarycentre des quatre sommets.

1. Montrer que $G$ est sur $[AG_1]$ et préciser sa position.
2. Montrer que $G$ est aussi le milieu du segment qui joint les milieux $I$ de $[AB]$ et $J$ de $[CD]$.
3. En déduire que sept droites remarquables du tétraèdre sont concourantes.
4. Déterminer l’ensemble des points $M$ de l’espace tels que $\lVert\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC} + \overrightarrow{MD}\rVert = 2AB$.`,
      T`$G$ est le barycentre de $(A\,;\,1)$, $(G_1\,;\,3)$ : $\overrightarrow{AG} = \dfrac34\overrightarrow{AG_1}$. ¶ En regroupant $A$ et $B$, puis $C$ et $D$ : barycentre de $(I\,;\,2)$, $(J\,;\,2)$, donc milieu de $[IJ]$. ¶ Les **4 droites** joignant un sommet au centre de gravité de la face opposée et les **3 droites** joignant les milieux de deux arêtes opposées passent toutes par $G$. ¶ $4MG = 2AB$ : **sphère** de centre $G$ et de rayon $\dfrac{AB}{2}$.`),
    L(3, T`**Équilibrer un mobile.** On suspend une plaque en forme de L à un fil. Elle est formée d’un rectangle vertical de 2 cm sur 10 cm et d’un rectangle horizontal de 6 cm sur 2 cm, collé en bas à droite du premier. On prend pour origine le coin en bas à gauche.

1. Donner l’aire et le centre d’inertie de chaque rectangle.
2. Calculer les coordonnées du centre d’inertie $G$ de la plaque.
3. $G$ est-il un point de la plaque ?
4. On accroche le fil au bord supérieur, au point $S(1\,;\,10)$. De quel angle le grand côté s’incline-t-il par rapport à la verticale ? (À l’équilibre, $G$ est sur la verticale de $S$.)`,
      T`Vertical : aire 20, centre $(1\,;\,5)$. Horizontal : aire 12, centre $(5\,;\,1)$. ¶ $x_G = \dfrac{20 \times 1 + 12 \times 5}{32} = 2{,}5$ ; $y_G = \dfrac{20 \times 5 + 12 \times 1}{32} = 3{,}5$. ¶ Le rectangle vertical va jusqu’à $x = 2$ et l’horizontal jusqu’à $y = 2$ : $G(2{,}5\,;\,3{,}5)$ est **en dehors** de la plaque. ¶ $\overrightarrow{SG}(1{,}5\,;\,-6{,}5)$ : $\tan\alpha = \dfrac{1{,}5}{6{,}5} \approx 0{,}231$, donc $\alpha \approx 13°$.`),
  ],
  questions: [
    V('Le barycentre de trois points est-il toujours à l’intérieur du triangle ?', 'Seulement si les trois coefficients sont de même signe. Avec un coefficient négatif, il peut être à l’extérieur.'),
    V('Pourquoi peut-on multiplier tous les coefficients par le même nombre ?', 'On multiplie toute l’égalité vectorielle par ce nombre : elle reste vraie. On choisit ainsi des coefficients entiers.'),
    V('Où est, en physique, le barycentre ?', 'C’est le centre d’inertie d’un ensemble de masses : les coefficients sont les masses.'),
    V(T`Que devient la figure du barycentre si $a + b = 0$ ?`, T`$a\overrightarrow{GA} - a\overrightarrow{GB} = a\overrightarrow{BA}$, qui n’est jamais nul si $A \neq B$ et $a \neq 0$ : aucun point ne convient.`),
  ],
  quiz: [
    Q(T`$G$ est l’isobarycentre de $A$ et $B$ : c’est`, T`le point $A$ ¶ le milieu de $[AB]$ ¶ un point extérieur à $[AB]$ ¶ le tiers de $[AB]$`, 1, 'Les coefficients sont égaux.'),
    Q(T`$\overrightarrow{MA} + 2\overrightarrow{MB} + 3\overrightarrow{MC}$ est égal à :`, T`$\overrightarrow{MG}$ ¶ $3\overrightarrow{MG}$ ¶ $6\overrightarrow{MG}$ ¶ $\vec 0$`, 2, T`$1 + 2 + 3 = 6$.`),
    Q('Pour montrer que trois points sont alignés, on peut :', T`calculer une aire ¶ montrer que l’un est barycentre des deux autres ¶ calculer un périmètre ¶ montrer qu’ils sont distincts`, 1, 'Le barycentre de deux points est sur la droite qui les joint.'),
    Q(T`L’ensemble des points $M$ du plan tels que $MG = MH$ est :`, T`un cercle ¶ la droite $(GH)$ ¶ la médiatrice de $[GH]$ ¶ un point`, 2, 'Points équidistants de G et de H.'),
    Q('Pour une plaque percée d’un trou, le trou est compté avec :', T`une aire négative ¶ une aire nulle ¶ une aire double ¶ un coefficient 1`, 0, 'On retire de la matière.'),
  ],
  controles: [['inclinaison', () => [(Math.atan(1.5 / 6.5) * 180) / Math.PI, 13, 0.05]]],
});
