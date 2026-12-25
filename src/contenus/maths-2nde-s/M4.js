// Mathématiques Seconde S, M4 : produit scalaire. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

export default chapitre('maths-2nde-s:M4', {
  source: source('chapitre M4'),
  objectifs: T`
Calculer un produit scalaire avec une projection orthogonale, un cosinus ou des coordonnées.
Développer des expressions comme $(\vec u + \vec v)^2$ et calculer une longueur.
Démontrer que deux droites sont perpendiculaires.
Déterminer l’équation d’une droite de vecteur normal donné et l’équation d’un cercle.
Calculer la distance d’un point à une droite et la mesure d’un angle.
Établir et utiliser les relations métriques dans le triangle rectangle.`,
  prerequis: T`
Vecteurs et relation de Chasles (chapitre M1).
Coordonnées et équations de droites (chapitre M2).
Cosinus d’un angle et valeurs remarquables (chapitre M3).
Projection orthogonale et théorème de Pythagore (collège).`,
  cours: T`
## 1. Définition du produit scalaire
**Une idée venue de la physique.** Quand on tire une charrette avec une corde inclinée, seule la partie de la force qui est dans la direction du déplacement fait avancer la charrette. Le produit scalaire traduit cette idée : on **projette** un vecteur sur l’autre avant de multiplier.

**Définition.** Soit $\overrightarrow{AB}$ et $\overrightarrow{AC}$ deux vecteurs non nuls, et $H$ le projeté orthogonal de $C$ sur $(AB)$. Le **produit scalaire** de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ est le nombre réel

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \overline{AB} \times \overline{AH}$$

- Si l’angle $\widehat{BAC}$ est aigu, $H$ est du côté de $B$ : le produit est positif et vaut $AB \times AH$.
- Si l’angle est obtus, $H$ est de l’autre côté : le produit est négatif et vaut $-AB \times AH$.
- Si l’un des vecteurs est nul, le produit scalaire vaut 0.

[[projection]]

Le résultat est un **nombre**, pas un vecteur.

**Avec le cosinus.** Comme $AH = AC\cos\widehat{BAC}$ pour un angle aigu (et le signe s’adapte pour un angle obtus) :

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AC \times \cos\widehat{BAC}$$

**Exemple.** $AB = 5$, $AC = 4$, $\widehat{BAC} = 60^\circ$ : $\overrightarrow{AB}\cdot\overrightarrow{AC} = 5 \times 4 \times \frac12 = 10$.

**Cas de deux vecteurs colinéaires.** S’ils ont le même sens, le produit vaut $AB \times AC$ ; s’ils sont de sens contraires, il vaut $-AB \times AC$.

## 2. Règles de calcul
Pour tous vecteurs $\vec u$, $\vec v$, $\vec w$ et tout réel $k$ :

$$\vec u\cdot\vec v = \vec v\cdot\vec u \qquad \vec u\cdot(\vec v + \vec w) = \vec u\cdot\vec v + \vec u\cdot\vec w \qquad (k\vec u)\cdot\vec v = k(\vec u\cdot\vec v)$$

**Carré scalaire.** $\vec u^{\,2} = \vec u\cdot\vec u = \|\vec u\|^2$. En particulier, $\overrightarrow{AB}^{\,2} = AB^2$.

**Identités remarquables.**

$$(\vec u + \vec v)^2 = \vec u^{\,2} + 2\,\vec u\cdot\vec v + \vec v^{\,2} \qquad (\vec u - \vec v)^2 = \vec u^{\,2} - 2\,\vec u\cdot\vec v + \vec v^{\,2} \qquad (\vec u + \vec v)\cdot(\vec u - \vec v) = \vec u^{\,2} - \vec v^{\,2}$$

**Conséquence.** On peut calculer un produit scalaire connaissant trois longueurs : comme $\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}$, on a $BC^2 = AC^2 - 2\overrightarrow{AB}\cdot\overrightarrow{AC} + AB^2$, donc

$$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac12\left(AB^2 + AC^2 - BC^2\right)$$

## 3. Orthogonalité
**Définition.** Deux vecteurs sont **orthogonaux** si leur produit scalaire est nul. On note $\vec u \perp \vec v$.

- $(AB) \perp (CD)$ si, et seulement si, $\overrightarrow{AB}\cdot\overrightarrow{CD} = 0$.
- **Pythagore.** $ABC$ est rectangle en $A$ si, et seulement si, $\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$, c’est-à-dire $BC^2 = AB^2 + AC^2$. La formule du paragraphe précédent démontre à la fois le théorème et sa réciproque.
- **Cercle de diamètre $[AB]$.** C’est l’ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$.
- **Médiatrice de $[AB]$.** Si $I$ est le milieu de $[AB]$, c’est l’ensemble des points $M$ tels que $\overrightarrow{IM}\cdot\overrightarrow{AB} = 0$.

**Changer un vecteur par son projeté.** Dans un produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{CD}$, on peut remplacer $\overrightarrow{CD}$ par son projeté orthogonal sur $(AB)$. C’est souvent la méthode la plus courte dans un carré ou un rectangle.

## 4. Expressions analytiques
Dans un repère **orthonormé**, avec $\vec u\,(x\,;\,y)$ et $\vec v\,(x'\,;\,y')$ :

$$\vec u\cdot\vec v = xx' + yy' \qquad \|\vec u\| = \sqrt{x^2 + y^2} \qquad AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$

Donc $\vec u \perp \vec v$ équivaut à $xx' + yy' = 0$.

**Mesure d’un angle.** On compare les deux expressions du produit scalaire :

$$\cos\widehat{BAC} = \frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB \times AC}$$

**Exemple.** $A(1\,;\,1)$, $B(4\,;\,2)$, $C(2\,;\,4)$ : $\overrightarrow{AB}\,(3\,;\,1)$ et $\overrightarrow{AC}\,(1\,;\,3)$. $\overrightarrow{AB}\cdot\overrightarrow{AC} = 6$ et $AB = AC = \sqrt{10}$, donc $\cos\widehat{BAC} = \frac{6}{10} = 0{,}6$ et $\widehat{BAC} \approx 53{,}1^\circ$.

## 5. Droites et cercles
**Vecteur normal.** Un vecteur **normal** à une droite est un vecteur non nul orthogonal à un vecteur directeur. Dans un repère orthonormé, $\vec n\,(a\,;\,b)$ est normal à la droite d’équation $ax + by + c = 0$.

La droite passant par $A$ et de vecteur normal $\vec n$ est l’ensemble des points $M$ tels que $\overrightarrow{AM}\cdot\vec n = 0$.

**Droites perpendiculaires.** $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont perpendiculaires si, et seulement si, $aa' + bb' = 0$. Avec les coefficients directeurs : $mm' = -1$.

**Équation d’un cercle.** Le cercle de centre $\Omega(a\,;\,b)$ et de rayon $R$ a pour équation

$$(x - a)^2 + (y - b)^2 = R^2$$

Une équation $x^2 + y^2 + \dots = 0$ se transforme en écrivant des **débuts de carrés** : $x^2 - 6x = (x - 3)^2 - 9$. L’ensemble est un cercle, un point ou l’ensemble vide selon le signe du second membre obtenu.

**Distance d’un point à une droite.** Pour $(D) : ax + by + c = 0$ et $A(x_0\,;\,y_0)$ :

$$d(A,(D)) = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$$

La droite est **tangente** au cercle de centre $\Omega$ et de rayon $R$ si $d(\Omega,(D)) = R$.

[[tangente]]

## 6. Relations métriques dans le triangle rectangle
$ABC$ est un triangle rectangle en $A$ et $H$ est le pied de la hauteur issue de $A$.

- $AB^2 = BH \times BC$ et $AC^2 = CH \times CB$ ;
- $AH^2 = HB \times HC$ ;
- $AB \times AC = AH \times BC$ (deux expressions du double de l’aire).

**Démonstration de la première.** $\overrightarrow{BA}\cdot\overrightarrow{BC} = \overrightarrow{BH}\cdot\overrightarrow{BC} = BH \times BC$ car $H$ est le projeté de $A$ sur $(BC)$. Mais aussi $\overrightarrow{BA}\cdot\overrightarrow{BC} = \overrightarrow{BA}\cdot(\overrightarrow{BA} + \overrightarrow{AC}) = BA^2$.

[[hauteur]]

## 7. Choisir la bonne méthode
| On connaît | On utilise |
|---|---|
| un projeté orthogonal évident | $\overline{AB} \times \overline{AH}$ |
| deux longueurs et un angle | $AB \times AC \times \cos\widehat{BAC}$ |
| trois longueurs | $\frac12(AB^2 + AC^2 - BC^2)$ |
| des coordonnées | $xx' + yy'$ |

**Erreurs fréquentes.**
- Croire que $\vec u\cdot\vec v = 0$ entraîne $\vec u = \vec 0$ ou $\vec v = \vec 0$ : les vecteurs peuvent être orthogonaux.
- Utiliser $\widehat{BAC}$ pour $\overrightarrow{AB}\cdot\overrightarrow{CA}$ : les vecteurs doivent avoir la **même origine**. Ici, $\overrightarrow{AB}\cdot\overrightarrow{CA} = -\overrightarrow{AB}\cdot\overrightarrow{AC}$.
- Appliquer $xx' + yy'$ dans un repère qui n’est pas orthonormé.`,
  figures: {
    projection: { titre: T`Angle aigu : $\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AH > 0$. Angle obtus : le produit vaut $-AB \times AH < 0$.`, vue: [-0.6, 12.6, -0.8, 3.4], l: 460, objets: [['vec', 0, 0, 4.4, 0, '>AB', { dy: 22, k: 0.3 }], ['vec', 0, 0, 2.6, 2.6, '>AC', { c: 'r', dx: -14 }], ['seg', 2.6, 2.6, 2.6, 0, { t: 1, c: 'v' }], ['droit', 2.6, 0, 90, { c: 'v' }], ['pt', 0, 0, 'A', 'so'], ['pt', 4.4, 0, 'B', 'se'], ['pt', 2.6, 2.6, 'C', 'ne'], ['pt', 2.6, 0, 'H', 's', { c: 'v' }], ['seg', 6.4, 0, 8.4, 0, { c: 'g', t: 1 }], ['vec', 8.4, 0, 12, 0, '>AB', { dy: 22 }], ['vec', 8.4, 0, 6.7, 2.6, '>AC', { c: 'r', dx: 18 }], ['seg', 6.7, 2.6, 6.7, 0, { t: 1, c: 'v' }], ['droit', 6.7, 0, 0, { c: 'v' }], ['pt', 8.4, 0, 'A', 's'], ['pt', 12, 0, 'B', 'n'], ['pt', 6.7, 2.6, 'C', 'n'], ['pt', 6.7, 0, 'H', 's', { c: 'v' }]] },
    tangente: { titre: T`La droite $3x + 4y - 20 = 0$ est tangente au cercle de centre $\Omega(1\,;\,1)$ et de rayon 2,6.`, vue: [-2.2, 6.6, -2.2, 5.6], l: 400, axes: { px: 1, py: 1 }, courbes: [[(x) => (20 - 3 * x) / 4, { c: 'r', nom: '(D)', en: 5.6, dy: -12 }]], objets: [['cer', 1, 1, 2.6, {}], ['seg', 1, 1, 1 + 0.6 * 2.6, 1 + 0.8 * 2.6, { c: 'v', t: 1 }], ['pt', 1, 1, 'Ω', 'so'], ['pt', 1 + 0.6 * 2.6, 1 + 0.8 * 2.6, 'H', 'ne'], ['vec', 4, 2, 4.9, 3.2, '>n', { c: 'o', dx: 26, dy: 10 }]] },
    hauteur: { titre: T`Triangle rectangle en $A$ et hauteur $[AH]$ : $AB = 3$, $AC = 4$, $BC = 5$.`, vue: [-0.5, 5.5, -0.7, 3], l: 380, objets: [['poly', [[0, 0], [5, 0], [1.8, 2.4]], { f: 'b' }], ['seg', 1.8, 2.4, 1.8, 0, { c: 'r' }], ['droit', 1.8, 0, 0, { c: 'r' }], ['droit', 1.8, 2.4, -127, { s: 11 }], ['pt', 1.8, 2.4, 'A', 'n'], ['pt', 0, 0, 'B', 'so'], ['pt', 5, 0, 'C', 'se'], ['pt', 1.8, 0, 'H', 's', { c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Produit scalaire', T`$\overrightarrow{AB}\cdot\overrightarrow{AC} = \overline{AB} \times \overline{AH} = AB \times AC \times \cos\widehat{BAC}$, où $H$ est le projeté orthogonal de $C$ sur $(AB)$.`],
    ['f', 'Avec trois longueurs', T`$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac12(AB^2 + AC^2 - BC^2)$.`],
    ['f', 'Avec des coordonnées', T`Repère orthonormé : $\vec u\cdot\vec v = xx' + yy'$ et $\|\vec u\| = \sqrt{x^2 + y^2}$.`],
    ['p', 'Orthogonalité', T`$\vec u \perp \vec v \iff \vec u\cdot\vec v = 0$.`],
    ['f', 'Cercle', T`$(x - a)^2 + (y - b)^2 = R^2$ ; $M$ est sur le cercle de diamètre $[AB]$ $\iff \overrightarrow{MA}\cdot\overrightarrow{MB} = 0$.`],
    ['f', 'Distance à une droite', T`$d = \dfrac{\lvert ax_0 + by_0 + c\rvert}{\sqrt{a^2 + b^2}}$, et $\vec n\,(a\,;\,b)$ est normal à la droite.`],
    ['f', 'Triangle rectangle en A', T`$AB^2 = BH \times BC$ ; $AH^2 = HB \times HC$ ; $AB \times AC = AH \times BC$.`],
  ],
  exemples: [
    X('Calculer dans un triangle dont on connaît les trois côtés', T`$ABC$ est un triangle tel que $AB = 7$, $AC = 5$ et $BC = 8$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$, puis l’angle $\widehat{BAC}$ au dixième de degré.`,
      T`$\overrightarrow{AB}\cdot\overrightarrow{AC} = \frac12(49 + 25 - 64) = 5$. ¶ $5 = 7 \times 5 \times \cos\widehat{BAC}$, donc $\cos\widehat{BAC} = \frac{5}{35} = \frac17$. ¶ La calculatrice donne $\widehat{BAC} \approx 81{,}8^\circ$.`,
      T`$\overrightarrow{AB}\cdot\overrightarrow{AC} = 5$ et $\widehat{BAC} \approx 81{,}8^\circ$.`),
    X('Reconnaître un cercle', T`Déterminer l’ensemble des points $M(x\,;\,y)$ tels que $x^2 + y^2 - 4x + 6y - 12 = 0$ (repère orthonormé).`,
      T`$x^2 - 4x = (x - 2)^2 - 4$ et $y^2 + 6y = (y + 3)^2 - 9$. ¶ L’équation devient $(x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25$.`,
      T`C’est le cercle de centre $\Omega(2\,;\,-3)$ et de rayon 5.`),
    X('Démontrer une perpendicularité dans un carré', T`$ABCD$ est un carré de côté 1. $I$ est le milieu de $[AB]$, $J$ celui de $[BC]$. Démontrer que $(DI)$ et $(AJ)$ sont perpendiculaires.`,
      T`$\overrightarrow{DI} = \overrightarrow{DA} + \frac12\overrightarrow{AB}$ et $\overrightarrow{AJ} = \overrightarrow{AB} + \frac12\overrightarrow{BC}$. ¶ On développe : $\overrightarrow{DI}\cdot\overrightarrow{AJ} = \overrightarrow{DA}\cdot\overrightarrow{AB} + \frac12\overrightarrow{DA}\cdot\overrightarrow{BC} + \frac12 AB^2 + \frac14\overrightarrow{AB}\cdot\overrightarrow{BC}$. ¶ $\overrightarrow{DA} \perp \overrightarrow{AB}$, $\overrightarrow{AB} \perp \overrightarrow{BC}$ et $\overrightarrow{DA} = -\overrightarrow{BC}$. Il reste $-\frac12 + \frac12 = 0$.`,
      T`Le produit scalaire est nul : $(DI) \perp (AJ)$.`),
  ],
  exercices: [
    N(1, T`$AB = 6$, $AC = 5$ et $\widehat{BAC} = 120^\circ$. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, -15, T`$6 \times 5 \times \cos 120^\circ = 30 \times (-0{,}5) = -15$.`, { calc: () => 30 * Math.cos((2 * Math.PI) / 3), tol: 1e-9 }),
    N(1, T`Dans un repère orthonormé, $\vec u\,(3\,;\,-2)$ et $\vec v\,(4\,;\,5)$. Calculer $\vec u\cdot\vec v$.`, 2, T`$3 \times 4 + (-2) \times 5 = 12 - 10 = 2$.`, { calc: () => 12 - 10 }),
    N(1, T`Pour quelle valeur de $m$ les vecteurs $\vec u\,(m\,;\,6)$ et $\vec v\,(4\,;\,-2)$ sont-ils orthogonaux ?`, 3, T`$4m - 12 = 0$, donc $m = 3$.`, { calc: () => 12 / 4 }),
    C(1, T`$ABCD$ est un carré de côté $a$. Le produit $\overrightarrow{AB}\cdot\overrightarrow{AC}$ est égal à :`, T`$a^2\sqrt2$ ¶ $0$ ¶ $a^2$ ¶ $2a^2$`, 2, T`Le projeté orthogonal de $C$ sur $(AB)$ est $B$. ¶ Donc $\overrightarrow{AB}\cdot\overrightarrow{AC} = AB \times AB = a^2$.`),
    N(2, T`$\|\vec u\| = 3$, $\|\vec v\| = 4$ et $\vec u\cdot\vec v = 6$. Calculer $\|\vec u + \vec v\|$, au centième.`, 6.08, T`$\|\vec u + \vec v\|^2 = 9 + 2 \times 6 + 16 = 37$. ¶ $\|\vec u + \vec v\| = \sqrt{37} \approx 6{,}08$.`, { tol: 0.005, calc: () => Math.sqrt(37) }),
    N(2, T`Calculer la distance du point $A(4\,;\,-1)$ à la droite $(D) : 3x - 4y + 9 = 0$.`, 5, T`$d = \dfrac{|3 \times 4 - 4 \times (-1) + 9|}{\sqrt{9 + 16}} = \dfrac{25}{5} = 5$.`, { calc: () => Math.abs(12 + 4 + 9) / 5 }),
    C(2, T`Une équation de la droite passant par $A(2\,;\,-1)$ et perpendiculaire à $(D) : 2x - 3y + 7 = 0$ est :`, T`$2x - 3y - 7 = 0$ ¶ $3x + 2y - 4 = 0$ ¶ $3x - 2y - 8 = 0$ ¶ $-3x + 2y + 8 = 0$`, 1, T`Un vecteur normal à $(D)$ est $(2\,;\,-3)$ ; la droite cherchée a pour vecteur normal $(3\,;\,2)$, qui lui est orthogonal. ¶ $3x + 2y + c = 0$ avec $6 - 2 + c = 0$, donc $c = -4$.`),
    N(2, T`$ABC$ est rectangle en $A$, $H$ est le pied de la hauteur issue de $A$, $BH = 4$ cm et $HC = 9$ cm. Calculer $AH$.`, 6, T`$AH^2 = HB \times HC = 4 \times 9 = 36$. ¶ $AH = 6$ cm.`, { unite: 'cm', calc: () => Math.sqrt(36) }),
    L(2, T`Dans un repère orthonormé, $A(-1\,;\,2)$, $B(3\,;\,4)$ et $C(1\,;\,-2)$.

1. Montrer que $ABC$ est un triangle rectangle isocèle.
2. Donner une équation du cercle circonscrit à $ABC$.`,
      T`$\overrightarrow{AB}\,(4\,;\,2)$ et $\overrightarrow{AC}\,(2\,;\,-4)$. $\overrightarrow{AB}\cdot\overrightarrow{AC} = 8 - 8 = 0$ : le triangle est rectangle en $A$. ¶ $AB = \sqrt{16 + 4} = \sqrt{20}$ et $AC = \sqrt{4 + 16} = \sqrt{20}$ : il est aussi **isocèle en $A$**. ¶ Le cercle circonscrit a pour diamètre $[BC]$. Son centre est le milieu $\Omega(2\,;\,1)$ de $[BC]$. ¶ $BC^2 = 20 + 20 = 40$, donc $R^2 = \frac{40}{4} = 10$. **Équation : $(x - 2)^2 + (y - 1)^2 = 10$**.`),
    L(3, T`$ABC$ est un triangle dont les hauteurs issues de $A$ et de $B$ se coupent en $H$.

1. Démontrer que, pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{BC} + \overrightarrow{MB}\cdot\overrightarrow{CA} + \overrightarrow{MC}\cdot\overrightarrow{AB} = 0$.
2. En choisissant $M = H$, en déduire que les trois hauteurs du triangle sont concourantes.`,
      T`On décompose à partir de $M$ : $\overrightarrow{BC} = \overrightarrow{MC} - \overrightarrow{MB}$, $\overrightarrow{CA} = \overrightarrow{MA} - \overrightarrow{MC}$, $\overrightarrow{AB} = \overrightarrow{MB} - \overrightarrow{MA}$. ¶ La somme vaut $\overrightarrow{MA}\cdot\overrightarrow{MC} - \overrightarrow{MA}\cdot\overrightarrow{MB} + \overrightarrow{MB}\cdot\overrightarrow{MA} - \overrightarrow{MB}\cdot\overrightarrow{MC} + \overrightarrow{MC}\cdot\overrightarrow{MB} - \overrightarrow{MC}\cdot\overrightarrow{MA} = 0$. ¶ Avec $M = H$ : $(HA) \perp (BC)$ et $(HB) \perp (CA)$, donc les deux premiers produits sont nuls. ¶ Il reste $\overrightarrow{HC}\cdot\overrightarrow{AB} = 0$ : $H$ est aussi sur la hauteur issue de $C$. **Les trois hauteurs sont concourantes en $H$.**`),
    L(3, T`Dans un repère orthonormé, $(\mathcal C)$ est l’ensemble des points $M(x\,;\,y)$ tels que $x^2 + y^2 - 2x - 4y - 20 = 0$.

1. Montrer que $(\mathcal C)$ est un cercle dont on donnera le centre $\Omega$ et le rayon.
2. Vérifier que $A(4\,;\,6)$ est sur $(\mathcal C)$ et donner une équation de la tangente en $A$.
3. La droite $(D) : 3x + 4y + 14 = 0$ est-elle tangente à $(\mathcal C)$ ?`,
      T`$(x - 1)^2 - 1 + (y - 2)^2 - 4 - 20 = 0$, soit $(x - 1)^2 + (y - 2)^2 = 25$ : **cercle de centre $\Omega(1\,;\,2)$ et de rayon 5**. ¶ $(4 - 1)^2 + (6 - 2)^2 = 9 + 16 = 25$ : $A \in (\mathcal C)$. ¶ La tangente en $A$ a pour vecteur normal $\overrightarrow{\Omega A}\,(3\,;\,4)$ : $3(x - 4) + 4(y - 6) = 0$, soit **$3x + 4y - 36 = 0$**. ¶ $d(\Omega,(D)) = \dfrac{|3 + 8 + 14|}{5} = \dfrac{25}{5} = 5$ : égale au rayon, donc **$(D)$ est tangente à $(\mathcal C)$**. Elle est parallèle à la tangente en $A$ : elle touche le cercle au point diamétralement opposé.`),
    L(3, T`**Problème : arrimer un mât.** Un mât vertical $[AH]$ est planté dans un sol horizontal. Deux câbles relient son sommet $A$ aux points $B$ et $C$ du sol, de part et d’autre du mât, avec $B$, $H$, $C$ alignés. Les câbles sont perpendiculaires et $BH = 3{,}6$ m, $HC = 6{,}4$ m.

1. Calculer la hauteur du mât.
2. Calculer la longueur de chaque câble.
3. Vérifier la relation $AB \times AC = AH \times BC$ et calculer l’angle $\widehat{ABH}$ au dixième de degré.`,
      T`$ABC$ est rectangle en $A$ : $AH^2 = HB \times HC = 3{,}6 \times 6{,}4 = 23{,}04$, donc **$AH = 4{,}8$ m**. ¶ $BC = 10$ m. $AB^2 = BH \times BC = 36$ : **$AB = 6$ m**. $AC^2 = CH \times CB = 64$ : **$AC = 8$ m**. ¶ $6 \times 8 = 48$ et $4{,}8 \times 10 = 48$ : la relation est vérifiée. ¶ $\cos\widehat{ABH} = \frac{BH}{AB} = \frac{3{,}6}{6} = 0{,}6$, donc $\widehat{ABH} \approx$ **$53{,}1^\circ$**.`),
  ],
  questions: [
    V('Pourquoi dit-on que le produit scalaire mesure « l’accord » entre deux vecteurs ?', T`Il est le plus grand quand les vecteurs ont le même sens, nul quand ils sont perpendiculaires, et négatif quand ils vont dans des sens opposés.`),
    V('Peut-on calculer $(\\vec u\\cdot\\vec v)\\cdot\\vec w$ ?', T`Non : $\vec u\cdot\vec v$ est un nombre. On peut seulement multiplier le vecteur $\vec w$ par ce nombre, ce qui donne un vecteur.`),
    V('Comment retrouver le théorème de Pythagore avec le produit scalaire ?', T`$BC^2 = (\overrightarrow{AC} - \overrightarrow{AB})^2 = AC^2 + AB^2 - 2\overrightarrow{AB}\cdot\overrightarrow{AC}$. Le dernier terme est nul exactement quand le triangle est rectangle en $A$.`),
    V('Pourquoi faut-il un repère orthonormé pour écrire $\\vec u\\cdot\\vec v = xx\' + yy\'$ ?', T`En développant $(x\vec i + y\vec j)\cdot(x'\vec i + y'\vec j)$, on utilise $\vec i\cdot\vec j = 0$ et $\vec i^{\,2} = \vec j^{\,2} = 1$, ce qui n’est vrai que dans un repère orthonormé.`),
  ],
  quiz: [
    Q(T`$\overrightarrow{AB}\cdot\overrightarrow{AC} < 0$ signifie que l’angle $\widehat{BAC}$ est :`, T`aigu ¶ droit ¶ obtus ou plat ¶ nul`, 2, T`Le cosinus est négatif pour un angle compris entre $90^\circ$ et $180^\circ$.`),
    Q(T`Un vecteur normal à la droite $x - 5y + 2 = 0$ est :`, T`$(5\,;\,1)$ ¶ $(1\,;\,-5)$ ¶ $(1\,;\,5)$ ¶ $(-5\,;\,2)$`, 1, T`Ce sont les coefficients de $x$ et de $y$.`),
    Q(T`$(\vec u - \vec v)^2$ est égal à :`, T`$\vec u^{\,2} - \vec v^{\,2}$ ¶ $\vec u^{\,2} + \vec v^{\,2}$ ¶ $\vec u^{\,2} - 2\vec u\cdot\vec v + \vec v^{\,2}$ ¶ $\vec u^{\,2} - 2\vec u\cdot\vec v - \vec v^{\,2}$`, 2, T`On développe comme avec des nombres.`),
    Q(T`Le cercle $(x + 2)^2 + (y - 5)^2 = 9$ a pour centre et rayon :`, T`$(2\,;\,-5)$ et 9 ¶ $(-2\,;\,5)$ et 3 ¶ $(-2\,;\,5)$ et 9 ¶ $(2\,;\,-5)$ et 3`, 1, T`On lit $a = -2$, $b = 5$ et $R = \sqrt9 = 3$.`),
    Q(T`$ABC$ est équilatéral de côté 4. $\overrightarrow{AB}\cdot\overrightarrow{BC}$ vaut :`, T`8 ¶ 16 ¶ $-8$ ¶ $-16$`, 2, T`Les origines sont différentes : $\overrightarrow{AB}\cdot\overrightarrow{BC} = -\overrightarrow{BA}\cdot\overrightarrow{BC} = -4 \times 4 \times \frac12 = -8$.`),
    Q(T`L’ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB} = 0$ est :`, T`la médiatrice de $[AB]$ ¶ le cercle de diamètre $[AB]$ ¶ la droite $(AB)$ ¶ le point $A$`, 1, T`L’angle $\widehat{AMB}$ est droit, ou $M$ est en $A$ ou en $B$.`),
  ],
  controles: [
    ['angle de l’exemple analytique', () => [(Math.acos(0.6) * 180) / Math.PI, 53.1, 0.05]],
    ['angle du triangle 7, 5, 8', () => [(Math.acos(1 / 7) * 180) / Math.PI, 81.8, 0.05]],
    ['tangente de la figure', () => [Math.abs(3 + 4 - 20) / 5, 2.6, 1e-9]],
  ],
});
