// Physique Première S, P10 : signaux et ondes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const pi = Math.PI;

export default chapitre('pc-1ere-s:P10', {
  source: physique('chapitre sur la propagation des signaux, les ondes et les interférences mécaniques'),
  objectifs: T`
Distinguer signal et onde, onde transversale et onde longitudinale.
Calculer une célérité, un retard, une longueur d’onde.
Écrire et utiliser l’équation d’une onde progressive sinusoïdale.
Reconnaître des points en phase ou en opposition de phase.
Expliquer les interférences, les ondes stationnaires et la diffraction.`,
  prerequis: T`
Vitesse, période et fréquence.
Fonctions sinus et cosinus (maths, Première S).
Son : production et propagation.`,
  cours: T`
## 1. Signal et onde
On secoue une fois l’extrémité d’une corde tendue : une bosse parcourt la corde. Chaque morceau de corde se soulève puis reprend sa place ; ce qui avance, c’est la **déformation**.

**Définitions.**
- Un **signal** est une déformation de courte durée qui se propage dans un milieu élastique, **sans transport de matière** mais avec transport d’**énergie**.
- Une **onde** est la propagation d’une suite régulière de déformations.
- L’onde est **transversale** si les points du milieu se déplacent perpendiculairement à la direction de propagation (corde, surface de l’eau) ; elle est **longitudinale** s’ils se déplacent dans la direction de propagation (ressort comprimé, son).

[[types]]

## 2. Célérité et retard
La **célérité** $c$ est la vitesse de propagation du signal : $c = \dfrac{d}{\Delta t}$.

Elle dépend du **milieu**, pas de la forme ni de l’amplitude du signal (si celle-ci est petite). Le long d’une corde de tension $F$ et de masse linéique $\mu$ (masse par mètre, en kg/m) :

$$c = \sqrt{\frac F\mu}$$

| Onde | Milieu | Célérité |
|---|---|---|
| son | air à 20 °C | 340 m/s |
| son | eau de mer | 1 500 m/s |
| son | acier | environ 5 900 m/s |
| lumière | vide | $3{,}0 \times 10^{8}$ m/s |

**Retard.** Un point $M$ situé à la distance $x$ de la source $S$ reproduit le mouvement de la source avec le retard $\tau = \dfrac xc$ : $y_M(t) = y_S(t - \tau)$.

## 3. Onde progressive sinusoïdale
La source vibre de façon sinusoïdale : $y_S(t) = a\sin\left(\dfrac{2\pi}{T}t\right)$, avec $a$ l’**amplitude**, $T$ la **période** (s) et $f = \dfrac 1T$ la **fréquence** (Hz). Chaque point du milieu vibre à la même fréquence, avec un retard.

**Double périodicité.**
- **Dans le temps** : en un point donné, le mouvement se répète au bout de la période $T$.
- **Dans l’espace** : à un instant donné, la forme de la corde se répète tous les $\lambda$.

**Définition.** La **longueur d’onde** $\lambda$ est la distance parcourue par l’onde pendant une période :

$$\lambda = c\,T = \frac cf$$

[[double]]

**Équation de l’onde.** Avec $y_M(t) = y_S\left(t - \dfrac xc\right)$ :

$$y_M(t) = a\sin\left[2\pi\left(\frac tT - \frac x\lambda\right)\right]$$

**Points en phase, en opposition.** Deux points distants de $d$ :
- vibrent **en phase** si $d = k\lambda$ ($k$ entier) ;
- vibrent **en opposition de phase** si $d = (2k + 1)\dfrac\lambda2$.

## 4. Superposition et interférences
Quand deux signaux se croisent, ils se superposent puis continuent leur route sans être modifiés. Pendant le croisement, les élongations s’**ajoutent** : $y = y_1 + y_2$.

**Interférences.** Deux sources **cohérentes** (même fréquence, décalage constant) émettent des ondes de même nature. À la surface de l’eau, on voit des lignes où l’eau s’agite fortement, séparées par des lignes où elle reste calme.

Soit $M$ un point situé à $d_1$ de $O_1$ et $d_2$ de $O_2$ ; $\delta = d_2 - d_1$ est la **différence de marche**. Si les sources vibrent en phase :

| Condition | Résultat | Amplitude |
|---|---|---|
| $\delta = k\lambda$ | vibrations en phase, interférence **constructive** | $2a$ (maximale) |
| $\delta = (2k + 1)\dfrac\lambda2$ | vibrations en opposition, interférence **destructive** | 0 (minimale) |

[[interferences]]

Ces lignes sont des arcs d’**hyperboles** ; la médiatrice de $[O_1O_2]$ est une ligne d’amplitude maximale ($\delta = 0$). Sur le segment $[O_1O_2]$, deux maximums voisins sont distants de $\dfrac\lambda2$.

## 5. Ondes stationnaires : l’expérience de Melde
Un vibreur excite une corde tendue dont l’autre extrémité est fixe. L’onde **incidente** se superpose à l’onde **réfléchie**. Pour certains réglages, la corde vibre en **fuseaux** immobiles : c’est une **onde stationnaire**.

[[melde]]

- Les **nœuds** ne bougent pas ; les **ventres** ont une amplitude maximale.
- La longueur d’un fuseau est $\dfrac\lambda2$.

La corde de longueur $L$ contient un nombre entier $n$ de fuseaux :

$$L = n\,\frac\lambda2 \qquad \text{et} \qquad f = \frac{n}{2L}\sqrt{\frac F\mu}$$

Avec $n = 1$, on obtient le son **fondamental** ; avec $n = 2, 3, \ldots$ les **harmoniques**. Sur une kora, une corde plus courte, plus tendue ou plus fine donne un son plus **aigu**.

## 6. Diffraction
Quand une onde rencontre une ouverture ou un obstacle dont la taille $a$ est voisine de la longueur d’onde ou plus petite, elle s’étale derrière lui : c’est la **diffraction**. Elle ne change ni la fréquence, ni la célérité, ni la longueur d’onde. C’est grâce à elle qu’on entend une personne cachée derrière une porte ouverte.

[[diffraction]]

## 7. Erreurs fréquentes
- Croire que l’onde transporte la matière : un bouchon sur l’eau monte et descend sur place.
- Confondre la vitesse des points de la corde et la célérité de l’onde.
- Confondre période $T$ (temps) et longueur d’onde $\lambda$ (distance) sur un graphique : lire l’axe horizontal.
- Penser que la fréquence change quand l’onde change de milieu : c’est $\lambda$ qui change.`,
  figures: {
    types: { titre: 'En haut, onde transversale sur une corde ; en bas, onde longitudinale dans un ressort.', vue: [-0.4, 12.4, -3.4, 2], l: 440, objets: [['par', (t) => [t, 0.9 * Math.exp(-((t - 5) ** 2) / 0.6)], 0, 12, { c: 'b', e: 2.6 }], ['vec', 5.9, 1.2, 7.8, 1.2, 'propagation', { c: 'r', dy: -9 }], ['vec', 5, -0.75, 5, 0.75, '', { c: 'o' }], ['vec', 5, 0.75, 5, -0.75, '', { c: 'o' }], ...Array.from({ length: 41 }, (_, i) => { const u = i * 0.3; const x = u - 0.55 * Math.sin((2 * pi * u) / 6); return ['seg', x, -2.6, x, -1.7, { c: 'b', e: 1.6 }]; }), ['vec', 1.6, -3, 4.4, -3, '', { c: 'o' }], ['vec', 4.4, -3, 1.6, -3, '', { c: 'o' }], ['vec', 7, -3, 9, -3, '', { c: 'r' }]] },
    double: { titre: T`À gauche, mouvement d’un point au cours du temps (période $T$) ; à droite, forme de la corde à un instant donné (longueur d’onde $\lambda$).`, vue: [-0.5, 13.5, -2, 2.4], l: 460, objets: [['vec', 0, 0, 6, 0, '', { c: 'n', e: 1.4 }], ['vec', 0, -1.6, 0, 2.1, '', { c: 'n', e: 1.4 }], ['txt', 5.9, -0.45, 't', { s: 14 }], ['txt', 0.35, 2.1, 'y', { s: 14 }], ['par', (t) => [t, 1.1 * Math.sin((2 * pi * t) / 2.6)], 0, 5.6, { c: 'b' }], ['vec', 0.65, 1.45, 3.25, 1.45, 'T', { c: 'r', e: 1.6 }], ['vec', 3.25, 1.45, 0.65, 1.45, '', { c: 'r', e: 1.6 }], ['vec', 7.3, 0, 13.3, 0, '', { c: 'n', e: 1.4 }], ['vec', 7.3, -1.6, 7.3, 2.1, '', { c: 'n', e: 1.4 }], ['txt', 13.2, -0.45, 'x', { s: 14 }], ['txt', 7.65, 2.1, 'y', { s: 14 }], ['par', (t) => [7.3 + t, 1.1 * Math.sin((2 * pi * t) / 2.6)], 0, 5.6, { c: 'v' }], ['vec', 7.95, 1.45, 10.55, 1.45, 'λ', { c: 'r', e: 1.6 }], ['vec', 10.55, 1.45, 7.95, 1.45, '', { c: 'r', e: 1.6 }]] },
    interferences: { titre: 'Deux sources en phase : lignes d’amplitude maximale (traits pleins) et minimale (pointillés).', vue: [-5, 5, -3.4, 3.4], l: 400, objets: [...[1, 2].flatMap((k) => { const A = 0.5 * k; const B = Math.sqrt(2.25 - A * A); return [1, -1].map((s) => ['par', (t) => [s * A * Math.cosh(t), B * Math.sinh(t)], -1.75, 1.75, { c: 'r' }]); }), ...[0.25, 0.75, 1.25].flatMap((A) => { const B = Math.sqrt(2.25 - A * A); return [1, -1].map((s) => ['par', (t) => [s * A * Math.cosh(t), B * Math.sinh(t)], -1.9, 1.9, { c: 'b', t: 1, e: 1.6 }]); }), ['seg', 0, -3.4, 0, 3.4, { c: 'r' }], ['pt', -1.5, 0, 'O_1', 's'], ['pt', 1.5, 0, 'O_2', 's']] },
    melde: { titre: 'Onde stationnaire à trois fuseaux : N, nœuds ; V, ventres.', vue: [-0.8, 10.4, -2, 1.8], l: 430, objets: [['par', (t) => [t, 0.9 * Math.sin((pi * t) / 3)], 0, 9, { c: 'b' }], ['par', (t) => [t, -0.9 * Math.sin((pi * t) / 3)], 0, 9, { c: 'b', t: 1 }], ['rect', -0.6, -0.4, 0.6, 0.8, { f: 'o', c: 'n' }], ['rect', 9, -0.6, 0.25, 1.2, { f: 'g', c: 'n' }], ...[0, 3, 6, 9].map((x) => ['txt', x === 0 ? 0.2 : x === 9 ? 8.8 : x, 0.42, 'N', { c: 'r', s: 13 }]), ...[1.5, 4.5, 7.5].map((x) => ['txt', x, 1.25, 'V', { c: 'v', s: 13 }]), ['vec', 3, -1.3, 6, -1.3, 'λ/2', { c: 'n', e: 1.4, dy: 18 }], ['vec', 6, -1.3, 3, -1.3, '', { c: 'n', e: 1.4 }]] },
    diffraction: { titre: 'Une onde rectiligne devient circulaire après une petite ouverture : la longueur d’onde ne change pas.', vue: [-4.6, 4.8, -3, 3], l: 380, objets: [...[-4, -3.2, -2.4, -1.6, -0.8].map((x) => ['seg', x, -2.6, x, 2.6, { c: 'b' }]), ['rect', -0.12, 0.3, 0.24, 2.6, { f: 'n', c: 'n' }], ['rect', -0.12, -2.9, 0.24, 2.6, { f: 'n', c: 'n' }], ...[0.8, 1.6, 2.4].map((r) => ['arc', 0, 0, r, -78, 78, '', { c: 'b', e: 2 }]), ['arc', 0, 0, 3.2, -56, 56, '', { c: 'b', e: 2 }], ['vec', -2.4, 0, -1.6, 0, 'λ', { c: 'r', e: 1.6 }], ['vec', 2.4, 0, 3.2, 0, 'λ', { c: 'r', e: 1.6 }]] },
  },
  essentiel: [
    ['d', 'Onde', 'Propagation d’une déformation, sans transport de matière mais avec transport d’énergie.'],
    ['f', 'Célérité et retard', T`$c = \dfrac d{\Delta t}$ ; $\tau = \dfrac xc$ ; corde : $c = \sqrt{\dfrac F\mu}$.`],
    ['f', 'Longueur d’onde', T`$\lambda = cT = \dfrac cf$.`],
    ['f', 'Équation', T`$y_M(t) = a\sin\left[2\pi\left(\dfrac tT - \dfrac x\lambda\right)\right]$.`],
    ['p', 'Interférences', T`Maximum si $\delta = k\lambda$ ; minimum si $\delta = (2k + 1)\dfrac\lambda2$ (sources en phase).`],
    ['p', 'Corde vibrante', T`$L = n\dfrac\lambda2$ et $f = \dfrac{n}{2L}\sqrt{\dfrac F\mu}$.`],
  ],
  exemples: [
    X('Onde le long d’une corde', T`Une corde de 4,0 m a une masse de 80 g ; elle est tendue par une force de 32 N. Une lame vibrante de fréquence 50 Hz agite son extrémité. Calculer la célérité et la longueur d’onde.`,
      T`$\mu = \dfrac{0{,}080}{4{,}0} = 0{,}020$ kg/m. ¶ $c = \sqrt{\dfrac{32}{0{,}020}} = \sqrt{1600} = 40$ m/s. ¶ $\lambda = \dfrac cf = \dfrac{40}{50} = 0{,}80$ m.`,
      T`$c = 40$ m/s et $\lambda = 0{,}80$ m.`),
    X('Équation du mouvement d’un point', T`La source de l’exemple précédent vibre selon $y_S(t) = 3\sin(100\pi t)$ ($y$ en mm). Écrire l’équation du point $M$ situé à 1,0 m. Est-il en phase avec la source ?`,
      T`Retard : $\tau = \dfrac{1{,}0}{40} = 0{,}025$ s. ¶ $y_M(t) = 3\sin[100\pi(t - 0{,}025)] = 3\sin(100\pi t - 2{,}5\pi)$. ¶ $2{,}5\pi = 2\pi + \dfrac\pi2$, donc $y_M(t) = 3\sin\left(100\pi t - \dfrac\pi2\right)$. ¶ $\dfrac{x}{\lambda} = \dfrac{1{,}0}{0{,}80} = 1{,}25$ : ce n’est ni un entier, ni un demi-entier.`,
      T`$M$ n’est ni en phase, ni en opposition : il a un quart de période de retard.`),
    X('Interférences à la surface de l’eau', T`Deux pointes vibrent en phase à 40 Hz ; la célérité est 0,32 m/s. Un point $M$ est à 7,2 cm de $O_1$ et à 9,2 cm de $O_2$. Quel est l’état de l’eau en $M$ ?`,
      T`$\lambda = \dfrac{0{,}32}{40} = 8{,}0 \times 10^{-3}$ m, soit 0,80 cm. ¶ $\delta = 9{,}2 - 7{,}2 = 2{,}0$ cm. ¶ $\dfrac\delta\lambda = \dfrac{2{,}0}{0{,}80} = 2{,}5$ : demi-entier.`,
      T`Les deux ondes arrivent en opposition de phase : l’eau est immobile en $M$.`),
    X('Accorder une corde', T`Une corde de kora de 60 cm a une masse linéique de 0,50 g/m. Quelle tension donne un son fondamental de 220 Hz ?`,
      T`$L = \dfrac\lambda2$ donc $\lambda = 1{,}20$ m et $c = \lambda f = 1{,}20 \times 220 = 264$ m/s. ¶ $F = \mu c^2 = 0{,}50 \times 10^{-3} \times 264^2 \approx 34{,}8$ N.`,
      T`$F \approx 35$ N.`),
  ],
  exercices: [
    N(1, 'Un signal parcourt une corde de 6 m en 0,15 s. Calculer sa célérité en m/s.', 40, T`$c = \dfrac{6}{0{,}15} = 40$ m/s.`, { unite: 'm/s', calc: () => 6 / 0.15, tol: 1e-9 }),
    N(1, 'Un éclair est vu 5 s avant que l’on entende le tonnerre. À quelle distance, en mètres, est tombée la foudre ? (célérité du son : 340 m/s)', 1700, T`La lumière arrive presque instantanément. ¶ $d = 340 \times 5 = 1700$ m.`, { unite: 'm', calc: () => 340 * 5 }),
    C(1, 'Le son dans l’air est une onde :', 'transversale ¶ longitudinale ¶ qui transporte de l’air ¶ qui se propage dans le vide', 1, 'Les couches d’air se compriment et se dilatent dans la direction de propagation.'),
    N(1, 'Calculer la longueur d’onde, en mètres, d’un son de fréquence 850 Hz dans l’air (c = 340 m/s).', 0.4, T`$\lambda = \dfrac{340}{850} = 0{,}4$ m.`, { unite: 'm', calc: () => 340 / 850, tol: 1e-9 }),
    C(1, T`Deux points d’une corde distants de $\dfrac{3\lambda}{2}$ vibrent :`, 'en phase ¶ en opposition de phase ¶ avec des fréquences différentes ¶ ils sont immobiles', 1, T`$\dfrac{3\lambda}{2}$ est un nombre impair de demi-longueurs d’onde.`),
    N(2, 'On multiplie par 4 la tension d’une corde. Par combien la célérité des ondes est-elle multipliée ?', 2, T`$c = \sqrt{\dfrac F\mu}$ : la célérité est multipliée par $\sqrt{4} = 2$.`, { calc: () => Math.sqrt(4) }),
    N(2, T`Une onde a pour équation $y = 2\sin[2\pi(50t - 4x)]$ ($x$ en m, $t$ en s, $y$ en mm). Calculer sa célérité en m/s.`, 12.5, T`$\dfrac 1T = 50$ Hz et $\dfrac1\lambda = 4$ m⁻¹, donc $\lambda = 0{,}25$ m. ¶ $c = \lambda f = 0{,}25 \times 50 = 12{,}5$ m/s.`, { unite: 'm/s', calc: () => 50 / 4 }),
    L(2, T`Une source $S$ vibre selon $y_S(t) = 4\sin(20\pi t)$ ($y$ en mm, $t$ en s). L’onde se propage sans amortissement le long d’une corde à 2,0 m/s.

1. Donner l’amplitude, la fréquence et la période.
2. Calculer la longueur d’onde.
3. Écrire l’équation du point $M$ situé à 30 cm de $S$. Comparer son mouvement à celui de $S$.
4. Donner les positions des points en phase avec $S$ sur les 60 premiers centimètres.`,
      T`$a =$ **4 mm** ; $\dfrac{2\pi}{T} = 20\pi$, donc $T =$ **0,10 s** et $f =$ **10 Hz**. ¶ $\lambda = 2{,}0 \times 0{,}10 =$ **0,20 m**. ¶ $y_M(t) = 4\sin\left[20\pi\left(t - \dfrac{0{,}30}{2{,}0}\right)\right] = 4\sin(20\pi t - 3\pi) = -4\sin(20\pi t)$ : $M$ vibre **en opposition de phase** avec $S$ ($0{,}30 = 1{,}5\lambda$). ¶ $x = k\lambda$ : **20 cm, 40 cm et 60 cm**.`),
    N(2, 'Dans l’expérience de Melde, une corde de 1,20 m vibre en 4 fuseaux à la fréquence de 50 Hz. Calculer la célérité des ondes sur la corde en m/s.', 30, T`Un fuseau mesure $\dfrac{1{,}20}{4} = 0{,}30$ m : c’est une demi-longueur d’onde, donc $\lambda = 0{,}60$ m. ¶ $c = 0{,}60 \times 50 = 30$ m/s.`, { unite: 'm/s', calc: () => 2 * (1.2 / 4) * 50, tol: 1e-9 }),
    L(2, T`Deux haut-parleurs $P_1$ et $P_2$, alimentés par le même générateur, émettent en phase un son de fréquence 1 700 Hz ($c = 340$ m/s).

1. Calculer la longueur d’onde.
2. Un micro est placé à 3,00 m de $P_1$ et 3,40 m de $P_2$. Capte-t-il un son fort ou faible ?
3. Même question à 3,00 m de $P_1$ et 3,30 m de $P_2$.
4. Que se passe-t-il au deuxième point si l’on débranche $P_2$ ?`,
      T`$\lambda = \dfrac{340}{1700} =$ **0,20 m**. ¶ $\delta = 0{,}40$ m $= 2\lambda$ : interférence constructive, son **fort**. ¶ $\delta = 0{,}30$ m $= 1{,}5\lambda$ : interférence destructive, son **faible**. ¶ Il n’y a plus d’interférence : le son devient **plus fort** qu’avec les deux haut-parleurs !`),
    N(3, T`Deux sources en phase, distantes de 5,0 cm, produisent à la surface de l’eau des ondes de longueur d’onde 1,2 cm. Combien y a-t-il de points d’amplitude maximale sur le segment $[O_1O_2]$ ?`, 9, T`Sur le segment, $\delta$ varie de $-5{,}0$ à $+5{,}0$ cm. ¶ $\delta = k\lambda$ avec $\lvert k \rvert \le \dfrac{5{,}0}{1{,}2} \approx 4{,}17$. ¶ $k = -4, \ldots, 4$ : il y a 9 points.`, { calc: () => 2 * Math.floor(5 / 1.2) + 1 }),
    L(3, T`Une corde de guitare de longueur $L = 65$ cm et de masse linéique $\mu = 3{,}2 \times 10^{-3}$ kg/m émet un son fondamental de fréquence 110 Hz.

1. Calculer la célérité des ondes et la tension de la corde.
2. Donner les fréquences des deux harmoniques suivants.
3. Le musicien appuie sur la corde pour réduire la longueur vibrante. Quelle longueur donne un son de 165 Hz ?`,
      T`$c = 2Lf = 2 \times 0{,}65 \times 110 =$ **143 m/s** ; $F = \mu c^2 = 3{,}2 \times 10^{-3} \times 143^2 \approx$ **65 N**. ¶ **220 Hz et 330 Hz**. ¶ $f = \dfrac{c}{2L}$ : $L' = \dfrac{143}{2 \times 165} \approx 0{,}433$ m, soit environ **43 cm** (les deux tiers de la corde).`),
    L(3, T`**Problème : le sonar du piroguier.** Un petit sonar fixé sous une pirogue envoie vers le fond une salve d’ultrasons de fréquence 200 kHz. La célérité dans l’eau de mer est 1 500 m/s.

1. Calculer la longueur d’onde dans l’eau.
2. L’écho du fond revient après 48 ms. Quelle est la profondeur ?
3. Un écho plus faible revient après 30 ms. À quelle profondeur est le banc de poissons ?
4. La salve dure 0,20 ms. Quelle longueur occupe-t-elle dans l’eau ? Peut-on distinguer deux poissons séparés de 10 cm en profondeur ?`,
      T`$\lambda = \dfrac{1500}{200000} = 7{,}5 \times 10^{-3}$ m, soit **7,5 mm**. ¶ Aller et retour : $2p = 1500 \times 0{,}048 = 72$ m, donc $p =$ **36 m**. ¶ $2p' = 1500 \times 0{,}030 = 45$ m : $p' =$ **22,5 m**. ¶ Longueur : $1500 \times 2{,}0 \times 10^{-4} =$ **0,30 m**. Les deux échos sont décalés de 20 cm (aller et retour), moins que 30 cm : ils se **chevauchent**, on ne peut pas les distinguer.`),
  ],
  questions: [
    V('Un bouchon flotte sur l’eau quand passe une vague. Avance-t-il avec elle ?', 'Non, il monte et descend presque sur place : l’onde transporte de l’énergie, pas de matière.'),
    V('Une onde passe de l’air dans l’eau. Quelle grandeur reste la même ?', 'La fréquence (et la période). La célérité et la longueur d’onde changent.'),
    V('Pourquoi dit-on que les sources doivent être cohérentes pour produire des interférences ?', 'Si leur décalage changeait sans cesse, les zones de maximum et de minimum se déplaceraient trop vite pour être observées.'),
    V('Pourquoi une onde stationnaire porte-t-elle ce nom ?', 'Parce que les nœuds et les ventres ne se déplacent pas : la corde semble vibrer sur place.'),
  ],
  quiz: [
    Q('Une onde transporte :', 'de la matière ¶ de l’énergie ¶ de la matière et de l’énergie ¶ rien', 1, 'Le milieu reprend sa place après le passage de l’onde.'),
    Q('La longueur d’onde est :', T`$c\,f$ ¶ $\dfrac cf$ ¶ $\dfrac fc$ ¶ $\dfrac cT$`, 1, T`$\lambda = cT = \dfrac cf$.`),
    Q('La célérité d’une onde sur une corde dépend :', 'de l’amplitude ¶ de la tension et de la masse linéique ¶ de la fréquence du vibreur ¶ de la couleur de la corde', 1, T`$c = \sqrt{\dfrac F\mu}$.`),
    Q('Deux ondes identiques arrivent en opposition de phase en un point. L’amplitude y est :', 'doublée ¶ nulle ¶ quadruplée ¶ inchangée', 1, 'Interférence destructive.'),
    Q('Dans une onde stationnaire, la distance entre deux nœuds voisins est :', T`$\lambda$ ¶ $\dfrac\lambda2$ ¶ $\dfrac\lambda4$ ¶ $2\lambda$`, 1, 'C’est la longueur d’un fuseau.'),
    Q('La diffraction est nette quand la largeur de l’ouverture est :', 'très grande devant la longueur d’onde ¶ voisine de la longueur d’onde ou plus petite ¶ égale à la célérité ¶ sans importance', 1, 'Une grande ouverture laisse passer l’onde sans l’étaler.'),
  ],
  controles: [
    ['kora', () => [0.5e-3 * 264 ** 2, 34.8, 0.05]],
    ['guitare', () => [3.2e-3 * 143 ** 2, 65, 0.6]],
  ],
});
