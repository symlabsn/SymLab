// SVT 3e, L11 : Dysfonctionnement du système immunitaire, cas de l'infection au VIH/sida. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(11, 'Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', 'Le VIH et nos défenses', {
  objectifs: [
    'Relever, dans des données et des documents, les caractéristiques de l’infection par le VIH.',
    'Expliquer pourquoi la destruction des lymphocytes T4 désorganise toutes les défenses.',
    'Distinguer séronégativité, séropositivité et sida.',
    'Relier les courbes du nombre de virus, de lymphocytes T4 et d’anticorps au cours du temps.',
    'Présenter les modes de transmission et les moyens de prévention, sans idée fausse.',
  ],
  prerequis: ['Le rôle des lymphocytes B et T, et la réponse par anticorps (L7 et L8).', 'La structure d’un virus, et le fait qu’il a besoin d’une cellule pour se multiplier (L5).', 'Lire plusieurs courbes sur un même graphique.'],
  cours: [
    section('1. Une épidémie qui touche le monde entier', `En 1981, des médecins décrivent des malades jeunes, atteints d’infections très rares. Leurs défenses immunitaires sont effondrées. On nomme cette maladie le **sida**. En 1983, une équipe de l’Institut Pasteur, à Paris, découvre le virus responsable. Peu après, des chercheurs identifient en Afrique de l’Ouest un second virus, le VIH-2, avec la participation du biologiste sénégalais **Souleymane Mboup**.

- **VIH** signifie **virus de l’immunodéficience humaine**.
- **Sida** signifie **syndrome d’immunodéficience acquise**. Un syndrome est un ensemble de signes. « Acquise » veut dire que l’on ne naît pas avec un défaut de fabrication des défenses : elles ont été détruites au cours de la vie.

En 2024, environ 40,8 millions de personnes vivaient avec le VIH dans le monde, d’après l’ONUSIDA. Une épidémie présente sur tous les continents est une **pandémie**.

Au Sénégal, l’infection reste peu fréquente : environ **3 personnes sur 1 000**. La prévention, le contrôle du sang donné et les traitements y ont beaucoup contribué. La vigilance reste nécessaire, car chaque nouvelle infection peut être évitée.`),
    section('2. Un virus qui vise le chef d’orchestre', `Comme tout virus, le VIH ne peut pas se multiplier seul. Il lui faut une cellule. Il entre surtout dans une cellule précise : le **lymphocyte T4**.

**Pourquoi le T4 ?** L’enveloppe du virus porte des boutons. Leur forme correspond à un récepteur situé à la surface du T4, comme une clé dans une serrure. Un globule rouge ou une cellule de la peau n’ont pas ce récepteur.

**Le cycle du virus** se déroule en six étapes.

1. **Approche** : le virus circule dans le sang ou la lymphe.
2. **Fixation** : ses boutons s’accrochent aux récepteurs du T4.
3. **Entrée** : son contenu passe dans la cellule.
4. **Copie** : ses informations s’installent dans le noyau. La cellule fabrique des virus à la place de ses propres molécules.
5. **Sortie** : les nouveaux virus quittent la cellule et cherchent d’autres T4.
6. **Destruction** : le T4 épuisé meurt.

**Pourquoi est-ce si grave ?** Le T4 est l’**activateur** des défenses. C’est lui qui stimule les lymphocytes B, qui fabriquent les anticorps, et les lymphocytes T tueurs. Sans T4, tous les autres travaillent mal.

> Caché dans les cellules, le virus échappe aux anticorps : c’est une des raisons pour lesquelles l’organisme n’arrive pas à l’éliminer.`),
    section('3. Séronégatif, séropositif, malade du sida', `Quelques semaines après la contamination, l’organisme fabrique des **anticorps anti-VIH**. Un test les cherche dans une goutte de sang.

| Mot | Ce que montre le test | Ce que cela veut dire |
|---|---|---|
| **Séronégatif** | pas d’anticorps anti-VIH | pas d’infection, ou infection trop récente |
| **Séropositif** | des anticorps anti-VIH | la personne est infectée, souvent sans aucun signe |
| **Sida** | des anticorps, et moins de 200 T4 par mm³ | les défenses sont effondrées, des maladies apparaissent |

**Une infection récente peut passer inaperçue.** Dans la plupart des cas, les anticorps sont détectables dans les **28 jours** qui suivent la contamination. Avant, le test peut être négatif alors que le virus est déjà là. Après une prise de risque, on refait donc un test trois mois plus tard.

**Lire un test rapide.** La bande **C** (contrôle) doit toujours apparaître : elle prouve que le test a fonctionné. La bande **T** apparaît seulement si le sang contient des anticorps anti-VIH. Un résultat positif est toujours **confirmé** par un autre test.

> Être séropositif, ce n’est pas « avoir le sida ». Et cela ne se voit pas : seul un test permet de le savoir.`),
    section('4. Trois courbes à relier', `Sans traitement, l’infection évolue en trois phases.

**La primo-infection** (premières semaines). Le virus se multiplie très vite. Le nombre de T4 baisse. Puis les anticorps apparaissent et la quantité de virus diminue. La personne a parfois de la fièvre et de la fatigue, comme dans une grippe. Souvent, elle ne remarque rien.

**La phase sans signe visible** (plusieurs années, souvent autour de huit à dix ans). La personne se sent bien. Pourtant, le virus continue de se multiplier, et le nombre de T4 descend peu à peu. Elle peut transmettre le virus sans le savoir.

**Le sida.** Le nombre de T4 passe sous 200 par mm³, alors qu’il est normalement compris entre 500 et 1 500. Le nombre de virus augmente fortement. Le taux d’anticorps diminue, car les lymphocytes B ne sont plus stimulés. Des microbes habituellement arrêtés en profitent : ce sont les **maladies opportunistes**, comme la tuberculose, des mycoses de la bouche ou des diarrhées qui durent.

> Plus il y a de virus, plus il y a de T4 détruits. Moins il y a de T4, moins l’organisme peut freiner le virus.`),
    section('5. Un traitement qui protège', `Il n’existe pas encore de vaccin contre le VIH, ni de médicament qui guérisse. Mais les **antirétroviraux** bloquent la copie du virus.

Quand le traitement est pris **chaque jour** :

- la quantité de virus dans le sang devient si faible qu’on ne la détecte plus ;
- les T4 remontent, et les maladies opportunistes sont évitées ;
- la personne peut étudier, travailler, fonder une famille ;
- avec un virus **indétectable**, elle ne transmet plus le VIH par voie sexuelle.

**Si le traitement s’arrête**, le virus revient. Il était resté caché dans des cellules. C’est pourquoi le traitement dure toute la vie.

**Plus le dépistage est précoce, mieux les défenses sont protégées.** Au Sénégal, le test et les antirétroviraux sont gratuits dans les structures publiques de santé. Le résultat est confidentiel : le soignant n’a pas le droit de le révéler.`),
    section('6. Comment le virus se transmet', `Chez une personne infectée et non traitée, le virus est présent en quantité suffisante dans le **sang**, le **sperme**, les **sécrétions vaginales** et le **lait maternel**. Il existe donc trois voies de transmission.

| Voie | Exemples | Prévention |
|---|---|---|
| **Par le sang** | aiguille ou lame déjà utilisée, sang non contrôlé | matériel neuf à usage unique, analyse de chaque don |
| **Par voie sexuelle** | rapport non protégé | abstinence, fidélité de deux partenaires dépistés, préservatif |
| **De la mère à l’enfant** | grossesse, accouchement, allaitement | dépistage pendant la grossesse, traitement de la mère et du bébé |

**Ce qui ne transmet pas le VIH** : serrer la main, embrasser sur la joue, manger dans le même plat, utiliser les mêmes toilettes, porter les mêmes habits, nager ensemble, une piqûre de moustique, une toux ou un éternuement.

> Le virus ne traverse pas la peau saine, et il ne survit pas longtemps hors du corps.`),
    section('7. Vivre ensemble', `Dans une classe, une élève évite de s’asseoir à côté d’un camarade, parce que « son père a le VIH ». Elle se trompe deux fois. Le virus ne se transmet pas par la vie de tous les jours. Et son camarade n’a aucune raison d’être infecté.

La peur et le rejet font du mal, et ils sont dangereux pour tout le monde : une personne qui craint d’être rejetée n’ose pas se faire dépister. Elle n’est donc pas soignée, et le virus continue de circuler.

**Trois bons réflexes**

1. **S’informer** auprès d’un soignant, d’un enseignant ou d’une source sérieuse.
2. **Garder le secret** : le statut d’une personne n’appartient qu’à elle.
3. **Aider** : accompagner un ami au test, ou aider un proche à ne pas oublier son traitement.

Au Sénégal, une loi de 2010 protège les personnes qui vivent avec le VIH contre les discriminations.`),
    section('8. Méthode et erreurs fréquentes', `**Pour commenter plusieurs courbes**

1. Lis le titre des axes et les unités : elles sont souvent différentes pour chaque courbe.
2. Décris une courbe à la fois, période par période, avec des valeurs.
3. Compare les courbes à la même date.
4. Propose un lien de cause à effet : « Le nombre de T4 baisse, **car**… »

**Pour interpréter un test**

1. Cherche d’abord la bande C. Sans elle, le test ne vaut rien.
2. Regarde ensuite la bande T.
3. Demande-toi **quand** a eu lieu le dernier risque.

| Erreur | Correction |
|---|---|
| « VIH et sida, c’est pareil. » | Le VIH est le virus. Le sida est la maladie, à la fin de l’évolution sans traitement. |
| « Il a l’air en forme, donc il n’est pas infecté. » | La phase sans signe dure des années. Seul un test permet de savoir. |
| « Les anticorps guérissent la personne. » | Ils freinent le virus, mais ne l’éliminent pas des cellules. |
| « Les moustiques transmettent le VIH. » | Le virus ne se multiplie pas dans le moustique, et celui-ci n’injecte pas de sang. |
| « Mon test est négatif, je n’ai plus à me protéger. » | Un test donne une photo du passé. Il ne protège pas. |`),
  ],
  essentiel: [
    retenir('definition', 'VIH et sida', 'Le VIH est le virus de l’immunodéficience humaine. Le sida est l’ensemble des maladies qui apparaissent quand ce virus a détruit une grande partie des lymphocytes T4.'),
    retenir('definition', 'Séropositif, séronégatif', 'Une personne séropositive a des anticorps anti-VIH dans le sang. Une personne séronégative n’en a pas, ou pas encore si le risque est récent.'),
    retenir('propriete', 'Le lymphocyte T4, cible du virus', 'Le VIH se fixe sur les T4, s’y multiplie et les détruit. Sans T4, les autres cellules de défense ne sont plus activées.'),
    retenir('propriete', 'Trois phases sans traitement', 'Primo-infection, longue phase sans signe visible, puis sida quand il reste moins de 200 T4 par mm³. Un traitement quotidien empêche cette évolution.'),
    retenir('propriete', 'Trois voies de transmission', 'Le sang, les rapports sexuels non protégés, et de la mère à l’enfant. La vie de tous les jours ne transmet pas le virus.'),
  ],
  visualisations: [
    labo('compteur-t4', 'L’âge du dépistage', 'Choisis l’année où la personne est dépistée et commence son traitement. Compare avec la courbe sans traitement.'),
    labo('fenetre-test', 'Le bon moment pour tester', 'Change le nombre de jours écoulés depuis le risque et l’état de la personne. Que montre la cassette ?'),
    ordre('Le cycle du virus', 'Range les étapes, de l’arrivée du virus à la mort de la cellule.', ['Le virus s’approche d’un lymphocyte T4', 'Ses boutons se fixent sur les récepteurs', 'Son contenu entre dans la cellule', 'La cellule fabrique des copies du virus', 'Les nouveaux virus sortent', 'Le lymphocyte T4 meurt']),
    tri('Risque ou pas ?', 'Classe chaque situation.', [['r', 'Risque de transmission'], ['a', 'Aucun risque']], [
      ['Se servir d’une aiguille qui a déjà servi.', 'r', 'Un peu de sang peut rester dedans.'],
      ['Boire dans le même verre.', 'a', 'La salive ne transmet pas le virus.'],
      ['Partager une lame de rasoir.', 'r', 'Une petite coupure laisse du sang sur la lame.'],
      ['Dormir dans la même chambre.', 'a', 'Le virus ne passe pas par l’air.'],
      ['Avoir un rapport sexuel non protégé avec une personne au statut inconnu.', 'r', 'Le virus peut être présent dans le sperme ou les sécrétions vaginales.'],
      ['Utiliser les mêmes toilettes.', 'a', 'Le virus ne survit pas longtemps hors du corps et ne traverse pas la peau.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter deux tests', 'Le 1er mars, Aminata se pique avec une aiguille trouvée par terre. Test du 10 mars : bande C seule. Test du 10 juin : bande C seule. Que peut-on conclure à chaque date ?', ['Dans les deux cas, la bande C est présente : les tests sont valables.', 'Le 10 mars, 9 jours ont passé. Les anticorps ne sont pas encore détectables : on ne peut pas conclure.', 'Le 10 juin, plus de trois mois ont passé. Si Aminata était infectée, la bande T serait visible.'], 'Le 10 juin, on peut affirmer qu’Aminata est **séronégative**. Après une piqûre, il faut aussi consulter très vite, dans les heures qui suivent : un traitement d’urgence existe.'),
    exemple('Commenter trois courbes', 'Chez une personne non traitée, on compte 600 T4 par mm³ à la 2e année, 450 à la 5e année et 120 à la 9e année. Dans le même temps, la quantité de virus passe de 20 000 à 40 000, puis à 300 000 par millilitre. Explique.', ['Le nombre de T4 diminue pendant toute la période : 600, 450, puis 120.', 'La quantité de virus augmente, surtout entre la 5e et la 9e année.', 'Le virus se multiplie dans les T4 et les détruit. Moins il y a de T4, moins il est freiné.', 'À la 9e année, il reste moins de 200 T4 par mm³ : c’est le stade du sida.'], 'Les deux courbes évoluent en sens inverse, **car** chaque virus fabriqué sort d’un T4 qui va mourir.'),
    exemple('Calculer une part', 'Un poste de santé réalise 1 200 tests en un an. Six sont positifs et confirmés. Quel pourcentage cela représente-t-il ? Compare avec 0,3 %.', ['On divise le nombre de tests positifs par le nombre total : 6 ÷ 1 200 = 0,005.', 'On multiplie par 100 : 0,005 × 100 = 0,5.', '0,5 % est plus grand que 0,3 %.'], 'La part est de **0,5 %**, un peu plus que la moyenne du pays. Ce n’est pas surprenant : les personnes qui se font tester pensent souvent avoir pris un risque.'),
  ],
  exercices: [
    choix(1, 'Le VIH détruit surtout :', ['les globules rouges', 'les lymphocytes T4', 'les plaquettes'], 1, 'Ce sont les cellules qui **activent** les autres défenses.'),
    choix(1, 'Une personne séropositive :', ['a des anticorps anti-VIH dans le sang', 'est forcément malade', 'est guérie'], 0, 'Elle est infectée, mais elle peut n’avoir **aucun signe** pendant des années.'),
    choix(1, 'Le VIH peut se transmettre :', ['par une poignée de main', 'par une piqûre de moustique', 'par une aiguille déjà utilisée'], 2, 'Un peu de **sang** peut rester dans l’aiguille.'),
    libre(1, 'Donne la signification de chaque mot ou sigle : a) VIH ; b) immunodéficience ; c) maladie opportuniste ; d) pandémie.', 'a) **Virus de l’immunodéficience humaine**.', 'b) **Affaiblissement des défenses** de l’organisme.', 'c) Maladie due à un microbe qui **profite de la faiblesse** des défenses. Une personne aux défenses normales l’aurait arrêté.', 'd) Épidémie présente sur **plusieurs continents**.'),
    libre(1, 'Vrai ou faux ? Corrige les phrases fausses. a) Le sida est la dernière phase de l’infection par le VIH, sans traitement. b) La salive transmet le VIH. c) Les anticorps anti-VIH agissent contre tous les virus. d) Le lait maternel peut transmettre le virus. e) Une personne séropositive sans signe ne peut pas transmettre le virus.', 'a) **Vrai**.', 'b) **Faux** : on peut manger et boire ensemble sans risque.', 'c) **Faux** : les anticorps sont spécifiques, ceux-ci reconnaissent seulement le VIH.', 'd) **Vrai**, mais le traitement de la mère réduit beaucoup ce risque.', 'e) **Faux** : sans traitement, elle peut transmettre le virus même si elle se sent bien.'),
    nombre(2, 'Une personne a 800 T4 par mm³. Sans traitement, elle en perd 75 par an. Au bout de combien d’années en a-t-elle 200 ?', 8, 'ans', 'Il faut perdre 800 − 200 = 600 T4.', '600 ÷ 75 = **8 ans**.'),
    nombre(2, 'Dans une ville de 50 000 adultes, 3 personnes sur 1 000 vivent avec le VIH. Combien de personnes cela représente-t-il ?', 150, 'personnes', '50 000 ÷ 1 000 = 50 groupes de 1 000 personnes.', '50 × 3 = **150 personnes**.'),
    libre(2, 'Quatre cassettes de test. Cassette 1 : bandes C et T. Cassette 2 : bande C seule. Cassette 3 : bande T seule. Cassette 4 : aucune bande. a) Quelles cassettes sont valables ? b) Donne le résultat de chaque cassette valable. c) Que faut-il faire après un résultat positif ?', 'a) Les cassettes **1 et 2** : la bande C prouve que le test a fonctionné. La cassette 3 n’est pas valable, même si la bande T est visible.', 'b) Cassette 1 : **positif**. Cassette 2 : **négatif**, à confirmer si un risque est récent.', 'c) **Confirmer** par un autre test, puis commencer le traitement avec un soignant.'),
    libre(2, 'Trouve l’intrus de chaque liste et justifie. a) sang, salive, sperme, lait maternel. b) aiguille, lame de rasoir, cuillère. c) séropositif, anticorps anti-VIH, test, moustique.', 'a) La **salive** : c’est le seul de ces liquides qui ne transmet pas le VIH.', 'b) La **cuillère** : elle ne met pas en contact avec du sang.', 'c) Le **moustique** : il ne joue aucun rôle dans l’infection par le VIH.'),
    libre(3, 'Une personne est contaminée au temps zéro. On mesure ses T4 (par mm³) et ses virus (par mL). À 2 ans : 580 et 20 000. À 4 ans : 700 et moins de 50. À 6 ans : 820 et moins de 50. À 7 ans : 560 et 25 000. a) Que s’est-il passé entre 2 et 4 ans ? b) Et entre 6 et 7 ans ? c) Le virus avait-il disparu à 6 ans ? Justifie.', 'a) La personne a **commencé un traitement** : le virus est devenu indétectable et les T4 ont remonté.', 'b) Elle a **arrêté** son traitement : le virus se multiplie de nouveau et les T4 baissent.', 'c) **Non**. S’il avait disparu, il n’aurait pas pu revenir. Il était caché dans des cellules, en quantité trop faible pour être mesurée.'),
    libre(3, 'Voici les cas de sida déclarés au Sénégal : 6 en 1986, 425 en 1990, 1 445 en 1994, 2 168 en 1996. a) Comment évolue ce nombre ? b) De combien augmente-t-il entre 1994 et 1996 ? c) Pourquoi le nombre de personnes infectées était-il plus grand que le nombre de cas déclarés ? d) Cite deux actions qui ont permis de limiter l’épidémie.', 'a) Il **augmente** chaque fois, et de plus en plus.', 'b) 2 168 − 1 445 = **723 cas** de plus.', 'c) La maladie n’apparaît qu’après **plusieurs années**. Beaucoup de personnes infectées n’avaient encore aucun signe et ne le savaient pas.', 'd) Au choix : information, contrôle du sang donné, matériel à usage unique, dépistage, préservatif, traitements gratuits, suivi des femmes enceintes.'),
    libre(3, 'Un ami te confie : « Je suis séropositif. J’ai peur que les autres l’apprennent, alors je ne prends plus mes comprimés à l’internat. » a) Que risque-t-il ? b) Que lui réponds-tu, avec deux arguments scientifiques ? c) As-tu le droit de le dire à quelqu’un d’autre ? d) Qui peut l’aider ?', 'a) Le virus va se multiplier de nouveau, ses **T4 vont baisser**, et il pourra transmettre le virus.', 'b) Avec un traitement quotidien, le virus devient **indétectable** et les défenses remontent. Et la vie à l’internat ne présente **aucun risque** pour les autres.', 'c) **Non** : c’est son secret. On peut l’encourager à en parler lui-même.', 'd) Un soignant, l’infirmier de l’école, un adulte de confiance, une association.'),
  ],
  questions: [
    qr('Peut-on guérir du VIH ?', 'Pas encore avec un médicament courant. Quelques personnes ont guéri après une greffe très lourde, faite pour soigner un cancer. Cette méthode est trop dangereuse pour être proposée à tous. Le traitement quotidien, lui, permet de vivre longtemps et en bonne santé.'),
    qr('Pourquoi n’y a-t-il pas de vaccin ?', 'Le virus change très souvent : les anticorps d’hier reconnaissent mal celui d’aujourd’hui. De plus, il se cache dans les cellules de défense elles-mêmes. Les recherches continuent.'),
    qr('Une femme séropositive peut-elle avoir un enfant en bonne santé ?', 'Oui. Si elle est dépistée tôt et prend son traitement chaque jour, le risque de transmettre le virus à son bébé devient très faible. Le bébé reçoit aussi un traitement préventif.'),
    qr('Que faire après un risque, comme une piqûre avec une aiguille usagée ?', 'Laver la plaie à l’eau et au savon, puis aller tout de suite dans une structure de santé. Un traitement d’urgence peut empêcher l’infection s’il commence au plus tard dans les 72 heures. Plus il est rapide, plus il est efficace.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Le VIH et nos défenses',
    objectif: 'Suivre le virus dans une cellule, observer son effet pendant douze ans, interpréter des tests, puis associer chaque risque à une protection.',
    consignes: ['Poste 1 : fais approcher le virus de quatre cellules, puis suis son cycle dans le lymphocyte T4.', 'Poste 2 : compare douze ans sans traitement et douze ans avec un traitement commencé tôt.', 'Poste 3 : trouve le résultat sûr de quatre personnes, en choisissant bien la date du test.', 'Poste 4 : classe neuf situations, puis choisis une protection pour chacune des cinq situations à risque.'],
    questions: [qr('Pourquoi la personne 1, en pleine forme, est-elle séropositive ?', 'Elle est dans la phase sans signe visible. Les T4 baissent lentement, mais il en reste assez pour la protéger.'), qr('Pourquoi le test de la personne 3 doit-il être refait ?', 'Le risque date de dix jours. Les anticorps ne sont pas encore détectables.')],
  },
  fiche: {
    titre: 'TP : une épidémie de petits papiers',
    objectifs: ['Montrer comment une infection peut se propager sans être visible.', 'Comprendre l’intérêt du dépistage et de la protection.', 'Présenter un résultat dans un tableau.'],
    prerequis: ['Connaître les voies de transmission du VIH.', 'Savoir calculer un pourcentage.'],
    problematique: 'Une personne infectée se sent bien et ne sait pas qu’elle porte le virus. Comment l’infection peut-elle se propager, et comment l’arrêter ?',
    hypotheses: ['Il suffit de regarder les personnes pour savoir qui est infecté.', 'Une seule personne infectée peut, sans le savoir, en infecter plusieurs autres.', 'Une protection arrête la propagation.'],
    materiel: { virtuel: ['Atelier 3D « Le VIH et nos défenses » : cycle du virus, suivi sur douze ans, dépistage, situations.'], reel: ['Une petite enveloppe par élève, avec un papier plié : une seule contient un papier marqué d’une croix', 'Une feuille de 4 cases par élève', 'Des jetons « protégé » pour un tiers des élèves', 'Un tableau, un crayon'] },
    securite: ['Les papiers représentent des personnages inventés, jamais les élèves eux-mêmes.', 'On ne se moque de personne, et on ne pose aucune question sur la santé des camarades.', 'Un élève qui le souhaite peut être observateur.'],
    protocole: ['Chaque élève reçoit une enveloppe et ne l’ouvre pas. Le papier dit si son personnage est infecté.', 'Premier tour : chacun choisit un partenaire et note son nom dans la première case. L’échange de noms représente une situation à risque.', 'Faire de même pour trois autres tours, avec des partenaires différents.', 'Ouvrir les enveloppes. L’élève qui a la croix lit le nom de son premier partenaire : son personnage est infecté à son tour.', 'Continuer tour par tour, en suivant l’ordre des cases, et compter les personnages infectés.', 'Recommencer avec les jetons : une rencontre avec un élève « protégé » ne transmet rien.', 'Remplir le tableau et comparer les deux parties.'],
    tableau: tableau('Nombre de personnages infectés après chaque tour', ['Partie', 'Départ', 'Tour 1', 'Tour 2', 'Tour 3', 'Tour 4'], ['Sans protection', 'Avec jetons'], ['Sans protection, le nombre peut doubler à chaque tour : 1, 2, 4, 8, 16 au maximum.', 'Avec les jetons, l’augmentation est plus lente.']),
    observations: ['Avant l’ouverture des enveloppes, rien ne permettait de savoir qui était infecté.', 'Le nombre de personnages infectés augmente à chaque tour, plus vite sans protection.'],
    questions: [qr('Quel est le nombre maximal de personnages infectés après quatre tours ?', 'Il double à chaque tour : 1 × 2 × 2 × 2 × 2 = 16.'), qr('En quoi ce jeu est-il différent de la réalité ?', 'Dans le jeu, chaque rencontre transmet toujours le virus. En réalité, ce n’est pas le cas à chaque fois. Mais une seule fois suffit pour être infecté.')],
    conclusion: 'Une infection invisible peut se propager vite. Le dépistage permet de la connaître, et la protection de l’arrêter.',
    criteres: ['Les échanges sont suivis dans le bon ordre.', 'Le tableau est complet pour les deux parties.', 'La conclusion cite le dépistage et la protection.'],
  },
  quiz: [
    quiz('Le sida est :', ['un virus', 'la maladie qui apparaît quand les défenses sont détruites', 'un médicament'], 1, 'Le virus, lui, s’appelle le VIH.'),
    quiz('Sur une cassette, on voit seulement la bande C. Le test est :', ['positif', 'négatif', 'non valable'], 1, 'La bande C prouve que le test a fonctionné. Il n’y a pas de bande T.'),
    quiz('Pour savoir si une personne est infectée, il faut :', ['regarder si elle a maigri', 'lui demander si elle a de la fièvre', 'faire un test'], 2, 'L’infection reste souvent invisible pendant des années.'),
    quiz('Avec un traitement pris chaque jour :', ['le virus devient indétectable', 'le virus disparaît pour toujours', 'les T4 sont détruits'], 0, 'Il reste caché dans des cellules : c’est pourquoi on ne doit pas arrêter.'),
    quiz('Un camarade séropositif veut jouer au football avec toi. Tu réponds :', ['« Non, c’est dangereux »', '« Oui, il n’y a aucun risque »', '« Oui, mais pas de contact »'], 1, 'Le virus ne se transmet pas par le jeu, la sueur ou un contact de peau.'),
  ],
});
