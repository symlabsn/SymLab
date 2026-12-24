// Mathématiques 4e, G1 : Distance.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G1 = {
  ref: 'maths-4e:G1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître l’inégalité triangulaire et savoir si un triangle est constructible.',
    'Définir et construire la distance d’un point à une droite.',
    'Reconnaître la position d’une droite et d’un cercle à partir de la distance du centre à la droite ; construire une tangente.',
    'Utiliser la médiatrice et la bissectrice comme ensembles de points à égale distance.',
  ],
  prerequis: ['Perpendiculaires, médiatrice et cercle (6e).', 'Bissectrice d’un angle (5e).'],
  cours: [
    {
      titre: '1. Inégalité triangulaire',
      texte: `Pour trois points A, B et C quelconques : $AC \\le AB + BC$. Le plus court chemin de A à C est le segment [AC].

- Si B est sur le segment [AC], alors $AC = AB + BC$ ; sinon, $AC < AB + BC$.
- Conséquence : on peut construire un triangle avec trois longueurs si la plus grande est **strictement inférieure** à la somme des deux autres. Avec 4 cm, 5 cm et 8 cm, c’est possible car 8 < 4 + 5 ; avec 3 cm, 4 cm et 9 cm, c’est impossible car 9 > 3 + 4.`,
    },
    {
      titre: '2. Distance d’un point à une droite',
      texte: `Soit une droite (d) et un point M. La perpendiculaire à (d) passant par M coupe (d) en H. La **distance du point M à la droite (d)** est la longueur MH : c’est la plus petite des distances entre M et un point de (d).

Si M est sur (d), cette distance est nulle.

Les points situés à une distance donnée $k$ d’une droite (d) forment **deux droites parallèles** à (d), une de chaque côté, à la distance $k$.`,
    },
    {
      titre: '3. Droite et cercle',
      texte: `Soit un cercle de centre O et de rayon $r$, une droite (d) et $d$ la distance de O à (d).
- Si $d < r$, la droite est **sécante** au cercle : ils ont deux points communs.
- Si $d = r$, la droite est **tangente** au cercle : ils ont un seul point commun T, et (d) est perpendiculaire au rayon [OT].
- Si $d > r$, la droite et le cercle n’ont **aucun point commun** (ils sont disjoints).

Pour construire la tangente au cercle en un point T du cercle, on trace la perpendiculaire au rayon [OT] passant par T.`,
    },
    {
      titre: '4. Médiatrice et bissectrice : des points à égale distance',
      texte: `- La **médiatrice** d’un segment [AB] est l’ensemble des points situés à la même distance de A et de B : M est sur la médiatrice si et seulement si MA = MB.
- La **bissectrice** d’un angle est l’ensemble des points situés à la même distance des deux côtés de l’angle : si M est sur la bissectrice, les distances de M aux deux côtés sont égales, et réciproquement (pour un point situé dans l’angle).`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Inégalité triangulaire', texte: 'AC ≤ AB + BC, avec égalité si et seulement si B est sur le segment [AC].' },
    { type: 'definition', titre: 'Distance d’un point à une droite', texte: 'Longueur MH, où H est le pied de la perpendiculaire à la droite passant par M.' },
    { type: 'propriete', titre: 'Droite et cercle', texte: 'd < r : sécante ; d = r : tangente (perpendiculaire au rayon au point de contact) ; d > r : aucun point commun.' },
    { type: 'propriete', titre: 'Égale distance', texte: 'Médiatrice : points à égale distance de A et B. Bissectrice : points à égale distance des côtés de l’angle.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Une droite et un cercle',
      consigne: 'Déplace A ou B pour rapprocher la droite du centre O, et R pour changer le rayon. Compare OH et le rayon : quand la droite devient-elle tangente ?',
      props: { scene: 'droite-cercle' },
    },
  ],
  exemples: [
    {
      titre: 'Un triangle est-il constructible ?',
      enonce: 'Peut-on construire un triangle dont les côtés mesurent 6 cm, 7,5 cm et 13 cm ? Et 6 cm, 7 cm et 13 cm ?',
      etapes: [
        'Premier cas : la plus grande longueur est 13 cm et 6 + 7,5 = 13,5. Comme 13 < 13,5, le triangle est constructible.',
        'Second cas : 6 + 7 = 13. Les trois points seraient alignés : on obtient un segment, pas un vrai triangle.',
      ],
      conclusion: 'Le premier triangle existe ; le second est « aplati ».',
    },
    {
      titre: 'Position d’une droite et d’un cercle',
      enonce: 'Un cercle a pour centre O et pour rayon 5 cm. Les droites (d₁), (d₂) et (d₃) sont à 3 cm, 5 cm et 7,5 cm de O. Donne leur position par rapport au cercle.',
      etapes: ['3 < 5 : (d₁) est sécante au cercle (deux points communs).', 'La distance est égale au rayon : (d₂) est tangente au cercle.', '7,5 > 5 : (d₃) n’a aucun point commun avec le cercle.'],
      conclusion: 'Il suffit de comparer la distance du centre à la droite avec le rayon.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Peut-on construire un triangle de côtés 3 cm, 5 cm et 9 cm ?',
      reponse: { type: 'choix', options: ['Oui', 'Non'], correct: 1 },
      corrige: ['La plus grande longueur est 9 cm et 3 + 5 = 8.', 'Comme 9 > 8, le triangle **n’est pas** constructible.'],
    },
    {
      niveau: 1,
      enonce: 'Un cercle a un rayon de 4 cm et son centre est à 4 cm d’une droite (d). La droite (d) est :',
      reponse: { type: 'choix', options: ['sécante au cercle', 'tangente au cercle', 'sans point commun avec le cercle'], correct: 1 },
      corrige: ['La distance du centre à la droite est égale au rayon : (d) est **tangente** au cercle.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un triangle, deux côtés mesurent 4 cm et 9 cm. Quelle est la plus petite longueur entière (en cm) possible pour le troisième côté ?',
      reponse: { type: 'nombre', valeur: 6 },
      corrige: ['Si le troisième côté c est le plus grand, il faut c < 4 + 9. Sinon, 9 est le plus grand et il faut 9 < 4 + c, soit c > 5.', 'La plus petite longueur entière est donc **6 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'M est un point de la bissectrice d’un angle xOy, à 2,8 cm du côté [Ox). À quelle distance (en cm) est-il du côté [Oy) ?',
      reponse: { type: 'nombre', valeur: 2.8 },
      corrige: ['Un point de la bissectrice est à égale distance des deux côtés de l’angle : **2,8 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Deux villages A et B sont à 7 km et 3 km d’une route droite, du même côté. On veut construire un puits P au bord de la route, à égale distance des deux villages. Quelle droite faut-il tracer pour trouver P ?',
      reponse: { type: 'choix', options: ['la médiatrice de [AB]', 'la bissectrice de l’angle formé par A, la route et B', 'la perpendiculaire à la route passant par A', 'la parallèle à la route passant par B'], correct: 0 },
      indice: 'Quel est l’ensemble des points situés à égale distance de A et de B ?',
      corrige: ['Les points à égale distance de A et de B forment la **médiatrice de [AB]**.', 'Le puits P est le point où cette médiatrice coupe la route.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi la distance d’un point à une droite se mesure-t-elle sur la perpendiculaire ?',
      reponse: 'Parce que pour tout autre point K de la droite, le triangle MHK est rectangle en H et MK, l’hypoténuse, est plus long que MH. MH est donc la plus petite distance.',
    },
    {
      question: 'Combien de tangentes au cercle passent par un point situé sur le cercle ?',
      reponse: 'Une seule : la perpendiculaire au rayon en ce point.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Rendre la droite tangente',
    objectif: 'Relier la position d’une droite et d’un cercle à la distance du centre à la droite.',
    consignes: [
      'Place A et B sur une même ligne horizontale du quadrillage, au-dessus du centre O.',
      'Règle le rayon OR pour que OH soit égal au rayon.',
      'Observe le point de contact T et l’angle droit avec le rayon.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'droite-cercle' } },
    questions: [
      { question: 'Que se passe-t-il quand OH devient plus petit que le rayon ?', reponse: 'La droite coupe le cercle en deux points E et F : elle est sécante.' },
      { question: 'Quel angle la tangente fait-elle avec le rayon [OT] ?', reponse: 'Un angle droit : la tangente est perpendiculaire au rayon au point de contact.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Pour trois points A, B, C, on a toujours :',
      options: ['AC = AB + BC', 'AC ≤ AB + BC', 'AC ≥ AB + BC', 'AC < AB'],
      correct: 1,
      explication: 'C’est l’inégalité triangulaire ; l’égalité n’a lieu que si B est sur [AC].',
    },
    {
      question: 'La distance d’un point M à une droite (d) est :',
      options: ['la longueur MA pour un point A quelconque de (d)', 'la longueur MH, avec H pied de la perpendiculaire à (d) passant par M', 'toujours égale à 1 cm', 'la longueur de la droite'],
      correct: 1,
      explication: 'On mesure sur la perpendiculaire à (d) passant par M.',
    },
    {
      question: 'Une droite tangente à un cercle de centre O en T est :',
      options: ['parallèle à (OT)', 'perpendiculaire à (OT)', 'confondue avec (OT)', 'à une distance de O plus grande que le rayon'],
      correct: 1,
      explication: 'La tangente en T est perpendiculaire au rayon [OT].',
    },
  ],
  references: references('Distance', 'G1'),
};

export default G1;
