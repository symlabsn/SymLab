// SVT 5e, L1 : Le cadre de vie.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L1 = {
  ref: 'svt-5e:L1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les caractéristiques de l’espace urbain et de l’espace rural.',
    'Identifier les causes et les conséquences de la dégradation du cadre de vie, en ville et à la campagne.',
    'Proposer des solutions et rédiger un compte rendu sur le cadre de vie.',
  ],
  prerequis: ['Les composantes d’un milieu de vie (SVT 6e, leçon 1).', 'L’action de l’Homme sur le milieu (SVT 6e).'],
  cours: [
    {
      titre: '1. Qu’est-ce que le cadre de vie ?',
      texte: `Le **cadre de vie** est l’ensemble des lieux où nous vivons chaque jour et de ce qui les équipe : la maison, la rue, le quartier ou le village, l’école, les lieux de travail, les marchés, les espaces publics.

Il comprend aussi les **aménagements** qui rendent la vie possible et agréable : routes et pistes, eau potable, électricité, évacuation des eaux usées (**assainissement**), collecte des ordures, centres de santé, espaces verts.`,
    },
    {
      titre: '2. L’espace urbain et l’espace rural',
      texte: `L’**espace urbain** (la ville) se reconnaît à :
- une population nombreuse et serrée (forte densité) ;
- des constructions en dur, souvent à étages, et de nombreuses infrastructures : routes goudronnées, hôpitaux, écoles, marchés, réseaux d’eau, d’électricité et d’égouts ;
- des activités de commerce, d’industrie et de services.

L’**espace rural** (la campagne) se reconnaît à :
- une population moins nombreuse, regroupée en villages ou dispersée ;
- des champs, des pâturages, des forêts et des cours d’eau ;
- des activités agricoles : culture, élevage, pêche, cueillette ;
- moins d’équipements : pistes, puits et forages, cases de santé.`,
    },
    {
      titre: '3. Un cadre de vie qui se dégrade',
      texte: `**En ville**, la population augmente vite, en partie à cause de l’**exode rural** (départ des habitants de la campagne vers la ville). On construit parfois sans plan, jusque dans des zones basses qui se remplissent d’eau en hivernage. Les ordures mal collectées, les eaux usées dans les rues, les embouteillages et le bruit dégradent le cadre de vie.
Conséquences : **inondations**, maladies (paludisme, diarrhées), air pollué, manque d’espaces verts.

**À la campagne**, on coupe les arbres pour le bois de chauffe, le charbon ou de nouveaux champs (**déforestation**) ; les **feux de brousse** et le **surpâturage** laissent le sol nu ; les puits et les mares peuvent être souillés.
Conséquences : **érosion** des sols, baisse des récoltes, avancée du désert, départ des jeunes vers la ville.`,
    },
    {
      titre: '4. Améliorer le cadre de vie',
      texte: `Des solutions existent, à plusieurs échelles :
- **aménager** : plans d’urbanisme, canaux d’évacuation des eaux de pluie, réseaux d’assainissement, collecte et tri des ordures ;
- **protéger** : reboiser, lutter contre les feux de brousse, utiliser des foyers améliorés qui consomment moins de bois ;
- **agir ensemble** : journées de nettoyage du quartier (set setal), entretien des espaces publics ;
- **sensibiliser** : expliquer aux habitants les gestes utiles, par des affiches, des causeries ou des sketchs.

Un **compte rendu** présente ce qu’on a observé (où, quand, quoi), les causes, les conséquences et les solutions proposées.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Cadre de vie', texte: 'Ensemble des lieux où l’on vit et des aménagements qui les équipent (eau, routes, assainissement, santé…).' },
    { type: 'vocabulaire', titre: 'Exode rural', texte: 'Départ des habitants de la campagne vers la ville.' },
    { type: 'propriete', titre: 'Dégradation', texte: 'Constructions sans plan, ordures, eaux usées, déforestation et feux de brousse dégradent le cadre de vie ; aménager, reboiser et sensibiliser l’améliorent.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Ville ou campagne ?',
      consigne: 'Range chaque élément dans l’espace où on le rencontre le plus souvent, puis vérifie.',
      props: {
        categories: [
          { id: 'urbain', nom: 'Espace urbain' },
          { id: 'rural', nom: 'Espace rural' },
        ],
        elements: [
          { id: 'immeuble', nom: 'Un immeuble de plusieurs étages', categorie: 'urbain', explication: 'Les constructions à étages logent beaucoup de monde sur peu de place : forte densité.' },
          { id: 'champ', nom: 'Un champ de mil', categorie: 'rural', explication: 'L’agriculture est l’activité principale de l’espace rural.' },
          { id: 'echangeur', nom: 'Un échangeur routier', categorie: 'urbain', explication: 'Les grandes infrastructures routières servent une circulation dense.' },
          { id: 'forage', nom: 'Un forage qui alimente le village', categorie: 'rural', explication: 'Sans réseau d’eau, le village s’approvisionne à un forage ou à un puits.' },
          { id: 'usine', nom: 'Une usine', categorie: 'urbain', explication: 'L’industrie se concentre surtout dans les villes et à leur bord.' },
          { id: 'paturage', nom: 'Un pâturage avec un troupeau de zébus', categorie: 'rural', explication: 'L’élevage a besoin de grands espaces.' },
          { id: 'case-sante', nom: 'Une case de santé', categorie: 'rural', explication: 'Petit poste de soins des villages, moins équipé qu’un hôpital.' },
          { id: 'egout', nom: 'Un réseau d’égouts', categorie: 'urbain', explication: 'Le réseau d’assainissement collectif existe surtout en ville.' },
        ],
      },
    },
    {
      widget: 'tri-categories',
      titre: 'Cause ou conséquence ?',
      consigne: 'Pour la dégradation du cadre de vie, range chaque fait : est-ce une cause ou une conséquence ?',
      props: {
        categories: [
          { id: 'cause', nom: 'Cause' },
          { id: 'consequence', nom: 'Conséquence' },
        ],
        elements: [
          { id: 'deforestation', nom: 'Couper les arbres pour le charbon', categorie: 'cause', explication: 'La déforestation laisse le sol sans protection.' },
          { id: 'erosion', nom: 'Le sol est emporté par la pluie et le vent', categorie: 'consequence', explication: 'C’est l’érosion, conséquence d’un sol nu.' },
          { id: 'bas-fond', nom: 'Construire dans une zone basse', categorie: 'cause', explication: 'L’eau de pluie s’y accumule.' },
          { id: 'inondation', nom: 'Des maisons inondées en hivernage', categorie: 'consequence', explication: 'Conséquence des constructions en zone inondable et du manque de canaux.' },
          { id: 'ordures', nom: 'Des ordures jetées dans les caniveaux', categorie: 'cause', explication: 'Elles bouchent l’évacuation de l’eau et attirent mouches et rats.' },
          { id: 'paludisme', nom: 'Plus de cas de paludisme', categorie: 'consequence', explication: 'Les eaux stagnantes favorisent les moustiques qui transmettent le paludisme.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Un quartier inondé',
      enonce: 'Après de fortes pluies, un quartier construit dans un ancien bas-fond reste sous l’eau plusieurs jours. Explique la situation et propose des solutions.',
      etapes: [
        'Cause principale : les maisons sont dans une zone basse où l’eau de pluie converge naturellement.',
        'Causes aggravantes : sol recouvert de béton et de goudron (l’eau ne s’infiltre plus), caniveaux bouchés par les ordures.',
        'Conséquences : maisons et biens abîmés, eaux stagnantes, moustiques et maladies.',
        'Solutions : canaux et bassins de rétention, curage des caniveaux, ne plus construire dans les zones inondables.',
      ],
      conclusion: 'Un bon aménagement tient compte du relief et de l’écoulement de l’eau.',
    },
    {
      titre: 'Un village qui perd ses arbres',
      enonce: 'Autour d’un village, on coupe beaucoup d’arbres pour le bois de cuisine. Quelles conséquences, et que proposer ?',
      etapes: [
        'Sans arbres, le sol est nu : la pluie et le vent l’emportent (érosion).',
        'Les récoltes baissent et il faut aller de plus en plus loin chercher du bois.',
        'Solutions : reboiser, protéger les jeunes arbres, utiliser des foyers améliorés.',
      ],
      conclusion: 'La déforestation dégrade le cadre de vie rural ; on peut la freiner.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le départ des habitants de la campagne vers la ville s’appelle :',
      reponse: { type: 'choix', options: ['l’urbanisme', 'l’exode rural', 'l’assainissement', 'la déforestation'], correct: 1 },
      corrige: ['C’est l’**exode rural**.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on l’évacuation et le traitement des eaux usées et des déchets ?',
      reponse: { type: 'texte', attendu: ['assainissement', 'l’assainissement', 'l assainissement'] },
      corrige: ['C’est l’**assainissement**.'],
    },
    {
      niveau: 2,
      enonce: 'Donne deux caractéristiques de l’espace urbain et deux caractéristiques de l’espace rural.',
      reponse: { type: 'libre' },
      corrige: [
        'Espace urbain : population nombreuse et dense ; nombreuses infrastructures (routes, hôpitaux, réseaux d’eau et d’égouts) ; commerce et industrie.',
        'Espace rural : population moins nombreuse ; champs et pâturages ; activités agricoles ; moins d’équipements (pistes, puits, cases de santé).',
      ],
    },
    {
      niveau: 2,
      enonce: 'Parmi ces actions, laquelle aide à lutter contre l’érosion des sols à la campagne ?',
      reponse: { type: 'choix', options: ['Faire des feux de brousse', 'Reboiser', 'Augmenter le nombre de bêtes sur le pâturage', 'Couper les haies'], correct: 1 },
      corrige: ['Les arbres et leurs racines protègent et retiennent le sol : il faut **reboiser**.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un village, une seule mare sert à la fois à boire, à abreuver les animaux, à se laver et à laver le linge. Explique pourquoi cela dégrade le cadre de vie et propose deux solutions.',
      reponse: { type: 'libre' },
      indice: 'Pense à ce que deviennent le savon, les déjections des animaux et l’eau que l’on boit.',
      corrige: [
        'L’eau de la mare est souillée par le savon, la saleté et les déjections : boire cette eau peut rendre malade (diarrhées).',
        'Solutions possibles : creuser ou réparer un puits ou un forage pour l’eau de boisson ; réserver un endroit pour le bétail ; laver le linge loin de l’eau de boisson.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi l’exode rural peut-il dégrader le cadre de vie en ville ?', reponse: 'La population de la ville augmente plus vite que les logements et les équipements : on construit sans plan, parfois en zone inondable, et les services (eau, ordures, transports) ne suivent pas.' },
    { question: 'Pourquoi un sol couvert de béton aggrave-t-il les inondations ?', reponse: 'L’eau de pluie ne peut plus s’infiltrer dans le sol : elle ruisselle et s’accumule dans les zones basses.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Enquête sur mon cadre de vie',
    objectif: 'Observer son quartier ou son village, repérer ce qui le dégrade et proposer des solutions.',
    consignes: [
      'Fais d’abord les deux tris de la partie 6 pour revoir les caractéristiques et les causes.',
      'Pendant une semaine, observe ton quartier ou ton village et remplis le tableau de la fiche.',
      'Classe chaque problème : cause ou conséquence ? Propose une solution réaliste pour chacun.',
      'Rédige un court compte rendu et présente-le à la classe.',
    ],
    questions: [
      { question: 'Ton quartier est-il plutôt urbain ou rural ? Justifie avec deux observations.', reponse: 'Réponse personnelle ; elle doit citer des caractéristiques du cours (densité, constructions, activités, équipements).' },
      { question: 'Quel problème te paraît le plus urgent, et pourquoi ?', reponse: 'Réponse personnelle ; elle doit relier le problème à ses conséquences (santé, sécurité, environnement).' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’enquête : le cadre de vie de mon quartier ou de mon village',
    duree: '1 semaine d’observation, puis 55 min en classe',
    objectifs: ['Décrire son cadre de vie avec les mots du cours.', 'Identifier causes et conséquences d’une dégradation et proposer des solutions.'],
    prerequis: ['Caractéristiques des espaces urbain et rural (cours, partie 2).', 'Causes de la dégradation (cours, partie 3).'],
    problematique: 'Quels problèmes dégradent le cadre de vie de mon quartier ou de mon village, et comment y remédier ?',
    materiel: {
      virtuel: ['Les deux tris de la partie 6 (ville ou campagne ; cause ou conséquence).'],
      reel: ['Un cahier et un crayon', 'Si possible, un téléphone pour photographier (sans photographier les personnes sans leur accord)'],
    },
    securite: [
      'Observer depuis la rue ou des lieux publics, accompagné, sans entrer chez les gens.',
      'Ne pas toucher aux ordures ni aux eaux usées.',
      'Demander l’accord des personnes avant de les interroger ou de les photographier.',
    ],
    protocole: [
      'Dessiner un plan simple du quartier ou du village avec l’école, la maison et les lieux importants.',
      'Noter les équipements présents : eau, électricité, routes ou pistes, collecte des ordures, santé, espaces verts.',
      'Noter chaque problème observé, avec le lieu et la date.',
      'Pour chaque problème, chercher une cause et une conséquence, puis proposer une solution.',
      'Rédiger le compte rendu : lieu, observations, causes, conséquences, solutions.',
    ],
    tableau: {
      titre: 'Problèmes observés',
      colonnes: [{ nom: 'Problème observé' }, { nom: 'Lieu et date' }, { nom: 'Cause probable' }, { nom: 'Conséquence' }, { nom: 'Solution proposée' }],
      lignes: [
        ['', '', '', '', ''],
        ['', '', '', '', ''],
        ['', '', '', '', ''],
      ],
      attendu: ['Chaque ligne relie un fait observé à une cause et à une conséquence.', 'Les solutions sont réalistes et à la portée des habitants ou de la commune.'],
    },
    observations: ['Décris en trois phrases ton quartier ou ton village (espace urbain ou rural, équipements).', 'Joins ton plan simple ou une photo d’un lieu propre et d’un lieu à améliorer.'],
    questions: [
      { question: 'Quelle observation montre que ton quartier est urbain ou rural ?', reponse: 'Par exemple : des immeubles, des routes goudronnées et un marché (urbain) ; ou des champs, un puits et des cases (rural).', indices: ['Relis la partie 2 du cours.'] },
      { question: 'Choisis un problème et explique comment il agit sur la santé des habitants.', reponse: 'Par exemple : les eaux stagnantes favorisent les moustiques, donc le paludisme ; les ordures attirent mouches et rats.' },
      { question: 'Quelle action la classe pourrait-elle mener pour sensibiliser les habitants ?', reponse: 'Par exemple : une affiche, une journée de nettoyage avec les habitants, une causerie, un sketch.' },
    ],
    conclusion: 'Le cadre de vie dépend des aménagements et du comportement des habitants. En reliant chaque problème à sa cause, on peut proposer des solutions adaptées et sensibiliser la population.',
    criteres: ['Le tableau contient au moins trois problèmes réellement observés.', 'Chaque problème a une cause, une conséquence et une solution cohérentes.', 'Le compte rendu est clair et respecte les personnes observées.'],
    sources: sourcesFiche('Le cadre de vie', null),
  },
  quiz: [
    { question: 'Lequel de ces éléments caractérise surtout l’espace rural ?', options: ['Un réseau d’égouts', 'Des champs et des pâturages', 'Des immeubles à étages', 'Des embouteillages'], correct: 1, explication: 'L’espace rural est d’abord un espace agricole.' },
    { question: 'Construire dans une zone basse favorise :', options: ['les inondations', 'l’érosion éolienne', 'la déforestation', 'l’exode rural'], correct: 0, explication: 'L’eau de pluie s’accumule dans les zones basses.' },
    { question: 'Un foyer amélioré sert à :', options: ['cuire plus vite le riz', 'consommer moins de bois', 'chauffer la maison', 'faire de l’électricité'], correct: 1, explication: 'Il brûle moins de bois pour la même cuisson : on coupe moins d’arbres.' },
  ],
  references: references('Le cadre de vie', 'vie'),
};

export default L1;
