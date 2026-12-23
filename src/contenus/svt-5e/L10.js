// SVT 5e, L10 : La genèse et l'évolution des sols.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L10 = {
  ref: 'svt-5e:L10',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer les horizons d’un sol et expliquer leur origine.',
    'Décrire les étapes de la formation et de l’évolution d’un sol, et formuler des hypothèses pour les expliquer.',
    'Identifier des pratiques culturales qui protègent et améliorent les sols.',
  ],
  prerequis: ['Les constituants du sol (leçon 9).', 'Formuler une hypothèse et la tester.'],
  cours: [
    {
      titre: '1. Le profil d’un sol : des horizons',
      texte: `Une coupe verticale du sol (bord d’une tranchée, d’un puits ou d’une route) montre des couches superposées, de couleur et d’aspect différents : les **horizons**. Leur ensemble forme le **profil** du sol. Du haut vers le bas, on trouve souvent :
- la **litière** : feuilles et débris végétaux peu décomposés, parfois très mince ;
- l’**horizon humifère** : sombre, riche en humus mélangé aux grains minéraux, plein de racines et d’animaux ;
- l’**horizon d’accumulation** : plus clair ou coloré (souvent rouge-ocre), où s’accumulent l’argile et le fer entraînés par l’eau ;
- la **roche mère altérée** : des morceaux de roche qui s’effritent ;
- la **roche mère** : la roche intacte, à partir de laquelle le sol s’est formé.`,
    },
    {
      titre: '2. Comment un sol se forme',
      texte: `1. **L’altération de la roche** : la roche nue est fragmentée par les fortes variations de température, par l’eau et par les racines ; l’eau la transforme aussi chimiquement. Elle donne des débris, puis des sables et des argiles.
2. **L’installation des êtres vivants** : des lichens et des mousses, puis des plantes, poussent sur ces débris.
3. **La formation de l’humus** : les débris des plantes et des animaux sont décomposés par les animaux du sol, les champignons et les bactéries ; il se forme de l’humus.
4. **Le mélange** : les vers de terre et les termites mélangent l’humus aux grains minéraux : c’est l’horizon humifère.
5. **La différenciation des horizons** : l’eau de pluie qui s’infiltre entraîne vers le bas des particules fines et des substances dissoutes, qui s’accumulent plus bas.

Le sol s’épaissit et ses horizons se différencient : il **évolue** sans cesse. C’est très lent : la formation d’un centimètre de sol peut demander plusieurs siècles.`,
    },
    {
      titre: '3. Un sol peut se dégrader : le protéger et l’améliorer',
      texte: `Un sol peut perdre en quelques années ce qui s’est formé en des siècles :
- l’**érosion** : l’eau qui ruisselle et le vent emportent la couche de surface, surtout sur un sol nu ;
- l’**appauvrissement** : des cultures répétées sans apport de matière organique, les feux de brousse, la coupe des arbres et le surpâturage épuisent le sol ;
- la **salinisation** : dans certaines vallées et estuaires, l’eau salée envahit les terres et les rend incultes.

**Des pratiques culturales protègent et améliorent le sol :**
- apporter du **fumier** ou du **compost** ;
- pratiquer la **jachère** et la **rotation des cultures**, en alternant céréales et légumineuses (arachide, niébé), qui enrichissent le sol en azote grâce aux bactéries de leurs racines ;
- **couvrir le sol** (paille, résidus de récolte) ;
- planter des **haies** et des **brise-vent**, garder des arbres dans les champs, comme le kad (*Faidherbia albida*), dont les feuilles enrichissent le sol ;
- poser des **cordons de pierres** en travers des pentes pour freiner le ruissellement.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Profil et horizons', texte: 'Du haut vers le bas : litière, horizon humifère (sombre), horizon d’accumulation (argile, fer), roche mère altérée, roche mère.' },
    { type: 'definition', titre: 'Altération', texte: 'Transformation de la roche en débris et en particules fines sous l’action de la chaleur, de l’eau et des êtres vivants.' },
    { type: 'methode', titre: 'Protéger le sol', texte: 'Apporter du fumier ou du compost, pratiquer la jachère et la rotation des cultures, couvrir le sol, planter des haies et garder des arbres dans les champs.' },
  ],
  visualisations: [
    {
      widget: 'ordre-etapes',
      titre: 'La formation d’un sol',
      consigne: 'Remets dans l’ordre les étapes de la formation d’un sol.',
      props: {
        etapes: [
          'La roche nue est fragmentée et altérée par la chaleur, l’eau et les racines',
          'Des lichens et des mousses s’installent sur les débris',
          'Des plantes poussent ; leurs débris s’accumulent',
          'Les êtres vivants du sol transforment les débris en humus',
          'Les vers de terre et les termites mélangent l’humus aux grains minéraux',
          'L’eau de pluie entraîne l’argile vers le bas : les horizons se différencient',
        ],
      },
    },
    {
      widget: 'sol-labo',
      titre: 'Perméabilité de trois sols',
      consigne: 'Fais avancer le temps et compare le volume d’eau recueilli sous chaque sol.',
      props: { mode: 'permeabilite' },
    },
    {
      widget: 'tri-categories',
      titre: 'Protège ou dégrade le sol ?',
      consigne: 'Range chaque pratique selon son effet sur le sol.',
      props: {
        categories: [
          { id: 'protege', nom: 'Protège ou améliore le sol' },
          { id: 'degrade', nom: 'Dégrade le sol' },
        ],
        elements: [
          { id: 'compost', nom: 'Apporter du compost', categorie: 'protege', explication: 'Il enrichit le sol en humus, qui retient l’eau et nourrit les plantes.' },
          { id: 'haie', nom: 'Planter une haie brise-vent', categorie: 'protege', explication: 'Elle freine le vent qui emporte la terre fine.' },
          { id: 'jachere', nom: 'Laisser la terre en jachère', categorie: 'protege', explication: 'Le sol se reconstitue pendant le repos.' },
          { id: 'paille', nom: 'Couvrir le sol de paille', categorie: 'protege', explication: 'La paille protège le sol de la pluie, du vent et du soleil.' },
          { id: 'feu', nom: 'Brûler les herbes avant les semis', categorie: 'degrade', explication: 'Le feu détruit la matière organique et laisse le sol nu.' },
          { id: 'arbres', nom: 'Couper tous les arbres du champ', categorie: 'degrade', explication: 'Le sol n’est plus protégé du vent et ne reçoit plus de feuilles.' },
          { id: 'nu', nom: 'Laisser le sol nu toute l’année', categorie: 'degrade', explication: 'La pluie et le vent l’emportent facilement.' },
          { id: 'paturage', nom: 'Faire paître trop de bétail', categorie: 'degrade', explication: 'Le sol est tassé et perd sa couverture végétale.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Expliquer la couleur des horizons',
      enonce: 'Dans un profil, l’horizon de surface est brun foncé et l’horizon situé en dessous est rouge-ocre. Explique ces couleurs.',
      etapes: ['En surface, les débris des êtres vivants se décomposent en humus, qui est sombre.', 'Plus bas, l’eau de pluie a entraîné et accumulé de l’argile et du fer, qui colorent la terre en rouge-ocre.'],
      conclusion: 'La couleur d’un horizon révèle **ce qui s’y est accumulé**.',
    },
    {
      titre: 'Formuler une hypothèse sur l’érosion',
      enonce: 'Après une forte pluie, l’eau qui sort d’un champ nu est boueuse, alors que celle qui sort d’un champ couvert de paille est presque claire. Quelle hypothèse peut-on formuler ?',
      etapes: ['La boue montre que l’eau emporte des particules de sol.', 'La paille protège la surface des gouttes de pluie et ralentit l’eau qui ruisselle.'],
      conclusion: 'Hypothèse : **couvrir le sol le protège de l’érosion**. On la teste avec deux bacs de terre, l’un nu et l’autre paillé, arrosés de la même façon.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'L’horizon le plus riche en humus est :',
      reponse: { type: 'choix', options: ['la roche mère', 'l’horizon humifère, en surface', 'l’horizon d’accumulation', 'la roche mère altérée'], correct: 1 },
      corrige: ['C’est l’**horizon humifère**, juste sous la litière.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on la roche à partir de laquelle un sol s’est formé ?',
      reponse: { type: 'texte', attendu: ['roche mère', 'la roche mère', 'roche-mère', 'la roche-mère'] },
      corrige: ['C’est la **roche mère**.'],
    },
    {
      niveau: 2,
      enonce: 'On verse 100 mL d’eau sur 100 g de sol sableux. Au bout de 30 minutes, on a recueilli 80 mL d’eau sous l’entonnoir. Quel volume d’eau le sol a-t-il retenu (en mL) ?',
      reponse: { type: 'nombre', valeur: 20 },
      corrige: ['Volume retenu : 100 − 80 = 20 mL.', 'Un sol sableux retient peu l’eau.'],
    },
    {
      niveau: 2,
      enonce: 'Sur une pente cultivée sans haie ni arbre, la pluie creuse des rigoles et l’eau qui descend est boueuse. Que se passe-t-il ? Propose deux solutions.',
      reponse: { type: 'libre' },
      corrige: ['C’est l’**érosion** : l’eau qui ruisselle emporte la couche de surface, la plus fertile.', 'Solutions : poser des cordons de pierres en travers de la pente, planter des haies, couvrir le sol de paille ou de résidus de récolte.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un même champ, le sol sous un vieil arbre est plus sombre et plus épais que le sol nu, à quelques mètres. Formule une hypothèse pour expliquer cette différence, puis propose une expérience pour la tester.',
      reponse: { type: 'libre' },
      indice: 'Que reçoit le sol sous l’arbre, et contre quoi l’arbre le protège-t-il ?',
      corrige: ['Hypothèse : les feuilles qui tombent de l’arbre apportent de la matière organique, transformée en humus, et l’arbre protège le sol du vent et de la pluie.', 'Test : prélever la même masse de terre aux deux endroits et comparer la matière organique (débris qui flottent après agitation dans l’eau, ou perte de masse quand on chauffe fort la terre séchée).'],
    },
  ],
  questions: [
    { question: 'Pourquoi l’horizon de surface est-il plus sombre que les autres ?', reponse: 'Parce qu’il est riche en humus, une matière sombre issue de la décomposition des débris des êtres vivants.' },
    { question: 'D’où viennent les grains minéraux du sol ?', reponse: 'De l’altération de la roche mère par la chaleur, l’eau et les êtres vivants.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Lire le profil d’un sol',
    objectif: 'Repérer les horizons d’un sol réel et relier leur aspect à leur origine.',
    consignes: [
      'Avec le professeur, observe une coupe de sol (talus, tranchée ou puits) sans t’en approcher dangereusement.',
      'Repère les horizons par leur couleur, la taille des grains et la présence de racines ; mesure leur épaisseur.',
      'Remets dans l’ordre les étapes de la formation d’un sol, puis compare la perméabilité de trois sols (partie 6).',
      'Fais la fiche de TP sur la perméabilité.',
    ],
    questions: [
      { question: 'Dans quel horizon trouves-tu le plus de racines ?', reponse: 'Dans l’horizon humifère, en surface : il est riche en humus, aéré et humide.' },
      { question: 'Quel horizon ressemble le plus à la roche ?', reponse: 'Le plus profond : la roche mère altérée, juste au-dessus de la roche mère.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : comparer la perméabilité de trois sols',
    duree: '50 min',
    objectifs: ['Comparer la vitesse à laquelle l’eau traverse trois sols.', 'Comparer la quantité d’eau que chaque sol retient.'],
    prerequis: ['Les types de sols (leçon 9).'],
    problematique: 'Tous les sols laissent-ils passer et retiennent-ils l’eau de la même façon ?',
    hypotheses: ['Le sol sableux laisse passer l’eau plus vite que le sol argileux.', 'Le sol sableux retient moins d’eau que la terre de jardin.'],
    materiel: {
      virtuel: ['Trois entonnoirs garnis de sol sableux, de terre de jardin et de sol argileux (sol-labo, mode perméabilité).'],
      reel: [
        'Trois entonnoirs et un peu de coton',
        'Trois éprouvettes graduées ou bouteilles coupées et graduées',
        '100 g de chaque sol bien sec (sableux, terre de jardin, argileux)',
        '300 mL d’eau et une montre',
      ],
    },
    securite: ['Manipuler la verrerie avec soin et prévenir le professeur en cas de casse.', 'Se laver les mains après avoir manipulé la terre.'],
    protocole: [
      'Placer un peu de coton au fond de chaque entonnoir, puis poser chaque entonnoir sur une éprouvette.',
      'Mettre 100 g d’un sol différent dans chaque entonnoir.',
      'Verser en même temps 100 mL d’eau sur chaque sol et démarrer la montre.',
      'Lire le volume d’eau recueilli après 1 minute, 5 minutes et 30 minutes.',
      'Calculer le volume retenu par chaque sol : 100 mL moins le volume recueilli.',
    ],
    tableau: {
      titre: 'Volume d’eau recueilli (mL)',
      colonnes: [{ nom: 'Sol' }, { nom: 'Après 1 min' }, { nom: 'Après 5 min' }, { nom: 'Après 30 min' }, { nom: 'Retenu à 30 min' }],
      lignes: [
        ['Sol sableux', '', '', '', ''],
        ['Terre de jardin', '', '', '', ''],
        ['Sol argileux', '', '', '', ''],
      ],
      attendu: [
        'Sol sableux : l’eau passe très vite ; environ 80 mL dès 5 minutes ; il retient environ 20 mL.',
        'Terre de jardin : l’eau passe plus lentement ; environ 55 mL à 30 minutes ; elle retient environ 45 mL.',
        'Sol argileux : l’eau passe très lentement ; environ 21 mL seulement à 30 minutes.',
        'Ces valeurs viennent du matériel virtuel et sont indicatives : tes mesures seront différentes, mais le classement doit être le même.',
      ],
    },
    observations: ['Décris l’eau recueillie sous chaque sol (claire ou trouble).', 'Note quel sol reste mouillé le plus longtemps.'],
    questions: [
      { question: 'Quel sol est le plus perméable ? Le moins perméable ?', reponse: 'Le sol sableux est le plus perméable ; le sol argileux est le moins perméable.', indices: ['Compare les volumes recueillis après 5 minutes.'] },
      { question: 'Pourquoi utilise-t-on la même masse de sol et le même volume d’eau ?', reponse: 'Pour qu’un seul facteur change, le type de sol : sinon, la comparaison ne serait pas juste.' },
      { question: 'Pourquoi la terre de jardin convient-elle bien aux cultures ?', reponse: 'Elle laisse passer l’eau sans la perdre toute : elle en garde une bonne partie pour les plantes et reste aérée.' },
    ],
    conclusion: 'Les sols ne laissent pas passer l’eau à la même vitesse : le sol sableux est très perméable et retient peu d’eau, le sol argileux est très peu perméable, la terre de jardin est entre les deux et garde une bonne partie de l’eau. La perméabilité dépend de la composition du sol.',
    criteres: ['Les trois sols sont testés dans les mêmes conditions.', 'Le tableau est rempli et les volumes retenus sont calculés.', 'La conclusion classe les sols et confirme ou rejette les hypothèses.'],
    sources: sourcesFiche('La genèse et l’évolution des sols', 'perméabilité de trois sols (volumeRecueilli), valeurs indicatives'),
  },
  quiz: [
    { question: 'L’ensemble des horizons d’un sol forme :', options: ['la roche mère', 'le profil du sol', 'la litière', 'l’humus'], correct: 1, explication: 'Le profil est la succession des horizons, de la surface à la roche mère.' },
    { question: 'L’humus se forme à partir :', options: ['de la roche mère', 'des débris des êtres vivants', 'de l’eau de pluie', 'du sable'], correct: 1, explication: 'Les débris sont décomposés par les animaux du sol, les champignons et les bactéries.' },
    { question: 'Quelle pratique protège le sol ?', options: ['brûler les herbes', 'laisser le sol nu', 'apporter du compost', 'couper les arbres du champ'], correct: 2, explication: 'Le compost enrichit le sol en matière organique.' },
  ],
  references: references('La genèse et l’évolution des sols', 'terre'),
};

export default L10;
