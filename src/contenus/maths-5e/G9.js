// Mathématiques 5e, G9 : Géométrie dans l’espace (prisme droit).
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G9 = {
  ref: 'maths-5e:G9',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un prisme droit, ses bases, ses faces latérales et sa hauteur ; le pavé droit et le cube sont des prismes droits.',
    'Dessiner et compléter le patron d’un prisme droit.',
    'Calculer l’aire latérale, l’aire totale et le volume d’un prisme droit.',
  ],
  prerequis: ['Cube et pavé droit : faces, arêtes, sommets, patron, volume (6e).', 'Aires des figures usuelles (6e).'],
  cours: [
    {
      titre: '1. Le prisme droit',
      texte: `Un **prisme droit** est un solide qui a :
- deux faces superposables et parallèles, les **bases** (des polygones) ;
- des **faces latérales** rectangulaires, perpendiculaires aux bases.

La **hauteur** du prisme est la longueur d’une arête latérale : c’est la distance entre les deux bases. On nomme le prisme d’après sa base : prisme à base triangulaire, à base rectangulaire, à base trapézoïdale…

Le pavé droit (base rectangle) et le cube (base carrée, hauteur égale au côté) sont des prismes droits particuliers. Un prisme droit dont la base a $n$ côtés a $n + 2$ faces, $3 \\times n$ arêtes et $2 \\times n$ sommets : par exemple, à base triangulaire, 5 faces, 9 arêtes et 6 sommets.`,
    },
    {
      titre: '2. Patron',
      texte: `Le **patron** d’un prisme droit est formé :
- des deux bases ;
- des faces latérales mises bout à bout, qui forment un grand rectangle : sa **longueur est le périmètre de la base** et sa largeur est la hauteur du prisme.

Les deux bases s’attachent à deux côtés opposés de ce grand rectangle, de part et d’autre.`,
    },
    {
      titre: '3. Aires et volume',
      texte: `- **Aire latérale** = périmètre de la base × hauteur.
- **Aire totale** = aire latérale + 2 × aire d’une base.
- **Volume** = aire de la base × hauteur.

Exemple : un prisme droit a pour base un triangle rectangle dont les côtés mesurent 3 cm, 4 cm et 5 cm, et pour hauteur 10 cm.
- Périmètre de la base : 3 + 4 + 5 = 12. Aire latérale : 12 × 10 = 120, soit 120 cm².
- Aire de la base : 3 × 4 : 2 = 6. Aire totale : 120 + 2 × 6 = 132, soit 132 cm².
- Volume : 6 × 10 = 60, soit 60 cm³.`,
    },
    {
      titre: '4. Droites et plans dans un prisme',
      texte: `Dans un prisme droit :
- les arêtes latérales sont **parallèles** entre elles et **perpendiculaires** aux bases ;
- les deux bases sont dans des plans **parallèles** ;
- deux arêtes peuvent n’être ni parallèles ni sécantes : par exemple une arête d’une base et une arête latérale qui ne la touche pas.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Prisme droit', texte: 'Deux bases polygonales superposables et parallèles, des faces latérales rectangulaires perpendiculaires aux bases.' },
    { type: 'formule', titre: 'Aires', texte: 'Aire latérale = périmètre de la base × hauteur ; aire totale = aire latérale + 2 × aire de la base.' },
    { type: 'formule', titre: 'Volume', texte: 'Volume = aire de la base × hauteur.' },
    { type: 'propriete', titre: 'Patron', texte: 'Les faces latérales forment un rectangle de longueur égale au périmètre de la base et de largeur égale à la hauteur.' },
  ],
  visualisations: [
    {
      widget: 'prisme-cylindre',
      titre: 'Prisme droit à base triangulaire',
      consigne: 'Change les côtés de la base et la hauteur, puis affiche le patron. Vérifie les calculs de l’aire latérale et du volume.',
      props: { solide: 'prisme', dimensions: { a: 3, b: 4, h: 5 } },
    },
    {
      widget: 'solides',
      titre: 'Le pavé droit, un prisme à base rectangulaire',
      consigne: 'Fais tourner le pavé et déplie son patron : quelles faces peuvent servir de bases ?',
      props: { solide: 'pave', dimensions: { longueur: 4, largeur: 3, hauteur: 2 }, patron: true, volume: true },
    },
  ],
  exemples: [
    {
      titre: 'Aire latérale d’un prisme à base losange',
      enonce: 'Un prisme droit a pour base un losange de côté 5 cm et pour hauteur 8 cm. Calcule son aire latérale.',
      etapes: ['Périmètre de la base : 4 × 5 = 20.', 'Aire latérale : 20 × 8 = 160.'],
      conclusion: 'L’aire latérale vaut **160 cm²**.',
    },
    {
      titre: 'Volume d’un prisme à base trapézoïdale',
      enonce: 'La base d’un prisme droit est un trapèze de bases 6 cm et 4 cm et de hauteur 3 cm. La hauteur du prisme est 10 cm. Calcule son volume.',
      etapes: ['Aire de la base : ((6 + 4) × 3) : 2 = 15, soit 15 cm².', 'Volume : 15 × 10 = 150.'],
      conclusion: 'Le volume du prisme vaut **150 cm³**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Combien de faces a un prisme droit à base triangulaire ?',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['Deux bases triangulaires et trois faces latérales rectangulaires : 2 + 3 = 5 faces.'],
    },
    {
      niveau: 1,
      enonce: 'Un prisme droit a une base d’aire 12 cm² et une hauteur de 7 cm. Calcule son volume (en cm³).',
      reponse: { type: 'nombre', valeur: 84 },
      corrige: ['Volume = aire de la base × hauteur.', 'On calcule 12 × 7 = 84 : le volume vaut **84 cm³**.'],
    },
    {
      niveau: 2,
      enonce: 'Un prisme droit a pour base un triangle de côtés 5 cm, 6 cm et 7 cm, et pour hauteur 10 cm. Calcule son aire latérale (en cm²).',
      reponse: { type: 'nombre', valeur: 180 },
      corrige: ['Périmètre de la base : 5 + 6 + 7 = 18.', 'Aire latérale : 18 × 10 = 180, soit **180 cm²**.'],
    },
    {
      niveau: 2,
      enonce: 'Combien d’arêtes a un prisme droit dont la base est un hexagone (6 côtés) ?',
      reponse: { type: 'nombre', valeur: 18 },
      corrige: ['Chaque base a 6 arêtes et il y a 6 arêtes latérales.', '6 + 6 + 6 = 18 : le prisme a **18 arêtes**.'],
    },
    {
      niveau: 3,
      enonce: 'Une boîte en forme de pavé droit mesure 20 cm sur 15 cm sur 10 cm. Combien de cubes de 5 cm d’arête peut-on y ranger, au maximum ?',
      reponse: { type: 'nombre', valeur: 24 },
      indice: 'Combien de cubes tiennent le long de chaque arête de la boîte ?',
      corrige: ['Le long de chaque arête : 20 : 5 = 4, 15 : 5 = 3 et 10 : 5 = 2 cubes.', 'On calcule 4 × 3 × 2 = 24 : on peut ranger **24 cubes**.'],
    },
  ],
  questions: [
    {
      question: 'Un cube est-il un prisme droit ?',
      reponse: 'Oui : deux faces opposées peuvent servir de bases (des carrés superposables et parallèles), et les quatre autres faces sont des carrés, donc des rectangles, perpendiculaires aux bases.',
    },
    {
      question: 'Pourquoi le rectangle des faces latérales du patron a-t-il pour longueur le périmètre de la base ?',
      reponse: 'Quand on déplie le prisme, les faces latérales se placent bout à bout : leurs largeurs sont les côtés de la base, qui s’ajoutent pour donner son périmètre.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Du solide au patron',
    objectif: 'Relier le patron d’un prisme droit au calcul de son aire latérale et de son volume.',
    consignes: [
      'Affiche le patron du prisme à base triangulaire : combien de rectangles et de triangles vois-tu ?',
      'Change la hauteur : quelles mesures du patron changent ?',
      'Double la hauteur : que devient le volume ?',
    ],
    visualisation: { widget: 'prisme-cylindre', titre: 'Ton prisme', props: { solide: 'prisme', dimensions: { a: 3, b: 4, h: 5 } } },
    questions: [
      { question: 'Combien de faces a le patron du prisme à base triangulaire ?', reponse: 'Cinq : trois rectangles et deux triangles.' },
      { question: 'Que devient le volume quand on double la hauteur ?', reponse: 'Il double aussi, car le volume est égal à l’aire de la base multipliée par la hauteur.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    { question: 'Les faces latérales d’un prisme droit sont des :', options: ['triangles', 'rectangles', 'disques', 'losanges'], correct: 1, explication: 'Elles sont rectangulaires et perpendiculaires aux bases.' },
    {
      question: 'Le volume d’un prisme droit est égal à :',
      options: ['périmètre de la base × hauteur', 'aire de la base × hauteur', 'aire de la base + hauteur', 'aire latérale × 2'],
      correct: 1,
      explication: 'Le périmètre de la base × la hauteur donne l’aire latérale, pas le volume.',
    },
    { question: 'Un prisme droit à base pentagonale (5 côtés) a :', options: ['5 faces', '7 faces', '10 faces', '15 faces'], correct: 1, explication: 'Cinq faces latérales et deux bases : 5 + 2 = 7.' },
    {
      question: 'L’aire latérale d’un pavé droit de base 3 cm sur 2 cm et de hauteur 4 cm vaut :',
      options: ['24 cm²', '40 cm²', '20 cm²', '48 cm²'],
      correct: 1,
      explication: 'Périmètre de la base : 2 × (3 + 2) = 10. Aire latérale : 10 × 4 = 40.',
    },
  ],
  references: references('Géométrie dans l’espace', 'mathematique_5e_14'),
};

export default G9;
