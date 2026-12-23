// Mathématiques 5e, G5 : Trapèze.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G5 = {
  ref: 'maths-5e:G5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un trapèze, ses bases et sa hauteur ; reconnaître un trapèze rectangle et un trapèze isocèle.',
    'Construire un trapèze à partir de longueurs, d’angles ou de sa hauteur.',
    'Justifier la nature d’un quadrilatère obtenu en coupant un triangle par une parallèle à un côté.',
  ],
  prerequis: ['Droites parallèles et perpendiculaires (6e).', 'Angles et parallèles (chapitre G2).'],
  cours: [
    {
      titre: '1. Définition',
      texte: `Un **trapèze** est un quadrilatère qui a deux côtés opposés parallèles. Ces deux côtés sont les **bases** du trapèze (la grande base et la petite base). La **hauteur** est la distance entre les deux bases : on la mesure sur une perpendiculaire commune aux deux bases.

Exemple : dans un triangle ABC, une parallèle à (BC) coupe [AB] en M et [AC] en N. Le quadrilatère MNCB a deux côtés opposés parallèles, (MN) et (BC) : c’est un trapèze de bases [MN] et [BC].`,
    },
    {
      titre: '2. Trapèzes particuliers',
      texte: `- Un **trapèze rectangle** a un côté perpendiculaire à ses bases : il a deux angles droits.
- Un **trapèze isocèle** a un axe de symétrie, la médiatrice commune à ses deux bases. Ses deux côtés non parallèles ont alors la même longueur, ses angles à une même base ont la même mesure et ses diagonales ont la même longueur.

Comme les bases sont parallèles, deux angles consécutifs le long d’un côté non parallèle sont supplémentaires.`,
    },
    {
      titre: '3. Construire un trapèze',
      texte: `Pour construire un trapèze ABCD de bases [AB] et [DC] :
1. on trace la grande base [AB] ;
2. on place D, puis on trace la parallèle à (AB) passant par D ;
3. on place C sur cette parallèle, à la longueur voulue de D.

Pour imposer la hauteur h, on place D à la distance h de (AB) (sur une perpendiculaire à (AB)).

Rappel de 6e : l’aire d’un trapèze de bases B et b et de hauteur h est ((B + b) × h) : 2.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Trapèze', texte: 'Quadrilatère qui a deux côtés opposés parallèles, ses bases. La hauteur est la distance entre les bases.' },
    { type: 'definition', titre: 'Trapèzes particuliers', texte: 'Rectangle : un côté perpendiculaire aux bases. Isocèle : un axe de symétrie, la médiatrice des bases.' },
    { type: 'propriete', titre: 'Trapèze isocèle', texte: 'Côtés non parallèles de même longueur, angles à une même base égaux, diagonales de même longueur.' },
    { type: 'formule', titre: 'Aire (rappel)', texte: 'A = ((B + b) × h) : 2.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Un trapèze isocèle',
      consigne: 'ABCD a ses bases [AB] et [DC] horizontales. Déplace C ou D en restant à la même hauteur : la planche dit-elle toujours « trapèze » ?',
      props: { scene: 'quadrilatere', points: { A: [2.5, 1.5], B: [9.5, 1.5], C: [7.5, 6], D: [4.5, 6] } },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Un trapèze rectangle',
      consigne: 'Le côté [AD] est perpendiculaire aux bases : repère les deux angles droits.',
      props: { scene: 'quadrilatere', points: { A: [2, 1.5], B: [10, 1.5], C: [7, 6], D: [2, 6] } },
    },
  ],
  exemples: [
    {
      titre: 'Reconnaître un trapèze',
      enonce: 'Dans le triangle EFG, la parallèle à (FG) passant par le milieu K de [EF] coupe [EG] en L. Quelle est la nature de KLGF ?',
      etapes: ['Par construction, (KL) // (FG).', 'KLGF est un quadrilatère qui a deux côtés opposés parallèles.'],
      conclusion: 'KLGF est un **trapèze** de bases [KL] et [FG].',
    },
    {
      titre: 'Aire d’un trapèze',
      enonce: 'Un trapèze a pour bases 12 cm et 7 cm, et pour hauteur 5 cm. Calcule son aire.',
      etapes: ['A = ((B + b) × h) : 2.', 'On calcule ((12 + 7) × 5) : 2 = 95 : 2 = 47,5.'],
      conclusion: 'L’aire est **47,5 cm²**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Combien d’angles droits a un trapèze rectangle ?',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['Le côté perpendiculaire aux bases forme un angle droit avec chacune d’elles : **2** angles droits.'],
    },
    {
      niveau: 1,
      enonce: 'Dans un trapèze ABCD de bases [AB] et [DC], quelles droites sont parallèles ? Réponds sous la forme (AB) // (DC).',
      reponse: { type: 'texte', attendu: ['(AB) // (DC)', '(AB)//(DC)', '(DC) // (AB)', '(DC)//(AB)', '(AB) // (CD)', '(AB)//(CD)', '(CD) // (AB)', '(CD)//(AB)'] },
      corrige: ['Les bases d’un trapèze sont ses côtés parallèles : **(AB) // (DC)**.'],
    },
    {
      niveau: 2,
      enonce: 'Un trapèze isocèle a un angle de 65° à sa grande base. Combien mesure l’autre angle à la grande base (en degrés) ?',
      reponse: { type: 'nombre', valeur: 65 },
      corrige: ['Dans un trapèze isocèle, les angles à une même base ont la même mesure : **65°**.'],
    },
    {
      niveau: 2,
      enonce: 'ABCD est un trapèze de bases [AB] et [DC], et l’angle DAB mesure 70°. Combien mesure l’angle ADC (en degrés) ?',
      reponse: { type: 'nombre', valeur: 110 },
      indice: 'Les bases sont parallèles et (AD) est une sécante.',
      corrige: ['(AB) // (DC) et les angles DAB et ADC sont consécutifs le long du côté [AD] : ils sont supplémentaires.', 'On calcule 180 − 70 = 110 : l’angle ADC mesure **110°**.'],
    },
    {
      niveau: 3,
      enonce: 'Un champ a la forme d’un trapèze dont les bases mesurent 80 m et 50 m, et la hauteur 40 m. Calcule son aire en m².',
      reponse: { type: 'nombre', valeur: 2600 },
      corrige: ['A = ((B + b) × h) : 2.', 'On calcule ((80 + 50) × 40) : 2 = 5 200 : 2 = 2 600.', 'Le champ mesure **2 600 m²**.'],
    },
  ],
  questions: [
    {
      question: 'Quelle différence y a-t-il entre un trapèze et un parallélogramme ?',
      reponse: 'Un trapèze a deux côtés opposés parallèles, ses bases. Dans un parallélogramme, les deux paires de côtés opposés sont parallèles.',
    },
    { question: 'Un trapèze isocèle a-t-il un axe de symétrie ?', reponse: 'Oui : la médiatrice de ses bases, qui est la même pour les deux bases.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Trapèze isocèle ou rectangle',
    objectif: 'Reconnaître les trapèzes particuliers en déplaçant leurs sommets.',
    consignes: [
      'Déplace C et D en les gardant à la même hauteur : la figure reste-t-elle un trapèze ?',
      'Rends AD = BC : que dit la planche ?',
      'Place D juste au-dessus de A : que dit la planche ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'quadrilatere', points: { A: [2.5, 1.5], B: [9.5, 1.5], C: [8.5, 6], D: [4.5, 6] } } },
    questions: [
      { question: 'Comment garder (DC) parallèle à (AB) sur la planche ?', reponse: 'En plaçant C et D à la même hauteur du quadrillage, puisque [AB] est horizontal.' },
      { question: 'Comment obtenir un trapèze rectangle ?', reponse: 'En plaçant D à la verticale de A : l’angle en A est alors droit, ainsi que l’angle en D.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Un trapèze a :',
      options: ['deux côtés opposés parallèles', 'quatre angles droits', 'quatre côtés de même longueur', 'des diagonales qui se coupent toujours en leur milieu'],
      correct: 0,
      explication: 'C’est la définition du trapèze.',
    },
    { question: 'Les bases d’un trapèze sont :', options: ['ses côtés parallèles', 'ses diagonales', 'ses côtés non parallèles', 'ses hauteurs'], correct: 0, explication: 'On appelle bases les deux côtés parallèles.' },
    {
      question: 'Dans un trapèze isocèle, les diagonales :',
      options: ['ont la même longueur', 'sont toujours perpendiculaires', 'se coupent en leur milieu', 'sont parallèles'],
      correct: 0,
      explication: 'Elles sont symétriques l’une de l’autre par rapport à l’axe du trapèze.',
    },
    {
      question: 'L’aire d’un trapèze de bases 6 cm et 4 cm et de hauteur 3 cm vaut :',
      options: ['30 cm²', '15 cm²', '72 cm²', '13 cm²'],
      correct: 1,
      explication: 'On calcule ((6 + 4) × 3) : 2 = 15.',
    },
  ],
  references: references('Trapèze', 'mathematique_5e_10'),
};

export default G5;
