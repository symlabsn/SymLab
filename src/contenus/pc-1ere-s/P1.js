// Physique Première S, P1 : travail et puissance. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const rad = Math.PI / 180;

export default chapitre('pc-1ere-s:P1', {
  source: physique('chapitre sur le travail et la puissance d’une force'),
  objectifs: T`
Calculer le travail d’une force constante lors d’un déplacement rectiligne.
Reconnaître un travail moteur, résistant ou nul.
Calculer le travail du poids, de la tension d’un ressort et d’un couple.
Calculer une puissance moyenne et une puissance instantanée, en translation et en rotation.
Convertir des joules en kilowattheures.`,
  prerequis: T`
Forces, poids et tension d’un ressort (Seconde S).
Produit scalaire de deux vecteurs (maths, Première S).
Vitesse d’un point, vitesse angulaire.`,
  cours: T`
## 1. Travail d’une force constante
Pour pousser une charrette, il ne suffit pas d’exercer une force : il faut que son point d’application **se déplace**. Le travail mesure l’effet de la force au cours de ce déplacement.

**Définition.** Le **travail** d’une force constante $\vec F$ dont le point d’application se déplace de $A$ à $B$ en ligne droite est le produit scalaire :

$$W_{AB}(\vec F) = \vec F \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$$

- $F$ en newtons (N), $AB$ en mètres (m) ;
- $\alpha$ est l’angle entre $\vec F$ et $\overrightarrow{AB}$ ;
- $W$ en **joules** (J) : $1 \text{ J} = 1 \text{ N} \times 1 \text{ m}$.

[[travail]]

Avec des coordonnées, si $\vec F(F_x\,;\,F_y)$ et $\overrightarrow{AB}(x_B - x_A\,;\,y_B - y_A)$, alors $W_{AB}(\vec F) = F_x(x_B - x_A) + F_y(y_B - y_A)$.

**Travail moteur, résistant ou nul.** Le travail est une grandeur **algébrique** ; son signe est celui de $\cos\alpha$.

| Angle $\alpha$ | Signe du travail | Nom | Exemple |
|---|---|---|---|
| $0° \le \alpha < 90°$ | $W > 0$ | **moteur** | traction d’une charrette |
| $\alpha = 90°$ | $W = 0$ | **nul** | réaction d’un sol sans frottement |
| $90° < \alpha \le 180°$ | $W < 0$ | **résistant** | frottement |

> Une force **perpendiculaire au déplacement** ne travaille pas, même si elle est très grande.

## 2. Travail du poids
Un solide de masse $m$ passe d’un point $A$ d’altitude $z_A$ à un point $B$ d’altitude $z_B$, par un chemin quelconque. On découpe ce chemin en petits déplacements ; le poids est constant, on peut donc le mettre en facteur :

$$W_{AB}(\vec P) = \vec P \cdot \left(\overrightarrow{AM_1} + \overrightarrow{M_1M_2} + \cdots + \overrightarrow{M_nB}\right) = \vec P \cdot \overrightarrow{AB}$$

Avec un axe vertical orienté vers le haut, $\vec P$ a pour coordonnée $-mg$ et l’on obtient :

$$W_{AB}(\vec P) = mg(z_A - z_B)$$

[[poids]]

Le travail du poids ne dépend **que des altitudes** de départ et d’arrivée, pas du chemin suivi. Si $h$ est la dénivellation, $W = +mgh$ quand le solide **descend** et $W = -mgh$ quand il **monte**.

## 3. Travail d’une force variable : la tension d’un ressort
Quand la force change en cours de route, on découpe le trajet en déplacements $\overrightarrow{\delta\ell}$ si petits que la force y est presque constante. Le **travail élémentaire** vaut $\delta W = \vec F \cdot \overrightarrow{\delta\ell}$ et le travail total est la somme de tous ces travaux élémentaires.

**Ressort.** Un ressort de raideur $k$, allongé de $x$, exerce sur l’objet accroché à son extrémité une tension de valeur $T = kx$, opposée à l’allongement. Pour un petit allongement supplémentaire $\delta x$, $\delta W = -kx\,\delta x$ : au signe près, c’est l’aire d’un petit rectangle sous la droite $T = kx$. La somme est l’aire du trapèze entre $x_A$ et $x_B$.

[[ressort]]

$$W_{AB}(\vec T) = \frac12 k x_A^2 - \frac12 k x_B^2$$

Si l’on **étire** le ressort ($x_B > x_A > 0$), le travail de la tension est résistant. L’opérateur qui étire lentement le ressort fournit le travail opposé : $W_{op} = \dfrac12 k x_B^2 - \dfrac12 k x_A^2$.

## 4. Puissance
Deux élèves montent le même sac au même étage : ils fournissent le même travail, mais le plus rapide développe une plus grande **puissance**.

**Puissance moyenne** : $\mathcal P_m = \dfrac{W}{\Delta t}$, avec $W$ en joules, $\Delta t$ en secondes et $\mathcal P_m$ en **watts** (W).

**Puissance instantanée.** Pendant une durée très courte, le point d’application se déplace de $\vec v\,\delta t$ ; donc :

$$\mathcal P = \vec F \cdot \vec v = F\,v\cos\alpha$$

**Autres unités.**
- Le **kilowattheure** est une unité d’énergie : c’est l’énergie fournie par une puissance de 1 000 W pendant 3 600 s, soit $3{,}6 \times 10^{6}$ J.
- Le **cheval-vapeur** est une ancienne unité de puissance : $1$ ch $\approx 736$ W.

| Appareil ou activité | Puissance approximative |
|---|---|
| élève qui monte un escalier | 300 W |
| moteur de petite pompe à eau | 750 W |
| moto 125 cm³ | 8 kW |
| voiture | 60 kW |
| centrale solaire de Bokhol | 20 MW |

## 5. Travail et puissance en rotation
**Rappel.** Le **moment** d’une force $\vec F$ par rapport à un axe $\Delta$ perpendiculaire à cette force est $\mathcal M_\Delta(\vec F) = \pm F \times d$, où $d$ est le **bras de levier** (distance de l’axe à la droite d’action). Il s’exprime en N·m ; il est positif si la force fait tourner dans le sens positif choisi.

[[manivelle]]

Une force de valeur $F$ reste tangente au cercle de rayon $R$ décrit par son point d’application. Quand le solide tourne d’un angle $\theta$ (en **radians**), le point d’application parcourt l’arc $R\theta$ et $W = F \times R\theta$. On généralise :

$$W = \mathcal M_\Delta \times \theta \qquad \text{et} \qquad \mathcal P = \mathcal M_\Delta \times \omega$$

où le moment est constant et où $\omega$ est la **vitesse angulaire** en rad/s. Un tour vaut $2\pi$ rad ; $N$ tours par minute donnent $\omega = \dfrac{2\pi N}{60}$.

**Couple de torsion.** Un fil tordu d’un angle $\theta$ exerce un couple de rappel de moment $-C\theta$, où $C$ est sa constante de torsion en N·m/rad. Par analogie avec le ressort : $W = \dfrac12 C\theta_1^2 - \dfrac12 C\theta_2^2$ quand la torsion passe de $\theta_1$ à $\theta_2$.

## 6. Méthode et erreurs fréquentes
**Pour calculer un travail :**
1. choisir le système et le référentiel ;
2. dessiner les forces au point d’application ;
3. repérer l’angle entre chaque force et le déplacement ;
4. calculer chaque travail avec son signe, puis faire la somme si on demande le travail total.

**À éviter :**
- écrire $W = mgh$ sans réfléchir au signe ;
- prendre la pente de la route pour l’angle entre le poids et le déplacement ;
- utiliser $W = kx \times x$ pour un ressort : la force varie, il faut le facteur $\dfrac12$ ;
- oublier de convertir les tours en radians ;
- confondre kW (puissance) et kWh (énergie).`,
  figures: {
    travail: { titre: T`Travail d’une force constante : l’angle $\alpha$ est entre la force et le déplacement.`, vue: [-0.6, 10.4, -1, 4.4], l: 420, objets: [['seg', -0.4, 0, 10.2, 0, { c: 'g' }], ['rect', 0.2, 0, 2.2, 1.3, { f: 'j' }], ['pt', 2.4, 0.9, ''], ['vec', 2.4, 0.9, 5.4, 3.1, '>F', { c: 'r', dx: -12 }], ['seg', 2.4, 0.9, 5.2, 0.9, { t: 1, c: 'g' }], ['arc', 2.4, 0.9, 1.5, 0, 36, 'α', { c: 'o', dr: 14 }], ['rect', 6.9, 0, 2.2, 1.3, { f: 'w', t: 1, c: 'g' }], ['vec', 2.4, -0.55, 9.1, -0.55, '>AB', { c: 'b', dy: -7 }]] },
    poids: { titre: 'Trois chemins entre A et B : le travail du poids est le même.', vue: [-0.5, 9.6, -0.6, 5.4], l: 400, objets: [['vec', 0, -0.3, 0, 5.2, '', { c: 'n', e: 1.4 }], ['txt', 0.4, 5, 'z', { c: 'n' }], ['seg', 0, 4.2, 1.6, 4.2, { t: 1, c: 'g' }], ['txt', -0.25, 4.2, 'z_A', { c: 'n', a: 'end' }], ['seg', 0, 0.8, 8, 0.8, { t: 1, c: 'g' }], ['txt', -0.25, 0.8, 'z_B', { c: 'n', a: 'end' }], ['seg', 1.6, 4.2, 8, 0.8, { c: 'b' }], ['par', (t) => [1.6 + 6.4 * t, 4.2 - 3.4 * t + 1.5 * Math.sin(Math.PI * t)], 0, 1, { c: 'v' }], ['par', (t) => [1.6 + 6.4 * t, 4.2 - 3.4 * t - 1.1 * Math.sin(2 * Math.PI * t) - 0.5 * Math.sin(Math.PI * t)], 0, 1, { c: 'o' }], ['pt', 1.6, 4.2, 'A', 'n'], ['pt', 8, 0.8, 'B', 'e'], ['vec', 6.9, 4.8, 6.9, 3.4, '>P', { c: 'r', dx: 14, dy: 4 }], ['seg', 8.9, 4.2, 8.9, 0.8, { c: 'g' }], ['txt', 9.25, 2.5, 'h', { c: 'n' }]] },
    ressort: { titre: T`Valeur de la tension : le travail est, au signe près, l’aire du trapèze.`, vue: [0, 10, 0, 6.4], l: 380, h: 240, axes: { x: 'x', y: 'T', px: 20, py: 20, grille: false, sansNombres: true }, courbes: [[(x) => 0.6 * x, { c: 'r', de: 0, a: 10 }]], objets: [['aire', (x) => 0.6 * x, 3, 8, { f: 'j' }], ['seg', 3, 0, 3, 1.8, { c: 'n' }], ['seg', 8, 0, 8, 4.8, { c: 'n' }], ['rect', 5.2, 0, 0.4, 3.24, { f: 'b', c: 'b' }], ['txt', 2.75, 0.35, 'x_A', { c: 'n', a: 'end', s: 14 }], ['txt', 8.15, 0.35, 'x_B', { c: 'n', a: 'start', s: 14 }], ['seg', 0, 4.8, 8, 4.8, { t: 1, c: 'g' }], ['seg', 0, 1.8, 3, 1.8, { t: 1, c: 'g' }], ['txt', 0.2, 5.15, 'k x_B', { c: 'n', a: 'start', s: 14 }], ['txt', 0.2, 2.2, 'k x_A', { c: 'n', a: 'start', s: 14 }], ['txt', 6.6, 1.3, 'aire', { c: 'n', s: 14 }], ['txt', 7.2, 5.6, 'T = k x', { c: 'r', s: 14, a: 'end' }]] },
    manivelle: { titre: T`Force tangente au cercle : quand le solide tourne de $\theta$, l’arc parcouru vaut $R\theta$.`, vue: [-3.6, 5, -3, 3.2], l: 340, objets: [['cer', 0, 0, 2.4, { f: 'g', c: 'n' }], ['pt', 0, 0, 'Δ', 'so'], ['seg', 0, 0, 2.4, 0, { nom: 'R', dy: 18 }], ['seg', 0, 0, 1.2, 2.078, { t: 1 }], ['arc', 0, 0, 0.8, 0, 60, 'θ', { c: 'o', fl: 1 }], ['pt', 2.4, 0, 'A', 'se'], ['vec', 2.4, 0, 2.4, 2, '>F', { c: 'r', dx: 14, dy: 4 }], ['pt', 1.2, 2.078, 'A′', 'n'], ['vec', 1.2, 2.078, -0.532, 3.078, '', { c: 'r', t: 1, e: 1.8 }]] },
  },
  essentiel: [
    ['d', 'Travail d’une force constante', T`$W_{AB}(\vec F) = \vec F \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$, en joules.`],
    ['p', 'Signe', 'Moteur si positif, résistant si négatif, nul si la force est perpendiculaire au déplacement.'],
    ['f', 'Poids', T`$W_{AB}(\vec P) = mg(z_A - z_B)$ : positif à la descente, négatif à la montée, indépendant du chemin.`],
    ['f', 'Ressort et fil de torsion', T`$W = \dfrac12 k(x_A^2 - x_B^2)$ et $W = \dfrac12 C(\theta_1^2 - \theta_2^2)$.`],
    ['f', 'Puissance', T`$\mathcal P_m = \dfrac{W}{\Delta t}$ et $\mathcal P = \vec F \cdot \vec v$, en watts ; $1$ kWh $= 3{,}6 \times 10^{6}$ J.`],
    ['f', 'Rotation', T`$W = \mathcal M_\Delta \times \theta$ et $\mathcal P = \mathcal M_\Delta \times \omega$, avec $\theta$ en radians et $\omega$ en rad/s.`],
  ],
  exemples: [
    X('Travaux de toutes les forces', T`Un âne tire une charrette sur 200 m de route horizontale. La force de traction vaut 300 N et fait un angle de 30° avec la route. Les frottements équivalent à une force de 240 N opposée au déplacement. Calculer le travail de chaque force et le travail total.`,
      T`Traction : $W_1 = 300 \times 200 \times \cos 30° \approx 51962$ J, soit environ 52,0 kJ. ¶ Frottements : l’angle est 180°, donc $W_2 = -240 \times 200 = -48000$ J. ¶ Le poids et la réaction normale sont perpendiculaires au déplacement : leurs travaux sont nuls. ¶ Travail total : $51962 - 48000 = 3962$ J.`,
      'Le travail total vaut environ 4,0 kJ ; il est moteur.'),
    X('Montée sur un plan incliné', T`On hisse une caisse de 40 kg sur une rampe de 5,0 m inclinée de 20°. Calculer le travail du poids ($g = 10$ N/kg).`,
      T`Dénivellation : $h = 5{,}0 \times \sin 20° \approx 1{,}71$ m. ¶ La caisse monte : $W(\vec P) = -mgh$. ¶ $W(\vec P) = -40 \times 10 \times 5{,}0 \times \sin 20° \approx -684$ J.`,
      T`$W(\vec P) \approx -684$ J : travail résistant.`),
    X('Étirer un ressort', T`Un ressort a une raideur de 80 N/m. Quel travail un opérateur fournit-il pour l’allonger lentement de 0 à 10 cm, puis de 10 cm à 20 cm ?`,
      T`Première étape : $W_1 = \dfrac12 \times 80 \times 0{,}10^2 = 0{,}40$ J. ¶ Deuxième étape : $W_2 = \dfrac12 \times 80 \times (0{,}20^2 - 0{,}10^2) = 1{,}2$ J. ¶ La force est plus grande pendant la deuxième étape : le même allongement coûte trois fois plus.`,
      T`$W_1 = 0{,}40$ J et $W_2 = 1{,}2$ J.`),
    X('Puits à manivelle', T`Pour tirer un seau, on exerce une force de 50 N, tangente au cercle de rayon 40 cm décrit par la poignée d’une manivelle. On fait 15 tours en 30 s. Calculer le travail et la puissance.`,
      T`Moment : $\mathcal M = 50 \times 0{,}40 = 20$ N·m. ¶ Angle : $\theta = 15 \times 2\pi \approx 94{,}2$ rad. ¶ $W = 20 \times 30\pi \approx 1885$ J. ¶ $\mathcal P = \dfrac{20 \times 30\pi}{30} \approx 62{,}8$ W.`,
      T`$W \approx 1{,}9$ kJ et $\mathcal P \approx 63$ W.`),
  ],
  exercices: [
    N(1, 'Une force constante de 25 N s’exerce dans le sens du déplacement sur 12 m. Calculer son travail en joules.', 300, T`$\alpha = 0°$ et $\cos 0° = 1$. ¶ $W = 25 \times 12 = 300$ J.`, { unite: 'J', calc: () => 25 * 12 }),
    C(1, 'Une élève porte son sac à bout de bras et marche sur un sol horizontal à vitesse constante. Le travail du poids du sac est :', 'moteur ¶ résistant ¶ nul ¶ impossible à connaître', 2, 'Le poids est vertical et le déplacement horizontal : ils sont perpendiculaires, le travail est nul.'),
    N(1, 'Un moteur fournit un travail de 45 kJ en 1 min 30 s. Calculer sa puissance moyenne en watts.', 500, T`1 min 30 s = 90 s. ¶ $\mathcal P = \dfrac{45000}{90} = 500$ W.`, { unite: 'W', calc: () => 45000 / 90 }),
    N(1, T`Une noix de coco de 1,5 kg tombe d’une hauteur de 12 m. Calculer le travail de son poids en joules ($g = 10$ N/kg).`, 180, T`La noix descend : $W = mgh = 1{,}5 \times 10 \times 12 = 180$ J.`, { unite: 'J', calc: () => 1.5 * 10 * 12 }),
    C(1, 'Le kilowattheure est une unité :', 'de puissance ¶ d’énergie ¶ de force ¶ de temps', 1, T`Un kilowattheure vaut $1000 \times 3600 = 3{,}6 \times 10^{6}$ J : c’est une énergie.`),
    N(2, T`Une force $\vec F$ de 80 N fait un angle de 60° avec le déplacement de longueur 15 m. Calculer son travail en joules.`, 600, T`$W = 80 \times 15 \times \cos 60°$. ¶ $\cos 60° = 0{,}5$, donc $W = 600$ J.`, { unite: 'J', calc: () => 80 * 15 * Math.cos(60 * rad), tol: 1e-6 }),
    N(2, T`Dans un repère orthonormé (unité : le mètre), $\vec F(6\,;\,-2)$ en newtons agit sur un point qui va de $A(1\,;\,4)$ à $B(5\,;\,1)$. Calculer $W_{AB}(\vec F)$ en joules.`, 30, T`$\overrightarrow{AB}(4\,;\,-3)$. ¶ $W = 6 \times 4 + (-2) \times (-3) = 24 + 6 = 30$ J.`, { unite: 'J', calc: () => 6 * (5 - 1) + -2 * (1 - 4) }),
    N(2, 'Un ressort de raideur 200 N/m est déjà allongé de 5 cm. Quel travail, en joules, faut-il fournir pour porter lentement son allongement à 15 cm ?', 2, T`$W = \dfrac12 k(x_B^2 - x_A^2) = \dfrac12 \times 200 \times (0{,}15^2 - 0{,}05^2)$. ¶ $W = 100 \times (0{,}0225 - 0{,}0025) = 100 \times 0{,}02 = 2$ J.`, { unite: 'J', calc: () => 0.5 * 200 * (0.15 ** 2 - 0.05 ** 2), tol: 1e-6 }),
    N(2, 'Un moteur tourne à 1 500 tours par minute et exerce un couple de moment 20 N·m. Calculer sa puissance en kilowatts, arrondie au centième.', 3.14, T`$\omega = \dfrac{2\pi \times 1500}{60} = 50\pi \approx 157$ rad/s. ¶ $\mathcal P = 20 \times 50\pi \approx 3142$ W, soit environ 3,14 kW.`, { unite: 'kW', tol: 0.01, calc: () => (20 * 2 * Math.PI * 1500) / 60 / 1000 }),
    L(2, T`Un car de 12 tonnes roule à 72 km/h sur une route horizontale. L’ensemble des frottements équivaut à une force de 1 800 N opposée au mouvement.

1. À vitesse constante, quelle est la valeur de la force motrice ?
2. Calculer sa puissance en kW.
3. Le car aborde une côte qui s’élève de 4 m pour 100 m parcourus, à la même vitesse. Calculer la nouvelle force motrice et la nouvelle puissance ($g = 10$ N/kg).`,
      T`Le mouvement est rectiligne uniforme : les forces se compensent, la force motrice vaut **1 800 N**. ¶ $72$ km/h $= 20$ m/s ; $\mathcal P = 1800 \times 20 = 36000$ W, soit **36 kW**. ¶ La composante du poids le long de la route est $mg\sin\beta = 12000 \times 10 \times 0{,}04 = 4800$ N. ¶ La force motrice devient $1800 + 4800 =$ **6 600 N** et la puissance $6600 \times 20 = 132000$ W, soit **132 kW**.`),
    L(2, T`Un fil de torsion a pour constante $C = 0{,}050$ N·m/rad. On le tord lentement d’un angle de 180°.

1. Exprimer l’angle en radians.
2. Calculer le travail fourni par l’opérateur.
3. Quel travail supplémentaire faut-il pour atteindre un tour complet ?`,
      T`$180° = \pi$ rad $\approx 3{,}14$ rad. ¶ $W = \dfrac12 C\theta^2 = \dfrac12 \times 0{,}050 \times \pi^2 \approx$ **0,25 J**. ¶ Pour $2\pi$ rad : $\dfrac12 \times 0{,}050 \times (2\pi)^2 \approx 0{,}99$ J ; il faut donc $0{,}99 - 0{,}25 \approx$ **0,74 J** de plus, soit trois fois le premier travail.`),
    L(3, T`**Problème : la motopompe du champ.** Une motopompe élève 18 m³ d’eau par heure, d’un puits profond de 15 m jusqu’à un bassin situé 3 m au-dessus du sol. Masse de 1 m³ d’eau : 1 000 kg ; $g = 10$ N/kg.

1. Calculer le travail minimal nécessaire pour monter l’eau pendant une heure.
2. En déduire la puissance utile de la pompe.
3. Le rendement de la motopompe est 45 %. Calculer la puissance reçue par la pompe.
4. L’énergie coûte 120 F CFA le kWh. Calculer le coût pour 5 heures d’arrosage.`,
      T`Hauteur totale : 18 m. $W = mgh = 18000 \times 10 \times 18 = 3{,}24 \times 10^{6}$ J, soit **3,24 MJ**. ¶ $\mathcal P_u = \dfrac{3{,}24 \times 10^{6}}{3600} =$ **900 W**. ¶ $\mathcal P_r = \dfrac{900}{0{,}45} =$ **2 000 W**. ¶ Énergie pour 5 h : $2 \times 5 = 10$ kWh ; coût : $10 \times 120 =$ **1 200 F CFA**.`),
    L(3, T`Un enfant tire un bidon de 20 kg sur une piste inclinée de 10°, sur une longueur $AB = 30$ m, à vitesse constante. La corde est parallèle à la piste. Les frottements équivalent à une force $f = 25$ N ($g = 10$ N/kg).

1. Faire l’inventaire des forces et calculer le travail du poids, de la réaction normale et des frottements.
2. La vitesse étant constante, la somme des travaux est nulle. En déduire le travail de la traction, puis la valeur de la force.
3. L’enfant met 60 s. Calculer la puissance de la traction.`,
      T`Forces : poids, réaction normale, frottement, traction. $W(\vec P) = -mg \times AB \sin 10° = -20 \times 10 \times 30 \times \sin 10° \approx$ **−1 042 J** ; $W(\vec R_N) =$ **0 J** ; $W(\vec f) = -25 \times 30 =$ **−750 J**. ¶ $W(\vec F) = 1042 + 750 =$ **1 792 J**, donc $F = \dfrac{1792}{30} \approx$ **59,7 N**. ¶ $\mathcal P = \dfrac{1792}{60} \approx$ **29,9 W**.`),
    N(3, T`Une perceuse est alimentée sous une puissance de 600 W ; son rendement mécanique est 70 %. Le foret tourne à 1 200 tours par minute. Calculer le moment du couple exercé sur le foret, en N·m, arrondi au centième.`, 3.34, T`Puissance mécanique : $0{,}70 \times 600 = 420$ W. ¶ $\omega = \dfrac{2\pi \times 1200}{60} = 40\pi \approx 125{,}7$ rad/s. ¶ $\mathcal M = \dfrac{\mathcal P}{\omega} = \dfrac{420}{40\pi} \approx 3{,}34$ N·m.`, { unite: 'N·m', tol: 0.01, calc: () => (0.7 * 600) / ((2 * Math.PI * 1200) / 60) }),
  ],
  questions: [
    V('Un haltérophile tient une barre immobile au-dessus de sa tête. La force qu’il exerce travaille-t-elle ?', 'Non : le point d’application ne se déplace pas, le travail est nul. La fatigue vient de l’activité interne des muscles.'),
    V('Pourquoi une route de montagne fait-elle des lacets ?', 'Le travail du poids ne dépend que de la dénivellation. En allongeant le trajet, on diminue la pente, donc la force motrice nécessaire.'),
    V('Pourquoi le travail d’un ressort contient-il le facteur 1/2 ?', T`Parce que la tension n’est pas constante : elle croît de $kx_A$ à $kx_B$. Le travail correspond à l’aire d’un triangle ou d’un trapèze, pas d’un rectangle.`),
    V('Deux moteurs fournissent le même travail. Ont-ils la même puissance ?', 'Pas forcément : le plus rapide a la plus grande puissance.'),
  ],
  quiz: [
    Q('Le travail d’une force s’exprime en :', 'watts ¶ newtons ¶ joules ¶ newtons par mètre', 2, 'Un joule est le travail d’une force de 1 N sur 1 m dans le sens de la force.'),
    Q('Le travail d’une force est résistant quand l’angle entre la force et le déplacement est :', 'aigu ¶ droit ¶ obtus ¶ nul', 2, 'Le cosinus d’un angle obtus est négatif.'),
    Q(T`Quand un solide de poids $P$ descend de $h$, le travail du poids est :`, T`$+Ph$ ¶ $-Ph$ ¶ $0$ ¶ $\dfrac12 Ph$`, 0, 'À la descente, le poids est moteur.'),
    Q(T`La puissance instantanée d’une force $\vec F$ est :`, T`$\vec F \cdot \vec v$ ¶ $F \times d$ ¶ $\dfrac{F}{v}$ ¶ $\dfrac{F \times v}{t}$`, 0, T`$\mathcal P = \vec F \cdot \vec v$, en watts.`),
    Q('Si on double l’allongement final d’un ressort au départ non déformé, le travail nécessaire est multiplié par :', '1 ¶ 2 ¶ 3 ¶ 4', 3, T`$W = \dfrac12 kx^2$ : le travail dépend du carré de l’allongement.`),
    Q(T`Un couple de moment 5 N·m fait tourner un disque de 2 rad. Son travail est :`, '2,5 J ¶ 5 J ¶ 10 J ¶ 20 J', 2, T`$W = \mathcal M \times \theta = 5 \times 2 = 10$ J.`),
  ],
  controles: [
    ['âne : total', () => [300 * 200 * Math.cos(30 * rad) - 48000, 3962, 1]],
    ['rampe', () => [-40 * 10 * 5 * Math.sin(20 * rad), -684, 0.5]],
    ['bidon : poids', () => [20 * 10 * 30 * Math.sin(10 * rad), 1042, 0.5]],
    ['torsion', () => [0.5 * 0.05 * Math.PI ** 2, 0.25, 0.01]],
  ],
});
