// SVT 3e, L12 : La tectonique des plaques. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(12, 'La tectonique des plaques', 'La Terre en mouvement', {
  objectifs: [
    'Comparer la répartition des séismes et des volcans et en déduire les zones actives et les zones stables.',
    'Définir une plaque lithosphérique et nommer les principales plaques.',
    'Décrire ce qui se passe quand deux plaques s’écartent ou se rapprochent.',
    'Expliquer l’origine du mouvement des plaques.',
    'Donner les preuves de la dérive des continents selon Wegener.',
    'Reconnaître un pli et une faille, et dire quelle force les a formés.',
  ],
  prerequis: ['Volcans et séismes (4e, L11 et L13).', 'Croûte, manteau, lithosphère, asthénosphère (4e, L13).'],
  cours: [
    section('1. Des zones actives et des zones stables', `Pose sur une carte du monde le calque des **séismes**, puis celui des **volcans actifs**. Deux faits sautent aux yeux :
- les points ne sont pas dispersés au hasard : ils dessinent de **longues bandes étroites** ;
- les deux calques **se superposent** presque partout.

**Zone active** : bande étroite où les séismes et les volcans sont nombreux. Exemples : le tour du Pacifique, appelé « ceinture de feu », le milieu de l’Atlantique, l’Est de l’Afrique, la chaîne de l’Himalaya.

**Zone stable** : vaste région où ils sont rares. Exemple : l’Afrique de l’Ouest. Le Sénégal est au bord d’un océan, mais loin d’une zone active.

Quelques volcans sont isolés, loin de ces bandes, comme ceux de Hawaï ou du Cap-Vert : on parle de **points chauds**.`),
    section('2. Les plaques lithosphériques', `Les zones actives découpent la surface de la Terre comme la coquille fêlée d’un œuf dur. Chaque morceau est une **plaque lithosphérique**.

**Une plaque** est une vaste portion de **lithosphère**, rigide et stable, limitée par des zones actives. La lithosphère comprend la croûte et le haut du manteau, sur une centaine de kilomètres. Elle repose sur l’**asthénosphère** : une roche solide, mais si chaude qu’elle se déforme lentement.

On compte une douzaine de grandes plaques :

| Très grandes | Moyennes et petites |
|---|---|
| pacifique, nord-américaine, sud-américaine | de Nazca, des Cocos |
| africaine, eurasiatique | arabique, des Philippines |
| indo-australienne, antarctique | des Caraïbes |

**Attention** : une limite de plaque n’est pas un bord de continent. La plaque africaine porte l’Afrique **et** la moitié est de l’Atlantique Sud. La plaque pacifique ne porte presque que de l’océan.`),
    section('3. Quand les plaques s’écartent', `L’écartement s’appelle aussi **divergence**. Il se passe toujours dans le même ordre :

1. **Le rift.** Le continent est étiré. Il s’amincit et un fossé s’effondre entre des failles. C’est l’état actuel de l’Est de l’Afrique.
2. **La mer étroite.** Le fossé descend sous le niveau de la mer et se remplit d’eau, comme la mer Rouge.
3. **L’océan.** Du magma monte sans arrêt au milieu et durcit en **basalte** : c’est la **croûte océanique**. Le relief sous-marin qui se forme est une **dorsale**, longue montagne avec souvent un rift au sommet.

**L’accrétion** est cet ajout de croûte neuve à la dorsale. Le plancher de l’océan s’éloigne de chaque côté, comme deux tapis roulants : c’est l’**expansion océanique**. Le basalte est donc très jeune à l’axe et de plus en plus vieux vers les côtes.

On observe dans ces zones : des séismes peu profonds et un volcanisme calme de laves fluides.`),
    section('4. Quand les plaques se rapprochent', `Le rapprochement s’appelle aussi **convergence**. Tout dépend de ce qui se rencontre.

**La subduction** : la lithosphère océanique, froide et lourde, **plonge** sous une autre plaque.
- En surface, une **fosse** très profonde, jusqu’à 11 km.
- Le long de la plaque qui descend, des séismes de plus en plus profonds, jusqu’à 700 km.
- Vers 100 km de profondeur, l’eau libérée par la plaque fait fondre un peu de manteau. Le magma monte et forme des volcans souvent explosifs, alignés parallèlement à la fosse.
- L’océan **rétrécit**. Exemples : les Andes, le Japon.

**La collision** : quand l’océan a disparu, deux continents se heurtent. Trop légers pour plonger, ils se plissent, se cassent et s’empilent. Une **chaîne de montagnes** se dresse et une racine s’enfonce. Exemple : l’Himalaya, né de la rencontre de l’Inde et de l’Asie, commencée il y a environ 50 millions d’années.

**L’obduction**, plus rare : un morceau de plancher océanique est poussé **sur** le bord d’un continent. Exemple : les montagnes d’Oman.

Il existe aussi des plaques qui **coulissent** côte à côte, sans se détruire ni s’agrandir, comme en Californie.`),
    section('5. Le moteur des plaques', `Qu’est-ce qui peut déplacer un continent ? Plusieurs hypothèses ont été proposées : la rotation de la Terre, les marées, la chaleur interne. Les mesures ont retenu la **chaleur interne**.

**La Terre est chaude dedans.** Dans une mine, la température augmente d’environ 3 °C tous les 100 m : c’est le **gradient géothermique**. Cette chaleur vient surtout d’éléments **radioactifs** contenus dans les roches du manteau et de la croûte, et d’un reste de chaleur de la formation de la Terre.

**La convection.** Dans une casserole, l’eau chauffée au fond monte, s’étale, refroidit, puis redescend sur les côtés. Le manteau fait pareil, sans être liquide et beaucoup plus lentement : quelques centimètres par an.
- Là où la matière chaude **monte** et s’étale : écartement.
- Là où la matière froide **redescend** : rapprochement.

**La plaque participe à son propre mouvement** : une fois qu’elle plonge, son poids tire le reste derrière elle.

Les satellites mesurent aujourd’hui la vitesse des plaques : de 1 à 10 cm par an, à peu près la vitesse à laquelle poussent les ongles et les cheveux.`),
    section('6. Wegener et la dérive des continents', `En **1912**, le savant allemand **Alfred Wegener** propose une idée étonnante : les continents étaient réunis en un seul, la **Pangée**, il y a environ 200 millions d’années. Puis ils se sont séparés. Ses arguments :

| Argument | Ce qu’on observe |
|---|---|
| **Forme des côtes** | l’Amérique du Sud s’emboîte dans le golfe de Guinée |
| **Fossiles** | le **Mésosaurus**, petit reptile d’eau peu salée, se trouve seulement au Brésil et dans le sud de l’Afrique |
| **Plantes** | le **Glossoptéris** se trouve en Amérique du Sud, en Afrique, en Inde, en Australie et en Antarctique |
| **Roches** | des roches anciennes de même âge et de même nature se correspondent de chaque côté de l’Atlantique |
| **Climats** | des traces de très vieux glaciers dans des pays aujourd’hui chauds |

**Pourquoi ne l’a-t-on pas cru ?** Il ne savait pas expliquer **quelle force** déplaçait les continents. Il est mort en 1930. Dans les années 1960, l’étude du fond des océans a montré les dorsales et les fosses : son idée est devenue la **tectonique des plaques**.

La différence : ce ne sont pas les continents seuls qui bougent, mais des plaques entières, avec leurs océans.`),
    section('7. Plis et failles', `Dans une montagne, les couches de roches ne sont plus à plat. Elles ont été **déformées** par les mouvements des plaques.

**Un pli** : la roche a ployé sans casser. Une bosse est un **anticlinal**, un creux est un **synclinal**. Un pli montre que les roches ont été **comprimées**, lentement, souvent en profondeur où elles sont chaudes et souples.

**Une faille** : la roche a cassé, et les deux blocs ont glissé l’un par rapport à l’autre.

| Structure | Force | Longueur du terrain | Où ? |
|---|---|---|---|
| Pli | compression | diminue | chaînes de montagnes |
| **Faille inverse** : un bloc monte sur l’autre | compression | diminue | chaînes de montagnes |
| **Faille normale** : un bloc descend | étirement | augmente | rifts, dorsales |

Deux failles normales qui se font face laissent descendre un bloc : c’est un **fossé d’effondrement**.`),
    section('8. Méthode et erreurs fréquentes', `**Calculer une vitesse moyenne** : vitesse = distance ÷ durée. Convertis d’abord en centimètres et en années. Raccourci utile : **1 cm par an = 10 km par million d’années**.

**Lire une coupe** : 1) dans quel sens vont les flèches ? 2) Quelles croûtes se rencontrent ? 3) Que voit-on en surface : fossé, dorsale, fosse, volcans, montagnes ? 4) Nomme le phénomène.

**À ne pas confondre**
- **Continent** et **plaque** : la plupart des plaques portent un continent et un morceau d’océan.
- **Lithosphère** et **croûte** : la croûte n’est que le dessus de la lithosphère.
- **Fosse** et **rift** : la fosse est un creux de subduction, le rift un fossé d’écartement.
- **Asthénosphère** et **liquide** : elle est solide, mais déformable.
- **Subduction** et **collision** : dans la première, un océan disparaît ; dans la seconde, deux continents se heurtent.`),
  ],
  essentiel: [
    retenir('propriete', 'Zones actives', 'Séismes et volcans se concentrent dans des bandes étroites : ce sont les limites des plaques.'),
    retenir('definition', 'Plaque lithosphérique', 'Vaste portion rigide de lithosphère, limitée par des zones actives, qui se déplace sur l’asthénosphère.'),
    retenir('propriete', 'Écartement', 'Rift, puis mer étroite, puis océan avec une dorsale qui fabrique de la croûte neuve : l’accrétion.'),
    retenir('propriete', 'Rapprochement', 'Subduction : une plaque océanique plonge. Collision : deux continents se heurtent et une chaîne de montagnes se forme.'),
    retenir('propriete', 'Moteur', 'La chaleur interne entretient des mouvements de convection dans le manteau, liés au déplacement des plaques.'),
  ],
  visualisations: [
    labo('rencontre', 'Quelle rencontre, quel relief ?', 'Choisis la croûte de chaque côté et le mouvement, puis nomme le phénomène avant de lire la réponse.'),
    labo('plancher', 'Lis l’âge du fond de l’océan', 'Règle la vitesse d’écartement, puis éloigne le point de la dorsale : son âge augmente des deux côtés.'),
    ordre('De la terre ferme à l’océan', 'Remets dans l’ordre la naissance d’un océan.', ['Un continent d’un seul bloc', 'Le continent s’étire et s’amincit', 'Un fossé s’effondre entre des failles : le rift', 'L’eau de mer envahit le fossé', 'Une dorsale fabrique de la croûte océanique', 'Un large océan sépare deux continents']),
    tri('Écartement ou rapprochement ?', 'Range chaque observation dans la bonne zone.', [['ecart', 'Écartement'], ['rappro', 'Rapprochement']], [
      ['Une dorsale', 'ecart', 'Le magma y monte entre deux plaques qui s’éloignent.'],
      ['Une fosse de 8 km de profondeur', 'rappro', 'La plaque océanique commence à plonger.'],
      ['Un rift avec des failles normales', 'ecart', 'La croûte est étirée.'],
      ['Des séismes à 500 km de profondeur', 'rappro', 'Ils se produisent dans la plaque qui plonge.'],
      ['Des couches plissées et une haute montagne', 'rappro', 'Les roches sont comprimées.'],
      ['De la croûte océanique toute neuve', 'ecart', 'C’est l’accrétion.'],
      ['Un océan qui rétrécit', 'rappro', 'Son plancher disparaît par subduction.'],
    ]),
  ],
  exemples: [
    exemple('Calculer une vitesse', 'L’Amérique du Sud et l’Afrique sont aujourd’hui séparées de 4 800 km à la hauteur choisie. Elles se sont séparées il y a 120 millions d’années. Calcule leur vitesse moyenne d’écartement.', ['Distance par million d’années : 4 800 ÷ 120 = 40, donc 40 km par million d’années.', '1 cm par an correspond à 10 km par million d’années.', '40 ÷ 10 = 4.'], 'La vitesse moyenne est de **4 cm par an**. C’est une moyenne : la vitesse a pu changer au cours du temps.'),
    exemple('Lire une coupe', 'Une coupe montre, de gauche à droite : un océan, une fosse, puis une côte bordée de volcans. Les foyers des séismes sont à 30 km sous la côte et à 300 km plus loin vers l’intérieur. Quel est le phénomène ?', ['La fosse et les volcans parallèles à la côte sont des indices de rapprochement.', 'Les foyers sont de plus en plus profonds : ils dessinent une plaque inclinée qui s’enfonce.', 'La croûte océanique est du côté gauche : c’est elle qui plonge sous le continent.'], 'C’est une **subduction**. L’océan rétrécit.'),
    exemple('Juger une preuve', 'Un élève dit : « On trouve des lions en Afrique et des vaches en Amérique, donc les continents étaient réunis. » Son raisonnement est-il bon ?', ['Une bonne preuve doit porter sur des êtres vivants qui existaient **avant** la séparation et qui ne pouvaient pas traverser l’océan.', 'Le lion et la vache sont récents, et ce ne sont pas les mêmes animaux des deux côtés.', 'Le Mésosaurus, lui, vivait il y a environ 280 millions d’années des deux côtés, dans une eau peu salée.'], 'Non. Il faut **la même espèce fossile**, ancienne, sur deux continents, et incapable de traverser la mer.'),
  ],
  exercices: [
    choix(1, 'Les séismes et les volcans se trouvent surtout :', ['au centre des plaques', 'aux limites des plaques', 'au bord de tous les océans'], 1, 'Ils sont concentrés dans les zones actives, qui sont les **limites des plaques**.'),
    choix(1, 'La croûte océanique est formée de :', ['granite', 'basalte', 'calcaire'], 1, 'Le magma de la dorsale durcit en **basalte**.'),
    choix(1, 'L’Himalaya résulte :', ['d’un écartement', 'd’une subduction qui continue sous un océan', 'd’une collision entre deux continents'], 2, 'L’Inde s’est heurtée à l’Asie : c’est une **collision**.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) Les plaques sont visqueuses. b) Les dorsales sont des limites de plaques. c) Les limites des plaques sont les bords des continents. d) Dans une zone de divergence, les plaques se rapprochent.', 'a) Faux : elles sont **rigides** ; c’est l’asthénosphère qui se déforme.', 'b) Vrai : deux plaques s’y écartent.', 'c) Faux : la plupart des plaques portent un continent et une partie d’océan.', 'd) Faux : elles **s’écartent** ; elles se rapprochent dans une zone de convergence.'),
    libre(1, 'Définis en une phrase : lithosphère, rift, subduction, accrétion.', '**Lithosphère** : enveloppe rigide formée de la croûte et du haut du manteau.', '**Rift** : fossé d’effondrement dans une zone d’écartement.', '**Subduction** : enfoncement d’une plaque océanique sous une autre plaque.', '**Accrétion** : ajout de croûte neuve au niveau d’une dorsale.'),
    choix(2, 'La surface de la Terre ne grandit pas, alors que les dorsales fabriquent sans arrêt de la croûte. Pourquoi ?', ['la croûte neuve se dissout dans l’eau', 'une surface équivalente disparaît par subduction', 'les continents rétrécissent'], 1, 'Ce qui est fabriqué aux dorsales est **détruit dans les zones de subduction**.'),
    nombre(2, 'Une dorsale écarte la plaque de droite de 3 cm par an. À quelle distance de l’axe se trouve un basalte de 20 millions d’années ?', 600, 'km', '3 cm par an = 30 km par million d’années.', '30 × 20 = **600** km.'),
    nombre(2, 'L’Inde a parcouru environ 5 500 km vers le nord en 50 millions d’années avant de toucher l’Asie. Quelle est sa vitesse moyenne, en centimètres par an ?', 11, 'cm/an', '5 500 ÷ 50 = 110 km par million d’années.', '110 ÷ 10 = **11** cm par an : c’est très rapide pour une plaque.'),
    libre(2, 'Dans une carrière, les couches forment une bosse puis un creux. Un peu plus loin, un bloc est monté sur l’autre le long d’une cassure. Nomme ces trois structures. Quelle force les a produites ?', 'La bosse est un **anticlinal**, le creux un **synclinal** : ce sont des plis.', 'La cassure est une **faille inverse**.', 'Toutes trois montrent une **compression** : le terrain s’est raccourci. On est sans doute dans une ancienne chaîne de montagnes.'),
    libre(3, 'Deux coupes montrent le même océan. En A, les flèches s’éloignent d’une dorsale centrale. En B, une plaque océanique plonge sous un continent. Que devient la taille de l’océan dans chaque cas ? Et si les deux se passent en même temps ?', 'En A, l’océan **s’agrandit** : la dorsale ajoute de la croûte.', 'En B, il **rétrécit** : son plancher disparaît dans le manteau.', 'Si les deux se passent ensemble, il faut comparer les vitesses. L’océan rétrécit si la subduction en avale plus que la dorsale n’en fabrique : c’est le cas du Pacifique.'),
    libre(3, 'Un village d’Afrique de l’Est voit apparaître une longue fente dans le sol après un séisme. Un journal titre : « L’Afrique se coupera en deux dès l’an prochain. » Que réponds-tu ?', 'La région est un **rift** : le continent s’y étire vraiment.', 'Mais l’écartement est de quelques **millimètres par an**. À 5 mm par an, il faut un million d’années pour 5 km.', 'Un océan pourra naître dans plusieurs millions d’années, si le mouvement continue. Le journal confond le temps humain et le temps de la Terre.'),
    libre(3, 'Les îles du Cap-Vert ont un volcan actif, le Pico do Fogo, mais elles sont au milieu de la plaque africaine. Est-ce contraire à la tectonique des plaques ?', 'Non : la plupart des volcans sont aux limites des plaques, mais pas tous.', 'Sous le Cap-Vert, de la matière très chaude monte du manteau : c’est un **point chaud**.', 'Il est fixé sous la plaque et perce celle-ci à l’intérieur, loin des limites.'),
  ],
  questions: [
    qr('Pourquoi ne sent-on pas les plaques bouger ?', 'Le mouvement est très lent et régulier : quelques centimètres par an. On ne sent que les ruptures brusques, les séismes.'),
    qr('Les continents peuvent-ils se réunir de nouveau ?', 'Oui. L’histoire de la Terre compte plusieurs réunions et séparations. Une nouvelle réunion est possible dans 200 ou 300 millions d’années.'),
    qr('Le Sénégal risque-t-il un grand séisme ?', 'Le risque est faible, car le pays est loin d’une limite de plaques. De petits séismes restent possibles partout.'),
    qr('Le manteau est-il liquide ?', 'Non. Il est solide, mais si chaud qu’il se déforme très lentement, un peu comme une pâte à modeler très dure.'),
  ],
  activite: {
    type: 'tp',
    titre: 'La Terre en mouvement',
    objectif: 'Trouver les limites des plaques, remonter le temps jusqu’à la Pangée et modéliser les mouvements.',
    consignes: ['Poste 1 : pose les trois calques sur le globe, puis remonte le temps jusqu’à 200 millions d’années.', 'Poste 2 : fais vivre l’écartement, la subduction et la collision.', 'Poste 3 : chauffe la cuve au centre, puis aux bords.', 'Poste 4 : pousse et tire la pâte à modeler, puis le sable.'],
    questions: [qr('Où étaient les fossiles de Mésosaurus il y a 200 millions d’années ?', 'Côte à côte : le Brésil et le sud de l’Afrique se touchaient.'), qr('Pourquoi la pâte plisse-t-elle alors que le sable tassé casse ?', 'La pâte est souple, comme une roche chaude en profondeur. Le sable tassé est cassant, comme une roche froide près de la surface.')],
  },
  fiche: {
    titre: 'TP : modéliser la mobilité des plaques',
    objectifs: ['Trouver les zones actives en superposant deux calques.', 'Modéliser les courants de convection.', 'Modéliser un pli et une faille.'],
    prerequis: ['Lire une carte et sa légende.', 'Structure interne de la Terre.'],
    problematique: 'Pourquoi les séismes et les volcans sont-ils alignés, et qu’est-ce qui met les plaques en mouvement ?',
    hypotheses: ['Les plaques bougent à cause des vagues et des courants marins.', 'La chaleur interne de la Terre met en mouvement le manteau et les plaques.', 'La rotation de la Terre fait glisser les plaques.'],
    materiel: { virtuel: ['Atelier 3D « La Terre en mouvement » : globe à calques, tranche de Terre, cuve chauffée, boîte à couches.'], reel: ['Deux cartes du monde (séismes, volcans) et du papier calque', 'Casserole transparente, eau, bouillon ou sciure mouillée, bougie, deux morceaux de liège', 'Pâte à modeler de trois couleurs, farine et cacao, boîte transparente, deux planchettes'] },
    securite: ['Le chauffage est tenu par le professeur ; cheveux attachés, manches relevées.', 'Attendre que l’eau refroidisse avant de vider le récipient.', 'Ne pas goûter la farine ni le cacao utilisés pour l’expérience.'],
    protocole: ['Décalquer les zones de séismes en rouge et les volcans en noir, puis superposer les calques.', 'Tracer les bandes communes et écrire le nom des plaques entre ces bandes.', 'Verser l’eau et un peu de sciure mouillée ; poser les deux lièges côte à côte au centre.', 'Chauffer sous le centre et observer le trajet de la sciure et des lièges.', 'Empiler trois couches de pâte à modeler et pousser doucement avec une planchette.', 'Tasser des couches de farine et de cacao dans la boîte ; pousser, puis recommencer en tirant.', 'Dessiner chaque résultat vu de côté, avec des flèches pour les forces.'],
    tableau: tableau('Du modèle à la Terre', ['Dans le modèle', 'Ce que j’observe', 'Dans la nature'], ['Eau qui monte au centre', 'Morceaux de liège', 'Pâte poussée', 'Farine poussée', 'Farine étirée'], ['L’eau chaude monte puis s’étale : matière chaude du manteau qui monte.', 'Ils s’écartent : deux plaques qui divergent.', 'Elle se plisse : plis d’une chaîne de montagnes.', 'Un bloc monte sur l’autre : faille inverse.', 'Un bloc descend : faille normale, rift.']),
    observations: ['Note dans quel sens tourne la sciure de chaque côté de la flamme.', 'Mesure la longueur des couches avant et après la poussée.'],
    questions: [qr('En quoi la casserole est-elle un bon modèle ? En quoi est-elle fausse ?', 'Elle montre que la chaleur met la matière en mouvement et entraîne ce qui flotte. Mais le manteau est solide et bouge de quelques centimètres par an.'), qr('Les deux calques se superposent-ils parfaitement ?', 'Non. Quelques volcans sont isolés, ce sont des points chauds. Et certaines zones de séismes, comme l’Himalaya, n’ont presque pas de volcans.')],
    conclusion: 'Séismes et volcans marquent les limites d’une douzaine de plaques rigides. La chaleur interne de la Terre entretient des mouvements lents dans le manteau, et les plaques se déplacent : elles s’écartent aux dorsales, plongent dans les fosses ou se heurtent en formant des montagnes. Les plis et les failles gardent la trace de ces mouvements.',
    criteres: ['Les calques sont soigneux et la légende est complète.', 'Les dessins portent des flèches et des légendes.', 'Chaque modèle est comparé à la réalité, avec une limite.'],
  },
  quiz: [
    quiz('Une plaque lithosphérique est formée :', ['de croûte seulement', 'de croûte et du haut du manteau', 'd’asthénosphère'], 1, 'C’est un morceau de lithosphère, épais d’une centaine de kilomètres.'),
    quiz('Au niveau d’une dorsale, les plaques :', ['s’écartent', 'se rapprochent', 'ne bougent pas'], 0, 'Du magma monte et fabrique de la croûte neuve.'),
    quiz('Dans une subduction, on observe :', ['un rift et une dorsale', 'une fosse et des volcans', 'un océan qui s’agrandit'], 1, 'La plaque océanique plonge dans une fosse, et le magma forme des volcans.'),
    quiz('Wegener a proposé :', ['la dérive des continents', 'la radioactivité', 'l’échelle des séismes'], 0, 'Il a réuni les continents en une Pangée, en 1912.'),
    quiz('Une faille normale apparaît quand les roches sont :', ['comprimées', 'étirées', 'fondues'], 1, 'Un bloc descend : le terrain s’allonge.'),
  ],
});
