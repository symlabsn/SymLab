// SVT 5e, L3 : L'alimentation chez les animaux, adaptation aux différents régimes.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L3 = {
  ref: 'svt-5e:L3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier la diversité des régimes alimentaires chez les animaux.',
    'Expliquer le fonctionnement de l’appareil buccal de la vache et le trajet de l’herbe dans son tube digestif.',
    'Expliquer les notions d’adaptation à un régime (herbivore, carnivore, omnivore, aliments liquides) et de convergence.',
  ],
  prerequis: ['Les chaînes alimentaires et les régimes alimentaires (SVT 6e).', 'Les vertébrés et les invertébrés (SVT 6e).'],
  cours: [
    {
      titre: '1. Des régimes alimentaires variés',
      texte: `Le **régime alimentaire** d’un animal est l’ensemble des aliments qu’il mange.
- **Herbivores** : ils mangent des végétaux (vache, chèvre, mouton, criquet).
- **Carnivores** : ils mangent d’autres animaux (lion, chat, épervier).
- **Omnivores** : ils mangent des végétaux et des animaux (Homme, phacochère, poule).
- **Animaux qui se nourrissent d’aliments liquides** : le moustique femelle pique pour sucer du sang, le papillon aspire le nectar des fleurs.`,
    },
    {
      titre: '2. La vache, un herbivore ruminant',
      texte: `**La bouche.** La vache n’a ni incisives ni canines à la mâchoire supérieure : à leur place se trouve un **bourrelet corné**. Elle enroule l’herbe avec sa langue, la pince entre ses incisives inférieures et le bourrelet, puis l’arrache d’un coup de tête. Un espace sans dents, la **barre**, sépare les incisives des molaires. Les **molaires**, larges et garnies de crêtes d’émail, broient l’herbe par des mouvements de la mâchoire **de gauche à droite**.

**Le trajet de l’herbe.** La vache avale vite l’herbe à peine mâchée, qui passe dans la **panse**, puis le **bonnet**. Au repos, elle fait remonter des boulettes d’herbe dans la bouche et les mâche longuement : c’est la **rumination**. L’herbe bien broyée redescend ensuite dans le **feuillet**, puis la **caillette**, et enfin l’intestin.

Dans la panse, des **micro-organismes** digèrent la cellulose de l’herbe, que la vache ne pourrait pas digérer seule.`,
    },
    {
      titre: '3. Les adaptations des carnivores et des omnivores',
      texte: `**Carnivore (lion, chat).** Les **canines** sont longues et pointues (crocs) : elles saisissent et tuent la proie. Certaines dents du fond, les **carnassières**, ont des bords tranchants qui découpent la viande comme des ciseaux. La mâchoire bouge surtout **de haut en bas**. L’intestin est court : la viande se digère facilement.

**Omnivore (Homme, phacochère).** Toutes les sortes de dents sont présentes, sans être très spécialisées : incisives qui coupent, canines, molaires à bosses qui écrasent. La mâchoire peut bouger de haut en bas et un peu sur les côtés.

**Aliments liquides.** Les insectes qui se nourrissent de liquides ont des pièces buccales en **trompe** : piqueuse et suceuse chez le moustique, longue et enroulée au repos chez le papillon.`,
    },
    {
      titre: '4. Adaptation et convergence',
      texte: `On parle d’**adaptation** quand les organes d’un animal (dents, bec, pièces buccales, tube digestif) correspondent à son régime alimentaire.

On parle de **convergence** quand des animaux de groupes différents, qui ont le même régime, présentent des organes semblables. Exemples :
- le lion (mammifère) et l’aigle (oiseau), carnivores, ont des outils pointus et crochus pour saisir et déchirer : crocs et griffes chez l’un, bec crochu et serres chez l’autre ;
- la vache (mammifère) et le criquet (insecte), herbivores, ont des organes qui coupent et broient l’herbe : incisives et molaires chez l’une, mandibules dentées chez l’autre.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Régime alimentaire', texte: 'Ensemble des aliments que mange un animal : herbivore, carnivore, omnivore ou aliments liquides.' },
    { type: 'propriete', titre: 'Rumination', texte: 'La vache ramène l’herbe de la panse dans la bouche pour la mâcher une seconde fois ; des micro-organismes de la panse digèrent la cellulose.' },
    { type: 'definition', titre: 'Convergence', texte: 'Ressemblance d’organes entre des animaux de groupes différents qui ont le même régime alimentaire.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Quel régime alimentaire ?',
      consigne: 'Range chaque animal selon son régime alimentaire, puis lis les explications.',
      props: {
        categories: [
          { id: 'herbivore', nom: 'Herbivore' },
          { id: 'carnivore', nom: 'Carnivore' },
          { id: 'omnivore', nom: 'Omnivore' },
          { id: 'liquide', nom: 'Aliments liquides' },
        ],
        elements: [
          { id: 'vache', nom: 'La vache', categorie: 'herbivore', explication: 'Elle broute l’herbe ; c’est un ruminant.' },
          { id: 'criquet', nom: 'Le criquet', categorie: 'herbivore', explication: 'Ses mandibules découpent les feuilles.' },
          { id: 'lion', nom: 'Le lion', categorie: 'carnivore', explication: 'Il chasse d’autres animaux ; ses crocs saisissent la proie.' },
          { id: 'epervier', nom: 'L’épervier', categorie: 'carnivore', explication: 'Rapace qui capture de petits oiseaux avec ses serres.' },
          { id: 'homme', nom: 'L’Homme', categorie: 'omnivore', explication: 'Il mange des végétaux et des animaux.' },
          { id: 'phacochere', nom: 'Le phacochère', categorie: 'omnivore', explication: 'Surtout des herbes et des racines, mais aussi des insectes ou des restes d’animaux.' },
          { id: 'poule', nom: 'La poule', categorie: 'omnivore', explication: 'Elle picore des graines, mais aussi des vers et des insectes.' },
          { id: 'moustique', nom: 'Le moustique femelle', categorie: 'liquide', explication: 'Sa trompe pique la peau et aspire le sang.' },
          { id: 'papillon', nom: 'Le papillon', categorie: 'liquide', explication: 'Sa trompe aspire le nectar des fleurs.' },
        ],
      },
    },
    {
      widget: 'ordre-etapes',
      titre: 'Le trajet de l’herbe chez la vache',
      consigne: 'Remets dans l’ordre le trajet de l’herbe, de la bouche à l’intestin.',
      props: {
        etapes: [
          'Bouche : l’herbe est arrachée et à peine mâchée',
          'Panse : l’herbe est stockée et attaquée par les micro-organismes',
          'Bonnet : l’herbe forme des boulettes',
          'Bouche : rumination, l’herbe est mâchée longuement',
          'Feuillet : l’eau est absorbée',
          'Caillette : la digestion continue grâce aux sucs digestifs',
          'Intestin',
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître un régime à partir des dents',
      enonce: 'Un crâne présente de longues canines pointues et des dents du fond tranchantes ; la mâchoire ne peut pas bouger de gauche à droite. Quel est le régime de l’animal ?',
      etapes: ['Longues canines : outils pour saisir et tuer une proie.', 'Dents du fond tranchantes (carnassières) : elles découpent la viande.', 'Mouvement de haut en bas seulement : on découpe, on ne broie pas.'],
      conclusion: 'C’est un **carnivore**.',
    },
    {
      titre: 'Pourquoi la vache rumine',
      enonce: 'Une vache broute vite, puis passe des heures couchée à mâcher sans manger d’herbe nouvelle. Explique.',
      etapes: [
        'En broutant, elle avale l’herbe presque sans la mâcher : l’herbe va dans la panse.',
        'Au repos, elle fait remonter l’herbe dans la bouche et la mâche longuement : c’est la rumination.',
        'L’herbe très broyée est plus facile à digérer par les micro-organismes et les sucs digestifs.',
      ],
      conclusion: 'La rumination est une adaptation au régime herbivore.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'À la place des incisives supérieures, la vache possède :',
      reponse: { type: 'choix', options: ['des crocs', 'un bourrelet corné', 'un bec', 'des carnassières'], correct: 1 },
      corrige: ['La vache a un **bourrelet corné** contre lequel ses incisives inférieures pincent l’herbe.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le fait de remâcher l’herbe ramenée de la panse ?',
      reponse: { type: 'texte', attendu: ['rumination', 'la rumination'] },
      corrige: ['C’est la **rumination**.'],
    },
    {
      niveau: 2,
      enonce: 'Classe ces animaux selon leur régime : chèvre, chat, Homme, papillon.',
      reponse: { type: 'libre' },
      corrige: ['Chèvre : **herbivore**. Chat : **carnivore**. Homme : **omnivore**. Papillon : **aliments liquides** (nectar).'],
    },
    {
      niveau: 2,
      enonce: 'Combien de poches l’herbe traverse-t-elle dans l’estomac de la vache ?',
      reponse: { type: 'nombre', valeur: 4 },
      corrige: ['Quatre poches : **panse, bonnet, feuillet, caillette**.'],
    },
    {
      niveau: 3,
      enonce: 'La chauve-souris (mammifère) et l’hirondelle (oiseau) attrapent des insectes en vol. Elles ont toutes deux de grandes ailes et une large bouche ou un large bec. De quelle notion est-ce un exemple ? Explique.',
      reponse: { type: 'libre' },
      indice: 'Les deux animaux appartiennent-ils au même groupe ?',
      corrige: ['C’est un exemple de **convergence** : deux animaux de groupes différents (mammifère et oiseau) ont des organes semblables parce qu’ils ont le même régime (insectes capturés en vol).'],
    },
  ],
  questions: [
    { question: 'Pourquoi dit-on que la dentition de la vache est adaptée à l’herbe ?', reponse: 'Les incisives et le bourrelet pincent et arrachent l’herbe, les larges molaires à crêtes la broient par des mouvements de côté : chaque partie correspond à un travail sur l’herbe.' },
    { question: 'À quoi servent les micro-organismes de la panse ?', reponse: 'Ils digèrent la cellulose de l’herbe, que la vache ne pourrait pas digérer seule.' },
  ],
  activite: {
    type: 'analyse',
    titre: 'Dents et régimes alimentaires',
    objectif: 'Relier la forme des dents et les mouvements de la mâchoire au régime alimentaire.',
    consignes: [
      'Fais le tri des régimes et remets dans l’ordre le trajet de l’herbe (partie 6).',
      'Observe des crânes ou des photos de crânes de mouton (ou de vache), de chien (ou de chat) et d’Homme.',
      'Remplis le tableau de la fiche : incisives, canines, dents du fond, mouvement de la mâchoire.',
      'Déduis le régime de chaque animal et justifie.',
    ],
    questions: [
      { question: 'Quelle dent est la plus développée chez le chien ? Pourquoi ?', reponse: 'La canine (croc), qui saisit et tue la proie ; avec les carnassières, elle découpe la viande.' },
      { question: 'Quelle dent manque à la mâchoire supérieure du mouton ?', reponse: 'Les incisives (et les canines) : elles sont remplacées par un bourrelet corné.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'analyse',
    titre: 'Fiche d’analyse : dentitions et régimes alimentaires',
    duree: '55 min',
    objectifs: ['Décrire les dents de trois mammifères.', 'Relier dents et mouvements de la mâchoire au régime alimentaire.'],
    prerequis: ['Régimes alimentaires (cours, partie 1).', 'Bouche de la vache et adaptations (cours, parties 2 et 3).'],
    problematique: 'Comment la forme des dents renseigne-t-elle sur le régime alimentaire d’un mammifère ?',
    materiel: {
      virtuel: ['Le tri des régimes et le trajet de l’herbe (partie 6).'],
      reel: ['Crânes de mouton, de chien et d’Homme (collection du laboratoire) ou leurs photos', 'Une loupe', 'Des gants'],
    },
    securite: ['Manipuler les crânes avec des gants et délicatement : les dents se cassent.', 'Se laver les mains après la manipulation.'],
    protocole: [
      'Observer la mâchoire supérieure et la mâchoire inférieure de chaque crâne.',
      'Repérer et compter les incisives, les canines et les dents du fond d’un côté.',
      'Décrire la forme des dents du fond : larges à crêtes, tranchantes ou à bosses.',
      'Faire bouger doucement la mâchoire inférieure (ou regarder l’articulation) : de haut en bas, ou aussi de côté ?',
      'Remplir le tableau, puis déduire le régime alimentaire.',
    ],
    tableau: {
      titre: 'Observation des dentitions',
      colonnes: [{ nom: 'Animal' }, { nom: 'Incisives' }, { nom: 'Canines' }, { nom: 'Dents du fond' }, { nom: 'Mouvement de la mâchoire' }, { nom: 'Régime' }],
      lignes: [
        ['Mouton', '', '', '', '', ''],
        ['Chien', '', '', '', '', ''],
        ['Homme', '', '', '', '', ''],
      ],
      attendu: [
        'Mouton : pas d’incisives en haut (bourrelet), pas de canine distincte (en bas, elle ressemble à une incisive), molaires larges à crêtes, mâchoire de côté : herbivore.',
        'Chien : incisives petites, canines longues et pointues, carnassières tranchantes, mâchoire de haut en bas : carnivore.',
        'Homme : toutes les dents, peu spécialisées, molaires à bosses, mouvements variés : omnivore.',
      ],
    },
    observations: ['Dessine la mâchoire inférieure du mouton et celle du chien, vues de côté.', 'Note la place de la barre chez le mouton.'],
    questions: [
      { question: 'Quel caractère permet de reconnaître un herbivore au premier coup d’œil ?', reponse: 'L’absence de crocs, la barre entre incisives et molaires, et des molaires larges à crêtes.', indices: ['Regarde la ligne du mouton.'] },
      { question: 'Pourquoi les molaires du chien sont-elles tranchantes plutôt que larges ?', reponse: 'Il découpe la viande au lieu de la broyer longuement : des dents tranchantes suffisent.' },
      { question: 'L’Homme a-t-il une dentition spécialisée ? Qu’en déduis-tu ?', reponse: 'Non : toutes les dents sont présentes sans être très spécialisées, ce qui correspond à un régime omnivore.' },
    ],
    conclusion: 'La forme des dents et les mouvements de la mâchoire sont adaptés au régime alimentaire : larges molaires et mouvements de côté chez l’herbivore, crocs et carnassières chez le carnivore, dents peu spécialisées chez l’omnivore.',
    criteres: ['Le tableau est complet et précis.', 'Chaque régime est justifié par au moins deux observations.', 'Les dessins sont titrés et légendés.'],
    sources: sourcesFiche('L’alimentation chez les animaux : adaptation aux différents régimes', null),
  },
  quiz: [
    { question: 'Les carnassières servent à :', options: ['broyer l’herbe', 'découper la viande', 'aspirer le sang', 'ruminer'], correct: 1, explication: 'Leurs bords tranchants découpent la viande comme des ciseaux.' },
    { question: 'Chez la vache, la cellulose est digérée surtout grâce :', options: ['aux dents', 'aux micro-organismes de la panse', 'à la salive seulement', 'au feuillet'], correct: 1, explication: 'Les micro-organismes de la panse digèrent la cellulose.' },
    { question: 'Le papillon se nourrit :', options: ['de feuilles', 'de nectar aspiré avec sa trompe', 'de sang', 'd’insectes'], correct: 1, explication: 'Sa trompe enroulée se déroule pour aspirer le nectar.' },
  ],
  references: references('L’alimentation chez les animaux : adaptation aux différents régimes', 'vie'),
};

export default L3;
