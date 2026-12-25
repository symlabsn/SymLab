// Physique Seconde S, P5 : dipôles passifs. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P5', {
  source: physique('chapitre sur les dipôles passifs'),
  objectifs: T`
Tracer et exploiter la caractéristique intensité-tension d’un dipôle.
Énoncer et appliquer la loi d’Ohm.
Calculer la résistance d’un fil et lire le code des couleurs.
Déterminer la résistance équivalente d’une association en série ou en dérivation.
Décrire le comportement d’une diode et d’une diode Zener.`,
  prerequis: T`
Intensité et tension, lois des circuits (chapitres P3 et P4).
Fonction linéaire et coefficient directeur.
Calcul avec les fractions.`,
  cours: T`
## 1. Dipôle passif et caractéristique
Un **dipôle passif** ne produit pas de tension par lui-même : seul, la tension entre ses bornes est nulle. Exemples : conducteur ohmique, lampe, diode, varistance.

**Définition.** La **caractéristique** d’un dipôle est la courbe qui donne la tension $U$ en fonction de l’intensité $I$, ou l’inverse. Pour un dipôle passif, elle **passe par l’origine**.

**Montage.** On fait varier la tension avec un générateur réglable, un **rhéostat**, ou un **potentiomètre** (rhéostat branché en diviseur de tension : la tension part de zéro). On relève $I$ avec un ampèremètre en série et $U$ avec un voltmètre en dérivation.

[[montage]]

Un dipôle est **symétrique** si sa caractéristique est symétrique par rapport à l’origine : on peut alors échanger ses bornes sans rien changer. Une résistance et une lampe sont symétriques ; une diode ne l’est pas. Il est **linéaire** si sa caractéristique est une droite.

## 2. Conducteur ohmique et loi d’Ohm
Un **conducteur ohmique** a pour caractéristique une **droite passant par l’origine** : la tension est proportionnelle à l’intensité.

**Loi d’Ohm** (convention récepteur) :

$$U = R\,I$$

$R$ est la **résistance**, en **ohms** (Ω), $U$ en volts et $I$ en ampères. Multiples : $1$ kΩ $= 10^3$ Ω ; $1$ MΩ $= 10^6$ Ω.

On écrit aussi $I = G\,U$, où $G = \dfrac1R$ est la **conductance**, en **siemens** (S).

[[ohm]]

Plus la résistance est grande, plus l’intensité est faible pour une même tension. Sur le graphique de $U$ en fonction de $I$, la droite est d’autant plus raide que $R$ est grande.

## 3. Résistance d’un fil et code des couleurs
À température constante, la résistance d’un fil homogène de longueur $\ell$ et de section $S$ est

$$R = \rho\,\frac{\ell}{S}$$

où $\rho$ (rhô) est la **résistivité** du matériau, en Ω·m ; $\ell$ en m et $S$ en m².

| Matériau | Résistivité à 20 °C (Ω·m) |
|---|---|
| cuivre | $1{,}7 \times 10^{-8}$ |
| aluminium | $2{,}8 \times 10^{-8}$ |
| constantan | $4{,}9 \times 10^{-7}$ |

Un fil long et fin résiste plus qu’un fil court et gros. C’est pourquoi les câbles d’un compteur solaire éloigné de la maison doivent être gros.

**Code des couleurs.** Sur une résistance, les deux premiers anneaux donnent deux chiffres, le troisième la puissance de 10, le quatrième la tolérance (or : 5 %, argent : 10 %).

| noir | marron | rouge | orange | jaune | vert | bleu | violet | gris | blanc |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

**Exemple.** Jaune, violet, rouge, or : $47 \times 10^2 = 4700$ Ω, à 5 % près.

## 4. Associations de conducteurs ohmiques
La **résistance équivalente** $R_e$ est celle du conducteur unique qui laisserait passer la même intensité sous la même tension.

[[associations]]

**En série** : même intensité, les tensions s’ajoutent : $U = R_1 I + R_2 I$, donc

$$R_e = R_1 + R_2$$

**En dérivation** : même tension, les intensités s’ajoutent : $I = \dfrac{U}{R_1} + \dfrac{U}{R_2}$, donc

$$\frac{1}{R_e} = \frac{1}{R_1} + \frac{1}{R_2} \qquad\text{ou}\qquad R_e = \frac{R_1 R_2}{R_1 + R_2}$$

- En série, $R_e$ est plus **grande** que chacune des résistances.
- En dérivation, $R_e$ est plus **petite** que chacune des résistances.
- $n$ résistances égales à $R$ : $R_e = nR$ en série, $R_e = \dfrac Rn$ en dérivation.

## 5. Dipôles passifs non linéaires
**Lampe à incandescence.** Sa caractéristique est courbe : le filament s’échauffe et sa résistance augmente. On ne peut pas lui appliquer la loi d’Ohm avec une résistance constante.

**Varistance (VDR).** Dipôle symétrique dont la résistance diminue fortement quand la tension augmente. Elle protège les appareils contre les surtensions.

**Diode à jonction.** Elle ne laisse passer le courant que dans un sens.
- En **sens direct** (flèche du symbole dans le sens du courant), elle conduit dès que la tension dépasse une **tension de seuil** $U_s$ : environ 0,6 V pour le silicium.
- En **sens inverse**, elle est **bloquée** : $I = 0$.

La diode sert à **redresser** une tension alternative et à protéger un montage contre une inversion des bornes. Les **DEL** sont des diodes qui émettent de la lumière ; leur seuil est de 1,6 V à 3 V.

**Diode Zener.** En sens direct, elle se comporte comme une diode ordinaire. En sens inverse, elle conduit dès que la tension atteint la **tension Zener** $U_Z$ et la tension reste alors presque **constante** : elle sert à **stabiliser** une tension.

[[diodes]]

## 6. Point de fonctionnement et protection
Il faut limiter l’intensité dans une diode ou une DEL avec une **résistance de protection** en série. Si le générateur délivre $E$ et si la diode a une tension $U_d$, la loi d’additivité donne $E = R I + U_d$, donc $R = \dfrac{E - U_d}{I}$.

## 7. Erreurs fréquentes
- Appliquer $U = RI$ avec la tension du générateur au lieu de la tension **aux bornes de la résistance**.
- Oublier d’inverser le résultat : $\dfrac{1}{R_e} = 0{,}05$ donne $R_e = 20$ Ω.
- Garder l’intensité en milliampères : avec $I$ en mA et $U$ en V, on obtient $R$ en **kΩ**.
- Oublier de convertir une section : $1$ mm² $= 10^{-6}$ m².`,
  figures: {
    montage: { titre: 'Montage potentiométrique pour tracer la caractéristique du dipôle D.', vue: [0, 12, 0, 6], l: 440, objets: [['dip', 'pile', 1, 5.2, 1, 1, ''], ['seg', 1, 5.2, 3.4, 5.2], ['seg', 1, 1, 3.4, 1], ['dip', 'R', 3.4, 5.2, 3.4, 1, ''], ['vec', 5.2, 3.6, 3.75, 3.6, '', { c: 'n', e: 1.8 }], ['seg', 5.2, 3.6, 5.2, 5.2], ['dip', 'A', 5.2, 5.2, 8.6, 5.2, ''], ['dip', 'R', 8.6, 5.2, 8.6, 1, ''], ['txt', 7.7, 3.1, 'D'], ['seg', 8.6, 5.2, 11, 5.2], ['dip', 'V', 11, 5.2, 11, 1, ''], ['seg', 3.4, 1, 11, 1]] },
    ohm: { titre: T`Caractéristiques de deux conducteurs ohmiques : $R_1 = 100$ Ω et $R_2 = 40$ Ω.`, vue: [0, 105, 0, 9], l: 420, h: 280, axes: { x: 'I (mA)', y: 'U (V)', px: 20, py: 2 }, courbes: [[(x) => 0.1 * x, { c: 'r', nom: 'R_1', en: 60, dx: -14 }], [(x) => 0.04 * x, { c: 'b', nom: 'R_2', en: 85, dy: -10 }]], objets: [['pt', 60, 6, '', 'n', { c: 'r' }], ['seg', 60, 0, 60, 6, { t: 1, c: 'g' }], ['seg', 0, 6, 60, 6, { t: 1, c: 'g' }]] },
    associations: { titre: 'Association en série, puis en dérivation.', vue: [0, 14, 0, 3.6], l: 480, objets: [['dip', 'R', 0.4, 1.8, 3.4, 1.8, 'R_1'], ['dip', 'R', 3.4, 1.8, 6.4, 1.8, 'R_2'], ['pt', 0.4, 1.8, 'A', 's'], ['pt', 6.4, 1.8, 'B', 's'], ['seg', 8, 1.8, 9, 1.8], ['seg', 12.6, 1.8, 13.6, 1.8], ['seg', 9, 0.8, 9, 2.8], ['seg', 12.6, 0.8, 12.6, 2.8], ['dip', 'R', 9, 2.8, 12.6, 2.8, 'R_1'], ['dip', 'R', 9, 0.8, 12.6, 0.8, 'R_2', { cote: -1 }], ['pt', 8, 1.8, 'A', 'n'], ['pt', 13.6, 1.8, 'B', 'n']] },
    diodes: { titre: 'Caractéristique idéalisée d’une diode Zener (seuil 0,6 V, tension Zener 5 V).', vue: [-6.4, 2.6, -4, 4], l: 420, h: 280, axes: { x: 'U (V)', y: 'I', px: 1 }, objets: [['poly', [[0.6, 3.8], [0.6, 0], [-5, 0], [-5, -3.8]], { c: 'r', ouvert: true, e: 2.8 }], ['txt', 0.75, 2.6, 'sens direct', { c: 'v', a: 'start', s: 13 }], ['txt', -4.8, -2.4, 'effet Zener', { c: 'v', a: 'start', s: 13 }], ['txt', -2.4, 0.5, 'diode bloquée', { c: 'g', s: 13 }]] },
  },
  essentiel: [
    ['f', 'Loi d’Ohm', T`$U = RI$ : $U$ en volts, $R$ en ohms, $I$ en ampères.`],
    ['f', 'Résistance d’un fil', T`$R = \rho\dfrac{\ell}{S}$.`],
    ['f', 'Série', T`$R_e = R_1 + R_2 + \dots$`],
    ['f', 'Dérivation', T`$\dfrac{1}{R_e} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$ ; pour deux résistances, $R_e = \dfrac{R_1R_2}{R_1 + R_2}$.`],
    ['p', 'Diode', T`Passante en sens direct au-dessus du seuil (0,6 V pour le silicium), bloquée en sens inverse.`],
    ['p', 'Diode Zener', T`En sens inverse, elle maintient une tension presque constante $U_Z$.`],
  ],
  exemples: [
    X('Exploiter une caractéristique', T`Un conducteur ohmique est traversé par 60 mA sous 6 V. Calculer sa résistance et l’intensité sous 4,5 V.`,
      T`$R = \dfrac UI = \dfrac{6}{0{,}060} = 100$ Ω. ¶ $I = \dfrac{4{,}5}{100} = 0{,}045$ A.`,
      T`$R = 100$ Ω et $I = 45$ mA.`),
    X('Simplifier une association mixte', T`$R_1 = 30$ Ω est en série avec un groupe de deux résistances $R_2 = 60$ Ω et $R_3 = 120$ Ω en dérivation. L’ensemble est soumis à 14 V. Calculer la résistance équivalente et les intensités.`,
      T`Groupe : $R_{23} = \dfrac{60 \times 120}{60 + 120} = \dfrac{7200}{180} = 40$ Ω. ¶ Ensemble : $R_e = 30 + 40 = 70$ Ω, donc $I = \dfrac{14}{70} = 0{,}2$ A. ¶ Tension du groupe : $U_{23} = 40 \times 0{,}2 = 8$ V. ¶ $I_2 = \dfrac{8}{60} \approx 0{,}133$ A et $I_3 = \dfrac{8}{120} \approx 0{,}067$ A.`,
      T`$R_e = 70$ Ω, $I = 0{,}2$ A, $I_2 \approx 133$ mA et $I_3 \approx 67$ mA. Leur somme vaut bien 200 mA.`),
    X('Protéger une DEL', T`Une DEL rouge a une tension de 1,8 V et doit être traversée par 15 mA. On l’alimente avec une pile de 4,5 V. Quelle résistance placer en série ?`,
      T`Tension aux bornes de la résistance : $4{,}5 - 1{,}8 = 2{,}7$ V. ¶ $R = \dfrac{2{,}7}{0{,}015} = 180$ Ω.`,
      T`Il faut une résistance de 180 Ω.`),
  ],
  exercices: [
    N(1, 'Une résistance de 220 Ω est soumise à 11 V. Calculer l’intensité en milliampères.', 50, T`$I = \dfrac{11}{220} = 0{,}05$ A, soit 50 mA.`, { unite: 'mA', calc: () => (11 / 220) * 1000, tol: 1e-6 }),
    C(1, 'Les anneaux marron, noir, orange et or indiquent :', T`100 Ω ¶ 1 kΩ ¶ 10 kΩ ¶ 103 Ω`, 2, T`$10 \times 10^3 = 10000$ Ω, à 5 % près.`),
    N(1, 'Trois résistances de 12 Ω sont montées en dérivation. Calculer la résistance équivalente en ohms.', 4, T`$R_e = \dfrac{12}{3} = 4$ Ω.`, { unite: 'Ω', calc: () => 1 / (3 / 12), tol: 1e-9 }),
    C(1, 'Une diode est montée en sens inverse dans un circuit série avec une lampe et une pile de 4,5 V. La lampe :', T`brille normalement ¶ brille faiblement ¶ est éteinte ¶ grille`, 2, 'La diode est bloquée : aucun courant ne circule.'),
    N(2, T`Calculer la résistance d’un fil de cuivre de 50 m de longueur et de section 1,5 mm² ($\rho = 1{,}7 \times 10^{-8}$ Ω·m), au centième d’ohm.`, 0.57, T`$S = 1{,}5 \times 10^{-6}$ m². ¶ $R = 1{,}7 \times 10^{-8} \times \dfrac{50}{1{,}5 \times 10^{-6}} \approx 0{,}57$ Ω.`, { unite: 'Ω', tol: 0.005, calc: () => (1.7e-8 * 50) / 1.5e-6 }),
    N(2, T`On dispose d’une résistance de 60 Ω. Quelle résistance faut-il placer en dérivation avec elle pour obtenir 20 Ω ?`, 30, T`$\dfrac1R = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{3 - 1}{60} = \dfrac{1}{30}$. ¶ $R = 30$ Ω.`, { unite: 'Ω', calc: () => 1 / (1 / 20 - 1 / 60), tol: 1e-9 }),
    L(2, T`On relève pour un dipôle :

| $I$ (mA) | 0 | 20 | 40 | 60 | 80 | 100 |
|---|---|---|---|---|---|---|
| $U$ (V) | 0 | 0,94 | 1,88 | 2,82 | 3,76 | 4,70 |

1. Ce dipôle est-il un conducteur ohmique ?
2. Calculer sa résistance.
3. Quelle est l’intensité pour $U = 3$ V ?`,
      T`Le quotient $\dfrac UI$ est constant : $\dfrac{0{,}94}{0{,}020} = 47$, $\dfrac{2{,}82}{0{,}060} = 47$, $\dfrac{4{,}70}{0{,}100} = 47$. La caractéristique est une droite qui passe par l’origine : **c’est un conducteur ohmique**. ¶ **$R = 47$ Ω**. ¶ $I = \dfrac{3}{47} \approx 0{,}064$ A, soit **64 mA**.`),
    L(2, T`Avec trois résistances de 10 Ω, quelles sont toutes les valeurs de résistance que l’on peut obtenir en les utilisant toutes les trois ?`,
      T`Trois en série : $10 + 10 + 10 =$ **30 Ω**. ¶ Trois en dérivation : $\dfrac{10}{3} \approx$ **3,3 Ω**. ¶ Deux en dérivation (5 Ω), en série avec la troisième : $5 + 10 =$ **15 Ω**. ¶ Deux en série (20 Ω), en dérivation avec la troisième : $\dfrac{20 \times 10}{20 + 10} \approx$ **6,7 Ω**.`),
    N(2, T`Une résistance $R_1 = 40$ Ω et une résistance $R_2 = 80$ Ω sont en série aux bornes d’un générateur de 9 V. Quelle est la tension aux bornes de $R_2$, en volts ?`, 6, T`$I = \dfrac{9}{40 + 80} = 0{,}075$ A. ¶ $U_2 = 80 \times 0{,}075 = 6$ V.`, { unite: 'V', calc: () => (9 * 80) / 120, tol: 1e-9 }),
    L(3, T`**Diviseur de tension.** Un générateur de tension $E$ alimente $R_1$ et $R_2$ en série. $U_2$ est la tension aux bornes de $R_2$.

1. Montrer que $U_2 = \dfrac{R_2}{R_1 + R_2}\,E$.
2. On dispose d’une batterie de 12 V et on veut obtenir 5 V. On choisit $R_2 = 1$ kΩ. Calculer $R_1$.
3. On branche aux bornes de $R_2$ un appareil de résistance 1 kΩ. Calculer la nouvelle valeur de $U_2$. Conclure.`,
      T`$I = \dfrac{E}{R_1 + R_2}$ et $U_2 = R_2 I$, d’où **la formule**. ¶ $\dfrac{1}{R_1 + 1} = \dfrac{5}{12}$ (en kΩ), donc $R_1 + 1 = 2{,}4$ et **$R_1 = 1{,}4$ kΩ**. ¶ $R_2$ et l’appareil en dérivation valent 0,5 kΩ : $U_2 = \dfrac{0{,}5}{1{,}4 + 0{,}5} \times 12 \approx$ **3,2 V**. La tension **chute** quand on branche un appareil : un diviseur de tension ne remplace pas une alimentation de 5 V.`),
    L(3, T`**Stabiliser une tension.** Une diode Zener ($U_Z = 6{,}2$ V) est montée en sens inverse en dérivation avec un appareil de résistance $R_u = 310$ Ω. Une résistance $R = 100$ Ω est placée entre le générateur de tension $E$ et cet ensemble.

1. $E = 12$ V. En supposant que la diode conduit, calculer l’intensité dans $R$, dans $R_u$ et dans la diode.
2. Même question avec $E = 10$ V. Que devient la tension aux bornes de l’appareil ?
3. À partir de quelle valeur de $E$ la diode cesse-t-elle de stabiliser la tension ?`,
      T`$I = \dfrac{12 - 6{,}2}{100} = 0{,}058$ A ; $I_u = \dfrac{6{,}2}{310} = 0{,}020$ A ; $I_Z = 58 - 20 =$ **38 mA**. ¶ $I = \dfrac{10 - 6{,}2}{100} = 0{,}038$ A ; $I_u$ reste 20 mA et $I_Z = 38 - 20 =$ **18 mA**. La tension reste **6,2 V** : la diode absorbe la variation. ¶ La diode ne conduit plus quand $I_Z = 0$ : $I = I_u = 20$ mA, donc $E = 6{,}2 + 100 \times 0{,}020 =$ **8,2 V**. En dessous, la tension n’est plus stabilisée.`),
  ],
  questions: [
    V('Pourquoi les fils électriques d’une maison sont-ils en cuivre ?', 'Le cuivre a une très faible résistivité : les fils chauffent peu et la perte de tension est petite.'),
    V('Pourquoi ajouter des appareils en dérivation augmente-t-il l’intensité débitée par le générateur ?', 'La résistance équivalente diminue à chaque branche ajoutée ; sous la même tension, l’intensité augmente.'),
    V('Pourquoi la caractéristique d’une lampe à incandescence n’est-elle pas une droite ?', 'Le filament s’échauffe quand l’intensité augmente et sa résistance augmente avec la température.'),
    V('Comment vérifier une diode avec une pile, une lampe et des fils ?', 'On la branche dans les deux sens en série avec la lampe : une diode en bon état laisse briller la lampe dans un seul sens.'),
  ],
  quiz: [
    Q('La loi d’Ohm s’écrit :', T`$U = \dfrac RI$ ¶ $U = RI$ ¶ $R = UI$ ¶ $I = RU$`, 1, 'Tension = résistance × intensité.'),
    Q('Deux résistances de 100 Ω en dérivation équivalent à :', T`200 Ω ¶ 100 Ω ¶ 50 Ω ¶ 10 Ω`, 2, 'La moitié de chacune.'),
    Q('Si on double la longueur d’un fil, sa résistance :', T`double ¶ est divisée par 2 ¶ ne change pas ¶ est multipliée par 4`, 0, T`$R$ est proportionnelle à $\ell$.`),
    Q('Un dipôle symétrique :', T`est toujours linéaire ¶ se comporte de la même façon dans les deux sens ¶ ne conduit que dans un sens ¶ a une résistance nulle`, 1, 'La lampe est symétrique sans être linéaire.'),
    Q('Une diode Zener sert surtout à :', T`amplifier un courant ¶ stabiliser une tension ¶ mesurer une résistance ¶ produire de la chaleur`, 1, 'On l’utilise en sens inverse.'),
  ],
  controles: [
    ['I2 de l’exemple 2', () => [8 / 60, 0.133, 0.0005]],
    ['Diviseur chargé', () => [(0.5 / 1.9) * 12, 3.2, 0.05]],
    ['Zener : E limite', () => [6.2 + 100 * (6.2 / 310), 8.2, 1e-9]],
  ],
});
