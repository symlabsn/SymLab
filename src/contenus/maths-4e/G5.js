// Mathématiques 4e, G5 : Translations et vecteurs.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 4e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const G5 = {
  ref: 'maths-4e:G5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Construire l’image d’un point et d’une figure par une translation.',
    'Connaître la notion de vecteur : direction, sens, longueur ; reconnaître deux vecteurs égaux.',
    'Relier l’égalité de deux vecteurs au parallélogramme et au milieu d’un segment.',
    'Utiliser les propriétés de conservation de la translation et additionner deux vecteurs (relation de Chasles).',
  ],
  prerequis: ['Parallélogramme : diagonales qui se coupent en leur milieu (5e).', 'Droites parallèles ; symétries axiale et centrale.'],
  cours: [
    {
      titre: '1. Translation',
      texte: `Soit A et B deux points distincts. La **translation qui transforme A en B** fait glisser chaque point du plan :
- dans la **direction** de la droite (AB),
- dans le **sens** de A vers B,
- d’une **longueur** égale à AB.

L’image M′ d’un point M est le point tel que **ABM′M soit un parallélogramme** (éventuellement aplati quand M est sur la droite (AB)).

Construction : on trace la parallèle à (AB) passant par M et on reporte la longueur AB dans le sens de A vers B ; ou on construit le parallélogramme ABM′M à la règle et au compas.`,
    },
    {
      titre: '2. Vecteurs',
      texte: `La translation qui transforme A en B est associée au **vecteur** $\\overrightarrow{AB}$, représenté par une flèche de A vers B. Un vecteur est défini par sa **direction**, son **sens** et sa **longueur**.

Deux vecteurs sont **égaux** quand ils ont la même direction, le même sens et la même longueur : $\\overrightarrow{AB} = \\overrightarrow{CD}$.

**Propriété** : $\\overrightarrow{AB} = \\overrightarrow{DC}$ si et seulement si ABCD est un parallélogramme (éventuellement aplati).

**Milieu** : I est le milieu de [AB] si et seulement si $\\overrightarrow{AI} = \\overrightarrow{IB}$.

Le vecteur $\\overrightarrow{BA}$ est l’**opposé** de $\\overrightarrow{AB}$ : même direction, même longueur, sens contraire.`,
    },
    {
      titre: '3. Ce que conserve une translation',
      texte: `Une translation conserve :
- les **longueurs** (M′N′ = MN) et les **aires** ;
- les **angles** ;
- l’**alignement** ;
- le **parallélisme** : l’image d’une droite est une droite qui lui est parallèle.

L’image d’un cercle est un cercle de même rayon ; son centre est l’image du centre.`,
    },
    {
      titre: '4. Somme de deux vecteurs',
      texte: `Enchaîner la translation de vecteur $\\overrightarrow{AB}$ puis celle de vecteur $\\overrightarrow{BC}$ revient à faire la translation de vecteur $\\overrightarrow{AC}$. On écrit :

$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ (**relation de Chasles**).

Pour additionner deux vecteurs quelconques, on les place « bout à bout » : l’origine du second à l’extrémité du premier. On peut aussi utiliser la **règle du parallélogramme** : si ABDC est un parallélogramme, alors $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD}$.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Translation', texte: 'L’image de M par la translation qui transforme A en B est le point M′ tel que ABM′M soit un parallélogramme.' },
    { type: 'definition', titre: 'Vecteurs égaux', texte: 'Même direction, même sens, même longueur. AB = DC (en vecteurs) équivaut à : ABCD est un parallélogramme.' },
    { type: 'propriete', titre: 'Conservation', texte: 'Une translation conserve les longueurs, les angles, les aires, l’alignement et le parallélisme.' },
    { type: 'formule', titre: 'Relation de Chasles', texte: 'Vecteur AB + vecteur BC = vecteur AC.' },
  ],
  visualisations: [
    {
      widget: 'planche-geometrie',
      titre: 'Faire glisser un triangle',
      consigne: 'Déplace A ou B pour changer le vecteur, puis le triangle MNP. Compare AB et MM′, et affiche le parallélogramme ABM′M.',
      props: { scene: 'translation' },
    },
  ],
  exemples: [
    {
      titre: 'Construire une image par translation',
      enonce: 'Construis l’image du segment [EF] par la translation qui transforme A en B.',
      etapes: [
        'On construit E′ tel que ABE′E soit un parallélogramme : E′ est sur la parallèle à (AB) passant par E, avec EE′ = AB, dans le sens de A vers B.',
        'On construit F′ de la même façon.',
        'L’image de [EF] est [E′F′] : E′F′ = EF et (E′F′) // (EF).',
      ],
      conclusion: 'Les vecteurs AB, EE′ et FF′ sont égaux.',
    },
    {
      titre: 'Utiliser la relation de Chasles',
      enonce: 'Simplifie la somme de vecteurs MN + NP + PQ.',
      etapes: ['Chasles : $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$.', 'Puis $\\overrightarrow{MP} + \\overrightarrow{PQ} = \\overrightarrow{MQ}$.'],
      conclusion: 'La somme est le vecteur MQ.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Par la translation qui transforme A en B, M a pour image M′. On sait que AB = 6,5 cm. Combien mesure MM′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 6.5 },
      corrige: ['Les vecteurs AB et MM′ sont égaux, donc ils ont la même longueur : MM′ = **6,5 cm**.'],
    },
    {
      niveau: 1,
      enonce: 'Si ABCD est un parallélogramme, quel vecteur est égal au vecteur AB ?',
      reponse: { type: 'choix', options: ['vecteur CD', 'vecteur DC', 'vecteur BC', 'vecteur AD'], correct: 1 },
      corrige: ['Dans le parallélogramme ABCD, [AB] et [DC] sont parallèles, de même longueur et parcourus dans le même sens : **vecteur AB = vecteur DC**.'],
    },
    {
      niveau: 2,
      enonce: 'Un segment [EF] de 4,2 cm a pour image [E′F′] par une translation. Combien mesure E′F′ (en cm) ?',
      reponse: { type: 'nombre', valeur: 4.2 },
      corrige: ['Une translation conserve les longueurs : E′F′ = **4,2 cm**.'],
    },
    {
      niveau: 2,
      enonce: 'Simplifie la somme de vecteurs AB + BC + CA. Quel est le résultat ?',
      reponse: { type: 'choix', options: ['le vecteur AC', 'le vecteur nul', 'le vecteur BA', 'le vecteur AB'], correct: 1 },
      corrige: ['AB + BC = AC, puis AC + CA = AA.', 'Le vecteur AA est le **vecteur nul** : on revient au point de départ.'],
    },
    {
      niveau: 3,
      enonce: 'I est le milieu de [AB]. Par la translation de vecteur AI, quelle est l’image du point I ?',
      reponse: { type: 'choix', options: ['A', 'I', 'B', 'le milieu de [AI]'], correct: 2 },
      indice: 'Compare les vecteurs AI et IB.',
      corrige: ['I est le milieu de [AB], donc le vecteur AI est égal au vecteur IB.', 'L’image de I est le point I′ tel que le vecteur II′ soit égal au vecteur AI, donc au vecteur IB : I′ = **B**.'],
    },
  ],
  questions: [
    {
      question: 'Quelle différence entre le segment [AB] et le vecteur AB ?',
      reponse: 'Le segment [AB] n’a pas de sens : c’est un ensemble de points. Le vecteur AB a une direction, un sens (de A vers B) et une longueur ; il peut être représenté à n’importe quel endroit du plan.',
    },
    {
      question: 'Une translation peut-elle avoir un point qui ne bouge pas ?',
      reponse: 'Non, sauf si le vecteur est nul : tous les points glissent de la même longueur, dans la même direction et le même sens.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Le parallélogramme caché',
    objectif: 'Voir le lien entre translation, vecteurs égaux et parallélogramme.',
    consignes: [
      'Affiche le parallélogramme ABM′M.',
      'Place M sur la droite (AB) : que devient le parallélogramme ?',
      'Compare les angles MNP et M′N′P′ dans le tableau.',
    ],
    visualisation: { widget: 'planche-geometrie', titre: 'Ta planche', props: { scene: 'translation', options: { parallelogramme: true } } },
    questions: [
      { question: 'Que vaut MM′ par rapport à AB ?', reponse: 'MM′ = AB : les vecteurs AB et MM′ sont égaux.' },
      { question: 'Pourquoi les angles MNP et M′N′P′ sont-ils égaux ?', reponse: 'Une translation conserve les angles.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Deux vecteurs égaux ont :',
      options: ['la même origine', 'même direction, même sens et même longueur', 'seulement la même longueur', 'des sens contraires'],
      correct: 1,
      explication: 'C’est la définition de deux vecteurs égaux.',
    },
    {
      question: 'L’image d’une droite par une translation est :',
      options: ['une droite perpendiculaire', 'une droite parallèle', 'un cercle', 'un point'],
      correct: 1,
      explication: 'La translation conserve les directions.',
    },
    {
      question: 'Vecteur AB + vecteur BC est égal à :',
      options: ['vecteur AC', 'vecteur CA', 'vecteur BA', 'vecteur nul'],
      correct: 0,
      explication: 'C’est la relation de Chasles.',
    },
  ],
  references: references('Translations et vecteurs', 'G5'),
};

export default G5;
