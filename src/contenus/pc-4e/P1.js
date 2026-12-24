// Physique-chimie 4e, P1 : Introduction aux sciences physiques.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const P1 = {
  ref: 'pc-4e:P1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer un phénomène physique d’un phénomène chimique.',
    'Nommer les changements d’état de la matière.',
    'Donner des exemples de l’importance de la physique et de la chimie dans la vie courante.',
  ],
  prerequis: ['Les trois états de l’eau : glace, eau liquide, vapeur (cycle de l’eau vu à l’école élémentaire et en SVT).'],
  cours: [
    {
      titre: '1. Ce qu’étudient la physique et la chimie',
      texte: `La **physique** étudie les phénomènes de la nature : le mouvement, la lumière, l’électricité, la chaleur, les sons. La **chimie** étudie la matière et ses transformations : de quoi sont faits les objets et comment de nouvelles substances se forment.

Les deux sciences avancent de la même façon, par la **démarche expérimentale** : on observe, on pose une question, on propose une **hypothèse**, on la teste par une **expérience** en ne changeant qu’un facteur à la fois, puis on conclut. Une hypothèse que l’expérience contredit est abandonnée ou corrigée.`,
    },
    {
      titre: '2. Phénomène physique ou phénomène chimique ?',
      texte: `Lors d’un **phénomène physique**, la matière change de forme, d’état, de position ou de température, mais **aucune nouvelle substance n’apparaît** : la glace qui fond reste de l’eau, le sucre dissous dans le thé reste du sucre, le fil de cuivre qu’on plie reste du cuivre.

Lors d’un **phénomène chimique** (une transformation chimique), des substances disparaissent et **de nouvelles substances se forment**. Le charbon de bois qui brûle dans le fourneau donne un gaz (le dioxyde de carbone) et des cendres ; le fer qui rouille se couvre d’une substance rouge qui n’est plus du fer ; le lait qui tourne, le pain qui cuit, le bois qui brûle sont des phénomènes chimiques.

Indices d’un phénomène chimique : changement de couleur ou d’odeur, dégagement de gaz, production de chaleur ou de lumière. Le seul critère sûr reste l’apparition d’une nouvelle substance.`,
    },
    {
      titre: '3. Les états de la matière et leurs changements',
      texte: `La matière se présente sous trois états :
- **solide** : forme propre et volume propre (un caillou, la glace) ;
- **liquide** : pas de forme propre, il prend la forme du récipient, mais il a un volume propre ; sa surface libre au repos est plane et horizontale ;
- **gazeux** : ni forme ni volume propres, le gaz occupe tout l’espace offert ; il se comprime.

Les **changements d’état** sont des phénomènes physiques :
- solide → liquide : **fusion** ; liquide → solide : **solidification** ;
- liquide → gaz : **vaporisation** (lente à la surface : **évaporation** ; rapide dans tout le liquide : **ébullition**) ;
- gaz → liquide : **liquéfaction** (on parle souvent de condensation de la vapeur d’eau) ;
- solide → gaz : **sublimation** ; gaz → solide : **condensation** à l’état solide (le givre).

Au cours d’un changement d’état, la **masse se conserve** : 100 g de glace donnent 100 g d’eau liquide. Le volume, lui, change : l’eau qui gèle augmente de volume, c’est pourquoi une bouteille pleine d’eau peut éclater au congélateur.`,
    },
    {
      titre: '4. Des sciences utiles tous les jours',
      texte: `La physique et la chimie sont partout : l’électricité qui éclaire la maison et charge le téléphone, les panneaux solaires qui transforment la lumière en électricité, les médicaments et les engrais fabriqués par la chimie, le traitement de l’eau de boisson, la conservation des aliments au froid, les appareils de radiographie à l’hôpital. Elles aident aussi à protéger l’environnement : mesurer la pollution, recycler les métaux et les plastiques, économiser l’énergie.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Phénomène physique', texte: 'Changement de forme, d’état, de position ou de température, sans apparition d’une nouvelle substance.' },
    { type: 'definition', titre: 'Phénomène chimique', texte: 'Transformation au cours de laquelle des substances disparaissent et de nouvelles substances apparaissent.' },
    { type: 'vocabulaire', titre: 'Changements d’état', texte: 'Fusion (solide → liquide), solidification (liquide → solide), vaporisation (liquide → gaz), liquéfaction (gaz → liquide), sublimation (solide → gaz), condensation (gaz → solide).' },
    { type: 'propriete', titre: 'Conservation de la masse', texte: 'Au cours d’un changement d’état, la masse se conserve ; le volume peut changer.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Physique ou chimique ?',
      consigne: 'Classe chaque phénomène, puis vérifie et lis les explications.',
      props: {
        categories: [
          { id: 'physique', nom: 'Phénomène physique' },
          { id: 'chimique', nom: 'Phénomène chimique' },
        ],
        elements: [
          { id: 'glace', nom: 'Un glaçon fond dans le bissap', categorie: 'physique', explication: 'L’eau passe de l’état solide à l’état liquide : c’est toujours de l’eau.' },
          { id: 'charbon', nom: 'Le charbon brûle dans le fourneau', categorie: 'chimique', explication: 'Il se forme un gaz (dioxyde de carbone) et des cendres : de nouvelles substances.' },
          { id: 'sucre', nom: 'Le sucre se dissout dans le thé', categorie: 'physique', explication: 'Le sucre est toujours là : le thé a un goût sucré, et l’évaporation le ferait réapparaître.' },
          { id: 'rouille', nom: 'Un portail en fer rouille', categorie: 'chimique', explication: 'La rouille est une nouvelle substance, rouge et friable.' },
          { id: 'linge', nom: 'Le linge sèche au soleil', categorie: 'physique', explication: 'L’eau s’évapore : elle passe à l’état gazeux.' },
          { id: 'lait', nom: 'Le lait caille', categorie: 'chimique', explication: 'Le lait se transforme en substances nouvelles, au goût acide.' },
          { id: 'fil', nom: 'On plie un fil de cuivre', categorie: 'physique', explication: 'Seule la forme change : c’est toujours du cuivre.' },
          { id: 'gaz', nom: 'Le gaz brûle dans le réchaud', categorie: 'chimique', explication: 'Le gaz et l’oxygène de l’air disparaissent ; il se forme du dioxyde de carbone et de l’eau.' },
        ],
      },
    },
    {
      widget: 'tri-categories',
      titre: 'Nommer le changement d’état',
      consigne: 'Associe chaque situation au changement d’état qui s’y produit.',
      props: {
        categories: [
          { id: 'fusion', nom: 'Fusion' },
          { id: 'solidification', nom: 'Solidification' },
          { id: 'vaporisation', nom: 'Vaporisation' },
          { id: 'liquefaction', nom: 'Liquéfaction' },
          { id: 'sublimation', nom: 'Sublimation' },
        ],
        elements: [
          { id: 'beurre', nom: 'Le beurre chauffe dans la poêle et devient liquide', categorie: 'fusion', explication: 'Solide → liquide.' },
          { id: 'glacons', nom: 'L’eau du bac à glaçons durcit au congélateur', categorie: 'solidification', explication: 'Liquide → solide.' },
          { id: 'marmite', nom: 'L’eau de la marmite bout', categorie: 'vaporisation', explication: 'Liquide → gaz, rapidement dans tout le liquide : c’est l’ébullition.' },
          { id: 'buee', nom: 'De la buée apparaît sur une bouteille sortie du réfrigérateur', categorie: 'liquefaction', explication: 'La vapeur d’eau de l’air devient liquide au contact de la paroi froide.' },
          { id: 'naphtaline', nom: 'Une boule de naphtaline rapetisse dans l’armoire sans laisser de liquide', categorie: 'sublimation', explication: 'Solide → gaz directement.' },
          { id: 'flaque', nom: 'Une flaque disparaît après la pluie', categorie: 'vaporisation', explication: 'Liquide → gaz lentement, à la surface : c’est l’évaporation.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître un phénomène chimique',
      enonce: 'On fait brûler un morceau de bois. Il dégage de la chaleur, de la lumière et de la fumée, et il reste des cendres. Est-ce un phénomène physique ou chimique ?',
      etapes: ['Le bois disparaît peu à peu.', 'Il apparaît de nouvelles substances : des gaz et des cendres, qui ne sont plus du bois.'],
      conclusion: 'C’est un **phénomène chimique** : une combustion.',
    },
    {
      titre: 'Suivre l’eau d’une marmite',
      enonce: 'L’eau d’une marmite bout. Des gouttes se forment sous le couvercle puis retombent. Nomme les changements d’état.',
      etapes: ['Dans la marmite, l’eau liquide devient vapeur : c’est la **vaporisation** (ici l’ébullition).', 'Au contact du couvercle plus froid, la vapeur redevient liquide : c’est la **liquéfaction**.'],
      conclusion: 'Deux changements d’état, donc deux **phénomènes physiques** : c’est toujours de l’eau.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le beurre qui fond dans une poêle chaude est un phénomène :',
      reponse: { type: 'choix', options: ['physique', 'chimique'], correct: 0 },
      corrige: ['Le beurre passe de l’état solide à l’état liquide ; aucune nouvelle substance n’apparaît : phénomène **physique** (une fusion).'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le passage de l’état gazeux à l’état liquide ?',
      reponse: { type: 'texte', attendu: ['liquéfaction', 'la liquéfaction', 'liquefaction'] },
      corrige: ['C’est la **liquéfaction** (on dit souvent condensation de la vapeur d’eau).'],
    },
    {
      niveau: 2,
      enonce: 'On laisse fondre complètement 250 g de glace dans un récipient fermé. Quelle est la masse d’eau liquide obtenue (en g) ?',
      reponse: { type: 'nombre', valeur: 250 },
      corrige: ['Au cours d’un changement d’état, la masse se conserve.', 'On obtient donc **250 g** d’eau liquide.'],
    },
    {
      niveau: 2,
      enonce: 'Classe les phénomènes suivants en physiques ou chimiques et justifie : une allumette qui brûle ; du sel qui se dissout dans l’eau ; une pomme coupée qui brunit ; une barre de fer qu’on chauffe au rouge sans la laisser rouiller.',
      reponse: { type: 'libre' },
      corrige: ['Allumette qui brûle : **chimique** (il se forme des gaz et des cendres).', 'Sel qui se dissout : **physique** (le sel est toujours là ; on le récupère en évaporant l’eau).', 'Pomme qui brunit : **chimique** (une nouvelle substance brune se forme au contact de l’air).', 'Fer chauffé au rouge : **physique** (il refroidit et redevient comme avant).'],
    },
    {
      niveau: 3,
      enonce: 'Le linge sèche plus vite un jour de vent et de soleil qu’un jour calme et nuageux. Quel changement d’état se produit ? Propose une expérience pour montrer l’effet du vent.',
      reponse: { type: 'libre' },
      indice: 'Compare deux linges identiques, mouillés de la même façon : un seul facteur doit changer.',
      corrige: ['L’eau du linge passe à l’état gazeux : c’est une **évaporation** (une vaporisation lente).', 'Expérience : deux torchons identiques, pesés après avoir été mouillés de la même façon, étendus au même endroit, l’un devant un ventilateur et l’autre à l’abri ; on les pèse toutes les 10 minutes. Celui qui est au vent perd sa masse d’eau plus vite.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la dissolution du sucre dans l’eau est-elle un phénomène physique ?', reponse: 'Parce que le sucre n’a pas disparu : il est dispersé dans l’eau, et on peut le récupérer en faisant évaporer l’eau. Aucune nouvelle substance ne s’est formée.' },
    { question: 'Une bouteille d’eau pleine et fermée éclate au congélateur. Pourquoi ?', reponse: 'En se solidifiant, l’eau augmente de volume ; la bouteille fermée ne peut pas le contenir. La masse, elle, ne change pas.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Suivre la température de l’eau qui change d’état',
    objectif: 'Mesurer la température pendant la fusion de la glace et pendant l’ébullition de l’eau.',
    consignes: [
      'Classe d’abord les phénomènes avec les deux tris de la partie 6.',
      'Réalise ensuite le TP de la fiche avec ton professeur : relève la température toutes les minutes.',
      'Trace la courbe de la température en fonction du temps et repère les paliers.',
    ],
    questions: [
      { question: 'Que vaut la température pendant que la glace fond ?', reponse: 'Elle reste à 0 °C tant qu’il reste de la glace : c’est un palier.' },
      { question: 'Que vaut la température pendant l’ébullition ?', reponse: 'Elle reste voisine de 100 °C (sous la pression atmosphérique normale) tant que l’eau bout.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : la température pendant la fusion et l’ébullition de l’eau',
    duree: '55 min',
    objectifs: ['Mesurer la température de l’eau pendant ses changements d’état.', 'Mettre en évidence les paliers de température de l’eau pure.'],
    prerequis: ['Les changements d’état (cours, partie 3).', 'Lire un thermomètre.'],
    problematique: 'Comment évolue la température de l’eau pendant qu’elle fond, puis pendant qu’elle bout ?',
    hypotheses: ['La température augmente sans arrêt tant qu’on chauffe.', 'La température reste constante pendant le changement d’état.'],
    materiel: {
      virtuel: ['Tris des phénomènes et des changements d’état (partie 6).'],
      reel: ['Un bécher résistant à la chaleur de 250 mL', 'De la glace pilée', 'Un réchaud électrique ou un bec Bunsen avec son trépied et sa toile métallique', 'Un thermomètre de −10 à 110 °C', 'Une montre ou un chronomètre', 'Des gants isolants et des lunettes de protection'],
    },
    securite: ['Porter des lunettes de protection ; ne jamais toucher le bécher chaud sans gants.', 'Le thermomètre ne doit pas toucher le fond du bécher ; ne pas l’utiliser pour remuer.', 'Le professeur manipule la flamme ou le réchaud.'],
    protocole: [
      'Remplir le bécher de glace pilée, placer le thermomètre au milieu de la glace et noter la température.',
      'Chauffer doucement en remuant avec un agitateur ; noter la température chaque minute et l’état du contenu.',
      'Quand toute la glace a fondu, continuer à chauffer jusqu’à l’ébullition, puis encore 4 minutes.',
      'Tracer la courbe de la température en fonction du temps.',
    ],
    tableau: {
      titre: 'Relevés de température',
      colonnes: [{ nom: 'Temps (min)' }, { nom: 'Température (°C)' }, { nom: 'État du contenu' }],
      lignes: [
        ['0', '', ''],
        ['2', '', ''],
        ['4', '', ''],
        ['6', '', ''],
        ['8', '', ''],
        ['10', '', ''],
        ['12', '', ''],
      ],
      attendu: [
        'Tant qu’il reste de la glace, la température reste voisine de 0 °C (palier de fusion).',
        'Quand toute la glace a fondu, la température monte régulièrement.',
        'Pendant l’ébullition, la température reste voisine de 100 °C (palier) ; elle peut être un peu plus basse en altitude.',
      ],
    },
    observations: ['Trace la courbe température–temps et colorie les deux paliers.', 'Note l’état du contenu pendant chaque palier.'],
    questions: [
      { question: 'Que remarques-tu sur la température pendant la fusion de la glace ?', reponse: 'Elle reste constante, voisine de 0 °C, tant qu’il reste de la glace.', indices: ['Regarde les relevés pendant que glace et eau liquide sont mélangées.'] },
      { question: 'Que remarques-tu pendant l’ébullition ?', reponse: 'La température reste constante, voisine de 100 °C, alors qu’on continue de chauffer.' },
      { question: 'L’hypothèse « la température augmente sans arrêt » est-elle validée ?', reponse: 'Non : pendant les changements d’état, la température reste constante (paliers).' },
    ],
    conclusion: 'Pendant la fusion de la glace et pendant l’ébullition de l’eau, la température reste constante (0 °C puis environ 100 °C sous la pression atmosphérique normale) : ce sont des paliers. Ces températures caractérisent l’eau pure.',
    criteres: ['Les relevés sont faits chaque minute et notés avec l’unité.', 'La courbe est tracée avec des axes gradués et légendés.', 'Les deux paliers sont repérés et interprétés.'],
    sources: sourcesFiche('Introduction aux sciences physiques', null),
  },
  quiz: [
    { question: 'Lequel de ces phénomènes est chimique ?', options: ['La glace qui fond', 'Le bois qui brûle', 'Le sel qui se dissout', 'L’eau qui bout'], correct: 1, explication: 'La combustion du bois forme de nouvelles substances (gaz, cendres).' },
    { question: 'Le passage de l’état solide à l’état gazeux s’appelle :', options: ['la fusion', 'la vaporisation', 'la sublimation', 'la liquéfaction'], correct: 2, explication: 'Exemple : la naphtaline qui disparaît sans fondre.' },
    { question: 'Pendant un changement d’état :', options: ['la masse change', 'la masse se conserve', 'une nouvelle substance apparaît', 'la matière disparaît'], correct: 1, explication: 'Seuls l’état et souvent le volume changent.' },
  ],
  references: references('Introduction aux sciences physiques', 'physique'),
};

export default P1;
