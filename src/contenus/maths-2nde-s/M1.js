// Mathématiques Seconde S, M1 : calcul vectoriel et barycentre. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M1', {
  source: source('chapitre M1'),
  objectifs: T`
Utiliser l’égalité de deux vecteurs, la relation de Chasles et le produit d’un vecteur par un réel.
Décomposer un vecteur suivant deux vecteurs non colinéaires et construire une combinaison linéaire.
Démontrer un alignement, un parallélisme ou une propriété de milieu avec des vecteurs.
Définir, construire et utiliser le barycentre de deux ou de trois points pondérés.
Réduire une somme $\alpha\overrightarrow{MA} + \beta\overrightarrow{MB} + \gamma\overrightarrow{MC}$ et l’utiliser pour trouver un ensemble de points.`,
  prerequis: T`
Parallélogramme, milieu d’un segment, médianes d’un triangle (collège).
Vecteurs : direction, sens, longueur, somme de deux vecteurs (4e et 3e).
Théorème des milieux et théorème de Thalès (3e).
Calcul avec des fractions et équations du premier degré.`,
  cours: T`
## 1. Vecteurs : égalité, vecteur nul, opposé
Un **vecteur** non nul $\overrightarrow{AB}$ est défini par trois caractéristiques : sa **direction** (celle de la droite $(AB)$), son **sens** (de $A$ vers $B$) et sa **norme**, la longueur $AB$, notée $\|\overrightarrow{AB}\|$.

**Égalité.** $\overrightarrow{AB} = \overrightarrow{CD}$ si, et seulement si, les deux vecteurs ont même direction, même sens et même norme. Cela revient à dire que le quadrilatère $ABDC$ est un **parallélogramme** (éventuellement aplati). Attention à l’ordre des lettres : c’est $ABDC$, et non $ABCD$.

[[egalite]]

- Le **vecteur nul** $\vec{0}$ est le vecteur $\overrightarrow{AA}$, pour tout point $A$.
- L’**opposé** de $\overrightarrow{AB}$ est $\overrightarrow{BA}$ : $\overrightarrow{BA} = -\overrightarrow{AB}$.
- Étant donné un point $O$ et un vecteur $\vec{u}$, il existe un **unique** point $M$ tel que $\overrightarrow{OM} = \vec{u}$.

**Milieu.** $I$ est le milieu de $[AB]$ si, et seulement si, $\overrightarrow{AI} = \overrightarrow{IB}$, ce qui équivaut à $\overrightarrow{IA} + \overrightarrow{IB} = \vec{0}$, ou encore à $\overrightarrow{AB} = 2\overrightarrow{AI}$.

## 2. Somme de vecteurs et relation de Chasles
**Relation de Chasles.** Pour tous points $A$, $B$ et $C$ du plan :

$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$$

L’extrémité du premier vecteur doit être l’origine du second. Lue de droite à gauche, cette relation permet d’**intercaler** un point : $\overrightarrow{AC} = \overrightarrow{AM} + \overrightarrow{MC}$ pour n’importe quel point $M$.

**Règle du parallélogramme.** Si les deux vecteurs ont la même origine, $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$ où $C$ est le point tel que $ABCD$ soit un parallélogramme.

[[chasles]]

**Propriétés.** Pour tous vecteurs $\vec u$, $\vec v$, $\vec w$ : $\vec u + \vec v = \vec v + \vec u$ ; $(\vec u + \vec v) + \vec w = \vec u + (\vec v + \vec w)$ ; $\vec u + \vec 0 = \vec u$ ; $\vec u + (-\vec u) = \vec 0$.

**Différence.** Soustraire un vecteur, c’est ajouter son opposé : $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{CA} = \overrightarrow{CB}$.

> En général, $\|\vec u + \vec v\| \neq \|\vec u\| + \|\vec v\|$. On a seulement l’inégalité triangulaire $\|\vec u + \vec v\| \leq \|\vec u\| + \|\vec v\|$.

## 3. Produit d’un vecteur par un réel
Soit $\vec u$ un vecteur non nul et $k$ un réel non nul. Le vecteur $k\vec u$ a :
- la **même direction** que $\vec u$ ;
- le **même sens** que $\vec u$ si $k > 0$, le **sens contraire** si $k < 0$ ;
- pour **norme** $|k| \times \|\vec u\|$.

Si $k = 0$ ou $\vec u = \vec 0$, alors $k\vec u = \vec 0$. Réciproquement, $k\vec u = \vec 0$ entraîne $k = 0$ ou $\vec u = \vec 0$.

**Règles de calcul.** Pour tous réels $k$, $k'$ et tous vecteurs $\vec u$, $\vec v$ :

$$k(\vec u + \vec v) = k\vec u + k\vec v \qquad (k + k')\vec u = k\vec u + k'\vec u \qquad k(k'\vec u) = (kk')\vec u$$

On calcule donc avec les vecteurs comme avec des expressions littérales. Par exemple, $2(\overrightarrow{AB} - 3\overrightarrow{AC}) + 5\overrightarrow{AC} = 2\overrightarrow{AB} - \overrightarrow{AC}$.

**Théorème des milieux (version vectorielle).** Si $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$, alors $\overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AJ} = -\frac12\overrightarrow{AB} + \frac12\overrightarrow{AC} = \frac12\overrightarrow{BC}$.

## 4. Colinéarité : alignement et parallélisme
**Définition.** Deux vecteurs $\vec u$ et $\vec v$ sont **colinéaires** s’il existe un réel $k$ tel que $\vec v = k\vec u$ ou $\vec u = k\vec v$. Deux vecteurs non nuls sont colinéaires quand ils ont la même direction. Le vecteur nul est colinéaire à tout vecteur.

**Conséquences.**
- $A$, $B$ et $C$ sont **alignés** si, et seulement si, $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- Les droites $(AB)$ et $(CD)$ sont **parallèles** si, et seulement si, $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.

**Distances.** Si $\overrightarrow{AC} = k\,\overrightarrow{AB}$, alors $AC = |k| \times AB$. Une relation vectorielle donne donc à la fois un alignement et un rapport de longueurs. La réciproque est fausse : $AC = 2AB$ ne dit rien de l’alignement.

**Décomposition.** Si $\vec u$ et $\vec v$ ne sont **pas colinéaires**, tout vecteur $\vec w$ du plan s’écrit d’une **seule** façon $\vec w = x\vec u + y\vec v$, où $x$ et $y$ sont des réels. On dit que $\vec w$ est une **combinaison linéaire** de $\vec u$ et $\vec v$.

[[decomposition]]

## 5. Barycentre de deux points pondérés
**Une situation concrète.** Deux sacs de mil de masses 30 kg et 10 kg sont accrochés aux extrémités $A$ et $B$ d’une perche. Où tenir la perche pour qu’elle reste horizontale ? Le point d’équilibre $G$ est plus près du sac le plus lourd : il vérifie $30\,\overrightarrow{GA} + 10\,\overrightarrow{GB} = \vec 0$.

**Définition.** Un **point pondéré** $(A\,;\,\alpha)$ est un point $A$ affecté d’un réel $\alpha$, son coefficient. Si $\alpha + \beta \neq 0$, il existe un **unique** point $G$ tel que

$$\alpha\,\overrightarrow{GA} + \beta\,\overrightarrow{GB} = \vec 0$$

$G$ est le **barycentre** des points pondérés $(A\,;\,\alpha)$ et $(B\,;\,\beta)$. On note $G = \text{bar}\{(A\,;\,\alpha),(B\,;\,\beta)\}$.

**Démonstration.** Avec la relation de Chasles, $\alpha\overrightarrow{GA} + \beta(\overrightarrow{GA} + \overrightarrow{AB}) = \vec 0$ équivaut à $(\alpha + \beta)\overrightarrow{AG} = \beta\overrightarrow{AB}$. Comme $\alpha + \beta \neq 0$ :

$$\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\,\overrightarrow{AB}$$

Cette égalité définit un point et un seul. Si $\alpha + \beta = 0$ et $A \neq B$, aucun point ne convient : il n’y a pas de barycentre.

**Position.** $G$ est sur la droite $(AB)$. Si $\alpha$ et $\beta$ ont le **même signe**, $G$ est sur le **segment** $[AB]$, plus près du point qui a le plus grand coefficient. S’ils sont de **signes contraires**, $G$ est à l’**extérieur** du segment, du côté du point dont le coefficient a la plus grande valeur absolue.

[[bary2]]

**Isobarycentre.** Si $\alpha = \beta \neq 0$, $G$ est le **milieu** de $[AB]$.

**Homogénéité.** On ne change pas le barycentre en multipliant tous les coefficients par un même réel **non nul** : $\text{bar}\{(A\,;\,30),(B\,;\,10)\} = \text{bar}\{(A\,;\,3),(B\,;\,1)\}$.

## 6. Barycentre de trois points pondérés
**Définition.** Si $\alpha + \beta + \gamma \neq 0$, il existe un unique point $G$ tel que $\alpha\overrightarrow{GA} + \beta\overrightarrow{GB} + \gamma\overrightarrow{GC} = \vec 0$. On obtient, en intercalant $A$ :

$$\overrightarrow{AG} = \frac{\beta}{\alpha + \beta + \gamma}\,\overrightarrow{AB} + \frac{\gamma}{\alpha + \beta + \gamma}\,\overrightarrow{AC}$$

**Associativité (barycentres partiels).** On ne change pas le barycentre de trois points en remplaçant deux d’entre eux par **leur** barycentre, affecté de la **somme** de leurs coefficients, à condition que cette somme ne soit pas nulle :

$$\text{si } H = \text{bar}\{(A\,;\,\alpha),(B\,;\,\beta)\}, \text{ alors } G = \text{bar}\{(H\,;\,\alpha + \beta),(C\,;\,\gamma)\}$$

C’est la méthode la plus rapide pour **construire** $G$ : on place $H$ sur $(AB)$, puis $G$ sur $(HC)$.

**Centre de gravité.** L’isobarycentre des trois sommets d’un triangle $ABC$ est le point $G$ tel que $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec 0$. Si $A'$ est le milieu de $[BC]$, le barycentre partiel donne $G = \text{bar}\{(A\,;\,1),(A'\,;\,2)\}$, donc $\overrightarrow{AG} = \frac23\overrightarrow{AA'}$ : les trois **médianes** sont concourantes en $G$.

[[bary3]]

## 7. Réduire une somme de vecteurs
**Propriété fondamentale.** Si $G = \text{bar}\{(A\,;\,\alpha),(B\,;\,\beta)\}$, alors pour **tout** point $M$ du plan :

$$\alpha\overrightarrow{MA} + \beta\overrightarrow{MB} = (\alpha + \beta)\overrightarrow{MG}$$

De même, avec trois points et $\alpha + \beta + \gamma \neq 0$ : $\alpha\overrightarrow{MA} + \beta\overrightarrow{MB} + \gamma\overrightarrow{MC} = (\alpha + \beta + \gamma)\overrightarrow{MG}$.

**Cas où la somme des coefficients est nulle.** La somme est alors un vecteur **constant**, qui ne dépend pas de $M$. Par exemple, $\overrightarrow{MA} + \overrightarrow{MB} - 2\overrightarrow{MC} = \overrightarrow{CA} + \overrightarrow{CB}$.

**Ensembles de points.** On réduit chaque somme, puis on lit une distance :
- $MG = r$ avec $r > 0$ : **cercle** de centre $G$ et de rayon $r$ ;
- $MG = MH$ avec $G \neq H$ : **médiatrice** du segment $[GH]$ ;
- $\overrightarrow{MG}$ colinéaire à $\vec u$ non nul : **droite** passant par $G$ et de direction $\vec u$.

## 8. Méthodes et erreurs fréquentes
**Démontrer un alignement.** Choisir deux vecteurs de référence non colinéaires (souvent $\overrightarrow{AB}$ et $\overrightarrow{AC}$), exprimer deux vecteurs portés par les trois points, puis trouver le réel $k$ qui les relie.

**Démontrer que des droites sont concourantes.** Introduire le barycentre $G$ des trois sommets et utiliser l’associativité de trois façons : $G$ est sur chacune des droites.

**Trouver les coefficients.** Pour écrire $M$ comme barycentre de $A$ et $B$ à partir de $\overrightarrow{AM} = k\overrightarrow{AB}$, écrire $\overrightarrow{AM} = k(\overrightarrow{AM} + \overrightarrow{MB})$ : on trouve $M = \text{bar}\{(A\,;\,1 - k),(B\,;\,k)\}$.

**Erreurs fréquentes.**
- Oublier de vérifier que la somme des coefficients n’est **pas nulle** avant de parler du barycentre.
- Écrire $\overrightarrow{AB} = \overrightarrow{CD}$ donc $ABCD$ parallélogramme : c’est $ABDC$.
- Confondre $AB$ (un nombre) et $\overrightarrow{AB}$ (un vecteur) : l’égalité $AB = CD$ ne donne pas l’égalité des vecteurs.
- Inverser les coefficients : dans $\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\overrightarrow{AB}$, c’est le coefficient de $B$ qui est au numérateur.`,
  figures: {
    egalite: { titre: T`$\overrightarrow{AB} = \overrightarrow{CD}$ : $ABDC$ est un parallélogramme.`, vue: [-0.6, 7, -0.6, 3.4], objets: [['poly', [[0, 0], [4, 0.8], [6, 3], [2, 2.2]], { f: 'b', c: 'g', t: 1 }], ['vec', 0, 0, 4, 0.8, '>AB', { dy: 22 }], ['vec', 2, 2.2, 6, 3, '>CD', { c: 'r' }], ['pt', 0, 0, 'A', 'so'], ['pt', 4, 0.8, 'B', 'se'], ['pt', 2, 2.2, 'C', 'no'], ['pt', 6, 3, 'D', 'e']] },
    chasles: { titre: 'À gauche, la relation de Chasles ; à droite, la règle du parallélogramme.', vue: [-0.5, 12, -0.7, 3.6], objets: [['vec', 0, 0, 3, 0.8, '>AB', { dy: 22 }], ['vec', 3, 0.8, 4, 3, '>BC', { c: 'v', dx: 22, dy: 4 }], ['vec', 0, 0, 4, 3, '>AC', { c: 'r', dx: -16 }], ['pt', 0, 0, 'A', 'so'], ['pt', 3, 0.8, 'B', 'se'], ['pt', 4, 3, 'C', 'n'], ['poly', [[6.3, 0], [9.6, 0.4], [11, 3], [7.7, 2.6]], { f: 'j', c: 'g', t: 1 }], ['vec', 6.3, 0, 9.6, 0.4, '>AB', { dy: 22 }], ['vec', 6.3, 0, 7.7, 2.6, '>AD', { c: 'v', dx: -22 }], ['vec', 6.3, 0, 11, 3, '>AC', { c: 'r', dx: 6, dy: 22, k: 0.6 }], ['pt', 6.3, 0, 'A', 'so'], ['pt', 9.6, 0.4, 'B', 'se'], ['pt', 11, 3, 'C', 'n'], ['pt', 7.7, 2.6, 'D', 'n']] },
    decomposition: { titre: T`$\overrightarrow{AM} = 2\,\overrightarrow{AB} + \frac32\,\overrightarrow{AC}$ : on trace le parallélogramme de diagonale $[AM]$.`, vue: [-0.5, 7.6, -0.7, 3.9], objets: [['poly', [[0, 0], [5, 0], [6.8, 3.3], [1.8, 3.3]], { f: 'g', c: 'g', t: 1, o: 0.5 }], ['vec', 0, 0, 5, 0, '', { c: 'g', e: 1.6 }], ['vec', 0, 0, 2.5, 0, '>AB', { dy: 22 }], ['vec', 0, 0, 1.2, 2.2, '>AC', { c: 'v', dx: -20 }], ['vec', 0, 0, 6.8, 3.3, '>AM', { c: 'r', dy: -12 }], ['pt', 0, 0, 'A', 'so'], ['pt', 2.5, 0, 'B', 'n'], ['pt', 1.2, 2.2, 'C', 'e'], ['pt', 6.8, 3.3, 'M', 'n']] },
    bary2: { titre: T`$G = \text{bar}\{(A\,;\,3),(B\,;\,1)\}$ est au quart de $[AB]$ à partir de $A$ ; $H = \text{bar}\{(A\,;\,-1),(B\,;\,3)\}$ est à l’extérieur.`, vue: [-0.8, 7, -0.8, 0.9], objets: [['dr', 0, 0, 4, 0, { c: 'g' }], ['seg', 0, 0, 4, 0, { e: 3 }], ['pt', 0, 0, 'A (3)', 'n'], ['pt', 4, 0, 'B (1)', 'n'], ['pt', 1, 0, 'G', 's', { c: 'r' }], ['pt', 6, 0, 'H', 's', { c: 'v' }], ['pt', 2, 0, '', 's', { c: 'g' }], ['pt', 3, 0, '', 's', { c: 'g' }]] },
    bary3: { titre: 'Les trois médianes se coupent au centre de gravité $G$, aux deux tiers de chacune à partir du sommet.', vue: [-0.7, 7.7, -0.8, 5], objets: [['poly', [[0, 0], [7, 0.6], [2.4, 4.4]], { f: 'b' }], ['seg', 0, 0, 4.7, 2.5, { c: 'o' }], ['seg', 7, 0.6, 1.2, 2.2, { c: 'o' }], ['seg', 2.4, 4.4, 3.5, 0.3, { c: 'o' }], ['pt', 0, 0, 'A', 'so'], ['pt', 7, 0.6, 'B', 'se'], ['pt', 2.4, 4.4, 'C', 'n'], ['pt', 4.7, 2.5, 'A′', 'ne', { c: 'o' }], ['pt', 1.2, 2.2, 'B′', 'no', { c: 'o' }], ['pt', 3.5, 0.3, 'C′', 's', { c: 'o' }], ['pt', 9.4 / 3, 5 / 3, 'G', 'ne', { c: 'r' }]] },
  },
  essentiel: [
    ['f', 'Relation de Chasles', T`$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ ; $\overrightarrow{AB} - \overrightarrow{AC} = \overrightarrow{CB}$.`],
    ['p', 'Colinéarité', T`$A$, $B$, $C$ alignés $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires. $(AB) \parallel (CD)$ $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires.`],
    ['d', 'Barycentre de deux points', T`Si $\alpha + \beta \neq 0$, $G$ est l’unique point tel que $\alpha\overrightarrow{GA} + \beta\overrightarrow{GB} = \vec 0$, et $\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\overrightarrow{AB}$.`],
    ['p', 'Homogénéité et associativité', T`On peut multiplier tous les coefficients par un même réel non nul, et remplacer deux points par leur barycentre affecté de la somme (non nulle) de leurs coefficients.`],
    ['f', 'Réduction', T`Pour tout point $M$ : $\alpha\overrightarrow{MA} + \beta\overrightarrow{MB} + \gamma\overrightarrow{MC} = (\alpha + \beta + \gamma)\overrightarrow{MG}$. Si la somme des coefficients est nulle, le vecteur est constant.`],
    ['p', 'Centre de gravité', T`$\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec 0$ et $\overrightarrow{AG} = \frac23\overrightarrow{AA'}$, avec $A'$ milieu de $[BC]$.`],
  ],
  exemples: [
    X('Démontrer un alignement', T`$ABC$ est un triangle. Les points $D$ et $E$ sont définis par $\overrightarrow{AD} = \frac13\overrightarrow{AB}$ et $\overrightarrow{AE} = -\overrightarrow{AC}$, et $F$ est tel que $\overrightarrow{BF} = \frac12\overrightarrow{BC}$. Démontrer que $D$, $E$ et $F$ sont alignés.`,
      T`On choisit $\overrightarrow{AB}$ et $\overrightarrow{AC}$ comme vecteurs de référence. $\overrightarrow{ED} = \overrightarrow{EA} + \overrightarrow{AD} = \overrightarrow{AC} + \frac13\overrightarrow{AB}$. ¶ $\overrightarrow{AF} = \overrightarrow{AB} + \frac12\overrightarrow{BC} = \overrightarrow{AB} + \frac12(\overrightarrow{AC} - \overrightarrow{AB}) = \frac12\overrightarrow{AB} + \frac12\overrightarrow{AC}$. ¶ $\overrightarrow{EF} = \overrightarrow{EA} + \overrightarrow{AF} = \overrightarrow{AC} + \frac12\overrightarrow{AB} + \frac12\overrightarrow{AC} = \frac12\overrightarrow{AB} + \frac32\overrightarrow{AC}$. ¶ On factorise : $\overrightarrow{EF} = \frac32\left(\frac13\overrightarrow{AB} + \overrightarrow{AC}\right) = \frac32\overrightarrow{ED}$.`,
      T`$\overrightarrow{EF} = \frac32\overrightarrow{ED}$ : les vecteurs sont colinéaires et ont le point $E$ en commun, donc $D$, $E$ et $F$ sont alignés.`,
      { fig: { titre: 'La droite $(EF)$ passe par $D$.', vue: [-3, 6.6, -3.8, 4], objets: [['dr', -2, -3.2, 4, 1.6, { c: 'r' }], ['poly', [[0, 0], [6, 0], [2, 3.2]], { f: 'b', o: 0.6 }], ['seg', 0, 0, -2, -3.2, { c: 'g', t: 1 }], ['pt', 0, 0, 'A', 'no'], ['pt', 6, 0, 'B', 's'], ['pt', 2, 3.2, 'C', 'n'], ['pt', 2, 0, 'D', 'se', { c: 'r' }], ['pt', -2, -3.2, 'E', 'e', { c: 'r' }], ['pt', 4, 1.6, 'F', 'ne', { c: 'r' }]] } }),
    X('Construire un barycentre de trois points', T`$ABC$ est un triangle. Construire $G = \text{bar}\{(A\,;\,1),(B\,;\,2),(C\,;\,3)\}$.`,
      T`La somme des coefficients vaut $1 + 2 + 3 = 6$ : elle n’est pas nulle, donc $G$ existe. ¶ On regroupe $A$ et $B$ : $H = \text{bar}\{(A\,;\,1),(B\,;\,2)\}$ vérifie $\overrightarrow{AH} = \frac23\overrightarrow{AB}$. On place $H$ aux deux tiers de $[AB]$. ¶ Par associativité, $G = \text{bar}\{(H\,;\,3),(C\,;\,3)\}$ : les coefficients sont égaux.`,
      T`$G$ est le milieu de $[HC]$, avec $\overrightarrow{AH} = \frac23\overrightarrow{AB}$.`),
    X('Trouver un ensemble de points', T`$A$ et $B$ sont deux points tels que $AB = 6$ cm. Déterminer l’ensemble $(\mathcal E)$ des points $M$ tels que $\|\overrightarrow{MA} + 2\overrightarrow{MB}\| = 9$ cm.`,
      T`La somme des coefficients est $3 \neq 0$. On pose $G = \text{bar}\{(A\,;\,1),(B\,;\,2)\}$, donc $\overrightarrow{AG} = \frac23\overrightarrow{AB}$ et $AG = 4$ cm. ¶ Pour tout point $M$, $\overrightarrow{MA} + 2\overrightarrow{MB} = 3\overrightarrow{MG}$. ¶ La condition devient $3MG = 9$, c’est-à-dire $MG = 3$.`,
      T`$(\mathcal E)$ est le cercle de centre $G$ et de rayon 3 cm.`),
  ],
  exercices: [
    C(1, T`Pour tous points $A$, $B$, $C$, $D$, le vecteur $\overrightarrow{AB} + \overrightarrow{CD} + \overrightarrow{BC}$ est égal à :`, T`$\overrightarrow{AD}$ ¶ $\overrightarrow{DA}$ ¶ $\overrightarrow{AC}$ ¶ $\vec 0$`, 0, T`On range les vecteurs pour appliquer la relation de Chasles : $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD}$. ¶ On obtient $\overrightarrow{AC} + \overrightarrow{CD} = \overrightarrow{AD}$.`),
    C(1, T`$\overrightarrow{MN} = \overrightarrow{PQ}$. Quel quadrilatère est un parallélogramme ?`, T`$MNPQ$ ¶ $MNQP$ ¶ $MPNQ$ ¶ $MQNP$`, 1, T`L’égalité $\overrightarrow{MN} = \overrightarrow{PQ}$ donne le parallélogramme $MNQP$ : on parcourt $[MN]$, puis $[QP]$ en sens inverse.`),
    N(1, T`$G = \text{bar}\{(A\,;\,2),(B\,;\,3)\}$. Trouver le réel $k$ tel que $\overrightarrow{AG} = k\overrightarrow{AB}$.`, 0.6, T`$\overrightarrow{AG} = \frac{\beta}{\alpha + \beta}\overrightarrow{AB}$ avec $\alpha = 2$ et $\beta = 3$. ¶ $k = \frac{3}{5} = 0{,}6$.`, { calc: () => 3 / (2 + 3) }),
    N(1, T`$A$ et $B$ sont tels que $AB = 12$ cm. $G$ est le barycentre de $(A\,;\,1)$ et $(B\,;\,-3)$. Calculer la distance $AG$.`, 18, T`La somme des coefficients vaut $-2 \neq 0$, donc $G$ existe. ¶ $\overrightarrow{AG} = \frac{-3}{-2}\overrightarrow{AB} = \frac32\overrightarrow{AB}$. ¶ $AG = \frac32 \times 12 = 18$ cm : $G$ est à l’extérieur du segment, au-delà de $B$.`, { unite: 'cm', calc: () => Math.abs(-3 / (1 - 3)) * 12 }),
    C(2, T`$ABCD$ est un parallélogramme de centre $O$. Pour tout point $M$, le vecteur $\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC} + \overrightarrow{MD}$ est égal à :`, T`$2\overrightarrow{MO}$ ¶ $4\overrightarrow{MO}$ ¶ $\vec 0$ ¶ $4\overrightarrow{OM}$`, 1, T`$O$ est le milieu de $[AC]$ : $\overrightarrow{MA} + \overrightarrow{MC} = 2\overrightarrow{MO}$. ¶ $O$ est aussi le milieu de $[BD]$ : $\overrightarrow{MB} + \overrightarrow{MD} = 2\overrightarrow{MO}$. ¶ La somme vaut $4\overrightarrow{MO}$.`),
    N(2, T`Le point $M$ vérifie $\overrightarrow{MA} = 4\overrightarrow{MB}$. On écrit $\overrightarrow{AM} = k\overrightarrow{AB}$. Calculer $k$ (arrondi au centième).`, 1.33, T`$\overrightarrow{MA} = 4(\overrightarrow{MA} + \overrightarrow{AB})$ donne $-3\overrightarrow{MA} = 4\overrightarrow{AB}$. ¶ Donc $3\overrightarrow{AM} = 4\overrightarrow{AB}$, soit $k = \frac43 \approx 1{,}33$.`, { tol: 0.01, calc: () => 4 / 3 }),
    L(2, T`$ABC$ est un triangle. $I$ est le milieu de $[AB]$, $J$ est le point tel que $\overrightarrow{AJ} = \frac23\overrightarrow{AC}$ et $K$ est le symétrique de $B$ par rapport à $C$.

1. Exprimer $\overrightarrow{IJ}$ et $\overrightarrow{IK}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. En déduire que $I$, $J$ et $K$ sont alignés.`,
      T`$\overrightarrow{IJ} = \overrightarrow{IA} + \overrightarrow{AJ} = -\frac12\overrightarrow{AB} + \frac23\overrightarrow{AC}$. ¶ $C$ est le milieu de $[BK]$ : $\overrightarrow{BK} = 2\overrightarrow{BC} = 2\overrightarrow{AC} - 2\overrightarrow{AB}$. Donc $\overrightarrow{AK} = \overrightarrow{AB} + \overrightarrow{BK} = -\overrightarrow{AB} + 2\overrightarrow{AC}$. ¶ $\overrightarrow{IK} = \overrightarrow{IA} + \overrightarrow{AK} = -\frac32\overrightarrow{AB} + 2\overrightarrow{AC}$. ¶ $3\overrightarrow{IJ} = -\frac32\overrightarrow{AB} + 2\overrightarrow{AC} = \overrightarrow{IK}$ : les vecteurs sont colinéaires, donc **$I$, $J$ et $K$ sont alignés** et $IK = 3IJ$.`),
    N(2, T`Une perche $[AB]$ de 1,60 m porte une charge de 25 kg en $A$ et une charge de 15 kg en $B$. À quelle distance de $A$ faut-il la tenir pour l’équilibrer ?`, 0.6, T`Le point d’équilibre est $G = \text{bar}\{(A\,;\,25),(B\,;\,15)\}$. ¶ $\overrightarrow{AG} = \frac{15}{40}\overrightarrow{AB}$. ¶ $AG = \frac{15}{40} \times 1{,}60 = 0{,}60$ m : plus près de la charge la plus lourde.`, { unite: 'm', calc: () => (15 / 40) * 1.6 }),
    L(2, T`$ABC$ est un triangle. Déterminer deux réels $\alpha$ et $\beta$ tels que $C'$, défini par $\overrightarrow{BC'} = -2\overrightarrow{BA}$, soit le barycentre de $(A\,;\,\alpha)$ et $(B\,;\,\beta)$.`,
      T`On fait apparaître $C'$ partout : $\overrightarrow{BC'} = -2(\overrightarrow{BC'} + \overrightarrow{C'A})$. ¶ Donc $3\overrightarrow{BC'} + 2\overrightarrow{C'A} = \vec 0$, soit $2\overrightarrow{C'A} - 3\overrightarrow{C'B} = \vec 0$. ¶ La somme $2 - 3 = -1$ n’est pas nulle : $C' = \text{bar}\{(A\,;\,2),(B\,;\,-3)\}$, donc **$\alpha = 2$ et $\beta = -3$** conviennent (ou tout couple proportionnel).`),
    L(3, T`$ABC$ est un triangle. On considère $G = \text{bar}\{(A\,;\,2),(B\,;\,1),(C\,;\,1)\}$, $I$ le milieu de $[BC]$, $J$ et $K$ les points tels que $\overrightarrow{AJ} = \frac13\overrightarrow{AB}$ et $\overrightarrow{AK} = \frac13\overrightarrow{AC}$.

1. Montrer que $G$ est le milieu de $[AI]$.
2. Montrer que $J$ est le barycentre de $A$ et $B$ avec des coefficients à préciser. En déduire que $G \in (CJ)$.
3. Conclure que les droites $(AI)$, $(BK)$ et $(CJ)$ sont concourantes.`,
      T`$I = \text{bar}\{(B\,;\,1),(C\,;\,1)\}$, donc par associativité $G = \text{bar}\{(A\,;\,2),(I\,;\,2)\}$ : **$G$ est le milieu de $[AI]$**. ¶ $\text{bar}\{(A\,;\,2),(B\,;\,1)\}$ vérifie $\overrightarrow{AX} = \frac13\overrightarrow{AB}$ : c’est $J$. ¶ Donc $G = \text{bar}\{(J\,;\,3),(C\,;\,1)\}$ et $G$ appartient à $(CJ)$. ¶ De même, $K = \text{bar}\{(A\,;\,2),(C\,;\,1)\}$ et $G = \text{bar}\{(K\,;\,3),(B\,;\,1)\}$, donc $G \in (BK)$. ¶ $G$ appartient aux trois droites : elles sont **concourantes en $G$**.`),
    L(3, T`$ABC$ est un triangle équilatéral de côté 6 cm. Déterminer et construire l’ensemble des points $M$ du plan tels que :

1. $\|\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC}\| = 6$ ;
2. $\|\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC}\| = \frac32\|\overrightarrow{MB} + \overrightarrow{MC}\|$ ;
3. $\|2\overrightarrow{MA} - \overrightarrow{MB} - \overrightarrow{MC}\| = \|\overrightarrow{MB} + \overrightarrow{MC}\|$.`,
      T`Soit $G$ le centre de gravité : $\overrightarrow{MA} + \overrightarrow{MB} + \overrightarrow{MC} = 3\overrightarrow{MG}$. La condition 1 donne $3MG = 6$ : **cercle de centre $G$ et de rayon 2 cm**. ¶ Soit $I$ le milieu de $[BC]$ : $\overrightarrow{MB} + \overrightarrow{MC} = 2\overrightarrow{MI}$. La condition 2 devient $3MG = 3MI$, soit $MG = MI$ : **médiatrice de $[GI]$**. ¶ La somme des coefficients de $2\overrightarrow{MA} - \overrightarrow{MB} - \overrightarrow{MC}$ est nulle : c’est le vecteur constant $\overrightarrow{BA} + \overrightarrow{CA} = 2\overrightarrow{IA}$, de norme $2IA = 2 \times 3\sqrt3 = 6\sqrt3$. ¶ La condition 3 devient $2MI = 6\sqrt3$, soit $MI = 3\sqrt3 = IA$ : **cercle de centre $I$ passant par $A$**.`,
      { indice: T`Réduis d’abord chaque somme. Dans la question 3, regarde bien la somme des coefficients.` }),
    L(3, T`**Problème.** Trois villages $A$, $B$ et $C$ forment un triangle. Ils comptent respectivement 400, 200 et 600 habitants. On veut construire un puits au point $G$, barycentre des trois villages affectés de leur nombre d’habitants.

1. Simplifier les coefficients et justifier l’existence de $G$.
2. Exprimer $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
3. $I$ est le point de $[AB]$ tel que $\overrightarrow{AI} = \frac13\overrightarrow{AB}$. Montrer que $G$ est le milieu de $[IC]$.
4. $AB = 9$ km, $AC = 8$ km et l’angle $\widehat{BAC}$ est droit. Calculer $AG$ au dixième de kilomètre.`,
      T`On divise par 200 : $G = \text{bar}\{(A\,;\,2),(B\,;\,1),(C\,;\,3)\}$. La somme $2 + 1 + 3 = 6$ n’est pas nulle : $G$ existe. ¶ $\overrightarrow{AG} = \frac16\overrightarrow{AB} + \frac36\overrightarrow{AC} = \frac16\overrightarrow{AB} + \frac12\overrightarrow{AC}$. ¶ $I = \text{bar}\{(A\,;\,2),(B\,;\,1)\}$, donc $G = \text{bar}\{(I\,;\,3),(C\,;\,3)\}$ : **$G$ est le milieu de $[IC]$**. ¶ $AI = 3$ km et $AC = 8$ km avec un angle droit en $A$ : $IC = \sqrt{9 + 64} = \sqrt{73}$ km. ¶ Le triangle $AIC$ est rectangle en $A$ et $G$ est le milieu de l’hypoténuse : $AG = \frac{IC}{2} = \frac{\sqrt{73}}{2} \approx$ **4,3 km**.`),
  ],
  questions: [
    V('Pourquoi l’égalité $AB = CD$ ne suffit-elle pas pour écrire $\\overrightarrow{AB} = \\overrightarrow{CD}$ ?', T`$AB = CD$ compare seulement deux longueurs. Pour des vecteurs égaux, il faut aussi la même direction et le même sens. Dans un cercle, tous les rayons ont la même longueur, mais les vecteurs associés sont différents.`),
    V('Que se passe-t-il si l’on cherche le barycentre de $(A\\,;\\,2)$ et $(B\\,;\\,-2)$ ?', T`La somme des coefficients est nulle. La condition devient $2\overrightarrow{GA} - 2\overrightarrow{GB} = 2\overrightarrow{BA} = \vec 0$ : impossible si $A \neq B$. Il n’y a pas de barycentre.`),
    V('Pourquoi peut-on remplacer les coefficients 400, 200, 600 par 2, 1, 3 ?', T`On divise la relation $400\overrightarrow{GA} + 200\overrightarrow{GB} + 600\overrightarrow{GC} = \vec 0$ par 200, un réel non nul : elle est équivalente à $2\overrightarrow{GA} + \overrightarrow{GB} + 3\overrightarrow{GC} = \vec 0$. C’est l’homogénéité.`),
    V('Comment savoir, sans calcul, de quel côté se trouve le barycentre de deux points ?', T`Il est « attiré » par le coefficient de plus grande valeur absolue. Si les coefficients ont le même signe, il est entre les deux points ; sinon, il est à l’extérieur du segment.`),
  ],
  quiz: [
    Q(T`$\overrightarrow{AB} - \overrightarrow{CB}$ est égal à :`, T`$\overrightarrow{AC}$ ¶ $\overrightarrow{CA}$ ¶ $2\overrightarrow{AB}$ ¶ $\vec 0$`, 0, T`$\overrightarrow{AB} - \overrightarrow{CB} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.`),
    Q(T`$\overrightarrow{AC} = -3\overrightarrow{AB}$. Alors :`, T`$C$ est entre $A$ et $B$ ¶ $A$ est entre $B$ et $C$ ¶ $B$ est entre $A$ et $C$ ¶ les points ne sont pas alignés`, 1, T`Le coefficient est négatif : $\overrightarrow{AC}$ et $\overrightarrow{AB}$ sont de sens contraires, donc $A$ est entre $B$ et $C$.`),
    Q(T`$G = \text{bar}\{(A\,;\,1),(B\,;\,4)\}$. Alors :`, T`$\overrightarrow{AG} = \frac14\overrightarrow{AB}$ ¶ $\overrightarrow{AG} = \frac15\overrightarrow{AB}$ ¶ $\overrightarrow{AG} = \frac45\overrightarrow{AB}$ ¶ $\overrightarrow{AG} = 4\overrightarrow{AB}$`, 2, T`$\overrightarrow{AG} = \frac{4}{1 + 4}\overrightarrow{AB}$ : $G$ est près de $B$, qui a le plus grand coefficient.`),
    Q(T`Le vecteur $3\overrightarrow{MA} - \overrightarrow{MB} - 2\overrightarrow{MC}$ :`, T`dépend de $M$ ¶ est toujours nul ¶ est constant ¶ vaut $3\overrightarrow{MG}$`, 2, T`La somme des coefficients est $3 - 1 - 2 = 0$ : le vecteur ne dépend pas de $M$. Il vaut $\overrightarrow{BA} + 2\overrightarrow{CA}$.`),
    Q(T`L’ensemble des points $M$ tels que $\|\overrightarrow{MA} + \overrightarrow{MB}\| = AB$ est :`, T`la médiatrice de $[AB]$ ¶ le cercle de diamètre $[AB]$ ¶ le cercle de centre $A$ et de rayon $AB$ ¶ la droite $(AB)$`, 1, T`Avec $I$ milieu de $[AB]$ : $2MI = AB$, donc $MI = \frac{AB}{2}$. C’est le cercle de diamètre $[AB]$.`),
    Q(T`Le centre de gravité $G$ de $ABC$ et le milieu $A'$ de $[BC]$ vérifient :`, T`$\overrightarrow{GA} = -2\overrightarrow{GA'}$ ¶ $\overrightarrow{GA} = 2\overrightarrow{GA'}$ ¶ $\overrightarrow{AG} = \frac12\overrightarrow{AA'}$ ¶ $\overrightarrow{AG} = \frac13\overrightarrow{AA'}$`, 0, T`$G = \text{bar}\{(A\,;\,1),(A'\,;\,2)\}$ donne $\overrightarrow{GA} + 2\overrightarrow{GA'} = \vec 0$.`),
  ],
});
