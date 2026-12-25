// SVT Première S, L18 : les grands types de roches et leur cycle. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L18', {
  source: programme('Première S2', 'thème 7, grands types de roches et cycle des roches'),
  objectifs: T`
Classer une roche en magmatique, sédimentaire ou métamorphique.
Utiliser des critères : structure, texture, composition, gisement.
Construire une clé de détermination simple.
Décrire le cycle des roches et ses moteurs.`,
  prerequis: T`
Minéral et roche (leçon L15).
Géologie du Sénégal (leçon L17).`,
  cours: T`
## 1. Trois grandes familles
Les roches se classent d’après leur **origine**.

| Famille | Formation | Exemples | Au Sénégal |
|---|---|---|---|
| **Magmatiques** | refroidissement d’un **magma** | granite, gabbro, basalte | granites de Kédougou, laves du Cap-Vert |
| **Sédimentaires** | dépôt en surface, puis durcissement | sable, grès, argile, calcaire | presque tout le bassin |
| **Métamorphiques** | transformation à l’état **solide** par la pression et la température | schiste, gneiss, marbre, quartzite | région de Kédougou, Bakel |

Les roches magmatiques et métamorphiques forment environ **95 %** du volume de la croûte, mais les roches sédimentaires couvrent près des **trois quarts** de la surface des continents : elles forment une mince couverture.

## 2. Les critères de reconnaissance
**a) Structure** : disposition des grains.

[[structures]]

- **grenue** : cristaux tous visibles à l’œil nu ; refroidissement **lent** en profondeur ;
- **microlitique** : petits cristaux dans une pâte ; refroidissement **rapide** en surface ;
- **détritique** : grains séparés, liés ou non par un ciment ;
- **foliée** : minéraux alignés en feuillets, par déformation.

**b) Composition** : quartz, feldspaths et micas dans un granite ; calcite dans un calcaire.

**c) Tests** : dureté, effervescence à l’acide, perméabilité.

**d) Gisement** : en **strates**, en coulée, en filon, en massif. Les **fossiles** ne se trouvent guère que dans les roches sédimentaires.

## 3. Une clé de détermination
| Question | Oui | Non |
|---|---|---|
| 1. La roche contient-elle des fossiles, ou des grains usés ? | sédimentaire (aller à 2) | aller à 3 |
| 2. Fait-elle effervescence avec l’acide ? | **calcaire** | grains de quartz : **grès** ; très fine : **argile** |
| 3. Les minéraux sont-ils alignés en feuillets ? | métamorphique : **schiste** (fin), **gneiss** (lits clairs et sombres) | aller à 4 |
| 4. Tous les cristaux sont-ils visibles à l’œil nu ? | magmatique grenue : **granite** (clair), **gabbro** (sombre) | magmatique volcanique : **basalte** (sombre), **rhyolite** (claire) |

Le **marbre** (effervescent, à grains brillants, sans fossiles) et le **quartzite** (très dur, sans feuillets) sont des roches métamorphiques à retenir à part.

## 4. Composition chimique
Toutes ces roches sont surtout faites d’**oxygène** et de **silicium** : ce sont des roches **silicatées**. Le calcaire, formé de carbonate de calcium, fait exception.

| Roche | SiO₂ (% de la masse) | Teinte |
|---|---|---|
| Granite, rhyolite | environ 70 | claire |
| Basalte, gabbro | environ 50 | sombre |
| Péridotite | environ 43 | vert sombre |
| Calcaire pur | 0 | claire |

## 5. Le cycle des roches
[[cycle]]

1. Une roche en surface est **altérée** et **érodée** ; les débris sont transportés puis déposés.
2. Le dépôt enfoui se durcit : c’est la **diagenèse** (compaction et cimentation). On obtient une roche **sédimentaire**.
3. Enfouie plus profondément, elle se transforme sans fondre : roche **métamorphique**.
4. Si la température dépasse 650 à 700 °C, en présence d’eau, elle commence à **fondre** : c’est l’**anatexie**, qui donne un magma.
5. Le magma se refroidit : roche **magmatique**.
6. Le **soulèvement** des montagnes et l’érosion ramènent ces roches en surface.

Le cycle n’a pas d’ordre obligatoire : un granite peut devenir un gneiss, un gneiss peut être érodé directement.

**Durée** : plusieurs dizaines à centaines de millions d’années. **Moteurs** : l’énergie du Soleil en surface, la chaleur interne en profondeur.

## 6. Erreurs fréquentes
- Croire que métamorphisme signifie fusion : la roche reste **solide**.
- Dire que toute roche dure est magmatique : un quartzite est plus dur qu’un basalte.
- Confondre **strates** (dépôt) et **feuillets** (déformation).`,
  figures: {
    structures: { titre: 'Quatre structures observées à la loupe ou au microscope.', vue: [-0.6, 18.6, -1.6, 4.6], l: 520, objets: [
      ['rect', 0, 0, 4, 4, { f: '#e2e8f0', c: 'n' }], ...[[[0, 0], [1.4, 0], [1.7, 1.2], [0.7, 1.7], [0, 1.1]], [[1.4, 0], [3, 0], [3.1, 1], [1.7, 1.2]], [[3, 0], [4, 0], [4, 1.8], [3.1, 1]], [[0, 1.1], [0.7, 1.7], [0.9, 2.9], [0, 3]], [[0.7, 1.7], [1.7, 1.2], [2.4, 2.3], [0.9, 2.9]], [[1.7, 1.2], [3.1, 1], [4, 1.8], [3.3, 2.6], [2.4, 2.3]], [[0, 3], [0.9, 2.9], [1.6, 4], [0, 4]], [[0.9, 2.9], [2.4, 2.3], [2.8, 4], [1.6, 4]], [[2.4, 2.3], [3.3, 2.6], [4, 1.8], [4, 4], [2.8, 4]]].map((p, i) => ['poly', p, { f: ['#cbd5e1', '#fbcfe8', '#1f2937', '#fbcfe8', '#e5e7eb', '#fbcfe8', '#1f2937', '#cbd5e1', '#fbcfe8'][i], c: '#475569' }]), ['txt', 2, -0.7, 'grenue', { s: 14 }],
      ['rect', 4.8, 0, 4, 4, { f: '#6b7280', c: 'n' }], ...[[5.3, 0.6, 5.9, 0.9], [6.3, 1.4, 6.8, 1], [7.4, 0.5, 8, 0.6], [5.2, 2, 5.7, 2.4], [6.2, 2.4, 6.9, 2.6], [7.7, 1.9, 8.3, 1.5], [5.4, 3.4, 6, 3.2], [6.8, 3.5, 7.3, 3.2], [7.8, 3, 8.4, 3.3], [7.2, 1.5, 7.4, 2]].map(([a, b, c, d]) => ['seg', a, b, c, d, { c: '#fff', e: 2.4 }]), ['poly', [[6, 1.6], [6.6, 1.8], [6.4, 2.2], [5.9, 2.1]], { f: '#84cc16', c: '#365314' }], ['txt', 6.8, -0.7, 'microlitique', { s: 14 }],
      ['rect', 9.6, 0, 4, 4, { f: '#fef3c7', c: 'n' }], ...[[10.3, 0.7, 0.5], [11.5, 0.6, 0.45], [12.8, 0.8, 0.55], [10.1, 1.9, 0.42], [11.3, 1.8, 0.55], [12.5, 2, 0.5], [10.4, 3.1, 0.52], [11.7, 3.1, 0.5], [12.9, 3.2, 0.48]].map(([x, y, r]) => ['cer', x, y, r, { f: '#fcd34d', c: '#92400e' }]), ['txt', 11.6, -0.7, 'détritique', { s: 14 }],
      ['rect', 14.4, 0, 4, 4, { f: '#e2e8f0', c: 'n' }], ...[0, 0.8, 1.6, 2.4, 3.2].map((y, i) => ['poly', [[14.4, y], [15.7, y + 0.25], [17.1, y - 0.02 + 0.02], [18.4, y + 0.2], [18.4, y + 0.6], [17.1, y + 0.4], [15.7, y + 0.65], [14.4, y + 0.4]], { f: i % 2 ? '#475569' : '#f8fafc', c: '#475569' }]), ['txt', 16.4, -0.7, 'foliée', { s: 14 }],
    ] },
    cycle: { titre: 'Le cycle des roches.', vue: [-0.6, 16.6, -0.8, 9.6], l: 480, objets: [['bloc', 5.6, 7.6, 5, 1.5, 'roches en surface', { f: 'v', s: 13 }], ['bloc', 11.4, 4.8, 4.8, 1.5, 'SÉDIMENTAIRES', { f: 'j', s: 13 }], ['bloc', 9.6, 1.2, 5.4, 1.5, 'MÉTAMORPHIQUES', { f: 'o', s: 13 }], ['bloc', 2, 1.2, 4, 1.5, 'magma', { f: 'r', s: 14 }], ['bloc', 0, 4.8, 4.8, 1.5, 'MAGMATIQUES', { f: '#fbcfe8', s: 13 }], ['vec', 10.7, 8, 13.6, 6.4, '', { c: 'b' }], ['txt', 14, 7.6, 'érosion, dépôt', { s: 12, c: 'b' }], ['vec', 13.8, 4.7, 12.8, 2.8, '', { c: 'r' }], ['txt', 15, 3.7, 'P et T', { s: 12, c: 'r' }], ['vec', 9.5, 1.95, 6.1, 1.95, 'fusion', { c: 'r', dy: -12 }], ['vec', 3.6, 2.8, 2.6, 4.7, '', { c: 'n' }], ['txt', 1.2, 3.6, 'refroidissement', { s: 12 }], ['vec', 2.6, 6.4, 5.5, 8, '', { c: 'g' }], ['txt', 2.2, 7.6, 'soulèvement', { s: 12, c: 'g' }], ['vec', 11, 2.8, 8.6, 7.5, '', { c: 'g' }], ['vec', 4.9, 5, 9.6, 2.8, '', { c: 'r', t: 1 }]] },
  },
  essentiel: [
    ['d', 'Roche magmatique', 'Issue du refroidissement d’un magma.'],
    ['d', 'Roche sédimentaire', 'Issue du dépôt de débris, d’ions ou de restes d’êtres vivants, en surface.'],
    ['d', 'Roche métamorphique', 'Issue de la transformation d’une roche à l’état solide.'],
    ['p', 'Structures', 'Grenue, microlitique, détritique, foliée.'],
    ['p', 'Cycle', 'Érosion, dépôt, enfouissement, transformation, fusion, refroidissement, soulèvement.'],
  ],
  exemples: [
    X('Utiliser la clé', T`Une roche n’a pas de fossiles, n’est pas en feuillets, et contient des cristaux visibles gris, roses et noirs. Nommer la roche et son origine.`,
      T`Pas de fossiles ni de grains usés : question 3. ¶ Pas de feuillets : question 4. ¶ Tous les cristaux sont visibles, la roche est claire.`,
      'C’est un granite, roche magmatique refroidie lentement en profondeur.'),
    X('Suivre un grain de quartz', T`Raconter le trajet d’un grain de quartz, du granite de Saraya jusqu’à une plage, puis jusqu’à un grès.`,
      T`Le granite est altéré : les feldspaths deviennent de l’argile, le quartz est libéré. ¶ La pluie et la Falémé l’emportent, puis le fleuve Sénégal, jusqu’à la mer. ¶ Les vagues le déposent sur une plage ; il est enfoui. ¶ L’eau qui circule dépose un ciment entre les grains.`,
      'Le sable devient un grès, roche sédimentaire.'),
    X('Volume et surface', T`Les roches sédimentaires couvrent 75 % des continents avec une épaisseur moyenne de 1,8 km. La croûte continentale a 35 km d’épaisseur. Quelle part de son volume représentent-elles ?`,
      T`Épaisseur moyenne sur toute la surface : $0{,}75 \times 1{,}8 = 1{,}35$ km. ¶ Part : $\dfrac{1{,}35}{35} \approx 0{,}039$.`,
      'Environ 4 % : très étendues, mais peu épaisses.'),
  ],
  exercices: [
    C(1, 'Une roche issue du refroidissement d’un magma est :', 'sédimentaire ¶ magmatique ¶ métamorphique ¶ détritique', 1, 'C’est la définition.'),
    C(1, 'Les fossiles se trouvent surtout dans les roches :', 'magmatiques ¶ sédimentaires ¶ métamorphiques ¶ volcaniques', 1, 'La chaleur ou la déformation les détruit ailleurs.'),
    C(1, 'Le marbre provient de la transformation :', 'du granite ¶ du calcaire ¶ de l’argile ¶ du basalte', 1, 'Il est formé de cristaux de calcite.'),
    C(1, 'Une structure grenue indique un refroidissement :', 'rapide en surface ¶ lent en profondeur ¶ dans l’air ¶ dans la mer', 1, 'Les cristaux ont eu le temps de grandir.'),
    C(1, 'Pendant le métamorphisme, la roche est :', 'liquide ¶ solide ¶ gazeuse ¶ en solution', 1, 'Les minéraux se transforment sans fusion.'),
    L(2, T`Classer dans un tableau à trois colonnes : grès, gneiss, basalte, argile, granite, calcaire, schiste, marbre, sable, gabbro, quartzite, phosphate.`,
      T`**Magmatiques** : basalte, granite, gabbro. ¶ **Sédimentaires** : grès, argile, calcaire, sable, phosphate. ¶ **Métamorphiques** : gneiss, schiste, marbre, quartzite.`),
    N(2, 'Une couche de vase de 12 m d’épaisseur contient 60 % d’eau en volume. Après compaction, toute l’eau est partie. Quelle est l’épaisseur de la roche, en mètres ?', 4.8, T`Il reste 40 % du volume : $0{,}40 \times 12 = 4{,}8$ m.`, { unite: 'm', calc: () => 12 * 0.4, tol: 1e-6 }),
    L(2, T`On trouve dans la même carrière une roche blanche à coquilles et une roche blanche à grains brillants, sans coquilles. Les deux font effervescence avec l’acide. La seconde se trouve au contact d’un granite.

1. Nommer les deux roches et leur famille.
2. Expliquer la disparition des coquilles.
3. Pourquoi la transformation ne concerne-t-elle qu’une bande étroite ?`,
      T`Calcaire coquillier (**sédimentaire**) et marbre (**métamorphique**). ¶ La **chaleur** du granite a fait recristalliser la calcite : les coquilles ont disparu dans les nouveaux cristaux. ¶ Le granite s’est refroidi : la température élevée n’a touché que les roches **proches du contact**.`),
    N(2, 'Un massif s’élève de 0,8 mm par an et s’érode de 0,3 mm par an. De combien de mètres son altitude augmente-t-elle en 4 millions d’années ?', 2000, T`Gain : $0{,}8 - 0{,}3 = 0{,}5$ mm par an. ¶ $0{,}5 \times 4\,000\,000 = 2\,000\,000$ mm, soit 2 000 m.`, { unite: 'm', calc: () => (0.5 * 4e6) / 1000 }),
    L(2, T`Vrai ou faux ? Justifier. a) Un granite peut devenir un sable. b) Un calcaire peut devenir un granite en se refroidissant. c) Un schiste peut provenir d’une argile. d) Le cycle des roches passe toujours par les mêmes étapes dans le même ordre.`,
      T`a) **Vrai** : altération et érosion libèrent les grains de quartz. ¶ b) **Faux** : il faudrait une fusion, et le calcaire ne contient pas la silice du granite. ¶ c) **Vrai** : par métamorphisme. ¶ d) **Faux** : toute roche peut être érodée, transformée ou fondue selon son histoire.`),
    N(3, 'Un fleuve transporte 5,4 millions de tonnes de sédiments par an vers la mer. Ils se déposent sur 2 000 km² avec une masse volumique de 1 800 kg/m³. Quelle épaisseur, en mm, se dépose chaque année ?', 1.5, T`Volume : $\dfrac{5{,}4 \times 10^{9}}{1800} = 3 \times 10^{6}$ m³. ¶ Surface : $2 \times 10^{9}$ m². ¶ Épaisseur : $\dfrac{3 \times 10^{6}}{2 \times 10^{9}} = 1{,}5 \times 10^{-3}$ m, soit 1,5 mm.`, { unite: 'mm', calc: () => (5.4e9 / 1800 / 2e9) * 1000, tol: 1e-6 }),
    L(3, T`**Enquête sur quatre échantillons.**

| | Structure | Composition | SiO₂ | Acide | Gisement |
|---|---|---|---|---|---|
| A | feuillets, lits clairs et sombres | quartz, feldspath, mica | 69 % | non | massif ancien |
| B | grenue, sans orientation | quartz, feldspath, mica | 71 % | non | massif, au milieu de A |
| C | grains arrondis cimentés | quartz | 93 % | non | strates sur A et B |
| D | pâte sombre, microlites | plagioclase, pyroxène, olivine | 49 % | non | filon traversant A, B et C |

1. Nommer les roches et leur famille.
2. A et B ont presque la même composition. Quel lien peut-il exister entre elles ?
3. D’où vient le quartz de C ?
4. Classer les quatre roches de la plus ancienne à la plus récente. Justifier.`,
      T`A : **gneiss**, métamorphique. B : **granite**, magmatique. C : **grès**, sédimentaire. D : **basalte**, magmatique volcanique. ¶ La **fusion partielle** de A a pu donner le magma qui a formé B (anatexie). ¶ De l’**érosion** de A et de B. ¶ **A, B, C, D** : B est au milieu de A et vient de sa fusion ; C repose sur les deux ; D les **recoupe** tous.`),
  ],
  questions: [
    V('Le béton est-il une roche ?', 'Non : c’est un matériau fabriqué. Mais il ressemble à une roche détritique, avec des grains et un ciment.'),
    V('Pourquoi les roches sédimentaires sont-elles en couches ?', 'Les dépôts se font les uns sur les autres, et leur nature change avec le temps.'),
    V('Pourquoi trouve-t-on du granite en surface s’il se forme en profondeur ?', 'Les terrains ont été soulevés et l’érosion a enlevé les roches qui le recouvraient.'),
    V('Que veut dire « roche silicatée » ?', 'Une roche dont les minéraux contiennent du silicium lié à l’oxygène.'),
  ],
  quiz: [
    Q('Le gneiss est une roche :', 'magmatique ¶ métamorphique ¶ sédimentaire ¶ biologique', 1, 'Ses minéraux sont alignés en lits.'),
    Q('Le passage d’un sédiment à une roche dure s’appelle :', 'l’érosion ¶ la diagenèse ¶ la fusion ¶ l’altération', 1, 'Compaction et cimentation.'),
    Q('Une roche microlitique s’est refroidie :', 'très lentement ¶ rapidement, en surface ¶ sans jamais avoir été liquide ¶ dans une nappe d’eau douce', 1, 'Les cristaux sont restés petits.'),
    Q('Le moteur de l’érosion est :', 'la chaleur interne ¶ l’énergie du Soleil ¶ le magnétisme ¶ la fusion', 1, 'Elle entretient le cycle de l’eau et les vents.'),
    Q('L’anatexie est :', 'une altération ¶ une fusion partielle ¶ un dépôt ¶ un séisme', 1, 'Elle donne un magma granitique.'),
    Q('La roche la plus pauvre en silice est :', 'le granite ¶ le basalte ¶ la péridotite ¶ la rhyolite', 2, 'Environ 43 %.'),
  ],
  controles: [['part', () => [(0.75 * 1.8) / 35, 0.039, 0.001]]],
});
