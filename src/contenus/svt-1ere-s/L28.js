// SVT Première S, L28 : exploitation et gestion des ressources géologiques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L28', {
  source: programme('Première S1 et S2', 'ressources géologiques du Sénégal : exploitation et enjeux de gestion'),
  objectifs: T`
Décrire les étapes de l’exploitation d’une ressource.
Présenter les intérêts économiques et sociaux.
Analyser les impacts sur l’environnement et la santé.
Proposer des solutions pour une gestion durable.`,
  prerequis: T`
Ressources minérales et énergétiques (leçon L27).
Lecture de tableaux et de graphiques.`,
  cours: T`
## 1. De la découverte à la remise en état
[[etapes]]

| Méthode | Principe | Exemple au Sénégal |
|---|---|---|
| **Mine à ciel ouvert** | on enlève les terrains stériles puis le minerai | phosphates de Taïba, or de Sabodala |
| **Mine souterraine** | puits et galeries | possible quand le gisement est profond |
| **Dragage** | une drague flotte sur un bassin et aspire le sable | zircon de Diogo |
| **Carrière** | extraction de roche | calcaire de Bargny, basalte de Diack |
| **Forage** | puits, parfois en mer | pétrole de Sangomar, eau du Maastrichtien |
| **Marais salant** | évaporation | sel de Kaolack, lac Rose |
| **Orpaillage** | extraction artisanale | région de Kédougou |

**Traitement** : concassage, broyage, séparation (densité, aimant, flottation), puis transformation chimique. Transformer sur place (phosphate en engrais) donne plus de **valeur** et d’emplois que vendre le minerai brut.

## 2. Les intérêts
- **Économie** : exportations, impôts et redevances pour l’État et les communes.
- **Emploi** : direct (mine) et indirect (transport, services).
- **Infrastructures** : routes, chemin de fer, énergie, ports.
- **Indépendance** : engrais, ciment et électricité produits dans le pays.

**Limites** : les prix varient fortement ; la mine crée relativement peu d’emplois par rapport aux sommes investies ; elle s’arrête un jour. La loi impose de publier les revenus : le Sénégal participe à l’**ITIE**, une initiative internationale pour la transparence.

## 3. Les impacts
| Impact | Cause | Conséquence |
|---|---|---|
| **Sols et végétation** | déboisement, trous, terrils | perte de terres agricoles, érosion |
| **Air** | poussières, fumées | maladies respiratoires (silicose) |
| **Eau** | pompage, produits chimiques, boues | baisse des nappes, pollution |
| **Mercure, cyanure** | traitement de l’or | intoxication, surtout des enfants et des femmes enceintes |
| **Littoral** | extraction de sable de plage | **érosion** de la côte |
| **Population** | déplacement de villages, afflux de travailleurs | conflits, perte de lieux culturels |
| **Climat** | combustion du pétrole et du gaz, cimenteries | CO₂, effet de serre |

[[mercure]]

**Le mercure dans l’orpaillage.** Le mercure s’unit à l’or ; on chauffe l’**amalgame**, le mercure s’évapore et pollue l’air, puis les rivières. Il s’accumule dans la **chaîne alimentaire** : c’est la **bioaccumulation**. Il attaque le système nerveux. Le Sénégal a signé la convention internationale de **Minamata**, qui vise à réduire son usage. Il existe des méthodes sans mercure, comme la séparation par gravité sur des tables à secousses.

## 4. Vers une gestion durable
**Définition.** Une gestion est **durable** si elle répond aux besoins d’aujourd’hui sans empêcher les générations futures de répondre aux leurs.

1. **Avant** : étude d’**impact**, consultation des habitants, compensation juste.
2. **Pendant** : arrosage des pistes, bassins étanches, recyclage de l’eau, mesures régulières, sécurité des travailleurs.
3. **Après** : **remise en état**. On rebouche, on remet la terre végétale, on replante (filaos, acacias), on crée un point d’eau ou une zone agricole.
4. **Économiser** : recycler les métaux et le verre, construire en terre ou en typha, éviter le gaspillage.
5. **Partager** : fonds pour les communes, emplois et formations locales, publication des comptes.

[[reserves]]

## 5. L’eau, une ressource à part
Une nappe se recharge par la pluie. Si l’on pompe plus que la recharge, le niveau baisse ; près de la côte, l’**eau salée** entre dans la nappe : c’est le **biseau salé**, déjà observé dans les Niayes et le Saloum.

$$\text{variation du stock} = \text{recharge} - \text{prélèvements}$$

**Protéger** : périmètre autour des forages, pas de fosse septique ni de décharge à côté, irrigation au goutte-à-goutte.

## 6. Débattre avec méthode
Pour juger un projet minier : lister les **acteurs** (État, entreprise, habitants, employés, associations), leurs intérêts, les **faits** chiffrés avec leur source, les solutions possibles, puis argumenter. On distingue un **fait** (« la teneur est de 1,5 g/t ») d’une **opinion** (« ce projet est bon »).

## 7. Erreurs fréquentes
- Croire que l’eau souterraine est inépuisable.
- Penser que le CO₂ est le seul impact d’une mine.
- Confondre **réserves** et **ressources totales** : on n’extrait jamais tout.`,
  figures: {
    etapes: { titre: 'La vie d’une mine, de la recherche à la remise en état.', vue: [-0.4, 18.6, -1.2, 2.4], l: 520, objets: [['recherche', '5 à 10 ans', 'b'], ['étude d’impact', '1 à 2 ans', 'v'], ['construction', '2 à 3 ans', 'j'], ['exploitation', '10 à 30 ans', 'r'], ['remise en état', '5 à 20 ans', 'v']].flatMap(([n, d, f], i) => [['bloc', i * 3.75, 0.2, 3.2, 1.5, n, { f, s: 12 }], ['txt', i * 3.75 + 1.6, -0.6, d, { s: 12, c: 'g' }], ...(i ? [['vec', i * 3.75 - 0.52, 0.95, i * 3.75 - 0.03, 0.95, '', { c: 'n' }]] : [])]) },
    mercure: { titre: 'Bioaccumulation du mercure : la concentration augmente à chaque maillon.', vue: [-0.4, 18.8, -1.4, 6], l: 520, objets: [['eau', 0.3, '1'], ['plancton', 1.3, '100'], ['petit poisson', 2.4, '1 000'], ['gros poisson', 3.6, '10 000'], ['être humain', 4.6, 'exposé']].flatMap(([n, h, v], i) => [['rect', i * 3.75 + 0.4, 0, 2.4, h, { f: i === 4 ? '#fca5a5' : '#fdba74', c: 'n' }], ['txt', i * 3.75 + 1.6, -0.65, n, { s: 12 }], ['txt', i * 3.75 + 1.6, h + 0.25, v, { s: 13, c: 'r' }]]).concat([['seg', 0, 0, 18.4, 0, { c: 'n' }], ['txt', 0, 5.6, 'concentration relative (hauteurs non proportionnelles)', { s: 12, a: 'start', c: 'g' }]]) },
    reserves: { titre: 'Durée d’une réserve de 60 Mt selon l’extraction annuelle.', vue: [0, 33, 0, 70], l: 420, h: 230, axes: { x: 'temps (années)', y: 'réserve (Mt)', px: 5, py: 10 }, courbes: [[(t) => 60 - 2 * t, { c: 'v', e: 2.8, a: 30, nom: '2 Mt par an', en: 19, dx: 48, dy: -10 }], [(t) => 60 - 4 * t, { c: 'r', e: 2.8, a: 15, nom: '4 Mt par an', en: 9, dx: -52, dy: 16 }]] },
  },
  essentiel: [
    ['p', 'Étapes', 'Recherche, étude d’impact, construction, exploitation, remise en état.'],
    ['p', 'Intérêts', 'Revenus, emplois, infrastructures, matières premières pour le pays.'],
    ['p', 'Impacts', 'Sols, air, eau, santé, littoral, population, climat.'],
    ['d', 'Gestion durable', 'Répondre aux besoins actuels sans compromettre ceux des générations futures.'],
    ['f', 'Eau', 'Variation du stock = recharge − prélèvements.'],
  ],
  exemples: [
    X('Bilan d’une nappe', T`Une nappe reçoit 12 millions de m³ par an. Les villages en pompent 5, l’irrigation 9. Quel est le bilan ? Combien de temps dure un stock exploitable de 40 millions de m³ ?`,
      T`Prélèvements : $5 + 9 = 14$ millions de m³. ¶ Variation : $12 - 14 = -2$ millions de m³ par an. ¶ Durée : $\dfrac{40}{2} = 20$ ans.`,
      'La nappe est surexploitée. Passer au goutte-à-goutte, qui économise environ 40 % de l’eau d’irrigation, rétablit l’équilibre.'),
    X('Valeur ajoutée', T`Une tonne de phosphate brut se vend 60 000 F. Trois tonnes de phosphate donnent, après transformation, une tonne d’engrais vendue 350 000 F. Comparer.`,
      T`Vente brute de 3 t : $3 \times 60\,000 = 180\,000$ F. ¶ Vente transformée : 350 000 F. ¶ Gain brut : $350\,000 - 180\,000 = 170\,000$ F, dont il faut retirer le coût de l’usine.`,
      'La transformation sur place presque double la valeur et crée des emplois (prix fictifs, pour l’exercice).'),
    X('Dose de mercure', T`Un orpailleur utilise 1,3 g de mercure par gramme d’or. Un site artisanal produit 40 kg d’or par an. Quelle masse de mercure est utilisée ? Si 30 % part dans l’air, quelle masse cela fait-il ?`,
      T`Mercure : $1{,}3 \times 40 = 52$ kg. ¶ Dans l’air : $0{,}30 \times 52 = 15{,}6$ kg.`,
      'Plus de 15 kg de vapeurs toxiques par an pour un seul site.'),
  ],
  exercices: [
    C(1, 'Une étude d’impact se fait :', 'après la fermeture ¶ avant l’exploitation ¶ jamais ¶ seulement en cas d’accident', 1, 'Elle permet de modifier ou de refuser le projet.'),
    C(1, 'Le métal toxique souvent utilisé dans l’orpaillage est :', 'le fer ¶ le mercure ¶ le calcium ¶ l’aluminium', 1, 'Il forme un amalgame avec l’or.'),
    C(1, 'Prendre du sable sur la plage pour construire :', 'n’a aucun effet ¶ accélère l’érosion de la côte ¶ agrandit la plage ¶ adoucit la mer', 1, 'La plage protège la côte des vagues.'),
    N(1, 'Une nappe reçoit 8 millions de m³ par an et on en pompe 6,5 millions. De combien de millions de m³ le stock varie-t-il en un an ?', 1.5, T`$8 - 6{,}5 = 1{,}5$ : la nappe se recharge.`, { unite: 'millions de m³', calc: () => 1.5 }),
    C(1, 'Remettre en état un site minier, c’est :', 'l’abandonner ¶ reboucher, remettre de la terre et replanter ¶ y jeter des déchets ¶ l’agrandir', 1, 'C’est une obligation de l’exploitant.'),
    N(2, 'Une réserve de 72 Mt est exploitée à 3 Mt par an. Combien d’années de plus durerait-elle si le recyclage réduisait l’extraction à 2,4 Mt par an ?', 6, T`$\dfrac{72}{3} = 24$ ans ; $\dfrac{72}{2{,}4} = 30$ ans ; gain : 6 ans.`, { unite: 'ans', calc: () => 72 / 2.4 - 72 / 3, tol: 1e-6 }),
    L(2, T`Dans une commune minière, on mesure les poussières dans l’air (µg/m³ ; valeur conseillée sur 24 h : 45).

| Lieu | Avant la mine | Mine sans arrosage | Mine avec arrosage |
|---|---|---|---|
| École | 40 | 190 | 80 |
| Marché | 60 | 150 | 85 |

1. Quel est l’effet de la mine ? de l’arrosage ? Calculer la baisse à l’école en %.
2. La situation est-elle satisfaisante ? Proposer deux mesures.
3. Pourquoi l’air dépassait-il déjà la valeur conseillée au marché ?`,
      T`La mine multiplie les poussières par **4,75** à l’école ; l’arrosage les réduit de $\dfrac{190 - 80}{190} \approx 0{,}58$, soit **58 %**. ¶ **Non** : on dépasse encore 45. Bâcher les camions, éloigner la piste, planter une haie, goudronner la route. ¶ Trafic, feux de cuisine, **poussière du Sahara** (harmattan).`),
    N(2, 'Pour fabriquer 1 tonne de ciment, on émet environ 600 kg de CO₂. Quelle masse de CO₂, en tonnes, évite-t-on en remplaçant 25 t de ciment par des briques de terre crue ?', 15, T`$25 \times 600 = 15\,000$ kg, soit 15 t.`, { unite: 't', calc: () => (25 * 600) / 1000 }),
    L(2, T`Dans les Niayes, l’eau d’un puits contenait 0,4 g/L de sel en 1990 et 2,5 g/L en 2020. Pendant ce temps, le niveau de la nappe est passé de +2 m à −1 m par rapport à la mer.

1. Expliquer l’arrivée du sel à l’aide d’un schéma.
2. Quelles conséquences pour les maraîchers ?
3. Proposer trois mesures.`,
      T`Le pompage a fait descendre la nappe **sous le niveau de la mer** : l’eau salée, plus dense, avance sous l’eau douce (**biseau salé**). ¶ Baisse des **rendements**, sols salés, puits abandonnés. ¶ Goutte-à-goutte, cultures moins gourmandes en eau, **limitation des pompages**, forages éloignés de la côte, recharge par les eaux de pluie ou des eaux usées bien traitées.`),
    L(2, T`Classer chaque phrase en « fait » ou « opinion », puis dire comment vérifier les faits : a) « La mine a créé 850 emplois. » b) « Cette mine est une chance pour la région. » c) « La forêt a perdu 300 ha depuis l’ouverture. » d) « Les habitants devraient partir. »`,
      T`**Faits** : a) et c). **Opinions** : b) et d). ¶ a) : registre du personnel, inspection du travail. ¶ c) : comparaison d’**images de satellites** à deux dates, mesures sur le terrain.`),
    N(3, 'Un barrage de décantation doit contenir les boues de 10 ans d’exploitation : 1,2 Mt de minerai par an, dont 98 % devient de la boue de masse volumique 1,4 t/m³. Quel volume faut-il prévoir, en millions de m³ ?', 8.4, T`Boues : $1{,}2 \times 10 \times 0{,}98 = 11{,}76$ Mt. ¶ Volume : $\dfrac{11{,}76}{1{,}4} = 8{,}4$ millions de m³.`, { unite: 'millions de m³', calc: () => (1.2 * 10 * 0.98) / 1.4, tol: 1e-6 }),
    L(3, T`**Le projet de Kéba.** Une entreprise veut ouvrir une mine d’or dans une commune (données fictives).

| Donnée | Valeur |
|---|---|
| Réserve | 18 Mt à 1,8 g/t |
| Extraction | 1,5 Mt de minerai par an |
| Récupération | 92 % |
| Emplois | 600, dont 60 % pour des habitants |
| Terres prises | 400 ha, dont 150 ha cultivés par 220 familles |
| Eau pompée | 1,1 million de m³ par an ; recharge de la nappe : 1,6 million ; usage des villages : 0,7 million |
| Redevance à la commune | 300 millions de FCFA par an |

1. Calculer la durée de vie de la mine et la masse d’or produite chaque année.
2. Établir le bilan de la nappe. Que faut-il exiger ?
3. Présenter dans un tableau les avantages et les inconvénients, pour les habitants, l’État et l’entreprise.
4. Rédiger un avis argumenté de dix lignes, avec trois conditions à inscrire dans l’accord.`,
      T`$\dfrac{18}{1{,}5} = 12$ ans ; $1\,500\,000 \times 1{,}8 \times 0{,}92 = 2\,484\,000$ g, soit environ **2,5 t d’or** par an. ¶ Prélèvements : $1{,}1 + 0{,}7 = 1{,}8$ million ; bilan : $1{,}6 - 1{,}8 = -0{,}2$ million par an : **surexploitation**. Il faut imposer le **recyclage** de l’eau de l’usine (au moins 20 %). ¶ Habitants : emplois, redevance ; perte de terres, poussières, eau. État : impôts, exportations ; contrôle à assurer. Entreprise : bénéfices ; coûts, risque de prix. ¶ L’avis doit s’appuyer sur les chiffres et rester nuancé. Conditions possibles : terres de **remplacement** et formation pour les 220 familles ; eau **recyclée** et analyses publiées ; somme bloquée dès le départ pour la **remise en état** ; bassins étanches ; part des emplois et des achats réservée à la commune.`),
  ],
  questions: [
    V('Pourquoi mettre de l’argent de côté dès l’ouverture de la mine ?', 'À la fin, l’entreprise n’a plus de revenus sur le site : la remise en état doit être payée d’avance.'),
    V('Peut-on recycler l’or ?', 'Oui, sans perte de qualité. Une tonne de vieux téléphones contient plus d’or qu’une tonne de bon minerai.'),
    V('Que faire du phosphogypse, déchet de la fabrication des engrais ?', 'Il faut le stocker loin de l’eau. On étudie son emploi dans les routes ou les matériaux, après contrôle de sa composition.'),
    V('Pourquoi le gaz est-il présenté comme une énergie de transition ?', 'Sa combustion émet moins de CO₂ que celle du charbon ou du fioul, mais elle en émet quand même : le solaire et l’éolien restent préférables à long terme.'),
  ],
  quiz: [
    Q('Le biseau salé est :', 'un minerai ¶ l’entrée d’eau de mer dans une nappe côtière ¶ un outil ¶ une roche', 1, 'Il suit la baisse du niveau de la nappe.'),
    Q('La bioaccumulation signifie que :', 'les plantes poussent plus vite ¶ un polluant se concentre le long de la chaîne alimentaire ¶ la mer monte ¶ l’or s’use', 1, 'Les grands prédateurs sont les plus touchés.'),
    Q('Transformer le phosphate sur place permet surtout :', 'de l’épuiser plus vite ¶ d’augmenter la valeur et l’emploi ¶ d’éviter toute pollution ¶ de réduire sa teneur', 1, 'On vend un produit fini.'),
    Q('Une nappe est surexploitée si :', 'la recharge dépasse les prélèvements ¶ les prélèvements dépassent la recharge ¶ il pleut beaucoup ¶ on ne l’utilise pas', 1, 'Son niveau baisse d’année en année.'),
    Q('L’ITIE concerne :', 'la météo ¶ la transparence des revenus des industries extractives ¶ la mesure des séismes ¶ les noms des fossiles', 1, 'Le Sénégal en publie les rapports.'),
    Q('Le premier geste pour réduire l’extraction est :', 'd’ouvrir plus de mines ¶ d’économiser et de recycler ¶ d’exporter davantage ¶ de creuser plus profond', 1, 'La meilleure ressource est celle qu’on ne gaspille pas.'),
  ],
  controles: [['goutte-à-goutte', () => 5 + 9 * 0.6 <= 12], ['0,58', () => [110 / 190, 0.58, 0.005]], ['4,75', () => [190 / 40, 4.75, 0]]],
});
