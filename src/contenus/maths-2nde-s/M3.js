// Mathématiques Seconde S, M3 : angles et trigonométrie. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const rad = Math.PI / 180;
const cos = (d) => Math.cos(d * rad);
const sin = (d) => Math.sin(d * rad);

export default chapitre('maths-2nde-s:M3', {
  source: source('chapitre M3'),
  objectifs: T`
Convertir des degrés en radians et calculer la longueur d’un arc de cercle.
Utiliser l’angle inscrit, l’angle au centre et l’angle formé par une corde et une tangente.
Reconnaître quatre points cocycliques.
Déterminer la mesure principale d’un angle orienté et placer un point sur le cercle trigonométrique.
Connaître les valeurs remarquables et utiliser les angles associés.
Calculer un sinus, un cosinus ou une tangente à partir de $\cos^2 x + \sin^2 x = 1$.`,
  prerequis: T`
Trigonométrie dans le triangle rectangle (3e).
Angle inscrit et angle au centre, triangle rectangle inscrit dans un demi-cercle (3e).
Repère orthonormé, théorème de Pythagore.
Calcul avec des fractions et des racines carrées.`,
  cours: T`
## 1. Le radian et la longueur d’un arc
**Définition.** Un **radian** (symbole rad) est la mesure d’un angle au centre qui intercepte un arc dont la longueur est égale au rayon du cercle.

Le tour complet mesure donc $2\pi$ radians, et l’angle plat $\pi$ radians :

$$180^\circ = \pi \text{ rad}$$

On convertit par proportionnalité : un angle de $d$ degrés mesure $\alpha = \dfrac{\pi d}{180}$ radians.

| Degrés | 30 | 45 | 60 | 90 | 120 | 135 | 150 | 180 |
|---|---|---|---|---|---|---|---|---|
| Radians | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ |

**Longueur d’arc.** Dans un cercle de rayon $R$, un angle au centre de $\alpha$ **radians** intercepte un arc de longueur $\ell = R\alpha$. L’aire du secteur correspondant est $\dfrac{R^2\alpha}{2}$.

**Exemple.** Une roue de bicyclette a un rayon de 35 cm. Quand elle tourne de $\frac{2\pi}{3}$, un point de la jante parcourt $35 \times \frac{2\pi}{3} \approx 73{,}3$ cm.

## 2. Angles et cercle
Soit un cercle $(\mathcal C)$ de centre $O$.

**Angle au centre et angle inscrit.** $\widehat{AOB}$ est un angle **au centre**, $\widehat{AMB}$ est un angle **inscrit** si $M$ est sur le cercle.

- Un angle inscrit mesure la **moitié** de l’angle au centre qui intercepte le **même arc** : $\widehat{AMB} = \frac12\widehat{AOB}$.
- Deux angles inscrits qui interceptent le même arc ont la **même mesure**.
- Un angle inscrit qui intercepte un demi-cercle est **droit**.

[[inscrit]]

**Angle tangentiel.** Si $(AT)$ est la tangente au cercle en $A$, l’angle formé par la corde $[AB]$ et la tangente mesure la moitié de l’angle au centre qui intercepte l’arc situé à l’intérieur de cet angle. Il est égal à l’angle inscrit qui intercepte cet arc.

## 3. Points cocycliques
Des points sont **cocycliques** s’ils sont sur un même cercle.

**Théorème.** Soit $A$, $B$, $C$, $D$ quatre points tels que trois d’entre eux ne soient pas alignés.
- Si $C$ et $D$ sont du **même côté** de $(AB)$ : les points sont cocycliques si, et seulement si, $\widehat{ACB} = \widehat{ADB}$.
- Si $C$ et $D$ sont **de part et d’autre** de $(AB)$ : les points sont cocycliques si, et seulement si, $\widehat{ACB} + \widehat{ADB} = 180^\circ$.

**Cas particulier très utile.** Si $\widehat{ACB}$ et $\widehat{ADB}$ sont droits, alors $A$, $B$, $C$ et $D$ sont sur le cercle de diamètre $[AB]$.

## 4. Angles orientés et mesure principale
On oriente le plan : le **sens direct** (ou trigonométrique) est le sens contraire des aiguilles d’une montre.

Un angle orienté de deux vecteurs non nuls $(\vec u,\vec v)$ a une infinité de mesures en radians. Si $\alpha$ est l’une d’elles, les autres sont $\alpha + 2k\pi$, avec $k \in \mathbb{Z}$. On écrit $(\vec u,\vec v) = \alpha \ [2\pi]$, ce qui se lit « modulo $2\pi$ ».

**Mesure principale.** C’est la seule mesure qui appartient à l’intervalle $]-\pi\,;\,\pi]$.

**Méthode.** On retranche ou on ajoute des tours complets. Pour $\frac{17\pi}{6}$ : $\frac{17\pi}{6} = \frac{12\pi}{6} + \frac{5\pi}{6} = 2\pi + \frac{5\pi}{6}$. La mesure principale est $\frac{5\pi}{6}$. Pour $\frac{31\pi}{4}$, on a $\frac{31\pi}{4} = 8\pi - \frac{\pi}{4}$ : la mesure principale est $-\frac{\pi}{4}$.

**Angles remarquables.** $\vec u$ et $\vec v$ sont colinéaires et de même sens si $(\vec u,\vec v) = 0$, de sens contraires si $(\vec u,\vec v) = \pi$, orthogonaux si $(\vec u,\vec v) = \frac{\pi}{2}$ ou $-\frac{\pi}{2}$.

## 5. Cercle trigonométrique : cosinus et sinus
Dans un repère orthonormé direct $(O\,;\,\vec i,\vec j)$, le **cercle trigonométrique** a pour centre $O$ et pour rayon 1. À tout réel $x$ on associe le point $M$ du cercle tel que $(\vec i,\overrightarrow{OM}) = x \ [2\pi]$.

**Définition.** $\cos x$ est l’abscisse de $M$ et $\sin x$ est son ordonnée. Si $\cos x \neq 0$, $\tan x = \dfrac{\sin x}{\cos x}$.

[[cercle]]

**Propriétés.** Pour tout réel $x$ :

$$-1 \leq \cos x \leq 1 \qquad -1 \leq \sin x \leq 1 \qquad \cos^2 x + \sin^2 x = 1$$

La dernière égalité est le théorème de Pythagore, car $OM = 1$. En divisant par $\cos^2 x$, on obtient $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$.

**Signes.** Le cosinus est positif à droite de l’axe des ordonnées, le sinus est positif au-dessus de l’axe des abscisses.

## 6. Valeurs remarquables
| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $0$ |
| $\tan x$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | non définie | $0$ |

Pour retenir : la ligne du sinus s’écrit $\frac{\sqrt0}{2}, \frac{\sqrt1}{2}, \frac{\sqrt2}{2}, \frac{\sqrt3}{2}, \frac{\sqrt4}{2}$, et la ligne du cosinus se lit dans l’autre sens.

## 7. Angles associés
Les symétries du cercle trigonométrique donnent :

| Angle | Cosinus | Sinus | Symétrie |
|---|---|---|---|
| $-x$ | $\cos x$ | $-\sin x$ | axe des abscisses |
| $\pi - x$ | $-\cos x$ | $\sin x$ | axe des ordonnées |
| $\pi + x$ | $-\cos x$ | $-\sin x$ | centre $O$ |
| $\frac{\pi}{2} - x$ | $\sin x$ | $\cos x$ | droite $y = x$ |
| $\frac{\pi}{2} + x$ | $-\sin x$ | $\cos x$ | quart de tour |

[[associes]]

**Exemple.** $\cos\frac{5\pi}{6} = \cos\left(\pi - \frac{\pi}{6}\right) = -\cos\frac{\pi}{6} = -\frac{\sqrt3}{2}$ et $\sin\frac{4\pi}{3} = \sin\left(\pi + \frac{\pi}{3}\right) = -\frac{\sqrt3}{2}$.

## 8. Méthodes et erreurs fréquentes
**Calculer un cosinus connaissant le sinus.** Utiliser $\cos^2 x = 1 - \sin^2 x$, puis choisir le **signe** d’après l’intervalle où se trouve $x$.

**Contrôler un résultat.** Placer rapidement le point sur le cercle : on voit immédiatement le signe et l’ordre de grandeur.

**Erreurs fréquentes.**
- Utiliser $\ell = R\alpha$ avec un angle en degrés.
- Laisser la calculatrice en mode degrés pour un angle en radians.
- Écrire $\cos(a + b) = \cos a + \cos b$ : c’est **faux**. Avec $a = b = \frac{\pi}{3}$, $\cos\frac{2\pi}{3} = -\frac12$ et non 1.
- Donner une mesure principale en dehors de $]-\pi\,;\,\pi]$, comme $\frac{7\pi}{6}$ au lieu de $-\frac{5\pi}{6}$.`,
  figures: {
    inscrit: { titre: T`$\widehat{AMB} = \widehat{ANB} = \frac12\widehat{AOB}$ ; l’angle entre la corde $[AB]$ et la tangente en $A$ a la même mesure.`, vue: [-3.6, 3.6, -3, 2.7], l: 400, objets: [['cer', 0, 0, 2.2, { c: 'b' }], ['seg', 0, 0, 2.2 * cos(215), 2.2 * sin(215), { c: 'r' }], ['seg', 0, 0, 2.2 * cos(325), 2.2 * sin(325), { c: 'r' }], ['poly', [[2.2 * cos(215), 2.2 * sin(215)], [2.2 * cos(105), 2.2 * sin(105)], [2.2 * cos(325), 2.2 * sin(325)]], { ouvert: true, c: 'v' }], ['poly', [[2.2 * cos(215), 2.2 * sin(215)], [2.2 * cos(40), 2.2 * sin(40)], [2.2 * cos(325), 2.2 * sin(325)]], { ouvert: true, c: 'o' }], ['seg', 2.2 * cos(215), 2.2 * sin(215), 2.2 * cos(325), 2.2 * sin(325), { t: 1 }], ['dr', 2.2 * cos(215), 2.2 * sin(215), 2.2 * cos(215) + cos(305), 2.2 * sin(215) + sin(305), { c: 'm' }], ['pt', 0, 0, 'O', 'n'], ['pt', 2.2 * cos(215), 2.2 * sin(215), 'A', 'o'], ['pt', 2.2 * cos(325), 2.2 * sin(325), 'B', 'e'], ['pt', 2.2 * cos(105), 2.2 * sin(105), 'M', 'n', { c: 'v' }], ['pt', 2.2 * cos(40), 2.2 * sin(40), 'N', 'ne', { c: 'o' }], ['arc', 0, 0, 0.5, 215, 325, '', { c: 'r' }], ['txt', -1.05, -2.62, 'T', { c: 'm' }]] },
    cercle: { titre: T`Le cercle trigonométrique : $M$ a pour coordonnées $(\cos x\,;\,\sin x)$.`, vue: [-1.35, 1.5, -1.3, 1.35], l: 380, axes: { x: 'x', y: 'y' }, objets: [['cer', 0, 0, 1, { c: 'b' }], ['vec', 0, 0, cos(50), sin(50), '', { c: 'r' }], ['seg', cos(50), sin(50), cos(50), 0, { t: 1, c: 'v' }], ['seg', cos(50), sin(50), 0, sin(50), { t: 1, c: 'o' }], ['arc', 0, 0, 0.28, 0, 50, 'x', { c: 'r', fl: 1 }], ['pt', cos(50), sin(50), 'M', 'ne', { c: 'r' }], ['txt', cos(50), -0.1, 'cos x', { c: 'v' }], ['txt', -0.17, sin(50), 'sin x', { c: 'o' }], ['pt', 1, 0, 'I', 'se'], ['pt', 0, 1, 'J', 'no'], ['pt', 0, 0, 'O', 'so']] },
    associes: { titre: 'Les points associés à $x$, $-x$, $\\pi - x$ et $\\pi + x$ sont les sommets d’un rectangle.', vue: [-1.5, 1.6, -1.25, 1.3], l: 400, axes: { x: ' ', y: ' ' }, objets: [['cer', 0, 0, 1, { c: 'b' }], ['poly', [[cos(35), sin(35)], [-cos(35), sin(35)], [-cos(35), -sin(35)], [cos(35), -sin(35)]], { c: 'g', t: 1, f: 'j', o: 0.5 }], ['pt', cos(35), sin(35), 'x', 'ne', { c: 'r' }], ['pt', -cos(35), sin(35), 'π − x', 'no', { c: 'v' }], ['pt', -cos(35), -sin(35), 'π + x', 'so', { c: 'm' }], ['pt', cos(35), -sin(35), '−x', 'se', { c: 'o' }], ['pt', sin(35), cos(35), 'π/2 − x', 'ne', { c: 'c' }]] },
  },
  essentiel: [
    ['f', 'Radian et arc', T`$180^\circ = \pi$ rad ; $\ell = R\alpha$ avec $\alpha$ en radians.`],
    ['p', 'Angle inscrit', T`Il mesure la moitié de l’angle au centre qui intercepte le même arc.`],
    ['d', 'Mesure principale', T`La seule mesure de l’angle orienté dans $]-\pi\,;\,\pi]$.`],
    ['f', 'Relation fondamentale', T`$\cos^2 x + \sin^2 x = 1$ et, si $\cos x \neq 0$, $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$.`],
    ['f', 'Angles associés', T`$\cos(-x) = \cos x$ ; $\sin(-x) = -\sin x$ ; $\cos(\pi - x) = -\cos x$ ; $\sin(\pi - x) = \sin x$ ; $\cos\left(\frac{\pi}{2} - x\right) = \sin x$.`],
    ['r', 'Points cocycliques', T`Même côté de $(AB)$ : $\widehat{ACB} = \widehat{ADB}$. De part et d’autre : la somme vaut $180^\circ$.`],
  ],
  exemples: [
    X('Calculer un cosinus et une tangente', T`$x$ est un réel de l’intervalle $\left]\frac{\pi}{2}\,;\,\pi\right[$ tel que $\sin x = \frac35$. Calculer $\cos x$ et $\tan x$.`,
      T`$\cos^2 x = 1 - \sin^2 x = 1 - \frac{9}{25} = \frac{16}{25}$, donc $\cos x = \frac45$ ou $\cos x = -\frac45$. ¶ Dans $\left]\frac{\pi}{2}\,;\,\pi\right[$, le point est à gauche de l’axe des ordonnées : le cosinus est négatif. ¶ $\tan x = \dfrac{\sin x}{\cos x} = \frac35 \times \left(-\frac54\right) = -\frac34$.`,
      T`$\cos x = -\dfrac45$ et $\tan x = -\dfrac34$.`),
    X('Trouver une mesure principale et des coordonnées', T`Déterminer la mesure principale de $\frac{41\pi}{6}$, puis $\cos\frac{41\pi}{6}$ et $\sin\frac{41\pi}{6}$.`,
      T`On cherche le nombre de tours : $\frac{41}{6} \approx 6{,}83$, proche de 6 et de 8. ¶ $\frac{41\pi}{6} - 6\pi = \frac{5\pi}{6}$, qui appartient à $]-\pi\,;\,\pi]$. ¶ $\cos\frac{5\pi}{6} = -\cos\frac{\pi}{6}$ et $\sin\frac{5\pi}{6} = \sin\frac{\pi}{6}$.`,
      T`La mesure principale est $\frac{5\pi}{6}$ ; $\cos\frac{41\pi}{6} = -\frac{\sqrt3}{2}$ et $\sin\frac{41\pi}{6} = \frac12$.`),
    X('Montrer que des points sont cocycliques', T`$ABC$ est un triangle dont les angles sont aigus. $H$ est le pied de la hauteur issue de $A$, $K$ celui de la hauteur issue de $B$. Montrer que $A$, $B$, $H$ et $K$ sont sur un même cercle et que $\widehat{CHK} = \widehat{BAC}$.`,
      T`$\widehat{AHB} = \widehat{AKB} = 90^\circ$ : $H$ et $K$ sont sur le cercle de diamètre $[AB]$. ¶ Dans ce cercle, $A$, $K$, $H$, $B$ se suivent dans cet ordre : $\widehat{KAB}$ et $\widehat{KHB}$ sont deux angles opposés du quadrilatère, donc $\widehat{KAB} + \widehat{KHB} = 180^\circ$. ¶ $B$, $H$, $C$ sont alignés : $\widehat{CHK} = 180^\circ - \widehat{KHB}$.`,
      T`$A$, $B$, $H$, $K$ sont cocycliques et $\widehat{CHK} = \widehat{KAB} = \widehat{BAC}$.`,
      { fig: { titre: 'Les pieds des hauteurs sont sur le cercle de diamètre $[AB]$.', vue: [-0.8, 6.8, -2.2, 5], l: 360, objets: [['cer', 3, 0.9, Math.hypot(3, 0.9), { c: 'g', t: 1 }], ['poly', [[0, 0], [6, 1.8], [2, 4.6]], {}], ...(() => { const [A, B, P] = [[0, 0], [6, 1.8], [2, 4.6]]; const pied = (M, U, W) => { const d = [W[0] - U[0], W[1] - U[1]]; const t = ((M[0] - U[0]) * d[0] + (M[1] - U[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [U[0] + t * d[0], U[1] + t * d[1]]; }; const H = pied(A, B, P); const K = pied(B, A, P); return [['seg', ...A, ...H, { c: 'b' }], ['seg', ...B, ...K, { c: 'b' }], ['seg', ...H, ...K, { c: 'r' }], ['pt', ...H, 'H', 'ne'], ['pt', ...K, 'K', 'no']]; })(), ['pt', 0, 0, 'A', 'so'], ['pt', 6, 1.8, 'B', 'se'], ['pt', 2, 4.6, 'C', 'n']] } }),
  ],
  exercices: [
    N(1, T`Convertir $\frac{5\pi}{12}$ radians en degrés.`, 75, T`$\frac{5\pi}{12} \times \frac{180}{\pi} = \frac{5 \times 180}{12} = 75$, donc $75^\circ$.`, { unite: '°', calc: () => (5 * 180) / 12 }),
    N(1, T`Un arc de cercle est intercepté par un angle de $\frac{\pi}{4}$ dans un cercle de rayon 20 cm. Calculer sa longueur, au dixième de centimètre.`, 15.7, T`$\ell = R\alpha = 20 \times \frac{\pi}{4} = 5\pi \approx 15{,}7$ cm.`, { unite: 'cm', tol: 0.05, calc: () => 5 * Math.PI }),
    C(1, T`La mesure principale de $\frac{13\pi}{4}$ est :`, T`$\frac{5\pi}{4}$ ¶ $-\frac{3\pi}{4}$ ¶ $\frac{\pi}{4}$ ¶ $\frac{3\pi}{4}$`, 1, T`$\frac{13\pi}{4} - 4\pi = \frac{13\pi - 16\pi}{4} = -\frac{3\pi}{4}$, qui est dans $]-\pi\,;\,\pi]$.`),
    C(1, T`$A$, $B$, $M$ sont sur un cercle de centre $O$ et $\widehat{AOB} = 84^\circ$. $M$ est sur le grand arc $AB$. L’angle $\widehat{AMB}$ mesure :`, T`$84^\circ$ ¶ $168^\circ$ ¶ $42^\circ$ ¶ $96^\circ$`, 2, T`L’angle inscrit vaut la moitié de l’angle au centre : $84 \div 2 = 42$.`),
    N(2, T`$\cos x = \frac{5}{13}$ et $x \in \left]-\frac{\pi}{2}\,;\,0\right[$. Calculer $\sin x$ (valeur décimale arrondie au centième).`, -0.92, T`$\sin^2 x = 1 - \frac{25}{169} = \frac{144}{169}$. ¶ Dans $\left]-\frac{\pi}{2}\,;\,0\right[$, le sinus est négatif : $\sin x = -\frac{12}{13} \approx -0{,}92$.`, { tol: 0.005, calc: () => -12 / 13 }),
    N(2, T`Calculer $A = \cos\frac{\pi}{8} + \cos\frac{3\pi}{8} + \cos\frac{5\pi}{8} + \cos\frac{7\pi}{8}$ sans calculatrice.`, 0, T`$\frac{7\pi}{8} = \pi - \frac{\pi}{8}$, donc $\cos\frac{7\pi}{8} = -\cos\frac{\pi}{8}$. ¶ $\frac{5\pi}{8} = \pi - \frac{3\pi}{8}$, donc $\cos\frac{5\pi}{8} = -\cos\frac{3\pi}{8}$. ¶ Les termes s’annulent deux à deux : $A = 0$.`, { tol: 1e-9, calc: () => [1, 3, 5, 7].reduce((s, k) => s + Math.cos((k * Math.PI) / 8), 0) }),
    N(2, T`Calculer $B = \sin^2\frac{\pi}{8} + \sin^2\frac{3\pi}{8}$.`, 1, T`$\frac{3\pi}{8} = \frac{\pi}{2} - \frac{\pi}{8}$, donc $\sin\frac{3\pi}{8} = \cos\frac{\pi}{8}$. ¶ $B = \sin^2\frac{\pi}{8} + \cos^2\frac{\pi}{8} = 1$.`, { tol: 1e-9, calc: () => Math.sin(Math.PI / 8) ** 2 + Math.sin((3 * Math.PI) / 8) ** 2 }),
    L(2, T`Simplifier les expressions suivantes, pour tout réel $x$ :

1. $E = \cos(\pi - x) + \sin\left(\frac{\pi}{2} - x\right) + \cos(-x)$
2. $F = (\cos x + \sin x)^2 + (\cos x - \sin x)^2$
3. $G = \cos^4 x - \sin^4 x + 2\sin^2 x$`,
      T`$E = -\cos x + \cos x + \cos x =$ **$\cos x$**. ¶ $F = (1 + 2\sin x\cos x) + (1 - 2\sin x\cos x) =$ **2**. ¶ $\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x) = \cos^2 x - \sin^2 x$. Donc $G = \cos^2 x - \sin^2 x + 2\sin^2 x = \cos^2 x + \sin^2 x =$ **1**.`),
    N(2, T`Le phare des Mamelles éclaire un secteur d’angle $\frac{\pi}{10}$ jusqu’à 50 km. Calculer l’aire balayée par ce secteur, en km², arrondie à l’unité.`, 393, T`Aire $= \frac{R^2\alpha}{2} = \frac{2500 \times \frac{\pi}{10}}{2} = 125\pi \approx 393$ km².`, { unite: 'km²', tol: 0.5, calc: () => 125 * Math.PI }),
    L(3, T`$ABC$ est un triangle isocèle en $A$, inscrit dans un cercle $(\mathcal C)$ de centre $O$, avec $\widehat{BAC} = 40^\circ$. $(BT)$ est la tangente à $(\mathcal C)$ en $B$, $T$ étant du même côté de $(BC)$ que l’arc $BC$ qui ne contient pas $A$. La bissectrice de $\widehat{ABC}$ recoupe $(\mathcal C)$ en $D$.

1. Calculer $\widehat{ABC}$ et $\widehat{BOC}$.
2. Calculer l’angle $\widehat{CBT}$.
3. Montrer que $AD = CD$.`,
      T`$ABC$ est isocèle en $A$ : $\widehat{ABC} = \frac{180 - 40}{2} =$ **$70^\circ$**. L’angle au centre vaut le double de l’angle inscrit : $\widehat{BOC} = 2 \times 40 =$ **$80^\circ$**. ¶ $\widehat{CBT}$ est l’angle entre la corde $[BC]$ et la tangente : il est égal à l’angle inscrit $\widehat{BAC}$, soit **$40^\circ$**. ¶ $\widehat{ABD} = \widehat{DBC} = 35^\circ$. Ces angles inscrits interceptent les arcs $AD$ et $DC$ : les angles au centre $\widehat{AOD}$ et $\widehat{DOC}$ valent tous les deux $70^\circ$. ¶ Deux angles au centre égaux interceptent des cordes égales : **$AD = CD$**.`),
    L(3, T`Soit $x$ un réel tel que $\cos x + \sin x = \frac{7}{5}$.

1. Calculer $\cos x\sin x$.
2. En déduire que $\cos x$ et $\sin x$ sont solutions de $X^2 - \frac75X + \frac{12}{25} = 0$, puis vérifier que $\frac35$ et $\frac45$ conviennent.
3. Sachant que $x \in \left]0\,;\,\frac{\pi}{4}\right[$, donner $\cos x$, $\sin x$ et une valeur approchée de $x$ en degrés, à $0{,}1^\circ$ près.`,
      T`On élève au carré : $1 + 2\cos x\sin x = \frac{49}{25}$, donc $\cos x\sin x = \frac{1}{2} \times \frac{24}{25} =$ **$\frac{12}{25}$**. ¶ Pour tout $X$, $(X - \cos x)(X - \sin x) = X^2 - (\cos x + \sin x)X + \cos x\sin x$ : c’est l’équation annoncée. $\frac35 + \frac45 = \frac75$ et $\frac35 \times \frac45 = \frac{12}{25}$ : les deux nombres conviennent. ¶ Sur $\left]0\,;\,\frac{\pi}{4}\right[$, le cosinus est plus grand que le sinus : **$\cos x = \frac45$ et $\sin x = \frac35$**. La calculatrice donne **$x \approx 36{,}9^\circ$**.`),
    L(3, T`**Problème : la hauteur d’une dune.** À Lompoul, un élève observe le sommet $S$ d’une dune sous un angle de $15^\circ$ avec l’horizontale depuis un point $A$. Il avance de 60 m vers la dune jusqu’au point $B$ et l’angle devient $30^\circ$. $H$ est le pied de la verticale de $S$, et $A$, $B$, $H$ sont alignés sur un sol horizontal.

1. Montrer que le triangle $ABS$ est isocèle en $B$.
2. En déduire $BS$, puis la hauteur $SH$.
3. Calculer $AH$ (valeur exacte) et en déduire une valeur exacte de $\tan 15^\circ$.`,
      T`$\widehat{ABS} = 180 - 30 = 150^\circ$ et $\widehat{BAS} = 15^\circ$, donc $\widehat{ASB} = 180 - 150 - 15 = 15^\circ$. Deux angles sont égaux : **$ABS$ est isocèle en $B$**. ¶ $BS = AB = 60$ m et $SH = BS\sin 30^\circ = 60 \times \frac12 =$ **30 m**. ¶ $BH = 60\cos 30^\circ = 30\sqrt3$ et $AH = 60 + 30\sqrt3$ m. ¶ $\tan 15^\circ = \dfrac{SH}{AH} = \dfrac{30}{60 + 30\sqrt3} = \dfrac{1}{2 + \sqrt3} =$ **$2 - \sqrt3$**.`,
      { fig: { titre: 'Les deux visées depuis $A$ et $B$.', vue: [-8, 122, -10, 40], l: 430, objets: [['poly', [[0, 0], [111.96, 0], [111.96, 30]], { f: 'j' }], ['seg', 60, 0, 111.96, 30, { c: 'b' }], ['pt', 0, 0, 'A', 's'], ['pt', 60, 0, 'B', 's'], ['pt', 111.96, 0, 'H', 's'], ['pt', 111.96, 30, 'S', 'n'], ['arc', 0, 0, 24, 0, 15, '15°', { c: 'r', dr: 16 }], ['arc', 60, 0, 14, 0, 30, '30°', { c: 'r', dr: 16 }], ['droit', 111.96, 0, 90], ['txt', 32, -5, '60 m', { c: 'v' }]] } }),
  ],
  questions: [
    V('Pourquoi les mathématiciens préfèrent-ils le radian au degré ?', T`Le radian relie directement l’angle à une longueur : $\ell = R\alpha$. Avec des degrés, il faudrait ajouter le coefficient $\frac{\pi}{180}$ dans toutes les formules.`),
    V('Un angle orienté peut-il avoir une mesure de $25\\pi$ ?', T`Oui : un angle orienté a une infinité de mesures, séparées par des tours complets. $25\pi = 12 \times 2\pi + \pi$ : la mesure principale est $\pi$.`),
    V('Pourquoi $\\tan\\frac{\\pi}{2}$ n’existe-t-elle pas ?', T`Parce que $\cos\frac{\pi}{2} = 0$ : on ne peut pas diviser par zéro.`),
    V('Le sinus d’un angle peut-il être égal à 1,2 ?', T`Non : le sinus est l’ordonnée d’un point d’un cercle de rayon 1, il reste compris entre $-1$ et 1.`),
  ],
  quiz: [
    Q(T`$210^\circ$ correspond à :`, T`$\frac{7\pi}{6}$ ¶ $\frac{5\pi}{4}$ ¶ $\frac{4\pi}{3}$ ¶ $\frac{7\pi}{3}$`, 0, T`$\frac{210}{180}\pi = \frac{7\pi}{6}$.`),
    Q(T`$\cos\frac{2\pi}{3}$ est égal à :`, T`$\frac12$ ¶ $-\frac12$ ¶ $\frac{\sqrt3}{2}$ ¶ $-\frac{\sqrt3}{2}$`, 1, T`$\cos\left(\pi - \frac{\pi}{3}\right) = -\cos\frac{\pi}{3} = -\frac12$.`),
    Q(T`$\sin(\pi + x)$ est égal à :`, T`$\sin x$ ¶ $\cos x$ ¶ $-\sin x$ ¶ $-\cos x$`, 2, T`Les points de $x$ et $\pi + x$ sont symétriques par rapport à $O$.`),
    Q(T`Si $x \in \left]\pi\,;\,\frac{3\pi}{2}\right[$, alors :`, T`$\cos x > 0$ et $\sin x > 0$ ¶ $\cos x < 0$ et $\sin x > 0$ ¶ $\cos x > 0$ et $\sin x < 0$ ¶ $\cos x < 0$ et $\sin x < 0$`, 3, T`Le point est en bas à gauche du cercle : ses deux coordonnées sont négatives.`),
    Q(T`$ABCD$ est un quadrilatère convexe inscrit dans un cercle et $\widehat{A} = 75^\circ$. Alors $\widehat{C}$ mesure :`, T`$75^\circ$ ¶ $150^\circ$ ¶ $105^\circ$ ¶ $115^\circ$`, 2, T`Deux angles opposés d’un quadrilatère inscrit ont pour somme $180^\circ$.`),
    Q(T`Dans un cercle de rayon 3 cm, un arc de 6 cm est intercepté par un angle de :`, T`2 rad ¶ 0,5 rad ¶ 18 rad ¶ $2^\circ$`, 0, T`$\alpha = \frac{\ell}{R} = \frac63 = 2$ radians.`),
  ],
  controles: [
    ['arc de la roue', () => [(35 * 2 * Math.PI) / 3, 73.3, 0.05]],
    ['tan 15°', () => [Math.tan(15 * rad), 2 - Math.sqrt(3), 1e-12]],
    ['angle de 36,9°', () => [Math.acos(0.8) / rad, 36.9, 0.05]],
    ['cos 41π/6', () => [Math.cos((41 * Math.PI) / 6), -Math.sqrt(3) / 2, 1e-9]],
  ],
});
