// SVT 3e, L10 : Aide à l'immunité. Contenu original SymLab.
import { choix, exemple, labo, lecon, libre, nombre, ordre, qr, quiz, retenir, section, tableau, tri } from './commun.js';

export default lecon(10, 'Aide à l’immunité', 'Vaccin, sérum ou antibiotique ?', {
  objectifs: [
    'Raconter comment la vaccination, la sérothérapie et l’antibiothérapie ont été découvertes.',
    'Expliquer le principe de la vaccination et l’importance des rappels.',
    'Comparer un vaccin et un sérum, et expliquer l’intérêt de la sérovaccination.',
    'Interpréter un antibiogramme pour choisir l’antibiotique le plus efficace.',
    'Justifier les règles d’un bon usage des antibiotiques.',
  ],
  prerequis: ['Antigène, anticorps, spécificité, réponse primaire et réponse secondaire (L7).', 'Les différences entre une bactérie et un virus (L5).', 'Lire une courbe et un tableau de mesures.'],
  cours: [
    section('1. Quand les défenses arrivent trop tard', `Malick, 9 ans, marche sur un clou rouillé. La plaie est petite. Mais la terre du clou contient des spores de la bactérie du **tétanos**. Dans la plaie, elle fabrique une **toxine**, un poison qui bloque les muscles.

L’organisme de Malick sait fabriquer des anticorps contre cette toxine. Le problème est le **temps** : une première réponse demande une à deux semaines, alors que la toxine agit en quelques jours.

Il existe trois façons d’aider l’organisme.

| Moyen | Ce que l’on apporte | Quand |
|---|---|---|
| **Vaccination** | un antigène rendu inoffensif | avant la maladie |
| **Sérothérapie** | des anticorps tout prêts | en urgence |
| **Antibiothérapie** | une substance qui agit sur les bactéries | pendant une infection par une bactérie |

> La vaccination **prévient**. Le sérum et l’antibiotique **soignent**.`),
    section('2. La vaccination : une idée née dans une étable', `**Edward Jenner, 1796.** La variole est alors une maladie terrible, qui tue souvent et laisse des cicatrices. En Angleterre, le médecin **Edward Jenner** entend dire que les femmes qui traient les vaches n’attrapent pas la variole. Elles ont souvent attrapé la **vaccine**, une maladie légère des vaches.
1. Le 14 mai 1796, il prélève un peu de liquide dans un bouton de vaccine, sur la main d’une fermière.
2. Il l’introduit sous la peau d’un garçon de 8 ans, James Phipps. L’enfant a un peu de fièvre, puis guérit.
3. Quelques semaines plus tard, il le met en contact avec la variole. L’enfant **ne tombe pas malade**.

Aujourd’hui, un tel essai sur un enfant serait **interdit** : chaque vaccin est étudié pendant des années, avec l’accord des personnes et des règles strictes.

**Louis Pasteur, à partir de 1880.** Il montre que l’on peut **affaiblir** un microbe au laboratoire et s’en servir pour protéger. En **1885**, il soigne avec succès Joseph Meister, 9 ans, mordu par un chien enragé. En hommage à Jenner, il appelle tous ces produits des **vaccins**, du mot latin *vacca*, la vache.

**Le principe.** Un vaccin contient un **antigène rendu inoffensif** : un microbe tué, un microbe affaibli, un morceau de microbe, ou une **anatoxine**, c’est-à-dire une toxine qui a perdu son pouvoir toxique. L’organisme réagit comme devant le vrai danger : il fabrique des anticorps **et garde des cellules mémoire**. C’est une réponse primaire sans la maladie.

Grâce à la vaccination, la variole a disparu : l’Organisation mondiale de la santé l’a annoncé en **1980**.`),
    section('3. Pourquoi des rappels ?', `Voici le taux d’anticorps d’un enfant, en unités arbitraires (UA). Il faut **20 UA** pour être protégé.

| Moment | Taux au plus haut | Ce qui se passe ensuite |
|---|---|---|
| Après la 1re dose | 14 UA | le taux redescend vite |
| Après la 2e dose, un mois plus tard | 90 UA | le taux redescend en quelques mois |
| Après le rappel, six mois plus tard | 180 UA | le taux redescend très lentement |

**J’observe** : à chaque dose, le taux monte plus vite, plus haut, et baisse plus lentement.

**J’interprète.** La première dose déclenche une réponse **primaire**, lente et faible. Elle laisse des cellules mémoire. Les doses suivantes déclenchent des réponses **secondaires**, rapides et fortes. Elles augmentent aussi le nombre de cellules mémoire.

> Un **rappel** est une nouvelle dose du même vaccin. Il **renforce la mémoire** et prolonge la protection.

**Et si l’on espace mal les doses ?** Deux doses trop rapprochées sont moins utiles : la mémoire n’a pas eu le temps de se former. C’est pourquoi un **calendrier** est prévu pour chaque vaccin. Il est écrit dans le **carnet de santé**.

**Protéger les autres.** Quand presque tout le monde est vacciné, le microbe ne trouve plus personne à contaminer. Les bébés trop jeunes et les malades fragiles sont alors protégés aussi.`),
    section('4. La sérothérapie : prêter des anticorps', `**Une découverte en trois temps**
- **1888** : à Paris, **Émile Roux** et **Alexandre Yersin** montrent que la bactérie de la **diphtérie**, une maladie de la gorge, tue par une **toxine**.
- **1890** : à Berlin, **Emil von Behring** et **Shibasaburo Kitasato** injectent de faibles doses de toxine à des animaux. Leur sérum devient capable de **neutraliser** la toxine, même chez un autre animal.
- **1894** : Roux soigne des enfants malades de la diphtérie avec du **sérum de cheval**. Le nombre de morts diminue environ de moitié.

**Le principe**
1. On injecte une **anatoxine** à un cheval, plusieurs fois. Il ne tombe pas malade et fabrique beaucoup d’anticorps.
2. On prélève un peu de son sang et on en sépare le **sérum**, riche en anticorps.
3. On injecte ce sérum au malade. Les anticorps neutralisent **tout de suite** la toxine.

**La limite.** Les anticorps reçus sont détruits peu à peu. En quelques semaines, il n’en reste presque plus. L’organisme n’a rien fabriqué et n’a **aucune mémoire** : c’est une immunité **passive**.

Aujourd’hui, on utilise de plus en plus des anticorps **humains**, qui provoquent moins de réactions que ceux du cheval.`),
    section('5. Vaccin et sérum : comparer, puis associer', `| | Vaccin | Sérum |
|---|---|---|
| **On injecte** | un antigène inoffensif | des anticorps |
| **Qui fabrique les anticorps ?** | la personne elle-même | un animal ou une autre personne |
| **Immunité** | active | passive |
| **Début de l’effet** | lent : une à deux semaines, ou plus | immédiat |
| **Durée** | longue : des années, avec des rappels | courte : quelques semaines |
| **Mémoire** | oui | non |
| **Rôle** | prévenir | soigner en urgence |
| **Point commun** | action **spécifique** : contre un seul microbe ou une seule toxine | action **spécifique** |

**La sérovaccination.** Que donner à Malick, qui n’a jamais été vacciné contre le tétanos ?
- Le **sérum seul** le protège maintenant, mais plus au bout de deux mois.
- Le **vaccin seul** le protégera plus tard, mais pas pendant les premiers jours.
- **Les deux ensemble**, à deux endroits du corps : le sérum agit pendant que le vaccin prépare la suite. C’est la **sérovaccination**. Des rappels la complètent.

On fait de même après une morsure grave par un animal qui peut avoir la **rage**. Dans ce cas, chaque heure compte : il faut laver longtemps la plaie à l’eau et au savon, puis aller **tout de suite** au poste de santé.

**Une aide naturelle.** Avant la naissance, puis avec le premier lait, la mère donne des anticorps à son bébé. C’est aussi une immunité passive : elle dure quelques mois.`),
    section('6. Les antibiotiques et l’antibiogramme', `**La découverte.** En **1928**, à Londres, **Alexander Fleming** cultive des bactéries. Une de ses boîtes est envahie par une moisissure, un **Penicillium**. Autour d’elle, les bactéries ont disparu. Fleming ne jette pas la boîte : il **observe**, puis fait une **hypothèse**. La moisissure produit une substance qui agit sur les bactéries. Il la nomme **pénicilline**.

Vers 1940, **Howard Florey**, **Ernst Chain** et leur équipe réussissent à la purifier et à soigner des malades. Fleming, Florey et Chain reçoivent le prix Nobel en **1945**.

> Un **antibiotique** est une substance qui **tue** des bactéries ou qui **empêche** leur multiplication. Il n’agit pas sur les virus.

**Lequel choisir ?** Un antibiotique efficace sur une bactérie peut être sans effet sur une autre. Le laboratoire réalise alors un **antibiogramme**.
1. On étale les bactéries du malade sur une gelée nutritive, dans une boîte.
2. On pose des disques de papier : chacun contient un antibiotique différent. Un disque sans antibiotique sert de **témoin**.
3. On garde la boîte 24 heures à 37 °C.
4. On mesure le diamètre des **zones claires**, là où les bactéries n’ont pas poussé.

**La lecture**
- Une **grande** zone claire : la bactérie est **sensible** à cet antibiotique.
- Une zone petite ou absente : elle est **résistante**. L’antibiotique ne servirait à rien.
- Dans cet exercice, l’antibiotique le plus efficace est celui de la **plus grande** zone claire.`),
    section('7. Bien utiliser un antibiotique', `**Règle 1 : jamais contre un virus.** Un rhume ou une grippe sont dus à des virus. L’antibiotique n’y change rien. On guérit grâce à ses propres défenses.

**Règle 2 : jamais sans ordonnance.** Seul un soignant peut choisir le médicament, la dose et la durée. Le reste de la boîte d’un voisin n’est pas pour toi : ta bactérie n’est peut-être pas la même.

**Règle 3 : jusqu’au bout du traitement.** Voici les bactéries d’un malade qui arrête après 3 jours, au lieu de 7.

| Jour | Fièvre | Bactéries dans la gorge |
|---|---|---|
| 0 | 39,2 °C | un million par mL |
| 3 | plus de fièvre | environ mille par mL |
| 7 | elle revient | près de cent mille par mL |
| 10 | 39,4 °C | plus d’un million par mL |

La fièvre tombe **avant** la fin de l’infection. Le malade se croit guéri, mais des bactéries sont encore là. Les plus sensibles sont mortes les premières : celles qui restent sont souvent les **moins sensibles**.

**La résistance.** Quand on utilise mal les antibiotiques, on élimine les bactéries sensibles, et on laisse la place aux **bactéries résistantes**. Elles se multiplient et passent d’une personne à l’autre. Certaines maladies faciles à soigner redeviennent alors dangereuses. Fleming l’avait déjà annoncé en 1945.

**Mieux encore : ne pas tomber malade.** Se laver les mains, boire une eau potable, protéger ses plaies et mettre à jour ses vaccins évitent beaucoup de traitements.`),
    section('8. Méthode et erreurs fréquentes', `**Comparer deux courbes d’anticorps**
1. Lis les axes et leurs unités.
2. Compare trois choses : le **délai**, la **hauteur**, la **durée**.
3. Conclus : réponse lente et faible, c’est un **premier** contact. Réponse rapide et forte : l’organisme connaissait déjà l’antigène.

**Lire un antibiogramme**
1. Vérifie le **témoin** : les bactéries doivent pousser jusqu’au bord du papier.
2. Mesure le **diamètre** de chaque zone claire, disque compris.
3. Range les antibiotiques du plus grand diamètre au plus petit.
4. Écris ta conclusion pour **cette** bactérie seulement.

**À ne pas confondre**
- **Vaccin** (contient un antigène) et **sérum** (contient des anticorps).
- **Toxine** (dangereuse) et **anatoxine** (rendue inoffensive).
- **Antibiotique** (le médicament) et **antibiogramme** (le test).
- **Antibiotique** et **antiseptique** : le deuxième se met sur la peau ou sur une plaie, il ne s’avale pas.
- **Immunité active** (je fabrique mes anticorps) et **immunité passive** (je les reçois).
- Un vaccin ne **soigne** pas une maladie déjà installée, sauf quand elle avance très lentement, comme la rage.`),
  ],
  essentiel: [
    retenir('definition', 'Vaccin', 'Produit qui contient un antigène rendu inoffensif. L’organisme fabrique lui-même des anticorps et des cellules mémoire : l’immunité est active, lente à venir et durable.'),
    retenir('propriete', 'Rappel', 'Une nouvelle dose du même vaccin déclenche une réponse secondaire. Elle renforce la mémoire et prolonge la protection.'),
    retenir('definition', 'Sérum', 'Liquide qui contient des anticorps tout prêts. L’immunité est passive, immédiate et passagère. Le sérum sert à soigner en urgence.'),
    retenir('definition', 'Antibiotique', 'Substance qui tue des bactéries ou bloque leur multiplication. Elle est sans effet sur les virus.'),
    retenir('propriete', 'Antibiogramme', 'Test qui compare l’effet de plusieurs antibiotiques sur une bactérie. Plus la zone claire est grande, plus la bactérie est sensible.'),
  ],
  visualisations: [
    labo('village-vaccine', 'Cent enfants et un microbe', 'Change la part des enfants vaccinés, puis regarde combien tombent malades, même parmi ceux qui ne sont pas vaccinés.'),
    labo('anticorps-bebe', 'Les anticorps du bébé', 'Fais grandir le bébé de la naissance à 12 mois. À quel âge est-il le plus fragile ?'),
    ordre('De la gorge du malade à l’ordonnance', 'Range les étapes d’un antibiogramme.', ['Prélever des bactéries chez le malade', 'Les étaler sur une gelée nutritive', 'Poser les disques d’antibiotiques et le témoin', 'Garder la boîte 24 heures à 37 °C', 'Mesurer les zones claires', 'Choisir l’antibiotique le plus efficace']),
    tri('Vaccin, sérum ou antibiotique ?', 'Associe chaque phrase au bon moyen.', [['v', 'Vaccin'], ['s', 'Sérum'], ['a', 'Antibiotique']], [
      ['Il contient un antigène rendu inoffensif.', 'v', 'L’organisme réagit et garde une mémoire.'],
      ['Il apporte des anticorps tout prêts.', 's', 'Ils agissent tout de suite.'],
      ['Il bloque la multiplication des bactéries.', 'a', 'Il est sans effet sur les virus.'],
      ['Il demande des rappels.', 'v', 'Chaque rappel renforce la mémoire.'],
      ['Sa protection disparaît en quelques semaines.', 's', 'Les anticorps reçus sont détruits peu à peu.'],
      ['On le choisit grâce à des zones claires.', 'a', 'C’est la lecture d’un antibiogramme.'],
    ]),
  ],
  exemples: [
    exemple('Lire un antibiogramme', 'Sur une boîte, on mesure les zones claires : disque A 11 mm, disque B 25 mm, disque C 6 mm, témoin 6 mm. Le papier mesure 6 mm. Quel antibiotique choisir ?', ['Le témoin fait 6 mm, comme le papier : les bactéries ont bien poussé, le test est valable.', 'Le disque C fait aussi 6 mm : cet antibiotique n’a aucun effet.', 'On compare A et B : 25 mm est plus grand que 11 mm.'], 'L’antibiotique **B** est le plus efficace sur cette bactérie.'),
    exemple('Choisir entre vaccin et sérum', 'Fatou, 14 ans, se coupe avec une tôle rouillée. Elle a reçu toutes ses doses contre le tétanos, la dernière il y a deux ans. A-t-elle besoin de sérum ?', ['Elle est vaccinée : elle possède des anticorps et des cellules mémoire.', 'Sa dernière dose est récente : la protection est encore bonne.', 'Le sérum apporte des anticorps à une personne qui n’en a pas. Ce n’est pas son cas.'], 'Fatou n’a en principe **pas besoin** de sérum. Elle lave la plaie, montre son carnet au poste de santé, et le soignant décide.'),
    exemple('Interpréter deux courbes', 'Après un contact avec le même microbe, Ibou atteint 35 UA d’anticorps en 14 jours, et Sokhna 150 UA en 5 jours. Laquelle de ces deux personnes était vaccinée ?', ['Ibou : réponse lente et faible. C’est une réponse primaire.', 'Sokhna : réponse rapide et forte. C’est une réponse secondaire.', 'Une réponse secondaire demande une mémoire, donc un premier contact avec l’antigène.'], '**Sokhna** était vaccinée : le vaccin avait joué le rôle de premier contact.'),
  ],
  exercices: [
    choix(1, 'Un vaccin contient :', ['des anticorps de cheval', 'un antigène rendu inoffensif', 'un antibiotique'], 1, 'Les anticorps sont fabriqués ensuite, **par la personne vaccinée**.'),
    choix(1, 'La protection donnée par un sérum est :', ['immédiate et passagère', 'lente et durable', 'immédiate et durable'], 0, 'Les anticorps reçus agissent tout de suite, mais disparaissent en **quelques semaines**.'),
    choix(1, 'Un antibiotique peut soigner :', ['une grippe', 'un rhume', 'une infection due à une bactérie'], 2, 'La grippe et le rhume sont dus à des **virus**.'),
    libre(1, 'Classe ces expressions dans deux colonnes, vaccin et sérum. Une expression peut aller dans les deux : action spécifique ; immunité active ; immunité passive ; effet immédiat ; effet durable ; effet passager ; moyen préventif ; moyen curatif.', '**Vaccin** : action spécifique, immunité active, effet durable, moyen préventif.', '**Sérum** : action spécifique, immunité passive, effet immédiat, effet passager, moyen curatif.'),
    libre(1, 'Vrai ou faux ? Corrige les phrases fausses. a) La vaccination transfère les anticorps d’une personne à une autre. b) Un sérum contient des anticorps spécifiques. c) Un antibiogramme teste l’efficacité d’un vaccin. d) Un rappel renforce la mémoire immunitaire.', 'a) **Faux** : c’est la sérothérapie qui transfère des anticorps. Le vaccin en fait fabriquer.', 'b) **Vrai**.', 'c) **Faux** : il teste l’efficacité des **antibiotiques** sur une bactérie.', 'd) **Vrai**.'),
    nombre(2, 'Autour d’un disque de papier de 6 mm de diamètre, la zone claire a un diamètre de 30 mm. Quelle est la largeur de l’anneau clair, d’un seul côté du disque ?', 12, 'mm', '30 − 6 = 24 mm pour les deux côtés.', '24 ÷ 2 = **12 mm**.'),
    nombre(2, 'Dans une plaie, une bactérie se divise en deux toutes les 20 minutes. Il y a 100 bactéries au départ. Combien y en a-t-il après 2 heures, si rien ne les arrête ?', 6400, 'bactéries', '2 heures, c’est 120 minutes : 120 ÷ 20 = 6 divisions.', 'Le nombre est multiplié par 2 à chaque fois : 2 × 2 × 2 × 2 × 2 × 2 = 64.', '100 × 64 = **6 400** bactéries.'),
    libre(2, 'Explique la différence entre : a) une toxine et une anatoxine ; b) un antibiotique et un antibiogramme ; c) une immunité active et une immunité passive.', 'a) La **toxine** est un poison fabriqué par une bactérie. L’**anatoxine** est une toxine rendue inoffensive : elle garde son rôle d’antigène et sert de vaccin.', 'b) L’**antibiotique** est le médicament. L’**antibiogramme** est le test qui aide à le choisir.', 'c) **Active** : l’organisme fabrique ses anticorps, après une maladie ou un vaccin. **Passive** : il les reçoit, par un sérum ou de sa mère.'),
    libre(2, 'Un laboratoire teste quatre antibiotiques sur la bactérie d’un malade. Diamètres mesurés : P 22 mm, Q 6 mm, R 14 mm, S 27 mm, témoin 6 mm. a) À quoi sert le témoin ? b) Quel antibiotique n’a aucun effet ? c) Lequel est le plus efficace ? d) Le malade est allergique à S. Que peut proposer le médecin ?', 'a) Il montre que les bactéries poussent bien et que le **papier seul** ne les arrête pas.', 'b) **Q** : sa zone est égale au diamètre du papier.', 'c) **S**, avec 27 mm.', 'd) **P** : c’est la deuxième plus grande zone claire.'),
    libre(3, 'Deux malades, X et Y, ont la même infection. Le médecin leur prescrit le même antibiotique pour 7 jours. Bactéries trouvées chaque jour : X : beaucoup, moyen, peu, très peu, aucune, aucune, aucune. Y : beaucoup, moyen, peu, peu, moyen, beaucoup, beaucoup. a) Lequel a suivi l’ordonnance ? b) Que s’est-il passé chez l’autre, et quand ? c) Pourquoi son prochain traitement risque-t-il d’être plus difficile ?', 'a) **X** : le nombre de bactéries diminue jusqu’à zéro et n’augmente plus.', 'b) **Y** a arrêté son traitement vers le **troisième jour**. Les bactéries restées vivantes se sont multipliées.', 'c) Les bactéries les plus sensibles sont mortes les premières. Celles qui restent sont souvent **moins sensibles** : l’antibiotique peut devenir moins efficace.'),
    libre(3, 'On cultive la même bactérie dans trois flacons. Bactéries par mL, au départ, après 4 h, puis après 8 h. Flacon 1 : mille, cent mille, dix millions. Flacon 2, avec un antibiotique dès le départ : mille, mille, mille. Flacon 3, avec un antibiotique ajouté à 4 h : mille, cent mille, cent mille. a) Quel flacon est le témoin ? Justifie. b) Que fait cet antibiotique : tuer les bactéries, ou bloquer leur multiplication ? c) Qui termine le travail dans le corps d’un malade ?', 'a) Le **flacon 1** : il est semblable aux autres, mais sans antibiotique.', 'b) Il **bloque la multiplication** : le nombre ne monte plus, mais il ne baisse pas.', 'c) Les **défenses de l’organisme** : les phagocytes et les anticorps éliminent les bactéries qui ne se multiplient plus.'),
    libre(3, 'Un chien inconnu, qui bave et attaque sans raison, mord Modou à la main. La rage est mortelle quand les premiers signes apparaissent, mais le virus avance lentement, le long des nerfs. a) Que faut-il faire dans les premières minutes ? b) Au poste de santé, on lui donne des anticorps et un vaccin. Quel est le rôle de chacun ? c) Pourquoi un vaccin peut-il encore être utile après la morsure ? d) Un antibiotique tuerait-il ce virus ?', 'a) Laver la plaie **longtemps, à l’eau et au savon**, puis aller tout de suite au poste de santé et signaler le chien.', 'b) Les anticorps neutralisent le virus **tout de suite**. Le vaccin fait fabriquer à Modou ses **propres anticorps**, pour la suite. C’est une sérovaccination.', 'c) Le virus avance **lentement** : l’organisme a le temps de fabriquer des anticorps avant qu’il n’atteigne le cerveau.', 'd) **Non** : un antibiotique n’agit pas sur les virus.'),
  ],
  questions: [
    qr('Un vaccin peut-il donner la maladie ?', 'Non : l’antigène est rendu inoffensif. On peut avoir un peu de fièvre ou mal au bras pendant un jour ou deux. C’est le signe que les défenses réagissent. Les vaccins vivants affaiblis ne sont pas donnés aux personnes dont les défenses sont très faibles.'),
    qr('Pourquoi faut-il refaire le vaccin contre la grippe chaque année ?', 'Le virus de la grippe change souvent. Les anticorps de l’année précédente reconnaissent mal les nouveaux antigènes.'),
    qr('Existe-t-il un vaccin contre toutes les maladies ?', 'Non. Certains microbes changent trop vite, ou se cachent dans nos cellules. Des chercheurs y travaillent, en Afrique aussi. L’Institut Pasteur de Dakar fabrique depuis longtemps un vaccin contre la fièvre jaune.'),
    qr('Un médicament acheté au marché peut-il remplacer celui de la pharmacie ?', 'Non. Il peut être faux, périmé ou mal conservé. Un antibiotique trop faible ne guérit pas et favorise les bactéries résistantes.'),
  ],
  activite: {
    type: 'tp',
    titre: 'Vaccin, sérum ou antibiotique ?',
    objectif: 'Construire un calendrier de vaccins, comparer un sérum et un vaccin après une blessure, choisir un antibiotique, puis suivre un traitement jour par jour.',
    consignes: ['Poste 1 : compare un enfant non vacciné et un enfant qui a reçu trois doses.', 'Poste 2 : prépare le sérum avec le cheval, puis suis Malick pendant 60 jours avec chacun des quatre soins.', 'Poste 3 : réalise l’antibiogramme de trois patients et choisis l’antibiotique le plus efficace pour chacun.', 'Poste 4 : compare un traitement de 7 jours et un traitement arrêté après 3 jours.'],
    questions: [qr('Pourquoi le sérum seul ne protège-t-il pas Malick à la deuxième blessure ?', 'Les anticorps reçus ont disparu, et son organisme n’a gardé aucune mémoire.'), qr('Pourquoi le meilleur antibiotique n’est-il pas le même pour les trois patients ?', 'Chaque bactérie a ses propres sensibilités. C’est pour cela qu’on ne partage pas ses médicaments.')],
  },
  fiche: {
    titre: 'TP : un antibiogramme de papier',
    objectifs: ['Mesurer des diamètres avec précision.', 'Comparer des résultats à un témoin.', 'Choisir et justifier un traitement.'],
    prerequis: ['Savoir mesurer avec une règle graduée.', 'Connaître la différence entre une bactérie et un virus.'],
    problematique: 'Trois malades ont une infection due à des bactéries différentes. Comment savoir quel antibiotique convient à chacun ?',
    hypotheses: ['Le même antibiotique est le meilleur pour les trois malades.', 'Chaque bactérie a son antibiotique le plus efficace.', 'Le disque témoin aura la plus grande zone claire.'],
    materiel: { virtuel: ['Atelier 3D « Vaccin, sérum ou antibiotique ? » : calendrier de vaccins, sérum, antibiogramme, traitement.'], reel: ['Trois disques de papier brun de 18 cm de diamètre, par groupe', 'Des disques blancs de papier de tailles différentes, préparés par le professeur', 'Des pastilles de 1 cm marquées A, B, C, D et T', 'Une règle graduée, un crayon, de la colle'] },
    securite: ['On ne cultive jamais de microbes en classe : tout est en papier.', 'On n’apporte aucun médicament de la maison.', 'Utiliser des ciseaux à bouts ronds.'],
    protocole: ['Chaque disque brun représente une boîte couverte de bactéries. Écrire le nom du malade au dos.', 'Le professeur donne, pour chaque malade, une enveloppe avec quatre zones claires A, B, C et D, et un témoin T.', 'Coller les zones claires sur la boîte, sans qu’elles se touchent, puis coller la pastille au centre de chacune.', 'Mesurer le diamètre de chaque zone claire en millimètres, en passant par le centre.', 'Noter les mesures dans le tableau.', 'Échanger les boîtes avec un autre groupe et vérifier les mesures.', 'Choisir un antibiotique pour chaque malade et justifier par une phrase.'],
    tableau: tableau('Diamètre des zones claires (mm)', ['Malade', 'Zone A', 'Zone B', 'Zone C', 'Zone D', 'Témoin', 'Choix'], ['1', '2', '3'], ['Exemple, malade 1 : A 55, B 20, C 38, D 10, témoin 10 : choix A.', 'Le témoin mesure toujours 10 mm, comme la pastille.']),
    observations: ['Le même antibiotique donne une grande zone chez un malade et une petite chez un autre.', 'Autour du témoin, il n’y a aucune zone claire.'],
    questions: [qr('Pourquoi mesure-t-on en passant par le centre ?', 'Le diamètre est la plus grande longueur du disque. Ailleurs, on mesurerait une longueur plus petite.'), qr('En quoi ce modèle est-il différent de la réalité ?', 'Le papier ne contient ni bactérie ni antibiotique : la taille des zones est décidée par le professeur. On apprend seulement à mesurer, à comparer et à conclure.')],
    conclusion: 'La plus grande zone claire montre l’antibiotique le plus efficace sur une bactérie donnée. Il n’est pas le même pour tous les malades : c’est pourquoi on ne prend jamais un antibiotique sans l’avis d’un soignant.',
    criteres: ['Les diamètres sont justes à 2 mm près.', 'Le témoin est cité dans la conclusion.', 'Chaque choix est justifié par une comparaison.'],
  },
  quiz: [
    quiz('Le mot « vaccin » vient du mot latin qui veut dire :', ['cheval', 'vache', 'moisissure'], 1, 'En souvenir de la vaccine, une maladie des vaches étudiée par Jenner.'),
    quiz('Un enfant jamais vacciné se blesse avec un clou rouillé. Le meilleur soin est :', ['le vaccin seul', 'le sérum et le vaccin', 'un antibiotique seul'], 1, 'Le sérum protège tout de suite, le vaccin prend le relais.'),
    quiz('Le rappel d’un vaccin déclenche une réponse :', ['plus rapide et plus forte', 'plus lente', 'identique à la première'], 0, 'C’est une réponse secondaire, grâce aux cellules mémoire.'),
    quiz('Sur un antibiogramme, une bactérie résistante :', ['pousse jusqu’au disque', 'laisse une grande zone claire', 'change de couleur'], 0, 'L’antibiotique ne l’arrête pas.'),
    quiz('La fièvre est tombée après deux jours d’antibiotique. Il faut :', ['arrêter le traitement', 'garder le reste pour une autre fois', 'continuer jusqu’à la fin prévue'], 2, 'Des bactéries sont encore vivantes.'),
  ],
});
