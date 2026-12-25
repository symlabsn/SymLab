// SVT Première S, L17 : géologie du Sénégal. Contenu original SymLab ; faits recoupés (voir docs/curriculum/validation-log.md).
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { CONTOUR_SENEGAL, SOCLE_SENEGAL, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L17', {
  source: programme('Première S2', 'thème 6, géologie du Sénégal'),
  objectifs: T`
Localiser les deux grands ensembles géologiques du Sénégal.
Décrire la succession des terrains du bassin sédimentaire.
Situer le volcanisme de la presqu’île du Cap-Vert.
Retracer les grandes étapes de l’histoire géologique du pays.`,
  prerequis: T`
Lecture d’une carte géologique (leçon L16).
Échelle des temps géologiques (leçon L15).`,
  cours: T`
## 1. Deux grands ensembles
[[carte]]

| | Socle | Bassin sédimentaire |
|---|---|---|
| Situation | sud-est : Bakel, Kédougou | tout le reste du pays |
| Surface | moins d’un cinquième du territoire | plus des quatre cinquièmes |
| Âge | plus de 500 Ma, jusqu’à plus de 2 000 Ma | moins de 200 Ma en grande partie |
| Roches | schistes, quartzites, granites, roches volcaniques anciennes | sables, grès, argiles, marnes, calcaires |
| Structure | plissée, faillée, transformée | presque horizontale, épaissie vers l’ouest |
| Relief | collines du sud-est, point haut du pays (près de 650 m) | plaines et plateaux bas |

## 2. Le socle du Sénégal oriental
**a) La boutonnière de Kédougou-Kéniéba.** On appelle **boutonnière** une zone où l’érosion a mis à nu des roches anciennes, entourées de terrains plus jeunes. Ses roches, dites **birimiennes**, ont environ **2 milliards d’années**.

- à l’ouest, l’ensemble de **Mako** : surtout d’anciennes laves (basaltes, andésites) ;
- à l’est, l’ensemble de **Dialé-Daléma** : surtout d’anciens sédiments devenus schistes, quartzites et marbres ;
- de grands massifs de **granite** les traversent.

De longues **failles** ont guidé des eaux chaudes chargées de métaux : c’est l’origine de l’**or** de la région.

**b) La chaîne des Mauritanides.** Une bande plissée nord-sud, de Bakel à la frontière guinéenne, marque une ancienne chaîne de montagnes, usée par l’érosion.

## 3. Le bassin sédimentaire
[[coupe]]

Il s’est rempli depuis l’ouverture de l’**Atlantique**. Les couches, minces à l’est, atteignent **plusieurs milliers de mètres** près de la côte. Les plus anciennes ne sont connues que par **forage**.

| Âge | Terrains principaux | Où les voir ? | Intérêt |
|---|---|---|---|
| Quaternaire | dunes, vases, amas de coquilles | littoral, delta, Ferlo | sables, sel |
| Miocène-Pliocène (**Continental terminal**) | grès argileux rouges, cuirasse latéritique | centre, Casamance, Saloum | nappes, latérite des routes |
| Éocène | marnes, calcaires, argiles, **phosphates** | Bargny, Taïba, Matam | ciment, engrais |
| Paléocène | calcaires à coquilles et à algues | Pout, Popenguine | eau, pierres |
| Crétacé supérieur (**Maastrichtien**) | sables et grès | massif de Ndiass | grande **nappe d’eau** profonde |

Le massif de **Ndiass** est un **horst** : un bloc soulevé entre des failles. Voilà pourquoi des terrains crétacés, partout ailleurs enfouis, y affleurent.

## 4. Le volcanisme de la presqu’île du Cap-Vert
Deux épisodes se distinguent :

1. un épisode **miocène** : coulées et filons de lave sombre, parfois débités en **colonnes** : Gorée, cap Manuel, îles des Madeleines, pointe de Fann ;
2. un épisode **quaternaire**, après un long repos : les **Mamelles**, restes d’un volcan, avec des cendres (tufs), des **scories** et de la **dolérite**.

Ces laves protègent les falaises contre les vagues et ont fourni des pierres de construction. L’activité a cessé depuis plusieurs centaines de milliers d’années.

## 5. Une histoire en six étapes
[[histoire]]

1. vers 2 200 à 2 000 Ma : volcans, dépôts, plissements, granites (Birimien) ;
2. fin du Précambrien et Paléozoïque : bassins, puis formation de la chaîne des **Mauritanides** ;
3. long temps d’**érosion** ;
4. à partir de 200 Ma environ : l’Atlantique s’ouvre, le bassin s’enfonce et se remplit ;
5. à l’Éocène, une mer chaude et peu profonde dépose calcaires et phosphates ; elle se retire ensuite, et des dépôts **continentaux** la remplacent ;
6. au Quaternaire : périodes sèches (grandes **dunes rouges**, il y a environ 20 000 ans) et humides ; il y a environ 5 500 ans, la mer entrait profondément dans le delta du Sénégal et le Saloum.

## 6. Les eaux souterraines
| Nappe | Profondeur | Particularité |
|---|---|---|
| Sables du littoral (Niayes) | quelques mètres | facile à atteindre, fragile (pollution, sel) |
| Calcaires paléocènes | quelques dizaines de mètres | fissures : grand débit |
| Continental terminal | 20 à 100 m | puits villageois |
| **Maastrichtien** | 50 à 500 m et plus | la plus étendue ; parfois salée ou trop riche en **fluor** au centre du pays |

Trop de fluor tache les dents et déforme les os : l’eau doit être analysée.

## 7. Erreurs fréquentes
- Croire que tout le Sénégal est fait de sable : le sable cache des couches de toutes sortes.
- Appeler les Mamelles des collines de sable : ce sont des restes de volcan.
- Confondre latérite et lave : la latérite vient de l’**altération** des roches sous climat chaud et humide.`,
  figures: {
    carte: { titre: 'Carte géologique très simplifiée du Sénégal (contours approchés).', vue: [-18.4, -7.9, 11.9, 17], l: 500, h: 250, objets: [['poly', CONTOUR_SENEGAL, { f: '#fde68a', c: 'n', e: 2 }], ['poly', SOCLE_SENEGAL, { f: '#f9a8d4', c: 'n' }], ['cer', -17.42, 14.72, 0.12, { f: '#111827', c: '#111827' }], ['cer', -17.05, 14.6, 0.1, { f: '#4ade80', c: '#15803d' }], ['txt', -17.5, 15.05, 'Dakar', { s: 12, a: 'end' }], ['pt', -12.46, 14.9, '', { c: 'n' }], ['txt', -12.2, 14.95, 'Bakel', { s: 12, a: 'start' }], ['pt', -12.18, 12.55, '', { c: 'n' }], ['txt', -12.15, 12.85, 'Kédougou', { s: 11 }], ['pt', -13.67, 13.77, '', { c: 'n' }], ['txt', -13.95, 14.05, 'Tambacounda', { s: 12 }], ['pt', -13.25, 15.65, '', { c: 'n' }], ['txt', -13, 15.75, 'Matam', { s: 12, a: 'start' }], ['pt', -16.5, 16.02, '', { c: 'n' }], ['txt', -16.75, 16.2, 'Saint-Louis', { s: 12, a: 'end' }], ['pt', -16.27, 12.58, '', { c: 'n' }], ['txt', -15.95, 12.85, 'Ziguinchor', { s: 12 }], ['txt', -15, 15.3, 'bassin sédimentaire', { s: 13 }], ['rect', -10.9, 15.9, 0.45, 0.35, { f: '#fde68a', c: 'n' }], ['txt', -10.3, 16.02, 'bassin sédimentaire', { s: 11, a: 'start' }], ['rect', -10.9, 15.2, 0.45, 0.35, { f: '#f9a8d4', c: 'n' }], ['txt', -10.3, 15.32, 'socle ancien', { s: 11, a: 'start' }], ['cer', -10.68, 14.68, 0.12, { f: '#111827', c: '#111827' }], ['txt', -10.3, 14.62, 'volcanisme récent', { s: 11, a: 'start' }], ['cer', -10.68, 14, 0.1, { f: '#4ade80', c: '#15803d' }], ['txt', -10.3, 13.93, 'massif de Ndiass', { s: 11, a: 'start' }]] },
    coupe: { titre: 'Coupe schématique ouest-est du bassin (relief et épaisseurs exagérés).', vue: [-7.4, 17.6, -0.6, 6.6], l: 520, objets: [['poly', [[0, 0], [0, 1], [5, 2.4], [10, 3.9], [13.4, 5], [17, 5.4], [17, 0]], { f: '#f9a8d4', c: 'n' }], ['poly', [[0, 1], [5, 2.4], [10, 3.9], [11.6, 4.42], [6, 3.4], [0, 2.4]], { f: '#a7f3d0', c: 'n' }], ['poly', [[0, 2.4], [6, 3.4], [11.6, 4.42], [12.4, 4.68], [6, 3.95], [0, 3.3]], { f: '#86efac', c: 'n' }], ['poly', [[0, 3.3], [6, 3.95], [12.4, 4.68], [12.9, 4.84], [6, 4.4], [0, 4.1]], { f: '#fdba74', c: 'n' }], ['poly', [[0, 4.1], [6, 4.4], [12.9, 4.84], [13.4, 5], [6, 4.9], [0, 4.7]], { f: '#fde68a', c: 'n' }], ['txt', 0.2, 5.5, 'ouest : Dakar', { s: 13, a: 'start' }], ['txt', 16.8, 6, 'est : Kédougou', { s: 13, a: 'end' }], ['txt', 12.6, 1.8, 'socle', { s: 15 }], ['txt', -0.3, 4.3, 'Miocène à Quaternaire', { s: 12, a: 'end' }], ['txt', -0.3, 3.6, 'Paléocène, Éocène', { s: 12, a: 'end' }], ['txt', -0.3, 2.75, 'Maastrichtien', { s: 12, a: 'end' }], ['txt', -0.3, 1.6, 'Crétacé et plus ancien', { s: 12, a: 'end' }]] },
    histoire: { titre: 'Les grandes étapes de l’histoire géologique du Sénégal (durées non proportionnelles).', vue: [-0.6, 18.6, -1.6, 3.4], l: 520, objets: [...[['Birimien', '2 200 Ma', '#f9a8d4'], ['Mauritanides', '300 Ma', '#c4b5fd'], ['érosion', '', '#e2e8f0'], ['Atlantique', '200 Ma', '#93c5fd'], ['phosphates', '45 Ma', '#fdba74'], ['dunes', '20 000 ans', '#fde68a']].flatMap(([n, a, f], i) => [['bloc', i * 3.05, 0.4, 2.75, 1.5, n, { f, s: 11 }], ['txt', i * 3.05 + 1.35, -0.4, a, { s: 12, c: 'r' }], ...(i ? [['seg', i * 3.05 - 0.35, 1.15, i * 3.05, 1.15, { c: 'n', e: 2 }]] : [])]), ['vec', 0, 2.7, 18, 2.7, '', { c: 'g' }], ['txt', 9, 3.05, 'temps', { s: 12, c: 'g' }]] },
  },
  essentiel: [
    ['p', 'Deux ensembles', 'Socle ancien au sud-est ; bassin sédimentaire sur plus des quatre cinquièmes du pays.'],
    ['p', 'Socle', 'Roches birimiennes d’environ 2 milliards d’années : Mako, Dialé-Daléma, granites, or.'],
    ['p', 'Bassin', 'Couches presque horizontales, épaissies vers l’ouest : Crétacé à Quaternaire.'],
    ['p', 'Volcanisme', 'Miocène : Gorée, cap Manuel. Quaternaire : Mamelles.'],
    ['p', 'Eau', 'La nappe du Maastrichtien est la plus étendue.'],
  ],
  exemples: [
    X('Interpréter un forage', T`Un forage traverse 40 m de sable, 60 m de calcaire paléocène, puis atteint des sables maastrichtiens jusqu’à 300 m. Le sol est à 25 m d’altitude. À quelle altitude se trouve le sommet du Maastrichtien ? Quelle est son épaisseur traversée ?`,
      T`Profondeur du sommet : $40 + 60 = 100$ m. ¶ Altitude : $25 - 100 = -75$ m. ¶ Épaisseur : $300 - 100 = 200$ m.`,
      'Le sommet est à 75 m sous le niveau de la mer ; le forage traverse 200 m de Maastrichtien, réservoir d’eau.'),
    X('Expliquer un affleurement', T`Autour de Ndiass, on trouve du Maastrichtien en surface, alors qu’à 20 km de là, le même terrain est à plus de 300 m de profondeur. Proposer une explication.`,
      T`Les couches sont presque horizontales : l’érosion seule n’explique pas un tel écart. ¶ Des failles bordent le massif. ¶ Le bloc central a été soulevé, ou les blocs voisins se sont enfoncés, puis l’érosion a enlevé les terrains plus récents.`,
      'Ndiass est un horst.'),
    X('Comparer deux roches noires', T`On trouve à Mako et aux Mamelles des roches volcaniques sombres. Ont-elles la même histoire ?`,
      T`À Mako, les laves ont environ 2 milliards d’années ; elles sont plissées et transformées. ¶ Aux Mamelles, elles ont moins de quelques millions d’années et sont intactes.`,
      'Même origine magmatique, mais deux époques séparées par près de la moitié de l’histoire de la Terre.'),
  ],
  exercices: [
    C(1, 'Le socle ancien du Sénégal affleure :', 'dans la région de Dakar ¶ au sud-est, vers Kédougou ¶ dans le delta du Sénégal ¶ en basse Casamance', 1, 'Et aussi vers Bakel.'),
    C(1, 'Les Mamelles sont :', 'des dunes ¶ les restes d’un volcan ¶ des récifs ¶ un horst de calcaire', 1, 'Volcanisme quaternaire.'),
    C(1, 'Les phosphates du Sénégal se sont formés surtout :', 'au Précambrien ¶ à l’Éocène ¶ au Quaternaire ¶ au Jurassique', 1, 'Dans une mer chaude et peu profonde.'),
    C(1, 'La plus grande nappe d’eau profonde du pays se trouve dans :', 'le granite ¶ les sables du Maastrichtien ¶ les dunes ¶ les basaltes', 1, 'Au Crétacé supérieur.'),
    N(1, 'Un forage de 380 m traverse 90 m de terrains tertiaires, puis le Maastrichtien. Quelle épaisseur de Maastrichtien a-t-il traversée, en mètres ?', 290, T`$380 - 90 = 290$ m.`, { unite: 'm', calc: () => 380 - 90 }),
    L(2, T`Associer à chaque lieu un terrain et un âge : Kédougou ; Gorée ; Taïba ; Ndiass ; dunes de Lompoul.

Terrains : sable éolien ; grès et sables ; schistes et granites ; lave sombre ; phosphates.
Âges : Birimien ; Crétacé supérieur ; Éocène ; Miocène ; Quaternaire.`,
      T`**Kédougou** : schistes et granites, Birimien. ¶ **Gorée** : lave sombre, Miocène. ¶ **Taïba** : phosphates, Éocène. ¶ **Ndiass** : grès et sables, Crétacé supérieur. ¶ **Lompoul** : sable éolien, Quaternaire.`),
    N(2, 'Le sommet d’une couche est à -40 m d’altitude au point A et à -290 m au point B, situé 50 km plus à l’ouest. Quelle est sa pente moyenne, en mètres par kilomètre ?', 5, T`$\dfrac{290 - 40}{50} = \dfrac{250}{50} = 5$ m/km : la couche paraît horizontale sur le terrain.`, { unite: 'm/km', calc: () => 250 / 50 }),
    L(2, T`Voici trois forages d’ouest en est (profondeur du socle) : A : non atteint à 3 000 m ; B : 1 100 m ; C : 60 m.

1. Que montre cette série ?
2. À quel grand événement est liée la forme du bassin ?
3. Pourquoi cherche-t-on le pétrole et le gaz plutôt à l’ouest ?`,
      T`Le socle **s’enfonce vers l’ouest** et les sédiments **s’épaississent**. ¶ À l’ouverture de l’**Atlantique** : le bord du continent s’est enfoncé en se remplissant. ¶ Il faut une grande **épaisseur** de sédiments riches en matière organique, enfouis assez profondément pour se transformer, avec des roches réservoirs.`),
    N(2, 'Le Sénégal a une superficie de 196 700 km². Si le socle en occupe 17 %, quelle surface cela représente-t-il, en km² ? Arrondir à l’unité.', 33439, T`$0{,}17 \times 196\,700 = 33\,439$ km².`, { unite: 'km²', tol: 1, calc: () => 0.17 * 196700 }),
    L(2, T`Dans le delta du Sénégal, à 100 km de la mer, on trouve sous la vase une couche de coquilles d’*Anadara* (pagnes) datée de 5 500 ans, à peu près au niveau actuel de la mer.

1. Que prouve cette couche ?
2. Quel principe utilise-t-on ?
3. Quelles conséquences aurait aujourd’hui une hausse d’un mètre du niveau de la mer pour le littoral ?`,
      T`La mer recouvrait cette zone il y a **5 500 ans** : la côte était bien plus à l’intérieur. ¶ L’**actualisme** : ces coquillages vivent aujourd’hui dans des eaux salées peu profondes. ¶ Inondation des zones basses (Saint-Louis, Saloum, Casamance), **salinisation** des nappes et des sols, recul des plages.`),
    N(3, 'Dans le bassin, 1 800 m de sédiments se sont déposés entre 100 et 40 Ma. Quelle est la vitesse moyenne de dépôt, en millimètres par millier d’années ?', 30, T`Durée : 60 Ma, soit 60 000 milliers d’années. ¶ $1\,800$ m $= 1\,800\,000$ mm. ¶ $\dfrac{1\,800\,000}{60\,000} = 30$ mm par millier d’années.`, { unite: 'mm/ka', calc: () => 1800000 / 60000 }),
    L(3, T`**L’eau d’un village.** Dans le centre du pays, un village utilise un puits de 25 m (Continental terminal), qui tarit en mai. Un géologue propose un forage de 280 m dans le Maastrichtien. L’analyse de l’eau donne : sel 0,9 g/L ; fluor 3,2 mg/L (limite conseillée : 1,5 mg/L).

1. Pourquoi le puits tarit-il en mai ?
2. Quels sont les avantages du forage ?
3. L’eau est-elle bonne à boire tous les jours ? Quel risque y a-t-il pour les enfants ?
4. On mélange cette eau avec une eau de pluie sans fluor. Quelle proportion maximale d’eau du forage peut-on mettre ?
5. Pourquoi faut-il pomper avec modération une nappe dont l’eau a plusieurs milliers d’années ?`,
      T`Fin de la **saison sèche** : la nappe, alimentée par la pluie, est au plus bas. ¶ Nappe épaisse, étendue, **protégée** des pollutions de surface, disponible toute l’année. ¶ Non : le **fluor** dépasse deux fois la limite ; risque de **fluorose** (dents tachées, os fragilisés). ¶ $\dfrac{1{,}5}{3{,}2} \approx 0{,}47$ : au plus 47 % d’eau du forage. ¶ Elle se **renouvelle très lentement** : si l’on pompe plus que la recharge, le niveau baisse et l’eau salée peut avancer.`),
  ],
  questions: [
    V('Pourquoi trouve-t-on des coquilles marines loin de la côte ?', 'La mer a recouvert une grande partie du pays à plusieurs époques.'),
    V('Y a-t-il encore des volcans actifs au Sénégal ?', 'Non. Le dernier épisode, au Cap-Vert, est terminé depuis plusieurs centaines de milliers d’années.'),
    V('Pourquoi les couches du bassin sont-elles presque horizontales ?', 'Elles n’ont pas été prises dans une collision de continents depuis leur dépôt ; elles sont seulement coupées par quelques failles.'),
    V('Que signifie « birimien » ?', 'C’est le nom donné à des roches d’Afrique de l’Ouest âgées d’environ 2 milliards d’années, d’après la rivière Birim, au Ghana.'),
  ],
  quiz: [
    Q('Le bassin sédimentaire du Sénégal s’épaissit :', 'vers l’est ¶ vers l’ouest ¶ vers le centre seulement ¶ nulle part', 1, 'Vers l’Atlantique.'),
    Q('L’ensemble de Mako est formé surtout :', 'de dunes ¶ d’anciennes laves ¶ de phosphates ¶ de calcaires coquilliers', 1, 'Il est birimien.'),
    Q('Un horst est :', 'un bloc effondré ¶ un bloc soulevé entre des failles ¶ un volcan ¶ un pli', 1, 'Comme le massif de Ndiass.'),
    Q('Le Continental terminal est formé de :', 'granites ¶ grès argileux ¶ calcaires marins ¶ laves', 1, 'Dépôts continentaux du Miocène et du Pliocène.'),
    Q('La cuirasse latéritique vient :', 'd’une coulée de lave ¶ de l’altération des roches en climat chaud et humide ¶ d’un dépôt marin ¶ d’un séisme', 1, 'Elle est riche en fer et en aluminium.'),
    Q('Les grandes dunes rouges du nord datent d’une période :', 'très humide ¶ très sèche ¶ glaciaire avec neige au Sénégal ¶ volcanique', 1, 'Il y a environ 20 000 ans.'),
  ],
  controles: [['fluor', () => [1.5 / 3.2, 0.47, 0.005]]],
});
