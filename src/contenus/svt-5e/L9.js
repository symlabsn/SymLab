// SVT 5e, L9 : Les sols, diversité et importance.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Sols « dior » et « deck » : vérifiés le 9 décembre 2026 dans des études pédologiques du
// bassin arachidier (documents IRD) ; voir docs/curriculum/validation-log.md.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L9 = {
  ref: 'svt-5e:L9',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les constituants du sol et les classer selon des critères.',
    'Définir le sol et distinguer les différents types de sols.',
    'Expliquer l’importance des sols.',
  ],
  prerequis: ['Le milieu de vie et ses composantes (SVT 6e).', 'Lire un tableau de résultats.'],
  cours: [
    {
      titre: '1. Qu’est-ce qu’un sol ?',
      texte: `Quand on creuse, on traverse d’abord une couche meuble, souvent sombre en surface, puis on atteint une roche dure : le **sol** est cette couche meuble.

Le **sol** est la partie superficielle et meuble de l’écorce terrestre. Il s’est formé à partir d’une roche, et il contient des grains minéraux, de la matière organique, de l’eau, de l’air et des êtres vivants. Son épaisseur va de quelques centimètres à plusieurs mètres.`,
    },
    {
      titre: '2. Les constituants du sol',
      texte: `**Les constituants minéraux** viennent de la roche. On les classe selon la taille de leurs grains :
- les **graviers** (plus de 2 mm) ;
- les **sables** (de 0,05 à 2 mm), qui crissent entre les doigts ;
- les **limons** (de 2 à 50 µm), doux comme de la farine ;
- les **argiles** (moins de 2 µm), qui collent et se modèlent quand elles sont mouillées.

**La matière organique** : des débris de feuilles, de racines et d’animaux morts, et l’**humus**, une matière sombre issue de leur décomposition.

**L’eau et l’air** remplissent les vides entre les grains. **Les êtres vivants** : racines, vers de terre, termites, fourmis, larves, champignons et bactéries.

**Des expériences le montrent :**
- agitée dans une éprouvette d’eau, la terre se dépose **du plus gros au plus fin** : graviers, sables, limons, puis argiles, tandis que des débris végétaux flottent ;
- chauffée dans un tube, la terre dégage de la **buée** (eau), puis, plus chauffée, une fumée à odeur de brûlé (matière organique) ;
- de l’eau versée sur une motte sèche fait sortir des **bulles d’air**.`,
    },
    {
      titre: '3. Des sols différents, tous précieux',
      texte: `Les sols n’ont pas tous la même composition :
- le **sol sableux** est léger, laisse passer l’eau très vite et retient peu l’eau et les sels minéraux ;
- le **sol argileux** est lourd : il colle quand il est mouillé, se fendille en séchant et retient beaucoup l’eau ;
- le **sol humifère**, sombre et riche en humus, garde bien l’eau et nourrit bien les plantes : il est fertile.

Dans le bassin arachidier, les paysans distinguent les sols **« dior »**, sableux, sur les anciennes dunes, cultivés surtout en arachide et en mil, et les sols **« deck »**, plus argileux, dans les dépressions.

**Le sol est indispensable** : il porte les plantes et leur fournit l’eau et les sels minéraux ; il nourrit donc les hommes et le bétail grâce à l’agriculture et à l’élevage ; il abrite de nombreux êtres vivants ; il filtre l’eau de pluie qui rejoint les nappes ; il fournit des matériaux (argile des briques et des poteries). Il se forme très lentement : il faut le protéger.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Le sol', texte: 'Partie superficielle et meuble de l’écorce terrestre, formée à partir d’une roche ; il contient des minéraux, de la matière organique, de l’eau, de l’air et des êtres vivants.' },
    { type: 'vocabulaire', titre: 'Constituants minéraux, du plus gros au plus fin', texte: 'Graviers (plus de 2 mm), sables, limons, argiles (moins de 2 µm).' },
    { type: 'propriete', titre: 'Types de sols', texte: 'Sableux : léger, très perméable, retient peu l’eau. Argileux : lourd, collant, retient l’eau. Humifère : sombre, riche en humus, fertile.' },
  ],
  visualisations: [
    {
      widget: 'sol-labo',
      titre: 'Séparer les constituants par sédimentation',
      consigne: 'Choisis un sol, puis observe l’éprouvette à différents moments après l’agitation.',
      props: { mode: 'sedimentation' },
    },
    {
      widget: 'tri-categories',
      titre: 'Classer les constituants du sol',
      consigne: 'Range chaque constituant dans la bonne famille.',
      props: {
        categories: [
          { id: 'mineral', nom: 'Constituant minéral' },
          { id: 'organique', nom: 'Matière organique morte' },
          { id: 'vivant', nom: 'Être vivant' },
        ],
        elements: [
          { id: 'sable', nom: 'Les grains de sable', categorie: 'mineral', explication: 'Ils viennent de la roche ; ils mesurent de 0,05 à 2 mm.' },
          { id: 'argile', nom: 'L’argile', categorie: 'mineral', explication: 'Les plus fins des grains minéraux, moins de 2 µm.' },
          { id: 'gravier', nom: 'Les graviers', categorie: 'mineral', explication: 'Les plus gros des grains minéraux.' },
          { id: 'humus', nom: 'L’humus', categorie: 'organique', explication: 'Matière sombre issue de la décomposition des débris.' },
          { id: 'feuilles', nom: 'Les feuilles mortes', categorie: 'organique', explication: 'Débris végétaux qui vont se décomposer.' },
          { id: 'ver', nom: 'Un ver de terre', categorie: 'vivant', explication: 'Il creuse des galeries et mélange le sol.' },
          { id: 'racines', nom: 'Les racines d’un arbuste', categorie: 'vivant', explication: 'Elles appartiennent à une plante vivante.' },
          { id: 'termites', nom: 'Des termites', categorie: 'vivant', explication: 'Ils décomposent le bois et les débris végétaux.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Lire une éprouvette de sédimentation',
      enonce: 'Deux jours après l’agitation, une éprouvette montre, du fond vers le haut : graviers, sables, limons, argiles, puis de l’eau claire avec des débris qui flottent. Qu’apprend-on sur ce sol ?',
      etapes: ['Les grains se sont déposés du plus gros au plus fin : le sol contient les quatre tailles de grains minéraux.', 'Les débris qui flottent sont de la matière organique.'],
      conclusion: 'Ce sol contient des **constituants minéraux** de quatre tailles et de la **matière organique**.',
    },
    {
      titre: 'Calculer la part d’eau d’un sol',
      enonce: '50 g de terre humide ne pèsent plus que 42 g après plusieurs jours de séchage au soleil. Quelle part de sa masse était de l’eau ?',
      etapes: ['Masse d’eau : 50 − 42 = 8 g.', 'Part de l’eau : 8 ÷ 50 = 0,16, soit 16 %.'],
      conclusion: 'Cette terre contenait **16 %** d’eau en masse.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans une éprouvette d’eau agitée, quel constituant se dépose en premier ?',
      reponse: { type: 'choix', options: ['les argiles', 'les limons', 'les graviers', 'l’humus'], correct: 2 },
      corrige: ['Les **graviers**, les plus gros et les plus lourds.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on la matière sombre issue de la décomposition des débris végétaux et animaux dans le sol ?',
      reponse: { type: 'texte', attendu: ['humus', 'l’humus', 'l\'humus', 'l humus'] },
      corrige: ['C’est l’**humus**.'],
    },
    {
      niveau: 2,
      enonce: 'On pèse 200 g de terre humide. Après séchage, elle ne pèse plus que 170 g. Quelle masse d’eau contenait-elle (en g) ?',
      reponse: { type: 'nombre', valeur: 30 },
      corrige: ['Masse d’eau : 200 − 170 = 30 g.', 'Soit 30 ÷ 200 = 0,15, donc 15 % de la masse.'],
    },
    {
      niveau: 2,
      enonce: 'Un sol colle aux chaussures quand il est mouillé et se fendille quand il sèche. De quel type de sol s’agit-il ? Justifie.',
      reponse: { type: 'libre' },
      corrige: ['C’est un **sol argileux** : l’argile colle quand elle est mouillée et se rétracte en séchant, d’où les fentes.'],
    },
    {
      niveau: 3,
      enonce: 'Un maraîcher arrose tous les jours son sol sableux, mais ses salades manquent vite d’eau. Explique pourquoi et propose une solution.',
      reponse: { type: 'libre' },
      indice: 'Compare la façon dont un sable et un sol humifère retiennent l’eau.',
      corrige: ['Le sol sableux laisse passer l’eau très vite et en retient peu : l’eau descend hors de portée des racines.', 'Il peut enrichir le sol en matière organique (compost, fumier bien décomposé), qui retient l’eau, et couvrir le sol de paille pour limiter l’évaporation.'],
    },
  ],
  questions: [
    { question: 'Pourquoi dit-on que le sol est vivant ?', reponse: 'Parce qu’il abrite de nombreux êtres vivants : racines, vers de terre, termites, champignons, bactéries.' },
    { question: 'Comment montrer que le sol contient de l’air ?', reponse: 'On verse de l’eau sur une motte de sol sec : des bulles d’air s’en échappent.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Séparer les constituants d’un sol',
    objectif: 'Montrer que le sol contient des grains de tailles différentes et de la matière organique.',
    consignes: [
      'Observe d’abord la sédimentation des trois sols dans le matériel virtuel (partie 6).',
      'Fais l’expérience avec de la vraie terre dans une bouteille transparente.',
      'Note tes observations dans le tableau de la fiche à chaque moment.',
      'Classe les constituants avec le tri de la partie 6.',
    ],
    questions: [
      { question: 'Quel sol laisse l’eau trouble le plus longtemps ?', reponse: 'Le sol argileux : il contient beaucoup d’argiles, très fines, qui tombent très lentement.' },
      { question: 'Quel sol donne le plus de débris flottants ?', reponse: 'La terre de jardin, riche en matière organique.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : séparer les constituants d’un sol par sédimentation',
    duree: '45 min, puis une observation deux jours plus tard',
    objectifs: ['Séparer les constituants minéraux d’un sol selon la taille des grains.', 'Mettre en évidence la matière organique.'],
    prerequis: ['Les constituants du sol (cours, partie 2).'],
    problematique: 'Comment séparer et reconnaître les constituants d’un échantillon de sol ?',
    hypotheses: ['Les grains les plus gros tombent les premiers au fond de l’eau.', 'Les grains les plus fins restent longtemps en suspension et troublent l’eau.'],
    materiel: {
      virtuel: ['Éprouvette de sédimentation (sol-labo), trois sols d’exemple.'],
      reel: ['Une grande bouteille transparente avec son bouchon ou une éprouvette de 250 mL', 'Deux à trois cuillères de terre de jardin', 'De l’eau', 'Une règle graduée et une montre'],
    },
    securite: ['Bien fermer la bouteille avant d’agiter et essuyer l’eau renversée.', 'Se laver les mains après avoir manipulé la terre.'],
    protocole: [
      'Mettre la terre dans la bouteille, sur environ un quart de sa hauteur.',
      'Ajouter de l’eau jusqu’aux trois quarts, fermer et agiter fort pendant une minute.',
      'Poser la bouteille sur la table et ne plus la toucher ; démarrer la montre.',
      'Observer après 5 secondes, 10 minutes, 30 minutes, puis deux jours, et noter les couches et l’aspect de l’eau.',
      'À la fin, mesurer l’épaisseur de chaque couche.',
    ],
    tableau: {
      titre: 'Observations de l’éprouvette',
      colonnes: [{ nom: 'Moment' }, { nom: 'Couches au fond' }, { nom: 'Aspect de l’eau' }, { nom: 'À la surface' }],
      lignes: [
        ['Juste après l’agitation', '', '', ''],
        ['5 secondes', '', '', ''],
        ['10 minutes', '', '', ''],
        ['30 minutes', '', '', ''],
        ['2 jours', '', '', ''],
      ],
      attendu: [
        'Juste après l’agitation : tout est mélangé, l’eau est très trouble.',
        '5 secondes : les graviers puis les sables sont déjà au fond.',
        '10 minutes : peu de changement ; limons et argiles troublent encore l’eau.',
        '30 minutes : une couche de limons recouvre les sables ; l’eau reste trouble à cause des argiles.',
        '2 jours : les argiles forment la couche du haut ; l’eau est redevenue claire ; des débris végétaux flottent.',
      ],
    },
    observations: ['Dessine la bouteille après deux jours et légende chaque couche.', 'Compare l’épaisseur des couches.'],
    questions: [
      { question: 'Dans quel ordre les constituants se sont-ils déposés ? Pourquoi ?', reponse: 'Graviers, sables, limons, argiles : les grains les plus gros tombent le plus vite.', indices: ['Compare la taille des grains de chaque couche.'] },
      { question: 'Que sont les débris qui flottent ?', reponse: 'De la matière organique (débris végétaux), plus légère que l’eau.' },
      { question: 'Pourquoi faut-il attendre deux jours pour que l’eau redevienne claire ?', reponse: 'Les argiles sont si fines qu’elles mettent plus d’une journée à tomber au fond.' },
    ],
    conclusion: 'Le sol contient des constituants minéraux de tailles différentes, qui se déposent du plus gros au plus fin (graviers, sables, limons, argiles), et de la matière organique qui flotte. Il contient aussi de l’eau, de l’air et des êtres vivants.',
    criteres: ['Les observations sont notées à chaque moment.', 'Les couches sont nommées dans l’ordre et mesurées.', 'La conclusion relie l’ordre de dépôt à la taille des grains.'],
    sources: sourcesFiche('Les sols, diversité et importance', 'éprouvette de sédimentation (sedimentation, loi de Stokes)'),
  },
  quiz: [
    { question: 'Le sol est :', options: ['une roche dure', 'la couche meuble de surface de l’écorce terrestre', 'uniquement de la matière organique', 'de l’eau mélangée à de l’air'], correct: 1, explication: 'Il s’est formé à partir d’une roche et contient minéraux, matière organique, eau, air et êtres vivants.' },
    { question: 'Quels grains sont les plus fins ?', options: ['les sables', 'les graviers', 'les limons', 'les argiles'], correct: 3, explication: 'Les argiles mesurent moins de 2 µm.' },
    { question: 'Un sol sableux :', options: ['retient beaucoup l’eau', 'laisse passer l’eau très vite', 'colle quand il est mouillé', 'est toujours très riche en humus'], correct: 1, explication: 'Ses gros grains laissent de grands vides : l’eau s’écoule vite.' },
  ],
  references: references('Les sols, diversité et importance', 'terre'),
};

export default L9;
