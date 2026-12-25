// Mathématiques Première S, M14 : géométrie dans l'espace. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

// Perspective cavalière : (x, y, z) → plan de la feuille (x vers l'avant-gauche, y vers la droite, z vers le haut).
const P = (x, y, z) => [y - 0.45 * x, z - 0.35 * x];
const s = (a, b, o = {}) => ['seg', ...P(...a), ...P(...b), o];
const p = (a, nom, place, o = {}) => ['pt', ...P(...a), nom, place, o];
const CUBE = (c = 6) => {
  const [A, B, D, E] = [[c, 0, 0], [c, c, 0], [0, 0, 0], [c, 0, c]];
  const [K, F, G, H] = [[0, c, 0], [c, c, c], [0, c, c], [0, 0, c]];
  return [s(A, B), s(B, K), s(E, F), s(F, G), s(G, H), s(H, E), s(A, E), s(B, F), s(K, G), s(A, D, { t: 1, c: 'g' }), s(D, K, { t: 1, c: 'g' }), s(D, H, { t: 1, c: 'g' })];
};

export default chapitre('maths-1ere-s:M14', {
  source: source('chapitre M14'),
  objectifs: T`
Étudier des vecteurs coplanaires et le parallélisme à l’aide de vecteurs.
Écrire une représentation paramétrique de droite et étudier des intersections.
Calculer un produit vectoriel et l’utiliser pour une aire ou un vecteur normal.
Construire la section d’un solide usuel par un plan.
Calculer des distances et des volumes dans l’espace.`,
  prerequis: T`
Géométrie dans l’espace (Seconde, chapitre M6).
Vecteurs et barycentre dans l’espace (chapitre M10).
Produit scalaire dans l’espace et équation d’un plan (chapitre M11).`,
  cours: T`
## 1. Vecteurs coplanaires
**Définition.** Trois vecteurs $\vec u$, $\vec v$, $\vec w$ sont **coplanaires** si l’on peut écrire l’un comme combinaison des deux autres : par exemple $\vec w = a\vec u + b\vec v$, avec $\vec u$ et $\vec v$ non colinéaires.

- Quatre points $A$, $B$, $C$, $D$ sont dans un même plan si $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ sont coplanaires.
- **Plan** passant par $A$ et dirigé par $\vec u$, $\vec v$ non colinéaires : ensemble des points $M$ tels que $\overrightarrow{AM} = a\vec u + b\vec v$.
- Une **droite** est parallèle à ce plan si son vecteur directeur est coplanaire avec $\vec u$ et $\vec v$.

**Base.** Trois vecteurs **non coplanaires** forment une base : tout vecteur s’écrit de façon unique $x\vec i + y\vec j + z\vec k$.

## 2. Droites : représentation paramétrique
La droite passant par $A(x_A\,;\,y_A\,;\,z_A)$ et dirigée par $\vec u(\alpha\,;\,\beta\,;\,\gamma)$ est l’ensemble des points $M(x\,;\,y\,;\,z)$ tels que, pour un réel $t$ :

$$\begin{cases} x = x_A + \alpha t \\ y = y_A + \beta t \\ z = z_A + \gamma t \end{cases}$$

**Intersection d’une droite et d’un plan** : on remplace $x$, $y$, $z$ dans l’équation du plan et on trouve $t$.

**Deux droites** de l’espace peuvent être parallèles, sécantes ou **non coplanaires**. Pour le savoir, on compare les vecteurs directeurs, puis on résout le système.

**Une droite comme intersection de deux plans** : deux plans dont les vecteurs normaux ne sont pas colinéaires se coupent suivant une droite.

## 3. Orthogonalité
- Deux droites sont **orthogonales** si leurs vecteurs directeurs ont un produit scalaire nul (elles ne se coupent pas forcément).
- Une droite est orthogonale à un plan si elle est orthogonale à **deux droites sécantes** de ce plan ; elle l’est alors à toutes les droites du plan.
- Deux plans sont **perpendiculaires** si leurs vecteurs normaux sont orthogonaux, c’est-à-dire si l’un contient une droite orthogonale à l’autre.
- **Plan médiateur** de $[AB]$ : ensemble des points équidistants de $A$ et de $B$ ; il passe par le milieu de $[AB]$ et est orthogonal à $(AB)$.

## 4. Produit vectoriel
**Orientation de l’espace** : une base $(\vec i, \vec j, \vec k)$ est directe si l’on peut placer le pouce, l’index et le majeur de la main **droite** suivant $\vec i$, $\vec j$, $\vec k$.

**Définition.** Si $\vec u$ et $\vec v$ sont colinéaires, $\vec u \wedge \vec v = \vec 0$. Sinon, $\vec u \wedge \vec v$ est le vecteur :
- **orthogonal** à $\vec u$ et à $\vec v$ ;
- tel que $(\vec u, \vec v, \vec u \wedge \vec v)$ soit une base directe ;
- de norme $\lVert\vec u\rVert \times \lVert\vec v\rVert \times \sin(\widehat{\vec u, \vec v})$.

**Coordonnées** dans une base orthonormée directe, avec $\vec u(x\,;\,y\,;\,z)$ et $\vec v(x'\,;\,y'\,;\,z')$ :

$$\vec u \wedge \vec v \begin{pmatrix} yz' - zy' \\ zx' - xz' \\ xy' - yx' \end{pmatrix}$$

**Propriétés.** $\vec v \wedge \vec u = -(\vec u \wedge \vec v)$ ; $\vec u \wedge (\vec v + \vec w) = \vec u \wedge \vec v + \vec u \wedge \vec w$.

**Applications.**
- **Aire** du parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$ : $\lVert\overrightarrow{AB} \wedge \overrightarrow{AC}\rVert$. Aire du triangle $ABC$ : la moitié.
- **Vecteur normal** au plan $(ABC)$ : $\overrightarrow{AB} \wedge \overrightarrow{AC}$.
- **Distance** de $M$ à la droite $(AB)$ : $\dfrac{\lVert\overrightarrow{AB} \wedge \overrightarrow{AM}\rVert}{AB}$.

[[vectoriel]]

## 5. Sections planes
On cherche les segments suivant lesquels un plan coupe les faces d’un solide.

**Règles utiles.**
1. Deux points du plan situés sur une même face donnent un côté de la section.
2. Un plan coupe deux faces **parallèles** suivant des droites **parallèles**.
3. Pour changer de face, on prolonge une droite jusqu’à l’arête commune (dans le plan d’une face).

[[section]]

[[cubetri]]

**Section d’une sphère** de centre $O$ et de rayon $R$ par un plan situé à la distance $d$ de $O$ : cercle de rayon $\sqrt{R^2 - d^2}$ si $d < R$, un point si $d = R$ (plan **tangent**), vide si $d > R$. Le centre du cercle est le projeté orthogonal de $O$ sur le plan.

## 6. Distances et volumes
- Distance d’un point à un plan : formule du chapitre M11, ou volume calculé de deux façons.
- Volume d’une pyramide ou d’un tétraèdre : $V = \dfrac13 \times \text{aire de la base} \times \text{hauteur}$.
- Agrandissement de rapport $k$ : longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$.

## 7. Erreurs fréquentes
- Croire que deux droites qui ne se coupent pas sont parallèles.
- Prendre l’équation $ax + by + c = 0$ pour celle d’une droite de l’espace : c’est un plan.
- Oublier le changement de signe de la deuxième coordonnée du produit vectoriel ($zx' - xz'$).
- Dans une section, tracer un segment qui traverse l’intérieur du solide sans être sur une face.`,
  figures: {
    vectoriel: { titre: T`$\vec u \wedge \vec v$ est orthogonal au plan de $\vec u$ et $\vec v$ ; sa norme est l’aire du parallélogramme.`, vue: [-2.4, 6, -2.2, 4.4], l: 380, objets: [['poly', [[0, 0], [-1.6, -1.4], [2, -1.4], [3.6, 0]], { f: 'b', c: 'b' }], ['vec', 0, 0, -1.6, -1.4, '>u', { c: 'b', dx: -14 }], ['vec', 0, 0, 3.6, 0, '>v', { c: 'b', dy: -12 }], ['vec', 0, 0, 0, 3.6, '', { c: 'r' }], ['txt', 1.3, 3.4, 'produit', { c: 'r', s: 12 }], ['txt', 1.3, 2.95, 'vectoriel', { c: 'r', s: 12 }], ['droit', 0, 0, 0, { c: 'r' }]] },
    section: { titre: T`Section d’un cube par le plan $(IJK)$, où $I$, $J$, $K$ sont les milieux de $[AE]$, $[EF]$ et $[CG]$ : un hexagone régulier.`, vue: [-3.6, 6.8, -2.8, 6.8], l: 400, objets: [['poly', [P(6, 0, 3), P(6, 3, 6), P(3, 6, 6), P(0, 6, 3), P(0, 3, 0), P(3, 0, 0)], { f: 'r', c: 'r', s: 1 }], ...CUBE(), p([6, 0, 3], 'I', 'o', { c: 'r' }), p([6, 3, 6], 'J', 'n', { c: 'r' }), p([3, 6, 6], '', 'n', { c: 'r' }), p([0, 6, 3], 'K', 'e', { c: 'r' }), p([0, 3, 0], '', 'n', { c: 'r' }), p([3, 0, 0], '', 'n', { c: 'r' }), p([6, 0, 0], 'A', 'so'), p([6, 6, 0], 'B', 's'), p([0, 6, 0], 'C', 'e'), p([0, 0, 0], 'D', 'no'), p([6, 0, 6], 'E', 'o'), p([6, 6, 6], 'F', 's'), p([0, 6, 6], 'G', 'ne'), p([0, 0, 6], 'H', 'no')] },
    cubetri: { titre: T`Le plan $(BDE)$ coupe le cube suivant un triangle équilatéral.`, vue: [-3.6, 6.8, -2.8, 6.8], l: 340, objets: [['poly', [P(6, 6, 0), P(0, 0, 0), P(6, 0, 6)], { f: 'v', c: 'v' }], ...CUBE(), p([6, 0, 0], 'A', 'so'), p([6, 6, 0], 'B', 's'), p([0, 6, 0], 'C', 'e'), p([0, 0, 0], 'D', 'e'), p([6, 0, 6], 'E', 'o'), p([6, 6, 6], 'F', 'se'), p([0, 6, 6], 'G', 'ne'), p([0, 0, 6], 'H', 'no')] },
  },
  essentiel: [
    ['d', 'Représentation paramétrique', T`$x = x_A + \alpha t$, $y = y_A + \beta t$, $z = z_A + \gamma t$, avec $t \in \mathbb R$.`],
    ['f', 'Produit vectoriel', T`Coordonnées $(yz' - zy'\,;\,zx' - xz'\,;\,xy' - yx')$ ; norme : aire du parallélogramme.`],
    ['p', 'Droite orthogonale à un plan', 'Elle est orthogonale à deux droites sécantes du plan.'],
    ['p', 'Sections', 'Deux faces parallèles sont coupées suivant des droites parallèles.'],
    ['f', 'Sphère coupée par un plan', T`Rayon du cercle : $\sqrt{R^2 - d^2}$.`],
  ],
  exemples: [
    X('Un plan, une droite, une intersection', T`$A(1\,;\,0\,;\,2)$, $B(3\,;\,1\,;\,2)$, $C(0\,;\,2\,;\,3)$. Donner une équation du plan $(ABC)$, puis son intersection avec la droite passant par $D(4\,;\,3\,;\,8)$ de vecteur directeur $\vec w(1\,;\,1\,;\,2)$.`,
      T`$\overrightarrow{AB}(2\,;\,1\,;\,0)$ et $\overrightarrow{AC}(-1\,;\,2\,;\,1)$ : $\overrightarrow{AB} \wedge \overrightarrow{AC}$ a pour coordonnées $1 \times 1 - 0 \times 2 = 1$, $0 \times (-1) - 2 \times 1 = -2$, $2 \times 2 - 1 \times (-1) = 5$. ¶ Plan : $1(x - 1) - 2y + 5(z - 2) = 0$, soit $x - 2y + 5z - 11 = 0$. ¶ Droite : $x = 4 + t$, $y = 3 + t$, $z = 8 + 2t$. On remplace : $4 + t - 6 - 2t + 40 + 10t - 11 = 0$, soit $9t + 27 = 0$, $t = -3$.`,
      T`Le point d’intersection est $(1\,;\,0\,;\,2)$, c’est-à-dire $A$.`),
    X('Aire et distance', T`Avec les mêmes points, calculer l’aire du triangle $ABC$ et la distance de $D$ au plan $(ABC)$. En déduire le volume du tétraèdre $ABCD$.`,
      T`$\lVert\overrightarrow{AB} \wedge \overrightarrow{AC}\rVert = \sqrt{1 + 4 + 25} = \sqrt{30}$ : aire $\dfrac{\sqrt{30}}{2}$. ¶ $d = \dfrac{\lvert 4 - 6 + 40 - 11\rvert}{\sqrt{30}} = \dfrac{27}{\sqrt{30}}$. ¶ $V = \dfrac13 \times \dfrac{\sqrt{30}}{2} \times \dfrac{27}{\sqrt{30}} = \dfrac{27}{6} = 4{,}5$.`,
      T`Aire $\approx 2{,}74$ ; distance $\approx 4{,}93$ ; volume 4,5.`),
    X('Une section de cube', T`Dans un cube $ABCDEFGH$ d’arête 6 cm, déterminer la section par le plan $(BDE)$ et son aire.`,
      T`$[BD]$, $[DE]$ et $[EB]$ sont sur trois faces du cube : ce sont les côtés de la section. ¶ Ce sont des diagonales de carrés de côté 6 : longueur $6\sqrt2$. ¶ Aire d’un triangle équilatéral de côté $c$ : $\dfrac{c^2\sqrt3}{4} = \dfrac{72\sqrt3}{4} = 18\sqrt3$.`,
      T`La section est un triangle équilatéral d’aire $18\sqrt3 \approx 31{,}2$ cm².`),
  ],
  exercices: [
    N(1, T`$\vec u(1\,;\,2\,;\,3)$ et $\vec v(4\,;\,5\,;\,6)$. Quelle est la première coordonnée de $\vec u \wedge \vec v$ ?`, -3, T`$2 \times 6 - 3 \times 5 = -3$.`, { calc: () => 2 * 6 - 3 * 5 }),
    C(1, T`Deux droites de l’espace qui n’ont aucun point commun sont :`, T`toujours parallèles ¶ toujours orthogonales ¶ parallèles ou non coplanaires ¶ confondues`, 2, 'Dans l’espace, deux droites peuvent ne pas être dans un même plan.'),
    N(1, T`Une sphère de rayon 13 cm est coupée par un plan situé à 5 cm de son centre. Quel est le rayon de la section, en cm ?`, 12, T`$\sqrt{169 - 25} = 12$.`, { unite: 'cm', calc: () => Math.sqrt(169 - 25) }),
    C(1, T`La droite $x = 2 - t$, $y = 3t$, $z = 5$ a pour vecteur directeur :`, T`$(2\,;\,0\,;\,5)$ ¶ $(-1\,;\,3\,;\,0)$ ¶ $(1\,;\,3\,;\,5)$ ¶ $(-1\,;\,3\,;\,5)$`, 1, T`Ce sont les coefficients de $t$.`),
    L(2, T`On considère les droites $(D) : x = 1 + t,\ y = 2 - t,\ z = 3t$ et $(D') : x = 4 - s,\ y = s,\ z = 1 + 2s$.

1. Sont-elles parallèles ?
2. Se coupent-elles ?
3. Conclure.`,
      T`Vecteurs $(1\,;\,-1\,;\,3)$ et $(-1\,;\,1\,;\,2)$ : non colinéaires, donc **non parallèles**. ¶ $1 + t = 4 - s$ et $2 - t = s$ donnent $t + s = 3$ et $t + s = 2$ : impossible, **pas de point commun**. ¶ Elles sont **non coplanaires**.`),
    N(2, T`$A(0\,;\,0\,;\,0)$, $B(3\,;\,0\,;\,0)$, $C(0\,;\,4\,;\,0)$, $D(0\,;\,0\,;\,5)$. Calculer le volume du tétraèdre $ABCD$.`, 10, T`Base $ABC$ : $\dfrac{3 \times 4}{2} = 6$ ; hauteur 5 : $\dfrac{6 \times 5}{3} = 10$.`, { calc: () => (6 * 5) / 3 }),
    L(2, T`$A(2\,;\,1\,;\,-1)$ et $B(4\,;\,-3\,;\,3)$.

1. Déterminer une équation du plan médiateur de $[AB]$.
2. Écrire une équation de la sphère de diamètre $[AB]$.
3. Le point $O$ est-il à l’intérieur de cette sphère ?`,
      T`Milieu $I(3\,;\,-1\,;\,1)$, $\overrightarrow{AB}(2\,;\,-4\,;\,4)$ : $2(x - 3) - 4(y + 1) + 4(z - 1) = 0$, soit $x - 2y + 2z - 7 = 0$. ¶ $AB = \sqrt{4 + 16 + 16} = 6$ : $(x - 3)^2 + (y + 1)^2 + (z - 1)^2 = 9$. ¶ $OI^2 = 9 + 1 + 1 = 11 > 9$ : **non**, il est à l’extérieur.`),
    L(2, T`$SABCD$ est une pyramide dont la base $ABCD$ est un parallélogramme. $I$ est le milieu de $[SA]$, $J$ celui de $[SB]$.

1. Montrer que $(IJ)$ est parallèle à $(DC)$.
2. En déduire que $I$, $J$, $C$, $D$ sont coplanaires et donner la section de la pyramide par le plan $(IJC)$.
3. Quelle est la nature de cette section ?`,
      T`$\overrightarrow{IJ} = \dfrac12\overrightarrow{AB} = \dfrac12\overrightarrow{DC}$. ¶ Deux droites parallèles sont dans un même plan : $I$, $J$, $C$, $D$ sont coplanaires. Section : quadrilatère $IJCD$, dont chaque côté est sur une face. ¶ $(IJ) \parallel (DC)$ et $IJ = \dfrac12DC$ : c’est un **trapèze**.`),
    N(2, T`Calculer l’aire du triangle de sommets $A(1\,;\,1\,;\,1)$, $B(3\,;\,2\,;\,3)$, $C(1\,;\,4\,;\,5)$ (arrondir au dixième).`, 5.1, T`$\overrightarrow{AB}(2\,;\,1\,;\,2)$, $\overrightarrow{AC}(0\,;\,3\,;\,4)$. ¶ Produit vectoriel : $(4 - 6\,;\,0 - 8\,;\,6 - 0) = (-2\,;\,-8\,;\,6)$, de norme $\sqrt{4 + 64 + 36} = \sqrt{104}$. ¶ Aire : $\dfrac{\sqrt{104}}{2} \approx 5{,}1$.`, { tol: 0.05, calc: () => Math.sqrt(104) / 2 }),
    L(3, T`$ABCDEFGH$ est un cube d’arête 1, muni du repère $(A\,;\,\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$. $I$ est le milieu de $[EF]$ et $J$ celui de $[CG]$.

1. Donner les coordonnées de $I$, $J$, $D$, puis calculer $\overrightarrow{DI} \wedge \overrightarrow{DJ}$.
2. Écrire une équation du plan $(DIJ)$.
3. Calculer la distance de $B$ à ce plan.
4. Écrire une représentation paramétrique de la droite passant par $B$ et orthogonale à $(DIJ)$, et trouver le projeté orthogonal $H$ de $B$.`,
      T`$I\left(\dfrac12\,;\,0\,;\,1\right)$, $J\left(1\,;\,1\,;\,\dfrac12\right)$, $D(0\,;\,1\,;\,0)$ ; $\overrightarrow{DI}\left(\dfrac12\,;\,-1\,;\,1\right)$, $\overrightarrow{DJ}\left(1\,;\,0\,;\,\dfrac12\right)$ ; produit vectoriel $\left(-\dfrac12\,;\,\dfrac34\,;\,1\right)$. ¶ En multipliant par 4 : $-2x + 3(y - 1) + 4z = 0$, soit $2x - 3y - 4z + 3 = 0$. ¶ $B(1\,;\,0\,;\,0)$ : $\dfrac{\lvert 2 + 3\rvert}{\sqrt{4 + 9 + 16}} = \dfrac{5}{\sqrt{29}} \approx 0{,}93$. ¶ $x = 1 + 2t$, $y = -3t$, $z = -4t$ ; $2 + 4t + 9t + 16t + 3 = 0$ donne $t = -\dfrac{5}{29}$ : $H\left(\dfrac{19}{29}\,;\,\dfrac{15}{29}\,;\,\dfrac{20}{29}\right)$.`),
    L(3, T`**Un réservoir percé d’un tuyau.** Un château d’eau est une sphère de rayon 3 m, de centre $\Omega(0\,;\,0\,;\,12)$ (unité : le mètre). Un tuyau rectiligne très fin passe par $A(4\,;\,0\,;\,10)$ et $B(0\,;\,4\,;\,14)$.

1. Donner une représentation paramétrique de $(AB)$.
2. Calculer la distance de $\Omega$ à $(AB)$. Le tuyau traverse-t-il la sphère ?
3. Trouver les points d’entrée et de sortie, et la longueur de tuyau à l’intérieur.`,
      T`$\overrightarrow{AB}(-4\,;\,4\,;\,4)$, colinéaire à $(-1\,;\,1\,;\,1)$ : $x = 4 - t$, $y = t$, $z = 10 + t$. ¶ $\Omega M^2 = (4 - t)^2 + t^2 + (t - 2)^2 = 3t^2 - 12t + 20 = 3(t - 2)^2 + 8$ : minimum 8, distance $2\sqrt2 \approx 2{,}83$ m, inférieure à 3 : **oui**. ¶ $3(t - 2)^2 + 8 = 9$ : $t = 2 \pm \dfrac{1}{\sqrt3}$, soit environ 1,42 et 2,58. Points $(2{,}58\,;\,1{,}42\,;\,11{,}42)$ et $(1{,}42\,;\,2{,}58\,;\,12{,}58)$. Longueur : $2\sqrt{9 - 8} = 2$ m.`),
  ],
  questions: [
    V('Que représente l’équation z = 3 dans l’espace ?', 'Un plan horizontal, à la cote 3 : x et y sont quelconques.'),
    V('Deux plans peuvent-ils n’avoir qu’un seul point commun ?', 'Non : ils sont parallèles, confondus ou se coupent suivant une droite.'),
    V('Comment vérifier un produit vectoriel ?', 'On calcule son produit scalaire avec chacun des deux vecteurs : il doit être nul.'),
    V('Pourquoi un tabouret à trois pieds ne boite-t-il jamais ?', 'Trois points non alignés définissent toujours un plan ; quatre points ne sont pas forcément coplanaires.'),
  ],
  quiz: [
    Q(T`$\vec u \wedge \vec v = \vec 0$ signifie que $\vec u$ et $\vec v$ sont :`, T`orthogonaux ¶ colinéaires ¶ de même norme ¶ unitaires`, 1, 'Le sinus de leur angle est nul, ou l’un des vecteurs est nul.'),
    Q('Le plan médiateur de [AB] est l’ensemble des points :', T`alignés avec A et B ¶ équidistants de A et de B ¶ situés entre A et B ¶ à la distance AB de A`, 1, 'C’est l’analogue de la médiatrice.'),
    Q('Un plan coupe deux faces opposées d’un cube suivant des segments :', T`égaux ¶ perpendiculaires ¶ parallèles ¶ sécants`, 2, 'Les faces opposées sont parallèles.'),
    Q(T`Si l’on double les longueurs d’un solide, son volume est multiplié par :`, T`2 ¶ 4 ¶ 6 ¶ 8`, 3, T`$2^3 = 8$.`),
    Q('Une droite est orthogonale à un plan dès qu’elle est orthogonale à :', T`une droite du plan ¶ deux droites parallèles du plan ¶ deux droites sécantes du plan ¶ un point du plan`, 2, 'Il faut deux directions différentes.'),
  ],
  controles: [
    ['hexagone', () => [[6, 0, 3], [6, 3, 6], [3, 6, 6], [0, 6, 3], [0, 3, 0], [3, 0, 0]].every(([x, y, z]) => x + y - z === 3)],
    ['tuyau', () => [2 - 1 / Math.sqrt(3), 1.42, 0.005]],
    ['distance', () => [5 / Math.sqrt(29), 0.93, 0.005]],
  ],
});
