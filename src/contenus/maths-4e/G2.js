// Mathématiques 4e, G2 : Droites des milieux.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G2 = {
  ref: 'maths-4e:G2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître et utiliser la propriété de la droite des milieux dans un triangle.',
    'Connaître et utiliser sa réciproque pour démontrer qu’un point est un milieu.',
    'Calculer une longueur avec la propriété du segment qui joint deux milieux.',
    'Rédiger une démonstration courte : données, propriété utilisée, conclusion.',
  ],
  prerequis: ['Milieu d’un segment, droites parallèles (6e).', 'Parallélogramme et ses propriétés (5e).'],
  cours: [
    {
      titre: '1. La droite des milieux',
      texte: `**Propriété** : dans un triangle, la droite qui passe par les milieux de deux côtés est **parallèle** au troisième côté.

Dans le triangle ABC, si I est le milieu de [AB] et J le milieu de [AC], alors (IJ) // (BC).`,
    },
    {
      titre: '2. La longueur du segment des milieux',
      texte: `**Propriété** : dans un triangle, le segment qui joint les milieux de deux côtés a pour longueur la **moitié** de celle du troisième côté.

Avec les mêmes notations : $IJ = \\frac{BC}{2}$. Si BC = 9 cm, alors IJ = 4,5 cm.

En joignant les trois milieux I, J et K des côtés, on obtient quatre triangles superposables ; le périmètre du triangle IJK est la moitié de celui de ABC.`,
    },
    {
      titre: '3. La réciproque',
      texte: `**Propriété** : dans un triangle, la droite qui passe par le **milieu d’un côté** et qui est **parallèle à un deuxième côté** coupe le troisième côté en son **milieu**.

Dans le triangle ABC, si I est le milieu de [AB] et si la parallèle à (BC) passant par I coupe [AC] en J, alors J est le milieu de [AC].

On s’en sert pour **démontrer** qu’un point est un milieu.`,
    },
    {
      titre: '4. Rédiger une démonstration',
      texte: `Une démonstration suit trois temps :
1. **On sait que** : les données utiles de l’énoncé (et seulement elles).
2. **Or** : la propriété utilisée, énoncée en entier.
3. **Donc** : la conclusion.

Exemple : *On sait que* I est le milieu de [AB] et J le milieu de [AC] dans le triangle ABC. *Or*, dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté. *Donc* (IJ) // (BC).`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Droite des milieux', texte: 'Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté.' },
    { type: 'propriete', titre: 'Longueur', texte: 'Le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté.' },
    { type: 'propriete', titre: 'Réciproque', texte: 'La droite qui passe par le milieu d’un côté parallèlement à un deuxième côté coupe le troisième côté en son milieu.' },
    { type: 'methode', titre: 'Démontrer', texte: 'On sait que… Or (propriété)… Donc…' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Les milieux de deux côtés',
      consigne: 'Déplace A, B ou C : (IJ) reste-t-elle parallèle à (BC) ? Compare IJ et BC dans le tableau. Essaie aussi « Réciproque » et « Trois milieux ».',
      props: { scene: 'droite-milieux' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer une longueur',
      enonce: 'Dans le triangle RST, M est le milieu de [RS] et N le milieu de [RT]. On sait que ST = 11 cm. Calcule MN.',
      etapes: [
        'On sait que M et N sont les milieux des côtés [RS] et [RT] du triangle RST.',
        'Or le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté.',
        'Donc $MN = \\frac{ST}{2} = \\frac{11}{2} = 5{,}5$ cm.',
      ],
      conclusion: 'MN = 5,5 cm.',
    },
    {
      titre: 'Démontrer qu’un point est un milieu',
      enonce: 'ABC est un triangle, I est le milieu de [AB]. La parallèle à (AC) passant par I coupe [BC] en K. Démontre que K est le milieu de [BC].',
      etapes: [
        'On sait que, dans le triangle ABC, I est le milieu de [AB] et que (IK) est parallèle à (AC).',
        'Or, dans un triangle, la droite qui passe par le milieu d’un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu.',
        'Donc K est le milieu de [BC].',
      ],
      conclusion: 'K est le milieu de [BC], et de plus IK = AC ÷ 2.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans un triangle ABC, I et J sont les milieux de [AB] et [AC], et BC = 7,4 cm. Combien mesure IJ (en cm) ?',
      reponse: { type: 'nombre', valeur: 3.7 },
      corrige: ['IJ mesure la moitié de BC : 7,4 ÷ 2 = **3,7 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Dans le triangle EFG, P et Q sont les milieux de [EF] et [EG]. Quelle droite est parallèle à (PQ) ?',
      reponse: { type: 'choix', options: ['(EF)', '(EG)', '(FG)', '(EP)'], correct: 2 },
      corrige: ['La droite des milieux de deux côtés est parallèle au troisième côté, ici **(FG)**.'],
    },
    {
      niveau: 2,
      enonce: 'I, J et K sont les milieux des côtés d’un triangle ABC de périmètre 23 cm. Quel est le périmètre du triangle IJK (en cm) ?',
      reponse: { type: 'nombre', valeur: 11.5 },
      corrige: ['Chaque côté de IJK mesure la moitié d’un côté de ABC.', 'Le périmètre de IJK est la moitié de celui de ABC : 23 ÷ 2 = **11,5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans un triangle ABC, I est le milieu de [AB] et la parallèle à (BC) passant par I coupe [AC] en J. On sait que AC = 10 cm. Combien mesure AJ (en cm) ?',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['D’après la réciproque, J est le milieu de [AC].', 'AJ = 10 ÷ 2 = **5 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'ABCD est un quadrilatère quelconque ; I, J, K et L sont les milieux de [AB], [BC], [CD] et [DA]. Quelle est la nature du quadrilatère IJKL ?',
      reponse: { type: 'choix', options: ['un rectangle', 'un losange', 'un parallélogramme', 'un trapèze quelconque'], correct: 2 },
      indice: 'Trace la diagonale [AC] et regarde les triangles ABC et ACD.',
      corrige: [
        'Dans le triangle ABC, (IJ) // (AC) et IJ = AC ÷ 2. Dans le triangle ACD, (LK) // (AC) et LK = AC ÷ 2.',
        'Donc (IJ) // (LK) et IJ = LK : le quadrilatère IJKL a deux côtés opposés parallèles et de même longueur.',
        'IJKL est un **parallélogramme**.',
      ],
    },
  ],
  questions: [
    {
      question: 'La propriété de la droite des milieux reste-t-elle vraie pour un triangle très aplati ?',
      reponse: 'Oui, tant que A, B et C ne sont pas alignés : quel que soit le triangle, (IJ) est parallèle à (BC) et IJ vaut la moitié de BC.',
    },
    {
      question: 'Quelle différence entre la propriété et sa réciproque ?',
      reponse: 'La propriété part de deux milieux et conclut au parallélisme. La réciproque part d’un milieu et d’un parallélisme et conclut à un milieu.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Toujours parallèle ?',
    objectif: 'Observer la droite des milieux sur de nombreux triangles.',
    consignes: [
      'Déplace le sommet A très loin, puis très près de (BC).',
      'Note chaque fois IJ et BC.',
      'Choisis « Trois milieux » et compare les quatre petits triangles.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'droite-milieux' } },
    questions: [
      { question: 'Le rapport IJ ÷ BC change-t-il quand on déplace A ?', reponse: 'Non : il vaut toujours 1/2, car IJ = BC ÷ 2.' },
      { question: 'Que remarques-tu sur les quatre petits triangles ?', reponse: 'Ils sont superposables : leurs côtés mesurent la moitié des côtés de ABC.' },
    ],
  },
  simulation: null,
  sansSimulation: 'La droite des milieux s’observe sur la planche de géométrie de la partie 6, en déformant le triangle ; une scène 3D n’apporterait rien de plus.',
  quiz: [
    {
      question: 'Dans un triangle ABC, I milieu de [AB] et J milieu de [AC]. Alors :',
      options: ['(IJ) ⊥ (BC)', '(IJ) // (BC)', 'IJ = BC', 'IJ = 2 × BC'],
      correct: 1,
      explication: 'C’est la propriété de la droite des milieux.',
    },
    {
      question: 'Si BC = 12 cm, alors IJ mesure :',
      options: ['24 cm', '12 cm', '6 cm', '4 cm'],
      correct: 2,
      explication: 'IJ = BC ÷ 2, soit 6 cm.',
    },
    {
      question: 'Pour démontrer qu’un point est le milieu d’un côté, on peut utiliser :',
      options: ['la propriété de la droite des milieux', 'sa réciproque', 'le théorème de Pythagore', 'la symétrie axiale seulement'],
      correct: 1,
      explication: 'La réciproque conclut qu’un point est un milieu.',
    },
  ],
  references: references('Droites des milieux', 'G2'),
};

export default G2;
