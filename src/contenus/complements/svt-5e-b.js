// Compléments des leçons 7 à 12 de SVT 5e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu de la leçon (voir complements/index.js).
// Les données chiffrées des exercices sont fictives et présentées comme telles.
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_SVT_5E_B = {
  'svt-5e:L7': {
    cours: [
      methode(4, `**Méthode pour disséquer et dessiner une fleur** :
1. Observer la fleur entière et compter les pétales.
2. Détacher les pièces **de l'extérieur vers l'intérieur** : sépales, pétales, étamines, pistil. On les range en cercles sur une feuille.
3. Couper l'ovaire en long et chercher les **ovules** à la loupe.
4. Dessiner chaque pièce, puis la légender avec son nom et son rôle.

**Méthode pour lire une expérience de pollinisation** : on cherche ce qui change d'un lot à l'autre. Si un seul facteur change, la différence de récolte vient de lui.

**Erreurs fréquentes** :
- confondre **pollinisation** (transport du pollen) et **fécondation** (union des deux gamètes, dans l'ovule) ;
- confondre l'**ovaire**, qui devient le fruit, et l'**ovule**, qui devient la graine ;
- croire que la tomate et le gombo ne sont pas des fruits : ils viennent d'un ovaire et contiennent des graines, donc ce sont des fruits pour le biologiste ;
- croire que toutes les fleurs ont besoin d'abeilles : le mil et le maïs sont pollinisés par le vent.`),
    ],
    exemples: [
      {
        titre: 'Du bouton au fruit : remettre les étapes en ordre',
        enonce: 'Remets en ordre : l’ovaire grossit ; une abeille dépose du pollen sur le stigmate ; le gamète mâle rejoint l’ovule ; le tube pollinique traverse le style ; la fleur s’ouvre.',
        etapes: ['La fleur s’ouvre : les étamines et le stigmate deviennent accessibles.', 'Une abeille dépose du pollen sur le stigmate : c’est la pollinisation.', 'Le grain de pollen germe : son tube traverse le style.', 'Le gamète mâle rejoint l’ovule : c’est la fécondation.', 'L’ovaire grossit et devient le fruit, les ovules deviennent les graines.'],
        conclusion: 'La pollinisation vient toujours avant la fécondation. Sans la première, la seconde est impossible.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'L’organe femelle de la fleur est :', reponse: { type: 'choix', options: ['l’étamine', 'le pistil', 'le pétale', 'le sépale'], correct: 1 }, corrige: ['Le **pistil** comprend le stigmate, le style et l’ovaire, qui contient les ovules.', 'L’étamine est l’organe mâle.'] },
      { niveau: 2, enonce: 'Dans cet exemple, un manguier porte 2 000 fleurs. Une fleur sur 50 donne une mangue. Combien de mangues récolte-t-on ?', reponse: { type: 'nombre', valeur: 40, unite: 'mangues' }, corrige: ['2 000 ÷ 50 = 40 mangues.', 'Beaucoup de fleurs tombent sans donner de fruit : elles n’ont pas été pollinisées, ou l’arbre ne peut pas nourrir tous les fruits.'] },
      { niveau: 2, enonce: 'Dans une cosse de flamboyant, on trouve 30 graines bien formées et 6 ovules restés minuscules. Combien d’ovules l’ovaire contenait-il ? Pourquoi 6 n’ont-ils pas grandi ?', reponse: { type: 'libre' }, corrige: ['L’ovaire contenait 30 + 6 = 36 ovules.', 'Les 6 ovules restés petits n’ont probablement pas été fécondés : aucun tube pollinique ne les a atteints.'] },
      { niveau: 3, enonce: 'Un maraîcher cultive des courges sous une serre fermée. Les plants fleurissent, mais il n’y a aucun fruit. Propose une hypothèse et une expérience pour la tester.', reponse: { type: 'libre' }, corrige: ['Hypothèse : les insectes n’entrent pas dans la serre, donc le pollen n’arrive pas sur les stigmates.', 'Expérience : avec un pinceau, on dépose du pollen sur le stigmate de quelques fleurs ; on laisse d’autres fleurs sans y toucher, comme témoin.', 'Si seules les fleurs pollinisées à la main donnent des fruits, l’hypothèse est validée. On peut alors ouvrir la serre ou y placer une ruche.'] },
    ],
    questions: [
      { question: 'Pourquoi les fleurs pollinisées par les insectes sont-elles souvent colorées et parfumées ?', reponse: 'Les couleurs, l’odeur et le nectar attirent les insectes. En passant d’une fleur à l’autre, ils transportent le pollen.' },
      { question: 'Quand on mange un grain de mil, mange-t-on un fruit ou une graine ?', reponse: 'Un fruit très petit et sec, presque entièrement rempli par une seule graine : la paroi du fruit est collée à la graine.' },
    ],
    quiz: [
      { question: 'Après la fécondation, un ovule devient :', options: ['un fruit', 'une graine', 'un grain de pollen'], correct: 1, explication: 'L’ovule donne la graine, l’ovaire donne le fruit.' },
      { question: 'La pollinisation est :', options: ['l’union des gamètes', 'le transport du pollen jusqu’au stigmate', 'la chute des pétales'], correct: 1, explication: 'L’union des gamètes est la fécondation : elle vient après.' },
    ],
  },
  'svt-5e:L8': {
    cours: [
      methode(4, `**Méthode pour lire et dessiner un cycle** :
1. Choisir un **point de départ**, par exemple la fougère adulte.
2. Suivre les étapes avec des flèches, toujours dans le **même sens**.
3. Écrire sur chaque flèche ce qui se passe : dispersion, germination, fécondation, croissance.
4. Vérifier que la dernière flèche revient au point de départ : c'est un cycle.
5. Marquer d'une couleur l'étape qui exige de l'**eau**.

**Erreurs fréquentes** :
- appeler les spores des « graines » : une spore est une seule cellule, sans embryon ni réserves ;
- prendre les sores bruns pour une maladie ou des œufs d'insectes ;
- oublier le **prothalle** parce qu'il est petit : c'est lui qui porte les gamètes ;
- croire que la spore est fécondée : la fécondation a lieu plus tard, sous le prothalle.`),
    ],
    exemples: [
      {
        titre: 'Lire le résultat d’un semis de spores',
        enonce: 'On sème des spores dans trois boîtes. A : terre humide, lumière. B : terre sèche, lumière. C : terre humide, obscurité. Après 6 semaines, seule la boîte A est couverte de prothalles verts. (Résultat d’exemple.) Que conclure ?',
        etapes: ['A et B diffèrent seulement par l’eau : la spore a besoin d’eau pour germer.', 'A et C diffèrent seulement par la lumière : elle est nécessaire ici au développement du prothalle, qui est vert et se nourrit grâce à elle.', 'On ne peut pas comparer B et C : deux facteurs changent à la fois.'],
        conclusion: 'Dans cette expérience, il faut de l’eau et de la lumière. C’est pourquoi on trouve les fougères à l’ombre claire et au frais.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quelle plante se reproduit sans fleurs ni graines ?', reponse: { type: 'choix', options: ['le manguier', 'le mil', 'la mousse', 'le bissap'], correct: 2 }, corrige: ['La **mousse** produit des spores dans une capsule.', 'Le manguier, le mil et le bissap ont des fleurs et des graines.'] },
      { niveau: 2, enonce: 'Dans cet exemple, un sporange libère 64 spores. Une spore sur 32 germe. Combien de prothalles ce sporange donne-t-il ?', reponse: { type: 'nombre', valeur: 2, unite: 'prothalles' }, corrige: ['64 ÷ 32 = 2 prothalles.', 'La plupart des spores tombent dans un endroit trop sec ou trop sombre. C’est pourquoi une fougère en produit énormément.'] },
      { niveau: 2, enonce: 'Range ces mots dans l’ordre du cycle, en partant de la fougère adulte : cellule-œuf, spore, prothalle, sporange, jeune fougère, fécondation.', reponse: { type: 'libre' }, corrige: ['Sporange, spore, prothalle, fécondation, cellule-œuf, jeune fougère, puis de nouveau la fougère adulte.'] },
      { niveau: 3, enonce: 'Une fougère vit dans une grotte où il pleut très rarement, mais où une source garde les murs mouillés. Peut-elle se reproduire par fécondation ? Et si la source tarit, peut-elle encore s’étendre ? Justifie.', reponse: { type: 'libre' }, corrige: ['Oui : l’anthérozoïde a besoin d’une fine couche d’eau, et l’eau de la source suffit. La pluie n’est pas indispensable.', 'Si la source tarit, la fécondation devient impossible.', 'La fougère peut encore s’étendre un temps par son rhizome, sans gamètes, tant que le sol garde un peu d’eau.'] },
    ],
    questions: [
      { question: 'Pourquoi une spore survit-elle moins bien qu’une graine après avoir germé ?', reponse: 'Elle n’a presque pas de réserves. Le jeune prothalle doit très vite trouver de l’eau et de la lumière pour se nourrir.' },
      { question: 'Quel avantage la fougère tire-t-elle de spores si légères ?', reponse: 'Le vent les transporte loin, parfois à plusieurs kilomètres. La plante peut ainsi coloniser de nouveaux endroits humides.' },
    ],
    quiz: [
      { question: 'Le prothalle porte :', options: ['les gamètes', 'des fleurs', 'des graines'], correct: 0, explication: 'Il porte sur sa face inférieure les organes mâles et femelles.' },
      { question: 'Une spore est faite :', options: ['d’un embryon et de réserves', 'd’une seule cellule', 'de deux gamètes réunis'], correct: 1, explication: 'L’embryon et les réserves se trouvent dans une graine, pas dans une spore.' },
    ],
  },
  'svt-5e:L9': {
    cours: [
      methode(4, `**Méthode pour reconnaître un sol sur le terrain** :
1. Regarder la **couleur** : plus le sol est sombre, plus il contient en général d'humus.
2. Frotter un peu de terre sèche : si elle **crisse**, elle contient du sable ; si elle est **douce**, du limon.
3. Mouiller la terre et rouler un **boudin** : s'il tient et se plie en anneau, le sol est argileux ; s'il se casse, il est sableux.
4. Verser de l'eau et mesurer le **temps** qu'elle met à entrer.

**Méthode pour calculer une part en pourcentage** : part = masse du constituant ÷ masse totale × 100.

**Erreurs fréquentes** :
- croire que le sol est « de la matière morte » : il abrite des milliards d'êtres vivants ;
- confondre **humus** et **litière** : la litière est faite de feuilles encore reconnaissables, l'humus vient de leur décomposition ;
- oublier l'**air** parmi les constituants : sans lui, les racines étouffent ;
- croire que le sol qui garde le plus d'eau est toujours le meilleur : un sol très argileux et gorgé d'eau manque d'air.`),
    ],
    exemples: [
      {
        titre: 'Comparer deux sols qui laissent passer l’eau',
        enonce: 'On verse 200 mL d’eau sur 200 g de deux sols secs. Sous le sol 1, on recueille 150 mL. Sous le sol 2, on recueille 60 mL. (Données d’exemple.) Lequel retient le mieux l’eau ? Quel nom proposer pour chacun ?',
        etapes: ['Sol 1 : 200 − 150 = 50 mL retenus.', 'Sol 2 : 200 − 60 = 140 mL retenus.', 'Le sol 2 retient près de trois fois plus d’eau que le sol 1.', 'Le sable laisse filer l’eau, l’argile et l’humus la gardent.'],
        conclusion: 'Le sol 1 est sans doute sableux, le sol 2 argileux ou riche en humus. La couleur et le test du boudin permettent de trancher.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quel constituant du sol vient d’êtres vivants ?', reponse: { type: 'choix', options: ['le sable', 'l’argile', 'l’humus', 'le gravier'], correct: 2 }, corrige: ['L’**humus** vient de la décomposition des débris de plantes et d’animaux.', 'Le sable, l’argile et le gravier viennent de la roche.'] },
      { niveau: 2, enonce: 'Dans 500 g de terre sèche, on trouve 350 g de sable. Quel pourcentage de sable cette terre contient-elle ?', reponse: { type: 'nombre', valeur: 70, unite: '%' }, corrige: ['350 ÷ 500 = 0,7.', '0,7 × 100 = 70 : la terre contient 70 % de sable. C’est un sol sableux.'] },
      { niveau: 2, enonce: 'Une potière cherche de la terre pour ses canaris. Elle hésite entre un sol dior et un sol deck. Lequel choisir ? Quel test rapide peut-elle faire ?', reponse: { type: 'libre' }, corrige: ['Le sol **deck** : il est plus argileux, et l’argile mouillée se modèle.', 'Elle mouille un peu de terre et roule un boudin. S’il se plie en anneau sans casser, la terre convient mieux.'] },
      { niveau: 3, enonce: 'Un élève dit : « Le sol argileux garde l’eau, donc les plantes y poussent toujours mieux que dans un sol sableux. » Discute cette phrase.', reponse: { type: 'libre' }, corrige: ['Il est vrai que l’argile garde l’eau et des sels minéraux.', 'Mais un sol très argileux se gorge d’eau : l’air manque et les racines étouffent. Sec, il durcit et se fend.', 'L’arachide préfère un sol léger, où ses gousses s’enfoncent. Le meilleur sol dépend donc de la plante, et le mélange de sable, d’argile et d’humus convient souvent.'] },
    ],
    questions: [
      { question: 'Pourquoi le maraîcher mélange-t-il du compost à un sol sableux ?', reponse: 'Le compost apporte de l’humus : le sol retient mieux l’eau et fournit plus de sels minéraux aux plantes.' },
      { question: 'À quoi servent les galeries des vers de terre et des termites ?', reponse: 'Elles font entrer l’air et l’eau dans le sol, et facilitent le passage des racines.' },
    ],
    quiz: [
      { question: 'Un boudin de terre mouillée se plie en anneau sans casser. Ce sol est surtout :', options: ['sableux', 'argileux', 'caillouteux'], correct: 1, explication: 'L’argile mouillée colle et se modèle.' },
      { question: 'Des bulles sortent d’une motte sèche plongée dans l’eau. Elles montrent que le sol contient :', options: ['de l’air', 'du calcaire', 'du sel'], correct: 0, explication: 'L’eau prend la place de l’air qui remplissait les vides.' },
    ],
  },
  'svt-5e:L10': {
    cours: [
      methode(4, `**Méthode pour décrire un profil de sol** :
1. Rafraîchir la coupe avec une petite pelle, sans se mettre sous un talus instable.
2. Poser un **mètre** et repérer les changements de couleur : chaque changement marque une limite d'horizon.
3. Noter pour chaque horizon : sa profondeur, sa couleur, ses cailloux, ses racines.
4. Dessiner la coupe **à l'échelle**, puis nommer les horizons du haut vers le bas.

**Méthode pour expliquer** : on relie chaque horizon à un phénomène, l'humus aux êtres vivants, l'accumulation à l'eau qui descend, les morceaux de roche à l'altération.

**Erreurs fréquentes** :
- croire que le sol « se dépose » comme des sédiments : il se forme **sur place**, à partir de la roche située dessous et des êtres vivants ;
- confondre **altération** (la roche se transforme sur place) et **érosion** (des morceaux sont emportés) ;
- croire qu'un sol emporté se refait en quelques années : il faut des siècles ;
- croire que l'engrais chimique remplace l'humus : il nourrit la plante, mais il ne retient ni l'eau ni la terre.`),
    ],
    exemples: [
      {
        titre: 'Estimer le temps perdu avec la terre',
        enonce: 'Sur un champ nu en pente, la pluie emporte 2 mm de terre par an. Dans cet exemple, 1 cm de sol se forme en 200 ans. Combien de terre le champ perd-il en 10 ans ? Combien de temps faut-il pour la refaire ?',
        etapes: ['Terre perdue en 10 ans : 2 × 10 = 20 mm.', 'Conversion : 20 mm font 2 cm.', 'Temps pour refaire 2 cm : 2 × 200 = 400 ans.'],
        conclusion: 'Dix ans d’érosion effacent quatre siècles de formation. Il vaut mieux protéger le sol que d’attendre qu’il se refasse.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Dans un profil, l’horizon situé juste au-dessus de la roche mère intacte est :', reponse: { type: 'choix', options: ['la litière', 'l’horizon humifère', 'la roche mère altérée'], correct: 2 }, corrige: ['La **roche mère altérée** contient des morceaux de roche qui s’effritent.', 'La litière et l’horizon humifère sont en haut du profil.'] },
      { niveau: 2, enonce: 'Une coupe montre : litière de 0 à 2 cm, horizon humifère de 2 à 25 cm, horizon rouge de 25 à 80 cm. Quelle est l’épaisseur de l’horizon humifère (en cm) ?', reponse: { type: 'nombre', valeur: 23, unite: 'cm' }, corrige: ['On soustrait les deux profondeurs : 25 − 2 = 23 cm.', 'L’horizon rouge mesure 80 − 25 = 55 cm : l’argile et le fer s’y accumulent.'] },
      { niveau: 2, enonce: 'Associe chaque pratique à son effet principal : cordons de pierres ; fumier ; culture de niébé en rotation ; brise-vent.', reponse: { type: 'libre' }, corrige: ['Cordons de pierres : ils ralentissent l’eau qui ruisselle et retiennent la terre.', 'Fumier : il apporte de la matière organique, qui donne de l’humus.', 'Niébé en rotation : il enrichit le sol en azote.', 'Brise-vent : il freine le vent qui emporte les particules fines.'] },
      { niveau: 3, enonce: 'On remplit de feuilles deux sachets à mailles et on les enterre un mois. Le sachet A a de grandes mailles, le sachet B des mailles si fines que les petits animaux n’entrent pas. Il reste 30 % des feuilles dans A et 65 % dans B (données d’exemple). Que montre cette expérience ?', reponse: { type: 'libre' }, corrige: ['Dans B, seuls les champignons et les bactéries passent : ils ont déjà fait disparaître une partie des feuilles.', 'Dans A, les petits animaux entrent aussi : il reste moins de feuilles.', 'La décomposition est un travail d’équipe : les animaux découpent et mangent les feuilles, les micro-organismes terminent. Le résultat est l’humus.'] },
    ],
    questions: [
      { question: 'Pourquoi le sol d’une forêt est-il souvent plus sombre que celui d’un champ cultivé ?', reponse: 'La forêt laisse tomber chaque année des feuilles qui donnent de l’humus. Dans un champ, une grande partie des plantes est récoltée et emportée.' },
      { question: 'Quel est le rôle de l’eau dans la formation d’un sol ?', reponse: 'Elle altère la roche, permet la vie dans le sol et entraîne vers le bas l’argile et des substances dissoutes : des horizons différents apparaissent.' },
    ],
    quiz: [
      { question: 'L’altération, c’est :', options: ['la transformation de la roche sur place', 'le transport des grains par le vent', 'le dépôt de sel'], correct: 0, explication: 'L’érosion emporte les débris ; l’altération les produit sur place.' },
      { question: 'Quelle action aggrave l’érosion ?', options: ['garder la paille au sol', 'brûler les herbes avant l’hivernage', 'planter une haie'], correct: 1, explication: 'Le feu laisse le sol nu, sans protection contre la pluie et le vent.' },
    ],
  },
  'svt-5e:L11': {
    cours: [
      methode(4, `**Méthode pour raconter l'histoire d'une falaise** :
1. Commencer **par le bas** : la couche la plus ancienne s'est déposée la première, si les couches n'ont pas été dérangées.
2. Nommer chaque roche : on regarde ses grains, on cherche des fossiles, on teste l'acide avec le professeur.
3. Traduire chaque roche en **paysage** : des galets indiquent un courant fort ; du sable, un courant plus faible ou une plage ; de l'argile, une eau calme ; des coquilles marines, une mer ; du sel, une eau qui s'est évaporée.
4. Écrire l'histoire dans l'ordre : « D'abord… puis… enfin… ».

**Erreurs fréquentes** :
- lire la coupe du haut vers le bas et raconter l'histoire à l'envers ;
- confondre **sédiment** (sable, boue : meuble) et **roche sédimentaire** (grès, argile compacte : tassée et durcie) ;
- croire que toute roche qui contient des fossiles est un calcaire : on en trouve aussi dans des grès et des argiles ;
- croire que le sel vient de l'évaporation **du sel** : c'est l'**eau** qui s'évapore, le sel reste.`),
    ],
    exemples: [
      {
        titre: 'Raconter une coupe',
        enonce: 'Une coupe montre, du haut vers le bas : du sel gemme, un calcaire à coquilles marines, un grès aux grains émoussés-luisants. Raconte l’histoire du lieu.',
        etapes: ['On commence par le bas. Grès : du sable poli par l’eau s’est déposé, sur une plage ou près d’une embouchure.', 'Calcaire à coquilles marines : la mer s’est avancée, et des coquilles se sont accumulées au fond.', 'Sel gemme : le bassin s’est isolé, l’eau s’est évaporée et le sel s’est déposé.', 'Enfouies, ces couches se sont tassées et durcies.'],
        conclusion: 'Une plage, puis une mer peu profonde, puis une lagune qui s’assèche : trois couches racontent trois paysages.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Un sable dont les grains sont soudés par un ciment naturel devient :', reponse: { type: 'choix', options: ['un grès', 'une craie', 'un sel gemme'], correct: 0 }, corrige: ['Le sable cimenté donne un **grès**.', 'La craie est d’origine biologique, le sel gemme d’origine chimique.'] },
      { niveau: 2, enonce: 'Dans cet exemple, une boue se dépose au rythme de 2 mm par an. Quelle épaisseur, en mètres, obtient-on en 5 000 ans ?', reponse: { type: 'nombre', valeur: 10, unite: 'm' }, corrige: ['2 × 5 000 = 10 000 mm.', 'Conversion : 10 000 ÷ 1 000 = 10, donc 10 m de boue.', 'Une fois tassée par les couches du dessus, la boue sera moins épaisse.'] },
      { niveau: 2, enonce: 'On trouve des coquilles d’huîtres dans la roche d’une colline, à 80 km de la mer. Que peut-on en déduire ?', reponse: { type: 'libre' }, corrige: ['Les huîtres vivent dans la mer ou dans des eaux salées.', 'La roche s’est donc formée au fond d’une eau salée : la mer recouvrait autrefois cet endroit.'] },
      { niveau: 3, enonce: 'Deux élèves trouvent un sable aux grains ronds et mats. Awa dit : « Il vient d’une dune. » Ibou répond : « Mais je l’ai ramassé au bord du fleuve ! » Peuvent-ils avoir raison tous les deux ?', reponse: { type: 'libre' }, corrige: ['Oui. L’aspect des grains montre un long transport par le **vent** : ils viennent d’une dune.', 'Le fleuve a ensuite pu éroder cette dune et transporter ces grains sur une courte distance, sans avoir le temps de les polir.', 'Un sable garde la trace de son plus long voyage, pas toujours du dernier.'] },
    ],
    questions: [
      { question: 'Pourquoi trouve-t-on peu de galets au large, au fond de la mer ?', reponse: 'Les galets sont lourds : ils se déposent dès que le courant ralentit, bien avant le large. Seules les particules fines vont loin.' },
      { question: 'Pourquoi les roches sédimentaires contiennent-elles souvent des fossiles ?', reponse: 'Elles se forment à partir de dépôts qui recouvrent peu à peu les restes d’êtres vivants et les protègent.' },
    ],
    quiz: [
      { question: 'Dans une pile de couches non dérangées, la plus ancienne est :', options: ['en haut', 'en bas', 'au milieu'], correct: 1, explication: 'Elle s’est déposée la première ; les autres l’ont recouverte.' },
      { question: 'Des couches de galets indiquent :', options: ['un courant fort', 'une eau immobile', 'une mer qui s’évapore'], correct: 0, explication: 'Seul un courant fort peut transporter des galets jusque-là.' },
    ],
  },
  'svt-5e:L12': {
    cours: [
      methode(4, `**Méthode pour choisir entre plusieurs projets : le tableau multicritère** :
1. Écrire la **question** : « Où ouvrir la carrière ? »
2. Lister les **critères** : production, eau, air et bruit, terres cultivées, coût, remise en état.
3. **Noter** chaque projet sur chaque critère, par exemple de 0 à 5.
4. Repérer les notes trop **basses** : un très bon point ne rachète pas toujours un grave danger, comme un puits pollué.
5. **Améliorer** le projet, puis conclure par une phrase argumentée.

**Erreurs fréquentes** :
- croire que gérer durablement veut dire **ne plus exploiter** : il s'agit d'utiliser moins, mieux, et de réparer ;
- croire qu'une ressource très abondante est inépuisable : elle ne se renouvelle pas à notre échelle ;
- confondre **renouvelable** et **recyclable** : le calcaire n'est pas renouvelable, mais les gravats de béton peuvent être réutilisés ;
- croire que la remise en état se prépare à la fin : la terre fertile se met de côté **dès le début**.`),
    ],
    exemples: [
      {
        titre: 'Combien de temps durera la carrière ?',
        enonce: 'Dans cet exemple, un gisement contient 12 millions de tonnes de calcaire. La cimenterie en extrait 400 000 tonnes par an. Combien d’années durera-t-il ? Et si l’on recycle assez de gravats pour extraire 100 000 tonnes de moins par an ?',
        etapes: ['12 millions de tonnes s’écrivent 12 000 000 tonnes.', 'Sans recyclage : 12 000 000 ÷ 400 000 = 30 ans.', 'Avec recyclage, on extrait 400 000 − 100 000 = 300 000 tonnes par an.', 'Le gisement dure alors 12 000 000 ÷ 300 000 = 40 ans.'],
        conclusion: 'Recycler prolonge le gisement de 10 ans. Il finit pourtant par s’épuiser : la ressource n’est pas renouvelable.',
      },
    ],
    exercices: [
      { niveau: 1, enonce: 'Quelle action fait partie de la remise en état d’une carrière ?', reponse: { type: 'choix', options: ['creuser plus profond', 'remettre la terre fertile et replanter', 'augmenter le nombre de camions'], correct: 1 }, corrige: ['On adoucit les bords, on **remet la terre fertile et on replante**.', 'Les deux autres actions augmentent l’exploitation.'] },
      { niveau: 2, enonce: 'Un maçon mélange 1 sac de ciment, 2 brouettes de sable et 3 brouettes de gravier. Pour une dalle, il utilise 8 sacs de ciment. Combien de brouettes de gravier lui faut-il ?', reponse: { type: 'nombre', valeur: 24, unite: 'brouettes' }, corrige: ['Pour 1 sac, il faut 3 brouettes de gravier.', 'Pour 8 sacs : 8 × 3 = 24 brouettes.', 'Il lui faut aussi 8 × 2 = 16 brouettes de sable.'] },
      { niveau: 2, enonce: 'Classe ces ressources en « renouvelable à notre échelle » ou « non renouvelable » : calcaire, bois d’un arbre replanté, phosphate, sable de dune, énergie du Soleil.', reponse: { type: 'libre' }, corrige: ['Renouvelables : le bois si l’on replante, l’énergie du Soleil.', 'Non renouvelables : le calcaire, le phosphate et le sable, qui se forment bien plus lentement qu’on ne les utilise.'] },
      { niveau: 3, enonce: 'Trois projets sont notés sur 5. Projet A : production 5, eau 1, habitants 2. Projet B : production 4, eau 4, habitants 3. Projet C : production 2, eau 5, habitants 5. Calcule le total de chaque projet, puis dis si le total suffit pour choisir.', reponse: { type: 'libre' }, corrige: ['A : 5 + 1 + 2 = 8. B : 4 + 4 + 3 = 11. C : 2 + 5 + 5 = 12.', 'C a le meilleur total, mais il produit peu : si la cimenterie manque de calcaire, elle ouvrira une autre carrière ailleurs.', 'B n’a aucune note basse. Le total aide, mais il faut aussi regarder les points faibles et en discuter avec les habitants.'] },
    ],
    questions: [
      { question: 'Quels métiers utilisent des roches sédimentaires autour de toi ?', reponse: 'Le maçon (ciment, sable, gravier), le potier (argile), l’agriculteur (engrais phosphatés), le récoltant et le transformateur de poisson (sel).' },
      { question: 'Pourquoi consulter les habitants avant d’ouvrir une carrière ?', reponse: 'Ils connaissent les puits, les champs et les chemins. Ils subiront le bruit et la poussière : leur avis permet d’améliorer le projet et d’éviter des conflits.' },
    ],
    quiz: [
      { question: 'Quand met-on de côté la terre fertile d’une carrière ?', options: ['dès le début', 'dix ans après la fermeture', 'jamais'], correct: 0, explication: 'Une fois mélangée aux déblais, la terre fertile est perdue.' },
      { question: 'Le calcaire est une ressource :', options: ['renouvelable en quelques années', 'non renouvelable à notre échelle', 'inépuisable'], correct: 1, explication: 'Il lui faut des millions d’années pour se former.' },
    ],
  },
};

export default COMPLEMENTS_SVT_5E_B;
