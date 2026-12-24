// Mathématiques 4e, G6 : Projection orthogonale dans le plan.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G6 = {
  ref: 'maths-4e:G6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Construire le projeté orthogonal d’un point, d’un segment sur une droite.',
    'Savoir que la projection orthogonale ne conserve pas les longueurs en général.',
    'Utiliser la conservation du milieu par projection orthogonale.',
    'Calculer les coordonnées du milieu d’un segment dans un repère orthonormal.',
  ],
  prerequis: ['Droites perpendiculaires, distance d’un point à une droite (G1).', 'Droite des milieux et sa réciproque (G2) ; repère du plan (A5).'],
  cours: [
    {
      titre: '1. Projeté orthogonal d’un point',
      texte: `Soit (d) une droite et M un point. Le **projeté orthogonal** de M sur (d) est le point H où la perpendiculaire à (d) passant par M coupe (d).

- Si M est sur (d), son projeté est M lui-même.
- La longueur MH est la **distance** du point M à la droite (d) : H est le point de (d) le plus proche de M.

Dans un triangle ABC, le **pied de la hauteur** issue de A est le projeté orthogonal de A sur (BC).`,
    },
    {
      titre: '2. Projeté orthogonal d’un segment',
      texte: `Si A′ et B′ sont les projetés orthogonaux de A et B sur (d), le segment [A′B′] est le **projeté orthogonal** du segment [AB] sur (d).

- Si (AB) est parallèle à (d), ABB′A′ est un rectangle : A′B′ = AB.
- Si (AB) est perpendiculaire à (d), A et B ont le même projeté : le segment se projette en un point.
- Dans les autres cas, A′B′ est plus petit que AB.

La projection orthogonale **ne conserve pas les longueurs** en général.

Exemple : ABC est rectangle en A et H est le pied de la hauteur issue de A. Le projeté de [AB] sur (BC) est [BH], celui de [AC] est [CH].`,
    },
    {
      titre: '3. La projection conserve le milieu',
      texte: `**Propriété** : si I est le milieu de [AB], son projeté orthogonal I′ sur (d) est le **milieu** de [A′B′].

Pourquoi ? Les droites (AA′), (II′) et (BB′) sont perpendiculaires à (d), donc parallèles entre elles. La parallèle à (d) passant par A coupe (II′) en J et (BB′) en K.
- Dans le triangle ABK, I est le milieu de [AB] et (IJ) est parallèle à (BK) : d’après la réciproque de la droite des milieux, J est le milieu de [AK].
- AA′I′J et JI′B′K sont des rectangles, donc A′I′ = AJ et I′B′ = JK.

Comme AJ = JK, on obtient A′I′ = I′B′ : I′ est le milieu de [A′B′].`,
    },
    {
      titre: '4. Application : coordonnées du milieu',
      texte: `Dans un repère orthonormal, l’abscisse d’un point se lit en le projetant orthogonalement sur l’axe des abscisses, et son ordonnée en le projetant sur l’axe des ordonnées.

Si M est le milieu de [AB], son projeté sur l’axe des abscisses est le milieu des projetés de A et B. Donc :

$x_M = \\dfrac{x_A + x_B}{2}$ et $y_M = \\dfrac{y_A + y_B}{2}$.

Exemple : A(−3 ; 1) et B(5 ; 3). Abscisse : (−3 + 5) ÷ 2 = 2 ÷ 2 = 1. Ordonnée : (1 + 3) ÷ 2 = 4 ÷ 2 = 2. Le milieu de [AB] est M(1 ; 2).`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Projeté orthogonal', texte: 'Le projeté orthogonal de M sur (d) est le point d’intersection de (d) et de la perpendiculaire à (d) passant par M.' },
    { type: 'propriete', titre: 'Longueurs', texte: 'En général A′B′ est plus petit que AB ; A′B′ = AB seulement si (AB) est parallèle à (d).' },
    { type: 'propriete', titre: 'Milieu', texte: 'La projection orthogonale conserve le milieu : le projeté du milieu de [AB] est le milieu de [A′B′].' },
    { type: 'formule', titre: 'Coordonnées du milieu', texte: 'Le milieu M de [AB] a pour coordonnées x_M = (x_A + x_B) ÷ 2 et y_M = (y_A + y_B) ÷ 2.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Projeter un segment sur une droite',
      consigne: 'Déplace A et B, puis la droite (d) par D et E. Compare AB et A′B′, puis A′I′ et I′B′.',
      props: { scene: 'projection' },
    },
  ],
  exemples: [
    {
      titre: 'Construire un projeté orthogonal',
      enonce: 'Construis le projeté orthogonal du segment [AB] sur une droite (d).',
      etapes: [
        'Avec l’équerre, on trace la perpendiculaire à (d) passant par A : elle coupe (d) en A′.',
        'On fait de même pour B : on obtient B′.',
        'Le projeté de [AB] est le segment [A′B′] ; on code les angles droits en A′ et B′.',
      ],
      conclusion: 'On vérifie que A′B′ est plus petit que AB, sauf si (AB) est parallèle à (d).',
    },
    {
      titre: 'Coordonnées d’un milieu',
      enonce: 'Dans un repère orthonormal, A(−4 ; 3) et B(2 ; −1). Calcule les coordonnées du milieu K de [AB].',
      etapes: ['Abscisse : (−4 + 2) ÷ 2 = −2 ÷ 2 = −1.', 'Ordonnée : (3 − 1) ÷ 2 = 2 ÷ 2 = 1.'],
      conclusion: 'Le milieu de [AB] est K(−1 ; 1).',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans un triangle ABC, H est le pied de la hauteur issue de A. Que représente H ?',
      reponse: {
        type: 'choix',
        options: ['le milieu de [BC]', 'le projeté orthogonal de A sur (BC)', 'le projeté orthogonal de B sur (AC)', 'le centre du cercle circonscrit'],
        correct: 1,
      },
      corrige: ['La hauteur issue de A est perpendiculaire à (BC) et passe par A : son pied H est le **projeté orthogonal de A sur (BC)**.'],
    },
    {
      niveau: 1,
      enonce: 'La droite (AB) est parallèle à la droite (d) et AB = 5,4 cm. A′ et B′ sont les projetés orthogonaux de A et B sur (d). Combien mesure A′B′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 5.4 },
      corrige: ['(AA′) et (BB′) sont perpendiculaires à (d) et (AB) est parallèle à (d) : ABB′A′ est un rectangle.', 'Ses côtés opposés ont la même longueur : A′B′ = AB = **5,4 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'I est le milieu de [AB]. A′, I′ et B′ sont les projetés orthogonaux de A, I et B sur une droite (d), et A′B′ = 9 cm. Combien mesure A′I′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 4.5 },
      corrige: ['La projection orthogonale conserve le milieu : I′ est le milieu de [A′B′].', 'Donc A′I′ = 9 ÷ 2, soit **4,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un repère orthonormal, A(−3 ; 5) et B(7 ; 1). Quelle est l’abscisse du milieu M de [AB] ?',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['Abscisse : (−3 + 7) ÷ 2 = 4 ÷ 2 = **2**.', 'Ordonnée, pour finir : (5 + 1) ÷ 2 = 6 ÷ 2 = 3. Le milieu est M(2 ; 3).'],
    },
    {
      niveau: 3,
      enonce: 'I est le milieu de [AB] et J est le milieu de [AI]. Leurs projetés orthogonaux sur (d) sont A′, B′, I′ et J′, avec A′B′ = 12 cm. Combien mesure A′J′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 3 },
      indice: 'Utilise deux fois la conservation du milieu.',
      corrige: ['I′ est le milieu de [A′B′], donc A′I′ = 12 ÷ 2, soit 6 cm.', 'J′ est le milieu de [A′I′], donc A′J′ = 6 ÷ 2, soit **3 cm** : le quart de A′B′.'],
    },
  ],
  questions: [
    {
      question: 'La projection orthogonale conserve-t-elle les longueurs ?',
      reponse: 'Non, en général le projeté [A′B′] est plus court que [AB]. Les longueurs sont égales seulement quand (AB) est parallèle à la droite de projection.',
    },
    {
      question: 'Pourquoi le projeté H de M sur (d) est-il le point de (d) le plus proche de M ?',
      reponse: 'Pour un autre point N de (d), le triangle MHN est rectangle en H : son hypoténuse [MN] est son plus grand côté, donc MN est plus grand que MH.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le milieu résiste à la projection',
    objectif: 'Constater que la projection orthogonale conserve le milieu mais pas les longueurs.',
    consignes: [
      'Déplace A et B : compare A′I′ et I′B′ dans le tableau.',
      'Rends (AB) presque parallèle à (d) : compare AB et A′B′.',
      'Rends (AB) perpendiculaire à (d) : que devient le segment [A′B′] ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'projection', options: { milieu: true } } },
    questions: [
      { question: 'A′I′ et I′B′ sont-ils toujours égaux ?', reponse: 'Oui : I′ reste le milieu de [A′B′], quelle que soit la position de A et B.' },
      { question: 'Quand a-t-on A′B′ = AB ?', reponse: 'Quand (AB) est parallèle à (d).' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Le projeté orthogonal sur (d) d’un point de (d) est :',
      options: ['le point lui-même', 'un point de la perpendiculaire', 'n’importe quel point de (d)', 'il n’existe pas'],
      correct: 0,
      explication: 'Un point de (d) est déjà sur (d) : il est son propre projeté.',
    },
    {
      question: 'Si I est le milieu de [AB], son projeté orthogonal I′ est :',
      options: ['le milieu de [A′B′]', 'toujours confondu avec I', 'le point A′', 'à l’extérieur de [A′B′]'],
      correct: 0,
      explication: 'La projection orthogonale conserve le milieu.',
    },
    {
      question: 'Dans un repère, le milieu de A(1 ; 4) et B(5 ; 2) est :',
      options: ['(3 ; 3)', '(6 ; 6)', '(2 ; 1)', '(4 ; −2)'],
      correct: 0,
      explication: 'On calcule (1 + 5) ÷ 2 = 3 et (4 + 2) ÷ 2 = 3.',
    },
  ],
  references: references('Projection orthogonale dans le plan', 'G6'),
};

export default G6;
