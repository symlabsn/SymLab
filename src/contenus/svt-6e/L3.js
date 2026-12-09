// SVT 6e, L3 : Les relations dans l'environnement.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L3 = {
  ref: 'svt-6e:L3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier et décrire les relations alimentaires : chaîne et réseau alimentaires.',
    'Distinguer prédation, parasitisme, symbiose, commensalisme et compétition.',
    'Décrire des actions de l’Homme utiles ou néfastes pour l’environnement.',
  ],
  prerequis: ['Composantes vivantes et non vivantes (L1).', 'Groupes d’êtres vivants (L2).'],
  cours: [
    {
      titre: '1. Qui mange qui ? Les chaînes alimentaires',
      texte: `Une **chaîne alimentaire** est une suite d’êtres vivants dans laquelle chacun est mangé par le suivant. On l’écrit avec des flèches qui veulent dire « **est mangé par** » : herbe → criquet → margouillat → serpent.

Le premier maillon est toujours un **végétal chlorophyllien** : c’est un **producteur** (il fabrique sa matière, leçon 4). Les animaux sont des **consommateurs** : herbivores (criquet), carnivores (serpent), omnivores (poule).

Dans un milieu, les chaînes se croisent et forment un **réseau alimentaire**. Les **décomposeurs** (champignons, bactéries, vers de terre) transforment les restes et les cadavres en matières minérales qui enrichissent le sol.`,
    },
    {
      titre: '2. Les autres relations entre êtres vivants',
      texte: `- **Prédation** : un animal (le prédateur) tue et mange un autre (la proie) : le chat et la souris.
- **Parasitisme** : un être vivant (le parasite) se nourrit aux dépens d’un autre (l’hôte) sans le tuer tout de suite : la tique sur le bœuf.
- **Symbiose** : deux êtres vivants vivent associés et en tirent tous les deux profit : l’algue et le champignon du lichen ; les bactéries des petites boules (nodosités) des racines d’arachide et la plante.
- **Commensalisme** : l’un profite, l’autre n’y gagne ni n’y perd : le héron garde-bœufs mange les insectes que les bœufs font fuir en marchant.
- **Compétition** : deux êtres vivants recherchent la même ressource (eau, lumière, nourriture) : le mil et les mauvaises herbes d’un champ.`,
    },
    {
      titre: '3. L’Homme et son environnement',
      texte: `L’Homme modifie les milieux. Certaines actions sont **néfastes** : feux de brousse, coupe abusive du bois, déchets plastiques, pêche de poissons trop jeunes, eaux usées rejetées dans la mer.

D’autres sont **utiles** : reboisement, haies contre le vent, ramassage et tri des déchets, repos biologique en mer, aires protégées (parcs nationaux). Protéger un maillon d’une chaîne alimentaire protège aussi les autres.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Chaîne alimentaire', texte: 'Suite d’êtres vivants où chacun est mangé par le suivant ; elle commence par un végétal chlorophyllien.' },
    { type: 'vocabulaire', titre: 'Relations', texte: 'Prédation (tue et mange), parasitisme (vit aux dépens de), symbiose (profit pour les deux), commensalisme (profit pour un seul, sans gêne pour l’autre), compétition (même ressource).' },
    { type: 'regle', titre: 'Sens des flèches', texte: 'Dans une chaîne alimentaire, la flèche se lit « est mangé par » : elle va du mangé vers le mangeur.' },
  ],
  visualisations: [
    {
      widget: 'ordre-etapes',
      titre: 'Reconstituer une chaîne alimentaire de la savane',
      consigne: 'Place les êtres vivants dans l’ordre, du producteur au dernier consommateur.',
      props: { etapes: ['Herbe (producteur)', 'Criquet (herbivore)', 'Margouillat (mange des insectes)', 'Serpent (carnivore)'], lien: 'est mangé par' },
    },
  ],
  exemples: [
    {
      titre: 'Lire une chaîne alimentaire',
      enonce: 'Dans la chaîne « mil → criquet → poule → chacal », quel est le rôle de chaque être vivant ?',
      etapes: ['Le mil est un végétal chlorophyllien : c’est le producteur.', 'Le criquet mange le mil : herbivore. La poule mange le criquet, le chacal mange la poule : consommateurs.'],
      conclusion: 'Le **mil** produit la matière ; le criquet, la poule et le chacal sont des **consommateurs**.',
    },
    {
      titre: 'Reconnaître une relation',
      enonce: 'Un pou vit dans les cheveux d’un enfant et se nourrit de son sang. De quelle relation s’agit-il ?',
      etapes: ['Le pou se nourrit aux dépens de l’enfant.', 'Il ne le tue pas.'],
      conclusion: 'C’est du **parasitisme** : le pou est le parasite, l’enfant est l’hôte.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans une chaîne alimentaire, la flèche « → » se lit :',
      reponse: { type: 'choix', options: ['« mange »', '« est mangé par »', '« vit avec »', '« protège »'], correct: 1 },
      corrige: ['« herbe → criquet » se lit « l’herbe **est mangée par** le criquet ».'],
    },
    {
      niveau: 1,
      enonce: 'Par quel type d’être vivant commence toute chaîne alimentaire ?',
      reponse: { type: 'choix', options: ['Un carnivore', 'Un décomposeur', 'Un végétal chlorophyllien', 'Un herbivore'], correct: 2 },
      corrige: ['Le premier maillon est un **végétal chlorophyllien** (producteur).'],
    },
    {
      niveau: 2,
      enonce: 'Le mil et les mauvaises herbes d’un champ puisent la même eau du sol. Comment s’appelle cette relation ?',
      reponse: { type: 'texte', attendu: ['compétition', 'la compétition', 'competition', 'une compétition'] },
      corrige: ['Deux êtres vivants qui recherchent la même ressource sont en **compétition**.'],
    },
    {
      niveau: 2,
      enonce: 'Écris une chaîne alimentaire de trois maillons avec : chouette, mil, souris. Indique le producteur.',
      reponse: { type: 'libre' },
      corrige: ['mil → souris → chouette.', 'Le **mil** est le producteur ; la souris et la chouette sont des consommateurs.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un village, on tue tous les serpents. Les années suivantes, les souris pullulent et mangent les réserves de mil. Explique.',
      reponse: { type: 'libre' },
      corrige: ['Les serpents mangeaient des souris : ils limitaient leur nombre.', 'Sans prédateurs, les souris se multiplient et mangent davantage de mil.', 'Supprimer un maillon d’un réseau alimentaire a des conséquences sur les autres.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la tique est-elle un parasite et non un prédateur ?', reponse: 'Elle se nourrit du sang du bœuf sans le tuer : le prédateur, lui, tue sa proie pour la manger.' },
    { question: 'Pourquoi les décomposeurs sont-ils utiles ?', reponse: 'Ils transforment les restes et les cadavres en matières minérales qui enrichissent le sol, où les végétaux les puisent.' },
  ],
  activite: {
    type: 'analyse',
    titre: 'Quelle relation ?',
    objectif: 'Reconnaître le type de relation décrit dans des situations du quotidien.',
    consignes: ['Lis chaque situation et range-la sous le bon type de relation.', 'Vérifie, puis lis les explications.', 'Trouve un autre exemple pour chaque type.'],
    visualisation: {
      widget: 'tri-categories',
      titre: 'Ton tri',
      props: {
        categories: [
          { id: 'predation', nom: 'Prédation' },
          { id: 'parasitisme', nom: 'Parasitisme' },
          { id: 'symbiose', nom: 'Symbiose' },
          { id: 'commensalisme', nom: 'Commensalisme' },
          { id: 'competition', nom: 'Compétition' },
        ],
        elements: [
          { id: 'aigle', nom: 'L’aigle capture et mange un lièvre', categorie: 'predation', explication: 'Le prédateur tue sa proie pour la manger.' },
          { id: 'tique', nom: 'La tique suce le sang d’un bœuf', categorie: 'parasitisme', explication: 'Elle vit aux dépens du bœuf sans le tuer.' },
          { id: 'lichen', nom: 'L’algue et le champignon d’un lichen', categorie: 'symbiose', explication: 'L’algue fabrique de la matière, le champignon garde l’eau : chacun profite de l’autre.' },
          { id: 'heron', nom: 'Le héron garde-bœufs suit le troupeau', categorie: 'commensalisme', explication: 'Il mange les insectes que les bœufs font fuir ; les bœufs n’y gagnent ni n’y perdent.' },
          { id: 'mil', nom: 'Le mil et les mauvaises herbes', categorie: 'competition', explication: 'Ils se disputent l’eau, la lumière et les sels minéraux.' },
          { id: 'arachide', nom: 'Les bactéries des racines d’arachide', categorie: 'symbiose', explication: 'La plante nourrit les bactéries, qui lui fournissent de l’azote.' },
        ],
      },
    },
    questions: [
      { question: 'Quelle différence entre symbiose et commensalisme ?', reponse: 'Dans la symbiose, les deux êtres vivants profitent de l’association ; dans le commensalisme, un seul en profite.' },
      { question: 'Donne un exemple de prédation dans la mer.', reponse: 'Par exemple, le thiof qui mange de petits poissons, ou le requin qui chasse des poissons.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Les relations se découvrent lors d’une sortie et avec les activités interactives de cette page (chaîne à reconstituer, tri des relations).',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : relations observées lors d’une sortie',
    duree: '55 min, dont 25 min dehors',
    objectifs: ['Repérer des relations entre êtres vivants dans un milieu réel.', 'Construire une chaîne alimentaire à partir d’observations.'],
    prerequis: ['Types de relations (partie 4).', 'Sens des flèches d’une chaîne alimentaire.'],
    problematique: 'Quelles relations les êtres vivants d’un milieu proche entretiennent-ils entre eux et avec l’Homme ?',
    materiel: {
      virtuel: ['Chaîne alimentaire à reconstituer (partie 6).', 'Tri des relations (partie 10).'],
      reel: ['Carnet, crayon', 'Jumelles si possible'],
    },
    securite: ['Rester en groupe ; ne pas approcher les animaux d’élevage par derrière ; ne toucher aucun animal sauvage.'],
    protocole: [
      'Observer en silence un arbre, une haie ou un jardin pendant 15 minutes.',
      'Noter chaque fois qu’un être vivant en mange un autre, vit sur un autre ou se dispute une ressource.',
      'Noter les traces d’actions humaines (déchets, coupe, arrosage, plantations).',
      'En classe, construire une chaîne alimentaire avec les êtres vivants observés.',
    ],
    tableau: {
      titre: 'Relations observées',
      colonnes: [{ nom: 'Êtres vivants concernés' }, { nom: 'Ce qui se passe' }, { nom: 'Type de relation' }],
      lignes: [
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
      ],
      attendu: ['Par exemple : oiseau et chenille (prédation) ; fourmis et pucerons sur une plante ; plantes voisines (compétition) ; champignons sur un tronc mort (décomposition).'],
    },
    observations: ['Quelle action humaine utile ou néfaste as-tu observée ?', 'Quel être vivant est le producteur de ta chaîne alimentaire ?'],
    questions: [
      { question: 'Écris une chaîne alimentaire d’au moins trois maillons avec des êtres vivants observés.', reponse: 'Par exemple : feuille de neem → chenille → oiseau. Elle commence par un végétal chlorophyllien et les flèches se lisent « est mangé par ».' },
      { question: 'Propose une action pour protéger ce milieu.', reponse: 'Ramasser les déchets plastiques, planter des arbres, ne pas couper les arbres vivants, ne pas brûler les herbes.' },
    ],
    conclusion: 'Dans un milieu, les êtres vivants sont liés par des relations alimentaires (chaînes et réseaux) et par d’autres relations (parasitisme, symbiose, commensalisme, compétition). Les actions de l’Homme peuvent rompre ou protéger ces liens.',
    criteres: ['Au moins trois relations sont décrites et nommées.', 'La chaîne alimentaire commence par un producteur et les flèches sont dans le bon sens.', 'Une action de protection est proposée.'],
    sources: sourcesFiche('Les relations dans l’environnement', null),
  },
  quiz: [
    { question: 'Dans « herbe → chèvre → lion », la chèvre est :', options: ['un producteur', 'un herbivore', 'un carnivore', 'un décomposeur'], correct: 1, explication: 'Elle mange l’herbe : c’est un herbivore (consommateur).' },
    { question: 'Le héron garde-bœufs et le bœuf vivent en :', options: ['parasitisme', 'compétition', 'commensalisme', 'prédation'], correct: 2, explication: 'Le héron en profite ; le bœuf n’y gagne ni n’y perd.' },
    { question: 'Lequel est un décomposeur ?', options: ['Le champignon', 'Le lion', 'Le mil', 'La chèvre'], correct: 0, explication: 'Les champignons décomposent les restes d’êtres vivants.' },
  ],
  references: references('Les relations dans l’environnement'),
};

export default L3;
