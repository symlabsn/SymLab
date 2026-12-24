// Physique-chimie 4e, C1 : Mélanges et corps purs.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Sel récolté par évaporation au lac Rose et dans le Saloum : vérifié pour le lot 4
// (docs/curriculum/validation-log.md).
import { REDACTION, references, sourcesFiche } from './commun.js';

const C1 = {
  ref: 'pc-4e:C1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer un mélange homogène d’un mélange hétérogène.',
    'Choisir une méthode pour séparer les constituants d’un mélange.',
    'Caractériser l’eau par un test et par ses constantes physiques.',
    'Distinguer mélange et corps pur, corps pur simple et corps pur composé.',
  ],
  prerequis: ['Les changements d’état (chapitre P1).', 'La masse volumique (chapitre P3).'],
  cours: [
    {
      titre: '1. Mélanges homogènes et hétérogènes',
      texte: `Un **mélange** contient plusieurs substances.
- Dans un **mélange homogène**, on ne distingue à l’œil nu **qu’une seule phase** : eau salée, eau sucrée, jus de bissap filtré, air.
- Dans un **mélange hétérogène**, on distingue **plusieurs constituants** : eau boueuse, eau et sable, eau et huile.

Deux liquides qui se mélangent en un mélange homogène sont **miscibles** (eau et alcool) ; s’ils forment deux couches, ils sont **non miscibles** (eau et huile, l’huile au-dessus car moins dense).`,
    },
    {
      titre: '2. Séparer les constituants d’un mélange',
      texte: `- **Décantation** : on laisse reposer ; les particules solides lourdes tombent au fond et l’on verse doucement le liquide. Elle sépare aussi deux liquides non miscibles, grâce à l’**ampoule à décanter** : on fait couler le liquide du bas par le robinet.
- **Filtration** : le papier filtre retient les particules solides ; le liquide qui passe, le **filtrat**, est limpide. Elle ne retient pas les substances **dissoutes** : le filtrat d’une eau salée est toujours salé.
- **Évaporation** : en chauffant ou au soleil, l’eau s’évapore et laisse le solide dissous. C’est l’évaporation de l’eau, au soleil, qui fournit le sel des marais salants du Saloum et du lac Rose.
- **Distillation** : on chauffe le mélange ; la vapeur se refroidit dans un **réfrigérant** et redevient liquide : c’est le **distillat**. On obtient de l’eau pure à partir d’eau salée ou boueuse.
- Autres méthodes : le **tamisage** (sable et graviers), le **tri à l’aimant** (limaille de fer et sable).`,
    },
    {
      titre: '3. Reconnaître et caractériser l’eau',
      texte: `**Test de l’eau** : le **sulfate de cuivre anhydre**, une poudre blanche, devient **bleu** au contact de l’eau. Ce test montre la présence d’eau, mais ne dit pas si elle est pure.

**Un corps pur** ne contient qu’une seule substance. Il a des **constantes physiques** fixes. Pour l’eau pure, sous la pression atmosphérique normale : elle **fond à 0 °C**, **bout à 100 °C** et sa masse volumique est **1 g/cm³** (à 4 °C). Pendant l’ébullition de l’eau pure, la température reste constante. Une eau salée, elle, commence à bouillir au-dessus de 100 °C et sa température monte encore pendant l’ébullition : c’est un mélange.`,
    },
    {
      titre: '4. Corps purs simples et composés',
      texte: `L’**électrolyse de l’eau** (de l’eau additionnée d’un peu de soude, traversée par un courant) produit deux gaz : du **dihydrogène** à la borne reliée au − du générateur et du **dioxygène** à la borne reliée au +. On recueille toujours **deux fois plus de dihydrogène que de dioxygène** (en volume).

Tests des gaz : le dihydrogène produit une petite détonation à l’approche d’une flamme ; le dioxygène **rallume une bûchette incandescente**.

L’eau a été décomposée en deux corps purs : c’est un **corps pur composé**. Le dihydrogène et le dioxygène ne peuvent pas être décomposés ainsi : ce sont des **corps purs simples**. Inversement, le dihydrogène brûle dans le dioxygène en donnant de l’eau.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Mélange homogène ou hétérogène', texte: 'Homogène : une seule phase visible à l’œil nu. Hétérogène : plusieurs constituants visibles.' },
    { type: 'methode', titre: 'Techniques de séparation', texte: 'Décantation et ampoule à décanter, filtration (solides non dissous), évaporation (récupérer un solide dissous), distillation (récupérer un liquide pur).' },
    { type: 'propriete', titre: 'Constantes de l’eau pure', texte: 'Fusion à 0 °C, ébullition à 100 °C (pression normale), masse volumique 1 g/cm³ ; test : le sulfate de cuivre anhydre bleuit.' },
    { type: 'definition', titre: 'Corps pur simple ou composé', texte: 'Simple : ne peut pas être décomposé (dihydrogène, dioxygène, fer). Composé : peut être décomposé en corps purs simples (eau).' },
  ],
  visualisations: [
    {
      widget: 'separation-labo',
      titre: 'Essayer les techniques de séparation',
      consigne: 'Pour chaque mélange, essaie les techniques et note celle qui sépare vraiment ; fais ensuite le test de l’eau.',
      props: {},
    },
    {
      widget: 'tri-categories',
      titre: 'Mélange ou corps pur ?',
      consigne: 'Classe chaque échantillon.',
      props: {
        categories: [
          { id: 'homogene', nom: 'Mélange homogène' },
          { id: 'heterogene', nom: 'Mélange hétérogène' },
          { id: 'pur', nom: 'Corps pur' },
        ],
        elements: [
          { id: 'salee', nom: 'Eau salée', categorie: 'homogene', explication: 'Le sel dissous est invisible : une seule phase, mais deux substances.' },
          { id: 'air', nom: 'L’air', categorie: 'homogene', explication: 'Un mélange de gaz (diazote, dioxygène…) qu’on ne distingue pas.' },
          { id: 'boueuse', nom: 'Eau boueuse', categorie: 'heterogene', explication: 'On voit les particules de terre.' },
          { id: 'huile', nom: 'Eau et huile', categorie: 'heterogene', explication: 'Deux couches bien visibles.' },
          { id: 'distillee', nom: 'Eau distillée', categorie: 'pur', explication: 'Une seule substance : l’eau.' },
          { id: 'fer', nom: 'Un clou en fer pur', categorie: 'pur', explication: 'Une seule substance : le fer, corps pur simple.' },
          { id: 'bissap', nom: 'Jus de bissap filtré', categorie: 'homogene', explication: 'Une seule phase, mais de l’eau, du sucre et des substances de la fleur.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Purifier une eau boueuse',
      enonce: 'On dispose d’une eau boueuse et légèrement salée. Comment obtenir de l’eau pure ?',
      etapes: ['Décantation : on laisse reposer et l’on verse l’eau au-dessus du dépôt.', 'Filtration : le papier filtre retient les fines particules ; le filtrat est limpide mais encore salé.', 'Distillation du filtrat : on recueille de l’eau pure ; le sel reste dans le ballon.'],
      conclusion: 'Décantation, filtration puis **distillation** donnent de l’**eau pure**.',
    },
    {
      titre: 'Les volumes de l’électrolyse',
      enonce: 'Lors d’une électrolyse de l’eau, on a recueilli 12 mL de dioxygène. Quel volume de dihydrogène a-t-on recueilli en même temps ?',
      etapes: ['On recueille toujours deux fois plus de dihydrogène que de dioxygène.', 'Calcul : 2 × 12 = 24.'],
      conclusion: 'On a recueilli **24 mL** de dihydrogène.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle technique permet de récupérer le sel d’une eau salée ?',
      reponse: { type: 'choix', options: ['la filtration', 'la décantation', 'l’évaporation', 'l’ampoule à décanter'], correct: 2 },
      corrige: ['Le sel est dissous : ni la filtration ni la décantation ne le retiennent.', 'L’**évaporation** de l’eau laisse le sel.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle poudre blanche devient bleue au contact de l’eau ?',
      reponse: { type: 'texte', attendu: ['sulfate de cuivre anhydre', 'le sulfate de cuivre anhydre', 'sulfate de cuivre'] },
      corrige: ['Le **sulfate de cuivre anhydre**.'],
    },
    {
      niveau: 2,
      enonce: 'Lors d’une électrolyse de l’eau, on recueille 15 mL de dioxygène. Quel volume de dihydrogène (en mL) recueille-t-on en même temps ?',
      reponse: { type: 'nombre', valeur: 30 },
      corrige: ['Le volume de dihydrogène est le double de celui du dioxygène.', 'Calcul : 2 × 15 = 30.', 'On recueille **30 mL** de dihydrogène.'],
    },
    {
      niveau: 2,
      enonce: 'Sous la pression atmosphérique normale, un liquide incolore commence à bouillir à 102 °C, et sa température continue de monter pendant l’ébullition. Que peut-on en conclure ?',
      reponse: { type: 'choix', options: ['c’est de l’eau pure', 'c’est un mélange', 'c’est de l’huile pure', 'c’est un corps pur simple'], correct: 1 },
      corrige: ['L’eau pure bout à 100 °C et sa température reste constante pendant l’ébullition.', 'Ce liquide n’a pas de température d’ébullition fixe : c’est un **mélange** (par exemple de l’eau contenant des substances dissoutes).'],
    },
    {
      niveau: 2,
      enonce: 'Classe en mélange, corps pur simple ou corps pur composé : le dioxygène, l’eau distillée, l’air, le fer, l’eau de mer.',
      reponse: { type: 'libre' },
      corrige: ['Mélanges : l’**air** (plusieurs gaz) et l’**eau de mer** (eau et sels dissous).', 'Corps purs simples : le **dioxygène** et le **fer**.', 'Corps pur composé : l’**eau distillée** (l’électrolyse la décompose en dihydrogène et dioxygène).'],
    },
    {
      niveau: 3,
      enonce: 'Sur une île sans source d’eau douce, on dispose d’eau de mer. Propose un dispositif simple pour obtenir de l’eau douce et du sel, en expliquant le rôle de chaque partie.',
      reponse: { type: 'libre' },
      indice: 'Pense à ce que deviennent l’eau et le sel quand on chauffe l’eau de mer, et à la façon de récupérer la vapeur.',
      corrige: ['Chauffer l’eau de mer (au feu ou au soleil, dans un récipient noir) : l’eau se vaporise, le sel reste.', 'Refroidir la vapeur sur une surface froide inclinée (couvercle, plaque de verre, tuyau refroidi) : elle redevient liquide et coule dans un récipient propre. C’est une distillation : on obtient de l’eau douce.', 'Quand toute l’eau est partie, il reste le sel au fond du récipient.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la filtration ne rend-elle pas potable une eau salée ?', reponse: 'Parce que le sel est dissous : ses particules, très petites, traversent le papier filtre avec l’eau.' },
    { question: 'Comment savoir si un liquide incolore est de l’eau pure ?', reponse: 'Le sulfate de cuivre anhydre montre qu’il contient de l’eau ; il faut ensuite mesurer une constante, par exemple vérifier qu’il bout à 100 °C à température constante sous la pression normale.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Choisir la bonne technique de séparation',
    objectif: 'Associer chaque mélange à la technique qui sépare ses constituants.',
    consignes: [
      'Dans la paillasse virtuelle (partie 6), essaie chaque technique sur chaque mélange et remplis le tableau des essais.',
      'Fais le test au sulfate de cuivre anhydre sur le distillat et sur l’huile.',
      'Classe ensuite les échantillons du tri : mélange homogène, mélange hétérogène ou corps pur.',
    ],
    questions: [
      { question: 'Quelle technique sépare l’eau et l’huile ?', reponse: 'L’ampoule à décanter : on fait couler l’eau, plus dense, par le robinet, puis on récupère l’huile.' },
      { question: 'Quelle technique donne de l’eau pure à partir d’eau salée ?', reponse: 'La distillation : le distillat est de l’eau pure, le sel reste dans le ballon.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : séparer les constituants d’une eau boueuse et salée',
    duree: '55 min',
    objectifs: ['Réaliser une décantation, une filtration et une évaporation.', 'Montrer qu’un filtrat limpide peut encore contenir une substance dissoute.'],
    prerequis: ['Les techniques de séparation (cours, partie 2).'],
    problematique: 'Comment récupérer séparément la terre, le sel et l’eau d’une eau boueuse et salée ?',
    hypotheses: ['La filtration suffit à retirer le sel.', 'Le sel dissous traverse le filtre et reste dans le filtrat.'],
    materiel: {
      virtuel: ['Paillasse de séparation (separation-labo) : quatre mélanges, cinq techniques, test au sulfate de cuivre anhydre.'],
      reel: ['Deux béchers et un verre à pied', 'Un entonnoir et du papier filtre', 'Une coupelle (capsule) et une source de chaleur, ou le soleil', 'De l’eau, de la terre, une cuillère de sel', 'Du sulfate de cuivre anhydre (manipulé par le professeur)'],
    },
    securite: ['Le sulfate de cuivre est nocif : ne pas le toucher, ne pas le goûter ; le professeur le manipule.', 'Ne jamais goûter les produits du laboratoire, même le sel.', 'Laisser refroidir la coupelle avant de la toucher.'],
    protocole: [
      'Préparer le mélange : deux cuillères de terre et une cuillère de sel dans un bécher d’eau ; agiter.',
      'Laisser reposer 15 minutes, puis verser doucement le liquide dans un autre bécher (décantation).',
      'Filtrer ce liquide ; observer le filtrat.',
      'Faire évaporer une partie du filtrat dans la coupelle ; observer ce qui reste.',
    ],
    tableau: {
      titre: 'Étapes et observations',
      colonnes: [{ nom: 'Étape' }, { nom: 'Ce que l’on observe' }, { nom: 'Ce que l’on récupère' }],
      lignes: [
        ['Décantation', '', ''],
        ['Filtration', '', ''],
        ['Évaporation du filtrat', '', ''],
      ],
      attendu: [
        'Décantation : la terre se dépose au fond, l’eau reste trouble.',
        'Filtration : la terre fine reste sur le filtre ; le filtrat est limpide.',
        'Évaporation : il reste des cristaux blancs de sel dans la coupelle.',
      ],
    },
    observations: ['Dessine le montage de filtration et légende-le.', 'Décris l’aspect du filtrat et le résidu de l’évaporation.'],
    questions: [
      { question: 'Le filtrat limpide est-il de l’eau pure ? Justifie.', reponse: 'Non : son évaporation laisse du sel ; le sel dissous a traversé le filtre.', indices: ['Que reste-t-il dans la coupelle ?'] },
      { question: 'Quelle hypothèse est validée ?', reponse: 'La deuxième : le sel dissous traverse le filtre. La filtration ne retire que les particules non dissoutes.' },
      { question: 'Comment récupérer l’eau elle-même, et pas seulement le sel ?', reponse: 'Par distillation : la vapeur est refroidie et recueillie sous forme d’eau pure.' },
    ],
    conclusion: 'La décantation et la filtration séparent les particules non dissoutes ; elles ne retirent pas le sel dissous. L’évaporation permet de récupérer le sel, et la distillation permet de récupérer l’eau pure.',
    criteres: ['Les trois techniques sont réalisées dans l’ordre.', 'Les observations sont précises et le montage est légendé.', 'La conclusion distingue substances dissoutes et non dissoutes.'],
    sources: sourcesFiche('Mélanges et corps purs', 'paillasse de séparation (règles qualitatives des techniques)'),
  },
  quiz: [
    { question: 'L’eau salée est :', options: ['un corps pur', 'un mélange homogène', 'un mélange hétérogène', 'un corps pur simple'], correct: 1, explication: 'Deux substances, mais une seule phase visible.' },
    { question: 'Le distillat d’une eau salée est :', options: ['salé', 'de l’eau pure', 'du sel pur', 'trouble'], correct: 1, explication: 'Seule l’eau se vaporise puis se liquéfie dans le réfrigérant.' },
    { question: 'L’électrolyse de l’eau donne :', options: ['autant de dihydrogène que de dioxygène', 'deux fois plus de dihydrogène que de dioxygène', 'deux fois plus de dioxygène que de dihydrogène', 'seulement de la vapeur d’eau'], correct: 1, explication: 'Le volume de dihydrogène est le double de celui du dioxygène.' },
  ],
  references: references('Mélanges et corps purs', 'chimie'),
};

export default C1;
