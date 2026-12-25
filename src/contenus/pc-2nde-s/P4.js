// Physique Seconde S, P4 : tension électrique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P4', {
  source: physique('chapitre sur la tension électrique'),
  objectifs: T`
Définir la tension entre deux points et la représenter par une flèche.
Brancher un voltmètre et utiliser un oscilloscope.
Appliquer la loi d’additivité des tensions et la loi des tensions en dérivation.
Lire la période, la fréquence et la tension maximale sur un oscillogramme.
Relier tension maximale et tension efficace d’une tension sinusoïdale.`,
  prerequis: T`
Circuits série et dérivation (chapitre P2).
Intensité et ampèremètre (chapitre P3).
Nombres relatifs.`,
  cours: T`
## 1. Notion de tension
Pour que l’eau coule dans un tuyau, il faut une différence de niveau. Pour que les charges circulent dans un circuit, il faut une **différence d’état électrique** entre deux points : c’est la **tension**, ou **différence de potentiel** (d.d.p.).

**Définition.** Chaque point $A$ d’un circuit a un **potentiel** électrique $V_A$. La tension entre $A$ et $B$ est

$$U_{AB} = V_A - V_B$$

Elle s’exprime en **volts** (V). Sous-multiple : $1$ mV $= 10^{-3}$ V. Multiple : $1$ kV $= 10^3$ V.

- Le potentiel n’est connu qu’à partir d’une référence : la **masse** du circuit, de potentiel 0 V par convention.
- Une tension existe **entre deux points** ; une intensité se mesure **en un point**.
- La tension est une grandeur **algébrique** : $U_{BA} = V_B - V_A = -U_{AB}$.

**Représentation.** On représente $U_{AB}$ par une flèche qui va de $B$ vers $A$ : la pointe est au premier point nommé.

[[fleches]]

| Situation | Tension |
|---|---|
| pile ronde | 1,5 V |
| batterie de voiture | 12 V |
| prise du secteur | 230 V |
| ligne à haute tension | 90 000 V ou 225 000 V |
| éclair | plusieurs millions de volts |

## 2. Mesurer une tension
Le **voltmètre** se branche **en dérivation** entre les deux points. La borne **V** se relie au point $A$ et la borne **COM** au point $B$ pour mesurer $U_{AB}$. Le choix du calibre et le calcul de l’incertitude se font comme pour l’ampèremètre.

Un voltmètre a une très grande résistance : il ne laisse presque pas passer de courant et ne modifie pas le circuit.

**L’oscilloscope** affiche une tension en fonction du temps. Deux réglages suffisent :
- la **sensibilité verticale** $s_v$, en volts par division (V/div) : $U = s_v \times y$, où $y$ est la déviation en divisions ;
- la **durée de balayage** $s_h$, en ms/div : $t = s_h \times x$.

## 3. Lois des tensions
**Loi d’additivité (circuit série).** Pour des points $A$, $B$ et $C$ : $U_{AC} = U_{AB} + U_{BC}$. En effet $V_A - V_C = (V_A - V_B) + (V_B - V_C)$.

Dans un circuit série, la tension aux bornes du générateur est donc la **somme** des tensions aux bornes des récepteurs.

**Loi des dérivations.** Des dipôles branchés en dérivation ont les **mêmes bornes** $A$ et $B$ : ils sont soumis à la **même tension**.

**Cas particuliers.**
- Entre les bornes d’un **fil** de connexion ou d’un interrupteur **fermé** : $U = 0$, même si un courant y passe.
- Entre les bornes d’un interrupteur **ouvert** dans un circuit série : la tension est celle du **générateur**, même si l’intensité est nulle.

[[additivite]]

## 4. Conventions récepteur et générateur
- Pour un **récepteur**, on choisit la flèche de la tension et celle de l’intensité en **sens contraires** : les deux grandeurs sont alors positives. C’est la **convention récepteur**.
- Pour un **générateur**, on choisit les deux flèches dans le **même sens** : c’est la **convention générateur**.

## 5. Tensions variables
Une tension est **continue** si elle garde la même valeur (pile). Elle est **variable** si sa valeur change au cours du temps.

Une tension est **périodique** si elle se reproduit identique à elle-même à intervalles de temps égaux.
- La **période** $T$ est la durée du plus petit motif qui se répète, en secondes.
- La **fréquence** $f$ est le nombre de périodes par seconde, en **hertz** (Hz) :

$$f = \frac1T$$

- La **tension maximale** $U_m$ est la plus grande valeur atteinte.

Une tension périodique est **alternative** si elle prend des valeurs positives et négatives, avec une valeur moyenne nulle. La plus importante est la tension alternative **sinusoïdale**, celle du secteur : $f = 50$ Hz, donc $T = \dfrac{1}{50} = 0{,}02$ s.

[[sinus]]

Un **générateur basse fréquence** (GBF) délivre au laboratoire des tensions sinusoïdales, triangulaires ou en créneaux, de fréquence et d’amplitude réglables.

## 6. Tension efficace
Un voltmètre réglé sur « alternatif » (AC ou ∼) indique la **tension efficace** $U$ : c’est la tension continue qui ferait briller une lampe de la même façon. Pour une tension **sinusoïdale** :

$$U = \frac{U_m}{\sqrt2}$$

**Exemple.** Le secteur a une tension efficace $U = 230$ V. Sa tension maximale est $U_m = 230 \times \sqrt2 \approx 325$ V.

La tension **nominale** inscrite sur un appareil alternatif est une tension efficace.

## 7. Sécurité et erreurs fréquentes
Une tension supérieure à environ **50 V** en alternatif est dangereuse dans un endroit sec, et 25 V suffisent dans un endroit humide. La prise de terre et le disjoncteur différentiel protègent les personnes.

- Un voltmètre se branche en **dérivation**, un ampèremètre en **série**.
- « Tension nulle » ne veut pas dire « intensité nulle », et réciproquement.
- $f = \dfrac1T$ exige $T$ en **secondes** : il faut convertir les millisecondes.`,
  figures: {
    fleches: { titre: T`La flèche de $U_{AB}$ pointe vers $A$, celle de $U_{BA}$ vers $B$.`, vue: [0, 12, 0, 3], l: 460, objets: [['dip', 'R', 0.6, 1.6, 5, 1.6, ''], ['pt', 0.6, 1.6, 'A', 'n'], ['pt', 5, 1.6, 'B', 'n'], ['vec', 4.4, 0.8, 1.2, 0.8, 'U_{AB}', { c: 'v', dy: 20 }], ['dip', 'R', 7, 1.6, 11.4, 1.6, ''], ['pt', 7, 1.6, 'A', 'n'], ['pt', 11.4, 1.6, 'B', 'n'], ['vec', 7.6, 0.8, 10.8, 0.8, 'U_{BA} = − U_{AB}', { c: 'm', dy: 20 }]] },
    additivite: { titre: T`Circuit série : $U_{PN} = U_1 + U_2$.`, vue: [0, 10, -0.6, 5.6], l: 400, objets: [['dip', 'pile', 9, 4, 1, 4, ''], ['pt', 9, 4, 'P', 'e'], ['pt', 1, 4, 'N', 'o'], ['seg', 1, 4, 1, 1], ['seg', 9, 4, 9, 1], ['dip', 'lampe', 9, 1, 5, 1, ''], ['dip', 'R', 5, 1, 1, 1, ''], ['vec', 2.6, 4.9, 7.4, 4.9, 'U_{PN}', { c: 'v' }], ['vec', 5.6, 0.2, 8.4, 0.2, 'U_1', { c: 'b', dy: 20 }], ['vec', 1.6, 0.2, 4.4, 0.2, 'U_2', { c: 'b', dy: 20 }], ['vec', 9, 3.4, 9, 2.2, 'I', { c: 'r', dx: 12 }]] },
    sinus: { titre: 'Tension sinusoïdale : période $T$ et tension maximale $U_m$.', vue: [0, 10, -3.4, 4], l: 460, h: 260, axes: { x: 't', y: 'u' }, courbes: [[(x) => 2.5 * Math.sin((2 * Math.PI * x) / 4), { c: 'b' }]], objets: [['seg', 1, 0, 1, 2.5, { t: 1, c: 'r' }], ['txt', 1.35, 1.1, 'U_m', { c: 'r', a: 'start' }], ['seg', 1, 2.5, 1, 3.4, { t: 1, c: 'g' }], ['seg', 5, 2.5, 5, 3.4, { t: 1, c: 'g' }], ['vec', 3, 3.1, 5, 3.1, '', { c: 'o' }], ['vec', 3, 3.1, 1, 3.1, '', { c: 'o' }], ['txt', 3, 3.6, 'T', { c: 'o' }]] },
  },
  essentiel: [
    ['d', 'Tension', T`$U_{AB} = V_A - V_B$, en volts ; $U_{BA} = -U_{AB}$.`],
    ['p', 'Additivité', T`$U_{AC} = U_{AB} + U_{BC}$. En série, les tensions s’ajoutent.`],
    ['p', 'Dérivation', 'Des dipôles en dérivation sont soumis à la même tension.'],
    ['f', 'Tension périodique', T`$f = \dfrac1T$, avec $T$ en secondes et $f$ en hertz.`],
    ['f', 'Tension efficace', T`Pour une tension sinusoïdale : $U = \dfrac{U_m}{\sqrt2}$.`],
    ['m', 'Voltmètre', 'En dérivation, borne V au point $A$, borne COM au point $B$ pour lire $U_{AB}$.'],
  ],
  exemples: [
    X('Additivité et signes', T`Dans un circuit, $V_A = 9$ V, $V_B = 4$ V et $V_C = -2$ V. Calculer $U_{AB}$, $U_{BC}$, $U_{AC}$ et $U_{CB}$.`,
      T`$U_{AB} = 9 - 4 = 5$ V. ¶ $U_{BC} = 4 - (-2) = 6$ V. ¶ $U_{AC} = U_{AB} + U_{BC} = 5 + 6 = 11$ V. ¶ $U_{CB} = -U_{BC} = -6$ V.`,
      T`$U_{AB} = 5$ V, $U_{BC} = 6$ V, $U_{AC} = 11$ V et $U_{CB} = -6$ V.`),
    X('Lire un oscillogramme', T`Sur l’écran, une période occupe 5 divisions et la crête est à 3 divisions de l’axe. Réglages : 2 ms/div et 5 V/div. Calculer $T$, $f$, $U_m$ et $U$.`,
      T`$T = 5 \times 2 = 10$ ms $= 0{,}010$ s, donc $f = \dfrac{1}{0{,}010} = 100$ Hz. ¶ $U_m = 3 \times 5 = 15$ V. ¶ $U = \dfrac{15}{\sqrt2} \approx 10{,}6$ V.`,
      T`$T = 10$ ms, $f = 100$ Hz, $U_m = 15$ V et $U \approx 10{,}6$ V.`,
      { fig: { titre: 'Écran de l’oscilloscope (10 divisions sur 8).', vue: [0, 10, -4, 4], l: 400, axes: { x: '', y: '', px: 1, py: 1, sansNombres: true }, courbes: [[(x) => 3 * Math.sin((2 * Math.PI * x) / 5), { c: 'v' }]] } }),
    X('Tensions dans un circuit mixte', T`Un générateur de 12 V alimente une lampe $L_1$ en série avec un groupe de deux lampes $L_2$ et $L_3$ en dérivation. On mesure $U_1 = 7{,}5$ V. Calculer $U_2$ et $U_3$.`,
      T`$L_2$ et $L_3$ ont les mêmes bornes : $U_2 = U_3$. ¶ Additivité : $12 = U_1 + U_2$, donc $U_2 = 12 - 7{,}5 = 4{,}5$ V.`,
      T`$U_2 = U_3 = 4{,}5$ V.`),
  ],
  exercices: [
    C(1, T`Pour mesurer $U_{AB}$, on relie :`, T`la borne V à $A$ et COM à $B$ ¶ la borne V à $B$ et COM à $A$ ¶ l’appareil en série entre $A$ et $B$ ¶ la borne A à $A$ et COM à $B$`, 0, T`Le voltmètre affiche $V_{\text{borne V}} - V_{\text{COM}}$.`),
    N(1, T`$V_M = 3{,}5$ V et $V_N = 8$ V. Calculer $U_{MN}$ en volts.`, -4.5, T`$U_{MN} = V_M - V_N = 3{,}5 - 8 = -4{,}5$ V.`, { unite: 'V', calc: () => 3.5 - 8 }),
    N(1, 'Une tension a une fréquence de 250 Hz. Calculer sa période en millisecondes.', 4, T`$T = \dfrac{1}{250} = 0{,}004$ s, soit 4 ms.`, { unite: 'ms', calc: () => 1000 / 250 }),
    N(1, 'Deux lampes et un moteur sont en série aux bornes d’une batterie de 12 V. La tension vaut 3 V aux bornes de chaque lampe. Quelle est la tension aux bornes du moteur, en volts ?', 6, T`$12 = 3 + 3 + U_M$, donc $U_M = 12 - 6 = 6$ V.`, { unite: 'V', calc: () => 12 - 3 - 3 }),
    C(2, 'Dans un circuit série avec une pile de 4,5 V et une lampe, l’interrupteur est ouvert. La tension aux bornes de l’interrupteur est :', T`0 V ¶ 2,25 V ¶ 4,5 V ¶ impossible à prévoir`, 2, T`Le courant est nul : la tension aux bornes de la lampe est nulle. ¶ Additivité : $4{,}5 = 0 + U_K$.`),
    N(2, T`Sur un oscilloscope réglé sur 0,5 ms/div, on compte 8 divisions pour deux périodes. Calculer la fréquence en hertz.`, 500, T`Une période occupe 4 divisions : $T = 4 \times 0{,}5 = 2$ ms $= 0{,}002$ s. ¶ $f = \dfrac{1}{0{,}002} = 500$ Hz.`, { unite: 'Hz', calc: () => 1 / (4 * 0.5e-3), tol: 1e-6 }),
    N(2, 'Une tension sinusoïdale a une valeur maximale de 17 V. Calculer sa valeur efficace, au dixième de volt.', 12, T`$U = \dfrac{17}{\sqrt2} \approx 12{,}0$ V.`, { unite: 'V', tol: 0.05, calc: () => 17 / Math.SQRT2 }),
    L(2, T`Dans le circuit série $PABN$, on donne $U_{PN} = 9$ V, $U_{PA} = 2{,}5$ V et $U_{BN} = 4$ V.

1. Calculer $U_{AB}$.
2. On prend $N$ comme masse ($V_N = 0$). Calculer $V_P$, $V_A$ et $V_B$.
3. Vérifier $U_{AB}$ à partir des potentiels.`,
      T`$U_{PN} = U_{PA} + U_{AB} + U_{BN}$, donc $U_{AB} = 9 - 2{,}5 - 4 =$ **2,5 V**. ¶ $V_P = U_{PN} =$ **9 V**, $V_B = U_{BN} =$ **4 V**, $V_A = V_P - U_{PA} = 9 - 2{,}5 =$ **6,5 V**. ¶ $V_A - V_B = 6{,}5 - 4 = 2{,}5$ V : c’est bien $U_{AB}$.`),
    L(3, T`On observe la tension en créneaux ci-contre, délivrée par un GBF.

1. Lire la période et calculer la fréquence.
2. Donner les valeurs extrêmes. Cette tension est-elle alternative ?
3. Peut-on calculer sa valeur efficace avec $\dfrac{U_m}{\sqrt2}$ ? Donner sa valeur efficace en remarquant que $u^2$ est constant.`,
      T`Le motif se répète toutes les 4 ms : $T = 0{,}004$ s et $f = \dfrac{1}{0{,}004} =$ **250 Hz**. ¶ $u$ vaut **+3 V** ou **−3 V**, avec des durées égales : la moyenne est nulle, la tension est **alternative**. ¶ **Non** : cette formule est réservée aux tensions **sinusoïdales**. Ici la valeur absolue vaut toujours 3 V : la lampe brille comme sous 3 V continus, donc $U =$ **3 V**.`,
      { fig: { titre: 'Tension en créneaux ($t$ en ms, $u$ en V).', vue: [0, 12.5, -4, 4.6], l: 440, h: 240, axes: { x: 't', y: 'u', px: 2, py: 1 }, objets: [['poly', [[0, 3], [2, 3], [2, -3], [4, -3], [4, 3], [6, 3], [6, -3], [8, -3], [8, 3], [10, 3], [10, -3], [12, -3]], { c: 'b', ouvert: true, e: 2.4 }]] } }),
    L(3, T`**Problème : les guirlandes d’une fête.** On veut faire une guirlande avec des lampes marquées 12 V et l’alimenter avec le secteur (230 V efficaces).

1. Combien de lampes, au minimum, faut-il monter en série pour qu’aucune ne dépasse 12 V ?
2. Quelle est alors la tension aux bornes de chaque lampe ?
3. Une lampe grille. Que se passe-t-il ? Quelle est alors la tension aux bornes de la lampe grillée ? Quel danger y a-t-il à la dévisser sans débrancher la guirlande ?`,
      T`$\dfrac{230}{12} \approx 19{,}2$ : il faut au moins **20 lampes**. ¶ $\dfrac{230}{20} =$ **11,5 V** par lampe. ¶ Le circuit est ouvert : **toutes les lampes s’éteignent**. L’intensité est nulle, les autres lampes ont une tension nulle : la lampe grillée supporte toute la tension, **230 V**. La toucher peut être **mortel** : il faut débrancher la guirlande avant toute réparation.`),
  ],
  questions: [
    V('Peut-on avoir une tension sans courant ?', 'Oui : entre les bornes d’une pile non branchée, ou d’un interrupteur ouvert.'),
    V('Peut-on avoir un courant sans tension ?', 'Oui, presque : aux bornes d’un fil de connexion ou d’un interrupteur fermé, la tension est pratiquement nulle.'),
    V('Pourquoi un oiseau posé sur un seul fil à haute tension ne s’électrocute-t-il pas ?', 'Ses deux pattes sont sur le même fil, presque au même potentiel : la tension entre elles est presque nulle. Il serait en danger s’il touchait en même temps un autre fil ou le pylône.'),
    V('Pourquoi le secteur alimente-t-il toutes les prises sous 230 V ?', 'Les prises sont montées en dérivation : elles sont soumises à la même tension.'),
  ],
  quiz: [
    Q('La tension se mesure avec :', T`un ampèremètre en série ¶ un voltmètre en série ¶ un voltmètre en dérivation ¶ un ohmmètre`, 2, 'Le voltmètre se branche entre deux points.'),
    Q(T`Si $U_{AB} = 6$ V, alors $U_{BA}$ vaut :`, T`6 V ¶ −6 V ¶ 0 V ¶ on ne peut pas savoir`, 1, T`$U_{BA} = -U_{AB}$.`),
    Q('La fréquence du secteur au Sénégal est :', T`50 Hz ¶ 60 Hz ¶ 230 Hz ¶ 0,02 Hz`, 0, T`La période est de 0,02 s.`),
    Q('Un voltmètre en mode alternatif branché sur une prise indique 230 V. C’est :', T`la tension maximale ¶ la tension moyenne ¶ la tension efficace ¶ la tension minimale`, 2, 'La valeur maximale est d’environ 325 V.'),
    Q('Trois lampes sont en dérivation aux bornes d’une pile de 6 V. La tension aux bornes de chaque lampe est :', T`2 V ¶ 6 V ¶ 18 V ¶ 3 V`, 1, 'Les dipôles en dérivation ont la même tension.'),
  ],
  controles: [
    ['tension maximale du secteur', () => [230 * Math.SQRT2, 325, 0.5]],
    ['tension efficace de l’exemple', () => [15 / Math.SQRT2, 10.6, 0.01]],
  ],
});
