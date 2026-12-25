// Physique Première S, P5 : force et champ électrostatiques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

const K = 9e9;
const rad = Math.PI / 180;
/** Ligne de champ d'un dipôle +q (en −a) / −q (en a), tracée comme un arc de cercle passant par les deux charges. */
const ligneDipole = (a, d) => {
  const R = Math.hypot(a, d);
  const b = Math.atan2(a, -d);
  return [(t) => [R * Math.sin(-b + 2 * b * t), d + R * Math.cos(-b + 2 * b * t)], 0, 1];
};

export default chapitre('pc-1ere-s:P5', {
  source: physique('chapitre sur la force et le champ électrostatiques'),
  objectifs: T`
Appliquer la loi de Coulomb à deux charges ponctuelles.
Définir le vecteur champ électrostatique et le relier à la force.
Représenter le champ créé par une charge, puis par plusieurs charges.
Dessiner et interpréter des lignes de champ ; caractériser un champ uniforme.
Étudier l’équilibre d’un pendule électrostatique.`,
  prerequis: T`
Électrisation et charge électrique (Seconde S, chapitre P1).
Équilibre d’un solide soumis à trois forces (Seconde S).
Somme de vecteurs, projections.`,
  cours: T`
## 1. Loi de Coulomb
Deux corps électrisés agissent l’un sur l’autre **à distance** : ils se repoussent si leurs charges sont de même signe, ils s’attirent si elles sont de signes contraires. En 1785, Charles Coulomb a mesuré ces forces avec une balance de torsion.

**Loi.** Deux charges ponctuelles $q_1$ et $q_2$, placées à la distance $r$ dans le vide, exercent l’une sur l’autre des forces :
- portées par la droite qui joint les deux charges ;
- de sens opposés et de même valeur ;
- de valeur :

$$F = K\,\frac{\lvert q_1 q_2 \rvert}{r^2}$$

avec $K = 9{,}0 \times 10^{9}$ N·m²·C⁻², $q$ en coulombs, $r$ en mètres et $F$ en newtons. On écrit aussi $K = \dfrac{1}{4\pi\varepsilon_0}$, où $\varepsilon_0 = 8{,}85 \times 10^{-12}$ SI est la **permittivité du vide**. Dans l’air, la valeur est presque la même.

[[coulomb]]

> Si l’on double la distance, la force est divisée par **quatre**. Comme $\vec F_{1/2} = -\vec F_{2/1}$, les deux forces ont la même valeur, même si les charges sont différentes.

## 2. Le champ électrostatique
Approchons une baguette chargée d’un **pendule électrostatique** : la boule dévie sans contact. La baguette a modifié les propriétés de l’espace qui l’entoure : elle y crée un **champ électrostatique**.

**Définition.** Il existe un champ électrostatique dans une région si une charge placée en un point de cette région y subit une force électrique. Le **vecteur champ** au point $M$ est :

$$\vec E = \frac{\vec F}{q} \qquad \text{soit} \qquad \vec F = q\,\vec E$$

$E$ s’exprime en newtons par coulomb (N/C) ou, on le verra au chapitre suivant, en **volts par mètre** (V/m).

- $\vec E$ ne dépend pas de la charge témoin $q$ : il dépend du point et des charges **sources**.
- Si $q > 0$, $\vec F$ et $\vec E$ ont le même sens ; si $q < 0$, ils sont de sens contraires.

## 3. Champ créé par une charge ponctuelle
En combinant la loi de Coulomb et $F = \lvert q \rvert E$, on trouve la valeur du champ créé par une charge $Q$ à la distance $r$ :

$$E = K\,\frac{\lvert Q \rvert}{r^2}$$

- **Direction** : la droite qui joint la charge source au point $M$ (champ **radial**).
- **Sens** : vers l’extérieur si $Q > 0$ (champ centrifuge), vers la charge si $Q < 0$ (champ centripète).

[[radial]]

## 4. Champ créé par plusieurs charges
**Principe de superposition.** Le champ créé par plusieurs charges est la **somme vectorielle** des champs que chacune créerait seule :

$$\vec E = \vec E_1 + \vec E_2 + \cdots + \vec E_n$$

[[superposition]]

On ne peut ajouter les valeurs que si les vecteurs ont la même direction et le même sens. S’ils sont opposés, on les soustrait ; s’ils sont perpendiculaires, $E = \sqrt{E_1^2 + E_2^2}$.

## 5. Lignes de champ
**Définition.** Une **ligne de champ** est une courbe tangente en chacun de ses points au vecteur $\vec E$ ; elle est orientée dans le sens de $\vec E$. On les rend visibles avec des grains de semoule dans l’huile : l’ensemble forme un **spectre électrostatique**.

- Les lignes partent des charges positives et arrivent aux charges négatives.
- Deux lignes de champ ne se coupent jamais.
- Plus les lignes sont serrées, plus le champ est intense.
- Elles sont perpendiculaires à la surface des conducteurs chargés.

[[dipole]]

**Champ uniforme.** Le champ est **uniforme** si $\vec E$ est le même en tout point (même direction, même sens, même valeur). Les lignes de champ sont alors des droites **parallèles**, régulièrement espacées. C’est le cas entre deux plaques métalliques parallèles portant des charges opposées (condensateur plan), loin des bords : $\vec E$ est perpendiculaire aux plaques et dirigé de la plaque positive vers la plaque négative.

[[plaques]]

## 6. Le pendule dans un champ uniforme horizontal
Une petite boule de masse $m$ et de charge $q$, suspendue à un fil isolant, est à l’équilibre dans un champ horizontal $\vec E$. Trois forces agissent : le poids $\vec P$, la force électrique $\vec F = q\vec E$ et la tension $\vec T$. À l’équilibre :

$$\vec P + \vec F + \vec T = \vec 0 \qquad \text{donc} \qquad \tan\alpha = \frac{F}{P} = \frac{\lvert q \rvert E}{mg}$$

[[pendule]]

La mesure de l’angle $\alpha$ donne la valeur de la charge ou celle du champ.

## 7. Ordres de grandeur et erreurs fréquentes
| Situation | Champ approximatif |
|---|---|
| au sol par beau temps | 100 V/m |
| sous un nuage d’orage | 10 à 20 kV/m |
| début des étincelles dans l’air | $3 \times 10^{6}$ V/m |

- Convertir : $1\ \mu$C $= 10^{-6}$ C, $1$ nC $= 10^{-9}$ C, et les centimètres en mètres **avant** d’élever au carré.
- Ne pas confondre la charge **source** (qui crée le champ) et la charge **témoin** (qui le subit).
- Le signe des charges donne le **sens** ; la formule donne la **valeur**, toujours positive.`,
  figures: {
    coulomb: { titre: 'Répulsion entre charges de même signe, attraction entre charges de signes contraires : les deux forces ont la même valeur.', vue: [-2.6, 9, -3, 2.8], l: 430, objets: [['cer', 0, 1.5, 0.4, { f: 'r', c: 'r', nom: '+', s: 18 }], ['cer', 6, 1.5, 0.4, { f: 'r', c: 'r', nom: '+', s: 18 }], ['seg', 0.4, 1.5, 5.6, 1.5, { t: 1, c: 'g', nom: 'r', dy: -8 }], ['vec', -0.4, 1.5, -2.2, 1.5, '>F_{2/1}', { c: 'o', dy: -10 }], ['vec', 6.4, 1.5, 8.2, 1.5, '>F_{1/2}', { c: 'o', dy: -10 }], ['cer', 0, -1.6, 0.4, { f: 'r', c: 'r', nom: '+', s: 18 }], ['cer', 6, -1.6, 0.4, { f: 'b', c: 'b', nom: '−', s: 18 }], ['seg', 0.4, -1.6, 5.6, -1.6, { t: 1, c: 'g' }], ['vec', 0.4, -1.6, 2.2, -1.6, '>F_{2/1}', { c: 'o', dy: -10 }], ['vec', 5.6, -1.6, 3.8, -1.6, '>F_{1/2}', { c: 'o', dy: -10 }]] },
    radial: { titre: 'Champ créé par une charge ponctuelle positive (à gauche) et négative (à droite).', vue: [-2.6, 8.6, -2.6, 2.6], l: 430, objets: [...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((a) => { const [c, s] = [Math.cos(a * rad), Math.sin(a * rad)]; return [['vec', 0.45 * c, 0.45 * s, 2.3 * c, 2.3 * s, '', { c: 'r', mi: 1, e: 1.8 }], ['vec', 6 + 2.3 * c, 2.3 * s, 6 + 0.45 * c, 0.45 * s, '', { c: 'b', mi: 1, e: 1.8 }]]; }), ['cer', 0, 0, 0.42, { f: 'r', c: 'r', nom: '+', s: 18 }], ['cer', 6, 0, 0.42, { f: 'b', c: 'b', nom: '−', s: 18 }]] },
    superposition: { titre: T`Champ créé en $M$ par une charge positive et une charge négative : on construit le parallélogramme.`, vue: [-1, 9, -0.9, 5.6], l: 380, objets: [['cer', 0, 0, 0.35, { f: 'r', c: 'r', nom: '+', s: 16 }], ['cer', 8, 0, 0.35, { f: 'b', c: 'b', nom: '−', s: 16 }], ['txt', 0, -0.65, 'q_1', { s: 14 }], ['txt', 8, -0.65, 'q_2', { s: 14 }], ['seg', 0.28, 0.21, 4, 3, { t: 1, c: 'g' }], ['seg', 7.72, 0.21, 4, 3, { t: 1, c: 'g' }], ['vec', 4, 3, 6, 4.5, '>E_1', { c: 'r', dx: -14 }], ['vec', 4, 3, 6, 1.5, '>E_2', { c: 'b', dx: -14, dy: 18 }], ['seg', 6, 4.5, 8, 3, { t: 1, c: 'g' }], ['seg', 6, 1.5, 8, 3, { t: 1, c: 'g' }], ['vec', 4, 3, 8, 3, '>E', { c: 'v', k: 0.75 }], ['pt', 4, 3, 'M', 'o']] },
    dipole: { titre: 'Lignes de champ de deux charges opposées : elles vont de la charge positive à la charge négative.', vue: [-5, 5, -3.2, 3.2], l: 400, objets: [['vec', -2, 0, 2, 0, '', { c: 'v', mi: 1, e: 1.8 }], ...[-1.6, 0.35].flatMap((d) => { const [f] = ligneDipole(2, d); const g = (t) => { const [x, y] = f(t); return [x, -y]; }; return [['par', f, 0, 1, { c: 'v', e: 1.8 }], ['par', f, 0, 0.53, { c: 'v', e: 1.8, fl: 1 }], ['par', g, 0, 1, { c: 'v', e: 1.8 }], ['par', g, 0, 0.53, { c: 'v', e: 1.8, fl: 1 }]]; }), ['vec', -2, 0, -4.8, 0, '', { c: 'v', mi: 1, e: 1.8 }], ['vec', 4.8, 0, 2, 0, '', { c: 'v', mi: 1, e: 1.8 }], ['cer', -2, 0, 0.36, { f: 'r', c: 'r', nom: '+', s: 17 }], ['cer', 2, 0, 0.36, { f: 'b', c: 'b', nom: '−', s: 17 }]] },
    plaques: { titre: 'Entre deux plaques chargées, le champ est uniforme : mêmes vecteurs partout.', vue: [-1.6, 7.6, -0.6, 4.6], l: 360, objets: [['rect', -0.35, 0, 0.35, 4, { f: 'r', c: 'r' }], ['rect', 6, 0, 0.35, 4, { f: 'b', c: 'b' }], ...[0.5, 1.3, 2.1, 2.9, 3.7].map((y) => ['vec', 0, y, 6, y, '', { c: 'v', mi: 1, e: 1.8 }]), ['txt', 3.3, 3.32, '>E', { c: 'v' }], ...[0.6, 1.5, 2.4, 3.3].flatMap((y) => [['txt', -0.85, y, '+', { c: 'r', s: 18 }], ['txt', 6.85, y, '−', { c: 'b', s: 18 }]])] },
    pendule: { titre: 'Pendule électrostatique de charge positive dans un champ horizontal.', vue: [-1.4, 6.4, -1, 5.4], l: 340, objets: [['seg', -1, 5, 1.4, 5, { e: 3 }], ['seg', 0, 5, 0, 1.4, { t: 1, c: 'g' }], ['seg', 0, 5, 2, 1.6, { c: 'n' }], ['arc', 0, 5, 1.3, -90, -59.5, 'α', { c: 'o', dr: 14 }], ['vec', 2, 1.6, 2, -0.8, '>P', { c: 'r', dx: -14, dy: 4 }], ['vec', 2, 1.6, 3.41, 1.6, '>F', { c: 'b', dy: 20 }], ['vec', 2, 1.6, 0.59, 4, '>T', { c: 'v', dx: 16, dy: 2, k: 0.45 }], ['cer', 2, 1.6, 0.22, { f: 'j', c: 'n' }], ...[4.6, 3.6].map((y) => ['vec', 3.6, y, 5.8, y, '', { c: 'o', e: 1.8 }]), ['txt', 4.7, 4.95, '>E', { c: 'o' }]] },
  },
  essentiel: [
    ['p', 'Loi de Coulomb', T`$F = K\dfrac{\lvert q_1q_2 \rvert}{r^2}$ avec $K = 9{,}0 \times 10^{9}$ SI ; répulsion entre charges de même signe, attraction sinon.`],
    ['d', 'Champ électrostatique', T`$\vec E = \dfrac{\vec F}{q}$, donc $\vec F = q\vec E$ ; unité : N/C ou V/m.`],
    ['f', 'Charge ponctuelle', T`$E = K\dfrac{\lvert Q \rvert}{r^2}$, radial, fuyant une charge positive et dirigé vers une charge négative.`],
    ['p', 'Superposition', T`$\vec E = \vec E_1 + \vec E_2 + \cdots$ : somme de vecteurs.`],
    ['d', 'Ligne de champ', T`Courbe tangente à $\vec E$ en chaque point et orientée dans le sens de $\vec E$.`],
    ['p', 'Champ uniforme', T`Même vecteur $\vec E$ partout ; lignes parallèles ; obtenu entre deux plaques chargées.`],
  ],
  exemples: [
    X('Force entre deux charges', T`Deux petites sphères portent les charges $q_1 = +2{,}0\ \mu$C et $q_2 = -3{,}0\ \mu$C ; elles sont distantes de 30 cm. Calculer la force électrique.`,
      T`$\lvert q_1q_2 \rvert = 2{,}0 \times 10^{-6} \times 3{,}0 \times 10^{-6} = 6{,}0 \times 10^{-12}$ C². ¶ $r^2 = 0{,}30^2 = 0{,}090$ m². ¶ $F = 9{,}0 \times 10^{9} \times \dfrac{6{,}0 \times 10^{-12}}{0{,}090} = 0{,}60$ N.`,
      T`$F = 0{,}60$ N ; les charges sont de signes contraires, la force est attractive.`),
    X('Champ au milieu de deux charges', T`Aux points $A$ et $B$, distants de 20 cm, se trouvent les charges $q_A = +4{,}0$ nC et $q_B = -4{,}0$ nC. Déterminer le champ au milieu $I$ de $[AB]$, puis la force subie par un électron placé en $I$.`,
      T`En $I$, $r = 0{,}10$ m : $E_A = E_B = 9{,}0 \times 10^{9} \times \dfrac{4{,}0 \times 10^{-9}}{0{,}010} = 3600$ V/m. ¶ $\vec E_A$ s’éloigne de $A$ et $\vec E_B$ se dirige vers $B$ : ils ont le même sens, de $A$ vers $B$. ¶ $E = 2 \times 3600 = 7200$ V/m. ¶ Électron : $F = eE = 1{,}6 \times 10^{-19} \times 7200 \approx 1{,}15 \times 10^{-15}$ N, dirigée de $B$ vers $A$ car $q < 0$.`,
      T`$E = 7{,}2 \times 10^{3}$ V/m, de $A$ vers $B$ ; l’électron est poussé vers $A$.`),
    X('Mesurer une charge avec un pendule', T`Une boule de 0,50 g suspendue à un fil isolant est placée dans un champ horizontal uniforme de $2{,}0 \times 10^{4}$ V/m. Le fil s’écarte de 15° de la verticale. Calculer la valeur absolue de la charge ($g = 10$ N/kg).`,
      T`$P = mg = 0{,}50 \times 10^{-3} \times 10 = 5{,}0 \times 10^{-3}$ N. ¶ $F = P\tan 15° \approx 1{,}34 \times 10^{-3}$ N. ¶ $\lvert q \rvert = \dfrac FE = \dfrac{1{,}34 \times 10^{-3}}{2{,}0 \times 10^{4}} = 6{,}7 \times 10^{-8}$ C.`,
      T`$\lvert q \rvert \approx 67$ nC.`),
  ],
  exercices: [
    N(1, T`Une charge de $+5\ \mu$C est placée dans un champ de 4 000 N/C. Calculer la valeur de la force, en millinewtons.`, 20, T`$F = \lvert q \rvert E = 5 \times 10^{-6} \times 4000 = 0{,}020$ N, soit 20 mN.`, { unite: 'mN', calc: () => 5e-6 * 4000 * 1000, tol: 1e-6 }),
    C(1, 'On triple la distance entre deux charges ponctuelles. La force électrique est :', 'multipliée par 3 ¶ divisée par 3 ¶ divisée par 6 ¶ divisée par 9', 3, T`$F$ varie comme $\dfrac{1}{r^2}$ et $3^2 = 9$.`),
    C(1, 'Un électron est placé dans un champ électrique dirigé vers la droite. La force qu’il subit est dirigée :', 'vers la droite ¶ vers la gauche ¶ vers le haut ¶ elle est nulle', 1, T`$q = -e < 0$ : $\vec F$ et $\vec E$ sont de sens contraires.`),
    N(1, T`Calculer la valeur du champ créé par une charge de 2 nC à 30 cm, en V/m.`, 200, T`$E = 9 \times 10^{9} \times \dfrac{2 \times 10^{-9}}{0{,}30^2} = \dfrac{18}{0{,}09} = 200$ V/m.`, { unite: 'V/m', calc: () => (K * 2e-9) / 0.09, tol: 1e-6 }),
    N(2, T`Deux charges identiques, distantes de 6,0 cm, se repoussent avec une force de 0,90 N. Calculer la valeur de chaque charge en microcoulombs.`, 0.6, T`$q^2 = \dfrac{Fr^2}{K} = \dfrac{0{,}90 \times 0{,}060^2}{9 \times 10^{9}} = 3{,}6 \times 10^{-13}$. ¶ $q = \sqrt{3{,}6 \times 10^{-13}} = 6{,}0 \times 10^{-7}$ C, soit 0,60 µC.`, { unite: 'µC', calc: () => Math.sqrt((0.9 * 0.0036) / K) * 1e6, tol: 1e-4 }),
    N(2, T`Dans l’atome d’hydrogène, le proton et l’électron sont distants de $5{,}3 \times 10^{-11}$ m. La force électrique s’écrit $a \times 10^{-8}$ N. Donner $a$ au dixième ($e = 1{,}6 \times 10^{-19}$ C).`, 8.2, T`$F = 9 \times 10^{9} \times \dfrac{(1{,}6 \times 10^{-19})^2}{(5{,}3 \times 10^{-11})^2}$. ¶ $F \approx 8{,}2 \times 10^{-8}$ N.`, { tol: 0.05, calc: () => ((K * 1.6e-19 ** 2) / 5.3e-11 ** 2) * 1e8 }),
    L(2, T`Une charge $q_A = +9{,}0$ nC est placée en $A$ et une charge $q_B = +1{,}0$ nC en $B$, avec $AB = 40$ cm.

1. Calculer les deux champs au milieu $I$ de $[AB]$ et en déduire le champ total.
2. En quel point $M$ du segment $[AB]$ le champ total est-il nul ?`,
      T`En $I$ ($r = 0{,}20$ m) : $E_A = \dfrac{9 \times 10^{9} \times 9 \times 10^{-9}}{0{,}04} = 2025$ V/m vers $B$ et $E_B = \dfrac{9 \times 10^{9} \times 1 \times 10^{-9}}{0{,}04} = 225$ V/m vers $A$. Total : $2025 - 225 =$ **1 800 V/m**, dirigé vers $B$. ¶ On cherche $AM = x$ tel que $\dfrac{9}{x^2} = \dfrac{1}{(0{,}40 - x)^2}$ : $3(0{,}40 - x) = x$, donc $x = \dfrac{1{,}20}{4} =$ **0,30 m**. Le point est à 30 cm de $A$, plus près de la petite charge.`),
    N(2, T`En un point, deux charges créent des champs perpendiculaires de valeurs 300 V/m et 400 V/m. Calculer la valeur du champ total en V/m.`, 500, T`$E = \sqrt{300^2 + 400^2} = \sqrt{250000} = 500$ V/m.`, { unite: 'V/m', calc: () => Math.hypot(300, 400) }),
    C(2, 'Dans un champ uniforme, les lignes de champ sont :', 'des cercles ¶ des droites parallèles ¶ des droites qui se coupent ¶ des courbes fermées', 1, 'Le vecteur champ est le même partout : les lignes sont parallèles et également espacées.'),
    N(2, T`Une poussière de masse $3{,}2 \times 10^{-9}$ g porte 20 000 électrons en excès. Quelle est la valeur du champ vertical qui la maintient en équilibre, en kV/m ? ($g = 10$ N/kg ; $e = 1{,}6 \times 10^{-19}$ C)`, 10, T`$\lvert q \rvert = 20000 \times 1{,}6 \times 10^{-19} = 3{,}2 \times 10^{-15}$ C. ¶ $P = 3{,}2 \times 10^{-12} \times 10 = 3{,}2 \times 10^{-11}$ N. ¶ $E = \dfrac{P}{\lvert q \rvert} = \dfrac{3{,}2 \times 10^{-11}}{3{,}2 \times 10^{-15}} = 10^{4}$ V/m, soit 10 kV/m.`, { unite: 'kV/m', calc: () => (3.2e-12 * 10) / (20000 * 1.6e-19) / 1000, tol: 1e-6 }),
    L(3, T`Trois charges identiques $q = +2{,}0\ \mu$C sont placées aux sommets $A$, $B$, $C$ d’un triangle équilatéral de côté 30 cm.

1. Calculer la valeur de la force exercée par $A$ sur $C$.
2. Construire et calculer la force totale subie par $C$.
3. Que vaut le champ au centre du triangle ? Justifier sans calcul.`,
      T`$F = \dfrac{9 \times 10^{9} \times (2{,}0 \times 10^{-6})^2}{0{,}30^2} =$ **0,40 N**. ¶ Les deux forces font entre elles un angle de 60°. Leur somme est portée par l’axe de symétrie passant par $C$, vers l’extérieur : $F_{tot} = 2 \times 0{,}40 \times \cos 30° \approx$ **0,69 N**. ¶ Les trois champs au centre ont la même valeur et font des angles de 120° : leur somme est **nulle**.`),
    L(3, T`**Problème : deux pendules.** Deux boules identiques, de masse $m = 2{,}0$ g, sont suspendues au même point par des fils isolants de longueur $\ell = 50$ cm. On leur donne la même charge $q$ : elles s’écartent et chaque fil fait un angle $\alpha = 10°$ avec la verticale ($g = 10$ N/kg).

1. Calculer la distance $r$ entre les boules.
2. Écrire l’équilibre d’une boule et calculer la force électrique.
3. En déduire $\lvert q \rvert$.
4. Combien d’électrons ont été échangés par boule ?`,
      T`$r = 2\ell\sin\alpha = 2 \times 0{,}50 \times \sin 10° \approx$ **0,17 m**. ¶ $\vec P + \vec T + \vec F = \vec 0$, avec $\vec F$ horizontale : $F = mg\tan\alpha = 2{,}0 \times 10^{-3} \times 10 \times \tan 10° \approx 3{,}5 \times 10^{-3}$ N. ¶ $q^2 = \dfrac{Fr^2}{K} = \dfrac{3{,}53 \times 10^{-3} \times 0{,}1736^2}{9 \times 10^{9}} \approx 1{,}18 \times 10^{-14}$, donc $\lvert q \rvert \approx 1{,}1 \times 10^{-7}$ C. ¶ $n = \dfrac{1{,}09 \times 10^{-7}}{1{,}6 \times 10^{-19}} \approx 6{,}8 \times 10^{11}$ électrons.`),
    L(3, T`Un carré $ABCD$ a pour centre $O$ et pour côté $a = 20$ cm. On place des charges de même valeur absolue $q = 1{,}0$ nC : positives en $A$ et $B$, négatives en $C$ et $D$ (les sommets se suivent).

1. Calculer la valeur du champ créé en $O$ par une seule charge.
2. Montrer que les champs créés par $A$ et $C$ ont le même sens. Que dire de $B$ et $D$ ?
3. En déduire le champ total en $O$.`,
      T`$OA = \dfrac{a\sqrt 2}{2} \approx 0{,}141$ m, $OA^2 = 0{,}020$ m² ; $E_1 = \dfrac{9 \times 10^{9} \times 1{,}0 \times 10^{-9}}{0{,}020} =$ **450 V/m**. ¶ $A$ (positive) crée un champ dirigé de $A$ vers $O$, donc vers $C$ ; $C$ (négative) attire : son champ est aussi dirigé vers $C$. De même pour $B$ et $D$ : les champs sont dirigés vers $D$. ¶ On obtient deux champs perpendiculaires de 900 V/m : $E = 900\sqrt 2 \approx$ **1 270 V/m**, dirigé perpendiculairement à $[AB]$, vers $[CD]$.`),
  ],
  questions: [
    V('Une charge positive et une charge négative de valeurs différentes s’attirent. Laquelle subit la plus grande force ?', 'Aucune : les deux forces ont la même valeur (principe des actions réciproques).'),
    V('Le champ électrique existe-t-il s’il n’y a pas de charge témoin ?', 'Oui : il est créé par les charges sources. La charge témoin sert seulement à le mettre en évidence.'),
    V('Pourquoi deux lignes de champ ne peuvent-elles pas se couper ?', 'Au point d’intersection, le champ aurait deux directions différentes, ce qui est impossible.'),
    V('Pourquoi peut-on négliger la force de gravitation entre le proton et l’électron ?', T`Elle est environ $10^{39}$ fois plus petite que la force électrique.`),
  ],
  quiz: [
    Q('La loi de Coulomb donne une force proportionnelle à :', T`$r^2$ ¶ $\dfrac1r$ ¶ $\dfrac{1}{r^2}$ ¶ $r$`, 2, T`$F = K\dfrac{\lvert q_1q_2 \rvert}{r^2}$.`),
    Q('Le champ créé par une charge ponctuelle négative est dirigé :', 'vers la charge ¶ à l’opposé de la charge ¶ perpendiculairement au rayon ¶ dans une direction quelconque', 0, 'Il est centripète.'),
    Q(T`La relation entre force et champ est :`, T`$\vec E = q\vec F$ ¶ $\vec F = q\vec E$ ¶ $\vec F = \dfrac{\vec E}{q}$ ¶ $F = qE^2$`, 1, T`$\vec F = q\vec E$.`),
    Q('Entre les plaques d’un condensateur plan chargé, le champ est dirigé :', 'de la plaque − vers la plaque + ¶ de la plaque + vers la plaque − ¶ parallèlement aux plaques ¶ il est nul', 1, 'Il fuit les charges positives et va vers les charges négatives.'),
    Q('Là où les lignes de champ sont plus serrées, le champ est :', 'plus faible ¶ plus intense ¶ nul ¶ uniforme', 1, 'La densité des lignes indique la valeur du champ.'),
    Q('Deux champs de même valeur et de sens opposés donnent un champ total :', 'double ¶ nul ¶ moitié ¶ perpendiculaire', 1, 'La somme de deux vecteurs opposés est le vecteur nul.'),
  ],
  controles: [
    ['pendule charge', () => [(5e-3 * Math.tan(15 * rad)) / 2e4 / 1e-8, 6.7, 0.01]],
    ['deux pendules', () => [Math.sqrt((0.02 * Math.tan(10 * rad) * (Math.sin(10 * rad)) ** 2) / K) / 1e-7, 1.09, 0.005]],
    ['électrons', () => [1.09e-7 / 1.6e-19 / 1e11, 6.8, 0.05]],
    ['rapport gravitation', () => Math.abs(Math.log10((K * 1.6e-19 ** 2) / (6.67e-11 * 1.67e-27 * 9.1e-31)) - 39) < 0.5],
  ],
});
