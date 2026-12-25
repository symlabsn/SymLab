// SVT Seconde S, L5 : l'énergie. Contenu original SymLab.
// Parc éolien de Taïba Ndiaye : 158,7 MW, environ 441 GWh par an (Discover Energy, 2023,
// doi 10.1007/s43937-023-00018-0). Part des renouvelables : environ 30 % (sources 2024-2025).
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L5', {
  source: programme('Seconde S', 'leçon 5'),
  objectifs: T`
Distinguer formes, sources et vecteurs d’énergie.
Classer les ressources en renouvelables et non renouvelables.
Expliquer l’origine des combustibles fossiles.
Calculer une énergie consommée et son coût.
Analyser les effets de l’utilisation de l’énergie sur l’environnement.
Proposer des mesures d’économie et de gestion durable.`,
  prerequis: T`
Puissance et énergie : 1 kWh est l’énergie consommée par un appareil de 1 kW pendant 1 h.
Photosynthèse et cycle du carbone (leçon L2).
Pourcentages.`,
  cours: T`
## 1. L’énergie et ses formes
L’**énergie** est ce qui permet d’agir : mettre en mouvement, chauffer, éclairer, fabriquer. Elle existe sous plusieurs **formes** : chimique (bois, pétrole, aliments), rayonnante (lumière), thermique, mécanique, électrique, nucléaire. Elle peut passer d’une forme à une autre, mais elle ne se crée pas et ne se perd pas : à chaque conversion, une partie devient de la chaleur difficile à utiliser.

- Une **source d’énergie** est une ressource naturelle qui en fournit : Soleil, vent, eau, bois, pétrole.
- Un **vecteur** la transporte : l’électricité, le gaz en bouteille, l’essence.

**Unités.** Le joule (J), le kilowattheure et la tonne équivalent pétrole :

$$1\ \text{kWh} = 3{,}6 \times 10^6\ \text{J} \qquad 1\ \text{tep} \approx 11\,630\ \text{kWh}$$

L’énergie consommée par un appareil de puissance $P$ pendant une durée $t$ est $E = P \times t$.

## 2. Les sources d’énergie
Une ressource est **renouvelable** si elle se reconstitue à l’échelle d’une vie humaine. Elle est **non renouvelable** si son stock diminue quand on l’utilise.

[[classement]]

**Origine.** Presque toutes ces énergies viennent du **Soleil** : il chauffe l’air et crée le vent, fait circuler l’eau, alimente la photosynthèse. Les exceptions sont la géothermie, les marées et l’énergie nucléaire.

### Les combustibles fossiles
Le **charbon** provient de végétaux terrestres enfouis dans des marécages. Le **pétrole** et le **gaz naturel** proviennent surtout de plancton marin :
1. Des restes de plancton s’accumulent au fond d’un bassin pauvre en dioxygène : ils ne sont pas entièrement décomposés.
2. Ils sont recouverts de sédiments et s’enfoncent ; la température et la pression augmentent.
3. Vers 2 000 à 4 000 m de profondeur, la matière organique se transforme en pétrole, plus bas en gaz.
4. Le pétrole, léger, **migre** vers le haut et s’accumule dans une **roche-réservoir** poreuse, sous une **couverture** imperméable : c’est un **piège**.

[[piege]]

Cette transformation dure des **millions d’années** : nous brûlons en deux siècles ce que la nature a mis des dizaines de millions d’années à former.

## 3. L’énergie au Sénégal
- **Le bois et le charbon de bois** restent très utilisés pour la cuisine. Leur prélèvement excessif dégrade les forêts du centre et du sud.
- **Le pétrole et le gaz.** Les produits pétroliers fournissent encore la plus grande partie de l’électricité. Le Sénégal produit du pétrole en mer depuis 2024 (Sangomar) et du gaz depuis 2025 (Grand Tortue Ahmeyim, à la frontière maritime avec la Mauritanie).
- **L’eau.** Les barrages du bassin du fleuve Sénégal, comme Manantali au Mali, fournissent de l’électricité partagée entre les pays de l’OMVS.
- **Le Soleil.** L’ensoleillement moyen est d’environ 5,5 kWh par m² et par jour. Plusieurs centrales photovoltaïques fonctionnent, et des villages sont équipés de kits solaires.
- **Le vent.** Le parc de **Taïba Ndiaye**, près de Tivaouane, compte 46 éoliennes et une puissance de 158,7 MW.
- **La biomasse.** Coques d’arachide, bagasse de canne à sucre, biogaz issu du fumier.

Les énergies renouvelables représentent environ **30 %** de l’électricité du pays.

## 4. Les besoins et les usages
Les usages principaux sont les **ménages** (cuisson, éclairage, froid), les **transports**, l’**industrie**, l’**agriculture** (pompage) et les **services**. La consommation augmente avec la population et le niveau de vie. Elle est très inégale : un habitant d’Amérique du Nord consomme en moyenne plus de dix fois plus d’énergie qu’un habitant d’Afrique de l’Ouest.

**Rendement d’un foyer.** Un foyer « trois pierres » n’utilise qu’environ 10 à 15 % de l’énergie du bois ; un foyer amélioré, 25 à 30 %. On brûle donc deux fois moins de bois pour le même repas.

## 5. Les conséquences sur l’environnement
- **Effet de serre.** La combustion libère du $\text{CO}_2$, qui retient une partie du rayonnement infrarouge de la Terre. L’effet de serre naturel est utile : sans lui, la température moyenne serait de −18 °C au lieu de +15 °C. Son **renforcement** provoque un réchauffement, une élévation du niveau de la mer (Saint-Louis, Rufisque) et des pluies plus irrégulières.

[[serre]]

- **Pollution de l’air** : particules, oxydes d’azote et de soufre, fumées des foyers dans les cuisines mal aérées, responsables de maladies respiratoires.
- **Marées noires** et rejets en mer, qui menacent la pêche.
- **Déforestation** liée au bois de chauffe.
- **Effets des énergies renouvelables** : un barrage inonde des terres et modifie le fleuve ; les éoliennes occupent l’espace ; les panneaux et les batteries usagés doivent être recyclés.

## 6. Économiser et gérer durablement
- **Sobriété** : éteindre les appareils inutiles, régler la climatisation à 26 °C, utiliser les transports en commun.
- **Efficacité** : lampes à DEL, réfrigérateurs économes, foyers améliorés, bâtiments ventilés et ombragés.
- **Substitution** : solaire pour le pompage et l’éclairage, biogaz, gaz butane à la place du charbon de bois.
- **Reboisement** et bois de village pour renouveler la ressource.

**Diagramme de puissance d’un ménage** : la climatisation et le froid dépassent de loin l’éclairage. C’est là que les économies sont les plus efficaces.

## 7. Erreurs fréquentes
- Confondre **kW** (puissance) et **kWh** (énergie).
- Dire que l’électricité est une source d’énergie : c’est un **vecteur**, produit à partir d’une source.
- Croire que le bois est toujours renouvelable : il ne l’est que si l’on replante autant que l’on coupe.
- Confondre effet de serre et trou de la couche d’ozone.`,
  figures: {
    classement: { titre: 'Classement des sources d’énergie.', vue: [0, 20, 0, 8.4], l: 520, objets: [['bloc', 6.4, 6.6, 7.2, 1.4, 'sources d’énergie', { f: 'g' }], ['vec', 7.6, 6.6, 5, 5.4, ''], ['vec', 12.4, 6.6, 15, 5.4, ''], ['bloc', 1.2, 4, 7.4, 1.3, 'renouvelables', { f: 'v', c: 'v' }], ['bloc', 11.4, 4, 7.4, 1.3, 'non renouvelables', { f: 'r', c: 'r' }], ['bloc', 0.3, 0.4, 4.6, 2.8, 'soleil|vent|eau, marées', { f: 'w', c: 'v', s: 11 }], ['bloc', 5.2, 0.4, 4.6, 2.8, 'biomasse|géothermie', { f: 'w', c: 'v', s: 11 }], ['bloc', 10.4, 0.4, 5, 2.8, 'fossiles :|charbon, pétrole,|gaz naturel', { f: 'w', c: 'r', s: 11 }], ['bloc', 15.8, 0.4, 3.9, 2.8, 'uranium|(nucléaire)', { f: 'w', c: 'r', s: 11 }]] },
    piege: { titre: 'Un piège à pétrole : roche-réservoir plissée sous une couverture imperméable.', vue: [0, 18, 0, 10.4], l: 500, objets: [['rect', 0.4, 0.3, 17.2, 8.4, { f: 'j', c: 'o' }], ['poly', Array.from({ length: 41 }, (_, i) => { const x = 0.4 + (17.2 * i) / 40; return [x, 3.2 + 3.4 * Math.exp(-(((x - 9) / 4) ** 2))]; }).concat(Array.from({ length: 41 }, (_, i) => { const x = 17.6 - (17.2 * i) / 40; return [x, 1.4 + 2.4 * Math.exp(-(((x - 9) / 4) ** 2))]; })), { f: 'c', c: 'n' }], ['poly', Array.from({ length: 41 }, (_, i) => { const x = 6.2 + (5.6 * i) / 40; return [x, 3.2 + 3.4 * Math.exp(-(((x - 9) / 4) ** 2))]; }).concat([[11.8, 5.1], [6.2, 5.1]]), { f: '#5B4A3F', c: null }], ['poly', Array.from({ length: 41 }, (_, i) => { const x = 7.6 + (2.8 * i) / 40; return [x, 3.2 + 3.4 * Math.exp(-(((x - 9) / 4) ** 2))]; }).concat([[10.4, 6.05], [7.6, 6.05]]), { f: '#F7C6A3', c: null }], ['poly', Array.from({ length: 41 }, (_, i) => { const x = 0.4 + (17.2 * i) / 40; return [x, 4.2 + 3.6 * Math.exp(-(((x - 9) / 4) ** 2))]; }).concat(Array.from({ length: 41 }, (_, i) => { const x = 17.6 - (17.2 * i) / 40; return [x, 3.2 + 3.4 * Math.exp(-(((x - 9) / 4) ** 2))]; })), { f: '#C9A98B', c: 'n' }], ['seg', 9, 10, 9, 5.6, { e: 3 }], ['txt', 9.4, 9.6, 'forage', { s: 12, a: 'start' }], ['txt', 12.9, 6.6, 'couverture imperméable', { s: 11 }], ['txt', 3.2, 2.9, 'eau', { s: 12, c: 'b' }], ['txt', 6.1, 5.6, 'gaz', { s: 12, a: 'end' }], ['txt', 5.5, 4.4, 'pétrole', { s: 12, a: 'end' }], ['seg', 6.2, 5.6, 8, 6.2, { e: 1.2 }], ['seg', 5.6, 4.4, 7, 5.3, { e: 1.2 }], ['txt', 9, 0.8, 'roche mère', { s: 11, c: 'o' }]] },
    serre: { titre: 'L’effet de serre : une partie du rayonnement infrarouge de la Terre est renvoyée vers le sol.', vue: [0, 18, 0, 9], l: 500, objets: [['rect', 0.4, 0.4, 17.2, 1, { f: 'o', c: 'o', nom: 'sol', s: 12 }], ['rect', 0.4, 5, 17.2, 1.4, { f: 'g', c: null }], ['txt', 14, 5.7, 'CO_2, CH_4, vapeur d’eau', { s: 11 }], ['vec', 1.6, 8.8, 5, 1.6, 'lumière du Soleil', { c: 'o', s: 11, dx: 48, dy: -48 }], ['vec', 8.6, 1.5, 9.6, 8.6, 'infrarouge perdu', { c: 'r', s: 11, dx: 48, dy: -50 }], ['vec', 11.4, 1.5, 12.4, 5, '', { c: 'r' }], ['vec', 13, 5, 14, 1.6, 'infrarouge renvoyé', { c: 'r', s: 11, dx: 40, dy: 4 }]] },
  },
  essentiel: [
    ['d', 'Source renouvelable', 'Ressource qui se reconstitue à l’échelle d’une vie humaine : soleil, vent, eau, biomasse bien gérée.'],
    ['p', 'Combustibles fossiles', 'Charbon, pétrole et gaz : matière organique enfouie et transformée pendant des millions d’années.'],
    ['f', 'Énergie consommée', T`$E = P \times t$ ; $1$ kWh $= 3{,}6 \times 10^6$ J.`],
    ['p', 'Effet de serre', T`Renforcé par le $\text{CO}_2$ des combustions, il réchauffe la planète.`],
    ['r', 'Gestion durable', 'Consommer moins, consommer mieux, remplacer les sources fossiles, replanter.'],
  ],
  exemples: [
    X('Comparer deux lampes', T`On remplace une lampe à incandescence de 60 W par une lampe à DEL de 8 W, allumée 5 h par jour. Quelle énergie économise-t-on par an ? Quel montant, à 100 F CFA le kWh ?`,
      T`Différence de puissance : $60 - 8 = 52$ W. ¶ Durée : $5 \times 365 = 1825$ h. ¶ Énergie : $52 \times 1825 = 94900$ Wh, soit 94,9 kWh. ¶ Coût : $94{,}9 \times 100 = 9490$ F CFA.`,
      'On économise environ 95 kWh et 9 490 F CFA par an pour une seule lampe.'),
    X('Facteur de charge d’un parc éolien', T`Le parc de Taïba Ndiaye a une puissance de 158,7 MW et une production proche de 441 GWh par an. Pendant combien d’heures par an devrait-il tourner à pleine puissance pour produire cette énergie ? En déduire son facteur de charge.`,
      T`$441\ \text{GWh}$ correspondent à 441 000 MWh. ¶ $\dfrac{441000}{158{,}7} \approx 2779$ h. ¶ Une année compte 8 760 h : $\dfrac{2779}{8760} \times 100 \approx 31{,}7\ \%$.`,
      'Le facteur de charge est voisin de 32 % : le vent ne souffle pas toujours assez fort.'),
    X('Bois de chauffe et foyer amélioré', T`Une famille brûle 6 kg de bois par jour avec un foyer de rendement 12 %. Quelle masse suffit avec un foyer amélioré de rendement 27 % ?`,
      T`Énergie utile : $6 \times 0{,}12 = 0{,}72$ (en équivalent kilogramme de bois). ¶ $\dfrac{0{,}72}{0{,}27} \approx 2{,}67$ kg.`,
      T`Environ 2,7 kg par jour : la famille économise 3,3 kg de bois par jour, soit plus d’une tonne par an.`),
  ],
  exercices: [
    C(1, 'Laquelle de ces ressources est renouvelable ?', T`le pétrole ¶ le charbon ¶ le vent ¶ l’uranium`, 2, 'Son utilisation ne l’épuise pas.'),
    C(1, 'L’électricité est :', T`une source d’énergie ¶ un vecteur d’énergie ¶ un combustible ¶ une énergie fossile`, 1, 'Elle est produite à partir d’une source.'),
    N(1, 'Un ventilateur de 75 W fonctionne 8 h par jour. Quelle énergie consomme-t-il en 30 jours, en kWh ?', 18, T`$75 \times 8 \times 30 = 18000$ Wh, soit 18 kWh.`, { unite: 'kWh', calc: () => (75 * 8 * 30) / 1000 }),
    N(1, 'Convertir 5 kWh en mégajoules (1 MJ = un million de joules).', 18, T`$5 \times 3{,}6 = 18$ MJ.`, { unite: 'MJ', calc: () => 5 * 3.6 }),
    L(1, T`Relier chaque gisement ou installation à la forme d’énergie qu’il utilise au départ : barrage de Manantali, champ de Sangomar, parc de Taïba Ndiaye, centrale photovoltaïque, foyer à charbon de bois.`,
      T`Manantali : énergie **mécanique de l’eau** ; Sangomar : énergie **chimique du pétrole** ; Taïba Ndiaye : énergie **mécanique du vent** ; photovoltaïque : énergie **rayonnante** ; charbon de bois : énergie **chimique de la biomasse**.`),
    N(2, 'Un panneau de 2 m² reçoit 5,5 kWh par m² et par jour. Son rendement est de 18 %. Quelle énergie électrique fournit-il par jour, en kWh ?', 1.98, T`Énergie reçue : $2 \times 5{,}5 = 11$ kWh. ¶ $11 \times 0{,}18 = 1{,}98$ kWh.`, { unite: 'kWh', calc: () => 11 * 0.18, tol: 1e-9 }),
    L(2, T`Consommation d’un ménage pendant un mois :

| Appareil | Puissance (W) | Durée par jour (h) |
|---|---|---|
| 6 lampes DEL | 8 chacune | 5 |
| Réfrigérateur | 120 | 10 |
| Télévision | 90 | 5 |
| Climatiseur | 1 200 | 6 |

1. Calculer l’énergie consommée par chaque poste en 30 jours.
2. Quelle part représente le climatiseur ?
3. Quelle mesure est la plus efficace pour réduire la facture ?`,
      T`Lampes : $6 \times 8 \times 5 \times 30 = 7200$ Wh, soit **7,2 kWh** ; réfrigérateur : **36 kWh** ; télévision : **13,5 kWh** ; climatiseur : **216 kWh**. ¶ Total : 272,7 kWh ; $\dfrac{216}{272{,}7} \times 100 \approx$ **79 %**. ¶ Réduire la **durée** ou la puissance de la climatisation : isoler, ombrager, ventiler. Éteindre une lampe a un effet très faible en comparaison.`),
    N(2, T`Un litre de gazole libère 2,7 kg de $\text{CO}_2$. Une voiture consomme 7 L pour 100 km et parcourt 15 000 km par an. Quelle masse de $\text{CO}_2$ émet-elle par an, en kilogrammes ?`, 2835, T`Gazole : $\dfrac{15000}{100} \times 7 = 1050$ L. ¶ $1050 \times 2{,}7 = 2835$ kg.`, { unite: 'kg', calc: () => 150 * 7 * 2.7, tol: 1e-6 }),
    L(2, T`Expliquer pourquoi le Sénégal, dont le sous-sol contient du pétrole et du gaz, développe tout de même les énergies solaire et éolienne. Donner quatre arguments de nature différente.`,
      T`**Durée** : les gisements s’épuisent, le soleil et le vent non. ¶ **Climat** : les renouvelables émettent très peu de $\text{CO}_2$ pendant leur fonctionnement. ¶ **Territoire** : elles permettent d’alimenter des villages éloignés du réseau. ¶ **Économie** : elles réduisent les importations de produits pétroliers et protègent des hausses de prix ; le gaz peut être exporté.`),
    N(2, 'Un digesteur produit 0,3 m³ de biogaz par jour à partir du fumier d’une vache. Une famille a besoin de 1,8 m³ par jour pour cuisiner. Combien faut-il de vaches ?', 6, T`$\dfrac{1{,}8}{0{,}3} = 6$ vaches.`, { unite: 'vaches', calc: () => 1.8 / 0.3, tol: 1e-9 }),
    L(3, T`**Pomper avec le Soleil.** Un village a besoin de 60 m³ d’eau par jour, remontés de 40 m de profondeur. L’énergie nécessaire, en joules, est $E = m \times g \times h$, avec $g = 10$ N/kg et 1 000 kg par m³. La pompe et son moteur ont un rendement de 45 %.

1. Calculer l’énergie utile en joules, puis en kWh.
2. Quelle énergie électrique faut-il fournir à la pompe ?
3. Les panneaux reçoivent 5,5 kWh par m² et par jour, avec un rendement de 18 %. Quelle surface faut-il ?
4. Un groupe électrogène consommerait 5 L de gazole par jour. Combien de $\text{CO}_2$ évite-t-on par an (2,7 kg par litre) ?`,
      T`$E = 60000 \times 10 \times 40 = 2{,}4 \times 10^7$ J, soit $\dfrac{2{,}4 \times 10^7}{3{,}6 \times 10^6} \approx$ **6,67 kWh**. ¶ $\dfrac{6{,}67}{0{,}45} \approx$ **14,8 kWh**. ¶ Un mètre carré fournit $5{,}5 \times 0{,}18 = 0{,}99$ kWh par jour : il faut environ **15 m²**. ¶ $5 \times 365 \times 2{,}7 \approx$ **4 930 kg** de $\text{CO}_2$ par an.`),
    L(3, T`**Le charbon de bois.** Dakar consomme de grandes quantités de charbon de bois. Il faut environ 6 kg de bois pour fabriquer 1 kg de charbon avec une meule traditionnelle, et 4 kg avec une meule améliorée. Une famille utilise 1,5 kg de charbon par jour.

1. Calculer la masse de bois nécessaire par an dans les deux cas.
2. Une forêt claire produit 1 500 kg de bois par hectare et par an. Quelle surface faut-il pour une famille, sans diminuer la forêt, dans les deux cas ?
3. Comparer avec l’utilisation du gaz butane en citant un avantage et un inconvénient.
4. Peut-on dire que le charbon de bois est une énergie renouvelable ? Argumenter.`,
      T`$1{,}5 \times 365 = 547{,}5$ kg de charbon. Meule traditionnelle : $547{,}5 \times 6 =$ **3 285 kg** de bois ; améliorée : $547{,}5 \times 4 =$ **2 190 kg**. ¶ $\dfrac{3285}{1500} =$ **2,19 ha** et $\dfrac{2190}{1500} =$ **1,46 ha**. ¶ Le butane préserve la forêt et fume peu ; mais il est **fossile**, importé en partie, et son prix varie. ¶ Oui **si** l’on prélève moins que la croissance annuelle et si l’on replante ; **non** quand la coupe dépasse la repousse, ce qui est fréquent autour des grandes villes.`),
  ],
  questions: [
    V('Pourquoi dit-on que le pétrole contient de l’énergie solaire ?', 'Il provient d’êtres vivants dont la matière a été fabriquée, directement ou non, grâce à la photosynthèse.'),
    V('Une voiture électrique est-elle toujours propre ?', 'Elle ne rejette pas de gaz en roulant, mais il faut produire son électricité et fabriquer sa batterie. Le bilan dépend de la source d’électricité.'),
    V('Pourquoi faut-il stocker l’énergie solaire ?', 'Elle n’est pas disponible la nuit et varie avec les nuages, alors que les besoins continuent le soir.'),
    V('Pourquoi aérer une cuisine où l’on brûle du charbon ?', 'La combustion produit des particules et du monoxyde de carbone, un gaz toxique sans odeur.'),
  ],
  quiz: [
    Q('Le kilowattheure mesure :', T`une puissance ¶ une énergie ¶ une durée ¶ une tension`, 1, T`$E = P \times t$.`),
    Q('Le pétrole provient surtout :', T`de plancton marin enfoui ¶ de roches volcaniques ¶ de l’eau de mer ¶ de l’air`, 0, 'La matière organique a été transformée en profondeur.'),
    Q('Sans effet de serre naturel, la Terre serait :', T`plus chaude ¶ beaucoup plus froide ¶ identique ¶ sans lumière`, 1, 'Sa température moyenne serait voisine de −18 °C.'),
    Q('Un foyer amélioré permet surtout :', T`de brûler plus de bois ¶ de consommer moins de bois ¶ de produire de l’électricité ¶ de cuire sans feu`, 1, 'Son rendement est environ deux fois plus grand.'),
    Q('Dans un piège à pétrole, la couche du dessus doit être :', T`poreuse ¶ imperméable ¶ salée ¶ volcanique`, 1, 'Elle empêche le pétrole de s’échapper vers la surface.'),
  ],
  controles: [['ménage', () => [7.2 + 36 + 13.5 + 216, 272.7, 1e-9]], ['CO2 évité', () => [5 * 365 * 2.7, 4930, 5]]],
});
