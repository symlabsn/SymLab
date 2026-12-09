// Mathématiques 5e, G3 : Parallélogramme.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G3 = {
  ref: 'maths-5e:G3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître la définition et les propriétés du parallélogramme : côtés, angles, diagonales, centre de symétrie.',
    'Démontrer qu’un quadrilatère est un parallélogramme à l’aide d’une propriété caractéristique.',
    'Construire un parallélogramme à partir de trois sommets, de deux côtés et d’un angle, ou de ses diagonales.',
    'Calculer le périmètre et l’aire d’un parallélogramme.',
  ],
  prerequis: ['Symétrie centrale (chapitre G1).', 'Angles formés par des parallèles et une sécante (chapitre G2).'],
  cours: [
    {
      titre: '1. Définition',
      texte: `Un **parallélogramme** est un quadrilatère dont les côtés opposés sont parallèles deux à deux : ABCD est un parallélogramme quand (AB) // (DC) et (AD) // (BC).

On nomme ses sommets dans l’ordre, en tournant autour de la figure.`,
    },
    {
      titre: '2. Propriétés',
      texte: `Dans un parallélogramme :
- les côtés opposés ont la **même longueur** : AB = DC et AD = BC ;
- les angles opposés ont la **même mesure**, et deux angles consécutifs sont **supplémentaires** ;
- les **diagonales se coupent en leur milieu** ;
- le point d’intersection des diagonales est le **centre de symétrie** du parallélogramme.`,
    },
    {
      titre: '3. Reconnaître un parallélogramme',
      texte: `Un quadrilatère non croisé est un parallélogramme si l’une de ces conditions est vraie :
- ses côtés opposés sont parallèles deux à deux (définition) ;
- ses **diagonales ont le même milieu** ;
- ses côtés opposés ont la **même longueur** deux à deux ;
- deux de ses côtés opposés sont **parallèles et de même longueur**.

Attention : deux côtés opposés parallèles ne suffisent pas (c’est le cas d’un trapèze).`,
    },
    {
      titre: '4. Constructions, périmètre et aire',
      texte: `Pour compléter un parallélogramme ABCD dont on connaît A, B et C : on trace le milieu O de [AC], puis le symétrique D de B par rapport à O. On peut aussi tracer la parallèle à (BC) passant par A et la parallèle à (AB) passant par C : elles se coupent en D.

- **Périmètre** : P = 2 × (AB + BC).
- **Aire** : A = base × hauteur, où la hauteur est la distance entre la base et le côté opposé.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Parallélogramme', texte: 'Quadrilatère dont les côtés opposés sont parallèles deux à deux.' },
    { type: 'propriete', titre: 'Propriétés', texte: 'Côtés opposés de même longueur, angles opposés de même mesure, diagonales qui se coupent en leur milieu, centre de symétrie.' },
    { type: 'methode', titre: 'Démontrer', texte: 'Diagonales de même milieu, ou côtés opposés égaux deux à deux, ou deux côtés opposés parallèles et égaux.' },
    { type: 'formule', titre: 'Périmètre et aire', texte: 'P = 2 × (AB + BC) ; A = base × hauteur.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Un parallélogramme qui se déforme',
      consigne: 'Déplace A, B ou C : D se place pour que ABCD reste un parallélogramme. Observe les longueurs égales, les angles et les diagonales.',
      props: { scene: 'parallelogramme' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer les angles',
      enonce: 'ABCD est un parallélogramme et l’angle DAB mesure 70°. Calcule les autres angles.',
      etapes: ['Deux angles consécutifs sont supplémentaires : l’angle ABC mesure 180° − 70° = 110°.', 'Les angles opposés ont la même mesure : BCD mesure 70° et CDA mesure 110°.'],
      conclusion: 'Les angles mesurent **70°, 110°, 70° et 110°**.',
    },
    {
      titre: 'Démontrer qu’un quadrilatère est un parallélogramme',
      enonce: 'Les diagonales [EG] et [FH] du quadrilatère EFGH se coupent en leur milieu K. Quelle est la nature de EFGH ?',
      etapes: ['K est le milieu de [EG] et de [FH] : les diagonales ont le même milieu.', 'Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.'],
      conclusion: '**EFGH est un parallélogramme** de centre K.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'ABCD est un parallélogramme avec AB = 7 cm. Combien mesure CD (en cm) ?',
      reponse: { type: 'nombre', valeur: 7 },
      corrige: ['Les côtés opposés d’un parallélogramme ont la même longueur : CD = AB = **7 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'ABCD est un parallélogramme de centre O, avec AC = 10 cm. Combien mesure OA (en cm) ?',
      reponse: { type: 'nombre', valeur: 5 },
      corrige: ['Les diagonales se coupent en leur milieu : O est le milieu de [AC].', 'OA = 10 : 2 = 5, soit **5 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans le parallélogramme ABCD, l’angle ABC mesure 115°. Combien mesure l’angle BCD (en degrés) ?',
      reponse: { type: 'nombre', valeur: 65 },
      corrige: ['Les angles ABC et BCD sont consécutifs : ils sont supplémentaires.', 'On calcule 180 − 115 = 65 : l’angle BCD mesure **65°**.'],
    },
    {
      niveau: 2,
      enonce: 'Un parallélogramme a des côtés de 6 cm et de 4,5 cm. Calcule son périmètre (en cm).',
      reponse: { type: 'nombre', valeur: 21 },
      corrige: ['P = 2 × (6 + 4,5) = 2 × 10,5 = 21.', 'Le périmètre est **21 cm**.'],
    },
    {
      niveau: 3,
      enonce: 'Un parallélogramme a un côté de 8 cm, et la hauteur relative à ce côté mesure 3,5 cm. Calcule son aire (en cm²).',
      reponse: { type: 'nombre', valeur: 28 },
      indice: 'Aire = base × hauteur.',
      corrige: ['On calcule 8 × 3,5 = 28.', 'L’aire est **28 cm²**.'],
    },
  ],
  questions: [
    {
      question: 'Un quadrilatère qui a deux côtés opposés parallèles est-il un parallélogramme ?',
      reponse: 'Pas forcément : c’est peut-être seulement un trapèze. Il faut que les deux paires de côtés opposés soient parallèles, ou que deux côtés opposés soient parallèles et de même longueur.',
    },
    {
      question: 'Pourquoi le point d’intersection des diagonales est-il un centre de symétrie ?',
      reponse: 'Il est le milieu de [AC] et de [BD] : A et C sont symétriques par rapport à lui, de même que B et D. La symétrie envoie donc le parallélogramme sur lui-même.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Ce qui ne change pas',
    objectif: 'Observer les propriétés qui restent vraies quand le parallélogramme se déforme.',
    consignes: [
      'Déplace A, B ou C : quelles longueurs restent égales dans le tableau ?',
      'Compare IA et IC, puis IB et ID.',
      'Rends l’angle ABC droit : que dit la planche ?',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'parallelogramme' } },
    questions: [
      { question: 'Que peut-on dire des diagonales ?', reponse: 'Elles se coupent en leur milieu I : IA = IC et IB = ID.' },
      { question: 'Que devient un parallélogramme qui a un angle droit ?', reponse: 'Un rectangle : ses angles consécutifs étant supplémentaires, ses quatre angles sont droits.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le parallélogramme se travaille sur la planche de géométrie de la partie 6, où la figure se déforme en gardant ses propriétés : une scène 3D n’aiderait pas davantage.',
  quiz: [
    {
      question: 'Dans un parallélogramme, les diagonales :',
      options: ['ont toujours la même longueur', 'se coupent en leur milieu', 'sont toujours perpendiculaires', 'ne se coupent pas'],
      correct: 1,
      explication: 'C’est vrai dans tout parallélogramme ; les deux autres propriétés ne sont vraies que pour certains.',
    },
    { question: 'Deux angles consécutifs d’un parallélogramme sont :', options: ['égaux', 'supplémentaires', 'complémentaires', 'droits'], correct: 1, explication: 'Leur somme vaut 180°.' },
    { question: 'Un quadrilatère dont les diagonales ont le même milieu est :', options: ['un trapèze', 'un parallélogramme', 'toujours un carré', 'un triangle'], correct: 1, explication: 'C’est une propriété caractéristique du parallélogramme.' },
    { question: 'Un parallélogramme a des côtés de 5 cm et 3 cm. Son périmètre est :', options: ['8 cm', '15 cm', '16 cm', '30 cm'], correct: 2, explication: 'On calcule 2 × (5 + 3) = 16.' },
  ],
  references: references('Parallélogramme', 'mathematique_5e_8'),
};

export default G3;
