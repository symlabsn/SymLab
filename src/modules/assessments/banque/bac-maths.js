// Exercices de mathématiques de Terminale S1 et S2 préparant le BAC. Format et règles : docs/EXERCICES.md.
import { md, reprise, S1S2, MATHS_BOTH } from './commun.js';

export const BAC_MATHS = [
  {
    id: 'bac-maths-fonction-ln',
    ...reprise('Reprise de la page Examens, corrigée : le minimum de g vaut 3/2 + ln(2)/2 ≈ 1,85 (et non 0,85) ; position relative et équation f(x) = 0 ajoutées.'),
    title: 'Étude d’une fonction logarithme',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 3, duration: 100,
    refs: MATHS_BOTH('FON'),
    statement: md`**Partie A.** Soit $g$ la fonction définie sur $]0 ; +\infty[$ par $g(x) = x^2 + 1 - \ln x$.

**Partie B.** Soit $f$ la fonction définie sur $]0 ; +\infty[$ par $f(x) = x + \dfrac{\ln x}{x}$, et $\mathcal{C}$ sa courbe dans un repère orthonormé.`,
    questions: [
      { id: 'A1', points: 1.5, text: md`Étudier les variations de $g$. Donner la valeur exacte de son minimum, puis une valeur approchée au centième.`,
        answer: { value: 1.85, tolerance: 0.005 },
        solution: md`$g'(x) = 2x - \dfrac1x = \dfrac{2x^2 - 1}{x}$, du signe de $2x^2 - 1$ sur $]0;+\infty[$ : négative sur $\left]0 ; \tfrac{\sqrt2}{2}\right[$, positive ensuite.

$g$ admet un minimum en $\tfrac{\sqrt2}{2}$ : $g\!\left(\tfrac{\sqrt2}{2}\right) = \tfrac12 + 1 - \ln\tfrac{\sqrt2}{2} = \tfrac32 + \tfrac{\ln 2}{2} \approx 1{,}85$.` },
      { id: 'A2', points: 1, text: md`En déduire le signe de $g(x)$ sur $]0 ; +\infty[$.`,
        solution: md`Le minimum de $g$ est strictement positif, donc $g(x) > 0$ pour tout $x > 0$.` },
      { id: 'B1', points: 1.5, text: md`Calculer les limites de $f$ en $0$ et en $+\infty$. Interpréter graphiquement la limite en $0$.`,
        solution: md`En $0^+$ : $\ln x \to -\infty$ et $\tfrac1x \to +\infty$, donc $\tfrac{\ln x}{x} \to -\infty$ et $f(x) \to -\infty$ : la droite d’équation $x = 0$ est asymptote verticale.

En $+\infty$ : $\tfrac{\ln x}{x} \to 0$ (croissances comparées), donc $f(x) \to +\infty$.` },
      { id: 'B2', points: 1.5, text: md`Montrer que $f'(x) = \dfrac{g(x)}{x^2}$.`,
        solution: md`$f'(x) = 1 + \dfrac{\tfrac1x \cdot x - \ln x}{x^2} = 1 + \dfrac{1 - \ln x}{x^2} = \dfrac{x^2 + 1 - \ln x}{x^2} = \dfrac{g(x)}{x^2}$.` },
      { id: 'B3', points: 1, text: md`Dresser le tableau de variations de $f$.`,
        solution: md`$g(x) > 0$ et $x^2 > 0$ : $f'(x) > 0$. $f$ est strictement croissante de $-\infty$ à $+\infty$ sur $]0;+\infty[$.` },
      { id: 'B4', points: 1.5, text: md`Montrer que la droite $\Delta : y = x$ est asymptote à $\mathcal{C}$ en $+\infty$ et étudier leur position relative.`,
        solution: md`$f(x) - x = \dfrac{\ln x}{x} \to 0$ en $+\infty$ : $\Delta$ est asymptote oblique.

$f(x) - x$ a le signe de $\ln x$ : $\mathcal{C}$ est **sous** $\Delta$ sur $]0;1[$, **au-dessus** sur $]1;+\infty[$, et les coupe au point $(1;1)$.` },
      { id: 'B5', points: 2, text: md`Montrer que l’équation $f(x) = 0$ admet une unique solution $\beta$, puis donner une valeur approchée de $\beta$ au centième.`,
        answer: { value: 0.65, tolerance: 0.005 },
        solution: md`$f$ est continue et strictement croissante de $]0;+\infty[$ sur $\mathbb{R}$ : elle réalise une bijection, donc $f(x) = 0$ a une unique solution $\beta$.

$f(0{,}65) \approx -0{,}013 < 0$ et $f(0{,}66) \approx 0{,}030 > 0$, donc $0{,}65 < \beta < 0{,}66$ ; $\beta \approx 0{,}653$, soit $0{,}65$ au centième.` },
    ],
  },
  {
    id: 'bac-maths-exp-suite',
    ...reprise('Reprise de la page Examens, corrigée : la suite ne reste pas dans [1 ; 2] (f(2) ≈ 2,135) ; elle est étudiée dans [2 ; 3], où elle converge vers ℓ ≈ 2,134.'),
    title: 'Fonction exponentielle et suite récurrente',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 3, duration: 100,
    refs: [...MATHS_BOTH('FON'), ...MATHS_BOTH('SUI')],
    statement: md`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = (x - 1)e^{-x} + 2$.`,
    questions: [
      { id: '1', points: 2, text: md`Calculer les limites de $f$ en $-\infty$ et en $+\infty$, puis $f'(x)$. Dresser le tableau de variations de $f$.`,
        solution: md`En $-\infty$ : $x - 1 \to -\infty$ et $e^{-x} \to +\infty$, donc $f(x) \to -\infty$.
En $+\infty$ : $(x-1)e^{-x} = \dfrac{x}{e^x} - e^{-x} \to 0$, donc $f(x) \to 2$ (asymptote $y = 2$).

$f'(x) = e^{-x} - (x - 1)e^{-x} = (2 - x)e^{-x}$ : $f$ est croissante sur $]-\infty ; 2]$, décroissante sur $[2 ; +\infty[$, avec un maximum $f(2) = 2 + e^{-2} \approx 2{,}135$.` },
      { id: '2', points: 1.5, text: md`Montrer que l’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\mathbb{R}$, et que $-0{,}4 < \alpha < -0{,}3$.`,
        solution: md`Sur $[2;+\infty[$, $f(x) > 2$ : pas de solution.
Sur $]-\infty;2]$, $f$ est continue, strictement croissante, de $-\infty$ à $2 + e^{-2} > 0$ : une unique solution $\alpha$.

$f(-0{,}4) \approx -0{,}089 < 0$ et $f(-0{,}3) \approx 0{,}245 > 0$, donc $-0{,}4 < \alpha < -0{,}3$.` },
      { id: '3', points: 1.5, text: md`Montrer que l’équation $f(x) = x$ admet une unique solution $\ell$ dans $[2 ; 3]$.`,
        solution: md`Soit $h(x) = f(x) - x$. Sur $[2;3]$, $h'(x) = f'(x) - 1 < 0$ car $f'(x) \le 0$ : $h$ est strictement décroissante.

$h(2) = e^{-2} > 0$ et $h(3) = 2e^{-3} - 1 < 0$ : $h$ s’annule une seule fois sur $[2;3]$.` },
      { id: '4', points: 1, text: md`Montrer que pour tout $x \in [2;3]$ : $f(x) \in [2;3]$ et $|f'(x)| \le e^{-2}$.`,
        solution: md`$f$ est décroissante sur $[2;3]$ : $f([2;3]) = [f(3);f(2)] = [2 + 2e^{-3} ; 2 + e^{-2}] \subset [2;3]$.

$|f'(x)| = (x - 2)e^{-x} \le 1 \times e^{-2}$ car $0 \le x - 2 \le 1$ et $e^{-x} \le e^{-2}$.` },
      { id: '5', points: 2, text: md`On pose $u_0 = 2$ et $u_{n+1} = f(u_n)$. Montrer que tous les $u_n$ sont dans $[2;3]$, que $|u_{n+1} - \ell| \le e^{-2}|u_n - \ell|$, puis que $|u_n - \ell| \le e^{-2n}$. Conclure.`,
        solution: md`Par récurrence, $u_n \in [2;3]$ grâce à la question 4.

Inégalité des accroissements finis sur $[2;3]$ : $|f(u_n) - f(\ell)| \le e^{-2}|u_n - \ell|$, et $f(\ell) = \ell$.

Par récurrence, $|u_n - \ell| \le e^{-2n}|u_0 - \ell| \le e^{-2n}$ (car $u_0$ et $\ell$ sont dans $[2;3]$). Comme $e^{-2n} \to 0$, $(u_n)$ converge vers $\ell$.` },
      { id: '6', points: 1, text: md`Déterminer le plus petit entier $n$ tel que $e^{-2n} \le 10^{-6}$.`, answer: { value: 7, label: 'n' },
        solution: md`$e^{-2n} \le 10^{-6} \iff n \ge 3\ln 10 \approx 6{,}91$ : $n = 7$.` },
      { id: '7', points: 1, text: md`En déduire une valeur approchée de $\ell$ à $10^{-3}$ près.`, answer: { value: 2.134, tolerance: 0.001 },
        solution: md`$u_7$ approche $\ell$ à $10^{-6}$ près. Le calcul donne $u_1 \approx 2{,}135\,34$, $u_2 \approx 2{,}134\,20$… puis $\ell \approx 2{,}134\,2$, soit $2{,}134$.` },
    ],
  },

  {
    id: 'bac-maths-equation-differentielle',
    ...reprise('Reprise de la page Examens, corrigée : avec f(0) = 0 et f′(0) = 1, on trouve f(x) = (x² + x)e^(−x) (et non (x² − x)e^(−x)).'),
    title: 'Équation différentielle du second ordre',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: MATHS_BOTH('EQD'),
    statement: md`On considère l’équation différentielle $(E) : y'' + 2y' + y = 2e^{-x}$ et l’équation homogène associée $(E_0) : y'' + 2y' + y = 0$.`,
    questions: [
      { id: '1', points: 1.5, text: md`Résoudre $(E_0)$.`,
        solution: md`Équation caractéristique : $r^2 + 2r + 1 = (r+1)^2 = 0$, racine double $r = -1$.

Solutions : $y_0(x) = (Ax + B)e^{-x}$, avec $A, B$ réels.` },
      { id: '2', points: 1.5, text: md`Déterminer le réel $a$ tel que $y_p(x) = ax^2 e^{-x}$ soit solution de $(E)$.`, answer: { value: 1, label: 'a' },
        solution: md`$y_p' = (2ax - ax^2)e^{-x}$ et $y_p'' = (2a - 4ax + ax^2)e^{-x}$.

$y_p'' + 2y_p' + y_p = 2a\,e^{-x}$ : il faut $2a = 2$, donc $a = 1$.` },
      { id: '3', points: 1, text: md`Montrer que $y$ est solution de $(E)$ si et seulement si $y - y_p$ est solution de $(E_0)$. En déduire les solutions de $(E)$.`,
        solution: md`Par linéarité, $(y - y_p)'' + 2(y - y_p)' + (y - y_p) = 2e^{-x} - 2e^{-x} = 0$ exactement quand $y$ vérifie $(E)$.

Solutions de $(E)$ : $y(x) = (x^2 + Ax + B)e^{-x}$.` },
      { id: '4', points: 1, text: md`Déterminer la solution $f$ de $(E)$ telle que $f(0) = 0$ et $f'(0) = 1$.`,
        solution: md`$f(0) = B = 0$. $f'(x) = (2x + A)e^{-x} - (x^2 + Ax + B)e^{-x}$, donc $f'(0) = A - B = A = 1$.

$f(x) = (x^2 + x)e^{-x}$.` },
    ],
  },
  {
    id: 'bac-maths-integrales-suite',
    ...reprise('Reprise de la page Examens : calcul de I₂ ajouté.'),
    title: 'Suite d’intégrales',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 45,
    refs: [...MATHS_BOTH('INT'), ...MATHS_BOTH('SUI')],
    statement: md`Pour tout entier naturel $n$, on pose $I_n = \displaystyle\int_0^1 x^n e^{-x}\,dx$.`,
    questions: [
      { id: '1a', points: 0.75, text: md`Calculer $I_0$ (valeur exacte et valeur approchée au millième).`, answer: { value: 0.632, tolerance: 0.0005 },
        solution: md`$I_0 = \big[-e^{-x}\big]_0^1 = 1 - e^{-1} \approx 0{,}632$.` },
      { id: '1b', points: 0.75, text: md`Calculer $I_1$ à l’aide d’une intégration par parties (valeur exacte et valeur approchée au millième).`, answer: { value: 0.264, tolerance: 0.0005 },
        solution: md`$I_1 = \big[-xe^{-x}\big]_0^1 + \displaystyle\int_0^1 e^{-x}dx = -e^{-1} + 1 - e^{-1} = 1 - 2e^{-1} \approx 0{,}264$.` },
      { id: '2a', points: 1, text: md`Montrer que $I_{n+1} = (n+1)I_n - e^{-1}$.`,
        solution: md`Avec $u = x^{n+1}$ et $v' = e^{-x}$ : $I_{n+1} = \big[-x^{n+1}e^{-x}\big]_0^1 + (n+1)\displaystyle\int_0^1 x^n e^{-x}dx = -e^{-1} + (n+1)I_n$.` },
      { id: '2b', points: 0.5, text: md`En déduire $I_2$ (valeur exacte et valeur approchée au millième).`, answer: { value: 0.161, tolerance: 0.0005 },
        solution: md`$I_2 = 2I_1 - e^{-1} = 2 - 5e^{-1} \approx 0{,}161$.` },
      { id: '3', points: 1, text: md`Montrer que la suite $(I_n)$ est positive et décroissante.`,
        solution: md`Sur $[0;1]$, $x^n e^{-x} \ge 0$ donc $I_n \ge 0$ ; et $x^{n+1} \le x^n$ donc $I_{n+1} \le I_n$.` },
      { id: '4', points: 1, text: md`Montrer que $0 \le I_n \le \dfrac{1}{n+1}$ et en déduire la limite de $(I_n)$.`,
        solution: md`Sur $[0;1]$, $e^{-x} \le 1$, donc $I_n \le \displaystyle\int_0^1 x^n dx = \dfrac{1}{n+1}$. Par encadrement, $\lim I_n = 0$.` },
    ],
  },
  {
    id: 'bac-maths-complexes-rotation',
    ...reprise('Reprise de la page Examens, corrigée : le triangle OAB n’est pas équilatéral (AB = 2√3 ≠ 2) mais isocèle en O ; c’est AA′B qui est équilatéral.'),
    title: 'Nombres complexes et rotation',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 50,
    refs: MATHS_BOTH('NC'),
    statement: md`Le plan est muni d’un repère orthonormé direct $(O ; \vec u, \vec v)$.`,
    questions: [
      { id: '1', points: 1.5, text: md`Résoudre dans $\mathbb{C}$ l’équation $z^2 - 2z + 4 = 0$. Écrire les solutions sous forme exponentielle.`,
        solution: md`$\Delta = 4 - 16 = -12 = (2i\sqrt3)^2$. Solutions : $z_1 = 1 + i\sqrt3 = 2e^{i\pi/3}$ et $z_2 = 1 - i\sqrt3 = 2e^{-i\pi/3}$.` },
      { id: '2a', points: 1, text: md`On note $A$ et $B$ les points d’affixes $1 + i\sqrt3$ et $1 - i\sqrt3$. Calculer $AB$ (valeur exacte et valeur approchée au centième).`, answer: { value: 3.46, tolerance: 0.005 },
        solution: md`$AB = |z_B - z_A| = |-2i\sqrt3| = 2\sqrt3 \approx 3{,}46$.` },
      { id: '2b', points: 1, text: md`Montrer que le triangle $OAB$ est isocèle en $O$ et donner une mesure de l’angle $(\overrightarrow{OA}, \overrightarrow{OB})$.`,
        solution: md`$OA = |z_A| = 2 = OB$ : isocèle en $O$. $(\overrightarrow{OA}, \overrightarrow{OB}) = \arg\dfrac{z_B}{z_A} = -\dfrac{\pi}{3} - \dfrac{\pi}{3} = -\dfrac{2\pi}{3}\ [2\pi]$.` },
      { id: '3', points: 1.25, text: md`Soit $r$ la rotation de centre $O$ et d’angle $\dfrac{2\pi}{3}$. Déterminer l’affixe du point $A' = r(A)$.`, answer: { value: -2 },
        solution: md`$z_{A'} = e^{2i\pi/3} z_A = 2e^{i\pi/3}e^{2i\pi/3} = 2e^{i\pi} = -2$.` },
      { id: '4', points: 1.25, text: md`Montrer que le triangle $AA'B$ est équilatéral et préciser son centre.`,
        solution: md`$A'A = |3 + i\sqrt3| = 2\sqrt3$, $A'B = |3 - i\sqrt3| = 2\sqrt3$ et $AB = 2\sqrt3$ : le triangle est équilatéral.

Son centre de gravité a pour affixe $\dfrac{-2 + (1 + i\sqrt3) + (1 - i\sqrt3)}{3} = 0$ : c’est $O$.` },
    ],
  },
  {
    id: 'bac-maths-lieux-geometriques',
    ...reprise('Reprise de la page Examens : équation de la médiatrice, rayon du cercle et point M tel que z′ = i ajoutés.'),
    title: 'Nombres complexes et lieux géométriques',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 2, duration: 50,
    refs: MATHS_BOTH('NC'),
    statement: md`Dans le plan complexe, on note $A$ et $B$ les points d’affixes $2i$ et $-2$. À tout point $M$ d’affixe $z \ne -2$, on associe $z' = \dfrac{z - 2i}{z + 2}$.`,
    questions: [
      { id: '1', points: 1, text: md`Interpréter géométriquement $|z'|$ et un argument de $z'$ (pour $z \ne 2i$).`,
        solution: md`$|z'| = \dfrac{MA}{MB}$ et $\arg z' = (\overrightarrow{MB}, \overrightarrow{MA})\ [2\pi]$.` },
      { id: '2', points: 2, text: md`Déterminer l’ensemble des points $M$ tels que $|z'| = 1$ et en donner une équation.`,
        solution: md`$|z'| = 1 \iff MA = MB$ : c’est la médiatrice de $[AB]$.

Avec $z = x + iy$ : $x^2 + (y - 2)^2 = (x + 2)^2 + y^2 \iff -4y = 4x \iff y = -x$.` },
      { id: '3', points: 2, text: md`Déterminer l’ensemble des points $M$ tels que $z'$ soit imaginaire pur. Donner son centre et son rayon (valeur exacte et approchée au centième).`, answer: { value: 1.41, tolerance: 0.005 },
        solution: md`$z'$ imaginaire pur $\iff z' = 0$ (c’est-à-dire $M = A$) ou $(\overrightarrow{MB}, \overrightarrow{MA}) = \pm\dfrac{\pi}{2}$ : $M$ décrit le cercle de diamètre $[AB]$ privé de $B$.

Centre : milieu de $[AB]$, d’affixe $-1 + i$ ; rayon $\dfrac{AB}{2} = \dfrac{2\sqrt2}{2} = \sqrt2 \approx 1{,}41$.` },
      { id: '4', points: 1, text: md`Déterminer l’affixe du point $M$ tel que $z' = i$, et vérifier qu’il appartient aux deux ensembles précédents.`,
        solution: md`$z - 2i = i(z + 2) \iff z(1 - i) = 4i \iff z = \dfrac{4i}{1 - i} = 2i(1 + i) = -2 + 2i$.

$(-2;2)$ vérifie $y = -x$, et sa distance au centre $(-1;1)$ vaut $\sqrt2$ : il est sur les deux ensembles (cohérent : $|i| = 1$ et $i$ est imaginaire pur).` },
    ],
  },
  {
    id: 'bac-maths-similitude',
    ...reprise('Reprise de la page Examens.'),
    title: 'Similitude directe et suite de points',
    subject: 'maths', level: 'Tle', series: ['S1'], exam: 'bac', difficulty: 2, duration: 45,
    refs: ['maths-tle-s1:NC', 'maths-tle-s1:GP'],
    statement: md`Soit $S$ la similitude directe de centre $O$ qui transforme le point $A$ d’affixe $1$ en le point $B$ d’affixe $2i$.`,
    questions: [
      { id: '1a', points: 1, text: md`Donner l’écriture complexe de $S$.`,
        solution: md`$S$ fixe $O$ : $z' = az$. $S(A) = B$ donne $a = 2i$, donc $z' = 2iz$.` },
      { id: '1b', points: 1, text: md`Préciser le rapport et l’angle de $S$. Donner le rapport.`, answer: { value: 2, label: 'rapport' },
        solution: md`Rapport $|2i| = 2$, angle $\arg(2i) = \dfrac{\pi}{2}$, centre $O$.` },
      { id: '2', points: 1.5, text: md`On définit $M_0$ d’affixe $z_0 = 1 + i$ et $M_{n+1} = S(M_n)$. Exprimer $z_n$ en fonction de $n$, puis $OM_n$.`,
        solution: md`$z_{n+1} = 2i z_n$ : $(z_n)$ est géométrique, $z_n = (2i)^n(1 + i)$, et $OM_n = |z_n| = 2^n\sqrt2$.` },
      { id: '3', points: 1.5, text: md`À partir de quel rang $n$ a-t-on $OM_n > 100$ ?`, answer: { value: 7, label: 'n' },
        solution: md`$2^n\sqrt2 > 100 \iff 2^n > 50\sqrt2 \approx 70{,}7$. Or $2^6 = 64$ et $2^7 = 128$ : à partir de $n = 7$.` },
    ],
  },
  {
    id: 'bac-maths-arithmetique-diophantienne',
    ...reprise('Reprise de la page Examens : plus petite solution positive du système demandée.'),
    title: 'Équation diophantienne et congruences',
    subject: 'maths', level: 'Tle', series: ['S1'], exam: 'bac', difficulty: 2, duration: 45,
    refs: ['maths-tle-s1:ARI'],
    statement: md`On considère l’équation $(E) : 13x - 7y = 5$, où $x$ et $y$ sont des entiers relatifs.`,
    questions: [
      { id: '1a', points: 0.5, text: md`Vérifier que $(2 ; 3)$ est solution de $(E)$.`,
        solution: md`$13 \times 2 - 7 \times 3 = 26 - 21 = 5$.` },
      { id: '1b', points: 1.5, text: md`Résoudre $(E)$.`,
        solution: md`$13(x - 2) = 7(y - 3)$. $7$ divise $13(x-2)$ et est premier avec $13$ : par le théorème de Gauss, $x - 2 = 7k$, puis $y - 3 = 13k$.

Solutions : $(7k + 2 ; 13k + 3)$, $k \in \mathbb{Z}$ (et ces couples conviennent).` },
      { id: '2', points: 1, text: md`Démontrer que pour tout entier $n$, $n(n^2 - 1)$ est divisible par 3.`,
        solution: md`$n(n^2 - 1) = (n-1)n(n+1)$ : parmi trois entiers consécutifs, l’un est multiple de 3.` },
      { id: '3', points: 2, text: md`Résoudre le système $\begin{cases} x \equiv 2\ [5] \\ x \equiv 3\ [7] \end{cases}$ et donner sa plus petite solution positive.`, answer: { value: 17 },
        solution: md`$x = 7k + 3$ ; $7k + 3 \equiv 2\ [5] \iff 2k \equiv 4\ [5] \iff k \equiv 2\ [5]$ (2 est inversible modulo 5).

$k = 5j + 2$ et $x = 35j + 17$, $j \in \mathbb{Z}$. Plus petite solution positive : $17$.` },
    ],
  },
  {
    id: 'bac-maths-pgcd-nombres-premiers',
    ...reprise('Reprise de la page Examens : algorithme d’Euclide détaillé, nombre de couples demandé.'),
    title: 'PGCD et nombres premiers',
    subject: 'maths', level: 'Tle', series: ['S1'], exam: 'bac', difficulty: 2, duration: 45,
    refs: ['maths-tle-s1:ARI'],
    statement: md`Les trois questions sont indépendantes.`,
    questions: [
      { id: '1', points: 1, text: md`Déterminer le PGCD de 2024 et 750 à l’aide de l’algorithme d’Euclide.`, answer: { value: 2 },
        solution: md`$2024 = 2 \times 750 + 524$ ; $750 = 1 \times 524 + 226$ ; $524 = 2 \times 226 + 72$ ; $226 = 3 \times 72 + 10$ ; $72 = 7 \times 10 + 2$ ; $10 = 5 \times 2 + 0$.

Le dernier reste non nul est $2$ : $\text{PGCD}(2024, 750) = 2$.` },
      { id: '2', points: 2, text: md`Combien y a-t-il de couples d’entiers naturels $(a ; b)$ tels que $\text{PGCD}(a, b) = 18$ et $a + b = 360$ ? Les donner.`, answer: { value: 8 },
        solution: md`$a = 18a'$, $b = 18b'$ avec $a'$ et $b'$ premiers entre eux et $a' + b' = 20$. Alors $\text{PGCD}(a', 20) = 1$ : $a' \in \{1, 3, 7, 9, 11, 13, 17, 19\}$.

8 couples : $(18;342)$, $(54;306)$, $(126;234)$, $(162;198)$ et les couples échangés.` },
      { id: '3', points: 2, text: md`Montrer que si $p$ est un nombre premier supérieur à 3, alors $p^2 - 1$ est divisible par 24.`,
        solution: md`$p$ est impair : $p = 2k + 1$ et $p^2 - 1 = 4k(k+1)$, divisible par 8 car $k(k+1)$ est pair.

$p$ n’est pas multiple de 3 : $p \equiv \pm 1\ [3]$, donc $p^2 \equiv 1\ [3]$.

$p^2 - 1$ est divisible par 8 et par 3, premiers entre eux : il est divisible par 24.` },
    ],
  },
  {
    id: 'bac-maths-probabilites-urnes',
    ...reprise('Reprise de la page Examens.'),
    title: 'Probabilités conditionnelles : deux urnes',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 35,
    refs: MATHS_BOTH('PRO'),
    statement: md`Une urne $U_1$ contient 5 boules rouges et 3 vertes ; une urne $U_2$ contient 3 boules rouges et 7 noires. On lance une pièce équilibrée : si on obtient Pile, on tire une boule dans $U_1$ ; si on obtient Face, on tire une boule dans $U_2$.`,
    questions: [
      { id: '1', points: 1, text: md`Représenter la situation par un arbre pondéré.`,
        solution: md`$P(\text{Pile}) = P(\text{Face}) = \tfrac12$ ; $P_{\text{Pile}}(R) = \tfrac58$ ; $P_{\text{Face}}(R) = \tfrac{3}{10}$.` },
      { id: '2', points: 1.5, text: md`Calculer la probabilité de tirer une boule rouge.`, answer: { value: 37 / 80, tolerance: 0.0005 },
        solution: md`Formule des probabilités totales : $P(R) = \tfrac12 \times \tfrac58 + \tfrac12 \times \tfrac3{10} = \tfrac{25}{80} + \tfrac{12}{80} = \tfrac{37}{80} = 0{,}4625$.` },
      { id: '3', points: 1.5, text: md`La boule tirée est rouge. Quelle est la probabilité qu’elle provienne de $U_1$ ? (valeur exacte et approchée au millième)`, answer: { value: 25 / 37, tolerance: 0.0005 },
        solution: md`$P_R(\text{Pile}) = \dfrac{P(\text{Pile} \cap R)}{P(R)} = \dfrac{25/80}{37/80} = \dfrac{25}{37} \approx 0{,}676$.` },
    ],
  },
  {
    id: 'bac-maths-loi-binomiale',
    ...reprise('Reprise de la page Examens : la dernière question porte sur P(X ≥ 9), plus instructive que P(X ≥ 1) ≈ 1.'),
    title: 'Loi binomiale : un tireur',
    subject: 'maths', level: 'Tle', series: S1S2, exam: 'bac', difficulty: 1, duration: 35,
    refs: MATHS_BOTH('PRO'),
    statement: md`Un tireur atteint sa cible avec une probabilité $p = 0{,}8$. Il effectue 10 tirs indépendants ; $X$ est le nombre de tirs réussis.`,
    questions: [
      { id: '1', points: 1, text: md`Quelle est la loi de $X$ ? Justifier.`,
        solution: md`On répète 10 fois, de façon indépendante, une épreuve à deux issues (succès de probabilité 0,8) : $X$ suit la loi binomiale $\mathcal{B}(10 ; 0{,}8)$.` },
      { id: '2a', points: 0.5, text: md`Calculer l’espérance de $X$.`, answer: { value: 8 },
        solution: md`$E(X) = np = 10 \times 0{,}8 = 8$.` },
      { id: '2b', points: 0.5, text: md`Calculer l’écart-type de $X$ (au centième).`, answer: { value: 1.26, tolerance: 0.005 },
        solution: md`$V(X) = np(1-p) = 1{,}6$ et $\sigma(X) = \sqrt{1{,}6} \approx 1{,}26$.` },
      { id: '3', points: 1, text: md`Calculer la probabilité d’atteindre exactement 8 fois la cible (au millième).`, answer: { value: 0.302, tolerance: 0.0005 },
        solution: md`$P(X = 8) = \binom{10}{8} 0{,}8^8 \times 0{,}2^2 = 45 \times 0{,}167\,77 \times 0{,}04 \approx 0{,}302$.` },
      { id: '4', points: 1, text: md`Calculer la probabilité d’atteindre la cible au moins 9 fois (au millième).`, answer: { value: 0.376, tolerance: 0.0005 },
        solution: md`$P(X \ge 9) = \binom{10}{9}0{,}8^9 \times 0{,}2 + 0{,}8^{10} \approx 0{,}268\,4 + 0{,}107\,4 \approx 0{,}376$.` },
    ],
  },
];
