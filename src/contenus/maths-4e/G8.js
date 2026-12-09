// Mathématiques 4e, G8 : Géométrie dans l’espace.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G8 = {
  ref: 'maths-4e:G8',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître deux droites de l’espace sécantes, parallèles ou non coplanaires.',
    'Reconnaître des droites orthogonales et une droite perpendiculaire à un plan dans un pavé droit ou un prisme droit.',
    'Reconnaître des plans parallèles.',
    'Calculer le rayon de la section d’une sphère par un plan avec le théorème de Pythagore.',
  ],
  prerequis: ['Pavé droit, cube et prisme droit, perspective cavalière (6e, 5e).', 'Théorème de Pythagore (G4).'],
  cours: [
    {
      titre: '1. Positions de deux droites de l’espace',
      texte: `On nomme le pavé droit ABCDEFGH comme dans la visualisation : ABCD est la face de devant, EFGH celle de derrière, et [AE], [BF], [CG], [DH] sont les arêtes qui vont de l’avant vers l’arrière.

Deux droites de l’espace peuvent être :
- **sécantes** : (AB) et (BC) se coupent en B ;
- **parallèles** : (AB) et (EF), côtés opposés du rectangle ABFE ;
- **non coplanaires** : (AB) et (CG) ne sont dans aucun plan commun ; elles ne se coupent pas et ne sont pas parallèles.

Deux droites sécantes ou parallèles sont **coplanaires** : elles sont dans un même plan.`,
    },
    {
      titre: '2. Droites orthogonales',
      texte: `Deux droites de l’espace sont **orthogonales** quand leurs parallèles menées par un même point sont perpendiculaires.

- Deux droites perpendiculaires sont orthogonales.
- Deux droites non coplanaires peuvent aussi être orthogonales. Exemple : (AB) et (CG). La parallèle à (CG) passant par B est (BF), et (AB) est perpendiculaire à (BF) car ABFE est un rectangle. Donc (AB) et (CG) sont orthogonales, sans se couper.`,
    },
    {
      titre: '3. Droite perpendiculaire à un plan',
      texte: `Une droite est **perpendiculaire à un plan** quand elle est orthogonale à toutes les droites de ce plan.

**Pour le démontrer**, il suffit qu’elle soit perpendiculaire à **deux droites sécantes** de ce plan.

Exemple : (AE) est perpendiculaire à (AB), car ABFE est un rectangle, et à (AD), car ADHE est un rectangle. (AB) et (AD) sont sécantes en A dans le plan (ABC). Donc (AE) est perpendiculaire au plan (ABC) : elle est orthogonale à toutes ses droites, par exemple à la diagonale (BD).

De même, dans un prisme droit, les arêtes latérales sont perpendiculaires aux plans des bases.`,
    },
    {
      titre: '4. Plans parallèles',
      texte: `Deux plans de l’espace sont **parallèles** quand ils n’ont aucun point commun (ou quand ils sont confondus).

**Propriété** : deux plans perpendiculaires à une même droite sont parallèles.

Exemple : les plans (ABC) et (EFG) sont tous les deux perpendiculaires à (AE) : ce sont deux plans parallèles, les faces de devant et de derrière du pavé.`,
    },
    {
      titre: '5. Section d’une sphère par un plan',
      texte: `Un plan situé à la distance d du centre O d’une sphère de rayon R :
- coupe la sphère suivant un **cercle** si d est plus petit que R ;
- la touche en un seul point si d = R (le plan est **tangent**) ;
- ne la coupe pas si d est plus grand que R.

Quand il la coupe, le centre du cercle est le projeté orthogonal H de O sur le plan. Pour un point M du cercle, le triangle OHM est rectangle en H : $OM^2 = OH^2 + HM^2$, donc le rayon r = HM vérifie $r^2 = R^2 - d^2$.

Exemple : R = 5 cm et d = 3 cm. On calcule 5² − 3² = 25 − 9 = 16, donc r = 4 cm. Chaque partie de la sphère coupée par le plan s’appelle une **calotte sphérique**.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Deux droites de l’espace', texte: 'Sécantes, parallèles (toutes deux coplanaires) ou non coplanaires.' },
    { type: 'definition', titre: 'Droites orthogonales', texte: 'Leurs parallèles menées par un même point sont perpendiculaires ; elles ne se coupent pas forcément.' },
    { type: 'methode', titre: 'Droite perpendiculaire à un plan', texte: 'Il suffit de montrer qu’elle est perpendiculaire à deux droites sécantes du plan.' },
    { type: 'propriete', titre: 'Plans parallèles', texte: 'Deux plans perpendiculaires à une même droite sont parallèles.' },
    { type: 'formule', titre: 'Section d’une sphère', texte: 'Un plan à la distance d du centre coupe une sphère de rayon R (avec d plus petit que R) suivant un cercle de rayon r tel que r² = R² − d².' },
  ],
  visualisations: [
    {
      widget: 'solides',
      titre: 'Droites et plans du pavé droit',
      consigne: 'Fais tourner le pavé ABCDEFGH. Repère l’arête [AE] et les faces ABCD et EFGH : clique sur une face pour la colorer.',
      props: { solide: 'pave', dimensions: { longueur: 4, largeur: 3, hauteur: 2 }, patron: false, volume: false },
    },
    {
      widget: 'prisme-cylindre',
      titre: 'Le prisme droit',
      consigne: 'Observe les arêtes latérales : elles sont perpendiculaires aux deux bases, qui sont dans des plans parallèles.',
      props: { solide: 'prisme', dimensions: { a: 3, b: 4, h: 5 }, patron: false },
    },
  ],
  exemples: [
    {
      titre: 'Une droite perpendiculaire à une face',
      enonce: 'Dans le pavé droit ABCDEFGH, démontre que la droite (BF) est perpendiculaire au plan (ABC).',
      etapes: [
        'ABFE est un rectangle, donc (BF) est perpendiculaire à (AB).',
        'BCGF est un rectangle, donc (BF) est perpendiculaire à (BC).',
        '(AB) et (BC) sont deux droites sécantes en B du plan (ABC).',
      ],
      conclusion: 'La droite (BF) est perpendiculaire au plan (ABC).',
    },
    {
      titre: 'Rayon d’une section de boule',
      enonce: 'Une boule de rayon 17 cm est coupée par un plan situé à 8 cm de son centre. Calcule le rayon du disque obtenu.',
      etapes: ['Le triangle OHM est rectangle en H, avec OM = 17 cm (rayon de la boule) et OH = 8 cm.', 'On calcule 17² − 8² = 289 − 64 = 225, et 15² = 225.'],
      conclusion: 'Le disque de section a un rayon de 15 cm.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans le pavé droit ABCDEFGH, quelle est la position des droites (AB) et (HG) ?',
      reponse: { type: 'choix', options: ['sécantes', 'parallèles', 'non coplanaires', 'confondues'], correct: 1 },
      corrige: ['(AB) est parallèle à (DC), côtés opposés du rectangle ABCD, et (DC) est parallèle à (HG), côtés opposés du rectangle DCGH.', 'Donc (AB) et (HG) sont **parallèles**.'],
    },
    {
      niveau: 1,
      enonce: 'Dans le pavé droit ABCDEFGH, quel plan est parallèle au plan (ABC) ?',
      reponse: { type: 'choix', options: ['le plan (EFG)', 'le plan (ABF)', 'le plan (BCG)', 'le plan (ADH)'], correct: 0 },
      corrige: ['Les plans (ABC) et (EFG) sont tous les deux perpendiculaires à la droite (AE) : ils sont **parallèles**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans le pavé droit ABCDEFGH, les droites (AD) et (BF) sont non coplanaires. Sont-elles orthogonales ?',
      reponse: { type: 'choix', options: ['oui', 'non'], correct: 0 },
      corrige: ['La parallèle à (BF) passant par A est (AE).', '(AD) est perpendiculaire à (AE), car ADHE est un rectangle : (AD) et (BF) sont donc **orthogonales**.'],
    },
    {
      niveau: 2,
      enonce: 'Un plan coupe une sphère de rayon 10 cm à 6 cm de son centre. Quel est le rayon (en cm) du cercle de section ?',
      reponse: { type: 'nombre', valeur: 8 },
      corrige: ['Le triangle OHM est rectangle en H : r² = R² − d².', 'On calcule 10² − 6² = 100 − 36 = 64, et 8² = 64 : le rayon vaut **8 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Un bol a la forme d’une calotte sphérique découpée dans une sphère de rayon 13 cm. Son bord est un cercle de rayon 12 cm. À quelle distance (en cm) du centre de la sphère se trouve le plan du bord ?',
      reponse: { type: 'nombre', valeur: 5 },
      indice: 'Dans le triangle rectangle OHM, cette fois c’est OH qu’on cherche.',
      corrige: ['OHM est rectangle en H avec OM = 13 cm et HM = 12 cm : OH² = OM² − HM².', 'On calcule 13² − 12² = 169 − 144 = 25, et 5² = 25 : le plan du bord est à **5 cm** du centre.'],
    },
  ],
  questions: [
    {
      question: 'Deux droites qui ne se coupent pas sont-elles forcément parallèles dans l’espace ?',
      reponse: 'Non : dans l’espace, elles peuvent être non coplanaires, comme (AB) et (CG) dans le pavé droit. Dans le plan, en revanche, deux droites qui ne se coupent pas sont parallèles.',
    },
    {
      question: 'Pourquoi deux droites sécantes suffisent-elles pour montrer qu’une droite est perpendiculaire à un plan ?',
      reponse: 'Deux droites sécantes déterminent le plan : une droite perpendiculaire à chacune d’elles est orthogonale à toutes les droites de ce plan. Une seule droite ne suffirait pas.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Chasse aux angles droits',
    objectif: 'Repérer des droites orthogonales et des droites perpendiculaires à un plan sur un pavé droit.',
    consignes: [
      'Fais tourner le pavé pour voir chaque face de face.',
      'Clique sur la face ABCD, puis cite les quatre arêtes perpendiculaires à son plan.',
      'Cite une arête orthogonale à (AB) qui ne la coupe pas.',
    ],
    visualisation: {
      widget: 'solides',
      titre: 'Ton pavé',
      props: { solide: 'pave', dimensions: { longueur: 5, largeur: 3, hauteur: 3 }, patron: false, volume: false },
    },
    questions: [
      { question: 'Quelles arêtes sont perpendiculaires au plan (ABC) ?', reponse: '[AE], [BF], [CG] et [DH] : elles sont parallèles entre elles.' },
      { question: 'Cite une arête orthogonale à (AB) qui ne la coupe pas.', reponse: 'Par exemple [CG], [DH], [FG] ou [EH].' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le pavé droit et le prisme droit se manipulent déjà en perspective dans les visualisations de la partie 6 ; une simulation 3D séparée n’est pas prévue pour ce chapitre.',
  quiz: [
    {
      question: 'Dans l’espace, deux droites non coplanaires :',
      options: ['ne se coupent pas et ne sont pas parallèles', 'sont toujours parallèles', 'se coupent toujours', 'sont confondues'],
      correct: 0,
      explication: 'Aucun plan ne les contient toutes les deux.',
    },
    {
      question: 'Pour démontrer qu’une droite est perpendiculaire à un plan, il suffit qu’elle soit perpendiculaire à :',
      options: ['deux droites sécantes du plan', 'une droite du plan', 'deux droites parallèles du plan', 'aucune droite'],
      correct: 0,
      explication: 'Deux droites sécantes du plan suffisent.',
    },
    {
      question: 'Un plan à 3 cm du centre d’une sphère de rayon 5 cm la coupe suivant un cercle de rayon :',
      options: ['4 cm', '2 cm', '8 cm', '5 cm'],
      correct: 0,
      explication: 'On calcule 5² − 3² = 16, et 4² = 16.',
    },
  ],
  references: references('Géométrie dans l’espace', 'G8'),
};

export default G8;
