// Physique Première S, P9 : amplificateur opérationnel. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

// Triangle de l'amplificateur opérationnel : entrées à gauche, sortie à droite.
const AO = (x, y, haut = '−') => [
  ['poly', [[x, y + 1.3], [x, y - 1.3], [x + 2.4, y]], { f: 'j' }],
  ['txt', x + 0.35, y + 0.65, haut, { s: 17 }], ['txt', x + 0.35, y - 0.65, haut === '−' ? '+' : '−', { s: 17 }],
];

export default chapitre('pc-1ere-s:P9', {
  source: physique('chapitre sur l’amplificateur opérationnel'),
  objectifs: T`
Utiliser le modèle de l’amplificateur opérationnel idéal en régime linéaire et en régime saturé.
Établir la tension de sortie des montages suiveur, non inverseur et inverseur.
Établir la tension de sortie d’un sommateur et d’un amplificateur de différence.
Prévoir la saturation d’un montage.
Utiliser un comparateur dans un dispositif de commande.`,
  prerequis: T`
Amplificateur opérationnel (Seconde S, chapitre P7).
Loi des nœuds, loi des mailles, diviseur de tension.
Loi d’Ohm.`,
  cours: T`
## 1. Rappel du modèle idéal
L’**amplificateur opérationnel** (AO) est un circuit intégré alimenté en $\pm 15$ V. Il a deux entrées, l’**entrée inverseuse** $E^-$ et l’**entrée non inverseuse** $E^+$, et une sortie $S$. Toutes les tensions sont mesurées par rapport à la masse. On note $\varepsilon = V_{E^+} - V_{E^-}$ la tension différentielle.

**Règle 1.** Les courants d’entrée sont **nuls** : $i^+ = i^- = 0$, dans tous les cas.

**Règle 2 (régime linéaire).** Si la sortie est reliée à l’entrée $E^-$ (**réaction négative**) et si l’AO n’est pas saturé, alors $\varepsilon = 0$ : les deux entrées ont le **même potentiel**.

**Règle 3 (régime saturé).** Sinon, la sortie vaut $+U_{sat}$ si $\varepsilon > 0$ et $-U_{sat}$ si $\varepsilon < 0$. Pour un AO idéal, $U_{sat} = 15$ V ; pour un AO réel, environ 13 à 14 V.

[[transfert]]

> La sortie ne peut **jamais** dépasser $U_{sat}$ : on vérifie toujours, après un calcul, que $\lvert u_S \rvert \le U_{sat}$.

## 2. Trois montages de base
| Montage | Branchement | Tension de sortie |
|---|---|---|
| **Suiveur** | $S$ reliée à $E^-$ par un fil, signal sur $E^+$ | $u_S = u_E$ |
| **Non inverseur** | signal sur $E^+$, pont $R_1$, $R_2$ entre $S$ et la masse | $u_S = \left(1 + \dfrac{R_2}{R_1}\right)u_E$ |
| **Inverseur** | signal sur $E^-$ à travers $R_1$, $R_2$ entre $S$ et $E^-$ | $u_S = -\dfrac{R_2}{R_1}\,u_E$ |

**À quoi sert un suiveur ?** Il ne prélève aucun courant sur la source du signal, mais il peut en fournir à l’appareil branché en sortie. On l’intercale entre un capteur fragile et un appareil qui consomme du courant : c’est un **adaptateur**.

**Démonstration de l’inverseur.** $E^+$ est à la masse, donc $V_{E^-} = 0$. Le courant $i$ dans $R_1$ vaut $\dfrac{u_E}{R_1}$ ; comme $i^- = 0$, il traverse aussi $R_2$ : $u_S = -R_2 i = -\dfrac{R_2}{R_1}u_E$.

## 3. Le sommateur inverseur
Plusieurs signaux arrivent sur $E^-$, chacun à travers sa résistance. $E^+$ est à la masse.

[[sommateur]]

**Démonstration.**
- $V_{E^-} = 0$, donc $i_1 = \dfrac{u_1}{R_1}$ et $i_2 = \dfrac{u_2}{R_2}$.
- Loi des nœuds en $E^-$ (avec $i^- = 0$) : $i = i_1 + i_2$.
- La sortie : $u_S = -R\,i$.

$$u_S = -R\left(\frac{u_1}{R_1} + \frac{u_2}{R_2}\right)$$

Si toutes les résistances sont égales, $u_S = -(u_1 + u_2)$ : le montage **additionne** les tensions, puis change le signe. Pour retrouver la somme, on ajoute un inverseur avec deux résistances égales. Une table de mixage additionne ainsi les signaux de plusieurs microphones.

## 4. L’amplificateur de différence (soustracteur)
[[difference]]

**Démonstration.**
- Sur l’entrée $E^+$, $R_1$ et $R_2$ forment un diviseur de tension : $V_{E^+} = \dfrac{R_2}{R_1 + R_2}\,u_2$.
- Sur l’entrée $E^-$, le même courant $i$ traverse $R_1$ et $R_2$ : $\dfrac{u_1 - V_{E^-}}{R_1} = \dfrac{V_{E^-} - u_S}{R_2}$.
- En régime linéaire, $V_{E^-} = V_{E^+}$. On remplace et on simplifie :

$$u_S = \frac{R_2}{R_1}\,(u_2 - u_1)$$

Si $R_1 = R_2$, $u_S = u_2 - u_1$. Ce montage sert à amplifier le très petit écart entre deux capteurs : électrocardiogramme, comparaison de deux températures.

## 5. Le comparateur et la commande
Sans réaction négative, l’AO **compare** une tension variable à une tension de référence.

[[comparateur]]

**Exemple : lampadaire automatique.** Une photorésistance a une résistance qui diminue quand elle est éclairée. Dans un diviseur de tension, elle donne une tension $u$ qui dépend de la lumière. Un comparateur la compare à un seuil réglable : la nuit, la sortie bascule à $+U_{sat}$ et commande l’allumage de la lampe.

Le comparateur transforme un signal continu en **tout ou rien** : c’est le premier pas vers l’électronique numérique.

## 6. Méthode
1. Chercher une liaison entre $S$ et $E^-$. S’il n’y en a pas : comparateur, régime saturé.
2. Sinon, supposer le régime linéaire : $V_{E^-} = V_{E^+}$.
3. Déterminer $V_{E^+}$ (masse, signal ou diviseur de tension).
4. Écrire les courants dans les résistances avec la loi d’Ohm, puis la loi des nœuds en $E^-$ avec $i^- = 0$.
5. En déduire $u_S$ et **vérifier** que $\lvert u_S \rvert \le U_{sat}$.

**À éviter :** écrire une loi des nœuds à la **sortie** (l’AO y fournit un courant inconnu) ; oublier le signe « − » ; confondre $E^+$ et $E^-$ dans le schéma ; écrire $\varepsilon = 0$ pour un comparateur.`,
  figures: {
    transfert: { titre: T`Caractéristique de l’amplificateur idéal : $\varepsilon = 0$ en régime linéaire, $u_S = \pm U_{sat}$ en régime saturé.`, vue: [-5, 5, -18, 19], l: 380, h: 250, axes: { x: 'ε', y: 'u_S (V)', py: 5, grille: false }, objets: [['poly', [[-4.6, -15], [0, -15], [0, 15], [4.6, 15]], { c: 'r', ouvert: true, e: 3 }], ['txt', 2.7, 17, 'saturation haute', { c: 'r', s: 13 }], ['txt', -2.7, -17, 'saturation basse', { c: 'r', s: 13 }], ['txt', 0.3, 5, 'régime linéaire', { c: 'v', a: 'start', s: 13 }]] },
    sommateur: { titre: 'Montage sommateur inverseur à deux entrées.', vue: [0, 12.6, -0.8, 6.9], l: 440, objets: [...AO(6, 2.6), ['dip', 'R', 1.2, 3.25, 4.8, 3.25, 'R_2'], ['dip', 'R', 1.2, 4.6, 4.8, 4.6, 'R_1'], ['seg', 4.8, 3.25, 4.8, 5.8], ['seg', 4.8, 3.25, 6, 3.25], ['dip', 'R', 4.8, 5.8, 9.4, 5.8, 'R'], ['seg', 9.4, 5.8, 9.4, 2.6], ['seg', 8.4, 2.6, 11.4, 2.6], ['pt', 9.4, 2.6, ''], ['pt', 4.8, 4.6, ''], ['pt', 4.8, 3.25, 'E^−', 'se'], ['pt', 1.2, 4.6, 'u_1', 'o'], ['pt', 1.2, 3.25, 'u_2', 'o'], ['pt', 11.4, 2.6, 'S', 'e'], ['seg', 6, 1.95, 5.4, 1.95], ['seg', 5.4, 1.95, 5.4, 0], ['seg', 0.8, 0, 12.2, 0, { c: 'g' }], ['txt', 7.4, -0.4, 'masse', { c: 'g', s: 13 }], ['vec', 11.4, 0.15, 11.4, 2.4, 'u_S', { c: 'v', dx: 14, dy: 4 }], ['vec', 1.35, 5.05, 2.15, 5.05, 'i_1', { c: 'r', e: 1.6 }], ['vec', 1.35, 2.75, 2.15, 2.75, 'i_2', { c: 'r', e: 1.6, dy: 18 }], ['vec', 8.2, 6.1, 9, 6.1, 'i', { c: 'r', e: 1.6, dy: -9 }]] },
    difference: { titre: 'Montage amplificateur de différence.', vue: [0, 12.6, -1.2, 5.6], l: 440, objets: [...AO(5.8, 2.6), ['dip', 'R', 1.2, 3.25, 4.6, 3.25, 'R_1'], ['seg', 4.6, 3.25, 5.8, 3.25], ['seg', 4.6, 3.25, 4.6, 4.8], ['dip', 'R', 4.6, 4.8, 9.2, 4.8, 'R_2'], ['seg', 9.2, 4.8, 9.2, 2.6], ['seg', 8.2, 2.6, 11.2, 2.6], ['pt', 9.2, 2.6, ''], ['pt', 4.6, 3.25, 'E^−', 'no'], ['dip', 'R', 1.2, 1.95, 4.6, 1.95, 'R_1', { cote: -1 }], ['seg', 4.6, 1.95, 5.8, 1.95], ['dip', 'R', 4.6, 1.95, 4.6, -0.6, 'R_2'], ['pt', 4.6, 1.95, 'E^+', 'ne'], ['pt', 1.2, 3.25, 'u_1', 'o'], ['pt', 1.2, 1.95, 'u_2', 'o'], ['pt', 11.2, 2.6, 'S', 'e'], ['seg', 0.8, -0.6, 12, -0.6, { c: 'g' }], ['txt', 7.4, -0.95, 'masse', { c: 'g', s: 13 }], ['vec', 11.2, -0.45, 11.2, 2.4, 'u_S', { c: 'v', dx: 14, dy: 4 }]] },
    comparateur: { titre: 'Comparateur : la sortie bascule quand le signal d’entrée franchit le seuil de 2 V.', vue: [0, 13, -18, 19], l: 420, h: 240, axes: { x: 't (s)', y: 'u (V)', px: 2, py: 5 }, courbes: [[(t) => 5 * Math.sin((Math.PI * t) / 4), { c: 'b', nom: 'signal', en: 9.8, dy: -14 }], [() => 2, { c: 'o', t: 1, a: 11.9 }]], objets: [['poly', [[0, -15], [0.524, -15], [0.524, 15], [3.476, 15], [3.476, -15], [8.524, -15], [8.524, 15], [11.476, 15], [11.476, -15], [12, -15]], { c: 'r', ouvert: true, e: 2.4 }], ['txt', 2, 17, 'sortie', { c: 'r', s: 13 }], ['txt', 6, 3.6, 'seuil', { c: 'o', s: 13 }]] },
  },
  essentiel: [
    ['p', 'Modèle idéal', T`$i^+ = i^- = 0$ toujours ; $\varepsilon = 0$ en régime linéaire (avec réaction négative).`],
    ['f', 'Montages de base', T`Suiveur $u_S = u_E$ ; non inverseur $u_S = \left(1 + \dfrac{R_2}{R_1}\right)u_E$ ; inverseur $u_S = -\dfrac{R_2}{R_1}u_E$.`],
    ['f', 'Sommateur', T`$u_S = -R\left(\dfrac{u_1}{R_1} + \dfrac{u_2}{R_2}\right)$.`],
    ['f', 'Différence', T`$u_S = \dfrac{R_2}{R_1}(u_2 - u_1)$.`],
    ['p', 'Comparateur', T`Sans réaction négative : $u_S = +U_{sat}$ si $V_{E^+} > V_{E^-}$, sinon $-U_{sat}$.`],
    ['r', 'Vérification', T`Toujours contrôler que $\lvert u_S \rvert \le U_{sat}$.`],
  ],
  exemples: [
    X('Amplifier un microphone', T`Un microphone fournit une tension d’amplitude 20 mV. On veut 2,0 V en sortie, sans changer le signe. Quel montage choisir ? On prend $R_1 = 1{,}0$ kΩ : calculer $R_2$.`,
      T`Pas de changement de signe : amplificateur non inverseur. ¶ Amplification : $\dfrac{2{,}0}{0{,}020} = 100$. ¶ $1 + \dfrac{R_2}{R_1} = 100$ donc $R_2 = 99R_1 = 99$ kΩ.`,
      T`Montage non inverseur avec $R_2 = 99$ kΩ.`),
    X('Mélanger deux signaux', T`Dans un sommateur, $R = 20$ kΩ, $R_1 = 10$ kΩ et $R_2 = 40$ kΩ. Calculer $u_S$ pour $u_1 = 1{,}5$ V et $u_2 = -2{,}0$ V.`,
      T`$\dfrac{u_1}{R_1} = \dfrac{1{,}5}{10} = 0{,}15$ mA et $\dfrac{u_2}{R_2} = \dfrac{-2{,}0}{40} = -0{,}05$ mA. ¶ Somme : $0{,}15 - 0{,}05 = 0{,}10$ mA. ¶ $u_S = -20 \times 0{,}10 = -2{,}0$ V.`,
      T`$u_S = -2{,}0$ V : l’AO n’est pas saturé.`),
    X('Comparer deux températures', T`Deux capteurs fournissent $u_1 = 0{,}250$ V et $u_2 = 0{,}262$ V, soit 10 mV par degré. On les relie à un amplificateur de différence ($R_1 = 1{,}0$ kΩ, $R_2 = 100$ kΩ). Calculer $u_S$ et l’écart de température.`,
      T`$u_S = \dfrac{100}{1{,}0} \times (0{,}262 - 0{,}250) = 1{,}2$ V. ¶ L’écart entre les capteurs est 12 mV, soit $\dfrac{12}{10} = 1{,}2$ °C.`,
      T`$u_S = 1{,}2$ V pour un écart de 1,2 °C : un petit écart devient facile à mesurer.`),
  ],
  exercices: [
    C(1, 'Dans un amplificateur opérationnel idéal, les courants d’entrée sont :', 'très grands ¶ nuls ¶ égaux au courant de sortie ¶ alternatifs', 1, 'C’est la règle 1 : $i^+ = i^- = 0$.'),
    N(1, T`Un montage inverseur a $R_1 = 2$ kΩ et $R_2 = 10$ kΩ. Calculer $u_S$ en volts pour $u_E = 1{,}2$ V.`, -6, T`$u_S = -\dfrac{10}{2} \times 1{,}2 = -6$ V.`, { unite: 'V', calc: () => (-10 / 2) * 1.2, tol: 1e-9 }),
    N(1, T`Un montage non inverseur a $R_1 = 5$ kΩ et $R_2 = 20$ kΩ. Calculer son amplification.`, 5, T`$1 + \dfrac{20}{5} = 5$.`, { calc: () => 1 + 20 / 5 }),
    C(1, 'Un montage suiveur sert à :', 'doubler la tension ¶ inverser la tension ¶ ne pas prélever de courant sur la source du signal ¶ comparer deux tensions', 2, T`$u_S = u_E$, mais le courant d’entrée est nul.`),
    N(2, T`Un sommateur a trois entrées et quatre résistances égales. Calculer $u_S$ en volts pour $u_1 = 2$ V, $u_2 = -5$ V et $u_3 = 1$ V.`, 2, T`$u_S = -(u_1 + u_2 + u_3) = -(2 - 5 + 1) = 2$ V.`, { unite: 'V', calc: () => -(2 - 5 + 1) }),
    N(2, T`Un amplificateur de différence a $R_1 = 4{,}0$ kΩ et $R_2 = 12$ kΩ. Calculer $u_S$ en volts pour $u_1 = 3{,}5$ V et $u_2 = 1{,}5$ V.`, -6, T`$u_S = \dfrac{12}{4{,}0} \times (1{,}5 - 3{,}5) = -6$ V.`, { unite: 'V', calc: () => 3 * (1.5 - 3.5) }),
    C(2, T`Un comparateur reçoit 4 V sur $E^+$ et 6 V sur $E^-$ ($U_{sat} = 15$ V). La sortie vaut :`, '+15 V ¶ −15 V ¶ −2 V ¶ 0 V', 1, T`$\varepsilon = 4 - 6 = -2$ V : saturation basse.`),
    L(2, T`Un montage inverseur a $R_1 = 1{,}0$ kΩ, $R_2 = 22$ kΩ et $U_{sat} = 14$ V.

1. Calculer l’amplification.
2. Pour quelles valeurs de $u_E$ le régime est-il linéaire ?
3. Que vaut $u_S$ pour $u_E = 0{,}30$ V ? pour $u_E = 1{,}0$ V ?
4. Calculer l’intensité dans $R_2$ pour $u_E = 0{,}30$ V.`,
      T`$-\dfrac{22}{1{,}0} =$ **−22**. ¶ $\lvert 22u_E \rvert \le 14$, donc $\lvert u_E \rvert \le \dfrac{14}{22} \approx$ **0,64 V**. ¶ $u_S = -22 \times 0{,}30 =$ **−6,6 V** ; pour 1,0 V, le calcul donnerait −22 V : l’AO est saturé, $u_S =$ **−14 V**. ¶ $i = \dfrac{u_E}{R_1} = \dfrac{0{,}30}{1000} = 3{,}0 \times 10^{-4}$ A, soit **0,30 mA**, la même dans $R_1$ et $R_2$.`),
    N(2, T`Un capteur de résistance interne 10 kΩ délivre une f.é.m. de 2,0 V. On le branche directement sur un appareil de résistance 10 kΩ. Quelle tension, en volts, l’appareil reçoit-il ?`, 1, T`Diviseur de tension : $2{,}0 \times \dfrac{10}{10 + 10} = 1{,}0$ V. ¶ Avec un suiveur entre les deux, l’appareil recevrait 2,0 V.`, { unite: 'V', calc: () => (2 * 10) / 20 }),
    L(3, T`On dispose de deux tensions $u_1$ et $u_2$, d’amplificateurs opérationnels et de résistances de 10 kΩ, 20 kΩ et 30 kΩ.

1. Proposer un montage qui fournit $-(2u_1 + 3u_2)$. Donner les résistances utilisables, en prenant $R = 60$ kΩ obtenue en associant des résistances.
2. Comment obtenir ensuite $2u_1 + 3u_2$ ?
3. On a $u_1 = 1{,}5$ V. Pour quelles valeurs positives de $u_2$ la sortie finale n’est-elle pas saturée ($U_{sat} = 15$ V) ?`,
      T`Un **sommateur** avec $\dfrac{R}{R_1} = 2$ et $\dfrac{R}{R_2} = 3$ : $R_1 =$ **30 kΩ**, $R_2 =$ **20 kΩ**, et $R = 60$ kΩ avec deux résistances de 30 kΩ en série. ¶ On ajoute un **inverseur** avec deux résistances égales (10 kΩ et 10 kΩ), d’amplification −1. ¶ $2 \times 1{,}5 + 3u_2 \le 15$, donc $u_2 \le \dfrac{12}{3} =$ **4,0 V**.`),
    L(3, T`**Problème : le lampadaire solaire.** Un diviseur de tension alimenté sous 12 V comprend une photorésistance $R_p$ reliée au $+12$ V, puis un résistor $R = 10$ kΩ relié à la masse. On note $u$ la tension aux bornes de $R$. Elle est appliquée sur l’entrée $E^-$ d’un comparateur ; la tension de référence est 4,0 V sur $E^+$. La lampe s’allume si la sortie vaut $+U_{sat}$.

1. Exprimer $u$ en fonction de $R_p$.
2. Le jour, $R_p = 2{,}0$ kΩ ; la nuit, $R_p = 200$ kΩ. Calculer $u$ dans les deux cas et l’état de la lampe.
3. Pour quelle valeur de $R_p$ la lampe change-t-elle d’état ?
4. On veut que la lampe s’allume plus tard le soir. Faut-il augmenter ou diminuer la tension de référence ?`,
      T`$u = 12 \times \dfrac{R}{R + R_p}$. ¶ Jour : $u = 12 \times \dfrac{10}{12} =$ **10 V** $> 4{,}0$ V, donc $\varepsilon < 0$ : lampe **éteinte** ; nuit : $u = \dfrac{120}{210} \approx$ **0,57 V** $< 4{,}0$ V : lampe **allumée**. ¶ $\dfrac{120}{10 + R_p} = 4{,}0$ donc $R_p = 30 - 10 =$ **20 kΩ**. ¶ Plus tard, il fait plus sombre : $R_p$ est plus grande et $u$ plus petite. Il faut **diminuer** la tension de référence.`),
    N(3, T`Un montage non inverseur ($R_1 = 10$ kΩ, $R_2 = 30$ kΩ) est suivi d’un inverseur ($R_1' = 5$ kΩ, $R_2' = 10$ kΩ). Calculer la tension de sortie finale en volts pour $u_E = 0{,}5$ V.`, -4, T`Premier étage : $1 + \dfrac{30}{10} = 4$, donc $4 \times 0{,}5 = 2$ V. ¶ Deuxième étage : $-\dfrac{10}{5} \times 2 = -4$ V. ¶ L’amplification totale est le produit : $4 \times (-2) = -8$.`, { unite: 'V', calc: () => 4 * 0.5 * -2 }),
  ],
  questions: [
    V('Comment reconnaître qu’un AO peut fonctionner en régime linéaire ?', T`Il existe une liaison (fil ou résistance) entre la sortie et l’entrée inverseuse $E^-$.`),
    V('Pourquoi n’écrit-on pas la loi des nœuds à la sortie de l’AO ?', 'L’AO fournit un courant de sortie que l’on ne connaît pas à l’avance.'),
    V('D’où vient l’énergie supplémentaire du signal amplifié ?', T`De l’alimentation $\pm 15$ V : l’AO ne crée pas d’énergie.`),
    V('Que devient un signal sinusoïdal trop amplifié ?', T`Il est écrêté : ses sommets sont coupés à $+U_{sat}$ et $-U_{sat}$.`),
  ],
  quiz: [
    Q('La sortie d’un sommateur à résistances toutes égales vaut :', T`$u_1 + u_2$ ¶ $-(u_1 + u_2)$ ¶ $u_1 - u_2$ ¶ $u_1u_2$`, 1, 'Le montage additionne et change le signe.'),
    Q('En régime linéaire, la tension différentielle est :', T`égale à $U_{sat}$ ¶ nulle ¶ égale à $u_E$ ¶ égale à $u_S$`, 1, 'Les deux entrées ont le même potentiel.'),
    Q('Dans un inverseur, l’entrée E⁺ est :', 'reliée à la masse ¶ reliée à la sortie ¶ laissée en l’air ¶ reliée au signal', 0, T`Donc $V_{E^-} = 0$ en régime linéaire.`),
    Q(T`Un amplificateur de différence à résistances égales donne :`, T`$u_1 + u_2$ ¶ $u_2 - u_1$ ¶ $\dfrac{u_2}{u_1}$ ¶ $-(u_1 + u_2)$`, 1, T`$u_S = \dfrac{R_2}{R_1}(u_2 - u_1)$.`),
    Q('Un comparateur fonctionne :', 'en régime linéaire ¶ en régime saturé ¶ sans alimentation ¶ avec une réaction négative', 1, T`Sa sortie vaut $+U_{sat}$ ou $-U_{sat}$.`),
    Q(T`On calcule $u_S = 40$ V pour un AO alimenté en $\pm 15$ V. En réalité :`, T`$u_S = 40$ V ¶ l’AO est saturé et $u_S \approx 15$ V ¶ $u_S = 0$ ¶ $u_S = -40$ V`, 1, 'La sortie ne peut pas dépasser la tension d’alimentation.'),
  ],
  controles: [
    ['seuils du comparateur', () => [5 * Math.sin((Math.PI * 0.524) / 4), 2, 0.01]],
    ['photorésistance nuit', () => [120 / 210, 0.57, 0.005]],
  ],
});
