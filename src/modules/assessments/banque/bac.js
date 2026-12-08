// Exercices de Terminale S1 et S2 préparant le BAC. Format et règles : docs/EXERCICES.md.
// Chaque réponse numérique (`answer`) est recalculée par tests/unit/exercices-reponses.test.js.

const md = String.raw;
const DATE = '2026-12-08';
const reprise = (note) => ({ version: '1.0', status: 'publiee', changelog: [{ version: '1.0', date: DATE, note }] });
const nouveau = () => reprise('Première version publiée.');

const S = ['S1', 'S2'];
const MATHS_BOTH = (code) => [`maths-tle-s1:${code}`, `maths-tle-s2:${code}`];

export const BAC_EXERCISES = [
  // ---------------------------------------------------------------- Mathématiques : problèmes (10 points)
  {
    id: 'bac-maths-fonction-ln',
    ...reprise('Reprise de la page Examens, corrigée : le minimum de g vaut 3/2 + ln(2)/2 ≈ 1,85 (et non 0,85) ; position relative et équation f(x) = 0 ajoutées.'),
    title: 'Étude d’une fonction logarithme',
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 3, duration: 100,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 3, duration: 100,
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

  // ---------------------------------------------------------------- Mathématiques : exercices
  {
    id: 'bac-maths-equation-differentielle',
    ...reprise('Reprise de la page Examens, corrigée : avec f(0) = 0 et f′(0) = 1, on trouve f(x) = (x² + x)e^(−x) (et non (x² − x)e^(−x)).'),
    title: 'Équation différentielle du second ordre',
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 50,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 50,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 35,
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
    subject: 'maths', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 35,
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

  // ---------------------------------------------------------------- Sciences physiques (4 points chacun)
  {
    id: 'bac-pc-projectile',
    ...reprise('Reprise de la page Examens : valeur de g et équation numérique de la trajectoire ajoutées.'),
    title: 'Mouvement d’un ballon dans le champ de pesanteur',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P3'],
    statement: md`Un joueur frappe un ballon posé au point $O$ ; le ballon part avec une vitesse $V_0 = 15$ m/s faisant un angle $\alpha = 45°$ avec l’horizontale. On néglige les frottements et on prend $g = 10$ m/s². Repère : $(O ; \vec i, \vec k)$, $\vec k$ vertical vers le haut.`,
    questions: [
      { id: '1', points: 1, text: md`Établir les équations horaires $x(t)$ et $z(t)$ du mouvement.`,
        solution: md`Seul le poids agit : $\vec a = \vec g$, donc $a_x = 0$ et $a_z = -g$.

$x(t) = (V_0\cos\alpha)\,t$ et $z(t) = -\tfrac12 g t^2 + (V_0 \sin\alpha)\,t$.` },
      { id: '2', points: 1, text: md`En déduire l’équation de la trajectoire.`,
        solution: md`$z = -\dfrac{g}{2V_0^2\cos^2\alpha}x^2 + (\tan\alpha)\,x$, soit numériquement $z = -\dfrac{x^2}{22{,}5} + x$ : une parabole.` },
      { id: '3', points: 1, text: md`Calculer la portée du tir.`, answer: { value: 22.5, unit: 'm' },
        solution: md`$z = 0$ pour $x = \dfrac{V_0^2 \sin 2\alpha}{g} = \dfrac{225 \times 1}{10} = 22{,}5$ m.` },
      { id: '4', points: 1, text: md`Calculer l’altitude maximale atteinte (la flèche), au centième.`, answer: { value: 5.625, unit: 'm', tolerance: 0.0051 },
        solution: md`$h = \dfrac{V_0^2 \sin^2\alpha}{2g} = \dfrac{225 \times 0{,}5}{20} = 5{,}625$ m, atteinte pour $x = 11{,}25$ m.` },
    ],
  },
  {
    id: 'bac-pc-satellite-geostationnaire',
    ...reprise('Reprise de la page Examens : données numériques ajoutées à l’énoncé, troisième loi de Kepler démontrée.'),
    title: 'Satellite géostationnaire',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P4'],
    statement: md`Un satellite de télécommunication, assimilé à un point matériel, décrit une orbite circulaire de rayon $r$ autour de la Terre, dans le référentiel géocentrique.

Données : $G = 6{,}67 \times 10^{-11}$ SI ; masse de la Terre $M = 5{,}98 \times 10^{24}$ kg ; rayon de la Terre $R = 6\,370$ km ; période de rotation de la Terre sur elle-même $T = 86\,164$ s.`,
    questions: [
      { id: '1', points: 0.5, text: md`Énoncer la deuxième loi de Newton appliquée au satellite.`,
        solution: md`$\vec F = m\vec a$, où $\vec F$ est la force de gravitation exercée par la Terre, dirigée vers son centre, d’intensité $\dfrac{GMm}{r^2}$.` },
      { id: '2', points: 1, text: md`Montrer que le mouvement est uniforme et exprimer la vitesse $v$ et la période $T$ du satellite.`,
        solution: md`L’accélération est centripète : sa composante tangentielle $\dfrac{dv}{dt}$ est nulle, $v$ est constante.

$\dfrac{v^2}{r} = \dfrac{GM}{r^2}$ donne $v = \sqrt{\dfrac{GM}{r}}$, et $T = \dfrac{2\pi r}{v}$.` },
      { id: '3', points: 1, text: md`En déduire la troisième loi de Kepler : $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM}$.`,
        solution: md`$T^2 = \dfrac{4\pi^2 r^2}{v^2} = \dfrac{4\pi^2 r^2}{GM/r} = \dfrac{4\pi^2 r^3}{GM}$.` },
      { id: '4', points: 1, text: md`Un satellite géostationnaire a la même période que la rotation de la Terre. Calculer le rayon de son orbite, en km.`, answer: { value: 42170, unit: 'km', tolerance: 50 },
        solution: md`$r = \left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4{,}217 \times 10^7$ m $\approx 42\,170$ km.` },
      { id: '5', points: 0.5, text: md`En déduire son altitude, en km.`, answer: { value: 35800, unit: 'km', tolerance: 50 },
        solution: md`$h = r - R \approx 42\,170 - 6\,370 \approx 35\,800$ km.` },
    ],
  },
  {
    id: 'bac-pc-pendule-simple',
    ...reprise('Reprise de la page Examens : valeurs numériques de ω₀ et T₀ ajoutées.'),
    title: 'Oscillations d’un pendule simple',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:P11'],
    statement: md`Un pendule simple est formé d’une bille de masse $m = 100$ g suspendue à un fil inextensible de longueur $L = 1{,}00$ m. On prend $g = 9{,}8$ m/s² et on néglige les frottements. Le pendule est repéré par l’angle $\theta$ du fil avec la verticale.

Tu peux réaliser cette expérience dans le labo SymLab (investigation « Le pendule simple »).`,
    questions: [
      { id: '1', points: 1.5, text: md`Établir l’équation différentielle du mouvement dans le cas des oscillations de faible amplitude.`,
        solution: md`Théorème de l’accélération angulaire (ou deuxième loi de Newton projetée sur la tangente) : $mL\ddot\theta = -mg\sin\theta$.

Pour $\theta$ petit, $\sin\theta \approx \theta$ : $\ddot\theta + \dfrac{g}{L}\theta = 0$.` },
      { id: '2', points: 1, text: md`Vérifier que $\theta(t) = \theta_m\cos(\omega_0 t + \varphi)$ est solution et calculer la pulsation propre $\omega_0$ (au centième).`, answer: { value: 3.13, unit: 'rad/s', tolerance: 0.005 },
        solution: md`$\ddot\theta = -\omega_0^2\theta$ : c’est solution si $\omega_0 = \sqrt{\dfrac{g}{L}} = \sqrt{9{,}8} \approx 3{,}13$ rad/s.` },
      { id: '3', points: 1, text: md`Calculer la période propre $T_0$ (au centième).`, answer: { value: 2.01, unit: 's', tolerance: 0.005 },
        solution: md`$T_0 = 2\pi\sqrt{\dfrac{L}{g}} \approx 2{,}01$ s.` },
      { id: '4', points: 0.5, text: md`L’amplitude vaut maintenant 60°. La période est-elle la même ?`,
        solution: md`Non : l’approximation $\sin\theta \approx \theta$ n’est plus valable. La période augmente (d’environ 7 % à 60°) : l’isochronisme n’est vrai que pour les petites oscillations.` },
    ],
  },
  {
    id: 'bac-pc-cinetique-pression',
    ...reprise('Reprise de la page Examens : données numériques ajoutées (surpression, volume, température).'),
    title: 'Cinétique chimique suivie par la pression',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:C4'],
    statement: md`On étudie la réaction $Zn_{(s)} + 2H^+_{(aq)} \longrightarrow Zn^{2+}_{(aq)} + H_{2(g)}$, le zinc étant en excès. Le dihydrogène formé occupe un volume constant $V = 1{,}0$ L à la température $T = 298$ K ; un capteur mesure la surpression $\Delta P(t)$ qu’il crée. On assimile le gaz à un gaz parfait ($R = 8{,}31$ SI).`,
    questions: [
      { id: '1', points: 1.5, text: md`Établir la relation entre l’avancement $x(t)$ et la surpression $\Delta P(t)$.`,
        solution: md`D’après l’équation, $n(H_2) = x$. Loi des gaz parfaits : $\Delta P \cdot V = x\,RT$, donc $x(t) = \dfrac{\Delta P(t)\,V}{RT}$.` },
      { id: '2', points: 1, text: md`À $t = 10$ min, $\Delta P = 4{,}0$ kPa. Calculer l’avancement, en mmol (au centième).`, answer: { value: 1.62, unit: 'mmol', tolerance: 0.005 },
        solution: md`$x = \dfrac{4{,}0 \times 10^3 \times 1{,}0 \times 10^{-3}}{8{,}31 \times 298} \approx 1{,}62 \times 10^{-3}$ mol $= 1{,}62$ mmol.` },
      { id: '3', points: 1, text: md`Définir la vitesse de la réaction. Comment évolue-t-elle au cours du temps ? Pourquoi ?`,
        solution: md`$v(t) = \dfrac{dx}{dt}$, proportionnelle à la pente de la courbe $\Delta P(t)$. Elle diminue au cours du temps car la concentration en ions $H^+$ (réactif) diminue.` },
      { id: '4', points: 0.5, text: md`Définir le temps de demi-réaction et dire comment le lire sur la courbe $\Delta P(t)$.`,
        solution: md`C’est la durée au bout de laquelle $x = \dfrac{x_f}{2}$ : on lit l’abscisse du point où $\Delta P = \dfrac{\Delta P_{\max}}{2}$.` },
    ],
  },
  {
    id: 'bac-pc-dosage-acide-methanoique',
    ...reprise('Reprise de la page Examens : choix de l’indicateur coloré ajouté.'),
    title: 'Dosage de l’acide méthanoïque',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:C8'],
    statement: md`On dose $V_A = 20$ mL d’une solution d’acide méthanoïque $HCOOH$ par une solution d’hydroxyde de sodium de concentration $C_B = 0{,}10$ mol/L. L’équivalence est obtenue pour $V_{BE} = 10$ mL.`,
    questions: [
      { id: '1', points: 0.5, text: md`Écrire l’équation de la réaction de dosage.`,
        solution: md`$HCOOH + HO^- \longrightarrow HCOO^- + H_2O$` },
      { id: '2', points: 1, text: md`Calculer la concentration $C_A$ de la solution d’acide.`, answer: { value: 0.05, unit: 'mol/L' },
        solution: md`À l’équivalence, $C_A V_A = C_B V_{BE}$ : $C_A = \dfrac{0{,}10 \times 10}{20} = 0{,}050$ mol/L.` },
      { id: '3', points: 1, text: md`Le pH à l’équivalence est-il égal à 7 ? Justifier.`,
        solution: md`Non : à l’équivalence, la solution contient la base faible $HCOO^-$, le milieu est basique ($pH \approx 8{,}2$).` },
      { id: '4', points: 1, text: md`À la demi-équivalence, $pH = 3{,}8$. En déduire le $pK_a$ du couple $HCOOH/HCOO^-$.`, answer: { value: 3.8 },
        solution: md`À la demi-équivalence, $[HCOOH] = [HCOO^-]$, donc $pH = pK_a = 3{,}8$.` },
      { id: '5', points: 0.5, text: md`Quel indicateur coloré choisir : hélianthine (3,1 – 4,4), bleu de bromothymol (6,0 – 7,6) ou phénolphtaléine (8,2 – 10) ?`,
        solution: md`La zone de virage doit contenir le pH à l’équivalence (environ 8,2) : la **phénolphtaléine**.` },
    ],
  },
  {
    id: 'bac-pc-esterification',
    ...reprise('Reprise de la page Examens.'),
    title: 'Estérification et rendement',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 40,
    refs: ['pc-tle-s:C3', 'pc-tle-s:C1'],
    statement: md`On chauffe à reflux un mélange de 0,50 mol d’acide éthanoïque et de 0,50 mol d’éthanol, avec quelques gouttes d’acide sulfurique. Au bout de 2 h, on dose l’acide restant : il en reste 0,17 mol.`,
    questions: [
      { id: '1', points: 1, text: md`Écrire l’équation de la réaction et nommer l’ester formé.`,
        solution: md`$CH_3COOH + CH_3CH_2OH \rightleftharpoons CH_3COOCH_2CH_3 + H_2O$ : éthanoate d’éthyle.` },
      { id: '2', points: 0.5, text: md`Quel est le rôle du chauffage à reflux ?`,
        solution: md`Le chauffage accélère la réaction ; le réfrigérant condense les vapeurs, qui retombent dans le ballon : on ne perd pas de matière.` },
      { id: '3', points: 1.5, text: md`Calculer le rendement de la réaction, en %.`, answer: { value: 66, unit: '%', tolerance: 0.5 },
        solution: md`Acide consommé : $0{,}50 - 0{,}17 = 0{,}33$ mol, donc 0,33 mol d’ester. Rendement : $\dfrac{0{,}33}{0{,}50} = 66\ \%$, proche de la limite de 67 % pour un alcool primaire en mélange équimolaire.` },
      { id: '4', points: 1, text: md`Proposer deux moyens d’augmenter ce rendement.`,
        solution: md`Utiliser un réactif en excès, ou éliminer l’eau (ou l’ester) au fur et à mesure de sa formation. On peut aussi remplacer l’acide par son anhydride : la réaction devient totale.` },
    ],
  },
  {
    id: 'bac-pc-acides-amines',
    ...nouveau(),
    title: 'Acides α-aminés et dipeptide',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:C9'],
    statement: md`La glycine a pour formule $H_2N-CH_2-COOH$ et l’alanine $H_2N-CH(CH_3)-COOH$.

Masses molaires atomiques : $C = 12$ ; $H = 1$ ; $N = 14$ ; $O = 16$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Pourquoi ces molécules sont-elles des acides α-aminés ? Laquelle est chirale ? Justifier.`,
        solution: md`Les groupes amine et carboxyle sont portés par le même carbone (carbone α).

L’alanine est chirale : son carbone α porte quatre groupes différents ($H$, $CH_3$, $NH_2$, $COOH$). Celui de la glycine porte deux $H$ : elle n’est pas chirale.` },
      { id: '2', points: 1, text: md`Représenter les deux énantiomères de l’alanine en projection de Fischer et nommer la configuration L.`,
        solution: md`Chaîne carbonée verticale, $COOH$ en haut, $CH_3$ en bas. Si $NH_2$ est à gauche, c’est la **L-alanine** ; à droite, la D-alanine.` },
      { id: '3', points: 0.75, text: md`Calculer la masse molaire de l’alanine.`, answer: { value: 89, unit: 'g/mol' },
        solution: md`$C_3H_7NO_2$ : $3 \times 12 + 7 \times 1 + 14 + 2 \times 16 = 89$ g/mol.` },
      { id: '4', points: 1.25, text: md`Écrire l’équation de formation du dipeptide Gly-Ala (glycine en tête) et calculer sa masse molaire (glycine : 75 g/mol).`, answer: { value: 146, unit: 'g/mol' },
        solution: md`$H_2N-CH_2-COOH + H_2N-CH(CH_3)-COOH \longrightarrow H_2N-CH_2-CO-NH-CH(CH_3)-COOH + H_2O$.

La liaison peptidique $-CO-NH-$ se forme avec élimination d’une molécule d’eau : $M = 75 + 89 - 18 = 146$ g/mol.` },
    ],
  },
  {
    id: 'bac-pc-dipole-rc',
    ...reprise('Reprise de la page Examens : valeur de R ajoutée pour calculer τ ; vérification de la solution détaillée.'),
    title: 'Charge d’un condensateur (dipôle RC)',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 1, duration: 45,
    refs: ['pc-tle-s:P9'],
    statement: md`Un condensateur de capacité $C = 10\ \mu F$, initialement déchargé, est chargé à travers un conducteur ohmique de résistance $R = 10$ k$\Omega$ par un générateur de tension constante $E = 10$ V.`,
    questions: [
      { id: '1', points: 1, text: md`Établir l’équation différentielle vérifiée par la tension $u_C(t)$.`,
        solution: md`Loi des mailles : $u_R + u_C = E$, avec $u_R = Ri$ et $i = C\dfrac{du_C}{dt}$ : $RC\dfrac{du_C}{dt} + u_C = E$.` },
      { id: '2', points: 1, text: md`Vérifier que $u_C(t) = E(1 - e^{-t/\tau})$ est solution, et calculer $\tau$.`, answer: { value: 0.1, unit: 's' },
        solution: md`$\dfrac{du_C}{dt} = \dfrac{E}{\tau}e^{-t/\tau}$ ; en remplaçant : $\dfrac{RC}{\tau}Ee^{-t/\tau} + E - Ee^{-t/\tau} = E$ si $\tau = RC$, et $u_C(0) = 0$.

$\tau = 10^4 \times 10^{-5} = 0{,}1$ s.` },
      { id: '3', points: 1, text: md`Quelle est la valeur de $u_C$ à la date $t = \tau$ ? (au dixième)`, answer: { value: 6.3, unit: 'V', tolerance: 0.05 },
        solution: md`$u_C(\tau) = E(1 - e^{-1}) \approx 0{,}63\,E = 6{,}3$ V. C’est une méthode pour lire $\tau$ sur la courbe (l’autre : la tangente à l’origine coupe l’asymptote $u = E$ en $t = \tau$).` },
      { id: '4', points: 1, text: md`Calculer l’énergie emmagasinée dans le condensateur en fin de charge.`, answer: { value: 5e-4, unit: 'J' },
        solution: md`$\mathcal{E} = \tfrac12 C E^2 = 0{,}5 \times 10^{-5} \times 100 = 5 \times 10^{-4}$ J.` },
    ],
  },
  {
    id: 'bac-pc-circuit-lc-rlc',
    ...reprise('Reprise de la page Examens, corrigée : avec une résistance, le régime n’est pseudo-périodique que si R est inférieure à la résistance critique ; valeurs numériques ajoutées.'),
    title: 'Oscillations électriques libres (LC puis RLC)',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P10'],
    statement: md`Un condensateur de capacité $C = 10\ \mu F$, chargé sous la tension $E = 10$ V, est relié à $t = 0$ à une bobine d’inductance $L = 0{,}10$ H et de résistance négligeable.`,
    questions: [
      { id: '1', points: 1, text: md`Établir l’équation différentielle vérifiée par $u_C(t)$.`,
        solution: md`$u_L + u_C = 0$ avec $u_L = L\dfrac{di}{dt}$ et $i = C\dfrac{du_C}{dt}$ : $LC\,\ddot u_C + u_C = 0$.` },
      { id: '2', points: 1, text: md`Donner $u_C(t)$ et calculer la période propre $T_0$, en ms (au centième).`, answer: { value: 6.28, unit: 'ms', tolerance: 0.005 },
        solution: md`$u_C(t) = E\cos(\omega_0 t)$ avec $\omega_0 = \dfrac{1}{\sqrt{LC}} = 1\,000$ rad/s.

$T_0 = 2\pi\sqrt{LC} = 2\pi \times 10^{-3}$ s $\approx 6{,}28$ ms.` },
      { id: '3', points: 1, text: md`Montrer que l’énergie totale se conserve et en déduire l’intensité maximale du courant.`, answer: { value: 0.1, unit: 'A' },
        solution: md`$\mathcal{E} = \tfrac12 Cu_C^2 + \tfrac12 Li^2$ et $\dfrac{d\mathcal{E}}{dt} = i\,(u_C + u_L) = 0$.

$\tfrac12 LI_m^2 = \tfrac12 CE^2$ : $I_m = E\sqrt{\dfrac{C}{L}} = 10 \times 10^{-2} = 0{,}1$ A.` },
      { id: '4', points: 1, text: md`On ajoute une résistance $R$ en série. Décrire les régimes possibles et calculer la résistance critique $R_c = 2\sqrt{L/C}$.`, answer: { value: 200, unit: 'Ω' },
        solution: md`L’énergie est dissipée par effet Joule. Si $R < R_c$, le régime est **pseudo-périodique** (oscillations amorties) ; si $R \ge R_c$, il est **apériodique** (critique pour $R = R_c$).

$R_c = 2\sqrt{\dfrac{0{,}10}{10^{-5}}} = 200\ \Omega$.` },
    ],
  },
  {
    id: 'bac-pc-fission-uranium',
    ...reprise('Reprise de la page Examens : énergie libérée calculée (le corrigé s’arrêtait à la perte de masse).'),
    title: 'Fission de l’uranium 235',
    subject: 'pc', level: 'Tle', series: S, exam: 'bac', difficulty: 2, duration: 45,
    refs: ['pc-tle-s:P15'],
    statement: md`On considère la réaction : $^{235}_{92}U + {}^1_0n \longrightarrow {}^{94}_{38}Sr + {}^{140}_{54}Xe + x\,{}^1_0n$.

Masses : $m(U) = 235{,}04$ u ; $m(Sr) = 93{,}92$ u ; $m(Xe) = 139{,}92$ u ; $m(n) = 1{,}0087$ u. $1$ u $= 931{,}5$ MeV/c² ; $1$ MeV $= 1{,}602 \times 10^{-13}$ J ; $N_A = 6{,}02 \times 10^{23}$ mol⁻¹.`,
    questions: [
      { id: '1', points: 0.5, text: md`Définir l’énergie de liaison par nucléon. Pourquoi la fission d’un noyau lourd libère-t-elle de l’énergie ?`,
        solution: md`$\dfrac{E_\ell}{A}$ : énergie qu’il faut fournir, par nucléon, pour séparer les nucléons du noyau. Sur la courbe d’Aston, les noyaux moyens ($A \approx 60$ à $140$) sont plus stables que l’uranium : en se cassant, le noyau lourd donne des noyaux plus liés et libère de l’énergie.` },
      { id: '2', points: 1, text: md`Déterminer $x$.`, answer: { value: 2, label: 'x' },
        solution: md`Conservation du nombre de masse : $235 + 1 = 94 + 140 + x$, donc $x = 2$. (Charge : $92 = 38 + 54$.)` },
      { id: '3', points: 1.5, text: md`Calculer l’énergie libérée par la fission d’un noyau, en MeV.`, answer: { value: 178, unit: 'MeV', tolerance: 1 },
        solution: md`$\Delta m = (93{,}92 + 139{,}92 + 2 \times 1{,}0087) - (235{,}04 + 1{,}0087) \approx -0{,}191$ u.

$E = |\Delta m|\,c^2 \approx 0{,}1913 \times 931{,}5 \approx 178$ MeV.` },
      { id: '4', points: 1, text: md`Calculer l’énergie libérée par la fission de 1 kg d’uranium 235, en joules.`, answer: { value: 7.31e13, unit: 'J', tolerance: 0.02e13 },
        solution: md`$N = \dfrac{1\,000}{235{,}04} \times 6{,}02 \times 10^{23} \approx 2{,}56 \times 10^{24}$ noyaux.

$E \approx 2{,}56 \times 10^{24} \times 178 \times 1{,}602 \times 10^{-13} \approx 7{,}3 \times 10^{13}$ J.` },
    ],
  },

  // ---------------------------------------------------------------- SVT
  {
    id: 'bac-svt-dihybridisme-drosophile',
    ...nouveau(),
    title: 'Dihybridisme chez la drosophile',
    subject: 'svt', level: 'Tle', series: S, exam: 'bac', difficulty: 3, duration: 60,
    refs: ['svt-tle-s1:L18', 'svt-tle-s2:L28'],
    statement: md`On croise deux lignées pures de drosophiles : l’une à ailes longues et corps gris, l’autre à ailes vestigiales et corps ébène. Toutes les drosophiles de la première génération (F1) ont des ailes longues et un corps gris.

Le croisement de drosophiles F1 entre elles donne une génération F2 de 1 432 individus :
- 806 à ailes longues et corps gris ;
- 269 à ailes longues et corps ébène ;
- 270 à ailes vestigiales et corps gris ;
- 87 à ailes vestigiales et corps ébène.`,
    questions: [
      { id: '1', points: 1, text: md`Que montrent les résultats de la F1 ? Choisir des symboles pour les allèles.`,
        solution: md`La F1 est homogène (1re loi de Mendel) et présente les caractères « ailes longues » et « corps gris » : ces allèles sont **dominants**.

Symboles : $vg^+$ (longues) > $vg$ (vestigiales) ; $e^+$ (gris) > $e$ (ébène).` },
      { id: '2', points: 1.5, text: md`Calculer, en %, la proportion de drosophiles à ailes vestigiales et corps ébène en F2 (au dixième). Comparer les quatre proportions à des fractions simples.`, answer: { value: 6.1, unit: '%', tolerance: 0.05 },
        solution: md`$\dfrac{87}{1\,432} \approx 6{,}1\ \%$. Les quatre proportions (56,3 % ; 18,8 % ; 18,9 % ; 6,1 %) sont proches de $\dfrac{9}{16}$, $\dfrac{3}{16}$, $\dfrac{3}{16}$, $\dfrac{1}{16}$.` },
      { id: '3', points: 2, text: md`Interpréter ces résultats à l’aide d’un échiquier de croisement.`,
        solution: md`Les deux gènes sont **indépendants** (portés par des chromosomes différents). La F1 $(vg^+//vg \ ;\ e^+//e)$ produit quatre types de gamètes équiprobables ($\tfrac14$ chacun) : $vg^+ e^+$, $vg^+ e$, $vg\ e^+$, $vg\ e$.

L’échiquier 4 × 4 donne 16 combinaisons : 9 [longues, gris], 3 [longues, ébène], 3 [vestigiales, gris], 1 [vestigiales, ébène].` },
      { id: '4', points: 1, text: md`Calculer l’effectif théorique de drosophiles à ailes vestigiales et corps ébène attendu en F2.`, answer: { value: 89.5 },
        solution: md`$1\,432 \times \dfrac{1}{16} = 89{,}5$, proche des 87 observées.` },
      { id: '5', points: 1.5, text: md`On croise une drosophile F1 avec une drosophile à ailes vestigiales et corps ébène (croisement-test). Combien de drosophiles [vestigiales, ébène] attend-on sur 400 descendants ?`, answer: { value: 100 },
        solution: md`Le parent double récessif ne donne que des gamètes $vg\ e$ ; les quatre types de gamètes F1 donnent quatre phénotypes équiprobables (25 % chacun) : $400 \times \tfrac14 = 100$.` },
    ],
  },
];
