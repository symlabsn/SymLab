// Mathématiques 5e, A2 : Multiples et diviseurs.
// Contenu original SymLab (brouillon) ; notions vérifiées sur la page ADEM 5e du chapitre,
// sans en reprendre les textes ni les exercices. À relire par un enseignant.
import { REDACTION, references } from './commun.js';

const A2 = {
  ref: 'maths-5e:A2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître des multiples et des diviseurs et utiliser la division euclidienne.',
    'Justifier qu’un nombre est divisible par 2, 3, 4, 5, 9 ou 10.',
    'Reconnaître un nombre premier et décomposer un entier en produit de facteurs premiers.',
    'Calculer le PGCD et le PPCM de deux entiers et les utiliser dans des problèmes.',
  ],
  prerequis: ['Tables de multiplication et division posée (6e).', 'Puissances (chapitre A1).'],
  cours: [
    {
      titre: '1. Multiples, diviseurs et division euclidienne',
      texte: `Si $a = b \\times q$ avec des entiers naturels, on dit que $a$ est un **multiple** de $b$ (et de $q$), et que $b$ est un **diviseur** de $a$ : « $b$ divise $a$ ». Par exemple, comme 84 = 12 × 7, le nombre 84 est un multiple de 12 et 12 divise 84.

- 0 est un multiple de tout entier ; 1 divise tout entier ; tout entier est à la fois multiple et diviseur de lui-même.

La **division euclidienne** de $a$ par $b$ (avec $b$ non nul) donne un quotient $q$ et un reste $r$ plus petit que $b$ : $a = b \\times q + r$. Par exemple 85 = 12 × 7 + 1. Le nombre $b$ divise $a$ quand le reste est 0.`,
    },
    {
      titre: '2. Critères de divisibilité',
      texte: `Un entier est divisible :
- par **2** si son chiffre des unités est 0, 2, 4, 6 ou 8 ;
- par **5** si son chiffre des unités est 0 ou 5 ; par **10** s’il est 0 ;
- par **3** si la somme de ses chiffres est un multiple de 3 ; par **9** si elle est un multiple de 9 ;
- par **4** si le nombre formé par ses deux derniers chiffres est un multiple de 4.

Exemple : 1 260 se termine par 0, il est divisible par 2, 5 et 10. La somme de ses chiffres vaut 1 + 2 + 6 + 0 = 9, il est divisible par 3 et par 9. Enfin 60 = 4 × 15, il est divisible par 4.`,
    },
    {
      titre: '3. Nombres premiers',
      texte: `Un **nombre premier** est un entier qui a exactement deux diviseurs : 1 et lui-même. 1 n’est pas premier (il n’a qu’un diviseur).

Les nombres premiers inférieurs à 30 sont 2, 3, 5, 7, 11, 13, 17, 19, 23 et 29. Le **crible d’Ératosthène** permet de les trouver : on barre 1, puis les multiples de 2, de 3, de 5, de 7… (sauf ces nombres eux-mêmes) ; les nombres qui restent sont premiers.

Tout entier supérieur à 1 se **décompose en produit de facteurs premiers**. On le divise par 2 tant que c’est possible, puis par 3, par 5, par 7… Par exemple 360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5.`,
    },
    {
      titre: '4. PGCD et PPCM',
      texte: `Le **PGCD** de deux entiers est leur plus grand diviseur commun. Le **PPCM** est leur plus petit multiple commun non nul.

Avec les décompositions : 84 = 2² × 3 × 7 et 36 = 2² × 3².
- PGCD : on prend les facteurs communs, chacun avec son **plus petit** exposant : 2² × 3 = 12.
- PPCM : on prend tous les facteurs, chacun avec son **plus grand** exposant : 2² × 3² × 7 = 252.

On peut vérifier que 12 × 252 = 3 024 et 84 × 36 = 3 024 : pour deux entiers, le produit du PGCD et du PPCM est égal au produit des deux nombres.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Multiple et diviseur', texte: 'Si $a = b \\times q$, $a$ est un multiple de $b$ et $b$ est un diviseur de $a$ : le reste de la division euclidienne de $a$ par $b$ est 0.' },
    { type: 'regle', titre: 'Critères de divisibilité', texte: 'Par 2, 5 ou 10 : on regarde le chiffre des unités. Par 3 ou 9 : la somme des chiffres. Par 4 : le nombre formé par les deux derniers chiffres.' },
    { type: 'definition', titre: 'Nombre premier', texte: 'Un nombre premier a exactement deux diviseurs, 1 et lui-même. Tout entier supérieur à 1 se décompose en produit de facteurs premiers.' },
    { type: 'methode', titre: 'PGCD et PPCM', texte: 'On décompose les deux nombres. PGCD : facteurs communs au plus petit exposant. PPCM : tous les facteurs au plus grand exposant.' },
  ],
  visualisations: [
    {
      widget: 'diviseurs',
      titre: 'Les diviseurs par paires',
      consigne: 'Change le nombre : chaque paire de diviseurs est une façon de ranger les jetons en rectangle. Regarde aussi pourquoi chaque critère de divisibilité est vérifié ou non.',
      props: { mode: 'diviseurs', nombre: 84 },
    },
    {
      widget: 'diviseurs',
      titre: 'Le crible d’Ératosthène',
      consigne: 'Barre les multiples de 2, puis de 3, de 5 et de 7. Les nombres qui restent sont premiers.',
      props: { mode: 'crible' },
    },
  ],
  exemples: [
    {
      titre: 'Décomposer en facteurs premiers',
      enonce: 'Décompose 180 en produit de facteurs premiers.',
      etapes: ['On divise par 2 : 180 : 2 = 90, puis 90 : 2 = 45.', '45 n’est plus pair. On divise par 3 : 45 : 3 = 15, puis 15 : 3 = 5.', '5 est premier : 5 : 5 = 1, on s’arrête.'],
      conclusion: '180 = 2 × 2 × 3 × 3 × 5 = **2² × 3² × 5**.',
    },
    {
      titre: 'Un problème de PGCD',
      enonce: 'Une commerçante a 24 mangues et 36 oranges. Elle veut faire le plus grand nombre de sachets identiques, en utilisant tous les fruits. Combien de sachets fait-elle et que contient chacun ?',
      etapes: [
        'Le nombre de sachets doit diviser 24 et 36 : on cherche leur PGCD.',
        '24 = 2³ × 3 et 36 = 2² × 3². PGCD : 2² × 3 = 12.',
        'Chaque sachet contient 24 : 12 = 2 mangues et 36 : 12 = 3 oranges.',
      ],
      conclusion: 'Elle fait **12 sachets** de 2 mangues et 3 oranges.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le nombre 4 725 est-il divisible par 9 ? Réponds par oui ou non.',
      reponse: { type: 'texte', attendu: ['oui'] },
      corrige: ['Somme des chiffres : 4 + 7 + 2 + 5 = 18, un multiple de 9.', 'Donc **oui**. En effet, 9 × 525 = 4 725.'],
    },
    {
      niveau: 1,
      enonce: 'Quel est le reste de la division euclidienne de 100 par 7 ?',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['7 × 14 = 98 et 100 − 98 = 2.', 'Donc 100 = 7 × 14 + 2. Le reste est **2**, plus petit que 7.'],
    },
    {
      niveau: 2,
      enonce: 'Décompose 126 en produit de facteurs premiers. Quel est l’exposant du facteur 3 ?',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['126 : 2 = 63 ; 63 : 3 = 21 ; 21 : 3 = 7 ; 7 est premier.', 'Donc 126 = 2 × 3 × 3 × 7 = 2 × 3² × 7. L’exposant de 3 est **2**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule le PGCD de 48 et 60.',
      reponse: { type: 'nombre', valeur: 12 },
      indice: 'Décompose 48 et 60 en produits de facteurs premiers.',
      corrige: ['48 = 2⁴ × 3 et 60 = 2² × 3 × 5.', 'Facteurs communs avec leur plus petit exposant : 2² × 3 = 12.', 'Le PGCD est **12**. Vérification : 48 = 12 × 4 et 60 = 12 × 5.'],
    },
    {
      niveau: 3,
      enonce: 'Deux cars quittent ensemble la gare routière à 7 h. Le premier repasse au départ toutes les 18 minutes, le second toutes les 24 minutes. Au bout de combien de minutes repartiront-ils de nouveau ensemble pour la première fois ?',
      reponse: { type: 'nombre', valeur: 72 },
      indice: 'La durée cherchée est un multiple commun de 18 et de 24.',
      corrige: ['On cherche le PPCM de 18 et 24 : 18 = 2 × 3² et 24 = 2³ × 3.', 'PPCM : 2³ × 3² = 72.', 'Ils repartent ensemble au bout de **72 minutes**, c’est-à-dire à 8 h 12.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi 1 n’est-il pas un nombre premier ?',
      reponse: 'Un nombre premier a exactement deux diviseurs différents, 1 et lui-même. Le nombre 1 n’a qu’un seul diviseur.',
    },
    {
      question: 'Un nombre divisible par 9 est-il toujours divisible par 3 ? Et l’inverse ?',
      reponse: 'Oui, car 9 = 3 × 3 : un multiple de 9 est aussi un multiple de 3. L’inverse est faux : 6 est divisible par 3 mais pas par 9.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Chercher les nombres premiers',
    objectif: 'Trouver les nombres premiers inférieurs à 100 et comprendre pourquoi le crible s’arrête à 7.',
    consignes: [
      'Barre les multiples de 2, puis de 3, de 5 et de 7 : combien de nombres restent ?',
      'Dans la visualisation « Les diviseurs par paires » (partie 6), cherche des nombres qui n’ont qu’une seule paire de diviseurs : que sont-ils ?',
      'Cherche le plus petit nombre qui a exactement 6 diviseurs.',
    ],
    visualisation: { widget: 'diviseurs', titre: 'Ton crible', props: { mode: 'crible' } },
    questions: [
      { question: 'Combien de nombres premiers y a-t-il entre 1 et 100 ?', reponse: 'Il y en a 25.' },
      { question: 'Quel est le plus petit nombre qui a exactement 6 diviseurs ?', reponse: '12, dont les diviseurs sont 1, 2, 3, 4, 6 et 12.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  quiz: [
    {
      question: 'Lequel de ces nombres est premier ?',
      options: ['21', '27', '29', '33'],
      correct: 2,
      explication: '21 = 3 × 7, 27 = 3 × 9 et 33 = 3 × 11 ; 29 n’a que deux diviseurs, 1 et 29.',
    },
    {
      question: 'Le nombre 2 376 est divisible par :',
      options: ['5', '9', '10', 'aucun de ces nombres'],
      correct: 1,
      explication: 'La somme de ses chiffres, 2 + 3 + 7 + 6 = 18, est un multiple de 9. Son chiffre des unités, 6, exclut 5 et 10.',
    },
    { question: 'Le PGCD de 15 et 25 est :', options: ['5', '75', '1', '3'], correct: 0, explication: 'Diviseurs de 15 : 1, 3, 5, 15. Diviseurs de 25 : 1, 5, 25. Le plus grand diviseur commun est 5.' },
    { question: 'Le PPCM de 4 et 6 est :', options: ['24', '12', '2', '10'], correct: 1, explication: 'Multiples de 4 : 4, 8, 12… Multiples de 6 : 6, 12… Le plus petit multiple commun est 12.' },
  ],
  references: references('Multiples et diviseurs', 'mathematique_5e_1'),
};

export default A2;
