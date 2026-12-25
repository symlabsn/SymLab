// Mathématiques Première S, M13 : transformations du plan. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const TRI = [[1, 0.6], [2.6, 0.9], [1.5, 2]];
const homo = (k, [ox, oy] = [0, 0]) => TRI.map(([x, y]) => [ox + k * (x - ox), oy + k * (y - oy)]);
const refl = (P, a) => P.map(([x, y]) => [x * Math.cos(2 * a) + y * Math.sin(2 * a), x * Math.sin(2 * a) - y * Math.cos(2 * a)]);

export default chapitre('maths-1ere-s:M13', {
  source: source('chapitre M13'),
  objectifs: T`
Composer des translations, des homothéties, des symétries et des rotations de même centre.
Décomposer une translation ou une rotation en deux symétries axiales.
Reconnaître une transformation à partir de son expression analytique et l’écrire.
Utiliser les propriétés des isométries et des homothéties pour démontrer.
Utiliser une transformation pour résoudre un problème de lieu ou de construction.`,
  prerequis: T`
Transformations du plan (Seconde, chapitre M5).
Applications, composées et réciproques (chapitre M2).
Angles orientés (chapitre M12) et barycentre (chapitre M10).`,
  cours: T`
## 1. Transformations usuelles
Une **transformation** du plan est une **bijection** du plan dans lui-même : chaque point a une image, et chaque point est l’image d’un seul point.

| Transformation | Caractérisation de $M' = f(M)$ | Réciproque |
|---|---|---|
| Translation $t_{\vec u}$ | $\overrightarrow{MM'} = \vec u$ | $t_{-\vec u}$ |
| Homothétie $h(O\,;\,k)$, $k \neq 0$ | $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ | $h\left(O\,;\,\dfrac1k\right)$ |
| Symétrie axiale $S_D$ | $D$ médiatrice de $[MM']$ | elle-même |
| Rotation $r(O\,;\,\theta)$ | $OM' = OM$ et $(\overrightarrow{OM}, \overrightarrow{OM'}) = \theta$ | $r(O\,;\,-\theta)$ |

La symétrie centrale $S_O$ est à la fois l’homothétie de rapport $-1$ et la rotation d’angle $\pi$.

**Points invariants** ($f(M) = M$) : aucun pour une translation de vecteur non nul ; le centre pour une homothétie de rapport différent de 1 ou une rotation d’angle non nul ; tous les points de l’axe pour une symétrie axiale.

## 2. Propriétés
**Isométries** (translations, rotations, symétries) : elles conservent les distances, donc l’alignement, les milieux et les barycentres, le parallélisme, les mesures des angles géométriques et les aires.

**Homothéties de rapport $k$** : si $A' = h(A)$ et $B' = h(B)$, alors

$$\overrightarrow{A'B'} = k\,\overrightarrow{AB}$$

Les distances sont multipliées par $\lvert k\rvert$, les aires par $k^2$. L’alignement, les barycentres, le parallélisme et les angles sont conservés. L’image d’une droite est une droite **parallèle** ; l’image d’un cercle de rayon $r$ est un cercle de rayon $\lvert k\rvert r$.

[[homothetie]]

## 3. Composées
**Translations.** $t_{\vec v} \circ t_{\vec u} = t_{\vec u + \vec v}$.

**Homothéties de même centre.** $h(O\,;\,k') \circ h(O\,;\,k) = h(O\,;\,kk')$.

**Homothéties de centres différents** $O$ et $O'$ : la composée vérifie $\overrightarrow{A'B'} = kk'\,\overrightarrow{AB}$.
- Si $kk' \neq 1$ : homothétie de rapport $kk'$, dont le centre est sur la droite $(OO')$.
- Si $kk' = 1$ : translation.

En particulier, la composée de deux symétries centrales est une **translation** : $S_{O'} \circ S_O = t_{2\overrightarrow{OO'}}$.

**Rotations de même centre.** $r(O\,;\,\theta') \circ r(O\,;\,\theta) = r(O\,;\,\theta + \theta')$.

**Symétries axiales.**
- Axes **parallèles** : $S_{D'} \circ S_D$ est la translation de vecteur $2\overrightarrow{HH'}$, où $H \in D$, $H' \in D'$ et $(HH') \perp D$.
- Axes **sécants** en $O$ : $S_{D'} \circ S_D$ est la rotation de centre $O$ et d’angle $2(\vec u, \vec u')$, où $\vec u$ et $\vec u'$ dirigent $D$ et $D'$.

[[composee]]

**Décomposer.** À l’inverse, toute translation (ou toute rotation) est la composée de deux symétries axiales, dont on peut choisir l’un des axes : c’est très utile dans les démonstrations.

## 4. Isométries ayant un point invariant
- Une isométrie qui a **trois** points invariants non alignés est l’identité.
- Si elle a **deux** points invariants $A$ et $B$ (et n’est pas l’identité), c’est la symétrie d’axe $(AB)$.
- Si elle a **un seul** point invariant $O$, c’est une rotation de centre $O$.

## 5. Expressions analytiques
Dans un repère orthonormé, si $M(x\,;\,y)$ a pour image $M'(x'\,;\,y')$ :

| Transformation | Expression |
|---|---|
| Translation de vecteur $(a\,;\,b)$ | $x' = x + a$ ; $y' = y + b$ |
| Homothétie de centre $\Omega(x_0\,;\,y_0)$, rapport $k$ | $x' - x_0 = k(x - x_0)$ ; $y' - y_0 = k(y - y_0)$ |
| Symétrie d’axe $(Ox)$ | $x' = x$ ; $y' = -y$ |
| Symétrie d’axe $y = x$ | $x' = y$ ; $y' = x$ |
| Rotation de centre $O$ et d’angle $\theta$ | $x' = x\cos\theta - y\sin\theta$ ; $y' = x\sin\theta + y\cos\theta$ |

**Reconnaître** une transformation d’expression $x' = kx + a$, $y' = ky + b$ :
- $k = 1$ : translation ; $k \neq 1$ : homothétie de rapport $k$ dont le centre est le point invariant.

**Image d’une courbe.** On exprime $x$ et $y$ en fonction de $x'$ et $y'$, puis on remplace dans l’équation.

## 6. Utiliser une transformation
**Lieu géométrique.** Si $N = f(M)$ et si $M$ décrit un ensemble $(E)$, alors $N$ décrit l’image $f(E)$.

**Construction.** On cherche une transformation qui envoie une partie de la figure sur une autre ; le point cherché est à l’intersection d’une ligne et de l’image d’une autre.

**Erreurs fréquentes**
- Composer dans le mauvais ordre : dans $g \circ f$, on applique $f$ d’abord.
- Croire que deux symétries axiales commutent toujours : c’est faux, sauf si les axes sont confondus ou perpendiculaires.
- Donner l’angle $(\vec u, \vec u')$ au lieu de son double.
- Pour un lieu, oublier de vérifier que l’on obtient **toute** l’image.`,
  figures: {
    homothetie: { titre: T`Images du triangle bleu par les homothéties de centre $O$ et de rapports 2 (rouge) et $-1$ (orange).`, vue: [-3.4, 6, -2.6, 4.6], l: 420, objets: [...TRI.map(([x, y]) => ['seg', -x, -y, 2 * x, 2 * y, { t: 1, c: 'g' }]), ['poly', homo(2), { f: 'r', c: 'r' }], ['poly', TRI, { f: 'b', c: 'b' }], ['poly', homo(-1), { f: 'o', c: 'o' }], ['pt', 0, 0, 'O', 'no']] },
    composee: { titre: T`$S_{D'} \circ S_D$ : la figure bleue devient orange, puis rouge. C’est une rotation d’angle double de celui des axes.`, vue: [-3, 5.6, -1.4, 4.4], l: 440, objets: [['dr', 0, 0, Math.cos(0.5236), Math.sin(0.5236), { c: 'g', nom: 'D', k: 0.93, dy: 16 }], ['dr', 0, 0, Math.cos(1.3090), Math.sin(1.3090), { c: 'g', nom: 'D’', k: 0.93, dx: 14 }], ['poly', [[2.4, 0.2], [3.8, 0.2], [3.8, 0.9]], { f: 'b', c: 'b' }], ['poly', refl([[2.4, 0.2], [3.8, 0.2], [3.8, 0.9]], Math.PI / 6), { f: 'o', c: 'o' }], ['poly', refl(refl([[2.4, 0.2], [3.8, 0.2], [3.8, 0.9]], Math.PI / 6), (5 * Math.PI) / 12), { f: 'r', c: 'r' }], ['pt', 0, 0, 'O', 'so'], ['arc', 0, 0, 1, 30, 75, '45°', { c: 'v' }]] },
  },
  essentiel: [
    ['p', 'Homothétie', T`$\overrightarrow{A'B'} = k\,\overrightarrow{AB}$ : distances $\times \lvert k\rvert$, aires $\times k^2$.`],
    ['p', 'Composée d’homothéties', T`Rapport $kk'$ : homothétie si $kk' \neq 1$, translation si $kk' = 1$.`],
    ['p', 'Deux symétries axiales', T`Axes parallèles : translation de vecteur double de l’écart. Axes sécants : rotation d’angle double de l’angle des axes.`],
    ['f', 'Rotation de centre O', T`$x' = x\cos\theta - y\sin\theta$ ; $y' = x\sin\theta + y\cos\theta$`],
    ['m', 'Lieu géométrique', T`Trouver une transformation fixe qui envoie $M$ sur $N$, puis prendre l’image du lieu de $M$.`],
  ],
  exemples: [
    X('Reconnaître une transformation', T`Déterminer la nature et les éléments de $f$ : $x' = -2x + 6$, $y' = -2y - 3$. Donner l’image de la droite $x + y = 1$.`,
      T`$k = -2 \neq 1$ : homothétie. Point invariant : $x = -2x + 6$ donne $x = 2$ ; $y = -2y - 3$ donne $y = -1$. ¶ $x = \dfrac{6 - x'}{2}$ et $y = \dfrac{-3 - y'}{2}$. ¶ $x + y = 1$ devient $6 - x' - 3 - y' = 2$.`,
      T`Homothétie de centre $\Omega(2\,;\,-1)$ et de rapport $-2$. L’image est la droite $x + y = 1$ elle-même : elle passe par $\Omega$.`),
    X('Composer deux homothéties', T`$A$ et $B$ sont deux points. On pose $h_1 = h(A\,;\,3)$ et $h_2 = h\left(B\,;\,\dfrac12\right)$. Déterminer $h_2 \circ h_1$.`,
      T`$3 \times \dfrac12 = \dfrac32 \neq 1$ : homothétie de rapport $\dfrac32$, de centre $C$ sur $(AB)$. ¶ Image de $A$ : $h_1(A) = A$, puis $h_2(A) = A'$ avec $\overrightarrow{BA'} = \dfrac12\overrightarrow{BA}$, milieu de $[AB]$. ¶ $\overrightarrow{CA'} = \dfrac32\overrightarrow{CA}$, donc $\overrightarrow{AA'} = \dfrac12\overrightarrow{CA}$ et $\dfrac12\overrightarrow{AB} = \dfrac12\overrightarrow{CA}$.`,
      T`$\overrightarrow{AC} = -\overrightarrow{AB}$ : c’est l’homothétie de rapport $\dfrac32$ dont le centre $C$ est le symétrique de $B$ par rapport à $A$.`),
    X('Trouver un lieu géométrique', T`$[BC]$ est un segment fixe, $I$ son milieu. $A$ décrit un cercle $(\Gamma)$ de centre $O$ et de rayon 6 cm. Quel est le lieu du centre de gravité $G$ du triangle $ABC$ ?`,
      T`$\overrightarrow{IG} = \dfrac13\overrightarrow{IA}$, où $I$ est fixe. ¶ $G$ est l’image de $A$ par l’homothétie $h\left(I\,;\,\dfrac13\right)$.`,
      T`Le lieu de $G$ est l’image de $(\Gamma)$ : le cercle de rayon 2 cm et de centre $O'$ tel que $\overrightarrow{IO'} = \dfrac13\overrightarrow{IO}$ (sans les points où $ABC$ serait aplati, si $(\Gamma)$ coupe $(BC)$).`),
  ],
  exercices: [
    C(1, T`La composée de deux symétries axiales d’axes perpendiculaires en $O$ est :`, T`une translation ¶ la symétrie de centre $O$ ¶ une symétrie axiale ¶ l’identité`, 1, T`Rotation d’angle $2 \times \dfrac\pi2 = \pi$.`),
    N(1, T`Une figure d’aire 12 cm² est transformée par une homothétie de rapport $-3$. Quelle est l’aire de son image, en cm² ?`, 108, T`$(-3)^2 \times 12 = 108$.`, { unite: 'cm²', calc: () => 9 * 12 }),
    N(1, T`L’homothétie $x' = 4x - 9$, $y' = 4y + 6$ a pour centre un point d’abscisse :`, 3, T`$x = 4x - 9$ donne $x = 3$.`, { calc: () => 9 / 3 }),
    C(1, T`$h(O\,;\,-2) \circ h\left(O\,;\,\dfrac12\right)$ est :`, T`l’identité ¶ une translation ¶ la symétrie de centre $O$ ¶ l’homothétie de rapport $-\dfrac32$`, 2, T`Rapport $-2 \times \dfrac12 = -1$.`),
    L(2, T`$ABCD$ est un carré de centre $O$, de sens direct. Déterminer la nature et les éléments de :

1. $S_{(AC)} \circ S_{(AB)}$
2. $S_{(DC)} \circ S_{(AB)}$
3. $S_C \circ S_A$
4. $r\left(O\,;\,\dfrac\pi2\right) \circ r(O\,;\,\pi)$`,
      T`Axes sécants en $A$, $(\overrightarrow{AB}, \overrightarrow{AC}) = \dfrac\pi4$ : rotation de centre $A$ et d’angle $\dfrac\pi2$. ¶ Axes parallèles, $A \in (AB)$, $D \in (DC)$ : translation de vecteur $2\overrightarrow{AD}$. ¶ Translation de vecteur $2\overrightarrow{AC}$. ¶ Rotation de centre $O$ et d’angle $\dfrac{3\pi}{2}$, c’est-à-dire $-\dfrac\pi2$.`),
    N(2, T`Le point $M(4\,;\,2)$ a pour image $M'$ par la rotation de centre $O$ et d’angle $\dfrac\pi2$. Quelle est l’abscisse de $M'$ ?`, -2, T`$x' = x\cos\dfrac\pi2 - y\sin\dfrac\pi2 = -y = -2$ ; $y' = 4$.`, { calc: () => -2 }),
    L(2, T`Soit $f$ la transformation $x' = \dfrac{x + \sqrt3\,y}{2}$, $y' = \dfrac{\sqrt3\,x - y}{2}$.

1. Montrer que $f$ conserve les distances à l’origine.
2. Déterminer l’ensemble des points invariants.
3. En déduire la nature de $f$ (on admet que $f$ est une isométrie).`,
      T`$x'^2 + y'^2 = \dfrac{x^2 + 2\sqrt3xy + 3y^2 + 3x^2 - 2\sqrt3xy + y^2}{4} = x^2 + y^2$. ¶ $2x = x + \sqrt3y$ équivaut à $x = \sqrt3y$ ; la seconde équation donne la même condition. Les points invariants forment la droite $y = \dfrac{x}{\sqrt3}$. ¶ Une isométrie, différente de l’identité, qui a une droite de points invariants est la **symétrie** par rapport à cette droite.`),
    L(2, T`Écrire l’expression analytique de la symétrie centrale $S$ de centre $\Omega(3\,;\,-1)$, puis l’équation de l’image de la parabole $y = x^2$ par $S$.`,
      T`$x' = 6 - x$ et $y' = -2 - y$. ¶ $x = 6 - x'$, $y = -2 - y'$ : $-2 - y' = (6 - x')^2$. ¶ Image : $y = -(x - 6)^2 - 2$, parabole de sommet $(6\,;\,-2)$ tournée vers le bas.`),
    L(3, T`**Le chemin le plus court.** Un berger part de son campement $A$, mène son troupeau boire à la rivière (droite $D$), puis rentre au village $B$, situé du même côté de la rivière. $A$ est à 400 m de la rivière, $B$ à 500 m, et leurs projetés sur $D$ sont distants de 1 200 m.

1. Soit $A'$ le symétrique de $A$ par rapport à $D$. Montrer que, pour tout point $M$ de $D$, $AM + MB = A'M + MB$.
2. En déduire la position du point $M$ qui rend le trajet le plus court.
3. Calculer la longueur minimale du trajet et la distance entre $M$ et le projeté de $A$.`,
      T`$D$ est la médiatrice de $[AA']$ : $AM = A'M$. ¶ $A'M + MB \geq A'B$, avec égalité si $M$ est sur $[A'B]$ : $M$ est l’intersection de $(A'B)$ et de $D$. ¶ $A'B = \sqrt{1200^2 + 900^2} = 1500$ m. D’après le théorème de Thalès, $\dfrac{HM}{1200} = \dfrac{400}{900}$ : $HM \approx 533$ m.`),
    L(3, T`$ABC$ est un triangle. On construit à l’extérieur les triangles équilatéraux $ABD$ et $ACE$ ($ABC$ est de sens direct).

1. Par quelle rotation $r$ de centre $A$ passe-t-on de $D$ à $B$ et de $C$ à $E$ ?
2. En déduire que $DC = BE$.
3. Quel est l’angle des droites $(DC)$ et $(BE)$ ?
4. Soit $I$ le milieu de $[DC]$ et $J$ celui de $[BE]$. Quelle est la nature du triangle $AIJ$ ?`,
      T`$r = r\left(A\,;\,\dfrac\pi3\right)$ : $AD = AB$ et $(\overrightarrow{AD}, \overrightarrow{AB}) = \dfrac\pi3$ ; $AC = AE$ et $(\overrightarrow{AC}, \overrightarrow{AE}) = \dfrac\pi3$. ¶ $[DC]$ a pour image $[BE]$ ; une rotation conserve les distances : $DC = BE$. ¶ $(\overrightarrow{DC}, \overrightarrow{BE}) = \dfrac\pi3$ : les droites font un angle de **60°**. ¶ $r$ conserve les milieux : $r(I) = J$, donc $AI = AJ$ et $(\overrightarrow{AI}, \overrightarrow{AJ}) = \dfrac\pi3$ : triangle **équilatéral**.`),
  ],
  questions: [
    V('Une projection orthogonale sur une droite est-elle une transformation ?', 'Non : plusieurs points ont la même image, ce n’est pas une bijection.'),
    V('Pourquoi une translation n’est-elle pas une homothétie ?', T`Une translation de vecteur non nul n’a pas de point invariant ; une homothétie a toujours son centre.`),
    V('Comment montrer que trois points sont alignés avec une transformation ?', 'On montre que ce sont les images de trois points alignés, ou que l’un est l’image d’un autre par une homothétie dont le centre est le troisième.'),
    V('Que devient le sens d’une figure ?', 'Les translations, les rotations et les homothéties conservent l’orientation des angles ; une symétrie axiale la change.'),
  ],
  quiz: [
    Q(T`$t_{\vec u} \circ t_{-\vec u}$ est :`, T`$t_{2\vec u}$ ¶ l’identité ¶ une symétrie ¶ une homothétie`, 1, 'La somme des vecteurs est nulle.'),
    Q('La composée de deux symétries centrales de centres distincts est :', T`une symétrie centrale ¶ une rotation ¶ une translation ¶ l’identité`, 2, T`Rapports $-1$ et $-1$, de produit 1.`),
    Q(T`Une homothétie de rapport $\dfrac12$ multiplie les aires par :`, T`$\dfrac12$ ¶ $\dfrac14$ ¶ 2 ¶ 1`, 1, T`$k^2 = \dfrac14$.`),
    Q('Une isométrie, différente de l’identité, qui a exactement deux points invariants sur une droite :', T`n’existe pas : toute la droite est invariante ¶ est une rotation ¶ est une translation ¶ est une homothétie`, 0, 'Si A et B sont invariants, tous les points de (AB) le sont : c’est la symétrie d’axe (AB).'),
    Q(T`L’expression $x' = x + 2$, $y' = y - 5$ est celle :`, T`d’une homothétie ¶ d’une rotation ¶ d’une translation ¶ d’une symétrie`, 2, T`Translation de vecteur $(2\,;\,-5)$.`),
  ],
  controles: [
    ['berger', () => [Math.hypot(1200, 900), 1500, 1e-9]],
    ['position', () => [(1200 * 400) / 900, 533, 0.5]],
  ],
});
