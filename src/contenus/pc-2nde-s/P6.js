// Physique Seconde S, P6 : dipôles actifs. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P6', {
  source: physique('chapitre sur les dipôles actifs'),
  objectifs: T`
Reconnaître un dipôle actif et utiliser la convention générateur.
Tracer et exploiter la caractéristique d’une pile.
Déterminer la force électromotrice et la résistance interne.
Appliquer la loi de Pouillet à un circuit simple.
Déterminer un point de fonctionnement et associer des générateurs en série.`,
  prerequis: T`
Loi d’Ohm et associations de résistances (chapitre P5).
Lois des tensions et des intensités (chapitres P3 et P4).
Fonction affine et coefficient directeur.`,
  cours: T`
## 1. Dipôle actif
Un **dipôle actif** a une tension non nulle entre ses bornes, même quand il n’est relié à rien : c’est la **tension à vide**. Sa caractéristique ne passe **pas** par l’origine.

Exemples : pile, accumulateur, photopile, dynamo, alternateur.

**Convention générateur.** Le courant sort du générateur par la borne + ($P$) et y revient par la borne − ($N$). On oriente la tension $U_{PN}$ et l’intensité $I$ dans le **même sens** : les deux sont positives.

## 2. Caractéristique d’une pile
On relie la pile à un rhéostat et on relève la tension $U_{PN}$ quand l’intensité $I$ augmente. On obtient une droite **décroissante** : plus la pile débite, plus la tension à ses bornes diminue.

[[pile]]

La droite a pour équation

$$U_{PN} = E - r\,I$$

- $E$ est la **force électromotrice** (f.é.m.), en volts : c’est la tension **à vide** ($I = 0$).
- $r$ est la **résistance interne**, en ohms : $-r$ est le coefficient directeur de la droite.

**Déterminer $r$.** Avec deux points de la droite : $r = \dfrac{U_1 - U_2}{I_2 - I_1}$.

**Modèle équivalent.** La pile se comporte comme un générateur **idéal** de tension $E$ en série avec un conducteur ohmique de résistance $r$. Un générateur idéal de tension garde la même tension quelle que soit l’intensité ($r = 0$).

## 3. Intensité de court-circuit
Si on relie les deux bornes par un fil, $U_{PN} = 0$ et l’intensité est maximale :

$$I_{cc} = \frac Er$$

Une pile usagée a une f.é.m. presque normale, mais une grande résistance interne : elle semble bonne au voltmètre et ne fait pas briller une lampe.

> Une batterie de voiture a une résistance interne d’environ 0,01 Ω : en court-circuit, elle débiterait plus de 1 000 A. Le métal fond et l’acide peut être projeté : ne jamais relier ses bornes.

## 4. Loi de Pouillet
Un générateur $(E, r)$ alimente un conducteur ohmique de résistance $R$. La tension est la même aux bornes des deux dipôles : $E - rI = RI$, donc

$$I = \frac{E}{R + r}$$

**Loi de Pouillet.** Dans un circuit série formé de générateurs en concordance et de conducteurs ohmiques, l’intensité est le quotient de la somme des f.é.m. par la somme de **toutes** les résistances, y compris les résistances internes :

$$I = \frac{\sum E}{\sum R}$$

[[pouillet]]

## 5. Point de fonctionnement
Quand on relie une pile à un dipôle récepteur, l’intensité et la tension vérifient à la fois les deux caractéristiques. Le **point de fonctionnement** est le point d’**intersection** des deux courbes tracées dans le même repère. Cette méthode graphique fonctionne avec une lampe, dont la caractéristique n’est pas une droite.

[[fonctionnement]]

## 6. Association de générateurs en série
**En concordance** (la borne + de l’un reliée à la borne − du suivant) : les f.é.m. et les résistances internes s’ajoutent.

$$E = E_1 + E_2 \qquad r = r_1 + r_2$$

**En opposition** (bornes de même nom reliées) : $E = \lvert E_1 - E_2\rvert$ et $r = r_1 + r_2$. Le courant sort de la borne + du générateur qui a la plus grande f.é.m.

Des générateurs **identiques** peuvent aussi être placés en **dérivation** : la f.é.m. reste $E$, la résistance interne devient $\dfrac rn$, et l’ensemble dure plus longtemps. On monte ainsi les batteries et les panneaux solaires d’une installation.

## 7. Quelques générateurs
| Générateur | Énergie transformée en énergie électrique | Remarque |
|---|---|---|
| **pile** | énergie chimique | non rechargeable, à déposer dans un point de collecte |
| **accumulateur** (batterie) | énergie chimique | rechargeable ; capacité en Ah |
| **photopile** | énergie lumineuse | tension d’une cellule : environ 0,6 V |
| **alternateur, dynamo** | énergie mécanique | centrales, éoliennes, vélo |

## 8. Erreurs fréquentes
- Confondre $E$ et $U_{PN}$ : elles ne sont égales que si $I = 0$.
- Oublier la résistance interne dans la loi de Pouillet.
- Écrire $U_{PN} = E + rI$ : la tension **diminue** quand la pile débite.`,
  figures: {
    pile: { titre: T`Caractéristique d’une pile : $U_{PN} = 4{,}5 - 1{,}5\,I$.`, vue: [0, 1.65, 0, 5.4], l: 420, h: 280, axes: { x: 'I (A)', y: 'U_{PN} (V)', px: 0.2, py: 1 }, courbes: [[(x) => 4.5 - 1.5 * x, { c: 'r' }]], objets: [['pt', 0, 4.5, 'E', 'ne', { c: 'b' }], ['pt', 0.4, 3.9, '', 'n', { c: 'r' }], ['pt', 1.2, 2.7, '', 'n', { c: 'r' }], ['seg', 0.4, 3.9, 0.4, 2.7, { t: 1, c: 'v' }], ['seg', 0.4, 2.7, 1.2, 2.7, { t: 1, c: 'v' }], ['txt', 0.37, 3.2, '1,2 V', { c: 'v', a: 'end', s: 13 }], ['txt', 0.8, 2.35, '0,8 A', { c: 'v', s: 13 }]] },
    pouillet: { titre: T`La pile est modélisée par $E$ et $r$ ; elle alimente $R$.`, vue: [0, 10, 0, 5.4], l: 400, objets: [['rect', 1.3, 3.1, 7.4, 2.1, { t: 1, c: 'g', f: 'g', o: 0.35 }], ['dip', 'pile', 5, 4.1, 1, 4.1, 'E'], ['dip', 'R', 9, 4.1, 5, 4.1, 'r', { cote: -1 }], ['pt', 9, 4.1, 'P', 'e'], ['pt', 1, 4.1, 'N', 'o'], ['seg', 1, 4.1, 1, 1], ['seg', 9, 4.1, 9, 1], ['dip', 'R', 1, 1, 9, 1, 'R'], ['vec', 9, 3.4, 9, 2.2, 'I', { c: 'r', dx: 12 }]] },
    fonctionnement: { titre: 'Point de fonctionnement $F$ d’une lampe branchée sur la pile.', vue: [0, 1.05, 0, 5.4], l: 420, h: 280, axes: { x: 'I (A)', y: 'U (V)', px: 0.2, py: 1 }, courbes: [[(x) => 4.5 - 1.5 * x, { c: 'r', nom: 'pile', en: 0.2, dy: -10 }], [(x) => 3 * x + 7 * x * x, { c: 'b', nom: 'lampe', en: 0.33, dx: -26 }]], objets: [['pt', 0.543, 3.686, 'F', 'e', { c: 'v' }], ['seg', 0.543, 0, 0.543, 3.686, { t: 1, c: 'g' }], ['seg', 0, 3.686, 0.543, 3.686, { t: 1, c: 'g' }]] },
  },
  essentiel: [
    ['f', 'Tension aux bornes d’un générateur', T`$U_{PN} = E - rI$ (convention générateur).`],
    ['v', 'f.é.m. et résistance interne', T`$E$ : tension à vide, en volts. $r$ : résistance interne, en ohms.`],
    ['f', 'Court-circuit', T`$I_{cc} = \dfrac Er$.`],
    ['f', 'Loi de Pouillet', T`$I = \dfrac{\sum E}{\sum R}$, résistances internes comprises.`],
    ['p', 'Association en série', T`En concordance : $E = E_1 + E_2$ et $r = r_1 + r_2$.`],
  ],
  exemples: [
    X('Déterminer E et r', T`Une pile a une tension de 3,9 V quand elle débite 0,4 A et de 2,7 V quand elle débite 1,2 A. Déterminer $r$, $E$ et l’intensité de court-circuit.`,
      T`$r = \dfrac{3{,}9 - 2{,}7}{1{,}2 - 0{,}4} = \dfrac{1{,}2}{0{,}8} = 1{,}5$ Ω. ¶ $E = U + rI = 3{,}9 + 1{,}5 \times 0{,}4 = 4{,}5$ V. ¶ $I_{cc} = \dfrac{4{,}5}{1{,}5} = 3$ A.`,
      T`$r = 1{,}5$ Ω, $E = 4{,}5$ V et $I_{cc} = 3$ A.`),
    X('Appliquer la loi de Pouillet', T`La pile précédente alimente un conducteur ohmique de 7,5 Ω. Calculer l’intensité et la tension à ses bornes.`,
      T`$I = \dfrac{E}{R + r} = \dfrac{4{,}5}{7{,}5 + 1{,}5} = 0{,}5$ A. ¶ $U = RI = 7{,}5 \times 0{,}5 = 3{,}75$ V. ¶ Vérification avec la pile : $4{,}5 - 1{,}5 \times 0{,}5 = 3{,}75$ V.`,
      T`$I = 0{,}5$ A et $U = 3{,}75$ V.`),
    X('Associer des piles', T`Trois piles $(1{,}5\text{ V} ; 0{,}5\ \Omega)$ sont en série pour alimenter une résistance de 6 Ω. Calculer l’intensité. Que devient-elle si l’une des piles est montée à l’envers ?`,
      T`En concordance : $E = 3 \times 1{,}5 = 4{,}5$ V et $r = 3 \times 0{,}5 = 1{,}5$ Ω. $I = \dfrac{4{,}5}{6 + 1{,}5} = 0{,}6$ A. ¶ Une pile à l’envers : $E = 1{,}5 + 1{,}5 - 1{,}5 = 1{,}5$ V et $r$ ne change pas. $I = \dfrac{1{,}5}{7{,}5} = 0{,}2$ A.`,
      T`0,6 A, puis seulement 0,2 A : l’intensité est divisée par 3.`),
  ],
  exercices: [
    N(1, T`Une pile a une f.é.m. de 9 V et une résistance interne de 2 Ω. Quelle est la tension à ses bornes quand elle débite 0,25 A, en volts ?`, 8.5, T`$U_{PN} = 9 - 2 \times 0{,}25 = 8{,}5$ V.`, { unite: 'V', calc: () => 9 - 2 * 0.25 }),
    C(1, 'La force électromotrice d’une pile est égale à :', T`la tension à ses bornes quand elle ne débite pas ¶ la tension à ses bornes en court-circuit ¶ l’intensité maximale ¶ la résistance interne`, 0, T`Pour $I = 0$, $U_{PN} = E$.`),
    N(1, T`Une batterie $(12\text{ V} ; 0{,}02\ \Omega)$ est mise en court-circuit. Calculer l’intensité en ampères.`, 600, T`$I_{cc} = \dfrac{12}{0{,}02} = 600$ A. C’est très dangereux.`, { unite: 'A', calc: () => 12 / 0.02, tol: 1e-6 }),
    C(1, 'Quand une pile débite de plus en plus, la tension entre ses bornes :', T`augmente ¶ diminue ¶ reste constante ¶ s’inverse`, 1, T`$U_{PN} = E - rI$ est une fonction décroissante de $I$.`),
    N(2, T`Un générateur de f.é.m. 6 V et de résistance interne 1 Ω alimente deux résistances de 4 Ω et 7 Ω en série. Calculer l’intensité en ampères.`, 0.5, T`$I = \dfrac{6}{4 + 7 + 1} = 0{,}5$ A.`, { unite: 'A', calc: () => 6 / 12 }),
    N(2, T`Une pile débite 0,3 A dans une résistance de 9 Ω. Sa f.é.m. est 3 V. Calculer sa résistance interne en ohms.`, 1, T`$R + r = \dfrac EI = \dfrac{3}{0{,}3} = 10$ Ω. ¶ $r = 10 - 9 = 1$ Ω.`, { unite: 'Ω', calc: () => 3 / 0.3 - 9, tol: 1e-9 }),
    L(2, T`On relève pour un générateur :

| $I$ (A) | 0 | 0,5 | 1 | 1,5 | 2 |
|---|---|---|---|---|---|
| $U$ (V) | 12,0 | 11,6 | 11,2 | 10,8 | 10,4 |

1. Montrer que les points sont alignés et donner l’équation de la caractéristique.
2. Calculer la tension quand il débite 3,5 A.
3. Quelle résistance faut-il brancher pour qu’il débite 1,5 A ?`,
      T`Chaque fois que $I$ augmente de 0,5 A, $U$ diminue de 0,4 V : les points sont alignés. $r = \dfrac{0{,}4}{0{,}5} = 0{,}8$ Ω et $E = 12$ V : **$U = 12 - 0{,}8I$**. ¶ $U = 12 - 0{,}8 \times 3{,}5 =$ **9,2 V**. ¶ $R = \dfrac UI = \dfrac{10{,}8}{1{,}5} =$ **7,2 Ω**.`),
    L(2, T`Deux générateurs $(12\text{ V} ; 0{,}5\ \Omega)$ et $(9\text{ V} ; 1\ \Omega)$ sont montés en série avec une résistance de 4,5 Ω.

1. Calculer l’intensité s’ils sont en concordance.
2. Calculer l’intensité s’ils sont en opposition.
3. Dans ce second cas, calculer la tension aux bornes du générateur de 9 V. Que lui arrive-t-il ?`,
      T`$\sum R = 0{,}5 + 1 + 4{,}5 = 6$ Ω. En concordance : $I = \dfrac{12 + 9}{6} =$ **3,5 A**. ¶ En opposition : $I = \dfrac{12 - 9}{6} =$ **0,5 A**. ¶ Le courant **entre** par la borne + du générateur de 9 V : $U = 9 + 1 \times 0{,}5 =$ **9,5 V**. Il reçoit de l’énergie : si c’est un accumulateur, il se **recharge**.`),
    N(2, T`Une pile $(4{,}5\text{ V} ; 1{,}5\ \Omega)$ alimente deux résistances de 6 Ω montées en dérivation. Calculer l’intensité débitée par la pile, en ampères.`, 1, T`$R_e = \dfrac62 = 3$ Ω. ¶ $I = \dfrac{4{,}5}{3 + 1{,}5} = 1$ A.`, { unite: 'A', calc: () => 4.5 / (3 + 1.5) }),
    L(3, T`Une lampe a la caractéristique suivante :

| $I$ (A) | 0 | 0,1 | 0,2 | 0,3 | 0,4 |
|---|---|---|---|---|---|
| $U$ (V) | 0 | 0,5 | 1,5 | 3,0 | 5,2 |

On la branche sur une pile $(4{,}5\text{ V} ; 5\ \Omega)$.

1. Calculer la tension aux bornes de la pile pour chacune des valeurs de $I$ du tableau.
2. En déduire le point de fonctionnement.
3. La lampe porte l’indication « 3,5 V ». Brille-t-elle normalement ?`,
      T`$U = 4{,}5 - 5I$ donne successivement **4,5 ; 4,0 ; 3,5 ; 3,0 ; 2,5 V**. ¶ Les deux tensions sont égales pour $I = 0{,}3$ A : **$F(0{,}3\text{ A} ; 3{,}0\text{ V})$**. ¶ $3{,}0 < 3{,}5$ : la lampe est en **légère sous-tension**, elle brille un peu moins que la normale.`),
    L(3, T`**Problème : l’installation solaire d’une maison.** Une batterie de 12 V a une résistance interne de 0,05 Ω. Elle alimente une pompe qui se comporte comme une résistance de 2,35 Ω, au moyen de deux fils de cuivre de 20 m chacun et de section 2,5 mm² ($\rho = 1{,}7 \times 10^{-8}$ Ω·m).

1. Calculer la résistance totale des fils.
2. Calculer l’intensité et la tension aux bornes de la pompe.
3. Que gagne-t-on avec des fils de section 10 mm² ? Conclure.`,
      T`Longueur totale : 40 m. $R_f = 1{,}7 \times 10^{-8} \times \dfrac{40}{2{,}5 \times 10^{-6}} =$ **0,272 Ω**. ¶ $I = \dfrac{12}{0{,}05 + 0{,}272 + 2{,}35} = \dfrac{12}{2{,}672} \approx$ **4,49 A** et $U = 2{,}35 \times 4{,}49 \approx$ **10,6 V**. ¶ La section est 4 fois plus grande : $R_f = \dfrac{0{,}272}{4} = 0{,}068$ Ω. $I = \dfrac{12}{2{,}468} \approx 4{,}86$ A et $U \approx 2{,}35 \times 4{,}86 \approx$ **11,4 V**. Avec une basse tension et de longs fils, il faut des **câbles de grosse section**.`),
  ],
  questions: [
    V('Pourquoi les phares d’une voiture faiblissent-ils quand on démarre le moteur ?', T`Le démarreur demande une très grande intensité : la tension aux bornes de la batterie, $E - rI$, diminue nettement.`),
    V('Comment reconnaître une pile usagée avec un voltmètre ?', 'Il faut mesurer la tension pendant que la pile débite dans une lampe : si la tension s’effondre, sa résistance interne est devenue grande.'),
    V('Pourquoi ne faut-il pas jeter les piles dans la nature ?', 'Elles contiennent des métaux et des produits toxiques qui polluent le sol et l’eau. On les dépose dans un point de collecte.'),
    V('Quel est l’intérêt de monter deux batteries identiques en dérivation ?', 'La tension ne change pas, mais chacune ne fournit que la moitié de l’intensité : l’installation fonctionne deux fois plus longtemps.'),
  ],
  quiz: [
    Q(T`La tension aux bornes d’une pile qui débite est :`, T`$E + rI$ ¶ $E - rI$ ¶ $rI - E$ ¶ $\dfrac Er$`, 1, 'La résistance interne provoque une chute de tension.'),
    Q('La caractéristique d’un dipôle actif :', T`passe par l’origine ¶ ne passe pas par l’origine ¶ est toujours horizontale ¶ est un cercle`, 1, 'La tension à vide n’est pas nulle.'),
    Q('Quatre piles de 1,5 V en série et en concordance donnent une f.é.m. de :', T`1,5 V ¶ 3 V ¶ 4,5 V ¶ 6 V`, 3, T`$4 \times 1{,}5 = 6$ V.`),
    Q(T`Une pile $(6\text{ V} ; 2\ \Omega)$ alimente une résistance de 10 Ω. L’intensité est :`, T`0,6 A ¶ 3 A ¶ 0,5 A ¶ 12 A`, 2, T`$\dfrac{6}{10 + 2} = 0{,}5$ A.`),
    Q('Une photopile transforme :', T`l’énergie chimique en énergie électrique ¶ l’énergie lumineuse en énergie électrique ¶ l’énergie électrique en énergie lumineuse ¶ la chaleur en énergie chimique`, 1, 'C’est la DEL qui fait l’inverse.'),
  ],
  controles: [
    ['point de fonctionnement de la figure', () => { const i = (-4.5 + Math.sqrt(4.5 ** 2 + 4 * 7 * 4.5)) / 14; return [i, 0.543, 0.001]; }],
    ['tension du point', () => [4.5 - 1.5 * 0.543, 3.686, 0.001]],
    ['fils de la pompe', () => [(1.7e-8 * 40) / 2.5e-6, 0.272, 1e-6]],
    ['tension avec gros fils', () => [(2.35 * 12) / 2.468, 11.4, 0.05]],
  ],
});
