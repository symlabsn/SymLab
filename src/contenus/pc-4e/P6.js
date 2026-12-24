// Physique-chimie 4e, P6 : Sources et récepteurs de lumière.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const P6 = {
  ref: 'pc-4e:P6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer une source primaire de lumière d’une source secondaire.',
    'Distinguer les sources des récepteurs de lumière et citer des récepteurs.',
  ],
  prerequis: ['Savoir que la lumière permet de voir les objets (école élémentaire).'],
  cours: [
    {
      titre: '1. Les sources de lumière',
      texte: `Une **source de lumière** est un objet qui envoie de la lumière.

Une **source primaire** produit elle-même la lumière qu’elle émet. Elle peut être **naturelle** (le Soleil et les autres étoiles, un éclair, une braise, une luciole) ou **artificielle** (une lampe allumée, une bougie, l’écran d’un téléphone, une DEL). Une source primaire chaude, comme le filament d’une lampe ou une braise, brille parce qu’elle est portée à haute température.

Une **source secondaire** (ou objet diffusant) ne produit pas de lumière : elle **renvoie dans toutes les directions une partie de la lumière qu’elle reçoit**. La Lune, les planètes, un mur blanc, un cahier, un visage sont des sources secondaires : la nuit, sans éclairage, on ne les voit plus.

Pour **voir un objet**, il faut que de la lumière venant de cet objet entre dans l’œil. On voit une source primaire parce qu’elle envoie sa propre lumière dans notre œil ; on voit un objet éclairé parce qu’il diffuse une partie de la lumière qu’il reçoit.`,
    },
    {
      titre: '2. Les récepteurs de lumière',
      texte: `Un **récepteur de lumière** est un objet sur lequel la lumière reçue produit un **effet** :
- l’**œil** : la rétine transforme la lumière en messages nerveux, et nous voyons ;
- le **panneau solaire** (photopile) : il transforme la lumière en électricité ;
- la **feuille verte** : la lumière lui permet de fabriquer sa matière organique (photosynthèse, vue en SVT) ;
- le **capteur d’un appareil photo** ou d’un téléphone, autrefois la pellicule photographique ;
- la **peau**, qui bronze ou brûle au soleil ;
- la **photorésistance** des lampadaires qui s’allument seuls à la tombée de la nuit.

Un même objet peut être récepteur et source secondaire : un panneau solaire reçoit la lumière et en diffuse une partie, c’est pourquoi on le voit.`,
    },
    {
      titre: '3. Lumière et sécurité',
      texte: `Ne **jamais regarder le Soleil en face**, même pendant une éclipse, ni à travers des jumelles : la rétine peut être brûlée sans douleur et la vue perdue. Ne jamais diriger un pointeur laser vers les yeux de quelqu’un.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Source primaire', texte: 'Objet qui produit la lumière qu’il émet (Soleil, flamme, lampe allumée).' },
    { type: 'definition', titre: 'Source secondaire', texte: 'Objet qui diffuse une partie de la lumière qu’il reçoit (Lune, mur, cahier).' },
    { type: 'definition', titre: 'Récepteur de lumière', texte: 'Objet sur lequel la lumière produit un effet : œil, panneau solaire, feuille verte, capteur photo.' },
    { type: 'propriete', titre: 'Voir un objet', texte: 'On voit un objet si de la lumière venant de lui entre dans l’œil.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Source primaire ou source secondaire ?',
      consigne: 'Classe chaque objet, puis vérifie et lis les explications.',
      props: {
        categories: [
          { id: 'primaire', nom: 'Source primaire' },
          { id: 'secondaire', nom: 'Source secondaire' },
        ],
        elements: [
          { id: 'soleil', nom: 'Le Soleil', categorie: 'primaire', explication: 'Une étoile : elle produit sa propre lumière.' },
          { id: 'lune', nom: 'La Lune', categorie: 'secondaire', explication: 'Elle renvoie la lumière du Soleil ; elle n’en produit pas.' },
          { id: 'lampe', nom: 'Une lampe torche allumée', categorie: 'primaire', explication: 'Elle produit de la lumière grâce à l’électricité.' },
          { id: 'cahier', nom: 'Un cahier posé sous la lampe', categorie: 'secondaire', explication: 'Il diffuse la lumière de la lampe : dans le noir, on ne le voit plus.' },
          { id: 'braise', nom: 'Une braise du fourneau', categorie: 'primaire', explication: 'Très chaude, elle émet sa propre lumière rouge.' },
          { id: 'mur', nom: 'Un mur blanc éclairé', categorie: 'secondaire', explication: 'Il renvoie la lumière reçue dans toutes les directions.' },
          { id: 'ecran', nom: 'L’écran allumé d’un téléphone', categorie: 'primaire', explication: 'Il produit sa lumière.' },
          { id: 'venus', nom: 'La planète Vénus, brillante le soir', categorie: 'secondaire', explication: 'Une planète renvoie la lumière du Soleil ; elle n’est pas une étoile.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Pourquoi voit-on la Lune ?',
      enonce: 'La nuit, on voit la Lune briller, mais elle ne produit pas de lumière. Explique.',
      etapes: ['Le Soleil, source primaire, éclaire la Lune.', 'La Lune diffuse une partie de cette lumière dans toutes les directions ; une partie arrive dans nos yeux.'],
      conclusion: 'La Lune est une **source secondaire** : elle renvoie la lumière du Soleil.',
    },
    {
      titre: 'Un lampadaire automatique',
      enonce: 'Un lampadaire s’allume seul à la tombée de la nuit. Il contient un composant sensible à la lumière. Est-ce une source ou un récepteur de lumière ?',
      etapes: ['Le composant ne produit pas de lumière : il réagit à la lumière qu’il reçoit.', 'Quand il reçoit peu de lumière, il commande l’allumage de la lampe.'],
      conclusion: 'Ce composant (une photorésistance) est un **récepteur de lumière** ; la lampe allumée est une source primaire.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Laquelle de ces sources est une source primaire ?',
      reponse: { type: 'choix', options: ['la Lune', 'un miroir éclairé', 'la flamme d’une bougie', 'un tableau blanc'], correct: 2 },
      corrige: ['La **flamme** produit sa propre lumière ; les autres objets renvoient la lumière qu’ils reçoivent.'],
    },
    {
      niveau: 1,
      enonce: 'Quel organe de notre corps est un récepteur de lumière qui nous permet de voir ?',
      reponse: { type: 'texte', attendu: ['œil', 'l’œil', 'oeil', 'l’oeil', 'les yeux', 'yeux', 'la rétine', 'rétine'] },
      corrige: ['C’est l’**œil** (plus précisément sa rétine).'],
    },
    {
      niveau: 2,
      enonce: 'Dans une pièce totalement obscure, on ne voit pas un livre posé sur la table. On allume une lampe et on le voit. Explique ces deux observations.',
      reponse: { type: 'libre' },
      corrige: ['Sans lumière, le livre ne reçoit rien et ne renvoie rien : aucune lumière venant de lui n’entre dans l’œil.', 'Éclairé par la lampe (source primaire), le livre diffuse une partie de la lumière reçue ; elle entre dans l’œil : on le voit. Le livre est une source secondaire.'],
    },
    {
      niveau: 2,
      enonce: 'Un panneau solaire et une lampe de jardin forment un ensemble : le jour, le panneau charge une batterie ; la nuit, la lampe s’allume. Indique le rôle de chaque élément vis-à-vis de la lumière.',
      reponse: { type: 'libre' },
      corrige: ['Le **panneau solaire** est un **récepteur** : la lumière du Soleil y produit de l’électricité, stockée dans la batterie.', 'La **lampe** allumée est une **source primaire** : elle produit de la lumière grâce à l’électricité de la batterie.'],
    },
    {
      niveau: 3,
      enonce: 'Un élève affirme : « La Lune est une source de lumière comme le Soleil, puisqu’elle éclaire la nuit. » Explique ce qui est juste et ce qui est faux dans cette phrase, puis explique pourquoi une partie de la Lune seulement est visible certains soirs.',
      reponse: { type: 'libre' },
      indice: 'Quelle moitié de la Lune est éclairée par le Soleil ? La voit-on toujours en entier depuis la Terre ?',
      corrige: ['Juste : la Lune envoie de la lumière vers la Terre et éclaire un peu la nuit. Faux : elle ne la produit pas, elle renvoie la lumière du Soleil ; c’est une source secondaire, alors que le Soleil est une source primaire.', 'Le Soleil éclaire toujours une moitié de la Lune ; selon la position de la Lune autour de la Terre, nous voyons une plus ou moins grande partie de cette moitié éclairée : ce sont les phases de la Lune.'],
    },
  ],
  questions: [
    { question: 'Qu’est-ce qui distingue une source primaire d’une source secondaire ?', reponse: 'La source primaire produit sa lumière ; la source secondaire renvoie seulement une partie de la lumière qu’elle reçoit.' },
    { question: 'Pourquoi ne faut-il jamais regarder le Soleil en face ?', reponse: 'Sa lumière très intense peut brûler la rétine, sans douleur, et faire perdre la vue définitivement.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Classer des sources et des récepteurs de lumière',
    objectif: 'Reconnaître les sources primaires, les sources secondaires et les récepteurs de lumière.',
    consignes: [
      'Classe les objets du tri de la partie 6.',
      'Observe autour de toi (classe, maison, rue) et complète le tableau de la fiche.',
      'Pour chaque récepteur, indique l’effet que la lumière produit sur lui.',
    ],
    questions: [
      { question: 'Une planète est-elle une source primaire ?', reponse: 'Non : elle renvoie la lumière du Soleil, comme la Lune.' },
      { question: 'Cite deux récepteurs de lumière et l’effet de la lumière sur chacun.', reponse: 'Par exemple : l’œil (vision) et le panneau solaire (production d’électricité).' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : sources et récepteurs de lumière autour de moi',
    duree: '40 min',
    objectifs: ['Classer des objets en sources primaires, sources secondaires et récepteurs.', 'Justifier chaque classement par une observation.'],
    prerequis: ['Les définitions du cours (parties 1 et 2).'],
    problematique: 'Parmi les objets qui nous entourent, lesquels produisent de la lumière, lesquels la renvoient et lesquels l’utilisent ?',
    materiel: {
      virtuel: ['Tri des sources primaires et secondaires (partie 6).'],
      reel: ['Une lampe torche', 'Une feuille blanche et une feuille noire', 'Une petite calculatrice solaire', 'Un carton pour faire l’obscurité'],
    },
    securite: ['Ne jamais regarder directement le Soleil ni diriger la lampe dans les yeux d’un camarade.'],
    protocole: [
      'Dans la pièce obscurcie, éclairer successivement la feuille blanche et la feuille noire ; observer laquelle éclaire le plus le mur voisin.',
      'Cacher puis découvrir le panneau solaire de la calculatrice ; observer l’affichage.',
      'Relever dix objets autour de soi et les classer dans le tableau.',
    ],
    tableau: {
      titre: 'Classement des objets observés',
      colonnes: [{ nom: 'Objet' }, { nom: 'Source primaire, source secondaire ou récepteur' }, { nom: 'Justification' }],
      lignes: [
        ['Lampe torche allumée', '', ''],
        ['Feuille blanche éclairée', '', ''],
        ['Panneau de la calculatrice', '', ''],
        ['', '', ''],
      ],
      attendu: [
        'Lampe torche allumée : source primaire (elle produit sa lumière).',
        'Feuille blanche éclairée : source secondaire (elle diffuse beaucoup de lumière ; la feuille noire en diffuse très peu).',
        'Panneau de la calculatrice : récepteur (caché, l’affichage faiblit ou s’éteint).',
      ],
    },
    observations: ['Note ce que devient l’éclairage du mur avec la feuille blanche, puis avec la feuille noire.', 'Note l’effet de la lumière sur la calculatrice.'],
    questions: [
      { question: 'Quelle feuille diffuse le plus de lumière ?', reponse: 'La feuille blanche : elle renvoie la plus grande partie de la lumière reçue ; la feuille noire en absorbe presque toute.', indices: ['Regarde l’éclairage du mur à côté de chaque feuille.'] },
      { question: 'Pourquoi la calculatrice est-elle un récepteur de lumière ?', reponse: 'La lumière reçue par son panneau produit l’électricité qui la fait fonctionner.' },
    ],
    conclusion: 'Les sources primaires produisent leur lumière ; les sources secondaires renvoient une partie de la lumière reçue (d’autant plus qu’elles sont claires) ; les récepteurs sont des objets sur lesquels la lumière produit un effet, comme la vision ou la production d’électricité.',
    criteres: ['Chaque objet est classé.', 'Chaque classement est justifié par une observation.', 'Les consignes de sécurité sont respectées.'],
    sources: sourcesFiche('Sources et récepteurs de lumière', null),
  },
  quiz: [
    { question: 'La Lune est :', options: ['une source primaire', 'une source secondaire', 'une étoile', 'un récepteur seulement'], correct: 1, explication: 'Elle renvoie la lumière du Soleil.' },
    { question: 'Lequel est un récepteur de lumière ?', options: ['une bougie allumée', 'un panneau solaire', 'le Soleil', 'une braise'], correct: 1, explication: 'La lumière y produit de l’électricité.' },
    { question: 'Pour voir un objet, il faut :', options: ['que l’œil envoie de la lumière vers l’objet', 'que de la lumière venant de l’objet entre dans l’œil', 'que l’objet soit une source primaire', 'qu’il fasse nuit'], correct: 1, explication: 'La lumière doit aller de l’objet vers l’œil.' },
  ],
  references: references('Sources et récepteurs de lumière', 'physique'),
};

export default P6;
