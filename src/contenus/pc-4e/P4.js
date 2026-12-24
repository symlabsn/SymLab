// Physique-chimie 4e, P4 : Poids, relation entre poids et masse.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Valeurs de g : Terre 9,8 N/kg (9,78 à Dakar), Lune 1,6 N/kg, Mars 3,7 N/kg (src/lib/pc/poids.js).
import { REDACTION, references, sourcesFiche } from './commun.js';

const P4 = {
  ref: 'pc-4e:P4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Donner les caractéristiques du poids d’un corps : point d’application, direction, sens et valeur.',
    'Mesurer un poids avec un dynamomètre et le représenter par une flèche à l’échelle.',
    'Utiliser la relation P = m × g.',
    'Distinguer le poids et la masse.',
  ],
  prerequis: ['La masse et sa mesure (chapitre P3).', 'Tracer un segment de longueur donnée (mathématiques).'],
  cours: [
    {
      titre: '1. Le poids, une action de la Terre',
      texte: `Une mangue qui se détache tombe vers le sol ; une pierre lâchée tombe aussi. La Terre **attire** tous les objets vers elle, même sans les toucher : cette action à distance s’appelle le **poids**.

Le poids d’un corps a quatre **caractéristiques** :
- son **point d’application** : le centre de gravité G du corps ;
- sa **direction** : la **verticale** du lieu, celle que donne un fil à plomb ;
- son **sens** : **vers le bas** (vers le centre de la Terre) ;
- sa **valeur** (son intensité) P, en **newtons** (N).

On le représente par une **flèche** (un vecteur) partant de G, verticale, dirigée vers le bas, dont la longueur est proportionnelle à P selon une échelle choisie (par exemple 1 cm pour 10 N).`,
    },
    {
      titre: '2. Mesurer un poids : le dynamomètre',
      texte: `Le **dynamomètre** contient un **ressort** : plus l’objet suspendu au crochet est lourd, plus le ressort s’allonge, et un index se déplace devant une graduation en newtons. Chaque dynamomètre a un **calibre** (la plus grande valeur qu’il peut mesurer) : au-delà, le ressort se déforme et la mesure est fausse.

Le peson du marché fonctionne de la même façon. Pour voir comment l’allongement d’un ressort dépend de ce qu’on y accroche, mène l’enquête [« L’allongement d’un ressort »](/labo/ressort) du labo d’investigation.`,
    },
    {
      titre: '3. La relation entre poids et masse',
      texte: `En suspendant des masses marquées au dynamomètre, on constate que le poids est **proportionnel** à la masse : le quotient P ÷ m garde la même valeur en un lieu donné. Ce quotient est l’**intensité de la pesanteur** g :

**P = m × g**, avec P en newtons (N), m en kilogrammes (kg) et g en newtons par kilogramme (N/kg).

À la surface de la Terre, g vaut environ **9,8 N/kg** (9,78 N/kg à Dakar ; on prend souvent 10 N/kg pour un calcul rapide). Sur la Lune, g ≈ 1,6 N/kg ; sur Mars, g ≈ 3,7 N/kg.`,
    },
    {
      titre: '4. Ne pas confondre poids et masse',
      texte: `| | Masse m | Poids P |
|---|---|---|
| Ce que c’est | la quantité de matière | l’action d’attraction de la Terre (ou d’un astre) |
| Unité | kilogramme (kg) | newton (N) |
| Instrument | balance | dynamomètre |
| Selon le lieu | ne change pas | change avec g |

Un astronaute de masse 70 kg a la même masse sur la Lune, mais son poids y est environ six fois plus faible. Dans la vie courante, on dit « je pèse 50 kilos » : en physique, on dit « ma masse est de 50 kg ».`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Le poids', texte: 'Action attractive exercée à distance par la Terre sur un corps : appliquée en G, verticale, vers le bas, de valeur P en newtons (N).' },
    { type: 'formule', titre: 'Relation entre poids et masse', texte: 'P = m × g ; P en N, m en kg, g en N/kg (Terre : g ≈ 9,8 N/kg ; Lune : 1,6 N/kg).' },
    { type: 'propriete', titre: 'Poids et masse', texte: 'La masse ne dépend pas du lieu ; le poids varie avec g.' },
  ],
  visualisations: [
    {
      widget: 'dynamometre',
      titre: 'Peser avec un dynamomètre, sur la Terre, la Lune et Mars',
      consigne: 'Note au moins trois mesures au même endroit, compare P ÷ m, puis recommence ailleurs.',
      props: { astres: ['terre', 'lune', 'mars'] },
    },
  ],
  exemples: [
    {
      titre: 'Calculer un poids',
      enonce: 'Quel est le poids d’un sac de riz de 25 kg à Dakar ? On prend g = 9,8 N/kg.',
      etapes: ['P = m × g avec m en kg.', 'Calcul : 25 × 9,8 = 245.'],
      conclusion: 'Le sac a un poids de **245 N**.',
    },
    {
      titre: 'Masse et poids sur la Lune',
      enonce: 'Un astronaute équipé a une masse de 80 kg. Quels sont sa masse et son poids sur la Lune (g = 1,6 N/kg) ?',
      etapes: ['La masse ne dépend pas du lieu : elle reste 80 kg.', 'Poids sur la Lune : 80 × 1,6 = 128 N.', 'Sur la Terre, il pèserait 80 × 9,8 = 784 N : environ six fois plus.'],
      conclusion: 'Sur la Lune : masse **80 kg**, poids **128 N**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle est l’unité du poids dans le Système international ?',
      reponse: { type: 'texte', attendu: ['newton', 'le newton', 'N', 'newtons'] },
      corrige: ['Le poids est une force : il s’exprime en **newtons** (N).'],
    },
    {
      niveau: 1,
      enonce: 'La direction du poids d’un objet est :',
      reponse: { type: 'choix', options: ['horizontale', 'verticale', 'oblique', 'variable selon l’objet'], correct: 1 },
      corrige: ['Le poids est **vertical** (direction du fil à plomb) et dirigé vers le bas.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule le poids (en N) d’un paquet de 500 g sur la Terre (g = 9,8 N/kg).',
      reponse: { type: 'nombre', valeur: 4.9 },
      corrige: ['Il faut la masse en kilogrammes : 500 g = 0,5 kg.', 'P = m × g, soit 0,5 × 9,8 = 4,9.', 'Le poids du paquet est **4,9 N**.'],
    },
    {
      niveau: 2,
      enonce: 'Un dynamomètre indique 196 N pour un objet suspendu, sur la Terre (g = 9,8 N/kg). Quelle est la masse de l’objet (en kg) ?',
      reponse: { type: 'nombre', valeur: 20 },
      corrige: ['m = P ÷ g, soit 196 ÷ 9,8 = 20.', 'La masse de l’objet est **20 kg**.'],
    },
    {
      niveau: 3,
      enonce: 'Un seau d’eau de masse 4 kg est suspendu à une corde. Calcule son poids (g = 9,8 N/kg), puis décris la flèche qui le représente à l’échelle 1 cm pour 10 N.',
      reponse: { type: 'libre' },
      indice: 'Calcule d’abord P, puis divise par 10 pour avoir la longueur en centimètres.',
      corrige: ['P = m × g, soit 4 × 9,8 = 39,2 N.', 'Longueur de la flèche : 39,2 ÷ 10 = 3,92 cm, soit environ 3,9 cm.', 'La flèche part du centre de gravité du seau, elle est verticale et dirigée vers le bas.'],
    },
  ],
  questions: [
    { question: 'Pourquoi le poids d’un objet est-il plus faible sur la Lune que sur la Terre ?', reponse: 'Parce que la Lune attire moins les objets : l’intensité de la pesanteur y est environ 1,6 N/kg au lieu de 9,8 N/kg. La masse, elle, ne change pas.' },
    { question: 'Peut-on mesurer une masse avec un dynamomètre ?', reponse: 'Pas directement : il mesure le poids. On en déduit la masse par m = P ÷ g, si l’on connaît g au lieu de la mesure.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Établir la relation entre le poids et la masse',
    objectif: 'Mesurer le poids de plusieurs masses marquées et calculer le quotient P ÷ m.',
    consignes: [
      'Avec le dynamomètre virtuel (partie 6), note le poids de trois masses différentes sur la Terre.',
      'Calcule P ÷ m pour chaque mesure.',
      'Recommence sur la Lune, puis sur Mars, et compare.',
    ],
    questions: [
      { question: 'Le quotient P ÷ m change-t-il avec la masse ?', reponse: 'Non, il reste voisin de la même valeur en un lieu donné (9,8 N/kg sur la Terre) : le poids est proportionnel à la masse.' },
      { question: 'Que change le passage de la Terre à la Lune ?', reponse: 'Le quotient P ÷ m (l’intensité g) devient 1,6 N/kg : les poids sont plus faibles, les masses ne changent pas.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : la relation entre le poids et la masse',
    duree: '50 min',
    objectifs: ['Mesurer des poids avec un dynamomètre.', 'Montrer que le poids est proportionnel à la masse et déterminer g.'],
    prerequis: ['Les caractéristiques du poids (cours, partie 1).', 'Convertir des grammes en kilogrammes.'],
    problematique: 'Quelle relation existe-t-il entre le poids d’un objet et sa masse ?',
    hypotheses: ['Si la masse double, le poids double.', 'Le quotient P ÷ m est le même pour toutes les masses.'],
    materiel: {
      virtuel: ['Dynamomètre de calibre 10 N et masses marquées (dynamometre), sur la Terre, la Lune et Mars.'],
      reel: ['Un dynamomètre de calibre 5 N ou 10 N', 'Une boîte de masses marquées (50 g à 500 g) avec crochets', 'Une potence'],
    },
    securite: ['Ne jamais dépasser le calibre du dynamomètre : le ressort serait abîmé.', 'Accrocher les masses doucement, sans les laisser tomber sur les pieds.'],
    protocole: [
      'Vérifier que l’index du dynamomètre est sur zéro quand rien n’est accroché.',
      'Accrocher une masse marquée, attendre que l’index soit immobile et lire le poids.',
      'Recommencer avec au moins quatre masses différentes.',
      'Convertir les masses en kilogrammes et calculer P ÷ m pour chaque mesure.',
    ],
    tableau: {
      titre: 'Poids et masses',
      colonnes: [{ nom: 'Masse m (g)' }, { nom: 'Masse m (kg)' }, { nom: 'Poids P (N)' }, { nom: 'P ÷ m (N/kg)' }],
      lignes: [
        ['100', '', '', ''],
        ['200', '', '', ''],
        ['300', '', '', ''],
        ['500', '', '', ''],
      ],
      attendu: [
        '100 g : 0,1 kg, environ 1,0 N.',
        '200 g : 0,2 kg, environ 2,0 N.',
        '300 g : 0,3 kg, environ 2,9 N.',
        '500 g : 0,5 kg, environ 4,9 N ; P ÷ m reste voisin de 9,8 N/kg.',
      ],
    },
    observations: ['Note la lecture de l’index pour chaque masse, avec la précision du dynamomètre.', 'Trace le graphique du poids en fonction de la masse.'],
    questions: [
      { question: 'Comment sont placés les points du graphique P en fonction de m ?', reponse: 'Ils sont alignés sur une droite passant par l’origine : P est proportionnel à m.', indices: ['Une situation de proportionnalité donne une droite qui passe par l’origine.'] },
      { question: 'Quelle valeur trouves-tu pour P ÷ m ? Que représente-t-elle ?', reponse: 'Environ 9,8 N/kg : c’est l’intensité de la pesanteur g au lieu de l’expérience.' },
      { question: 'Pourquoi certains quotients valent-ils 10 au lieu de 9,8 ?', reponse: 'À cause de la précision de lecture du dynamomètre (0,1 N) : pour une petite masse, une petite erreur de lecture change beaucoup le quotient.' },
    ],
    conclusion: 'Le poids d’un objet est proportionnel à sa masse : P = m × g. Le coefficient g, l’intensité de la pesanteur, vaut environ 9,8 N/kg sur la Terre ; il est plus faible sur la Lune (1,6 N/kg), où la masse ne change pas mais le poids diminue.',
    criteres: ['Les masses sont converties en kilogrammes.', 'Les poids sont lus sans dépasser le calibre.', 'Le graphique est tracé et la proportionnalité justifiée.'],
    sources: sourcesFiche('Poids, relation entre poids et masse', 'dynamomètre et masses marquées (P = m × g, lecture au dixième de newton)'),
  },
  quiz: [
    { question: 'Le poids s’exprime en :', options: ['kilogrammes', 'newtons', 'grammes', 'N/kg'], correct: 1, explication: 'Le poids est une force : unité le newton (N).' },
    { question: 'Sur la Lune, la masse d’un objet :', options: ['est six fois plus faible', 'est nulle', 'est la même que sur la Terre', 'est six fois plus grande'], correct: 2, explication: 'La masse ne dépend pas du lieu ; c’est le poids qui change.' },
    { question: 'Le poids d’un objet de 2 kg sur la Terre (g = 9,8 N/kg) vaut :', options: ['2 N', '9,8 N', '19,6 N', '4,9 N'], correct: 2, explication: 'P = m × g, soit 2 × 9,8 = 19,6 N.' },
  ],
  references: references('Poids, relation entre poids et masse', 'physique'),
};

export default P4;
