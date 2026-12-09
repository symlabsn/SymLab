// SVT 6e, L11 : Le choléra.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Informations de santé générales : elles ne remplacent pas l'avis d'un agent de santé.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L11 = {
  ref: 'svt-6e:L11',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Recenser et résumer les manifestations du choléra.',
    'Identifier l’agent pathogène (le vibrion cholérique) et expliquer sa transmission par l’eau, les aliments et les mains sales.',
    'Proposer des moyens de prévention et les présenter à d’autres (jeu de rôle).',
  ],
  prerequis: ['Êtres unicellulaires (L7).', 'Gestes d’hygiène contre l’ascaridiase (L10).'],
  cours: [
    {
      titre: '1. Les manifestations du choléra',
      texte: `Le choléra commence brutalement : **diarrhée très abondante**, liquide comme de l’eau de riz, et **vomissements**. Le malade perd beaucoup d’eau et de sels : c’est la **déshydratation** (soif intense, yeux creusés, crampes, grande faiblesse). Sans soins, elle peut tuer en quelques heures.

C’est une **urgence** : il faut aller tout de suite au centre de santé. En attendant, on fait boire au malade une solution de **réhydratation orale** (SRO). Le choléra se soigne bien quand on agit vite.`,
    },
    {
      titre: '2. L’agent pathogène : le vibrion cholérique',
      texte: `Le choléra est dû à une **bactérie**, un être vivant d’une seule cellule, beaucoup plus petit qu’une cellule d’oignon : le **vibrion cholérique**. Vu au microscope à très fort grossissement, il a la forme d’une virgule et porte un long filament qui le fait nager (flagelle).

Il se multiplie dans l’intestin du malade et sort en très grand nombre avec ses selles et ses vomissements.`,
    },
    {
      titre: '3. La transmission',
      texte: `Le choléra se transmet par la **bouche** :
- en buvant de l’**eau** souillée par des selles de malade (puits mal protégé, eau de mare) ;
- en mangeant des **aliments** souillés : crudités lavées à l’eau sale, aliments laissés à l’air libre et touchés par les mouches ;
- avec des **mains sales** portées à la bouche.

Il se propage très vite là où l’eau potable et les latrines manquent, surtout en saison des pluies et lors des grands rassemblements.`,
    },
    {
      titre: '4. La prévention',
      texte: `- boire une **eau potable** : eau du robinet, ou eau traitée (bouillie, ou désinfectée à l’eau de Javel en respectant la dose indiquée par les agents de santé) ;
- se **laver les mains au savon** après les toilettes et avant de manger ou de préparer à manger ;
- **bien cuire** les aliments et les manger chauds ; laver fruits et légumes à l’eau potable ; protéger les aliments des mouches ;
- utiliser des **latrines** ;
- en cas d’épidémie, suivre les consignes des services de santé (désinfection, vaccination quand elle est proposée).

Attention : une eau **claire** n’est pas forcément **potable** : les vibrions sont invisibles à l’œil nu.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Vibrion cholérique', texte: 'Bactérie en forme de virgule, agent pathogène du choléra ; elle se multiplie dans l’intestin.' },
    { type: 'propriete', titre: 'Transmission', texte: 'Par la bouche : eau ou aliments souillés par des selles de malade, mains sales.' },
    { type: 'regle', titre: 'Urgence', texte: 'Diarrhée très abondante : réhydrater (SRO) et aller tout de suite au centre de santé.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Ce geste protège-t-il du choléra ?',
      consigne: 'Range chaque geste, puis vérifie et lis les explications.',
      props: {
        categories: [
          { id: 'oui', nom: 'Protège du choléra' },
          { id: 'non', nom: 'Ne protège pas, ou fait courir un risque' },
        ],
        elements: [
          { id: 'mains', nom: 'Se laver les mains au savon avant de manger', categorie: 'oui', explication: 'Les vibrions présents sur les mains sont éliminés.' },
          { id: 'bouillir', nom: 'Faire bouillir l’eau de boisson', categorie: 'oui', explication: 'L’ébullition tue les vibrions.' },
          { id: 'claire', nom: 'Boire l’eau d’une mare parce qu’elle est claire', categorie: 'non', explication: 'Une eau claire peut contenir des vibrions invisibles.' },
          { id: 'mouches', nom: 'Couvrir les plats contre les mouches', categorie: 'oui', explication: 'Les mouches peuvent transporter des microbes depuis les selles.' },
          { id: 'crudites', nom: 'Laver la salade avec l’eau du puits non traitée', categorie: 'non', explication: 'L’eau non traitée peut contaminer la salade crue.' },
          { id: 'latrines', nom: 'Utiliser des latrines', categorie: 'oui', explication: 'Les selles ne contaminent plus l’eau et le sol.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Une eau claire est-elle potable ?',
      enonce: 'Awa filtre l’eau trouble d’un puits à travers un tissu propre : l’eau devient claire. Peut-elle la boire sans danger ?',
      etapes: ['Le tissu retient la terre et les particules visibles.', 'Les bactéries, invisibles et minuscules, passent à travers.'],
      conclusion: 'Non : il faut encore la **faire bouillir** ou la désinfecter pour la rendre potable.',
    },
    {
      titre: 'Réagir à une diarrhée abondante',
      enonce: 'Un voisin a une diarrhée très abondante depuis le matin et se sent très faible. Que faire ?',
      etapes: ['La perte d’eau est dangereuse : on lui fait boire une solution de réhydratation orale.', 'On l’accompagne tout de suite au centre de santé ; on se lave les mains après l’avoir aidé.'],
      conclusion: 'C’est une **urgence** : réhydratation et centre de santé sans attendre.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'L’agent pathogène du choléra est :',
      reponse: { type: 'choix', options: ['un moustique', 'une bactérie, le vibrion cholérique', 'un ver rond', 'le plasmodium'], correct: 1 },
      corrige: ['Le choléra est dû à une **bactérie**, le vibrion cholérique.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le principal danger d’une diarrhée de choléra ?',
      reponse: { type: 'texte', attendu: ['déshydratation', 'la déshydratation', 'deshydratation', 'perte d’eau', "perte d'eau"] },
      corrige: ['La **déshydratation** : le corps perd très vite beaucoup d’eau et de sels.'],
    },
    {
      niveau: 2,
      enonce: 'Explique pourquoi le choléra se propage vite dans un quartier sans latrines, en saison des pluies.',
      reponse: { type: 'libre' },
      corrige: ['Les selles de malades restent dehors ; la pluie les entraîne vers les puits et les mares.', 'Les habitants boivent ou utilisent cette eau souillée et avalent les vibrions.'],
    },
    {
      niveau: 2,
      enonce: 'Parmi ces aliments, lequel est le plus sûr pendant une épidémie de choléra ?',
      reponse: { type: 'choix', options: ['Une salade crue lavée à l’eau de mare', 'Un plat bien cuit mangé chaud', 'Un jus préparé avec de l’eau non traitée', 'Un plat resté découvert toute la journée'], correct: 1 },
      corrige: ['La cuisson tue les vibrions ; mangé chaud, le plat n’a pas été recontaminé.'],
    },
    {
      niveau: 3,
      enonce: 'Prépare le plan d’un sketch de 5 minutes pour convaincre ta famille d’adopter trois gestes contre le choléra. Pour chaque geste, donne la raison scientifique.',
      reponse: { type: 'libre' },
      corrige: [
        'Exemple : scène 1, on boit l’eau claire du puits (erreur) ; scène 2, quelqu’un tombe malade ; scène 3, la famille adopte les bons gestes.',
        'Gestes et raisons : faire bouillir l’eau (l’ébullition tue les vibrions) ; se laver les mains au savon (enlève les microbes des mains) ; utiliser des latrines (les selles ne souillent plus l’eau).',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi une solution de réhydratation orale aide-t-elle le malade ?', reponse: 'Elle remplace l’eau et les sels perdus par la diarrhée et les vomissements, en attendant les soins.' },
    { question: 'Pourquoi le choléra et l’ascaridiase ont-ils des moyens de prévention communs ?', reponse: 'Les deux passent par la bouche, à partir de selles qui souillent l’eau, le sol, les aliments ou les mains.' },
  ],
  activite: {
    type: 'analyse',
    titre: 'Rendre l’eau plus propre, et potable',
    objectif: 'Distinguer une eau claire d’une eau potable avec la simulation de purification de l’eau.',
    consignes: [
      'Ouvre la simulation « Purification de l’eau » (partie 11) et observe chaque étape.',
      'Note ce que la décantation et la filtration enlèvent, et ce qu’elles laissent.',
      'Indique quelle étape rend l’eau potable.',
    ],
    questions: [
      { question: 'Que retire la décantation ?', reponse: 'Les particules lourdes, qui tombent au fond du récipient : l’eau devient moins trouble.' },
      { question: 'Après filtration, l’eau est claire. Est-elle potable ?', reponse: 'Pas forcément : les microbes peuvent passer à travers le filtre ; il faut une désinfection (ébullition ou eau de Javel bien dosée).' },
    ],
  },
  simulation: { id: 'water-purification', titre: 'Purification de l’eau' },
  sansSimulation: '',
  fiche: {
    type: 'investigation',
    titre: 'Fiche d’investigation : une eau claire est-elle une eau potable ?',
    duree: '55 min',
    objectifs: ['Tester des procédés qui rendent l’eau plus claire.', 'Comprendre pourquoi une eau claire peut rester dangereuse.'],
    prerequis: ['Les bactéries sont invisibles à l’œil nu (cours, partie 4).'],
    problematique: 'Une eau devenue claire après décantation et filtration peut-elle être bue sans danger ?',
    hypotheses: ['Une eau claire est potable.', 'Une eau claire peut encore contenir des microbes invisibles.'],
    materiel: {
      virtuel: ['Simulation « Purification de l’eau » du catalogue SymLab (partie 11, non relue).'],
      reel: ['Eau trouble (eau et terre)', 'Bouteille en plastique coupée, coton, sable fin, gravier', 'Deux verres transparents'],
    },
    securite: [
      'Ne jamais boire l’eau traitée en classe, même si elle paraît claire.',
      'Couper les bouteilles avec le professeur ; se laver les mains à la fin.',
    ],
    protocole: [
      'Laisser reposer l’eau trouble 20 minutes : c’est la décantation ; observer.',
      'Fabriquer un filtre dans la bouteille coupée : coton, puis sable fin, puis gravier.',
      'Verser l’eau décantée dans le filtre et recueillir l’eau filtrée.',
      'Comparer l’aspect des trois eaux (trouble, décantée, filtrée).',
      'Chercher dans la simulation et dans le cours quelle étape élimine les microbes.',
    ],
    tableau: {
      titre: 'Aspect de l’eau',
      colonnes: [{ nom: 'Eau' }, { nom: 'Aspect' }, { nom: 'Particules visibles' }, { nom: 'Microbes éliminés ?' }],
      lignes: [
        ['Eau trouble', '', '', ''],
        ['Après décantation', '', '', ''],
        ['Après filtration', '', '', ''],
      ],
      attendu: ['Eau trouble : brune, beaucoup de particules, microbes présents.', 'Après décantation : moins trouble, particules au fond, microbes présents.', 'Après filtration : claire, presque plus de particules, microbes pas forcément éliminés.'],
    },
    observations: ['Où se trouvent les particules après la décantation ?', 'Quelle couche du filtre retient les plus petites particules ?'],
    questions: [
      { question: 'Ta première hypothèse est-elle validée ? Explique.', reponse: 'Non : la filtration rend l’eau claire, mais les bactéries, trop petites, peuvent passer à travers le filtre. Une eau claire n’est pas forcément potable.', indices: ['Compare la taille d’une bactérie à celle d’un grain de sable.'] },
      { question: 'Quelle étape faut-il ajouter pour rendre l’eau potable ?', reponse: 'Une désinfection : la faire bouillir, ou ajouter de l’eau de Javel à la dose indiquée par les agents de santé.' },
    ],
    conclusion: 'La décantation et la filtration rendent l’eau plus claire, mais ne suffisent pas à la rendre potable : les microbes comme le vibrion cholérique peuvent rester. Il faut encore la désinfecter (ébullition ou eau de Javel bien dosée).',
    criteres: ['Le filtre est monté dans le bon ordre.', 'Les observations sont décrites précisément.', 'La conclusion distingue eau claire et eau potable.'],
    sources: [
      ...sourcesFiche('Le choléra', null),
      'Simulation « Purification de l’eau » du catalogue SymLab : version précédente, non relue scientifiquement.',
    ],
  },
  quiz: [
    { question: 'Le choléra se transmet surtout par :', options: ['les piqûres de moustiques', 'l’eau et les aliments souillés', 'l’air que l’on respire', 'la poignée de main seulement'], correct: 1, explication: 'Le vibrion entre par la bouche avec de l’eau ou des aliments souillés.' },
    { question: 'Une eau claire :', options: ['est toujours potable', 'peut contenir des microbes invisibles', 'ne contient jamais de bactéries', 'guérit le choléra'], correct: 1, explication: 'Les bactéries sont invisibles à l’œil nu.' },
    { question: 'Face à une diarrhée très abondante, on :', options: ['attend le lendemain', 'réhydrate et va tout de suite au centre de santé', 'arrête de boire', 'mange salé'], correct: 1, explication: 'La déshydratation peut tuer en quelques heures.' },
  ],
  references: references('Le choléra'),
};

export default L11;
