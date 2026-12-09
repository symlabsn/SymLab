// Mathématiques 6e, G8 : Géométrie dans l'espace.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
const G8 = {
  ref: 'maths-6e:G8',
  version: '0.1',
  redaction: {
    par: 'SymLab (brouillon rédigé avec l’aide d’une IA)',
    le: '2026-12-09',
    note: 'À relire par un professeur de mathématiques avant publication.',
  },
  objectifs: [
    'Reconnaître le cube, le pavé droit et le cylindre, et décrire leurs faces, arêtes et sommets.',
    'Lire une représentation en perspective cavalière et construire un patron.',
    'Calculer le volume d’un pavé droit, d’un cube et d’un cylindre, et convertir des unités de volume.',
  ],
  prerequis: ['Aires du rectangle et du disque (chapitre G7).', 'Droites parallèles et perpendiculaires (chapitre G3).'],
  cours: [
    {
      titre: '1. Le pavé droit et le cube',
      texte: `Un **pavé droit** (ou parallélépipède rectangle) est un solide limité par **6 faces** rectangulaires. Il a **12 arêtes** et **8 sommets**. Ses faces opposées sont superposables et parallèles ; ses dimensions sont la longueur, la largeur et la hauteur.

Un **cube** est un pavé droit dont les 6 faces sont des carrés : ses 12 arêtes ont la même longueur.

Une boîte d’allumettes, une brique ou un carton sont des objets en forme de pavé droit ; un dé à jouer a la forme d’un cube.`,
    },
    {
      titre: '2. Perspective cavalière et patron',
      texte: `En **perspective cavalière**, la face avant est dessinée en vraie grandeur ; les arêtes « fuyantes » sont des segments parallèles entre eux, raccourcis ; les arêtes **cachées** sont dessinées en **pointillés**.

Un **patron** est une figure plane qui, une fois pliée, permet de fabriquer le solide sans que des faces se recouvrent. Le patron d’un pavé droit est formé de 6 rectangles, celui d’un cube de 6 carrés. Un même solide peut avoir plusieurs patrons différents.`,
    },
    {
      titre: '3. Volume du pavé droit et du cube',
      texte: `Le **volume** d’un solide mesure l’espace qu’il occupe. Le **cm³** est le volume d’un cube de 1 cm d’arête.

- Pavé droit de longueur L, de largeur l et de hauteur h : V = L × l × h.
- Cube d’arête c : V = c × c × c.

Conversions : 1 dm³ = 1 000 cm³ et 1 m³ = 1 000 dm³. Pour les liquides : **1 L = 1 dm³**.`,
    },
    {
      titre: '4. Le cylindre',
      texte: `Un **cylindre** a deux **bases**, des disques superposables situés dans des plans parallèles, et une **face latérale** courbe. Sa **hauteur** est la distance entre les deux bases.

Le patron d’un cylindre est formé de deux disques et d’un rectangle ; la longueur de ce rectangle est égale au périmètre d’une base.

Volume : V = aire de la base × hauteur = π × r × r × h, avec π ≈ 3,14. Un puits, une boîte de conserve ou un tuyau ont la forme d’un cylindre.`,
    },
  ],
  essentiel: [
    {
      type: 'vocabulaire',
      titre: 'Pavé droit',
      texte: '6 faces rectangulaires, 12 arêtes, 8 sommets. Le cube est un pavé droit dont toutes les faces sont des carrés.',
    },
    {
      type: 'formule',
      titre: 'Volumes',
      texte: 'Pavé droit : V = L × l × h. Cube : V = c × c × c. Cylindre : V = π × r × r × h.',
    },
    {
      type: 'regle',
      titre: 'Unités de volume',
      texte: '1 m³ = 1 000 dm³ ; 1 dm³ = 1 000 cm³ ; 1 L = 1 dm³.',
    },
    {
      type: 'definition',
      titre: 'Patron',
      texte: 'Figure plane qui, pliée, permet de fabriquer le solide sans recouvrement.',
    },
  ],
  visualisations: [
    {
      widget: 'solides',
      titre: 'Le pavé droit : perspective, patron et volume',
      consigne: 'Fais tourner le pavé, clique sur une face, puis déplie-le avec le curseur pour obtenir son patron. Change les dimensions et observe le volume.',
      props: { solide: 'pave', dimensions: { longueur: 4, largeur: 3, hauteur: 2 }, patron: true, volume: true },
    },
    {
      widget: 'solides',
      titre: 'Le cube et son patron',
      consigne: 'Déplie le cube : compte les carrés du patron et vérifie que les 12 arêtes ont la même longueur.',
      props: { solide: 'cube', dimensions: { arete: 3 }, patron: true, volume: true },
    },
  ],
  exemples: [
    {
      titre: 'Volume d’un carton',
      enonce: 'Un carton a la forme d’un pavé droit de 40 cm de longueur, 30 cm de largeur et 20 cm de hauteur. Calcule son volume en cm³, puis en litres.',
      etapes: ['V = L × l × h.', 'On calcule 40 × 30 × 20 = 24 000, soit 24 000 cm³.', '1 L = 1 dm³ = 1 000 cm³ : on divise par 1 000.'],
      conclusion: 'Le carton a un volume de 24 000 cm³, soit **24 L**.',
    },
    {
      titre: 'Volume d’une boîte cylindrique',
      enonce: 'Une boîte cylindrique a un rayon de 5 cm et une hauteur de 10 cm. Calcule une valeur approchée de son volume, avec π ≈ 3,14.',
      etapes: ['Aire de la base : 3,14 × 5 × 5 = 78,5, soit environ 78,5 cm².', 'Volume : 78,5 × 10 = 785.'],
      conclusion: 'Le volume vaut environ **785 cm³**, soit 0,785 L.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Combien d’arêtes un pavé droit possède-t-il ?',
      reponse: { type: 'nombre', valeur: 12 },
      corrige: ['4 arêtes sur la face du dessus, 4 sur la face du dessous et 4 verticales : **12 arêtes**.'],
    },
    {
      niveau: 1,
      enonce: 'Dans une représentation en perspective cavalière, comment dessine-t-on les arêtes cachées ?',
      reponse: { type: 'choix', options: ['En traits pleins', 'En pointillés', 'On ne les dessine pas', 'En couleur'], correct: 1 },
      corrige: ['Les arêtes cachées sont dessinées **en pointillés**.'],
    },
    {
      niveau: 2,
      enonce: 'Calcule le volume d’un cube de 4 cm d’arête (en cm³).',
      reponse: { type: 'nombre', valeur: 64 },
      corrige: ['V = c × c × c.', 'On calcule 4 × 4 × 4 = 64 : le volume est **64 cm³**.'],
    },
    {
      niveau: 2,
      enonce: 'Un aquarium en forme de pavé droit mesure 50 cm de longueur, 20 cm de largeur et 30 cm de hauteur. Combien de litres d’eau peut-il contenir ?',
      reponse: { type: 'nombre', valeur: 30 },
      corrige: ['On calcule 50 × 20 × 30 = 30 000, soit 30 000 cm³.', '1 L = 1 000 cm³, donc l’aquarium contient **30 L**.'],
    },
    {
      niveau: 3,
      enonce: 'Un réservoir cylindrique a un rayon de 1 m et une hauteur de 2 m. Combien de litres d’eau peut-il contenir, avec π ≈ 3,14 ?',
      reponse: { type: 'nombre', valeur: 6280 },
      indice: 'Calcule le volume en m³, puis convertis : 1 m³ = 1 000 dm³ = 1 000 L.',
      corrige: ['V = π × r × r × h ≈ 3,14 × 1 × 1 × 2 = 6,28, soit environ 6,28 m³.', '1 m³ = 1 000 L : le réservoir contient environ **6 280 L**.'],
    },
    {
      niveau: 3,
      enonce: 'Le patron d’un cube est formé de 6 carrés et a une aire totale de 54 cm². Quel est le volume de ce cube (en cm³) ?',
      reponse: { type: 'nombre', valeur: 27 },
      corrige: ['Aire d’un carré : 54 : 6 = 9, soit 9 cm² ; l’arête mesure donc 3 cm, car 3 × 3 = 9.', 'Volume : 3 × 3 × 3 = 27, soit **27 cm³**.'],
    },
  ],
  questions: [
    {
      question: 'Pourquoi un patron de cube a-t-il toujours 6 carrés ?',
      reponse: 'Parce que le cube a 6 faces, toutes carrées, et qu’un patron représente chaque face une seule fois.',
    },
    {
      question: 'Le rectangle du patron d’un cylindre peut-il avoir n’importe quelle longueur ?',
      reponse: 'Non : il s’enroule autour des deux disques, donc sa longueur est égale au périmètre d’une base, 2 × π × r.',
    },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Déplier un pavé',
    objectif: 'Passer du solide au patron et relier les dimensions au volume.',
    consignes: [
      'Fais tourner le pavé et compte ses faces, ses arêtes et ses sommets.',
      'Déplie-le complètement avec le curseur : combien de rectangles de chaque taille vois-tu ?',
      'Change les dimensions pour obtenir un cube de 2 cm d’arête : quel volume affiche-t-on ?',
    ],
    visualisation: {
      widget: 'solides',
      titre: 'Ton pavé',
      props: { solide: 'pave', dimensions: { longueur: 4, largeur: 3, hauteur: 2 }, patron: true, volume: true },
    },
    questions: [
      {
        question: 'Combien de rectangles de chaque taille le patron d’un pavé de 4 cm × 3 cm × 2 cm contient-il ?',
        reponse: 'Deux de chaque : 2 de 4 cm sur 3 cm, 2 de 4 cm sur 2 cm et 2 de 3 cm sur 2 cm.',
      },
      {
        question: 'Quel est le volume d’un cube de 2 cm d’arête ?',
        reponse: '2 × 2 × 2 = 8, soit 8 cm³.',
      },
    ],
  },
  simulation: null,
  sansSimulation: 'Les solides se manipulent dans la visualisation de la partie 6 (rotation, patron, volume) ; une simulation 3D séparée n’est pas encore prévue pour ce chapitre.',
  quiz: [
    {
      question: 'Combien de sommets un cube possède-t-il ?',
      options: ['6', '8', '12', '4'],
      correct: 1,
      explication: 'Un cube a 6 faces, 12 arêtes et 8 sommets.',
    },
    {
      question: 'Le volume d’un pavé droit de 5 cm × 2 cm × 3 cm est :',
      options: ['10 cm³', '30 cm³', '31 cm³', '30 cm²'],
      correct: 1,
      explication: '5 × 2 × 3 = 30 ; un volume s’exprime en cm³.',
    },
    {
      question: '1 L est égal à :',
      options: ['1 cm³', '10 cm³', '100 cm³', '1 dm³'],
      correct: 3,
      explication: '1 L = 1 dm³ = 1 000 cm³.',
    },
    {
      question: 'Le patron d’un cylindre est formé de :',
      options: ['6 rectangles', 'deux disques et un rectangle', 'un disque et un triangle', 'deux rectangles'],
      correct: 1,
      explication: 'Les deux bases sont des disques ; la face latérale déroulée est un rectangle.',
    },
  ],
  references: [
    {
      titre: 'Fascicule Mathématiques 6e (version 10.17), chapitre « Géométrie dans l’espace »',
      auteur: 'Projet ADEM Dakar (Inspection d’académie de Dakar, financement AFD), 2017',
      droits: 'lien seulement',
      note: 'Référence du programme, diffusée gratuitement sur le portail SENPROF ; SymLab n’en reprend ni les textes ni les exercices.',
    },
    {
      titre: 'Cours, exemples, exercices et quiz de cette page',
      auteur: 'SymLab',
      droits: 'contenu original SymLab',
      note: 'Brouillon du 9 décembre 2026, à relire par un enseignant.',
    },
  ],
};

export default G8;
