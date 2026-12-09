// Mathématiques 4e, G3 : Droites remarquables dans un triangle.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G3 = {
  ref: 'maths-4e:G3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Définir et construire les médiatrices, les hauteurs, les médianes et les bissectrices d’un triangle.',
    'Savoir que chaque famille de droites est concourante et nommer le point de concours : centre du cercle circonscrit, orthocentre, centre de gravité, centre du cercle inscrit.',
    'Construire le cercle circonscrit et le cercle inscrit ; utiliser la position du centre de gravité sur une médiane.',
  ],
  prerequis: ['Médiatrice d’un segment et bissectrice d’un angle.', 'Distance d’un point à une droite (G1).', 'Droite des milieux (G2).'],
  cours: [
    {
      titre: '1. Les médiatrices et le cercle circonscrit',
      texte: `La **médiatrice** d’un côté est la droite perpendiculaire à ce côté en son milieu.

**Propriété** : les trois médiatrices d’un triangle sont **concourantes** en un point O. O est à la même distance des trois sommets : OA = OB = OC. Le cercle de centre O qui passe par A, B et C est le **cercle circonscrit** au triangle.

Si le triangle a trois angles aigus, O est à l’intérieur ; s’il est rectangle, O est le milieu de l’hypoténuse ; s’il a un angle obtus, O est à l’extérieur.`,
    },
    {
      titre: '2. Les hauteurs et l’orthocentre',
      texte: `La **hauteur** issue d’un sommet est la droite qui passe par ce sommet et qui est perpendiculaire au côté opposé. Le point d’intersection avec la droite qui porte ce côté est le **pied** de la hauteur ; il peut être sur le prolongement du côté.

**Propriété** : les trois hauteurs d’un triangle sont concourantes en un point H, l’**orthocentre** du triangle.

Dans un triangle rectangle, l’orthocentre est le sommet de l’angle droit.`,
    },
    {
      titre: '3. Les médianes et le centre de gravité',
      texte: `La **médiane** issue d’un sommet est la droite qui passe par ce sommet et par le milieu du côté opposé.

**Propriété** : les trois médianes d’un triangle sont concourantes en un point G, le **centre de gravité** du triangle. G est situé aux **deux tiers** de chaque médiane à partir du sommet : si A′ est le milieu de [BC], alors $AG = \\frac{2}{3} AA′$ et $GA′ = \\frac{1}{3} AA′$.

Un triangle découpé dans du carton tient en équilibre sur la pointe d’un crayon placée en G.`,
    },
    {
      titre: '4. Les bissectrices et le cercle inscrit',
      texte: `La **bissectrice** d’un angle du triangle partage cet angle en deux angles de même mesure.

**Propriété** : les trois bissectrices d’un triangle sont concourantes en un point I. I est à la même distance $r$ des trois côtés : le cercle de centre I et de rayon $r$ touche chaque côté en un seul point. C’est le **cercle inscrit** dans le triangle.

Pour le tracer, on construit I, puis le pied K de la perpendiculaire à un côté passant par I : le rayon est IK.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Médiatrices', texte: 'Concourantes en O, centre du cercle circonscrit : OA = OB = OC.' },
    { type: 'propriete', titre: 'Hauteurs', texte: 'Concourantes en H, l’orthocentre.' },
    { type: 'propriete', titre: 'Médianes', texte: 'Concourantes en G, centre de gravité, aux deux tiers de chaque médiane à partir du sommet.' },
    { type: 'propriete', titre: 'Bissectrices', texte: 'Concourantes en I, centre du cercle inscrit, à égale distance des trois côtés.' },
    { type: 'vocabulaire', titre: 'Concourantes', texte: 'Des droites sont concourantes quand elles passent toutes par un même point.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Les quatre familles de droites remarquables',
      consigne: 'Choisis médiatrices, hauteurs, médianes ou bissectrices, puis déforme le triangle : les trois droites restent-elles concourantes ? Où va le point de concours quand un angle devient obtus ?',
      props: { scene: 'droites-remarquables' },
    },
  ],
  exemples: [
    {
      titre: 'Utiliser le centre de gravité',
      enonce: 'Dans le triangle ABC, A′ est le milieu de [BC] et AA′ = 7,5 cm. G est le centre de gravité. Calcule AG et GA′.',
      etapes: [
        'G est aux deux tiers de la médiane [AA′] à partir de A.',
        '$AG = \\frac{2}{3} \\times 7{,}5 = 5$ cm.',
        '$GA′ = 7{,}5 - 5 = 2{,}5$ cm.',
      ],
      conclusion: 'AG = 5 cm et GA′ = 2,5 cm : AG est le double de GA′.',
    },
    {
      titre: 'Triangle rectangle et cercle circonscrit',
      enonce: 'EFG est rectangle en E avec FG = 10 cm. Où est le centre O de son cercle circonscrit et quel est son rayon ?',
      etapes: [
        'Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse.',
        'L’hypoténuse est [FG], donc O est le milieu de [FG].',
        'Le rayon vaut OF = FG ÷ 2, soit 5 cm.',
      ],
      conclusion: 'O est le milieu de [FG] et le rayon est 5 cm ; on a OE = OF = OG = 5 cm.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le point de concours des hauteurs d’un triangle s’appelle :',
      reponse: { type: 'choix', options: ['le centre de gravité', 'l’orthocentre', 'le centre du cercle inscrit', 'le centre du cercle circonscrit'], correct: 1 },
      corrige: ['Les hauteurs se coupent en l’**orthocentre**.'],
    },
    {
      niveau: 1,
      enonce: 'O est le centre du cercle circonscrit au triangle ABC et OA = 4,2 cm. Combien mesure OC (en cm) ?',
      reponse: { type: 'nombre', valeur: 4.2 },
      corrige: ['O est à égale distance des trois sommets : OC = OA = **4,2 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'G est le centre de gravité d’un triangle ABC et B′ le milieu de [AC]. On sait que GB′ = 2,1 cm. Combien mesure la médiane BB′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 6.3 },
      corrige: ['GB′ représente le tiers de la médiane BB′.', 'BB′ = 3 × 2,1 = **6,3 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Quel point est toujours à égale distance des trois côtés d’un triangle ?',
      reponse: { type: 'choix', options: ['le centre du cercle circonscrit', 'l’orthocentre', 'le centre de gravité', 'le centre du cercle inscrit'], correct: 3 },
      corrige: ['Le point de concours des bissectrices, **centre du cercle inscrit**, est à égale distance des trois côtés.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un triangle équilatéral, les quatre points O, H, G et I sont-ils confondus ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 0 },
      indice: 'Dans un triangle équilatéral, que dire de la médiatrice d’un côté et de la hauteur issue du sommet opposé ?',
      corrige: [
        'Dans un triangle équilatéral, la médiatrice d’un côté passe par le sommet opposé : c’est aussi la hauteur, la médiane et la bissectrice issues de ce sommet.',
        'Les quatre familles de droites sont les mêmes, donc **oui**, les quatre points sont confondus.',
      ],
    },
  ],
  questions: [
    {
      question: 'Pourquoi le centre du cercle circonscrit est-il sur les trois médiatrices ?',
      reponse: 'Il est à la même distance de A et de B, donc sur la médiatrice de [AB] ; de même de B et de C, donc sur la médiatrice de [BC] ; et alors aussi de A et de C.',
    },
    {
      question: 'Dans quel cas l’orthocentre est-il à l’extérieur du triangle ?',
      reponse: 'Quand le triangle a un angle obtus : deux des hauteurs coupent les prolongements des côtés, et H est en dehors du triangle.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'À la recherche des quatre centres',
    objectif: 'Observer où se placent O, H, G et I selon la forme du triangle.',
    consignes: [
      'Avec les médiatrices, rends l’angle en A obtus : où passe O ?',
      'Avec les hauteurs, rends le triangle rectangle : où est H ?',
      'Avec les médianes, mesure AG et AA′ dans le tableau.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'droites-remarquables' } },
    questions: [
      { question: 'Quel est le seul centre qui reste toujours à l’intérieur du triangle, avec I ?', reponse: 'Le centre de gravité G : il est sur les médianes, qui sont à l’intérieur du triangle.' },
      { question: 'Que vaut AG ÷ AA′ ?', reponse: 'Toujours 2/3.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les droites remarquables se construisent et se déforment sur la planche de géométrie de la partie 6 ; une scène 3D n’apporterait rien de plus.',
  quiz: [
    {
      question: 'La médiane issue de A passe par A et par :',
      options: ['le pied de la hauteur issue de A', 'le milieu de [BC]', 'le centre du cercle inscrit', 'le milieu de [AB]'],
      correct: 1,
      explication: 'Une médiane joint un sommet au milieu du côté opposé.',
    },
    {
      question: 'Le centre du cercle circonscrit à un triangle rectangle est :',
      options: ['le sommet de l’angle droit', 'le milieu de l’hypoténuse', 'le centre de gravité', 'à l’extérieur du triangle'],
      correct: 1,
      explication: 'Il est au milieu de l’hypoténuse, qui est un diamètre du cercle.',
    },
    {
      question: 'Le centre de gravité G est sur la médiane [AA′] et :',
      options: ['AG = AA′ ÷ 2', 'AG = 2/3 × AA′', 'AG = AA′ ÷ 3', 'AG = AA′'],
      correct: 1,
      explication: 'G est aux deux tiers de la médiane à partir du sommet.',
    },
  ],
  references: references('Droites remarquables dans un triangle', 'G3'),
};

export default G3;
