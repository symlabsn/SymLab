// Physique Première S, P8 : condensateurs. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-1ere-s:P8', {
  source: physique('chapitre sur les condensateurs'),
  objectifs: T`
Décrire un condensateur, sa charge et sa décharge.
Utiliser les relations entre charge, intensité, tension et capacité.
Calculer la capacité d’un condensateur plan.
Calculer l’énergie emmagasinée.
Déterminer la capacité équivalente d’une association en série ou en dérivation.`,
  prerequis: T`
Charge électrique et intensité (Seconde S).
Champ uniforme entre deux plaques (chapitres P5 et P6).
Lois des nœuds et des tensions.`,
  cours: T`
## 1. Qu’est-ce qu’un condensateur ?
Un **condensateur** est formé de deux conducteurs métalliques, les **armatures**, placés face à face et séparés par un isolant, le **diélectrique** (air, papier, plastique, céramique). Il sert à **stocker des charges** et à les rendre très vite : flash d’appareil photo, ventilateur, poste de radio, alimentation de téléphone.

[[symbole]]

Comme les armatures sont séparées par un isolant, un condensateur **ne laisse pas passer un courant continu permanent**. Le courant ne circule que pendant la charge ou la décharge.

## 2. Charge et décharge
On utilise un générateur de tension constante $E$, un résistor $R$, un condensateur et un interrupteur à deux positions.

[[montage]]

**Charge (position 1).** Le générateur prélève des électrons sur l’armature $A$ et en dépose autant sur l’armature $B$. L’armature $A$ porte la charge $q_A = +Q$ et l’armature $B$ la charge $q_B = -Q$. L’ampèremètre indique un courant bref ; il s’annule quand la tension aux bornes du condensateur atteint $U_{AB} = E$.

**Isolé.** Si on ouvre le circuit, le condensateur reste chargé.

**Décharge (position 2).** Les électrons de l’armature $B$ retournent vers $A$ à travers le circuit : le courant circule dans l’autre sens, puis s’annule quand les armatures sont neutres.

[[courbes]]

La **charge du condensateur** est la valeur absolue de la charge portée par une armature : $Q = \lvert q_A \rvert = \lvert q_B \rvert$. La charge **totale** des deux armatures est toujours nulle.

> **Sécurité.** Un gros condensateur peut rester chargé longtemps après l’arrêt d’un appareil. On ne touche jamais ses bornes ; un technicien le décharge d’abord à travers une résistance.

## 3. Charge et intensité
On oriente le circuit de $A$ vers $B$. Pendant une durée très courte $\delta t$, l’armature $A$ reçoit la charge $\delta q = i\,\delta t$, donc :

$$i = \frac{\delta q}{\delta t}$$

$i > 0$ pendant la charge et $i < 0$ pendant la décharge. Si l’intensité est **constante** (générateur de courant), la charge est proportionnelle au temps : $Q = I \times \Delta t$.

## 4. Capacité
**Loi.** La charge d’un condensateur est proportionnelle à la tension entre ses armatures :

$$Q = C\,U$$

Le coefficient $C$ est la **capacité**, en **farads** (F). Le farad est énorme ; on utilise :
$1$ mF $= 10^{-3}$ F ; $1\ \mu$F $= 10^{-6}$ F ; $1$ nF $= 10^{-9}$ F ; $1$ pF $= 10^{-12}$ F.

**Condensateur plan.** Deux armatures planes de surface en regard $S$, distantes de $d$ :

$$C = \varepsilon_0\varepsilon_r\,\frac{S}{d}$$

- $\varepsilon_0 = 8{,}85 \times 10^{-12}$ F/m est la permittivité du vide ;
- $\varepsilon_r$ est la **permittivité relative** de l’isolant (1 pour le vide et presque 1 pour l’air ; environ 2,3 pour le polyéthylène, 5 à 7 pour le verre et le mica).

On augmente la capacité avec de **grandes** armatures, un isolant **mince** et de forte permittivité. Mais si le champ $E = \dfrac Ud$ dépasse une limite (le **champ disruptif**, environ 3 MV/m dans l’air), une étincelle traverse l’isolant : le condensateur **claque**. C’est pourquoi une **tension maximale** est inscrite sur le boîtier.

## 5. Énergie emmagasinée
Pendant la charge, la tension passe de 0 à $U$ : le générateur fournit un travail de plus en plus grand pour chaque charge ajoutée. L’énergie est l’aire du triangle sous la droite $u = \dfrac qC$ :

[[energie]]

$$E_C = \frac12\,Q\,U = \frac12\,C\,U^2 = \frac12\,\frac{Q^2}{C}$$

$Q$ en coulombs, $U$ en volts, $C$ en farads et $E_C$ en joules.

## 6. Associations de condensateurs
**En dérivation (parallèle)** : même tension, les charges s’ajoutent. $Q = Q_1 + Q_2 = (C_1 + C_2)U$, donc :

$$C_{eq} = C_1 + C_2 + \cdots + C_n$$

**En série** : même charge, les tensions s’ajoutent. $U = U_1 + U_2 = \dfrac{Q}{C_1} + \dfrac{Q}{C_2}$, donc :

$$\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots + \frac{1}{C_n}$$

[[associations]]

Pour deux condensateurs en série : $C_{eq} = \dfrac{C_1C_2}{C_1 + C_2}$. La capacité équivalente en série est **plus petite** que chacune des capacités, mais l’ensemble supporte une tension plus grande.

> Attention : c’est l’**inverse** des résistances. En série les résistances s’ajoutent ; pour les condensateurs, les capacités s’ajoutent en **dérivation**.

## 7. Erreurs fréquentes
- Oublier de convertir les microfarads en farads dans $\dfrac12 CU^2$.
- Croire que la charge totale d’un condensateur chargé est $2Q$ : elle est nulle.
- Ajouter les capacités de condensateurs en série.
- Oublier le carré de la tension dans l’énergie.`,
  figures: {
    symbole: { titre: 'Condensateur plan chargé et symbole du condensateur.', vue: [0, 12, -0.6, 4.4], l: 420, objets: [['rect', 1.4, 0.4, 0.3, 3.4, { f: 'r', c: 'r' }], ['rect', 3.8, 0.4, 0.3, 3.4, { f: 'b', c: 'b' }], ['rect', 1.7, 0.4, 2.1, 3.4, { f: 'j', c: null }], ['seg', 0.2, 2.1, 1.4, 2.1], ['seg', 4.1, 2.1, 5.3, 2.1], ...[0.9, 1.7, 2.5, 3.3].flatMap((y) => [['txt', 1.05, y - (y === 1.7 || y === 2.5 ? 0 : 0), '+', { c: 'r', s: 15 }], ['txt', 4.45, y, '−', { c: 'b', s: 15 }]]), ['txt', 2.75, 2.1, 'isolant', { s: 13 }], ['txt', 1.5, -0.1, 'A', { s: 15 }], ['txt', 3.95, -0.1, 'B', { s: 15 }], ['dip', 'C', 7, 2.4, 11.4, 2.4, 'C'], ['pt', 7, 2.4, 'A', 'n'], ['pt', 11.4, 2.4, 'B', 'n'], ['vec', 7.2, 2.4, 8, 2.4, 'i', { c: 'r', dy: -9 }], ['vec', 10.6, 1.3, 7.8, 1.3, 'U_{AB}', { c: 'b', dy: 20 }], ['txt', 8.8, 3.1, '+Q', { c: 'r', s: 13, a: 'end' }], ['txt', 9.6, 3.1, '−Q', { c: 'b', s: 13, a: 'start' }]] },
    montage: { titre: 'Charge (interrupteur en 1), puis décharge (interrupteur en 2).', vue: [0, 11, 0, 5.8], l: 400, objets: [['dip', 'pile', 1, 1, 1, 4.6, 'E'], ['seg', 1, 4.6, 3.4, 4.6], ['pt', 3.4, 4.6, '1', 'n'], ['seg', 3.4, 4.6, 4.9, 3.8, { c: 'r', e: 2.4 }], ['pt', 5, 3.75, '', 'n'], ['pt', 4.4, 2.6, '2', 'o'], ['seg', 4.4, 2.6, 4.4, 1], ['dip', 'R', 5, 3.75, 7.8, 3.75, 'R'], ['dip', 'A', 7.8, 3.75, 10, 3.75, ''], ['dip', 'C', 10, 3.75, 10, 1, 'C', { cote: 1 }], ['seg', 1, 1, 10, 1], ['txt', 9.6, 2.85, 'A (+)', { s: 13, c: 'r', a: 'end' }], ['txt', 9.6, 1.85, 'B (−)', { s: 13, c: 'b', a: 'end' }]] },
    courbes: { titre: 'Tension aux bornes du condensateur pendant la charge, puis pendant la décharge.', vue: [0, 12, 0, 8], l: 400, h: 230, axes: { x: 't (s)', y: 'u (V)', px: 2, py: 2 }, courbes: [[(t) => 6 * (1 - Math.exp(-t)), { c: 'b', de: 0, a: 6 }], [(t) => 6 * Math.exp(-(t - 6)), { c: 'r', de: 6, a: 12 }], [() => 6, { c: 'g', t: 1, de: 0, a: 6 }]], objets: [['txt', 3, 4.6, 'charge', { c: 'b', s: 14 }], ['txt', 8.6, 3.4, 'décharge', { c: 'r', s: 14 }], ['txt', 0.3, 6.6, 'E', { s: 14, a: 'start' }]] },
    energie: { titre: T`L’énergie emmagasinée est l’aire du triangle : $\dfrac12 QU$.`, vue: [0, 6, 0, 5], l: 340, h: 220, axes: { x: 'q', y: 'u', px: 20, py: 20, grille: false, sansNombres: true }, courbes: [[(q) => 0.8 * q, { c: 'b', de: 0, a: 5.6 }]], objets: [['aire', (q) => 0.8 * q, 0, 4.5, { f: 'j' }], ['seg', 4.5, 0, 4.5, 3.6, { t: 1 }], ['seg', 0, 3.6, 4.5, 3.6, { t: 1 }], ['txt', 4.7, 0.3, 'Q', { s: 15 }], ['txt', 0.25, 3.95, 'U', { s: 15 }], ['txt', 3.2, 1, 'E_C', { s: 16 }]] },
    associations: { titre: 'Association en dérivation (à gauche) et en série (à droite).', vue: [0, 13, 0, 4.4], l: 440, objets: [['seg', 0.2, 2.2, 1, 2.2], ['seg', 1, 0.9, 1, 3.4], ['dip', 'C', 1, 3.4, 4.6, 3.4, 'C_1'], ['dip', 'C', 1, 0.9, 4.6, 0.9, 'C_2'], ['seg', 4.6, 0.9, 4.6, 3.4], ['seg', 4.6, 2.2, 5.4, 2.2], ['pt', 1, 2.2, ''], ['pt', 4.6, 2.2, ''], ['dip', 'C', 6.8, 2.6, 9.7, 2.6, 'C_1'], ['dip', 'C', 9.7, 2.6, 12.6, 2.6, 'C_2'], ['vec', 9.4, 1.5, 7.2, 1.5, 'U_1', { c: 'b', dy: 20 }], ['vec', 12.2, 1.5, 10, 1.5, 'U_2', { c: 'b', dy: 20 }]] },
  },
  essentiel: [
    ['d', 'Condensateur', 'Deux armatures conductrices séparées par un isolant ; il stocke des charges opposées +Q et −Q.'],
    ['f', 'Charge et capacité', T`$Q = CU$ : $Q$ en C, $C$ en F, $U$ en V ; à intensité constante, $Q = I\Delta t$.`],
    ['f', 'Condensateur plan', T`$C = \varepsilon_0\varepsilon_r\dfrac Sd$.`],
    ['f', 'Énergie', T`$E_C = \dfrac12 QU = \dfrac12 CU^2 = \dfrac{Q^2}{2C}$.`],
    ['p', 'Dérivation', T`$C_{eq} = C_1 + C_2 + \cdots$ : même tension.`],
    ['p', 'Série', T`$\dfrac{1}{C_{eq}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \cdots$ : même charge.`],
  ],
  exemples: [
    X('Charge, énergie et durée', T`Un condensateur de 470 µF est chargé sous 12 V par un courant constant de 0,20 mA. Calculer sa charge, son énergie et la durée de la charge.`,
      T`$Q = CU = 470 \times 10^{-6} \times 12 = 5{,}64 \times 10^{-3}$ C. ¶ $E_C = \dfrac12 CU^2 = \dfrac12 \times 470 \times 10^{-6} \times 144 \approx 3{,}38 \times 10^{-2}$ J. ¶ $\Delta t = \dfrac QI = \dfrac{5{,}64 \times 10^{-3}}{0{,}20 \times 10^{-3}} = 28{,}2$ s.`,
      T`$Q = 5{,}64$ mC, $E_C \approx 34$ mJ et $\Delta t \approx 28$ s.`),
    X('Condensateur plan', T`Deux feuilles d’aluminium de 20 cm sur 30 cm sont séparées par une feuille de plastique de 0,10 mm ($\varepsilon_r = 2{,}3$). Calculer la capacité.`,
      T`$S = 0{,}20 \times 0{,}30 = 0{,}060$ m² et $d = 1{,}0 \times 10^{-4}$ m. ¶ $C = 8{,}85 \times 10^{-12} \times 2{,}3 \times \dfrac{0{,}060}{1{,}0 \times 10^{-4}} \approx 1{,}22 \times 10^{-8}$ F.`,
      T`$C \approx 12$ nF.`),
    X('Association mixte', T`Un condensateur $C_1 = 6{,}0\ \mu$F est en série avec l’ensemble formé par $C_2 = 2{,}0\ \mu$F et $C_3 = 1{,}0\ \mu$F en dérivation. La tension totale est 9,0 V. Calculer la capacité équivalente et la tension aux bornes de chaque condensateur.`,
      T`$C_{23} = 2{,}0 + 1{,}0 = 3{,}0\ \mu$F. ¶ $C_{eq} = \dfrac{6{,}0 \times 3{,}0}{6{,}0 + 3{,}0} = 2{,}0\ \mu$F. ¶ $Q = C_{eq}U = 2{,}0 \times 9{,}0 = 18\ \mu$C. ¶ $U_1 = \dfrac{18}{6{,}0} = 3{,}0$ V et $U_{23} = \dfrac{18}{3{,}0} = 6{,}0$ V.`,
      T`$C_{eq} = 2{,}0\ \mu$F ; $U_1 = 3{,}0$ V et $U_2 = U_3 = 6{,}0$ V.`),
  ],
  exercices: [
    N(1, 'Un condensateur de 100 µF est soumis à une tension de 9 V. Calculer sa charge en microcoulombs.', 900, T`$Q = CU = 100 \times 9 = 900\ \mu$C.`, { unite: 'µC', calc: () => 900 }),
    N(1, 'Calculer l’énergie, en millijoules, emmagasinée par un condensateur de 20 µF chargé sous 100 V.', 100, T`$E_C = \dfrac12 \times 20 \times 10^{-6} \times 100^2 = 0{,}10$ J, soit 100 mJ.`, { unite: 'mJ', calc: () => 0.5 * 20e-6 * 1e4 * 1000, tol: 1e-6 }),
    C(1, 'La charge totale portée par les deux armatures d’un condensateur chargé est :', T`$Q$ ¶ $2Q$ ¶ nulle ¶ $-Q$`, 2, T`Les armatures portent $+Q$ et $-Q$.`),
    C(1, 'On rapproche les armatures d’un condensateur plan. Sa capacité :', 'augmente ¶ diminue ¶ ne change pas ¶ s’annule', 0, T`$C = \varepsilon_0\varepsilon_r\dfrac Sd$ : si $d$ diminue, $C$ augmente.`),
    N(1, 'Deux condensateurs de 3 µF et 6 µF sont en série. Calculer la capacité équivalente en microfarads.', 2, T`$C_{eq} = \dfrac{3 \times 6}{3 + 6} = 2\ \mu$F.`, { unite: 'µF', calc: () => 18 / 9 }),
    N(2, 'Un condensateur est chargé pendant 40 s par un courant constant de 25 µA ; la tension finale est 5 V. Calculer sa capacité en microfarads.', 200, T`$Q = I\Delta t = 25 \times 40 = 1000\ \mu$C. ¶ $C = \dfrac QU = \dfrac{1000}{5} = 200\ \mu$F.`, { unite: 'µF', calc: () => (25 * 40) / 5 }),
    C(2, 'La tension aux bornes d’un condensateur est triplée. Son énergie est multipliée par :', '3 ¶ 6 ¶ 9 ¶ 12', 2, T`$E_C = \dfrac12 CU^2$ et $3^2 = 9$.`),
    N(2, 'Le flash d’un appareil photo utilise un condensateur de 150 µF chargé sous 300 V, qui se décharge en 1,5 ms. Calculer la puissance moyenne de l’éclair en kilowatts.', 4.5, T`$E_C = \dfrac12 \times 150 \times 10^{-6} \times 300^2 = 6{,}75$ J. ¶ $\mathcal P = \dfrac{6{,}75}{1{,}5 \times 10^{-3}} = 4500$ W, soit 4,5 kW.`, { unite: 'kW', calc: () => (0.5 * 150e-6 * 9e4) / 1.5e-3 / 1000, tol: 1e-6 }),
    L(2, T`On dispose de trois condensateurs identiques de 12 µF.

1. Quelles capacités obtient-on en les associant tous les trois en dérivation ? en série ?
2. Quelles autres capacités peut-on obtenir en utilisant les trois ?
3. Quelle association stocke le plus d’énergie sous 10 V ? Calculer cette énergie.`,
      T`Dérivation : $3 \times 12 =$ **36 µF** ; série : $\dfrac{12}{3} =$ **4 µF**. ¶ Deux en dérivation, en série avec le troisième : $\dfrac{24 \times 12}{24 + 12} =$ **8 µF** ; deux en série, en dérivation avec le troisième : $6 + 12 =$ **18 µF**. ¶ La plus grande capacité, donc **les trois en dérivation** : $E_C = \dfrac12 \times 36 \times 10^{-6} \times 10^2 = 1{,}8 \times 10^{-3}$ J.`),
    N(2, T`Un condensateur à air a des armatures distantes de 2,0 mm. Le champ disruptif de l’air est $3{,}0 \times 10^{6}$ V/m. Calculer la tension maximale en kilovolts.`, 6, T`$U_{max} = E_{max} \times d = 3{,}0 \times 10^{6} \times 2{,}0 \times 10^{-3} = 6000$ V, soit 6 kV.`, { unite: 'kV', calc: () => (3e6 * 2e-3) / 1000, tol: 1e-6 }),
    L(3, T`Un condensateur $C_1 = 4{,}0\ \mu$F est chargé sous 50 V, puis isolé. On relie ensuite ses armatures à celles d’un condensateur $C_2 = 6{,}0\ \mu$F, déchargé.

1. Calculer la charge et l’énergie initiales.
2. La charge totale se conserve. Calculer la tension commune finale.
3. Calculer l’énergie finale. Où est passée l’énergie manquante ?`,
      T`$Q = 4{,}0 \times 50 =$ **200 µC** ; $E_1 = \dfrac12 \times 4{,}0 \times 10^{-6} \times 50^2 = 5{,}0 \times 10^{-3}$ J. ¶ Les deux condensateurs sont en dérivation : $U = \dfrac{200}{4{,}0 + 6{,}0} =$ **20 V**. ¶ $E_2 = \dfrac12 \times 10 \times 10^{-6} \times 20^2 = 2{,}0 \times 10^{-3}$ J. Il manque 3,0 mJ, **dissipés par effet Joule** (et par l’étincelle) dans les fils pendant le transfert.`),
    L(3, T`**Problème : le secours d’une balance.** Une balance électronique de marché consomme un courant constant de 5,0 mA et fonctionne tant que la tension est supérieure à 3,0 V. On la relie à un supercondensateur de 2,0 F chargé sous 5,0 V.

1. Calculer la charge initiale du supercondensateur et sa charge quand la tension vaut 3,0 V.
2. En déduire la durée de fonctionnement après une coupure de courant.
3. Calculer l’énergie fournie pendant ce temps. Quelle fraction de l’énergie initiale représente-t-elle ?
4. On place deux supercondensateurs identiques en dérivation. Que devient la durée ?`,
      T`$Q_1 = 2{,}0 \times 5{,}0 =$ **10 C** ; $Q_2 = 2{,}0 \times 3{,}0 =$ **6,0 C**. ¶ $\Delta t = \dfrac{10 - 6{,}0}{5{,}0 \times 10^{-3}} =$ **800 s**, soit environ 13 minutes. ¶ $E_1 = \dfrac12 \times 2{,}0 \times 5{,}0^2 = 25$ J et $E_2 = \dfrac12 \times 2{,}0 \times 3{,}0^2 = 9{,}0$ J : énergie fournie $25 - 9{,}0 =$ **16 J**, soit $\dfrac{16}{25} =$ **64 %**. ¶ La capacité double, la charge disponible aussi : la durée **double** (1 600 s).`),
    N(3, T`Deux condensateurs de 2,0 µF et 3,0 µF, en série, sont soumis à une tension de 100 V. Calculer la tension aux bornes du condensateur de 2,0 µF en volts.`, 60, T`$C_{eq} = \dfrac{2{,}0 \times 3{,}0}{5{,}0} = 1{,}2\ \mu$F ; $Q = 1{,}2 \times 100 = 120\ \mu$C. ¶ $U_1 = \dfrac{120}{2{,}0} = 60$ V. Le plus petit condensateur a la plus grande tension.`, { unite: 'V', calc: () => ((2 * 3) / 5) * 100 / 2, tol: 1e-9 }),
  ],
  questions: [
    V('Pourquoi un condensateur bloque-t-il un courant continu permanent ?', 'Ses armatures sont séparées par un isolant : une fois chargé, plus aucune charge ne circule.'),
    V('Pourquoi enroule-t-on souvent les armatures ?', 'Pour obtenir une grande surface, donc une grande capacité, dans un petit volume.'),
    V('Quelle différence y a-t-il entre un condensateur et une pile ?', 'La pile fabrique l’énergie électrique par une réaction chimique et la fournit longtemps ; le condensateur ne fait que stocker des charges, et les rend très vite.'),
    V('Que signifie l’inscription « 100 µF – 25 V » ?', 'La capacité vaut 100 µF et la tension ne doit pas dépasser 25 V.'),
  ],
  quiz: [
    Q('La capacité s’exprime en :', 'coulombs ¶ volts ¶ farads ¶ joules', 2, T`$C = \dfrac QU$ : un farad vaut un coulomb par volt.`),
    Q('La relation entre charge et tension est :', T`$Q = CU$ ¶ $U = QC$ ¶ $C = QU$ ¶ $Q = \dfrac UC$`, 0, T`La charge est proportionnelle à la tension.`),
    Q('En dérivation, la capacité équivalente est :', 'le produit des capacités ¶ la somme des capacités ¶ la plus petite des capacités ¶ leur moyenne', 1, 'Les charges s’ajoutent sous la même tension.'),
    Q('Des condensateurs en série ont :', 'la même tension ¶ la même charge ¶ la même capacité ¶ la même énergie', 1, 'Les armatures intermédiaires, isolées, portent des charges opposées.'),
    Q('L’énergie d’un condensateur est :', T`$CU$ ¶ $CU^2$ ¶ $\dfrac12 CU^2$ ¶ $\dfrac12 CU$`, 2, T`$E_C = \dfrac12 CU^2$.`),
    Q('À la fin de la charge, l’intensité dans le circuit est :', 'maximale ¶ constante et non nulle ¶ nulle ¶ alternative', 2, T`La tension du condensateur est égale à celle du générateur.`),
  ],
  controles: [
    ['plan', () => [(8.85e-12 * 2.3 * 0.06) / 1e-4 / 1e-9, 12.2, 0.05]],
    ['charge 470', () => [0.5 * 470e-6 * 144 * 1000, 33.84, 0.01]],
  ],
});
