// SVT 3e, L5 : La fermentation, un autre moyen de se procurer de l'énergie. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(5, 'La fermentation, un autre moyen de se procurer de l’énergie', 'Au travail, les levures !', {
  objectifs: [
    'Décrire une expérience qui montre que les levures fermentent sans air.',
    'Écrire le bilan de la fermentation alcoolique et celui de la fermentation lactique.',
    'Comparer la respiration et la fermentation : substances utilisées, substances rejetées, énergie libérée.',
    'Expliquer la fabrication du pain et du yaourt.',
    'Expliquer l’effet de la température sur les microbes.',
  ],
  prerequis: ['La cellule, unité du vivant (6e).', 'Les microbes : bactéries, champignons microscopiques.', 'Le test à l’eau de chaux : elle se trouble avec le gaz carbonique.'],
  cours: [
    section('1. Des êtres vivants dans la pâte', `Un boulanger mélange de la farine, de l’eau, du sel et un peu de **levure**. Une heure plus tard, la pâte a doublé de volume. Que s’est-il passé ?

La levure n’est pas une poudre chimique : c’est un amas d’**êtres vivants**. Au microscope, on voit des cellules ovales, larges de moins d’un centième de millimètre. Ce sont des **champignons à une seule cellule**.

Une levure se nourrit, grandit et se multiplie par **bourgeonnement** : une petite bosse pousse sur la cellule, grossit, puis se détache.

Comme tout être vivant, elle a besoin d’**énergie**. Elle la tire surtout du **glucose**, un sucre simple. Dans la pâte, l’air manque vite. Comment fait-elle alors ?`),
    section('2. L’expérience du flacon', `On prépare trois flacons identiques, à 35 °C, fermés à l’air. Le gaz qui s’échappe traverse de l’eau de chaux.

| Flacon | Contenu | Eau de chaux | Glucose après 3 h | Alcool après 3 h |
|---|---|---|---|---|
| 1 | eau, glucose, levures **vivantes** | trouble | absent | **présent** |
| 2 | eau, glucose, levures **bouillies** | limpide | présent | absent |
| 3 | eau, levures vivantes, **sans glucose** | limpide | absent | absent |

**J’interprète**
- Flacon 1 : le glucose a disparu. De l’**alcool** et du **gaz carbonique** sont apparus.
- Flacon 2, le **témoin** : sans levures vivantes, rien ne change. Ce sont donc bien les levures qui agissent.
- Flacon 3 : sans glucose, les levures ne produisent rien. Le glucose est bien la matière première.

**Je conclus** : sans air, les levures vivantes transforment le glucose en alcool et en gaz carbonique. C’est la **fermentation alcoolique**.`),
    section('3. Le bilan de la fermentation alcoolique', `> **glucose → alcool + gaz carbonique + un peu d’énergie**

L’alcool formé s’appelle l’**éthanol**. Avec les formules chimiques :

> C₆H₁₂O₆ → 2 C₂H₆O + 2 CO₂

**Rien ne se perd.** 180 g de glucose donnent 92 g d’alcool et 88 g de gaz carbonique : 92 + 88 = 180.

Il n’y a **pas de dioxygène** dans ce bilan : la fermentation se passe d’air.

**Attention.** L’alcool est une substance dangereuse pour la santé. En classe, on le détecte avec un réactif, on ne goûte jamais.`),
    section('4. La fermentation lactique', `D’autres microbes fermentent sans fabriquer d’alcool. Ce sont des **bactéries**, les **ferments lactiques**.

Le lait contient un sucre, le **lactose**. Les ferments lactiques le transforment en **acide lactique** :

> **sucre du lait → acide lactique + un peu d’énergie**

**Conséquences**
1. Le lait devient **acide** : son pH passe d’environ 6,6 à moins de 4,6.
2. Vers pH 4,6, les protéines du lait s’accrochent entre elles : le lait **caille**. Il ne coule plus.
3. L’acidité empêche beaucoup d’autres microbes de se développer : le lait caillé se conserve mieux que le lait frais.

Au Sénégal, le **lait caillé** (*soow*) est obtenu ainsi. Le yaourt aussi : une cuillerée de yaourt suffit à ensemencer un litre de lait tiède.

**Nos muscles aussi.** Lors d’un effort très violent, quand le dioxygène n’arrive pas assez vite, les cellules des muscles produisent elles aussi de l’acide lactique pendant un court moment.`),
    section('5. Respirer ou fermenter ?', `Donnons cette fois de l’**air** aux levures : une petite pompe envoie des bulles dans le flacon. L’eau de chaux se trouble encore, le glucose disparaît encore, mais il n’y a **pas d’alcool**. Les levures **respirent**.

| | Respiration | Fermentation alcoolique |
|---|---|---|
| Air | **nécessaire** | inutile |
| Substances utilisées | glucose et dioxygène | glucose |
| Substances rejetées | eau et gaz carbonique | alcool et gaz carbonique |
| Énergie pour 1 g de glucose | environ **16 kJ** | environ **1,2 kJ** |
| Multiplication des levures | rapide | lente |

**Pourquoi un si grand écart ?** Dans la respiration, le glucose est **entièrement** transformé en eau et en gaz carbonique. Dans la fermentation, la transformation s’arrête en chemin : il reste beaucoup d’énergie dans l’alcool. La preuve : l’alcool brûle.

**Points communs** : les deux phénomènes utilisent du glucose, se passent dans des **cellules vivantes** et **libèrent de l’énergie**.`),
    section('6. La température compte', `Les levures et les ferments sont vivants : la température change leur activité.

| Température | Levures dans la pâte | Ferments dans le lait |
|---|---|---|
| réfrigérateur, 5 °C | presque arrêtées | arrêtés |
| 20 °C | lentes | très lents |
| **35 °C** | **très actives** | assez actifs |
| **43 °C** | ralenties | **très actifs** |
| 60 °C et plus | mortes | morts |

**À retenir** : le **froid ralentit** les microbes, mais ne les tue pas. Une **forte chaleur les tue**.

C’est pour cela que l’on conserve la viande et le lait au froid, et que l’on fait bouillir un lait cru avant de le boire.`),
    section('7. Du microbe à l’assiette', `**Le pain**
1. On pétrit la pâte : elle devient élastique et retient les gaz.
2. On la laisse reposer au tiède : les levures dégagent du **gaz carbonique**, la pâte **lève**.
3. On la met au four : la chaleur dilate le gaz, puis tue les levures. L’alcool s’évapore.
4. Les **trous de la mie** sont la trace des bulles de gaz.

**Le yaourt**
1. On fait bouillir le lait pour tuer les microbes indésirables.
2. On le laisse refroidir jusqu’à **43 °C** environ.
3. On ajoute une cuillerée de yaourt, qui contient des ferments vivants.
4. On garde au chaud quatre à cinq heures, puis au froid pour arrêter la fermentation.

**D’autres exemples** : les fromages, la choucroute, le *nététou* (graines de néré fermentées par des bactéries), et le biogaz, un combustible obtenu à partir de déchets par des bactéries qui vivent sans air.`),
    section('8. Méthode et erreurs fréquentes', `**Interpréter une expérience avec témoin**
1. Repère ce qui **change** entre le flacon testé et le témoin : une seule chose à la fois.
2. Compare les résultats : qu’est-ce qui a **disparu** ? qu’est-ce qui est **apparu** ?
3. Conclus en une phrase, avec le nom du phénomène.

**À ne pas confondre**
- **Fermentation** et **pourriture** : la première est provoquée par des microbes choisis, la seconde par n’importe quels microbes.
- **Fermentation alcoolique** (levures, alcool, gaz carbonique) et **fermentation lactique** (bactéries, acide lactique).
- La fermentation libère **peu** d’énergie, mais pas zéro.
- C’est le **gaz carbonique** qui fait lever la pâte, pas l’alcool.
- Une levure est un **champignon**, un ferment lactique est une **bactérie**.`),
  ],
  essentiel: [
    retenir('definition', 'Fermentation', 'Transformation d’un sucre par des microbes, sans air, qui libère un peu d’énergie.'),
    retenir('propriete', 'Fermentation alcoolique', 'Les levures transforment le glucose en alcool et en gaz carbonique.'),
    retenir('propriete', 'Fermentation lactique', 'Les ferments lactiques, des bactéries, transforment le sucre du lait en acide lactique : le lait caille.'),
    retenir('propriete', 'Respiration et fermentation', 'Pour la même quantité de glucose, la respiration libère beaucoup plus d’énergie que la fermentation.'),
    retenir('propriete', 'Température', 'Le froid ralentit les microbes, une température douce les active, une forte chaleur les tue.'),
  ],
  visualisations: [
    labo('bilan-levure', 'Avec ou sans air ?', 'Donne ou retire l’air, puis règle la quantité de glucose. Compare les substances rejetées et l’énergie libérée.'),
    labo('douce-chaleur', 'Chacun sa température', 'Déplace la température et compare l’activité des levures et des ferments lactiques.'),
    ordre('Du lait au yaourt', 'Range les étapes de la fabrication.', ['Faire bouillir le lait', 'Laisser refroidir vers 43 °C', 'Ajouter une cuillerée de yaourt', 'Garder au chaud quatre à cinq heures', 'Mettre au réfrigérateur']),
    tri('Respiration ou fermentation ?', 'Classe chaque phrase.', [['resp', 'Respiration'], ['ferm', 'Fermentation']], [
      ['Elle utilise du dioxygène', 'resp', 'La fermentation se passe d’air.'],
      ['Elle produit de l’alcool chez les levures', 'ferm', 'C’est la fermentation alcoolique.'],
      ['Elle libère environ 16 kJ pour 1 g de glucose', 'resp', 'Le glucose est entièrement transformé.'],
      ['Elle fait cailler le lait', 'ferm', 'Les bactéries produisent de l’acide lactique.'],
      ['Elle rejette de l’eau et du gaz carbonique', 'resp', 'La fermentation alcoolique rejette de l’alcool, pas de l’eau.'],
      ['Elle fait lever la pâte à pain, à l’abri de l’air', 'ferm', 'Le gaz carbonique des levures gonfle la pâte.'],
    ]),
  ],
  exemples: [
    exemple('Interpréter des tests', 'Un flacon fermé contient de l’eau, du glucose et des levures. Au début : glucose présent, alcool absent. Après trois heures : glucose absent, alcool présent, eau de chaux trouble. Que s’est-il passé ?', ['Ce qui a disparu : le glucose.', 'Ce qui est apparu : l’alcool, et du gaz carbonique car l’eau de chaux est trouble.', 'Le flacon est fermé : les levures manquent d’air.'], 'Les levures ont fait une **fermentation alcoolique** : glucose → alcool + gaz carbonique.'),
    exemple('Calculer une masse', 'Des levures fermentent 90 g de glucose. On sait que 180 g de glucose donnent 92 g d’alcool et 88 g de gaz carbonique. Quelles masses obtient-on ?', ['90 g, c’est la moitié de 180 g.', 'Alcool : 92 ÷ 2 = 46.', 'Gaz carbonique : 88 ÷ 2 = 44.', 'Vérification : 46 + 44 = 90.'], 'On obtient **46 g d’alcool** et **44 g de gaz carbonique**.'),
    exemple('Comparer deux énergies', 'Une culture de levures reçoit 5 g de glucose. La respiration libère 16 kJ par gramme, la fermentation 1,2 kJ par gramme. Compare l’énergie libérée avec et sans air.', ['Avec air : 5 × 16 = 80, soit 80 kJ.', 'Sans air : 5 × 1,2 = 6, soit 6 kJ.', '80 ÷ 6 ≈ 13.'], 'Avec de l’air, les levures obtiennent environ **13 fois plus d’énergie**. Elles se multiplient donc davantage.'),
  ],
  exercices: [
    choix(1, 'Une levure est :', ['une bactérie', 'un champignon à une seule cellule', 'une poudre chimique'], 1, 'C’est un **champignon** microscopique, bien vivant.'),
    choix(1, 'La fermentation alcoolique produit :', ['de l’alcool et du gaz carbonique', 'de l’eau et du dioxygène', 'du glucose et de l’alcool'], 0, 'Le glucose est utilisé, il n’est pas produit.'),
    choix(1, 'Ce qui fait lever la pâte à pain, c’est :', ['l’alcool', 'le sel', 'le gaz carbonique'], 2, 'Les bulles de **gaz carbonique** restent prisonnières de la pâte.'),
    libre(1, 'Définis : fermentation, ferments lactiques, témoin.', '**Fermentation** : transformation d’un sucre par des microbes, sans air, qui libère un peu d’énergie.', '**Ferments lactiques** : bactéries qui transforment le sucre du lait en acide lactique.', '**Témoin** : expérience de comparaison où un seul facteur est changé.'),
    libre(1, 'Vrai ou faux ? Corrige si c’est faux. a) La fermentation a besoin de dioxygène. b) Le yaourt est fabriqué par des levures. c) Le froid tue les microbes. d) La fermentation libère moins d’énergie que la respiration.', 'a) Faux : elle se passe **sans air**.', 'b) Faux : il est fabriqué par des **bactéries**, les ferments lactiques.', 'c) Faux : le froid les **ralentit**. C’est la forte chaleur qui les tue.', 'd) Vrai : environ treize fois moins pour la même quantité de glucose.'),
    nombre(2, '180 g de glucose donnent 92 g d’alcool par fermentation. Quelle masse d’alcool, en grammes, donnent 45 g de glucose ?', 23, 'g', '45 g, c’est le quart de 180 g : 180 ÷ 4 = 45.', '92 ÷ 4 = **23** g.'),
    nombre(2, 'La respiration libère 16 kJ par gramme de glucose. Quelle énergie, en kilojoules, libèrent 25 g de glucose ?', 400, 'kJ', '25 × 16 = **400** kJ.'),
    nombre(2, 'Dans un rectangle de comptage, on voit 36 levures. Une levure comptée vaut 2 millions de levures par mL. Combien y a-t-il de millions de levures par mL ?', 72, 'millions', '36 × 2 = **72** millions par mL.'),
    libre(2, 'Un élève prépare deux pots de lait à 42 °C : le pot A avec des ferments, le pot B sans ferments. Après cinq heures, A a caillé et son pH est 4,4 ; B est liquide et son pH est 6,6. a) À quoi sert B ? b) Comment l’acidité a-t-elle évolué dans A ? c) Explique pourquoi A a caillé.', 'a) B est le **témoin** : il montre que le lait seul ne caille pas en cinq heures.', 'b) Le pH a baissé de 6,6 à 4,4 : le lait est devenu **plus acide**.', 'c) Les ferments ont transformé le sucre du lait en **acide lactique**. L’acidité fait s’agglutiner les protéines du lait.'),
    libre(3, 'On compte des levures dans un jus sucré, en millions par mL : 10 à 0 h, 28 à 2 h, 63 à 4 h, 100 à 6 h, 122 à 8 h, 131 à 10 h. a) Décris l’évolution. b) Quand la population augmente-t-elle le plus vite ? c) Pourquoi ralentit-elle à la fin ?', 'a) Le nombre de levures augmente de **10 à 131** millions par mL en 10 h.', 'b) Entre 4 h et 6 h : 100 − 63 = 37 millions de plus en deux heures.', 'c) Le glucose s’épuise : les levures ont de moins en moins de nourriture et se multiplient moins.'),
    libre(3, 'Trois élèves préparent la même pâte à pain. Awa la laisse à 5 °C, Modou à 35 °C, Fatou à 60 °C. Après une heure, une seule a bien levé. Laquelle ? Explique les trois résultats, puis dis ce qui se passe si Awa et Fatou placent ensuite leur pâte à 35 °C.', '**Modou** : à 35 °C, les levures sont très actives et dégagent beaucoup de gaz carbonique.', '**Awa** : à 5 °C, les levures sont ralenties. **Fatou** : à 60 °C, elles sont mortes.', 'Placée à 35 °C, la pâte d’Awa **lève** : ses levures étaient seulement ralenties. Celle de Fatou ne lève pas : ses levures sont mortes.'),
    libre(3, 'Un coureur fait un sprint de 200 m. Ses muscles produisent de l’acide lactique, alors que lors d’une longue marche ils n’en produisent presque pas. Propose une explication, puis dis pourquoi il ne peut pas courir un marathon à la vitesse d’un sprint.', 'Pendant le sprint, les muscles ont besoin de beaucoup d’énergie très vite. Le dioxygène **n’arrive pas assez vite** : une partie du glucose est transformée par **fermentation lactique**.', 'Pendant la marche, le dioxygène suffit : les cellules **respirent**.', 'La fermentation libère très peu d’énergie par gramme de glucose. Les réserves de glucose s’épuiseraient vite : on ne peut pas tenir longtemps ainsi.'),
  ],
  questions: [
    qr('Y a-t-il de l’alcool dans le pain ?', 'Il s’en forme un peu dans la pâte, mais il s’évapore presque entièrement pendant la cuisson.'),
    qr('Pourquoi une bouteille de jus maison peut-elle déborder quand on l’ouvre ?', 'Des levures présentes sur les fruits ont fermenté le sucre du jus. Le gaz carbonique s’est accumulé sous pression. C’est pourquoi on garde ces jus au froid et peu de temps.'),
    qr('Qui a compris le rôle des microbes dans la fermentation ?', 'Le savant français Louis Pasteur, à partir de 1857. Il a montré que chaque fermentation est due à un microbe particulier, et l’a appelée « la vie sans air ».'),
    qr('Le yaourt contient-il encore des microbes vivants quand on le mange ?', 'Oui, des millions de bactéries par gramme. Elles sont sans danger et facilitent la digestion du sucre du lait.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Au travail, les levures !',
    objectif: 'Montrer ce que font les levures et les ferments lactiques, et comparer respiration et fermentation.',
    consignes: ['Poste 1 : laisse des levures sans air, puis avec de l’air ; teste le glucose et l’alcool, et prépare un témoin.', 'Poste 2 : fais lever cinq pâtes à cinq températures, puis mets-les au four.', 'Poste 3 : transforme du lait en yaourt et penche les pots pour vérifier.', 'Poste 4 : compte les levures de deux cultures, avec et sans air.'],
    questions: [qr('Quel résultat montre que les levures respirent quand elles reçoivent de l’air ?', 'Le glucose disparaît et du gaz carbonique se dégage, mais le test de l’alcool reste négatif.'), qr('Pourquoi y a-t-il plus de levures dans la culture avec air ?', 'La respiration libère beaucoup plus d’énergie. Les levures peuvent fabriquer davantage de cellules avec la même quantité de glucose.')],
  },
  fiche: {
    titre: 'TP : le ballon qui se gonfle tout seul',
    objectifs: ['Mettre en évidence un dégagement de gaz par des levures.', 'Étudier l’effet de la température.', 'Utiliser un témoin.'],
    prerequis: ['Savoir mesurer un volume et une température.', 'Savoir ce qu’est un témoin.'],
    problematique: 'De quoi les levures ont-elles besoin pour produire du gaz ?',
    hypotheses: ['Elles ont besoin de sucre.', 'Elles ont besoin d’une température douce.', 'Elles ont besoin de lumière.'],
    materiel: { virtuel: ['Atelier 3D « Au travail, les levures ! » : flacon, pâtes à pain, pots de lait, comptage.'], reel: ['Quatre petites bouteilles en plastique identiques', 'Quatre ballons de baudruche', 'Un sachet de levure de boulanger', 'Du sucre, de l’eau tiède et de l’eau froide', 'Un thermomètre et un mètre ruban', 'Une cuillère et un entonnoir'] },
    securite: ['Ne pas boire le contenu des bouteilles.', 'Ne pas remplacer le ballon par un bouchon : la bouteille pourrait éclater.', 'Pas d’eau à plus de 40 °C.'],
    protocole: ['Numéroter les bouteilles de 1 à 4.', 'Bouteille 1 : eau tiède à 35 °C, deux cuillerées de sucre, une cuillerée de levure.', 'Bouteille 2 : la même chose, sans sucre.', 'Bouteille 3 : la même chose que la 1, mais avec de l’eau froide, au réfrigérateur ou dans la glace.', 'Bouteille 4 : eau tiède et sucre, sans levure.', 'Coiffer chaque bouteille d’un ballon et attendre une heure.', 'Mesurer le tour de chaque ballon toutes les 15 minutes, puis dégager le gaz du ballon 1 dans de l’eau de chaux si l’on en dispose.'],
    tableau: tableau('Tour des ballons', ['Bouteille', 'Contenu', 'Tour après 15 min', 'Tour après 30 min', 'Tour après 60 min'], ['1', '2', '3', '4'], ['1 : le ballon gonfle nettement.', '2 : il gonfle très peu ou pas du tout.', '3 : il gonfle très peu.', '4 : il ne gonfle pas.', 'Les mesures exactes dépendent de la levure et de la température.']),
    observations: ['Note l’aspect de la surface : mousse, bulles.', 'Note l’odeur en approchant l’air vers ton nez avec la main.'],
    questions: [qr('Quelle bouteille montre que le sucre est nécessaire ?', 'La bouteille 2 comparée à la 1 : seul le sucre change.'), qr('À quoi sert la bouteille 4 ?', 'C’est le témoin sans levure : elle montre que l’eau sucrée seule ne dégage pas de gaz.')],
    conclusion: 'Les levures produisent du gaz carbonique quand elles ont du sucre et une température douce. Le froid les ralentit. Dans la bouteille, l’air manque vite : elles fermentent.',
    criteres: ['Un seul facteur change entre deux bouteilles comparées.', 'Les mesures sont notées avec leur unité.', 'La conclusion répond à chaque hypothèse.'],
  },
  quiz: [
    quiz('Sans air, les levures :', ['meurent aussitôt', 'fermentent', 'fabriquent du dioxygène'], 1, 'La fermentation leur procure un peu d’énergie.'),
    quiz('Le lait caille quand :', ['son pH descend vers 4,6', 'son pH monte vers 9', 'on le refroidit'], 0, 'L’acide lactique agglutine les protéines du lait.'),
    quiz('Le glucose disparaît, l’eau de chaux se trouble, il n’y a pas d’alcool. Les levures ont :', ['fermenté', 'respiré', 'arrêté de vivre'], 1, 'L’absence d’alcool montre qu’elles ont utilisé le dioxygène.'),
    quiz('À 60 °C, les levures d’une pâte sont :', ['très actives', 'ralenties', 'mortes'], 2, 'Une forte chaleur tue les cellules.'),
    quiz('Pour 1 g de glucose, la respiration libère :', ['autant d’énergie que la fermentation', 'environ 13 fois plus', 'environ 13 fois moins'], 1, '16 kJ contre 1,2 kJ environ.'),
  ],
});
