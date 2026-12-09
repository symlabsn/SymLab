// Mathématiques 5e, G2 : Angles.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G2 = {
  ref: 'maths-5e:G2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître des angles adjacents, complémentaires, supplémentaires et opposés par le sommet.',
    'Reconnaître les angles alternes-internes, alternes-externes et correspondants formés par deux droites et une sécante.',
    'Utiliser ces angles pour calculer des mesures et pour savoir si deux droites sont parallèles.',
  ],
  prerequis: ['Mesurer et tracer un angle au rapporteur ; nature d’un angle (6e).', 'Symétrie centrale (chapitre G1).'],
  cours: [
    {
      titre: '1. Angles adjacents',
      texte: `Deux angles sont **adjacents** quand ils ont le même sommet, un côté commun, et qu’ils sont situés de part et d’autre de ce côté commun.

Deux angles qui ont le même sommet mais qui se recouvrent ne sont pas adjacents.`,
    },
    {
      titre: '2. Angles complémentaires et supplémentaires',
      texte: `- Deux angles sont **complémentaires** quand la somme de leurs mesures vaut 90° : 35° + 55° = 90°.
- Deux angles sont **supplémentaires** quand la somme de leurs mesures vaut 180° : 130° + 50° = 180°.

Ces mots parlent des mesures : les deux angles n’ont pas besoin d’être adjacents. Quand deux angles adjacents sont supplémentaires, leurs côtés non communs sont dans le prolongement l’un de l’autre : ils forment un angle plat.`,
    },
    {
      titre: '3. Angles opposés par le sommet',
      texte: `Deux droites sécantes en O forment quatre angles. Deux angles qui ont le même sommet O et dont les côtés sont dans le prolongement l’un de l’autre sont **opposés par le sommet**.

**Deux angles opposés par le sommet ont la même mesure** : l’un est le symétrique de l’autre par rapport à O. Deux angles voisins sont supplémentaires. Si l’un des angles mesure 62°, les quatre angles mesurent 62°, 118°, 62° et 118°.`,
    },
    {
      titre: '4. Deux droites coupées par une sécante',
      texte: `Deux droites (d₁) et (d₂) sont coupées par une troisième droite (Δ), la **sécante**, en I et en J.
- Deux angles **alternes-internes** sont de part et d’autre de la sécante, entre les deux droites.
- Deux angles **alternes-externes** sont de part et d’autre de la sécante, à l’extérieur des deux droites.
- Deux angles **correspondants** sont du même côté de la sécante, à la même place par rapport à chaque droite.

**Propriété** : si (d₁) et (d₂) sont parallèles, deux angles alternes-internes (ou alternes-externes, ou correspondants) ont la même mesure.

**Réciproque** : si deux angles alternes-internes (ou correspondants) ont la même mesure, alors les droites (d₁) et (d₂) sont parallèles. Et s’ils n’ont pas la même mesure, les droites ne sont pas parallèles.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Complémentaires et supplémentaires', texte: 'Deux angles complémentaires ont des mesures dont la somme vaut 90° ; supplémentaires, 180°.' },
    { type: 'propriete', titre: 'Opposés par le sommet', texte: 'Deux angles opposés par le sommet ont la même mesure.' },
    { type: 'propriete', titre: 'Droites parallèles', texte: 'Deux droites parallèles coupées par une sécante forment des angles alternes-internes, alternes-externes et correspondants de même mesure.' },
    { type: 'propriete', titre: 'Réciproque', texte: 'Si deux angles alternes-internes ou correspondants ont la même mesure, les deux droites sont parallèles.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Deux droites parallèles et une sécante',
      consigne: 'Choisis une paire d’angles. Déplace C ou D pour que (d₂) ne soit plus parallèle à (d₁) : les deux angles restent-ils égaux ?',
      props: { scene: 'angles-paralleles' },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Deux droites qui ne sont pas parallèles',
      consigne: 'Ici, (d₁) et (d₂) se coupent hors de la planche : compare les deux angles marqués, puis rends les droites parallèles.',
      props: { scene: 'angles-paralleles', points: { C: [1, 5], D: [11, 7.5] } },
    },
  ],
  exemples: [
    {
      titre: 'Les quatre angles de deux droites sécantes',
      enonce: 'Deux droites sécantes en O forment un angle de 62°. Quelles sont les mesures des trois autres angles ?',
      etapes: ['Un angle voisin est supplémentaire : 180° − 62° = 118°.', 'Les angles opposés par le sommet ont la même mesure : 62° et 118°.'],
      conclusion: 'Les quatre angles mesurent **62°, 118°, 62° et 118°**.',
    },
    {
      titre: 'Prouver que deux droites sont parallèles',
      enonce: 'Deux droites (d₁) et (d₂) sont coupées par une sécante. Deux angles alternes-internes mesurent tous les deux 47°. Que peut-on conclure ?',
      etapes: ['Les deux angles alternes-internes ont la même mesure.', 'D’après la réciproque de la propriété des angles alternes-internes, les droites sont parallèles.'],
      conclusion: '**(d₁) // (d₂)**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle est la mesure du complémentaire d’un angle de 27° (en degrés) ?',
      reponse: { type: 'nombre', valeur: 63 },
      corrige: ['Deux angles complémentaires ont pour somme 90°.', 'On calcule 90 − 27 = 63 : le complémentaire mesure **63°**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est la mesure du supplémentaire d’un angle de 112° (en degrés) ?',
      reponse: { type: 'nombre', valeur: 68 },
      corrige: ['Deux angles supplémentaires ont pour somme 180°.', 'On calcule 180 − 112 = 68 : le supplémentaire mesure **68°**.'],
    },
    {
      niveau: 2,
      enonce: 'Deux droites sécantes forment un angle de 75°. Quelle est la mesure de l’angle qui lui est opposé par le sommet (en degrés) ?',
      reponse: { type: 'nombre', valeur: 75 },
      corrige: ['Deux angles opposés par le sommet ont la même mesure : **75°**.'],
    },
    {
      niveau: 2,
      enonce: 'Deux droites parallèles sont coupées par une sécante. Un angle alterne-interne mesure 128°. Combien mesure l’autre angle alterne-interne (en degrés) ?',
      reponse: { type: 'nombre', valeur: 128 },
      corrige: ['Les droites sont parallèles : les angles alternes-internes ont la même mesure, **128°**.'],
    },
    {
      niveau: 3,
      enonce: 'Deux droites sont coupées par une sécante. Deux angles correspondants mesurent 72° et 70°. Les droites sont-elles parallèles ? Réponds par oui ou non.',
      reponse: { type: 'texte', attendu: ['non'] },
      indice: 'Si les droites étaient parallèles, que pourrait-on dire des angles correspondants ?',
      corrige: ['Si les droites étaient parallèles, les angles correspondants auraient la même mesure.', 'Ici 72° et 70° sont différents : les droites ne sont **pas** parallèles.'],
    },
  ],
  questions: [
    {
      question: 'Deux angles complémentaires sont-ils forcément adjacents ?',
      reponse: 'Non. « Complémentaires » veut seulement dire que la somme de leurs mesures vaut 90°, où qu’ils soient placés.',
    },
    {
      question: 'Pourquoi deux angles opposés par le sommet ont-ils la même mesure ?',
      reponse: 'L’un est le symétrique de l’autre par rapport au sommet commun, et la symétrie centrale conserve les angles. On peut aussi remarquer qu’ils ont le même supplémentaire.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Parallèles et angles égaux',
    objectif: 'Découvrir que les angles alternes-internes et correspondants sont égaux exactement quand les droites sont parallèles.',
    consignes: [
      'Avec « Alternes-internes », déplace D pour que (d₁) et (d₂) ne soient plus parallèles : les deux angles restent-ils égaux ?',
      'Remets les droites parallèles (même inclinaison sur le quadrillage) : que remarques-tu ?',
      'Recommence avec « Correspondants » puis « Alternes-externes ».',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'angles-paralleles' } },
    questions: [
      { question: 'Quand les deux angles alternes-internes ont-ils la même mesure ?', reponse: 'Quand (d₁) et (d₂) sont parallèles.' },
      { question: 'Que peux-tu conclure quand les deux angles sont différents ?', reponse: 'Les droites (d₁) et (d₂) ne sont pas parallèles.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les angles se travaillent sur la planche de géométrie de la partie 6, avec les droites et la sécante à déplacer : une scène 3D n’aiderait pas davantage.',
  quiz: [
    { question: 'Deux angles supplémentaires ont des mesures dont la somme vaut :', options: ['90°', '180°', '360°', '45°'], correct: 1, explication: 'Supplémentaires : la somme vaut 180°.' },
    { question: 'Deux angles opposés par le sommet :', options: ['ont la même mesure', 'sont complémentaires', 'sont toujours supplémentaires', 'sont adjacents'], correct: 0, explication: 'Ils sont symétriques par rapport au sommet commun.' },
    {
      question: 'Deux droites parallèles coupées par une sécante forment des angles correspondants qui :',
      options: ['sont supplémentaires', 'ont la même mesure', 'sont complémentaires', 'n’ont aucun lien'],
      correct: 1,
      explication: 'C’est la propriété des angles correspondants.',
    },
    { question: 'Un angle mesure 40°. Son complémentaire mesure :', options: ['140°', '50°', '60°', '320°'], correct: 1, explication: 'On calcule 90° − 40° = 50°.' },
  ],
  references: references('Angles', 'mathematique_5e_7'),
};

export default G2;
