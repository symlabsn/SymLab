// Compléments des leçons 1 à 6 de SVT 5e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu de la leçon (voir complements/index.js).
// Les données chiffrées des exercices sont fictives et présentées comme telles.
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_SVT_5E_A = {
  'svt-5e:L1': {
    cours: [
      methode(5, `**Méthode pour étudier son cadre de vie** :
1. **Délimiter** le lieu : une rue, une école, un village.
2. **Observer** sans juger : on note ce qu'on voit, ce qu'on entend, ce qu'on sent, avec la date et l'heure.
3. **Trier** les observations en deux colonnes : « points forts » et « problèmes ».
4. **Relier** chaque problème à une cause, puis à une conséquence, avec les mots « parce que » et « donc ».
5. **Proposer** une solution qui agit sur la **cause**, en disant qui peut la mener.

**Erreurs fréquentes** :
- confondre la **cause** et la **conséquence** : les eaux qui stagnent sont la conséquence, le caniveau bouché est la cause ;
- croire que la campagne n'a pas de problèmes : la déforestation et l'érosion y dégradent aussi le cadre de vie ;
- proposer une solution qui déplace le problème, comme jeter les ordures du quartier dans le bas-fond voisin.`),
    ],
    exemples: [
      {
        titre: 'Construire la chaîne cause, problème, conséquence, solution',
        enonce: 'Dans une rue, le caniveau est rempli de sachets. À chaque pluie, l’eau entre dans les maisons et y reste trois jours. Les moustiques deviennent nombreux. Range ces faits et propose deux solutions.',
        etapes: ['Cause : des ordures sont jetées dans le caniveau, qui se bouche.', 'Problème : l’eau de pluie ne s’écoule plus et inonde les maisons.', 'Conséquences : des logements abîmés, et des moustiques qui pondent dans l’eau stagnante, donc un risque de paludisme.', 'Solutions qui agissent sur la cause : une collecte régulière des ordures, et un curage du caniveau avant l’hivernage.'],
        conclusion: 'Vider l’eau à la main soulage un moment. Agir sur la cause évite que le problème revienne.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Lequel de ces équipements sert à l’assainissement ?', reponse: { type: 'choix', options: ['un lampadaire', 'un réseau d’égouts', 'un terrain de sport', 'une antenne'], correct: 1 }, corrige: ['L’assainissement consiste à évacuer et à traiter les eaux usées.', 'Le **réseau d’égouts** les emmène hors du quartier.'] },
      { niveau: 2, enonce: 'Dans cet exemple, un quartier de 2 km² compte 24 000 habitants, et un village de 3 km² en compte 900. Calcule la densité du quartier, en habitants par km².', reponse: { type: 'nombre', valeur: 12000, unite: 'habitants par km²' }, corrige: ['La densité est le nombre d’habitants divisé par la surface.', 'Quartier : 24 000 ÷ 2 = 12 000 habitants par km².', 'Pour le village : 900 ÷ 3 = 300 habitants par km². L’espace urbain est beaucoup plus dense.'] },
      { niveau: 2, enonce: 'Classe ces faits en « cause » ou « conséquence » : coupe des arbres ; baisse des récoltes ; feux de brousse ; départ des jeunes vers la ville.', reponse: { type: 'libre' }, corrige: ['Causes : la coupe des arbres et les feux de brousse laissent le sol nu.', 'Conséquences : le sol s’érode, donc les récoltes baissent, puis des jeunes partent vers la ville.', 'Ce départ devient à son tour une cause : la population des villes augmente vite.'] },
      { niveau: 3, enonce: 'Une commune peut payer une seule action : construire un canal d’évacuation des eaux ou peindre les façades de la rue principale. Le quartier est inondé chaque année. Rédige un avis de quelques lignes pour le conseil municipal.', reponse: { type: 'libre' }, corrige: ['On rappelle le problème : les inondations reviennent chaque année et abîment les logements.', 'On compare : la peinture embellit la rue, mais ne change rien aux inondations. Le canal agit sur la cause.', 'On conclut : le canal d’abord. On ajoute une condition utile, l’entretien : sans curage, le canal se bouche.'] },
    ],
    questions: [
      { question: 'Pourquoi dit-on que l’exode rural concerne à la fois la ville et la campagne ?', reponse: 'La campagne perd des jeunes qui cultivaient la terre. La ville reçoit une population nouvelle, et ses logements et ses équipements ne suivent pas toujours.' },
      { question: 'Un quartier riche en arbres a-t-il seulement un avantage de beauté ?', reponse: 'Non. Les arbres donnent de l’ombre, rafraîchissent l’air, retiennent la poussière et aident l’eau de pluie à entrer dans le sol.' },
    ],
    quiz: [
      { question: 'La déforestation autour d’un village favorise surtout :', options: ['l’érosion des sols', 'le bruit', 'les embouteillages'], correct: 0, explication: 'Sans racines ni ombre, le sol nu est emporté par la pluie et le vent.' },
      { question: 'Dans un compte rendu d’observation, on écrit d’abord :', options: ['la solution', 'ce qu’on a observé, où et quand', 'le nom des coupables'], correct: 1, explication: 'On part des faits observés, puis on cherche les causes, les conséquences et les solutions.' },
    ],
  },
  'svt-5e:L2': {
    cours: [
      methode(5, `**Méthode pour enquêter sur une pollution**. On répond à cinq questions, dans l'ordre :
1. **Quel milieu** est touché : l'air, l'eau, le sol ?
2. **Quel polluant** ? On cherche un indice : odeur, couleur, mousse, bruit, animaux morts.
3. **Quel pollueur** ? Le long d'un cours d'eau, on compare l'eau **en amont** et **en aval** d'un rejet.
4. **Quelles conséquences** sur la santé et sur les êtres vivants ?
5. **Quelle action** pour supprimer le rejet, le réduire ou le traiter ?

**Erreurs fréquentes** :
- confondre **polluant** (le sachet) et **pollueur** (celui qui le jette) ;
- croire qu'une eau **claire** est toujours potable : des microbes et des produits dissous ne se voient pas ;
- croire que brûler un déchet le fait disparaître : il devient de la fumée et de la cendre, la pollution passe du sol à l'air ;
- oublier que le bruit est une pollution, même s'il ne laisse aucune trace.`),
    ],
    exemples: [
      {
        titre: 'Trouver l’origine d’une pollution',
        enonce: 'Dans une rivière, on compte les espèces d’insectes aquatiques à trois endroits. En amont d’une teinturerie : 12 espèces. Juste en aval : 3 espèces. À 5 km en aval : 9 espèces. (Données d’exemple.) Que peut-on en conclure ?',
        etapes: ['En amont, la vie est variée : 12 espèces. C’est le témoin.', 'Juste après le rejet, il en manque beaucoup : 12 − 3 = 9 espèces ont disparu.', 'La seule différence entre les deux endroits est le rejet de la teinturerie.', 'Plus loin, l’eau est diluée et en partie épurée par les micro-organismes : des espèces reviennent.'],
        conclusion: 'Le rejet de la teinturerie pollue probablement la rivière. Pour le confirmer, il faut analyser l’eau rejetée.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Une huile de vidange versée par terre pollue d’abord :', reponse: { type: 'choix', options: ['l’air', 'le sol', 'les sons'], correct: 1 }, corrige: ['L’huile pénètre dans le **sol**.', 'La pluie peut ensuite l’entraîner vers la nappe ou un cours d’eau.'] },
      { niveau: 2, enonce: 'Dans cet exemple, une classe de 40 élèves achète chaque jour 2 sachets d’eau par élève. Combien de sachets vides produit-elle en 5 jours ?', reponse: { type: 'nombre', valeur: 400, unite: 'sachets' }, corrige: ['En un jour : 40 × 2 = 80 sachets.', 'En 5 jours : 80 × 5 = 400 sachets.', 'Une gourde par élève éviterait presque tous ces déchets.'] },
      { niveau: 2, enonce: 'Une citerne d’essence se renverse sur une route. Un atelier verse chaque semaine ses huiles usées dans un caniveau. Quelle pollution est accidentelle ? Laquelle est chronique ? Justifie.', reponse: { type: 'libre' }, corrige: ['La citerne renversée : pollution **accidentelle**, elle arrive une fois, sans être voulue.', 'L’atelier : pollution **chronique**, car le rejet se répète chaque semaine.'] },
      { niveau: 3, enonce: 'Dans une chaîne alimentaire, un pesticide est mesuré à 1 unité dans les petits poissons, 10 unités dans les gros poissons et 50 unités dans l’aigle pêcheur (données d’exemple). Explique cette augmentation.', reponse: { type: 'libre' }, corrige: ['Le pesticide n’est presque pas détruit ni rejeté par le corps : il s’y accumule.', 'Un gros poisson mange beaucoup de petits poissons et garde le pesticide de chacun.', 'L’aigle mange beaucoup de gros poissons : il est au bout de la chaîne, donc le plus contaminé.'] },
    ],
    questions: [
      { question: 'Pourquoi traite-t-on les eaux usées avant de les rejeter ?', reponse: 'Pour enlever les déchets, les microbes et une grande partie des substances qui feraient manquer le dioxygène dans l’eau du fleuve ou de la mer.' },
      { question: 'Une pollution peut-elle atteindre un lieu éloigné de son origine ?', reponse: 'Oui. Le vent transporte les fumées, et l’eau transporte les déchets et les produits dissous, parfois jusqu’à la mer.' },
    ],
    quiz: [
      { question: 'Pour savoir si une usine pollue une rivière, on compare :', options: ['l’eau du matin et celle du soir', 'l’eau en amont et l’eau en aval du rejet', 'deux rivières éloignées'], correct: 1, explication: 'L’eau en amont sert de témoin : seule la présence du rejet change.' },
      { question: 'Une eau parfaitement claire :', options: ['est toujours potable', 'peut contenir des microbes invisibles', 'n’est jamais polluée'], correct: 1, explication: 'Les microbes et les produits dissous ne se voient pas à l’œil nu.' },
    ],
  },
  'svt-5e:L3': {
    cours: [
      methode(5, `**Méthode pour trouver le régime d'un animal à partir de sa bouche** :
1. Regarder les **canines** : longues et pointues, elles saisissent une proie ; absentes, l'animal est probablement herbivore.
2. Regarder les **dents du fond** : tranchantes, elles découpent la viande ; larges avec des crêtes, elles broient l'herbe ; à bosses arrondies, elles écrasent des aliments variés.
3. Regarder le **mouvement** de la mâchoire : de haut en bas, elle coupe ; de gauche à droite, elle broie.
4. **Conclure** avec au moins deux indices qui vont dans le même sens.

**Erreurs fréquentes** :
- dire que la vache a « quatre estomacs » : elle a un estomac à **quatre poches** ;
- croire que tous les animaux sans canines mangent de l'herbe : la poule n'a pas de dents et mange de tout ;
- écrire que l'animal « a fabriqué » ses dents pour chasser : on dit que ses dents sont **adaptées** à son régime ;
- confondre **adaptation** (un organe qui convient à un régime) et **convergence** (une ressemblance entre animaux de groupes différents).`),
    ],
    exemples: [
      {
        titre: 'Comparer deux longueurs d’intestin',
        enonce: 'Dans cet exemple, un mouton mesure 1,20 m et son intestin 30 m. Un chat mesure 0,50 m et son intestin 2 m. Lequel a l’intestin le plus long par rapport à sa taille ? Explique.',
        etapes: ['Pour comparer, on divise la longueur de l’intestin par celle du corps.', 'Mouton : 30 ÷ 1,2 = 25. Son intestin est 25 fois plus long que son corps.', 'Chat : 2 ÷ 0,5 = 4. Son intestin est 4 fois plus long que son corps.', 'L’herbe est difficile à digérer : un long trajet laisse plus de temps à la digestion. La viande se digère facilement.'],
        conclusion: 'Le long intestin du mouton est une adaptation au régime herbivore, l’intestin court du chat au régime carnivore.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quel animal est omnivore ?', reponse: { type: 'choix', options: ['le mouton', 'la poule', 'le lion', 'le criquet'], correct: 1 }, corrige: ['La **poule** mange des graines, de l’herbe, des vers et des insectes : des végétaux et des animaux.', 'Le mouton et le criquet sont herbivores, le lion est carnivore.'] },
      { niveau: 2, enonce: 'Remets dans l’ordre le trajet de l’herbe chez la vache : caillette, bouche (deuxième passage), panse et bonnet, intestin, bouche (premier passage), feuillet.', reponse: { type: 'libre' }, corrige: ['Bouche (premier passage), panse et bonnet, bouche (deuxième passage : la rumination), feuillet, caillette, intestin.'] },
      { niveau: 2, enonce: 'Dans cet exemple, une vache rumine 8 heures par jour et fait 45 mouvements de mâchoire par minute. Combien de mouvements fait-elle en une heure de rumination ?', reponse: { type: 'nombre', valeur: 2700, unite: 'mouvements' }, corrige: ['Une heure dure 60 minutes.', '45 × 60 = 2 700 mouvements par heure.', 'L’herbe est ainsi broyée très finement, ce qui aide les micro-organismes de la panse.'] },
      { niveau: 3, enonce: 'Le bec de l’aigle est crochu, celui du mange-mil est court et épais. Les deux sont des oiseaux. Peut-on parler de convergence ? Justifie et relie chaque bec à un régime.', reponse: { type: 'libre' }, corrige: ['Non : la convergence rapproche des animaux de groupes **différents** qui ont le même régime. Ici, le groupe est le même et les régimes diffèrent.', 'Il s’agit d’**adaptations** : le bec crochu déchire la viande, le bec court et épais casse les graines.'] },
    ],
    questions: [
      { question: 'Pourquoi la vache avale-t-elle l’herbe presque sans la mâcher ?', reponse: 'Elle remplit vite sa panse pendant qu’elle broute, puis elle mâche au calme quand elle rumine.' },
      { question: 'Que deviendrait une vache sans les micro-organismes de sa panse ?', reponse: 'Elle ne pourrait presque pas utiliser la cellulose de l’herbe et maigrirait, même en mangeant beaucoup.' },
    ],
    quiz: [
      { question: 'Des dents du fond larges, avec des crêtes, servent à :', options: ['broyer l’herbe', 'découper la viande', 'piquer la peau'], correct: 0, explication: 'Les crêtes d’émail râpent l’herbe quand la mâchoire bouge de gauche à droite.' },
      { question: 'L’estomac de la vache comprend :', options: ['une poche', 'deux poches', 'quatre poches'], correct: 2, explication: 'Panse, bonnet, feuillet et caillette sont les quatre poches d’un seul estomac.' },
    ],
  },
  'svt-5e:L4': {
    cours: [
      methode(5, `**Méthode pour calculer l'énergie d'un repas** :
1. Relever la masse de glucides, de lipides et de protides, en grammes.
2. Multiplier les glucides et les protides par **17**, les lipides par **38**.
3. Additionner les trois résultats : on obtient l'énergie en **kilojoules (kJ)**.

**Méthode pour juger un menu** : on vérifie qu'il contient des aliments **énergétiques**, **bâtisseurs** et **protecteurs**, de l'eau, et une quantité adaptée à la personne.

**Erreurs fréquentes** :
- confondre **aliment** (le riz) et **nutriment** (l'amidon) : un aliment contient en général plusieurs nutriments ;
- juger un repas seulement sur l'énergie : un repas peut apporter assez de kilojoules et manquer de protides ou de vitamines ;
- croire que l'eau est un aliment énergétique : elle est indispensable, mais elle apporte **0 kJ** ;
- dire « l'eau iodée est bleue » : elle est **brun-jaune** et devient **bleu foncé** en présence d'amidon.`),
    ],
    exemples: [
      {
        titre: 'Équilibrer un déjeuner',
        enonce: 'Moussa mange une grande assiette de riz blanc à l’huile et boit un soda. Quels groupes d’aliments manquent ? Propose un changement simple.',
        etapes: ['Le riz (amidon), l’huile (lipides) et le soda (sucre) sont tous énergétiques.', 'Il manque des aliments bâtisseurs, riches en protides, et des aliments protecteurs, riches en vitamines.', 'On ajoute du poisson ou du niébé (protides), puis du chou, de la carotte ou une orange (vitamines).', 'On remplace le soda par de l’eau : le repas contient moins de sucre.'],
        conclusion: 'Riz, poisson ou niébé, légumes, fruit et eau : les trois groupes sont réunis.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quel aliment est surtout bâtisseur ?', reponse: { type: 'choix', options: ['le poisson', 'le sucre', 'l’huile', 'l’orange'], correct: 0 }, corrige: ['Le **poisson** est riche en protides, qui construisent et réparent le corps.', 'Le sucre et l’huile sont énergétiques, l’orange est protectrice.'] },
      { niveau: 2, enonce: 'Une poignée d’arachides contient 5 g de glucides, 15 g de lipides et 8 g de protides (valeurs d’exemple). Calcule son énergie en kJ.', reponse: { type: 'nombre', valeur: 791, unite: 'kJ' }, corrige: ['Glucides : 5 × 17 = 85 kJ.', 'Lipides : 15 × 38 = 570 kJ.', 'Protides : 8 × 17 = 136 kJ.', 'Total : 85 + 570 + 136 = 791 kJ. La plus grande part vient des lipides.'] },
      { niveau: 2, enonce: 'On dépose de l’eau iodée sur du pain, du blanc d’œuf cuit et du manioc. Elle devient bleu foncé sur le pain et le manioc, et reste brun-jaune sur l’œuf. Que peut-on conclure ?', reponse: { type: 'libre' }, corrige: ['Le bleu foncé révèle l’amidon : le pain et le manioc en contiennent.', 'Le blanc d’œuf ne contient pas d’amidon. Le test ne dit rien sur ses autres nutriments.'] },
      { niveau: 3, enonce: 'Un maçon et un gardien de nuit ont le même âge et la même taille. Leurs rations doivent-elles être identiques ? Explique, puis dis ce qui doit rester commun aux deux rations.', reponse: { type: 'libre' }, corrige: ['Le maçon fait un travail physique : il dépense plus d’énergie. Sa ration doit être plus énergétique.', 'Les deux ont besoin d’aliments variés : énergétiques, bâtisseurs et protecteurs, avec assez d’eau.', 'Si le gardien mangeait la ration du maçon, il grossirait peu à peu.'] },
    ],
    questions: [
      { question: 'Pourquoi un enfant a-t-il besoin de beaucoup de protides pour sa taille ?', reponse: 'Il grandit : il fabrique de nouveaux muscles et de nouveaux os, et les protides servent à les construire.' },
      { question: 'Peut-on être malade en mangeant beaucoup ?', reponse: 'Oui. Trop de sucre, de sel ou de graisses rend malade, et un repas abondant mais peu varié peut manquer de fer ou de vitamines.' },
    ],
    quiz: [
      { question: 'L’eau apporte :', options: ['17 kJ par gramme', '38 kJ par gramme', 'aucune énergie'], correct: 2, explication: 'L’eau est indispensable, mais elle ne fournit pas d’énergie.' },
      { question: 'Un manque de fer provoque :', options: ['une anémie', 'un goitre', 'des caries'], correct: 0, explication: 'Le fer entre dans la composition du sang : son manque cause pâleur et fatigue.' },
    ],
  },
  'svt-5e:L5': {
    cours: [
      methode(4, `**Méthode pour montrer qu'un être vivant respire** :
1. Placer l'animal dans une enceinte fermée avec de l'eau de chaux, sans le blesser et pendant peu de temps.
2. Préparer un **témoin** : la même enceinte, **sans animal**.
3. Attendre le même temps, puis comparer les deux eaux de chaux.
4. Conclure : si seule l'eau de chaux de l'enceinte avec l'animal se trouble, c'est l'animal qui a rejeté du dioxyde de carbone.

**Méthode pour relier un organe à un milieu** : on cherche ses trois qualités, une **grande surface**, une **paroi fine**, beaucoup de **sang** (sauf pour les trachées des insectes, qui mènent l'air directement aux organes).

**Erreurs fréquentes** :
- croire que l'air expiré ne contient plus de dioxygène : il en reste environ 16 % ;
- croire que le poisson respire l'eau : il prélève le dioxygène **dissous** dans l'eau ;
- classer le dauphin avec les poissons : il a des poumons ;
- oublier le témoin : sans lui, on ne peut rien conclure.`),
    ],
    exemples: [
      {
        titre: 'Calculer le dioxygène prélevé à chaque respiration',
        enonce: 'Un élève inspire 500 mL d’air contenant 21 % de dioxygène. L’air qu’il expire en contient 16 %. Quel volume de dioxygène a-t-il gardé ? (On admet que les volumes inspiré et expiré sont égaux.)',
        etapes: ['Dioxygène inspiré : 500 × 21 ÷ 100 = 105 mL.', 'Dioxygène expiré : 500 × 16 ÷ 100 = 80 mL.', 'Dioxygène gardé : 105 − 80 = 25 mL.'],
        conclusion: 'À chaque respiration, environ 25 mL de dioxygène passent dans le sang. Le reste ressort.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Associe le bon organe au ver de terre :', reponse: { type: 'choix', options: ['des branchies', 'la peau', 'des poumons', 'des trachées'], correct: 1 }, corrige: ['Le ver de terre respire par sa **peau** fine et humide.', 'Si elle se dessèche, les échanges s’arrêtent.'] },
      { niveau: 2, enonce: 'Dans cet exemple, un élève au repos respire 16 fois par minute, et 40 fois par minute après une course. De combien de respirations par minute son rythme a-t-il augmenté ?', reponse: { type: 'nombre', valeur: 24, unite: 'respirations par minute' }, corrige: ['40 − 16 = 24 respirations de plus par minute.', 'Les muscles qui travaillent consomment plus de dioxygène : le rythme s’accélère.'] },
      { niveau: 2, enonce: 'Après une forte pluie, des vers de terre sortent d’un sol gorgé d’eau. Propose une explication.', reponse: { type: 'libre' }, corrige: ['L’eau a remplacé l’air dans les vides du sol, et elle contient beaucoup moins de dioxygène que l’air.', 'Les vers manquent de dioxygène : ils remontent vers la surface.'] },
      { niveau: 3, enonce: 'On enferme un criquet dans un bocal contenant du bleu de bromothymol. Un bocal témoin ne contient que du bleu de bromothymol. Après deux heures, le premier devient jaune, le second reste bleu. Rédige une conclusion complète, puis dis pourquoi il faut libérer vite le criquet.', reponse: { type: 'libre' }, corrige: ['Le jaune montre la présence de beaucoup de dioxyde de carbone.', 'Le témoin reste bleu : le dioxyde de carbone vient du criquet, qui respire.', 'Dans un bocal fermé, le dioxygène diminue et le dioxyde de carbone augmente : le criquet finirait asphyxié.'] },
    ],
    questions: [
      { question: 'Pourquoi met-on parfois un appareil à bulles dans un aquarium ?', reponse: 'Les bulles et l’eau remuée font entrer du dioxygène dans l’eau. Les poissons ne risquent plus d’en manquer.' },
      { question: 'Pourquoi le crapaud garde-t-il sa peau humide ?', reponse: 'Il respire avec ses poumons, mais aussi en partie par la peau, et ces échanges se font seulement si elle est humide.' },
    ],
    quiz: [
      { question: 'Dans une expérience sur la respiration, le témoin sert à :', options: ['nourrir l’animal', 'comparer avec une enceinte sans animal', 'refroidir l’eau de chaux'], correct: 1, explication: 'Seul l’animal diffère entre les deux enceintes : la différence observée vient donc de lui.' },
      { question: 'Une eau chaude contient :', options: ['moins de dioxygène qu’une eau froide', 'plus de dioxygène qu’une eau froide', 'plus de dioxygène que l’air'], correct: 0, explication: 'Plus l’eau est chaude, moins elle garde de dioxygène dissous.' },
    ],
  },
  'svt-5e:L6': {
    cours: [
      methode(5, `**Méthode pour décrire la reproduction d'un animal**. On répond toujours aux mêmes questions :
1. Comment reconnaît-on le **mâle** et la **femelle** ?
2. La fécondation est-elle **interne** ou **externe** ?
3. L'embryon grandit-il dans un **œuf pondu** (ovipare) ou dans l'**utérus** de la mère (vivipare) ?
4. D'où vient sa **nourriture** : des réserves de l'œuf, ou de la mère par le placenta ?
5. Le jeune ressemble-t-il à l'adulte ? Oui : développement **direct**. Non : développement **indirect**.

**Erreurs fréquentes** :
- confondre l'**ovule** (un gamète, avant la fécondation) et la **cellule-œuf** (après la fécondation) ;
- croire que tout œuf de poule contient un poussin : sans coq, il n'y a pas d'embryon ;
- croire que la mue suffit à parler de métamorphose : le serpent mue aussi, mais il ne change pas de forme ;
- écrire que le jaune de l'œuf est le poussin : le jaune est surtout une **réserve** de nourriture.`),
    ],
    exemples: [
      {
        titre: 'Prévoir une naissance',
        enonce: 'Une vache est fécondée le 10 février. La gestation dure environ 9 mois. En quel mois le veau naîtra-t-il ? D’où viendra sa nourriture avant et après la naissance ?',
        etapes: ['On compte 9 mois après février : mars, avril, mai, juin, juillet, août, septembre, octobre, novembre.', 'La naissance est prévue vers le 10 novembre.', 'Avant la naissance, la mère nourrit le fœtus grâce au placenta.', 'Après la naissance, le veau tète le lait de sa mère.'],
        conclusion: 'Le veau naît en novembre, déjà formé : la vache est vivipare et son développement est direct.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quel animal est ovipare ?', reponse: { type: 'choix', options: ['la chèvre', 'la vache', 'le criquet', 'la chatte'], correct: 2 }, corrige: ['Le **criquet** pond ses œufs dans le sol.', 'La chèvre, la vache et la chatte portent leurs petits dans l’utérus : elles sont vivipares.'] },
      { niveau: 2, enonce: 'Dans cet exemple, une fermière met 15 œufs à couver. 12 sont fécondés, et 3 embryons meurent pendant la couvaison. Combien de poussins naissent ?', reponse: { type: 'nombre', valeur: 9, unite: 'poussins' }, corrige: ['Seuls les œufs fécondés peuvent donner un poussin : 12.', '12 − 3 = 9 poussins.', 'Les 15 − 12 = 3 œufs non fécondés ne donnent rien, même bien couvés.'] },
      { niveau: 2, enonce: 'Une femelle de criquet pond beaucoup d’œufs et ne s’en occupe pas. Une vache a en général un seul veau et s’en occupe longtemps. Que remarques-tu sur le lien entre nombre de petits et soins ?', reponse: { type: 'libre' }, corrige: ['Sans soins, la plupart des jeunes criquets meurent : le grand nombre d’œufs compense ces pertes.', 'Le veau est protégé et nourri : il a plus de chances de survivre, même seul.'] },
      { niveau: 3, enonce: 'La grenouille pond ses ovules dans l’eau, et le mâle y répand ses spermatozoïdes. Il naît des têtards sans pattes, avec des branchies. Décris la fécondation et le développement, puis compare avec la poule.', reponse: { type: 'libre' }, corrige: ['Grenouille : fécondation **externe**, dans l’eau ; ovipare ; développement **indirect**, car le têtard ne ressemble pas à l’adulte.', 'Poule : fécondation **interne** ; ovipare aussi ; développement **direct**, car le poussin ressemble à l’adulte.', 'Point commun : l’embryon se nourrit des réserves de l’œuf.'] },
    ],
    questions: [
      { question: 'Pourquoi la poule doit-elle couver ses œufs ?', reponse: 'L’embryon a besoin de chaleur pour se développer. Sans couvaison, il s’arrête de grandir et meurt.' },
      { question: 'Pourquoi les spermatozoïdes sont-ils bien plus nombreux que les ovules ?', reponse: 'Beaucoup meurent ou se perdent en chemin. Leur grand nombre augmente les chances qu’un d’eux atteigne l’ovule.' },
    ],
    quiz: [
      { question: 'Avant la fécondation, le gamète femelle s’appelle :', options: ['la cellule-œuf', 'l’ovule', 'l’embryon'], correct: 1, explication: 'La cellule-œuf n’existe qu’après la rencontre de l’ovule et du spermatozoïde.' },
      { question: 'Dans l’œuf, le poussin se nourrit :', options: ['du lait de la poule', 'des réserves de l’œuf', 'de graines'], correct: 1, explication: 'Le jaune et le blanc sont les réserves utilisées par l’embryon.' },
    ],
  },
};

export default COMPLEMENTS_SVT_5E_A;
