// SVT Première S, L14 : la ration alimentaire. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L14', {
  source: programme('Première S2', 'thème 5, ration alimentaire équilibrée, malnutrition'),
  objectifs: T`
Définir une ration équilibrée et ses règles.
Établir et critiquer une ration à partir d’une table.
Adapter la ration à l’âge, à l’activité et à l’état physiologique.
Décrire la malnutrition et proposer des moyens de prévention.`,
  prerequis: T`
Groupes d’aliments et valeur énergétique (leçon L8).
Dépenses et besoins (leçon L13).`,
  cours: T`
## 1. Qu’est-ce qu’une ration alimentaire ?
**Définition.** La **ration alimentaire** est la quantité d’aliments consommée par une personne en **24 h**. Elle est **équilibrée** quand elle couvre exactement, en quantité et en qualité, les besoins en énergie et en matière.

On distingue la **ration d’entretien** (adulte au repos ou peu actif), la **ration de travail**, la **ration de croissance** et celle de la femme enceinte ou allaitante.

## 2. L’équilibre quantitatif
$$\text{énergie apportée} = \text{énergie dépensée}$$

- apport < dépense : amaigrissement, fatigue ;
- apport > dépense : prise de masse, puis **obésité**.

**Indice de masse corporelle** (adulte) : $\text{IMC} = \dfrac{m}{T^2}$, avec $m$ en kg et $T$ en m. Entre 18,5 et 25, la corpulence est normale ; au-dessus de 30, on parle d’obésité. Chez l’enfant et l’adolescent, on utilise des courbes selon l’âge.

## 3. L’équilibre qualitatif
[[parts]]

| Règle | Valeur conseillée |
|---|---|
| Part de l’énergie venant des glucides | 50 à 55 % |
| Part venant des lipides | 30 à 35 % |
| Part venant des protides | 12 à 15 % |
| Protides animaux / végétaux | au moins un tiers d’origine animale, ou association céréale et légumineuse |
| Rapport calcium / phosphore | 0,8 à 1 |
| Eau | 2,5 L ou plus, dont la moitié en boissons |
| Fruits, légumes | à chaque repas (vitamines, fibres) |

**Répartition dans la journée** : petit-déjeuner 25 %, déjeuner 40 %, goûter 5 %, dîner 30 %.

## 4. Calculer une ration
**Méthode**
1. Relever la masse de chaque aliment.
2. Utiliser une **table de composition** (pour 100 g) pour calculer les glucides, les lipides et les protides.
3. Faire les totaux, puis calculer l’énergie : 17, 38 et 17 kJ par gramme.
4. Comparer aux besoins et corriger.

| Pour 100 g | Protides (g) | Lipides (g) | Glucides (g) | Énergie (kJ) |
|---|---|---|---|---|
| Riz sec | 7 | 1 | 78 | 1 483 |
| Mil | 10 | 4 | 70 | 1 512 |
| Pain | 8 | 1 | 55 | 1 109 |
| Poisson | 18 | 5 | 0 | 496 |
| Niébé sec | 24 | 2 | 60 | 1 504 |
| Huile | 0 | 100 | 0 | 3 800 |
| Lait entier | 3,3 | 3,5 | 5 | 274 |
| Mangue | 0,6 | 0,2 | 15 | 273 |
| Sucre | 0 | 0 | 100 | 1 700 |

**Exemple : une part de thiéboudienne** (120 g de riz, 100 g de poisson, 25 g d’huile, 150 g de légumes comptés pour 9 g de glucides et 2 g de protides).

| | Protides | Lipides | Glucides |
|---|---|---|---|
| Riz 120 g | 8,4 | 1,2 | 93,6 |
| Poisson 100 g | 18 | 5 | 0 |
| Huile 25 g | 0 | 25 | 0 |
| Légumes | 2 | 0 | 9 |
| **Total** | **28,4** | **31,2** | **102,6** |

$$E = 17 \times (28{,}4 + 102{,}6) + 38 \times 31{,}2 = 2227 + 1185{,}6 \approx 3413\ \text{kJ}$$

C’est un plat complet : protéines du poisson, énergie du riz, légumes. Il faut surtout **mesurer l’huile et le sel**, et ajouter un fruit.

## 5. Adapter la ration
| Personne | Besoin particulier |
|---|---|
| Nourrisson | lait maternel seul jusqu’à **6 mois**, puis aliments de complément enrichis |
| Adolescent | énergie, protides, **calcium** |
| Femme enceinte, allaitante | fer, acide folique, calcium, protides, énergie |
| Sportif, travailleur de force | glucides, eau, sels minéraux |
| Personne âgée | moins d’énergie, mais autant de protides et de calcium |
| Diabétique | sucres rapides limités, repas réguliers, selon l’avis du médecin |

## 6. La malnutrition
[[balance]]

- **Sous-alimentation** : manque d’énergie. Chez l’enfant, le **marasme** : amaigrissement extrême.
- **Carence en protides** : le **kwashiorkor**, souvent au moment du sevrage : ventre gonflé, œdèmes, cheveux décolorés, apathie.
- **Carences spécifiques** : anémie (fer), goitre (iode), cécité nocturne (vitamine A), rachitisme (vitamine D).
- **Suralimentation** : obésité, diabète de type 2, **hypertension** (excès de sel), maladies du cœur.

**Prévention** : allaitement, bouillies enrichies (mil, niébé, arachide, poudre de poisson), sel iodé, jardins potagers, surveillance de la croissance au poste de santé, activité physique.

## 7. Erreurs fréquentes
- Croire qu’un repas cher est un repas équilibré : le niébé et les feuilles locales sont riches et bon marché.
- Oublier l’huile de cuisson dans le calcul.
- Additionner des masses de nutriments au lieu de pourcentages d’**énergie**.`,
  figures: {
    parts: { titre: 'Répartition conseillée de l’énergie d’une ration.', vue: [-8.4, 8.4, -4.4, 4.4], l: 380, objets: [...[[0, 0.53, '#fde68a'], [0.53, 0.86, '#fdba74'], [0.86, 1, '#fca5a5']].map(([a, b, f]) => ['poly', [[0, 0], ...Array.from({ length: 25 }, (_, i) => { const t = Math.PI / 2 - 2 * Math.PI * (a + ((b - a) * i) / 24); return [3.6 * Math.cos(t), 3.6 * Math.sin(t)]; })], { f, c: 'n' }]), ['txt', 1.7, -0.2, '53 %', { s: 15 }], ['txt', -1.9, -0.6, '33 %', { s: 15 }], ['txt', -0.95, 2.4, '14 %', { s: 14 }], ['txt', 3.9, 1.2, 'glucides', { s: 14, a: 'start' }], ['txt', -3.7, -1.8, 'lipides', { s: 14, a: 'end' }], ['txt', -2.3, 3.4, 'protides', { s: 14, a: 'end' }]] },
    balance: { titre: 'Trois situations : apports et dépenses d’énergie.', vue: [-0.6, 17.4, -1.6, 5], l: 480, objets: [0, 6, 12].flatMap((x, i) => { const d = [0, 0.7, -0.7][i]; const t = [['équilibre', 'masse stable'], ['excès', 'prise de masse'], ['manque', 'amaigrissement']][i]; return [['poly', [[x + 2.4, 2.5], [x + 1.9, 0.4], [x + 2.9, 0.4]], { f: '#94a3b8', c: 'n' }], ['seg', x + 0.6, 2.5 - d, x + 4.2, 2.5 + d, { c: 'n', e: 3 }], ['bloc', x - 0.2, 2.6 - d, 1.9, 1.1, 'apport', { f: 'v', s: 12 }], ['bloc', x + 2.9, 2.6 + d, 2.1, 1.1, 'dépense', { f: 'o', s: 12 }], ['txt', x + 2.4, -0.3, t[0], { s: 14 }], ['txt', x + 2.4, -1, t[1], { s: 12, c: 'g' }]]; }) },
  },
  essentiel: [
    ['d', 'Ration alimentaire', 'Aliments consommés en 24 h ; équilibrée si elle couvre les besoins en énergie et en matière.'],
    ['p', 'Part de l’énergie', 'Glucides 50 à 55 %, lipides 30 à 35 %, protides 12 à 15 %.'],
    ['f', 'IMC', T`$\text{IMC} = \dfrac{m}{T^2}$ : normal entre 18,5 et 25 chez l’adulte.`],
    ['m', 'Analyser une ration', 'Masses, table, totaux, énergie, comparaison aux besoins, correction.'],
    ['p', 'Malnutrition', 'Marasme, kwashiorkor, carences ; obésité, diabète, hypertension.'],
  ],
  exemples: [
    X('Critiquer une ration', T`Une ration apporte 420 g de glucides, 60 g de lipides et 70 g de protides. Le besoin est de 11 500 kJ. Est-elle équilibrée ?`,
      T`Énergie : $17 \times 420 + 38 \times 60 + 17 \times 70 = 7140 + 2280 + 1190 = 10610$ kJ. ¶ Part des glucides : $\dfrac{7140}{10610} \approx 0{,}67$ ; lipides : $\dfrac{2280}{10610} \approx 0{,}21$ ; protides : $\dfrac{1190}{10610} \approx 0{,}11$.`,
      'Elle est un peu insuffisante et trop riche en glucides. On remplace une partie du riz par du poisson, du niébé et de l’arachide.'),
    X('Calculer un IMC', T`Un homme mesure 1,75 m et pèse 95 kg. Calculer son IMC et conclure.`,
      T`Carré de la taille : $1{,}75^2 = 3{,}0625$ m². ¶ $\text{IMC} = \dfrac{95}{3{,}0625} \approx 31$.`,
      'Il dépasse 30 : obésité. Une activité régulière et moins de graisses et de boissons sucrées sont conseillées, avec un suivi médical.'),
    X('Établir une ration', T`Construire les masses de nutriments d’une ration de 12 500 kJ avec 53 % de glucides, 33 % de lipides et 14 % de protides.`,
      T`Glucides : $\dfrac{0{,}53 \times 12500}{17} \approx 390$ g. ¶ Lipides : $\dfrac{0{,}33 \times 12500}{38} \approx 109$ g. ¶ Protides : $\dfrac{0{,}14 \times 12500}{17} \approx 103$ g.`,
      'Environ 390 g de glucides, 109 g de lipides et 103 g de protides.'),
  ],
  exercices: [
    C(1, 'Une ration alimentaire correspond aux aliments consommés en :', 'un repas ¶ 24 heures ¶ une semaine ¶ un mois', 1, 'C’est la définition.'),
    C(1, 'Jusqu’à 6 mois, le meilleur aliment du nourrisson est :', 'l’eau sucrée ¶ la bouillie de mil ¶ le lait maternel seul ¶ le riz', 2, 'Il est complet et apporte des anticorps.'),
    N(1, 'Calculer l’IMC d’une femme de 64 kg qui mesure 1,60 m.', 25, T`$\dfrac{64}{1{,}6^2} = \dfrac{64}{2{,}56} = 25$.`, { calc: () => 64 / 1.6 ** 2, tol: 0.05 }),
    C(1, 'Le kwashiorkor est dû surtout à un manque de :', 'sucre ¶ protides ¶ eau ¶ vitamine C', 1, 'Il apparaît souvent après le sevrage.'),
    N(1, 'Une ration de 10 000 kJ doit contenir 14 % d’énergie sous forme de protides. Combien de kJ cela représente-t-il ?', 1400, T`$0{,}14 \times 10000 = 1400$ kJ.`, { unite: 'kJ', calc: () => 1400, tol: 1e-6 }),
    N(2, 'Avec la table du cours, calculer l’énergie, en kJ, d’un petit-déjeuner : 100 g de pain, 200 g de lait et 20 g de sucre.', 1997, T`Pain : 1 109 kJ ; lait : $2 \times 274 = 548$ kJ ; sucre : $0{,}2 \times 1700 = 340$ kJ. ¶ Total : $1109 + 548 + 340 = 1997$ kJ.`, { unite: 'kJ', calc: () => 1109 + 548 + 340, tol: 1 }),
    L(2, T`Un élève mange chaque jour du pain au chocolat le matin, du riz à midi, des frites et une boisson sucrée le soir.

1. Quels groupes d’aliments manquent ?
2. Quelles conséquences peut-on craindre ?
3. Proposer une journée équilibrée avec des produits locaux, pour le même budget.`,
      T`Les aliments **bâtisseurs** (poisson, niébé, lait, œufs) et **protecteurs** (fruits, légumes). ¶ Croissance gênée, **anémie**, carence en calcium et en vitamines ; excès de sucre et de graisses : prise de masse, caries. ¶ Matin : bouillie de mil au lait caillé, mangue. Midi : riz, poisson, légumes, feuilles. Goûter : arachides grillées. Soir : niébé avec un peu d’huile et du pain, goyave ou bissap peu sucré, eau.`),
    N(2, 'Quelle masse d’huile, en grammes, apporte autant d’énergie que 200 g de riz sec (1 483 kJ pour 100 g) ? Arrondir à l’unité.', 78, T`Riz : $2 \times 1483 = 2966$ kJ. ¶ Huile : $\dfrac{2966}{38} \approx 78$ g.`, { unite: 'g', tol: 0.5, calc: () => (2 * 1483) / 38 }),
    L(2, T`Voici la composition du lait maternel et du lait de vache (pour 1 L).

| | Lait maternel | Lait de vache |
|---|---|---|
| Protides (g) | 11 | 33 |
| Lactose (g) | 70 | 48 |
| Lipides (g) | 40 | 36 |
| Anticorps humains | oui | non |

1. Calculer la valeur énergétique de chaque lait.
2. Pourquoi le lait de vache ne convient-il pas à un nouveau-né ?
3. Donner deux autres avantages de l’allaitement.`,
      T`Maternel : $17 \times 81 + 38 \times 40 = 1377 + 1520 = 2897$ kJ. Vache : $17 \times 81 + 38 \times 36 = 1377 + 1368 = 2745$ kJ. ¶ Il est **trois fois plus riche en protides** (et trop riche en sels), ce qui fatigue les reins du bébé, et pauvre en lactose ; il n’apporte pas d’**anticorps** humains. ¶ Il est toujours prêt, propre et à bonne température ; il est gratuit et protège des diarrhées.`),
    N(2, 'Une ration contient 90 g de protides, 100 g de lipides et 400 g de glucides. Quel pourcentage de l’énergie vient des lipides ? Arrondir à l’unité.', 31, T`Énergie : $17 \times 490 + 38 \times 100 = 8330 + 3800 = 12130$ kJ. ¶ $\dfrac{3800}{12130} \approx 0{,}313$ : environ 31 %.`, { unite: '%', tol: 0.5, calc: () => (100 * 3800) / (17 * 490 + 3800) }),
    N(3, 'Un repas doit apporter 4 400 kJ. Il contient 90 g de riz sec, 120 g de poisson et 200 g de mangue. Quelle masse d’huile, en grammes, faut-il ajouter ? (table du cours, arrondir à l’unité)', 51, T`Riz : $0{,}9 \times 1483 = 1334{,}7$ kJ. ¶ Poisson : $1{,}2 \times 496 = 595{,}2$ kJ. ¶ Mangue : $2 \times 273 = 546$ kJ. ¶ Total : $1334{,}7 + 595{,}2 + 546 = 2475{,}9$ kJ. ¶ Huile : $\dfrac{4400 - 2475{,}9}{38} \approx 50{,}6$ g, soit 51 g. C’est beaucoup : mieux vaut augmenter le riz ou ajouter du niébé.`, { unite: 'g', tol: 0.6, calc: () => (4400 - 0.9 * 1483 - 1.2 * 496 - 546) / 38 }),
    L(3, T`**Suivi d’un enfant au poste de santé.** Masse de Modou, comparée à la masse médiane des garçons du même âge.

| Âge (mois) | 6 | 9 | 12 | 15 | 18 | 21 | 24 |
|---|---|---|---|---|---|---|---|
| Médiane (kg) | 7,9 | 8,9 | 9,6 | 10,3 | 10,9 | 11,5 | 12,2 |
| Modou (kg) | 7,8 | 8,7 | 9,3 | 9,0 | 8,8 | 9,9 | 11,4 |

Il est sevré à 12 mois et reçoit ensuite une bouillie de mil claire. À 18 mois, il est apathique, ses pieds sont gonflés, ses cheveux deviennent roux. On lui donne alors une bouillie enrichie.

1. Décrire l’évolution de sa masse.
2. De quelle maladie souffre-t-il ? Justifier par trois signes.
3. Calculer l’écart à la médiane, en pourcentage, à 18 et à 24 mois.
4. Que doit contenir la bouillie enrichie ? Expliquer le rôle de chaque ingrédient.
5. Comment aurait-on pu éviter la maladie ?`,
      T`Croissance **normale** jusqu’à 12 mois, puis **baisse** de 9,3 à 8,8 kg entre 12 et 18 mois, puis reprise rapide jusqu’à 11,4 kg. ¶ **Kwashiorkor** : œdèmes des pieds, cheveux décolorés, apathie, après un sevrage avec une bouillie pauvre en protides. ¶ À 18 mois : $\dfrac{10{,}9 - 8{,}8}{10{,}9} \approx 0{,}19$, soit **19 %** de moins ; à 24 mois : $\dfrac{12{,}2 - 11{,}4}{12{,}2} \approx 0{,}066$, soit environ **7 %**. ¶ **Mil** : énergie ; **niébé, poudre de poisson, lait** : protides complets ; **arachide, huile** : énergie concentrée ; **fruit** : vitamines. ¶ Aliments de complément enrichis dès **6 mois** tout en poursuivant l’allaitement, sevrage **progressif**, pesée régulière.`),
  ],
  questions: [
    V('Un repas végétarien peut-il être équilibré ?', 'Oui, à condition d’associer une céréale et une légumineuse, et de surveiller le fer et la vitamine B12 si l’on ne consomme ni lait ni œufs.'),
    V('Pourquoi conseille-t-on de prendre un petit-déjeuner ?', 'Le glycogène du foie est presque épuisé après la nuit ; le petit-déjeuner évite la fatigue du milieu de matinée.'),
    V('Pourquoi faut-il limiter le sel et les bouillons en cube ?', 'L’excès de sodium favorise l’hypertension artérielle.'),
    V('Pourquoi un sirop ou une boisson gazeuse n’est-il pas un aliment intéressant ?', 'Il apporte beaucoup de sucre, donc de l’énergie, mais ni protides, ni vitamines, ni fibres.'),
  ],
  quiz: [
    Q('Dans une ration équilibrée, la plus grande part de l’énergie vient :', 'des protides ¶ des glucides ¶ des lipides ¶ des vitamines', 1, '50 à 55 %.'),
    Q('Si les apports dépassent les dépenses pendant longtemps, la masse du corps :', 'augmente ¶ diminue ¶ reste stable ¶ s’annule', 0, 'L’excès est mis en réserve sous forme de lipides.'),
    Q('Le marasme est dû :', 'à un excès de sucre ¶ à un manque global d’énergie ¶ à un virus ¶ à un excès de sel', 1, 'L’enfant est extrêmement maigre.'),
    Q('Une bonne association de protéines végétales est :', 'riz et pain ¶ mil et niébé ¶ huile et sucre ¶ mangue et goyave', 1, 'Leurs acides aminés se complètent.'),
    Q('Pour prévenir le goitre, on consomme :', 'du sel iodé ¶ du sucre ¶ de l’huile raffinée ¶ de l’eau distillée', 0, 'L’iode sert à fabriquer les hormones de la thyroïde.'),
    Q('Une femme enceinte a surtout besoin de plus de :', 'sel ¶ café ¶ fer et acide folique ¶ sucre rapide', 2, 'Pour le sang et le développement du bébé.'),
  ],
  controles: [
    ['table riz', () => [17 * 85 + 38, 1483, 0]],
    ['table mil', () => [17 * 80 + 38 * 4, 1512, 0]],
    ['table pain', () => [17 * 63 + 38, 1109, 0]],
    ['table poisson', () => [17 * 18 + 38 * 5, 496, 0]],
    ['table niébé', () => [17 * 84 + 76, 1504, 0]],
    ['table lait', () => [17 * 8.3 + 38 * 3.5, 274, 0.2]],
    ['table mangue', () => [17 * 15.6 + 38 * 0.2, 273, 0.3]],
    ['thiéboudienne', () => [17 * 131 + 38 * 31.2, 3413, 1]],
  ],
});
