// SVT Seconde S, L4 : l'eau. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L4', {
  source: programme('Seconde S', 'leçon 4'),
  objectifs: T`
Décrire la répartition de l’eau sur la Terre.
Expliquer le cycle de l’eau et établir un bilan hydrique.
Présenter les ressources en eau du Sénégal.
Distinguer les usages de l’eau et calculer des besoins.
Identifier les sources de pollution et les étapes de la potabilisation.
Proposer une gestion rationnelle de la ressource.`,
  prerequis: T`
Changements d’état de l’eau.
Porosité et perméabilité du sol (leçon L3).
Conversions : 1 mm de pluie correspond à 1 L par m².`,
  cours: T`
## 1. L’eau sur la Terre
L’eau couvre plus de 70 % de la surface du globe, mais presque toute est **salée**.

[[repartition]]

- Eaux salées : environ **97,5 %** ; eaux douces : environ **2,5 %**.
- Près de **69 %** de l’eau douce est gelée (glaciers, calottes), environ **30 %** est souterraine, et moins de **1 %** se trouve dans les lacs, les rivières, les marais et l’air.

L’eau facilement utilisable est donc une toute petite part du total. Elle est de plus **inégalement répartie** dans l’espace et dans le temps.

## 2. Le cycle de l’eau
L’énergie du Soleil et la pesanteur font circuler l’eau entre les océans, l’air et les continents. La quantité totale reste la même.

[[cycle]]

- **Évaporation** : l’eau liquide passe dans l’air à l’état de vapeur.
- **Transpiration** : les feuilles rejettent de la vapeur d’eau. L’ensemble des deux est l’**évapotranspiration**.
- **Condensation** : la vapeur refroidie forme des gouttelettes, les nuages.
- **Précipitations** : pluie, grêle.
- **Ruissellement** : l’eau s’écoule en surface vers les marigots et les fleuves.
- **Infiltration** : elle pénètre dans le sol et recharge les **nappes**.

**Bilan hydrique** d’une région pendant une année :

$$P = E + R + I$$

$P$ : précipitations ; $E$ : évapotranspiration ; $R$ : ruissellement ; $I$ : infiltration. Dans le Ferlo, l’évapotranspiration reprend plus de 90 % de la pluie.

## 3. Les ressources en eau du Sénégal
### La pluie
Il pleut de juin à octobre environ. Les précipitations annuelles augmentent du nord au sud : autour de **300 mm** à Podor, **500 à 600 mm** à Thiès, plus de **1 200 mm** en Basse Casamance.

### Les eaux de surface
- Le fleuve **Sénégal**, régularisé par les barrages de Manantali (Mali) et de Diama.
- Les fleuves **Gambie** et **Casamance**, et le **Saloum**, dont l’estuaire est envahi par la mer.
- Le **lac de Guiers**, alimenté par le fleuve Sénégal, qui fournit une grande partie de l’eau potable de Dakar.
- Les mares temporaires, essentielles pour le bétail.

### Les eaux souterraines
Une **nappe** est une réserve d’eau contenue dans les pores ou les fissures d’une roche, l’**aquifère**, au-dessus d’une couche imperméable.

[[nappes]]

- **Nappe libre** (ou phréatique) : proche de la surface, rechargée par la pluie, atteinte par les puits ; elle est vulnérable aux pollutions.
- **Nappe captive** : profonde, coincée entre deux couches imperméables, sous pression. La nappe des sables du **Maastrichtien**, à plusieurs centaines de mètres de profondeur, s’étend sous la plus grande partie du bassin sédimentaire. Son eau est très ancienne et se renouvelle très lentement ; dans certaines zones du centre, elle contient trop de **fluor** ou de sel.

## 4. Les usages de l’eau
| Usage | Exemples |
|---|---|
| Agricole | irrigation du riz, de la canne à sucre, maraîchage, abreuvement |
| Domestique | boisson, cuisine, hygiène, lessive |
| Industriel | refroidissement, mines, agroalimentaire |
| Autres | pêche, navigation, hydroélectricité, tourisme |

L’**agriculture** consomme la plus grande part : environ 70 % des prélèvements dans le monde. Un adulte a besoin de 2 à 3 L de boisson par jour, davantage par forte chaleur. L’Organisation mondiale de la santé recommande au moins **50 L par personne et par jour** pour couvrir les besoins essentiels, 100 L pour un bon confort.

## 5. Pollution et risques
- **Pollution chimique** : engrais (nitrates), pesticides, métaux lourds, hydrocarbures.
- **Pollution organique** : eaux usées, déchets d’abattoir. Les bactéries qui les décomposent consomment le dioxygène, et les poissons meurent.
- **Pollution biologique** : microbes et parasites. Elle cause le choléra, la typhoïde, les diarrhées et la dysenterie.
- **Eutrophisation** : trop de nitrates et de phosphates font proliférer les algues et les plantes flottantes ; leur décomposition épuise le dioxygène.
- **Salinisation** : une nappe côtière trop pompée laisse entrer l’eau de mer.

Certaines maladies sont liées aux eaux stagnantes : le **paludisme**, transmis par l’anophèle, et la **bilharziose**, dont le parasite passe par un mollusque d’eau douce.

Les **inondations** touchent chaque hivernage les quartiers bas de la banlieue de Dakar et d’autres villes : sols imperméabilisés, nappe proche de la surface, constructions dans les bas-fonds.

## 6. Rendre l’eau potable
Une eau **potable** peut être bue sans danger : claire, sans odeur, sans microbe dangereux, avec des teneurs limitées en sels et en polluants.

[[traitement]]

1. **Dégrillage et tamisage** : on retient les gros débris.
2. **Coagulation, floculation et décantation** : un produit rassemble les fines particules en flocons qui se déposent.
3. **Filtration** sur sable.
4. **Désinfection** au chlore ou à l’ozone.

**À la maison**, si l’eau n’est pas sûre : la filtrer sur un tissu propre, puis la **faire bouillir** à gros bouillons au moins une minute, ou ajouter la dose d’**eau de Javel** indiquée sur l’emballage et attendre 30 minutes. La conserver dans un récipient propre et fermé.

Près de la mer, on peut **dessaler** l’eau par osmose inverse ; ce procédé demande beaucoup d’énergie.

## 7. Gérer et protéger la ressource
- **Économiser** : réparer les fuites, irriguer au **goutte-à-goutte**, arroser le soir, réutiliser les eaux usées traitées.
- **Protéger** : périmètres de protection autour des forages, latrines éloignées des puits (au moins 15 à 30 m, en aval), stations d’épuration.
- **Stocker** : bassins de rétention, citernes, recharge des nappes.
- **Partager** : le fleuve Sénégal est géré en commun par la Guinée, le Mali, la Mauritanie et le Sénégal au sein de l’**OMVS**.

## 8. Erreurs fréquentes
- Croire que l’eau claire est forcément potable.
- Dire que l’eau « disparaît » : elle change d’état ou de lieu.
- Confondre nappe et lac souterrain : l’eau d’une nappe remplit les pores d’une roche.
- Oublier que 1 mm de pluie sur 1 ha représente 10 m³ d’eau.`,
  figures: {
    repartition: { titre: 'Répartition de l’eau sur la Terre, puis de la seule eau douce.', vue: [0, 20, 0, 9.6], l: 520, objets: [['sect', 5, 4.6, 2.9, [[97.5, '', 'b'], [2.5, 'douce 2,5 %', 'v']], { s: 11 }], ['txt', 5, 4, 'salée 97,5 %', { s: 11 }], ['sect', 14.4, 4.6, 2.9, [[69, '', 'c'], [30, '', 'o'], [1, 'surface, air : 1 %', 'v']], { s: 11 }], ['txt', 15.6, 4, 'glaces 69 %', { s: 11 }], ['txt', 12.9, 5.6, 'nappes 30 %', { s: 11 }], ['txt', 5, 0.7, 'toute l’eau', { s: 12 }], ['txt', 14.4, 0.7, 'l’eau douce', { s: 12 }]] },
    cycle: { titre: 'Le cycle de l’eau.', vue: [0, 20, 0, 11], l: 540, objets: [['poly', [[0, 2.8], [6, 2.8], [6, 0], [0, 0]], { f: 'c', c: null }], ['poly', [[6, 2.9], [10, 3.8], [15, 5.6], [18, 7.6], [20, 7], [20, 0], [6, 0]], { f: 'o', c: 'o' }], ['poly', [[6, 1.6], [12, 2.3], [20, 3], [20, 1], [6, 0.4]], { f: 'b', c: 'b' }], ['txt', 13.4, 1.6, 'nappe', { s: 12, c: 'b' }], ['txt', 2.4, 2.1, 'océan', { s: 12, c: 'c' }], ['ell', 5, 9.3, 1.7, 0.7, { f: 'g', c: 'g' }], ['ell', 14.6, 9.7, 2.1, 0.8, { f: 'g', c: 'g' }], ['txt', 5, 9.1, 'nuage', { s: 11 }], ['vec', 2.4, 3, 3.6, 8.2, 'évaporation', { c: 'r', s: 11, dx: -14, dy: -20 }], ['vec', 7, 9.6, 12.2, 9.8, 'transport', { c: 'g', s: 11 }], ...[13.6, 14.4, 15.2].map((x) => ['seg', x, 8.6, x - 0.4, 7.1, { c: 'b', t: 1 }]), ['txt', 12.4, 7.6, 'pluie', { s: 11, c: 'b' }], ['vec', 13.4, 5.4, 8.4, 3.8, 'ruissellement', { c: 'b', s: 11, dx: -20, dy: -8 }], ['vec', 16.6, 6.2, 16.2, 3, 'infiltration', { c: 'b', s: 11, dx: 38 }], ['vec', 18.2, 7.8, 18.1, 9.4, 'transpiration', { c: 'v', s: 11, dx: -6, dy: -32 }], ['vec', 9, 1.2, 5.6, 0.8, '', { c: 'b' }]] },
    nappes: { titre: 'Nappe libre et nappe captive.', vue: [0, 18, 0, 10], l: 500, objets: [['rect', 0.4, 7, 17.2, 1.8, { f: 'j', c: 'o' }], ['rect', 0.4, 5.2, 17.2, 1.8, { f: 'c', c: 'b' }], ['rect', 0.4, 4.2, 17.2, 1, { f: '#C9A98B', c: 'n' }], ['rect', 0.4, 1.4, 17.2, 2.8, { f: 'c', c: 'b' }], ['rect', 0.4, 0.4, 17.2, 1, { f: '#C9A98B', c: 'n' }], ['txt', 2.4, 7.8, 'sable sec', { s: 11 }], ['txt', 2.8, 6, 'nappe libre', { s: 12, c: 'b' }], ['txt', 9, 4.6, 'argile imperméable', { s: 11 }], ['txt', 3.2, 2.7, 'nappe captive', { s: 12, c: 'b' }], ['rect', 7, 5.6, 0.8, 3.7, { f: 'w', c: 'n' }], ['rect', 7, 5.6, 0.8, 1.2, { f: 'b', c: null }], ['txt', 7.4, 9.6, 'puits', { s: 12 }], ['rect', 13, 1.9, 0.36, 7.4, { f: 'w', c: 'n' }], ['rect', 13, 1.9, 0.36, 5.8, { f: 'b', c: null }], ['txt', 13.2, 9.6, 'forage', { s: 12 }]] },
    traitement: { titre: 'Les étapes de la potabilisation.', vue: [0, 21, 0, 3.4], l: 540, objets: [['bloc', 0.2, 0.8, 3.4, 1.8, 'dégrillage', { f: 'g', s: 11 }], ['bloc', 4.6, 0.8, 3.8, 1.8, 'floculation|décantation', { f: 'o', s: 11 }], ['bloc', 9.4, 0.8, 3.2, 1.8, 'filtration', { f: 'j', s: 11 }], ['bloc', 13.6, 0.8, 3.4, 1.8, 'désinfection', { f: 'v', s: 11 }], ['bloc', 18, 0.8, 2.8, 1.8, 'réseau', { f: 'c', s: 11 }], ['vec', 3.7, 1.7, 4.5, 1.7, ''], ['vec', 8.5, 1.7, 9.3, 1.7, ''], ['vec', 12.7, 1.7, 13.5, 1.7, ''], ['vec', 17.1, 1.7, 17.9, 1.7, '']] },
  },
  essentiel: [
    ['p', 'Répartition', 'Environ 97,5 % d’eau salée et 2,5 % d’eau douce, dont la plus grande partie est gelée ou souterraine.'],
    ['f', 'Bilan hydrique', T`$P = E + R + I$ : précipitations = évapotranspiration + ruissellement + infiltration.`],
    ['v', 'Nappe', 'Réserve d’eau qui remplit les pores d’une roche aquifère, au-dessus d’une couche imperméable.'],
    ['r', 'Pluie', '1 mm de pluie = 1 L par m² = 10 m³ par hectare.'],
    ['d', 'Eau potable', 'Eau qui peut être bue sans danger pour la santé.'],
  ],
  exemples: [
    X('Établir un bilan hydrique', T`Sur un bassin versant, il tombe 650 mm de pluie par an. L’évapotranspiration est de 560 mm et le ruissellement de 52 mm. Calculer l’infiltration, puis le volume qui recharge la nappe sur 20 km².`,
      T`$I = 650 - 560 - 52 = 38$ mm. ¶ $38$ mm correspondent à 0,038 m. ¶ $20\ \text{km}^2$ correspondent à $2 \times 10^7$ m². Volume : $2 \times 10^7 \times 0{,}038 = 760000$ m³.`,
      'La nappe reçoit 760 000 m³ par an : c’est la quantité qu’on peut prélever sans l’épuiser.'),
    X('Récupérer l’eau de pluie', T`Le toit d’une école mesure 180 m². Il pleut 500 mm par an et on récupère 80 % de l’eau. Combien d’élèves peuvent boire 1 L par jour pendant 160 jours d’école ?`,
      T`Volume tombé : $180 \times 500 = 90000$ L. ¶ Récupéré : $0{,}8 \times 90000 = 72000$ L. ¶ Un élève : 160 L. $\dfrac{72000}{160} = 450$.`,
      '450 élèves, si la citerne est assez grande et l’eau traitée.'),
    X('Interpréter une analyse', T`L’eau d’un puits contient 92 mg/L de nitrates et des bactéries fécales. La limite pour l’eau potable est de 50 mg/L de nitrates et zéro bactérie fécale. Conclure et proposer une cause.`,
      T`Nitrates : $92 > 50$, valeur trop élevée. ¶ Les bactéries fécales prouvent une contamination par des excréments. ¶ Cause probable : latrines ou parc à bétail trop proches du puits.`,
      'L’eau n’est pas potable. Il faut éloigner la source de pollution ; faire bouillir tue les microbes mais n’enlève pas les nitrates.'),
  ],
  exercices: [
    C(1, 'Quelle part de l’eau de la Terre est douce ?', T`environ 2,5 % ¶ environ 25 % ¶ environ 50 % ¶ environ 97 %`, 0, 'Et la plus grande partie en est gelée.'),
    C(1, 'Le passage de l’eau dans le sol vers les nappes s’appelle :', T`la condensation ¶ le ruissellement ¶ l’infiltration ¶ la transpiration`, 2, 'Il dépend de la perméabilité du sol.'),
    N(1, 'Il tombe 40 mm de pluie sur un champ de 1 hectare. Quel volume d’eau reçoit-il, en mètres cubes ?', 400, T`40 mm correspondent à 40 L par m². ¶ $40 \times 10000 = 400000$ L, soit 400 m³.`, { unite: 'm³', calc: () => (40 * 10000) / 1000 }),
    N(1, 'Une famille de 8 personnes utilise 440 L d’eau par jour. Quelle est la consommation par personne, en litres par jour ?', 55, T`$\dfrac{440}{8} = 55$ L par jour.`, { unite: 'L', calc: () => 55 }),
    L(2, T`Le tableau donne la pluie moyenne et le nombre de jours de pluie de trois stations.

| Station | Pluie (mm/an) | Jours de pluie |
|---|---|---|
| Nord | 280 | 24 |
| Centre | 620 | 48 |
| Sud | 1 250 | 85 |

1. Calculer la pluie moyenne par jour de pluie dans chaque station.
2. Décrire la variation du nord au sud.
3. Quelle station convient à la culture du riz sans irrigation ? Pourquoi le mil est-il cultivé au centre ?`,
      T`Nord : $\dfrac{280}{24} \approx$ **11,7 mm** ; centre : $\dfrac{620}{48} \approx$ **12,9 mm** ; sud : $\dfrac{1250}{85} \approx$ **14,7 mm**. ¶ La pluie annuelle, la durée de la saison et l’intensité **augmentent** vers le sud. ¶ Le **sud** pour le riz pluvial ; le mil a un cycle court et résiste à la sécheresse : 500 à 600 mm lui suffisent.`),
    N(2, 'Un robinet qui fuit perd 4 gouttes par seconde ; 20 gouttes font 1 mL. Quel volume d’eau est perdu en un jour, en litres ? Arrondir au dixième.', 17.3, T`$4 \times 86400 = 345600$ gouttes. ¶ $\dfrac{345600}{20} = 17280$ mL, soit 17,3 L environ.`, { unite: 'L', tol: 0.05, calc: () => (4 * 86400) / 20 / 1000 }),
    L(2, T`Près de Dakar, une nappe côtière reçoit 9 millions de m³ d’eau de pluie par an. On y pompe 13 millions de m³ par an.

1. Quel est le déficit annuel ?
2. Que va-t-il arriver au niveau de la nappe ? à la qualité de son eau ?
3. Proposer deux solutions.`,
      T`$13 - 9 =$ **4 millions de m³** par an. ¶ Le niveau **baisse** et l’eau de mer pénètre dans l’aquifère : l’eau devient **salée**. ¶ **Réduire** les prélèvements (goutte-à-goutte, chasse aux fuites) ; amener de l’eau du **lac de Guiers** ou dessaler l’eau de mer ; **recharger** la nappe avec l’eau de pluie stockée.`),
    N(2, 'Une rizière demande 15 000 m³ d’eau par hectare et par récolte et produit 6 t de paddy par hectare. Combien de litres d’eau faut-il pour 1 kg de paddy ?', 2500, T`$\dfrac{15000}{6000} = 2{,}5$ m³ par kilogramme, soit 2 500 L.`, { unite: 'L', calc: () => (15000 / 6000) * 1000 }),
    L(2, T`On mesure le dioxygène dissous dans une rivière en amont et en aval d’un rejet d’eaux usées.

| Distance au rejet (km) | −1 | 0 | 2 | 5 | 10 | 20 |
|---|---|---|---|---|---|---|
| Dioxygène (mg/L) | 7,8 | 6,5 | 2,1 | 2,9 | 5,4 | 7,5 |

1. Décrire la variation.
2. Expliquer la baisse, puis la remontée.
3. Les poissons meurent au-dessous de 3 mg/L. Quelle zone est concernée ?
4. Pourquoi l’autoépuration a-t-elle des limites ?`,
      T`Le dioxygène chute après le rejet, passe par un minimum vers 2 km, puis remonte. ¶ Les **bactéries** qui décomposent la matière organique consomment le dioxygène ; puis il y a moins de matière à décomposer et l’eau se **réoxygène** au contact de l’air et par la photosynthèse. ¶ Environ de **2 à 5 km** en aval, un peu plus de part et d’autre. ¶ Si les rejets sont trop importants ou **toxiques**, les bactéries ne suffisent plus et la rivière reste sans dioxygène.`),
    L(2, T`Rédiger, pour les habitants d’un village sans réseau d’eau, une affiche de cinq conseils pour éviter les maladies liées à l’eau. Justifier chaque conseil en une phrase.`,
      T`**Faire bouillir ou javelliser** l’eau de boisson : cela tue les microbes. ¶ **Couvrir** le puits et le canari : la poussière, les insectes et les animaux n’y tombent pas. ¶ Construire les **latrines loin et en aval** du puits : les excréments ne contaminent pas la nappe. ¶ **Se laver les mains** au savon avant de manger et après les toilettes : on coupe la transmission. ¶ **Éviter de se baigner** dans les eaux stagnantes et vider les récipients : on limite la bilharziose et les moustiques.`),
    L(3, T`**Une station de pompage villageoise.** Un forage alimente 1 200 habitants (50 L par jour chacun), 300 bovins (40 L par jour) et 800 moutons et chèvres (5 L par jour). La pompe débite 12 m³ par heure.

1. Calculer le besoin quotidien total en mètres cubes.
2. Combien d’heures la pompe doit-elle fonctionner chaque jour ?
3. On veut un château d’eau qui couvre deux jours. Quelle doit être sa capacité ?
4. Le mètre cube revient à 150 F CFA. Quel est le coût mensuel (30 jours) ? Combien cela fait-il par habitant ?`,
      T`Habitants : 60 m³ ; bovins : 12 m³ ; moutons et chèvres : 4 m³. Total : **76 m³ par jour**. ¶ $\dfrac{76}{12} \approx$ **6,3 h**, soit environ 6 h 20 min. ¶ $2 \times 76 =$ **152 m³**. ¶ $76 \times 30 \times 150 =$ **342 000 F CFA** par mois, soit **285 F CFA** par habitant.`),
    L(3, T`**Irriguer autrement.** Un maraîcher des Niayes arrose 2 000 m² d’oignons. À l’arrosoir, il apporte 9 L par m² et par jour ; la plante n’en utilise que 5 L. Avec le goutte-à-goutte, 90 % de l’eau apportée est utilisée.

1. Calculer l’efficacité de l’arrosage à l’arrosoir.
2. Quel volume faut-il apporter par jour avec le goutte-à-goutte pour le même besoin ?
3. Combien de mètres cubes économise-t-il sur un cycle de 100 jours ?
4. Le pompage d’un mètre cube coûte 120 F CFA et le matériel 180 000 F CFA. En combien de cycles l’équipement est-il remboursé ? Citer un autre avantage.`,
      T`$\dfrac59 \approx$ **56 %**. ¶ Besoin : $5 \times 2000 = 10000$ L. $\dfrac{10000}{0{,}9} \approx 11111$ L, soit environ **11,1 m³**. ¶ Arrosoir : 18 m³ par jour. $(18 - 11{,}1) \times 100 =$ **690 m³** environ. ¶ $690 \times 120 = 82800$ F CFA par cycle ; $\dfrac{180000}{82800} \approx 2{,}2$ : il est remboursé au cours du **troisième cycle**. Autres avantages : moins de travail, moins de mauvaises herbes, moins d’engrais lessivé vers la nappe.`),
  ],
  questions: [
    V('Pourquoi le niveau des puits baisse-t-il en saison sèche ?', 'La nappe n’est plus rechargée par la pluie, alors que l’on continue à pomper et que les plantes y puisent.'),
    V('Pourquoi ne peut-on pas boire l’eau de mer ?', 'Elle est plus salée que notre sang : pour éliminer le sel, le corps perdrait plus d’eau qu’il n’en reçoit.'),
    V('Pourquoi déboiser un bassin versant aggrave-t-il les inondations ?', 'Sans racines ni litière, l’eau s’infiltre moins et ruisselle plus vite vers les bas-fonds.'),
    V('L’eau de la nappe du Maastrichtien est-elle une ressource renouvelable ?', 'Très peu : elle est ancienne et se recharge si lentement qu’un pompage excessif l’épuise à notre échelle de temps.'),
  ],
  quiz: [
    Q('Le moteur du cycle de l’eau est :', T`la Lune ¶ l’énergie du Soleil ¶ le vent seul ¶ l’homme`, 1, 'Elle provoque l’évaporation.'),
    Q('Une nappe captive est :', T`à l’air libre ¶ située entre deux couches imperméables ¶ toujours salée ¶ un lac`, 1, 'Son eau est sous pression.'),
    Q('Le plus grand utilisateur d’eau dans le monde est :', T`l’industrie ¶ les ménages ¶ l’agriculture ¶ le tourisme`, 2, 'Environ 70 % des prélèvements.'),
    Q('L’eutrophisation est due à un excès :', T`de sel ¶ de nitrates et de phosphates ¶ de dioxygène ¶ de sable`, 1, 'Les algues se multiplient, puis leur décomposition consomme le dioxygène.'),
    Q('La désinfection de l’eau se fait :', T`par décantation ¶ par filtration ¶ au chlore ¶ par dégrillage`, 2, 'Elle détruit les microbes restants.'),
  ],
  controles: [['forage', () => [76 * 30 * 150, 342000]], ['par habitant', () => [342000 / 1200, 285]]],
});
