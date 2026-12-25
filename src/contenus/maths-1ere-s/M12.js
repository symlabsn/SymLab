// Mathématiques Première S, M12 : angles orientés et trigonométrie. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const rad = (d) => (d * Math.PI) / 180;
const surCercle = (d, r = 1) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];

export default chapitre('maths-1ere-s:M12', {
  source: source('chapitre M12'),
  objectifs: T`
Déterminer la mesure principale d’un angle orienté et calculer avec la relation de Chasles.
Utiliser le cercle trigonométrique et les angles associés.
Appliquer les formules d’addition, de duplication et de linéarisation.
Résoudre une équation ou une inéquation trigonométrique.
Transformer l’expression a cos x + b sin x.`,
  prerequis: T`
Radian, cercle trigonométrique, valeurs remarquables (Seconde, chapitre M3).
Produit scalaire (chapitre M11).
Équations du second degré (chapitre M1).`,
  cours: T`
## 1. Angles orientés
Le plan est **orienté** : le sens direct est le sens contraire des aiguilles d’une montre. L’angle orienté de deux vecteurs non nuls $(\vec u, \vec v)$ a une infinité de mesures, qui diffèrent d’un multiple de $2\pi$. Si $\alpha$ est l’une d’elles, on écrit :

$$(\vec u, \vec v) = \alpha \ [2\pi] \qquad \text{ou} \qquad (\vec u, \vec v) = \alpha + 2k\pi, \ k \in \mathbb Z$$

**Mesure principale** : la seule mesure qui appartient à $]-\pi\,;\,\pi]$.

**Méthode.** Pour $\dfrac{37\pi}{5}$ : on retire un nombre entier de tours. $\dfrac{37\pi}{5} = \dfrac{40\pi}{5} - \dfrac{3\pi}{5} = 4 \times 2\pi - \dfrac{3\pi}{5}$. La mesure principale est $-\dfrac{3\pi}{5}$.

**Propriétés** (modulo $2\pi$).
- **Chasles** : $(\vec u, \vec v) + (\vec v, \vec w) = (\vec u, \vec w)$.
- $(\vec v, \vec u) = -(\vec u, \vec v)$ ; $(-\vec u, \vec v) = (\vec u, \vec v) + \pi$ ; $(-\vec u, -\vec v) = (\vec u, \vec v)$.
- $\vec u$ et $\vec v$ sont colinéaires si $(\vec u, \vec v) = 0$ ou $\pi$ ; orthogonaux si $(\vec u, \vec v) = \pm\dfrac\pi2$.
- **Angle inscrit et angle au centre** : si $A$, $B$, $M$ sont sur un cercle de centre $O$, $(\overrightarrow{OA}, \overrightarrow{OB}) = 2(\overrightarrow{MA}, \overrightarrow{MB})$.

## 2. Cercle trigonométrique
À tout réel $x$ on associe le point $M$ du cercle de rayon 1 tel que $(\overrightarrow{OI}, \overrightarrow{OM}) = x$. Ses coordonnées sont $(\cos x\,;\,\sin x)$.

[[cercle]]

$$\cos^2 x + \sin^2 x = 1 \qquad \tan x = \frac{\sin x}{\cos x} \qquad 1 + \tan^2 x = \frac{1}{\cos^2 x}$$

| $x$ | 0 | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ |
|---|---|---|---|---|---|
| $\cos x$ | 1 | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | 0 |
| $\sin x$ | 0 | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | 1 |

**Angles associés** (à lire sur le cercle, par symétrie) :

| Angle | cosinus | sinus |
|---|---|---|
| $-x$ | $\cos x$ | $-\sin x$ |
| $\pi - x$ | $-\cos x$ | $\sin x$ |
| $\pi + x$ | $-\cos x$ | $-\sin x$ |
| $\dfrac\pi2 - x$ | $\sin x$ | $\cos x$ |
| $\dfrac\pi2 + x$ | $-\sin x$ | $\cos x$ |

## 3. Formules d’addition, de duplication, de linéarisation
**Addition.**

$$\cos(a - b) = \cos a\cos b + \sin a\sin b \qquad \cos(a + b) = \cos a\cos b - \sin a\sin b$$

$$\sin(a - b) = \sin a\cos b - \cos a\sin b \qquad \sin(a + b) = \sin a\cos b + \cos a\sin b$$

*D’où vient la première ?* On calcule de deux façons le produit scalaire de $\overrightarrow{OA}(\cos a\,;\,\sin a)$ et $\overrightarrow{OB}(\cos b\,;\,\sin b)$.

**Duplication** (avec $a = b$).

$$\sin 2a = 2\sin a\cos a \qquad \cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$$

**Linéarisation.**

$$\cos^2 a = \frac{1 + \cos 2a}{2} \qquad \sin^2 a = \frac{1 - \cos 2a}{2}$$

**Transformer** $a\cos x + b\sin x$. On pose $r = \sqrt{a^2 + b^2}$ ; il existe $\varphi$ tel que $\cos\varphi = \dfrac ar$ et $\sin\varphi = \dfrac br$, et :

$$a\cos x + b\sin x = r\cos(x - \varphi)$$

## 4. Équations trigonométriques
$$\cos x = \cos a \iff x = a + 2k\pi \ \text{ou}\ x = -a + 2k\pi$$

$$\sin x = \sin a \iff x = a + 2k\pi \ \text{ou}\ x = \pi - a + 2k\pi$$

$$\tan x = \tan a \iff x = a + k\pi$$

avec $k \in \mathbb Z$. L’équation $\cos x = m$ (ou $\sin x = m$) n’a pas de solution si $m > 1$ ou $m < -1$.

**Ramener à ces formes.** $\sin x = \cos\left(\dfrac\pi2 - x\right)$ ; $-\cos x = \cos(\pi - x)$ ; $-\sin x = \sin(-x)$. Une équation comme $2\cos^2 x - \cos x - 1 = 0$ se résout en posant $X = \cos x$, avec $-1 \leq X \leq 1$.

**Placer les solutions sur le cercle.** $x = a + \dfrac{2k\pi}{n}$ donne $n$ points régulièrement espacés.

## 5. Inéquations trigonométriques
On lit les solutions sur le cercle, dans un intervalle de longueur $2\pi$, puis on ajoute $2k\pi$.

**Exemple.** $\cos x \geq \dfrac12$ dans $]-\pi\,;\,\pi]$ : les points d’abscisse au moins $\dfrac12$ correspondent à $-\dfrac\pi3 \leq x \leq \dfrac\pi3$.

[[inequation]]

## 6. Erreurs fréquentes
- Écrire $\cos(a + b) = \cos a + \cos b$ : c’est faux ($a = b = 0$ donnerait $1 = 2$).
- Oublier la seconde famille de solutions, ou les $2k\pi$.
- Mélanger degrés et radians à la calculatrice.
- Dans $\cos 2x = \cos a$, oublier de diviser $2k\pi$ par 2 : on obtient $x = \pm\dfrac a2 + k\pi$.`.replace('($a = b = 0$ donnerait $1 = 2$)', '(essayer avec $a = b = 0$ : le premier membre vaut 1, le second 2)'),
  figures: {
    cercle: { titre: T`Cercle trigonométrique et angles associés à $x$ : $\pi - x$, $\pi + x$ et $-x$.`, vue: [-1.6, 1.6, -1.45, 1.45], l: 380, objets: [['cer', 0, 0, 1, { c: 'b' }], ['vec', -1.4, 0, 1.5, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, -1.35, 0, 1.4, '', { c: 'n', e: 1.4 }], ['poly', [surCercle(35), surCercle(145), surCercle(215), surCercle(325)], { c: 'g', f: null, t: 1 }], ['seg', 0, 0, ...surCercle(35), { c: 'r' }], ['pt', ...surCercle(35), 'x', 'e', { c: 'r' }], ['pt', ...surCercle(145), 'π − x', 'no', { c: 'o' }], ['pt', ...surCercle(215), 'π + x', 'so', { c: 'v' }], ['pt', ...surCercle(325), '−x', 'e', { c: 'b' }], ['pt', Math.cos(rad(35)), 0, 'cos x', 'so', { c: 'n' }], ['pt', 0, Math.sin(rad(35)), 'sin x', 'o', { c: 'n' }], ['pt', 1, 0, 'I', 'se']] },
    inequation: { titre: T`$\cos x \geq \dfrac12$ : l’arc rouge, de $-\dfrac\pi3$ à $\dfrac\pi3$.`, vue: [-1.5, 1.7, -1.35, 1.35], l: 340, objets: [['cer', 0, 0, 1, { c: 'g' }], ['vec', -1.4, 0, 1.6, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, -1.3, 0, 1.3, '', { c: 'n', e: 1.4 }], ['arc', 0, 0, 1, -60, 60, '', { c: 'r', e: 4 }], ['seg', 0.5, -1.2, 0.5, 1.2, { t: 1, c: 'b' }], ['pt', ...surCercle(60), 'π/3', 'ne', { c: 'r' }], ['pt', ...surCercle(-60), '−π/3', 'se', { c: 'r' }], ['pt', 0.5, 0, '1/2', 'so', { c: 'b' }]] },
  },
  essentiel: [
    ['d', 'Mesure principale', T`La mesure de l’angle orienté qui appartient à $]-\pi\,;\,\pi]$.`],
    ['f', 'Addition', T`$\cos(a + b) = \cos a\cos b - \sin a\sin b$ ; $\sin(a + b) = \sin a\cos b + \cos a\sin b$`],
    ['f', 'Duplication', T`$\sin 2a = 2\sin a\cos a$ ; $\cos 2a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$`],
    ['p', 'Équations', T`$\cos x = \cos a$ : $x = \pm a + 2k\pi$. $\sin x = \sin a$ : $x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$.`],
    ['f', 'a cos x + b sin x', T`$= \sqrt{a^2 + b^2}\,\cos(x - \varphi)$`],
  ],
  exemples: [
    X('Valeurs exactes', T`Calculer $\cos\dfrac{\pi}{12}$ et $\sin\dfrac{\pi}{12}$ en remarquant que $\dfrac{\pi}{12} = \dfrac\pi3 - \dfrac\pi4$.`,
      T`$\cos\dfrac{\pi}{12} = \cos\dfrac\pi3\cos\dfrac\pi4 + \sin\dfrac\pi3\sin\dfrac\pi4 = \dfrac12 \times \dfrac{\sqrt2}{2} + \dfrac{\sqrt3}{2} \times \dfrac{\sqrt2}{2}$. ¶ $\sin\dfrac{\pi}{12} = \sin\dfrac\pi3\cos\dfrac\pi4 - \cos\dfrac\pi3\sin\dfrac\pi4$.`,
      T`$\cos\dfrac{\pi}{12} = \dfrac{\sqrt6 + \sqrt2}{4} \approx 0{,}966$ et $\sin\dfrac{\pi}{12} = \dfrac{\sqrt6 - \sqrt2}{4} \approx 0{,}259$.`),
    X('Une équation du second degré en cosinus', T`Résoudre dans $]-\pi\,;\,\pi]$ : $2\cos^2 x - 3\cos x + 1 = 0$.`,
      T`$X = \cos x$ : $2X^2 - 3X + 1 = 0$, $\Delta = 1$, $X = 1$ ou $X = \dfrac12$. ¶ $\cos x = 1$ : $x = 0$. ¶ $\cos x = \dfrac12 = \cos\dfrac\pi3$ : $x = \dfrac\pi3$ ou $x = -\dfrac\pi3$.`,
      T`$S = \left\{-\dfrac\pi3\,;\,0\,;\,\dfrac\pi3\right\}$.`),
    X('Utiliser a cos x + b sin x', T`Résoudre dans $\mathbb R$ : $\cos x + \sqrt3\sin x = \sqrt2$.`,
      T`$r = \sqrt{1 + 3} = 2$ ; $\cos\varphi = \dfrac12$ et $\sin\varphi = \dfrac{\sqrt3}{2}$ : $\varphi = \dfrac\pi3$. ¶ $2\cos\left(x - \dfrac\pi3\right) = \sqrt2$, soit $\cos\left(x - \dfrac\pi3\right) = \cos\dfrac\pi4$. ¶ $x - \dfrac\pi3 = \pm\dfrac\pi4 + 2k\pi$.`,
      T`$x = \dfrac{7\pi}{12} + 2k\pi$ ou $x = \dfrac{\pi}{12} + 2k\pi$, avec $k \in \mathbb Z$.`),
  ],
  exercices: [
    C(1, T`La mesure principale de $\dfrac{23\pi}{4}$ est :`, T`$\dfrac{\pi}{4}$ ¶ $-\dfrac{\pi}{4}$ ¶ $\dfrac{3\pi}{4}$ ¶ $-\dfrac{3\pi}{4}$`, 1, T`$\dfrac{23\pi}{4} = 6\pi - \dfrac\pi4$.`),
    N(1, T`On sait que $\sin a = 0{,}6$ et que $a \in \left[\dfrac\pi2\,;\,\pi\right]$. Calculer $\cos a$.`, -0.8, T`$\cos^2 a = 1 - 0{,}36 = 0{,}64$ ; dans cet intervalle, le cosinus est négatif : $-0{,}8$.`, { calc: () => -Math.sqrt(1 - 0.36) }),
    N(1, T`Avec les mêmes données ($\sin a = 0{,}6$, $\cos a = -0{,}8$), calculer $\sin 2a$.`, -0.96, T`$2 \times 0{,}6 \times (-0{,}8) = -0{,}96$.`, { calc: () => 2 * 0.6 * -0.8 }),
    C(1, T`$\cos(\pi + x) + \cos(-x)$ est égal à :`, T`$2\cos x$ ¶ 0 ¶ $-2\cos x$ ¶ 1`, 1, T`$-\cos x + \cos x$.`),
    L(1, T`$ABC$ est un triangle équilatéral de sens direct. Donner la mesure principale de :

1. $(\overrightarrow{AB}, \overrightarrow{AC})$
2. $(\overrightarrow{AB}, \overrightarrow{BC})$
3. $(\overrightarrow{CA}, \overrightarrow{BC})$`,
      T`$\dfrac\pi3$. ¶ $(\overrightarrow{AB}, \overrightarrow{BC}) = (\overrightarrow{BA}, \overrightarrow{BC}) + \pi = -\dfrac\pi3 + \pi = \dfrac{2\pi}{3}$. ¶ $(\overrightarrow{CA}, \overrightarrow{BC}) = (\overrightarrow{CA}, \overrightarrow{CB}) + \pi = \dfrac\pi3 + \pi$, de mesure principale $-\dfrac{2\pi}{3}$.`),
    N(2, T`Combien l’équation $\sin 3x = \dfrac12$ a-t-elle de solutions dans $[0\,;\,2\pi[$ ?`, 6, T`$3x = \dfrac\pi6 + 2k\pi$ ou $3x = \dfrac{5\pi}{6} + 2k\pi$. ¶ $x = \dfrac{\pi}{18} + \dfrac{2k\pi}{3}$ ou $x = \dfrac{5\pi}{18} + \dfrac{2k\pi}{3}$ : 3 points par famille.`, { calc: () => { let n = 0; for (let k = 0; k < 3; k += 1) n += 2; return n; } }),
    L(2, T`Résoudre dans $\mathbb R$, puis donner les solutions dans $]-\pi\,;\,\pi]$ :

1. $\cos 2x = \cos\left(x + \dfrac\pi3\right)$
2. $\sin x = -\dfrac{\sqrt2}{2}$
3. $\sin 2x = \cos x$`,
      T`$x = \dfrac\pi3 + 2k\pi$ ou $3x = -\dfrac\pi3 + 2k\pi$, soit $x = -\dfrac\pi9 + \dfrac{2k\pi}{3}$ : $\dfrac\pi3$, $-\dfrac\pi9$, $\dfrac{5\pi}{9}$, $-\dfrac{7\pi}{9}$. ¶ $x = -\dfrac\pi4 + 2k\pi$ ou $x = \dfrac{5\pi}{4} + 2k\pi$ : $-\dfrac\pi4$, $-\dfrac{3\pi}{4}$. ¶ $2\sin x\cos x - \cos x = \cos x(2\sin x - 1) = 0$ : $\cos x = 0$ ou $\sin x = \dfrac12$ : $\dfrac\pi2$, $-\dfrac\pi2$, $\dfrac\pi6$, $\dfrac{5\pi}{6}$.`),
    L(2, T`Démontrer les égalités suivantes (là où elles ont un sens) :

1. $(\cos x + \sin x)^2 = 1 + \sin 2x$
2. $\dfrac{1 - \cos 2x}{\sin 2x} = \tan x$
3. $\cos^4 x - \sin^4 x = \cos 2x$`,
      T`$\cos^2 x + 2\sin x\cos x + \sin^2 x = 1 + \sin 2x$. ¶ $\dfrac{2\sin^2 x}{2\sin x\cos x} = \dfrac{\sin x}{\cos x}$. ¶ $(\cos^2 x + \sin^2 x)(\cos^2 x - \sin^2 x) = 1 \times \cos 2x$.`),
    L(2, T`Résoudre dans $[0\,;\,2\pi[$ :

1. $\sin x > \dfrac12$
2. $2\cos x + \sqrt3 \leq 0$
3. $\tan x \geq 1$`,
      T`$\left]\dfrac\pi6\,;\,\dfrac{5\pi}{6}\right[$. ¶ $\cos x \leq -\dfrac{\sqrt3}{2}$ : $\left[\dfrac{5\pi}{6}\,;\,\dfrac{7\pi}{6}\right]$. ¶ $\left[\dfrac\pi4\,;\,\dfrac\pi2\right[\ \cup\ \left[\dfrac{5\pi}{4}\,;\,\dfrac{3\pi}{2}\right[$.`),
    L(3, T`Soit $f(x) = 2\cos^2 x + 2\sqrt3\sin x\cos x$.

1. Exprimer $f(x)$ en fonction de $\cos 2x$ et $\sin 2x$.
2. Montrer que $f(x) = 1 + 2\cos\left(2x - \dfrac\pi3\right)$.
3. Donner le maximum et le minimum de $f$ et les valeurs de $x$ où ils sont atteints.
4. Résoudre $f(x) = 2$ dans $]-\pi\,;\,\pi]$.`,
      T`$f(x) = 1 + \cos 2x + \sqrt3\sin 2x$. ¶ $\cos 2x + \sqrt3\sin 2x = 2\left(\dfrac12\cos 2x + \dfrac{\sqrt3}{2}\sin 2x\right) = 2\cos\left(2x - \dfrac\pi3\right)$. ¶ Maximum 3 pour $x = \dfrac\pi6 + k\pi$ ; minimum $-1$ pour $x = \dfrac{2\pi}{3} + k\pi$. ¶ $\cos\left(2x - \dfrac\pi3\right) = \dfrac12$ : $2x - \dfrac\pi3 = \pm\dfrac\pi3 + 2k\pi$, donc $x = \dfrac\pi3 + k\pi$ ou $x = k\pi$. Dans l’intervalle : $-\dfrac{2\pi}{3}$, $0$, $\dfrac\pi3$, $\pi$.`),
    L(3, T`**La durée du jour.** À Dakar, on modélise la durée du jour, en heures, par $D(n) = 12{,}15 + 0{,}8\cos\left(\dfrac{2\pi(n - 172)}{365}\right)$, où $n$ est le numéro du jour dans l’année (le 21 juin est le jour 172).

1. Donner la durée maximale et la durée minimale, et les jours correspondants.
2. Pendant combien de jours par an la durée du jour dépasse-t-elle 12,55 h ?
3. À quelles dates la durée du jour change-t-elle le plus vite ? Que dit-on de ces périodes ?`,
      T`Maximum $12{,}95$ h (12 h 57 min) le jour 172 ; minimum $11{,}35$ h (11 h 21 min) une demi-année plus tard, vers le jour 354, soit autour du 21 décembre. ¶ $0{,}8\cos(\dots) > 0{,}4$, soit un cosinus supérieur à $\dfrac12$ : l’angle est entre $-\dfrac\pi3$ et $\dfrac\pi3$, donc $n - 172$ entre $-\dfrac{365}{6}$ et $\dfrac{365}{6}$ : environ **122 jours**. ¶ Quand le cosinus s’annule : $n - 172 = \pm\dfrac{365}{4}$, vers les jours 81 (22 mars) et 263 (20 septembre) : ce sont les **équinoxes**.`),
  ],
  questions: [
    V(T`Pourquoi $\cos x = 1{,}5$ n’a-t-elle pas de solution ?`, 'Le cosinus est l’abscisse d’un point du cercle de rayon 1 : il est toujours compris entre −1 et 1.'),
    V('À quoi sert de linéariser ?', T`À remplacer un carré par une expression du premier degré en $\cos 2x$, plus facile à étudier, à dériver ou à intégrer (en Terminale).`),
    V(T`Comment retrouver $\sin(a - b)$ à partir de $\sin(a + b)$ ?`, T`On remplace $b$ par $-b$ : le cosinus ne change pas, le sinus change de signe.`),
    V('Pourquoi dit-on « modulo 2π » ?', 'Après un tour complet, on retrouve le même point du cercle : les mesures qui diffèrent d’un nombre entier de tours désignent le même angle.'),
  ],
  quiz: [
    Q(T`$\cos 2a$ est égal à :`, T`$2\cos a$ ¶ $2\cos^2 a - 1$ ¶ $1 - \sin^2 a$ ¶ $2\sin a\cos a$`, 1, 'Formule de duplication.'),
    Q(T`$\sin(\pi - x)$ est égal à :`, T`$\sin x$ ¶ $-\sin x$ ¶ $\cos x$ ¶ $-\cos x$`, 0, 'Les deux points ont la même ordonnée.'),
    Q(T`Les solutions de $\cos x = \cos\dfrac\pi5$ sont :`, T`$\dfrac\pi5 + k\pi$ ¶ $\pm\dfrac\pi5 + 2k\pi$ ¶ $\dfrac\pi5 + 2k\pi$ ou $\dfrac{4\pi}{5} + 2k\pi$ ¶ $\dfrac\pi5$ seulement`, 1, 'Deux points symétriques par rapport à l’axe des abscisses.'),
    Q(T`$3\cos x + 4\sin x$ a pour maximum :`, T`7 ¶ 5 ¶ 4 ¶ 1`, 1, T`$\sqrt{9 + 16} = 5$.`),
    Q(T`Si $(\vec u, \vec v) = \dfrac\pi4$, alors $(\vec v, -\vec u)$ vaut, modulo $2\pi$ :`, T`$-\dfrac\pi4$ ¶ $\dfrac{3\pi}{4}$ ¶ $\dfrac{5\pi}{4}$ ¶ $\dfrac\pi4$`, 1, T`$-\dfrac\pi4 + \pi$.`),
  ],
  controles: [
    ['π/12', () => [Math.cos(Math.PI / 12), (Math.sqrt(6) + Math.sqrt(2)) / 4, 1e-12]],
    ['équation 1', () => [Math.PI / 3, -Math.PI / 9, (5 * Math.PI) / 9, (-7 * Math.PI) / 9].every((x) => Math.abs(Math.cos(2 * x) - Math.cos(x + Math.PI / 3)) < 1e-12)],
    ['f(x) = 2', () => [(-2 * Math.PI) / 3, 0, Math.PI / 3, Math.PI].every((x) => Math.abs(2 * Math.cos(x) ** 2 + 2 * Math.sqrt(3) * Math.sin(x) * Math.cos(x) - 2) < 1e-12)],
    ['jours', () => [365 / 3, 122, 0.5]],
    ['cos x + √3 sin x', () => [(7 * Math.PI) / 12, Math.PI / 12].every((x) => Math.abs(Math.cos(x) + Math.sqrt(3) * Math.sin(x) - Math.sqrt(2)) < 1e-12)],
  ],
});
