// Mathématiques Seconde S, M2 : repérage cartésien et équations de droites. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M2', {
  source: source('chapitre M2'),
  objectifs: T`
Utiliser la mesure algébrique et le théorème de Thalès avec des mesures algébriques.
Calculer les coordonnées d’un vecteur, d’un milieu et d’un barycentre dans un repère quelconque.
Reconnaître des vecteurs colinéaires avec le déterminant.
Déterminer une équation cartésienne, une équation réduite et une représentation paramétrique d’une droite.
Étudier la position relative de deux droites et calculer leur point d’intersection.
Écrire l’équation d’une courbe après un changement d’origine du repère.`,
  prerequis: T`
Vecteurs, colinéarité et barycentre (chapitre M1).
Coordonnées d’un point dans un repère du plan (4e et 3e).
Résolution d’un système de deux équations à deux inconnues (3e).
Fonctions affines et droites (3e).`,
  cours: T`
## 1. Mesure algébrique sur un axe
Un **axe** est une droite munie d’un repère $(O\,;\,\vec{i})$. L’**abscisse** d’un point $M$ de l’axe est le réel $x$ tel que $\overrightarrow{OM} = x\vec i$.

**Définition.** Pour deux points $A$ et $B$ de l’axe, la **mesure algébrique** $\overline{AB}$ est le réel tel que $\overrightarrow{AB} = \overline{AB}\;\vec i$. Elle est positive si $\overrightarrow{AB}$ a le sens de $\vec i$, négative sinon.

$$\overline{AB} = x_B - x_A \qquad \overline{BA} = -\overline{AB} \qquad \overline{AB} + \overline{BC} = \overline{AC}$$

Si $\vec i$ est de norme 1, alors $AB = |\overline{AB}|$ : la distance est la valeur absolue de la mesure algébrique.

## 2. Théorème de Thalès avec des mesures algébriques
**Théorème.** $(D_1)$, $(D_2)$ et $(D_3)$ sont trois droites parallèles. Une sécante les coupe en $A$, $B$, $C$, une autre sécante les coupe en $A'$, $B'$, $C'$. Alors :

$$\frac{\overline{AB}}{\overline{AC}} = \frac{\overline{A'B'}}{\overline{A'C'}}$$

**Réciproque.** Si $(AA') \parallel (CC')$ et si $\dfrac{\overline{AB}}{\overline{AC}} = \dfrac{\overline{A'B'}}{\overline{A'C'}}$, alors $(BB')$ est parallèle à $(AA')$.

[[thales]]

L’intérêt des mesures algébriques est de contenir l’**ordre** des points : l’égalité des rapports de distances ne suffit pas pour la réciproque, car deux points d’une droite peuvent donner le même rapport de longueurs, l’un sur le segment, l’autre à l’extérieur.

## 3. Coordonnées dans un repère du plan
Une **base** du plan est un couple $(\vec i,\vec j)$ de vecteurs **non colinéaires**. Un **repère** est un triplet $(O\,;\,\vec i,\vec j)$. Il est **orthogonal** si $\vec i$ et $\vec j$ ont des directions perpendiculaires, **orthonormé** si de plus $\|\vec i\| = \|\vec j\| = 1$.

- Tout vecteur s’écrit d’une seule façon $\vec u = x\vec i + y\vec j$ : on note $\vec u\,(x\,;\,y)$.
- $M(x\,;\,y)$ signifie $\overrightarrow{OM} = x\vec i + y\vec j$.

**Formules** (valables dans **tout** repère) :

| Objet | Coordonnées |
|---|---|
| Vecteur $\overrightarrow{AB}$ | $(x_B - x_A\,;\,y_B - y_A)$ |
| Somme $\vec u + \vec v$ | $(x + x'\,;\,y + y')$ |
| Produit $k\vec u$ | $(kx\,;\,ky)$ |
| Milieu de $[AB]$ | $\left(\dfrac{x_A + x_B}{2}\,;\,\dfrac{y_A + y_B}{2}\right)$ |
| Barycentre de $(A\,;\,\alpha)$, $(B\,;\,\beta)$, $(C\,;\,\gamma)$ | $\left(\dfrac{\alpha x_A + \beta x_B + \gamma x_C}{\alpha + \beta + \gamma}\,;\,\dfrac{\alpha y_A + \beta y_B + \gamma y_C}{\alpha + \beta + \gamma}\right)$ |

**Distance.** Dans un repère **orthonormé** seulement : $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.

## 4. Colinéarité et déterminant
**Définition.** Le **déterminant** de $\vec u\,(x\,;\,y)$ et $\vec v\,(x'\,;\,y')$ est le réel $\det(\vec u,\vec v) = xy' - x'y$.

**Théorème.** $\vec u$ et $\vec v$ sont colinéaires si, et seulement si, $xy' - x'y = 0$.

**Exemple.** $\vec u\,(2\,;\,-3)$ et $\vec v\,(-4\,;\,6)$ : $2 \times 6 - (-4) \times (-3) = 12 - 12 = 0$. Ils sont colinéaires, et l’on voit que $\vec v = -2\vec u$.

**Application.** $A$, $B$ et $C$ sont alignés si, et seulement si, $\det(\overrightarrow{AB},\overrightarrow{AC}) = 0$.

## 5. Équation cartésienne d’une droite
Un **vecteur directeur** d’une droite $(D)$ est un vecteur non nul qui a la direction de $(D)$. Un point $M$ appartient à la droite passant par $A$ et dirigée par $\vec u$ si, et seulement si, $\det(\overrightarrow{AM},\vec u) = 0$.

**Théorème.** Toute droite du plan a une équation de la forme $ax + by + c = 0$ avec $(a\,;\,b) \neq (0\,;\,0)$. Réciproquement, une telle équation est celle d’une droite, dont $\vec u\,(-b\,;\,a)$ est un vecteur directeur.

**Exemple.** Droite passant par $A(1\,;\,2)$ et $B(4\,;\,-1)$ : $\overrightarrow{AB}\,(3\,;\,-3)$. Pour $M(x\,;\,y)$, $\det(\overrightarrow{AM},\overrightarrow{AB}) = (x - 1)(-3) - 3(y - 2) = -3x - 3y + 9$. Une équation est donc $x + y - 3 = 0$. On vérifie : $1 + 2 - 3 = 0$ et $4 - 1 - 3 = 0$.

Une droite a **une infinité** d’équations cartésiennes : on peut multiplier par un réel non nul.

## 6. Équation réduite et représentation paramétrique
**Équation réduite.** Si $b \neq 0$, l’équation s’écrit $y = mx + p$ : $m$ est le **coefficient directeur** et $p$ l’**ordonnée à l’origine**. Le vecteur $(1\,;\,m)$ dirige la droite, et pour deux points d’abscisses différentes $m = \dfrac{y_B - y_A}{x_B - x_A}$. Une droite parallèle à l’axe des ordonnées a pour équation $x = k$ et n’a pas de coefficient directeur.

[[droites]]

**Représentation paramétrique.** La droite passant par $A(x_0\,;\,y_0)$ et dirigée par $\vec u\,(\alpha\,;\,\beta)$ est l’ensemble des points $M(x\,;\,y)$ tels que

$$\begin{cases} x = x_0 + t\alpha \\ y = y_0 + t\beta \end{cases} \qquad t \in \mathbb{R}$$

Chaque valeur du **paramètre** $t$ donne un point de la droite. Pour passer à une équation cartésienne, on **élimine** $t$.

## 7. Positions relatives de deux droites
Soit $(D) : ax + by + c = 0$ et $(D') : a'x + b'y + c' = 0$.

- $ab' - a'b \neq 0$ : les droites sont **sécantes**. Les coordonnées du point commun sont la solution du système formé par les deux équations.
- $ab' - a'b = 0$ : les droites sont **parallèles**. Elles sont confondues si les deux équations sont proportionnelles, strictement parallèles sinon.

Avec les équations réduites : $(D) \parallel (D')$ si, et seulement si, $m = m'$.

> L’orthogonalité de deux droites se traite avec le produit scalaire (chapitre M4), dans un repère orthonormé.

## 8. Changement d’origine du repère
On garde les vecteurs $\vec i$ et $\vec j$, mais on choisit une nouvelle origine $\Omega(a\,;\,b)$. Si $M$ a pour coordonnées $(x\,;\,y)$ dans $(O\,;\,\vec i,\vec j)$ et $(X\,;\,Y)$ dans $(\Omega\,;\,\vec i,\vec j)$, la relation $\overrightarrow{OM} = \overrightarrow{O\Omega} + \overrightarrow{\Omega M}$ donne :

$$x = X + a \qquad y = Y + b$$

**Exemple.** La courbe d’équation $y = x^2 - 4x + 1$ s’écrit $y = (x - 2)^2 - 3$. Avec $\Omega(2\,;\,-3)$, $x = X + 2$ et $y = Y - 3$ : l’équation devient $Y = X^2$. La courbe est donc une **parabole** de sommet $\Omega$, translatée de la parabole $y = x^2$.

[[parabole]]

## 9. Méthodes et erreurs fréquentes
**Vérifier une équation.** Remplacer $x$ et $y$ par les coordonnées des deux points donnés : c’est immédiat et cela évite la plupart des erreurs.

**Choisir la bonne forme.** L’équation cartésienne convient à toutes les droites ; l’équation réduite permet de comparer les pentes ; la représentation paramétrique est commode pour décrire un point qui se déplace.

**Erreurs fréquentes.**
- Oublier le signe : un vecteur directeur de $ax + by + c = 0$ est $(-b\,;\,a)$, et non $(a\,;\,b)$.
- Utiliser la formule de la distance dans un repère qui n’est pas orthonormé.
- Écrire $\overrightarrow{AB}\,(x_A - x_B\,;\,y_A - y_B)$ : on fait toujours « extrémité moins origine ».
- Conclure que deux droites sont confondues parce que le déterminant est nul, sans tester un point.`,
  figures: {
    thales: { titre: 'Trois parallèles et deux sécantes : les rapports de mesures algébriques sont égaux.', vue: [-0.5, 8.5, -0.4, 5.2], objets: [['dr', 0, 4.5, 8, 4.5, { c: 'g', nom: '(D_1)', k: 0.95 }], ['dr', 0, 3, 8, 3, { c: 'g', nom: '(D_2)', k: 0.95 }], ['dr', 0, 0.5, 8, 0.5, { c: 'g', nom: '(D_3)', k: 0.95 }], ['dr', 3, 4.5, 1, 0.5], ['dr', 4.4, 4.5, 6.4, 0.5], ['pt', 3, 4.5, 'A', 'no', { c: 'b' }], ['pt', 2.25, 3, 'B', 'no', { c: 'b' }], ['pt', 1, 0.5, 'C', 'no', { c: 'b' }], ['pt', 4.4, 4.5, 'A′', 'ne', { c: 'r' }], ['pt', 5.15, 3, 'B′', 'ne', { c: 'r' }], ['pt', 6.4, 0.5, 'C′', 'ne', { c: 'r' }]] },
    droites: { titre: T`$(D) : y = 2x - 1$ (vecteur directeur $\vec u\,(1\,;\,2)$), $(D') : x + 2y - 6 = 0$ et leur point commun $I$.`, vue: [-2.6, 5.4, -2.6, 4.6], l: 420, axes: { px: 1, py: 1 }, courbes: [[(x) => 2 * x - 1, { nom: '(D)', en: 2.4, dx: 22, dy: 8 }], [(x) => 3 - x / 2, { c: 'r', nom: "(D')", en: 4.6, dy: -12 }]], objets: [['vec', 0, -1, 1, 1, '>u', { c: 'v', dx: -14 }], ['pt', 1.6, 2.2, 'I', 'e']] },
    parabole: { titre: T`$y = x^2 - 4x + 1$ dans le repère $(O)$ devient $Y = X^2$ dans le repère d’origine $\Omega(2\,;\,-3)$.`, vue: [-1.5, 5.8, -4, 4.4], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => x * x - 4 * x + 1, {}]], objets: [['vec', -1, -3, 5.6, -3, 'X', { c: 'o', e: 1.6, k: 1, dy: -8, dx: -4 }], ['vec', 2, -3.8, 2, 4.2, 'Y', { c: 'o', e: 1.6, k: 1, dx: -12, dy: 8 }], ['pt', 2, -3, 'Ω', 'so', { c: 'o' }]] },
  },
  essentiel: [
    ['f', 'Mesure algébrique', T`$\overline{AB} = x_B - x_A$ et $\overline{AB} + \overline{BC} = \overline{AC}$.`],
    ['f', 'Milieu et barycentre', T`Les coordonnées du barycentre sont les **moyennes pondérées** des coordonnées des points.`],
    ['p', 'Colinéarité', T`$\vec u\,(x\,;\,y)$ et $\vec v\,(x'\,;\,y')$ sont colinéaires $\iff xy' - x'y = 0$.`],
    ['p', 'Équation cartésienne', T`$ax + by + c = 0$ avec $(a\,;\,b) \neq (0\,;\,0)$ ; vecteur directeur $(-b\,;\,a)$.`],
    ['f', 'Équation réduite', T`$y = mx + p$ avec $m = \dfrac{y_B - y_A}{x_B - x_A}$ ; droites parallèles $\iff$ même $m$.`],
    ['f', 'Représentation paramétrique', T`$x = x_0 + t\alpha$ et $y = y_0 + t\beta$, avec $t \in \mathbb{R}$.`],
    ['r', 'Changement d’origine', T`$x = X + a$ et $y = Y + b$ si la nouvelle origine est $\Omega(a\,;\,b)$.`],
  ],
  exemples: [
    X('Trouver une équation et une intersection', T`Dans un repère, $A(-1\,;\,4)$, $B(3\,;\,2)$ et $(D') : 2x - y - 3 = 0$. Donner une équation de $(AB)$, puis les coordonnées du point commun à $(AB)$ et $(D')$.`,
      T`$\overrightarrow{AB}\,(4\,;\,-2)$ est colinéaire à $\vec u\,(2\,;\,-1)$. ¶ $M \in (AB)$ équivaut à $(x + 1)(-1) - 2(y - 4) = 0$, soit $-x - 2y + 7 = 0$, ou $x + 2y - 7 = 0$. ¶ Dans $(D')$, $y = 2x - 3$. On remplace : $x + 2(2x - 3) - 7 = 0$, donc $5x = 13$ et $x = 2{,}6$. ¶ Alors $y = 2 \times 2{,}6 - 3 = 2{,}2$.`,
      T`$(AB) : x + 2y - 7 = 0$ et le point commun est $I(2{,}6\,;\,2{,}2)$.`),
    X('Passer d’une représentation paramétrique à une équation', T`$(\Delta)$ est l’ensemble des points $M(x\,;\,y)$ avec $x = 2 - 3t$ et $y = 1 + 2t$, $t \in \mathbb{R}$. Donner un point, un vecteur directeur et une équation cartésienne de $(\Delta)$. Le point $C(-7\,;\,7)$ est-il sur $(\Delta)$ ?`,
      T`Pour $t = 0$, on obtient le point $A(2\,;\,1)$ ; les coefficients de $t$ donnent $\vec u\,(-3\,;\,2)$. ¶ On élimine $t$ : $2x = 4 - 6t$ et $3y = 3 + 6t$. En ajoutant, $2x + 3y = 7$. ¶ Pour $C$ : $2 \times (-7) + 3 \times 7 = 7$. L’équation est vérifiée, avec $t = 3$.`,
      T`$(\Delta) : 2x + 3y - 7 = 0$, et $C$ appartient à $(\Delta)$.`),
    X('Reconnaître une courbe en changeant d’origine', T`$(\mathcal H)$ est la courbe d’équation $y = 1 + \dfrac{2}{x - 3}$. Écrire son équation dans le repère d’origine $\Omega(3\,;\,1)$ et de mêmes vecteurs, puis donner la nature de la courbe.`,
      T`Les formules sont $x = X + 3$ et $y = Y + 1$. ¶ On remplace : $Y + 1 = 1 + \dfrac{2}{(X + 3) - 3}$. ¶ On simplifie : $Y = \dfrac{2}{X}$.`,
      T`$Y = \dfrac{2}{X}$ : $(\mathcal H)$ est une hyperbole de centre $\Omega(3\,;\,1)$.`),
  ],
  exercices: [
    N(1, T`Sur un axe, $A$ a pour abscisse $-3$ et $B$ pour abscisse $-8$. Calculer $\overline{AB}$.`, -5, T`$\overline{AB} = x_B - x_A = -8 - (-3) = -5$.`, { calc: () => -8 + 3 }),
    C(1, T`Un vecteur directeur de la droite $3x - 2y + 5 = 0$ est :`, T`$(3\,;\,-2)$ ¶ $(2\,;\,3)$ ¶ $(-2\,;\,3)$ ¶ $(3\,;\,2)$`, 1, T`Avec $a = 3$ et $b = -2$, un vecteur directeur est $(-b\,;\,a) = (2\,;\,3)$.`),
    N(1, T`$A(2\,;\,5)$ et $B(6\,;\,-3)$. Calculer le coefficient directeur de $(AB)$.`, -2, T`$m = \dfrac{-3 - 5}{6 - 2} = \dfrac{-8}{4} = -2$.`, { calc: () => (-3 - 5) / (6 - 2) }),
    N(1, T`$A(1\,;\,2)$, $B(4\,;\,-1)$ et $C(-2\,;\,5)$. Calculer $\det(\overrightarrow{AB},\overrightarrow{AC})$ et en déduire si les points sont alignés. Donner la valeur du déterminant.`, 0, T`$\overrightarrow{AB}\,(3\,;\,-3)$ et $\overrightarrow{AC}\,(-3\,;\,3)$. ¶ $3 \times 3 - (-3) \times (-3) = 0$ : les trois points sont **alignés**.`, { calc: () => 3 * 3 - -3 * -3 }),
    N(2, T`$G$ est le barycentre de $(A\,;\,2)$, $(B\,;\,-1)$ et $(C\,;\,3)$ avec $A(1\,;\,4)$, $B(3\,;\,-2)$, $C(-1\,;\,2)$. Calculer l’ordonnée de $G$.`, 4, T`La somme des coefficients vaut $2 - 1 + 3 = 4$. ¶ $y_G = \dfrac{2 \times 4 - 1 \times (-2) + 3 \times 2}{4} = \dfrac{16}{4} = 4$.`, { calc: () => (2 * 4 + 2 + 3 * 2) / 4 }),
    N(2, T`Pour quelle valeur de $m$ les vecteurs $\vec u\,(m\,;\,3)$ et $\vec v\,(4\,;\,-6)$ sont-ils colinéaires ?`, -2, T`On écrit $m \times (-6) - 4 \times 3 = 0$, donc $-6m = 12$. ¶ $m = -2$. On vérifie : $\vec v = -2\vec u$.`, { calc: () => 12 / -6 }),
    C(2, T`Les droites $(D) : 2x - 3y + 1 = 0$ et $(D') : -4x + 6y + 5 = 0$ sont :`, T`sécantes ¶ confondues ¶ strictement parallèles ¶ perpendiculaires`, 2, T`$ab' - a'b = 2 \times 6 - (-4) \times (-3) = 0$ : elles sont parallèles. ¶ En multipliant la première équation par $-2$, on obtient $-4x + 6y - 2 = 0$, qui n’est pas l’équation de $(D')$ : elles sont strictement parallèles.`),
    L(2, T`Dans un repère, $A(-2\,;\,1)$, $B(4\,;\,3)$ et $C(0\,;\,-3)$.

1. Calculer les coordonnées du milieu $I$ de $[BC]$ et du centre de gravité $G$ de $ABC$.
2. Donner une équation de la médiane $(AI)$.
3. Vérifier que $G$ appartient à cette médiane.`,
      T`$I\left(\frac{4 + 0}{2}\,;\,\frac{3 - 3}{2}\right) = (2\,;\,0)$ et $G\left(\frac{-2 + 4 + 0}{3}\,;\,\frac{1 + 3 - 3}{3}\right) = \left(\frac23\,;\,\frac13\right)$. ¶ $\overrightarrow{AI}\,(4\,;\,-1)$. $M \in (AI)$ équivaut à $(x + 2)(-1) - 4(y - 1) = 0$, soit $-x - 4y + 2 = 0$. **$(AI) : x + 4y - 2 = 0$**. ¶ $\frac23 + 4 \times \frac13 - 2 = \frac23 + \frac43 - 2 = 0$ : $G$ est bien sur la médiane.`),
    N(2, T`Un car quitte Thiès et sa position sur une carte est $x = 2 + 3t$, $y = 1 + 4t$ ($t$ en heures, coordonnées en dizaines de km, repère orthonormé). Quelle distance parcourt-il, en km, entre $t = 0$ et $t = 1$ ?`, 50, T`Il passe de $(2\,;\,1)$ à $(5\,;\,5)$ : le vecteur déplacement est $(3\,;\,4)$. ¶ Sa norme est $\sqrt{9 + 16} = 5$, soit 5 dizaines de km : 50 km.`, { unite: 'km', calc: () => 10 * Math.hypot(3, 4) }),
    L(3, T`On considère la droite $(D_m) : (m - 1)x + (m + 2)y - 3 = 0$, où $m$ est un réel.

1. Justifier que $(D_m)$ est une droite pour toute valeur de $m$.
2. Pour quelle valeur de $m$ est-elle parallèle à l’axe des ordonnées ? à la droite $y = x$ ?
3. Montrer que toutes les droites $(D_m)$ passent par un même point.`,
      T`Il faudrait $m - 1 = 0$ et $m + 2 = 0$ en même temps, ce qui est impossible : les coefficients de $x$ et $y$ ne sont jamais tous les deux nuls. ¶ Parallèle à l’axe des ordonnées si $m + 2 = 0$, donc **$m = -2$**. Un vecteur directeur est $(-(m + 2)\,;\,m - 1)$ ; il est colinéaire à $(1\,;\,1)$ si $-(m + 2) = m - 1$, donc **$m = -\frac12$**. ¶ On ordonne suivant $m$ : $m(x + y) + (-x + 2y - 3) = 0$. Cette égalité est vraie pour tout $m$ si $x + y = 0$ et $-x + 2y - 3 = 0$. ¶ On trouve $x = -1$ et $y = 1$ : toutes les droites passent par **$(-1\,;\,1)$**. Vérification : $-(m - 1) + (m + 2) - 3 = 0$.`),
    L(3, T`$ABCD$ est un parallélogramme. $I$ est le milieu de $[AB]$ et $E$ le point tel que $\overrightarrow{DE} = \frac23\overrightarrow{DI}$. On choisit le repère $(A\,;\,\overrightarrow{AB},\overrightarrow{AD})$.

1. Donner les coordonnées de $A$, $B$, $C$, $D$, $I$ et $E$.
2. Démontrer que $A$, $E$ et $C$ sont alignés.
3. Quelle fraction de $[AC]$ représente $[AE]$ ?`,
      T`$A(0\,;\,0)$, $B(1\,;\,0)$, $C(1\,;\,1)$, $D(0\,;\,1)$ et $I\left(\frac12\,;\,0\right)$. ¶ $\overrightarrow{DI}\left(\frac12\,;\,-1\right)$, donc $\overrightarrow{DE}\left(\frac13\,;\,-\frac23\right)$ et $E\left(\frac13\,;\,\frac13\right)$. ¶ $\overrightarrow{AE}\left(\frac13\,;\,\frac13\right)$ et $\overrightarrow{AC}\,(1\,;\,1)$ : $\overrightarrow{AE} = \frac13\overrightarrow{AC}$. Les points sont **alignés**. ¶ $AE = \frac13AC$ : $E$ est au **tiers** de la diagonale.`,
      { fig: { titre: 'Le segment $[DI]$ coupe la diagonale $[AC]$ au tiers.', vue: [-0.6, 6.4, -0.7, 3.6], l: 360, objets: [['poly', [[0, 0], [4.5, 0], [5.8, 3], [1.3, 3]], { f: 'b' }], ['seg', 0, 0, 5.8, 3, { c: 'r' }], ['seg', 1.3, 3, 2.25, 0, { c: 'v' }], ['pt', 0, 0, 'A', 'so'], ['pt', 4.5, 0, 'B', 'se'], ['pt', 5.8, 3, 'C', 'ne'], ['pt', 1.3, 3, 'D', 'no'], ['pt', 2.25, 0, 'I', 's'], ['pt', 5.8 / 3, 1, 'E', 'e']] } }),
    L(3, T`**Problème : l’offre de deux opérateurs.** L’opérateur A propose un forfait de 1 500 F par mois plus 5 F par minute. L’opérateur B propose un forfait de 600 F plus 9 F par minute. On note $x$ le nombre de minutes et $y$ le prix en centaines de francs.

1. Écrire l’équation réduite de la droite de chaque offre.
2. Calculer les coordonnées du point commun et l’interpréter.
3. Un élève téléphone 3 heures par mois. Quelle offre lui conseiller, et quelle économie fait-il ?`,
      T`En centaines de francs : **A : $y = 0{,}05x + 15$** et **B : $y = 0{,}09x + 6$**. ¶ $0{,}05x + 15 = 0{,}09x + 6$ donne $0{,}04x = 9$, donc $x = 225$ et $y = 0{,}05 \times 225 + 15 = 26{,}25$. ¶ Pour **225 minutes**, les deux offres coûtent **2 625 F**. Avant, B est moins chère ; après, c’est A. ¶ 3 heures = 180 minutes, moins que 225 : on conseille **B**. Prix de A : $5 \times 180 + 1500 = 2400$ F ; prix de B : $9 \times 180 + 600 = 2220$ F. L’économie est de **180 F**.`),
  ],
  questions: [
    V('Pourquoi utiliser des mesures algébriques plutôt que des distances dans le théorème de Thalès ?', T`Une mesure algébrique a un signe : elle indique la position des points. Avec des distances, la réciproque serait fausse, car deux points différents de la droite donnent le même rapport.`),
    V('Toutes les droites ont-elles une équation réduite $y = mx + p$ ?', T`Non. Les droites parallèles à l’axe des ordonnées ont une équation $x = k$ : deux de leurs points ont la même abscisse, et l’on ne peut pas diviser par $x_B - x_A = 0$.`),
    V('Peut-on choisir un repère qui n’est pas orthonormé pour démontrer un alignement ?', T`Oui, car l’alignement, le parallélisme et les milieux n’utilisent que la colinéarité. On choisit même souvent deux côtés de la figure comme vecteurs de base. Pour des distances ou des angles droits, il faut un repère orthonormé.`),
    V('Comment reconnaître que deux équations représentent la même droite ?', T`Leurs trois coefficients sont proportionnels. Par exemple, $x - 2y + 3 = 0$ et $-2x + 4y - 6 = 0$ représentent la même droite.`),
  ],
  quiz: [
    Q(T`Le milieu de $[AB]$ avec $A(-4\,;\,7)$ et $B(2\,;\,1)$ est :`, T`$(-1\,;\,4)$ ¶ $(-3\,;\,3)$ ¶ $(3\,;\,-3)$ ¶ $(-2\,;\,8)$`, 0, T`$\left(\frac{-4 + 2}{2}\,;\,\frac{7 + 1}{2}\right) = (-1\,;\,4)$.`),
    Q(T`La droite d’équation $x = 3$ :`, T`est parallèle à l’axe des abscisses ¶ est parallèle à l’axe des ordonnées ¶ passe par l’origine ¶ a pour coefficient directeur 3`, 1, T`Tous ses points ont pour abscisse 3 : elle est parallèle à l’axe des ordonnées.`),
    Q(T`$\vec u\,(2\,;\,5)$ et $\vec v\,(k\,;\,-10)$ sont colinéaires pour :`, T`$k = 4$ ¶ $k = -4$ ¶ $k = -25$ ¶ $k = 1$`, 1, T`$2 \times (-10) - 5k = 0$ donne $k = -4$.`),
    Q(T`Une équation de la droite de pente 2 qui passe par $A(1\,;\,-1)$ est :`, T`$y = 2x - 1$ ¶ $y = 2x + 1$ ¶ $y = 2x - 3$ ¶ $y = -x + 2$`, 2, T`$-1 = 2 \times 1 + p$ donne $p = -3$.`),
    Q(T`Avec $x = 1 + 2t$ et $y = 3 - t$, un vecteur directeur est :`, T`$(1\,;\,3)$ ¶ $(2\,;\,-1)$ ¶ $(-1\,;\,2)$ ¶ $(3\,;\,1)$`, 1, T`Ce sont les coefficients de $t$ : $(2\,;\,-1)$.`),
    Q(T`Dans le repère d’origine $\Omega(1\,;\,2)$, la courbe $y = (x - 1)^2 + 2$ a pour équation :`, T`$Y = X^2 + 2$ ¶ $Y = (X - 1)^2$ ¶ $Y = X^2$ ¶ $Y = X^2 + 4$`, 2, T`On remplace $x$ par $X + 1$ et $y$ par $Y + 2$ : $Y + 2 = X^2 + 2$.`),
  ],
  controles: [
    ['intersection de l’exemple 1 sur (AB)', () => [2.6 + 2 * 2.2 - 7, 0, 1e-9]],
    ['intersection de l’exemple 1 sur (D’)', () => [2 * 2.6 - 2.2 - 3, 0, 1e-9]],
    ['point I de la figure', () => [2 * 1.6 - 1, 3 - 1.6 / 2, 1e-9]],
  ],
});
