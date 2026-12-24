// SVT 3e, L13 : La formation des roches métamorphiques. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(13, 'La formation des roches métamorphiques', 'Des roches transformées sans fondre', {
  objectifs: [
    'Comparer les roches d’une série métamorphique et définir le métamorphisme.',
    'Citer les caractères communs aux roches métamorphiques.',
    'Distinguer schistosité et foliation.',
    'Expliquer le rôle de la température et de la pression.',
    'Comparer métamorphisme général et métamorphisme de contact, et les relier à la tectonique des plaques.',
  ],
  prerequis: ['Roches sédimentaires (5e) et roches magmatiques (4e, L12).', 'Subduction et collision (L12).'],
  cours: [
    section('1. Une série de roches', `Dans certaines régions, en marchant vers le cœur d’une ancienne montagne, on rencontre quatre roches l’une après l’autre :

| Roche | Aspect | Cristaux |
|---|---|---|
| **Argile compacte** | grise, tendre, mate | invisibles, même à la loupe |
| **Ardoise** | sombre, se fend en plaques fines et planes | trop petits pour l’œil |
| **Micaschiste** | brillant, en feuillets un peu ondulés | micas visibles, parfois des grenats rouges |
| **Gneiss** | très dur, lits clairs et lits sombres | gros grains de quartz, de feldspath et de mica |

On passe de l’une à l’autre **sans coupure**. Leur composition chimique est voisine : elles viennent toutes de la même argile. De l’argile au gneiss, les cristaux **grandissent** et **se rangent**.

Une telle suite s’appelle une **série métamorphique**.`),
    section('2. Qu’est-ce que le métamorphisme ?', `Le mot vient du grec : *méta*, « après », et *morphê*, « forme ».

**Le métamorphisme** est la transformation d’une roche, **à l’état solide**, sous l’effet de la **température** et de la **pression**.

La roche de départ peut être :
- **sédimentaire** : argile, grès, calcaire ;
- **magmatique** : granite, basalte ;
- déjà **métamorphique** : une ardoise peut devenir un micaschiste.

| Roche de départ | Roche métamorphique |
|---|---|
| argile | ardoise, puis micaschiste, puis gneiss |
| grès | quartzite |
| calcaire | marbre |
| basalte | amphibolite |
| granite | gneiss |

**Deux limites** : si la roche reste froide et peu enfouie, elle durcit seulement. Si elle est trop chauffée, elle **fond** : elle donne un magma, puis une roche magmatique.`),
    section('3. Les caractères communs', `Malgré leurs différences, la plupart des roches métamorphiques partagent trois caractères :

1. Elles sont **cristallisées** : au microscope, la roche est faite de cristaux serrés.
2. Leurs cristaux sont souvent **orientés** dans le même sens. La roche paraît **feuilletée**.
3. Elles ne contiennent presque jamais de **fossiles** : la chaleur et l’écrasement les ont effacés.

**La schistosité** : la roche se fend facilement en feuillets parallèles. On la voit dans l’ardoise et le micaschiste.

**La foliation** : les minéraux sont triés en lits clairs (quartz, feldspath) et lits sombres (mica). On la voit dans le gneiss, qui se fend mal.

**Exceptions** : le marbre et le quartzite sont cristallisés, mais souvent sans feuillets, car ils n’ont presque pas de mica.`),
    section('4. Granite et gneiss : la même recette, un autre rangement', `Compare un granite et un gneiss :

| | Granite | Gneiss |
|---|---|---|
| Minéraux | quartz, feldspath, mica | quartz, feldspath, mica |
| Disposition | dans tous les sens | alignés en lits |
| Origine | magma refroidi lentement | roche transformée à l’état solide |

Quand un granite est écrasé à chaud, ses minéraux **s’étirent, tournent et recristallisent** à plat. Il devient d’abord un **gneiss œillé** : de gros feldspaths en forme d’yeux dans des lits de mica. Écrasé davantage, il donne un gneiss à grains fins.

Ce n’est donc pas seulement la liste des minéraux qui compte, mais leur **disposition**. Les géologues parlent de **structure** de la roche.`),
    section('5. Les deux facteurs', `**La température.** Elle augmente avec la profondeur, d’environ **30 °C par kilomètre**. Avec 15 °C en surface, la température à la profondeur z (en km) est T = 15 + 30 × z. La chaleur permet aux minéraux de réagir entre eux et de grandir sans fondre.

**La pression.** Elle vient du poids des roches situées au-dessus. Dans une chaîne de montagnes s’ajoute la **poussée des plaques**, plus forte dans une direction. C’est elle qui **oriente** les minéraux : les feuillets se forment **perpendiculairement** à la poussée.

**Le temps** compte aussi : il faut souvent des millions d’années.

On distingue trois niveaux de profondeur :

| Zone | Température, environ | Roche venue de l’argile |
|---|---|---|
| **Épizone** (peu profonde) | 200 à 400 °C | ardoise |
| **Mésozone** (moyenne) | 400 à 600 °C | micaschiste |
| **Catazone** (profonde) | 600 à 750 °C | gneiss |`),
    section('6. Deux types de métamorphisme', `**Le métamorphisme général**, ou régional
- Où ? Dans les zones de rapprochement des plaques, sur des centaines de kilomètres.
- Pourquoi ? Les roches sont enfoncées et serrées. La **température et la pression** augmentent ensemble.
- Roches : ardoise, micaschiste, gneiss, toutes feuilletées.

**Le métamorphisme de contact**
- Où ? Autour d’un magma qui monte et refroidit, sur quelques mètres à quelques kilomètres.
- Pourquoi ? Surtout la **température** : le magma cuit les roches voisines, sans les écraser.
- Roches : **cornéenne**, très dure et sans feuillets, tout près du granite ; **schiste tacheté** plus loin ; puis la roche intacte.

La zone cuite forme une ceinture autour du granite : c’est l’**auréole de contact**.`),
    section('7. De la profondeur à la surface', `Pourquoi trouve-t-on au sol des roches formées à 20 km de profondeur ?

1. Deux plaques se rapprochent : des roches de surface sont **enfouies** et transformées.
2. Une **chaîne de montagnes** se dresse au-dessus.
3. L’**érosion** l’use pendant des millions d’années. Allégée, la croûte remonte lentement.
4. Les roches profondes arrivent à la surface. Refroidies, elles **gardent** leurs cristaux.

Un gneiss qui affleure est donc la trace d’une montagne disparue.

**Au Sénégal**, le sud-est du pays montre les restes d’une très vieille chaîne. Dans la région de **Kédougou**, on trouve des schistes, des quartzites et des marbres. On y cherche aussi de l’or, amené dans des fentes par des eaux chaudes venues de la profondeur.

**Utiliser ces roches** : l’ardoise couvre des toits, le marbre sert au carrelage et à la sculpture, le quartzite et le gneiss donnent des dalles et du gravier solides.`),
    section('8. Méthode et erreurs fréquentes', `**Reconnaître une roche métamorphique**
1. Est-elle feuilletée ? Si oui, se fend-elle bien (schistosité) ou montre-t-elle des lits clairs et sombres (foliation) ?
2. Sinon, est-elle cristallisée ? Teste-la : elle mousse à l’acide, c’est un **marbre** ; elle raye le verre et ne mousse pas, c’est un **quartzite**.
3. Cherche la roche de départ.

**À ne pas confondre**
- **Lits d’une roche sédimentaire** et **feuillets** : les lits viennent du dépôt ; les feuillets viennent de l’écrasement et peuvent recouper les anciens lits.
- **Métamorphisme** et **fusion** : le métamorphisme se fait à l’état solide.
- **Schistosité** et **foliation** : la première fend la roche, la seconde est un rangement en lits de couleurs différentes.
- **Contact** et **général** : dans le premier, la chaleur agit presque seule.`),
  ],
  essentiel: [
    retenir('definition', 'Métamorphisme', 'Transformation d’une roche à l’état solide, sous l’effet de la température et de la pression.'),
    retenir('propriete', 'Caractères communs', 'Roches cristallisées, souvent feuilletées, presque toujours sans fossiles.'),
    retenir('propriete', 'Série de l’argile', 'Argile, ardoise, micaschiste, gneiss : la température et la pression augmentent.'),
    retenir('propriete', 'Métamorphisme général', 'Dans les chaînes de montagnes : forte pression et forte température, roches feuilletées.'),
    retenir('propriete', 'Métamorphisme de contact', 'Autour d’un magma : surtout la chaleur, roches cuites sans feuillets nouveaux.'),
  ],
  visualisations: [
    labo('serrer', 'D’où viennent les feuillets ?', 'Serre le bloc et regarde les micas se coucher. Dans quel sens la roche se fendra-t-elle ?'),
    labo('profondeur', 'Quelle roche à quelle profondeur ?', 'Descends la sonde, calcule la température avant de la lire, puis change l’augmentation par kilomètre.'),
    ordre('La vie d’un gneiss', 'Remets dans l’ordre l’histoire d’un gneiss que l’on ramasse au sol.', ['De l’argile se dépose au fond de l’eau', 'Deux plaques se rapprochent et enfouissent les couches', 'La roche est chauffée et écrasée : ardoise', 'Plus profond et plus chaud : micaschiste', 'Encore plus profond : gneiss', 'L’érosion use la montagne et la roche affleure']),
    tri('Quelle roche de départ ?', 'Associe chaque roche métamorphique à la roche dont elle vient.', [['argile', 'Argile'], ['gres', 'Grès'], ['calcaire', 'Calcaire']], [
      ['Micaschiste', 'argile', 'Les argiles donnent des micas.'],
      ['Marbre', 'calcaire', 'La calcite recristallise en grands cristaux.'],
      ['Quartzite', 'gres', 'Les grains de quartz se soudent.'],
      ['Ardoise', 'argile', 'C’est la première étape de la série.'],
      ['Une roche blanche qui mousse à l’acide', 'calcaire', 'Seule la calcite mousse : c’est un marbre.'],
      ['Une roche blanche qui raye le verre', 'gres', 'Elle est faite de quartz : c’est un quartzite.'],
      ['Schiste tacheté, près d’un granite', 'argile', 'C’est une argile un peu cuite.'],
    ]),
  ],
  exemples: [
    exemple('Calculer une température', 'Un micaschiste s’est formé vers 465 °C. La température est de 15 °C en surface et augmente de 30 °C par kilomètre. À quelle profondeur s’est-il formé ?', ['Augmentation depuis la surface : 465 − 15 = 450, donc 450 °C.', 'Profondeur : 450 ÷ 30 = 15.'], 'Il s’est formé à environ **15 km** de profondeur, dans la mésozone.'),
    exemple('Comparer grès et quartzite', 'Dans un grès, on voit des grains de quartz arrondis, avec du ciment entre eux. Dans un quartzite, les grains sont aplatis, allongés parallèlement et soudés. Explique le passage de l’un à l’autre.', ['Les deux roches ont le même minéral, le quartz : la composition n’a pas changé.', 'Les grains sont aplatis dans le même sens : la roche a subi une pression orientée.', 'Ils sont soudés sans ciment : la chaleur a permis au quartz de recristalliser.'], 'Le grès a subi un **métamorphisme** : pression et température ont changé la forme et la disposition des grains, sans les fondre.'),
    exemple('Lire une carte', 'Autour d’un granite, on trouve de la cornéenne jusqu’à 300 m, du schiste tacheté jusqu’à 1 km, puis de l’argile. Que s’est-il passé ? Quelle roche est la plus récente ?', ['Les roches transformées forment une ceinture autour du granite : c’est une auréole.', 'Elles sont de moins en moins transformées en s’éloignant : la source de chaleur est le granite.', 'L’argile devait déjà être là pour être cuite.'], 'C’est un **métamorphisme de contact**. Le **granite est arrivé après** l’argile.'),
  ],
  exercices: [
    choix(1, 'Le métamorphisme transforme une roche :', ['à l’état solide', 'en la dissolvant', 'en la faisant fondre'], 0, 'La roche reste **solide** ; si elle fond, elle devient un magma.'),
    choix(1, 'L’ardoise vient :', ['du grès', 'de l’argile', 'du calcaire'], 1, 'C’est la première roche de la série de l’**argile**.'),
    choix(1, 'La foliation du gneiss est :', ['une alternance de lits clairs et sombres', 'une couche de sable', 'une cassure au hasard'], 0, 'Quartz et feldspath forment les lits clairs, le mica les lits sombres.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) Beaucoup de roches métamorphiques sont feuilletées. b) Seules les roches sédimentaires peuvent être transformées. c) La chaleur d’un magma peut transformer les roches voisines. d) Le marbre vient du granite.', 'a) Vrai.', 'b) Faux : les roches magmatiques et métamorphiques aussi. Un granite donne un gneiss.', 'c) Vrai : c’est le métamorphisme de contact.', 'd) Faux : le marbre vient du **calcaire**.'),
    libre(1, 'Classe ces roches en trois familles : micaschiste, granite, gneiss, argile, marbre, basalte, ardoise, calcaire.', '**Sédimentaires** : argile, calcaire.', '**Magmatiques** : granite, basalte.', '**Métamorphiques** : micaschiste, gneiss, marbre, ardoise.'),
    choix(2, 'Une roche est très dure, à grains fins et sans feuillets. On l’a trouvée contre un granite. C’est :', ['une ardoise', 'une cornéenne', 'un gneiss'], 1, 'Au contact du granite, la chaleur agit presque seule : pas de feuillets. C’est une **cornéenne**.'),
    nombre(2, 'La température est de 15 °C en surface et augmente de 30 °C par kilomètre. Quelle est la température à 20 km de profondeur ?', 615, '°C', '30 × 20 = 600.', '600 + 15 = **615** °C : on est dans la catazone, celle du gneiss.'),
    nombre(2, 'Dans une région plus froide, la température augmente de 25 °C par kilomètre, à partir de 15 °C. À quelle profondeur atteint-on 415 °C ?', 16, 'km', '415 − 15 = 400.', '400 ÷ 25 = **16** km.'),
    libre(2, 'Trois roches ont les mêmes minéraux. R1 : gros cristaux dans tous les sens. R2 : gros feldspaths étirés, entourés de lits de mica. R3 : petits cristaux en longs rubans parallèles. Donne leur nom et raconte leur histoire.', 'R1 est un **granite**, R2 un **gneiss œillé**, R3 un **gneiss à grains fins**.', 'La composition ne change pas : seule la disposition des minéraux change.', 'Le granite a été écrasé à chaud, sans fondre. Plus l’écrasement est fort, plus les cristaux sont étirés et alignés.'),
    libre(3, 'Un géologue chauffe une argile à 500 °C sous une très faible pression, puis une autre à 500 °C sous une forte pression orientée. Prévois les deux roches. Que montre cette expérience ?', 'Faible pression : une **cornéenne**, sans feuillets.', 'Forte pression : un **micaschiste**, bien feuilleté.', 'La température est la même : la différence vient de la **pression**. C’est elle qui oriente les minéraux.'),
    libre(3, 'Dans une ardoise, on voit des lits anciens inclinés, et la roche se fend dans une autre direction. Explique ces deux directions.', 'Les **lits** viennent du dépôt de l’argile dans l’eau : ils sont les plus anciens.', 'Les **feuillets** viennent de l’écrasement : ils sont perpendiculaires à la poussée.', 'La poussée n’était pas dirigée comme le poids des dépôts : les deux directions se croisent.'),
    libre(3, 'Une région plate montre partout du gneiss au sol. Un camarade dit : « Il n’y a jamais eu de montagne ici, c’est tout plat. » Réponds-lui avec un calcul simple.', 'Le gneiss se forme au-dessus de 600 °C environ. (600 − 15) ÷ 30 = 19,5 : il faut une vingtaine de kilomètres de profondeur.', 'Pour le voir au sol, l’érosion a donc enlevé une vingtaine de kilomètres de roches.', 'C’est le signe d’une **ancienne chaîne de montagnes**, entièrement usée.'),
  ],
  questions: [
    qr('Une roche métamorphique redevient-elle argile en refroidissant ?', 'Non. Ses nouveaux minéraux restent. Mais à la surface, l’eau et l’air peuvent l’altérer très lentement et refaire de l’argile.'),
    qr('Combien de temps faut-il ?', 'Souvent des millions d’années en profondeur. Autour d’un petit filon de magma, quelques années à quelques siècles peuvent suffire.'),
    qr('Pourquoi le marbre n’est-il pas feuilleté ?', 'Il est fait d’un seul minéral, la calcite, qui ne forme pas de paillettes. Il n’a presque pas de mica à orienter.'),
    qr('Le marbre vendu au marché en est-il toujours ?', 'Non. Les vendeurs appellent souvent « marbre » toute pierre qui se polit bien, même un granite. Une goutte d’acide dilué fait la différence.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Des roches transformées sans fondre',
    objectif: 'Examiner une série de roches, en fabriquer dans une presse, puis les retrouver sur le terrain.',
    consignes: ['Poste 1 : prends chaque roche du coffret ; utilise le microscope, le marteau, l’acide et la plaque de verre.', 'Poste 2 : règle la température et la pression, puis laisse agir le temps.', 'Poste 3 : prends des carottes sous la montagne, puis autour du granite ; laisse agir l’érosion.'],
    questions: [qr('Que devient l’argile à 500 °C sous 50 MPa ? Et sous 300 MPa ?', 'Une cornéenne sans feuillets, puis un micaschiste feuilleté : la pression fait la différence.'), qr('Pourquoi la carotte de gneiss prise au sol est-elle froide ?', 'Elle est remontée grâce à l’érosion. Elle a refroidi, mais elle a gardé ses cristaux.')],
  },
  fiche: {
    titre: 'TP : comparer des roches et leur structure',
    objectifs: ['Décrire une roche avec méthode.', 'Reconnaître schistosité et foliation.', 'Modéliser l’orientation des minéraux.'],
    prerequis: ['Les trois minéraux du granite.', 'Test à l’acide sur le calcaire.'],
    problematique: 'Quels indices prouvent qu’une roche a été transformée en profondeur ?',
    hypotheses: ['Elle contient des fossiles.', 'Ses cristaux sont orientés et la roche est feuilletée.', 'Elle est toujours plus légère.'],
    materiel: { virtuel: ['Atelier 3D « Des roches transformées sans fondre » : coffret, presse chauffante, tranche de croûte, carotteuse.'], reel: ['Échantillons ou photos : argile, ardoise, micaschiste, gneiss, granite, marbre', 'Loupe, clou en acier, plaque de verre, acide chlorhydrique très dilué ou vinaigre fort', 'Pâte à modeler et grains de riz ou lentilles, deux planchettes'] },
    securite: ['L’acide est manipulé par le professeur, avec des lunettes et des gants.', 'Ne pas frapper les roches en classe sans lunettes de protection.', 'Se laver les mains après avoir touché les échantillons.'],
    protocole: ['Observer chaque roche à l’œil nu : couleur, éclat, feuillets.', 'Observer à la loupe : cristaux visibles ? dans quel sens ?', 'Essayer de rayer la plaque de verre avec un angle de la roche.', 'Demander au professeur une goutte d’acide sur le marbre et le calcaire.', 'Mélanger les grains de riz à la pâte à modeler, puis couper la boule en deux et dessiner.', 'Écraser l’autre moitié entre deux planchettes, la couper et dessiner.', 'Comparer les deux dessins avec le granite et le gneiss.'],
    tableau: tableau('Carte d’identité des roches', ['Roche', 'Feuillets ?', 'Cristaux visibles ?', 'Mousse à l’acide ?', 'Roche de départ'], ['Ardoise', 'Micaschiste', 'Gneiss', 'Marbre', 'Quartzite'], ['Ardoise : oui, très fins ; non ; non ; argile.', 'Micaschiste : oui, brillants ; oui, micas ; non ; argile.', 'Gneiss : lits clairs et sombres ; oui ; non ; argile ou granite.', 'Marbre : non ; oui ; oui ; calcaire.', 'Quartzite : non ; oui ; non ; grès.']),
    observations: ['Mesure l’angle de quelques grains de riz avant et après l’écrasement.', 'Note de quel côté l’ardoise se fend le mieux.'],
    questions: [qr('Que représentent les grains de riz et la planchette ?', 'Les grains de riz représentent les micas ; la planchette représente la poussée des plaques.'), qr('Que manque-t-il à ce modèle ?', 'La chaleur. Dans la nature, elle permet aux minéraux de grandir et de se transformer, et il faut des millions d’années.')],
    conclusion: 'Les roches métamorphiques sont cristallisées et souvent feuilletées. Leurs minéraux se sont orientés sous l’effet de la pression et ont grandi sous l’effet de la chaleur, sans que la roche fonde. Le gneiss a les mêmes minéraux que le granite, mais rangés en lits.',
    criteres: ['Chaque roche est décrite avec les mêmes critères.', 'Les dessins montrent clairement l’orientation des grains.', 'La roche de départ est justifiée par un indice.'],
  },
  quiz: [
    quiz('Une roche métamorphique vient :', ['d’un magma refroidi', 'd’une roche transformée à l’état solide', 'd’un dépôt de sable'], 1, 'La température et la pression changent ses minéraux et leur disposition.'),
    quiz('Le bon ordre de transformation est :', ['argile, ardoise, micaschiste, gneiss', 'gneiss, argile, ardoise, micaschiste', 'ardoise, argile, gneiss, micaschiste'], 0, 'La température et la pression augmentent le long de cette série.'),
    quiz('Les feuillets se forment :', ['dans le sens de la poussée', 'perpendiculairement à la poussée', 'au hasard'], 1, 'Les micas se couchent à plat sous l’écrasement.'),
    quiz('Autour d’un granite, le métamorphisme est dit :', ['de contact', 'général', 'sédimentaire'], 0, 'Le magma cuit les roches voisines.'),
    quiz('Le calcaire donne :', ['du quartzite', 'du gneiss', 'du marbre'], 2, 'La calcite recristallise en grands cristaux.'),
  ],
});
