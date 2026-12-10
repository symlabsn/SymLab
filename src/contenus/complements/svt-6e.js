// Compléments des leçons de SVT 6e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu de la leçon (voir complements/index.js).
// Les données chiffrées des exercices sont fictives et présentées comme telles.
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_SVT_6E = {
  'svt-6e:L1': {
    cours: [
      methode(5, `**Méthode pour dire si un élément est vivant** : on cherche s'il présente les caractères du vivant : il **naît** (d'un autre être vivant), **se nourrit**, **grandit**, **respire**, **se reproduit** et **meurt**. Un seul caractère ne suffit pas : il faut l'ensemble.

**Méthode pour faire l'inventaire d'un milieu** : on délimite une zone, on note tous les éléments observés dans un tableau à deux colonnes (vivant / non vivant), on fait un croquis légendé et on note les conditions (lieu, date, heure, temps qu'il fait).

**Erreurs fréquentes** :
- classer le feu ou le vent dans les êtres vivants parce qu'ils « bougent » ou « grandissent » ;
- oublier les êtres vivants peu visibles (insectes sous les pierres, mousses, champignons) ;
- classer un élément d'origine vivante mais mort (feuille morte, os, coquille) avec les êtres vivants : c'est un **élément d'origine vivante**, il ne vit plus.`),
    ],
    exemples: [
      {
        titre: 'Classer les éléments d’une cour d’école',
        enonce: 'Dans la cour, un élève note : un neem, du sable, des fourmis, une bouteille en plastique, de l’eau de pluie, des feuilles mortes, un margouillat. Classe ces éléments.',
        etapes: [
          'Êtres vivants (ils naissent, se nourrissent, grandissent, se reproduisent) : neem, fourmis, margouillat.',
          'Éléments d’origine vivante, mais qui ne vivent plus : feuilles mortes.',
          'Éléments non vivants naturels : sable, eau de pluie.',
          'Élément fabriqué par l’Homme : bouteille en plastique.',
        ],
        conclusion: 'Le milieu « cour d’école » réunit des composantes vivantes et non vivantes qui interagissent.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Lequel de ces éléments est non vivant ?',
        reponse: { type: 'choix', options: ['un champignon', 'un caillou', 'une mouche', 'une herbe'], correct: 1 },
        corrige: ['Le champignon, la mouche et l’herbe naissent, se nourrissent, grandissent et se reproduisent.', 'Le **caillou** ne présente aucun de ces caractères.'],
      },
      {
        niveau: 2,
        enonce: 'Pourquoi une graine sèche de mil, qui semble inerte, est-elle quand même un être vivant ?',
        reponse: { type: 'libre' },
        corrige: ['Placée dans de bonnes conditions (eau, air, chaleur), la graine germe et donne une nouvelle plante.', 'Elle est donc vivante, mais en **vie ralentie** : elle respire très peu et attend des conditions favorables.'],
      },
      {
        niveau: 3,
        enonce: 'Un élève dit : « Les nuages sont vivants car ils naissent, grossissent, se déplacent et disparaissent. » Explique son erreur.',
        reponse: { type: 'libre' },
        corrige: ['Les nuages ne naissent pas d’un autre nuage vivant : ils se forment par condensation de la vapeur d’eau.', 'Ils ne se nourrissent pas, ne respirent pas, ne se reproduisent pas.', 'Il faut **tous** les caractères du vivant : le nuage est un élément non vivant.'],
      },
    ],
    questions: [
      { question: 'Une feuille morte est-elle un élément vivant ou non vivant ?', reponse: 'C’est un élément d’origine vivante, mais elle ne vit plus : elle ne grandit plus et ne se nourrit plus.' },
      { question: 'Pourquoi note-t-on la date et l’heure lors d’un inventaire ?', reponse: 'Les êtres vivants présents changent selon la saison et le moment de la journée : ces notes permettent de comparer les inventaires.' },
    ],
    quiz: [
      { question: 'Quel caractère est commun à tous les êtres vivants ?', options: ['ils se déplacent', 'ils se reproduisent', 'ils sont verts', 'ils ont des pattes'], correct: 1, explication: 'Tous les êtres vivants se reproduisent ; beaucoup ne se déplacent pas (les plantes).' },
      { question: 'Le sable d’une dune est…', options: ['un être vivant', 'un élément non vivant', 'un élément d’origine vivante'], correct: 1, explication: 'Le sable vient de l’usure des roches : il est non vivant.' },
    ],
  },
  'svt-6e:L2': {
    cours: [
      methode(5, `**Méthode pour classer un animal** : on pose les questions dans l'ordre, comme une **clé de détermination** :
1. A-t-il un squelette interne avec une **colonne vertébrale** ? Oui → vertébré ; non → invertébré.
2. Pour un vertébré : qu'est-ce qui couvre sa peau ? **poils** (mammifères), **plumes** (oiseaux), **écailles sèches** (reptiles), **écailles et nageoires** (poissons), **peau nue et humide** (amphibiens).
3. Pour un invertébré : combien de pattes ? 6 pattes (insectes), 8 pattes (arachnides)…

On classe selon ce que les êtres vivants **possèdent** (des caractères observables), jamais selon ce qu'ils font ou leur utilité.

**Erreurs fréquentes** : classer la baleine ou la chauve-souris avec les poissons ou les oiseaux (ce sont des mammifères : poils, allaitement) ; classer l'araignée avec les insectes ; classer selon l'habitat (« animaux de l'eau »).`),
    ],
    exemples: [
      {
        titre: 'Utiliser une clé de détermination',
        enonce: 'Classe la chèvre, la tortue, le criquet et la grenouille.',
        etapes: [
          'Colonne vertébrale ? Chèvre, tortue, grenouille : oui (vertébrés). Criquet : non (invertébré).',
          'Chèvre : poils → mammifère. Tortue : écailles sèches → reptile. Grenouille : peau nue et humide → amphibien.',
          'Criquet : 6 pattes, corps en trois parties → insecte.',
        ],
        conclusion: 'La clé permet de classer chaque animal par ses caractères observables.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Un animal a le corps couvert de poils et allaite ses petits. À quel groupe appartient-il ?',
        reponse: { type: 'choix', options: ['oiseaux', 'mammifères', 'reptiles', 'poissons'], correct: 1 },
        corrige: ['Les poils et l’allaitement sont des caractères des **mammifères**.'],
      },
      {
        niveau: 2,
        enonce: 'La chauve-souris vole et a des ailes. Pourquoi n’est-ce pas un oiseau ?',
        reponse: { type: 'libre' },
        corrige: ['Les oiseaux ont des plumes et un bec.', 'La chauve-souris a des **poils** et allaite ses petits : c’est un **mammifère**.', 'On classe selon les caractères possédés, pas selon le mode de déplacement.'],
      },
      {
        niveau: 3,
        enonce: 'Le scorpion a 8 pattes et pas de colonne vertébrale. Le criquet a 6 pattes. Faut-il les mettre dans le même groupe ? Justifie.',
        reponse: { type: 'libre' },
        corrige: ['Tous deux sont des invertébrés à pattes articulées.', 'Mais le nombre de pattes diffère : 8 pattes = **arachnides** (comme l’araignée), 6 pattes = **insectes**.', 'Ils appartiennent donc à deux groupes différents.'],
      },
    ],
    questions: [
      { question: 'Pourquoi le classement selon l’utilité (animaux utiles / nuisibles) n’est-il pas scientifique ?', reponse: 'Il dépend du point de vue de l’Homme et change selon les personnes ; un classement scientifique repose sur des caractères que chacun peut observer.' },
      { question: 'Quels végétaux n’ont ni fleurs ni graines ?', reponse: 'Par exemple les mousses et les fougères (et les algues, qui n’ont pas non plus de racines).' },
    ],
    quiz: [
      { question: 'L’araignée est…', options: ['un insecte', 'un arachnide', 'un vertébré', 'un reptile'], correct: 1, explication: '8 pattes et pas de colonne vertébrale : arachnide.' },
      { question: 'La grenouille appartient aux…', options: ['reptiles', 'amphibiens', 'poissons', 'mammifères'], correct: 1, explication: 'Peau nue et humide, vie entre l’eau et la terre : amphibien.' },
    ],
  },
  'svt-6e:L3': {
    cours: [
      methode(4, `**Méthode pour écrire une chaîne alimentaire** :
1. on commence toujours par un **végétal vert** (producteur) ;
2. on écrit ensuite le mangeur, puis le mangeur du mangeur ;
3. la flèche « → » se lit « **est mangé par** » : elle va du mangé vers le mangeur.

Un **réseau alimentaire** relie plusieurs chaînes qui ont des êtres vivants en commun.

**Méthode pour prévoir l'effet d'une disparition** : on cherche dans le réseau ce que mangeait l'être disparu (ses proies risquent d'augmenter) et qui le mangeait (ses prédateurs perdent une source de nourriture).

**Erreurs fréquentes** : flèche dans le mauvais sens (« mange ») ; chaîne qui ne commence pas par un végétal ; oublier les décomposeurs (champignons, bactéries) qui recyclent la matière des êtres morts.`),
    ],
    exemples: [
      {
        titre: 'Prévoir l’effet de la chasse',
        enonce: 'Dans un réseau : herbe → criquet → poule ; herbe → criquet → lézard → serpent ; mil → rat → serpent. On tue tous les serpents. Que peut-il se passer ?',
        etapes: [
          'Le serpent mange le lézard et le rat.',
          'Sans serpents, les rats et les lézards sont moins mangés : leur nombre peut augmenter.',
          'Plus de rats mangent plus de mil ; plus de lézards mangent plus de criquets.',
        ],
        conclusion: 'Supprimer un maillon modifie tout le réseau : ici, les récoltes de mil risquent de souffrir.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Dans la chaîne feuille → chenille → oiseau, qui est le producteur ?',
        reponse: { type: 'choix', options: ['la feuille', 'la chenille', 'l’oiseau'], correct: 0 },
        corrige: ['Le producteur est le végétal vert, qui fabrique sa propre matière : **la feuille** (de la plante).'],
      },
      {
        niveau: 2,
        enonce: 'Corrige la chaîne écrite par un élève : « chat → souris → graines ».',
        reponse: { type: 'libre' },
        corrige: ['La flèche se lit « est mangé par » : elle part du mangé.', 'Chaîne correcte : **graines → souris → chat**.', 'Elle commence bien par un végétal.'],
      },
      {
        niveau: 3,
        enonce: 'Dans une mare, on observe (données fictives) 100 têtards, 20 poissons carnivores et 2 hérons. Explique pourquoi il y a moins d’animaux à chaque maillon.',
        reponse: { type: 'libre' },
        corrige: ['Chaque mangeur doit consommer beaucoup de proies pour vivre.', 'Une grande partie de la matière mangée sert à vivre (bouger, respirer) et ne passe pas au maillon suivant.', 'Il faut donc beaucoup de têtards pour nourrir peu de poissons, et beaucoup de poissons pour nourrir peu de hérons.'],
      },
    ],
    questions: [
      { question: 'Quel est le rôle des décomposeurs ?', reponse: 'Ils transforment la matière des êtres morts et des déchets en éléments minéraux réutilisés par les végétaux verts.' },
      { question: 'Qu’est-ce que la compétition entre deux êtres vivants ?', reponse: 'Deux êtres vivants qui ont besoin de la même ressource (nourriture, eau, lumière) dans un même milieu.' },
    ],
    quiz: [
      { question: 'La flèche d’une chaîne alimentaire signifie…', options: ['mange', 'est mangé par', 'vit avec', 'produit'], correct: 1, explication: 'Elle va du mangé vers le mangeur.' },
      { question: 'Toute chaîne alimentaire commence par…', options: ['un carnivore', 'un herbivore', 'un végétal vert', 'un décomposeur'], correct: 2, explication: 'Le végétal vert produit la matière dont dépendent tous les autres.' },
    ],
  },
  'svt-6e:L4': {
    cours: [
      methode(5, `**Méthode du test à l'eau iodée sur une feuille** :
1. on décolore la feuille (par exemple dans de l'alcool chaud, au bain-marie, sous la surveillance du professeur) pour enlever la chlorophylle qui masque la couleur ;
2. on la rince, puis on la recouvre d'**eau iodée** ;
3. une coloration **bleu-noir** indique la présence d'**amidon** ; une coloration jaune-brun (couleur de l'eau iodée) indique qu'il n'y en a pas.

**Raisonnement expérimental** : on compare toujours avec un **témoin** qui ne diffère que par un seul facteur (lumière, chlorophylle…).

**Erreurs fréquentes** : conclure sans témoin ; dire que la plante « mange » le sol (elle y puise de l'eau et des sels minéraux, mais fabrique sa matière à la lumière) ; oublier que seules les parties **vertes et éclairées** fabriquent de l'amidon.`),
    ],
    exemples: [
      {
        titre: 'Interpréter un cache sur une feuille',
        enonce: 'On couvre une partie d’une feuille avec un cache opaque pendant deux jours d’ensoleillement, puis on fait le test à l’eau iodée. La partie cachée reste jaune-brun, le reste devient bleu-noir.',
        etapes: [
          'Les deux parties de la même feuille ont de la chlorophylle : seule la lumière diffère.',
          'Partie éclairée : bleu-noir, donc amidon présent.',
          'Partie cachée : pas d’amidon.',
        ],
        conclusion: 'La feuille verte ne fabrique de l’amidon qu’à la lumière.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Avant le test à l’eau iodée, pourquoi décolore-t-on la feuille ?',
        reponse: { type: 'libre' },
        corrige: ['La chlorophylle verte masquerait la couleur prise par l’eau iodée.', 'En la retirant, on voit clairement si la feuille devient bleu-noir (amidon) ou reste jaune-brun.'],
      },
      {
        niveau: 2,
        enonce: 'Un champignon n’a pas de chlorophylle. Est-il autotrophe ou hétérotrophe ?',
        reponse: { type: 'choix', options: ['autotrophe', 'hétérotrophe'], correct: 1 },
        corrige: ['Sans chlorophylle, il ne peut pas fabriquer sa matière à partir de la lumière, de l’eau, du dioxyde de carbone et des sels minéraux.', 'Il se nourrit de matière déjà fabriquée par d’autres êtres vivants : il est **hétérotrophe**.'],
      },
      {
        niveau: 3,
        enonce: 'On veut prouver que la feuille a besoin de dioxyde de carbone pour fabriquer de l’amidon. Propose une expérience avec un témoin.',
        reponse: { type: 'libre' },
        corrige: ['Deux plantes identiques, privées d’amidon à l’obscurité, puis placées à la lumière sous deux cloches.', 'Cloche 1 : avec une substance qui absorbe le dioxyde de carbone de l’air. Cloche 2 (témoin) : sans cette substance.', 'Après quelques heures, test à l’eau iodée : si seule la plante témoin devient bleu-noir, le dioxyde de carbone est nécessaire.'],
      },
    ],
    questions: [
      { question: 'D’où vient la matière d’un grand arbre ?', reponse: 'Surtout du dioxyde de carbone de l’air et de l’eau, transformés à la lumière par les feuilles vertes, avec un peu de sels minéraux du sol.' },
      { question: 'Pourquoi dit-on que les végétaux verts sont à la base de la vie ?', reponse: 'Ils fabriquent la matière dont se nourrissent directement ou indirectement tous les autres êtres vivants, et ils rejettent du dioxygène à la lumière.' },
    ],
    quiz: [
      { question: 'L’eau iodée devient bleu-noir en présence…', options: ['d’eau', 'd’amidon', 'de sel', 'de chlorophylle'], correct: 1, explication: 'C’est le test caractéristique de l’amidon.' },
      { question: 'Un être vivant qui fabrique sa propre matière est…', options: ['hétérotrophe', 'autotrophe', 'décomposeur', 'consommateur'], correct: 1, explication: 'Autotrophe : « qui se nourrit par lui-même ».' },
    ],
  },
  'svt-6e:L5': {
    cours: [
      methode(5, `**Méthode pour comparer deux techniques de production** : on compare des parcelles (ou des élevages) **identiques sauf sur un seul point** (l'engrais, l'arrosage, la race…), on mesure la production de chacun et on calcule l'écart.

**Exemple de calcul** (données fictives) : une parcelle sans engrais donne 50 kg de mil, une parcelle avec fumier en donne 80 kg. Gain : 80 − 50 = 30 kg.

**Erreurs fréquentes** :
- comparer deux parcelles qui diffèrent par plusieurs facteurs (sol, eau ET engrais) : on ne peut alors pas savoir lequel agit ;
- croire que « plus d'engrais = toujours plus de récolte » : un excès abîme le sol, pollue l'eau et coûte cher ;
- oublier les précautions avec les produits chimiques (gants, dosage, stockage hors de portée des enfants).`),
    ],
    exemples: [
      {
        titre: 'Lire un essai d’amélioration',
        enonce: 'Données fictives : parcelle A sans arrosage → 30 kg de tomates ; parcelle B arrosée au goutte-à-goutte → 75 kg. Les deux ont le même sol et le même engrais. Que conclure ?',
        etapes: [
          'Un seul facteur change : l’arrosage.',
          'Gain : 75 − 30 = 45 kg.',
          '75 : 30 = 2,5 : la récolte est 2,5 fois plus grande.',
        ],
        conclusion: 'Dans cet essai, l’irrigation améliore nettement la production.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le fumier est-il un engrais organique ou minéral ?',
        reponse: { type: 'choix', options: ['organique', 'minéral'], correct: 0 },
        corrige: ['Le fumier provient d’excréments d’animaux et de paille : c’est un engrais **organique**.'],
      },
      {
        niveau: 2,
        enonce: 'Données fictives : un poulailler de poules locales donne 60 œufs par semaine ; un poulailler identique de poules améliorées en donne 150. Combien d’œufs de plus par semaine ?',
        reponse: { type: 'nombre', valeur: 90 },
        corrige: ['Écart : 150 − 60 = **90 œufs**.', 'Seule la race diffère (même poulailler, même nourriture) : l’écart vient de la sélection.'],
      },
      {
        niveau: 3,
        enonce: 'Un paysan veut savoir si l’engrais améliore son mil. Il met de l’engrais dans un champ près du marigot et rien dans un champ sur la colline. Pourquoi son essai ne permet-il pas de conclure ? Propose un meilleur essai.',
        reponse: { type: 'libre' },
        corrige: ['Les deux champs diffèrent par l’engrais, mais aussi par l’eau disponible et peut-être le sol.', 'On ne sait pas quel facteur explique la différence.', 'Meilleur essai : deux parcelles voisines, même sol, même semence, même arrosage ; seule l’une reçoit l’engrais.'],
      },
    ],
    questions: [
      { question: 'Qu’est-ce que la sélection chez les animaux d’élevage ?', reponse: 'Choisir pour la reproduction les animaux qui ont les caractères recherchés (plus de lait, plus de viande, résistance), afin que leurs petits les aient aussi.' },
      { question: 'Pourquoi un excès d’engrais est-il dangereux ?', reponse: 'Il peut abîmer le sol, polluer les puits et les cours d’eau, et coûte de l’argent sans augmenter la récolte.' },
    ],
    quiz: [
      { question: 'Pour comparer deux techniques, on change…', options: ['tous les facteurs', 'un seul facteur', 'aucun facteur'], correct: 1, explication: 'Sinon on ne sait pas lequel est responsable de la différence.' },
      { question: 'Le goutte-à-goutte est une technique…', options: ['d’irrigation', 'de sélection', 'de traitement des animaux'], correct: 0, explication: 'Il apporte l’eau aux racines en économisant l’eau.' },
    ],
  },
  'svt-6e:L6': {
    cours: [
      methode(4, `**Méthode pour décrire un mode de déplacement** : on observe le **milieu** (air, eau, sol), les **organes** utilisés (pattes, ailes, nageoires, corps entier) et le **mouvement** (marche, course, saut, vol, nage, reptation).

**Méthode pour comparer des membres** : on repère les trois segments (bras, avant-bras, main chez l'Homme ; mêmes segments chez les autres vertébrés) et on regarde ce qui change : longueur, nombre de doigts, partie qui touche le sol.

**Erreurs fréquentes** : dire que le serpent « marche » (il rampe : reptation) ; croire que l'aile de l'oiseau n'a pas d'os ; oublier que la forme du corps est adaptée au milieu (corps fuselé des poissons, os légers des oiseaux).`),
    ],
    exemples: [
      {
        titre: 'Comparer l’aile et le bras',
        enonce: 'Compare le membre antérieur de l’Homme et l’aile d’un oiseau.',
        etapes: [
          'Les deux ont les mêmes segments : un os du bras, deux os de l’avant-bras, des os de la main.',
          'Chez l’oiseau, la main est réduite et porte les grandes plumes.',
          'Le même plan d’organisation est adapté à deux usages différents : saisir et voler.',
        ],
        conclusion: 'Les vertébrés ont des membres construits sur le même plan, adaptés à leur mode de déplacement.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Comment appelle-t-on le déplacement d’un poisson ?',
        reponse: { type: 'choix', options: ['la reptation', 'la nage', 'le vol', 'la marche'], correct: 1 },
        corrige: ['Le poisson se déplace dans l’eau à l’aide de ses nageoires et de sa queue : c’est la **nage**.'],
      },
      {
        niveau: 2,
        enonce: 'Cite deux caractères du corps d’un poisson adaptés à la vie dans l’eau.',
        reponse: { type: 'libre' },
        corrige: ['Un corps fuselé (en forme de fuseau) qui glisse dans l’eau.', 'Des nageoires et une queue qui propulsent et dirigent.', 'Des écailles lisses recouvertes de mucus.'],
      },
      {
        niveau: 3,
        enonce: 'Le cheval court sur l’extrémité d’un seul doigt (sabot), l’Homme marche sur toute la plante du pied. Lequel de ces modes est adapté à la course rapide ? Explique.',
        reponse: { type: 'libre' },
        corrige: ['En marchant sur le bout du doigt, le cheval allonge son membre.', 'Un membre plus long donne des foulées plus grandes : c’est une adaptation à la **course rapide**.', 'L’appui sur toute la plante du pied donne plutôt de la stabilité.'],
      },
    ],
    questions: [
      { question: 'Le pingouin et le manchot ont des ailes. Les utilisent-ils tous pour voler ?', reponse: 'Non : le manchot ne vole pas, il utilise ses ailes comme des nageoires pour nager.' },
      { question: 'Quels segments retrouve-t-on dans un membre de vertébré ?', reponse: 'Trois segments : bras (ou cuisse), avant-bras (ou jambe), main (ou pied).' },
    ],
    quiz: [
      { question: 'Le serpent se déplace par…', options: ['marche', 'reptation', 'saut', 'vol'], correct: 1, explication: 'Il rampe en ondulant son corps : reptation.' },
      { question: 'Les os des oiseaux sont…', options: ['pleins et lourds', 'creux et légers', 'absents'], correct: 1, explication: 'Des os creux allègent l’oiseau : adaptation au vol.' },
    ],
  },
  'svt-6e:L7': {
    cours: [
      methode(5, `**Méthode pour réaliser une préparation microscopique** :
1. on dépose une goutte d'eau sur une lame propre ;
2. on y place un fragment **très fin** (par exemple l'épiderme d'oignon) bien étalé ;
3. on ajoute si besoin une goutte de colorant ;
4. on pose la lamelle en biais pour éviter les bulles d'air.

**Méthode pour observer** : on commence toujours avec le **plus faible grossissement**, on met au point avec la grosse vis, puis la vis fine ; on passe ensuite à un objectif plus fort.

**Calcul du grossissement** : grossissement = grossissement de l'oculaire × grossissement de l'objectif (×10 et ×40 → ×400).

**Erreurs fréquentes** : prendre une bulle d'air pour une cellule ; utiliser un fragment trop épais (la lumière ne passe pas) ; commencer au fort grossissement.`),
    ],
    exemples: [
      {
        titre: 'Calculer la taille réelle',
        enonce: 'Au grossissement ×400, une cellule paraît mesurer 40 mm sur un dessin à l’échelle de l’image. Quelle est sa taille réelle ?',
        etapes: [
          'Taille réelle = taille observée : grossissement.',
          '40 : 400 = 0,1 ; la cellule mesure donc 0,1 mm.',
          '0,1 mm = 100 µm (1 mm = 1 000 µm).',
        ],
        conclusion: 'La cellule mesure réellement 0,1 mm, soit 100 µm.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Avec un oculaire ×10 et un objectif ×10, quel est le grossissement ?',
        reponse: { type: 'nombre', valeur: 100 },
        corrige: ['Grossissement = 10 × 10 = **100** (×100).'],
      },
      {
        niveau: 2,
        enonce: 'Combien de micromètres (µm) y a-t-il dans 1 mm ?',
        reponse: { type: 'nombre', valeur: 1000, unite: 'µm' },
        corrige: ['1 mm = **1 000 µm**.', 'Le micromètre est l’unité adaptée à la taille des cellules.'],
      },
      {
        niveau: 3,
        enonce: 'Une cellule d’épiderme d’oignon (valeur fictive pour l’exercice) mesure 0,25 mm de long. Au grossissement ×40, quelle longueur aura-t-elle sur l’image, en mm ?',
        reponse: { type: 'nombre', valeur: 10, unite: 'mm' },
        corrige: ['Taille sur l’image = taille réelle × grossissement.', '0,25 × 40 = **10 mm**.'],
      },
    ],
    questions: [
      { question: 'Quelles parties retrouve-t-on dans toutes les cellules observées en 6e ?', reponse: 'Une membrane qui limite la cellule, du cytoplasme et un noyau.' },
      { question: 'Qu’ont en plus les cellules végétales ?', reponse: 'Une paroi rigide autour de la membrane (et souvent des chloroplastes verts dans les parties vertes).' },
    ],
    quiz: [
      { question: 'On commence l’observation au microscope avec…', options: ['le plus fort grossissement', 'le plus faible grossissement', 'n’importe lequel'], correct: 1, explication: 'On repère d’abord la zone au faible grossissement, puis on agrandit.' },
      { question: 'Oculaire ×10 et objectif ×40 donnent…', options: ['×50', '×400', '×4', '×30'], correct: 1, explication: '10 × 40 = 400.' },
    ],
  },
  'svt-6e:L8': {
    cours: [
      methode(5, `**Méthode pour tester une condition de germination** :
1. on formule une **hypothèse** (« les graines ont besoin d'eau pour germer ») ;
2. on prépare un **lot témoin** (toutes les conditions réunies : eau, air, chaleur convenable) et un **lot test** qui ne diffère que par la condition étudiée (ici, sans eau) ;
3. on met le même nombre de graines dans chaque lot et on compte les graines germées après quelques jours ;
4. on conclut en comparant.

**Pourcentage de germination** = nombre de graines germées : nombre de graines semées × 100.

**Erreurs fréquentes** : changer deux conditions à la fois ; utiliser un seul lot sans témoin ; conclure avec trop peu de graines (une graine peut être morte).`),
    ],
    exemples: [
      {
        titre: 'Calculer un pourcentage de germination',
        enonce: 'Données fictives : sur 20 graines de niébé placées sur du coton humide, 17 germent. Calcule le pourcentage de germination.',
        etapes: [
          'Pourcentage = 17 : 20 × 100.',
          '17 : 20 = 0,85.',
          '0,85 × 100 = 85.',
        ],
        conclusion: '85 % des graines ont germé.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Cite les trois conditions extérieures nécessaires à la germination.',
        reponse: { type: 'libre' },
        corrige: ['L’**eau**, l’**air** (le dioxygène) et une **température** convenable.', 'Il faut aussi que la graine soit vivante et mûre (condition interne).'],
      },
      {
        niveau: 2,
        enonce: 'Données fictives : sur 40 graines de mil semées, 30 germent. Quel est le pourcentage de germination ?',
        reponse: { type: 'nombre', valeur: 75, unite: '%' },
        corrige: ['30 : 40 = 0,75.', '0,75 × 100 = **75 %**.'],
      },
      {
        niveau: 3,
        enonce: 'Lot A : graines sur coton humide à 25 °C. Lot B : graines sur coton humide au réfrigérateur (4 °C). Seul le lot A germe. Que peut-on conclure ? Pourquoi le lot A est-il indispensable ?',
        reponse: { type: 'libre' },
        corrige: ['Les deux lots ne diffèrent que par la température : une température trop basse empêche la germination de ces graines.', 'Le lot A est le **témoin** : il montre que les graines étaient capables de germer. Sans lui, on pourrait croire que les graines étaient mortes.'],
      },
    ],
    questions: [
      { question: 'À quoi servent les cotylédons d’une graine de haricot ?', reponse: 'Ils contiennent les réserves nutritives qui nourrissent la plantule au début de la germination.' },
      { question: 'Cite un moyen d’obtenir une nouvelle plante sans graine.', reponse: 'Le bouturage (par exemple un morceau de tige de manioc planté en terre) ou le marcottage.' },
    ],
    quiz: [
      { question: 'Le lot témoin d’une expérience…', options: ['réunit toutes les conditions', 'ne reçoit rien', 'est jeté'], correct: 0, explication: 'Il sert de référence pour comparer.' },
      { question: 'La première partie de la plantule à sortir de la graine est…', options: ['la tigelle', 'la radicule', 'la feuille'], correct: 1, explication: 'La radicule sort la première et deviendra la racine.' },
    ],
  },
  'svt-6e:L9': {
    cours: [
      methode(5, `**Méthode pour expliquer une maladie transmissible** : on répond toujours à quatre questions :
1. **Quels signes ?** (fièvre, frissons, sueurs, maux de tête… pour le paludisme) ;
2. **Quel agent pathogène ?** (le *Plasmodium*, un être vivant microscopique) ;
3. **Comment se transmet-il ?** (par la piqûre d'un moustique anophèle femelle infecté) ;
4. **Comment l'éviter ?** (agir sur le vecteur et se protéger des piqûres).

**Agir sur chaque étape** : supprimer les eaux stagnantes (larves), dormir sous moustiquaire imprégnée (piqûres), consulter vite en cas de fièvre (soins, test de diagnostic).

**Erreurs fréquentes** : croire que le paludisme s'attrape en buvant de l'eau sale ou en touchant un malade ; confondre le vecteur (le moustique) et l'agent pathogène (le *Plasmodium*) ; se soigner sans test ni avis d'un agent de santé.`),
    ],
    exemples: [
      {
        titre: 'Relier une mesure de prévention au cycle',
        enonce: 'Pourquoi vider les vieux pneus et les boîtes qui retiennent l’eau de pluie aide-t-il à lutter contre le paludisme ?',
        etapes: [
          'Les moustiques pondent leurs œufs dans les eaux stagnantes.',
          'Les larves et les nymphes vivent dans l’eau avant de devenir adultes.',
          'Sans eau stagnante, moins de larves deviennent des moustiques adultes.',
        ],
        conclusion: 'Moins de moustiques, donc moins de piqûres et moins de transmission.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le moustique est-il l’agent pathogène ou le vecteur du paludisme ?',
        reponse: { type: 'choix', options: ['l’agent pathogène', 'le vecteur'], correct: 1 },
        corrige: ['L’agent pathogène est le *Plasmodium*, qui provoque la maladie.', 'Le moustique le transporte d’une personne à l’autre : c’est le **vecteur**.'],
      },
      {
        niveau: 2,
        enonce: 'Pourquoi les cas de paludisme augmentent-ils souvent pendant et après la saison des pluies ?',
        reponse: { type: 'libre' },
        corrige: ['Les pluies créent des flaques et des mares où les moustiques pondent.', 'Plus de larves donnent plus de moustiques adultes, donc plus de piqûres et de transmission.'],
      },
      {
        niveau: 3,
        enonce: 'Propose trois actions, chacune agissant sur une étape différente (larves, piqûres, malade), pour réduire le paludisme dans un quartier.',
        reponse: { type: 'libre' },
        corrige: ['Larves : supprimer ou couvrir les eaux stagnantes (récipients, pneus, caniveaux bouchés).', 'Piqûres : dormir sous moustiquaire imprégnée, porter des vêtements couvrants le soir.', 'Malade : consulter rapidement un agent de santé en cas de fièvre pour un test et un traitement, ce qui limite aussi la transmission.'],
      },
    ],
    questions: [
      { question: 'Seuls certains moustiques transmettent le paludisme. Lesquels ?', reponse: 'Les anophèles femelles infectées par le *Plasmodium* (ce sont les femelles qui piquent pour se nourrir de sang).' },
      { question: 'Pourquoi faut-il consulter dès les premiers signes ?', reponse: 'Le paludisme peut devenir grave rapidement, surtout chez les jeunes enfants et les femmes enceintes ; un test permet de confirmer et de soigner tôt.' },
    ],
    quiz: [
      { question: 'L’agent pathogène du paludisme est…', options: ['un ver', 'le Plasmodium', 'une bactérie du choléra', 'le moustique'], correct: 1, explication: 'Le Plasmodium est un être vivant microscopique transmis par le moustique.' },
      { question: 'La moustiquaire imprégnée agit sur…', options: ['les larves', 'les piqûres', 'l’eau de boisson'], correct: 1, explication: 'Elle empêche les piqûres pendant le sommeil et tue ou repousse les moustiques.' },
    ],
  },
  'svt-6e:L10': {
    cours: [
      methode(5, `**Méthode pour raisonner sur l'ascaridiase** (même plan que pour toute maladie) :
1. **Signes** : maux de ventre, fatigue, amaigrissement, parfois vers rejetés dans les selles ;
2. **Agent pathogène** : l'**ascaris**, un ver rond qui vit dans l'intestin ;
3. **Transmission** : les œufs sont rejetés avec les selles ; on s'infeste en **avalant des œufs** (mains sales, légumes mal lavés, eau souillée) ;
4. **Prévention** : utiliser des latrines, se laver les mains au savon, laver les fruits et légumes à l'eau propre ; un traitement vermifuge est donné par les agents de santé.

**Erreurs fréquentes** : croire qu'on attrape l'ascaridiase en mangeant du sucre ; penser que le ver passe directement d'une personne à l'autre par contact (il faut avaler des œufs) ; oublier que les œufs résistent longtemps dans le sol.`),
    ],
    exemples: [
      {
        titre: 'Suivre le chemin des œufs',
        enonce: 'Explique comment un enfant qui joue dans la terre près d’un endroit où l’on défèque en plein air peut s’infester.',
        etapes: [
          'Les selles d’une personne infestée contiennent des œufs d’ascaris.',
          'Les œufs se retrouvent dans la terre et y restent longtemps.',
          'L’enfant a de la terre sur les mains, puis mange sans se laver les mains : il avale des œufs.',
          'Dans son intestin, les œufs donnent des larves qui deviennent des vers adultes.',
        ],
        conclusion: 'Latrines et lavage des mains coupent ce chemin.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Par quelle voie s’infeste-t-on par l’ascaris ?',
        reponse: { type: 'choix', options: ['une piqûre d’insecte', 'en avalant des œufs', 'en respirant'], correct: 1 },
        corrige: ['On s’infeste en **avalant des œufs** présents sur des mains sales, des aliments ou dans l’eau souillés.'],
      },
      {
        niveau: 2,
        enonce: 'Pourquoi l’usage de latrines protège-t-il tout le village, et pas seulement la personne qui les utilise ?',
        reponse: { type: 'libre' },
        corrige: ['Les selles restent dans la latrine au lieu de se répandre dans le sol et l’eau.', 'Les œufs d’ascaris ne contaminent plus les champs, les cours et les puits : tout le monde est moins exposé.'],
      },
      {
        niveau: 3,
        enonce: 'Données fictives : dans une école, 40 élèves sur 200 sont infestés. Calcule le pourcentage d’élèves infestés, puis propose deux mesures pour l’école.',
        reponse: { type: 'nombre', valeur: 20, unite: '%' },
        corrige: ['40 : 200 × 100 = **20 %**.', 'Mesures : installer des points de lavage des mains avec du savon près des latrines et de la cantine ; faire passer les agents de santé pour un traitement vermifuge et une sensibilisation.'],
      },
    ],
    questions: [
      { question: 'Pourquoi faut-il laver à l’eau propre les légumes mangés crus ?', reponse: 'Ils peuvent porter des œufs d’ascaris venus d’un sol ou d’une eau d’arrosage souillés.' },
      { question: 'L’ascaris est-il visible à l’œil nu ?', reponse: 'Le ver adulte oui (il est long de plusieurs centimètres) ; ses œufs, eux, sont microscopiques.' },
    ],
    quiz: [
      { question: 'L’ascaris adulte vit…', options: ['dans le sang', 'dans l’intestin', 'dans les poumons seulement', 'sur la peau'], correct: 1, explication: 'Le ver adulte vit dans l’intestin grêle.' },
      { question: 'Le geste le plus simple pour se protéger est…', options: ['se laver les mains au savon', 'dormir sous moustiquaire', 'boire beaucoup'], correct: 0, explication: 'Il retire les œufs des mains avant de manger.' },
    ],
  },
  'svt-6e:L11': {
    cours: [
      methode(5, `**Méthode pour raisonner sur le choléra** :
1. **Signes** : diarrhée très abondante, souvent vomissements, ce qui entraîne une **déshydratation** rapide qui peut être mortelle sans soins ;
2. **Agent pathogène** : le **vibrion cholérique**, une bactérie ;
3. **Transmission** : en buvant de l'eau ou en mangeant des aliments **souillés par les selles** de malades ;
4. **Prévention et soins** : boire de l'eau potable (traitée ou bouillie), se laver les mains au savon, bien cuire les aliments, utiliser des latrines ; en cas de diarrhée, réhydrater (solution de réhydratation orale) et aller vite au centre de santé.

**Erreurs fréquentes** : arrêter de boire quand on a la diarrhée (au contraire, il faut réhydrater) ; croire qu'une eau claire est forcément potable ; confondre le vibrion (bactérie) avec un moustique ou un ver.`),
    ],
    exemples: [
      {
        titre: 'Comprendre une épidémie',
        enonce: 'Après de fortes pluies, des latrines débordent dans un quartier et plusieurs familles puisent dans le même puits non protégé. Des cas de choléra apparaissent. Explique.',
        etapes: [
          'Les selles d’un malade contiennent des vibrions.',
          'Les eaux de pluie entraînent les selles vers le puits.',
          'Les familles boivent l’eau souillée et avalent des vibrions.',
          'Beaucoup de personnes tombent malades en peu de temps : c’est une épidémie.',
        ],
        conclusion: 'Protéger les puits et traiter l’eau de boisson coupe la transmission.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Le vibrion cholérique est…',
        reponse: { type: 'choix', options: ['un ver', 'une bactérie', 'un moustique', 'une plante'], correct: 1 },
        corrige: ['Le vibrion cholérique est une **bactérie**, visible seulement au microscope.'],
      },
      {
        niveau: 2,
        enonce: 'Pourquoi faut-il faire boire un malade du choléra alors qu’il a la diarrhée ?',
        reponse: { type: 'libre' },
        corrige: ['La diarrhée fait perdre beaucoup d’eau et de sels minéraux.', 'Sans réhydratation, le corps se déshydrate et cela peut être mortel.', 'On fait boire une solution de réhydratation orale et on l’amène au centre de santé.'],
      },
      {
        niveau: 3,
        enonce: 'Classe ces gestes selon qu’ils empêchent les vibrions d’arriver dans la bouche ou qu’ils soignent : laver les mains au savon, boire une solution de réhydratation, faire bouillir l’eau, bien cuire le poisson, aller au centre de santé.',
        reponse: { type: 'libre' },
        corrige: ['Empêcher l’entrée des vibrions : laver les mains au savon, faire bouillir l’eau, bien cuire le poisson.', 'Soigner : boire une solution de réhydratation, aller au centre de santé.'],
      },
    ],
    questions: [
      { question: 'Une eau claire est-elle toujours potable ?', reponse: 'Non : les bactéries sont invisibles à l’œil nu. Une eau claire peut contenir des vibrions.' },
      { question: 'Pourquoi le choléra est-il une maladie « des mains sales » ?', reponse: 'Les vibrions passent des selles à la bouche, souvent par des mains non lavées qui touchent les aliments.' },
    ],
    quiz: [
      { question: 'Le principal danger du choléra est…', options: ['la fièvre', 'la déshydratation', 'la toux', 'une plaie'], correct: 1, explication: 'La diarrhée massive vide le corps de son eau.' },
      { question: 'Pour rendre une eau douteuse plus sûre, on peut…', options: ['la faire bouillir', 'la laisser au soleil une minute', 'y ajouter du sucre'], correct: 0, explication: 'L’ébullition tue les microbes.' },
    ],
  },
  'svt-6e:L12': {
    cours: [
      methode(5, `**Méthode pour décrire un paysage (à partir d'une photo ou sur le terrain)** :
1. on repère les **plans** : premier plan (le plus proche, en bas), second plan, arrière-plan ;
2. on décrit le **relief** (plat, colline, falaise, dune, vallée), l'**eau** (fleuve, mer, mare), la **végétation** et les **aménagements humains** ;
3. on réalise un **croquis** simple avec une légende ;
4. on cherche les **agents d'érosion** qui ont pu façonner le paysage (eau, vent, variations de température, êtres vivants, Homme).

**Comparer deux photos d'un même lieu à des dates différentes** permet de mettre en évidence l'érosion (recul d'une côte, ravines…).

**Erreurs fréquentes** : dessiner tous les détails au lieu des grands éléments ; oublier la légende ; croire qu'un paysage ne change jamais (il change, parfois lentement).`),
    ],
    exemples: [
      {
        titre: 'Expliquer la formation d’une ravine',
        enonce: 'Sur un terrain en pente sans végétation, un sillon profond s’est creusé après plusieurs saisons des pluies. Explique.',
        etapes: [
          'L’eau de pluie ruisselle le long de la pente.',
          'Sans racines pour retenir le sol, l’eau arrache et transporte les particules de terre.',
          'Le sillon se creuse un peu plus à chaque pluie : c’est une ravine.',
        ],
        conclusion: 'L’eau de ruissellement est un agent d’érosion ; la végétation protège le sol.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quel agent d’érosion creuse les ravines sur les pentes ?',
        reponse: { type: 'choix', options: ['le vent', 'l’eau de ruissellement', 'la chaleur'], correct: 1 },
        corrige: ['L’eau qui ruisselle sur la pente arrache et transporte le sol : **l’eau de ruissellement**.'],
      },
      {
        niveau: 2,
        enonce: 'Pourquoi planter des arbres en bordure de champs (brise-vent) limite-t-il l’érosion par le vent ?',
        reponse: { type: 'libre' },
        corrige: ['Les arbres freinent le vent : il emporte moins de particules de sol.', 'Leurs racines retiennent la terre et leurs feuilles mortes enrichissent le sol.'],
      },
      {
        niveau: 3,
        enonce: 'Données fictives : une falaise côtière recule de 0,5 m par an. De combien de mètres aura-t-elle reculé en 30 ans si le rythme reste le même ? Cite un agent d’érosion responsable.',
        reponse: { type: 'nombre', valeur: 15, unite: 'm' },
        corrige: ['30 × 0,5 = **15 m**.', 'Agent : les vagues de la mer, qui sapent le pied de la falaise (aidées par la pluie et le vent).'],
      },
    ],
    questions: [
      { question: 'Une roche tendre et une roche dure sont soumises à la même pluie. Laquelle s’use le plus vite ?', reponse: 'La roche tendre : elle est plus facilement désagrégée et emportée.' },
      { question: 'Cite deux actions humaines qui accélèrent l’érosion.', reponse: 'Couper les arbres et la végétation (déboisement), et prélever le sable des plages ou des dunes.' },
    ],
    quiz: [
      { question: 'Dans un croquis de paysage, le premier plan est…', options: ['en haut', 'en bas', 'au centre'], correct: 1, explication: 'Le premier plan, le plus proche, est en bas de l’image.' },
      { question: 'Les dunes de sable sont façonnées principalement par…', options: ['le vent', 'les êtres vivants', 'la chaleur seule'], correct: 0, explication: 'Le vent déplace et accumule le sable.' },
    ],
  },
};

export default COMPLEMENTS_SVT_6E;
