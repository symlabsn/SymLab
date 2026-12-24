// Physique-chimie 4e, P7 : Propagation rectiligne de la lumière.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Banc d'optique virtuel : disque de 8 cm, écran à 80 cm (src/lib/pc/optique.js).
import { REDACTION, references, sourcesFiche } from './commun.js';

const P7 = {
  ref: 'pc-4e:P7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître des milieux transparents, translucides et opaques.',
    'Expliquer la formation des ombres et des pénombres par la propagation rectiligne de la lumière.',
    'Expliquer les éclipses de Soleil et de Lune.',
  ],
  prerequis: ['Sources primaires et secondaires de lumière (chapitre P6).', 'Triangles et proportionnalité (mathématiques).'],
  cours: [
    {
      titre: '1. Transparent, translucide ou opaque',
      texte: `Un milieu **transparent** laisse passer la lumière et l’on voit nettement les objets à travers : l’air, l’eau claire, une vitre propre. Un milieu **translucide** laisse passer la lumière, mais on ne distingue pas les objets à travers : le papier calque, le verre dépoli, une feuille de papier huilé. Un milieu **opaque** ne laisse pas passer la lumière : le bois, le carton, le métal, le corps humain.`,
    },
    {
      titre: '2. La lumière se propage en ligne droite',
      texte: `Dans un milieu **transparent et homogène**, la lumière se propage **en ligne droite** : c’est la **propagation rectiligne**. On le vérifie en alignant trois cartons percés devant une lampe : la lumière ne traverse les trois trous que s’ils sont alignés.

On représente le trajet de la lumière par un **rayon lumineux** : une droite munie d’une flèche indiquant le sens de propagation. Un **faisceau** est un ensemble de rayons : il peut être **divergent** (les rayons s’écartent, comme ceux d’une lampe), **convergent** (ils se rapprochent) ou **parallèle**.

Dans le vide et dans l’air, la lumière va à environ **300 000 km/s**, soit 3 × 10⁸ m/s : elle met un peu plus d’une seconde pour venir de la Lune.

Dans une **chambre noire** (une boîte percée d’un petit trou, avec un écran translucide au fond), les rayons venus de chaque point d’un objet traversent le trou en ligne droite : l’image sur l’écran est **renversée**.`,
    },
    {
      titre: '3. Ombre et pénombre',
      texte: `Un objet opaque éclairé présente une partie éclairée et une partie sombre, son **ombre propre**. Derrière lui, la région que la lumière n’atteint pas forme le **cône d’ombre** ; sur un écran, elle donne l’**ombre portée**.

- Avec une **source ponctuelle** (très petite), l’ombre portée a des bords **nets**. Ses bords sont tracés par les rayons qui **frôlent** l’objet : plus l’objet est proche de la source, plus son ombre sur l’écran est grande.
- Avec une **source étendue** (une grosse lampe, le Soleil), on voit au centre une **ombre**, qui ne reçoit aucune lumière, entourée d’une **pénombre**, qui ne reçoit la lumière que d’une partie de la source.`,
    },
    {
      titre: '4. Les éclipses',
      texte: `Le Soleil éclaire la Terre et la Lune, qui sont des objets opaques : chacune a un cône d’ombre.

- **Éclipse de Soleil** : la **Lune passe entre le Soleil et la Terre**, les trois astres étant alignés. L’ombre de la Lune tombe sur une petite région de la Terre : là, l’éclipse est **totale** ; dans la pénombre, autour, elle est **partielle**. Elle ne peut se produire qu’à la **nouvelle lune**.
- **Éclipse de Lune** : la **Terre est entre le Soleil et la Lune** ; la Lune passe dans l’ombre de la Terre. Elle se produit à la **pleine lune** et se voit de toute la moitié de la Terre où il fait nuit ; la Lune prend souvent une teinte rouge sombre.

Il n’y a pas d’éclipse à chaque nouvelle lune ou pleine lune, car l’orbite de la Lune est légèrement inclinée par rapport à celle de la Terre : le plus souvent, les trois astres ne sont pas exactement alignés. Une éclipse est un phénomène naturel, prévisible plusieurs années à l’avance ; il ne faut jamais regarder une éclipse de Soleil à l’œil nu.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Propagation rectiligne', texte: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite, à environ 300 000 km/s dans l’air.' },
    { type: 'vocabulaire', titre: 'Milieux', texte: 'Transparent : on voit à travers. Translucide : la lumière passe, on ne voit pas nettement. Opaque : la lumière ne passe pas.' },
    { type: 'definition', titre: 'Ombre et pénombre', texte: 'Ombre : région qui ne reçoit aucune lumière de la source. Pénombre : région éclairée par une partie seulement d’une source étendue.' },
    { type: 'propriete', titre: 'Éclipses', texte: 'Soleil : la Lune entre le Soleil et la Terre (nouvelle lune). Lune : la Terre entre le Soleil et la Lune (pleine lune).' },
  ],
  visualisations: [
    {
      widget: 'optique-labo',
      titre: 'Ombre et pénombre sur un banc d’optique',
      consigne: 'Déplace le disque, change de source, et note le diamètre de l’ombre et de la pénombre.',
      props: { mode: 'ombre' },
    },
    {
      widget: 'tri-categories',
      titre: 'Transparent, translucide ou opaque ?',
      consigne: 'Classe chaque matériau selon la façon dont il laisse passer la lumière.',
      props: {
        categories: [
          { id: 'transparent', nom: 'Transparent' },
          { id: 'translucide', nom: 'Translucide' },
          { id: 'opaque', nom: 'Opaque' },
        ],
        elements: [
          { id: 'vitre', nom: 'Une vitre propre', categorie: 'transparent', explication: 'On voit nettement à travers.' },
          { id: 'eau', nom: 'De l’eau claire', categorie: 'transparent', explication: 'On voit le fond d’un seau d’eau claire.' },
          { id: 'calque', nom: 'Du papier calque', categorie: 'translucide', explication: 'La lumière passe, mais les objets derrière sont flous.' },
          { id: 'depoli', nom: 'Le verre dépoli d’une porte de salle de bain', categorie: 'translucide', explication: 'Il éclaire la pièce sans laisser voir à travers.' },
          { id: 'carton', nom: 'Du carton', categorie: 'opaque', explication: 'Aucune lumière ne passe.' },
          { id: 'tole', nom: 'Une tôle de zinc', categorie: 'opaque', explication: 'Un métal ne laisse pas passer la lumière.' },
          { id: 'lait', nom: 'Une couche épaisse de lait', categorie: 'opaque', explication: 'Le lait diffuse la lumière dans tous les sens ; en couche épaisse, on ne voit plus rien à travers.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Calculer le diamètre d’une ombre',
      enonce: 'Une petite lampe (source ponctuelle) éclaire un disque opaque de 8 cm de diamètre placé à 20 cm d’elle. L’écran est à 80 cm de la lampe. Quel est le diamètre de l’ombre ?',
      etapes: ['Les bords de l’ombre sont donnés par les rayons qui partent de la lampe et frôlent le bord du disque : la lumière va en ligne droite.', 'Les triangles formés sont semblables (propriété de Thalès) : l’écran est 80 ÷ 20 = 4 fois plus loin de la lampe que le disque.', 'L’ombre est donc 4 fois plus large que le disque : 8 × 4 = 32 cm.'],
      conclusion: 'L’ombre a un diamètre de **32 cm**.',
    },
    {
      titre: 'Reconnaître une éclipse',
      enonce: 'Un soir de pleine lune, la Lune s’assombrit peu à peu et prend une couleur rouge sombre. Quelle éclipse observe-t-on ? Où est la Terre ?',
      etapes: ['La Lune s’assombrit : elle ne reçoit plus la lumière du Soleil, elle est dans une ombre.', 'Seule la Terre peut lui faire de l’ombre : la Terre est entre le Soleil et la Lune.'],
      conclusion: 'C’est une **éclipse de Lune** ; la Terre est **entre le Soleil et la Lune**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le papier calque est un milieu :',
      reponse: { type: 'choix', options: ['transparent', 'translucide', 'opaque'], correct: 1 },
      corrige: ['La lumière le traverse, mais on ne voit pas nettement à travers : il est **translucide**.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on la zone éclairée par une partie seulement d’une source étendue, autour de l’ombre ?',
      reponse: { type: 'texte', attendu: ['pénombre', 'la pénombre', 'penombre'] },
      corrige: ['C’est la **pénombre**.'],
    },
    {
      niveau: 2,
      enonce: 'La Lune est à environ 384 000 km de la Terre et la lumière va à 300 000 km/s. Combien de secondes la lumière renvoyée par la Lune met-elle pour nous parvenir ?',
      reponse: { type: 'nombre', valeur: 1.28, tolerance: 0.01 },
      corrige: ['Durée = distance ÷ vitesse.', 'Calcul : 384 000 ÷ 300 000 = 1,28.', 'La lumière met environ **1,28 s**.'],
    },
    {
      niveau: 2,
      enonce: 'Un disque opaque de 5 cm de diamètre est placé à 10 cm d’une source ponctuelle ; l’écran est à 50 cm de la source. Quel est le diamètre de l’ombre (en cm) ?',
      reponse: { type: 'nombre', valeur: 25 },
      corrige: ['L’écran est 50 ÷ 10 = 5 fois plus loin de la source que le disque.', 'Diamètre de l’ombre : 5 × 5 = 25 cm.'],
    },
    {
      niveau: 3,
      enonce: 'Explique, en décrivant un schéma, pourquoi une éclipse totale de Soleil n’est visible que depuis une petite région de la Terre, alors qu’une éclipse de Lune se voit de toute la moitié de la Terre où il fait nuit.',
      reponse: { type: 'libre' },
      indice: 'Compare la taille de l’ombre de la Lune sur la Terre et la taille de l’ombre de la Terre là où passe la Lune.',
      corrige: ['Éclipse de Soleil : Soleil, Lune et Terre alignés, la Lune au milieu. La Lune est petite : son cône d’ombre n’atteint la Terre que sur une petite région, où l’éclipse est totale ; autour, dans la pénombre, elle est partielle.', 'Éclipse de Lune : la Terre est au milieu. Son ombre est plus large que la Lune, qui y est entièrement plongée ; tous ceux qui voient la Lune, c’est-à-dire toute la moitié de la Terre où il fait nuit, voient l’éclipse.'],
    },
  ],
  questions: [
    { question: 'Pourquoi l’ombre est-elle floue sous un grand lampadaire et nette sous une petite lampe de poche éloignée ?', reponse: 'Le lampadaire est une source étendue : il donne une ombre entourée de pénombre. Une petite lampe se comporte comme une source ponctuelle : l’ombre a des bords nets.' },
    { question: 'Comment vérifier que la lumière se propage en ligne droite ?', reponse: 'Avec trois cartons percés devant une lampe : la lumière ne traverse les trois trous que s’ils sont alignés (on peut le vérifier avec un fil tendu).' },
  ],
  activite: {
    type: 'tp',
    titre: 'Étudier l’ombre et la pénombre',
    objectif: 'Mesurer le diamètre de l’ombre d’un disque selon sa position et selon la taille de la source.',
    consignes: [
      'Sur le banc virtuel (partie 6), avec la source ponctuelle, note le diamètre de l’ombre pour trois positions du disque.',
      'Recommence avec la source étendue et note aussi la pénombre.',
      'Vérifie une de tes mesures par le calcul (propriété de Thalès).',
    ],
    questions: [
      { question: 'Quand on rapproche le disque de la source, que devient l’ombre ?', reponse: 'Elle s’agrandit.' },
      { question: 'Qu’apporte la source étendue ?', reponse: 'Une pénombre autour de l’ombre : la lumière d’une partie de la source contourne le disque.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : ombre et pénombre d’un disque',
    duree: '50 min',
    objectifs: ['Mettre en évidence la propagation rectiligne de la lumière.', 'Mesurer et prévoir la taille d’une ombre.'],
    prerequis: ['Ombre et pénombre (cours, partie 3).', 'Proportionnalité (mathématiques).'],
    problematique: 'De quoi dépend la taille de l’ombre d’un objet, et pourquoi apparaît-il parfois une pénombre ?',
    hypotheses: ['Plus l’objet est près de la source, plus son ombre est grande.', 'Une grosse lampe donne une ombre aux bords flous.'],
    materiel: {
      virtuel: ['Banc d’optique (optique-labo, mode ombre) : source ponctuelle ou étendue, disque de 8 cm, écran à 80 cm.'],
      reel: ['Une petite lampe de poche (presque ponctuelle) et une grosse lampe à globe', 'Un disque de carton de 8 cm de diamètre sur une tige', 'Un écran blanc ou un mur', 'Un mètre ruban'],
    },
    securite: ['Les lampes chauffent : ne pas toucher le globe allumé.', 'Ne pas diriger la lumière vers les yeux.'],
    protocole: [
      'Placer la petite lampe à 80 cm de l’écran, dans la pièce obscurcie.',
      'Placer le disque à 20 cm de la lampe, mesurer le diamètre de l’ombre sur l’écran ; recommencer à 40 cm et à 60 cm.',
      'Remplacer la petite lampe par la grosse lampe ; mesurer l’ombre et le diamètre extérieur de la pénombre pour les mêmes positions.',
      'Comparer les mesures avec le calcul fait par la propriété de Thalès.',
    ],
    tableau: {
      titre: 'Diamètres mesurés sur l’écran',
      colonnes: [{ nom: 'Distance lampe–disque (cm)' }, { nom: 'Source' }, { nom: 'Ombre (cm)' }, { nom: 'Pénombre jusqu’à (cm)' }],
      lignes: [
        ['20', 'petite lampe', '', ''],
        ['40', 'petite lampe', '', ''],
        ['60', 'petite lampe', '', ''],
        ['20', 'grosse lampe', '', ''],
      ],
      attendu: [
        'Petite lampe : environ 32 cm à 20 cm, 16 cm à 40 cm, 11 cm à 60 cm, sans pénombre.',
        'Grosse lampe de 6 cm à 20 cm : ombre d’environ 14 cm entourée d’une pénombre jusqu’à environ 50 cm.',
      ],
    },
    observations: ['Dessine l’écran vu de face pour chaque source.', 'Note si les bords de l’ombre sont nets ou flous.'],
    questions: [
      { question: 'Comment varie l’ombre quand le disque s’éloigne de la lampe ? Pourquoi ?', reponse: 'Elle rapetisse : les rayons qui frôlent le disque s’écartent moins de l’axe quand le disque est loin de la lampe.', indices: ['Trace les deux rayons qui frôlent le disque pour deux positions.'] },
      { question: 'D’où vient la pénombre avec la grosse lampe ?', reponse: 'Chaque point de la pénombre reçoit la lumière d’une partie seulement de la lampe : l’autre partie est cachée par le disque.' },
      { question: 'Tes mesures confirment-elles le calcul ?', reponse: 'Oui, aux erreurs de mesure près : l’ombre se calcule avec la propriété de Thalès parce que la lumière va en ligne droite.' },
    ],
    conclusion: 'La lumière se propage en ligne droite : les bords de l’ombre sont tracés par les rayons qui frôlent l’objet, et la taille de l’ombre se calcule par proportionnalité. Une source ponctuelle donne une ombre nette ; une source étendue donne une ombre entourée d’une pénombre.',
    criteres: ['Les distances et diamètres sont mesurés avec leur unité.', 'Les schémas montrent les rayons qui frôlent le disque.', 'La conclusion explique la pénombre.'],
    sources: sourcesFiche('Propagation rectiligne de la lumière', 'banc d’optique (ombres par triangles semblables)'),
  },
  quiz: [
    { question: 'Dans un milieu transparent et homogène, la lumière se propage :', options: ['en ligne droite', 'en zigzag', 'en cercle', 'au hasard'], correct: 0, explication: 'C’est la propagation rectiligne.' },
    { question: 'Pendant une éclipse de Soleil :', options: ['la Terre est entre le Soleil et la Lune', 'la Lune est entre le Soleil et la Terre', 'le Soleil est entre la Terre et la Lune', 'la Lune est cachée par la Terre'], correct: 1, explication: 'La Lune cache le Soleil ; son ombre tombe sur la Terre.' },
    { question: 'Une source étendue donne :', options: ['une ombre seulement', 'une ombre entourée de pénombre', 'aucune ombre', 'une ombre plus nette qu’une source ponctuelle'], correct: 1, explication: 'Une partie de la source éclaire la zone autour de l’ombre : c’est la pénombre.' },
  ],
  references: references('Propagation rectiligne de la lumière', 'physique'),
};

export default P7;
