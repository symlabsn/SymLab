// Exercices de mathématiques des sujets blancs n° 3 à 5 du BAC S1 et S2.
// Barème officiel : S1, deux exercices de 5 points et un problème de 10 ; S2, 6 + 4 + 10.
import { bac, md, nombre, ouverte, S1S2 } from './commun.js';
import { graphe, schema } from './figures.js';

const { log, exp, cos, sin, PI, SQRT2 } = Math;
const s1 = bac('maths', ['S1']);
const s2 = bac('maths', ['S2']);
const s12 = bac('maths', S1S2);

export const BAC_MATHS_SUJETS = [
  // ---------- S1 : exercices de 5 points ----------
  s1('produit-mixte', 'Tétraèdre, plan et sphère', ['GE'], {
    duree: 45,
    statement: md`L’espace est muni d’un repère orthonormal direct $(O\,;\,\vec\imath,\,\vec\jmath,\,\vec k)$. On donne les points $A(1\,;\,0\,;\,0)$, $B(0\,;\,2\,;\,0)$, $C(0\,;\,0\,;\,3)$ et $D(7\,;\,1\,;\,5)$.`,
    questions: [
      ouverte('1a', 0.75, md`Calculer les coordonnées du vecteur $\vec n = \overrightarrow{AB} \wedge \overrightarrow{AC}$.`,
        md`$\overrightarrow{AB}(-1\,;\,2\,;\,0)$ et $\overrightarrow{AC}(-1\,;\,0\,;\,3)$.

$\vec n\,\big(2 \times 3 - 0 \times 0\ ;\ 0 \times (-1) - (-1) \times 3\ ;\ (-1) \times 0 - 2 \times (-1)\big)$, soit $\vec n(6\,;\,3\,;\,2)$.`),
      nombre('1b', 0.5, md`En déduire l’aire du triangle $ABC$.`, [3.5, 'u.a.'],
        md`$\|\vec n\| = \sqrt{36 + 9 + 4} = 7$, donc l’aire vaut $\dfrac12\,\|\overrightarrow{AB} \wedge \overrightarrow{AC}\| = \dfrac72$.`),
      ouverte('2', 0.75, md`Déterminer une équation cartésienne du plan $(ABC)$.`,
        md`$\vec n$ est normal au plan : $6(x - 1) + 3y + 2z = 0$, soit $6x + 3y + 2z - 6 = 0$. Les coordonnées de $B$ et de $C$ vérifient cette équation.`),
      nombre('3', 1, md`Calculer le produit mixte $(\overrightarrow{AB} \wedge \overrightarrow{AC}) \cdot \overrightarrow{AD}$, puis le volume du tétraèdre $ABCD$ (arrondi au centième).`, [8.17, 'u.v.', 0.006, 'Volume'],
        md`$\overrightarrow{AD}(6\,;\,1\,;\,5)$ : le produit mixte vaut $6 \times 6 + 3 \times 1 + 2 \times 5 = 49$. Il n’est pas nul : les quatre points ne sont pas coplanaires.

$V = \dfrac16 \times |49| = \dfrac{49}{6} \approx 8{,}17$ unités de volume.`),
      ouverte('4', 1.25, md`Soit $\Delta$ la droite passant par $D$ et perpendiculaire au plan $(ABC)$. Donner une représentation paramétrique de $\Delta$, puis les coordonnées de son point d’intersection $H$ avec le plan $(ABC)$.`,
        md`$\Delta$ est dirigée par $\vec n$ : $x = 7 + 6t$, $y = 1 + 3t$, $z = 5 + 2t$, avec $t \in \mathbb R$.

On remplace dans l’équation du plan : $6(7 + 6t) + 3(1 + 3t) + 2(5 + 2t) - 6 = 49 + 49t = 0$, donc $t = -1$ et $H(1\,;\,-2\,;\,3)$.`),
      ouverte('5', 0.75, md`Déterminer une équation de la sphère de centre $D$ tangente au plan $(ABC)$.`,
        md`Son rayon est la distance de $D$ au plan : $DH = \|\vec n\| = 7$ (on retrouve $\dfrac{|49|}{7} = 7$).

Équation : $(x - 7)^2 + (y - 1)^2 + (z - 5)^2 = 49$. Le point de contact est $H$.`),
    ],
  }),

  s1('courbe-parametree', 'Une courbe en forme de huit', ['CP', 'INT'], {
    duree: 50,
    statement: md`Le plan est muni d’un repère orthonormal $(O\,;\,\vec\imath,\,\vec\jmath)$ d’unité graphique 4 cm. $(\Gamma)$ est la courbe de représentation paramétrique
$$\begin{cases} x(t) = \cos t \\ y(t) = \sin 2t \end{cases} \qquad t \in \mathbb R.$$`,
    questions: [
      ouverte('1', 1.25, md`Comparer les points $M(t + 2\pi)$, $M(-t)$ et $M(\pi - t)$ au point $M(t)$. En déduire qu’il suffit d’étudier $x$ et $y$ sur $\left[0\,;\,\dfrac{\pi}{2}\right]$.`,
        md`- $M(t + 2\pi) = M(t)$ : un intervalle de longueur $2\pi$ suffit, par exemple $[-\pi\,;\,\pi]$.
- $x(-t) = x(t)$ et $y(-t) = -y(t)$ : $M(-t)$ est le symétrique de $M(t)$ par rapport à l’axe des abscisses. On étudie sur $[0\,;\,\pi]$.
- $x(\pi - t) = -x(t)$ et $y(\pi - t) = \sin(2\pi - 2t) = -y(t)$ : $M(\pi - t)$ est le symétrique de $M(t)$ par rapport à $O$. On étudie sur $\left[0\,;\,\dfrac{\pi}{2}\right]$.`),
      ouverte('2', 1.25, md`Étudier les variations de $x$ et de $y$ sur $\left[0\,;\,\dfrac{\pi}{2}\right]$ et dresser un tableau commun.`,
        md`$x'(t) = -\sin t \le 0$ et $y'(t) = 2\cos 2t$, positif sur $\left[0\,;\,\dfrac\pi4\right]$ puis négatif.

| $t$ | $0$ | | $\dfrac{\pi}{4}$ | | $\dfrac{\pi}{2}$ |
|---|---|---|---|---|---|
| $x'(t)$ | $0$ | − | − | − | $-1$ |
| $x(t)$ | $1$ | ↘ | $\dfrac{\sqrt2}{2}$ | ↘ | $0$ |
| $y'(t)$ | $2$ | + | $0$ | − | $-2$ |
| $y(t)$ | $0$ | ↗ | $1$ | ↘ | $0$ |`),
      ouverte('3', 0.75, md`Préciser les tangentes à $(\Gamma)$ aux points de paramètres $0$, $\dfrac{\pi}{4}$ et $\dfrac{\pi}{2}$.`,
        md`En $t = 0$, le vecteur dérivé est $(0\,;\,2)$ : tangente **verticale** au point $(1\,;\,0)$.

En $t = \dfrac{\pi}{4}$, il est $\left(-\dfrac{\sqrt2}{2}\,;\,0\right)$ : tangente **horizontale** au point $\left(\dfrac{\sqrt2}{2}\,;\,1\right)$.

En $t = \dfrac{\pi}{2}$, il est $(-1\,;\,-2)$ : tangente de pente $2$ au point $O$.`),
      ouverte('4', 0.75, md`Tracer $(\Gamma)$.`,
        md`On trace l’arc obtenu pour $t \in \left[0\,;\,\dfrac{\pi}{2}\right]$, puis ses symétriques par rapport à $O$ et à l’axe des abscisses.`,
        { figureCorrige: graphe('Courbe fermée en forme de huit couché, passant deux fois par l’origine, comprise entre les abscisses −1 et 1', {
          x: { min: -1.25, max: 1.25, pas: 0.25, nom: 'x' }, y: { min: -1.25, max: 1.25, pas: 0.25, nom: 'y' }, w: 420, h: 416,
          series: [{ pts: Array.from({ length: 121 }, (_, i) => (i * PI) / 60).map((t) => [cos(t), sin(2 * t)]), style: 'a' }],
          points: [{ x: 1, y: 0, nom: 't = 0', dy: 16 }, { x: SQRT2 / 2, y: 1, nom: 't = π/4', dx: 0, dy: -8 }],
        }) }),
      nombre('5', 1, md`Montrer que l’arc correspondant à $t \in \left[0\,;\,\dfrac{\pi}{2}\right]$ a pour équation $y = 2x\sqrt{1 - x^2}$, puis calculer l’aire totale, en cm², de la surface limitée par $(\Gamma)$ (arrondie au dixième).`, [42.7, 'cm²', 0.06, 'Aire'],
        md`$y = \sin 2t = 2\sin t\cos t$ et, sur cet intervalle, $\sin t = \sqrt{1 - \cos^2 t} = \sqrt{1 - x^2}$ : $y = 2x\sqrt{1 - x^2}$.

$\displaystyle\int_0^1 2x\sqrt{1 - x^2}\,dx = \left[-\dfrac23(1 - x^2)^{3/2}\right]_0^1 = \dfrac23$.

Par symétrie, l’aire totale est $4 \times \dfrac23 = \dfrac83$ unités d’aire. Une unité d’aire vaut $16$ cm² : $\mathcal A = \dfrac{128}{3} \approx 42{,}7$ cm².`),
    ],
  }),

  s1('systeme-numeration', 'Un nombre mystère et ses écritures', ['SYS', 'ARI'], {
    duree: 45,
    statement: md`Un entier $N$ s’écrit $\overline{abc}$ en base dix. On sait que :

- la somme de ses trois chiffres est 15 ;
- le nombre $\overline{cba}$, obtenu en lisant $N$ à l’envers, dépasse $N$ de 198 ;
- la somme du chiffre des centaines et du chiffre des dizaines dépasse de 1 le chiffre des unités.`,
    questions: [
      ouverte('1', 1, md`Montrer que $(a\,;\,b\,;\,c)$ est solution du système $\begin{cases} a + b + c = 15 \\ -a + c = 2 \\ a + b - c = 1 \end{cases}$`,
        md`La première et la troisième équations traduisent directement l’énoncé.

$\overline{cba} - \overline{abc} = (100c + 10b + a) - (100a + 10b + c) = 99(c - a) = 198$, donc $c - a = 2$.`),
      nombre('2', 1.25, md`Résoudre ce système par la méthode du pivot de Gauss et donner $N$.`, [537, null, 0, 'N'],
        md`On ajoute $L_1$ à $L_2$ et on retranche $L_1$ de $L_3$ :

$\begin{cases} a + b + c = 15 \\ b + 2c = 17 \\ -2c = -14 \end{cases}$

D’où $c = 7$, puis $b = 17 - 14 = 3$ et $a = 15 - 3 - 7 = 5$. Donc $N = 537$. Vérification : $735 - 537 = 198$.`),
      nombre('3a', 0.75, md`Écrire $N$ en base huit (donner la suite des chiffres).`, [1031, null, 0, 'N en base huit'],
        md`Divisions successives par 8 : $537 = 8 \times 67 + 1$ ; $67 = 8 \times 8 + 3$ ; $8 = 8 \times 1 + 0$ ; $1 = 8 \times 0 + 1$.

On lit les restes du dernier au premier : $537 = \overline{1031}^{\,8}$. Vérification : $512 + 0 + 24 + 1 = 537$.`),
      nombre('3b', 0.75, md`En déduire l’écriture de $N$ en base deux.`, [1000011001, null, 0, 'N en base deux'],
        md`Chaque chiffre de base huit s’écrit avec trois chiffres de base deux : $1 \to 001$, $0 \to 000$, $3 \to 011$, $1 \to 001$.

$537 = \overline{1\,000\,011\,001}^{\,2}$, soit $512 + 16 + 8 + 1$.`),
      nombre('4', 1.25, md`Déterminer le reste de la division euclidienne de $537^{2026}$ par 7.`, [2, null, 0, 'reste'],
        md`$537 = 7 \times 76 + 5$, donc $537 \equiv 5\ [7]$.

Les puissances de 5 modulo 7 sont : $5,\ 4,\ 6,\ 2,\ 3,\ 1$. Donc $5^6 \equiv 1\ [7]$.

$2026 = 6 \times 337 + 4$, donc $537^{2026} \equiv 5^4 \equiv 2\ [7]$. Le reste est **2**.`),
    ],
  }),

  s1('ellipse-jardinier', 'L’ellipse du jardinier', ['GP'], {
    duree: 45,
    statement: md`Le plan est muni d’un repère orthonormal $(O\,;\,\vec\imath,\,\vec\jmath)$, l’unité étant le mètre. Un massif de fleurs de la place de l’Indépendance est limité par la courbe
$$(\mathcal E) : 9x^2 + 25y^2 - 36x - 150y + 36 = 0.$$`,
    questions: [
      ouverte('1', 1, md`Déterminer l’équation réduite de $(\mathcal E)$. Préciser sa nature et son centre $\Omega$.`,
        md`$9(x^2 - 4x) + 25(y^2 - 6y) + 36 = 9(x - 2)^2 - 36 + 25(y - 3)^2 - 225 + 36$.

L’équation devient $9(x - 2)^2 + 25(y - 3)^2 = 225$, soit $\dfrac{(x - 2)^2}{25} + \dfrac{(y - 3)^2}{9} = 1$. C’est une **ellipse** de centre $\Omega(2\,;\,3)$.`),
      nombre('2', 1, md`Déterminer les foyers $F$ et $F'$ et calculer l’excentricité $e$.`, [0.8, null, 0, 'e'],
        md`$a = 5$, $b = 3$ et $c = \sqrt{a^2 - b^2} = 4$. Le grand axe est parallèle à $(Ox)$ : $F(6\,;\,3)$ et $F'(-2\,;\,3)$. Excentricité : $e = \dfrac{c}{a} = 0{,}8$.`),
      ouverte('3', 0.75, md`Tracer $(\mathcal E)$ en plaçant ses sommets et ses foyers.`,
        md`Sommets : $(7\,;\,3)$, $(-3\,;\,3)$, $(2\,;\,6)$ et $(2\,;\,0)$. L’axe des abscisses est tangent à l’ellipse au point $(2\,;\,0)$.`,
        { figureCorrige: graphe('Ellipse de centre Ω (2 ; 3), de demi-axes 5 et 3, avec ses foyers F et F′ et la tangente au point P', {
          x: { min: -4, max: 9, pas: 1, nom: 'x (m)' }, y: { min: -1, max: 8, pas: 1, nom: 'y (m)' }, w: 484, h: 352,
          series: [{ pts: Array.from({ length: 121 }, (_, i) => (i * PI) / 60).map((t) => [2 + 5 * cos(t), 3 + 3 * sin(t)]), style: 'a' }, { f: (x) => 3 + 5 * (1 - (4 * (x - 2)) / 25), de: 2.5, a: 9, style: 'b' }],
          points: [{ x: 6, y: 3, nom: 'F' }, { x: -2, y: 3, nom: 'F′' }, { x: 2, y: 3, nom: 'Ω' }, { x: 6, y: 4.8, nom: 'P' }],
        }) }),
      ouverte('4', 1.25, md`Vérifier que le point $P(6\,;\,4{,}8)$ est sur $(\mathcal E)$, puis déterminer une équation de la tangente à $(\mathcal E)$ en $P$.`,
        md`$\dfrac{(6 - 2)^2}{25} + \dfrac{(4{,}8 - 3)^2}{9} = \dfrac{16}{25} + \dfrac{3{,}24}{9} = 0{,}64 + 0{,}36 = 1$ : $P$ est sur l’ellipse.

La tangente en $P$ a pour équation $\dfrac{4(x - 2)}{25} + \dfrac{1{,}8(y - 3)}{9} = 1$, soit $4(x - 2) + 5(y - 3) = 25$, c’est-à-dire $4x + 5y - 48 = 0$.`),
      nombre('5', 1, md`Pour tracer le massif, le jardinier plante deux piquets en $F$ et en $F'$. Il passe autour une corde fermée, la tend avec un bâton et tourne autour des piquets. Quelle doit être la longueur de la corde ? Justifier.`, [18, 'm'],
        md`Pour tout point $M$ de l’ellipse, $MF + MF' = 2a = 10$ m. La corde fermée fait le tour du triangle $MFF'$ : sa longueur est $MF + MF' + FF' = 2a + 2c = 10 + 8 = 18$ m.`),
    ],
  }),

  s1('lampes-solaires', 'Contrôle de lampes solaires', ['PRO'], {
    duree: 45,
    statement: md`Une entreprise de Diamniadio assemble des lampes solaires sur deux chaînes. La chaîne $A$ produit 60 % des lampes et 2 % de ses lampes sont défectueuses. La chaîne $B$ produit le reste et 5 % de ses lampes sont défectueuses. On choisit une lampe au hasard dans la production.`,
    questions: [
      nombre('1', 1, md`Calculer la probabilité que la lampe soit défectueuse.`, [0.032],
        md`Formule des probabilités totales : $p(D) = 0{,}6 \times 0{,}02 + 0{,}4 \times 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$.`),
      nombre('2', 0.75, md`La lampe est défectueuse. Calculer la probabilité qu’elle vienne de la chaîne $B$.`, [0.625],
        md`$p_D(B) = \dfrac{p(B \cap D)}{p(D)} = \dfrac{0{,}020}{0{,}032} = 0{,}625$.`),
      nombre('3a', 1, md`On prélève 20 lampes au hasard ; la production est assez grande pour assimiler ce prélèvement à un tirage avec remise. $X$ est le nombre de lampes défectueuses du lot. Quelle est la loi de $X$ ? Calculer son espérance.`, [0.64, null, 0, 'E(X)'],
        md`On répète 20 fois, de façon indépendante, une épreuve à deux issues de probabilité $0{,}032$ : $X$ suit la **loi binomiale** de paramètres $n = 20$ et $p = 0{,}032$. $E(X) = np = 0{,}64$.`),
      nombre('3b', 0.75, md`Calculer la probabilité que le lot ne contienne aucune lampe défectueuse (arrondie au millième).`, [0.522, null, 0.0006],
        md`$p(X = 0) = 0{,}968^{20} \approx 0{,}522$.`),
      nombre('3c', 0.75, md`Calculer la probabilité que le lot contienne au moins deux lampes défectueuses (arrondie au millième).`, [0.133, null, 0.0015],
        md`$p(X \ge 2) = 1 - p(X = 0) - p(X = 1) = 1 - 0{,}968^{20} - 20 \times 0{,}032 \times 0{,}968^{19} \approx 1 - 0{,}522 - 0{,}345 = 0{,}133$.`),
      nombre('4', 0.75, md`Combien de lampes faut-il prélever au minimum pour que la probabilité d’en trouver au moins une défectueuse soit supérieure ou égale à 0,9 ?`, [71, 'lampes'],
        md`On cherche $1 - 0{,}968^n \ge 0{,}9$, soit $0{,}968^n \le 0{,}1$. Comme $\ln 0{,}968 < 0$ : $n \ge \dfrac{\ln 0{,}1}{\ln 0{,}968} \approx 70{,}8$. Il faut au moins **71 lampes**.`),
    ],
  }),

  s1('codage-affine', 'Un message codé', ['ARI'], {
    duree: 45,
    statement: md`Chaque lettre de l’alphabet est remplacée par son rang $x$ : A donne 0, B donne 1, …, Z donne 25. On code $x$ par l’entier $y$ tel que $0 \le y \le 25$ et $y \equiv 7x + 5\ [26]$, puis on remplace $y$ par la lettre de rang $y$.`,
    questions: [
      ouverte('1', 0.5, md`Coder la lettre S.`,
        md`S a pour rang 18 : $7 \times 18 + 5 = 131 = 26 \times 5 + 1$. Donc $y = 1$ : la lettre S est codée **B**.`),
      ouverte('2', 1.25, md`Résoudre dans $\mathbb Z^2$ l’équation $7u - 26v = 1$.`,
        md`$7 \times 15 - 26 \times 4 = 105 - 104 = 1$ : $(15\,;\,4)$ est une solution particulière.

Par différence, $7(u - 15) = 26(v - 4)$. $26$ divise $7(u - 15)$ et est premier avec 7 : d’après le théorème de Gauss, $26$ divise $u - 15$.

Les solutions sont les couples $(15 + 26k\,;\,4 + 7k)$, avec $k \in \mathbb Z$.`),
      ouverte('3', 1, md`En déduire que $y \equiv 7x + 5\ [26]$ équivaut à $x \equiv 15y + 3\ [26]$.`,
        md`D’après la question 2, $15 \times 7 \equiv 1\ [26]$. Si $y \equiv 7x + 5$, alors $15y \equiv 105x + 75 \equiv x + 75\ [26]$, donc $x \equiv 15y - 75 \equiv 15y + 3\ [26]$, car $-75 + 78 = 3$.

Réciproquement, si $x \equiv 15y + 3$, alors $7x + 5 \equiv 105y + 26 \equiv y\ [26]$.`),
      ouverte('4', 1.25, md`Décoder le mot AFXFU.`,
        md`| Lettre | A | F | X | F | U |
|---|---|---|---|---|---|
| $y$ | 0 | 5 | 23 | 5 | 20 |
| $15y + 3$ | 3 | 78 | 348 | 78 | 303 |
| reste modulo 26 | 3 | 0 | 10 | 0 | 17 |
| lettre | D | A | K | A | R |

Le mot est **DAKAR**.`),
      ouverte('5', 1, md`Un élève propose le codage $y \equiv 13x + 5\ [26]$. Montrer que les lettres A et C ont le même code. Pourquoi ce codage est-il mauvais ?`,
        md`A : $13 \times 0 + 5 = 5$. C : $13 \times 2 + 5 = 31 \equiv 5\ [26]$. Les deux lettres sont codées F : on ne peut plus décoder le message.

Le nombre 13 n’est pas premier avec 26 : il n’a pas d’inverse modulo 26.`),
    ],
  }),

  // ---------- S2 : exercices de 6 points ----------
  s2('equation-cubique', 'Équation du troisième degré et carré', ['NC'], {
    duree: 60,
    statement: md`On considère dans $\mathbb C$ le polynôme
$$P(z) = z^3 - (4 + 8i)z^2 + (-14 + 24i)z + 32 + 4i.$$`,
    questions: [
      ouverte('1', 0.75, md`Montrer que $z_0 = 2i$ est une racine de $P$.`,
        md`$P(2i) = -8i + 4(4 + 8i) + 2i(-14 + 24i) + 32 + 4i = -8i + 16 + 32i - 28i - 48 + 32 + 4i = 0$.`),
      ouverte('2', 1, md`Déterminer les complexes $a$ et $b$ tels que $P(z) = (z - 2i)(z^2 + az + b)$.`,
        md`En développant : $a - 2i = -(4 + 8i)$, donc $a = -4 - 6i$.

$-2ib = 32 + 4i$, donc $b = \dfrac{32 + 4i}{-2i} = -2 + 16i$. Vérification du terme en $z$ : $b - 2ia = -2 + 16i + 8i - 12 = -14 + 24i$.`),
      ouverte('3', 1.25, md`Résoudre dans $\mathbb C$ l’équation $P(z) = 0$. On calculera $(2 - 4i)^2$.`,
        md`$z^2 - (4 + 6i)z - 2 + 16i = 0$ a pour discriminant $\Delta = (4 + 6i)^2 - 4(-2 + 16i) = -20 + 48i + 8 - 64i = -12 - 16i$.

Or $(2 - 4i)^2 = 4 - 16i - 16 = -12 - 16i = \Delta$. Les racines sont $\dfrac{4 + 6i + 2 - 4i}{2} = 3 + i$ et $\dfrac{4 + 6i - 2 + 4i}{2} = 1 + 5i$.

$S = \{2i\,;\,3 + i\,;\,1 + 5i\}$.`),
      ouverte('4a', 0.5, md`Dans le plan complexe, placer les points $A$, $B$ et $C$ d’affixes respectives $2i$, $3 + i$ et $1 + 5i$.`,
        md`$A(0\,;\,2)$, $B(3\,;\,1)$ et $C(1\,;\,5)$. Le point $D$ de la question 6 est ajouté sur la figure.`,
        { figureCorrige: graphe('Carré ABDC dans le plan complexe : A (0 ; 2), B (3 ; 1), D (4 ; 4), C (1 ; 5)', {
          x: { min: -1, max: 5, pas: 1, nom: 'partie réelle' }, y: { min: 0, max: 6, pas: 1, nom: 'partie imaginaire' }, w: 368, h: 364,
          series: [{ pts: [[0, 2], [3, 1], [4, 4], [1, 5], [0, 2]], style: 'a' }],
          points: [{ x: 0, y: 2, nom: 'A', dx: -18, dy: 12 }, { x: 3, y: 1, nom: 'B', dy: 16 }, { x: 4, y: 4, nom: 'D' }, { x: 1, y: 5, nom: 'C', dx: -16 }],
        }) }),
      ouverte('4b', 1, md`Calculer $\dfrac{z_C - z_A}{z_B - z_A}$. En déduire la nature du triangle $ABC$.`,
        md`$\dfrac{1 + 3i}{3 - i} = \dfrac{(1 + 3i)(3 + i)}{10} = \dfrac{10i}{10} = i$.

Donc $AC = AB$ et $\left(\overrightarrow{AB}\,,\,\overrightarrow{AC}\right) = \dfrac{\pi}{2}\ [2\pi]$ : $ABC$ est **rectangle et isocèle en $A$**.`),
      ouverte('5', 0.75, md`Donner l’écriture complexe de la rotation de centre $A$ qui transforme $B$ en $C$.`,
        md`Son angle est $\dfrac{\pi}{2}$ : $z' - 2i = i(z - 2i)$, soit $z' = iz + 2 + 2i$. Vérification : $i(3 + i) + 2 + 2i = 1 + 5i$.`),
      ouverte('6', 0.75, md`Déterminer l’affixe du point $D$ tel que $ABDC$ soit un carré.`,
        md`$ABDC$ est un parallélogramme si $z_D = z_B + z_C - z_A = 4 + 6i - 2i = 4 + 4i$. Comme $ABC$ est rectangle et isocèle en $A$, c’est un carré.`),
    ],
  }),

  s2('mil-engrais', 'Engrais et rendement du mil', ['STA'], {
    duree: 60,
    statement: md`Dans une ferme école du bassin arachidier, on mesure le rendement du mil sur cinq parcelles qui ont reçu des doses d’engrais différentes.

| Dose $x$ (kg/ha) | 20 | 40 | 60 | 80 | 100 |
|---|---|---|---|---|---|
| Rendement $y$ (kg/ha) | 620 | 780 | 900 | 1 060 | 1 140 |`,
    questions: [
      ouverte('1', 1, md`Représenter le nuage de points (1 cm pour 10 kg/ha en abscisse ; 1 cm pour 100 kg/ha en ordonnée, à partir de 500).`,
        md`Les cinq points sont presque alignés : un ajustement affine est justifié. La droite de la question 5 est tracée sur la figure.`,
        { figureCorrige: graphe('Nuage de cinq points presque alignés et droite de régression y = 6,6 x + 504', {
          x: { min: 0, max: 120, pas: 20, nom: 'dose (kg/ha)' }, y: { min: 500, max: 1300, pas: 100, nom: 'rendement (kg/ha)' }, h: 320,
          series: [{ f: (x) => 6.6 * x + 504, de: 5, a: 115, style: 'b' }, { pts: [[20, 620], [40, 780], [60, 900], [80, 1060], [100, 1140]], nuage: true, style: 'a' }],
          points: [{ x: 60, y: 900, nom: 'G', dy: 18 }],
        }) }),
      ouverte('2', 0.75, md`Déterminer les coordonnées du point moyen $G$.`,
        md`$\bar x = \dfrac{300}{5} = 60$ et $\bar y = \dfrac{4\,500}{5} = 900$ : $G(60\,;\,900)$.`),
      nombre('3', 1.25, md`Calculer la variance de $x$, la variance de $y$ et la covariance de $(x\,;\,y)$.`, [5280, null, 0, 'cov(x ; y)'],
        md`$V(x) = \dfrac{40^2 + 20^2 + 0 + 20^2 + 40^2}{5} = 800$.

$V(y) = \dfrac{280^2 + 120^2 + 0 + 160^2 + 240^2}{5}$, soit $\dfrac{176\,000}{5} = 35\,200$.

Somme des produits des écarts : $(-40)(-280) + (-20)(-120) + 0 + 20 \times 160 + 40 \times 240 = 26\,400$, donc $\mathrm{cov}(x\,;\,y) = \dfrac{26\,400}{5} = 5\,280$.`),
      nombre('4', 0.75, md`Calculer le coefficient de corrélation linéaire $r$ (arrondi au millième). Conclure.`, [0.995, null, 0.0006, 'r'],
        md`$r = \dfrac{5\,280}{\sqrt{800 \times 35\,200}} \approx 0{,}995$. $r$ est très proche de 1 : la corrélation linéaire est **très forte**.`),
      ouverte('5', 1, md`Déterminer une équation de la droite de régression de $y$ en $x$.`,
        md`$a = \dfrac{\mathrm{cov}(x\,;\,y)}{V(x)} = \dfrac{5\,280}{800} = 6{,}6$ et $b = \bar y - a\bar x = 900 - 396 = 504$.

$y = 6{,}6x + 504$.`),
      nombre('6', 0.5, md`Estimer le rendement pour une dose de 90 kg/ha.`, [1098, 'kg/ha'],
        md`$6{,}6 \times 90 + 504 = 1\,098$ kg/ha.`),
      ouverte('7', 0.75, md`Un cultivateur veut utiliser cette droite pour prévoir le rendement avec 400 kg/ha d’engrais. Que lui répondre ?`,
        md`La droite donnerait $3\,144$ kg/ha, mais **cette prévision n’est pas fiable** : l’ajustement n’a été établi que pour des doses de 20 à 100 kg/ha. Au-delà, le rendement cesse d’augmenter, et trop d’engrais abîme la plante et le sol.`),
    ],
  }),

  s2('spirale-points', 'Une spirale de points', ['NC', 'SUI'], {
    duree: 60,
    statement: md`Le plan complexe est muni d’un repère orthonormal $(O\,;\,\vec u,\,\vec v)$. On définit la suite de points $(A_n)$ d’affixes $z_n$ par $z_0 = 8$ et, pour tout entier naturel $n$, $z_{n+1} = \dfrac{1 + i}{2}\,z_n$.`,
    questions: [
      ouverte('1', 1.25, md`Écrire $\dfrac{1 + i}{2}$ sous forme exponentielle, puis calculer $z_1$, $z_2$, $z_3$ et $z_4$ sous forme algébrique.`,
        md`$\left|\dfrac{1 + i}{2}\right| = \dfrac{\sqrt2}{2}$ et son argument est $\dfrac{\pi}{4}$ : $\dfrac{1 + i}{2} = \dfrac{\sqrt2}{2}\,e^{i\pi/4}$.

$z_1 = 4 + 4i$ ; $z_2 = 4i$ ; $z_3 = -2 + 2i$ ; $z_4 = -2$.`),
      ouverte('2', 0.75, md`Placer les points $A_0$, $A_1$, $A_2$, $A_3$ et $A_4$ (unité : 1 cm).`,
        md`Les points tournent autour de $O$ d’un huitième de tour à chaque étape et se rapprochent de $O$.`,
        { figureCorrige: graphe('Ligne brisée en spirale qui joint les points A0 à A8 et se rapproche de l’origine', {
          x: { min: -3, max: 9, pas: 1, nom: 'partie réelle' }, y: { min: -2, max: 5, pas: 1, nom: 'partie imaginaire' }, w: 476, h: 302,
          series: [{ pts: Array.from({ length: 9 }, (_, n) => [8 * (SQRT2 / 2) ** n * cos((n * PI) / 4), 8 * (SQRT2 / 2) ** n * sin((n * PI) / 4)]), style: 'a' }],
          points: [{ x: 8, y: 0, nom: 'A₀', dy: 18 }, { x: 4, y: 4, nom: 'A₁' }, { x: 0, y: 4, nom: 'A₂', dx: -20 }, { x: -2, y: 2, nom: 'A₃', dx: -20 }, { x: -2, y: 0, nom: 'A₄', dx: -20, dy: 16 }],
        }) }),
      ouverte('3', 0.75, md`Exprimer $z_n$ en fonction de $n$, sous forme exponentielle.`,
        md`La suite $(z_n)$ est géométrique : $z_n = 8\left(\dfrac{\sqrt2}{2}\right)^n e^{in\pi/4}$.`),
      ouverte('4', 1.25, md`Calculer $\dfrac{z_n - z_{n+1}}{0 - z_{n+1}}$. En déduire la nature du triangle $OA_nA_{n+1}$.`,
        md`$z_n - z_{n+1} = \dfrac{1 - i}{2}z_n$ et $-z_{n+1} = -\dfrac{1 + i}{2}z_n$. Le quotient vaut $-\dfrac{1 - i}{1 + i} = -(-i) = i$.

Donc $A_{n+1}A_n = A_{n+1}O$ et l’angle en $A_{n+1}$ est droit : $OA_nA_{n+1}$ est **rectangle et isocèle en $A_{n+1}$**.`),
      nombre('5', 1, md`À partir de quel rang $n$ le point $A_n$ est-il à moins de $0{,}01$ de $O$ ?`, [20, null, 0, 'n'],
        md`$OA_n = 8\left(\dfrac{\sqrt2}{2}\right)^n < 0{,}01$ équivaut à $(\sqrt2)^n > 800$, soit $n > \dfrac{\ln 800}{\ln\sqrt2} \approx 19{,}3$. À partir de $n = 20$.`),
      nombre('6', 1, md`$L_n = A_0A_1 + A_1A_2 + \dots + A_{n-1}A_n$ est la longueur de la ligne brisée. Déterminer la limite de $L_n$ (arrondie au dixième).`, [19.3, null, 0.05, 'Limite'],
        md`D’après la question 4, $A_kA_{k+1} = OA_{k+1} = 8q^{k+1}$ avec $q = \dfrac{\sqrt2}{2}$.

$L_n = 8q\,\dfrac{1 - q^n}{1 - q}$ et $q^n \to 0$ : la limite est $\dfrac{8q}{1 - q} = 8(1 + \sqrt2) \approx 19{,}3$. La ligne fait une infinité de tours, mais sa longueur est finie.`),
    ],
  }),

  // ---------- S2 : exercices de 4 points, situations de la vie courante ----------
  s2('test-paludisme', 'Un test rapide au poste de santé', ['PRO'], {
    duree: 40,
    statement: md`Pendant l’hivernage, l’infirmier d’un village utilise un test rapide du paludisme. Parmi les personnes fiévreuses qui consultent, 30 % ont le paludisme. Le test est positif pour 95 % des malades, mais il est aussi positif pour 10 % des personnes qui n’ont pas le paludisme.

**Consigne.** L’infirmier veut savoir quelle confiance il peut accorder au test. Aide-le en répondant aux questions suivantes.`,
    questions: [
      nombre('1', 1.25, md`Quelle est la probabilité que le test d’une personne fiévreuse soit positif ? Construire d’abord un arbre pondéré.`, [0.355],
        md`On note $M$ : « la personne a le paludisme » et $T$ : « le test est positif ».

$p(T) = p(M)\,p_M(T) + p(\overline M)\,p_{\overline M}(T) = 0{,}3 \times 0{,}95 + 0{,}7 \times 0{,}10 = 0{,}285 + 0{,}070 = 0{,}355$.`,
        { figureCorrige: schema('Arbre pondéré : malade 0,3 puis test positif 0,95 ou négatif 0,05 ; non malade 0,7 puis test positif 0,10 ou négatif 0,90', {
          w: 420, h: 250, boites: {
            O: [40, 125, 24, 24, '', 'plein-gris'], M: [170, 65, 44, 30, 'M', 'zone-d'], N: [170, 185, 44, 30, 'M̄', 'zone-a'],
            A: [320, 35, 44, 28, 'T', 'zone-b'], B: [320, 95, 44, 28, 'T̄', 'zone-c'], C: [320, 155, 44, 28, 'T', 'zone-b'], D: [320, 215, 44, 28, 'T̄', 'zone-c'],
          },
          fleches: [['O', 'M', '0,3', { style: 'trait', dy: -10 }], ['O', 'N', '0,7', { style: 'trait', dy: 20 }], ['M', 'A', '0,95', { style: 'trait' }], ['M', 'B', '0,05', { style: 'trait', dy: 18 }], ['N', 'C', '0,10', { style: 'trait' }], ['N', 'D', '0,90', { style: 'trait', dy: 18 }]],
        }) }),
      nombre('2', 1, md`Le test d’une patiente est positif. Quelle est la probabilité qu’elle ait le paludisme (arrondie au millième) ?`, [0.803, null, 0.0006],
        md`$p_T(M) = \dfrac{p(M \cap T)}{p(T)} = \dfrac{0{,}285}{0{,}355} \approx 0{,}803$.`),
      nombre('3', 1, md`Le test d’un patient est négatif. Quelle est la probabilité qu’il ait quand même le paludisme (arrondie au millième) ?`, [0.023, null, 0.0006],
        md`$p_{\overline T}(M) = \dfrac{0{,}3 \times 0{,}05}{1 - 0{,}355} = \dfrac{0{,}015}{0{,}645} \approx 0{,}023$.`),
      ouverte('4', 0.75, md`Que peut conclure l’infirmier ?`,
        md`Un test **négatif** est très rassurant : le risque d’erreur est d’environ 2 %. Un test **positif** se trompe environ une fois sur cinq : il faut le confirmer par une goutte épaisse au centre de santé, ou chercher aussi une autre cause à la fièvre.`),
    ],
  }),

  s2('loterie-foyer', 'La loterie du foyer', ['PRO'], {
    duree: 40,
    statement: md`Pour financer une sortie, le foyer du lycée organise une loterie. Un ticket coûte 500 F. Le joueur tire au hasard et en même temps deux boules dans une urne qui contient 2 boules d’or, 3 boules d’argent et 5 boules noires.

- Deux boules d’or : il reçoit 9 000 F.
- Deux boules d’argent : il reçoit 3 000 F.
- Une boule d’or et une boule d’argent : il reçoit 1 500 F.
- Dans les autres cas, il ne reçoit rien.

Le président du foyer affirme : « Avec ce jeu, nous allons gagner de l’argent. »

**Consigne.** A-t-il raison ? Réponds en suivant les questions.`,
    questions: [
      ouverte('1', 1.5, md`$X$ est la somme reçue par le joueur. Déterminer la loi de probabilité de $X$.`,
        md`Il y a $\mathrm C_{10}^2 = 45$ tirages équiprobables. Deux boules d’or : $\mathrm C_2^2 = 1$. Deux boules d’argent : $\mathrm C_3^2 = 3$. Une d’or et une d’argent : $2 \times 3 = 6$.

| $x_i$ (F) | 0 | 1 500 | 3 000 | 9 000 |
|---|---|---|---|---|
| $p(X = x_i)$ | $\dfrac{35}{45}$ | $\dfrac{6}{45}$ | $\dfrac{3}{45}$ | $\dfrac{1}{45}$ |

La somme des probabilités vaut bien 1.`),
      nombre('2', 1, md`Calculer l’espérance mathématique de $X$.`, [600, 'F'],
        md`$E(X) = \dfrac{6 \times 1\,500 + 3 \times 3\,000 + 1 \times 9\,000}{45} = \dfrac{27\,000}{45} = 600$ F.`),
      ouverte('3', 0.75, md`Répondre au président du foyer.`,
        md`En moyenne, le foyer verse 600 F par ticket et n’en reçoit que 500 : il **perd** environ 100 F par ticket. Le président a tort.`),
      nombre('4', 0.75, md`Le foyer pense vendre 200 tickets et veut gagner 50 000 F en moyenne. À quel prix doit-il vendre le ticket ?`, [850, 'F'],
        md`Le gain moyen par ticket doit être $\dfrac{50\,000}{200} = 250$ F. Le prix est donc $600 + 250 = 850$ F.`),
    ],
  }),

  s2('refroidissement-the', 'Le thé qui refroidit', ['EQD'], {
    duree: 40,
    statement: md`On verse un verre d’ataya à 90 °C dans une cour où la température est constante, égale à 30 °C. On note $T(t)$ la température du thé, en °C, au bout de $t$ minutes. La vitesse de refroidissement est proportionnelle à l’écart de température avec l’air :
$$T'(t) = -k\,\big(T(t) - 30\big), \quad k > 0.$$
Au bout de 5 minutes, le thé est à 60 °C.

**Consigne.** Un invité ne veut boire que lorsque le thé est à 40 °C. Combien de temps doit-il attendre ?`,
    questions: [
      ouverte('1', 1, md`On pose $z(t) = T(t) - 30$. Montrer que $z$ est solution de l’équation différentielle $z' + kz = 0$ et donner la forme générale de $z$.`,
        md`$z'(t) = T'(t) = -k\,(T(t) - 30) = -k\,z(t)$. Donc $z' + kz = 0$ et $z(t) = C\,e^{-kt}$, avec $C \in \mathbb R$.`),
      ouverte('2', 0.75, md`Déterminer $T(t)$ en fonction de $t$ et de $k$.`,
        md`$T(0) = 90$ donne $z(0) = 60 = C$. Donc $T(t) = 30 + 60\,e^{-kt}$.`),
      nombre('3', 1, md`Calculer $k$ (valeur exacte sur la copie, arrondi au millième).`, [0.139, 'min⁻¹', 0.0006, 'k'],
        md`$T(5) = 60$ donne $60\,e^{-5k} = 30$, soit $e^{-5k} = \dfrac12$ et $k = \dfrac{\ln 2}{5} \approx 0{,}139$ min⁻¹.`),
      nombre('4', 1.25, md`Répondre à l’invité (durée arrondie à la minute).`, [13, 'min', 0.5],
        md`$T(t) = 40$ donne $e^{-kt} = \dfrac16$, donc $t = \dfrac{\ln 6}{k} = \dfrac{5\ln 6}{\ln 2} \approx 12{,}9$ minutes. L’invité doit attendre environ **13 minutes**.`),
    ],
  }),

  // ---------- Problèmes de 10 points ----------
  s12('fonction-morceaux', 'Une fonction définie par morceaux', ['FON', 'INT'], {
    duree: 110,
    statement: md`Soit $f$ la fonction définie sur $\mathbb R$ par
$$f(x) = 1 + x\,e^{x} \ \text{ si } x \le 0, \qquad f(x) = 1 + x - x\ln x \ \text{ si } x > 0.$$
$(\mathcal C)$ est sa courbe représentative dans un repère orthonormal d’unité graphique 2 cm.`,
    questions: [
      ouverte('1a', 0.5, md`Montrer que $f$ est continue en $0$.`,
        md`$f(0) = 1$ et $\displaystyle\lim_{x \to 0^-} (1 + xe^x) = 1$. De plus $\displaystyle\lim_{x \to 0^+} x\ln x = 0$, donc $\displaystyle\lim_{x \to 0^+} f(x) = 1$. $f$ est continue en $0$.`),
      ouverte('1b', 1, md`Étudier la dérivabilité de $f$ en $0$ et interpréter graphiquement.`,
        md`Pour $x < 0$ : $\dfrac{f(x) - 1}{x} = e^x \to 1$. Pour $x > 0$ : $\dfrac{f(x) - 1}{x} = 1 - \ln x \to +\infty$.

$f$ n’est pas dérivable en $0$. Au point $(0\,;\,1)$, $(\mathcal C)$ admet à gauche une demi-tangente de pente $1$ et à droite une demi-tangente **verticale**, dirigée vers le haut.`),
      ouverte('2', 1.25, md`Calculer les limites de $f$ en $-\infty$ et en $+\infty$. Étudier les branches infinies de $(\mathcal C)$.`,
        md`En $-\infty$ : $xe^x \to 0$, donc $f(x) \to 1$ : la droite d’équation $y = 1$ est asymptote. $(\mathcal C)$ est au-dessous, car $xe^x < 0$.

En $+\infty$ : $f(x) = 1 + x(1 - \ln x) \to -\infty$ et $\dfrac{f(x)}{x} = \dfrac1x + 1 - \ln x \to -\infty$ : branche parabolique de direction $(Oy)$.`),
      ouverte('3a', 1, md`Calculer $f'(x)$ sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, et étudier son signe.`,
        md`Pour $x < 0$ : $f'(x) = (1 + x)e^x$, du signe de $1 + x$ : négatif si $x < -1$, positif si $-1 < x < 0$.

Pour $x > 0$ : $f'(x) = 1 - \ln x - 1 = -\ln x$ : positif sur $]0\,;\,1[$, négatif sur $]1\,;\,+\infty[$.`),
      ouverte('3b', 1, md`Dresser le tableau de variations de $f$.`,
        md`| $x$ | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | − | $0$ | + | ‖ | + | $0$ | − | |
| $f(x)$ | $1$ | ↘ | $1 - \dfrac1e$ | ↗ | $1$ | ↗ | $2$ | ↘ | $-\infty$ |

$1 - \dfrac1e \approx 0{,}63$.`),
      nombre('4', 1, md`Montrer que l’équation $f(x) = 0$ admet une unique solution $\alpha$, et que $3{,}5 < \alpha < 3{,}6$. Donner une valeur approchée de $\alpha$ à $10^{-1}$ près.`, [3.59, null, 0.095, 'α'],
        md`Sur $]-\infty\,;\,1]$, $f(x) \ge 1 - \dfrac1e > 0$ : pas de solution. Sur $[1\,;\,+\infty[$, $f$ est continue et strictement décroissante de $2$ à $-\infty$ : elle s’annule une seule fois.

$f(3{,}5) \approx 0{,}12 > 0$ et $f(3{,}6) \approx -0{,}01 < 0$, donc $3{,}5 < \alpha < 3{,}6$ ($\alpha \approx 3{,}59$).`),
      ouverte('5', 1.25, md`Tracer $(\mathcal C)$, son asymptote et ses tangentes remarquables.`,
        md`On place le minimum $(-1\,;\,0{,}63)$, le point anguleux $(0\,;\,1)$, le maximum $(1\,;\,2)$, le point $(e\,;\,1)$ et le point $(\alpha\,;\,0)$.`,
        { figureCorrige: graphe('Courbe de f : asymptote y = 1 à gauche, minimum en −1, maximum 2 en 1, puis décroissance qui coupe l’axe en α', {
          x: { min: -5, max: 5, pas: 1, nom: 'x' }, y: { min: -3, max: 3, pas: 1, nom: 'y' }, w: 468, h: 304,
          series: [{ f: (x) => 1 + x * exp(x), a: 0, style: 'a' }, { pts: Array.from({ length: 121 }, (_, i) => 0.0001 + (4.7 * i) / 120).map((x) => [x, 1 + x - x * log(x)]), style: 'a' }, { f: () => 1, de: -5, a: 0, style: 'tiret' }],
          points: [{ x: 1, y: 2, nom: 'max', dx: -10, dy: -9 }, { x: 3.591, y: 0, nom: 'α' }, { x: -1, y: 1 - 1 / Math.E, nom: '', dy: 18 }],
        }) }),
      ouverte('6a', 1, md`À l’aide d’une intégration par parties, calculer $\displaystyle\int_1^e x\ln x\,dx$.`,
        md`Avec $u = \ln x$ et $v' = x$ : $\displaystyle\int_1^e x\ln x\,dx = \left[\dfrac{x^2}{2}\ln x\right]_1^e - \displaystyle\int_1^e \dfrac x2\,dx = \dfrac{e^2}{2} - \dfrac{e^2 - 1}{4} = \dfrac{e^2 + 1}{4}$.`),
      nombre('6b', 1, md`En déduire l’aire, en cm², du domaine limité par $(\mathcal C)$, l’axe des abscisses et les droites d’équations $x = 1$ et $x = e$ (arrondie au dixième).`, [11.3, 'cm²', 0.06],
        md`$f$ est positive sur $[1\,;\,e]$. $\displaystyle\int_1^e (1 + x - x\ln x)\,dx = (e - 1) + \dfrac{e^2 - 1}{2} - \dfrac{e^2 + 1}{4} = \dfrac{e^2}{4} + e - \dfrac74$ unités d’aire.

L’unité d’aire vaut $4$ cm² : $\mathcal A = e^2 + 4e - 7 \approx 11{,}3$ cm².`),
      ouverte('7a', 0.5, md`Soit $h$ la restriction de $f$ à $[1\,;\,+\infty[$. Montrer que $h$ est une bijection de $[1\,;\,+\infty[$ sur un intervalle $J$ à préciser.`,
        md`$h$ est continue et strictement décroissante sur $[1\,;\,+\infty[$ : c’est une bijection sur $J = \left]-\infty\,;\,2\right]$.`),
      nombre('7b', 0.5, md`Calculer $h(e)$, puis $(h^{-1})'(1)$.`, [-1, null, 0, '(h⁻¹)′(1)'],
        md`$h(e) = 1 + e - e = 1$ et $h'(e) = -\ln e = -1 \ne 0$. Donc $(h^{-1})'(1) = \dfrac{1}{h'(e)} = -1$.`),
    ],
  }),

  s12('exponentielle-point-fixe', 'Fonction exponentielle et suite qui converge vite', ['FON', 'INT', 'SUI'], {
    duree: 110,
    statement: md`**Partie A.** Soit $f$ la fonction définie sur $\mathbb R$ par $f(x) = x - \dfrac{e^x - 1}{e^x + 1}$ et $(\mathcal C)$ sa courbe dans un repère orthonormal d’unité graphique 2 cm.

**Partie B.** On étudie l’équation $f(x) = 1$ à l’aide de la fonction $\varphi$ définie par $\varphi(x) = \dfrac{2e^x}{e^x + 1}$.`,
    questions: [
      ouverte('A1', 0.75, md`Montrer que $f$ est impaire. Que peut-on en déduire pour $(\mathcal C)$ ?`,
        md`$\dfrac{e^{-x} - 1}{e^{-x} + 1} = \dfrac{1 - e^x}{1 + e^x}$ (on multiplie par $e^x$), donc $f(-x) = -x + \dfrac{e^x - 1}{e^x + 1} = -f(x)$. $(\mathcal C)$ est symétrique par rapport à l’origine $O$.`),
      ouverte('A2', 1.25, md`Déterminer la limite de $f$ en $+\infty$. Montrer que la droite $(\Delta)$ d’équation $y = x - 1$ est asymptote à $(\mathcal C)$ en $+\infty$ et préciser leur position relative.`,
        md`$\dfrac{e^x - 1}{e^x + 1} = \dfrac{1 - e^{-x}}{1 + e^{-x}} \to 1$, donc $f(x) \to +\infty$.

$f(x) - (x - 1) = 1 - \dfrac{e^x - 1}{e^x + 1} = \dfrac{2}{e^x + 1}$, qui tend vers $0$ en $+\infty$ et reste positif : $(\Delta)$ est asymptote et $(\mathcal C)$ est **au-dessus** de $(\Delta)$.`),
      ouverte('A3', 1.25, md`Montrer que $f'(x) = \dfrac{e^{2x} + 1}{(e^x + 1)^2}$. Dresser le tableau de variations de $f$ sur $\mathbb R$.`,
        md`La dérivée de $\dfrac{e^x - 1}{e^x + 1}$ est $\dfrac{e^x(e^x + 1) - e^x(e^x - 1)}{(e^x + 1)^2} = \dfrac{2e^x}{(e^x + 1)^2}$.

$f'(x) = 1 - \dfrac{2e^x}{(e^x + 1)^2} = \dfrac{e^{2x} + 2e^x + 1 - 2e^x}{(e^x + 1)^2} = \dfrac{e^{2x} + 1}{(e^x + 1)^2} > 0$.

$f$ est strictement croissante de $-\infty$ à $+\infty$, avec $f(0) = 0$.`),
      ouverte('A4', 0.5, md`Déterminer une équation de la tangente à $(\mathcal C)$ en $O$.`,
        md`$f'(0) = \dfrac{2}{4} = \dfrac12$ : la tangente a pour équation $y = \dfrac{x}{2}$.`),
      ouverte('A5', 1.25, md`Tracer $(\mathcal C)$, ses deux asymptotes et sa tangente en $O$.`,
        md`Par symétrie, la droite d’équation $y = x + 1$ est asymptote en $-\infty$.`,
        { figureCorrige: graphe('Courbe impaire et croissante de f, entre ses deux asymptotes y = x − 1 et y = x + 1, avec sa tangente à l’origine', {
          x: { min: -5, max: 5, pas: 1, nom: 'x' }, y: { min: -4, max: 4, pas: 1, nom: 'y' }, w: 428, h: 352,
          series: [{ f: (x) => x - (exp(x) - 1) / (exp(x) + 1), style: 'a', nom: 'C', nomAu: 78, dx: -14 }, { f: (x) => x - 1, de: -1.5, a: 5, style: 'tiret' }, { f: (x) => x + 1, de: -5, a: 1.5, style: 'tiret' }, { f: (x) => x / 2, de: -2, a: 2, style: 'b' }],
        }) }),
      nombre('A6', 1.25, md`Calculer l’aire, en cm², du domaine limité par $(\mathcal C)$, $(\Delta)$ et les droites d’équations $x = 0$ et $x = \ln 3$ (arrondie au centième). On remarquera que $\dfrac{2}{e^x + 1} = 2 - \dfrac{2e^x}{e^x + 1}$.`, [3.24, 'cm²', 0.006],
        md`$\displaystyle\int_0^{\ln 3} \dfrac{2}{e^x + 1}\,dx = \Big[2x - 2\ln(e^x + 1)\Big]_0^{\ln 3} = 2\ln 3 - 2\ln 4 + 2\ln 2 = 2\ln\dfrac32$ unités d’aire.

L’unité d’aire vaut $4$ cm² : $\mathcal A = 8\ln\dfrac32 \approx 3{,}24$ cm².`),
      ouverte('B1', 1, md`Montrer que l’équation $f(x) = 1$ admet une unique solution $\alpha$ dans $\mathbb R$ et que $1 < \alpha < 2$. Vérifier que $\varphi(\alpha) = \alpha$.`,
        md`$f$ est continue et strictement croissante de $\mathbb R$ sur $\mathbb R$ : la solution existe et elle est unique. $f(1) \approx 0{,}54 < 1$ et $f(2) \approx 1{,}24 > 1$, donc $1 < \alpha < 2$.

$f(\alpha) = 1$ équivaut à $\alpha = 1 + \dfrac{e^\alpha - 1}{e^\alpha + 1} = \dfrac{2e^\alpha}{e^\alpha + 1} = \varphi(\alpha)$.`),
      ouverte('B2', 1, md`Montrer que, pour tout $x$ de $[1\,;\,2]$, $\varphi(x) \in [1\,;\,2]$ et $0 \le \varphi'(x) \le 0{,}4$.`,
        md`$\varphi'(x) = \dfrac{2e^x}{(e^x + 1)^2} > 0$ : $\varphi$ est croissante, $\varphi(1) \approx 1{,}46$ et $\varphi(2) \approx 1{,}76$, donc $\varphi(x) \in [1\,;\,2]$.

La fonction $X \mapsto \dfrac{2X}{(X + 1)^2}$ a pour dérivée $\dfrac{2(1 - X)}{(X + 1)^3}$, négative pour $X \ge 1$. Avec $X = e^x \ge e$ : $\varphi'(x) \le \dfrac{2e}{(e + 1)^2} \approx 0{,}393 \le 0{,}4$.`),
      ouverte('B3', 1, md`On pose $u_0 = 1$ et $u_{n+1} = \varphi(u_n)$. Montrer que $|u_{n+1} - \alpha| \le 0{,}4\,|u_n - \alpha|$, puis que $|u_n - \alpha| \le 0{,}4^n$. Conclure.`,
        md`Par récurrence, $u_n \in [1\,;\,2]$. L’inégalité des accroissements finis appliquée à $\varphi$ entre $u_n$ et $\alpha$ donne $|\varphi(u_n) - \varphi(\alpha)| \le 0{,}4\,|u_n - \alpha|$, c’est-à-dire $|u_{n+1} - \alpha| \le 0{,}4\,|u_n - \alpha|$.

Comme $|u_0 - \alpha| \le 1$, on obtient par récurrence $|u_n - \alpha| \le 0{,}4^n$. Or $0{,}4^n \to 0$ : la suite $(u_n)$ **converge vers $\alpha$**.`),
      nombre('B4', 0.75, md`À partir de quel rang $n$ cette majoration garantit-elle que $u_n$ est une valeur approchée de $\alpha$ à $10^{-3}$ près ?`, [8, null, 0, 'n'],
        md`$0{,}4^n \le 10^{-3}$ équivaut à $n \ge \dfrac{3\ln 10}{-\ln 0{,}4} \approx 7{,}54$, donc à partir de $n = 8$. On trouve $\alpha \approx 1{,}688$.`),
    ],
  }),

  s12('logarithme-quotient', 'Logarithme d’un quotient et somme télescopique', ['FON', 'INT', 'SUI'], {
    duree: 110,
    statement: md`Soit $f$ la fonction définie par $f(x) = -\dfrac{x}{2} + \ln\left(\dfrac{x - 1}{x}\right)$ et $(\mathcal C)$ sa courbe représentative dans un repère orthonormal d’unité graphique 2 cm.`,
    questions: [
      ouverte('1', 0.5, md`Déterminer l’ensemble de définition $D$ de $f$.`,
        md`Il faut $\dfrac{x - 1}{x} > 0$ : $D = \left]-\infty\,;\,0\right[\,\cup\,\left]1\,;\,+\infty\right[$.`),
      ouverte('2', 1.5, md`Calculer les limites de $f$ aux bornes de $D$ et interpréter celles en $0$ et en $1$.`,
        md`En $-\infty$ et en $+\infty$, $\dfrac{x - 1}{x} \to 1$, donc le logarithme tend vers $0$ : $\displaystyle\lim_{-\infty} f = +\infty$ et $\displaystyle\lim_{+\infty} f = -\infty$.

Quand $x \to 0^-$, $\dfrac{x - 1}{x} \to +\infty$, donc $f(x) \to +\infty$ : la droite $x = 0$ est asymptote. Quand $x \to 1^+$, $\dfrac{x - 1}{x} \to 0^+$, donc $f(x) \to -\infty$ : la droite $x = 1$ est asymptote.`),
      ouverte('3', 1, md`Montrer que la droite $(\Delta)$ d’équation $y = -\dfrac x2$ est asymptote à $(\mathcal C)$ et étudier leur position relative.`,
        md`$f(x) + \dfrac x2 = \ln\left(1 - \dfrac1x\right) \to 0$ en $\pm\infty$ : $(\Delta)$ est asymptote oblique.

Si $x < 0$, $1 - \dfrac1x > 1$ : $(\mathcal C)$ est au-dessus de $(\Delta)$. Si $x > 1$, $0 < 1 - \dfrac1x < 1$ : $(\mathcal C)$ est au-dessous.`),
      ouverte('4a', 1, md`Montrer que $f'(x) = \dfrac{-(x - 2)(x + 1)}{2x(x - 1)}$.`,
        md`La dérivée de $\ln\left(\dfrac{x - 1}{x}\right)$ est $\dfrac{1}{x(x - 1)}$. Donc $f'(x) = -\dfrac12 + \dfrac{1}{x(x - 1)} = \dfrac{-x^2 + x + 2}{2x(x - 1)} = \dfrac{-(x - 2)(x + 1)}{2x(x - 1)}$.`),
      ouverte('4b', 1, md`Étudier les variations de $f$ et dresser son tableau.`,
        md`Sur $D$, $x(x - 1) > 0$ : $f'(x)$ a le signe de $-(x - 2)(x + 1)$.

| $x$ | $-\infty$ | | $-1$ | | $0$ | $1$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | − | $0$ | + | ‖ | ‖ | + | $0$ | − | |
| $f(x)$ | $+\infty$ | ↘ | $\dfrac12 + \ln 2$ | ↗ | $+\infty$ | $-\infty$ | ↗ | $-1 - \ln 2$ | ↘ | $-\infty$ |

$f(-1) \approx 1{,}19$ et $f(2) \approx -1{,}69$.`),
      ouverte('5', 0.75, md`Montrer que le point $I\left(\dfrac12\,;\,-\dfrac14\right)$ est centre de symétrie de $(\mathcal C)$.`,
        md`Si $x \in D$, alors $1 - x \in D$ et $f(1 - x) = -\dfrac{1 - x}{2} + \ln\left(\dfrac{-x}{1 - x}\right) = -\dfrac12 + \dfrac x2 - \ln\left(\dfrac{x - 1}{x}\right)$.

Donc $f(x) + f(1 - x) = -\dfrac12 = 2 \times \left(-\dfrac14\right)$ : $I$ est centre de symétrie.`),
      nombre('6', 0.75, md`Montrer que l’équation $f(x) = 2$ admet une unique solution $\alpha$ dans $[-4\,;\,-3]$. En donner une valeur approchée à $10^{-1}$ près.`, [-3.5, null, 0.05, 'α'],
        md`Sur $[-4\,;\,-3]$, $f$ est continue et strictement décroissante ; $f(-4) = 2 + \ln\dfrac54 \approx 2{,}22$ et $f(-3) = 1{,}5 + \ln\dfrac43 \approx 1{,}79$. Le nombre 2 est compris entre ces deux valeurs : la solution existe et elle est unique. $f(-3{,}5) \approx 2{,}001$, donc $\alpha \approx -3{,}5$.`),
      ouverte('7', 1.25, md`Tracer $(\mathcal C)$ et ses asymptotes.`,
        md`On place les extremums, le centre $I$, les trois asymptotes, puis on utilise la symétrie.`,
        { figureCorrige: graphe('Courbe de f en deux branches symétriques par rapport au point I, avec les asymptotes x = 0, x = 1 et y = −x/2', {
          x: { min: -5, max: 6, pas: 1, nom: 'x' }, y: { min: -5, max: 5, pas: 1, nom: 'y' }, w: 420, h: 384,
          series: [
            { pts: Array.from({ length: 101 }, (_, i) => -5 + (4.992 * i) / 100).map((x) => [x, -x / 2 + log((x - 1) / x)]).filter(([, y]) => y <= 5), style: 'a' },
            { pts: Array.from({ length: 101 }, (_, i) => 1.012 + (4.988 * i) / 100).map((x) => [x, -x / 2 + log((x - 1) / x)]).filter(([, y]) => y >= -5), style: 'a' },
            { f: (x) => -x / 2, style: 'tiret' },
          ],
          reperes: [{ x: 1 }], points: [{ x: 0.5, y: -0.25, nom: 'I', dx: -8, dy: 17 }, { x: -1, y: 0.5 + Math.LN2, nom: '', dy: 14 }, { x: 2, y: -1 - Math.LN2, nom: '', dy: 14 }],
        }) }),
      ouverte('8a', 0.5, md`Vérifier que $F(x) = (x - 1)\ln(x - 1) - x\ln x$ est une primitive de $\ln\left(\dfrac{x - 1}{x}\right)$ sur $]1\,;\,+\infty[$.`,
        md`$F'(x) = \ln(x - 1) + 1 - \ln x - 1 = \ln(x - 1) - \ln x = \ln\left(\dfrac{x - 1}{x}\right)$.`),
      nombre('8b', 0.75, md`En déduire l’aire, en cm², du domaine limité par $(\mathcal C)$, $(\Delta)$ et les droites d’équations $x = 2$ et $x = 3$ (arrondie au centième).`, [2.09, 'cm²', 0.006],
        md`$(\mathcal C)$ est au-dessous de $(\Delta)$ : $\mathcal A = -\displaystyle\int_2^3 \ln\left(\dfrac{x - 1}{x}\right)dx = F(2) - F(3) = -2\ln 2 - (2\ln 2 - 3\ln 3) = 3\ln 3 - 4\ln 2$ unités d’aire.

Avec $4$ cm² par unité d’aire : $\mathcal A = 12\ln 3 - 16\ln 2 \approx 2{,}09$ cm².`),
      nombre('9', 1, md`Pour tout entier $n \ge 2$, on pose $S_n = \displaystyle\sum_{k=2}^{n} \ln\left(\dfrac{k - 1}{k}\right)$. Exprimer $S_n$ en fonction de $n$, puis trouver le plus petit entier $n$ tel que $S_n < -5$.`, [149, null, 0, 'n'],
        md`$S_n = \displaystyle\sum_{k=2}^{n} \big(\ln(k - 1) - \ln k\big)$ : les termes se simplifient deux à deux et il reste $S_n = \ln 1 - \ln n = -\ln n$.

$-\ln n < -5$ équivaut à $n > e^5 \approx 148{,}4$ : le plus petit entier est **149**.`),
    ],
  }),

  s2('concentration-medicament', 'Un médicament dans le sang', ['EQD', 'FON', 'INT'], {
    duree: 110,
    statement: md`Un malade avale un comprimé. La concentration du médicament dans son sang, en mg/L, au bout de $t$ heures est notée $c(t)$. On admet que $c$ est la solution, nulle en $t = 0$, de l’équation différentielle
$$(E) : y' + \dfrac12 y = 5e^{-t/2}.$$`,
    questions: [
      ouverte('A1', 0.5, md`**Partie A.** Résoudre l’équation différentielle $(E_0) : y' + \dfrac12 y = 0$.`,
        md`Les solutions sont les fonctions $t \mapsto Ce^{-t/2}$, avec $C \in \mathbb R$.`),
      nombre('A2', 0.75, md`Déterminer le réel $a$ pour que la fonction $p$ définie par $p(t) = a\,t\,e^{-t/2}$ soit solution de $(E)$.`, [5, null, 0, 'a'],
        md`$p'(t) = ae^{-t/2} - \dfrac a2 te^{-t/2}$, donc $p'(t) + \dfrac12 p(t) = ae^{-t/2}$. Il faut $a = 5$.`),
      ouverte('A3', 0.75, md`En déduire que $c(t) = 5t\,e^{-t/2}$.`,
        md`Les solutions de $(E)$ sont les fonctions $t \mapsto 5te^{-t/2} + Ce^{-t/2}$. La condition $c(0) = 0$ donne $C = 0$.`),
      ouverte('B1', 0.75, md`**Partie B.** On étudie $c$ sur $[0\,;\,+\infty[$. Calculer la limite de $c$ en $+\infty$ et l’interpréter pour la courbe, puis pour le malade.`,
        md`$c(t) = 10 \times \dfrac t2\,e^{-t/2} \to 0$ : l’axe des abscisses est asymptote à la courbe. Le médicament finit par disparaître du sang.`),
      ouverte('B2', 1.25, md`Calculer $c'(t)$ et dresser le tableau de variations de $c$.`,
        md`$c'(t) = 5e^{-t/2} - \dfrac52 te^{-t/2} = 5\left(1 - \dfrac t2\right)e^{-t/2}$, du signe de $1 - \dfrac t2$.

| $t$ | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $c'(t)$ | $5$ | + | $0$ | − | |
| $c(t)$ | $0$ | ↗ | $\dfrac{10}{e}$ | ↘ | $0$ |`),
      ouverte('B3', 1.25, md`Montrer que la courbe admet un point d’inflexion et préciser ses coordonnées. Donner une équation de la tangente à l’origine.`,
        md`$c''(t) = \left(\dfrac54 t - 5\right)e^{-t/2} = \dfrac54(t - 4)e^{-t/2}$ s’annule en changeant de signe en $t = 4$ : point d’inflexion $\left(4\,;\,\dfrac{20}{e^2}\right)$, soit environ $(4\,;\,2{,}71)$.

$c'(0) = 5$ : la tangente à l’origine a pour équation $y = 5t$.`),
      ouverte('B4', 1.25, md`Tracer la courbe de $c$ (1 cm pour 1 h ; 2 cm pour 1 mg/L).`,
        md`On place l’origine et sa tangente, le maximum $(2\,;\,3{,}68)$ et le point d’inflexion $(4\,;\,2{,}71)$. Le trait en pointillés est le seuil de la partie C.`,
        { figureCorrige: graphe('Concentration en fonction du temps : montée rapide, maximum 3,68 mg/L à 2 heures, puis baisse lente ; seuil d’efficacité à 2 mg/L', {
          x: { min: 0, max: 12, pas: 1, nom: 't (h)' }, y: { min: 0, max: 4, pas: 1, nom: 'c (mg/L)' },
          series: [{ f: (t) => 5 * t * exp(-t / 2), style: 'a' }, { f: (t) => 5 * t, de: 0, a: 0.7, style: 'b' }], reperes: [{ y: 2, nom: 'seuil d’efficacité' }],
          points: [{ x: 2, y: 10 / Math.E, nom: '' }, { x: 4, y: 20 / Math.E ** 2, nom: '' }],
        }) }),
      nombre('C1', 0.75, md`**Partie C.** À quel instant la concentration est-elle maximale ? Donner cette concentration maximale (arrondie au centième).`, [3.68, 'mg/L', 0.006, 'Maximum'],
        md`Au bout de **2 heures**, la concentration atteint $\dfrac{10}{e} \approx 3{,}68$ mg/L.`),
      ouverte('C2', 0.75, md`Le médicament est efficace quand $c(t) \ge 2$ mg/L. Montrer que l’équation $c(t) = 2$ a exactement deux solutions $t_1$ et $t_2$, avec $0{,}5 < t_1 < 0{,}6$ et $5 < t_2 < 5{,}1$.`,
        md`Sur $[0\,;\,2]$, $c$ croît de $0$ à $3{,}68$ ; sur $[2\,;\,+\infty[$, elle décroît de $3{,}68$ à $0$. Par le théorème des valeurs intermédiaires, elle prend une fois la valeur 2 sur chaque intervalle.

$c(0{,}5) \approx 1{,}95 < 2 < c(0{,}6) \approx 2{,}22$ et $c(5) \approx 2{,}05 > 2 > c(5{,}1) \approx 1{,}99$.`),
      nombre('C3', 0.5, md`Pendant combien de temps environ le médicament est-il efficace (en heures, à 0,1 h près) ?`, [4.6, 'h', 0.15],
        md`$t_1 \approx 0{,}52$ h et $t_2 \approx 5{,}09$ h : la durée d’efficacité est $t_2 - t_1 \approx 4{,}6$ h.`),
      nombre('C4', 1.5, md`À l’aide d’une intégration par parties, calculer la concentration moyenne pendant les 6 premières heures (arrondie au centième).`, [2.67, 'mg/L', 0.006],
        md`Avec $u = 5t$ et $v' = e^{-t/2}$ : $\displaystyle\int_0^6 5te^{-t/2}dt = \Big[-10te^{-t/2}\Big]_0^6 + \displaystyle\int_0^6 10e^{-t/2}dt = -60e^{-3} + 20(1 - e^{-3}) = 20 - 80e^{-3}$.

Concentration moyenne : $\dfrac{20 - 80e^{-3}}{6} \approx 2{,}67$ mg/L.`),
    ],
  }),
];
