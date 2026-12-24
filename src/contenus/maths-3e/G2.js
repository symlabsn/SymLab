// Mathématiques 3e, G2 : Angles inscrits. Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const G2 = {
  ref: 'maths-3e:G2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître un angle inscrit, un angle au centre et l’arc qu’ils interceptent.',
    'Connaître et utiliser la relation entre un angle inscrit et l’angle au centre associé.',
    'Utiliser l’égalité des angles inscrits qui interceptent le même arc.',
    'Calculer des angles et reconnaître un triangle rectangle ou isocèle dans un cercle.',
  ],
  prerequis: ['Cercle : rayon, corde, diamètre, arc.', 'Somme des angles d’un triangle, triangle isocèle.', 'Triangle rectangle inscrit dans un demi-cercle (4e).'],
  cours: [
    {
      titre: '1. Angle au centre, angle inscrit',
      texte: `Soit un cercle $(\\mathcal{C})$ de centre $O$, et $A$, $B$, $M$ trois points de ce cercle.

- L’angle $\\widehat{AOB}$, dont le sommet est le **centre**, est un **angle au centre**.
- L’angle $\\widehat{AMB}$, dont le sommet est **sur le cercle** et dont les côtés recoupent le cercle en $A$ et $B$, est un **angle inscrit**.

Deux conditions sont donc nécessaires pour un angle inscrit : le sommet est sur le cercle, et chaque côté passe par un autre point du cercle.`,
    },
    {
      titre: '2. L’arc intercepté',
      texte: `Les points $A$ et $B$ partagent le cercle en **deux arcs**. L’arc **intercepté** par un angle est celui qui est **à l’intérieur** de l’angle.

L’angle inscrit $\\widehat{AMB}$ intercepte l’arc $AB$ qui **ne contient pas** $M$.

Un angle inscrit et un angle au centre qui interceptent le **même arc** sont dits **associés**.

Quand $M$ est sur le petit arc $AB$, l’angle inscrit intercepte le **grand** arc. L’angle au centre associé est alors plus grand que 180° : il mesure $360° - \\widehat{AOB}$.`,
    },
    {
      titre: '3. Le double et la moitié',
      texte: `**Propriété.** Dans un cercle, un angle au centre mesure le **double** de l’angle inscrit qui intercepte le même arc.

$$\\widehat{AOB} = 2 \\times \\widehat{AMB} \\qquad \\widehat{AMB} = \\frac{\\widehat{AOB}}{2}$$

**Pourquoi ?** Prenons le cas où $O$ est à l’intérieur de l’angle $\\widehat{AMB}$. Les triangles $OAM$ et $OBM$ sont isocèles en $O$, car $OA = OM = OB$. Notons $x$ et $y$ leurs angles en $M$ : $\\widehat{AMB} = x + y$.
- Dans $OAM$ : $\\widehat{AOM} = 180° - 2x$.
- Dans $OBM$ : $\\widehat{BOM} = 180° - 2y$.
- Autour de $O$ : $\\widehat{AOB} = 360° - (180° - 2x) - (180° - 2y) = 2x + 2y = 2(x + y)$.`,
    },
    {
      titre: '4. Deux angles inscrits de même arc',
      texte: `**Propriété.** Deux angles inscrits dans un même cercle qui interceptent le **même arc** ont la **même mesure**.

En effet, chacun mesure la moitié du même angle au centre.

Si $M$ et $N$ sont sur le même arc $AB$, alors $\\widehat{AMB} = \\widehat{ANB}$.

Si $M$ et $N$ sont **de part et d’autre** de la corde $[AB]$, les deux angles sont **supplémentaires** : les deux arcs forment le tour complet, donc $\\widehat{AMB} + \\widehat{ANB} = \\frac{360°}{2} = 180°$.`,
    },
    {
      titre: '5. Cas du diamètre',
      texte: `Si $[AB]$ est un **diamètre**, l’angle au centre $\\widehat{AOB}$ est plat : il mesure 180°. Tout angle inscrit qui intercepte un demi-cercle mesure donc $\\frac{180°}{2} = 90°$.

On retrouve la propriété vue en 4e : si $[AB]$ est un diamètre et $M$ un point du cercle, le triangle $AMB$ est **rectangle en** $M$.

C’est la règle du « point diamétralement opposé » : pour faire apparaître un angle droit, on trace souvent le diamètre issu d’un point de la figure.`,
    },
    {
      titre: '6. Calculer un angle inconnu',
      texte: `$A$, $B$ et $M$ sont sur un cercle de centre $O$, $M$ sur le grand arc $AB$, et $\\widehat{OAB} = 32°$.

- $OA = OB$ : le triangle $AOB$ est **isocèle** en $O$, donc $\\widehat{OBA} = 32°$.
- $\\widehat{AOB} = 180° - 2 \\times 32° = 116°$.
- $\\widehat{AMB}$ et $\\widehat{AOB}$ interceptent le même arc : $\\widehat{AMB} = \\frac{116°}{2} = 58°$.

On remarque que $\\widehat{AMB} + \\widehat{OAB} = 58° + 32° = 90°$ : c’est toujours vrai quand $M$ est sur le grand arc.`,
    },
    {
      titre: '7. Triangles dans un cercle',
      texte: `Le cercle **circonscrit** à un triangle passe par ses trois sommets : les angles du triangle sont alors des angles inscrits.

- Un triangle **équilatéral** a trois angles de 60° : les angles au centre associés mesurent 120°.
- Si deux arcs ont la même mesure, les angles inscrits associés sont égaux : le triangle est **isocèle**.
- Si un angle au centre mesure 60°, alors $OAB$ est **équilatéral** et la corde $AB$ est égale au rayon.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour calculer un angle dans un cercle** :
- repasser l’arc intercepté en couleur ;
- chercher un angle au centre ou un autre angle inscrit qui intercepte **ce même arc** ;
- sinon, chercher un triangle isocèle formé par deux rayons, ou un diamètre ;
- citer la propriété, puis calculer.

**Erreurs fréquentes** :
- oublier de vérifier que le sommet est **sur** le cercle ;
- multiplier au lieu de diviser : l’angle inscrit est le plus **petit** des deux ;
- ne pas voir que $M$ est sur l’autre arc : un angle inscrit peut être obtus ;
- croire que l’angle dépend du rayon : seul l’arc, en degrés, compte.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Angle inscrit', texte: 'Son sommet est sur le cercle et ses côtés recoupent le cercle.' },
    { type: 'definition', titre: 'Angle au centre', texte: 'Son sommet est le centre du cercle.' },
    { type: 'propriete', titre: 'Angles associés', texte: 'L’angle au centre est le double de l’angle inscrit qui intercepte le même arc.' },
    { type: 'propriete', titre: 'Même arc', texte: 'Deux angles inscrits qui interceptent le même arc ont la même mesure.' },
    { type: 'propriete', titre: 'Diamètre', texte: 'Un angle inscrit qui intercepte un demi-cercle est droit.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'L’angle inscrit et l’angle au centre',
      consigne: 'Déplace M sur le cercle. Quel angle change ? Quel angle reste le même ? Compare-les.',
      props: { scene: 'angle-inscrit', options: { centre: true } },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Deux angles inscrits, un seul arc',
      consigne: 'Déplace M et N du même côté, puis fais passer N de l’autre côté de [AB]. Que remarques-tu ?',
      props: { scene: 'angle-inscrit', options: { centre: false, second: true } },
    },
  ],
  exemples: [
    {
      titre: 'Du centre au cercle',
      enonce: 'A, B, C sont sur un cercle de centre O. L’angle AOB mesure 84° et C est sur le grand arc AB. Calcule ACB.',
      etapes: ['ACB est un angle inscrit et AOB un angle au centre : ils interceptent le même petit arc AB.', 'L’angle inscrit est la moitié de l’angle au centre : 84 ÷ 2 = 42.'],
      conclusion: 'L’angle ACB mesure 42°.',
    },
    {
      titre: 'Avec un diamètre',
      enonce: '[AB] est un diamètre d’un cercle, C et D sont deux points du cercle du même côté de [AB]. On sait que BAC = 28°. Calcule ABC, puis BDC.',
      etapes: ['[AB] est un diamètre : le triangle ABC est rectangle en C.', 'ABC = 90° − 28° = 62°.', 'BDC et BAC sont inscrits et interceptent le même arc BC : ils sont égaux.'],
      conclusion: 'ABC mesure 62° et BDC mesure 28°.',
    },
    {
      titre: 'Un angle obtus',
      enonce: 'M est sur le petit arc AB d’un cercle de centre O et AOB mesure 150°. Calcule AMB.',
      etapes: ['M est sur le petit arc : AMB intercepte le grand arc AB.', 'L’angle au centre associé mesure 360° − 150° = 210°.', 'AMB mesure 210° ÷ 2 = 105°.'],
      conclusion: 'L’angle AMB mesure 105° : il est obtus.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Un angle inscrit mesure 38°. Combien mesure l’angle au centre associé, en degrés ?', reponse: { type: 'nombre', valeur: 76 }, corrige: ['38 × 2 = **76**°.'] },
    { niveau: 1, enonce: 'Un angle au centre mesure 130°. Combien mesure un angle inscrit qui intercepte le même arc ?', reponse: { type: 'nombre', valeur: 65 }, corrige: ['130 ÷ 2 = **65**°.'] },
    { niveau: 1, enonce: 'Un angle a son sommet à l’intérieur du cercle, mais pas au centre. Cet angle est :', reponse: { type: 'choix', options: ['un angle inscrit', 'un angle au centre', 'ni l’un ni l’autre', 'toujours droit'], correct: 2 }, corrige: ['Le sommet n’est ni sur le cercle ni au centre : **ni l’un ni l’autre**.'] },
    { niveau: 1, enonce: '[AB] est un diamètre et M est un point du cercle. Combien mesure AMB, en degrés ?', reponse: { type: 'nombre', valeur: 90 }, corrige: ['L’angle au centre est plat : 180 ÷ 2 = **90**°.'] },
    { niveau: 2, enonce: 'A, B, M, N sont sur un cercle, M et N du même côté de [AB]. AMB mesure 47°. Combien mesure ANB ?', reponse: { type: 'nombre', valeur: 47 }, corrige: ['Les deux angles interceptent le même arc AB : ANB mesure **47**°.'] },
    { niveau: 2, enonce: 'Dans un cercle de centre O, OAB mesure 25°. Combien mesure l’angle au centre AOB ?', reponse: { type: 'nombre', valeur: 130 }, indice: 'Quelle est la nature du triangle AOB ?', corrige: ['AOB est isocèle en O.', '180 − 2 × 25 = **130**°.'] },
    { niveau: 2, enonce: 'M est sur le petit arc AB et AOB mesure 110°. Combien mesure AMB ?', reponse: { type: 'nombre', valeur: 125 }, corrige: ['L’arc intercepté mesure 360 − 110 = 250 degrés.', '250 ÷ 2 = **125**°.'] },
    { niveau: 2, enonce: 'ABC est équilatéral, inscrit dans un cercle de centre O. Combien mesure l’angle au centre BOC ?', reponse: { type: 'nombre', valeur: 120 }, corrige: ['BAC mesure 60° et intercepte l’arc BC.', '60 × 2 = **120**°.'] },
    { niveau: 2, enonce: 'A et E sont diamétralement opposés, B est sur le cercle et AEB mesure 30°. Quelle est la nature du triangle AOB ?', reponse: { type: 'choix', options: ['rectangle en O', 'équilatéral', 'isocèle non équilatéral', 'quelconque'], correct: 1 }, corrige: ['AOB = 2 × 30 = 60 degrés et OA = OB.', 'Un triangle isocèle avec un angle de 60° est **équilatéral**.'] },
    { niveau: 3, enonce: 'ABC est inscrit dans un cercle de centre O. BAC mesure 50° et ABC mesure 60°. Combien mesure l’angle au centre AOB ?', reponse: { type: 'nombre', valeur: 140 }, corrige: ['ACB = 180 − 50 − 60 = 70 degrés.', 'AOB intercepte le même arc que ACB : 2 × 70 = **140**°.'] },
    { niveau: 3, enonce: 'E, F, G, H sont sur un cercle de centre O. (EG) et (FH) se coupent en I à l’intérieur du cercle. HOG mesure 96° et EHF mesure 35°. Combien mesure l’angle FIG ?', reponse: { type: 'nombre', valeur: 97 }, indice: 'Calcule deux angles du triangle FGI : IFG et IGF.', corrige: ['HFG intercepte l’arc HG : 96 ÷ 2 = 48 degrés.', 'EGF et EHF interceptent l’arc EF : EGF mesure 35°.', '180 − 48 − 35 = **97**°.'] },
    { niveau: 3, enonce: 'ABCD est un quadrilatère dont les sommets sont, dans cet ordre, sur un cercle. L’angle en A mesure 104°. Combien mesure l’angle en C ?', reponse: { type: 'nombre', valeur: 76 }, corrige: ['Les angles en A et C interceptent les deux arcs BD, qui forment le tour complet.', 'Leur somme est 180° : 180 − 104 = **76**°.'] },
  ],
  questions: [
    { question: 'Comment trouver l’arc intercepté par un angle inscrit ?', reponse: 'C’est l’arc situé à l’intérieur de l’angle. Il ne contient pas le sommet.' },
    { question: 'Deux cercles de rayons différents ont un même angle au centre de 80°. Les angles inscrits associés sont-ils égaux ?', reponse: 'Oui : chacun mesure 40°. La mesure de l’angle ne dépend pas du rayon.' },
    { question: 'Pourquoi le triangle AOB est-il toujours isocèle quand A et B sont sur le cercle de centre O ?', reponse: 'Parce que OA et OB sont deux rayons du même cercle.' },
    { question: 'Comment tracer un angle droit avec un cercle, sans équerre ?', reponse: 'On trace un diamètre [AB], on prend un point M du cercle : l’angle AMB est droit.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Retrouver un centre perdu',
    objectif: 'Retrouver le centre d’un cercle avec une équerre ou une feuille de papier.',
    consignes: ['Trace un cercle avec un couvercle, sans marquer son centre.', 'Pose le coin d’une feuille sur le cercle : ses deux bords coupent le cercle en deux points. Relie-les.', 'Recommence avec un autre point du cercle. Marque le point d’intersection des deux segments.'],
    visualisation: { widget: 'planche-geometrie', titre: 'Le coin de la feuille', props: { scene: 'angle-inscrit', options: { diametre: true } } },
    questions: [
      { question: 'Pourquoi chaque segment est-il un diamètre ?', reponse: 'L’angle inscrit est droit, donc l’angle au centre associé est plat : les deux points sont diamétralement opposés.' },
      { question: 'Pourquoi l’intersection est-elle le centre ?', reponse: 'Le centre appartient à tous les diamètres ; deux diamètres différents se coupent donc au centre.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Le sommet d’un angle inscrit est :', options: ['au centre du cercle', 'sur le cercle', 'à l’extérieur du cercle', 'n’importe où'], correct: 1, explication: 'Et ses côtés recoupent le cercle.' },
    { question: 'Un angle au centre de 72° est associé à un angle inscrit de :', options: ['144°', '72°', '36°', '18°'], correct: 2, explication: '72 ÷ 2 = 36.' },
    { question: 'Deux angles inscrits interceptent le même arc. Ils sont :', options: ['égaux', 'complémentaires', 'l’un double de l’autre', 'toujours droits'], correct: 0, explication: 'Chacun est la moitié du même angle au centre.' },
    { question: '[AB] est un diamètre, M sur le cercle, MAB = 40°. Alors MBA mesure :', options: ['40°', '50°', '80°', '90°'], correct: 1, explication: 'AMB est rectangle en M : 90 − 40 = 50.' },
    { question: 'M est sur le petit arc AB et AOB = 60°. AMB mesure :', options: ['30°', '120°', '150°', '300°'], correct: 2, explication: 'L’arc intercepté mesure 300° et sa moitié 150°.' },
  ],
  references: references('Angles inscrits'),
};

export default G2;
