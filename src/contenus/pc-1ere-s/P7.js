// Physique Première S, P7 : énergie électrique mise en jeu dans un circuit. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-1ere-s:P7', {
  source: physique('chapitre sur l’énergie électrique mise en jeu dans un circuit'),
  objectifs: T`
Calculer l’énergie et la puissance électriques reçues par un dipôle.
Énoncer et utiliser la loi de Joule.
Faire le bilan énergétique d’un récepteur et d’un générateur ; calculer un rendement.
Utiliser la loi de Pouillet dans un circuit série.
Calculer le coût de l’énergie électrique.`,
  prerequis: T`
Tension, intensité, loi d’Ohm (Seconde S, chapitres P3 à P6).
Travail de la force électrique (chapitre P6).
Puissance et énergie (chapitre P1).`,
  cours: T`
## 1. Énergie et puissance reçues par un dipôle
Un courant $I$ traverse un dipôle $AB$, de $A$ vers $B$ (**convention récepteur** : la flèche de $U_{AB}$ et celle de $I$ sont de sens contraires). Pendant la durée $\Delta t$, la charge $q = I\Delta t$ passe du potentiel $V_A$ au potentiel $V_B$ ; le travail des forces électriques est $W = q(V_A - V_B)$. C’est l’énergie électrique **reçue** par le dipôle :

$$E_e = U_{AB}\,I\,\Delta t$$

La **puissance électrique** est l’énergie reçue par unité de temps :

$$\mathcal P_e = U_{AB}\,I$$

$U$ en volts, $I$ en ampères, $\mathcal P$ en watts, $\Delta t$ en secondes et $E$ en joules. Avec des kilowatts et des heures, on obtient des **kilowattheures**.

[[conventions]]

## 2. Conducteur ohmique et loi de Joule
Un conducteur ohmique vérifie $U = RI$. Toute l’énergie électrique qu’il reçoit est transformée en chaleur : c’est l’**effet Joule**.

$$E_J = R\,I^2\,\Delta t \qquad \text{et} \qquad \mathcal P_J = R I^2 = \frac{U^2}{R}$$

**Utile** : fer à repasser, réchaud, fusible. **Nuisible** : échauffement des moteurs et pertes dans les lignes. Pour transporter l’électricité avec peu de pertes, on diminue $I$ en élevant la tension : lignes à haute tension (225 kV au Sénégal).

**Résistance maximale.** Un résistor porte une puissance maximale $\mathcal P_{max}$ ; l’intensité ne doit pas dépasser $I_{max} = \sqrt{\dfrac{\mathcal P_{max}}{R}}$.

## 3. Récepteur actif : moteur, électrolyseur
Un **récepteur actif** transforme une partie de l’énergie électrique en une autre forme que la chaleur : mécanique (moteur) ou chimique (électrolyseur, batterie en charge). Sa loi d’Ohm est :

$$U_{AB} = E' + r'I$$

$E'$ est la **force contre-électromotrice** (f.c.é.m.), en volts, et $r'$ la résistance interne. En multipliant par $I$ :

$$\underbrace{U_{AB}I}_{\text{reçue}} = \underbrace{E'I}_{\text{utile}} + \underbrace{r'I^2}_{\text{Joule}}$$

**Rendement** : $\eta = \dfrac{E'I}{U_{AB}I} = \dfrac{E'}{U_{AB}}$, toujours inférieur à 1.

> Un moteur **bloqué** ne tourne pas : $E' = 0$. Toute l’énergie devient de la chaleur et l’intensité devient très grande : le moteur peut brûler.

## 4. Générateur
Un générateur transforme une autre forme d’énergie (chimique, mécanique, solaire) en énergie électrique. En **convention générateur**, la tension entre le pôle positif et le pôle négatif est :

$$U_{PN} = E - rI$$

$E$ est la **force électromotrice** (f.é.m.) et $r$ la résistance interne.

$$\underbrace{E\,I}_{\text{totale}} = \underbrace{U_{PN}I}_{\text{fournie au circuit}} + \underbrace{r I^2}_{\text{Joule}}$$

**Rendement** : $\eta = \dfrac{U_{PN}}{E} = 1 - \dfrac{rI}{E}$.

[[caracteristiques]]

## 5. Bilan d’un circuit série : loi de Pouillet
Dans un circuit, l’énergie fournie par les générateurs est égale à l’énergie consommée par tous les dipôles (conservation de l’énergie). Pour un générateur $(E, r)$, un récepteur actif $(E', r')$ et un résistor $R$ en série :

$$EI = E'I + (r + r' + R)I^2$$

En simplifiant par $I$, on obtient la **loi de Pouillet**, que l’on généralise à plusieurs dipôles en série :

$$I = \frac{\sum E - \sum E'}{\sum R}$$

où $\sum R$ contient **toutes** les résistances, y compris les résistances internes.

[[pouillet]]

- Si $\sum E \le \sum E'$, le courant ne peut pas circuler dans ce sens.
- Un générateur branché **en opposition** avec un autre de f.é.m. plus grande fonctionne en récepteur : c’est ainsi qu’on **recharge** un accumulateur.

## 6. L’énergie à la maison
Le compteur mesure l’énergie en kWh : $1$ kWh vaut $3{,}6 \times 10^{6}$ J.

| Appareil | Puissance | Durée par jour | Énergie par jour |
|---|---|---|---|
| lampe à DEL | 10 W | 5 h | 0,05 kWh |
| ventilateur | 50 W | 8 h | 0,4 kWh |
| réfrigérateur | 100 W (moyenne) | 24 h | 2,4 kWh |
| fer à repasser | 1 200 W | 0,5 h | 0,6 kWh |
| climatiseur | 1 000 W | 8 h | 8 kWh |

**Plaque d’un appareil.** « 220 V ; 1 200 W » signifie : sous 220 V, l’appareil reçoit une puissance de 1 200 W. Ce sont les valeurs **nominales**.

## 7. Erreurs fréquentes
- Utiliser $U = RI$ pour un moteur : il faut $U = E' + r'I$.
- Oublier la résistance interne dans la loi de Pouillet.
- Confondre énergie (J, kWh) et puissance (W, kW).
- Élever $R$ au carré au lieu de $I$ dans $RI^2$.`,
  figures: {
    conventions: { titre: 'Conventions : récepteur à gauche, générateur à droite.', vue: [0, 12, -0.6, 3.4], l: 430, objets: [['dip', 'R', 0.6, 1.2, 5, 1.2, ''], ['pt', 0.6, 1.2, 'A', 'n'], ['pt', 5, 1.2, 'B', 'n'], ['vec', 0.9, 1.2, 1.6, 1.2, 'I', { c: 'r', dy: -10 }], ['vec', 4.4, 0.2, 1.2, 0.2, 'U_{AB}', { c: 'b', dy: 20 }], ['dip', 'G', 7, 1.2, 11.4, 1.2, ''], ['pt', 7, 1.2, 'N', 'n'], ['pt', 11.4, 1.2, 'P', 'n'], ['vec', 10.2, 1.2, 10.9, 1.2, 'I', { c: 'r', dy: -10 }], ['vec', 7.6, 0.2, 10.8, 0.2, 'U_{PN}', { c: 'b', dy: 20 }], ['txt', 2.8, 2.9, 'récepteur', { s: 14 }], ['txt', 9.2, 2.9, 'générateur', { s: 14 }]] },
    caracteristiques: { titre: 'Caractéristiques d’un générateur (E = 12 V ; r = 1 Ω), d’un moteur (E′ = 4 V ; r′ = 2 Ω) et d’un résistor (3 Ω).', vue: [0, 5, 0, 15], l: 420, h: 260, axes: { x: 'I (A)', y: 'U (V)', px: 1, py: 3 }, courbes: [[(i) => 12 - i, { c: 'r', nom: 'générateur', en: 1, dy: -10, dx: 10 }], [(i) => 4 + 2 * i, { c: 'b', nom: 'moteur', en: 4.5, dy: 24, dx: -4 }], [(i) => 3 * i, { c: 'v', nom: 'résistor', en: 1.4, dy: 20, dx: 34 }]], objets: [['seg', 0, 12, 0.12, 12, { c: 'r' }]] },
    pouillet: { titre: 'Circuit série : un générateur, un moteur et un résistor.', vue: [0, 10, 0, 5.4], l: 380, objets: [['dip', 'G', 1.4, 4.4, 8.6, 4.4, '(E, r)'], ['seg', 1.4, 4.4, 1.4, 1.2], ['seg', 8.6, 4.4, 8.6, 1.2], ['dip', 'M', 1.4, 1.2, 5, 1.2, ''], ['dip', 'R', 5, 1.2, 8.6, 1.2, 'R'], ['txt', 3.2, 0.25, '(E′, r′)', { s: 14 }], ['txt', 6.1, 4.8, '+', { c: 'r', s: 17 }], ['txt', 3.9, 4.8, '−', { c: 'b', s: 17 }], ['vec', 8.6, 3.6, 8.6, 2.2, 'I', { c: 'r', dx: 12, dy: 4 }]] },
  },
  essentiel: [
    ['f', 'Énergie et puissance reçues', T`$E_e = U_{AB}I\Delta t$ et $\mathcal P_e = U_{AB}I$.`],
    ['p', 'Loi de Joule', T`$\mathcal P_J = RI^2 = \dfrac{U^2}{R}$ pour un conducteur ohmique.`],
    ['f', 'Récepteur actif', T`$U = E' + r'I$ ; puissance utile $E'I$ ; rendement $\dfrac{E'}{U}$.`],
    ['f', 'Générateur', T`$U_{PN} = E - rI$ ; puissance totale $EI$ ; rendement $\dfrac{U_{PN}}{E}$.`],
    ['p', 'Loi de Pouillet', T`$I = \dfrac{\sum E - \sum E'}{\sum R}$ dans un circuit série.`],
  ],
  exemples: [
    X('Le fer à repasser', T`Un fer porte les indications « 220 V ; 1 100 W ». Calculer l’intensité, la résistance, puis l’énergie consommée en 45 minutes et son coût à 120 F CFA le kWh.`,
      T`$I = \dfrac{\mathcal P}{U} = \dfrac{1100}{220} = 5{,}0$ A. ¶ $R = \dfrac UI = \dfrac{220}{5{,}0} = 44\ \Omega$. ¶ $E = 1{,}1 \times 0{,}75 = 0{,}825$ kWh. ¶ Coût : $0{,}825 \times 120 = 99$ F CFA.`,
      T`$I = 5{,}0$ A, $R = 44\ \Omega$, $E = 0{,}825$ kWh, environ 99 F CFA.`),
    X('Bilan d’un moteur', T`Un moteur de f.c.é.m. $E' = 10$ V et de résistance interne $r' = 1{,}0\ \Omega$ est traversé par un courant de 2,0 A. Calculer la tension à ses bornes, les puissances et le rendement.`,
      T`$U = E' + r'I = 10 + 1{,}0 \times 2{,}0 = 12$ V. ¶ Reçue : $\mathcal P_e = 12 \times 2{,}0 = 24$ W. ¶ Utile : $10 \times 2{,}0 = 20$ W ; Joule : $1{,}0 \times 2{,}0^2 = 4{,}0$ W. ¶ $\eta = \dfrac{20}{24} \approx 0{,}83$.`,
      T`$U = 12$ V ; rendement d’environ 83 %.`),
    X('Appliquer la loi de Pouillet', T`Une batterie ($E = 12$ V, $r = 0{,}50\ \Omega$) alimente en série un moteur ($E' = 6{,}0$ V, $r' = 1{,}5\ \Omega$) et un résistor $R = 4{,}0\ \Omega$. Calculer l’intensité et la tension aux bornes de la batterie. Que se passe-t-il si le moteur se bloque ?`,
      T`$I = \dfrac{E - E'}{r + r' + R} = \dfrac{12 - 6{,}0}{0{,}50 + 1{,}5 + 4{,}0} = \dfrac{6{,}0}{6{,}0} = 1{,}0$ A. ¶ $U_{PN} = E - rI = 12 - 0{,}50 = 11{,}5$ V. ¶ Moteur bloqué : $E' = 0$, $I = \dfrac{12}{6{,}0} = 2{,}0$ A. L’intensité double et la puissance Joule dans le moteur passe de 1,5 W à $1{,}5 \times 2{,}0^2 = 6{,}0$ W.`,
      T`$I = 1{,}0$ A et $U_{PN} = 11{,}5$ V ; moteur bloqué : 2,0 A et un échauffement quatre fois plus grand.`),
  ],
  exercices: [
    N(1, 'Une lampe est traversée par un courant de 0,25 A sous 12 V. Calculer la puissance reçue en watts.', 3, T`$\mathcal P = UI = 12 \times 0{,}25 = 3$ W.`, { unite: 'W', calc: () => 12 * 0.25 }),
    N(1, 'Un résistor de 100 Ω est traversé par un courant de 0,2 A. Calculer l’énergie dissipée en 5 minutes, en joules.', 1200, T`$\mathcal P_J = 100 \times 0{,}2^2 = 4$ W. ¶ $E = 4 \times 300 = 1200$ J.`, { unite: 'J', calc: () => 100 * 0.04 * 300, tol: 1e-6 }),
    C(1, 'L’intensité dans un conducteur ohmique est doublée. La puissance dissipée par effet Joule est :', 'inchangée ¶ doublée ¶ triplée ¶ quadruplée', 3, T`$\mathcal P_J = RI^2$.`),
    N(1, 'Un ventilateur de 60 W fonctionne 10 h par jour pendant 30 jours. Calculer l’énergie consommée en kWh.', 18, T`$E = 0{,}060 \times 10 \times 30 = 18$ kWh.`, { unite: 'kWh', calc: () => 0.06 * 300, tol: 1e-9 }),
    C(1, 'Pour un moteur qui tourne, la loi d’Ohm s’écrit :', T`$U = r'I$ ¶ $U = E' + r'I$ ¶ $U = E' - r'I$ ¶ $U = E'I$`, 1, T`Le moteur est un récepteur actif : $U = E' + r'I$.`),
    N(2, T`Une pile de f.é.m. 4,5 V et de résistance interne 1,5 Ω alimente un résistor de 7,5 Ω. Calculer l’intensité en ampères.`, 0.5, T`Loi de Pouillet : $I = \dfrac{4{,}5}{1{,}5 + 7{,}5} = \dfrac{4{,}5}{9} = 0{,}5$ A.`, { unite: 'A', calc: () => 4.5 / 9 }),
    N(2, 'Un résistor de 400 Ω supporte au maximum 1 W. Calculer l’intensité maximale en milliampères.', 50, T`$I_{max} = \sqrt{\dfrac{\mathcal P_{max}}{R}} = \sqrt{\dfrac{1}{400}} = 0{,}05$ A, soit 50 mA.`, { unite: 'mA', calc: () => Math.sqrt(1 / 400) * 1000, tol: 1e-6 }),
    L(2, T`On mesure la tension aux bornes d’un générateur : 11,0 V pour 1,0 A et 9,0 V pour 3,0 A.

1. Calculer sa f.é.m. et sa résistance interne.
2. Pour $I = 2{,}0$ A, calculer la puissance totale, la puissance fournie au circuit et le rendement.
3. Calculer l’intensité de court-circuit. Pourquoi est-elle dangereuse ?`,
      T`$E - r = 11{,}0$ et $E - 3r = 9{,}0$, donc $2r = 2{,}0$ : $r =$ **1,0 Ω** et $E =$ **12 V**. ¶ $\mathcal P_t = 12 \times 2{,}0 =$ **24 W** ; $U = 12 - 2{,}0 = 10$ V, $\mathcal P = 10 \times 2{,}0 =$ **20 W** ; $\eta = \dfrac{20}{24} \approx$ **83 %**. ¶ En court-circuit $U = 0$ : $I_{cc} = \dfrac Er =$ **12 A**. Toute la puissance ($12 \times 12 = 144$ W) échauffe le générateur, qui peut être détruit.`),
    N(2, T`Un électrolyseur reçoit 60 W sous 6 V ; sa résistance interne est 0,2 Ω. Calculer sa f.c.é.m. en volts.`, 4, T`$I = \dfrac{60}{6} = 10$ A. ¶ $E' = U - r'I = 6 - 0{,}2 \times 10 = 4$ V.`, { unite: 'V', calc: () => 6 - 0.2 * 10, tol: 1e-9 }),
    L(2, T`On recharge une batterie ($E' = 12$ V, $r' = 0{,}40\ \Omega$) avec un chargeur ($E = 18$ V, $r = 0{,}60\ \Omega$) à travers un résistor $R = 2{,}0\ \Omega$.

1. Calculer l’intensité de charge.
2. Faire le bilan des puissances et le vérifier.
3. Combien de temps faut-il pour transférer une charge de 40 Ah ?`,
      T`$I = \dfrac{18 - 12}{0{,}60 + 0{,}40 + 2{,}0} = \dfrac{6}{3{,}0} =$ **2,0 A**. ¶ Totale : $18 \times 2{,}0 = 36$ W ; stockée : $12 \times 2{,}0 = 24$ W ; Joule : $3{,}0 \times 2{,}0^2 = 12$ W. On a bien $24 + 12 = 36$ W. ¶ $\Delta t = \dfrac{40}{2{,}0} =$ **20 h**.`),
    N(3, T`Un moteur de résistance 2 Ω, alimenté sous 24 V, soulève à vitesse constante une charge de 20 kg à 0,20 m/s. Toute la puissance utile $E'I$ sert à soulever la charge ($g = 10$ N/kg). Calculer la plus petite des deux intensités possibles, en ampères.`, 2, T`Puissance utile : $mgv = 20 \times 10 \times 0{,}20 = 40$ W. ¶ $UI = E'I + r'I^2$ donc $24I = 40 + 2I^2$, soit $I^2 - 12I + 20 = 0$. ¶ $\Delta = 144 - 80 = 64$ : $I = 2$ A ou $I = 10$ A. La plus petite est 2 A (meilleur rendement).`, { unite: 'A', calc: () => (12 - Math.sqrt(144 - 80)) / 2 }),
    L(3, T`**Problème : l’énergie solaire du village.** Un forage est équipé d’une pompe de puissance électrique 1,2 kW qui fonctionne 5 h par jour. Des panneaux solaires de 300 W chacun fournissent leur puissance pendant l’équivalent de 5,5 h par jour. Une partie de l’énergie (20 %) est perdue dans les fils et l’onduleur.

1. Calculer l’énergie quotidienne nécessaire à la pompe.
2. Quelle énergie les panneaux doivent-ils produire ?
3. Combien de panneaux faut-il installer ?
4. Les fils qui relient les panneaux à la pompe ont une résistance totale de 0,50 Ω. Comparer les pertes par effet Joule sous 48 V et sous 240 V, pour une puissance transportée de 1,2 kW. Conclure.`,
      T`$1{,}2 \times 5 =$ **6,0 kWh**. ¶ $\dfrac{6{,}0}{0{,}80} =$ **7,5 kWh**. ¶ Un panneau produit $0{,}300 \times 5{,}5 = 1{,}65$ kWh ; $\dfrac{7{,}5}{1{,}65} \approx 4{,}5$ : il faut **5 panneaux**. ¶ Sous 48 V : $I = \dfrac{1200}{48} = 25$ A et $\mathcal P_J = 0{,}50 \times 25^2 \approx$ **313 W** ; sous 240 V : $I = 5{,}0$ A et $\mathcal P_J = 0{,}50 \times 5{,}0^2 =$ **12,5 W**. Une tension 5 fois plus grande divise les pertes par **25**.`),
    L(3, T`Un générateur ($E = 24$ V, $r = 2{,}0\ \Omega$) alimente un résistor $R$ variable.

1. Exprimer l’intensité puis la puissance $\mathcal P(R)$ reçue par le résistor.
2. Calculer $\mathcal P$ pour $R = 1{,}0\ \Omega$ ; $2{,}0\ \Omega$ ; $4{,}0\ \Omega$. Que remarque-t-on ?
3. Démontrer que $\mathcal P(R)$ est maximale quand $R = r$ (écrire $\mathcal P$ avec $\dfrac{(R + r)^2}{R}$).
4. Que vaut alors le rendement du générateur ?`,
      T`$I = \dfrac{E}{R + r}$ et $\mathcal P = RI^2 = \dfrac{RE^2}{(R + r)^2}$. ¶ $R = 1{,}0$ : $\dfrac{576}{9} =$ **64 W** ; $R = 2{,}0$ : $\dfrac{2 \times 576}{16} =$ **72 W** ; $R = 4{,}0$ : $\dfrac{4 \times 576}{36} =$ **64 W**. Le maximum semble atteint pour $R = 2{,}0\ \Omega$. ¶ $\dfrac{(R + r)^2}{R} = \dfrac{(R - r)^2 + 4Rr}{R} = \dfrac{(R - r)^2}{R} + 4r$ : cette quantité est minimale quand $R = r$, donc $\mathcal P$ est **maximale**. ¶ $U = \dfrac E2$ : le rendement n’est que de **50 %**.`),
  ],
  questions: [
    V('Pourquoi transporte-t-on l’électricité sous très haute tension ?', T`Pour une même puissance $UI$, une grande tension permet une petite intensité ; les pertes $RI^2$ sont alors beaucoup plus faibles.`),
    V('Que devient l’énergie électrique reçue par une lampe à filament ?', 'Surtout de la chaleur (plus de 90 %), et un peu de lumière.'),
    V('Pourquoi une pile usée chauffe-t-elle davantage ?', 'Sa résistance interne a augmenté : pour une même intensité, la puissance Joule interne est plus grande.'),
    V('Un moteur électrique peut-il avoir un rendement de 100 % ?', 'Non : sa résistance interne n’est jamais nulle, et il y a aussi des frottements.'),
  ],
  quiz: [
    Q('La puissance électrique reçue par un dipôle est :', T`$UI$ ¶ $\dfrac UI$ ¶ $UIt$ ¶ $RI$`, 0, T`$\mathcal P = UI$, en watts.`),
    Q('L’effet Joule transforme l’énergie électrique en :', 'lumière ¶ énergie chimique ¶ chaleur ¶ énergie mécanique', 2, 'C’est l’échauffement d’un conducteur traversé par un courant.'),
    Q('La tension aux bornes d’un générateur qui débite est :', T`supérieure à $E$ ¶ égale à $E$ ¶ inférieure à $E$ ¶ toujours nulle`, 2, T`$U_{PN} = E - rI$.`),
    Q('Dans un circuit série avec un générateur, un moteur et un résistor, l’intensité est :', T`$\dfrac{E + E'}{\sum R}$ ¶ $\dfrac{E - E'}{\sum R}$ ¶ $\dfrac{E}{E'}$ ¶ $(E - E')\sum R$`, 1, 'Loi de Pouillet.'),
    Q('Un moteur bloqué sous tension :', 'ne consomme rien ¶ est traversé par un courant plus grand ¶ a un rendement de 100 % ¶ devient un générateur', 1, T`$E' = 0$, donc l’intensité augmente fortement.`),
    Q('Le kWh mesuré par le compteur est une unité :', 'de puissance ¶ d’intensité ¶ d’énergie ¶ de tension', 2, 'Un kilowatt pendant une heure.'),
  ],
  controles: [
    ['fer', () => [1.1 * 0.75 * 120, 99, 0.01]],
    ['pertes 48 V', () => [0.5 * 25 ** 2, 313, 1]],
  ],
});
