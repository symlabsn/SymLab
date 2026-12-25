// SVT Première S, L27 : ressources minérales et énergétiques du Sénégal. Contenu original SymLab.
// Chiffres : or et pétrole d'après l'ITIE Sénégal et le ministère chargé du pétrole (voir docs/curriculum/validation-log.md).
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { CONTOUR_SENEGAL, programme } from '../lycee/svt.js';

const lieu = (x, y, nom, tx, ty, a, c = 'r') => [['cer', x, y, 0.1, { f: c, c: 'n' }], ['seg', x, y, tx, ty, { c: 'g' }], ['txt', tx + (a === 'end' ? -0.08 : 0.08), ty - 0.06, nom, { s: 11, a }]];

export default chapitre('svt-1ere-s:L27', {
  source: programme('Première S1 et S2', 'ressources géologiques du Sénégal : inventaire et localisation'),
  objectifs: T`
Définir ressource, gisement, minerai, teneur et réserve.
Localiser les principales ressources du Sénégal.
Expliquer la formation des phosphates, de l’or, du zircon et des hydrocarbures.
Calculer une quantité de métal à partir d’une teneur.`,
  prerequis: T`
Géologie du Sénégal (leçon L17) ou introduction à la géologie (leçon L15).
Pourcentages et masse volumique.`,
  cours: T`
## 1. Le vocabulaire
- **Ressource géologique** : matière ou énergie du sous-sol utile aux êtres humains.
- **Gisement** : endroit où elle est assez concentrée pour être exploitée avec profit.
- **Minerai** : roche dont on extrait une substance utile. Le reste est la **gangue**.
- **Teneur** : masse de substance utile par masse de minerai, en % ou en **g/t** (grammes par tonne).
- **Réserve** : quantité que l’on peut extraire dans les conditions techniques et économiques du moment.

$$m_{\text{substance}} = \text{teneur} \times m_{\text{minerai}}$$

Une ressource qui se forme beaucoup plus lentement qu’on ne l’utilise est **non renouvelable**.

## 2. La carte des ressources
[[carte]]

| Ressource | Localisation | Type de terrain | Utilisation |
|---|---|---|---|
| **Phosphates** | Taïba (Thiès), Matam | Éocène du bassin | engrais, acide phosphorique |
| **Or** | Sabodala, Mako, Massawa (Kédougou) | socle birimien | bijoux, monnaie, électronique |
| **Zircon, ilménite** | Diogo, Grande Côte | sables du littoral | céramique, pigments, titane |
| **Calcaire** | Bargny, Pout, Bandia | Paléocène, Éocène | **ciment**, graviers |
| **Attapulgite** | Mbour, Thiès | Éocène | argile absorbante |
| **Fer** | Falémé | socle | acier (gisement à l’étude) |
| **Marbre** | Ibel (Kédougou) | socle | décoration |
| **Sel** | Saloum, lac Rose | lagunes actuelles | alimentation |
| **Pétrole** | Sangomar, en mer | bassin, Crétacé | carburants |
| **Gaz** | Grand Tortue Ahmeyim, en mer (partagé avec la Mauritanie) | bassin, Crétacé | électricité, export |
| **Eau souterraine** | tout le bassin | sables, calcaires | vie, agriculture |
| **Sable, latérite, basalte** | partout, Thiès, Diack | bassin, Cap-Vert | construction |

**Repères** : le pays a produit environ **11 tonnes d’or** en 2024. Le pétrole de Sangomar coule depuis **juin 2024** : environ 17 millions de barils cette année-là, puis environ **36 millions** en 2025. Le gaz de Grand Tortue Ahmeyim est produit depuis 2025.

## 3. Comment se forment ces gisements ?
**a) Phosphates.** À l’Éocène, des eaux profondes riches en phosphore remontent près de la côte ; le **plancton** abonde. Restes, os et dents s’accumulent au fond. Ensuite, courants et altération **concentrent** le phosphate.

**b) Or.** Vers 2 000 Ma, des **eaux chaudes** circulent dans les failles du socle. Elles déposent du **quartz** et de l’or en se refroidissant : gisement **hydrothermal**, en **filons**. L’érosion libère des paillettes, que les rivières déposent dans leurs sables : gisement **alluvionnaire** (**placer**), exploité par les **orpailleurs**.

**c) Zircon et ilménite.** Ces minéraux **lourds**, issus de roches anciennes érodées, sont triés par les vagues puis par le vent : le quartz, plus léger, est emporté, les minéraux lourds restent.

**d) Pétrole et gaz.**

[[piege]]

1. De la matière organique (plancton) se dépose dans une vase **sans dioxygène** : c’est la **roche mère**.
2. Enfouie entre 2 et 4 km, vers 60 à 120 °C, elle se transforme en **pétrole** ; plus profond, en **gaz**.
3. Moins denses que l’eau, ils **migrent** vers le haut dans une **roche réservoir** poreuse (grès, calcaire).
4. Une **roche couverture** imperméable (argile, sel) les arrête dans un **piège** (pli, faille).

Il faut les quatre éléments, dans le bon ordre.

## 4. Chercher un gisement
Carte géologique → analyse de sols et de sables de rivière → **géophysique** (sismique, magnétisme) → **forages** → calcul des réserves → étude économique et environnementale.

## 5. Calculer
**Exemple.** Un minerai d’or de teneur 1,5 g/t : pour obtenir 1 kg d’or, il faut traiter $\dfrac{1000}{1{,}5} \approx 667$ tonnes de minerai.

Le **facteur de concentration** compare la teneur du minerai à la teneur moyenne de la croûte (0,004 g/t pour l’or) : ici $\dfrac{1{,}5}{0{,}004} = 375$.

## 6. Autres énergies du sous-sol et du ciel
La **tourbe** des Niayes est un combustible médiocre et ses marais sont précieux pour le maraîchage. Le pays développe aussi le **solaire** et l’**éolien** (Taïba Ndiaye), qui ne sont pas des ressources géologiques mais sont renouvelables.

## 7. Erreurs fréquentes
- Croire que le pétrole forme des lacs souterrains.
- Confondre teneur et réserve.
- Chercher de l’or dans tout le pays : il vient du **socle** du sud-est.`,
  figures: {
    carte: { titre: 'Principales ressources géologiques du Sénégal (positions approchées).', vue: [-20.6, -8.2, 11.6, 17.3], l: 540, h: 270, objets: [['poly', CONTOUR_SENEGAL, { f: '#fef9c3', c: 'n', e: 2 }], ...lieu(-16.85, 15.35, 'zircon : Diogo', -17.6, 15.7, 'end', 'o'), ...lieu(-16.88, 15.0, 'phosphates : Taïba', -17.7, 15.15, 'end', 'v'), ...lieu(-17.2, 14.7, 'calcaire : Bargny', -17.9, 14.4, 'end', 'b'), ...lieu(-16.85, 14.45, 'attapulgite : Mbour', -17.7, 13.95, 'end', '#a855f7'), ...lieu(-17.5, 13.5, 'pétrole : Sangomar', -18.1, 13.4, 'end', 'n'), ...lieu(-17.6, 16.1, 'gaz : Grand Tortue', -18.1, 16.3, 'end', '#0ea5e9'), ...lieu(-13.3, 15.4, 'phosphates : Matam', -12.2, 15.9, 'start', 'v'), ...lieu(-12.1, 13.1, 'or : Sabodala, Mako', -10.9, 13.5, 'start', '#eab308'), ...lieu(-11.6, 12.9, 'fer : Falémé', -10.9, 12.7, 'start', 'r'), ...lieu(-12.35, 12.6, 'marbre : Ibel', -11.5, 11.9, 'start', 'w'), ...lieu(-16.05, 14.05, 'sel : Saloum', -14.9, 14.7, 'start', 'w')] },
    piege: { titre: 'Un piège à hydrocarbures : pli anticlinal.', vue: [-0.6, 19.6, -0.6, 6.6], l: 500, objets: [...[['#d6d3d1', 0, 0.9], ['#57534e', 0.9, 1.7], ['#fde68a', 1.7, 3.4], ['#a8a29e', 3.4, 4.4]].map(([f, a, b]) => { const g = (y) => Array.from({ length: 31 }, (_, i) => { const x = i * 0.4; return [x, y + (y === 0 ? 0 : 1.3 * Math.exp(-((x - 6) ** 2) / 6))]; }); return ['poly', [...g(a), ...g(b).reverse()], { f, c: '#44403c' }]; }), ['poly', Array.from({ length: 21 }, (_, i) => { const x = 4 + i * 0.2; return [x, 3.4 + 1.3 * Math.exp(-((x - 6) ** 2) / 6)]; }).concat([[8, 3.95], [8, 3.55], [4, 3.55], [4, 3.95]]), { f: '#1f2937', c: '#1f2937' }], ['poly', Array.from({ length: 13 }, (_, i) => { const x = 4.8 + i * 0.2; return [x, 3.4 + 1.3 * Math.exp(-((x - 6) ** 2) / 6)]; }), { f: '#7dd3fc', c: '#0369a1' }], ['seg', 6, 4.6, 6, 6.2, { c: 'n', e: 3 }], ['txt', 6, 6.35, 'forage', { s: 12 }], ...[[11.4, 4, 13, 4.6, 'roche couverture'], [7.7, 3.75, 13, 3.5, 'pétrole'], [6.6, 4.45, 13, 5.7, 'gaz'], [11.4, 2.5, 13, 2.4, 'réservoir, avec de l’eau'], [11.4, 1.3, 13, 1.3, 'roche mère']].flatMap(([a, b, c, d, t]) => [['seg', a, b, c, d, { c: 'g' }], ['txt', c + 0.15, d - 0.08, t, { s: 12, a: 'start' }]]), ['vec', 3, 1.5, 4.4, 2.9, '', { c: 'r' }], ['txt', 1.9, 2.6, 'migration', { s: 12, c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Gisement et minerai', 'Concentration exploitable ; roche dont on extrait une substance utile.'],
    ['f', 'Teneur', T`$m_{\text{substance}} = \text{teneur} \times m_{\text{minerai}}$`],
    ['p', 'Au Sénégal', 'Phosphates (Taïba, Matam), or (Kédougou), zircon (Diogo), calcaire (Bargny), pétrole (Sangomar), gaz (Grand Tortue).'],
    ['p', 'Hydrocarbures', 'Roche mère, réservoir, couverture, piège.'],
    ['p', 'Or', 'Dépôt hydrothermal dans les failles du socle, puis placers dans les rivières.'],
  ],
  exemples: [
    X('Quantité d’or', T`Une mine traite 3,2 millions de tonnes de minerai par an, à 2 g/t. On récupère 90 % de l’or. Quelle masse d’or produit-elle ?`,
      T`Or contenu : $3\,200\,000 \times 2 = 6\,400\,000$ g, soit 6 400 kg. ¶ Or récupéré : $0{,}90 \times 6400 = 5760$ kg.`,
      'Environ 5,8 tonnes d’or par an.'),
    X('Durée d’une réserve', T`Un gisement contient 45 Mt de phosphates exploitables. On extrait 2,5 Mt par an. Combien de temps durera-t-il ? Et si l’extraction augmente de 50 % ?`,
      T`$\dfrac{45}{2{,}5} = 18$ ans. ¶ Nouvelle extraction : $2{,}5 \times 1{,}5 = 3{,}75$ Mt par an. ¶ $\dfrac{45}{3{,}75} = 12$ ans.`,
      '18 ans, ou 12 ans si l’on extrait plus vite.'),
    X('Volume de pétrole', T`Un réservoir a un volume de 200 millions de m³, une porosité de 20 %, et 60 % des pores contiennent du pétrole. On en récupère 30 %. Quel volume peut-on extraire ? (1 baril ≈ 0,159 m³)`,
      T`Pores : $0{,}20 \times 200 = 40$ millions de m³. ¶ Pétrole : $0{,}60 \times 40 = 24$ millions de m³. ¶ Récupérable : $0{,}30 \times 24 = 7{,}2$ millions de m³. ¶ $\dfrac{7{,}2}{0{,}159} \approx 45{,}3$ millions de barils.`,
      'Environ 45 millions de barils.'),
  ],
  exercices: [
    C(1, 'L’or du Sénégal se trouve surtout dans la région de :', 'Dakar ¶ Kédougou ¶ Saint-Louis ¶ Ziguinchor', 1, 'Dans le socle birimien.'),
    C(1, 'Les phosphates servent surtout à fabriquer :', 'du verre ¶ des engrais ¶ du ciment ¶ de l’essence', 1, 'Le phosphore nourrit les plantes.'),
    C(1, 'Une roche qui empêche le pétrole de remonter est :', 'une roche mère ¶ une roche couverture ¶ un minerai ¶ un placer', 1, 'Argile ou sel, imperméables.'),
    N(1, 'Un minerai a une teneur de 3 g/t. Quelle masse d’or, en grammes, contiennent 500 t de minerai ?', 1500, T`$500 \times 3 = 1500$ g.`, { unite: 'g', calc: () => 1500 }),
    C(1, 'Le zircon de la Grande Côte est extrait :', 'de filons de quartz ¶ des sables du littoral ¶ du calcaire ¶ de la lave', 1, 'C’est un minéral lourd trié par les vagues et le vent.'),
    N(2, 'Un sable contient 1,8 % de minéraux lourds, dont 10 % de zircon. Quelle masse de zircon, en kg, contient 1 tonne de sable ?', 1.8, T`Minéraux lourds : $0{,}018 \times 1000 = 18$ kg. ¶ Zircon : $0{,}10 \times 18 = 1{,}8$ kg.`, { unite: 'kg', calc: () => 1000 * 0.018 * 0.1, tol: 1e-6 }),
    L(2, T`Pour chaque gisement, nommer la roche ou le terrain, l’âge et le mode de formation : a) phosphates de Taïba ; b) or de Sabodala ; c) zircon de Diogo ; d) sel du Saloum.`,
      T`a) Sédiments marins, **Éocène** : accumulation de matière organique dans une mer riche en plancton. ¶ b) Filons du socle **birimien** : dépôt par des eaux chaudes dans des failles. ¶ c) Sables **quaternaires** du littoral : tri par les vagues et le vent. ¶ d) Lagunes **actuelles** : évaporation de l’eau de mer.`),
    L(2, T`Un géologue étudie un sable de rivière au sud-est du pays : plus il remonte la rivière, plus les paillettes d’or sont grosses et anguleuses. Au-delà d’un petit affluent, il n’y en a plus.

1. Expliquer la forme des paillettes.
2. Où faut-il chercher le filon ?
3. Pourquoi l’or se dépose-t-il dans les courbes de la rivière et au pied des rochers ?`,
      T`Près de la source, elles ont peu voyagé : elles sont peu **usées**. ¶ Dans le bassin de cet **affluent**, en amont. ¶ L’or est très **dense** (19 g/cm³) : il se dépose dès que le courant ralentit.`),
    N(2, 'Du calcaire à 90 % de CaCO₃ est chauffé : CaCO₃ → CaO + CO₂. Quelle masse de CaO, en kg, obtient-on avec 1 000 kg de roche ? (CaCO₃ : 100 g/mol ; CaO : 56 g/mol)', 504, T`CaCO₃ : 900 kg. ¶ $900 \times \dfrac{56}{100} = 504$ kg.`, { unite: 'kg', calc: () => 900 * 0.56, tol: 1e-6 }),
    N(2, 'En 2025, le champ de Sangomar a produit environ 36,1 millions de barils. Quelle est la production moyenne par jour, en milliers de barils ? Arrondir à l’unité.', 99, T`$\dfrac{36\,100\,000}{365} \approx 98\,900$ barils par jour, soit environ 99 milliers.`, { unite: 'milliers de barils', tol: 0.6, calc: () => 36100 / 365 }),
    N(3, 'On exploite un minerai d’or à 1,2 g/t avec 2 t de roche stérile à enlever par tonne de minerai. Quelle masse totale de roche, en tonnes, faut-il déplacer pour une bague de 6 g (récupération : 100 %) ?', 15, T`Minerai : $\dfrac{6}{1{,}2} = 5$ t. ¶ Stérile : $2 \times 5 = 10$ t. ¶ Total : 15 t.`, { unite: 't', calc: () => (6 / 1.2) * 3, tol: 1e-6 }),
    L(3, T`**Y a-t-il du pétrole ?** Un forage de recherche en mer rencontre : 0 à 900 m, argiles ; 900 à 1 000 m, sel ; 1 000 à 1 150 m, grès poreux (22 %) contenant de l’eau salée ; 1 150 à 2 600 m, calcaires ; 2 600 à 2 750 m, argile noire à 6 % de matière organique. Le gradient est de 30 °C par km et la température du fond de la mer est de 5 °C.

1. Identifier la roche mère, la roche réservoir et la roche couverture.
2. Calculer la température au milieu de la roche mère. Peut-elle avoir produit du pétrole ?
3. Pourquoi le grès ne contient-il que de l’eau, alors que tout semble favorable ?
4. À l’aide d’un schéma, proposer un meilleur emplacement pour le forage suivant, sachant que les couches forment un pli à 3 km de là.
5. Le puits a coûté 60 milliards de FCFA. Pourquoi faut-il plusieurs études avant de forer ?`,
      T`Roche mère : **argile noire** ; réservoir : **grès poreux** ; couverture : **sel** (et argiles). ¶ Profondeur moyenne : 2 675 m ; $5 + 30 \times 2{,}675 \approx 85$ °C : oui, on est dans la fenêtre 60 à 120 °C. ¶ Il manque le **piège** : à cet endroit, les couches ne sont pas en forme de dôme ; le pétrole a continué de migrer vers le point haut. ¶ Au **sommet de l’anticlinal**, là où le grès est le plus haut sous le sel. ¶ Un forage est très **cher** et souvent négatif : la sismique permet de repérer les pièges et de réduire le risque.`),
  ],
  questions: [
    V('Pourquoi le phosphate est-il un trésor pour l’agriculture ?', 'Le phosphore est indispensable aux plantes et ne peut pas être remplacé par un autre élément.'),
    V('Pourquoi ne trouve-t-on pas d’or dans le bassin sédimentaire ?', 'Les gisements se sont formés dans les failles du socle ancien, enfoui sous des centaines ou des milliers de mètres de sédiments dans le bassin.'),
    V('Le sel est-il renouvelable ?', 'Dans les marais salants, oui : l’eau de mer et le Soleil le renouvellent chaque année.'),
    V('Une réserve peut-elle augmenter sans nouvelle découverte ?', 'Oui : si le prix monte ou si la technique progresse, des parties plus pauvres du gisement deviennent exploitables.'),
  ],
  quiz: [
    Q('La teneur d’un minerai d’or s’exprime en :', 'litres ¶ grammes par tonne ¶ degrés ¶ barils', 1, 'Souvent quelques g/t.'),
    Q('Le pétrole vient de la transformation :', 'de roches volcaniques ¶ de matière organique enfouie ¶ de sel ¶ de dinosaures seulement', 1, 'Surtout du plancton.'),
    Q('Le calcaire de Bargny sert à fabriquer :', 'du ciment ¶ de l’aluminium ¶ de l’essence ¶ du verre', 0, 'Avec de l’argile, à 1 450 °C.'),
    Q('Sangomar est :', 'une mine d’or ¶ un champ de pétrole en mer ¶ une carrière de marbre ¶ un gisement de fer', 1, 'En production depuis juin 2024.'),
    Q('Un gisement alluvionnaire se trouve :', 'dans un filon ¶ dans les dépôts d’une rivière ¶ dans une lave ¶ au fond d’un océan profond', 1, 'Les minéraux denses s’y concentrent.'),
    Q('Une ressource non renouvelable :', 'est inépuisable ¶ se forme bien plus lentement qu’on ne l’utilise ¶ repousse chaque année ¶ ne pollue pas', 1, 'Comme le pétrole ou les phosphates.'),
  ],
  controles: [['667 t', () => [1000 / 1.5, 667, 0.5]], ['barils', () => [7.2 / 0.159, 45.3, 0.05]], ['roche mère', () => [5 + 30 * 2.675, 85, 0.5]]],
});
