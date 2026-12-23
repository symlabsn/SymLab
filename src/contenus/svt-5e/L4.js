// SVT 5e, L4 : Les besoins de l'organisme et les conséquences d'une mauvaise alimentation.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L4 = {
  ref: 'svt-5e:L4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les constituants des aliments et leur rôle.',
    'Calculer la valeur énergétique d’un repas et identifier les besoins énergétiques de l’organisme.',
    'Définir la ration alimentaire, les caractéristiques d’une bonne alimentation et les signes de quelques maladies nutritionnelles.',
  ],
  prerequis: ['Les régimes alimentaires (leçon 3).', 'Le test de l’amidon à l’eau iodée (SVT 6e, leçon 4).'],
  cours: [
    {
      titre: '1. Les constituants des aliments',
      texte: `Les aliments contiennent des substances appelées **nutriments** :
- l’**eau** et les **sels minéraux** (calcium, fer, sel…) ;
- les **glucides** : sucres (glucose, lactose du lait) et **amidon** (mil, riz, pain, manioc) ;
- les **lipides** ou graisses (huile, beurre, arachide) ;
- les **protides** ou protéines (poisson, viande, œufs, lait, niébé) ;
- les **vitamines**, en très petites quantités (fruits, légumes, lait).

On les met en évidence par des tests : l’eau iodée pour l’amidon, la liqueur de Fehling chauffée pour le glucose, une tache translucide sur le papier pour les lipides, le réactif du biuret pour les protides, le nitrate d’argent pour certains sels minéraux (chlorures).`,
    },
    {
      titre: '2. Le rôle des aliments',
      texte: `- **Aliments énergétiques** : riches en glucides et en lipides, ils fournissent l’énergie pour bouger, garder la température du corps et faire fonctionner les organes.
- **Aliments bâtisseurs** : riches en protides (et en calcium pour les os), ils construisent et réparent le corps ; ils sont indispensables à la croissance.
- **Aliments protecteurs** : riches en vitamines et en sels minéraux (fruits, légumes), ils assurent le bon fonctionnement du corps et aident à se défendre contre les maladies.

L’**eau** est indispensable : le corps en perd chaque jour par l’urine, la sueur et la respiration.`,
    },
    {
      titre: '3. Les besoins énergétiques et la ration alimentaire',
      texte: `Le corps dépense de l’énergie **même au repos** (cœur, respiration, température du corps), et davantage quand il travaille, fait du sport ou grandit. Les besoins varient avec l’**âge**, le **sexe**, l’**activité** et l’état de santé (grossesse, maladie).

On calcule l’énergie apportée par un aliment à partir de sa composition, avec les valeurs utilisées au collège : **17 kJ** par gramme de glucides, **38 kJ** par gramme de lipides, **17 kJ** par gramme de protides (kJ : kilojoule).

La **ration alimentaire** est la quantité d’aliments qu’une personne doit consommer en une journée pour couvrir tous ses besoins : énergie, matériaux de construction, eau, vitamines et sels minéraux.`,
    },
    {
      titre: '4. Bien manger et les maladies nutritionnelles',
      texte: `Une bonne alimentation est :
- **variée** : chaque jour des aliments énergétiques, bâtisseurs et protecteurs ;
- **suffisante**, adaptée aux besoins ;
- **régulière** : un petit déjeuner, puis des repas à heures fixes ;
- **modérée** en sucre, en sel et en graisses.

Une alimentation déséquilibrée rend malade :
- **manque de protides** chez le jeune enfant : **kwashiorkor** (gonflement du corps, ventre gonflé, peau et cheveux abîmés) ;
- **manque global de nourriture** : **marasme** (maigreur extrême) ;
- **manque de fer** : **anémie** (fatigue, pâleur) ; **manque d’iode** : **goitre** (gonflement du cou) ;
- **manque de vitamine A** : mauvaise vision la nuit ; **manque de vitamine C** : scorbut (gencives qui saignent) ;
- **excès** de sucre, de graisses ou de sel : caries, **obésité**, diabète, hypertension.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Nutriments', texte: 'Eau, sels minéraux, glucides, lipides, protides et vitamines contenus dans les aliments.' },
    { type: 'formule', titre: 'Valeur énergétique', texte: 'Énergie (kJ) = 17 × masse de glucides + 38 × masse de lipides + 17 × masse de protides (masses en grammes).' },
    { type: 'definition', titre: 'Ration alimentaire', texte: 'Quantité d’aliments à consommer en une journée pour couvrir tous les besoins de l’organisme.' },
  ],
  visualisations: [
    {
      widget: 'aliments-labo',
      titre: 'Tests des aliments',
      consigne: 'Teste d’abord l’eau distillée (témoin), puis chaque échantillon avec chaque réactif ; le tableau se remplit.',
      props: { mode: 'tests' },
    },
    {
      widget: 'aliments-labo',
      titre: 'Valeur énergétique d’un repas',
      consigne: 'Change les masses de glucides, de lipides et de protides et observe le calcul.',
      props: { mode: 'energie' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer la valeur énergétique d’une portion',
      enonce: 'Une portion de plat contient 60 g de glucides, 10 g de lipides et 12 g de protides (valeurs d’exemple). Calcule son énergie.',
      etapes: [
        'Glucides : 17 × 60 = 1 020 kJ.',
        'Lipides : 38 × 10 = 380 kJ.',
        'Protides : 17 × 12 = 204 kJ.',
        'Total : 1 020 + 380 + 204 = 1 604 kJ.',
      ],
      conclusion: 'La portion apporte **1 604 kJ**. À masse égale, les lipides apportent plus de deux fois plus d’énergie que les glucides.',
    },
    {
      titre: 'Lire un tableau de tests',
      enonce: 'Avec du lait, l’eau iodée reste brun-jaune, la liqueur de Fehling donne un précipité rouge brique, le papier garde une tache translucide et le biuret devient violet. Que contient le lait ?',
      etapes: ['Eau iodée négative : pas d’amidon.', 'Fehling positive : un sucre (le lactose).', 'Tache translucide : des lipides.', 'Biuret violet : des protides.'],
      conclusion: 'Le lait contient des glucides, des lipides et des protides (et de l’eau et des sels minéraux) : c’est un aliment très complet.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel réactif met en évidence l’amidon ?',
      reponse: { type: 'choix', options: ['La liqueur de Fehling', 'L’eau iodée', 'Le biuret', 'Le nitrate d’argent'], correct: 1 },
      corrige: ['L’**eau iodée** devient bleu-noir en présence d’amidon.'],
    },
    {
      niveau: 1,
      enonce: 'Combien de kilojoules apporte 1 gramme de lipides (valeur utilisée au collège) ?',
      reponse: { type: 'nombre', valeur: 38 },
      corrige: ['Un gramme de lipides apporte **38 kJ**.'],
    },
    {
      niveau: 2,
      enonce: 'Un bol de bouillie contient 50 g de glucides, 5 g de lipides et 8 g de protides (valeurs d’exemple). Calcule sa valeur énergétique en kJ.',
      reponse: { type: 'nombre', valeur: 1176 },
      corrige: ['Glucides : 17 × 50 = 850 kJ ; lipides : 38 × 5 = 190 kJ ; protides : 17 × 8 = 136 kJ.', 'Total : 850 + 190 + 136 = 1 176 kJ.'],
    },
    {
      niveau: 2,
      enonce: 'Un enfant de deux ans, sevré trop tôt et nourri presque uniquement de bouillie de céréales, a le corps gonflé et les cheveux qui se décolorent. De quelle maladie s’agit-il probablement, et quel nutriment lui manque ?',
      reponse: { type: 'libre' },
      corrige: ['Probablement le **kwashiorkor** : il manque de **protides** (aliments bâtisseurs : lait, poisson, œufs, niébé).'],
    },
    {
      niveau: 3,
      enonce: 'Pour l’exercice, on admet qu’un élève a besoin de 10 000 kJ par jour. Son petit déjeuner apporte 2 000 kJ, son déjeuner 4 500 kJ et son goûter 1 000 kJ. Quelle énergie doit apporter son dîner ? Ce dîner doit-il seulement apporter de l’énergie ?',
      reponse: { type: 'libre' },
      indice: 'Additionne d’abord ce qu’il a déjà mangé.',
      corrige: [
        'Déjà apporté : 2 000 + 4 500 + 1 000 = 7 500 kJ ; il reste 10 000 − 7 500 = 2 500 kJ pour le dîner.',
        'Non : le dîner doit aussi apporter des aliments bâtisseurs et protecteurs (protides, vitamines, sels minéraux) et de l’eau, pour que la ration soit équilibrée.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi les besoins énergétiques d’un adolescent sont-ils élevés ?', reponse: 'Il grandit (il construit son corps) et il est souvent actif : il dépense plus d’énergie et a besoin de plus de matériaux.' },
    { question: 'Pourquoi le sel de cuisine est-il souvent enrichi en iode ?', reponse: 'Pour éviter le manque d’iode, qui provoque le goitre et des troubles de la croissance.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Que contiennent nos aliments ?',
    objectif: 'Mettre en évidence les constituants de quelques aliments et calculer la valeur énergétique d’un repas.',
    consignes: [
      'Avec les tests de la partie 6, teste l’eau distillée (témoin), puis chaque échantillon avec les cinq réactifs.',
      'Remplis le tableau de la fiche avec des + et des −.',
      'Avec le calculateur, calcule la valeur énergétique d’un repas, puis remplace les masses par celles de vraies étiquettes.',
      'Propose un repas équilibré avec des aliments de ta région.',
    ],
    questions: [
      { question: 'À quoi sert le tube d’eau distillée ?', reponse: 'C’est le témoin : il montre la couleur d’un réactif quand il n’y a rien à détecter, ce qui permet de reconnaître un résultat positif.' },
      { question: 'Quel échantillon donne le plus de résultats positifs ?', reponse: 'Le lait : sucres, lipides, protides et chlorures.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'TP : mettre en évidence les constituants des aliments',
    duree: '2 × 55 min',
    objectifs: ['Réaliser les tests de mise en évidence de l’amidon, du glucose, des lipides, des protides et des chlorures.', 'Interpréter un tableau de résultats avec un témoin.'],
    prerequis: ['Les constituants des aliments (cours, partie 1).', 'Le rôle d’un témoin dans une expérience.'],
    problematique: 'Quels nutriments contiennent le lait, l’huile, le glucose, l’amidon et le sel de cuisine ?',
    hypotheses: ['Le lait contient plusieurs nutriments différents.', 'L’huile ne contient que des lipides.'],
    materiel: {
      virtuel: ['Tests des aliments (partie 6) : six échantillons, cinq réactifs, tableau de résultats.', 'Calculateur de valeur énergétique (partie 6).'],
      reel: ['Tubes à essai et portoir, pipettes, pince en bois', 'Eau iodée, liqueur de Fehling, réactif du biuret, nitrate d’argent (préparés par le professeur)', 'Lait, huile, glucose, amidon, sel, eau distillée', 'Papier blanc, bec électrique ou bain-marie, lunettes et gants'],
    },
    securite: [
      'Lunettes et gants obligatoires : la liqueur de Fehling et le biuret sont corrosifs, le nitrate d’argent tache la peau.',
      'Chauffer le tube de Fehling au bain-marie ou avec le professeur, l’ouverture tournée vers personne.',
      'Ne jamais goûter les échantillons ni les réactifs ; se laver les mains à la fin.',
    ],
    protocole: [
      'Numéroter six tubes par réactif et y verser un peu de chaque échantillon (eau distillée en premier, c’est le témoin).',
      'Eau iodée : ajouter quelques gouttes et noter la couleur.',
      'Liqueur de Fehling : ajouter quelques gouttes, chauffer au bain-marie, noter l’apparition d’un précipité rouge brique.',
      'Biuret : ajouter le réactif et noter une coloration violette.',
      'Nitrate d’argent : ajouter quelques gouttes et noter un précipité blanc.',
      'Papier : frotter ou déposer chaque échantillon sur du papier, laisser sécher et regarder par transparence.',
    ],
    tableau: {
      titre: 'Résultats des tests (+ positif, − négatif)',
      colonnes: [{ nom: 'Échantillon' }, { nom: 'Eau iodée' }, { nom: 'Fehling' }, { nom: 'Papier' }, { nom: 'Biuret' }, { nom: 'Nitrate d’argent' }],
      lignes: [
        ['Eau distillée (témoin)', '', '', '', '', ''],
        ['Lait', '', '', '', '', ''],
        ['Huile', '', '', '', '', ''],
        ['Glucose', '', '', '', '', ''],
        ['Amidon', '', '', '', '', ''],
        ['Sel', '', '', '', '', ''],
      ],
      attendu: [
        'Eau distillée : tout négatif.',
        'Lait : eau iodée −, Fehling +, papier +, biuret +, nitrate d’argent +.',
        'Huile : seulement papier + ; glucose : seulement Fehling + ; amidon : seulement eau iodée + ; sel : seulement nitrate d’argent +.',
      ],
    },
    observations: ['Décris la couleur de chaque réactif dans le tube témoin.', 'Note toute observation inattendue et propose une explication.'],
    questions: [
      { question: 'Pourquoi faut-il toujours comparer avec le tube d’eau distillée ?', reponse: 'Le témoin montre l’aspect du réactif seul : un changement par rapport à lui signale un résultat positif.', indices: ['Que verrais-tu sans témoin ?'] },
      { question: 'Le lait est-il un aliment complet ? Justifie avec le tableau.', reponse: 'Il contient des glucides (lactose), des lipides, des protides, des sels minéraux et de l’eau : il est très complet (il lui manque par exemple du fer en quantité suffisante).' },
      { question: 'Classe les échantillons testés en aliments plutôt énergétiques, bâtisseurs ou protecteurs.', reponse: 'Énergétiques : huile, glucose, amidon. Bâtisseur : lait (protides), qui est aussi énergétique. Le sel apporte des sels minéraux.' },
    ],
    conclusion: 'Chaque réactif met en évidence un nutriment : eau iodée pour l’amidon, Fehling pour le glucose, papier pour les lipides, biuret pour les protides, nitrate d’argent pour les chlorures. Le lait contient presque tous les nutriments.',
    criteres: ['Les règles de sécurité sont respectées.', 'Le tableau est rempli avec le témoin.', 'Chaque conclusion s’appuie sur une comparaison avec le témoin.'],
    sources: sourcesFiche('Les besoins de l’organisme et les conséquences d’une mauvaise alimentation', 'tests des aliments et valeur énergétique (testPositif, valeurEnergetique)'),
  },
  quiz: [
    { question: 'Les aliments bâtisseurs sont riches en :', options: ['glucides', 'lipides', 'protides', 'eau'], correct: 2, explication: 'Les protides construisent et réparent le corps.' },
    { question: 'À masse égale, quel nutriment apporte le plus d’énergie ?', options: ['Les glucides', 'Les lipides', 'Les protides', 'Les vitamines'], correct: 1, explication: '38 kJ par gramme, contre 17 kJ pour les glucides et les protides.' },
    { question: 'Le goitre est dû à un manque de :', options: ['fer', 'iode', 'vitamine C', 'sucre'], correct: 1, explication: 'Le manque d’iode fait gonfler la glande thyroïde, dans le cou.' },
  ],
  references: references('Les besoins de l’organisme et conséquences d’une mauvaise alimentation', 'vie'),
};

export default L4;
