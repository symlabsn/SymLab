// Physique Seconde S, P7 : amplificateur opérationnel. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

// Triangle de l'amplificateur opérationnel : entrées à gauche, sortie à droite.
const AO = (x, y, haut = '−') => [
  ['poly', [[x, y + 1.3], [x, y - 1.3], [x + 2.4, y]], { f: 'j' }],
  ['txt', x + 0.35, y + 0.65, haut, { s: 17 }], ['txt', x + 0.35, y - 0.65, haut === '−' ? '+' : '−', { s: 17 }],
];
const masse = (x, y) => [['seg', x, y, x, y - 0.4], ['seg', x - 0.4, y - 0.4, x + 0.4, y - 0.4, { e: 2.6 }]];

export default chapitre('pc-2nde-s:P7', {
  source: physique('chapitre sur l’amplificateur opérationnel'),
  objectifs: T`
Reconnaître les bornes d’un amplificateur opérationnel et le rôle de l’alimentation symétrique.
Connaître les propriétés de l’amplificateur idéal.
Distinguer le régime linéaire du régime saturé.
Expliquer le fonctionnement d’un comparateur.
Établir les tensions de sortie des montages suiveur, non inverseur et inverseur.`,
  prerequis: T`
Loi d’Ohm, lois des nœuds et des tensions (chapitres P3 à P5).
Diviseur de tension (chapitre P5).
Lecture d’une caractéristique.`,
  cours: T`
## 1. Présentation
Un **amplificateur opérationnel** (AO, ou amplificateur linéaire intégré) est un **circuit intégré** : une puce de quelques millimètres qui contient une vingtaine de transistors et de résistances, dans un boîtier noir à 8 broches. On ne s’intéresse pas à ce qu’il contient, mais à la façon dont il se comporte.

[[boitier]]

Cinq broches sont utiles :
- l’**entrée inverseuse** $E^-$ ;
- l’**entrée non inverseuse** $E^+$ ;
- la **sortie** $S$ ;
- deux bornes d’**alimentation**, reliées à $+15$ V et à $-15$ V.

L’AO est un dipôle… à cinq bornes : c’est un composant **actif**, qui ne fonctionne que s’il est **alimenté**. L’alimentation fournit l’énergie ; on ne la dessine pas toujours sur les schémas. Toutes les tensions sont mesurées par rapport à la **masse**, le point commun des deux alimentations.

On branche toujours l’alimentation **avant** d’appliquer un signal d’entrée, et on coupe le signal **avant** l’alimentation.

## 2. Tension différentielle et caractéristique de transfert
On appelle **tension différentielle** la tension $u_d = V_{E^+} - V_{E^-}$. Si l’on trace la tension de sortie $u_S$ en fonction de $u_d$, on obtient trois parties :

[[transfert]]

- **Régime linéaire** : $u_S = A\,u_d$. Le coefficient $A$, appelé amplification en boucle ouverte, est énorme (environ $10^5$).
- **Saturation haute** : $u_S = +U_{sat}$ ; **saturation basse** : $u_S = -U_{sat}$. $U_{sat}$ est un peu plus petite que la tension d’alimentation, environ 13 à 14 V pour une alimentation de 15 V.

En régime linéaire, $\lvert u_d\rvert$ est inférieure à $\dfrac{14}{10^5} = 1{,}4 \times 10^{-4}$ V : c’est négligeable devant les autres tensions.

## 3. L’amplificateur opérationnel idéal
On remplace l’AO réel par un modèle simple :
1. Les **courants d’entrée sont nuls** : $i^+ = 0$ et $i^- = 0$.
2. En **régime linéaire**, la tension différentielle est **nulle** : $u_d = 0$, donc les deux entrées sont au **même potentiel**.

Le régime linéaire n’est possible que si la sortie est reliée à l’**entrée inverseuse** $E^-$ par un fil ou une résistance : c’est la **réaction négative**. Sans cette liaison, l’AO est toujours **saturé**.

## 4. Régime saturé : le comparateur
Sans liaison entre la sortie et l’entrée $E^-$, l’AO **compare** les potentiels de ses deux entrées :
- si $V_{E^+} > V_{E^-}$, alors $u_S = +U_{sat}$ ;
- si $V_{E^+} < V_{E^-}$, alors $u_S = -U_{sat}$.

**Application : allumer une lampe quand la nuit tombe.** Une **photorésistance** (sa résistance augmente dans l’obscurité) placée dans un diviseur de tension donne une tension qui dépend de la lumière. L’AO la compare à une tension de référence réglable. La sortie bascule quand la lumière devient trop faible et commande la lampe. Avec une **thermistance**, on obtient de la même façon une alarme de température.

## 5. Montage suiveur
La sortie est reliée directement à $E^-$ et la tension d’entrée $u_E$ est appliquée sur $E^+$. Comme $V_{E^+} = V_{E^-}$ :

$$u_S = u_E$$

Ce montage n’amplifie rien. Son intérêt est de **ne prendre aucun courant** au générateur d’entrée ($i^+ = 0$) : la tension d’un capteur ou d’un diviseur de tension n’est donc pas modifiée quand on branche un appareil à la sortie.

## 6. Montage amplificateur non inverseur
[[noninverseur]]

La tension d’entrée est appliquée sur $E^+$. Les résistances $R_1$ et $R_2$ sont traversées par le **même courant** ($i^- = 0$) : elles forment un diviseur de tension.

$$V_{E^-} = \frac{R_1}{R_1 + R_2}\,u_S \quad\text{et}\quad V_{E^-} = V_{E^+} = u_E$$

On en déduit :

$$u_S = \left(1 + \frac{R_2}{R_1}\right) u_E$$

Le nombre $G = \dfrac{u_S}{u_E} = 1 + \dfrac{R_2}{R_1}$ est l’**amplification** du montage. Elle est toujours supérieure ou égale à 1 et ne dépend que des résistances.

## 7. Montage amplificateur inverseur
[[inverseur]]

L’entrée $E^+$ est à la masse : $V_{E^+} = 0$, donc $V_{E^-} = 0$. Le point $E^-$ est une **masse virtuelle**.
- Aux bornes de $R_1$ : $u_E = R_1\,i$.
- Le courant ne peut pas entrer dans l’AO : le même courant $i$ traverse $R_2$, et $u_S = -R_2\,i$.

$$u_S = -\frac{R_2}{R_1}\,u_E$$

L’amplification $G = -\dfrac{R_2}{R_1}$ est **négative** : la tension de sortie est de signe contraire à celui de la tension d’entrée.

## 8. La limite de saturation
Les formules des montages linéaires ne sont valables que si $\lvert u_S\rvert \leqslant U_{sat}$. Si le calcul donne une tension plus grande, la sortie reste **bloquée** à $\pm U_{sat}$ : le signal est **écrêté**.

**Exemple.** $G = 10$, $U_{sat} = 14$ V. Si $u_E = 1$ V, $u_S = 10$ V. Si $u_E = 2$ V, le calcul donne 20 V, mais la sortie reste à 14 V.

**Méthode pour tout montage.** Chercher si la sortie est reliée à $E^-$. Si oui, écrire $V_{E^+} = V_{E^-}$ et $i^+ = i^- = 0$, appliquer les lois d’Ohm et des nœuds, puis **vérifier** que $\lvert u_S\rvert \leqslant U_{sat}$.`,
  figures: {
    boitier: { titre: 'Symbole de l’amplificateur opérationnel et tensions par rapport à la masse.', vue: [0, 11, -1, 5], l: 420, objets: [...AO(4, 2.6), ['seg', 2, 3.25, 4, 3.25], ['seg', 2, 1.95, 4, 1.95], ['seg', 6.4, 2.6, 8.8, 2.6], ['pt', 2, 3.25, 'E^−', 'o'], ['pt', 2, 1.95, 'E^+', 'o'], ['pt', 8.8, 2.6, 'S', 'e'], ['seg', 4.8, 3.45, 4.8, 4.4], ['txt', 4.8, 4.75, '+15 V', { c: 'r', s: 13 }], ['seg', 4.8, 1.75, 4.8, 0.7], ['txt', 4.8, 0.3, '−15 V', { c: 'b', s: 13 }], ['vec', 8.8, 0, 8.8, 2.4, 'u_S', { c: 'v', dx: 14, dy: 4 }], ['vec', 2, 0, 2, 1.8, 'V_{E+}', { c: 'v', dx: -22, dy: 4 }], ['seg', 0.6, -0.1, 10, -0.1, { c: 'g' }], ['txt', 5.6, -0.65, 'masse (0 V)', { c: 'g', s: 13 }]] },
    transfert: { titre: T`Caractéristique de transfert. L’échelle de $u_d$ est très agrandie.`, vue: [-5, 5, -18, 19], l: 400, h: 270, axes: { x: 'u_d', y: 'u_S (V)', py: 7, grille: false }, objets: [['poly', [[-4.7, -14], [-1.1, -14], [1.1, 14], [4.7, 14]], { c: 'r', ouvert: true, e: 2.6 }], ['txt', 3.1, 16.2, 'saturation haute', { c: 'r', s: 13 }], ['txt', -3.1, -16.4, 'saturation basse', { c: 'r', s: 13 }], ['txt', 1.2, 4.6, 'régime linéaire', { c: 'v', a: 'start', s: 13 }]] },
    noninverseur: { titre: 'Montage non inverseur.', vue: [0, 11, -1.4, 5], l: 420, objets: [...AO(4.2, 3.2, '+'), ['seg', 1.4, 3.85, 4.2, 3.85], ['pt', 1.4, 3.85, '', 'o'], ['vec', 1.4, -0.6, 1.4, 3.65, 'u_E', { c: 'v', dx: -14 }], ['seg', 6.6, 3.2, 9.6, 3.2], ['pt', 9.6, 3.2, 'S', 'e'], ['vec', 9.6, -0.6, 9.6, 3, 'u_S', { c: 'v', dx: 14 }], ['seg', 4.2, 2.55, 3.4, 2.55], ['seg', 3.4, 2.55, 3.4, 1.2], ['dip', 'R', 3.4, 1.2, 7.8, 1.2, 'R_2', { cote: -1 }], ['seg', 7.8, 1.2, 7.8, 3.2], ['dip', 'R', 3.4, 1.2, 3.4, -0.9, 'R_1'], ['pt', 3.4, 1.2, 'E^−', 'no'], ['pt', 7.8, 3.2, ''], ['seg', 0.8, -0.9, 10.2, -0.9, { c: 'g' }], ['txt', 6.2, -1.2, 'masse', { c: 'g', s: 13 }]] },
    inverseur: { titre: 'Montage inverseur.', vue: [0, 12, -0.6, 6], l: 440, objets: [...AO(5, 2.6), ['dip', 'R', 1, 3.25, 4.2, 3.25, 'R_1'], ['seg', 4.2, 3.25, 5, 3.25], ['pt', 1, 3.25, '', 'o'], ['pt', 4.2, 3.25, 'E^−', 'so'], ['seg', 4.2, 3.25, 4.2, 5], ['dip', 'R', 4.2, 5, 8.6, 5, 'R_2'], ['seg', 8.6, 5, 8.6, 2.6], ['pt', 8.6, 2.6, ''], ['seg', 7.4, 2.6, 10.4, 2.6], ['pt', 10.4, 2.6, 'S', 'e'], ['seg', 5, 1.95, 4.4, 1.95], ['seg', 4.4, 1.95, 4.4, 0], ['vec', 1, 0.2, 1, 3.05, 'u_E', { c: 'v', dx: -13 }], ['vec', 10.4, 0.2, 10.4, 2.4, 'u_S', { c: 'v', dx: 14 }], ['seg', 0.4, 0, 11.2, 0, { c: 'g' }], ['txt', 6.6, -0.35, 'masse', { c: 'g', s: 13 }], ['vec', 1.1, 3.7, 1.9, 3.7, 'i', { c: 'r', e: 1.6 }]] },
  },
  essentiel: [
    ['p', 'AO idéal', T`$i^+ = i^- = 0$. En régime linéaire, $V_{E^+} = V_{E^-}$.`],
    ['p', 'Comparateur', T`Sans réaction sur $E^-$ : $u_S = +U_{sat}$ si $V_{E^+} > V_{E^-}$, sinon $-U_{sat}$.`],
    ['f', 'Suiveur', T`$u_S = u_E$, sans prendre de courant à l’entrée.`],
    ['f', 'Non inverseur', T`$u_S = \left(1 + \dfrac{R_2}{R_1}\right)u_E$.`],
    ['f', 'Inverseur', T`$u_S = -\dfrac{R_2}{R_1}u_E$.`],
    ['r', 'Limite', T`Ces formules exigent $\lvert u_S\rvert \leqslant U_{sat}$.`],
  ],
  exemples: [
    X('Dimensionner un amplificateur', T`Un capteur délivre une tension comprise entre 0 et 0,2 V. On veut la transformer en une tension comprise entre 0 et 5 V, avec un montage non inverseur et $R_1 = 1$ kΩ. Calculer $R_2$.`,
      T`Amplification nécessaire : $G = \dfrac{5}{0{,}2} = 25$. ¶ $1 + \dfrac{R_2}{R_1} = 25$, donc $\dfrac{R_2}{R_1} = 24$.`,
      T`$R_2 = 24$ kΩ. La sortie ne dépasse pas 5 V : l’AO reste en régime linéaire.`),
    X('Étudier un montage inverseur', T`$R_1 = 2{,}2$ kΩ, $R_2 = 10$ kΩ, $U_{sat} = 14$ V. Calculer $u_S$ pour $u_E = 1{,}1$ V, puis pour $u_E = -4$ V.`,
      T`$G = -\dfrac{10}{2{,}2} \approx -4{,}55$. ¶ $u_E = 1{,}1$ V : $u_S = -\dfrac{10}{2{,}2} \times 1{,}1 = -5$ V. ¶ $u_E = -4$ V : le calcul donne $\dfrac{10}{2{,}2} \times 4 \approx 18{,}2$ V, plus que $U_{sat}$.`,
      T`$u_S = -5$ V dans le premier cas ; $u_S = +14$ V (saturation) dans le second.`),
    X('Étudier un comparateur', T`L’entrée $E^-$ est maintenue à 3 V. On applique sur $E^+$ une tension qui augmente régulièrement de 0 à 6 V. $U_{sat} = 13$ V. Décrire $u_S$.`,
      T`Tant que $V_{E^+} < 3$ V, la tension différentielle est négative : $u_S = -13$ V. ¶ Dès que $V_{E^+} > 3$ V, elle devient positive : $u_S = +13$ V.`,
      'La sortie bascule brusquement de −13 V à +13 V quand la tension d’entrée dépasse 3 V.'),
  ],
  exercices: [
    C(1, 'Pour un amplificateur opérationnel idéal, les courants d’entrée sont :', T`égaux au courant de sortie ¶ nuls ¶ infinis ¶ égaux à 15 mA`, 1, T`$i^+ = i^- = 0$.`),
    N(1, T`Montage non inverseur avec $R_1 = 2$ kΩ et $R_2 = 18$ kΩ. Calculer l’amplification.`, 10, T`$G = 1 + \dfrac{18}{2} = 10$.`, { calc: () => 1 + 18 / 2 }),
    N(1, T`Montage inverseur avec $R_1 = 5$ kΩ et $R_2 = 20$ kΩ. Calculer $u_S$, en volts, pour $u_E = 1{,}5$ V.`, -6, T`$u_S = -\dfrac{20}{5} \times 1{,}5 = -6$ V.`, { unite: 'V', calc: () => (-20 / 5) * 1.5 }),
    C(1, T`Un AO n’a aucune liaison entre la sortie et l’entrée $E^-$. $V_{E^+} = 2$ V et $V_{E^-} = 2{,}5$ V. La sortie est :`, T`à $+U_{sat}$ ¶ à $-U_{sat}$ ¶ à 0 V ¶ à −0,5 V`, 1, T`C’est un comparateur : $V_{E^+} < V_{E^-}$, donc $u_S = -U_{sat}$.`),
    N(2, T`On veut un amplificateur inverseur d’amplification −8 avec $R_2 = 12$ kΩ. Calculer $R_1$ en kilo-ohms.`, 1.5, T`$\dfrac{R_2}{R_1} = 8$, donc $R_1 = \dfrac{12}{8} = 1{,}5$ kΩ.`, { unite: 'kΩ', calc: () => 12 / 8 }),
    N(2, T`Un montage non inverseur a une amplification de 6 et $U_{sat} = 13{,}5$ V. Quelle est la plus grande tension d’entrée, en volts, pour laquelle la sortie n’est pas saturée ?`, 2.25, T`$6\,u_E \leqslant 13{,}5$, donc $u_E \leqslant \dfrac{13{,}5}{6} = 2{,}25$ V.`, { unite: 'V', calc: () => 13.5 / 6 }),
    L(2, T`Un diviseur de tension formé de deux résistances de 100 kΩ est alimenté sous 10 V.

1. Quelle est la tension de sortie du diviseur à vide ?
2. On branche directement un appareil de résistance 100 kΩ. Que devient cette tension ?
3. On place un montage suiveur entre le diviseur et l’appareil. Que devient-elle ? Expliquer.`,
      T`Les deux résistances sont égales : **5 V**. ¶ 100 kΩ et 100 kΩ en dérivation valent 50 kΩ : $10 \times \dfrac{50}{150} \approx$ **3,3 V**. ¶ Le suiveur ne prend **aucun courant** au diviseur ($i^+ = 0$) : l’entrée reste à 5 V et la sortie aussi. L’appareil reçoit **5 V** ; le courant est fourni par l’alimentation de l’AO.`),
    L(2, T`On applique à l’entrée d’un montage inverseur ($R_1 = 1$ kΩ, $R_2 = 4$ kΩ, $U_{sat} = 14$ V) une tension sinusoïdale de valeur maximale 2 V.

1. Quelle est la valeur maximale de $u_S$ ?
2. Comparer les deux oscillogrammes.
3. Que voit-on si la valeur maximale de $u_E$ passe à 5 V ?`,
      T`$\lvert G\rvert = 4$ : valeur maximale $4 \times 2 =$ **8 V**. ¶ Même période ; $u_S$ est 4 fois plus grande et **de signe contraire** : quand $u_E$ est maximale, $u_S$ est minimale. ¶ Le calcul donne 20 V, supérieur à 14 V : la courbe est **écrêtée**, ses sommets sont coupés à +14 V et −14 V.`,
      { fig: { titre: T`$u_E$ en bleu, $u_S$ en rouge (V), pour la question 1.`, vue: [0, 10, -9, 10], l: 420, h: 260, axes: { x: 't', y: 'u', py: 2 }, courbes: [[(x) => 2 * Math.sin((2 * Math.PI * x) / 5), { c: 'b' }], [(x) => -8 * Math.sin((2 * Math.PI * x) / 5), { c: 'r' }]] } }),
    L(3, T`**Le sommateur inverseur.** Deux tensions $u_1$ et $u_2$ sont appliquées à l’entrée $E^-$ d’un AO, chacune à travers une résistance $R$. La sortie est reliée à $E^-$ par une résistance $R$ et $E^+$ est à la masse.

1. Pourquoi l’AO peut-il fonctionner en régime linéaire ?
2. Exprimer les intensités $i_1$ et $i_2$ dans les deux résistances d’entrée.
3. Établir l’expression de $u_S$ en fonction de $u_1$ et $u_2$.
4. Comment obtenir $+(u_1 + u_2)$ ?`,
      T`La sortie est reliée à l’entrée **inverseuse** : il y a une réaction négative. ¶ $V_{E^-} = V_{E^+} = 0$, donc $i_1 = \dfrac{u_1}{R}$ et $i_2 = \dfrac{u_2}{R}$. ¶ Loi des nœuds en $E^-$ : le courant dans la résistance de sortie est $i_1 + i_2$ et $u_S = -R(i_1 + i_2)$, donc **$u_S = -(u_1 + u_2)$**. ¶ On ajoute à la suite un montage inverseur avec deux résistances égales ($G = -1$).`),
    L(3, T`**Une alarme de température pour une couveuse.** Une thermistance $R_\theta$ est en série avec une résistance $R_0 = 10$ kΩ, sous 12 V. On applique la tension $u$ aux bornes de $R_0$ sur l’entrée $E^+$ d’un AO monté en comparateur. L’entrée $E^-$ est réglée à 6 V. Une DEL s’allume quand $u_S = +U_{sat}$.

| $\theta$ (°C) | 35 | 36 | 37 | 38 | 39 |
|---|---|---|---|---|---|
| $R_\theta$ (kΩ) | 11,0 | 10,6 | 10,2 | 9,8 | 9,4 |

1. Exprimer $u$ en fonction de $R_\theta$.
2. Pour quelle valeur de $R_\theta$ la sortie bascule-t-elle ? À quelle température, environ ?
3. La DEL s’allume-t-elle quand il fait trop chaud ou trop froid ?
4. On veut que l’alarme se déclenche à 39 °C. Quelle tension appliquer sur $E^-$ ?`,
      T`Diviseur de tension : $u = \dfrac{12\,R_0}{R_0 + R_\theta} = \dfrac{120}{10 + R_\theta}$ ($R_\theta$ en kΩ). ¶ $u = 6$ V pour $10 + R_\theta = 20$, donc **$R_\theta = 10$ kΩ**, entre 37 °C et 38 °C : environ **37,5 °C**. ¶ Quand la température augmente, $R_\theta$ diminue et $u$ augmente : $u > 6$ V et la DEL s’allume. Elle signale qu’il fait **trop chaud**. ¶ $u = \dfrac{120}{10 + 9{,}4} = \dfrac{120}{19{,}4} \approx$ **6,19 V**.`),
  ],
  questions: [
    V('D’où vient l’énergie fournie par la sortie d’un AO ?', 'De son alimentation. L’AO ne crée pas d’énergie : la tension d’entrée ne fait que commander la sortie.'),
    V('Pourquoi une réaction sur l’entrée inverseuse stabilise-t-elle la sortie ?', T`Si la sortie augmente, $V_{E^-}$ augmente aussi, ce qui fait diminuer la tension différentielle et ramène la sortie à sa valeur.`),
    V('À quoi sert un montage qui n’amplifie pas, comme le suiveur ?', 'À transmettre une tension sans perturber la source, car il ne lui prend aucun courant.'),
    V('Pourquoi l’amplification d’un montage est-elle fixée par deux résistances et non par l’AO ?', T`Avec la réaction, l’AO impose seulement $V_{E^+} = V_{E^-}$. Le rapport entre $u_S$ et $u_E$ ne dépend alors que du diviseur formé par les résistances.`),
  ],
  quiz: [
    Q('En régime linéaire, un AO idéal vérifie :', T`$u_S = 0$ ¶ $V_{E^+} = V_{E^-}$ ¶ $i_S = 0$ ¶ $u_S = U_{sat}$`, 1, 'La tension différentielle est nulle.'),
    Q('Dans un montage suiveur :', T`$u_S = -u_E$ ¶ $u_S = 2u_E$ ¶ $u_S = u_E$ ¶ $u_S = 0$`, 2, 'La sortie recopie l’entrée.'),
    Q('Une amplification négative signifie que :', T`le signal est diminué ¶ la sortie a le signe contraire de l’entrée ¶ l’AO est en panne ¶ l’AO est saturé`, 1, 'C’est le montage inverseur.'),
    Q('Un AO alimenté sous ±15 V peut délivrer au maximum environ :', T`14 V ¶ 30 V ¶ 100 V ¶ 1 V`, 0, 'La tension de saturation est un peu inférieure à la tension d’alimentation.'),
    Q('Un comparateur est utilisé dans :', T`une rallonge électrique ¶ un éclairage automatique ¶ un fusible ¶ une pile`, 1, 'Il compare la tension d’un capteur à une référence.'),
  ],
});
