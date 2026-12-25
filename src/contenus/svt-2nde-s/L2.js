// SVT Seconde S, L2 : fonctionnement et évolution de l'écosystème. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L2', {
  source: programme('Seconde S', 'leçon 2'),
  objectifs: T`
Interpréter l’influence d’un facteur du milieu : limites de tolérance, optimum, facteur limitant.
Distinguer les relations intraspécifiques et interspécifiques.
Construire un réseau trophique et des pyramides écologiques.
Calculer une productivité et un rendement écologique.
Décrire le flux d’énergie et les cycles du carbone et de l’azote.
Expliquer l’évolution progressive ou régressive d’un écosystème.`,
  prerequis: T`
Structure d’un écosystème (leçon L1).
Photosynthèse et respiration (collège).
Pourcentages et puissances de dix.`,
  cours: T`
## 1. L’influence des facteurs du milieu
### Limites de tolérance
Une espèce ne vit que dans un intervalle de valeurs de chaque facteur. Entre le minimum et le maximum se trouve l’**optimum**, où l’activité est la plus forte.

[[tolerance]]

**Exemple.** Le tilapia du Nil se développe bien entre 25 et 30 °C ; il cesse de se nourrir au-dessous de 16 °C environ et meurt au-dessous de 10 à 12 °C.

Une espèce qui supporte de larges variations d’un facteur a une grande **valence écologique**. Le facteur qui, par son insuffisance ou son excès, empêche une espèce de se développer est le **facteur limitant**. Dans le Ferlo, c’est l’eau ; au fond d’une forêt dense, c’est la lumière ; dans un champ épuisé, c’est souvent l’azote.

### Facteurs climatiques et adaptations
- **Eau.** Les plantes des milieux secs, ou **xérophytes**, limitent leurs pertes : feuilles réduites ou en épines (acacias), cuticule épaisse, tiges charnues, racines très profondes, perte des feuilles en saison sèche. Le dromadaire urine peu et supporte de fortes variations de température.
- **Température.** Beaucoup d’animaux du Sahel sont nocturnes ou vivent dans des terriers.
- **Lumière.** On distingue les plantes de lumière (mil, arachide) et les plantes d’ombre (jeunes cacaoyers). La durée du jour règle la floraison et les migrations.

### Facteurs édaphiques
La texture, l’eau, le pH et la salinité du sol décident des plantes présentes. L’arachide préfère les sols légers et sableux, le riz les sols argileux qui gardent l’eau, le palétuvier les vases salées.

## 2. Les relations entre les êtres vivants
**Relations intraspécifiques** (entre individus d’une même espèce) : coopération (termites, abeilles), reproduction, soins aux jeunes, mais aussi **compétition** pour la nourriture, l’espace ou le partenaire. Quand la densité augmente, la compétition freine la croissance de la population.

**Relations interspécifiques** (entre espèces différentes) :

| Relation | Effet sur A | Effet sur B | Exemple |
|---|---|---|---|
| Compétition | − | − | mauvaises herbes et mil |
| Prédation | + (prédateur) | − (proie) | héron et poisson |
| Parasitisme | + (parasite) | − (hôte) | *Striga* et mil, tique et zébu |
| Commensalisme | + | 0 | héron garde-bœufs et zébu qui déplace les insectes |
| Mutualisme | + | + | fleur et abeille |
| Symbiose | + | + | *Rhizobium* et arachide |

La **symbiose** est une association **durable et étroite** à bénéfice réciproque. Les bactéries *Rhizobium*, logées dans les **nodosités** des racines d’arachide ou de niébé, fixent l’azote de l’air ; la plante leur fournit des sucres.

## 3. Chaînes et réseaux trophiques
Une **chaîne trophique** est une suite d’êtres vivants dont chacun mange le précédent. La flèche signifie « **est mangé par** ». Chaque étape est un **niveau trophique**. Les chaînes se croisent et forment un **réseau trophique**.

[[reseau]]

Plus un réseau est riche, plus l’écosystème résiste à la disparition d’une espèce : le prédateur trouve d’autres proies.

## 4. Biomasse, production et productivité
- La **biomasse** $B$ est la masse de matière vivante présente à un instant sur une surface donnée. Elle s’exprime souvent en tonnes de matière sèche par hectare.
- La **production** est la masse de matière organique formée pendant une durée donnée.
- **Production primaire brute** (PB) : matière fabriquée par la photosynthèse. Une partie est consommée par la respiration $R$ des plantes. Le reste est la **production primaire nette** :

$$PN = PB - R$$

- **Production secondaire** : matière produite par les consommateurs.
- **Productivité** : rapport de la production nette à la biomasse, $p = \dfrac{PN}{B}$. Un pâturage herbeux a une forte productivité, une vieille forêt une productivité faible.

## 5. Pyramides écologiques et flux d’énergie
On représente chaque niveau trophique par un rectangle dont la largeur est proportionnelle au **nombre** d’individus, à la **biomasse** ou à l’**énergie**.

[[pyramide]]

La pyramide des nombres peut être inversée : un seul arbre nourrit des milliers de chenilles. La pyramide des **énergies** ne l’est jamais, car chaque niveau perd de l’énergie :
- une partie de la nourriture n’est pas digérée et part dans les excréments ;
- une partie est utilisée par la **respiration** et finit en **chaleur** ;
- une partie des individus meurt sans être mangée.

**Rendement écologique** entre deux niveaux :

$$r = \frac{\text{énergie du niveau } n + 1}{\text{énergie du niveau } n} \times 100$$

Il est en moyenne proche de **10 %**. C’est pourquoi les chaînes dépassent rarement 4 ou 5 maillons, et pourquoi il faut beaucoup plus de surface pour nourrir un homme avec de la viande qu’avec des céréales.

L’énergie **traverse** l’écosystème : elle entre sous forme de lumière, ressort sous forme de chaleur et n’est pas recyclée. La **matière**, elle, est **recyclée**.

## 6. Les cycles de la matière
**Cycle du carbone.** Les plantes prélèvent le $\text{CO}_2$ de l’air par la photosynthèse. La respiration des êtres vivants, la décomposition et les combustions le rendent à l’air. Une partie est stockée longtemps dans les roches calcaires, le charbon et le pétrole.

[[carbone]]

**Cycle de l’azote.**
1. **Fixation** : des bactéries (*Rhizobium*) transforment le diazote de l’air en composés azotés.
2. **Ammonification** : les décomposeurs transforment les protéines mortes en ions ammonium.
3. **Nitrification** : d’autres bactéries transforment l’ammonium en ions nitrate, que les racines absorbent.
4. **Dénitrification** : dans les sols sans dioxygène, des bactéries rendent du diazote à l’air.

C’est pourquoi l’on alterne mil et arachide : la légumineuse enrichit le sol en azote.

## 7. L’évolution des écosystèmes
Un écosystème n’est pas figé.

**Évolution progressive.** Sur une terrasse abandonnée ou une dune fixée, des espèces se succèdent : lichens et herbes pionnières, puis arbustes, puis arbres. C’est une **succession écologique**. Elle tend vers un état stable en équilibre avec le climat et le sol, le **climax**. La biomasse, le nombre d’espèces et l’épaisseur du sol augmentent.

**Évolution régressive.** Le surpâturage, la coupe du bois, les feux répétés, la sécheresse ou la salinisation font reculer l’écosystème : la forêt devient savane, puis steppe, puis sol nu. Au Sahel, cette évolution conduit à la **désertification**.

[[succession]]

Quand la cause disparaît assez tôt, l’écosystème peut se reconstituer : c’est la **résilience**. Une parcelle mise en défens dans le Ferlo se recouvre d’herbes en quelques saisons.

## 8. Erreurs fréquentes
- Orienter la flèche du prédateur vers la proie : elle va du **mangé** vers le **mangeur**.
- Écrire que l’énergie est recyclée : seule la matière l’est.
- Confondre biomasse (une quantité présente) et production (une quantité formée par unité de temps).
- Oublier que les plantes respirent, de jour comme de nuit.`,
  figures: {
    tolerance: { titre: 'Activité d’une espèce en fonction d’un facteur, ici la température de l’eau pour un tilapia (allure).', vue: [5, 45, 0, 115], l: 440, h: 240, axes: { x: 'T (°C)', y: 'activité (%)', px: 5, py: 25 }, courbes: [[(x) => (x < 11 || x > 41 ? 0 : x < 28 ? 100 * Math.sin((Math.PI / 2) * ((x - 11) / 17)) ** 2 : 100 * Math.cos((Math.PI / 2) * ((x - 28) / 13)) ** 2), { c: 'b' }]], objets: [['seg', 25, 0, 25, 92, { t: 1, c: 'v' }], ['seg', 30, 0, 30, 94, { t: 1, c: 'v' }], ['txt', 27.5, 108, 'optimum', { c: 'v', s: 12 }], ['txt', 11.8, 22, 'minimum', { c: 'r', s: 12 }], ['txt', 40.6, 26, 'maximum', { c: 'r', s: 12 }]] },
    reseau: { titre: 'Extrait d’un réseau trophique de savane. La flèche se lit « est mangé par ».', vue: [0, 18, 0, 10.6], l: 520, objets: [['bloc', 0.4, 0.4, 5, 1.4, 'herbes', { f: 'v' }], ['bloc', 11.4, 0.4, 5.4, 1.4, 'feuilles d’acacia', { f: 'v' }], ['bloc', 0.2, 3.6, 3.4, 1.4, 'criquet', { f: 'j' }], ['bloc', 5, 3.6, 3.4, 1.4, 'lièvre', { f: 'j' }], ['bloc', 11.6, 3.6, 3.6, 1.4, 'gazelle', { f: 'j' }], ['bloc', 0.2, 6.6, 3.4, 1.4, 'lézard', { f: 'o' }], ['bloc', 7.2, 8.9, 3.4, 1.4, 'chacal', { f: 'r' }], ['bloc', 1.4, 8.9, 3.4, 1.4, 'serpentaire', { f: 'r' }], ['vec', 2, 1.8, 1.9, 3.5, ''], ['vec', 4, 1.8, 6.4, 3.5, ''], ['vec', 5.4, 1.3, 11.9, 3.5, ''], ['vec', 14.2, 1.8, 13.6, 3.5, ''], ['vec', 1.9, 5, 1.9, 6.5, ''], ['vec', 2.4, 8, 2.9, 8.8, ''], ['vec', 3.6, 7.6, 7.2, 8.9, ''], ['vec', 7, 5, 8.5, 8.8, ''], ['vec', 12.6, 5, 10, 8.8, '']] },
    pyramide: { titre: 'Pyramide des énergies d’une prairie : environ 10 % de l’énergie passe au niveau suivant (kJ par m² et par an). Les largeurs ne sont pas à l’échelle.', vue: [-10.5, 13, 0, 8], l: 480, objets: [['rect', -10, 0.4, 20, 1.6, { f: 'v', nom: 'producteurs : 20 000', s: 12 }], ['rect', -5, 2.2, 10, 1.6, { f: 'j', nom: 'herbivores : 2 000', s: 12 }], ['rect', -2, 4, 4, 1.6, { f: 'o' }], ['txt', 2.4, 4.8, 'carnivores I : 200', { s: 12, a: 'start' }], ['rect', -0.8, 5.8, 1.6, 1.6, { f: 'r' }], ['txt', 1.2, 6.6, 'carnivores II : 20', { s: 12, a: 'start' }]] },
    carbone: { titre: 'Cycle simplifié du carbone.', vue: [0, 18, 0, 10.4], l: 520, objets: [['bloc', 5.4, 8.6, 7.2, 1.5, 'CO_2 de l’air et de l’eau', { f: 'c' }], ['bloc', 0.3, 4.6, 4.4, 1.5, 'plantes', { f: 'v' }], ['bloc', 7, 4.6, 4.2, 1.5, 'animaux', { f: 'o' }], ['bloc', 6.4, 0.4, 5.4, 1.5, 'matière morte,|décomposeurs', { f: 'g', s: 11 }], ['bloc', 13.2, 0.4, 4.5, 1.5, 'charbon, pétrole,|calcaire', { f: 'j', s: 11 }], ['vec', 5.8, 8.5, 2.2, 6.2, 'photosynthèse', { c: 'v', s: 11, dx: -46, dy: -2 }], ['vec', 3.4, 6.2, 6.7, 8.5, 'respiration', { c: 'r', s: 11, dx: 36, dy: 12 }], ['vec', 9.4, 6.2, 9.4, 8.5, 'respiration', { c: 'r', s: 11, dx: 38, dy: 4 }], ['vec', 4.8, 5.3, 6.9, 5.3, '', { c: 'b' }], ['vec', 2.6, 4.5, 6.3, 1.6, '', { c: 'g' }], ['vec', 9.1, 4.5, 9.1, 2, '', { c: 'g' }], ['vec', 11.9, 1.1, 13.1, 1.1, '', { c: 'g' }], ['vec', 11.4, 2, 12.4, 8.5, '', { c: 'r' }], ['vec', 15.8, 2, 12.6, 8.8, 'combustion', { c: 'r', s: 11, dx: 38 }]] },
    succession: { titre: 'Une succession écologique et les deux sens de l’évolution.', vue: [0, 20, -1.4, 7], l: 520, objets: [['seg', 0.3, 1, 19.7, 1, { e: 2.4 }], ['txt', 2.2, 0.3, 'sol nu', { s: 11 }], ...[5.6, 6.1, 6.6, 7.1, 7.6].flatMap((x) => [['seg', x, 1, x - 0.15, 1.8, { c: 'v' }], ['seg', x, 1, x + 0.15, 1.9, { c: 'v' }]]), ['txt', 6.6, 0.3, 'herbes', { s: 11 }], ...[10.6, 12.2].flatMap((x) => [['seg', x, 1, x, 1.9, { c: 'o', e: 2.4 }], ['ell', x, 2.6, 0.75, 0.9, { f: 'v', c: 'v' }]]), ['txt', 11.4, 0.3, 'arbustes', { s: 11 }], ...[15.8, 18.2].flatMap((x) => [['seg', x, 1, x, 3.3, { c: 'o', e: 3.4 }], ['ell', x, 4.3, 1.15, 1.3, { f: 'v', c: 'v' }]]), ['txt', 17, 0.3, 'forêt', { s: 11 }], ['vec', 1, 6.4, 19, 6.4, 'évolution progressive', { c: 'v', s: 12, dy: 18 }], ['vec', 19, -0.9, 1, -0.9, 'évolution régressive', { c: 'r', s: 12, dy: -5, k: 0.72 }]] },
  },
  essentiel: [
    ['d', 'Facteur limitant', 'Facteur dont l’insuffisance ou l’excès empêche une espèce de se développer.'],
    ['p', 'Relations interspécifiques', 'Compétition (−/−), prédation et parasitisme (+/−), commensalisme (+/0), mutualisme et symbiose (+/+).'],
    ['f', 'Production nette', T`$PN = PB - R$ ; productivité : $p = \dfrac{PN}{B}$.`],
    ['p', 'Énergie et matière', 'Environ 10 % de l’énergie passe d’un niveau au suivant ; le reste est perdu surtout en chaleur. La matière est recyclée par les décomposeurs.'],
    ['v', 'Climax', 'État stable vers lequel tend une succession écologique progressive.'],
  ],
  exemples: [
    X('Calculer un rendement', T`Dans une prairie, les herbes fixent 18 000 kJ par m² et par an de matière nette. Les criquets en produisent 1 440 kJ et les oiseaux insectivores 115 kJ. Calculer les rendements successifs.`,
      T`Herbes vers criquets : $\dfrac{1440}{18000} \times 100 = 8\ \%$. ¶ Criquets vers oiseaux : $\dfrac{115}{1440} \times 100 \approx 8\ \%$.`,
      'À chaque étape, plus de 90 % de l’énergie est perdue pour la chaîne.'),
    X('Comparer deux productivités', T`Une savane herbeuse a une biomasse de 4 t/ha et une production nette de 6 t/ha par an. Une forêt a une biomasse de 300 t/ha et une production nette de 15 t/ha par an. Comparer.`,
      T`Savane : $p = \dfrac64 = 1{,}5$ par an. ¶ Forêt : $p = \dfrac{15}{300} = 0{,}05$ par an.`,
      'La forêt produit plus, mais la savane renouvelle sa matière 30 fois plus vite : elle supporte mieux un pâturage modéré.'),
    X('Identifier une relation', T`On cultive du mil avec et sans *Striga*. Sans *Striga*, le rendement est de 900 kg/ha ; avec, il est de 350 kg/ha. Les racines du *Striga* sont fixées sur celles du mil et y puisent la sève. Quelle est cette relation ? Quelle est la perte ?`,
      T`Le *Striga* profite du mil et lui nuit : c’est un parasite. ¶ Perte : $900 - 350 = 550$ kg/ha. ¶ $\dfrac{550}{900} \times 100 \approx 61\ \%$.`,
      'C’est un parasitisme, qui fait perdre environ 61 % de la récolte.'),
  ],
  exercices: [
    C(1, 'Les nodosités de l’arachide hébergent des bactéries qui fixent l’azote. Cette relation est :', T`un parasitisme ¶ une prédation ¶ une symbiose ¶ une compétition`, 2, 'L’association est durable et profite aux deux partenaires.'),
    C(1, 'Dans une chaîne trophique, la flèche signifie :', T`mange ¶ est mangé par ¶ vit avec ¶ ressemble à`, 1, 'Elle suit le trajet de la matière.'),
    N(1, 'Une prairie a une production brute de 24 t/ha par an et les plantes en respirent 14 t/ha. Quelle est la production nette, en t/ha par an ?', 10, T`$PN = 24 - 14 = 10$ t/ha par an.`, { unite: 't/ha', calc: () => 10 }),
    N(1, 'Les herbivores d’un milieu reçoivent 2 500 kJ et les carnivores 200 kJ. Calculer le rendement écologique, en pourcentage.', 8, T`$\dfrac{200}{2500} \times 100 = 8\ \%$.`, { unite: '%', calc: () => 8 }),
    L(2, T`Construire un réseau trophique avec : phytoplancton, zooplancton, crevette, tilapia, silure, cormoran, algues. Le zooplancton mange le phytoplancton ; la crevette mange le zooplancton et les algues ; le tilapia mange les algues et le phytoplancton ; le silure mange la crevette et le tilapia ; le cormoran mange le tilapia et le silure.

1. Dessiner le réseau.
2. Donner la chaîne la plus longue et le niveau trophique du cormoran dans cette chaîne.
3. Que peut-il arriver si l’on pêche tous les tilapias ?`,
      T`On vérifie que les flèches vont du mangé vers le mangeur. ¶ Phytoplancton → zooplancton → crevette → silure → cormoran : le cormoran y est au **5e niveau** (consommateur d’ordre 4). ¶ Les algues se **multiplient** ; le silure et le cormoran, privés d’une proie, se reportent sur la **crevette** et sur le silure, dont les effectifs baissent.`),
    N(2, 'Pour produire 1 kg de viande de bœuf, il faut environ 8 kg de céréales. Un champ donne 1 200 kg de céréales par hectare. Quelle surface, en mètres carrés, faut-il pour produire 1 kg de viande avec ces céréales ? Arrondir à l’unité.', 67, T`$\dfrac{8}{1200} \approx 0{,}00667$ ha, soit $\dfrac{8}{1200} \times 10000 \approx 67$ m².`, { unite: 'm²', tol: 0.5, calc: () => (8 / 1200) * 10000 }),
    L(2, T`On élève deux espèces de charançons du niébé, séparément puis ensemble, avec la même quantité de graines. Après 100 jours :

| | Seule | Ensemble |
|---|---|---|
| Espèce A | 820 | 610 |
| Espèce B | 790 | 40 |

1. Quelle relation unit les deux espèces ? Justifier.
2. Laquelle est la plus compétitive ?
3. Dans la nature, les deux espèces coexistent. Proposer une hypothèse.`,
      T`Chaque espèce est moins abondante en présence de l’autre : relation défavorable aux deux, donc **compétition** pour les graines. ¶ L’espèce **A**, qui garde 74 % de son effectif alors que B s’effondre. ¶ Elles peuvent exploiter des **ressources différentes** : autres plantes, autre saison, autre partie du grenier.`),
    N(2, 'Une culture d’arachide fixe 80 kg d’azote par hectare. Un sac d’engrais de 50 kg contient 46 % d’azote. À combien de sacs correspond cette fixation ? Arrondir au dixième.', 3.5, T`Un sac apporte $50 \times 0{,}46 = 23$ kg d’azote. ¶ $\dfrac{80}{23} \approx 3{,}5$ sacs.`, { unite: 'sacs', tol: 0.05, calc: () => 80 / 23 }),
    L(2, T`Expliquer pourquoi un épandage excessif d’insecticide peut faire augmenter, après quelques semaines, le nombre d’insectes ravageurs.`,
      T`L’insecticide tue aussi les **prédateurs** (araignées, guêpes, oiseaux intoxiqués), qui se reproduisent plus lentement que les ravageurs. ¶ Les ravageurs survivants, parfois **résistants**, n’ont plus d’ennemis et disposent de toute la nourriture : leur population **explose**.`),
    N(2, 'Un hectare de mangrove a une biomasse de 160 t et une production nette de 12 t par an. Calculer sa productivité annuelle, en pourcentage.', 7.5, T`$\dfrac{12}{160} \times 100 = 7{,}5\ \%$ par an.`, { unite: '%', calc: () => 7.5 }),
    L(3, T`**Une parcelle du Ferlo.** On suit une parcelle mise en défens en 2010 et une parcelle voisine pâturée toute l’année.

| | 2010 | 2014 | 2018 | 2022 |
|---|---|---|---|---|
| Défens : espèces végétales | 14 | 21 | 27 | 31 |
| Défens : biomasse herbacée (t/ha) | 0,8 | 1,6 | 2,3 | 2,5 |
| Pâturée : espèces végétales | 14 | 13 | 11 | 10 |
| Pâturée : biomasse herbacée (t/ha) | 0,8 | 0,7 | 0,5 | 0,4 |

1. Décrire l’évolution de chaque parcelle et la nommer.
2. Calculer le pourcentage d’augmentation de la biomasse de la parcelle en défens.
3. Pourquoi la biomasse augmente-t-elle moins vite après 2018 ?
4. Proposer une gestion qui permette aux éleveurs d’utiliser l’herbe sans dégrader le milieu.`,
      T`En défens : les espèces et la biomasse augmentent, évolution **progressive**. Pâturée : elles diminuent, évolution **régressive**. ¶ $\dfrac{2{,}5 - 0{,}8}{0{,}8} \times 100 = 212{,}5\ \%$, soit une biomasse **multipliée par 3,1** environ. ¶ L’écosystème s’approche d’un **équilibre** avec le climat : l’eau et les sels minéraux deviennent limitants. ¶ Pratiquer une **rotation des pâturages** : ouvrir chaque parcelle pendant une durée limitée, limiter le nombre de têtes, faucher et stocker une partie de l’herbe.`),
    L(3, T`**Bilan d’un étang piscicole.** Un étang d’un hectare reçoit $5 \times 10^{10}$ kJ de lumière par an. Le phytoplancton en transforme 1 % en matière nette. Le tilapia, qui mange ce phytoplancton, a un rendement écologique de 9 %. Un kilogramme de tilapia contient 5 000 kJ.

1. Calculer l’énergie de la production primaire nette.
2. Calculer l’énergie de la production de tilapias.
3. En déduire la masse de tilapias produite par an.
4. Quelle masse de silure obtiendrait-on si ces tilapias nourrissaient des silures, avec un rendement de 10 % et la même valeur énergétique ? Conclure sur le choix du poisson à élever.`,
      T`$0{,}01 \times 5 \times 10^{10} =$ **$5 \times 10^8$ kJ**. ¶ $0{,}09 \times 5 \times 10^8 =$ **$4{,}5 \times 10^7$ kJ**. ¶ $\dfrac{4{,}5 \times 10^7}{5000} =$ **9 000 kg**, soit 9 t. ¶ **900 kg** de silures. Pour nourrir le plus de personnes, il vaut mieux élever le poisson qui se nourrit au **premier niveau** de la chaîne.`),
  ],
  questions: [
    V('Pourquoi ne trouve-t-on presque jamais de chaîne à dix maillons ?', 'L’énergie est divisée par dix environ à chaque étape. Après quatre ou cinq niveaux, il n’en reste plus assez.'),
    V('Le parasite a-t-il intérêt à tuer rapidement son hôte ?', 'Non. Il perd alors sa nourriture et son abri, sauf s’il a déjà gagné un autre hôte.'),
    V('Un feu de brousse est-il toujours nuisible ?', 'Un feu précoce et contrôlé peut éviter un grand incendie. Des feux tardifs et répétés détruisent les jeunes arbres et appauvrissent le sol.'),
    V('Pourquoi la forêt mûre ne grandit-elle presque plus ?', 'Sa respiration et sa mortalité compensent presque sa photosynthèse : la production nette de l’ensemble est proche de zéro.'),
  ],
  quiz: [
    Q('Le facteur limitant du Ferlo est surtout :', T`la lumière ¶ l’eau ¶ le dioxygène ¶ l’altitude`, 1, 'Les pluies sont faibles et concentrées sur trois mois.'),
    Q('La production primaire nette est égale à :', T`PB + R ¶ PB − R ¶ B − R ¶ PB × R`, 1, 'On retire ce que la plante consomme en respirant.'),
    Q('Dans un écosystème, l’énergie :', T`est recyclée ¶ traverse les niveaux et finit en chaleur ¶ augmente à chaque niveau ¶ vient des décomposeurs`, 1, 'Seule la matière est recyclée.'),
    Q('Le héron garde-bœufs profite des insectes dérangés par le zébu, sans effet pour ce dernier. C’est :', T`un commensalisme ¶ un parasitisme ¶ une symbiose ¶ une compétition`, 0, 'L’un profite, l’autre n’est pas affecté.'),
    Q('Une évolution régressive peut être due :', T`à une mise en défens ¶ au reboisement ¶ au surpâturage ¶ à la fixation des dunes`, 2, 'Elle conduit à une végétation plus pauvre.'),
  ],
  controles: [['charançons', () => [(610 / 820) * 100, 74, 0.5]], ['défens', () => [2.5 / 0.8, 3.1, 0.05]]],
});
