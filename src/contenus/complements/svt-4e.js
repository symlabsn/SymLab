// Compléments des leçons de SVT 4e : méthode, exemple, exercices, questions et quiz en plus.
// Contenu original SymLab ; les données chiffrées des exercices sont des exemples.
import { choix, exemple, libre, nombre, qr, quiz } from '../svt-4e/commun.js';

const complement = (methode, ex, exercices, questions, quizz) => ({
  cours: [{ titre: '5. Méthode et erreurs fréquentes', texte: methode }],
  exemples: [ex],
  exercices,
  questions,
  quiz: quizz,
});

const COMPLEMENTS_SVT_4E = {
  'svt-4e:L1': complement(
    `**Méthode pour savoir si une ressource est bien gérée** :
1. Dire si la ressource est **renouvelable** ou non.
2. Chercher ce qu'elle **gagne** en un an, puis ce qu'on lui **prélève**.
3. **Comparer** : gain plus petit que le prélèvement, le stock baisse.
4. **Proposer** une action : prélever moins, remplacer, recycler, aider la ressource à se reconstituer.

**Erreurs fréquentes** :
- croire qu'une ressource renouvelable est **inépuisable** : une forêt peut disparaître ;
- confondre **stock** (ce qui reste) et **prélèvement** (ce qu'on enlève chaque année) ;
- écrire que l'or est une source d'énergie : c'est une ressource **minière**, pas énergétique ;
- croire que l'eau douce est abondante partout : une nappe se remplit parfois en des milliers d'années.`,
    exemple('Lire un tableau de production', 'Une mine produit 80 tonnes en 2020, 60 tonnes en 2022 et 40 tonnes en 2024 (nombres d’exemple). Décris l’évolution et propose une explication.', ['De 2020 à 2022 : 80 − 60 = 20 tonnes de moins.', 'De 2022 à 2024 : 60 − 40 = 20 tonnes de moins.', 'La production baisse régulièrement, de 20 tonnes tous les deux ans.'], 'Le minerai facile à extraire devient rare : la ressource n’est pas renouvelable. On ne peut pas en être sûr sans connaître le stock restant.'),
    [
      choix(1, 'Quel geste économise une ressource non renouvelable ?', ['recycler une canette en aluminium', 'planter un arbre', 'ramasser l’eau de pluie'], 0, 'L’aluminium vient d’un minerai : le **recycler** évite d’en extraire.'),
      libre(2, 'Range ces ressources dans un tableau « biologiques, minières, énergétiques » : gaz naturel, thiof, phosphate, vent, bois, or.', 'Biologiques : thiof, bois.', 'Minières : phosphate, or.', 'Énergétiques : gaz naturel, vent. Le bois est aussi énergétique quand on le brûle.'),
      nombre(2, 'Un foyer amélioré réduit la consommation de bois de 40 %. Une famille brûlait 200 kg par mois. Combien en brûle-t-elle maintenant, en kg par mois ?', 120, 'kg', 'Économie : 200 × 40 ÷ 100 = 80 kg.', 'Reste : 200 − 80 = 120 kg par mois.'),
      libre(3, 'Une commune hésite entre un groupe électrogène au gasoil et des panneaux solaires pour son centre de santé. Écris un avis qui compare les deux solutions sur trois points.', 'Coût : le groupe est moins cher à l’achat, mais il faut payer le carburant ; les panneaux coûtent plus au départ.', 'Environnement : le gasoil est une énergie fossile qui rejette du dioxyde de carbone ; le soleil est renouvelable.', 'Fiabilité : les panneaux ont besoin de batteries pour la nuit. On conclut en choisissant et en justifiant.'),
    ],
    [qr('Pourquoi dit-on que les énergies fossiles modifient le climat ?', 'Leur combustion rejette du dioxyde de carbone, qui renforce le réchauffement de la planète.'), qr('Quel rôle peut jouer un élève dans la gestion durable ?', 'Il peut économiser l’eau et l’électricité, trier, réutiliser, participer au reboisement et informer sa famille.')],
    [quiz('La surexploitation, c’est :', ['prélever plus vite que la ressource ne se reconstitue', 'découvrir une nouvelle mine', 'protéger une forêt'], 0, 'Le stock baisse alors chaque année.'), quiz('Laquelle est une ressource minière ?', ['le vent', 'le phosphate', 'le mil'], 1, 'On l’extrait du sous-sol.')],
  ),
  'svt-4e:L2': complement(
    `**Méthode pour interpréter une expérience de digestion** :
1. Repérer le **témoin** (sans enzyme).
2. Comparer deux tubes qui ne diffèrent que par **un seul facteur**.
3. Lire les tests : eau iodée bleu-noir, il reste de l'**amidon** ; Fehling rouge brique, un **sucre** est apparu.
4. Conclure avec « donc » : l'enzyme agit, ou n'agit pas, dans telle condition.

**Erreurs fréquentes** :
- confondre **digestion** (couper) et **absorption** (passer dans le sang) ;
- croire que l'essentiel de la digestion se fait dans l'estomac : c'est dans l'**intestin grêle** ;
- croire qu'une enzyme froide est détruite : elle est **ralentie**, elle reprend quand on réchauffe ;
- dire que la bile contient des enzymes.`,
    exemple('Une enzyme pour une molécule', 'On verse de l’amylase sur de l’amidon (tube 1) et sur du blanc d’œuf cuit (tube 2), à 37 °C. Seul l’amidon disparaît. Que montre cette expérience ?', ['Les deux tubes contiennent la même enzyme, à la même température.', 'Seul l’aliment change.', 'L’amylase coupe l’amidon, mais pas les protides du blanc d’œuf.'], 'Une enzyme est spécifique : elle n’agit que sur un type de molécule.'),
    [
      choix(1, 'L’organe où se terminent la digestion et l’absorption est :', ['l’estomac', 'l’intestin grêle', 'l’œsophage'], 1, 'L’**intestin grêle** reçoit la bile et le suc du pancréas, et sa paroi absorbe les nutriments.'),
      libre(2, 'Donne les nutriments obtenus à la fin de la digestion d’un repas composé de riz, de poisson et d’huile.', 'Riz : l’amidon donne du **glucose**.', 'Poisson : les protides donnent des **acides aminés**.', 'Huile : les lipides donnent des **acides gras** et du **glycérol**.'),
      nombre(2, 'Dans une expérience, 10 g d’amidon sont coupés en 40 minutes à vitesse constante. Combien de grammes sont coupés en 10 minutes ?', 2.5, 'g', '10 ÷ 40 = 0,25 g par minute.', '0,25 × 10 = 2,5 g.'),
      libre(3, 'Après une maladie, les villosités d’un enfant sont détruites. Il mange normalement mais il maigrit. Explique.', 'Les aliments sont encore digérés, mais la surface d’**absorption** est beaucoup plus petite.', 'Peu de nutriments passent dans le sang : les organes en manquent et l’enfant maigrit.'),
    ],
    [qr('Pourquoi le vomissement et la diarrhée sont-ils dangereux chez le jeune enfant ?', 'Il perd vite beaucoup d’eau et de sels minéraux. Il faut lui donner une solution de réhydratation et consulter.'), qr('Pourquoi un morceau de pain longtemps mâché devient-il sucré ?', 'L’amylase de la salive transforme une partie de l’amidon en maltose, qui a un goût sucré.')],
    [quiz('La pepsine agit dans un milieu :', ['acide', 'sans eau', 'glacé'], 0, 'L’estomac produit de l’acide.'), quiz('La cellulose des légumes :', ['donne du glucose', 'n’est pas digérée par nos enzymes', 'devient des acides aminés'], 1, 'Elle forme les fibres, utiles au transit.')],
  ),
  'svt-4e:L3': complement(
    `**Méthode pour lire une analyse de sang** :
1. Lire l'**unité** (par mm³, par litre, en grammes).
2. Comparer **chaque** nombre à l'intervalle normal : trop bas, normal, trop haut.
3. Regarder la **forme** des cellules sur le frottis.
4. Relier le résultat à un **signe** du malade, puis à une maladie possible.

**Erreurs fréquentes** :
- confondre **plasma** et **sérum** ;
- confondre **sédimentation** (les cellules tombent) et **coagulation** (un caillot se forme) ;
- croire que la drépanocytose est **contagieuse** ;
- croire que beaucoup de globules blancs veut toujours dire leucémie : une simple infection les fait aussi augmenter.`,
    exemple('Calculer la part du plasma', 'Dans un tube de 10 cm de sang sédimenté, le dépôt de cellules mesure 4,5 cm. Quelle part du sang est du plasma ?', ['Hauteur de plasma : 10 − 4,5 = 5,5 cm.', 'Part : 5,5 ÷ 10 = 0,55, c’est 55 %.'], 'Le plasma occupe un peu plus de la moitié du sang. Si le dépôt était bien plus petit, on penserait à une anémie.'),
    [
      choix(1, 'Quelles cellules défendent l’organisme ?', ['les hématies', 'les leucocytes', 'les plaquettes'], 1, 'Les **leucocytes** luttent contre les microbes.'),
      nombre(2, 'Une goutte de sang a un volume de 20 mm³ et contient 5 000 000 d’hématies par mm³. Combien de millions d’hématies contient-elle ?', 100, 'millions', '20 × 5 = 100.', 'Une seule goutte contient **100 millions** d’hématies.'),
      libre(2, 'Range dans l’ordre : le caillot se resserre ; le vaisseau est coupé ; le fibrinogène devient un filet de fibrine ; les plaquettes s’accrochent.', 'Le vaisseau est coupé, les plaquettes s’accrochent, le fibrinogène devient un filet de fibrine, puis le caillot se resserre.'),
      libre(3, 'Dans un village, beaucoup d’enfants sont anémiés. Propose trois causes possibles et, pour chacune, une action.', 'Manque de fer : ajouter niébé, poisson, foie, feuilles vertes.', 'Paludisme, qui détruit des hématies : moustiquaires et soins rapides.', 'Vers intestinaux : eau propre, chaussures, hygiène et déparasitage. L’action est décidée avec le personnel de santé.'),
    ],
    [qr('Pourquoi fait-on un test avant une transfusion ?', 'Le sang du donneur doit être compatible avec celui du receveur et ne pas transmettre de maladie.'), qr('Pourquoi une hématie en faucille bloque-t-elle un capillaire ?', 'Elle est rigide et pointue : elle ne se plie pas pour passer dans un vaisseau très fin.')],
    [quiz('Le liquide jaune au-dessus d’un sang sédimenté est :', ['le sérum', 'le plasma', 'la lymphe'], 1, 'Le sang n’a pas coagulé : c’est du plasma.'), quiz('Le fer est nécessaire pour fabriquer :', ['l’hémoglobine', 'le fibrinogène', 'la cellulose'], 0, 'Sans fer, l’anémie s’installe.')],
  ),
  'svt-4e:L4': complement(
    `**Méthode pour décrire un trajet du sang** :
1. Partir d'une **cavité** du cœur et la nommer.
2. Nommer le **vaisseau** : une artère part d'un ventricule, une veine arrive à une oreillette.
3. Nommer l'**organe** traversé et ce qui y est **échangé**.
4. Revenir au cœur, **de l'autre côté**.

**Erreurs fréquentes** :
- se tromper de côté : sur un schéma, le cœur est vu **de face**, donc sa droite est à **ta gauche** ;
- croire que les artères ont toujours du sang rouge vif : l'**artère pulmonaire** fait exception ;
- croire que le sang passe d'un ventricule à l'autre : une **cloison** les sépare ;
- oublier les **capillaires** entre l'artère et la veine.`,
    exemple('Débit d’un muscle à l’effort', 'Au repos, les muscles reçoivent 1 L de sang par minute. À l’effort, le cœur chasse 20 L par minute et 80 % vont aux muscles (nombres d’exemple). Par combien le débit des muscles est-il multiplié ?', ['À l’effort : 20 × 80 ÷ 100 = 16 L par minute.', '16 ÷ 1 = 16.'], 'Le débit des muscles est multiplié par 16 : le corps envoie le sang là où il est utile.'),
    [
      choix(1, 'Le sang revient des poumons vers :', ['l’oreillette gauche', 'l’oreillette droite', 'le ventricule droit'], 0, 'Les veines pulmonaires arrivent à l’**oreillette gauche**.'),
      nombre(2, 'Un cœur chasse 80 mL à chaque battement et bat 150 fois par minute pendant une course. Quel est son débit, en litres par minute ?', 12, 'L/min', '80 × 150 = 12 000 mL.', '12 000 ÷ 1 000 = 12 L par minute.'),
      libre(2, 'Compare une artère et une veine sur trois points.', 'Sens : l’artère part du cœur, la veine y revient.', 'Paroi : épaisse et élastique pour l’artère, mince pour la veine.', 'Particularité : le pouls se sent sur une artère ; beaucoup de veines ont des valvules.'),
      libre(3, 'Un médicament est injecté dans une veine du bras pour soigner le pied. Décris son trajet jusqu’au pied.', 'Veine du bras, veine cave, oreillette droite, ventricule droit.', 'Artère pulmonaire, poumons, veines pulmonaires, oreillette gauche, ventricule gauche.', 'Aorte, artère de la jambe, capillaires du pied.'),
    ],
    [qr('Pourquoi les capillaires conviennent-ils aux échanges ?', 'Ils sont très nombreux, leur paroi est très mince et le sang y circule lentement.'), qr('Pourquoi une hémorragie est-elle dangereuse ?', 'Le corps perd du sang : les organes reçoivent moins de dioxygène. Il faut comprimer la plaie et appeler les secours.')],
    [quiz('Pour faire un tour complet, le sang passe par le cœur :', ['une fois', 'deux fois', 'quatre fois'], 1, 'Une fois par le côté droit, une fois par le côté gauche.'), quiz('L’urée transportée par le sang est éliminée par :', ['les poumons', 'les reins', 'les muscles'], 1, 'Elle part dans l’urine.')],
  ),
  'svt-4e:L5': complement(
    `**Méthode pour commenter une tension** :
1. Vérifier les **conditions** : au repos, assis, plusieurs mesures ?
2. Lire la **maximale** puis la **minimale**, avec l'**unité** (cmHg ou mmHg).
3. Comparer au repère **14 / 9**.
4. Conclure avec prudence : « tension normale », « à surveiller », « à montrer à un médecin ».

**Erreurs fréquentes** :
- confondre **tension** et **pouls** : la tension est une pression, le pouls un nombre de battements ;
- mélanger les unités : 120 mmHg et 12 cmHg sont la **même** pression ;
- croire qu'une tension élevée après une course est une maladie ;
- arrêter un traitement parce qu'on se sent bien.`,
    exemple('Combien de sel ?', 'L’Organisation mondiale de la santé conseille moins de 5 g de sel par jour à un adulte. Un plat pour 6 personnes contient 48 g de sel (nombre d’exemple). Est-ce trop ?', ['Part de chacun : 48 ÷ 6 = 8 g.', '8 g dépassent déjà les 5 g conseillés pour toute la journée.'], 'Ce seul plat apporte trop de sel. On peut remplacer une partie du sel et des bouillons par des épices, de l’ail, du citron.'),
    [
      choix(1, 'Une artère rétrécie par des dépôts gras est un signe de :', ['l’anémie', 'l’artériosclérose', 'la septicémie'], 1, 'Les dépôts de cholestérol durcissent et rétrécissent la paroi.'),
      nombre(2, 'Convertis une tension minimale de 9,5 cmHg en mmHg.', 95, 'mmHg', '9,5 × 10 = 95.', 'Cela fait **95 mmHg**.'),
      libre(2, 'Range ces facteurs en « on peut agir » et « on ne peut pas agir » : âge, tabac, sel, hérédité, manque d’activité.', 'On peut agir : tabac, sel, manque d’activité.', 'On ne peut pas agir : âge, hérédité. Mais on peut faire contrôler sa tension plus souvent.'),
      libre(3, 'Au marché, une personne a soudain le visage déformé d’un côté et ne parle plus clairement. Que se passe-t-il peut-être et que fais-tu ?', 'Ce sont des signes d’**AVC** : une artère du cerveau est bouchée ou rompue.', 'J’appelle tout de suite les secours et je note l’heure. Je l’allonge au calme et je ne lui donne ni à boire, ni à manger, ni médicament.'),
    ],
    [qr('Pourquoi l’artère reste-t-elle ronde et ouverte alors qu’une veine vide s’aplatit ?', 'Sa paroi est épaisse et élastique, faite pour résister à la pression.'), qr('Pourquoi l’hypertension fatigue-t-elle le cœur ?', 'Le cœur doit pousser plus fort à chaque battement pour faire avancer le sang.')],
    [quiz('Un caillot qui bouche un vaisseau est :', ['une thrombose', 'une anémie', 'un vaccin'], 0, 'Il empêche le sang de passer.'), quiz('La tension se mesure :', ['juste après un sprint', 'au repos', 'pendant un repas'], 1, 'L’effort et l’émotion la font monter.')],
  ),
  'svt-4e:L6': complement(
    `**Méthode pour interpréter une ablation** :
1. **Ablation** : on retire l'organe et on note ce qui **disparaît** ; cela montre à quoi il sert.
2. **Greffe** ailleurs dans le corps : si l'effet revient, l'organe agit **à distance**.
3. **Injection** d'un extrait : si l'effet revient, c'est une **substance** qui agit.
4. Conclure : l'organe produit une **hormone** portée par le sang.

**Erreurs fréquentes** :
- confondre **caractères primaires** (présents à la naissance) et **secondaires** (à la puberté) ;
- croire que l'ovulation a toujours lieu le 14e jour : on compte 14 jours **avant** les règles suivantes ;
- confondre **sperme** (liquide) et **spermatozoïde** (cellule) ;
- croire que les règles sont « sales » ou une maladie : c'est un phénomène normal.`,
    exemple('Lire un calendrier', 'Les règles d’Aïda ont commencé le 3 mars, puis le 31 mars. Quelle est la durée de ce cycle, et vers quelle date a eu lieu l’ovulation ?', ['Du 3 au 31 mars : 31 − 3 = 28 jours.', 'L’ovulation a lieu environ 14 jours avant les règles suivantes : 31 − 14 = 17.'], 'Le cycle a duré 28 jours et l’ovulation a eu lieu vers le 17 mars. On ne le sait qu’après coup : le cycle suivant peut être différent.'),
    [
      choix(1, 'Lequel est un caractère sexuel secondaire ?', ['les testicules', 'la voix grave', 'l’utérus'], 1, 'La **voix grave** apparaît à la puberté.'),
      libre(2, 'Associe chaque organe à son rôle : testicule, ovaire, trompe, utérus.', 'Testicule : produit les spermatozoïdes et la testostérone.', 'Ovaire : libère les ovules et produit des hormones.', 'Trompe : conduit l’ovule ; la fécondation s’y fait. Utérus : accueille l’embryon.'),
      nombre(2, 'Une fille a ses premières règles à 13 ans et sa ménopause à 50 ans. Avec 13 cycles par an, combien de cycles aura-t-elle environ, sans compter les grossesses ?', 481, 'cycles', 'Durée : 50 − 13 = 37 ans.', '37 × 13 = 481 cycles.'),
      libre(3, 'Dans une classe, des élèves se moquent d’un garçon dont la voix change et d’une fille qui a grandi très vite. Écris un court message, fondé sur la science, pour calmer la situation.', 'La puberté commence à un âge différent pour chacun : c’est normal.', 'Des hormones provoquent la croissance et la mue de la voix ; personne ne les choisit.', 'La moquerie blesse : chacun passe par ces changements et a droit au respect.'),
    ],
    [qr('Quelle hygiène faut-il pendant les règles ?', 'Se laver chaque jour à l’eau et au savon, changer de protection plusieurs fois par jour, se laver les mains avant et après.'), qr('Que devient l’ovule s’il n’est pas fécondé ?', 'Il disparaît en un à deux jours, puis la muqueuse se détache environ deux semaines après l’ovulation.')],
    [quiz('Une hormone est transportée par :', ['les nerfs', 'le sang', 'la salive'], 1, 'Elle agit donc loin de l’organe qui la produit.'), quiz('Le corps jaune se forme :', ['après l’ovulation', 'pendant les règles', 'avant la puberté'], 0, 'C’est le follicule vide qui se transforme.')],
  ),
  'svt-4e:L7': complement(
    `**Méthode pour tracer une courbe de croissance** :
1. Mettre le **temps** sur l'axe horizontal, la **taille** ou la **masse** sur l'axe vertical, avec les unités.
2. Choisir une **échelle** qui occupe la feuille.
3. Placer chaque point, puis relier **sans règle**.
4. Donner un **titre**, puis décrire : « de … à …, la taille passe de … à … ».

**Erreurs fréquentes** :
- placer la fécondation dans l'**utérus** : elle a lieu dans une **trompe** ;
- croire que le sang de la mère **circule** dans le bébé : les deux sangs sont séparés ;
- confondre **fécondation** et **nidation** : sept jours les séparent ;
- croire que le fœtus respire l'air : c'est le **placenta** qui lui apporte le dioxygène.`,
    exemple('Calculer un gain de masse', 'Un fœtus pèse 1 000 g à 6 mois et 3 300 g à 9 mois (valeurs arrondies). Combien prend-il en moyenne par mois ?', ['Gain total : 3 300 − 1 000 = 2 300 g en 3 mois.', '2 300 ÷ 3 = 766,66…'], 'Il prend presque 770 g par mois : la fin de la grossesse demande à la mère une alimentation riche et variée.'),
    [
      choix(1, 'Par quel organe le fœtus reçoit-il ses nutriments ?', ['ses poumons', 'le placenta', 'son estomac'], 1, 'Ils passent du sang de la mère au sang du fœtus dans le **placenta**.'),
      nombre(2, 'Une cellule-œuf se divise en deux, puis chaque cellule se divise encore. Combien de cellules y a-t-il après 5 divisions ?', 32, 'cellules', '2 × 2 × 2 × 2 × 2 = 32.', 'Il y en a **32**.'),
      libre(2, 'Explique le rôle du liquide amniotique et du cordon ombilical.', 'Le liquide amniotique protège des chocs et garde une température stable.', 'Le cordon ombilical contient les vaisseaux qui relient le fœtus au placenta.'),
      libre(3, 'Une femme enceinte de trois mois demande si elle peut prendre un médicament qui reste à la maison. Que lui conseilles-tu et pourquoi ?', 'Elle ne doit prendre **aucun** médicament sans l’avis d’un soignant.', 'Beaucoup de substances traversent le placenta. Au début, les organes du bébé viennent de se former : il est très fragile.'),
    ],
    [qr('Pourquoi coupe-t-on le cordon après la naissance sans faire mal au bébé ?', 'Le cordon ne contient pas de nerf sensible à la douleur, et le bébé respire désormais par ses poumons.'), qr('Pourquoi vaccine-t-on la femme enceinte contre le tétanos ?', 'Ses anticorps traversent le placenta et protègent aussi le nouveau-né.')],
    [quiz('Dans la trompe, la cellule-œuf :', ['reste seule', 'commence à se diviser', 'devient un fœtus'], 1, 'Elle descend vers l’utérus en se divisant.'), quiz('La première étape de l’accouchement est :', ['la délivrance', 'le travail', 'l’allaitement'], 1, 'L’utérus se contracte et le col s’ouvre.')],
  ),
  'svt-4e:L8': complement(
    `**Méthode pour comparer deux méthodes** :
1. Dire **où** elle agit : ovulation, rencontre des gamètes, nidation.
2. Dire **combien de temps** elle agit et ce qu'elle demande chaque jour.
3. Lire son **efficacité** : nombre de grossesses pour 100 femmes en un an.
4. Vérifier si elle protège des **IST**.
5. Demander l'avis d'un **soignant**.

**Erreurs fréquentes** :
- croire que la pilule protège du **VIH** ;
- croire que se laver après un rapport évite une grossesse : les spermatozoïdes sont déjà dans l'utérus ;
- croire que l'allaitement protège toujours : la protection est limitée et de courte durée ;
- confondre **contraception** (avant la grossesse) et **avortement** (interruption d'une grossesse déjà commencée).`,
    exemple('Repérer la période à risque', 'Un cycle a duré 28 jours. On admet que l’ovule vit 2 jours et les spermatozoïdes 3 jours. Quels jours un rapport pouvait-il donner une grossesse ?', ['L’ovulation a eu lieu vers le 14e jour.', 'Les spermatozoïdes peuvent attendre l’ovule 3 jours : 14 − 3 = 11.', 'L’ovule reste fécondable environ 2 jours : 14 + 2 = 16.'], 'La période va du 11e au 16e jour environ, mais seulement pour ce cycle. Un cycle change, et certains spermatozoïdes vivent jusqu’à 5 jours : ce calcul n’est pas une protection sûre.'),
    [
      choix(1, 'L’implant se place :', ['dans l’utérus', 'sous la peau du bras', 'dans le vagin'], 1, 'Un soignant le pose **sous la peau du bras** ; il agit plusieurs années.'),
      nombre(2, 'Une piqûre contraceptive agit trois mois. Combien en faut-il pour deux ans ?', 8, 'piqûres', 'Deux ans font 24 mois.', '24 ÷ 3 = 8.'),
      libre(2, 'Donne deux avantages de l’abstinence pour un élève de 4e.', 'Elle évite à coup sûr une grossesse et les IST transmises par les rapports sexuels.', 'Elle laisse le temps de grandir et de poursuivre ses études ; elle est gratuite et sans effet secondaire.'),
      libre(3, 'Une amie de 15 ans te confie qu’un adulte veut lui imposer un rapport en échange de cadeaux. Que lui dis-tu ?', 'Personne n’a le droit de l’imposer : elle peut dire **non**, et ce n’est pas sa faute.', 'C’est interdit par la loi. Il faut en parler tout de suite à un adulte de confiance : parent, professeur, soignant, police.', 'Je l’accompagne et je ne répète pas son secret aux camarades.'),
    ],
    [qr('Pourquoi un préservatif ne sert-il qu’une seule fois ?', 'Il peut être abîmé et contient déjà du sperme : il ne protège plus.'), qr('Que faire si une grossesse survient malgré tout ?', 'En parler vite à un adulte de confiance et consulter un soignant, pour être suivie dès le début.')],
    [quiz('Après l’oubli de plusieurs pilules :', ['la protection reste la même', 'une grossesse devient possible', 'l’ovulation est impossible'], 1, 'L’ovulation peut reprendre : il faut demander conseil à un soignant.'), quiz('Les méthodes du calendrier sont :', ['très sûres', 'peu sûres', 'réservées aux garçons'], 1, 'Les cycles ne sont pas toujours réguliers.')],
  ),
  'svt-4e:L9': complement(
    `**Méthode pour lire un arbre généalogique** :
1. Lire la **légende** : carré pour un homme, rond pour une femme, couleur pour le caractère.
2. Repérer les **générations**, du haut vers le bas.
3. Chercher un enfant qui montre le caractère alors que ses parents ne le montrent pas : les parents sont **porteurs**.
4. Conclure : le caractère est-il **héréditaire** ? Saute-t-il une génération ?

**Erreurs fréquentes** :
- croire qu'un caractère acquis (muscles, cicatrice) se **transmet** ;
- croire que l'enfant reçoit plus de l'un des parents : chacun donne **23** chromosomes ;
- confondre **chromosome** et **gène** : un chromosome porte des centaines de gènes ;
- croire que la mère détermine le sexe de l'enfant.`,
    exemple('Compter les chromosomes', 'Une cellule de chien contient 78 chromosomes. Combien y en a-t-il dans un ovule de chienne et dans la cellule-œuf ?', ['Un gamète contient la moitié : 78 ÷ 2 = 39.', 'La cellule-œuf réunit deux gamètes : 39 + 39 = 78.'], 'L’ovule contient 39 chromosomes et la cellule-œuf 78 : le nombre reste le même d’une génération à l’autre.'),
    [
      choix(1, 'Dans un arbre généalogique, une femme est représentée par :', ['un carré', 'un rond', 'un triangle'], 1, 'Le **rond** représente une femme, le carré un homme.'),
      nombre(2, 'Une personne trisomique 21 possède un chromosome de plus. Combien de chromosomes contiennent ses cellules ?', 47, 'chromosomes', '46 + 1 = 47.', 'Le chromosome 21 est présent trois fois.'),
      libre(2, 'Deux vrais jumeaux ont été élevés dans deux familles. L’un mesure 1 m 80, l’autre 1 m 74. Explique cette différence.', 'Ils ont la même information **héréditaire**.', 'Les conditions de vie, surtout l’**alimentation** pendant la croissance, ont été différentes : la taille dépend des deux.'),
      libre(3, 'Awa et son fiancé ont chacun un frère drépanocytaire. Ils sont en bonne santé. Pourquoi un médecin leur propose-t-il un test avant le mariage ?', 'Ils peuvent être **porteurs** sans le savoir, puisque la maladie existe dans leurs familles.', 'Si les deux sont porteurs, chaque enfant a un risque d’être malade. Le test les aide à décider en connaissance de cause.'),
    ],
    [qr('Pourquoi les cellules de la peau et du foie d’une même personne ont-elles les mêmes chromosomes ?', 'Elles viennent toutes de la même cellule-œuf, par divisions successives.'), qr('Une personne trisomique peut-elle aller à l’école ?', 'Oui. Elle apprend à son rythme, avec un accompagnement et le respect de ses camarades.')],
    [quiz('Un caryotype est :', ['un arbre de famille', 'la photo des chromosomes rangés par paires', 'une analyse d’urine'], 1, 'On y lit le nombre de chromosomes et le sexe.'), quiz('Un spermatozoïde humain contient :', ['46 chromosomes', '23 chromosomes', '2 chromosomes'], 1, 'Un seul chromosome de chaque paire.')],
  ),
  'svt-4e:L10': complement(
    `**Méthode pour lire une courbe de prolifération** :
1. Lire les **axes** : temps en bas, nombre de bactéries à gauche.
2. Repérer les parties : départ lent, **montée rapide**, palier, baisse.
3. Expliquer chaque partie : chaleur, nourriture, manque de place, arrivée des leucocytes.
4. Calculer une valeur : on **multiplie par 2** à chaque division.

**Erreurs fréquentes** :
- confondre **contamination** (entrée du microbe) et **infection** (le microbe se multiplie) ;
- ajouter au lieu de doubler : 1, 2, **4, 8**, et non 1, 2, 3, 4 ;
- confondre **asepsie** et **antisepsie** ;
- croire que les **antibiotiques** soignent la grippe : ils n'agissent pas sur les virus.`,
    exemple('Froid et chaleur', 'Trois boîtes identiques contiennent 1 000 bactéries. Après 3 heures : 1 000 à 4 °C, 64 000 à 37 °C, 0 à 100 °C (nombres d’exemple). Interprète.', ['À 4 °C, le nombre n’a pas changé : le froid arrête la multiplication.', 'À 37 °C : 64 000 ÷ 1 000 = 64, donc 6 divisions.', 'À 100 °C, il n’y a plus de bactérie vivante.'], 'Le froid conserve, la chaleur du corps favorise la prolifération, l’ébullition détruit la plupart des bactéries.'),
    [
      choix(1, 'Quel moyen évite la transmission du choléra ?', ['boire une eau traitée ou bouillie', 'dormir sous moustiquaire', 'porter des lunettes'], 0, 'Le choléra se transmet surtout par l’**eau** et les aliments souillés.'),
      libre(2, 'Cite quatre barrières naturelles du corps et l’endroit où elles agissent.', 'La peau et la sueur, à la surface du corps.', 'Le mucus et les cils, dans le nez et les bronches.', 'L’acide de l’estomac. Les larmes, sur les yeux.'),
      nombre(2, 'Une bactérie se divise toutes les 20 minutes. Combien de divisions fait-elle en 2 heures ?', 6, 'divisions', '2 heures font 120 minutes.', '120 ÷ 20 = 6 divisions, donc 64 bactéries.'),
      libre(3, 'Un camarade vit avec le VIH et des élèves refusent de jouer avec lui. Prépare une réponse avec trois arguments scientifiques.', 'Le VIH ne se transmet ni par le jeu, ni par la sueur, ni par la poignée de main.', 'Il se transmet par le sang, les rapports sexuels non protégés et de la mère à l’enfant.', 'Avec un traitement bien suivi, la quantité de virus devient très faible et la personne vit normalement. Le rejet blesse et ne protège personne.'),
    ],
    [qr('Pourquoi faut-il finir un traitement antibiotique ?', 'Si on l’arrête trop tôt, les bactéries les plus résistantes survivent et se multiplient.'), qr('Pourquoi la fièvre peut-elle être utile ?', 'Une température un peu plus élevée ralentit certains microbes et aide la défense. Une forte fièvre doit être soignée.')],
    [quiz('Un vecteur est :', ['un animal qui transporte un microbe', 'un médicament', 'une cellule du sang'], 0, 'Par exemple, l’anophèle femelle transporte le parasite du paludisme.'), quiz('Un microbe pathogène :', ['est toujours utile', 'provoque une maladie', 'est visible à l’œil nu'], 1, 'Beaucoup d’autres microbes sont inoffensifs ou utiles.')],
  ),
  'svt-4e:L11': complement(
    `**Méthode pour reconnaître un type d'éruption** :
1. Chercher les **produits** : coulées ou cendres et ponces ?
2. Regarder la **forme** du volcan : large et plat, ou raide avec un dôme ?
3. En déduire le **magma** : fluide ou visqueux, pauvre ou riche en gaz.
4. Donner les **dangers** et les consignes adaptées.

**Erreurs fréquentes** :
- confondre **magma** (en profondeur, avec ses gaz) et **lave** (en surface) ;
- croire que la lave vient du **noyau** de la Terre : elle vient surtout du haut du manteau ;
- croire que les volcans crachent des **flammes** : la lumière vient de la lave chaude ;
- croire qu'un volcan endormi est **éteint** : il peut se réveiller après des siècles.`,
    exemple('Lire une surveillance', 'Un volcan enregistre 5 petits séismes par jour en janvier, 20 en février et 200 en mars. Le sol a gonflé de 30 cm. Que faut-il faire ?', ['Les séismes sont de plus en plus nombreux : 200 ÷ 5 = 40 fois plus qu’en janvier.', 'Le sol gonfle : le magma monte vers la surface.'], 'Une éruption est probable : on informe la population et on prépare l’évacuation, sans pouvoir donner le jour exact.'),
    [
      choix(1, 'Une nuée ardente est :', ['un nuage de pluie', 'un mélange brûlant de gaz et de cendres', 'une coulée de boue froide'], 1, 'Elle dévale la pente à grande vitesse : c’est le plus grand danger des éruptions **explosives**.'),
      libre(2, 'Classe ces débris du plus petit au plus gros et nomme-les : 40 mm ; 0,5 mm ; 20 cm.', '0,5 mm : **cendre** ; 40 mm : **lapilli** ; 20 cm : **bombe** ou bloc.'),
      nombre(2, 'Une nuée ardente avance à 120 km/h. Combien de minutes met-elle pour parcourir 10 km ?', 5, 'minutes', 'En une minute, elle parcourt 120 ÷ 60 = 2 km.', '10 ÷ 2 = 5 minutes.'),
      libre(3, 'Des agriculteurs veulent retourner cultiver les pentes d’un volcan calme depuis 80 ans. Donne deux arguments pour et deux précautions.', 'Pour : le sol est très fertile, et l’éruption peut ne pas revenir avant longtemps.', 'Précautions : surveiller le volcan (séismes, gaz, gonflement), connaître les zones dangereuses et répéter l’évacuation.'),
    ],
    [qr('Pourquoi la ponce flotte-t-elle sur l’eau ?', 'Elle est pleine de bulles laissées par les gaz : sa masse volumique est plus petite que celle de l’eau.'), qr('Pourquoi porte-t-on un masque sous une pluie de cendres ?', 'Les cendres sont de fins morceaux de verre et de roche qui irritent les yeux et les poumons.')],
    [quiz('La ceinture de feu entoure :', ['l’Afrique', 'l’océan Pacifique', 'l’Antarctique'], 1, 'Une grande partie des volcans actifs s’y trouve.'), quiz('Avant une éruption, le sol :', ['gonfle souvent', 'gèle', 'devient liquide'], 0, 'Le magma qui monte pousse le sol.')],
  ),
  'svt-4e:L12': complement(
    `**Méthode pour identifier une roche magmatique** :
1. À l'œil nu : la **couleur** (claire ou sombre) et les **cristaux** visibles.
2. À la loupe : se touchent-ils tous, ou sont-ils isolés dans une pâte ?
3. Au microscope : **grenue**, **microlitique** ou **vitreuse** ?
4. Conclure sur la **vitesse** de refroidissement, puis sur le **lieu** : profondeur ou surface.

**Erreurs fréquentes** :
- confondre **structure** (à l'œil nu) et **texture** (au microscope) ;
- croire que les roches sombres sont toutes volcaniques : le **gabbro** est sombre et plutonique ;
- croire que le verre est un cristal : ses particules sont **en désordre** ;
- croire que le granite est sorti d'un volcan.`,
    exemple('Trois échantillons sans étiquette', 'A : clair, gros cristaux partout. B : sombre, quelques cristaux dans une pâte. C : noir et brillant comme du verre. Nomme-les.', ['A : tous les cristaux se touchent, texture grenue, clair : granite.', 'B : pâte sombre avec quelques cristaux, texture microlitique : basalte.', 'C : aucun cristal, texture vitreuse : obsidienne.'], 'Du plus lent au plus rapide, le refroidissement est : granite, basalte, obsidienne.'),
    [
      choix(1, 'Le quartz, le feldspath et le mica sont :', ['des roches', 'des minéraux', 'des laves'], 1, 'Ce sont les **minéraux** du granite. Une roche est un assemblage de minéraux.'),
      libre(2, 'Dessine à main levée une texture grenue et une texture microlitique, puis donne deux différences.', 'Grenue : grands cristaux qui se touchent, pas de verre.', 'Microlitique : quelques phénocristaux, de fines baguettes et du verre entre elles.'),
      nombre(2, 'Sur un dessin au grossissement ×40, un microlite mesure 8 mm. Quelle est sa taille réelle, en mm ?', 0.2, 'mm', 'On divise par le grossissement : 8 ÷ 40 = 0,2.', 'Il mesure **0,2 mm**.'),
      libre(3, 'Au bord d’une rivière du sud-est du Sénégal, un élève trouve du sable grossier, de l’argile et des blocs de granite arrondis. Raconte comment ces éléments ont un même point de départ.', 'L’eau s’infiltre dans les fissures du **granite** et l’altère.', 'Les feldspaths et les micas deviennent de l’**argile** ; le **quartz** reste et forme le sable.', 'Les blocs arrondis sont le granite encore sain. L’eau emporte ensuite l’argile plus loin que le sable.'),
    ],
    [qr('Pourquoi utilise-t-on le basalte pour les routes ?', 'C’est une roche dure, faite de minéraux serrés, qui résiste bien à l’usure.'), qr('Pourquoi un même magma peut-il donner deux roches différentes ?', 'La vitesse de refroidissement change la taille des cristaux, même si la composition est la même.')],
    [quiz('Les phénocristaux d’un basalte se sont formés :', ['dans la chambre magmatique', 'dans la mer froide', 'pendant l’altération'], 0, 'Ils ont grandi lentement avant l’éruption.'), quiz('L’arène granitique est :', ['un verre', 'un sable issu du granite altéré', 'une lave'], 1, 'Le quartz résiste et reste sur place.')],
  ),
  'svt-4e:L13': complement(
    `**Méthode pour exploiter un sismogramme** :
1. Repérer le **premier** groupe de vibrations : ondes **P** ; puis **S** ; puis **L**.
2. Lire les heures d'arrivée et calculer l'**écart S − P**.
3. En déduire la **distance** avec une règle de calcul ou un graphique.
4. Tracer un **cercle** autour de chaque station : l'épicentre est au point commun.

**Erreurs fréquentes** :
- confondre **foyer** (en profondeur) et **épicentre** (en surface) ;
- confondre **magnitude** et **intensité** ;
- croire que le manteau est liquide : il est **solide**, seul le noyau externe est liquide ;
- croire que l'on peut **prévoir** la date d'un séisme.`,
    exemple('Comparer deux magnitudes', 'On admet qu’un degré de magnitude multiplie l’énergie par 30. Combien de fois plus d’énergie libère un séisme de magnitude 7 qu’un séisme de magnitude 5 ?', ['De 5 à 7, il y a 2 degrés.', '30 × 30 = 900.'], 'Il libère environ 900 fois plus d’énergie, presque 1 000 fois, et non deux fois plus.'),
    [
      choix(1, 'L’appareil qui enregistre les ondes sismiques est :', ['le baromètre', 'le sismographe', 'le tensiomètre'], 1, 'Le **sismographe** trace un sismogramme.'),
      nombre(2, 'On admet que chaque seconde d’écart S − P correspond à 8,4 km. L’écart est de 10 s. À quelle distance est l’épicentre, en km ?', 84, 'km', '10 × 8,4 = 84.', 'L’épicentre est à **84 km**.'),
      libre(2, 'Donne l’état physique et les limites des quatre grandes couches du globe : croûte, manteau, noyau externe, noyau interne.', 'Croûte : solide, jusqu’à 30 km environ sous les continents.', 'Manteau : solide, jusqu’à 2 900 km. Noyau externe : liquide, jusqu’à 5 150 km.', 'Noyau interne : solide, jusqu’au centre, à 6 370 km.'),
      libre(3, 'Tu dois écrire trois consignes pour une école située dans une zone à risque : avant, pendant, après un séisme. Justifie chacune.', 'Avant : fixer les armoires et faire des exercices, pour éviter les chutes et la panique.', 'Pendant : s’abriter sous les tables, loin des vitres, car des objets et des morceaux tombent.', 'Après : sortir calmement vers un espace dégagé, car des **répliques** peuvent faire tomber les murs fissurés.'),
    ],
    [qr('Pourquoi un tsunami peut-il toucher une côte très éloignée du séisme ?', 'Le fond de la mer s’est déplacé d’un coup : les vagues traversent tout l’océan, puis grandissent en arrivant près de la côte.'), qr('Pourquoi les scientifiques n’ont-ils pas creusé jusqu’au noyau ?', 'Le forage le plus profond dépasse à peine 12 km, à cause de la chaleur et de la pression. Les ondes sismiques donnent l’information à distance.')],
    [quiz('La lithosphère comprend :', ['la croûte et le haut du manteau', 'le noyau', 'l’océan seulement'], 0, 'Elle est rigide et découpée en plaques.'), quiz('Quand on s’éloigne de l’épicentre, en général :', ['la magnitude diminue', 'l’intensité diminue', 'le foyer se déplace'], 1, 'Les ondes s’affaiblissent avec la distance.')],
  ),
};

export default COMPLEMENTS_SVT_4E;
