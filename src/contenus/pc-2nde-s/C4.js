// Chimie Seconde S, C4 : mole et grandeurs molaires. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-2nde-s:C4', {
  source: chimie('chapitre sur la mole et les grandeurs molaires'),
  objectifs: T`
Définir la mole et utiliser la constante d’Avogadro.
Calculer une masse molaire moléculaire ou ionique.
Relier quantité de matière, masse et nombre de particules.
Utiliser la loi d’Avogadro-Ampère, le volume molaire et l’équation des gaz parfaits.
Calculer la densité d’un gaz par rapport à l’air.`,
  prerequis: T`
Atomes, ions et molécules (chapitres C2 et C3).
Masse volumique (chapitre P10).
Puissances de 10 et proportionnalité.`,
  cours: T`
## 1. Pourquoi compter par paquets ?
Une goutte d’eau contient environ $1{,}7 \times 10^{21}$ molécules : un nombre bien trop grand pour être manipulé. Les commerçants comptent les œufs par douzaines ; les chimistes comptent les particules par **moles**.

**Définition.** Une **mole** est la quantité de matière qui contient $6{,}02 \times 10^{23}$ particules identiques (atomes, molécules, ions, électrons).

Ce nombre par mole est la **constante d’Avogadro** :

$$N_A = 6{,}02 \times 10^{23} \text{ mol}^{-1}$$

Si un échantillon contient $N$ particules, sa **quantité de matière** $n$, en moles (mol), est

$$n = \frac{N}{N_A}$$

> Il faut toujours préciser les particules : une mole de dioxygène contient une mole de molécules $\text{O}_2$, mais **deux** moles d’atomes O.

## 2. Masse molaire
**Définition.** La **masse molaire** $M$ d’une espèce est la masse d’une mole de cette espèce, en g/mol.

**Masses molaires atomiques** (elles sont dans la classification périodique) :

| Élément | H | C | N | O | Na | S | Cl | Ca | Fe | Cu |
|---|---|---|---|---|---|---|---|---|---|---|
| $M$ (g/mol) | 1 | 12 | 14 | 16 | 23 | 32 | 35,5 | 40 | 56 | 63,5 |

**Masse molaire moléculaire** : on additionne les masses molaires de tous les atomes de la formule.
- $M(\text{H}_2\text{O}) = 2 \times 1 + 16 = 18$ g/mol.
- $M(\text{CO}_2) = 12 + 2 \times 16 = 44$ g/mol.
- $M(\text{C}_6\text{H}_{12}\text{O}_6) = 6 \times 12 + 12 \times 1 + 6 \times 16 = 180$ g/mol.

Pour un composé ionique, on utilise la formule statistique : $M(\text{NaCl}) = 23 + 35{,}5 = 58{,}5$ g/mol. La masse des électrons est négligeable : un ion a la même masse molaire que l’atome.

## 3. Quantité de matière et masse
La masse $m$ d’un échantillon est proportionnelle à sa quantité de matière :

$$n = \frac mM \qquad\text{soit}\qquad m = n \times M$$

avec $m$ en grammes et $M$ en g/mol.

[[triangle]]

**Exemple.** Un morceau de sucre de 5,0 g ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$, $M = 342$ g/mol) contient $n = \dfrac{5{,}0}{342} \approx 0{,}0146$ mol, soit environ $8{,}8 \times 10^{21}$ molécules.

## 4. Cas des gaz : loi d’Avogadro-Ampère
**Loi.** Dans les mêmes conditions de température et de pression, des volumes égaux de gaz différents contiennent le **même nombre de molécules**.

Une mole de gaz occupe donc toujours le même volume, le **volume molaire** $V_m$, quelle que soit la nature du gaz.

| Conditions | Température | Pression | $V_m$ |
|---|---|---|---|
| **normales** (CNTP) | 0 °C | 1 atm $= 1{,}013 \times 10^5$ Pa | **22,4 L/mol** |
| ordinaires | 20 °C | 1 atm | 24 L/mol |

$$n = \frac{V}{V_m}$$

## 5. Équation d’état des gaz parfaits
Un **gaz parfait** est un gaz dont les molécules sont si éloignées qu’elles n’agissent pas les unes sur les autres. Les gaz ordinaires, sous faible pression, s’en approchent. La pression $P$, le volume $V$, la quantité $n$ et la température $T$ vérifient

$$P V = n R T$$

- $P$ en **pascals** (Pa) ; $V$ en **mètres cubes** (m³) ; $n$ en mol ;
- $T$ est la température **absolue**, en **kelvins** (K) : $T = \theta + 273$ ;
- $R = 8{,}31$ J/(mol·K) est la constante des gaz parfaits.

**Conséquences pour une quantité fixée de gaz.**
- À température constante : $P_1V_1 = P_2V_2$ (loi de Boyle-Mariotte).
- À volume constant : $\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$ : c’est pourquoi une bombe aérosol chauffée peut exploser.
- À pression constante : $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.

[[mariotte]]

## 6. Densité d’un gaz par rapport à l’air
**Définition.** La densité d’un gaz est le quotient de la masse d’un volume de ce gaz par la masse du même volume d’air, dans les mêmes conditions. Une mole d’air a une masse d’environ 29 g, donc

$$d = \frac{M}{29}$$

- $d > 1$ : le gaz est plus lourd que l’air. Le butane ($M = 58$ g/mol, $d = 2$) s’accumule au ras du sol en cas de fuite : il faut aérer par le bas et ne provoquer aucune étincelle.
- $d < 1$ : le gaz est plus léger que l’air (dihydrogène, méthane, ammoniac).

## 7. Méthode et erreurs fréquentes
**Pour convertir**, on passe toujours par la quantité de matière $n$ :

masse → $n$ → nombre de particules, ou volume de gaz.

- Utiliser 22,4 L/mol pour un **liquide** ou un solide : ce volume molaire ne concerne que les **gaz** dans les conditions normales.
- Oublier de convertir la température en kelvins ou le volume en m³ dans $PV = nRT$.
- Oublier un indice en calculant une masse molaire : $M(\text{Ca(OH)}_2) = 40 + 2 \times (16 + 1) = 74$ g/mol.`,
  figures: {
    triangle: { titre: 'On passe toujours par la quantité de matière $n$.', vue: [0, 14, 0, 6], l: 460, objets: [['rect', 5.4, 2.4, 3.2, 1.2, { f: 'j', c: 'o', nom: 'n (mol)' }], ['rect', 0.2, 4.5, 3.2, 1.2, { f: 'b', c: 'b', nom: 'masse m (g)', s: 13 }], ['rect', 10.4, 4.5, 3.4, 1.2, { f: 'c', c: 'c', nom: 'volume de gaz', s: 13 }], ['rect', 5, 0.1, 4, 1.1, { f: 'm', c: 'm', nom: 'nombre N', s: 13 }], ['vec', 3.5, 4.9, 5.6, 3.8, '÷ M', { c: 'n', e: 1.8, dx: 16 }], ['vec', 5.2, 3, 2, 4.3, '× M', { c: 'g', e: 1.8, dx: -14, dy: 20 }], ['vec', 10.3, 4.9, 8.4, 3.8, '÷ V_m', { c: 'n', e: 1.8, dx: -20 }], ['vec', 8.8, 3, 12, 4.3, '× V_m', { c: 'g', e: 1.8, dx: 18, dy: 20 }], ['vec', 6.6, 2.2, 6.6, 1.4, '× N_A', { c: 'n', e: 1.8, dx: -28, dy: 5 }], ['vec', 7.4, 1.4, 7.4, 2.2, '÷ N_A', { c: 'g', e: 1.8, dx: 28, dy: 5 }]] },
    mariotte: { titre: T`À température constante, $PV$ est constant (ici, 1 mol à 0 °C).`, vue: [0, 68, 0, 3.4], l: 420, h: 250, axes: { x: 'V (L)', y: 'P (atm)', px: 10, py: 1 }, courbes: [[(x) => 22.4 / x, { c: 'b', de: 6.6 }]], objets: [['pt', 22.4, 1, '', 'ne', { c: 'r' }], ['seg', 22.4, 0, 22.4, 1, { t: 1, c: 'g' }], ['seg', 0, 1, 22.4, 1, { t: 1, c: 'g' }], ['pt', 11.2, 2, '', 'ne', { c: 'r' }], ['seg', 11.2, 0, 11.2, 2, { t: 1, c: 'g' }], ['seg', 0, 2, 11.2, 2, { t: 1, c: 'g' }], ['txt', 26, 1.25, '22,4 L', { c: 'r', s: 13 }], ['txt', 15.2, 2.2, '11,2 L', { c: 'r', s: 13 }]] },
  },
  essentiel: [
    ['d', 'Mole', T`Quantité de matière qui contient $6{,}02 \times 10^{23}$ particules identiques.`],
    ['f', 'Quantité de matière', T`$n = \dfrac{N}{N_A} = \dfrac mM$ ; pour un gaz, $n = \dfrac{V}{V_m}$.`],
    ['f', 'Volume molaire', T`$V_m = 22{,}4$ L/mol dans les conditions normales (0 °C, 1 atm).`],
    ['f', 'Gaz parfait', T`$PV = nRT$ ; $P$ en Pa, $V$ en m³, $T$ en K, $R = 8{,}31$.`],
    ['f', 'Densité d’un gaz', T`$d = \dfrac{M}{29}$.`],
  ],
  exemples: [
    X('De la masse au nombre de molécules', T`Un verre contient 180 mL d’eau. Combien de moles et combien de molécules d’eau contient-il ?`,
      T`180 mL d’eau ont une masse de 180 g. ¶ $n = \dfrac{180}{18} = 10$ mol. ¶ $N = 10 \times 6{,}02 \times 10^{23} = 6{,}02 \times 10^{24}$.`,
      T`10 mol, soit $6{,}02 \times 10^{24}$ molécules.`),
    X('Utiliser le volume molaire', T`Quelle est la masse de 5,6 L de dioxyde de carbone dans les conditions normales ?`,
      T`$n = \dfrac{5{,}6}{22{,}4} = 0{,}25$ mol. ¶ $m = 0{,}25 \times 44 = 11$ g.`,
      'La masse est de 11 g.'),
    X('Appliquer l’équation des gaz parfaits', T`Une bouteille de 12 L contient du dioxygène sous 150 bars ($1{,}5 \times 10^7$ Pa) à 27 °C. Calculer la quantité et la masse de gaz.`,
      T`$V = 12 \times 10^{-3}$ m³ et $T = 27 + 273 = 300$ K. ¶ $n = \dfrac{PV}{RT} = \dfrac{1{,}5 \times 10^7 \times 12 \times 10^{-3}}{8{,}31 \times 300} \approx 72{,}2$ mol. ¶ $m = 72{,}2 \times 32 \approx 2310$ g.`,
      'La bouteille contient environ 72 mol, soit 2,3 kg de dioxygène.'),
  ],
  exercices: [
    N(1, T`Calculer la masse molaire du carbonate de calcium $\text{CaCO}_3$ en g/mol.`, 100, T`$40 + 12 + 3 \times 16 = 100$ g/mol.`, { unite: 'g/mol', calc: () => 40 + 12 + 48 }),
    N(1, T`Quelle quantité de matière, en moles, y a-t-il dans 11,7 g de chlorure de sodium ($M = 58{,}5$ g/mol) ?`, 0.2, T`$n = \dfrac{11{,}7}{58{,}5} = 0{,}2$ mol.`, { unite: 'mol', calc: () => 11.7 / 58.5, tol: 1e-9 }),
    C(1, 'Dans les mêmes conditions, 1 L de dihydrogène et 1 L de dioxygène ont :', T`la même masse ¶ le même nombre de molécules ¶ la même masse volumique ¶ la même masse molaire`, 1, 'C’est la loi d’Avogadro-Ampère.'),
    N(1, 'Quel volume, en litres, occupent 0,5 mol de méthane dans les conditions normales ?', 11.2, T`$V = 0{,}5 \times 22{,}4 = 11{,}2$ L.`, { unite: 'L', calc: () => 0.5 * 22.4 }),
    N(2, T`Un gaz a une densité de 1,103 par rapport à l’air. Calculer sa masse molaire, au g/mol près.`, 32, T`$M = 29 \times 1{,}103 \approx 32$ g/mol : cela peut être le dioxygène.`, { unite: 'g/mol', tol: 0.5, calc: () => 29 * 1.103 }),
    N(2, T`Une quantité de gaz occupe 3 L sous 2 bars. On la comprime jusqu’à 0,75 L sans changer sa température. Quelle est la nouvelle pression, en bars ?`, 8, T`$P_2 = \dfrac{P_1V_1}{V_2} = \dfrac{2 \times 3}{0{,}75} = 8$ bars.`, { unite: 'bar', calc: () => 6 / 0.75 }),
    L(2, T`Un comprimé contient 500 mg de paracétamol, de formule $\text{C}_8\text{H}_9\text{NO}_2$.

1. Calculer la masse molaire du paracétamol.
2. Calculer la quantité de matière et le nombre de molécules dans un comprimé.
3. Calculer le pourcentage en masse de carbone.`,
      T`$M = 8 \times 12 + 9 \times 1 + 14 + 2 \times 16 =$ **151 g/mol**. ¶ $n = \dfrac{0{,}500}{151} \approx$ **$3{,}3 \times 10^{-3}$ mol** et $N \approx 3{,}31 \times 10^{-3} \times 6{,}02 \times 10^{23} \approx$ **$2{,}0 \times 10^{21}$**. ¶ $\dfrac{96}{151} \times 100 \approx$ **63,6 %**.`),
    L(2, T`On dispose de 1 L de chacun de ces gaz dans les conditions normales : méthane $\text{CH}_4$, dioxyde de carbone $\text{CO}_2$, ammoniac $\text{NH}_3$.

1. Calculer la quantité de matière commune.
2. Calculer la masse de chaque gaz.
3. Lesquels montent dans l’air ? Que faire en cas de fuite de dioxyde de carbone dans une cave ?`,
      T`$n = \dfrac{1}{22{,}4} \approx$ **0,0446 mol**. ¶ $\text{CH}_4$ : $0{,}0446 \times 16 \approx$ **0,71 g** ; $\text{CO}_2$ : $0{,}0446 \times 44 \approx$ **1,96 g** ; $\text{NH}_3$ : $0{,}0446 \times 17 \approx$ **0,76 g**. ¶ $d = \dfrac{16}{29} \approx 0{,}55$ et $\dfrac{17}{29} \approx 0{,}59$ : **le méthane et l’ammoniac** montent. Le dioxyde de carbone ($d \approx 1{,}52$) s’accumule **en bas** et peut asphyxier : il faut aérer avant de descendre.`),
    N(2, T`Un pneu est gonflé à 2,4 bars à 27 °C (pression absolue). Après un long trajet, l’air du pneu est à 57 °C. En supposant le volume constant, calculer la nouvelle pression, en bars.`, 2.64, T`$T_1 = 300$ K et $T_2 = 330$ K. ¶ $P_2 = 2{,}4 \times \dfrac{330}{300} = 2{,}64$ bars.`, { unite: 'bar', calc: () => (2.4 * 330) / 300, tol: 1e-9 }),
    L(3, T`**Déterminer une formule brute.** Un composé organique gazeux contient en masse 85,7 % de carbone et 14,3 % d’hydrogène. Sa densité par rapport à l’air est 1,45.

1. Calculer sa masse molaire.
2. Calculer les masses de carbone et d’hydrogène dans une mole, puis le nombre d’atomes de chaque élément.
3. Donner sa formule brute et une formule semi-développée possible.`,
      T`$M = 29 \times 1{,}45 \approx$ **42 g/mol**. ¶ Carbone : $0{,}857 \times 42 \approx 36$ g, soit $\dfrac{36}{12} = 3$ atomes. Hydrogène : $0{,}143 \times 42 \approx 6$ g, soit 6 atomes. ¶ **$\text{C}_3\text{H}_6$** : par exemple $\text{CH}_2=\text{CH}-\text{CH}_3$, le propène.`),
    L(3, T`**Le ballon-sonde.** Un ballon-sonde contient 3 m³ d’hélium ($M = 4$ g/mol) au sol, à 27 °C sous $10^5$ Pa. À 20 km d’altitude, la température est −56 °C et la pression $5{,}5 \times 10^3$ Pa. Le ballon est souple et ne fuit pas.

1. Calculer la quantité et la masse d’hélium.
2. Calculer le volume du ballon à 20 km d’altitude.
3. Pourquoi le ballon n’est-il pas rempli complètement au départ ?`,
      T`$n = \dfrac{10^5 \times 3}{8{,}31 \times 300} \approx$ **120 mol**, soit $120 \times 4 \approx$ **480 g**. ¶ $T = -56 + 273 = 217$ K et $V = \dfrac{nRT}{P} = \dfrac{120{,}3 \times 8{,}31 \times 217}{5{,}5 \times 10^3} \approx$ **39 m³**. ¶ Le gaz se **dilate** beaucoup quand la pression diminue : le volume est multiplié par 13. Un ballon plein éclaterait vite.`),
  ],
  questions: [
    V('Une mole de plomb et une mole de carbone ont-elles la même masse ?', 'Non. Elles contiennent le même nombre d’atomes, mais un atome de plomb est plus de 17 fois plus lourd qu’un atome de carbone.'),
    V('Pourquoi le volume molaire est-il le même pour tous les gaz ?', 'Les molécules d’un gaz sont très éloignées les unes des autres : le volume dépend de leur nombre et non de leur taille.'),
    V('Pourquoi mesure-t-on la température en kelvins dans la loi des gaz parfaits ?', T`La pression est proportionnelle à la température absolue. Avec les degrés Celsius, on trouverait une pression nulle à 0 °C, ce qui est faux.`),
    V('Pourquoi place-t-on un détecteur de butane près du sol ?', 'Le butane est deux fois plus dense que l’air : en cas de fuite, il s’accumule en bas.'),
  ],
  quiz: [
    Q('La constante d’Avogadro vaut environ :', T`$6{,}02 \times 10^{-23}$ ¶ $6{,}02 \times 10^{23}$ ¶ $3 \times 10^8$ ¶ 22,4`, 1, 'C’est le nombre de particules par mole.'),
    Q(T`La masse molaire de $\text{H}_2\text{SO}_4$ est :`, T`49 g/mol ¶ 98 g/mol ¶ 96 g/mol ¶ 196 g/mol`, 1, T`$2 + 32 + 64 = 98$.`),
    Q('44,8 L de diazote dans les conditions normales représentent :', T`0,5 mol ¶ 1 mol ¶ 2 mol ¶ 44,8 mol`, 2, T`$\dfrac{44{,}8}{22{,}4} = 2$.`),
    Q('Une température de 27 °C correspond à :', T`−246 K ¶ 27 K ¶ 246 K ¶ 300 K`, 3, T`$T = \theta + 273$.`),
    Q('Un gaz de masse molaire 17 g/mol est :', T`plus dense que l’air ¶ moins dense que l’air ¶ aussi dense que l’air ¶ un liquide`, 1, T`$17 < 29$.`),
  ],
  controles: [
    ['sucre', () => [(5 / 342) * 6.02e23, 8.8e21, 0.05e21]],
    ['goutte d’eau (0,05 mL)', () => [(0.05 / 18) * 6.02e23, 1.7e21, 0.05e21]],
    ['ballon à 20 km', () => [(3 * 1e5 * 217) / (300 * 5.5e3), 39, 0.6]],
  ],
});
