// Physique Première S, P4 : calorimétrie. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-1ere-s:P4', {
  source: physique('chapitre sur la calorimétrie'),
  objectifs: T`
Expliquer la transformation d’énergie mécanique en chaleur à l’échelle des particules.
Distinguer conduction, convection et rayonnement.
Calculer une quantité de chaleur lors d’un échauffement ou d’un changement d’état.
Écrire un bilan thermique dans un calorimètre.
Estimer une chaleur de réaction à partir des énergies de liaison.`,
  prerequis: T`
Énergie mécanique et frottements (chapitre P3).
États de la matière et changements d’état.
Équation de réaction et quantité de matière.`,
  cours: T`
## 1. De l’énergie mécanique à la chaleur
Quand on se frotte les mains, elles chauffent ; après un long freinage, les freins d’un car sont brûlants. L’énergie mécanique perdue par le système se retrouve sous forme d’**énergie thermique**.

**À l’échelle des particules.** Les atomes et les molécules d’un corps sont en agitation permanente et désordonnée. La **température** mesure cette agitation. Chauffer un corps, c’est augmenter l’agitation de ses particules, ou bien les séparer les unes des autres lors d’un changement d’état.

**Chaleur et température** ne sont pas synonymes. La **chaleur** $Q$ est une énergie transférée d’un corps chaud vers un corps froid ; elle se mesure en **joules**. La **température** repère l’état d’un corps ; elle se mesure en degrés Celsius (°C) ou en kelvins (K), avec $T = \theta + 273$. Une **variation** de température a la même valeur en °C et en K.

## 2. Les trois modes de transfert
| Mode | Mécanisme | Exemple |
|---|---|---|
| **Conduction** | l’agitation se transmet de proche en proche, sans déplacement de matière | la cuillère en métal qui chauffe dans la marmite |
| **Convection** | un fluide chaud, moins dense, monte et emporte l’énergie | l’air chaud qui s’élève au-dessus du sol |
| **Rayonnement** | l’énergie se propage comme la lumière, même dans le vide | le Soleil qui chauffe la peau |

Les métaux conduisent bien la chaleur ; l’air immobile, le bois, la paille et la laine sont des **isolants**. Un canari garde l’eau fraîche pour une autre raison : l’eau qui suinte à travers la terre cuite **s’évapore** et prélève de l’énergie à l’eau restante.

## 3. Échauffer un corps
**Loi.** Pour faire passer une masse $m$ d’un corps de la température $\theta_i$ à la température $\theta_f$, sans changement d’état, la quantité de chaleur échangée est :

$$Q = m\,c\,(\theta_f - \theta_i)$$

- $Q$ en joules, $m$ en kg ;
- $c$ est la **capacité thermique massique** du corps, en J·kg⁻¹·K⁻¹ : c’est l’énergie nécessaire pour élever de 1 °C la température de 1 kg de ce corps.
- $Q > 0$ si le corps **reçoit** de la chaleur, $Q < 0$ s’il en **cède**.

| Corps | $c$ (J·kg⁻¹·K⁻¹) | Corps | $c$ (J·kg⁻¹·K⁻¹) |
|---|---|---|---|
| eau liquide | 4 185 | aluminium | 900 |
| glace | 2 100 | fer | 460 |
| vapeur d’eau | 1 900 | cuivre | 390 |
| huile | 2 000 | plomb | 130 |

L’eau a une capacité thermique très grande : l’océan se réchauffe et se refroidit lentement, ce qui adoucit le climat de Dakar.

**Capacité thermique d’un objet** : $C = mc$, en J/K. **Valeur en eau** $\mu$ : masse d’eau qui aurait la même capacité thermique, $\mu = \dfrac{C}{c_{eau}}$.

## 4. Changer d’état
Pendant le changement d’état d’un corps pur, sous pression constante, la température **reste constante** : l’énergie reçue sert à écarter les particules.

$$Q = m\,L$$

$L$ est la **chaleur latente massique** de changement d’état, en J/kg. Pour l’eau, sous la pression normale :
- fusion à 0 °C : $L_f = 3{,}34 \times 10^{5}$ J/kg ;
- vaporisation à 100 °C : $L_v = 2{,}26 \times 10^{6}$ J/kg.

La fusion et la vaporisation **consomment** de la chaleur ; la solidification et la liquéfaction en **libèrent** autant : on compte alors $-mL$.

[[chauffage]]

## 5. Le calorimètre et la méthode des mélanges
Un **calorimètre** est un récipient isolé (enceinte **adiabatique**) : les échanges de chaleur avec l’extérieur y sont négligeables.

[[calorimetre]]

**Principe.** Quand on mélange des corps de températures différentes dans un calorimètre, ils arrivent à une même température d’**équilibre** $\theta_e$. La chaleur cédée par les corps chauds est reçue par les corps froids :

$$Q_1 + Q_2 + \cdots + Q_n = 0$$

Chaque terme s’écrit $m_i c_i(\theta_e - \theta_i)$, sans oublier le calorimètre lui-même : $C_{cal}(\theta_e - \theta_{cal})$.

**Utilisation.** On connaît toutes les grandeurs sauf une : température d’équilibre, capacité thermique massique d’un métal, chaleur latente, capacité du calorimètre…

**Cas d’un glaçon.** On ne sait pas toujours à l’avance si toute la glace fond. On compare :
1. la chaleur que l’eau peut céder en descendant à 0 °C ;
2. la chaleur nécessaire pour amener la glace à 0 °C, puis pour la fondre entièrement.

Si la première est plus grande, tout fond et $\theta_e > 0$ °C. Sinon, il reste de la glace et $\theta_e = 0$ °C.

## 6. Chaleur de réaction
Une réaction chimique casse des liaisons et en forme d’autres. **Rompre** une liaison demande de l’énergie ; **former** une liaison en libère. L’énergie de liaison $D$ est l’énergie nécessaire pour rompre une mole de liaisons, à l’état gazeux. Pour une réaction entre gaz :

$$E = \sum D(\text{liaisons rompues}) - \sum D(\text{liaisons formées})$$

- $E < 0$ : le milieu réactionnel cède de la chaleur, la réaction est **exothermique** ;
- $E > 0$ : il en reçoit, la réaction est **endothermique** ;
- $E \approx 0$ : réaction **athermique**.

La **chaleur de combustion** d’un combustible est la chaleur dégagée par la combustion complète d’une mole, ou d’un kilogramme (pouvoir calorifique) : environ 50 MJ/kg pour le butane, 30 MJ/kg pour le charbon de bois et 15 MJ/kg pour le bois sec.

## 7. Erreurs fréquentes
- Écrire $\theta_i - \theta_f$ : la variation est toujours « final moins initial ».
- Garder la masse en grammes.
- Oublier le calorimètre dans le bilan.
- Appliquer $Q = mc\Delta\theta$ pendant un changement d’état.
- Utiliser la même valeur de $c$ pour la glace et pour l’eau.`,
  figures: {
    chauffage: { titre: 'Température de 1 kg d’eau, prise à −20 °C, en fonction de la chaleur reçue.', vue: [0, 3200, -40, 140], l: 440, h: 260, axes: { x: 'Q (kJ)', y: 'θ (°C)', px: 500, py: 40 }, objets: [['poly', [[0, -20], [42, 0], [376, 0], [794.5, 100], [3054.5, 100], [3150, 140]], { c: 'r', ouvert: true, e: 2.6 }], ['txt', 250, 20, 'fusion', { c: 'b', s: 13 }], ['txt', 1950, 113, 'vaporisation', { c: 'b', s: 13 }], ['txt', 700, 50, 'eau liquide', { c: 'n', s: 13, a: 'start' }]] },
    calorimetre: { titre: 'Un calorimètre et ses accessoires.', vue: [-0.4, 11, 0, 6.6], l: 410, objets: [['rect', 1.6, 0.4, 5, 4.6, { f: 'g', c: 'n' }], ['rect', 2.2, 1, 3.8, 4, { f: 'w', c: 'n' }], ['rect', 2.2, 1, 3.8, 2.4, { f: 'b', c: 'b' }], ['rect', 1.4, 5, 5.4, 0.45, { f: 'o', c: 'n' }], ['seg', 3.2, 6.3, 3.2, 1.8, { c: 'r', e: 3 }], ['seg', 5, 6.3, 5, 1.6, { c: 'n', e: 2 }], ['seg', 4.5, 1.6, 5.5, 1.6, { c: 'n', e: 2 }], ['txt', 7.4, 5.9, 'agitateur', { s: 13, a: 'start' }], ['seg', 5.1, 5.9, 7.3, 5.9, { c: 'g', e: 1.2 }], ['txt', 7.4, 5.2, 'couvercle', { s: 13, a: 'start' }], ['seg', 6.8, 5.2, 7.3, 5.2, { c: 'g', e: 1.2 }], ['txt', 7.4, 4.2, 'paroi isolante', { s: 13, a: 'start' }], ['seg', 6.4, 4.2, 7.3, 4.2, { c: 'g', e: 1.2 }], ['txt', 7.4, 2.4, 'eau', { s: 13, a: 'start' }], ['seg', 5.6, 2.4, 7.3, 2.4, { c: 'g', e: 1.2 }], ['txt', 2.6, 6, 'thermomètre', { s: 13, a: 'end' }], ['seg', 2.7, 6, 3.1, 6, { c: 'g', e: 1.2 }]] },
  },
  essentiel: [
    ['f', 'Échauffement', T`$Q = mc(\theta_f - \theta_i)$, avec $c$ en J·kg⁻¹·K⁻¹.`],
    ['f', 'Changement d’état', T`$Q = mL$, à température constante pour un corps pur.`],
    ['v', 'Transferts', 'Conduction (de proche en proche), convection (par un fluide en mouvement), rayonnement (même dans le vide).'],
    ['p', 'Bilan dans un calorimètre', T`$\sum Q_i = 0$, calorimètre compris.`],
    ['f', 'Valeur en eau', T`$\mu = \dfrac{C}{c_{eau}}$.`],
    ['p', 'Chaleur de réaction', T`$E = \sum D(\text{rompues}) - \sum D(\text{formées})$ ; exothermique si $E < 0$.`],
  ],
  exemples: [
    X('Chauffer l’eau du thé', T`On chauffe 500 g d’eau de 25 °C à 100 °C dans une théière en aluminium de 200 g. Calculer la chaleur nécessaire.`,
      T`Eau : $Q_1 = 0{,}500 \times 4185 \times (100 - 25) \approx 156938$ J. ¶ Théière : $Q_2 = 0{,}200 \times 900 \times 75 = 13500$ J. ¶ Total : $Q = 156938 + 13500 = 170438$ J.`,
      T`$Q \approx 170$ kJ, dont plus de 90 % pour l’eau.`),
    X('Capacité thermique d’un calorimètre', T`Un calorimètre contient 200 g d’eau à 20 °C. On ajoute 150 g d’eau à 70 °C. La température d’équilibre est 40 °C. Calculer la capacité thermique du calorimètre.`,
      T`Eau chaude : $Q_1 = 0{,}150 \times 4185 \times (40 - 70) \approx -18833$ J. ¶ Eau froide : $Q_2 = 0{,}200 \times 4185 \times (40 - 20) = 16740$ J. ¶ Calorimètre : $Q_3 = C \times (40 - 20) = 20C$. ¶ $Q_1 + Q_2 + Q_3 = 0$ donc $20C = 18833 - 16740 = 2093$ et $C \approx 105$ J/K.`,
      T`$C \approx 105$ J/K, soit une valeur en eau d’environ 25 g.`),
    X('Le glaçon fond-il entièrement ?', T`On place un glaçon de 50 g à −10 °C dans 200 g d’eau à 30 °C (calorimètre de capacité négligeable). Déterminer l’état final.`,
      T`Pour amener la glace à 0 °C : $0{,}050 \times 2100 \times 10 = 1050$ J ; pour la fondre : $0{,}050 \times 3{,}34 \times 10^{5} = 16700$ J ; total 17 750 J. ¶ L’eau peut céder, jusqu’à 0 °C : $0{,}200 \times 4185 \times 30 = 25110$ J. C’est plus que 17 750 J : tout fond. ¶ Bilan : $17750 + 0{,}050 \times 4185 \times \theta_e + 0{,}200 \times 4185 \times (\theta_e - 30) = 0$. ¶ $1046{,}25\,\theta_e = 25110 - 17750 = 7360$, donc $\theta_e \approx 7{,}0$ °C.`,
      'Il ne reste que de l’eau liquide (250 g), à environ 7,0 °C.'),
    X('Une réaction exothermique', T`Énergies de liaison : H–H, 436 kJ/mol ; Cl–Cl, 242 kJ/mol ; H–Cl, 431 kJ/mol. Calculer l’énergie échangée lors de la réaction H₂ + Cl₂ → 2 HCl (gaz).`,
      T`Liaisons rompues : une H–H et une Cl–Cl, soit $436 + 242 = 678$ kJ. ¶ Liaisons formées : deux H–Cl, soit $2 \times 431 = 862$ kJ. ¶ $E = 678 - 862 = -184$ kJ.`,
      T`$E = -184$ kJ pour une mole de dichlore : la réaction est exothermique.`),
  ],
  exercices: [
    N(1, 'Calculer la chaleur, en kilojoules, nécessaire pour élever de 20 °C la température de 2 kg de cuivre (c = 390 J·kg⁻¹·K⁻¹).', 15.6, T`$Q = 2 \times 390 \times 20 = 15600$ J, soit 15,6 kJ.`, { unite: 'kJ', calc: () => (2 * 390 * 20) / 1000, tol: 1e-6 }),
    C(1, 'La chaleur du Soleil arrive sur la Terre par :', 'conduction ¶ convection ¶ rayonnement ¶ ébullition', 2, 'Entre le Soleil et la Terre il y a presque le vide : seul le rayonnement peut le traverser.'),
    C(1, 'Pendant la fusion de la glace pure, la température :', 'augmente ¶ diminue ¶ reste à 0 °C ¶ atteint 100 °C', 2, 'La chaleur reçue sert à changer d’état : la température ne varie pas.'),
    N(1, T`Quelle chaleur, en kilojoules, faut-il fournir pour fondre 300 g de glace prise à 0 °C ? ($L_f = 3{,}34 \times 10^{5}$ J/kg)`, 100.2, T`$Q = mL_f = 0{,}300 \times 3{,}34 \times 10^{5} = 100200$ J, soit 100,2 kJ.`, { unite: 'kJ', calc: () => 0.3 * 334, tol: 0.05 }),
    N(1, 'Un bloc de fer de 500 g cède 9 200 J en se refroidissant. De combien de degrés sa température a-t-elle baissé ? (c = 460 J·kg⁻¹·K⁻¹)', 40, T`$\Delta\theta = \dfrac{9200}{0{,}500 \times 460} = \dfrac{9200}{230} = 40$ °C.`, { unite: '°C', calc: () => 9200 / 230 }),
    N(2, 'On mélange 300 g d’eau à 15 °C et 100 g d’eau à 75 °C. En négligeant le calorimètre, calculer la température d’équilibre en °C.', 30, T`$0{,}300 \times (\theta_e - 15) + 0{,}100 \times (\theta_e - 75) = 0$ (on divise par $c$). ¶ $0{,}4\,\theta_e = 4{,}5 + 7{,}5 = 12$, donc $\theta_e = 30$ °C.`, { unite: '°C', calc: () => (300 * 15 + 100 * 75) / 400 }),
    L(2, T`On sort d’une eau bouillante (100 °C) un cylindre métallique de 250 g et on le plonge dans un calorimètre qui contient 400 g d’eau à 20 °C. La capacité thermique du calorimètre est 120 J/K et la température finale est 24,0 °C.

1. Calculer la chaleur reçue par l’eau, puis par le calorimètre.
2. En déduire la capacité thermique massique du métal.
3. De quel métal peut-il s’agir ?`,
      T`Eau : $0{,}400 \times 4185 \times 4{,}0 =$ **6 696 J** ; calorimètre : $120 \times 4{,}0 =$ **480 J**. ¶ Le métal cède $6696 + 480 = 7176$ J : $0{,}250 \times c \times (100 - 24{,}0) = 7176$, donc $c = \dfrac{7176}{19} \approx$ **378 J·kg⁻¹·K⁻¹**. ¶ La valeur est proche de 390 : c’est sans doute du **cuivre**.`),
    N(2, 'Un réchaud électrique de 1 500 W chauffe 2 kg d’eau de 30 °C à 100 °C. En supposant qu’il n’y a aucune perte, calculer la durée en secondes (arrondir à l’unité ; c = 4 185 J·kg⁻¹·K⁻¹).', 391, T`$Q = 2 \times 4185 \times 70 = 585900$ J. ¶ $\Delta t = \dfrac{585900}{1500} \approx 391$ s, soit environ 6 min 30 s.`, { unite: 's', tol: 1, calc: () => (2 * 4185 * 70) / 1500 }),
    N(2, T`Un car de 10 tonnes roulant à 20 m/s freine jusqu’à l’arrêt. Toute l’énergie échauffe les disques de frein en fer, de masse totale 100 kg. De combien de degrés s’échauffent-ils ? (c = 460 J·kg⁻¹·K⁻¹ ; arrondir à l’unité)`, 43, T`$E_c = \dfrac12 \times 10000 \times 20^2 = 2 \times 10^{6}$ J. ¶ $\Delta\theta = \dfrac{2 \times 10^{6}}{100 \times 460} \approx 43$ °C.`, { unite: '°C', tol: 1, calc: () => 2e6 / 46000 }),
    L(2, T`Énergies de liaison en kJ/mol : C–H, 413 ; O=O, 498 ; C=O (dans CO₂), 804 ; O–H, 463. On étudie la combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O (tous les corps sont gazeux).

1. Compter les liaisons rompues et les liaisons formées.
2. Calculer l’énergie échangée pour une mole de méthane.
3. Quelle énergie dégage la combustion de 80 g de méthane ? ($M = 16$ g/mol)`,
      T`Rompues : 4 C–H et 2 O=O. Formées : 2 C=O et 4 O–H. ¶ $E = (4 \times 413 + 2 \times 498) - (2 \times 804 + 4 \times 463) = 2648 - 3460 =$ **−812 kJ** : réaction exothermique. ¶ $n = \dfrac{80}{16} = 5{,}0$ mol ; énergie dégagée : $5{,}0 \times 812 =$ **4 060 kJ**.`),
    L(3, T`Un calorimètre de capacité 150 J/K contient 200 g d’eau à 40 °C. On y introduit 150 g de glace à 0 °C.

1. Quelle chaleur peuvent céder l’eau et le calorimètre en se refroidissant jusqu’à 0 °C ?
2. Quelle chaleur faut-il pour fondre toute la glace ?
3. En déduire la température finale et la masse de glace restante.`,
      T`$(0{,}200 \times 4185 + 150) \times 40 = 987 \times 40 =$ **39 480 J**. ¶ $0{,}150 \times 3{,}34 \times 10^{5} =$ **50 100 J**. ¶ $39480 < 50100$ : toute la glace ne fond pas, donc $\theta_e =$ **0 °C**. Masse fondue : $\dfrac{39480}{3{,}34 \times 10^{5}} \approx 0{,}118$ kg. Il reste $150 - 118 \approx$ **32 g** de glace.`),
    L(3, T`**Problème : économiser le combustible.** Une famille porte chaque jour 8 L d’eau de 25 °C à 100 °C. Pouvoir calorifique : charbon de bois 30 MJ/kg, butane 50 MJ/kg. Rendement : fourneau traditionnel 15 %, foyer amélioré 30 %, réchaud à gaz 55 %.

1. Calculer l’énergie utile quotidienne, en MJ.
2. Calculer la masse de charbon nécessaire avec chaque fourneau.
3. Calculer la masse de butane nécessaire.
4. Combien de charbon le foyer amélioré économise-t-il en 30 jours ?`,
      T`$Q = 8 \times 4185 \times 75 = 2511000$ J, soit environ **2,5 MJ**. ¶ Traditionnel : $\dfrac{2{,}511}{0{,}15 \times 30} \approx$ **0,56 kg** ; amélioré : $\dfrac{2{,}511}{0{,}30 \times 30} \approx$ **0,28 kg**. ¶ Butane : $\dfrac{2{,}511}{0{,}55 \times 50} \approx$ **0,091 kg**, soit 91 g. ¶ Économie : $0{,}279 \times 30 \approx$ **8,4 kg** de charbon par mois, donc autant d’arbres préservés.`),
    N(3, T`On fait passer 20 g de vapeur d’eau à 100 °C dans 400 g d’eau à 20 °C (calorimètre négligeable). Calculer la température finale en °C, arrondie à l’unité ($L_v = 2{,}26 \times 10^{6}$ J/kg ; $c = 4185$ J·kg⁻¹·K⁻¹).`, 50, T`Liquéfaction : la vapeur cède $0{,}020 \times 2{,}26 \times 10^{6} = 45200$ J. ¶ Puis l’eau formée se refroidit : elle cède $0{,}020 \times 4185 \times (100 - \theta)$. ¶ L’eau froide reçoit $0{,}400 \times 4185 \times (\theta - 20)$. ¶ $1674\theta - 33480 = 45200 + 8370 - 83{,}7\theta$, donc $\theta = \dfrac{87050}{1757{,}7} \approx 50$ °C.`, { unite: '°C', tol: 1, calc: () => (45200 + 8370 + 33480) / (1674 + 83.7) }),
  ],
  questions: [
    V('Pourquoi un métal paraît-il plus froid que le bois, dans la même pièce ?', 'Ils sont à la même température, mais le métal conduit mieux la chaleur : il prélève plus vite l’énergie de la main.'),
    V('Pourquoi une brûlure par la vapeur est-elle plus grave qu’une brûlure par l’eau bouillante ?', 'La vapeur cède d’abord sa chaleur de liquéfaction, très grande, puis la chaleur de l’eau formée à 100 °C.'),
    V('Que signifie « adiabatique » ?', 'Qui n’échange pas de chaleur avec l’extérieur.'),
    V('Peut-on fournir de la chaleur à un corps sans que sa température augmente ?', 'Oui, pendant un changement d’état : l’énergie sert à séparer les particules.'),
  ],
  quiz: [
    Q('La capacité thermique massique s’exprime en :', 'J/kg ¶ J·kg⁻¹·K⁻¹ ¶ J/K ¶ W', 1, 'C’est l’énergie par kilogramme et par kelvin.'),
    Q('Deux corps de températures différentes sont mis en contact. La chaleur passe :', 'du plus lourd au plus léger ¶ du plus froid au plus chaud ¶ du plus chaud au plus froid ¶ du plus grand au plus petit', 2, 'Jusqu’à l’équilibre thermique.'),
    Q('Dans un calorimètre parfait, la somme des quantités de chaleur échangées est :', 'positive ¶ négative ¶ nulle ¶ égale à la température finale', 2, 'Ce que les uns cèdent, les autres le reçoivent.'),
    Q('La chaleur nécessaire pour vaporiser une masse $m$ de liquide à sa température d’ébullition est :', T`$mc\Delta\theta$ ¶ $mL_v$ ¶ $mL_f$ ¶ $\dfrac{L_v}{m}$`, 1, 'La température reste constante : on utilise la chaleur latente.'),
    Q('Une réaction qui dégage de la chaleur est dite :', 'endothermique ¶ exothermique ¶ athermique ¶ adiabatique', 1, 'Exo : vers l’extérieur.'),
    Q('Rompre une liaison chimique :', 'libère de l’énergie ¶ demande de l’énergie ¶ ne change rien ¶ est impossible', 1, 'C’est la formation d’une liaison qui libère de l’énergie.'),
  ],
  controles: [
    ['calorimètre', () => [(0.15 * 4185 * 30 - 0.2 * 4185 * 20) / 20, 105, 1]],
    ['glaçon', () => [7360 / 1046.25, 7, 0.05]],
    ['métal', () => [7176 / 19, 378, 1]],
    ['méthane', () => [4 * 413 + 2 * 498 - 2 * 804 - 4 * 463, -812, 0.01]],
    ['glace restante', () => [150 - 39480 / 334, 32, 0.5]],
  ],
});
