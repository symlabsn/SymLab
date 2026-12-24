// SVT 3e, L14 : Le cycle des roches. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(14, 'Le cycle des roches', 'Le voyage d’une roche', {
  objectifs: [
    'Rappeler le mode de formation des trois familles de roches.',
    'Nommer les transformations qui font passer d’une famille à l’autre.',
    'Faire le schéma du cycle des roches.',
    'Montrer que le cycle a plusieurs chemins.',
    'Relier le cycle des roches à ses deux sources d’énergie.',
  ],
  prerequis: ['Roches sédimentaires (5e).', 'Magma, granite et basalte (4e).', 'Tectonique des plaques et métamorphisme (L12, L13).'],
  cours: [
    section('1. Trois familles de roches', `Toutes les roches se rangent en trois familles. On les classe selon **la façon dont elles se forment**.

| Famille | Comment ? | Exemples | Indices |
|---|---|---|---|
| **Magmatiques** | un magma refroidit et durcit | granite, basalte | cristaux dans tous les sens, pas de fossiles |
| **Sédimentaires** | des grains ou des restes d’êtres vivants se déposent, puis se collent | grès, argile, calcaire | couches, grains, parfois des fossiles |
| **Métamorphiques** | une roche est écrasée et chauffée **sans fondre** | gneiss, micaschiste, marbre | cristaux souvent alignés, feuillets |

Les roches magmatiques sont aussi appelées **roches ignées**, du latin *ignis*, « feu ».

Ces trois familles ne sont pas séparées pour toujours : une roche peut **changer de famille**.`),
    section('2. Du magma à la roche magmatique', `Le **magma** est une roche fondue, pâteuse et très chaude, entre 700 et 1 200 °C.

- **En profondeur**, il refroidit **lentement**, pendant des centaines de milliers d’années. Les cristaux ont le temps de grandir : on obtient par exemple un **granite**.
- **En surface**, il refroidit **vite**, en quelques jours ou quelques mois. Les cristaux restent minuscules : on obtient par exemple un **basalte**.

La transformation s’appelle le **refroidissement** ou la solidification.

Au Sénégal, le basalte des **Mamelles** à Dakar vient d’un ancien volcan. Le granite affleure dans la région de **Kédougou**.`),
    section('3. De la roche aux sédiments', `Dès qu’une roche arrive à la surface, elle s’abîme.

1. **Altération et érosion.** L’eau, le vent, les racines et les changements de température fendent et usent la roche. Elle devient sable, boue et galets.
2. **Transport.** Les rivières et le vent emportent les grains. Les plus fins vont le plus loin.
3. **Dépôt.** Quand l’eau ralentit, dans un lac, un delta ou la mer, les grains tombent. Ce sont des **sédiments**.

**Toutes** les roches peuvent être érodées : magmatiques, métamorphiques, et même sédimentaires.

Le sable d’une plage raconte donc un voyage : ses grains de quartz viennent souvent d’un granite situé très loin à l’intérieur des terres.`),
    section('4. Des sédiments à la roche sédimentaire', `Au fond de l’eau, les couches s’empilent pendant des millions d’années.

1. **Tassement** : le poids des nouvelles couches serre les grains et chasse l’eau.
2. **Cimentation** : l’eau qui reste laisse entre les grains un dépôt de calcaire, de silice ou de fer, qui les colle.

| Sédiment | Roche sédimentaire |
|---|---|
| sable | grès |
| boue argileuse | argile compacte |
| coquilles et boue calcaire | calcaire |

L’ensemble de ces changements s’appelle la **diagenèse**. Il se fait à température modérée.`),
    section('5. Vers la roche métamorphique, puis le magma', `Quand deux plaques se rapprochent, des roches sont **enfouies** à des kilomètres de profondeur.

- **Pression et chaleur, sans fusion** : la roche devient **métamorphique**. Un granite donne un gneiss, un grès donne un quartzite, une argile donne un micaschiste.
- **Chaleur plus forte** : au-delà de 700 °C environ, certaines roches commencent à fondre. C’est la **fusion**. On obtient un nouveau **magma**, et tout recommence.

**Le soulèvement.** Les mouvements des plaques font aussi monter des roches profondes. L’érosion enlève ce qui les recouvre. Elles arrivent à l’air libre et s’usent à leur tour.`),
    section('6. Le schéma du cycle', `Voici les flèches principales du cycle :

| Départ | Transformation | Arrivée |
|---|---|---|
| magma | **refroidissement** | roche magmatique |
| toute roche en surface | **érosion, transport, dépôt** | sédiments |
| sédiments | **tassement, cimentation** | roche sédimentaire |
| roche sédimentaire ou magmatique | **pression et chaleur** | roche métamorphique |
| toute roche enfouie et très chauffée | **fusion** | magma |

**Le cycle des roches** est l’ensemble des transformations qui font passer la matière d’une famille de roches à une autre.

**Attention** : ce n’est pas un manège qui tourne toujours dans le même sens. Il a des **raccourcis** :
- une roche magmatique peut devenir métamorphique sans passer par les sédiments ;
- une roche sédimentaire peut être érodée et redonner des sédiments ;
- une roche métamorphique peut être érodée avant d’avoir fondu.`),
    section('7. L’énergie, le temps et nous', `**Deux moteurs** font tourner le cycle :
- **la chaleur interne de la Terre** : elle fait fondre les roches et bouger les plaques ;
- **le Soleil** : il fait évaporer l’eau, qui retombe en pluie et use les roches.

**Le temps.** Une étape dure souvent des millions d’années. Une exception : une éruption fabrique du basalte en quelques jours.

**Aucune matière ne se perd** : les atomes d’une montagne usée se retrouvent dans le sable, puis dans un grès.

**Nous dépendons de ce cycle.** Il fabrique le sable et le gravier des bétons, les phosphates, l’argile des briques et l’or des filons. Mais il est très lent. Le sable pris sur les plages ne revient pas à l’échelle d’une vie, et la côte recule : au Sénégal, prélever du sable marin sans autorisation est interdit.`),
    section('8. Méthode et erreurs fréquentes', `**Faire le schéma du cycle**
1. Écris les cinq boîtes : magma, roche magmatique, sédiments, roche sédimentaire, roche métamorphique.
2. Trace le tour : magma → magmatique → sédiments → sédimentaire → métamorphique → magma.
3. Écris une transformation sur chaque flèche.
4. Ajoute les raccourcis.

**Choisir la bonne transformation**
- La roche devient **liquide** ? C’est une fusion.
- Elle change **en restant solide** ? C’est la pression et la chaleur.
- Elle part **en morceaux** ? C’est l’érosion.
- Des **grains se collent** ? C’est la cimentation.

**À ne pas confondre**
- **Sédiments** et **roche sédimentaire** : les premiers sont des grains libres, la seconde est solide.
- **Fusion** et **pression et chaleur** : dans le métamorphisme, la roche ne fond pas.
- **Érosion** et **disparition** : la matière est déplacée, elle n’est pas détruite.`),
  ],
  essentiel: [
    retenir('definition', 'Cycle des roches', 'Ensemble des transformations qui font passer la matière d’une famille de roches à une autre.'),
    retenir('propriete', 'Roches magmatiques', 'Magma + refroidissement : lent en profondeur (gros cristaux), rapide en surface (petits cristaux).'),
    retenir('propriete', 'Roches sédimentaires', 'Érosion, transport, dépôt, puis tassement et cimentation.'),
    retenir('propriete', 'Roches métamorphiques', 'Pression et chaleur, sans fusion. Si la roche fond, elle redonne un magma.'),
    retenir('propriete', 'Plusieurs chemins', 'Aucune étape n’est obligatoire. Les moteurs sont la chaleur interne et le Soleil.'),
  ],
  visualisations: [
    labo('fleches', 'Quelle transformation ?', 'Choisis une roche et ce qui lui arrive. Le schéma montre la flèche suivie.'),
    labo('durees', 'Combien de temps pour un tour ?', 'Règle la durée de chaque étape. Compare le tour complet et le raccourci.'),
    ordre('L’histoire d’un grain de sable', 'Remets les étapes dans l’ordre.', ['Un magma refroidit lentement : le quartz cristallise', 'Le granite est soulevé avec la montagne', 'La pluie et les racines fendent le granite', 'La rivière emporte le grain de quartz', 'Le grain se dépose dans un delta', 'Les couches se tassent et un ciment colle les grains : grès']),
    tri('Quelle famille ?', 'Classe chaque description dans sa famille.', [['mag', 'Magmatique'], ['sed', 'Sédimentaire'], ['met', 'Métamorphique']], [
      ['Gros cristaux dans tous les sens', 'mag', 'Un magma a refroidi lentement : c’est un granite.'],
      ['Couches avec des coquilles', 'sed', 'Des coquilles se sont déposées : c’est un calcaire.'],
      ['Feuillets brillants de mica', 'met', 'La pression a couché les micas : c’est un micaschiste.'],
      ['Roche sombre rejetée par un volcan', 'mag', 'La lave a refroidi vite : c’est un basalte.'],
      ['Grains de sable collés par un ciment', 'sed', 'C’est un grès.'],
      ['Lits clairs et sombres, mêmes minéraux que le granite', 'met', 'C’est un gneiss.'],
      ['Ancien calcaire à grands cristaux', 'met', 'Le calcaire a été chauffé : c’est un marbre.'],
    ]),
  ],
  exemples: [
    exemple('Raconter une roche', 'Au sommet d’une colline, on trouve un grès. Ses grains de quartz sont accompagnés de quelques paillettes de mica. Raconte son histoire.', ['Le quartz et le mica viennent d’un granite ou d’un gneiss : une première roche existait.', 'Les grains sont séparés, puis collés : il y a eu érosion, transport, dépôt, puis cimentation.', 'Le grès est aujourd’hui en hauteur : il a été soulevé.'], 'Une roche à quartz et mica a été **érodée** ; ses grains se sont **déposés** et **cimentés** en grès ; puis la région s’est **soulevée**.'),
    exemple('Calculer la durée d’un tour', 'Un magma refroidit en 1 million d’années. La roche est soulevée en 30, érodée en 10. Les sédiments sont changés en roche en 20, puis cette roche est métamorphisée en 20 et fond en 10. Combien dure le tour ?', ['Du magma aux sédiments : 1 + 30 + 10 = 41.', 'Des sédiments au magma : 20 + 20 + 10 = 50.', 'En tout : 41 + 50 = 91.'], 'Le tour dure **91 millions d’années** avec ces valeurs. C’est plus que le temps écoulé depuis la fin des dinosaures.'),
    exemple('Compléter une flèche', 'Dans un schéma, une flèche va de « roche métamorphique » à « sédiments ». Quelle transformation faut-il écrire ? Est-ce possible sans fusion ?', ['Les sédiments sont des grains : la roche a été mise en morceaux.', 'L’érosion n’agit qu’en surface : la roche doit d’abord être soulevée.'], 'On écrit **érosion, transport, dépôt**. C’est possible : la roche n’a pas besoin de fondre.'),
  ],
  exercices: [
    choix(1, 'Un magma qui refroidit donne :', ['des sédiments', 'une roche métamorphique', 'une roche magmatique'], 2, 'C’est le **refroidissement** du magma.'),
    choix(1, 'Les grains de sable collés par un ciment forment :', ['un grès', 'un gneiss', 'un granite'], 0, 'Le **grès** est une roche sédimentaire.'),
    choix(1, 'Quelle transformation se passe à la surface de la Terre ?', ['la fusion', 'l’érosion', 'le métamorphisme'], 1, 'La pluie, le vent et les racines agissent en surface. Les deux autres demandent de la **profondeur**.'),
    libre(1, 'Complète : Les roches … résultent du refroidissement d’un … . Les roches … viennent de sédiments tassés et collés. Les roches … viennent d’une roche transformée par la … et la … .', 'magmatiques ; magma.', 'sédimentaires.', 'métamorphiques ; pression ; chaleur.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) Un granite peut devenir un gneiss. b) Une roche sédimentaire ne peut pas être érodée. c) Le basalte refroidit vite. d) Le cycle suit toujours le même chemin.', 'a) Vrai, sous l’effet de la pression et de la chaleur.', 'b) Faux : toute roche en surface peut être **érodée**.', 'c) Vrai.', 'd) Faux : il y a **plusieurs chemins**.'),
    choix(2, 'Entre une roche magmatique et une roche métamorphique, on écrit sur la flèche :', ['refroidissement', 'tassement, cimentation', 'pression et chaleur'], 2, 'La roche est transformée à l’état solide.'),
    nombre(2, 'Une rivière use un plateau de 0,02 mm par an en moyenne. Combien de mètres enlève-t-elle en 10 millions d’années ?', 200, 'm', '0,02 × 10 000 000 = 200 000, donc 200 000 mm.', '200 000 mm = **200** m.'),
    nombre(2, 'Des sédiments se déposent au rythme de 0,1 mm par an. Combien d’années faut-il pour une couche de 50 m ?', 500000, 'ans', '50 m = 50 000 mm.', '50 000 ÷ 0,1 = **500 000** ans.'),
    libre(2, 'Fais le schéma du cycle avec cinq boîtes. Utilise chaque expression : refroidissement ; érosion, transport, dépôt ; tassement, cimentation ; pression et chaleur ; fusion.', 'Magma → **refroidissement** → roche magmatique.', 'Roche magmatique → **érosion, transport, dépôt** → sédiments → **tassement, cimentation** → roche sédimentaire.', 'Roche sédimentaire → **pression et chaleur** → roche métamorphique → **fusion** → magma.', 'Un schéma complet ajoute au moins un raccourci, par exemple roche magmatique → pression et chaleur → roche métamorphique.'),
    libre(3, 'La Lune n’a ni eau liquide, ni air, ni plaques en mouvement. Quelles étapes du cycle des roches y manquent ? Quelle famille de roches y domine ?', 'Sans eau ni vent, il n’y a pas d’érosion par la pluie, ni de rivière, ni de dépôt dans la mer.', 'Sans mouvement de plaques, pas de chaînes de montagnes ni de métamorphisme général.', 'Les roches **magmatiques** dominent : basaltes des mers lunaires et roches claires des hauts plateaux.'),
    libre(3, 'Un camarade affirme : « Le granite est la roche la plus vieille, le grès vient toujours après. » Donne un cas où le granite est plus jeune que le grès.', 'Un magma peut monter dans des couches de grès déjà formées, puis y refroidir.', 'Le granite est alors plus jeune que le grès qu’il traverse. Autour de lui, le grès est cuit et devient un **quartzite**.', 'Dans un cycle, il n’y a pas de première roche.'),
    libre(3, 'Sur une plage, des habitants prélèvent du sable pour construire. Utilise le cycle des roches pour expliquer pourquoi la plage ne se reforme pas vite. Propose une solution.', 'Le sable vient de l’érosion de roches lointaines et du transport par les rivières et les courants : cela prend très longtemps.', 'On enlève en quelques jours ce que la nature a déposé en des milliers d’années : la plage recule et la mer menace les maisons.', 'Solutions : utiliser du sable de carrière autorisée, du gravier de basalte broyé, ou recycler les vieux bétons.'),
  ],
  questions: [
    qr('Quelle est la première roche de la Terre ?', 'La Terre jeune était en grande partie fondue. Les premières roches étaient donc magmatiques. Presque toutes ont été recyclées depuis.'),
    qr('Peut-on voir le cycle tourner ?', 'Par morceaux : une éruption fabrique une roche en quelques jours, une rivière en crue transporte du sable. Mais un tour complet dépasse de très loin la durée de l’humanité.'),
    qr('Les fossiles résistent-ils au cycle ?', 'Non, pas longtemps. Ils se conservent dans les roches sédimentaires. L’écrasement et la chaleur les effacent, et la fusion les détruit.'),
    qr('Le béton est-il une roche ?', 'C’est une roche artificielle. On imite la nature : des grains (sable et gravier) collés par un ciment, comme dans un grès.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Le voyage d’une roche',
    objectif: 'Suivre une même matière à travers les trois familles de roches, puis construire le schéma du cycle.',
    consignes: ['Poste 1 : pars du magma et choisis ce qui arrive à la matière. Observe où elle va et combien de temps il faut.', 'Poste 2 : refais les étapes avec de la cire : râper, presser, tiédir, fondre, refroidir.', 'Poste 3 : place les cartes sur les huit flèches, puis vérifie.'],
    questions: [qr('Pourquoi ne peut-on pas éroder un granite juste après sa formation ?', 'Il est à plusieurs kilomètres de profondeur. Il faut d’abord un soulèvement, et l’usure des roches qui le recouvrent.'), qr('Que montre la cire pressée à 25 °C, puis à 45 °C ?', 'Froide, elle ne change pas de forme ; tiède, elle s’étale en feuillets. Il faut à la fois de la pression et de la chaleur.')],
  },
  fiche: {
    titre: 'TP : le cycle des roches avec des crayons de cire',
    objectifs: ['Modéliser les étapes du cycle.', 'Associer chaque geste à un phénomène naturel.', 'Dire les limites d’un modèle.'],
    prerequis: ['Trois familles de roches.', 'Différence entre fondre et se déformer.'],
    problematique: 'Comment une même matière peut-elle donner trois familles de roches ?',
    hypotheses: ['En changeant de composition.', 'En étant usée, tassée, écrasée, chauffée ou fondue.', 'En changeant de couleur.'],
    materiel: { virtuel: ['Atelier 3D « Le voyage d’une roche » : tranche de croûte, atelier de cire, boîtes et cartes du cycle.'], reel: ['Restes de crayons de cire de trois couleurs au moins', 'Râpe ou taille-crayon, papier aluminium', 'Deux planchettes et des livres lourds', 'Eau chaude du robinet, puis casserole d’eau et petit bol en métal (adulte)', 'Échantillons ou photos : sable, grès, gneiss, granite'] },
    securite: ['Un adulte fait fondre la cire, au bain-marie, jamais sur une flamme.', 'La cire fondue brûle : attendre qu’elle durcisse avant de la toucher.', 'Râper vers la table, doigts en retrait.'],
    protocole: ['Râper les crayons : on obtient des copeaux de couleurs.', 'Emballer une partie des copeaux dans l’aluminium et presser sous les livres : bloc 1.', 'Tiédir un bloc 1 dans l’eau chaude du robinet, puis l’écraser fort entre les planchettes : bloc 2.', 'L’adulte fait fondre le reste des copeaux au bain-marie.', 'Laisser refroidir la cire fondue : bloc 3.', 'Couper les trois blocs en deux et dessiner chaque coupe.', 'Associer chaque bloc à une roche réelle.'],
    tableau: tableau('Du geste à la roche', ['Geste', 'Aspect de la cire', 'Phénomène naturel', 'Famille de roche'], ['Râper', 'Presser à froid', 'Presser à tiède', 'Fondre', 'Refroidir'], ['Râper : copeaux séparés ; érosion ; sédiments.', 'Presser à froid : copeaux collés, encore visibles ; tassement et cimentation ; sédimentaire.', 'Presser à tiède : couleurs étirées en feuillets ; pression et chaleur ; métamorphique.', 'Fondre : liquide, couleurs mêlées ; fusion ; magma.', 'Refroidir : bloc lisse sans copeaux ; refroidissement ; magmatique.']),
    observations: ['Note si tu reconnais encore les copeaux dans chaque bloc.', 'Compare la solidité des trois blocs.'],
    questions: [qr('Peut-on refaire des copeaux avec le bloc 2 ou le bloc 3 ?', 'Oui. Dans la nature aussi, toute roche peut être érodée : c’est pourquoi on parle de cycle.'), qr('Cite deux limites de ce modèle.', 'La cire est une seule matière alors que les roches ont plusieurs minéraux ; tout va très vite, sans vrai transport par l’eau ; les températures sont bien plus basses.')],
    conclusion: 'La même cire a donné trois sortes de blocs. De même, une même matière peut devenir une roche sédimentaire, métamorphique ou magmatique selon ce qu’elle subit : érosion, tassement, pression, chaleur, fusion, refroidissement. Comme on peut recommencer sans fin, on parle de cycle.',
    criteres: ['Chaque geste est relié à un phénomène naturel.', 'Les trois coupes sont dessinées et légendées.', 'Deux limites du modèle sont données.'],
  },
  quiz: [
    quiz('Le cycle des roches montre que :', ['les roches ne changent jamais', 'une roche peut changer de famille', 'toutes les roches viennent de la mer'], 1, 'Érosion, pression, chaleur et fusion transforment les roches.'),
    quiz('Pour passer des sédiments à la roche sédimentaire, il faut :', ['un tassement et une cimentation', 'une fusion', 'une éruption'], 0, 'Les grains sont serrés, puis collés.'),
    quiz('Une roche métamorphique qui fond donne :', ['un grès', 'du sable', 'un magma'], 2, 'La fusion ferme le cycle.'),
    quiz('L’érosion agit sur :', ['toutes les roches en surface', 'le granite seulement', 'les roches profondes'], 0, 'Aucune famille n’y échappe.'),
    quiz('Les deux moteurs du cycle sont :', ['la Lune et le vent', 'la chaleur interne de la Terre et le Soleil', 'les volcans et les séismes'], 1, 'La chaleur interne fait bouger les plaques ; le Soleil fait tourner l’eau.'),
  ],
});
