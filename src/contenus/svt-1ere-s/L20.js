// SVT Première S, L20 : roches sédimentaires et résiduelles. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L20', {
  source: programme('Première S2', 'thème 7, roches sédimentaires et roches résiduelles'),
  objectifs: T`
Décrire les étapes de la formation d’une roche sédimentaire.
Classer les roches détritiques, chimiques et biologiques.
Expliquer la formation des roches résiduelles : latérite, bauxite, kaolin.
Utiliser un diagramme de Hjulström et une analyse de grains.`,
  prerequis: T`
Les grands types de roches (leçon L18).
Solutions, ions et acide carbonique (chimie).`,
  cours: T`
## 1. De la roche mère à la roche sédimentaire
[[etapes]]

1. **Altération** : désagrégation physique (écarts de température, racines) et transformation **chimique** par l’eau et le CO₂.
2. **Érosion et transport** : par l’eau, le vent. Les ions sont transportés **dissous**, les argiles en **suspension**, les sables par bonds, les galets en roulant.
3. **Sédimentation** : quand le courant faiblit, les plus gros grains se déposent les premiers.
4. **Diagenèse** : le sédiment enfoui se tasse (**compaction**), perd son eau, et des minéraux déposés entre les grains les soudent (**cimentation**).

**Altération du feldspath** :

$$\text{feldspath} + \text{eau} + \text{CO}_2 \rightarrow \text{argile} + \text{ions dissous}$$

**Dissolution du calcaire** :

$$\text{CaCO}_3 + \text{CO}_2 + \text{H}_2\text{O} \rightleftarrows \text{Ca}^{2+} + 2\,\text{HCO}_3^-$$

Vers la droite, le calcaire se dissout (grottes) ; vers la gauche, il précipite (stalactites, coquilles).

## 2. Les roches détritiques
Elles sont formées de **débris**. On les classe par la **taille des grains**.

| Taille | Sédiment meuble | Roche cimentée |
|---|---|---|
| plus de 2 mm | galets, graviers | **conglomérat** (poudingue si grains arrondis, brèche si grains anguleux) |
| 0,063 à 2 mm | **sable** | **grès** |
| 0,004 à 0,063 mm | silt, limon | siltite |
| moins de 0,004 mm | **argile**, vase | argilite |

**Lire un grain de quartz** : anguleux et brillant, il a peu voyagé ; arrondi et luisant (**émoussé luisant**), il a été roulé dans l’eau ; rond et **mat**, il a été transporté par le vent.

[[hjulstrom]]

Pour arracher une vase, il faut un courant plus fort que pour arracher un sable moyen, car ses grains sont **collés** entre eux.

## 3. Les roches chimiques et biologiques
| Roche | Origine | Exemple au Sénégal |
|---|---|---|
| **Calcaire** | accumulation de coquilles, d’algues, de micro-organismes, ou précipitation | Bargny, Popenguine |
| **Marne** | mélange de calcaire et d’argile | région de Rufisque |
| **Phosphate** | matière organique, os, dents, dans une mer riche en plancton | Taïba, Matam |
| **Évaporites** : gypse, **sel gemme** | évaporation d’une eau salée | dépôts de sel du Saloum |
| **Charbon, pétrole** | matière organique enfouie à l’abri de l’air | tourbe des Niayes ; pétrole en mer |

**Ordre de dépôt des évaporites** : calcaire, puis gypse, puis sel de cuisine, selon leur solubilité croissante.

Du **charbon** : tourbe → lignite → houille → anthracite ; la teneur en carbone augmente avec l’enfouissement.

## 4. Les roches résiduelles
**Définition.** Une **roche résiduelle** est ce qui reste **sur place** quand l’eau a emporté les éléments solubles de la roche mère.

[[profil]]

En climat **chaud et humide**, l’altération est poussée : la silice et les ions Na⁺, K⁺, Ca²⁺ et Mg²⁺ partent ; le **fer** et l’**aluminium**, très peu solubles, restent.

| Roche résiduelle | Contient surtout | Usage |
|---|---|---|
| **Latérite** (cuirasse) | oxydes de fer, argile | pistes, routes, briques |
| **Bauxite** | hydroxydes d’aluminium | minerai d’aluminium |
| **Kaolin** | argile blanche | céramique, papier |
| **Arène** | quartz, feldspaths abîmés | sable de construction |

La cuirasse latéritique couvre une grande partie du centre et de l’est du Sénégal. Quand la forêt disparaît, elle **durcit** à l’air et rend les sols difficiles à cultiver. D’où l’intérêt de garder un couvert végétal.

## 5. Ce que raconte une roche sédimentaire
Taille des grains : force du courant. Fossiles : milieu et âge. Couleur : rouge à l’air (fer oxydé), noire sans dioxygène (matière organique). **Figures** : rides, fentes de dessèchement, traces.

## 6. Erreurs fréquentes
- Dire que la latérite est volcanique parce qu’elle a des trous.
- Croire que l’argile est toujours imperméable quand elle est sèche et fissurée.
- Confondre **altération** (transformation sur place) et **érosion** (enlèvement).`,
  figures: {
    etapes: { titre: 'De l’altération à la diagenèse.', vue: [-0.6, 18.6, -1.6, 6.4], l: 520, objets: [['poly', [[0, 0], [0, 5.4], [2, 5], [4, 3.4], [8, 2.5], [11, 2], [18, 1.2], [18, 0]], { f: '#e7d8bd', c: '#78350f', e: 2 }], ['poly', [[11, 2], [18, 2], [18, 1.2]], { f: '#93c5fd', c: '#2563eb' }], ['poly', [[11.6, 1.93], [18, 1.2], [18, 0.75], [13, 1.3]], { f: '#fde68a', c: '#a16207' }], ['poly', [[13, 1.3], [18, 0.75], [18, 0.2], [14.5, 0.7]], { f: '#d6b14a', c: '#a16207' }], ['txt', 1.8, 5.8, 'altération', { s: 13, c: 'r' }], ['vec', 4, 4.2, 8.6, 3.1, '', { c: 'b' }], ['txt', 7.4, 4.3, 'érosion, transport', { s: 13, c: 'b' }], ['vec', 14, 3.6, 14, 1.8, '', { c: '#a16207' }], ['txt', 14, 4, 'sédimentation', { s: 13, c: '#a16207' }], ['txt', 16, -0.6, 'diagenèse', { s: 13 }], ['seg', 16, -0.25, 16.4, 0.5, { c: 'g' }], ...[[2.4, 4.6], [3.2, 4], [5, 3.1], [6.4, 2.8]].map(([x, y]) => ['cer', x, y + 0.1, 0.13, { f: '#a16207', c: '#78350f' }])] },
    hjulstrom: { titre: 'Diagramme de Hjulström simplifié : que devient un grain selon la vitesse du courant ?', vue: [-1.3, 9, -1.1, 6.9], l: 470, h: 300, objets: [['poly', [[0, 4.9], [1.4, 4.1], [3, 3.35], [4, 3.2], [5, 3.6], [6.4, 4.4], [8, 5.4], [8, 6.2], [0, 6.2]], { f: '#fecaca', c: '#dc2626' }], ['poly', [[1.9, 0], [2.8, 0.8], [4, 2.2], [5.2, 3], [6.5, 3.8], [8, 4.8], [8, 0]], { f: '#fde68a', c: '#a16207' }], ['seg', 0, 0, 8.3, 0, { c: 'n', e: 2 }], ['seg', 0, 0, 0, 6.5, { c: 'n', e: 2 }], ...[['0,001', 0], ['0,01', 1.6], ['0,1', 3.2], ['1', 4.8], ['10', 6.4], ['100', 8]].flatMap(([n, x]) => [['seg', x, 0, x, -0.12, { c: 'n' }], ['txt', x, -0.5, n, { s: 11 }]]), ...[['0,1', 0.6], ['1', 2], ['10', 3.4], ['100', 4.8], ['1 000', 6.2]].flatMap(([n, y]) => [['seg', 0, y, -0.12, y, { c: 'n' }], ['txt', -0.2, y - 0.1, n, { s: 11, a: 'end' }]]), ['txt', 4.6, -0.95, 'taille des grains (mm)', { s: 12 }], ['txt', 0.2, 6.55, 'vitesse (cm/s)', { s: 12, a: 'start' }], ['txt', 3.6, 5.1, 'ÉROSION', { s: 15, c: 'r' }], ['txt', 1.6, 2.6, 'TRANSPORT', { s: 15, c: 'b' }], ['txt', 5.9, 1.4, 'DÉPÔT', { s: 15, c: '#a16207' }]] },
    profil: { titre: 'Profil d’altération en climat chaud et humide.', vue: [-6.6, 13, -0.6, 7.6], l: 460, objets: [['rect', 0, 6, 5, 0.6, { f: '#78350f', c: 'n' }], ['rect', 0, 4.6, 5, 1.4, { f: '#b91c1c', c: 'n' }], ['rect', 0, 2.8, 5, 1.8, { f: '#fca5a5', c: 'n' }], ['rect', 0, 1.6, 5, 1.2, { f: '#fde68a', c: 'n' }], ['rect', 0, 0, 5, 1.6, { f: '#cbd5e1', c: 'n' }], ['txt', 5.3, 6.15, 'sol', { s: 13, a: 'start' }], ['txt', 5.3, 5.2, 'cuirasse : fer, aluminium', { s: 13, a: 'start' }], ['txt', 5.3, 3.6, 'argile tachetée', { s: 13, a: 'start' }], ['txt', 5.3, 2.1, 'arène', { s: 13, a: 'start' }], ['txt', 5.3, 0.7, 'roche mère', { s: 13, a: 'start' }], ['vec', -1, 7.2, -1, 5.2, '', { c: 'b' }], ['txt', -1.3, 6.3, 'pluie chaude', { s: 12, a: 'end', c: 'b' }], ['vec', -1, 3, -1, 0.6, '', { c: 'v' }], ['txt', -1.3, 2.1, 'silice, Na^+, K^+,', { s: 12, a: 'end', c: 'v' }], ['txt', -1.3, 1.4, 'Ca^{2+} emportés', { s: 12, a: 'end', c: 'v' }]] },
  },
  essentiel: [
    ['p', 'Étapes', 'Altération, érosion et transport, sédimentation, diagenèse.'],
    ['p', 'Roches détritiques', 'Classées par taille des grains : conglomérat, grès, siltite, argilite.'],
    ['p', 'Chimiques et biologiques', 'Calcaire, phosphate, évaporites, charbon, pétrole.'],
    ['d', 'Roche résiduelle', 'Reste sur place après le départ des éléments solubles : latérite, bauxite, kaolin.'],
    ['f', 'Calcaire', T`$\text{CaCO}_3 + \text{CO}_2 + \text{H}_2\text{O} \rightleftarrows \text{Ca}^{2+} + 2\,\text{HCO}_3^-$`],
  ],
  exemples: [
    X('Nommer un sédiment', T`On tamise 200 g de sédiment : 6 g dépassent 2 mm, 170 g mesurent entre 0,063 et 2 mm, le reste est plus fin. Nommer ce sédiment et la roche qu’il donnerait.`,
      T`Part de sable : $\dfrac{170}{200} = 0{,}85$ : soit 85 %. ¶ Reste fin : $200 - 6 - 170 = 24$ g. ¶ Le sable domine largement.`,
      'C’est un sable, un peu argileux. Cimenté, il donnerait un grès.'),
    X('Interpréter un dépôt', T`Dans une rivière, le courant passe de 100 à 10 cm/s. Le mélange transporté contient des graviers de 10 mm, du sable de 0,5 mm et de l’argile. Que se dépose-t-il ?`,
      T`À 10 cm/s, le gravier de 10 mm est dans la zone de dépôt. ¶ Le sable de 0,5 mm reste en transport : il se dépose vers quelques cm/s. ¶ L’argile reste en suspension, même dans un courant très faible.`,
      'Le gravier se dépose seul. C’est ce qui trie les sédiments.'),
    X('Quantité de sel', T`Un bassin de 2 000 m² contient 15 cm d’eau de mer à 35 g/L. Quelle masse de sels obtient-on par évaporation complète ?`,
      T`Volume : $2000 \times 0{,}15 = 300$ m³, soit 300 000 L. ¶ Masse : $300\,000 \times 35 = 10\,500\,000$ g.`,
      '10,5 tonnes : c’est le principe des marais salants de Kaolack.'),
  ],
  exercices: [
    C(1, 'Un grès est un sable :', 'fondu ¶ cimenté ¶ dissous ¶ brûlé', 1, 'La diagenèse a soudé les grains.'),
    C(1, 'La latérite est une roche :', 'volcanique ¶ résiduelle ¶ métamorphique ¶ biologique', 1, 'Riche en fer, restée sur place.'),
    C(1, 'Un grain de quartz rond et mat a été transporté :', 'par une rivière ¶ par le vent ¶ par un glacier ¶ par la lave', 1, 'Les chocs dans l’air dépolissent sa surface.'),
    C(1, 'Lors de l’évaporation de l’eau de mer, le dernier de ces trois à se déposer est :', 'le calcaire ¶ le gypse ¶ le sel de cuisine ¶ aucun', 2, 'Il est le plus soluble.'),
    N(1, 'Un sable de 50 g contient 4 g de coquilles. Quel est le pourcentage de coquilles ?', 8, T`$\dfrac{4}{50} = 0{,}08$ : soit 8 %.`, { unite: '%', calc: () => 8 }),
    N(2, 'On attaque 10 g de marne par l’acide. Il reste 3,8 g d’argile. Quel est le pourcentage de calcaire dans la marne ?', 62, T`Calcaire dissous : $10 - 3{,}8 = 6{,}2$ g, soit 62 %.`, { unite: '%', calc: () => 62 }),
    L(2, T`On compare trois sables : A, de la plage de Mbour ; B, d’une dune du Ferlo ; C, du pied d’un massif de granite de Kédougou. Au microscope, on voit : 1. grains anguleux, avec feldspaths et micas ; 2. grains ronds et mats, bien triés ; 3. grains arrondis et luisants, avec des débris de coquilles.

Associer et justifier.`,
      T`**A-3** : roulés dans l’eau, coquilles marines. ¶ **B-2** : transport par le **vent**. ¶ **C-1** : très peu de transport ; les feldspaths et les micas, fragiles, n’ont pas été détruits.`),
    N(2, 'Une couche de calcaire de 24 m s’est déposée en 1,2 Ma. Quelle est la vitesse moyenne de dépôt, en millimètres par millier d’années ?', 20, T`$24$ m $= 24\,000$ mm ; $1{,}2$ Ma $= 1\,200$ milliers d’années. ¶ $\dfrac{24\,000}{1\,200} = 20$ mm par millier d’années.`, { unite: 'mm/ka', calc: () => 24000 / 1200 }),
    L(2, T`Le tableau donne la composition (g pour 100 g) d’un granite et de la latérite qui le recouvre.

| | SiO₂ | Al₂O₃ | Fe₂O₃ | Na₂O + K₂O | CaO |
|---|---|---|---|---|---|
| Granite | 71 | 14 | 3 | 8 | 2 |
| Latérite | 22 | 30 | 36 | 0,2 | 0,1 |

1. Quels éléments ont été emportés ?
2. Le fer a-t-il été apporté ? Calculer le facteur d’enrichissement et proposer une autre explication.
3. Quelles conditions de climat faut-il ?`,
      T`Surtout **silice**, sodium, potassium et calcium. ¶ $\dfrac{36}{3} = 12$ : le fer est 12 fois plus concentré. Il a pu rester sur place pendant que les autres éléments partaient ; des eaux peuvent aussi en avoir apporté des zones voisines. ¶ **Chaud et humide**, avec une alternance de saisons sèches et pluvieuses.`),
    L(2, T`Une rivière, trouble en saison des pluies, traverse un lac. À la sortie, son eau est claire.

1. Où sont passées les particules ?
2. Dessiner la répartition des galets, du sable et de la vase, de l’entrée au centre du lac.
3. Quelle est la conséquence à long terme pour un barrage comme celui de Manantali ?`,
      T`Elles se sont **déposées** : la vitesse du courant a fortement baissé. ¶ **Galets** à l’entrée, puis **sable**, puis **vase** au centre et près du barrage. ¶ La retenue se **comble** peu à peu : elle contient moins d’eau ; on limite l’érosion en plantant des arbres sur le bassin versant.`),
    N(3, 'De l’eau dissout du calcaire et contient 0,2 g de CaCO₃ dissous par litre. Une source débite 5 L/s. Quel volume de roche (masse volumique 2 500 kg/m³), en m³, dissout-elle en un an de 365 jours ? Arrondir à l’unité.', 13, T`Volume d’eau : $5 \times 86400 \times 365 = 157\,680\,000$ L. ¶ Masse : $157\,680\,000 \times 0{,}2 = 31\,536\,000$ g, soit 31 536 kg. ¶ Volume : $\dfrac{31\,536}{2500} \approx 12{,}6$ m³, soit environ 13 m³.`, { unite: 'm³', tol: 0.5, calc: () => (5 * 86400 * 365 * 0.2) / 1000 / 2500 }),
    L(3, T`**Une série sédimentaire.** Dans une carrière, on relève de bas en haut : grès à grains ronds et mats, rouge, avec stratifications obliques ; conglomérat à galets arrondis et dents de requin ; calcaire à coquilles d’huîtres ; marne grise à micro-organismes marins ; calcaire à huîtres ; gypse ; argile rouge avec fentes de dessèchement ; cuirasse latéritique.

1. Donner le milieu de dépôt de chaque couche.
2. Tracer l’évolution de la profondeur de l’eau et nommer les deux mouvements de la mer.
3. Quelle couche correspond à la plus grande profondeur ? Pourquoi ?
4. Quel climat indiquent le gypse, puis la cuirasse ?`,
      T`Grès : **désert de dunes** ; conglomérat : plage ; calcaire à huîtres : mer très **peu profonde** ; marne : mer plus **profonde** et calme ; calcaire : de nouveau peu profonde ; gypse : **lagune** qui s’évapore ; argile fendillée : vasière qui se dessèche ; cuirasse : terre émergée. ¶ La mer avance (**transgression**) du conglomérat à la marne, puis se retire (**régression**). ¶ La **marne** : grains très fins et organismes du large. ¶ Gypse : **chaud et sec** ; cuirasse : **chaud et humide**, avec une saison sèche.`),
  ],
  questions: [
    V('Pourquoi l’eau d’un forage dans le calcaire laisse-t-elle un dépôt blanc dans la bouilloire ?', 'En chauffant, le CO₂ s’échappe et le carbonate de calcium précipite : c’est le tartre.'),
    V('Pourquoi un cours d’eau dépose-t-il surtout du sable dans ses courbes intérieures ?', 'Le courant y est plus lent que sur la rive extérieure.'),
    V('Le pétrole se trouve-t-il dans des lacs souterrains ?', 'Non : il imprègne les pores et les fissures d’une roche, comme l’eau dans une éponge.'),
    V('Pourquoi trouve-t-on de la bauxite dans les pays tropicaux ?', 'Elle se forme par une altération très poussée, sous un climat chaud et très humide.'),
  ],
  quiz: [
    Q('La diagenèse comprend :', 'l’érosion et le transport ¶ la compaction et la cimentation ¶ la fusion ¶ l’éruption', 1, 'Le sédiment devient une roche.'),
    Q('Une brèche contient des grains :', 'arrondis ¶ anguleux ¶ invisibles ¶ de sel', 1, 'Ils ont peu voyagé.'),
    Q('La roche formée d’un mélange de calcaire et d’argile est :', 'le grès ¶ la marne ¶ le gypse ¶ la bauxite', 1, 'Elle fait effervescence et laisse un résidu.'),
    Q('Les phosphates du Sénégal sont liés à :', 'un volcan ¶ une mer riche en plancton ¶ un glacier ¶ un granite', 1, 'Matière organique, os et dents.'),
    Q('Quand le courant ralentit, se déposent d’abord :', 'les argiles ¶ les ions ¶ les plus gros grains ¶ les gaz', 2, 'D’où le tri des sédiments.'),
    Q('Le minerai d’aluminium est :', 'la latérite à fer ¶ la bauxite ¶ le gypse ¶ le grès', 1, 'Riche en hydroxydes d’aluminium.'),
  ],
  controles: [],
});
