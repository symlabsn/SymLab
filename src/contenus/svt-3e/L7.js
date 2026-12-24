// SVT 3e, L7 : L'immunité et la réponse immunitaire. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(7, 'L’immunité et la réponse immunitaire', 'De l’écharde aux anticorps', {
  objectifs: [
    'Ranger les étapes de la réaction inflammatoire et expliquer ses quatre signes.',
    'Décrire les étapes de la phagocytose.',
    'Montrer, par des expériences, que l’organisme fabrique des anticorps contre un antigène.',
    'Lire une courbe d’anticorps et comparer réponse primaire et réponse secondaire.',
    'Expliquer la spécificité des anticorps et la mémoire immunitaire, puis définir l’immunité.',
  ],
  prerequis: ['Les microbes, la contamination et l’infection (4e).', 'Les cellules du sang : globules rouges, globules blancs (4e).', 'Lire une courbe.'],
  cours: [
    section('1. Le corps se défend', `Nous vivons au milieu de microbes : dans l’air, dans l’eau, sur les objets, sur notre peau. Pourtant, nous sommes rarement malades.

**Premières barrières.** La **peau** est une couche solide, dont la surface se renouvelle sans cesse. Les **muqueuses** du nez, de la bouche et de l’intestin produisent un liquide qui piège les microbes. Les larmes, la salive, la sueur et l’acide de l’estomac les attaquent.

Quand une barrière est percée, par une écharde par exemple, les microbes entrent. L’organisme doit alors **les reconnaître comme étrangers** et **les éliminer**.

> Tout élément étranger qui déclenche cette défense s’appelle un **antigène** : un microbe, une toxine, un grain de pollen, une cellule venue d’une autre personne.

L’ensemble des réactions déclenchées par un antigène est la **réponse immunitaire**.`),
    section('2. La réaction inflammatoire', `Une écharde sale reste dans le doigt. Après quelques heures, la peau change. On observe **quatre signes**.

| Signe | Cause |
|---|---|
| **Rougeur** | les petits vaisseaux s’élargissent : plus de sang arrive |
| **Chaleur** | le sang qui arrive est plus chaud que la peau |
| **Gonflement** | du plasma sort des vaisseaux |
| **Douleur** | le gonflement et les substances d’alerte excitent les nerfs |

**Les étapes, dans l’ordre**
1. Des microbes **entrent** et se multiplient.
2. La peau blessée libère des **substances d’alerte**.
3. Les petits vaisseaux **s’élargissent**.
4. Des globules blancs **traversent la paroi** des vaisseaux et arrivent dans la plaie.
5. Ils **mangent** les microbes.

C’est la **réaction inflammatoire**. Elle commence en quelques minutes. Elle est la même pour tous les microbes.

Parfois, il se forme du **pus** : un mélange de microbes, de globules blancs morts et de débris.`),
    section('3. La phagocytose', `Les globules blancs qui mangent les microbes s’appellent des **phagocytes**. Il y en a deux sortes : les **polynucléaires**, au noyau en plusieurs lobes, qui arrivent les premiers, et les **macrophages**, plus gros.

**Les quatre étapes de la phagocytose**

| Étape | Ce qui se passe |
|---|---|
| 1. **Adhésion** | le microbe se colle à la membrane du phagocyte |
| 2. **Ingestion** | la cellule entoure le microbe et l’enferme dans une poche |
| 3. **Digestion** | des sacs d’**enzymes** se vident dans la poche et découpent le microbe |
| 4. **Rejet** | les débris sont rejetés hors de la cellule |

**Et ensuite ?** Trois cas sont possibles.
- Tous les microbes sont détruits : la plaie **guérit**.
- La lutte dure : il se forme un **abcès** plein de pus.
- Les microbes sont les plus forts : ils passent dans la lymphe, puis dans le sang. C’est la **septicémie**, une infection de tout l’organisme. Il faut aller tout de suite à l’hôpital.

C’est pourquoi on **lave et on désinfecte** toujours une plaie, même petite.`),
    section('4. L’organisme fabrique des anticorps', `**Une expérience.** On dispose de trois lots de souris et d’une toxine de microbe, rendue inoffensive par la chaleur et le formol. Elle ne rend plus malade, mais l’organisme la reconnaît encore.

| Lot | Traitement | Quinze jours après, contact avec la vraie toxine |
|---|---|---|
| 1 | rien (témoin) | les souris tombent malades |
| 2 | injection de la toxine inoffensive | les souris restent en bonne santé |
| 3 | injection du **sérum** du lot 2 | les souris restent en bonne santé |

**J’interprète**
- Le lot 1 montre que la toxine est dangereuse : c’est le **témoin**.
- Le lot 2 est protégé : le premier contact a préparé l’organisme.
- Le lot 3 est protégé par le sérum seul : la substance qui protège est **dans le sérum**, donc dans le sang, et pas dans les cellules.

Cette substance est un **anticorps** : une grosse molécule, une **protéine** en forme de **Y**, fabriquée par certains globules blancs, les **lymphocytes B**, après un contact avec un antigène.

Le **sérum** est le liquide qui reste quand le sang a coagulé : du plasma sans la substance qui forme le caillot.`),
    section('5. À chaque antigène son anticorps', `On mélange, sur une plaque, des microbes et des sérums. Quand les anticorps se fixent, ils attachent les microbes entre eux : on voit des **amas**. C’est l’**agglutination**.

| | Microbe X | Microbe Y |
|---|---|---|
| Sérum témoin | pas d’amas | pas d’amas |
| Sérum anti-X | **amas** | pas d’amas |
| Sérum anti-Y | pas d’amas | **amas** |

**Conclusion** : l’anticorps anti-X agit sur X, et seulement sur X. Un anticorps est **spécifique** d’un antigène.

**Pourquoi ?** Les pointes du Y ont une forme qui correspond exactement à celle de l’antigène, comme une **serrure** et sa **clé**.

**À quoi servent ces amas ?** L’ensemble formé par l’antigène et l’anticorps s’appelle le **complexe immun**. Les microbes attachés ne peuvent plus se répandre, et les phagocytes les avalent bien plus facilement. Un anticorps ne tue pas le microbe : il le **neutralise**.`),
    section('6. Le corps se souvient', `On injecte l’antigène X à une souris au jour 0, puis au jour 28. On mesure les anticorps anti-X dans son sang, en unités arbitraires (UA).

| | Premier contact | Deuxième contact |
|---|---|---|
| Délai avant l’apparition des anticorps | 5 jours | 2 jours |
| Taux maximal | 12 UA | 120 UA |
| Durée | quelques semaines | plusieurs mois |
| Nom | **réponse primaire** | **réponse secondaire** |

La réponse secondaire est **plus rapide, plus forte et plus longue**.

**Et si on injecte Y en même temps que X, au jour 28 ?** Les anticorps anti-X augmentent vite et fort, mais les anticorps anti-Y apparaissent lentement et restent peu nombreux. Pour Y, c’est un **premier** contact.

**Conclusion** : après le premier contact, l’organisme garde des **cellules mémoire**, capables de reconnaître X. C’est la **mémoire immunitaire**. Elle est **spécifique**, elle aussi.

C’est pourquoi on n’a la rougeole qu’une fois dans sa vie.`),
    section('7. Qu’est-ce que l’immunité ?', `**L’immunité est la capacité de l’organisme à reconnaître ce qui lui est étranger et à l’éliminer.**

| | Réponse **non spécifique** | Réponse **spécifique** |
|---|---|---|
| Délai | quelques minutes à quelques heures | plusieurs jours |
| Contre | tous les microbes | un seul antigène |
| Acteurs | barrières, phagocytes | lymphocytes et anticorps |
| Mémoire | non | **oui** |

**Deux façons de se défendre spécifiquement**
- Par les **anticorps**, qui circulent dans le sang : c’est l’immunité **à médiation humorale**. Elle agit contre les toxines et les microbes qui restent hors des cellules.
- Par des cellules, les **lymphocytes T**, qui détruisent les cellules infectées : c’est l’immunité **à médiation cellulaire**. Elle agit surtout contre les virus et contre le microbe de la tuberculose.

Dans la réalité, ces défenses travaillent **ensemble** : après la phagocytose, le macrophage présente un morceau du microbe aux lymphocytes et lance ainsi la réponse spécifique.`),
    section('8. Méthode et erreurs fréquentes', `**Lire une courbe d’anticorps**
1. Repère les **injections** : quel antigène, quel jour ?
2. Après chacune, note le **délai**, le **maximum** et la **durée**.
3. Compare les maximums : par combien le taux est-il multiplié ?
4. Demande-toi si c’est un **premier** ou un **deuxième** contact avec cet antigène.
5. Conclus avec les mots : primaire, secondaire, mémoire, spécificité.

**À ne pas confondre**
- **Antigène** (l’élément étranger) et **anticorps** (la molécule de défense).
- **Antiseptique** (sur la peau, contre les microbes) et **anticorps** (dans le sang).
- **Toxine** : poison fabriqué par un microbe. Le tétanos est dû à une toxine : le microbe, lui, reste dans la plaie.
- La **fièvre** et l’**inflammation** ne sont pas des maladies : ce sont des signes que le corps se défend.
- L’anticorps ne mange pas le microbe : c’est le **phagocyte** qui l’élimine.`),
  ],
  essentiel: [
    retenir('definition', 'Antigène et anticorps', 'Un antigène est un élément étranger qui déclenche une réponse immunitaire. Un anticorps est une protéine fabriquée par l’organisme pour neutraliser un antigène précis.'),
    retenir('propriete', 'Réaction inflammatoire', 'Rougeur, chaleur, gonflement, douleur. Les vaisseaux s’élargissent et des globules blancs arrivent dans la plaie.'),
    retenir('propriete', 'Phagocytose', 'Adhésion, ingestion, digestion, rejet des débris. Elle élimine tous les microbes : c’est une réponse non spécifique.'),
    retenir('propriete', 'Spécificité et mémoire', 'Un anticorps ne reconnaît qu’un antigène. Au deuxième contact, la réponse est plus rapide, plus forte et plus longue.'),
    retenir('definition', 'Immunité', 'Capacité de l’organisme à reconnaître ce qui lui est étranger et à l’éliminer.'),
  ],
  visualisations: [
    labo('serum-protege', 'Le sérum qui protège', 'Choisis le sérum donné à la souris, puis l’antigène qu’elle rencontre. Quand reste-t-elle en bonne santé ?'),
    labo('deux-injections', 'Premier et deuxième contact', 'Déplace le jour de la deuxième injection. Que devient la réponse contre X ? Et si c’est Y ?'),
    ordre('Du microbe à la guérison', 'Range les étapes d’une plaie qui guérit.', ['Des microbes entrent par la plaie', 'La peau blessée libère des substances d’alerte', 'Les petits vaisseaux s’élargissent', 'Des globules blancs traversent la paroi des vaisseaux', 'Les microbes sont phagocytés', 'La peau se répare']),
    tri('Spécifique ou non ?', 'Classe chaque défense de l’organisme.', [['barriere', 'Barrière'], ['non', 'Réponse non spécifique'], ['oui', 'Réponse spécifique']], [
      ['La peau', 'barriere', 'Elle empêche les microbes d’entrer.'],
      ['L’acide de l’estomac', 'barriere', 'Il détruit beaucoup de microbes avalés.'],
      ['La phagocytose par un polynucléaire', 'non', 'Elle agit contre tous les microbes.'],
      ['Le gonflement autour d’une écharde', 'non', 'L’inflammation est la même pour tous les microbes.'],
      ['Les anticorps contre la toxine du tétanos', 'oui', 'Ils ne reconnaissent que cette toxine.'],
      ['Les cellules mémoire de la rougeole', 'oui', 'Elles ne reconnaissent que ce virus.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter une expérience', 'Un lapin reçoit du sérum d’un lapin guéri de la maladie A. On le met ensuite en contact avec l’antigène A, puis avec l’antigène B. Il résiste à A, mais tombe malade à cause de B. Que peut-on conclure ?', ['Le lapin n’avait jamais rencontré A. S’il résiste, c’est grâce au sérum.', 'Le sérum contient donc des anticorps anti-A.', 'Ces anticorps ne protègent pas contre B.'], 'Les anticorps se trouvent dans le **sérum** et ils sont **spécifiques** d’un antigène.'),
    exemple('Comparer deux réponses', 'Après une première injection, le taux maximal d’anticorps est de 8 UA. Après la deuxième, il est de 96 UA. Par combien est-il multiplié ? Nomme les deux réponses.', ['On divise le second maximum par le premier : 96 ÷ 8 = 12.', 'La première est la réponse primaire.', 'La seconde, plus forte, est la réponse secondaire : l’organisme a gardé une mémoire.'], 'Le taux est multiplié par **12** lors de la réponse **secondaire**.'),
    exemple('Expliquer un signe', 'Autour d’une plaie, la peau est à 36,5 °C au lieu de 33 °C. De combien sa température a-t-elle augmenté ? Pourquoi ?', ['36,5 − 33 = 3,5.', 'Les petits vaisseaux de la peau se sont élargis.', 'Plus de sang arrive, et le sang est à 37 °C.'], 'La peau a gagné **3,5 °C** : le sang plus abondant la **réchauffe**. C’est un signe d’inflammation.'),
  ],
  exercices: [
    choix(1, 'Un antigène est :', ['une cellule qui mange les microbes', 'un élément étranger qui déclenche une défense', 'un médicament contre les microbes'], 1, 'Un microbe, une toxine ou un grain de pollen sont des **antigènes**.'),
    choix(1, 'La première étape de la phagocytose est :', ['la digestion', 'l’ingestion', 'l’adhésion'], 2, 'Le microbe se **colle** d’abord à la membrane du phagocyte.'),
    choix(1, 'La phagocytose est une réponse :', ['non spécifique', 'spécifique', 'secondaire'], 0, 'Un phagocyte avale **tous** les microbes, quels qu’ils soient.'),
    libre(1, 'Définis : anticorps, réponse immunitaire, agglutination.', '**Anticorps** : protéine en forme de Y, fabriquée par l’organisme, qui se fixe sur un antigène précis.', '**Réponse immunitaire** : ensemble des réactions de défense déclenchées par un antigène.', '**Agglutination** : formation d’amas quand des anticorps attachent entre eux des microbes ou des cellules.'),
    libre(1, 'Cite les quatre signes de la réaction inflammatoire et donne la cause de la rougeur.', '**Rougeur, chaleur, gonflement, douleur.**', 'La peau rougit parce que les petits vaisseaux **s’élargissent** : plus de sang arrive.'),
    nombre(2, 'Après une première injection, une souris a 15 UA d’anticorps au maximum. Après la deuxième, elle en a 150 UA. Par combien le taux est-il multiplié ?', 10, null, '150 ÷ 15 = **10**.'),
    nombre(2, 'Dans une plaie, certains microbes se partagent en deux toutes les 30 minutes. Il y en a 1 000 au départ. Combien y en a-t-il après 2 heures, si rien ne les arrête ?', 16000, null, 'En 2 heures, il y a 4 partages.', '1 000 × 2 × 2 × 2 × 2 = **16 000**.'),
    libre(2, 'Une plaie au doigt est rouge et douloureuse. Au microscope, une goutte de pus montre beaucoup de bactéries et des polynucléaires. Certains polynucléaires contiennent des bactéries. a) Pourquoi y a-t-il autant de bactéries ? b) Pourquoi certaines sont-elles dans les polynucléaires ? c) Comment s’appelle ce phénomène ?', 'a) Elles sont entrées par la plaie et se sont **multipliées** : il y fait chaud, humide, et elles y trouvent de la nourriture.', 'b) Les polynucléaires les ont **avalées** pour les digérer.', 'c) C’est la **phagocytose**.'),
    choix(2, 'Le sérum d’un cobaye forme des amas avec le microbe Y, mais pas avec le microbe X. Ce cobaye :', ['a déjà rencontré X', 'a déjà rencontré Y', 'n’a rencontré aucun microbe'], 1, 'Son sang contient des anticorps **anti-Y** : il a déjà été en contact avec Y.'),
    libre(3, 'On étudie trois lots de souris et la toxine du tétanos. Lot 1 : toxine seule, les souris tombent gravement malades. Lot 2 : sérum d’une souris immunisée contre le tétanos, puis toxine du tétanos ; elles restent en bonne santé. Lot 3 : même sérum, puis toxine de la diphtérie ; elles tombent gravement malades. a) À quoi sert le lot 1 ? b) Explique le résultat du lot 2. c) Explique celui du lot 3.', 'a) C’est le **témoin** : il montre que la toxine rend malade une souris non protégée.', 'b) Le sérum contient des **anticorps** contre la toxine du tétanos : ils la neutralisent.', 'c) Ces anticorps ne reconnaissent pas la toxine de la diphtérie : ils sont **spécifiques**.'),
    libre(3, 'Une souris reçoit l’antigène X au jour 0, puis X et Y ensemble au jour 30. Au jour 40, on mesure 110 UA d’anticorps anti-X et 9 UA d’anticorps anti-Y. a) Explique la différence entre les deux valeurs. b) Que prévois-tu si on injecte de nouveau Y au jour 60 ?', 'a) Pour X, c’est le **deuxième** contact : la réponse est secondaire, rapide et forte, grâce à la mémoire. Pour Y, c’est le **premier** : la réponse est primaire, lente et faible.', 'b) Le taux d’anticorps anti-Y augmentera vite et fortement : ce sera une réponse **secondaire** contre Y.'),
    libre(3, 'Le tétanos est causé par une bactérie qui vit dans la terre. Elle reste dans la plaie, mais les muscles de tout le corps se contractent. a) Comment une plaie peut-elle avoir un effet sur tout le corps ? b) Pourquoi les phagocytes de la plaie ne suffisent-ils pas ? c) Quelle défense agit contre une toxine ?', 'a) La bactérie fabrique une **toxine** qui passe dans le sang et atteint les nerfs.', 'b) Ils avalent les bactéries, mais la toxine est une molécule **dissoute**, qui circule loin de la plaie.', 'c) Les **anticorps** : ils circulent dans le sang et neutralisent la toxine.'),
  ],
  questions: [
    qr('Pourquoi a-t-on de la fièvre ?', 'Des substances d’alerte passent dans le sang et règlent le corps sur une température plus haute. Beaucoup de microbes se multiplient alors moins vite. Une forte fièvre doit être surveillée par un soignant.'),
    qr('Faut-il presser un bouton plein de pus ?', 'Non. On risque de pousser les microbes plus loin dans la peau, ou dans le sang. On nettoie, on désinfecte et on laisse guérir.'),
    qr('Pourquoi attrape-t-on plusieurs fois le rhume ?', 'Il existe plus de cent virus du rhume. La mémoire contre l’un ne protège pas contre les autres : elle est spécifique.'),
    qr('Une greffe est-elle un antigène ?', 'Oui, sauf entre vrais jumeaux. L’organisme reconnaît les cellules d’une autre personne comme étrangères : c’est pourquoi une greffe peut être rejetée.'),
  ],
  activite: {
    type: 'tp',
    titre: 'De l’écharde aux anticorps',
    objectif: 'Suivre une plaie heure par heure, observer la phagocytose, puis montrer que les anticorps sont spécifiques et que l’organisme a une mémoire.',
    consignes: ['Poste 1 : laisse évoluer une plaie sale, range les cinq étapes, puis recommence en lavant la plaie.', 'Poste 2 : avance le film et nomme les quatre étapes de la phagocytose.', 'Poste 3 : mélange les sérums et les microbes, puis identifie le sérum mystère.', 'Poste 4 : injecte deux fois l’antigène à la souris et mesure ses anticorps.'],
    questions: [qr('Pourquoi une plaie lavée tôt est-elle moins rouge ?', 'Il reste très peu de microbes : l’alerte est faible, donc les vaisseaux s’élargissent peu.'), qr('Quelle mesure prouve que l’organisme a une mémoire ?', 'Au deuxième contact avec X, le taux d’anticorps monte plus vite et environ dix fois plus haut.')],
  },
  fiche: {
    titre: 'TP : modéliser la spécificité des anticorps et la mémoire',
    objectifs: ['Modéliser la liaison entre un anticorps et un antigène.', 'Tracer une courbe d’anticorps à partir de mesures.', 'Critiquer un modèle.'],
    prerequis: ['Savoir découper avec soin.', 'Savoir tracer une courbe.'],
    problematique: 'Pourquoi un anticorps contre un microbe ne protège-t-il pas contre un autre ?',
    hypotheses: ['L’anticorps et l’antigène ont des formes qui s’emboîtent.', 'L’anticorps agit contre tous les microbes, mais plus ou moins fort.', 'L’anticorps change de forme selon le microbe.'],
    materiel: { virtuel: ['Atelier 3D « De l’écharde aux anticorps » : plaie, phagocytose, sérums, courbe.'], reel: ['Du carton de deux couleurs, des ciseaux, un crayon', 'Des bouchons de bouteille pour représenter les microbes', 'De la pâte à modeler', 'Du papier millimétré'] },
    securite: ['Découper assis, ciseaux pointés vers la table.', 'Aucun prélèvement de sang en classe.', 'Aucun animal vivant.'],
    protocole: ['Découper six anticorps en forme de Y dans le carton bleu : creux pointu au bout de chaque bras.', 'Découper six anticorps dans le carton orange : creux rond au bout de chaque bras.', 'Fixer sur dix bouchons des pointes en pâte à modeler (microbe X), et sur dix autres des boules (microbe Y).', 'Poser les bouchons X sur la table et emboîter les anticorps bleus : chaque anticorps doit relier deux bouchons.', 'Recommencer avec les anticorps orange. Noter ce qui se passe.', 'Faire de même avec les bouchons Y.', 'Tracer la courbe avec ces mesures. Jours : 0, 7, 14, 21, 28, 32, 36, 50. Taux (UA) : 0, 1, 12, 7, 4, 30, 120, 93.'],
    tableau: tableau('Emboîtement des modèles', ['Anticorps', 'Avec les microbes X (pointes)', 'Avec les microbes Y (boules)'], ['bleu, creux pointu', 'orange, creux rond'], ['Bleu : s’emboîte avec X et forme des amas ; ne s’emboîte pas avec Y.', 'Orange : ne s’emboîte pas avec X ; s’emboîte avec Y et forme des amas.']),
    observations: ['Compte les bouchons de ton plus grand amas.', 'Sur la courbe, repère le jour de la deuxième injection : le taux remonte juste après.'],
    questions: [qr('Que montre ce modèle ?', 'La spécificité : une forme de creux ne correspond qu’à une forme d’antigène. Il montre aussi comment se forment les amas.'), qr('Quelles sont ses limites ?', 'Un vrai anticorps est environ cent fois plus petit qu’une bactérie, et chaque microbe porte des milliers d’antigènes de formes variées.')],
    conclusion: 'Un anticorps se fixe seulement sur l’antigène qui a la bonne forme : il est spécifique. La courbe montre que la deuxième réponse est plus rapide et plus forte : l’organisme a gardé une mémoire.',
    criteres: ['Les anticorps en carton relient bien deux microbes.', 'Les axes de la courbe portent un titre et une unité.', 'La conclusion emploie les mots spécificité et mémoire.'],
  },
  quiz: [
    quiz('Autour d’une plaie infectée, la peau est chaude parce que :', ['les microbes brûlent la peau', 'plus de sang y arrive', 'la sueur est bloquée'], 1, 'Les vaisseaux élargis laissent passer plus de sang chaud.'),
    quiz('L’ordre des étapes de la phagocytose est :', ['ingestion, adhésion, rejet, digestion', 'adhésion, ingestion, digestion, rejet', 'adhésion, digestion, ingestion, rejet'], 1, 'Le microbe se colle, entre, est digéré, puis ses débris sortent.'),
    quiz('Les anticorps se trouvent surtout :', ['dans le sérum du sang', 'dans les globules rouges', 'dans l’estomac'], 0, 'On peut protéger un animal avec le sérum d’un animal immunisé.'),
    quiz('Un anticorps anti-X :', ['agit contre tous les microbes', 'agit seulement contre X', 'digère le microbe X'], 1, 'Il est spécifique : sa forme correspond à celle de X.'),
    quiz('Au deuxième contact avec un antigène, la réponse est :', ['plus lente et plus faible', 'plus rapide et plus forte', 'identique'], 1, 'L’organisme a gardé une mémoire.'),
  ],
});
