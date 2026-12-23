// SVT 5e, L2 : Les pollutions et leurs conséquences.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L2 = {
  ref: 'svt-5e:L2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les différentes formes de pollution (air, eau, sol, bruit).',
    'Identifier les causes et les conséquences des pollutions.',
    'Proposer des moyens de lutte et sensibiliser les populations.',
  ],
  prerequis: ['Le cadre de vie et sa dégradation (leçon 1).', 'Les chaînes alimentaires (SVT 6e).'],
  cours: [
    {
      titre: '1. Polluer, c’est quoi ?',
      texte: `Une **pollution** est l’introduction dans le milieu (air, eau, sol) d’une substance ou d’une énergie (bruit, chaleur) qui le rend nuisible aux êtres vivants.

- Le **polluant** est ce qui pollue (fumée, plastique, pesticide, bruit…).
- Le **pollueur** est celui qui le rejette (une usine, un véhicule, un ménage, un champ traité…).

Une pollution peut être **accidentelle** (une citerne qui se renverse) ou **chronique** (des rejets qui se répètent chaque jour).`,
    },
    {
      titre: '2. Les différentes formes de pollution',
      texte: `- **Pollution de l’air** : fumées des usines et des véhicules, poussières, ordures brûlées à l’air libre.
- **Pollution de l’eau** : eaux usées et égouts rejetés sans traitement, produits chimiques, hydrocarbures (marées noires), engrais et pesticides entraînés par la pluie.
- **Pollution du sol** : ordures ménagères et sachets plastiques, piles, huiles de vidange, excès de pesticides.
- **Pollution sonore** : bruit des klaxons, des moteurs, des haut-parleurs, des chantiers.`,
    },
    {
      titre: '3. Les conséquences',
      texte: `**Sur la santé** : maladies respiratoires (toux, asthme) dues à l’air pollué ; diarrhées et choléra dus à l’eau souillée ; troubles de l’audition et du sommeil dus au bruit.

**Sur les êtres vivants et les milieux** : des animaux avalent des sachets plastiques et en meurent ; les poissons meurent quand l’eau manque de dioxygène ou contient des produits toxiques ; les sols pollués produisent moins.

Certains polluants passent d’un être vivant à l’autre le long des **chaînes alimentaires** : un poisson contaminé peut contaminer celui qui le mange.`,
    },
    {
      titre: '4. Lutter contre les pollutions',
      texte: `- **Réduire** : moins de sachets plastiques, moins de produits chimiques, entretien des véhicules.
- **Trier et recycler** les déchets plutôt que les brûler ou les jeter.
- **Traiter** les eaux usées avant de les rejeter.
- **Protéger** les sources d’eau de boisson.
- **Sensibiliser** et faire respecter les règles (par exemple sur le bruit ou les rejets des usines).

Chacun peut agir : jeter ses déchets dans une poubelle, ne pas brûler les plastiques, économiser l’eau.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Pollution', texte: 'Introduction dans le milieu d’une substance ou d’une énergie qui le rend nuisible aux êtres vivants.' },
    { type: 'vocabulaire', titre: 'Polluant et pollueur', texte: 'Le polluant est ce qui pollue ; le pollueur est celui qui le rejette.' },
    { type: 'propriete', titre: 'Formes de pollution', texte: 'On distingue la pollution de l’air, de l’eau, du sol et la pollution sonore ; leurs effets touchent la santé et tous les êtres vivants.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Quelle forme de pollution ?',
      consigne: 'Range chaque source de pollution selon le milieu qu’elle pollue d’abord.',
      props: {
        categories: [
          { id: 'air', nom: 'Air' },
          { id: 'eau', nom: 'Eau' },
          { id: 'sol', nom: 'Sol' },
          { id: 'bruit', nom: 'Bruit' },
        ],
        elements: [
          { id: 'fumee', nom: 'La fumée noire d’un vieux camion', categorie: 'air', explication: 'Gaz et particules rejetés dans l’air.' },
          { id: 'egout', nom: 'Un égout qui se déverse dans la mer', categorie: 'eau', explication: 'Les eaux usées non traitées polluent la mer.' },
          { id: 'sachets', nom: 'Des sachets plastiques enterrés dans un champ', categorie: 'sol', explication: 'Le plastique reste des dizaines d’années dans le sol.' },
          { id: 'klaxons', nom: 'Les klaxons d’un embouteillage', categorie: 'bruit', explication: 'Un bruit fort et répété est une pollution sonore.' },
          { id: 'ordures-brulees', nom: 'Des ordures brûlées à l’air libre', categorie: 'air', explication: 'La combustion des déchets, surtout des plastiques, rejette des fumées toxiques.' },
          { id: 'vidange', nom: 'De l’huile de vidange versée par terre', categorie: 'sol', explication: 'Elle s’infiltre et peut atteindre la nappe d’eau souterraine.' },
          { id: 'maree-noire', nom: 'Une marée noire', categorie: 'eau', explication: 'Le pétrole répandu en mer recouvre l’eau, les oiseaux et les plages.' },
          { id: 'haut-parleur', nom: 'Un haut-parleur très puissant la nuit', categorie: 'bruit', explication: 'Le bruit nocturne trouble le sommeil.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Pourquoi les poissons meurent près d’un égout',
      enonce: 'Près d’un égout qui rejette des eaux usées dans une lagune, on trouve des poissons morts. Explique.',
      etapes: [
        'Les eaux usées apportent beaucoup de matières organiques et de sels minéraux.',
        'Les algues se multiplient, puis meurent ; des micro-organismes décomposent toute cette matière.',
        'Cette décomposition consomme le dioxygène dissous dans l’eau.',
        'Les poissons, privés de dioxygène, meurent asphyxiés.',
      ],
      conclusion: 'Les eaux usées doivent être traitées avant d’être rejetées dans le milieu.',
    },
    {
      titre: 'Un polluant qui remonte la chaîne alimentaire',
      enonce: 'Un pesticide est entraîné par la pluie dans un fleuve. On en retrouve dans les poissons, puis chez les oiseaux qui les mangent. Pourquoi ?',
      etapes: [
        'Les petits organismes de l’eau absorbent le pesticide.',
        'Les poissons mangent beaucoup de ces organismes : le pesticide s’accumule dans leur corps.',
        'Les oiseaux mangent beaucoup de poissons : ils en accumulent encore plus.',
      ],
      conclusion: 'Certains polluants se concentrent le long des chaînes alimentaires.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le bruit d’un chantier toute la journée est une pollution :',
      reponse: { type: 'choix', options: ['de l’air', 'de l’eau', 'sonore', 'du sol'], correct: 2 },
      corrige: ['Le bruit est une **pollution sonore**.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on celui qui rejette un polluant ?',
      reponse: { type: 'texte', attendu: ['pollueur', 'le pollueur', 'un pollueur'] },
      corrige: ['C’est le **pollueur**.'],
    },
    {
      niveau: 2,
      enonce: 'Vrai ou faux ? « Brûler les sachets plastiques est une bonne façon de se débarrasser de la pollution. » Justifie.',
      reponse: { type: 'choix', options: ['Vrai', 'Faux'], correct: 1 },
      corrige: ['**Faux** : la combustion des plastiques rejette des fumées toxiques ; on remplace une pollution du sol par une pollution de l’air.'],
    },
    {
      niveau: 2,
      enonce: 'Cite une conséquence de la pollution de l’eau sur la santé humaine et une conséquence sur les animaux.',
      reponse: { type: 'libre' },
      corrige: ['Santé humaine : diarrhées, choléra (eau de boisson souillée).', 'Animaux : poissons morts par manque de dioxygène ou par produits toxiques ; oiseaux englués par une marée noire.'],
    },
    {
      niveau: 3,
      enonce: 'Ton école veut lancer une campagne contre les sachets plastiques. Propose trois actions concrètes et explique ce que chacune change.',
      reponse: { type: 'libre' },
      indice: 'Pense à réduire, trier, remplacer et informer.',
      corrige: [
        'Exemples : installer des poubelles et trier les plastiques (moins de déchets dans la cour et les rues) ;',
        'encourager les sacs réutilisables (moins de sachets utilisés) ;',
        'faire des affiches ou un sketch pour les parents (informer pour changer les habitudes).',
      ],
    },
  ],
  questions: [
    { question: 'Quelle différence entre une pollution accidentelle et une pollution chronique ?', reponse: 'L’accidentelle arrive une fois, de façon imprévue (une citerne renversée) ; la chronique se répète tous les jours (les fumées d’une usine, les égouts).' },
    { question: 'Pourquoi protège-t-on particulièrement les sources d’eau de boisson ?', reponse: 'Parce qu’une eau de boisson polluée rend directement malade ceux qui la boivent (diarrhées, choléra).' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Repérer les pollutions autour de l’école',
    objectif: 'Identifier des pollutions réelles, leurs causes et leurs conséquences, et proposer des solutions.',
    consignes: [
      'Fais le tri de la partie 6 pour revoir les quatre formes de pollution.',
      'Autour de l’école, repère au moins une pollution de chaque forme (air, eau, sol, bruit).',
      'Remplis le tableau de la fiche : source, pollueur, conséquences, solution.',
      'Prépare une affiche de sensibilisation sur la pollution qui te semble la plus grave.',
    ],
    questions: [
      { question: 'Quelle pollution as-tu trouvée la plus fréquente autour de l’école ?', reponse: 'Réponse personnelle, à justifier par les observations notées dans le tableau.' },
      { question: 'Ta solution dépend-elle des élèves, des habitants ou de la commune ?', reponse: 'Réponse personnelle ; elle doit montrer qui peut agir (par exemple les élèves pour le tri, la commune pour la collecte).' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'investigation',
    titre: 'Fiche d’investigation : les pollutions autour de mon école',
    duree: '2 × 55 min (sortie, puis mise en commun)',
    objectifs: ['Reconnaître les quatre formes de pollution sur le terrain.', 'Relier chaque pollution à sa cause, à ses conséquences et à une solution.'],
    prerequis: ['Formes de pollution (cours, partie 2).', 'Conséquences sur la santé et les êtres vivants (cours, partie 3).'],
    problematique: 'Quelles pollutions touchent les abords de l’école, et lesquelles peut-on réduire nous-mêmes ?',
    hypotheses: ['La pollution du sol par les déchets plastiques est la plus visible.', 'Le bruit est plus fort près de la route qu’au fond de la cour.'],
    materiel: {
      virtuel: ['Le tri de la partie 6 (formes de pollution).'],
      reel: ['Un cahier, un crayon, une montre', 'Des gants si l’on ramasse des déchets avec le professeur'],
    },
    securite: [
      'Sortie encadrée par le professeur, sans traverser seul la route.',
      'Ne pas toucher les déchets à mains nues ni s’approcher des eaux usées.',
      'Ne pas respirer de près les fumées.',
    ],
    protocole: [
      'Choisir trois lieux : l’entrée de l’école près de la route, la cour, un terrain voisin.',
      'Dans chaque lieu, rester 5 minutes et noter ce que l’on voit, entend et sent.',
      'Compter les déchets visibles sur une surface d’environ 2 m sur 2 m.',
      'Noter le bruit : faible, moyen ou fort (peut-on se parler sans crier ?).',
      'En classe, classer les observations par forme de pollution et chercher les solutions.',
    ],
    tableau: {
      titre: 'Relevé des pollutions',
      colonnes: [{ nom: 'Lieu' }, { nom: 'Pollution observée' }, { nom: 'Forme (air, eau, sol, bruit)' }, { nom: 'Pollueur probable' }, { nom: 'Solution' }],
      lignes: [
        ['Entrée de l’école', '', '', '', ''],
        ['Cour', '', '', '', ''],
        ['Terrain voisin', '', '', '', ''],
      ],
      attendu: ['Chaque pollution est rangée dans la bonne forme.', 'Le pollueur et la solution sont cohérents avec l’observation.'],
    },
    observations: ['Combien de déchets as-tu comptés dans chaque lieu ?', 'Où le bruit était-il le plus fort ?'],
    questions: [
      { question: 'Tes hypothèses sont-elles confirmées par tes relevés ?', reponse: 'Réponse à justifier avec les nombres de déchets et les niveaux de bruit notés.', indices: ['Compare les trois lieux ligne par ligne.'] },
      { question: 'Quelle pollution les élèves peuvent-ils réduire eux-mêmes ?', reponse: 'Par exemple la pollution du sol par les déchets : poubelles, tri, journée de ramassage.' },
      { question: 'Pourquoi les pollutions de l’eau sont-elles dangereuses même quand on ne les voit pas ?', reponse: 'Des microbes ou des produits dissous peuvent être invisibles mais rendre l’eau dangereuse à boire.' },
    ],
    conclusion: 'Autour de l’école, plusieurs formes de pollution existent. Les identifier, trouver leur cause et proposer des solutions permet d’agir et de sensibiliser les habitants.',
    criteres: ['Les observations sont précises (lieu, nombre, niveau de bruit).', 'Les formes de pollution sont correctement identifiées.', 'Les solutions proposées sont réalistes.'],
    sources: sourcesFiche('Les pollutions et leurs conséquences', null),
  },
  quiz: [
    { question: 'Une marée noire pollue surtout :', options: ['l’air', 'l’eau', 'le sol d’un champ', 'le bruit'], correct: 1, explication: 'Le pétrole se répand à la surface de la mer.' },
    { question: 'Les eaux usées rejetées dans une lagune peuvent tuer les poissons parce que :', options: ['l’eau devient trop froide', 'leur décomposition consomme le dioxygène de l’eau', 'elles contiennent trop de sel', 'elles font du bruit'], correct: 1, explication: 'Les décomposeurs consomment le dioxygène dissous.' },
    { question: 'Le meilleur geste face aux sachets plastiques est :', options: ['les brûler', 'les enterrer', 'en utiliser moins et les trier', 'les jeter dans le caniveau'], correct: 2, explication: 'Réduire et trier évite de polluer l’air ou le sol.' },
  ],
  references: references('Les pollutions et leurs conséquences', 'vie'),
};

export default L2;
