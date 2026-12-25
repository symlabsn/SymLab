// Physique Première S, P6 : travail de la force électrostatique, potentiel. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const e = 1.6e-19;

export default chapitre('pc-1ere-s:P6', {
  source: physique('chapitre sur le travail de la force électrostatique'),
  objectifs: T`
Calculer le travail de la force électrostatique dans un champ uniforme.
Définir le potentiel électrique et la tension entre deux points.
Utiliser la relation entre champ uniforme et tension.
Exprimer une énergie en électronvolts.
Calculer la vitesse d’une particule chargée accélérée par une tension.`,
  prerequis: T`
Travail d’une force constante (chapitre P1) et théorème de l’énergie cinétique (chapitre P2).
Champ électrostatique (chapitre P5).
Tension électrique (Seconde S).`,
  cours: T`
## 1. Travail de la force électrique dans un champ uniforme
Une charge $q$ se déplace de $A$ à $B$ dans un champ uniforme $\vec E$. La force $\vec F = q\vec E$ est constante ; son travail est donc :

$$W_{AB}(\vec F) = \vec F \cdot \overrightarrow{AB} = q\,\vec E \cdot \overrightarrow{AB}$$

Comme pour le poids, ce travail ne dépend pas du chemin suivi : la force électrostatique est **conservative**.

[[deplacement]]

Si $A'$ et $B'$ sont les projetés de $A$ et $B$ sur une ligne de champ, alors $W_{AB}(\vec F) = q\,E \times \overline{A'B'}$, où $\overline{A'B'}$ est compté positivement dans le sens de $\vec E$. Un déplacement **perpendiculaire** au champ ne donne aucun travail.

## 2. Potentiel et tension
Le rapport $\dfrac{W_{AB}}{q}$ ne dépend pas de la charge, mais seulement des points $A$ et $B$ et du champ.

**Définition.** À chaque point du champ on associe un nombre $V$, le **potentiel électrique**, tel que :

$$W_{AB}(\vec F) = q\,(V_A - V_B)$$

La **tension** (ou différence de potentiel) entre $A$ et $B$ est $U_{AB} = V_A - V_B$. Donc :

$$W_{AB}(\vec F) = q\,U_{AB}$$

- $V$ et $U$ s’expriment en **volts** (V) ; $W$ en joules et $q$ en coulombs : $1 \text{ V} = 1 \text{ J/C}$.
- $U_{BA} = -U_{AB}$, et pour trois points : $U_{AC} = U_{AB} + U_{BC}$ (additivité des tensions).
- Le potentiel est défini à une constante près : on choisit un point de potentiel **zéro** (la masse, la Terre ou une plaque).

## 3. Champ uniforme et tension
En comparant les deux expressions du travail : $\vec E \cdot \overrightarrow{AB} = V_A - V_B$.

Entre deux plaques parallèles distantes de $d$ et soumises à la tension $U$ :

$$E = \frac{\lvert U \rvert}{d}$$

$U$ en volts, $d$ en mètres, donc $E$ en **volts par mètre**.

**Sens.** Le vecteur $\vec E$ est toujours dirigé dans le sens des **potentiels décroissants** : de la plaque de plus haut potentiel (positive) vers celle de plus bas potentiel (négative).

**Surface équipotentielle.** C’est l’ensemble des points de même potentiel. Dans un champ uniforme, ce sont des **plans perpendiculaires** aux lignes de champ. Autour d’une charge ponctuelle, ce sont des sphères centrées sur la charge.

[[potentiels]]

Si la plaque négative est prise comme origine ($V = 0$ et $x = 0$) et l’axe orienté vers la plaque positive, le potentiel croît régulièrement : $V(x) = E\,x$.

## 4. Énergie potentielle électrostatique
Puisque la force est conservative, on définit l’énergie potentielle d’une charge $q$ placée en un point de potentiel $V$ :

$$E_{pe} = q\,V \qquad \text{et} \qquad W_{AB}(\vec F) = E_{pe}(A) - E_{pe}(B)$$

Quand seule la force électrique travaille, l’énergie totale $\dfrac12 mv^2 + qV$ est constante.

**L’électronvolt.** À l’échelle des particules, le joule est trop grand. L’**électronvolt** (eV) est l’énergie qu’acquiert une charge $e$ sous une tension de 1 V :

$$1 \text{ eV} = 1{,}6 \times 10^{-19} \text{ J}$$

Multiples : 1 keV $= 10^{3}$ eV ; 1 MeV $= 10^{6}$ eV.

## 5. Accélérer une particule chargée
Une particule de charge $q$ et de masse $m$ part sans vitesse de $A$ et arrive en $B$ ; seule la force électrique agit (le poids est négligeable). Le théorème de l’énergie cinétique donne :

$$\frac12 mv_B^2 - 0 = q\,U_{AB} \qquad \text{donc} \qquad v_B = \sqrt{\frac{2\,q\,U_{AB}}{m}}$$

Il faut $q\,U_{AB} > 0$ : une charge positive est accélérée vers les potentiels décroissants, une charge **négative** (un électron) vers les potentiels **croissants**.

[[canon]]

C’est le principe du **canon à électrons** d’un oscilloscope et des tubes à rayons X.

> La vitesse ne dépend que de la tension, pas de la distance entre les plaques. Cette formule cesse d’être valable quand la vitesse approche celle de la lumière.

## 6. Méthode et erreurs fréquentes
1. Faire un schéma avec les plaques, leur signe, $\vec E$ et $\vec F$.
2. Déterminer le signe de $q$ et celui de $U_{AB} = V_A - V_B$.
3. Écrire $\Delta E_c = qU_{AB}$ et vérifier le signe du résultat.

**À éviter :** confondre $U_{AB}$ et $U_{BA}$ ; oublier le signe de $q$ ; garder $d$ en centimètres dans $E = \dfrac Ud$ ; mélanger joules et électronvolts dans une même équation.`,
  figures: {
    deplacement: { titre: T`Dans un champ uniforme, seul compte le déplacement le long du champ, $A'B'$.`, vue: [-0.6, 9.4, -0.8, 5], l: 400, objets: [...[4.6, 3.4, 2.2, 1].map((y) => ['vec', 0, y, 9, y, '', { c: 'g', e: 1.2 }]), ['txt', 8.8, 4.05, '>E', { c: 'v' }], ['pt', 1.4, 1.7, 'A', 'o'], ['pt', 6.8, 3.9, 'B', 'ne'], ['par', (t) => [1.4 + 5.4 * t, 1.7 + 2.2 * t + 0.8 * Math.sin(2 * Math.PI * t)], 0, 1, { c: 'o' }], ['seg', 1.4, 1.7, 6.8, 3.9, { c: 'b' }], ['seg', 1.4, 1.7, 1.4, 0, { t: 1, c: 'n', e: 1.2 }], ['seg', 6.8, 3.9, 6.8, 0, { t: 1, c: 'n', e: 1.2 }], ['vec', 1.4, 0, 6.8, 0, '', { c: 'r' }], ['pt', 1.4, 0, 'A′', 's'], ['pt', 6.8, 0, 'B′', 's']] },
    potentiels: { titre: 'Entre deux plaques, le champ va des potentiels élevés vers les potentiels faibles ; les plans parallèles aux plaques sont équipotentiels.', vue: [-1.6, 9.8, -1.5, 4.9], l: 420, objets: [['rect', -0.3, 0, 0.3, 4, { f: 'r', c: 'r' }], ['rect', 8, 0, 0.3, 4, { f: 'b', c: 'b' }], ...[0.6, 2, 3.4].map((y) => ['vec', 0, y, 8, y, '', { c: 'v', mi: 1, e: 1.6 }]), ...[2, 4, 6].map((x) => ['seg', x, 0, x, 4, { t: 1, c: 'o' }]), ['txt', 2.9, 2.45, '>E', { c: 'v' }], ['txt', -0.15, 4.4, '400 V', { s: 13, c: 'r' }], ['txt', 2, 4.4, '300 V', { s: 13, c: 'o' }], ['txt', 4, 4.4, '200 V', { s: 13, c: 'o' }], ['txt', 6, 4.4, '100 V', { s: 13, c: 'o' }], ['txt', 8.15, 4.4, '0 V', { s: 13, c: 'b' }], ['txt', -0.85, 2, '+', { c: 'r', s: 18 }], ['txt', 8.85, 2, '−', { c: 'b', s: 18 }], ['vec', 4, -0.7, 0, -0.7, '', { c: 'n', e: 1.4 }], ['vec', 4, -0.7, 8, -0.7, '', { c: 'n', e: 1.4 }], ['txt', 4, -1.15, 'd', { s: 14 }]] },
    canon: { titre: T`Canon à électrons : les électrons émis par la cathode sont accélérés vers l’anode percée d’un trou.`, vue: [-1.4, 10.4, -1.6, 4.6], l: 430, objets: [['rect', -0.3, 0, 0.3, 4, { f: 'b', c: 'b' }], ['rect', 6, 0, 0.3, 1.8, { f: 'r', c: 'r' }], ['rect', 6, 2.2, 0.3, 1.8, { f: 'r', c: 'r' }], ['txt', -0.8, 2, '−', { c: 'b', s: 18 }], ['txt', 6.75, 3.2, '+', { c: 'r', s: 18 }], ['vec', 0.5, 2, 1.8, 2, '', { c: 'o' }], ['vec', 2.6, 2, 5, 2, '', { c: 'o' }], ['vec', 6.8, 2, 9.8, 2, '>v', { c: 'o', k: 0.75 }], ['vec', 5, 3.4, 1.6, 3.4, '>E', { c: 'v' }], ['vec', 2.2, 1, 4, 1, '>F', { c: 'b', dy: 20 }], ['txt', -0.15, 4.4, 'cathode', { s: 13 }], ['txt', 6.15, 4.4, 'anode', { s: 13 }], ['seg', -0.15, 0, -0.15, -1.1], ['seg', 6.15, 0, 6.15, -1.1], ['dip', 'G', -0.15, -1.1, 6.15, -1.1, '']] },
  },
  essentiel: [
    ['f', 'Travail', T`$W_{AB}(\vec F) = q\vec E \cdot \overrightarrow{AB} = q(V_A - V_B) = qU_{AB}$, indépendant du chemin.`],
    ['d', 'Tension', T`$U_{AB} = V_A - V_B = -U_{BA}$ ; $U_{AC} = U_{AB} + U_{BC}$ ; unité : le volt.`],
    ['f', 'Champ entre deux plaques', T`$E = \dfrac{\lvert U \rvert}{d}$ ; $\vec E$ est dirigé vers les potentiels décroissants.`],
    ['f', 'Énergie potentielle', T`$E_{pe} = qV$.`],
    ['f', 'Électronvolt', T`$1$ eV $= 1{,}6 \times 10^{-19}$ J.`],
    ['p', 'Accélération', T`$\dfrac12 mv^2 = \lvert qU \rvert$ pour une particule partie sans vitesse.`],
  ],
  exemples: [
    X('Travail et tension', T`Deux plaques parallèles distantes de 5,0 cm sont soumises à une tension de 400 V. Une charge $q = +2{,}0$ nC va de la plaque positive à la plaque négative. Calculer le champ, la force et le travail (de deux façons).`,
      T`$E = \dfrac Ud = \dfrac{400}{0{,}050} = 8000$ V/m. ¶ $F = qE = 2{,}0 \times 10^{-9} \times 8000 = 1{,}6 \times 10^{-5}$ N. ¶ Avec la force : $W = F \times d = 1{,}6 \times 10^{-5} \times 0{,}050 = 8{,}0 \times 10^{-7}$ J. ¶ Avec la tension : $W = qU = 2{,}0 \times 10^{-9} \times 400 = 8{,}0 \times 10^{-7}$ J.`,
      T`$E = 8{,}0 \times 10^{3}$ V/m, $F = 1{,}6 \times 10^{-5}$ N et $W = 8{,}0 \times 10^{-7}$ J.`),
    X('Vitesse d’un électron', T`Un électron part sans vitesse de la cathode et arrive à l’anode sous une tension de 1 000 V. Calculer son énergie cinétique en eV et en J, puis sa vitesse ($m = 9{,}1 \times 10^{-31}$ kg).`,
      T`$E_c = eU = 1000$ eV $= 1{,}0$ keV. ¶ En joules : $E_c = 1{,}6 \times 10^{-19} \times 1000 = 1{,}6 \times 10^{-16}$ J. ¶ $v = \sqrt{\dfrac{2E_c}{m}} = \sqrt{\dfrac{3{,}2 \times 10^{-16}}{9{,}1 \times 10^{-31}}} \approx 1{,}9 \times 10^{7}$ m/s.`,
      T`$v \approx 1{,}9 \times 10^{7}$ m/s, soit environ 6 % de la vitesse de la lumière.`),
    X('Potentiel d’un point', T`Deux plaques $P$ et $N$ sont distantes de 8,0 cm, avec $V_P = 400$ V et $V_N = 0$. Calculer le potentiel d’un point $M$ situé à 3,0 cm de $P$, puis $U_{PM}$.`,
      T`$E = \dfrac{400}{0{,}080} = 5000$ V/m, dirigé de $P$ vers $N$. ¶ $M$ est à $8{,}0 - 3{,}0 = 5{,}0$ cm de $N$ : $V_M = E \times 0{,}050 = 250$ V. ¶ $U_{PM} = V_P - V_M = 400 - 250 = 150$ V.`,
      T`$V_M = 250$ V et $U_{PM} = 150$ V.`),
  ],
  exercices: [
    N(1, 'Une charge de 3 µC passe d’un point à 12 V à un point à 2 V. Calculer le travail de la force électrique en microjoules.', 30, T`$W = q(V_A - V_B) = 3 \times (12 - 2) = 30$ µJ.`, { unite: 'µJ', calc: () => 3 * 10 }),
    N(1, 'Deux plaques distantes de 4 cm sont soumises à une tension de 200 V. Calculer le champ en V/m.', 5000, T`$E = \dfrac Ud = \dfrac{200}{0{,}04} = 5000$ V/m.`, { unite: 'V/m', calc: () => 200 / 0.04, tol: 1e-6 }),
    C(1, T`Le vecteur champ $\vec E$ est dirigé :`, 'vers les potentiels croissants ¶ vers les potentiels décroissants ¶ le long des équipotentielles ¶ vers la plaque positive', 1, 'Il va de la plaque positive (haut potentiel) vers la plaque négative.'),
    C(1, T`Si $U_{AB} = 50$ V et $U_{BC} = -20$ V, alors $U_{AC}$ vaut :`, '70 V ¶ 30 V ¶ −30 V ¶ −70 V', 1, T`$U_{AC} = U_{AB} + U_{BC} = 50 - 20 = 30$ V.`),
    N(1, T`Une énergie de $4{,}8 \times 10^{-19}$ J correspond à combien d’électronvolts ?`, 3, T`$\dfrac{4{,}8 \times 10^{-19}}{1{,}6 \times 10^{-19}} = 3$ eV.`, { unite: 'eV', calc: () => 4.8e-19 / e, tol: 1e-6 }),
    N(2, T`Un proton ($m = 1{,}67 \times 10^{-27}$ kg), au départ immobile, est accéléré par une tension de 500 V. Calculer sa vitesse en km/s, arrondie à l’unité.`, 310, T`$\dfrac12 mv^2 = eU = 1{,}6 \times 10^{-19} \times 500 = 8{,}0 \times 10^{-17}$ J. ¶ $v = \sqrt{\dfrac{1{,}6 \times 10^{-16}}{1{,}67 \times 10^{-27}}} \approx 3{,}10 \times 10^{5}$ m/s, soit environ 310 km/s.`, { unite: 'km/s', tol: 1, calc: () => Math.sqrt((2 * e * 500) / 1.67e-27) / 1000 }),
    C(2, 'Un électron abandonné sans vitesse entre deux plaques chargées se déplace :', 'vers la plaque négative ¶ vers la plaque positive ¶ parallèlement aux plaques ¶ il reste immobile', 1, 'Sa charge est négative : il va vers les potentiels croissants.'),
    N(2, T`Quelle tension, en volts, faut-il pour donner à un électron partant du repos la vitesse de $8{,}0 \times 10^{6}$ m/s ? ($m = 9{,}1 \times 10^{-31}$ kg ; arrondir à l’unité)`, 182, T`$U = \dfrac{mv^2}{2e} = \dfrac{9{,}1 \times 10^{-31} \times (8{,}0 \times 10^{6})^2}{3{,}2 \times 10^{-19}} = 182$ V.`, { unite: 'V', tol: 0.5, calc: () => (9.1e-31 * 64e12) / (2 * e) }),
    L(2, T`Dans un champ uniforme horizontal $E = 2000$ V/m dirigé vers la droite, on considère un rectangle $ABCD$ avec $AB = 10$ cm horizontal ($B$ à droite de $A$) et $BC = 5$ cm vertical.

1. Calculer $U_{AB}$, $U_{BC}$ et $U_{AC}$.
2. Une charge $q = -4{,}0$ nC va de $A$ à $C$. Calculer le travail de la force électrique en passant par $B$, puis directement.
3. Ce travail est-il moteur ? Expliquer.`,
      T`$U_{AB} = E \times AB = 2000 \times 0{,}10 =$ **200 V** ; $\overrightarrow{BC}$ est perpendiculaire à $\vec E$, donc $U_{BC} =$ **0 V** ; $U_{AC} =$ **200 V**. ¶ Par $B$ : $W = q \times 200 + 0 = -8{,}0 \times 10^{-7}$ J ; directement : $qU_{AC} = -8{,}0 \times 10^{-7}$ J. **Même résultat** : le travail ne dépend pas du chemin. ¶ Il est **résistant** : la force, de sens contraire à $\vec E$, est dirigée vers la gauche alors que la charge va vers la droite.`),
    N(2, T`Un nuage d’orage est à 1 000 m du sol et la tension entre le nuage et le sol vaut $5{,}0 \times 10^{7}$ V. Un éclair transporte 20 C. Calculer l’énergie transférée en mégajoules.`, 1000, T`$W = qU = 20 \times 5{,}0 \times 10^{7} = 10^{9}$ J, soit 1 000 MJ.`, { unite: 'MJ', calc: () => (20 * 5e7) / 1e6 }),
    L(3, T`Une particule α (charge $+2e$, masse $6{,}6 \times 10^{-27}$ kg) entre avec la vitesse $v_0 = 3{,}0 \times 10^{5}$ m/s par un trou de la plaque négative $N$ et se dirige vers la plaque positive $P$. La tension entre les plaques est $U_{PN} = 1500$ V et la distance 6,0 cm.

1. La particule est-elle accélérée ou freinée ?
2. Calculer son énergie cinétique initiale en eV.
3. Atteint-elle la plaque $P$ ? Sinon, à quelle distance de $N$ fait-elle demi-tour ?`,
      T`Sa charge est positive et elle va vers les potentiels croissants : elle est **freinée**. ¶ $E_{c0} = \dfrac12 \times 6{,}6 \times 10^{-27} \times (3{,}0 \times 10^{5})^2 = 2{,}97 \times 10^{-16}$ J, soit $\dfrac{2{,}97 \times 10^{-16}}{1{,}6 \times 10^{-19}} \approx$ **1 856 eV**. ¶ Pour atteindre $P$, il faudrait $2 \times 1500 = 3000$ eV : elle **n’atteint pas** la plaque. Elle s’arrête au potentiel $V = \dfrac{1856}{2} = 928$ V : $x = \dfrac{928}{1500} \times 6{,}0 \approx$ **3,7 cm**, puis repart vers $N$.`),
    L(3, T`**Problème : l’accélérateur en deux étages.** Des ions $\text{Li}^{+}$ ($m = 1{,}16 \times 10^{-26}$ kg), émis sans vitesse, traversent un premier espace soumis à la tension $U_1 = 2000$ V, puis un second soumis à $U_2 = 3000$ V, toujours dans le sens qui les accélère.

1. Calculer l’énergie cinétique, en keV, après chaque étage.
2. Calculer la vitesse finale.
3. Quel serait le résultat avec un seul étage de 5 000 V ? Conclure.
4. Avec les mêmes tensions, des ions $\text{Li}^{+}$ d’un isotope plus léger seraient-ils plus rapides ? Que vaut leur énergie cinétique ?`,
      T`Après le premier étage : **2,0 keV** ; après le second : $2{,}0 + 3{,}0 =$ **5,0 keV**. ¶ $E_c = 5000 \times 1{,}6 \times 10^{-19} = 8{,}0 \times 10^{-16}$ J ; $v = \sqrt{\dfrac{1{,}6 \times 10^{-15}}{1{,}16 \times 10^{-26}}} \approx 3{,}7 \times 10^{5}$ m/s. ¶ Le résultat est le **même** : seule compte la tension totale. ¶ L’énergie cinétique serait la même (5,0 keV, car la charge est la même), mais la masse étant plus petite, la vitesse serait **plus grande**.`),
    N(3, T`Entre deux plaques distantes de 10 cm, un électron part sans vitesse de la plaque négative. La tension est 300 V. Calculer sa vitesse à mi-chemin, sous la forme $a \times 10^{6}$ m/s ; donner $a$ au dixième ($m = 9{,}1 \times 10^{-31}$ kg).`, 7.3, T`À mi-chemin, la tension parcourue est 150 V. ¶ $v = \sqrt{\dfrac{2 \times 1{,}6 \times 10^{-19} \times 150}{9{,}1 \times 10^{-31}}} \approx 7{,}3 \times 10^{6}$ m/s.`, { tol: 0.05, calc: () => Math.sqrt((2 * e * 150) / 9.1e-31) / 1e6 }),
  ],
  questions: [
    V('Quelle ressemblance y a-t-il entre le poids et la force électrique dans un champ uniforme ?', 'Les deux forces sont constantes et conservatives : leur travail ne dépend que des positions de départ et d’arrivée.'),
    V('Un oiseau posé sur un seul fil de ligne électrique ne risque rien. Pourquoi ?', 'Ses deux pattes sont presque au même potentiel : la tension entre elles est très faible, et le courant qui le traverse aussi.'),
    V('Pourquoi néglige-t-on le poids d’un électron ?', 'Il est environ 10¹⁵ fois plus petit que la force électrique dans les champs habituels.'),
    V('Que vaut le travail de la force électrique le long d’une surface équipotentielle ?', T`Il est nul, car $V_A = V_B$.`),
  ],
  quiz: [
    Q('Le travail de la force électrique entre A et B est :', T`$q\,U_{AB}$ ¶ $\dfrac{U_{AB}}{q}$ ¶ $q\,E$ ¶ $E\,U_{AB}$`, 0, T`$W_{AB} = q(V_A - V_B) = qU_{AB}$.`),
    Q('Un volt est égal à :', 'un joule par coulomb ¶ un newton par coulomb ¶ un coulomb par joule ¶ un watt par mètre', 0, T`$U = \dfrac Wq$.`),
    Q('Le champ entre deux plaques est doublé si :', 'on double la distance ¶ on divise la distance par deux à tension constante ¶ on divise la tension par deux ¶ on double la charge témoin', 1, T`$E = \dfrac Ud$.`),
    Q('L’électronvolt est une unité :', 'de tension ¶ de charge ¶ d’énergie ¶ de champ', 2, T`$1$ eV $= 1{,}6 \times 10^{-19}$ J.`),
    Q('Pour quadrupler l’énergie cinétique acquise par un électron partant du repos, il faut multiplier la tension par :', '2 ¶ 4 ¶ 8 ¶ 16', 1, T`$E_c = eU$ : l’énergie est proportionnelle à la tension (et la vitesse est alors doublée).`),
    Q('Les surfaces équipotentielles d’un champ uniforme sont :', 'des sphères ¶ des plans parallèles au champ ¶ des plans perpendiculaires au champ ¶ des cylindres', 2, 'Un déplacement perpendiculaire au champ ne change pas le potentiel.'),
  ],
  controles: [
    ['électron 1000 V', () => [Math.sqrt((2 * e * 1000) / 9.1e-31) / 1e7, 1.9, 0.05]],
    ['alpha', () => [((2.97e-16 / e / 2) / 1500) * 6, 3.7, 0.05]],
    ['Li', () => [Math.sqrt(1.6e-15 / 1.16e-26) / 1e5, 3.7, 0.05]],
    ['poids électron', () => Math.abs(Math.log10((e * 1e4) / 9.1e-30) - 15) < 1.5],
  ],
});
