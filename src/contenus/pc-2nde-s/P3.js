// Physique Seconde S, P3 : intensité du courant électrique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P3', {
  source: physique('chapitre sur l’intensité du courant'),
  objectifs: T`
Définir l’intensité d’un courant à partir de la charge transportée.
Brancher un ampèremètre, choisir le calibre et exprimer un résultat avec son incertitude.
Appliquer la loi d’unicité de l’intensité dans un circuit série.
Appliquer la loi des nœuds dans un circuit avec dérivations.
Calculer un nombre d’électrons qui traversent une section de fil.`,
  prerequis: T`
Nature et sens du courant électrique (chapitre P2).
Charge élémentaire (chapitre P1).
Proportionnalité et puissances de 10.`,
  cours: T`
## 1. Quantité d’électricité et intensité
Imaginons un observateur placé devant une section d’un fil : il compte les électrons qui passent. En une durée $\Delta t$, $N$ électrons traversent la section et transportent la **quantité d’électricité** $Q = Ne$.

**Définition.** L’**intensité** d’un courant continu est la quantité d’électricité qui traverse une section du conducteur par unité de temps :

$$I = \frac{Q}{\Delta t}$$

$Q$ est en coulombs (C), $\Delta t$ en secondes (s) et $I$ en **ampères** (A). Un courant de 1 A transporte 1 C par seconde, soit $\dfrac{1}{1{,}6 \times 10^{-19}} = 6{,}25 \times 10^{18}$ électrons par seconde.

**Sous-multiples** : $1$ mA $= 10^{-3}$ A ; $1\ \mu$A $= 10^{-6}$ A.

**Autre unité de charge.** Sur les batteries, on lit des **ampères-heures** : $1$ Ah $= 1 \text{ A} \times 3600 \text{ s} = 3600$ C.

| Appareil | Intensité approximative |
|---|---|
| calculatrice | $0{,}1$ mA |
| lampe à DEL (sur le secteur) | $0{,}05$ A |
| téléphone en charge | 1 à 3 A |
| fer à repasser | 5 A |
| démarreur de voiture | 100 à 200 A |
| éclair | 10 000 à 100 000 A |

## 2. Mesurer une intensité
L’**ampèremètre** se branche **en série** dans la branche où l’on veut mesurer l’intensité : il faut ouvrir le circuit et y insérer l’appareil. Le courant doit entrer par la borne **A** (ou mA) et sortir par la borne **COM**.

[[mesure]]

> Un ampèremètre ne se branche **jamais directement aux bornes d’un générateur** : il se comporte presque comme un fil et provoquerait un court-circuit.

**Choisir le calibre.** Le **calibre** est la plus grande intensité que l’appareil peut mesurer dans la position choisie.
1. Commencer par le calibre le plus **grand**.
2. Descendre jusqu’au plus petit calibre qui reste **supérieur** à l’intensité mesurée : la mesure est alors la plus précise.

## 3. Lire un appareil à aiguille et donner un résultat
Pour un appareil à aiguille :

$$I = \frac{\text{calibre} \times \text{lecture}}{\text{nombre de divisions du cadran}}$$

**Exemple.** Calibre 500 mA, cadran de 100 divisions, aiguille sur 64 : $I = \dfrac{500 \times 64}{100} = 320$ mA.

**Incertitude.** Aucun appareil n’est parfait. La **classe** $c$ d’un appareil à aiguille donne l’incertitude absolue : $\Delta I = \dfrac{c \times \text{calibre}}{100}$. Avec une classe 2 et le calibre 500 mA : $\Delta I = \dfrac{2 \times 500}{100} = 10$ mA. On écrit $I = (320 \pm 10)$ mA. L’incertitude relative est $\dfrac{\Delta I}{I} = \dfrac{10}{320} \approx 3\ \%$.

## 4. Loi d’unicité dans un circuit série
**Loi.** Dans un circuit **série**, l’intensité est **la même en tout point**.

L’ampèremètre indique donc la même valeur, quelle que soit sa place. Les électrons ne s’accumulent nulle part et ne sont pas consommés : une lampe reçoit de l’énergie, elle ne « mange » pas le courant.

## 5. Loi des nœuds dans un circuit avec dérivations
Un **nœud** est un point où se rejoignent au moins trois conducteurs.

**Loi des nœuds.** La somme des intensités des courants qui **arrivent** à un nœud est égale à la somme des intensités des courants qui en **partent**.

[[noeud]]

Cette loi traduit la **conservation de la charge** : autant de charges arrivent au nœud qu’il en part.

**Conséquence.** Dans un montage en dérivation, l’intensité dans la branche principale est la somme des intensités des branches. Plus on branche d’appareils sur une prise multiple, plus l’intensité dans le fil commun est grande : d’où le risque de surchauffe.

## 6. Intensité algébrique
On ne connaît pas toujours à l’avance le sens du courant. On choisit alors un **sens positif** arbitraire sur le conducteur, indiqué par une flèche :
- si le courant circule dans ce sens, $i > 0$ ;
- s’il circule en sens contraire, $i < 0$.

Un résultat négatif n’est donc pas une erreur : il indique que le courant circule en sens contraire de la flèche. Un multimètre affiche un signe « − » quand le courant entre par la borne COM.

## 7. Erreurs fréquentes
- Oublier de convertir les minutes en secondes et les milliampères en ampères.
- Brancher l’ampèremètre en dérivation.
- Croire que l’intensité diminue après chaque lampe d’un circuit série.
- Arrondir en donnant plus de chiffres que la précision de l’appareil ne le permet.`,
  figures: {
    mesure: { titre: 'L’ampèremètre est en série ; le courant entre par la borne A et sort par la borne COM.', vue: [0, 9, 0, 5.4], l: 380, objets: [['dip', 'pile', 7.8, 4.4, 1, 4.4, ''], ['txt', 4.9, 5, '+', { c: 'r' }], ['txt', 3.9, 5, '−', { c: 'b' }], ['seg', 1, 4.4, 1, 1], ['seg', 7.8, 4.4, 7.8, 1], ['dip', 'A', 7.8, 1, 4.4, 1, ''], ['dip', 'lampe', 4.4, 1, 1, 1, ''], ['vec', 7.8, 4, 7.8, 2.4, 'I', { c: 'r', dx: 12 }], ['txt', 6.95, 1.35, 'A', { c: 'r', s: 13 }], ['txt', 4.95, 1.4, 'COM', { c: 'b', s: 12 }]] },
    noeud: { titre: T`Loi des nœuds : $I_1 + I_2 = I_3 + I_4 + I_5$.`, vue: [-4, 4, -2.6, 2.6], l: 360, objets: [['vec', -3.4, 1.4, 0, 0, 'I_1', { mi: 1, dy: -12, k: 0.4 }], ['vec', -3.4, -1.4, 0, 0, 'I_2', { mi: 1, dy: 22, k: 0.4 }], ['vec', 0, 0, 3.2, 1.8, 'I_3', { mi: 1, c: 'r', dy: -12, k: 0.6 }], ['vec', 0, 0, 3.6, 0, 'I_4', { mi: 1, c: 'r', k: 0.8 }], ['vec', 0, 0, 3, -2, 'I_5', { mi: 1, c: 'r', dy: 20, k: 0.6 }], ['pt', 0, 0, 'N', 'n']] },
  },
  essentiel: [
    ['d', 'Intensité', T`$I = \dfrac{Q}{\Delta t}$ avec $Q = Ne$ ; $I$ en ampères, $Q$ en coulombs, $\Delta t$ en secondes.`],
    ['m', 'Ampèremètre', 'En série ; entrée du courant par la borne A, sortie par COM ; calibre le plus petit possible, mais supérieur à la mesure.'],
    ['f', 'Lecture', T`$I = \dfrac{\text{calibre} \times \text{lecture}}{\text{divisions}}$ et $\Delta I = \dfrac{\text{classe} \times \text{calibre}}{100}$.`],
    ['p', 'Circuit série', 'L’intensité est la même en tout point.'],
    ['p', 'Loi des nœuds', T`$\sum I_{\text{arrivant}} = \sum I_{\text{partant}}$.`],
  ],
  exemples: [
    X('Calculer une charge et un nombre d’électrons', T`Une lampe torche fonctionne 10 minutes sous une intensité de 0,20 A. Calculer la quantité d’électricité et le nombre d’électrons qui traversent la lampe.`,
      T`10 min = 600 s. $Q = I \times \Delta t = 0{,}20 \times 600 = 120$ C. ¶ $N = \dfrac Qe = \dfrac{120}{1{,}6 \times 10^{-19}} = 7{,}5 \times 10^{20}$.`,
      T`$Q = 120$ C et $N = 7{,}5 \times 10^{20}$ électrons.`),
    X('Choisir un calibre', T`Un ampèremètre a les calibres 10 A, 1 A, 300 mA, 100 mA et 30 mA. L’intensité vaut environ 85 mA. Quel calibre choisir ? Le cadran a 100 divisions : où s’arrête l’aiguille ?`,
      T`Le calibre doit être supérieur à 85 mA et le plus petit possible : 100 mA. ¶ Lecture $= \dfrac{I \times \text{divisions}}{\text{calibre}} = \dfrac{85 \times 100}{100} = 85$.`,
      'Calibre 100 mA ; l’aiguille s’arrête sur la division 85.'),
    X('Appliquer la loi des nœuds deux fois', T`Un générateur débite $I = 1{,}2$ A. Au nœud $A$, le courant se partage entre une lampe ($I_1 = 0{,}45$ A) et une branche principale $I'$. Au nœud $B$, $I'$ se partage entre un moteur ($I_2 = 0{,}60$ A) et une résistance ($I_3$). Calculer $I'$ et $I_3$.`,
      T`Nœud $A$ : $I = I_1 + I'$, donc $I' = 1{,}2 - 0{,}45 = 0{,}75$ A. ¶ Nœud $B$ : $I' = I_2 + I_3$, donc $I_3 = 0{,}75 - 0{,}60 = 0{,}15$ A.`,
      T`$I' = 0{,}75$ A et $I_3 = 0{,}15$ A.`),
  ],
  exercices: [
    N(1, 'Une charge de 90 C traverse un conducteur en 3 minutes. Calculer l’intensité en ampères.', 0.5, T`3 min = 180 s. ¶ $I = \dfrac{90}{180} = 0{,}5$ A.`, { unite: 'A', calc: () => 90 / 180 }),
    C(1, 'Un ampèremètre se branche :', T`en dérivation aux bornes du dipôle ¶ en série avec le dipôle ¶ directement aux bornes de la pile ¶ après avoir retiré la pile`, 1, 'Le courant à mesurer doit traverser l’appareil.'),
    N(1, 'Une batterie porte l’indication 45 Ah. Quelle quantité d’électricité, en kilocoulombs, peut-elle fournir ?', 162, T`$45 \times 3600 = 162000$ C, soit 162 kC.`, { unite: 'kC', calc: () => (45 * 3600) / 1000 }),
    N(1, 'L’aiguille d’un ampèremètre est sur la division 42 d’un cadran de 150 divisions, avec le calibre 300 mA. Calculer l’intensité en milliampères.', 84, T`$I = \dfrac{300 \times 42}{150} = 84$ mA.`, { unite: 'mA', calc: () => (300 * 42) / 150 }),
    C(2, T`Au nœud $N$ arrivent $I_1 = 2$ A et $I_2 = 0{,}5$ A, et il part $I_3 = 3$ A. Dans la quatrième branche, un courant :`, T`de 0,5 A arrive en $N$ ¶ de 0,5 A part de $N$ ¶ de 5,5 A part de $N$ ¶ est nul`, 0, T`Il arrive déjà $2 + 0{,}5 = 2{,}5$ A et il part 3 A. ¶ Il manque $3 - 2{,}5 = 0{,}5$ A, qui doit arriver.`),
    N(2, T`Un fil est parcouru par un courant de 32 mA. Le nombre d’électrons qui traversent une section en 5 s s’écrit $a \times 10^{18}$. Donner $a$.`, 1, T`$Q = 0{,}032 \times 5 = 0{,}16$ C. ¶ $N = \dfrac{0{,}16}{1{,}6 \times 10^{-19}} = 1 \times 10^{18}$.`, { calc: () => (0.032 * 5) / 1.6e-19 / 1e18, tol: 1e-6 }),
    L(2, T`Un ampèremètre de classe 1,5 est utilisé sur le calibre 100 mA ; le cadran a 100 divisions et l’aiguille indique 36.

1. Donner la valeur de $I$ et son incertitude absolue.
2. Calculer l’incertitude relative en pourcentage.
3. On aurait pu utiliser le calibre 50 mA. Calculer la nouvelle incertitude relative et conclure.`,
      T`$I = \dfrac{100 \times 36}{100} = 36$ mA et $\Delta I = \dfrac{1{,}5 \times 100}{100} = 1{,}5$ mA : **$I = (36 \pm 1{,}5)$ mA**. ¶ $\dfrac{1{,}5}{36} \approx$ **4,2 %**. ¶ Avec le calibre 50 mA, $\Delta I = \dfrac{1{,}5 \times 50}{100} = 0{,}75$ mA et l’incertitude relative est $\dfrac{0{,}75}{36} \approx 2{,}1\ \%$ : **deux fois meilleure**. Il faut prendre le plus petit calibre possible.`),
    N(2, 'Trois lampes identiques sont en dérivation aux bornes d’une batterie qui débite 1,8 A. On dévisse une lampe ; les deux autres gardent le même éclat. Quelle est la nouvelle intensité débitée, en ampères ?', 1.2, T`Chaque lampe est traversée par $\dfrac{1{,}8}{3} = 0{,}6$ A. ¶ Il reste deux lampes : $2 \times 0{,}6 = 1{,}2$ A.`, { unite: 'A', calc: () => (1.8 / 3) * 2, tol: 1e-9 }),
    L(3, T`Une batterie de téléphone porte l’indication 4 000 mAh. Elle est chargée avec un courant de 2 A.

1. Calculer la charge maximale en coulombs.
2. Calculer la durée de charge, en supposant l’intensité constante.
3. En veille, le téléphone consomme en moyenne 25 mA ; en communication, 400 mA. L’utilisateur téléphone 2 h par jour. Quelle est l’autonomie ?`,
      T`$4000$ mAh $= 4$ Ah, soit $4 \times 3600 =$ **14 400 C**. ¶ $\Delta t = \dfrac{4}{2} =$ **2 h**. ¶ En une journée : $2 \times 400 + 22 \times 25 = 800 + 550 = 1350$ mAh. ¶ $\dfrac{4000}{1350} \approx 2{,}96$ : **un peu moins de 3 jours**.`),
    L(3, T`Dans le circuit ci-dessous, on a mesuré $I = 0{,}90$ A, $I_1 = 0{,}35$ A et $I_4 = 0{,}20$ A.

1. Nommer les nœuds du circuit.
2. Calculer $I_2$, $I_3$ et $I_5$.
3. Un élève place un ampèremètre entre la lampe $L_1$ et le nœud $D$. Que lit-il ?`,
      T`Il y a quatre nœuds : **$A$, $B$, $C$ et $D$**. ¶ Nœud $A$ : $I = I_1 + I_2$, donc $I_2 = 0{,}90 - 0{,}35 =$ **0,55 A**. ¶ Nœud $B$ : $I_2 = I_3 + I_4$, donc $I_3 = 0{,}55 - 0{,}20 =$ **0,35 A**. ¶ Nœud $C$ : $I_3$ et $I_4$ se rejoignent, $I_5 = 0{,}35 + 0{,}20 =$ **0,55 A** (c’est bien $I_2$). ¶ $L_1$ est seule dans sa branche : il lit **0,35 A**.`,
      { fig: { titre: 'Circuit de l’exercice.', vue: [0, 11, -0.4, 6], l: 440, objets: [['dip', 'pile', 9.8, 5.2, 1, 5.2, ''], ['seg', 1, 5.2, 1, 3.4], ['seg', 9.8, 5.2, 9.8, 3.4], ['dip', 'lampe', 1, 3.4, 9.8, 3.4, 'L_1'], ['seg', 1, 3.4, 1, 1.4], ['seg', 9.8, 3.4, 9.8, 1.4], ['seg', 1, 1.4, 3, 1.4], ['seg', 9.8, 1.4, 7.8, 1.4], ['seg', 3, 1.4, 3, 0.4], ['seg', 7.8, 1.4, 7.8, 0.4], ['dip', 'lampe', 3, 1.4, 7.8, 1.4, 'L_2'], ['dip', 'R', 3, 0.4, 7.8, 0.4, ''], ['vec', 9.8, 4.9, 9.8, 4, 'I', { c: 'r', dx: 12 }], ['vec', 9.4, 3.4, 8.4, 3.4, 'I_1', { c: 'r' }], ['vec', 9.8, 3, 9.8, 2, 'I_2', { c: 'r', dx: 14 }], ['vec', 7.6, 1.4, 6.6, 1.4, 'I_3', { c: 'r' }], ['vec', 7.4, 0.4, 6.8, 0.4, 'I_4', { c: 'r', dy: 20 }], ['vec', 2.9, 1.4, 1.8, 1.4, 'I_5', { c: 'r' }], ['pt', 9.8, 3.4, 'A', 'e'], ['pt', 7.8, 1.4, 'B', 'ne'], ['pt', 3, 1.4, 'C', 'ne'], ['pt', 1, 3.4, 'D', 'o']] } }),
    L(3, T`**Problème : la prise multiple.** Dans une chambre d’étudiants, une prise multiple supporte au maximum 10 A. On y branche un réchaud (6,5 A), un ordinateur (0,4 A), un ventilateur (0,3 A) et un fer à repasser (4,8 A).

1. Quelle intensité traverse le fil de la prise multiple si tout fonctionne en même temps ?
2. Est-ce dangereux ? Expliquer l’effet physique en jeu.
3. Quels appareils peut-on faire fonctionner ensemble en gardant le réchaud ?
4. Le fusible de l’installation est de 16 A. Protège-t-il cette prise multiple ?`,
      T`Loi des nœuds : $6{,}5 + 0{,}4 + 0{,}3 + 4{,}8 =$ **12 A**. ¶ **Oui** : 12 A dépasse 10 A. Le fil commun s’échauffe par effet Joule, l’isolant peut fondre et prendre feu. ¶ Réchaud, ordinateur et ventilateur : $6{,}5 + 0{,}4 + 0{,}3 = 7{,}2$ A, inférieur à 10 A. **Il ne faut pas ajouter le fer à repasser.** ¶ **Non** : le fusible de 16 A ne coupe pas pour 12 A. Il faut une prise multiple avec son propre disjoncteur de 10 A.`),
  ],
  questions: [
    V('Pourquoi l’intensité est-elle la même avant et après une lampe ?', 'Les électrons ne sont ni créés ni détruits dans la lampe : autant sortent qu’il en entre. La lampe transforme de l’énergie, pas des charges.'),
    V('Que représente physiquement la loi des nœuds ?', 'La conservation de la charge électrique : les charges ne peuvent pas s’accumuler en un point du circuit.'),
    V('Pourquoi commence-t-on toujours par le plus grand calibre ?', 'Pour ne pas détériorer l’appareil si l’intensité est plus grande que prévu.'),
    V('L’ampère-heure est-il une unité d’intensité ?', T`Non : c’est une unité de **charge**. $1$ Ah $= 3600$ C.`),
  ],
  quiz: [
    Q('1 A correspond à :', T`1 C par heure ¶ 1 C par seconde ¶ 1 électron par seconde ¶ 1 J par seconde`, 1, T`$I = \dfrac{Q}{\Delta t}$.`),
    Q('250 μA est égal à :', T`0,25 mA ¶ 2,5 mA ¶ 25 mA ¶ 0,25 A`, 0, T`$250 \times 10^{-6} = 0{,}25 \times 10^{-3}$.`),
    Q('Dans un circuit série de trois lampes, l’ampèremètre indique 0,3 A après la première. Après la troisième, il indique :', T`0,1 A ¶ 0,9 A ¶ 0,3 A ¶ 0 A`, 2, 'Loi d’unicité de l’intensité dans un circuit série.'),
    Q('On veut mesurer environ 0,8 A. Le meilleur calibre est :', T`10 A ¶ 1 A ¶ 500 mA ¶ 100 mA`, 1, 'C’est le plus petit calibre supérieur à 0,8 A.'),
    Q('Un multimètre branché en ampèremètre affiche −0,12 A. Cela signifie que :', T`l’appareil est en panne ¶ le courant entre par la borne COM ¶ le courant est nul ¶ la pile est usée`, 1, 'Il suffit d’échanger les deux fils pour lire une valeur positive.'),
  ],
  controles: [
    ['électrons par seconde pour 1 A', () => [1 / 1.6e-19, 6.25e18, 1e12]],
    ['électrons de la lampe', () => [120 / 1.6e-19, 7.5e20, 1e14]],
  ],
});
