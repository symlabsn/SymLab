// Mathématiques Seconde S, M5 : transformations du plan. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const tri = [[1, 0.6], [2.6, 0.9], [1.4, 2]];
const tourner = (p, a) => { const r = (a * Math.PI) / 180; return [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)]; };

export default chapitre('maths-2nde-s:M5', {
  source: source('chapitre M5'),
  objectifs: T`
Utiliser le vocabulaire : application, image, antécédent, point invariant, bijection, transformation.
Construire l’image d’une figure par une translation, une symétrie, une homothétie ou une rotation.
Trouver les éléments caractéristiques d’une transformation.
Utiliser les expressions analytiques d’une translation, d’une symétrie centrale et d’une homothétie.
Composer deux transformations simples.
Résoudre un problème de construction ou de lieu géométrique avec une transformation.`,
  prerequis: T`
Symétries, translation et rotation vues au collège.
Vecteurs, colinéarité et barycentre (chapitre M1).
Coordonnées dans un repère (chapitre M2).
Angles orientés (chapitre M3).`,
  cours: T`
## 1. Applications et transformations
Une **application** $f$ du plan dans lui-même associe à chaque point $M$ un point unique $M' = f(M)$, son **image**. $M$ est un **antécédent** de $M'$.

- Un point $M$ est **invariant** si $f(M) = M$.
- $f$ est une **bijection**, ou **transformation du plan**, si chaque point $N$ du plan a **un seul** antécédent. L’application qui associe à $N$ cet antécédent est la **réciproque** de $f$, notée $f^{-1}$.
- L’application qui laisse tous les points invariants est l’**identité** du plan, notée $\text{Id}$.

**Contre-exemple.** La projection orthogonale sur une droite $(D)$ n’est pas une transformation : un point de $(D)$ a une infinité d’antécédents et un point hors de $(D)$ n’en a aucun.

## 2. Translations et symétries
**Translation** de vecteur $\vec u$, notée $t_{\vec u}$ : $M' = t_{\vec u}(M)$ équivaut à $\overrightarrow{MM'} = \vec u$. Pour deux points $M$, $N$ et leurs images, $\overrightarrow{M'N'} = \overrightarrow{MN}$. Si $\vec u \neq \vec 0$, il n’y a aucun point invariant. Sa réciproque est $t_{-\vec u}$.

**Symétrie centrale** de centre $\Omega$, notée $S_\Omega$ : $\overrightarrow{\Omega M'} = -\overrightarrow{\Omega M}$. On a $\overrightarrow{M'N'} = -\overrightarrow{MN}$. Le seul point invariant est $\Omega$.

**Symétrie orthogonale** (ou réflexion) d’axe $(\Delta)$, notée $S_\Delta$ : $(\Delta)$ est la médiatrice de $[MM']$ si $M \notin (\Delta)$, et $M' = M$ si $M \in (\Delta)$. Les points invariants sont ceux de l’axe.

Une symétrie est sa propre réciproque : $S \circ S = \text{Id}$.

## 3. Homothétie
**Définition.** Soit $\Omega$ un point et $k$ un réel **non nul**. L’**homothétie** de centre $\Omega$ et de rapport $k$, notée $h(\Omega\,;\,k)$, associe à $M$ le point $M'$ tel que

$$\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$$

$\Omega$, $M$ et $M'$ sont donc toujours **alignés**. Si $\lvert k\rvert > 1$ la figure est agrandie, si $\lvert k\rvert < 1$ elle est réduite. Si $k < 0$, $M$ et $M'$ sont de part et d’autre de $\Omega$. Pour $k = -1$, c’est la symétrie centrale.

[[homothetie]]

**Propriété fondamentale.** Si $M'$ et $N'$ sont les images de $M$ et $N$, alors $\overrightarrow{M'N'} = k\,\overrightarrow{MN}$. Donc $M'N' = \lvert k\rvert \times MN$ et $(M'N') \parallel (MN)$.

**Conséquences.**
- Une droite a pour image une droite qui lui est **parallèle** ; un cercle de rayon $R$ a pour image un cercle de rayon $\lvert k\rvert R$, dont le centre est l’image du centre.
- Les angles, l’alignement, le parallélisme et les milieux sont conservés.
- Les **longueurs** sont multipliées par $\lvert k\rvert$ et les **aires** par $k^2$.
- La réciproque de $h(\Omega\,;\,k)$ est $h\left(\Omega\,;\,\frac1k\right)$.

**Construire l’image d’un point.** Si l’on connaît déjà l’image $A'$ de $A$, l’image de $M$ est l’intersection de $(\Omega M)$ et de la parallèle à $(AM)$ passant par $A'$.

**Théorème de Thalès vectoriel.** $\Omega$, $A$, $B$ ne sont pas alignés, $A' \in (\Omega A)$ et $B' \in (\Omega B)$. $(A'B')$ est parallèle à $(AB)$ si, et seulement si, il existe un réel $k$ tel que $\overrightarrow{\Omega A'} = k\overrightarrow{\Omega A}$ et $\overrightarrow{\Omega B'} = k\overrightarrow{\Omega B}$.

## 4. Rotation
**Définition.** Soit $\Omega$ un point et $\alpha$ un angle. La **rotation** de centre $\Omega$ et d’angle $\alpha$, notée $r(\Omega\,;\,\alpha)$, laisse $\Omega$ invariant et associe à tout point $M \neq \Omega$ le point $M'$ tel que

$$\Omega M' = \Omega M \qquad \text{et} \qquad (\overrightarrow{\Omega M},\overrightarrow{\Omega M'}) = \alpha \ [2\pi]$$

[[rotation]]

**Propriétés.** La rotation conserve les distances, les angles, l’alignement et les aires. L’angle entre un vecteur et son image est toujours $\alpha$ : $(\overrightarrow{MN},\overrightarrow{M'N'}) = \alpha \ [2\pi]$. Sa réciproque est $r(\Omega\,;\,-\alpha)$.

**Cas particuliers.** Une rotation d’angle nul est l’identité, une rotation d’angle $\pi$ est une symétrie centrale.

**Reconnaître une rotation.** Si $ABC$ est équilatéral direct, la rotation de centre $A$ et d’angle $\frac{\pi}{3}$ transforme $B$ en $C$. Si $ABCD$ est un carré direct de centre $O$, la rotation de centre $O$ et d’angle $\frac{\pi}{2}$ transforme $A$ en $B$, $B$ en $C$, $C$ en $D$ et $D$ en $A$.

**Trouver le centre.** Si $r$ transforme $A$ en $A'$, le centre est sur la **médiatrice** de $[AA']$.

## 5. Expressions analytiques
$M(x\,;\,y)$ a pour image $M'(x'\,;\,y')$ :

| Transformation | $x'$ | $y'$ |
|---|---|---|
| Translation de vecteur $(a\,;\,b)$ | $x + a$ | $y + b$ |
| Symétrie de centre $\Omega(a\,;\,b)$ | $2a - x$ | $2b - y$ |
| Homothétie de centre $\Omega(a\,;\,b)$ et de rapport $k$ | $kx + (1 - k)a$ | $ky + (1 - k)b$ |

**Reconnaître une transformation** donnée par $x' = kx + p$ et $y' = ky + q$ : si $k = 1$, c’est une translation de vecteur $(p\,;\,q)$ ; si $k \neq 1$ et $k \neq 0$, c’est une homothétie de rapport $k$ dont on trouve le centre en cherchant le **point invariant**.

**Exemple.** $x' = 3x - 4$ et $y' = 3y + 2$. Point invariant : $x = 3x - 4$ donne $x = 2$ ; $y = 3y + 2$ donne $y = -1$. C’est l’homothétie de centre $\Omega(2\,;\,-1)$ et de rapport 3.

## 6. Composée de deux transformations
La **composée** $g \circ f$ s’obtient en appliquant **d’abord** $f$, **puis** $g$ : $(g \circ f)(M) = g(f(M))$. En général, $g \circ f \neq f \circ g$.

- $t_{\vec v} \circ t_{\vec u} = t_{\vec u + \vec v}$.
- $S_B \circ S_A = t_{2\overrightarrow{AB}}$ : la composée de deux symétries centrales est une translation.
- $h(\Omega\,;\,k') \circ h(\Omega\,;\,k) = h(\Omega\,;\,kk')$.
- Deux réflexions d’axes **parallèles** : translation dont le vecteur est le double de celui qui mène du premier axe au second.
- Deux réflexions d’axes **perpendiculaires** en $O$ : symétrie centrale de centre $O$.
- Une homothétie de rapport $k \neq 1$ et une translation : homothétie de rapport $k$.

## 7. Lieux géométriques
**Méthode.** Un point $M$ décrit un ensemble connu $(E)$ et un point $P$ dépend de $M$.
1. Chercher ce qui est fixe et trouver une transformation $f$, **indépendante de $M$**, telle que $P = f(M)$.
2. Le lieu de $P$ est l’image de $(E)$ par $f$.
3. Enlever, s’il le faut, les points qui correspondent à des positions interdites de $M$.

**Exemple.** $A$ est un point fixe, $M$ décrit un cercle $(\mathcal C)$ de centre $O$ et de rayon $R$, $I$ est le milieu de $[AM]$. Comme $\overrightarrow{AI} = \frac12\overrightarrow{AM}$, $I$ est l’image de $M$ par $h\left(A\,;\,\frac12\right)$ : il décrit le cercle dont le centre est le milieu de $[AO]$ et le rayon $\frac R2$.

[[lieu]]

## 8. Erreurs fréquentes
- Écrire que les **aires** sont multipliées par $k$ : c’est par $k^2$.
- Oublier que $k$ peut être négatif : la longueur est multipliée par $\lvert k\rvert$.
- Se tromper d’ordre dans $g \circ f$ : la transformation la plus proche de $M$ agit en premier.
- Croire qu’une homothétie conserve les distances : c’est vrai seulement si $k = 1$ ou $k = -1$.`,
  figures: {
    homothetie: { titre: T`Image d’un triangle par les homothéties de centre $\Omega$ et de rapports $2$ (en rouge) et $-1$ (en vert).`, vue: [-3, 5.6, -2.3, 4.4], l: 430, objets: [['dr', 0, 0, ...tri[0], { c: 'g', t: 1, e: 1.2 }], ['dr', 0, 0, ...tri[1], { c: 'g', t: 1, e: 1.2 }], ['dr', 0, 0, ...tri[2], { c: 'g', t: 1, e: 1.2 }], ['poly', tri.map((p) => p.map((x) => 2 * x)), { c: 'r', f: 'r', o: 0.6 }], ['poly', tri.map((p) => p.map((x) => -x)), { c: 'v', f: 'v', o: 0.6 }], ['poly', tri, { c: 'b', f: 'b' }], ['pt', 0, 0, 'Ω', 's'], ['pt', ...tri[0], 'A', 'n'], ['pt', ...tri[0].map((x) => 2 * x), 'A′', 's', { c: 'r' }]] },
    rotation: { titre: T`Rotation de centre $\Omega$ et d’angle $\frac{\pi}{3}$ : $\Omega M = \Omega M'$.`, vue: [-1.6, 4.4, -0.7, 3.7], l: 400, objets: [['seg', 0, 0, 3.4, 0.6, { c: 'g', t: 1 }], ['seg', 0, 0, ...tourner([3.4, 0.6], 60), { c: 'g', t: 1 }], ['poly', [[3.4, 0.6], [2.4, 0.3], [2.9, 1.3]], { f: 'b', c: 'b' }], ['poly', [[3.4, 0.6], [2.4, 0.3], [2.9, 1.3]].map((p) => tourner(p, 60)), { f: 'r', c: 'r' }], ['arc', 0, 0, 1.1, 10, 70, 'π/3', { fl: 1 }], ['pt', 0, 0, 'Ω', 'so'], ['pt', 3.4, 0.6, 'M', 'e', { c: 'b' }], ['pt', ...tourner([3.4, 0.6], 60), 'M′', 'n', { c: 'r' }]] },
    lieu: { titre: T`Quand $M$ décrit le cercle bleu, le milieu $I$ de $[AM]$ décrit le cercle rouge.`, vue: [-4.6, 3, -2.3, 2.3], l: 420, objets: [['cer', 1, 0, 1.8, {}], ['cer', -1.5, 0, 0.9, { c: 'r' }], ['seg', -4, 0, 1 + 1.8 * Math.cos(1.1), 1.8 * Math.sin(1.1), { c: 'g' }], ['pt', -4, 0, 'A', 's'], ['pt', 1, 0, 'O', 's'], ['pt', 1 + 1.8 * Math.cos(1.1), 1.8 * Math.sin(1.1), 'M', 'ne', { c: 'b' }], ['pt', -1.5 + 0.9 * Math.cos(1.1), 0.9 * Math.sin(1.1), 'I', 'no', { c: 'r' }], ['pt', -1.5, 0, 'O′', 's', { c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Homothétie', T`$\overrightarrow{\Omega M'} = k\overrightarrow{\Omega M}$ avec $k \neq 0$ ; $\overrightarrow{M'N'} = k\overrightarrow{MN}$.`],
    ['d', 'Rotation', T`$\Omega M' = \Omega M$ et $(\overrightarrow{\Omega M},\overrightarrow{\Omega M'}) = \alpha \ [2\pi]$.`],
    ['p', 'Ce qui est conservé', T`Translations, symétries et rotations conservent les distances. L’homothétie multiplie les longueurs par $\lvert k\rvert$ et les aires par $k^2$. Toutes conservent alignement, parallélisme et angles géométriques.`],
    ['f', 'Homothétie en coordonnées', T`$x' = kx + (1 - k)a$ et $y' = ky + (1 - k)b$ ; le centre est le point invariant.`],
    ['p', 'Composées', T`$S_B \circ S_A = t_{2\overrightarrow{AB}}$ ; homothéties de même centre : on multiplie les rapports.`],
    ['m', 'Lieu géométrique', T`Trouver une transformation fixe qui envoie le point mobile connu sur le point étudié, puis prendre l’image de l’ensemble de départ.`],
  ],
  exemples: [
    X('Trouver une homothétie', T`$A(1\,;\,2)$, $B(3\,;\,1)$, $A'(-1\,;\,5)$ et $B'(5\,;\,2)$. Montrer qu’il existe une homothétie qui transforme $A$ en $A'$ et $B$ en $B'$, et la déterminer.`,
      T`$\overrightarrow{AB}\,(2\,;\,-1)$ et $\overrightarrow{A'B'}\,(6\,;\,-3)$ : $\overrightarrow{A'B'} = 3\overrightarrow{AB}$, donc le rapport est $k = 3$. ¶ Le centre $\Omega(x\,;\,y)$ vérifie $\overrightarrow{\Omega A'} = 3\overrightarrow{\Omega A}$ : $-1 - x = 3(1 - x)$ et $5 - y = 3(2 - y)$. ¶ $2x = 4$ et $2y = 1$, donc $x = 2$ et $y = 0{,}5$. ¶ Contrôle avec $B$ : $\overrightarrow{\Omega B}\,(1\,;\,0{,}5)$ et $\overrightarrow{\Omega B'}\,(3\,;\,1{,}5)$.`,
      T`C’est l’homothétie de centre $\Omega(2\,;\,0{,}5)$ et de rapport 3.`),
    X('Utiliser une rotation pour démontrer', T`$ABC$ est un triangle. À l’extérieur, on construit les triangles équilatéraux $ABD$ et $ACE$. Démontrer que $DC = BE$.`,
      T`On oriente le plan pour que la rotation $r$ de centre $A$ et d’angle $\frac{\pi}{3}$ transforme $D$ en $B$. ¶ $ACE$ est construit de l’autre côté, à l’extérieur : cette même rotation transforme $C$ en $E$. ¶ L’image du segment $[DC]$ est donc $[BE]$, et une rotation conserve les distances.`,
      T`$DC = BE$ ; de plus, les droites $(DC)$ et $(BE)$ forment un angle de $60^\circ$.`),
    X('Composer deux symétries centrales', T`$ABC$ est un triangle. On pose $f = S_C \circ S_B \circ S_A$. Déterminer $f$.`,
      T`$S_B \circ S_A$ est la translation de vecteur $2\overrightarrow{AB}$. Soit $M$ un point et $M_1$ son image : $\overrightarrow{MM_1} = 2\overrightarrow{AB}$. ¶ $M' = S_C(M_1)$ : $\overrightarrow{CM'} = -\overrightarrow{CM_1} = -\overrightarrow{CM} - 2\overrightarrow{AB}$. ¶ Soit $D$ tel que $\overrightarrow{CD} = -\overrightarrow{AB} = \overrightarrow{BA}$. Alors $\overrightarrow{CM'} = -\overrightarrow{CM} + 2\overrightarrow{CD}$, soit $\overrightarrow{DM'} = \overrightarrow{CD} - \overrightarrow{CM} = -\overrightarrow{DM}$.`,
      T`$f$ est la symétrie de centre $D$, où $ABCD$ est un parallélogramme.`),
  ],
  exercices: [
    C(1, T`L’image d’un triangle d’aire 5 cm² par une homothétie de rapport $-3$ a pour aire :`, T`15 cm² ¶ 45 cm² ¶ $-15$ cm² ¶ 5 cm²`, 1, T`Les aires sont multipliées par $k^2 = 9$ : $5 \times 9 = 45$.`),
    C(1, T`Une transformation sans point invariant est :`, T`une homothétie de rapport 2 ¶ une rotation d’angle $\frac{\pi}{2}$ ¶ une translation de vecteur non nul ¶ une symétrie orthogonale`, 2, T`Une translation de vecteur $\vec u \neq \vec 0$ déplace tous les points.`),
    N(1, T`L’homothétie de centre $\Omega(1\,;\,-2)$ et de rapport 4 transforme $M(3\,;\,0)$ en $M'$. Calculer l’abscisse de $M'$.`, 9, T`$\overrightarrow{\Omega M}\,(2\,;\,2)$, donc $\overrightarrow{\Omega M'}\,(8\,;\,8)$. ¶ $x' = 1 + 8 = 9$ (et $y' = -2 + 8 = 6$).`, { calc: () => 4 * 3 + (1 - 4) * 1 }),
    N(1, T`Une homothétie de rapport $-\frac23$ transforme $[AB]$, de longueur 9 cm, en $[A'B']$. Calculer $A'B'$.`, 6, T`$A'B' = \left|-\frac23\right| \times 9 = 6$ cm.`, { unite: 'cm', calc: () => (2 / 3) * 9 }),
    N(2, T`Une transformation est donnée par $x' = -2x + 9$ et $y' = -2y - 3$. Calculer l’abscisse de son centre.`, 3, T`Le centre est le point invariant : $x = -2x + 9$. ¶ $3x = 9$, donc $x = 3$. (De même $y = -1$ : c’est l’homothétie de centre $(3\,;\,-1)$ et de rapport $-2$.)`, { calc: () => 9 / 3 }),
    C(2, T`$A$ et $B$ sont deux points distincts. $S_A \circ S_B$ est :`, T`la translation de vecteur $2\overrightarrow{AB}$ ¶ la translation de vecteur $2\overrightarrow{BA}$ ¶ la symétrie de centre le milieu de $[AB]$ ¶ l’identité`, 1, T`On applique d’abord $S_B$, puis $S_A$ : le vecteur est le double de $\overrightarrow{BA}$.`),
    L(2, T`$ABCD$ est un carré direct de centre $O$ (les sommets tournent dans le sens direct). $I$, $J$ sont les points de $[AB]$ et $[BC]$ tels que $AI = BJ$. Démontrer que $OI = OJ$ et que $(OI) \perp (OJ)$.`,
      T`On considère la rotation $r$ de centre $O$ et d’angle $\frac{\pi}{2}$ : elle transforme $A$ en $B$ et $B$ en $C$, donc $[AB]$ en $[BC]$. ¶ $I$ est le point de $[AB]$ situé à la distance $AI$ de $A$ ; son image est le point de $[BC]$ situé à la même distance de $B$ : c’est $J$. ¶ Donc $r(I) = J$ : **$OI = OJ$ et $\widehat{IOJ} = 90^\circ$**.`,
      { fig: { titre: 'La rotation d’un quart de tour de centre $O$ envoie $I$ sur $J$.', vue: [-2.6, 2.6, -2.6, 2.6], l: 320, objets: [['poly', [[-2, -2], [2, -2], [2, 2], [-2, 2]], { f: 'b' }], ['seg', 0, 0, -0.7, -2, { c: 'r' }], ['seg', 0, 0, 2, -0.7, { c: 'r' }], ['pt', -2, -2, 'A', 'so'], ['pt', 2, -2, 'B', 'se'], ['pt', 2, 2, 'C', 'ne'], ['pt', -2, 2, 'D', 'no'], ['pt', 0, 0, 'O', 'n'], ['pt', -0.7, -2, 'I', 's', { c: 'r' }], ['pt', 2, -0.7, 'J', 'e', { c: 'r' }]] } }),
    N(2, T`Un plan à l’échelle est agrandi à la photocopieuse avec un rapport 1,2, puis l’image obtenue est agrandie avec un rapport 1,5. Par quel nombre l’aire d’une parcelle du plan est-elle multipliée ?`, 3.24, T`Le rapport total est $1{,}2 \times 1{,}5 = 1{,}8$. ¶ Les aires sont multipliées par $1{,}8^2 = 3{,}24$.`, { calc: () => (1.2 * 1.5) ** 2 }),
    L(2, T`On considère la droite $(D) : 2x - y + 3 = 0$ et la translation $t$ de vecteur $\vec u\,(3\,;\,1)$, puis l’homothétie $h$ de centre $O$ et de rapport 2.

1. Donner une équation de l’image $(D')$ de $(D)$ par $t$.
2. Donner une équation de l’image $(D'')$ de $(D)$ par $h$.
3. Que peut-on dire des trois droites ?`,
      T`$M'(x'\,;\,y')$ est l’image de $M(x' - 3\,;\,y' - 1)$. $M \in (D)$ équivaut à $2(x' - 3) - (y' - 1) + 3 = 0$, soit **$(D') : 2x - y - 2 = 0$**. ¶ $M''(x''\,;\,y'')$ est l’image de $\left(\frac{x''}{2}\,;\,\frac{y''}{2}\right)$ : $x'' - \frac{y''}{2} + 3 = 0$, soit **$(D'') : 2x - y + 6 = 0$**. ¶ Les trois droites ont le même vecteur directeur $(1\,;\,2)$ : elles sont **parallèles**, car translations et homothéties transforment une droite en une droite parallèle.`),
    L(3, T`$(\mathcal C)$ est un cercle de centre $O$ et de rayon 3 cm. $A$ et $B$ sont deux points fixes extérieurs au cercle tels que $AB = 4$ cm. À tout point $M$ de $(\mathcal C)$ on associe le point $D$ tel que $ABDM$ soit un parallélogramme, et le centre de gravité $G$ du triangle $ABM$.

1. Déterminer le lieu géométrique de $D$ quand $M$ décrit $(\mathcal C)$.
2. Déterminer le lieu géométrique de $G$.`,
      T`$ABDM$ est un parallélogramme : $\overrightarrow{MD} = \overrightarrow{AB}$. $D$ est l’image de $M$ par la translation de vecteur $\overrightarrow{AB}$, qui est fixe. ¶ Le lieu de $D$ est le **cercle de rayon 3 cm dont le centre $O'$ est l’image de $O$** : $\overrightarrow{OO'} = \overrightarrow{AB}$. ¶ Soit $I$ le milieu de $[AB]$, point fixe. $\overrightarrow{IG} = \frac13\overrightarrow{IM}$ : $G$ est l’image de $M$ par l’homothétie de centre $I$ et de rapport $\frac13$. ¶ Le lieu de $G$ est le **cercle de rayon 1 cm dont le centre $O_1$ vérifie $\overrightarrow{IO_1} = \frac13\overrightarrow{IO}$**. (Si $M$ est sur la droite $(AB)$, le triangle est aplati ; $G$ reste défini comme isobarycentre.)`),
    L(3, T`**Construire avec une transformation.** $(D)$ et $(D')$ sont deux droites sécantes et $A$ est un point qui n’est ni sur $(D)$ ni sur $(D')$. On veut construire un segment $[EF]$ de milieu $A$, avec $E \in (D)$ et $F \in (D')$.

1. Par quelle transformation $F$ est-il l’image de $E$ ?
2. En déduire que $F$ appartient à une droite facile à construire.
3. Décrire la construction et dire combien il y a de solutions.`,
      T`$A$ est le milieu de $[EF]$ : $F = S_A(E)$, la **symétrie de centre $A$**. ¶ $E \in (D)$, donc $F$ appartient à l’image $(D_1)$ de $(D)$ par $S_A$ : une droite **parallèle à $(D)$**. ¶ Construction : on trace $(D_1)$ (l’image de deux points de $(D)$ suffit) ; $F$ est le point commun à $(D_1)$ et $(D')$ ; $E$ est le symétrique de $F$ par rapport à $A$. ¶ $(D_1)$ est parallèle à $(D)$, donc sécante à $(D')$ en un seul point : il y a **une seule solution**.`),
    L(3, T`**Problème : la carte et le terrain.** Un géomètre utilise un repère orthonormé (unité : 1 cm sur la carte). Une transformation $f$ associe à $M(x\,;\,y)$ le point $M'(x'\,;\,y')$ tel que $x' = \frac52x - 6$ et $y' = \frac52y + 3$.

1. Donner la nature et les éléments caractéristiques de $f$.
2. $(\mathcal C)$ est le cercle de centre $A(2\,;\,4)$ et de rayon 2. Déterminer son image.
3. Une parcelle a une aire de 8 cm² sur la carte. Quelle est l’aire de son image ?
4. Déterminer l’expression analytique de $f^{-1}$.`,
      T`Point invariant : $x = \frac52x - 6$ donne $\frac32x = 6$, $x = 4$ ; $y = \frac52y + 3$ donne $y = -2$. $f$ est l’**homothétie de centre $\Omega(4\,;\,-2)$ et de rapport $\frac52$**. ¶ $A'$ : $x' = \frac52 \times 2 - 6 = -1$ et $y' = \frac52 \times 4 + 3 = 13$. L’image est le **cercle de centre $A'(-1\,;\,13)$ et de rayon $\frac52 \times 2 = 5$**. ¶ $8 \times \left(\frac52\right)^2 = 8 \times 6{,}25 =$ **50 cm²**. ¶ $x = \frac25(x' + 6)$ et $y = \frac25(y' - 3)$ : **$f^{-1}$ associe à $(x\,;\,y)$ le point $\left(\frac25x + \frac{12}{5}\,;\,\frac25y - \frac65\right)$**, homothétie de même centre et de rapport $\frac25$.`),
  ],
  questions: [
    V('Pourquoi interdit-on le rapport $k = 0$ pour une homothétie ?', T`Tous les points auraient la même image, le centre. Ce ne serait plus une bijection : on ne pourrait pas revenir en arrière.`),
    V('Une homothétie de rapport $-1$ et une rotation d’angle $\\pi$ sont-elles différentes ?', T`Non : ce sont deux façons de décrire la symétrie centrale.`),
    V('Pourquoi dit-on qu’une réflexion « retourne » la figure ?', T`Elle conserve les longueurs et les angles géométriques, mais elle change les angles orientés en leurs opposés : la figure image se superpose à la première seulement si on la retourne.`),
    V('Comment vérifier rapidement qu’on a bien trouvé le centre d’une homothétie ?', T`On remplace ses coordonnées dans l’expression analytique : le centre doit être sa propre image. On contrôle aussi que le centre, un point et son image sont alignés.`),
  ],
  quiz: [
    Q(T`La réciproque de l’homothétie $h(\Omega\,;\,-4)$ est :`, T`$h(\Omega\,;\,4)$ ¶ $h\left(\Omega\,;\,-\frac14\right)$ ¶ $h\left(\Omega\,;\,\frac14\right)$ ¶ $h(\Omega\,;\,-4)$`, 1, T`On inverse le rapport : $\frac{1}{-4} = -\frac14$.`),
    Q(T`Si $x' = x - 3$ et $y' = y + 5$, la transformation est :`, T`une homothétie ¶ une symétrie centrale ¶ une translation ¶ une rotation`, 2, T`C’est la translation de vecteur $(-3\,;\,5)$.`),
    Q(T`$h(\Omega\,;\,2) \circ h(\Omega\,;\,-3)$ est :`, T`$h(\Omega\,;\,-1)$ ¶ $h(\Omega\,;\,-6)$ ¶ $h(\Omega\,;\,5)$ ¶ une translation`, 1, T`On multiplie les rapports : $2 \times (-3) = -6$.`),
    Q(T`L’image d’une droite par une rotation d’angle $\frac{\pi}{2}$ est une droite :`, T`parallèle à la première ¶ perpendiculaire à la première ¶ confondue avec la première ¶ qui passe par le centre`, 1, T`Un vecteur directeur tourne d’un quart de tour.`),
    Q(T`Laquelle de ces applications n’est pas une transformation du plan ?`, T`une réflexion ¶ une homothétie de rapport $0{,}1$ ¶ la projection orthogonale sur une droite ¶ une rotation d’angle $\frac{\pi}{7}$`, 2, T`Un point de la droite a une infinité d’antécédents.`),
    Q(T`$r(O\,;\,\alpha)$ transforme $A$ en $A'$. Le centre $O$ appartient à :`, T`la droite $(AA')$ ¶ la médiatrice de $[AA']$ ¶ le cercle de diamètre $[AA']$ ¶ la bissectrice de $\widehat{OAA'}$`, 1, T`$OA = OA'$ : $O$ est équidistant de $A$ et $A'$.`),
  ],
  controles: [
    ['centre de l’exemple 1', () => 5 - 0.5 === 3 * (2 - 0.5)],
    ['centre du problème', () => (5 / 2) * 4 - 6 === 4 && (5 / 2) * -2 + 3 === -2],
    ['réciproque du problème', () => [(2 / 5) * (-1) + 12 / 5, 2, 1e-12]],
  ],
});
