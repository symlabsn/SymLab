// SVT Seconde S, L7 : protection et gestion de l'environnement. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-2nde-s:L7', {
  source: programme('Seconde S', 'leçon 7'),
  objectifs: T`
Identifier les pressions exercées par l’homme sur les milieux.
Expliquer les mécanismes de la désertification, de l’érosion côtière et de la surexploitation.
Citer les aires protégées du Sénégal et leur rôle.
Distinguer mesures individuelles, collectives et internationales.
Évaluer l’efficacité d’une action de protection à partir de données.`,
  prerequis: T`
Évolution des écosystèmes (leçon L2).
Sols, eau, énergie (leçons L3 à L5).
Aménagement et étude d’impact (leçon L6).`,
  cours: T`
## 1. Les pressions de l’homme sur les milieux
Une **pression anthropique** est une action humaine qui modifie un milieu. Les cinq grandes causes de la perte de biodiversité dans le monde sont :

1. la **destruction des habitats** : défrichement, urbanisation, drainage ;
2. la **surexploitation** : pêche, chasse, coupe du bois ;
3. le **changement climatique** ;
4. les **pollutions** ;
5. les **espèces envahissantes** : le typha et la salade d’eau dans le delta du fleuve.

[[causes]]

La croissance de la population et de la consommation renforce ces pressions, mais le mode de vie compte autant que le nombre d’habitants.

## 2. Trois exemples de dégradation au Sénégal
### La désertification
C’est la dégradation des terres dans les zones sèches, due à la fois au climat et à l’homme.

[[spirale]]

Quand la couverture végétale recule, le sol nu perd son eau et sa terre fine, l’herbe repousse mal et les troupeaux se concentrent sur les zones restantes : le phénomène **s’entretient lui-même**.

### L’érosion côtière
Le trait de côte recule en moyenne de l’ordre d’un mètre par an sur une partie du littoral, beaucoup plus à certains endroits (Saint-Louis, Rufisque, Bargny, Saly). Causes : élévation du niveau de la mer, extraction de **sable marin**, constructions sur la plage, coupe de la mangrove et des filaos, baisse des apports de sable par les fleuves.

### La surpêche
Une population de poissons peut être exploitée durablement si l’on prélève moins que ce que la reproduction et la croissance remplacent. Au-delà, le **stock** diminue : on pêche des poissons plus petits, souvent avant leur première reproduction. Le **thiof** (mérou blanc) est devenu rare et cher.

[[surpeche]]

## 3. Protéger les milieux : les aires protégées
Une **aire protégée** est un territoire délimité où les activités sont réglementées pour conserver la nature.

| Site | Région | Intérêt |
|---|---|---|
| Parc du **Niokolo-Koba** (1954) | Tambacounda, Kédougou | savane et forêts-galeries, grands mammifères ; patrimoine mondial |
| Parc du **Djoudj** (1971) | delta du fleuve | oiseaux migrateurs, pélicans ; patrimoine mondial |
| Parc du **delta du Saloum** (1976) | Fatick | mangrove, tortues, dauphins |
| Parc de la **Langue de Barbarie** (1976) | Saint-Louis | oiseaux de mer, tortues |
| Îles de la **Madeleine** (1976) | Dakar | flore et oiseaux insulaires |
| Parc de **Basse-Casamance** (1970) | Oussouye | forêt dense |

Il existe aussi des **réserves**, des **forêts classées** et des **aires marines protégées**, comme celle de Bamboung, souvent gérées avec les villages.

**Zonation.** Une réserve de biosphère comprend une **aire centrale** strictement protégée, une **zone tampon** où l’on étudie et éduque, et une **aire de transition** où les habitants exercent des activités compatibles.

[[zonation]]

## 4. Les outils de la protection
**Les lois.** Code de l’environnement, Code forestier, Code de la pêche, Code de la chasse. Elles interdisent par exemple le commerce d’espèces menacées, l’extraction de sable sur les plages ou l’usage de filets à mailles trop fines. La loi restreint aussi les plastiques à usage unique.

**Les accords internationaux.** Convention de Ramsar sur les zones humides (1971), CITES sur le commerce des espèces (1973), conventions de Rio sur la biodiversité, le climat et la désertification (1992-1994), accord de Paris sur le climat (2015).

**Les actions techniques.** Reboisement, mise en défens, repos biologique de la pêche, récifs artificiels, stations d’épuration, recyclage.

**L’éducation et l’économie.** Écotourisme, produits forestiers (miel, bouye, karité, huîtres de mangrove) : quand la nature vivante rapporte aux habitants, ils la protègent.

## 5. Gérer les déchets
On applique dans l’ordre la **règle des 3 R** : **réduire**, **réutiliser**, **recycler**. Le reste est stocké dans un centre contrôlé.

Durée approximative de dégradation dans la nature : une peau de banane, quelques semaines ; du papier, quelques mois ; une canette, plus d’un siècle ; un sac en plastique, plusieurs siècles, en se fragmentant en **microplastiques** avalés par les animaux.

Les déchets **organiques** forment souvent plus de la moitié d’une poubelle : ils peuvent devenir du **compost**.

## 6. Agir à son niveau
| Niveau | Exemples |
|---|---|
| Individu et famille | économiser l’eau et l’électricité, trier, refuser les sacs plastiques, planter et arroser un arbre |
| École et quartier | club environnement, compost, set-setal, pépinière |
| Commune | collecte des déchets, espaces verts, plan d’occupation des sols |
| État | lois, parcs, transports publics |
| Monde | conventions, aide aux pays exposés |

## 7. Erreurs fréquentes
- Penser que la désertification est l’avancée des dunes du Sahara : c’est surtout une **dégradation sur place**.
- Croire que « protéger » veut dire « interdire tout » : on cherche souvent une exploitation durable.
- Dire que le plastique « disparaît » : il se fragmente.
- Reboiser avec n’importe quelle espèce : une espèce étrangère peut épuiser la nappe ou envahir le milieu.`,
  figures: {
    causes: { titre: 'Les cinq grandes pressions sur la biodiversité.', vue: [0, 20, 0, 9.4], l: 520, objets: [['bloc', 7, 3.7, 6, 2, 'biodiversité', { f: 'v', c: 'v', s: 14 }], ['bloc', 0.3, 6.6, 5.6, 1.9, 'destruction|des habitats', { f: 'o', s: 11 }], ['bloc', 7.2, 7.2, 5.6, 1.9, 'surexploitation', { f: 'r', s: 11 }], ['bloc', 14.1, 6.6, 5.6, 1.9, 'changement|climatique', { f: 'j', s: 11 }], ['bloc', 1.6, 0.5, 5.6, 1.9, 'pollutions', { f: 'g', s: 11 }], ['bloc', 12.8, 0.5, 5.6, 1.9, 'espèces|envahissantes', { f: 'm', s: 11 }], ['vec', 4.6, 6.5, 7.6, 5.8, '', { c: 'r' }], ['vec', 10, 7.1, 10, 5.8, '', { c: 'r' }], ['vec', 15.4, 6.5, 12.6, 5.8, '', { c: 'r' }], ['vec', 5.6, 2.5, 7.8, 3.6, '', { c: 'r' }], ['vec', 14.4, 2.5, 12.2, 3.6, '', { c: 'r' }]] },
    spirale: { titre: 'Le cercle vicieux de la désertification.', vue: [0, 20, 0, 10.4], l: 500, objets: [['bloc', 6.8, 8.2, 6.4, 1.8, 'sécheresse, coupe,|surpâturage', { f: 'r', s: 11 }], ['bloc', 13.4, 4.6, 6.2, 1.8, 'moins de végétation', { f: 'j', s: 11 }], ['bloc', 11.4, 0.6, 6.2, 1.8, 'sol nu, érosion', { f: 'o', s: 11 }], ['bloc', 2.4, 0.6, 6.2, 1.8, 'moins d’eau et|d’humus dans le sol', { f: 'c', s: 11 }], ['bloc', 0.4, 4.6, 6.2, 1.8, 'l’herbe repousse mal', { f: 'g', s: 11 }], ['vec', 13.3, 8.6, 15.8, 6.6, ''], ['vec', 16.4, 4.5, 15.4, 2.6, ''], ['vec', 11.3, 1.5, 8.8, 1.5, ''], ['vec', 5, 2.5, 4, 4.4, ''], ['vec', 4.2, 6.5, 6.7, 8.6, '']] },
    surpeche: { titre: 'Captures d’une pêcherie en fonction du nombre de pirogues (allure).', vue: [0, 240, 0, 110], l: 440, h: 240, axes: { x: 'pirogues', y: 'captures (t)', px: 50, py: 25 }, courbes: [[(x) => 100 - (x - 100) ** 2 / 100, { c: 'b' }]], objets: [['seg', 100, 0, 100, 100, { t: 1, c: 'v' }], ['txt', 100, 106, 'maximum durable', { s: 12, c: 'v' }], ['txt', 46, 30, 'sous-exploité', { s: 12, a: 'start' }], ['txt', 158, 30, 'surpêche', { s: 12, c: 'r' }]] },
    zonation: { titre: 'Zonation d’une réserve de biosphère.', vue: [0, 18, 0, 9], l: 460, objets: [['ell', 6, 4.5, 5.8, 4.2, { f: 'j', c: 'o' }], ['ell', 6, 4.5, 4, 2.9, { f: 'v', c: 'v' }], ['ell', 6, 4.5, 2.1, 1.5, { f: '#8CC79C', c: 'v' }], ['seg', 6.6, 4.8, 12, 7.4, { e: 1.2 }], ['txt', 12.2, 7.4, 'aire centrale', { s: 12, a: 'start' }], ['seg', 9.3, 4.5, 12, 4.5, { e: 1.2 }], ['txt', 12.2, 4.5, 'zone tampon', { s: 12, a: 'start' }], ['seg', 10.6, 2.8, 12, 1.7, { e: 1.2 }], ['txt', 12.2, 1.6, 'aire de transition', { s: 12, a: 'start' }]] },
  },
  essentiel: [
    ['d', 'Pression anthropique', 'Action humaine qui modifie un milieu et ses êtres vivants.'],
    ['d', 'Désertification', 'Dégradation des terres des zones sèches, due au climat et aux activités humaines.'],
    ['p', 'Exploitation durable', 'On prélève au plus ce que la population renouvelle.'],
    ['v', 'Aire protégée', 'Territoire délimité où les activités sont réglementées pour conserver la nature.'],
    ['r', 'Règle des 3 R', 'Réduire, réutiliser, recycler, dans cet ordre.'],
  ],
  exemples: [
    X('Mesurer un recul du trait de côte', T`Sur des photographies prises en 1990 et en 2020, une maison située à 65 m de la mer n’en est plus qu’à 17 m. Calculer la vitesse moyenne de recul. Quand la maison sera-t-elle atteinte si rien ne change ?`,
      T`Recul : $65 - 17 = 48$ m en 30 ans. ¶ Vitesse : $\dfrac{48}{30} = 1{,}6$ m par an. ¶ Durée restante : $\dfrac{17}{1{,}6} \approx 10{,}6$ ans.`,
      'La mer atteindra la maison vers 2030 ou 2031. Le recul peut toutefois s’accélérer lors d’une tempête.'),
    X('Évaluer un repos biologique', T`Dans un bras de mer, une zone est fermée à la pêche pendant cinq ans. Le nombre d’espèces capturées lors de pêches d’essai passe de 23 à 38 et la masse moyenne d’un poisson de 140 g à 260 g. Commenter.`,
      T`Espèces : $38 - 23 = 15$ espèces de plus, soit $\dfrac{15}{23} \times 100 \approx 65\ \%$. ¶ Masse : $\dfrac{260}{140} \approx 1{,}86$.`,
      'La diversité augmente de 65 % et les poissons sont presque deux fois plus lourds : la fermeture est efficace, et les zones voisines en profitent aussi.'),
    X('Composter les déchets d’une école', T`Une école produit 45 kg de déchets par jour, dont 60 % de matière organique. Le compostage fait perdre 65 % de la masse. Quelle masse de compost obtient-on en 160 jours ?`,
      T`Matière organique : $45 \times 0{,}6 = 27$ kg par jour, soit $27 \times 160 = 4320$ kg. ¶ Compost : $4320 \times 0{,}35 = 1512$ kg.`,
      'Environ 1,5 tonne de compost, assez pour enrichir un grand jardin scolaire.'),
  ],
  exercices: [
    C(1, 'Le parc du Djoudj est surtout connu pour :', T`ses éléphants ¶ ses oiseaux migrateurs ¶ ses dunes ¶ ses gorilles`, 1, 'C’est l’une des grandes zones humides d’accueil des oiseaux d’Europe et d’Afrique.'),
    C(1, 'La première des 3 R est :', T`recycler ¶ réutiliser ¶ réduire ¶ rejeter`, 2, 'Le meilleur déchet est celui qu’on ne produit pas.'),
    N(1, 'Une plage recule de 1,2 m par an. De combien de mètres recule-t-elle en 25 ans ?', 30, T`$1{,}2 \times 25 = 30$ m.`, { unite: 'm', calc: () => 1.2 * 25, tol: 1e-9 }),
    L(1, T`Classer ces actions selon le niveau concerné (individu, commune, État, monde) : signer un accord sur le climat ; créer un parc national ; éteindre la lumière ; organiser la collecte des déchets ; refuser un sac plastique ; interdire la pêche pendant la reproduction.`,
      T`**Individu** : éteindre la lumière, refuser un sac plastique. ¶ **Commune** : collecte des déchets. ¶ **État** : parc national, interdiction de la pêche. ¶ **Monde** : accord sur le climat.`),
    N(2, 'Une forêt classée de 4 800 ha perd 3 % de sa surface par an. Quelle surface reste-t-il après deux ans, en hectares ? Arrondir à l’unité.', 4516, T`Après un an : $4800 \times 0{,}97 = 4656$ ha. ¶ Après deux ans : $4656 \times 0{,}97 \approx 4516$ ha.`, { unite: 'ha', tol: 0.5, calc: () => 4800 * 0.97 ** 2 }),
    L(2, T`Le tableau concerne une espèce de poisson pêchée au large.

| Année | 2000 | 2005 | 2010 | 2015 | 2020 |
|---|---|---|---|---|---|
| Pirogues | 120 | 180 | 260 | 340 | 400 |
| Captures (t) | 3 600 | 4 500 | 4 420 | 3 400 | 2 400 |

1. Calculer la masse pêchée par pirogue chaque année.
2. Décrire et interpréter l’évolution.
3. Proposer trois mesures de gestion.`,
      T`**30 t ; 25 t ; 17 t ; 10 t ; 6 t** par pirogue. ¶ Les captures totales augmentent, puis baissent malgré plus de pirogues ; le rendement par pirogue est divisé par 5 : c’est une **surexploitation**. ¶ Limiter le nombre de **licences** ; imposer une **taille minimale** des poissons et des mailles ; instaurer un **repos biologique** pendant la reproduction et créer des aires marines protégées.`),
    N(2, 'Un projet replante 1 200 ha de mangrove à raison de 5 000 propagules par hectare. Le taux de survie est de 55 %. Combien de millions de palétuviers survivent ?', 3.3, T`$1200 \times 5000 = 6000000$ de propagules. ¶ $0{,}55 \times 6 = 3{,}3$ millions.`, { unite: 'millions', calc: () => (1200 * 5000 * 0.55) / 1e6, tol: 1e-9 }),
    L(2, T`Certains disent : « La désertification, c’est le Sahara qui avance ; on n’y peut rien. » Rédiger une réponse argumentée en cinq ou six phrases.`,
      T`La désertification n’est pas seulement l’avancée des dunes : c’est la **dégradation des terres sur place**, par taches, autour des villages, des forages et des champs épuisés. ¶ Le climat y joue un rôle, avec les sécheresses, mais les **activités humaines** l’aggravent : coupe du bois, surpâturage, feux, culture sans jachère. ¶ On peut donc agir : la **mise en défens**, le reboisement avec des espèces locales, la gestion des troupeaux, les foyers améliorés et l’enrichissement des sols ont permis à des zones du Ferlo et du Sahel de reverdir.`),
    N(2, 'Une personne utilise 4 sacs en plastique par semaine. Combien de sacs une ville de 200 000 habitants utilise-t-elle en 52 semaines, en millions ?', 41.6, T`$4 \times 52 = 208$ sacs par personne. ¶ $208 \times 200000 = 41600000$, soit 41,6 millions.`, { unite: 'millions', calc: () => (4 * 52 * 200000) / 1e6, tol: 1e-9 }),
    L(2, T`Un village vit de la récolte des huîtres de mangrove. Autrefois, on coupait les racines des palétuviers pour prendre les huîtres. Une association propose de les détacher au couteau, ou de les élever sur des guirlandes de coquilles.

1. Quel était l’inconvénient de l’ancienne méthode ?
2. Quels sont les avantages des nouvelles pour le milieu et pour les femmes qui récoltent ?
3. Pourquoi dit-on que c’est une gestion durable ?`,
      T`Couper les racines **tue ou affaiblit** l’arbre : il y a ensuite moins de support pour les huîtres, moins d’abris pour les poissons, et la vase est emportée. ¶ La mangrove reste en vie, les naissains se fixent à nouveau et la production se maintient ; l’élevage donne des huîtres plus grosses et un **revenu régulier**. ¶ On satisfait les besoins **sans diminuer la ressource** pour l’avenir.`),
    L(3, T`**Protéger une réserve.** Une réserve abritait 180 gazelles en 2005. Après l’installation de gardes et de points d’eau en 2010, on compte :

| Année | 2005 | 2010 | 2015 | 2020 |
|---|---|---|---|---|
| Gazelles | 180 | 95 | 152 | 243 |

1. Calculer la variation, en pourcentage, de 2005 à 2010, puis de 2010 à 2020.
2. Calculer le coefficient multiplicateur entre 2010 et 2015, puis entre 2015 et 2020. Que remarque-t-on ?
3. Si l’évolution continue, combien de gazelles y aura-t-il en 2025 ? Cette croissance peut-elle durer ? Pourquoi ?
4. Les éleveurs voisins ont perdu l’accès à des pâturages. Proposer deux compromis.`,
      T`2005 à 2010 : $\dfrac{95 - 180}{180} \times 100 \approx$ **−47 %** ; 2010 à 2020 : $\dfrac{243 - 95}{95} \times 100 \approx$ **+156 %**. ¶ $\dfrac{152}{95} = 1{,}6$ et $\dfrac{243}{152} \approx 1{,}6$ : la population est multipliée par **1,6 tous les cinq ans**. ¶ $243 \times 1{,}6 \approx$ **389** gazelles. La croissance **ralentira** : l’herbe, l’eau et l’espace sont limités. ¶ Ouvrir une **zone tampon** au pâturage à certaines dates ; partager les **revenus du tourisme**, employer des habitants comme gardes et guides.`),
    L(3, T`**Bilan carbone d’un reboisement.** Un hectare de forêt sèche en croissance fixe environ 3 t de $\text{CO}_2$ par an. Un lycée de 1 500 élèves émet en moyenne 40 kg de $\text{CO}_2$ par élève et par an pour l’électricité et les trajets.

1. Calculer l’émission annuelle du lycée.
2. Quelle surface de forêt faut-il pour la compenser ?
3. Le lycée réduit sa consommation de 25 %. Quelle surface suffit alors ?
4. Expliquer pourquoi il vaut mieux réduire que compenser.`,
      T`$1500 \times 40 = 60000$ kg, soit **60 t** par an. ¶ $\dfrac{60}{3} =$ **20 ha**. ¶ $60 \times 0{,}75 = 45$ t : **15 ha**. ¶ Les arbres mettent des années à pousser et peuvent **brûler ou être coupés**, ce qui rend le $\text{CO}_2$ à l’air. Une tonne qui n’est pas émise est une réduction **certaine et immédiate**, et la terre manque pour tout compenser.`),
  ],
  questions: [
    V('Pourquoi les parcs nationaux ne suffisent-ils pas à protéger la nature ?', 'Beaucoup d’espèces vivent en dehors ou se déplacent. La pollution et le climat ne s’arrêtent pas aux limites d’un parc.'),
    V('Pourquoi protège-t-on les zones humides ?', 'Elles filtrent l’eau, atténuent les crues, nourrissent les poissons et accueillent les oiseaux migrateurs.'),
    V('Pourquoi interdire l’extraction de sable sur les plages ?', 'Le sable amortit les vagues. Quand on l’enlève, la mer attaque la côte et les habitations.'),
    V('Que peut faire une classe en une année ?', 'Trier ses déchets, faire du compost, planter et suivre des arbres, mesurer la consommation d’eau et d’électricité, informer les familles.'),
  ],
  quiz: [
    Q('Le Niokolo-Koba est :', T`une ville ¶ un parc national ¶ un fleuve ¶ une espèce`, 1, 'Il se trouve au sud-est du Sénégal.'),
    Q('Une cause humaine de la désertification est :', T`la marée ¶ le surpâturage ¶ la rotation de la Terre ¶ la photosynthèse`, 1, 'Il met le sol à nu.'),
    Q('Le repos biologique est :', T`un sommeil des poissons ¶ une période sans pêche ¶ une réserve d’eau ¶ une maladie`, 1, 'Il laisse le temps à la reproduction.'),
    Q('Les microplastiques proviennent :', T`du sable ¶ de la fragmentation des plastiques ¶ des algues ¶ du compost`, 1, 'Ils sont avalés par les animaux et entrent dans la chaîne alimentaire.'),
    Q('Dans une réserve de biosphère, les activités humaines sont surtout permises dans :', T`l’aire centrale ¶ l’aire de transition ¶ aucune zone ¶ toutes les zones sans règle`, 1, 'L’aire centrale est strictement protégée.'),
  ],
  controles: [['gazelles 2025', () => [243 * 1.6, 389, 0.5]], ['pirogues', () => [3600 / 120, 30]], ['pirogues 2020', () => [2400 / 400, 6]]],
});
