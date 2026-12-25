// SVT Première S, L15 : introduction à la géologie. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L15', {
  source: programme('Première S1 et S2', 'thème 6, introduction à la géologie'),
  objectifs: T`
Définir la géologie et citer ses principales branches.
Se repérer dans l’échelle des temps géologiques.
Identifier un minéral et une roche par des critères simples.
Expliquer l’importance de la géologie pour le Sénégal.`,
  prerequis: T`
Roches et paysages du collège.
Masse volumique et unités (physique).`,
  cours: T`
## 1. Qu’est-ce que la géologie ?
**Définition.** La **géologie** est la science qui étudie la Terre : ses matériaux, sa structure, les phénomènes qui la transforment et son histoire.

| Branche | Objet d’étude |
|---|---|
| Minéralogie | les minéraux |
| Pétrographie | les roches |
| Stratigraphie | les couches et leur ordre dans le temps |
| Paléontologie | les fossiles |
| Tectonique | les déformations des roches |
| Sismologie | les séismes |
| Volcanologie | les volcans |
| Hydrogéologie | les eaux souterraines |
| Géologie appliquée | mines, pétrole, eau, construction |

## 2. Géodynamique externe et interne
[[deux]]

- **Géodynamique externe** : agents de surface (eau, vent, glace, êtres vivants). Ils **altèrent**, **érodent**, **transportent** et **déposent**. Leur énergie vient du **Soleil**.
- **Géodynamique interne** : volcans, séismes, formation des montagnes, déplacement des continents. Leur énergie vient de la **chaleur interne** de la Terre, produite en grande partie par la radioactivité des roches.

Les forces internes construisent les reliefs ; les agents externes les aplanissent.

## 3. Un temps très long
La Terre s’est formée il y a **4,6 milliards d’années**. On compte en **millions d’années (Ma)**.

[[echelle]]

| Ère | Début (Ma) | Quelques repères |
|---|---|---|
| Précambrien | 4 600 | premières roches, premières cellules, dioxygène dans l’air |
| Paléozoïque (primaire) | 541 | animaux à coquille, premiers vertébrés, forêts à charbon |
| Mésozoïque (secondaire) | 252 | dinosaures, ammonites, ouverture de l’Atlantique |
| Cénozoïque (tertiaire et quaternaire) | 66 | développement des mammifères, être humain |

Les limites correspondent à de grandes **crises** de la biodiversité.

**Changer d’échelle.** Si l’histoire de la Terre durait un jour de 24 h, les animaux à coquille apparaîtraient vers 21 h 11 min et l’être humain moderne dans les **six dernières secondes**.

## 4. Minéral et roche
- Un **minéral** est un solide naturel, homogène, de composition chimique définie. Le plus souvent, ses atomes sont ordonnés : il est **cristallisé**. Exemples : quartz, feldspath, mica, calcite.
- Une **roche** est un matériau naturel formé d’un ou de plusieurs minéraux. Exemples : granite, calcaire, sable, argile.

**Reconnaître un minéral**

| Critère | Méthode | Exemple |
|---|---|---|
| Dureté (échelle de Mohs, 1 à 10) | essai de rayure : ongle 2,5 ; verre 5,5 | quartz 7 : raye le verre |
| Éclat | observation | mica : brillant ; quartz : vitreux |
| Clivage | façon de se casser | mica : feuillets |
| Densité | pesée et volume | galène : 7,5 |
| Action de l’acide dilué | goutte d’acide chlorhydrique | calcite : **effervescence** (CO₂) |

**Reconnaître une roche** : elle est **cohérente** ou **meuble**, perméable ou non, grenue ou à grains invisibles, litée ou massive, avec ou sans fossiles.

## 5. Les méthodes du géologue
1. **Sur le terrain** : carte, boussole, marteau, loupe, GPS ; croquis d’**affleurement** (endroit où la roche est visible) ; échantillons étiquetés.
2. **Au laboratoire** : lames minces au microscope polarisant, analyses chimiques, datations, expériences.
3. **À distance** : forages, ondes sismiques, images de satellites.

Le géologue applique le principe de l’**actualisme** : les phénomènes du passé obéissaient aux mêmes lois que ceux d’aujourd’hui. Des rides de courant dans un grès ancien se sont formées comme celles d’une plage actuelle.

## 6. Une science utile
- **eau** : la nappe du Maastrichtien alimente de nombreux forages du Sénégal ;
- **ressources** : phosphates, or, zircon, calcaire, gaz et pétrole ;
- **risques** : inondations, érosion côtière à Rufisque et à Saint-Louis, glissements ;
- **construction** : étude des sols avant un pont ou un immeuble.

## 7. Erreurs fréquentes
- Confondre minéral et roche.
- Croire qu’une roche est toujours dure : le **sable** et l’**argile** sont des roches.
- Penser que dinosaures et êtres humains ont vécu ensemble : 65 millions d’années les séparent.`,
  figures: {
    deux: { titre: 'Agents externes et forces internes modèlent le relief.', vue: [-0.6, 18.4, -1, 7.8], l: 500, objets: [['poly', [[0, 0], [0, 2.4], [3, 2.7], [5.5, 5.4], [6.4, 4.7], [7.6, 5.6], [10, 3], [13, 2.2], [18, 1.9], [18, 0]], { f: '#d6b88a', c: '#78350f', e: 2 }], ['poly', [[13.4, 2.15], [18, 2.15], [18, 1.9], [13.4, 2]], { f: '#60a5fa', c: '#2563eb' }], ['cer', 16.6, 6.7, 0.6, { f: '#fde047', c: '#ca8a04' }], ['txt', 14.3, 6.7, 'énergie du Soleil', { s: 13, c: '#a16207' }], ['vec', 8.8, 5, 12.4, 3, '', { c: 'b' }], ['txt', 11.8, 4.7, 'érosion, transport', { s: 13, c: 'b' }], ['txt', 15.8, 1.2, 'dépôt', { s: 13, c: 'b' }], ['vec', 6.6, 0.3, 6.6, 3, '', { c: 'r', e: 3 }], ['txt', 9.6, 1.1, 'soulèvement', { s: 13, c: 'r' }], ['txt', 8.4, -0.6, 'chaleur interne de la Terre', { s: 13, c: 'r' }]] },
    echelle: { titre: 'L’histoire de la Terre à l’échelle : le Précambrien en occupe près de 90 %.', vue: [-0.6, 18.6, -2, 3], l: 520, objets: [['rect', 0, 0, 15.88, 1.2, { f: '#e2e8f0', c: 'n' }], ['rect', 15.88, 0, 1.13, 1.2, { f: '#86efac', c: 'n' }], ['rect', 17.01, 0, 0.73, 1.2, { f: '#93c5fd', c: 'n' }], ['rect', 17.74, 0, 0.26, 1.2, { f: '#fde047', c: 'n' }], ['txt', 7.9, 0.55, 'Précambrien', { s: 14 }], ['txt', 0, -0.6, '4 600 Ma', { s: 12, a: 'start' }], ['txt', 15.7, -0.6, '541 Ma', { s: 12 }], ['txt', 17.9, -0.6, '0', { s: 12 }], ['seg', 16.4, 1.2, 14.6, 2, { c: 'g' }], ['txt', 13.9, 2.4, 'Paléozoïque', { s: 12 }], ['seg', 17.4, 1.2, 17.2, 2, { c: 'g' }], ['txt', 17.1, 2.4, 'Mésozoïque', { s: 12 }], ['seg', 17.87, 0, 17.2, -1.2, { c: 'g' }], ['txt', 16.8, -1.6, 'Cénozoïque', { s: 12 }], ['pt', 4.3, 0, '', { c: 'r' }], ['txt', 4.3, -0.6, 'premières cellules', { s: 12, c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Géologie', 'Science de la Terre : matériaux, structure, phénomènes, histoire.'],
    ['d', 'Minéral et roche', 'Un minéral est un solide naturel homogène ; une roche est formée d’un ou de plusieurs minéraux.'],
    ['p', 'Deux moteurs', 'Externe : énergie du Soleil. Interne : chaleur de la Terre.'],
    ['p', 'Temps géologiques', 'Terre : 4,6 milliards d’années. Ères : 541, 252 et 66 Ma.'],
    ['p', 'Actualisme', 'Le présent aide à comprendre le passé.'],
  ],
  exemples: [
    X('Identifier un minéral', T`Un minéral incolore raye le verre, ne réagit pas à l’acide et n’a pas de clivage. Un autre, blanc, est rayé par le verre et fait effervescence. Les nommer.`,
      T`Le premier a une dureté supérieure à 5,5 et ne contient pas de carbonate. ¶ Il s’agit du quartz, de dureté 7. ¶ Le second est tendre et contient un carbonate : c’est la calcite.`,
      'Quartz et calcite.'),
    X('Changer d’échelle de temps', T`On représente les 4 600 Ma de l’histoire de la Terre par une frise de 4,6 m. Où placer la disparition des dinosaures (66 Ma) et l’être humain moderne (0,3 Ma) ?`,
      T`Échelle : 4 600 Ma pour 4 600 mm, donc 1 mm pour 1 Ma. ¶ Dinosaures : 66 mm avant la fin. ¶ Être humain : 0,3 mm avant la fin.`,
      'À 6,6 cm et à 0,3 mm du bout : l’épaisseur d’un trait de crayon.'),
    X('Calculer une masse volumique', T`Un échantillon de 135 g fait monter l’eau d’une éprouvette de 200 à 250 mL. Calculer sa masse volumique. Est-ce du granite (2,7 g/cm³) ou du basalte (3,0 g/cm³) ?`,
      T`Volume : $250 - 200 = 50$ mL, soit 50 cm³. ¶ $\rho = \dfrac{135}{50} = 2{,}7$ g/cm³.`,
      'La valeur correspond au granite.'),
  ],
  exercices: [
    C(1, 'L’étude des fossiles s’appelle :', 'la pétrographie ¶ la paléontologie ¶ la sismologie ¶ la minéralogie', 1, 'Du grec « science des êtres anciens ».'),
    C(1, 'Lequel est un minéral ?', 'le granite ¶ le sable ¶ le quartz ¶ le calcaire', 2, 'Les autres sont des roches.'),
    C(1, 'La Terre s’est formée il y a environ :', '4 600 ans ¶ 66 millions d’années ¶ 541 millions d’années ¶ 4,6 milliards d’années', 3, 'Soit 4 600 Ma.'),
    C(1, 'L’argile est :', 'une roche ¶ un fossile ¶ un organisme ¶ un métal', 0, 'Une roche meuble quand elle est mouillée, imperméable.'),
    N(1, 'Combien de millions d’années a duré le Mésozoïque (de 252 à 66 Ma) ?', 186, T`$252 - 66 = 186$ Ma.`, { unite: 'Ma', calc: () => 252 - 66 }),
    L(2, T`Classer ces phénomènes en géodynamique externe ou interne et indiquer leur source d’énergie : a) une éruption volcanique ; b) la formation d’une dune ; c) un séisme ; d) le creusement d’une vallée par le Sénégal ; e) l’ouverture d’un océan.`,
      T`**Externe** (énergie du Soleil) : b) dune, d) vallée. ¶ **Interne** (chaleur de la Terre) : a) éruption, c) séisme, e) ouverture d’un océan.`),
    N(2, 'Un cube de roche de 5 cm d’arête a une masse de 325 g. Calculer sa masse volumique en g/cm³.', 2.6, T`$V = 5^3 = 125$ cm³. ¶ $\rho = \dfrac{325}{125} = 2{,}6$ g/cm³.`, { unite: 'g/cm³', calc: () => 325 / 125, tol: 1e-6 }),
    N(2, 'Quel pourcentage de l’histoire de la Terre représente le Précambrien (de 4 600 à 541 Ma) ? Arrondir à l’unité.', 88, T`$\dfrac{4600 - 541}{4600} = \dfrac{4059}{4600} \approx 0{,}882$ : environ 88 %.`, { unite: '%', tol: 0.5, calc: () => (100 * 4059) / 4600 }),
    L(2, T`On observe quatre échantillons.

| | Aspect | Acide | Rayure |
|---|---|---|---|
| A | grains visibles gris, roses, noirs brillants | rien | raye le verre |
| B | blanc, contient des coquilles | effervescence | rayé par le verre |
| C | grains de quartz séparés, roulés | rien | grains durs |
| D | fin, colle à la langue, imperméable | rien | rayé par l’ongle |

Nommer chaque roche en justifiant.`,
      T`A : **granite** (quartz gris, feldspath rose, mica noir). ¶ B : **calcaire** coquillier (effervescence, fossiles). ¶ C : **sable**, roche meuble. ¶ D : **argile** (grains très fins, imperméable, tendre).`),
    L(2, T`Sur une dalle de grès ancien, on voit des ondulations parallèles, identiques à celles que les vagues laissent sur la plage de Yoff.

1. Quel principe permet d’interpréter ces ondulations ?
2. Que peut-on dire du milieu où ce grès s’est formé ?
3. Donner une limite de ce principe.`,
      T`L’**actualisme**. ¶ Le sable s’est déposé dans une **eau peu profonde et agitée**, comme une plage ou un estuaire. ¶ Certains phénomènes n’ont pas d’équivalent actuel (chute d’une très grosse météorite) et leur **vitesse** a pu être différente.`),
    N(3, 'L’Atlantique s’élargit de 2 cm par an devant Dakar. En supposant cette vitesse constante, combien de millions d’années a-t-il fallu pour obtenir une largeur de 3 600 km ?', 180, T`$3\,600$ km $= 3{,}6 \times 10^{8}$ cm. ¶ $t = \dfrac{3{,}6 \times 10^{8}}{2} = 1{,}8 \times 10^{8}$ ans, soit 180 Ma : l’ouverture a commencé au Mésozoïque.`, { unite: 'Ma', calc: () => 3.6e8 / 2 / 1e6 }),
    L(3, T`**Sortie sur le terrain.** Dans une falaise, une classe observe des colonnes de roche noire, à six côtés, au-dessus d’une couche tendre et claire contenant des coquilles marines.

1. Quelle est probablement l’origine de la roche noire ? Quelle observation au microscope le confirmerait ?
2. Que nous apprend la couche claire sur l’ancien paysage ?
3. Quelle couche est la plus ancienne ? Justifier.
4. Rédiger la liste du matériel et les étapes du travail d’un groupe d’élèves, avec deux consignes de sécurité.`,
      T`Une **coulée volcanique** ; les colonnes (orgues) viennent du retrait de la lave en refroidissant. Au microscope : de **petits cristaux** dans une pâte. ¶ La mer recouvrait la région : la couche est **sédimentaire marine**. ¶ La **couche claire** : la lave s’est étalée dessus. ¶ Marteau, loupe, carte, boussole, acide dilué, sachets, carnet ; repérer le lieu, dessiner l’affleurement, prélever et étiqueter, tester, photographier avec une échelle. Sécurité : **lunettes** pour casser une roche ; ne pas rester au pied de la falaise, attention aux vagues.`),
  ],
  questions: [
    V('Le pétrole est-il une roche ?', 'Oui : c’est une roche liquide, formée à partir de matière organique.'),
    V('Pourquoi ne peut-on pas étudier toute la Terre par des forages ?', 'Le forage le plus profond atteint environ 12 km, alors que le rayon de la Terre est de 6 370 km. Pour le reste, on utilise les ondes sismiques.'),
    V('Que signifie Ma ?', 'Million d’années : 1 Ma vaut 1 000 000 ans.'),
    V('Pourquoi l’être humain et les dinosaures n’ont-ils pas pu se rencontrer ?', 'Les dinosaures non aviens ont disparu il y a 66 Ma ; notre espèce a environ 0,3 Ma.'),
  ],
  quiz: [
    Q('La source d’énergie des phénomènes géologiques externes est :', 'la radioactivité ¶ le Soleil ¶ la Lune seule ¶ les volcans', 1, 'Elle met en mouvement l’air et l’eau.'),
    Q('Une roche est formée :', 'd’un ou de plusieurs minéraux ¶ d’une seule cellule ¶ toujours de fossiles ¶ de métal pur', 0, 'Par exemple le granite : quartz, feldspath, mica.'),
    Q('Un minéral qui fait effervescence avec l’acide est :', 'le quartz ¶ la calcite ¶ le mica ¶ le feldspath', 1, 'Le gaz dégagé est le CO₂.'),
    Q('Le Cénozoïque a commencé il y a :', '541 Ma ¶ 252 Ma ¶ 66 Ma ¶ 2 Ma', 2, 'Après la crise qui a fait disparaître les dinosaures.'),
    Q('Un affleurement est :', 'un forage ¶ un lieu où la roche est visible en surface ¶ une carte ¶ un fossile', 1, 'C’est là que le géologue observe et prélève.'),
    Q('Sur l’échelle de Mohs, le minéral le plus dur est :', 'le quartz ¶ le talc ¶ le diamant ¶ la calcite', 2, 'Dureté 10.'),
  ],
  controles: [
    ['jour : 541 Ma', () => [24 * 60 - (541 / 4600) * 24 * 60, 21 * 60 + 11, 1]],
    ['jour : être humain (s)', () => [(0.3 / 4600) * 86400, 5.6, 0.1]],
    ['échelle', () => [18 * (1 - 541 / 4600), 15.88, 0.01]],
  ],
});
