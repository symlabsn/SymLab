// SVT 3e, L9 : Un autre exemple de spécificité immunologique : les groupes sanguins. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(9, 'Un autre exemple de spécificité immunologique : les groupes sanguins', 'Le bon sang pour le bon malade', {
  objectifs: [
    'Raconter comment Karl Landsteiner a découvert les groupes sanguins.',
    'Associer à chaque groupe A, B, AB et O ses antigènes et ses anticorps.',
    'Interpréter un test d’agglutination pour trouver un groupe sanguin.',
    'Reconnaître une transfusion compatible et une transfusion dangereuse.',
    'Expliquer le système rhésus et tracer le schéma des transfusions possibles.',
  ],
  prerequis: ['Antigène, anticorps, agglutination et spécificité (L7).', 'Les constituants du sang : plasma, globules rouges, globules blancs, plaquettes (4e).', 'Lire un tableau à double entrée.'],
  cours: [
    section('1. Une énigme de médecins', `Un accident, un accouchement difficile, une opération : le malade perd beaucoup de sang. Il faut lui en redonner. C’est la **transfusion sanguine** : une personne, le **donneur**, donne son sang à une autre, le **receveur**.

Au XIXe siècle, des médecins essaient. Parfois, le malade est sauvé. Parfois, il meurt en quelques heures, avec de la fièvre et des douleurs. Personne ne sait pourquoi.

**La découverte.** En **1900** et **1901**, à Vienne, en Autriche, le médecin **Karl Landsteiner** étudie le sang de personnes de son laboratoire, toutes en bonne santé.
1. Il sépare chaque sang en deux parties : le **sérum**, jaune, et les **globules rouges**, ou **hématies**.
2. Il mélange le sérum d’une personne avec les globules rouges d’une autre.
3. Il regarde : le mélange reste uniforme, ou bien les globules se collent en **amas**. C’est l’**agglutination**.

Il recommence avec toutes les paires possibles, et range les résultats dans un tableau. Il distingue trois groupes. Un quatrième, plus rare, est trouvé en **1902** par deux médecins de la même ville. Landsteiner reçoit le prix Nobel en **1930**.

> Tous les sangs humains ne se ressemblent pas : il existe des **groupes sanguins**.`),
    section('2. Des mélanges à l’idée de groupe', `Voici les résultats pour cinq personnes. Le signe **+** montre une agglutination.

| | Globules 1 | Globules 2 | Globules 3 | Globules 4 | Globules 5 |
|---|---|---|---|---|---|
| **Sérum 1** | | + | | | + |
| **Sérum 2** | + | | | + | + |
| **Sérum 3** | + | + | | + | + |
| **Sérum 4** | | + | | | + |
| **Sérum 5** | | | | | |

**J’observe**
- La diagonale est vide : le sérum d’une personne **n’agglutine jamais** ses propres globules.
- Les personnes 1 et 4 donnent partout les mêmes résultats : elles sont du **même groupe**.
- Les globules de 3 ne sont **jamais** agglutinés, mais son sérum agglutine tous les autres.
- Pour 5, c’est l’inverse : ses globules sont agglutinés par tous les autres sérums, mais son sérum n’agglutine personne.

**J’interprète.** Une agglutination a lieu quand un **anticorps** rencontre son **antigène**, comme à la leçon 7. Il suffit de deux antigènes, appelés **A** et **B**, pour tout expliquer : 1 et 4 portent A, 2 porte B, 5 porte A et B, 3 n’en porte aucun.`),
    section('3. Les quatre groupes du système ABO', `Les **antigènes** A et B sont fixés à la surface des **globules rouges**. Les **anticorps** anti-A et anti-B sont dans le **plasma**.

| Groupe | Antigènes sur les globules rouges | Anticorps dans le plasma |
|---|---|---|
| **A** | A | anti-B |
| **B** | B | anti-A |
| **AB** | A et B | aucun |
| **O** | aucun | anti-A et anti-B |

**La règle à retenir** : le plasma contient les anticorps des antigènes que la personne **n’a pas**. Il ne contient **jamais** l’anticorps qui attaquerait ses propres globules.

**Vocabulaire.** Dans les livres, tu verras aussi **agglutinogène** pour l’antigène, et **agglutinine** pour l’anticorps. Ce sont les mêmes objets.

**Une particularité.** D’habitude, un anticorps apparaît après un contact avec l’antigène. Ici, les anticorps anti-A et anti-B sont déjà présents chez l’enfant de quelques mois, sans transfusion. On pense qu’ils se forment contre des bactéries de l’intestin, dont la surface ressemble aux antigènes A et B.

Le groupe sanguin est **héréditaire** : on le reçoit de ses parents, et on le garde toute sa vie.`),
    section('4. Le système rhésus', `En **1940**, Landsteiner et Alexander Wiener décrivent un autre antigène des globules rouges. Son nom vient d’un singe, le macaque rhésus. On l’appelle l’**antigène D**.

- Les personnes qui le portent sont **rhésus positif** : on écrit **+** (A+, O+…).
- Celles qui ne le portent pas sont **rhésus négatif** : on écrit **−** (A−, O−…).

En croisant les deux systèmes, on obtient **huit** groupes : A+, A−, B+, B−, AB+, AB−, O+, O−.

**Une différence importante.** Une personne rhésus négatif n’a **pas** d’anticorps anti-D au départ. Elle en fabrique seulement si des globules rhésus positif entrent dans son sang.
- La première fois, il n’y a pas d’amas, mais l’organisme **garde une mémoire**.
- La fois suivante, les anticorps anti-D détruisent les globules reçus : c’est un accident grave.

C’est pourquoi on ne donne **jamais** de globules rhésus positif à un malade rhésus négatif.

**Pendant une grossesse.** Une mère rhésus négatif peut porter un bébé rhésus positif. À la naissance, elle peut fabriquer des anticorps anti-D, dangereux pour le bébé suivant. Une injection faite à temps par un soignant évite ce problème. C’est une des raisons pour lesquelles le groupe de la mère est recherché dès les premières consultations.`),
    section('5. Déterminer un groupe sanguin', `On utilise des **sérums tests** : des liquides qui contiennent un seul anticorps connu, **anti-A**, **anti-B** ou **anti-D**.

**Le protocole**
1. On dépose une goutte de sang dans chaque case d’une carte.
2. On ajoute une goutte de chaque sérum test. Dans la dernière case, on met seulement de l’eau salée : c’est le **témoin**.
3. On balance doucement la carte, puis on lit le résultat.

**La lecture** : des amas avec l’anti-A veulent dire que l’antigène A est **présent**.

| Groupe | Avec anti-A | Avec anti-B | Avec anti-A et anti-B |
|---|---|---|---|
| **A** | amas | pas d’amas | amas |
| **B** | pas d’amas | amas | amas |
| **AB** | amas | amas | amas |
| **O** | pas d’amas | pas d’amas | pas d’amas |

Des amas avec l’**anti-D** : rhésus **positif**. Pas d’amas : rhésus **négatif**.

**Pourquoi un témoin ?** Dans l’eau salée, il ne doit jamais y avoir d’amas. S’il y en a, le test est faux : on recommence.

**Le contrôle inverse.** On vérifie avec le plasma du malade et des **hématies tests** de groupe connu. Le plasma d’une personne A agglutine les hématies B, mais pas les hématies A. Les deux tests doivent dire la même chose.`),
    section('6. Transfusions compatibles et incompatibles', `Aujourd’hui, on transfuse surtout des **globules rouges**, séparés du plasma. La question à se poser est donc :

> Le plasma du **receveur** contient-il un anticorps contre les globules du **donneur** ?

- **Non** : la transfusion est **compatible**.
- **Oui** : les globules reçus s’**agglutinent**. Les amas bouchent les petits vaisseaux, puis les globules sont détruits. Les reins peuvent être bloqués. La transfusion est **incompatible** et peut tuer.

| Le receveur | peut recevoir des globules |
|---|---|
| **A** | A et O |
| **B** | B et O |
| **AB** | A, B, AB et O |
| **O** | O seulement |

**Schéma des transfusions** (la flèche se lit « peut donner à »)
- O → A, O → B, O → AB
- A → AB
- B → AB
- et chaque groupe → lui-même.

**Avec le rhésus** : un rhésus **positif** peut recevoir + ou −. Un rhésus **négatif** ne reçoit que du −.

Ainsi, **O−** peut donner à tous : on l’appelle **donneur universel**. **AB+** peut recevoir de tous : c’est le **receveur universel**. Mais O− est rare : à l’hôpital, on donne d’abord du sang du **même groupe**, et on garde O− pour les urgences.`),
    section('7. Donner son sang', `Aucune usine ne sait fabriquer du sang. Les malades dépendent des **donneurs**.

**Avant la transfusion**, le sang donné suit un long chemin.
1. Le donneur répond à des questions et voit un soignant. Il doit être majeur et en bonne santé.
2. On prélève moins d’un demi-litre, avec du matériel neuf, utilisé **une seule fois**.
3. On recherche des microbes dans chaque don, en particulier ceux de maladies graves.
4. On détermine le **groupe ABO** et le **rhésus**.
5. On sépare les globules rouges, le plasma et les plaquettes. Les globules rouges se conservent au froid, quelques semaines.
6. À l’hôpital, on vérifie encore une fois la compatibilité, **au lit du malade**.

**Ce que tu peux retenir pour toi**
- Donner son sang est un geste **gratuit** et **volontaire**. L’organisme remplace le plasma en un ou deux jours et les globules rouges en quelques semaines.
- On n’attrape aucune maladie en donnant son sang : l’aiguille est neuve.
- Il est utile de connaître son groupe. Mais seul un **laboratoire** peut le déterminer : ne te fie pas à un souvenir.
- Le groupe sanguin ne dit **rien** du caractère, de l’intelligence ou de l’origine d’une personne. On trouve les quatre groupes dans tous les pays.`),
    section('8. Méthode et erreurs fréquentes', `**Trouver un groupe à partir d’un test**
1. Regarde d’abord le **témoin** : pas d’amas ?
2. Anti-A : amas, donc A présent. Anti-B : amas, donc B présent.
3. Ni l’un ni l’autre : groupe **O**.
4. Anti-D : amas, donc **+**. Sinon **−**.

**Dire si une transfusion est possible**
1. Écris les **anticorps** du receveur.
2. Écris les **antigènes** du donneur.
3. Un anticorps rencontre-t-il son antigène ? Si oui, c’est interdit.
4. Vérifie ensuite le rhésus.

**À ne pas confondre**
- **Antigènes** (sur les globules rouges) et **anticorps** (dans le plasma).
- **Agglutination** (des globules collés par des anticorps) et **coagulation** (formation d’un caillot). Une goutte de sang qui sèche coagule : ce n’est pas un test de groupe.
- Le groupe **O** (lettre) n’est pas « le groupe qui n’a rien » : son plasma contient **deux** anticorps.
- Pas d’amas avec l’anti-A ne veut pas dire « anticorps anti-A » : cela veut dire que l’antigène A est **absent**.
- **Donneur universel** ne veut pas dire « receveur universel » : une personne O− ne peut recevoir que du O−.`),
  ],
  essentiel: [
    retenir('definition', 'Groupe sanguin', 'Ensemble des personnes dont les globules rouges portent les mêmes antigènes. Le système ABO compte quatre groupes : A, B, AB et O.'),
    retenir('propriete', 'Antigènes et anticorps', 'Les antigènes sont sur les globules rouges. Le plasma contient les anticorps des antigènes absents : anti-B chez A, anti-A chez B, aucun chez AB, les deux chez O.'),
    retenir('propriete', 'Agglutination', 'Un anticorps qui rencontre son antigène colle les globules rouges en amas. C’est un exemple de spécificité immunologique.'),
    retenir('propriete', 'Transfusion', 'Elle est compatible si le plasma du receveur ne contient aucun anticorps contre les globules du donneur.'),
    retenir('propriete', 'Rhésus', 'Rhésus positif : l’antigène D est présent. On ne donne jamais de globules rhésus positif à un malade rhésus négatif.'),
  ],
  visualisations: [
    labo('don-recu', 'Qui peut donner à qui ?', 'Choisis un donneur et un receveur. Regarde les anticorps du receveur : reconnaissent-ils les globules du donneur ?'),
    labo('carte-mystere', 'La carte du sujet X', 'Lis la carte de test de chaque sujet et trouve son groupe.'),
    ordre('De la veine du donneur au malade', 'Range les étapes d’un don de sang.', ['Le donneur répond à un soignant', 'Le sang est prélevé avec du matériel neuf', 'On recherche des microbes et on détermine le groupe', 'Les globules rouges sont séparés et gardés au froid', 'La compatibilité est vérifiée au lit du malade', 'Le malade reçoit les globules rouges']),
    tri('Compatible ou dangereux ?', 'Classe chaque transfusion de globules rouges.', [['oui', 'Compatible'], ['non', 'Incompatible']], [
      ['Du O− à un malade AB+', 'oui', 'Les globules O− ne portent ni A, ni B, ni D.'],
      ['Du A+ à un malade B+', 'non', 'Le plasma de B contient des anti-A.'],
      ['Du B− à un malade AB−', 'oui', 'AB n’a aucun anticorps anti-A ou anti-B, et le rhésus convient.'],
      ['Du AB+ à un malade A+', 'non', 'Le plasma de A contient des anti-B, et les globules AB portent B.'],
      ['Du A+ à un malade A−', 'non', 'Un rhésus négatif ne doit pas recevoir de globules rhésus positif.'],
      ['Du O+ à un malade A+', 'oui', 'Ni A ni B sur les globules, et le malade est rhésus positif.'],
    ]),
  ],
  exemples: [
    exemple('Trouver le groupe d’un sujet', 'Le sang du sujet X forme des amas avec le sérum anti-B et avec le sérum anti-D. Il n’en forme pas avec l’anti-A, ni avec le témoin. Quel est son groupe ?', ['Le témoin est sans amas : le test est valable.', 'Amas avec l’anti-B : l’antigène B est présent. Pas d’amas avec l’anti-A : l’antigène A est absent. X est du groupe B.', 'Amas avec l’anti-D : X est rhésus positif.'], 'Le sujet X est du groupe **B+**.'),
    exemple('Chercher les donneurs possibles', 'Le sujet X, du groupe B+, doit recevoir des globules rouges. Quels groupes conviennent ?', ['Son plasma contient des anticorps anti-A : il ne doit recevoir aucun globule qui porte A. On élimine A et AB.', 'Restent B et O.', 'Il est rhésus positif : il peut recevoir + ou −.'], 'Quatre groupes conviennent : **B+, B−, O+ et O−**.'),
    exemple('Raisonner avec le plasma', 'Le plasma de Awa agglutine les hématies tests A et les hématies tests B. Quel est son groupe ABO ?', ['Il agglutine les hématies A : il contient des anti-A. Awa n’a donc pas l’antigène A.', 'Il agglutine les hématies B : il contient des anti-B. Awa n’a donc pas l’antigène B.'], 'Awa n’a ni A ni B : elle est du groupe **O**.'),
  ],
  exercices: [
    choix(1, 'Les antigènes A et B se trouvent :', ['dans le plasma', 'à la surface des globules rouges', 'dans le noyau des globules blancs'], 1, 'Ce sont les **anticorps** qui sont dans le plasma.'),
    choix(1, 'Une personne du groupe AB possède dans son plasma :', ['des anticorps anti-A', 'des anticorps anti-A et anti-B', 'ni anti-A ni anti-B'], 2, 'Ses globules portent A et B : un de ces anticorps attaquerait ses **propres** globules.'),
    choix(1, 'Les groupes sanguins ont été découverts par :', ['Karl Landsteiner', 'Louis Pasteur', 'Edward Jenner'], 0, 'À Vienne, en **1900 et 1901**.'),
    libre(1, 'Associe chaque groupe à ses caractéristiques. Groupes : A, B, AB, O. Caractéristiques : 1. antigène B et anti-A ; 2. aucun antigène, anti-A et anti-B ; 3. antigènes A et B, aucun anticorps ; 4. antigène A et anti-B.', 'A : **4**. B : **1**. AB : **3**. O : **2**.', 'Le plasma contient toujours l’anticorps de l’antigène **absent**.'),
    libre(1, 'Vrai ou faux ? Justifie. a) Un malade AB peut recevoir des globules A. b) Un malade B peut recevoir des globules AB. c) Un malade O− peut recevoir des globules O+.', 'a) **Vrai** : le plasma d’AB ne contient pas d’anti-A.', 'b) **Faux** : le plasma de B contient des anti-A, et les globules AB portent A.', 'c) **Faux** : un rhésus négatif ne doit pas recevoir de globules rhésus positif.'),
    libre(2, 'On mélange le sang d’une personne du groupe A avec : 1. un sérum anti-A ; 2. un sérum anti-B ; 3. un sérum anti-A et anti-B ; puis son plasma avec : 4. des hématies A ; 5. des hématies B. Dans quels cas y a-t-il agglutination ?', 'Agglutination dans les cas **1, 3 et 5**.', '1 et 3 : l’anti-A rencontre l’antigène A des globules. 5 : l’anti-B du plasma rencontre l’antigène B des hématies tests.', 'Pas d’agglutination dans les cas 2 et 4 : l’anticorps ne rencontre pas son antigène.'),
    nombre(2, 'Parmi les huit groupes A+, A−, B+, B−, AB+, AB−, O+ et O−, combien peuvent donner des globules rouges à un malade du groupe O+ ?', 2, 'groupes', 'Son plasma contient des anti-A et des anti-B : seuls conviennent les globules O.', 'Il est rhésus positif : O+ et O− conviennent, soit **2** groupes.'),
    nombre(2, 'Dans un lycée, 40 élèves volontaires connaissent leur groupe : 18 sont O, 11 sont A, 9 sont B et 2 sont AB. Quel pourcentage de ces élèves peut donner des globules rouges à un malade du groupe A, sans tenir compte du rhésus ?', 72.5, '%', 'Les donneurs possibles sont les groupes A et O : 11 + 18 = 29 élèves.', '29 ÷ 40 = 0,725, soit **72,5 %**.'),
    libre(2, 'Un enfant blessé arrive à l’hôpital. On mélange son plasma avec des globules connus. Avec des globules O+ : pas d’amas. Avec des globules A− : pas d’amas. Avec des globules B+ : des amas. a) Quel est son groupe ABO ? b) De quels groupes ABO peut-il recevoir des globules ?', 'a) Son plasma contient des anti-B, mais pas d’anti-A. Il possède donc l’antigène A et pas l’antigène B : il est du groupe **A**.', 'b) Des groupes **A et O**, qui ne portent pas l’antigène B. Il faut aussi chercher son rhésus.'),
    libre(3, 'Le sérum de Mamadou agglutine les globules de Mariama. Le sérum de Mariama agglutine ceux de Mamadou. Le sérum d’Ibrahima n’agglutine ni les uns ni les autres, mais ses globules sont agglutinés par les deux autres sérums. Mamadou porte l’antigène A. a) Quel est le groupe de Mariama ? b) Pourquoi le sérum d’Ibrahima n’agglutine-t-il personne ? c) Quel est son groupe ?', 'a) Le sérum de Mamadou, du groupe A, contient des anti-B. Il agglutine les globules de Mariama : ils portent B. Son sérum agglutine les globules A : il contient des anti-A. Mariama est du groupe **B**.', 'b) Son sérum ne contient **ni anti-A ni anti-B**.', 'c) Ses globules sont agglutinés par l’anti-A et par l’anti-B : ils portent A et B. Ibrahima est du groupe **AB**.'),
    libre(3, 'Un médecin dispose de poches A+, B−, O+ et O−. Il doit soigner Aliou (B+), Coumba (O−) et Ndeye (A−). Il n’a qu’une poche O−. a) Qui doit recevoir la poche O− en premier ? b) Que peut-il donner à Aliou ? c) Quel est le problème pour Ndeye ?', 'a) **Coumba** : une personne O− ne peut recevoir que du O−.', 'b) La poche **B−** ou la poche **O+** : ni l’une ni l’autre ne porte A, et Aliou est rhésus positif.', 'c) Ndeye peut recevoir A− ou O− seulement. La poche A+ est interdite : elle est rhésus négatif. Il faut **commander** une autre poche.'),
    libre(3, 'Une femme O− a reçu par erreur, il y a cinq ans, un peu de sang O+. Rien de visible ne s’est passé. Aujourd’hui, on veut lui donner du sang O+. a) Pourquoi n’y a-t-il pas eu d’accident la première fois ? b) Pourquoi serait-ce dangereux aujourd’hui ? c) Avec quelle notion de la leçon 7 fais-tu le lien ?', 'a) Elle n’avait pas encore d’anticorps **anti-D** : ils n’existent pas au départ.', 'b) Ce premier contact a déclenché leur fabrication. Au deuxième contact, ils seraient fabriqués vite et en grand nombre, et détruiraient les globules reçus.', 'c) La **mémoire immunitaire** : réponse primaire, puis réponse secondaire.'),
  ],
  questions: [
    qr('Peut-on changer de groupe sanguin ?', 'Non, sauf dans un cas très rare : après une greffe de moelle osseuse, le malade fabrique les globules rouges du donneur, et peut donc prendre son groupe.'),
    qr('Deux parents du même groupe ont-ils toujours des enfants de ce groupe ?', 'Pas toujours. Deux parents du groupe A peuvent avoir un enfant du groupe O. Tu verras pourquoi au lycée, avec l’hérédité.'),
    qr('Pourquoi dit-on que O− est précieux ?', 'Ses globules conviennent à tous les malades, mais peu de personnes sont O−. On garde ces poches pour les urgences, quand on n’a pas le temps de faire le test.'),
    qr('Pour le plasma, les règles sont-elles les mêmes ?', 'Elles sont inversées, car le plasma apporte des anticorps. Le plasma AB, qui n’en contient aucun, convient à tous les groupes ABO.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Le bon sang pour le bon malade',
    objectif: 'Refaire les mélanges de Landsteiner, construire les quatre groupes, tester quatre malades, puis choisir leurs poches de sang.',
    consignes: ['Poste 1 : verse les sérums sur la plaque de 1901 et trouve le groupe des cinq savants.', 'Poste 2 : pose les antigènes sur le globule géant et les anticorps dans le plasma, puis valide les quatre groupes.', 'Poste 3 : fais le test complet de trois malades, témoin compris.', 'Poste 4 : trouve une poche pour chaque malade et observe un accident sur le mannequin.'],
    questions: [qr('Pourquoi le poste 2 refuse-t-il un sang avec l’antigène A et l’anticorps anti-A ?', 'Les globules de la personne se colleraient entre eux : elle ne pourrait pas vivre.'), qr('Pourquoi fait-on un témoin avec de l’eau salée ?', 'Pour vérifier que les globules ne se collent pas tout seuls. Des amas dans le témoin rendent le test inutilisable.')],
  },
  fiche: {
    titre: 'TP : un test de groupe sanguin sans sang',
    objectifs: ['Modéliser un test d’agglutination avec des liquides sans danger.', 'Lire une carte de test et en déduire un groupe.', 'Utiliser un témoin.'],
    prerequis: ['Savoir utiliser un compte-gouttes.', 'Connaître les antigènes et les anticorps des quatre groupes.'],
    problematique: 'Quatre blessés arrivent au dispensaire. Comment trouver leur groupe sanguin avec trois gouttes de sérum test ?',
    hypotheses: ['Des amas montrent que l’antigène est présent.', 'Des amas montrent que l’anticorps est présent dans le sang du blessé.', 'Le témoin forme toujours des amas.'],
    materiel: { virtuel: ['Atelier 3D « Le bon sang pour le bon malade » : plaque de 1901, globule géant, carte de test, transfusion.'], reel: ['Du lait, de l’eau et du colorant alimentaire rouge', 'Du jus de citron et de l’eau', 'Des compte-gouttes, des capsules de bouteille bien propres', 'Des étiquettes, des cure-dents'] },
    securite: ['Aucun prélèvement de sang : on utilise des liquides de cuisine.', 'Ne rien goûter.', 'Laver les mains et le matériel à la fin.'],
    protocole: ['Le professeur prépare de faux sangs en secret. Un sang qui porte l’antigène A donne, dans la case anti-A, une capsule de lait rouge. Un sang qui ne le porte pas donne une capsule d’eau rouge. Il fait de même pour les cases anti-B et anti-D.', 'Pour chaque blessé, aligner quatre capsules : anti-A, anti-B, anti-D, témoin. La capsule témoin contient toujours de l’eau rouge.', 'Avec un compte-gouttes, ajouter cinq gouttes de jus de citron, le faux sérum test, dans chaque capsule.', 'Mélanger avec un cure-dent neuf pour chaque capsule.', 'Attendre deux minutes et regarder : grumeaux ou liquide uniforme.', 'Noter les résultats dans le tableau et trouver le groupe de chaque blessé.', 'Proposer, pour chaque blessé, tous les groupes de poches possibles.'],
    tableau: tableau('Résultats des quatre blessés', ['Blessé', 'Anti-A', 'Anti-B', 'Anti-D', 'Témoin', 'Groupe'], ['1', '2', '3', '4'], ['Exemple 1 : grumeaux, rien, grumeaux, rien : groupe A+.', 'Exemple 2 : rien, rien, rien, rien : groupe O−.']),
    observations: ['Le lait rouge forme des grumeaux avec le citron ; l’eau rouge reste uniforme.', 'Le témoin ne forme jamais de grumeaux.'],
    questions: [qr('Que représentent les grumeaux ?', 'Les amas de globules rouges : l’anticorps du sérum test a rencontré son antigène.'), qr('En quoi ce modèle est-il différent de la réalité ?', 'Dans le lait, c’est l’acide du citron qui forme les grumeaux, et non un anticorps. Il n’y a ici aucune réaction spécifique : le modèle montre seulement comment on lit le test.')],
    conclusion: 'Des amas avec un sérum test montrent que l’antigène correspondant est présent sur les globules rouges. Avec trois sérums et un témoin, on distingue les huit groupes, et on peut choisir une poche compatible.',
    criteres: ['Un cure-dent et un compte-gouttes propres pour chaque liquide.', 'Le témoin est présent et utilisé dans la conclusion.', 'Les groupes trouvés sont justifiés par les antigènes.'],
  },
  quiz: [
    quiz('Le plasma d’une personne du groupe B contient :', ['des anticorps anti-B', 'des anticorps anti-A', 'aucun anticorps'], 1, 'Il contient l’anticorps de l’antigène absent.'),
    quiz('Un sang ne forme des amas ni avec l’anti-A, ni avec l’anti-B. Il est du groupe :', ['AB', 'O', 'A'], 1, 'Aucun des deux antigènes n’est présent.'),
    quiz('L’agglutination des globules rouges est due à :', ['un caillot', 'un anticorps qui rencontre son antigène', 'un manque d’eau'], 1, 'Les anticorps attachent les globules entre eux.'),
    quiz('Un malade du groupe A− peut recevoir des globules :', ['A+ et O+', 'A− et O−', 'A− et AB−'], 1, 'Ni antigène B, ni antigène D.'),
    quiz('Quel groupe est appelé donneur universel de globules rouges ?', ['AB+', 'O+', 'O−'], 2, 'Ses globules ne portent ni A, ni B, ni D.'),
  ],
});
