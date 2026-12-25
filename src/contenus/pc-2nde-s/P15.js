// Physique Seconde S, P15 : réfraction et dispersion de la lumière. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';

const rad = Math.PI / 180;
export default chapitre('pc-2nde-s:P15', {
  source: { titre: 'Programme de sciences physiques de Seconde S, chapitre P15 (référentiel SymLab)', auteur: 'Programme sénégalais', droits: 'lien seulement', note: 'Le document SAWD fourni ne traite pas ce chapitre : les notions suivent la liste du programme.' },
  objectifs: T`
Décrire le phénomène de réfraction et utiliser l’indice d’un milieu.
Énoncer et appliquer les lois de Descartes pour la réfraction.
Calculer un angle limite et expliquer la réflexion totale.
Expliquer le principe de la fibre optique.
Interpréter la dispersion de la lumière blanche par un prisme.`,
  prerequis: T`
Lois de la réflexion (chapitre P14).
Vitesse de la lumière (chapitre P13).
Sinus d’un angle et calculatrice en mode degré.`,
  cours: T`
## 1. Le phénomène de réfraction
Un bâton plongé en partie dans l’eau paraît cassé au niveau de la surface. Une pièce au fond d’une bassine paraît plus proche qu’elle ne l’est.

**Définition.** La **réfraction** est le changement de direction que subit la lumière quand elle traverse la surface de séparation de deux milieux transparents. Cette surface est un **dioptre**.

Une partie de la lumière est toujours **réfléchie** par le dioptre.

## 2. Indice de réfraction
**Définition.** L’**indice** $n$ d’un milieu transparent est le quotient de la vitesse de la lumière dans le vide par sa vitesse dans ce milieu :

$$n = \frac cv$$

L’indice n’a pas d’unité et il est toujours supérieur ou égal à 1.

| Milieu | vide | air | eau | alcool | verre ordinaire | diamant |
|---|---|---|---|---|---|---|
| Indice | 1 | 1,0003 ≈ 1 | 1,33 | 1,36 | 1,50 | 2,42 |

De deux milieux, celui qui a le plus grand indice est dit **plus réfringent**.

## 3. Lois de Descartes pour la réfraction
[[refraction]]

L’**angle d’incidence** $i_1$ et l’**angle de réfraction** $i_2$ sont mesurés par rapport à la **normale** au dioptre.

**Première loi.** Le rayon réfracté est dans le plan d’incidence.

**Deuxième loi.** Les angles vérifient la relation

$$n_1 \sin i_1 = n_2 \sin i_2$$

**Conséquences.**
- Un rayon **perpendiculaire** au dioptre ($i_1 = 0$) n’est pas dévié.
- En entrant dans un milieu **plus réfringent** ($n_2 > n_1$), le rayon se **rapproche** de la normale : $i_2 < i_1$.
- En entrant dans un milieu **moins réfringent**, il s’en **éloigne** : $i_2 > i_1$.

**Vérification expérimentale.** On envoie un fin faisceau au centre d’un demi-cylindre de verre et on relève les angles. La courbe de $\sin i_1$ en fonction de $\sin i_2$ est une droite passant par l’origine, de coefficient directeur $n$ (air vers verre).

## 4. Réflexion totale
Quand la lumière passe d’un milieu plus réfringent (eau, verre) vers un milieu moins réfringent (air), l’angle de réfraction est plus grand que l’angle d’incidence. Il atteint 90° pour une valeur particulière de l’angle d’incidence : l’**angle limite** $\lambda$ (ou $i_\ell$), tel que

$$\sin i_\ell = \frac{n_2}{n_1} \qquad (n_2 < n_1)$$

**Propriété.** Si l’angle d’incidence est **supérieur** à l’angle limite, il n’y a plus de rayon réfracté : toute la lumière est réfléchie. C’est la **réflexion totale**.

[[totale]]

- Eau vers air : $\sin i_\ell = \dfrac{1}{1{,}33} \approx 0{,}752$, donc $i_\ell \approx 48{,}8°$.
- Verre vers air : $\sin i_\ell = \dfrac{1}{1{,}5} \approx 0{,}667$, donc $i_\ell \approx 41{,}8°$.

**Applications.** Le **prisme à réflexion totale** des jumelles ; la **fibre optique**, un fil de verre très fin dans lequel la lumière progresse par réflexions totales successives. Des câbles sous-marins à fibres optiques relient Dakar à l’Europe et au reste de l’Afrique et transportent l’internet.

## 5. Le prisme
Un **prisme** est un milieu transparent limité par deux faces planes non parallèles. Un rayon qui le traverse est réfracté deux fois et **dévié vers la base** du prisme.

- À l’entrée : $\sin i = n\sin r$.
- À la sortie : $n\sin r' = \sin i'$.
- Angles dans le prisme : $r + r' = A$, où $A$ est l’angle au sommet du prisme.
- Déviation : $D = i + i' - A$.

## 6. Dispersion de la lumière blanche
**Expérience.** Un faisceau étroit de lumière blanche traverse un prisme. Sur un écran, on observe une bande colorée continue, du rouge au violet : le **spectre** de la lumière blanche.

[[dispersion]]

**Interprétation.** La lumière blanche est un **mélange** de lumières de couleurs différentes. L’indice du verre dépend légèrement de la couleur : il est un peu plus grand pour le **violet** que pour le **rouge**. Le violet est donc le **plus dévié**, le rouge le moins dévié. Ce phénomène est la **dispersion**.

- Une lumière **monochromatique** (laser, par exemple) contient une seule couleur : le prisme la dévie sans la décomposer.
- Une lumière **polychromatique** en contient plusieurs.

**L’arc-en-ciel.** Les gouttes de pluie réfractent, réfléchissent et dispersent la lumière du Soleil. On le voit le **dos au Soleil**.

**Couleur des objets.** Un objet éclairé en lumière blanche absorbe une partie des couleurs et diffuse les autres : une feuille verte diffuse surtout le vert. Un objet rouge éclairé par une lumière verte paraît noir.

## 7. Méthode et erreurs fréquentes
**Pour résoudre un exercice** : dessiner la normale au point d’incidence, repérer les indices, écrire $n_1\sin i_1 = n_2\sin i_2$, isoler le sinus cherché, puis utiliser la touche $\sin^{-1}$ en mode **degré**.

- Si le calcul donne un sinus supérieur à 1, ce n’est pas une erreur : il y a **réflexion totale**.
- Les angles sont proportionnels aux sinus seulement pour de petits angles : doubler $i_1$ ne double pas $i_2$.
- L’angle limite n’existe que pour le passage vers un milieu **moins** réfringent.`,
  figures: {
    refraction: { titre: T`Passage de l’air dans l’eau : le rayon se rapproche de la normale.`, vue: [-4, 4, -3.4, 3.4], l: 380, objets: [['rect', -4, -3.4, 8, 3.4, { f: 'c', c: null }], ['seg', -4, 0, 4, 0, { c: 'c', e: 2.4 }], ['seg', 0, -3.3, 0, 3.3, { t: 1, c: 'g' }], ['vec', -3 * Math.tan(50 * rad) * 0.85, 2.55, 0, 0, '', { mi: 1, c: 'o' }], ['vec', 0, 0, 3 * Math.tan(35.2 * rad), -3, '', { mi: 1, c: 'o' }], ['vec', 0, 0, 2.2 * Math.tan(50 * rad), 2.2, '', { mi: 1, c: 'o', t: 1, e: 1.4 }], ['arc', 0, 0, 1.2, 90, 140, 'i_1', { c: 'r', dr: 14 }], ['arc', 0, 0, 1.2, 270, 305, 'i_2', { c: 'r', dr: 14 }], ['pt', 0, 0, 'I', 'so'], ['txt', -3.8, 0.4, 'air (n_1 = 1)', { a: 'start', s: 13 }], ['txt', -3.8, -0.5, 'eau (n_2 = 1,33)', { a: 'start', s: 13, c: 'c' }]] },
    totale: { titre: 'Trois rayons partis de l’eau : réfracté, à l’angle limite, puis totalement réfléchi.', vue: [-0.6, 11, -3.4, 2.6], l: 460, objets: [['rect', -0.6, -3.4, 11.6, 3.4, { f: 'c', c: null }], ['seg', -0.6, 0, 11, 0, { c: 'c', e: 2.4 }], ['seg', 2, -2.4, 2, 2, { t: 1, c: 'g' }], ['vec', 2 - 2 * Math.tan(30 * rad), -2, 2, 0, '', { mi: 1, c: 'v' }], ['vec', 2, 0, 2 + 1.7 * Math.tan(41.7 * rad), 1.7, '', { mi: 1, c: 'v' }], ['seg', 5, -2.4, 5, 2, { t: 1, c: 'g' }], ['vec', 5 - 2 * Math.tan(48.8 * rad), -2, 5, 0, '', { mi: 1, c: 'o' }], ['vec', 5, 0.06, 7.2, 0.06, '', { c: 'o' }], ['seg', 9, -2.4, 9, 2, { t: 1, c: 'g' }], ['vec', 9 - 1.35 * Math.tan(62 * rad), -1.35, 9, 0, '', { mi: 1, c: 'r' }], ['vec', 9, 0, 10.9, -1.01, '', { mi: 1, c: 'r' }], ['txt', 2, -3, '30°', { c: 'v', s: 13 }], ['txt', 5, -3, '48,8°', { c: 'o', s: 13 }], ['txt', 9, -3, '62°', { c: 'r', s: 13 }]] },
    dispersion: { titre: 'Dispersion par un prisme : le violet est plus dévié que le rouge (angles exagérés).', vue: [-1, 10.6, -0.6, 4.6], l: 460, objets: [['poly', [[2, 0], [6, 0], [4, 3.46]], { f: 'b', c: 'b' }], ['vec', -0.8, 0.7, 2.87, 1.5, '', { mi: 1, c: 'n' }], ['txt', 0.3, 1.6, 'lumière blanche', { s: 13 }], ['poly', [[2.87, 1.5], [5.1, 1.56], [5.2, 1.38]], { f: 'j', c: null }], ['seg', 5.1, 1.56, 9.6, 0.9, { c: 'r' }], ['seg', 5.12, 1.52, 9.6, 0.6, { c: 'o' }], ['seg', 5.15, 1.47, 9.6, 0.3, { c: 'v' }], ['seg', 5.18, 1.43, 9.6, 0, { c: 'b' }], ['seg', 5.2, 1.38, 9.6, -0.35, { c: 'm' }], ['seg', 9.6, -0.6, 9.6, 1.4, { e: 3 }], ['txt', 9.6, 1.75, 'rouge', { c: 'r', s: 12 }], ['txt', 8.2, -0.35, 'violet', { c: 'm', s: 12 }]] },
  },
  essentiel: [
    ['f', 'Indice', T`$n = \dfrac cv$, sans unité, $n \geqslant 1$.`],
    ['r', 'Loi de Descartes', T`$n_1\sin i_1 = n_2\sin i_2$, angles mesurés par rapport à la normale.`],
    ['p', 'Réflexion totale', T`Vers un milieu moins réfringent, si $i_1 > i_\ell$ avec $\sin i_\ell = \dfrac{n_2}{n_1}$.`],
    ['f', 'Prisme', T`$\sin i = n\sin r$ ; $r + r' = A$ ; $n\sin r' = \sin i'$ ; $D = i + i' - A$.`],
    ['p', 'Dispersion', 'Un prisme décompose la lumière blanche ; le violet est le plus dévié, le rouge le moins.'],
  ],
  exemples: [
    X('De l’air vers l’eau', T`Un rayon arrive dans l’air sur la surface de l’eau ($n = 1{,}33$) avec un angle d’incidence de 50°. Calculer l’angle de réfraction et la déviation.`,
      T`$1 \times \sin 50° = 1{,}33\sin i_2$. ¶ $\sin i_2 = \dfrac{\sin 50°}{1{,}33} \approx \dfrac{0{,}766}{1{,}33} \approx 0{,}576$, donc $i_2 \approx 35{,}2°$. ¶ Déviation : $50 - 35{,}2 = 14{,}8°$.`,
      T`$i_2 \approx 35{,}2°$ ; le rayon est dévié d’environ 14,8°.`),
    X('Reconnaître une réflexion totale', T`Un rayon qui se propage dans du verre ($n = 1{,}5$) arrive sur la surface verre-air avec un angle d’incidence de 30°, puis de 45°. Que se passe-t-il dans chaque cas ?`,
      T`Pour 30° : $\sin i_2 = 1{,}5 \times \sin 30° = 0{,}75$, donc $i_2 \approx 48{,}6°$. ¶ Pour 45° : $1{,}5 \times \sin 45° \approx 1{,}06$, supérieur à 1 : aucun angle ne convient.`,
      'À 30°, le rayon sort dans l’air avec un angle de 48,6°. À 45°, il y a réflexion totale.'),
    X('Traversée d’un prisme', T`Un rayon arrive perpendiculairement à la première face d’un prisme de verre ($n = 1{,}5$) d’angle $A = 30°$. Calculer l’angle de sortie et la déviation.`,
      T`Incidence normale : $i = 0$, $r = 0$ et $r' = A - r = 30°$. ¶ Sortie : $\sin i' = 1{,}5 \times \sin 30° = 0{,}75$, donc $i' \approx 48{,}6°$. ¶ $D = i + i' - A \approx 0 + 48{,}6 - 30 = 18{,}6°$.`,
      T`$i' \approx 48{,}6°$ et $D \approx 18{,}6°$.`),
  ],
  exercices: [
    N(1, T`La lumière se propage à $2 \times 10^8$ m/s dans un verre. Calculer l’indice de ce verre.`, 1.5, T`$n = \dfrac{3 \times 10^8}{2 \times 10^8} = 1{,}5$.`, { calc: () => 3 / 2 }),
    C(1, 'Un rayon passe de l’eau dans l’air (sans réflexion totale). Il :', T`se rapproche de la normale ¶ s’éloigne de la normale ¶ n’est jamais dévié ¶ revient sur lui-même`, 1, 'L’air est moins réfringent que l’eau.'),
    N(1, T`Un rayon arrive de l’air sur du verre ($n = 1{,}5$) avec $i_1 = 60°$. Calculer $i_2$ en degrés, au dixième.`, 35.3, T`$\sin i_2 = \dfrac{\sin 60°}{1{,}5} \approx 0{,}577$. ¶ $i_2 \approx 35{,}3°$.`, { unite: '°', tol: 0.06, calc: () => Math.asin(Math.sin(60 * rad) / 1.5) / rad }),
    C(1, 'Dans le spectre de la lumière blanche donné par un prisme, la couleur la plus déviée est :', T`le rouge ¶ le vert ¶ le jaune ¶ le violet`, 3, 'L’indice du verre est le plus grand pour le violet.'),
    N(2, T`Calculer l’angle limite, en degrés, au dixième, pour le passage du diamant ($n = 2{,}42$) dans l’air.`, 24.4, T`$\sin i_\ell = \dfrac{1}{2{,}42} \approx 0{,}413$. ¶ $i_\ell \approx 24{,}4°$. Ce petit angle explique l’éclat du diamant.`, { unite: '°', tol: 0.06, calc: () => Math.asin(1 / 2.42) / rad }),
    L(2, T`On a mesuré les angles d’incidence dans l’air et de réfraction dans un liquide :

| $i_1$ | 0° | 20° | 40° | 60° | 80° |
|---|---|---|---|---|---|
| $i_2$ | 0° | 14,5° | 28,1° | 39,4° | 46,2° |

1. Calculer $\dfrac{\sin i_1}{\sin i_2}$ pour chaque mesure non nulle.
2. En déduire l’indice du liquide. De quel liquide du cours peut-il s’agir ?
3. Prévoir l’angle de réfraction pour $i_1 = 30°$.`,
      T`$\dfrac{\sin 20°}{\sin 14{,}5°} \approx 1{,}37$ ; $\dfrac{\sin 40°}{\sin 28{,}1°} \approx 1{,}36$ ; $\dfrac{\sin 60°}{\sin 39{,}4°} \approx 1{,}36$ ; $\dfrac{\sin 80°}{\sin 46{,}2°} \approx 1{,}36$. ¶ Le rapport est constant : **$n \approx 1{,}36$**, l’indice de l’**alcool**. ¶ $\sin i_2 = \dfrac{\sin 30°}{1{,}36} \approx 0{,}368$, donc $i_2 \approx$ **21,6°**.`),
    N(2, T`Un rayon arrive de l’air sur une plaque de verre à faces parallèles, avec $i_1 = 45°$. Quel est l’angle, en degrés, entre la normale et le rayon qui ressort de l’autre côté ?`, 45, T`À l’entrée : $\sin 45° = n\sin r$. ¶ Les normales sont parallèles : à la sortie, l’angle d’incidence est $r$ et $n\sin r = \sin i'$. ¶ Donc $i' = 45°$ : le rayon sort **parallèle** au rayon incident, seulement décalé.`, { unite: '°', calc: () => Math.asin(1.5 * (Math.sin(45 * rad) / 1.5)) / rad, tol: 1e-9 }),
    L(2, T`Un pêcheur au harpon voit un poisson immobile sous la surface de l’eau.

1. Faire un schéma montrant le trajet de la lumière du poisson à l’œil.
2. Le poisson est-il réellement plus haut ou plus bas que l’endroit où le pêcheur croit le voir ?
3. Où le pêcheur doit-il viser ?`,
      T`Le rayon part du poisson, arrive à la surface et **s’éloigne de la normale** en sortant dans l’air, puis entre dans l’œil. ¶ L’œil prolonge le rayon en ligne droite : il voit une image **plus proche de la surface**. Le poisson est donc **plus bas**. ¶ Il doit viser **en dessous** de l’image. À la verticale, il n’y a pas de déviation, mais le poisson paraît encore moins profond.`),
    N(2, T`Un plongeur regarde vers la surface de l’eau ($n = 1{,}33$) depuis une profondeur de 3 m. Il voit tout l’extérieur dans un disque lumineux. Calculer le rayon de ce disque en mètres, au dixième.`, 3.4, T`Les rayons venus de l’extérieur arrivent sous un angle inférieur à l’angle limite : $i_\ell \approx 48{,}8°$. ¶ $R = 3\tan 48{,}8° \approx 3 \times 1{,}142 \approx 3{,}4$ m.`, { unite: 'm', tol: 0.05, calc: () => 3 * Math.tan(Math.asin(1 / 1.33)) }),
    L(3, T`**La fibre optique.** Une fibre est formée d’un cœur d’indice $n_1 = 1{,}50$ entouré d’une gaine d’indice $n_2 = 1{,}45$. La lumière entre depuis l’air par une extrémité plane, perpendiculaire à l’axe.

1. Calculer l’angle limite à la surface cœur-gaine.
2. Quel est le plus grand angle que peut faire un rayon avec l’axe à l’intérieur du cœur pour être guidé ?
3. En déduire l’angle d’entrée maximal dans l’air.
4. Combien de temps met la lumière pour parcourir 4 000 km de fibre le long de l’axe ?`,
      T`$\sin i_\ell = \dfrac{1{,}45}{1{,}50} \approx 0{,}967$, donc $i_\ell \approx$ **75,2°**. ¶ L’angle avec l’axe est le complémentaire : $90 - 75{,}2 =$ **14,8°**. ¶ $\sin i = 1{,}50 \times \sin 14{,}8° \approx 0{,}383$, donc $i \approx$ **22,5°**. ¶ $v = \dfrac{3 \times 10^8}{1{,}50} = 2 \times 10^8$ m/s et $t = \dfrac{4 \times 10^6}{2 \times 10^8} = 0{,}02$ s, soit **20 ms**.`,
      { fig: { titre: 'Un rayon guidé par réflexions totales.', vue: [-2, 11, -1.8, 1.8], l: 460, objets: [['rect', 0, -1.6, 10.8, 3.2, { f: 'g', c: 'g' }], ['rect', 0, -1, 10.8, 2, { f: 'c', c: 'c' }], ['seg', -1.8, 0, 10.8, 0, { t: 1, c: 'g' }], ['vec', -1.7, -0.95, 0, 0, '', { mi: 1, c: 'o' }], ['vec', 0, 0, 2.4, 1, '', { mi: 1, c: 'o' }], ['vec', 2.4, 1, 7.2, -1, '', { mi: 1, c: 'o' }], ['vec', 7.2, -1, 10.8, 0.5, '', { mi: 1, c: 'o' }], ['txt', 5, 1.3, 'gaine (1,45)', { s: 12 }], ['txt', 5.4, 0.55, 'cœur (1,50)', { s: 12, c: 'c' }]] } }),
    L(3, T`**Prisme et couleurs.** Un prisme d’angle $A = 60°$ a un indice de 1,51 pour le rouge et de 1,53 pour le violet. Un faisceau de lumière blanche arrive avec un angle d’incidence de 50°.

1. Calculer $r$, $r'$, $i'$ et $D$ pour le rouge.
2. Mêmes calculs pour le violet.
3. Quel angle sépare les rayons rouge et violet à la sortie ? Quelle est la largeur du spectre sur un écran perpendiculaire aux rayons, placé à 2 m ?`,
      T`Rouge : $\sin r = \dfrac{\sin 50°}{1{,}51} \approx 0{,}507$, $r \approx 30{,}5°$ ; $r' = 60 - 30{,}5 = 29{,}5°$ ; $\sin i' = 1{,}51 \times \sin 29{,}5° \approx 0{,}744$, $i' \approx 48{,}1°$ ; $D \approx 50 + 48{,}1 - 60 =$ **38,1°**. ¶ Violet : $\sin r = \dfrac{\sin 50°}{1{,}53} \approx 0{,}501$, $r \approx 30{,}0°$ ; $r' \approx 30{,}0°$ ; $\sin i' = 1{,}53 \times \sin 30° = 0{,}765$, $i' \approx 49{,}9°$ ; $D \approx$ **39,9°**. ¶ Écart : environ **1,8°**. Largeur : $2 \times \tan 1{,}8° \approx 0{,}063$ m, soit environ **6 cm**.`),
  ],
  questions: [
    V('Pourquoi un bâton plongé dans l’eau paraît-il cassé ?', 'Les rayons issus de la partie immergée changent de direction en sortant de l’eau. L’œil, qui prolonge les rayons en ligne droite, voit cette partie plus haut que sa position réelle.'),
    V('Pourquoi n’y a-t-il jamais de réflexion totale quand la lumière passe de l’air dans l’eau ?', T`L’angle de réfraction est plus petit que l’angle d’incidence : la relation donne toujours un sinus inférieur à 1.`),
    V('Une feuille verte éclairée uniquement en lumière rouge paraît presque noire. Pourquoi ?', 'Elle absorbe le rouge et ne reçoit pas de vert à diffuser.'),
    V('Pourquoi une lentille simple donne-t-elle des images aux bords légèrement colorés ?', 'Le verre dévie différemment les couleurs : la lumière blanche est un peu dispersée. Les bons objectifs corrigent ce défaut avec plusieurs verres.'),
  ],
  quiz: [
    Q('La loi de Descartes pour la réfraction est :', T`$n_1 i_1 = n_2 i_2$ ¶ $n_1\sin i_1 = n_2\sin i_2$ ¶ $n_1\cos i_1 = n_2\cos i_2$ ¶ $i_1 = i_2$`, 1, 'Elle porte sur les sinus des angles.'),
    Q('Un milieu d’indice 2 : la lumière s’y propage à :', T`$6 \times 10^8$ m/s ¶ $3 \times 10^8$ m/s ¶ $1{,}5 \times 10^8$ m/s ¶ $2 \times 10^8$ m/s`, 2, T`$v = \dfrac cn$.`),
    Q('La réflexion totale est possible quand la lumière passe :', T`de l’air dans l’eau ¶ du vide dans le verre ¶ du verre dans l’air ¶ de l’air dans le diamant`, 2, 'Il faut aller vers un milieu moins réfringent.'),
    Q('Une lumière monochromatique qui traverse un prisme :', T`est décomposée ¶ est déviée mais pas décomposée ¶ n’est pas déviée ¶ devient blanche`, 1, 'Elle ne contient qu’une couleur.'),
    Q('Pour voir un arc-en-ciel, il faut :', T`regarder vers le Soleil ¶ avoir le Soleil dans le dos ¶ être la nuit ¶ regarder à travers une vitre`, 1, 'La lumière est renvoyée vers nous par les gouttes situées devant nous.'),
  ],
  controles: [
    ['angle limite eau', () => [Math.asin(1 / 1.33) / rad, 48.8, 0.06]],
    ['angle limite verre', () => [Math.asin(1 / 1.5) / rad, 41.8, 0.06]],
    ['exemple 1', () => [Math.asin(Math.sin(50 * rad) / 1.33) / rad, 35.2, 0.06]],
    ['exemple 3', () => [Math.asin(0.75) / rad, 48.6, 0.05]],
    ['liquide 30°', () => [Math.asin(0.5 / 1.36) / rad, 21.6, 0.05]],
    ['fibre : angle limite', () => [Math.asin(1.45 / 1.5) / rad, 75.2, 0.05]],
    ['fibre : entrée', () => [Math.asin(Math.sqrt(1.5 ** 2 - 1.45 ** 2)) / rad, 22.5, 0.1]],
    ['prisme rouge', () => { const r = Math.asin(Math.sin(50 * rad) / 1.51); return [Math.asin(1.51 * Math.sin(60 * rad - r)) / rad, 48.1, 0.1]; }],
    ['prisme violet', () => { const r = Math.asin(Math.sin(50 * rad) / 1.53); return [Math.asin(1.53 * Math.sin(60 * rad - r)) / rad, 49.9, 0.1]; }],
    ['prisme r', () => [Math.asin(Math.sin(50 * rad) / 1.51) / rad, 30.5, 0.05]],
    ['réfraction de la figure « totale »', () => [Math.asin(1.33 * 0.5) / rad, 41.7, 0.05]],
  ],
});
