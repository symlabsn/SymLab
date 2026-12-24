// Physique-chimie 3e, P5 : Électrisation par frottement, le courant électrique. Contenu original SymLab ; notions
// vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const P5 = {
  ref: 'pc-3e:P5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Expliquer l’électrisation par frottement par un transfert d’électrons.',
    'Citer les deux sortes de charges et prévoir leur interaction : attraction ou répulsion.',
    'Distinguer conducteurs et isolants, et donner la nature du courant dans un métal et dans un électrolyte.',
    'Calculer une quantité d’électricité avec Q = I × t et appliquer la loi des nœuds.',
  ],
  prerequis: ['Atome : noyau chargé positivement, électrons chargés négativement (4e).', 'Circuit simple, sens du courant, intensité mesurée à l’ampèremètre (4e).', 'Notation scientifique et puissances de 10 (4e).'],
  cours: [
    {
      titre: '1. Électriser un corps par frottement',
      texte: `Pendant l’harmattan, l’air est très sec. Un peigne en plastique passé dans les cheveux attire ensuite des bouts de papier ; un pull de laine crépite quand on l’enlève.

**Expérience.** On frotte une baguette d’ébonite (une matière plastique dure) avec un chiffon de laine, puis on l’approche de confettis : ils sautent sur la baguette, sans qu’on les ait touchés.

La baguette frottée est **électrisée** : elle porte des **charges électriques**.

- Avant le frottement, la baguette n’attire rien : elle est **électriquement neutre**.
- L’attraction agit **à distance**.
- L’expérience réussit mal quand l’air est humide : l’eau déposée sur la baguette laisse partir les charges.`,
    },
    {
      titre: '2. L’explication : un transfert d’électrons',
      texte: `Toute matière est faite d’atomes. Un atome contient autant de charges positives (dans son noyau) que d’**électrons**, chargés négativement : il est neutre.

Quand on frotte deux corps, **des électrons passent de l’un à l’autre**. Les noyaux, eux, ne bougent pas.

| | Électrons | Charge |
|---|---|---|
| ébonite frottée avec de la laine | elle en **gagne** : excès d’électrons | négative |
| laine | elle en **perd** : défaut d’électrons | positive |

Les deux charges sont **opposées** : si la baguette porte −20 nC, la laine porte +20 nC. Le frottement ne fabrique pas de charges, il les sépare.

**Unité.** La charge électrique, notée $q$ ou $Q$, se mesure en **coulombs** (symbole **C**). Un nanocoulomb (nC) vaut $10^{-9}$ C.

**Charge d’un électron** : $q_e = -1{,}6 \\times 10^{-19}$ C. C’est la plus petite charge qu’on puisse isoler ; on note $e = 1{,}6 \\times 10^{-19}$ C et on l’appelle **charge élémentaire**.`,
    },
    {
      titre: '3. Deux sortes de charges',
      texte: `On suspend une baguette électrisée à un fil et on en approche une autre.

- **ébonite et ébonite** : les baguettes se repoussent ;
- **verre et verre** (frottés avec de la soie) : elles se repoussent ;
- **ébonite et verre** : elles s’attirent.

Il existe donc **deux sortes de charges**, et deux seulement. Par convention, celle du verre frotté avec de la soie est **positive**, celle de l’ébonite frottée avec de la laine est **négative**.

**Règle.** Deux charges de **même signe se repoussent** ; deux charges de **signes contraires s’attirent**.

Ces deux forces sont des actions réciproques : même droite d’action, même valeur, sens contraires. Elles sont d’autant plus grandes que les corps sont proches.

**Et les confettis, qui sont neutres ?** La baguette négative repousse un peu leurs électrons vers le côté le plus éloigné. Le côté proche devient positif : l’attraction l’emporte.`,
    },
    {
      titre: '4. Conducteurs et isolants',
      texte: `Une barre d’acier frottée à la main ne garde pas de charge : les électrons traversent le métal, puis le corps de l’expérimentateur, jusqu’au sol.

- Dans un **isolant** (ébonite, verre, matières plastiques, bois sec, air sec), les charges **restent là où elles sont apparues**.
- Dans un **conducteur** (métaux, graphite, corps humain, sol humide), les charges **se déplacent**.

**L’électroscope.** Un plateau de métal est relié à deux feuilles très légères. Quand on lui donne des charges, les deux feuilles portent le **même signe** : elles s’écartent. En reliant deux électroscopes par un barreau, on voit si le barreau laisse passer les charges.

**Pourquoi cette différence ?** Dans un métal, certains électrons ne sont attachés à aucun atome : ce sont les **électrons libres**. Un isolant n’en a presque pas.`,
    },
    {
      titre: '5. La nature du courant électrique',
      texte: `**Définition.** Le courant électrique est un **déplacement d’ensemble de charges électriques**.

**Dans un métal**, ce sont les **électrons libres** qui se déplacent. À l’extérieur du générateur, ils vont de la borne − vers la borne +. Le **sens conventionnel** du courant, choisi avant la découverte de l’électron, est le sens contraire : de la borne + vers la borne −.

**Dans une solution**, ce sont les **ions**.

| Solution | Conduit-elle ? | Pourquoi ? |
|---|---|---|
| eau salée | oui | ions Na⁺ et Cl⁻ |
| jus de citron | oui | des ions, dont H⁺ |
| eau du robinet, eau minérale | oui, un peu | peu d’ions dissous |
| eau distillée | non, presque pas | presque pas d’ions |
| eau sucrée, huile d’arachide | non | des molécules, pas d’ions |

Une solution qui conduit le courant grâce à ses ions est un **électrolyte**. Les ions positifs se déplacent **dans le sens du courant**, les ions négatifs **en sens inverse**. Aucun électron libre ne traverse la solution.

**Danger.** L’eau du robinet, la sueur et le corps humain contiennent des ions : on ne touche jamais un appareil branché avec les mains mouillées.`,
    },
    {
      titre: '6. Quantité d’électricité',
      texte: `L’intensité indique la quantité de charge qui traverse le circuit chaque seconde. Pour un courant constant :

$$Q = I \\times t$$

- $Q$ : quantité d’électricité, en **coulombs** (C) ;
- $I$ : intensité, en ampères (A) ;
- $t$ : durée, en **secondes** (s).

**Exemple.** 0,5 A pendant 2 min, soit 120 s : $Q$ = 0,5 × 120 = 60 C.

**L’ampère-heure.** Sur les batteries, on utilise l’ampère-heure (Ah) : c’est la quantité d’électricité transportée par 1 A pendant 1 h. Comme une heure compte 3 600 s, 1 Ah vaut 3 600 C.

**Combien d’électrons ?** On divise la quantité d’électricité par la charge élémentaire :

$$n = \\frac{Q}{e}$$

Pour 1 C : $n = \\dfrac{1}{1{,}6 \\times 10^{-19}} = 6{,}25 \\times 10^{18}$ électrons, soit plus de six milliards de milliards.`,
    },
    {
      titre: '7. La loi des nœuds',
      texte: `Un **nœud** est un point du circuit où se rejoignent au moins trois fils. Les charges ne s’accumulent pas dans un nœud : tout ce qui arrive repart.

**Loi des nœuds.** La somme des intensités des courants qui **arrivent** à un nœud est égale à la somme des intensités de ceux qui en **repartent**.

**Exemple.** Un générateur débite 0,50 A dans deux lampes en dérivation. La première est traversée par 0,30 A. La seconde reçoit 0,50 − 0,30 = 0,20 A.

**Conséquences** :
- dans un circuit **en série**, il n’y a pas de nœud : l’intensité est la même partout ;
- à la maison, les appareils sont en dérivation : chacun marche seul, mais **leurs intensités s’ajoutent** dans le fil principal ;
- si on branche trop d’appareils, ce fil chauffe : un **fusible** ou un **disjoncteur** coupe alors le circuit.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**La foudre.** Dans un nuage d’orage, les gouttelettes et les cristaux de glace se frottent : le nuage se charge. Quand les charges sont très grandes, elles traversent l’air d’un coup : c’est l’**éclair** ; entre un nuage et le sol, c’est la **foudre**. L’air chauffé brutalement fait le **tonnerre**. Un **paratonnerre** est une tige métallique reliée à la terre : il offre aux charges un chemin sans danger. Pendant un orage, on s’éloigne des arbres isolés, des pylônes et de l’eau.

**Méthode** :
- pour un signe : qui a gagné des électrons ? Celui-là est négatif ;
- pour une interaction : même signe, répulsion ; signes contraires, attraction ;
- pour $Q = I \\times t$ : convertir la durée en secondes et l’intensité en ampères ;
- pour un nœud : marquer d’une flèche les courants qui arrivent et ceux qui repartent.

**Erreurs fréquentes** :
- « des charges positives passent d’un corps à l’autre » : non, seuls des électrons se déplacent ;
- dire que le frottement crée des charges : il les sépare ;
- confondre le sens du courant et celui des électrons ;
- écrire que des électrons traversent l’eau salée : ce sont des ions ;
- laisser la durée en minutes dans $Q = I \\times t$.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Électrisation par frottement', texte: 'Transfert d’électrons d’un corps à un autre. Celui qui en **gagne** devient **négatif**, celui qui en **perd** devient **positif** ; les deux charges sont opposées.' },
    { type: 'propriete', titre: 'Interaction', texte: 'Même signe : **répulsion**. Signes contraires : **attraction**.' },
    { type: 'definition', titre: 'Courant électrique', texte: 'Déplacement d’ensemble de charges : des **électrons** dans un métal, des **ions** dans un électrolyte.' },
    { type: 'formule', titre: 'Quantité d’électricité', texte: '$Q = I \\times t$. $Q$ en coulombs, $I$ en ampères, $t$ en secondes. 1 Ah vaut 3 600 C.' },
    { type: 'propriete', titre: 'Loi des nœuds', texte: 'La somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.' },
  ],
  visualisations: [
    {
      widget: 'labo-3e',
      titre: 'Compter les électrons',
      consigne: 'Chaque boule a 8 charges positives, qui ne bougent pas. Change le nombre d’électrons : quand les boules s’attirent-elles ? Quand se repoussent-elles ?',
      props: { mode: 'charges' },
    },
    {
      widget: 'labo-3e',
      titre: 'Un nœud, deux lampes',
      consigne: 'Règle les deux lampes pour que le générateur débite 0,60 A, puis fais passer 90 C.',
      props: { mode: 'noeud' },
    },
  ],
  exemples: [
    {
      titre: 'Interpréter une électrisation',
      enonce: 'On frotte une règle en plastique avec un chiffon. La règle porte alors une charge de −3,2 × 10⁻⁸ C. A-t-elle gagné ou perdu des électrons ? Combien ? Quelle est la charge du chiffon ?',
      etapes: [
        'La charge de la règle est négative : elle a un excès d’électrons, elle en a donc gagné.',
        'Chaque électron porte 1,6 × 10⁻¹⁹ C (sans tenir compte du signe). On divise : 3,2 × 10⁻⁸ par 1,6 × 10⁻¹⁹.',
        '3,2 ÷ 1,6 = 2, et 10⁻⁸ ÷ 10⁻¹⁹ donne 10¹¹ : la règle a gagné 2 × 10¹¹ électrons.',
        'Ces électrons viennent du chiffon : il a perdu la même quantité, sa charge est opposée.',
      ],
      conclusion: 'La règle a **gagné 2 × 10¹¹ électrons** ; le chiffon porte **+3,2 × 10⁻⁸ C**.',
    },
    {
      titre: 'Trouver le signe des charges',
      enonce: 'Quatre petites boules A, B, C et D sont électrisées. A repousse B, B attire C et C repousse D. On sait que A est positive. Trouve les autres signes.',
      etapes: [
        'A repousse B : même signe. B est positive.',
        'B attire C : signes contraires. C est négative.',
        'C repousse D : même signe. D est négative.',
      ],
      conclusion: '**B est positive, C et D sont négatives.** A et D s’attireraient.',
    },
    {
      titre: 'Quantité d’électricité et électrons',
      enonce: 'Une lampe est traversée par un courant de 0,20 A pendant 4 min. Calcule la quantité d’électricité, puis le nombre d’électrons qui ont traversé le filament.',
      etapes: [
        'Conversion : 4 × 60 = 240 s.',
        'Q = I × t = 0,20 × 240 = 48 C.',
        'n = Q ÷ e : on divise 48 par 1,6 × 10⁻¹⁹.',
        '48 ÷ 1,6 = 30, et on multiplie par 10¹⁹ : n = 3 × 10²⁰.',
      ],
      conclusion: 'Il est passé **48 C**, soit **3 × 10²⁰ électrons**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Complète : quand on frotte deux corps, des … passent de l’un à l’autre.',
      reponse: { type: 'texte', attendu: ['électrons', 'electrons', 'des électrons'] },
      indice: 'Ce sont des particules négatives, très légères, situées autour du noyau.',
      corrige: ['Les noyaux ne bougent pas : seuls des **électrons** passent d’un corps à l’autre.'],
    },
    {
      niveau: 1,
      enonce: 'Une baguette de verre frottée avec de la soie devient positive. Que s’est-il passé ?',
      reponse: { type: 'choix', options: ['Le verre a perdu des électrons', 'Le verre a gagné des électrons', 'Le verre a gagné des charges positives'], correct: 0 },
      corrige: ['Une charge positive correspond à un défaut d’électrons.', 'Le verre a **perdu des électrons**, que la soie a gagnés.'],
    },
    {
      niveau: 1,
      enonce: 'Quel groupe ne contient que des conducteurs ?',
      reponse: { type: 'choix', options: ['cuivre, verre, eau salée', 'cuivre, graphite, eau salée', 'acier, plastique, jus de citron'], correct: 1 },
      corrige: ['Le verre et le plastique sont des isolants.', 'Le bon groupe est **cuivre, graphite, eau salée**.'],
    },
    {
      niveau: 1,
      enonce: 'Un courant de 0,3 A circule pendant 50 s. Quelle quantité d’électricité traverse le circuit, en coulombs ?',
      reponse: { type: 'nombre', valeur: 15 },
      indice: 'Q = I × t.',
      corrige: ['Q = 0,3 × 50 = 15 C.'],
    },
    {
      niveau: 2,
      enonce: 'Quatre boules sont électrisées. E attire F, F repousse G et G attire H. H est négative. Quel est le signe de E ?',
      reponse: { type: 'choix', options: ['positif', 'négatif', 'on ne peut pas savoir'], correct: 1 },
      indice: 'Pars de H et remonte.',
      corrige: ['G attire H, négative : G est positive.', 'F repousse G : F est positive.', 'E attire F : E est **négative**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un circuit, 1 800 C passent en 3 min. Quelle est l’intensité du courant, en ampères ?',
      reponse: { type: 'nombre', valeur: 10 },
      indice: 'I = Q ÷ t, avec la durée en secondes.',
      corrige: ['3 min, c’est 180 s.', 'I = 1 800 ÷ 180 = 10 A.'],
    },
    {
      niveau: 2,
      enonce: 'Une batterie de moto porte l’indication « 7 Ah ». Quelle quantité d’électricité peut-elle fournir, en coulombs ?',
      reponse: { type: 'nombre', valeur: 25200 },
      corrige: ['1 Ah vaut 3 600 C.', '7 × 3 600 = 25 200 C.'],
    },
    {
      niveau: 2,
      enonce: 'À un nœud arrivent deux courants, de 0,45 A et 0,15 A. Un courant repart par un fil avec 0,38 A. Quelle est l’intensité dans le dernier fil, en ampères, si le courant en repart aussi ?',
      reponse: { type: 'nombre', valeur: 0.22 },
      corrige: ['Intensité qui arrive : 0,45 + 0,15 = 0,60 A.', 'Intensité qui repart par le dernier fil : 0,60 − 0,38 = 0,22 A.'],
    },
    {
      niveau: 2,
      enonce: 'Une DEL s’allume quand on plonge deux électrodes dans de l’eau salée, et reste éteinte dans de l’eau sucrée. Explique cette différence.',
      reponse: { type: 'libre' },
      corrige: ['Le sel se dissout en donnant des ions Na⁺ et Cl⁻, qui peuvent se déplacer : le courant passe.', 'Le sucre se dissout sous forme de molécules, qui ne portent pas de charge : le courant ne passe pas.'],
    },
    {
      niveau: 3,
      enonce: 'Un fil est traversé par un courant de 0,8 A. Combien d’électrons passent en une seconde ? Réponds sous la forme a × 10¹⁸ et donne a.',
      reponse: { type: 'nombre', valeur: 5 },
      indice: 'En une seconde, il passe 0,8 C. Divise par 1,6 × 10⁻¹⁹.',
      corrige: ['Q = 0,8 × 1 = 0,8 C.', '0,8 ÷ 1,6 = 0,5, qu’on multiplie par 10¹⁹.', 'Il passe donc 5 × 10¹⁸ électrons : a vaut **5**.'],
    },
    {
      niveau: 3,
      enonce: 'Une boutique de Thiès branche sur la même multiprise un réfrigérateur (0,8 A), un ventilateur (0,3 A), une télévision (0,5 A) et un fer à repasser (5 A). La multiprise supporte 6 A. Calcule l’intensité totale, puis dis ce qu’il faut faire.',
      reponse: { type: 'nombre', valeur: 6.6 },
      corrige: ['Les appareils sont en dérivation : 0,8 + 0,3 + 0,5 + 5 = 6,6 A.', '6,6 A dépasse 6 A : les fils chauffent, il y a un risque d’incendie. Il faut brancher le fer sur une autre prise.'],
    },
    {
      niveau: 3,
      enonce: 'Pendant un orage, un berger s’abrite sous un grand arbre isolé au milieu d’un champ. Explique pourquoi c’est dangereux, et comment un paratonnerre protège une maison.',
      reponse: { type: 'libre' },
      corrige: ['La foudre frappe de préférence les objets hauts et pointus, comme un arbre isolé. Le courant peut alors passer par le sol et par le corps du berger.', 'Un paratonnerre est une tige métallique haute, reliée à la terre par un gros fil conducteur : la foudre suit ce chemin et ne traverse pas la maison.'],
    },
  ],
  questions: [
    { question: 'Quelles sont les deux sortes de charges électriques ?', reponse: 'Les charges positives et les charges négatives.' },
    { question: 'Quelle est la nature du courant dans un métal ? Dans un électrolyte ?', reponse: 'Dans un métal, un déplacement d’électrons libres ; dans un électrolyte, un déplacement d’ions positifs et négatifs, en sens contraires.' },
    { question: 'Pourquoi ne peut-on pas électriser une barre d’acier tenue à la main ?', reponse: 'L’acier et le corps humain sont conducteurs : les charges s’écoulent jusqu’au sol.' },
    { question: 'Énonce la loi des nœuds.', reponse: 'La somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités de ceux qui en repartent.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Des charges en mouvement',
    objectif: 'Électriser des baguettes, comparer leurs interactions, puis reconnaître les conducteurs et les solutions conductrices.',
    consignes: ['Lance l’atelier « Des charges en mouvement ».', 'Frotte l’ébonite puis le verre ; relève les charges de la baguette et du chiffon.', 'Suspends une baguette, approche l’autre et note attraction ou répulsion.', 'Relie les deux électroscopes par cinq barreaux différents.', 'Teste les six solutions et relève l’intensité.'],
    questions: [
      { question: 'Pourquoi les charges de la baguette et du chiffon sont-elles opposées ?', reponse: 'Les électrons gagnés par l’un sont exactement ceux que l’autre a perdus.' },
      { question: 'Quels barreaux laissent passer les charges, et qu’est-ce qui se déplace dans l’eau salée ?', reponse: 'Le cuivre et l’acier, grâce à leurs électrons libres. Dans l’eau salée, ce sont les ions Na⁺ et Cl⁻ qui se déplacent.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : deux sortes de charges, deux sortes de matériaux',
    duree: '1 h',
    objectifs: ['Électriser un corps par frottement.', 'Établir la règle d’attraction et de répulsion.', 'Classer des matériaux et des solutions en conducteurs et isolants.'],
    prerequis: ['Constitution de l’atome.', 'Montage d’un circuit avec pile, lampe ou DEL et interrupteur.'],
    problematique: 'Pourquoi une règle frottée attire-t-elle le papier, et pourquoi l’eau salée laisse-t-elle passer le courant ?',
    hypotheses: ['Frotter fait passer des électrons d’un corps à l’autre.', 'L’eau conduit grâce à ce qui est dissous dedans.'],
    materiel: {
      virtuel: ['Baguettes, chiffons, confettis', 'Étrier suspendu à un fil', 'Deux électroscopes et cinq barreaux', 'Pile, DEL, ampèremètre, électrodes et six solutions'],
      reel: ['Deux règles en plastique, un verre bien sec, un chiffon de laine et un foulard de soie', 'Confettis de papier, fil à coudre', 'Pile plate de 4,5 V, DEL avec sa résistance, fils', 'Deux mines de crayon, verres d’eau, sel, sucre, huile, citron'],
    },
    securite: ['Utiliser uniquement des piles, jamais la prise du secteur.', 'Ne pas goûter les solutions testées.', 'Éponger l’eau renversée avant de toucher au circuit.'],
    protocole: [
      'Frotter une règle sur la laine et l’approcher des confettis ; compter ceux qui se collent.',
      'Suspendre une règle frottée par un fil en son milieu ; approcher une autre règle frottée, puis un verre frotté avec la soie.',
      'Noter chaque fois attraction ou répulsion.',
      'Monter en série la pile, la DEL et deux électrodes plongées dans de l’eau distillée ou de pluie.',
      'Observer la DEL, puis recommencer avec de l’eau sucrée, de l’eau salée, du jus de citron et de l’huile ; rincer entre deux essais.',
    ],
    tableau: {
      titre: 'Solutions testées',
      colonnes: [{ nom: 'Solution' }, { nom: 'DEL allumée ?' }, { nom: 'Conductrice ou isolante' }],
      lignes: [
        ['Eau distillée', '', ''],
        ['Eau sucrée', '', ''],
        ['Eau salée', '', ''],
        ['Jus de citron', '', ''],
        ['Huile d’arachide', '', ''],
      ],
      attendu: ['La DEL s’allume avec l’eau salée et le jus de citron : ces solutions sont conductrices.', 'Elle reste éteinte avec l’eau distillée, l’eau sucrée et l’huile : elles sont isolantes.'],
    },
    observations: ['Deux règles identiques, frottées de la même façon, se repoussent.', 'Le verre frotté attire la règle frottée.'],
    questions: [
      { question: 'Quelle règle déduis-tu des essais avec les baguettes ?', reponse: 'Deux charges de même signe se repoussent, deux charges de signes contraires s’attirent.' },
      { question: 'Quel point commun ont les solutions conductrices ?', reponse: 'Elles contiennent des ions, qui peuvent se déplacer d’une électrode à l’autre.' },
      { question: 'Pourquoi faut-il rincer les électrodes entre deux essais ?', reponse: 'Pour ne pas apporter d’ions de la solution précédente, qui fausseraient le résultat.' },
    ],
    conclusion: 'Le frottement fait passer des électrons d’un corps à l’autre. Deux charges de même signe se repoussent, deux charges de signes contraires s’attirent. Une solution conduit le courant si elle contient des ions.',
    criteres: ['Les interactions sont correctement relevées.', 'Le classement des solutions est justifié par la présence d’ions.', 'Les consignes de sécurité sont respectées.'],
    sources: sourcesAtelier('Électrisation par frottement, le courant électrique', 'Des charges en mouvement', 'electrisation-courant'),
  },
  quiz: [
    { question: 'Un corps qui a un excès d’électrons est…', options: ['chargé positivement', 'chargé négativement', 'neutre'], correct: 1, explication: 'Les électrons portent une charge négative.' },
    { question: 'Deux charges de signes contraires…', options: ['s’attirent', 'se repoussent', 'n’agissent pas l’une sur l’autre'], correct: 0, explication: 'Même signe : répulsion ; signes contraires : attraction.' },
    { question: 'Dans l’eau salée, le courant est dû au déplacement…', options: ['d’électrons libres', 'd’ions', 'de molécules de sel'], correct: 1, explication: 'Les ions Na⁺ vont dans le sens du courant, les ions Cl⁻ en sens inverse.' },
    { question: '2 A pendant 10 s transportent…', options: ['5 C', '12 C', '20 C'], correct: 2, explication: 'Q = I × t = 2 × 10 = 20 C.' },
    { question: 'Un générateur débite 0,5 A ; une branche reçoit 0,2 A. L’autre branche reçoit…', options: ['0,3 A', '0,5 A', '0,7 A'], correct: 0, explication: 'Loi des nœuds : 0,5 − 0,2 = 0,3 A.' },
  ],
  references: references('Électrisation par frottement ; courant électrique'),
};
export default P5;
