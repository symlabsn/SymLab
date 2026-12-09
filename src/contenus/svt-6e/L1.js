// SVT 6e, L1 : Les composantes de l'environnement.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const TRI_MILIEU = {
  categories: [
    { id: 'vivant', nom: 'Être vivant' },
    { id: 'naturel', nom: 'Non vivant, naturel' },
    { id: 'humain', nom: 'Non vivant, fabriqué par l’Homme' },
  ],
  elements: [
    { id: 'baobab', nom: 'Un baobab', categorie: 'vivant', explication: 'Il naît d’une graine, se nourrit, grandit, se reproduit et mourra un jour.' },
    { id: 'sable', nom: 'Le sable de la cour', categorie: 'naturel', explication: 'Il vient de roches usées ; il ne se nourrit pas et ne se reproduit pas.' },
    { id: 'fourmi', nom: 'Une fourmi', categorie: 'vivant', explication: 'Elle se nourrit, respire, grandit et se reproduit.' },
    { id: 'mur', nom: 'Le mur de la classe', categorie: 'humain', explication: 'Il a été construit par l’Homme avec du ciment et des briques.' },
    { id: 'air', nom: 'L’air', categorie: 'naturel', explication: 'Indispensable aux êtres vivants qui respirent, mais il n’est pas vivant.' },
    { id: 'champignon', nom: 'Un champignon sur un tronc', categorie: 'vivant', explication: 'Il se nourrit et se reproduit (par des spores).' },
    { id: 'sachet', nom: 'Un sachet en plastique', categorie: 'humain', explication: 'Objet fabriqué ; jeté dans la nature, il la pollue longtemps.' },
    { id: 'pierre', nom: 'Une pierre', categorie: 'naturel', explication: 'Morceau de roche : il ne naît pas et ne grandit pas.' },
  ],
};

const L1 = {
  ref: 'svt-6e:L1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les composantes vivantes et non vivantes de l’environnement.',
    'Classer les composantes d’un milieu selon des critères choisis ou donnés.',
    'Savoir comment se fait un herbier et une collection d’animaux, en respectant la nature.',
  ],
  prerequis: ['Observer et décrire ce que l’on voit autour de soi (école élémentaire).', 'Lire un tableau à deux colonnes.'],
  cours: [
    {
      titre: '1. L’environnement',
      texte: `L’**environnement** d’un être vivant, c’est tout ce qui l’entoure et agit sur lui : les autres êtres vivants, l’eau, l’air, le sol, la lumière, la température.

Un **milieu** est un lieu de vie précis : la cour de l’école, une mare, un champ de mil, la mangrove, la mer. Chaque milieu a ses êtres vivants et ses conditions (humide ou sec, éclairé ou sombre, chaud ou frais).`,
    },
    {
      titre: '2. Composantes vivantes et non vivantes',
      texte: `On distingue deux grandes composantes :
- les **composantes vivantes** : les êtres vivants (animaux, végétaux, champignons, êtres microscopiques) ;
- les **composantes non vivantes** : l’eau, l’air, le sol, les roches, la lumière, la température, et aussi les objets fabriqués par l’Homme (murs, routes, sachets…).

Un **être vivant** naît, se nourrit, respire, grandit, se reproduit et meurt. Un objet non vivant ne fait rien de tout cela, même s’il bouge (l’eau qui coule) ou s’il grossit (un tas de sable).`,
    },
    {
      titre: '3. Classer selon des critères',
      texte: `**Classer**, c’est ranger dans un même groupe ce qui a un caractère commun, appelé **critère**. Le critère doit être observable et sans ambiguïté.

Exemples de critères : vivant ou non vivant ; naturel ou fabriqué par l’Homme ; animal ou végétal ; vit dans l’eau ou sur la terre. Un même élément peut changer de groupe quand on change de critère : un poisson est « vivant » et « aquatique ».`,
    },
    {
      titre: '4. Herbier et collection',
      texte: `Un **herbier** est une collection de plantes séchées et aplaties entre des feuilles de papier journal, puis collées sur une feuille. Chaque planche porte une **étiquette** : nom de la plante, lieu et date de récolte, nom de la personne qui l’a récoltée.

Une **collection d’animaux** se fait surtout avec des animaux trouvés morts (coquilles, insectes), des photos ou des dessins. On ne prélève jamais une espèce protégée, on ne détruit pas un milieu, et on ne touche pas un animal dangereux (scorpion, serpent).`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Environnement', texte: 'Tout ce qui entoure un être vivant et agit sur lui : êtres vivants, eau, air, sol, lumière, température.' },
    { type: 'propriete', titre: 'Être vivant', texte: 'Un être vivant naît, se nourrit, respire, grandit, se reproduit et meurt.' },
    { type: 'vocabulaire', titre: 'Critère', texte: 'Caractère observable qui sert à ranger des éléments dans des groupes (classer).' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Trier les composantes d’un milieu',
      consigne: 'Range chaque élément trouvé autour de l’école, puis vérifie et lis les explications.',
      props: TRI_MILIEU,
    },
  ],
  exemples: [
    {
      titre: 'Une mare en saison des pluies',
      enonce: 'Près de l’école, une mare contient de l’eau, des têtards, des nénuphars et de la boue ; un sachet plastique flotte dessus. Classe ces éléments.',
      etapes: [
        'On choisit le critère « vivant ou non vivant ».',
        'Vivants : les têtards (jeunes grenouilles) et les nénuphars (plantes).',
        'Non vivants naturels : l’eau et la boue. Non vivant fabriqué : le sachet plastique.',
      ],
      conclusion: 'La mare réunit des **composantes vivantes** (têtards, nénuphars) et **non vivantes** (eau, boue, sachet).',
    },
    {
      titre: 'Une graine est-elle vivante ?',
      enonce: 'Une graine d’arachide sèche ne bouge pas et ne semble pas se nourrir. Est-elle vivante ?',
      etapes: ['Semée dans un sol humide, elle germe et donne une plante qui grandit.', 'Elle contient donc une jeune plante vivante, au repos.'],
      conclusion: 'Une graine est **vivante** : sa vie est au ralenti tant qu’elle reste sèche.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Parmi ces éléments, lequel est un être vivant ?',
      reponse: { type: 'choix', options: ['Le vent', 'Un caillou', 'Un manguier', 'Une bouteille'], correct: 2 },
      corrige: ['Le **manguier** naît, se nourrit, grandit et se reproduit (il donne des mangues avec des graines).'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le caractère commun qui sert à ranger des éléments dans un même groupe ?',
      reponse: { type: 'texte', attendu: ['critère', 'un critère', 'le critère', 'critere'] },
      corrige: ['C’est un **critère** de classement (par exemple : vivant ou non vivant).'],
    },
    {
      niveau: 2,
      enonce: 'Le feu « grandit », « se nourrit » de bois et « meurt » quand on l’éteint. Est-il vivant ? Explique.',
      reponse: { type: 'libre' },
      corrige: [
        'Non : le feu ne naît pas d’un parent et ne se reproduit pas comme un être vivant ; il ne respire pas et ne grandit pas en fabriquant sa propre matière.',
        'Il faut vérifier **toutes** les caractéristiques du vivant, pas une seule.',
      ],
    },
    {
      niveau: 2,
      enonce: 'Quelle information n’est pas utile sur l’étiquette d’une planche d’herbier ?',
      reponse: { type: 'choix', options: ['Le nom de la plante', 'Le lieu de récolte', 'La couleur du papier', 'La date de récolte'], correct: 2 },
      corrige: ['L’étiquette donne le **nom**, le **lieu**, la **date** et le récolteur ; la couleur du papier n’apprend rien sur la plante.'],
    },
    {
      niveau: 3,
      enonce: 'Une feuille morte tombée d’un neem est-elle un élément vivant ou non vivant du milieu ? Discute.',
      reponse: { type: 'libre' },
      corrige: [
        'Elle vient d’un être vivant, mais elle ne se nourrit plus et ne grandit plus : elle est **morte**, donc non vivante.',
        'Elle reste utile au milieu : en se décomposant, elle enrichit le sol.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi l’eau qui coule n’est-elle pas vivante alors qu’elle bouge ?', reponse: 'Bouger ne suffit pas : l’eau ne naît pas, ne se nourrit pas, ne grandit pas et ne se reproduit pas.' },
    { question: 'Pourquoi ne faut-il pas arracher toutes les plantes d’un endroit pour un herbier ?', reponse: 'Pour ne pas détruire le milieu : un ou deux échantillons suffisent, et on évite les espèces rares ou protégées.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Inventaire de la cour de l’école',
    objectif: 'Recenser les composantes d’un milieu proche et les classer avec un critère.',
    consignes: [
      'Pendant dix minutes, note tout ce que tu observes dans la cour (sans rien arracher ni tuer).',
      'Fais deux listes : composantes vivantes et composantes non vivantes.',
      'Dans les non vivantes, souligne ce qui a été fabriqué par l’Homme.',
      'Vérifie ton classement avec le tri de la partie 6.',
    ],
    visualisation: { widget: 'tri-categories', titre: 'Ton tri', props: { ...TRI_MILIEU, graine: 5 } },
    questions: [
      { question: 'Quels êtres vivants as-tu trouvés sous une pierre ou dans un coin humide ?', reponse: 'Souvent des fourmis, des cloportes, des vers de terre ou de petites plantes : ils recherchent l’humidité et l’ombre.' },
      { question: 'Quel critère as-tu utilisé pour faire tes deux listes ?', reponse: 'Le critère « être vivant ou non vivant » : un être vivant naît, se nourrit, grandit, se reproduit et meurt.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon se fait dehors, dans un milieu réel : le tri de la partie 6 et la fiche d’observation remplacent une simulation.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : les composantes d’un milieu proche',
    duree: '55 min, dont 20 min dehors',
    objectifs: ['Recenser les composantes d’un milieu.', 'Les classer selon un critère et justifier.'],
    prerequis: ['Caractéristiques d’un être vivant (partie 4 du chapitre).'],
    problematique: 'De quoi est composé un milieu proche de l’école, et comment classer ce qu’on y trouve ?',
    materiel: {
      virtuel: ['Tri des composantes (partie 6 du chapitre).'],
      reel: ['Carnet et crayon', 'Loupe (si possible)', 'Sacs en papier pour des feuilles mortes'],
    },
    securite: [
      'Rester en groupe et dans la zone donnée par le professeur.',
      'Ne toucher ni scorpion, ni serpent, ni chenille urticante ; ne rien goûter.',
      'Se laver les mains après la sortie.',
    ],
    protocole: [
      'Délimiter une zone d’observation (par exemple 5 m sur 5 m).',
      'Observer le sol, sous les pierres, sur les arbres et dans l’air, sans rien détruire.',
      'Noter chaque élément dans le tableau, avec l’endroit où il se trouve.',
      'Classer chaque élément : vivant, non vivant naturel ou fabriqué par l’Homme.',
      'Remettre les pierres soulevées à leur place.',
    ],
    tableau: {
      titre: 'Inventaire du milieu',
      colonnes: [{ nom: 'Élément observé' }, { nom: 'Où ?' }, { nom: 'Vivant ou non vivant' }, { nom: 'Naturel ou fabriqué' }],
      lignes: [
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
        ['', '', '', ''],
      ],
      attendu: [
        'Des êtres vivants : arbres (neem, manguier), herbes, fourmis, oiseaux, lézards…',
        'Des éléments naturels non vivants : sable, pierres, air, eau de pluie.',
        'Des objets fabriqués : murs, bancs, déchets.',
      ],
    },
    observations: ['Quel endroit de la zone abrite le plus d’êtres vivants ? Décris ses conditions (ombre, humidité).', 'Quels déchets as-tu trouvés ?'],
    questions: [
      {
        question: 'Pourquoi trouve-t-on plus d’êtres vivants sous une pierre qu’en plein soleil ?',
        reponse: 'Sous la pierre, il fait plus frais, plus humide et plus sombre : beaucoup de petits animaux y trouvent abri et nourriture.',
        indices: ['Compare la lumière et l’humidité des deux endroits.'],
      },
      {
        question: 'Propose un autre critère pour classer les êtres vivants que tu as trouvés.',
        reponse: 'Par exemple : animal ou végétal ; vit sur le sol ou dans les airs ; a des pattes ou n’en a pas.',
      },
    ],
    conclusion: 'Un milieu est formé de composantes vivantes (animaux, végétaux, champignons) et de composantes non vivantes (eau, air, sol, roches, lumière, objets fabriqués). On les classe avec un critère observable.',
    criteres: ['J’ai noté au moins dix éléments du milieu.', 'Mon classement utilise un critère clair.', 'J’ai respecté le milieu (rien arraché, pierres remises en place).'],
    sources: sourcesFiche('Les composantes de l’environnement', null),
  },
  quiz: [
    { question: 'Lequel de ces éléments est une composante non vivante de l’environnement ?', options: ['Un criquet', 'La lumière', 'Une herbe', 'Un champignon'], correct: 1, explication: 'La lumière agit sur les êtres vivants mais ne vit pas.' },
    { question: 'Un être vivant…', options: ['bouge toujours', 'naît, se nourrit, grandit, se reproduit et meurt', 'est toujours visible à l’œil nu', 'vit forcément sur la terre ferme'], correct: 1, explication: 'Ce sont les caractéristiques communes à tous les êtres vivants.' },
    { question: 'Sur l’étiquette d’un herbier, on écrit :', options: ['le prix de la plante', 'le nom, le lieu et la date de récolte', 'le poids de la plante', 'rien'], correct: 1, explication: 'Ces informations permettent de retrouver où et quand la plante a été récoltée.' },
  ],
  references: references('Les composantes de l’environnement'),
};

export default L1;
