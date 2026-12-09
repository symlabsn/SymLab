// SVT 6e, L7 : Introduction aux notions de cellule et de division cellulaire.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L7 = {
  ref: 'svt-6e:L7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Réaliser une préparation microscopique d’épiderme d’oignon et l’observer au microscope.',
    'Définir la cellule et réaliser un dessin d’observation de cellules.',
    'Découvrir la division cellulaire : division en deux (scissiparité) et bourgeonnement.',
  ],
  prerequis: ['Multiplier par 10 et par 100 ; lire une échelle.', 'Faire un dessin d’observation avec titre et légendes (L6).'],
  cours: [
    {
      titre: '1. Le microscope optique',
      texte: `Le microscope grossit l’objet avec deux systèmes de lentilles : l’**oculaire** (où l’on place l’œil) et l’**objectif** (près de la lame). Le grossissement total est le produit des deux : avec un oculaire ×10 et un objectif ×40, on voit l’objet 10 × 40 = 400 fois plus grand.

On commence toujours au **plus faible grossissement**, on fait la mise au point (vis macrométrique puis micrométrique), on centre ce qui nous intéresse, puis on passe à l’objectif supérieur. Plus on grossit, plus le champ observé est petit et plus la mise au point est délicate.`,
    },
    {
      titre: '2. La cellule',
      texte: `L’épiderme d’oignon, vu au microscope, est formé de petites unités serrées les unes contre les autres : les **cellules**.

Une cellule comprend une **membrane** qui la limite, un **cytoplasme** et un **noyau**. Les cellules végétales ont en plus une **paroi** rigide autour de la membrane, et souvent une grande vacuole ; celles des parties vertes contiennent des chloroplastes.

Tous les êtres vivants sont formés de cellules : la cellule est l’**unité de base** du vivant. Certains n’ont qu’une seule cellule (**unicellulaires** : paramécie, levure) ; les autres en ont beaucoup (**pluricellulaires** : oignon, chèvre, Homme).`,
    },
    {
      titre: '3. Des tailles minuscules',
      texte: `On mesure les cellules en **micromètres** (µm) : 1 mm vaut 1 000 µm.

Une cellule d’épiderme d’oignon mesure de 200 à 400 µm de long environ, une paramécie environ 200 µm, une levure de 5 à 8 µm. Pour trouver la taille réelle d’un objet, on divise la taille de son image par le grossissement.`,
    },
    {
      titre: '4. La division cellulaire',
      texte: `Une cellule peut se **diviser** et donner deux cellules. Chez les êtres unicellulaires, c’est une façon de se reproduire :
- la **division binaire** (ou **scissiparité**) : la paramécie s’étrangle en son milieu et donne deux paramécies ;
- le **bourgeonnement** : la levure forme une petite excroissance, le bourgeon, qui grossit puis se sépare.

Chez un être pluricellulaire, les divisions cellulaires augmentent le nombre de cellules : c’est ainsi qu’il grandit.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Cellule', texte: 'Unité de base de tous les êtres vivants, limitée par une membrane, avec un cytoplasme et un noyau.' },
    { type: 'formule', titre: 'Grossissement', texte: 'Grossissement total = grossissement de l’oculaire × grossissement de l’objectif.' },
    { type: 'methode', titre: 'Taille réelle', texte: 'Taille réelle = taille de l’image : grossissement.' },
  ],
  visualisations: [
    {
      widget: 'microscope',
      titre: 'Microscope optique',
      consigne: 'Observe l’épiderme d’oignon : commence au ×4, fais la mise au point, puis passe au ×10 et au ×40. Ajoute le colorant pour voir les noyaux, puis observe les infusoires et les levures.',
      props: { lame: 'oignon' },
    },
  ],
  exemples: [
    {
      titre: 'Calculer un grossissement',
      enonce: 'L’oculaire est marqué ×10 et l’objectif ×10. Quel est le grossissement total ?',
      etapes: ['On multiplie les deux grossissements.', '10 × 10 = 100.'],
      conclusion: 'L’objet paraît **100 fois** plus grand.',
    },
    {
      titre: 'Retrouver une taille réelle',
      enonce: 'Au grossissement ×400, l’image d’une cellule mesure 12 cm sur un dessin à l’échelle. Quelle est sa taille réelle ?',
      etapes: ['12 cm valent 120 mm.', 'Taille réelle : 120 : 400 = 0,3, soit 0,3 mm, c’est-à-dire 300 µm.'],
      conclusion: 'La cellule mesure environ **300 µm** de long.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Avec un oculaire ×10 et un objectif ×40, quel est le grossissement total ?',
      reponse: { type: 'nombre', valeur: 400 },
      corrige: ['10 × 40 = **400**.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle partie de la cellule est entourée d’une paroi rigide chez les végétaux ?',
      reponse: { type: 'choix', options: ['Le noyau seulement', 'La membrane (toute la cellule)', 'Le microscope', 'La lamelle'], correct: 1 },
      corrige: ['La **paroi** entoure la membrane, donc toute la cellule végétale.'],
    },
    {
      niveau: 2,
      enonce: 'Range dans l’ordre les étapes d’une préparation microscopique d’épiderme d’oignon (activité de la partie 10), puis explique pourquoi on pose la lamelle en l’inclinant.',
      reponse: { type: 'libre' },
      corrige: ['Prélever l’épiderme, l’étaler dans une goutte d’eau sur la lame, ajouter le colorant, poser la lamelle, absorber l’excès de liquide, observer.', 'On incline la lamelle pour chasser l’air : les **bulles d’air** gêneraient l’observation.'],
    },
    {
      niveau: 2,
      enonce: 'Une levure mesure 6 µm. Combien de levures, placées bout à bout, faut-il pour faire 1 mm ?',
      reponse: { type: 'nombre', valeur: 166, tolerance: 1 },
      corrige: ['1 mm vaut 1 000 µm.', '1 000 : 6 ≈ 166,7 : il faut environ **166 à 167** levures.'],
    },
    {
      niveau: 3,
      enonce: 'Une paramécie se divise en deux toutes les 12 heures environ (dans de bonnes conditions). En partant d’une seule paramécie, combien en aura-t-on au bout de 2 jours ?',
      reponse: { type: 'nombre', valeur: 16 },
      indice: 'En 2 jours, il y a 48 heures, donc 4 divisions successives.',
      corrige: ['48 : 12 = 4 divisions.', 'Le nombre double à chaque division : 1, puis 2, 4, 8 et 16.', 'On aura **16 paramécies**.'],
    },
  ],
  questions: [
    { question: 'Pourquoi colore-t-on l’épiderme d’oignon ?', reponse: 'L’épiderme est presque transparent : le colorant (bleu de méthylène, eau iodée) rend le noyau et les limites des cellules bien visibles.' },
    { question: 'Pourquoi commence-t-on au plus faible grossissement ?', reponse: 'Le champ est plus grand et la mise au point plus facile : on trouve la préparation, puis on grossit la partie choisie.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Les étapes d’une préparation microscopique',
    objectif: 'Connaître l’ordre des gestes pour réussir une préparation d’épiderme d’oignon.',
    consignes: ['Remets les étapes dans l’ordre.', 'Vérifie ; la solution n’apparaît qu’après un premier essai.', 'Réalise ensuite la préparation en classe, ou observe la lame virtuelle de la partie 6.'],
    visualisation: {
      widget: 'ordre-etapes',
      titre: 'Ta préparation',
      props: {
        etapes: [
          'Détacher une fine peau transparente sur la face interne d’une écaille d’oignon',
          'L’étaler à plat dans une goutte d’eau sur la lame',
          'Ajouter une goutte de colorant',
          'Poser la lamelle en l’inclinant, sans bulles d’air',
          'Absorber le liquide en trop avec du papier buvard',
          'Observer au plus faible grossissement, puis grossir',
        ],
      },
    },
    questions: [
      { question: 'Pourquoi l’épiderme doit-il être très fin ?', reponse: 'La lumière du microscope doit le traverser : un morceau épais serait sombre et flou.' },
      { question: 'Que se passe-t-il si on oublie d’absorber le liquide en trop ?', reponse: 'Le liquide déborde, la lamelle glisse et peut salir ou abîmer l’objectif.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le microscope virtuel de la partie 6 remplace la simulation : il se règle comme un vrai microscope (objectifs, mise au point, déplacement de la lame).',
  fiche: {
    type: 'tp',
    titre: 'TP : observer et mesurer des cellules d’épiderme d’oignon',
    duree: '55 min',
    objectifs: ['Réaliser une préparation microscopique et l’observer.', 'Estimer la taille d’une cellule à partir du champ du microscope.', 'Réaliser un dessin d’observation légendé.'],
    prerequis: ['Grossissement total et unités µm (cours, partie 4).'],
    problematique: 'De quoi l’épiderme d’oignon est-il fait, et quelle est la taille de ses éléments ?',
    hypotheses: ['L’épiderme est formé de petites unités toutes semblables.', 'Ces unités sont trop petites pour être vues à l’œil nu.'],
    materiel: {
      virtuel: ['Microscope virtuel (partie 6) : objectifs ×4, ×10, ×40, mise au point, colorant.'],
      reel: ['Microscope, lames et lamelles', 'Oignon, pince fine, scalpel ou lame de cutter (manié par le professeur)', 'Eau, bleu de méthylène ou eau iodée, papier buvard'],
    },
    securite: [
      'Lames et lamelles en verre : les manipuler par les bords ; signaler tout bris de verre.',
      'Instrument coupant manié par le professeur ou sous son contrôle.',
      'Ne jamais descendre l’objectif vers la lame en regardant dans l’oculaire au fort grossissement.',
    ],
    protocole: [
      'Réaliser la préparation dans l’ordre vu dans l’activité (épiderme, eau, colorant, lamelle, buvard).',
      'Observer à l’objectif ×4 ; faire la mise au point ; noter le diamètre du champ (4,5 mm pour l’indice de champ de 18 mm).',
      'Passer au ×10 : compter combien de cellules, mises bout à bout, traversent le diamètre du champ (1,8 mm).',
      'Calculer la longueur moyenne d’une cellule.',
      'Passer au ×40, observer une cellule colorée et la dessiner avec ses légendes.',
    ],
    tableau: {
      titre: 'Mesures',
      colonnes: [{ nom: 'Objectif' }, { nom: 'Grossissement total' }, { nom: 'Diamètre du champ', unite: 'mm' }, { nom: 'Cellules sur un diamètre' }, { nom: 'Longueur d’une cellule', unite: 'µm' }],
      lignes: [
        ['×4', '', '4,5', '', ''],
        ['×10', '', '1,8', '', ''],
      ],
      attendu: ['×4 : grossissement 40 ; une quinzaine de cellules environ sur le diamètre, de 200 à 400 µm chacune.', '×10 : grossissement 100 ; environ 5 à 9 cellules sur le diamètre, de 200 à 400 µm chacune.'],
    },
    observations: ['Décris la forme et la disposition des cellules.', 'Qu’apporte le colorant ?'],
    graphique: null,
    questions: [
      { question: 'Quelles parties de la cellule as-tu reconnues ?', reponse: 'La paroi (contour épais), le cytoplasme et le noyau (rond, coloré, souvent contre la paroi).', indices: ['Le noyau prend bien le colorant.'] },
      { question: 'L’épiderme est-il formé d’éléments semblables ? Ton hypothèse est-elle confirmée ?', reponse: 'Oui : il est formé de cellules allongées toutes semblables, invisibles à l’œil nu ; l’hypothèse est confirmée.' },
    ],
    calculs: [
      { question: 'Au ×10, 6 cellules traversent le diamètre du champ (1,8 mm). Quelle est la longueur moyenne d’une cellule, en µm ?', reponse: '1,8 mm valent 1 800 µm ; 1 800 : 6 = 300 ; une cellule mesure environ 300 µm.' },
    ],
    conclusion: 'L’épiderme d’oignon est formé de cellules juxtaposées, de 200 à 400 µm de long, chacune limitée par une paroi et une membrane, avec un cytoplasme et un noyau. La cellule est l’unité de base des êtres vivants.',
    criteres: ['La préparation est fine, colorée et sans bulles d’air.', 'Le calcul de la taille est juste et l’unité est donnée.', 'Le dessin a un titre, le grossissement et au moins trois légendes.'],
    sources: sourcesFiche('Introduction aux notions de cellule et de division cellulaire', 'microscope optique (src/lib/svt/microscope.js)'),
  },
  quiz: [
    { question: 'Un être unicellulaire est formé :', options: ['d’une seule cellule', 'de deux cellules', 'de milliers de cellules', 'd’aucune cellule'], correct: 0, explication: 'Uni : un seul. La paramécie et la levure sont unicellulaires.' },
    { question: 'La levure se reproduit par :', options: ['bourgeonnement', 'graines', 'œufs', 'boutures'], correct: 0, explication: 'Un bourgeon grossit puis se sépare de la cellule mère.' },
    { question: '1 mm vaut :', options: ['10 µm', '100 µm', '1 000 µm', '1 000 000 µm'], correct: 2, explication: 'Le micromètre est le millième du millimètre.' },
    { question: 'Avec un objectif ×4 et un oculaire ×10, le grossissement total est :', options: ['14', '40', '400', '4'], correct: 1, explication: '10 × 4 = 40.' },
  ],
  references: references('Introduction aux notions de cellule et de division cellulaire'),
};

export default L7;
