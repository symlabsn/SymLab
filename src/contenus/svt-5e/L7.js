// SVT 5e, L7 : La reproduction chez les plantes à fleurs.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L7 = {
  ref: 'svt-5e:L7',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les éléments de l’appareil reproducteur d’une plante à fleurs et représenter l’étamine et le pistil.',
    'Exploiter des résultats expérimentaux sur la nécessité de la pollinisation et en décrire les étapes.',
    'Expliquer l’origine des graines et du fruit.',
  ],
  prerequis: ['Les parties d’une plante et la germination (SVT 6e).', 'Gamètes et fécondation (leçon 6).'],
  cours: [
    {
      titre: '1. La fleur, organe de la reproduction',
      texte: `Une fleur complète comprend, de l’extérieur vers l’intérieur :
- les **sépales** (le calice) et les **pétales** (la corolle), qui protègent la fleur et attirent les insectes ;
- les **étamines**, organes **mâles** : chacune a un **filet** surmonté d’une **anthère**, qui produit les **grains de pollen** ;
- le **pistil**, organe **femelle** : le **stigmate** (gluant), le **style**, puis l’**ovaire**, renflé, qui contient un ou plusieurs **ovules**.

Le grain de pollen apporte le gamète mâle ; l’ovule contient le gamète femelle.`,
    },
    {
      titre: '2. La pollinisation',
      texte: `La **pollinisation** est le transport du pollen d’une anthère jusqu’au stigmate d’une fleur de la même espèce.
- Elle est **directe** si le pollen tombe sur le pistil de la même fleur, **croisée** s’il vient d’une autre fleur.
- Le pollen est transporté par le **vent** (mil, maïs : fleurs discrètes, pollen très abondant et léger), par les **animaux** (abeilles, papillons, oiseaux qui viennent chercher le nectar et repartent couverts de pollen) ou par l’**Homme** (pollinisation à la main, par exemple pour le palmier dattier).

**Des expériences le montrent** : on enlève les étamines de jeunes fleurs encore fermées (castration) et on les enferme dans un sachet de tissu fin.
- Fleurs castrées et enfermées : **pas de fruit**.
- Fleurs castrées, enfermées, puis pollinisées à la main avec le pollen d’une autre fleur : **un fruit se forme**.
- Fleurs témoins, laissées libres : **des fruits se forment**.

Sans pollen sur le stigmate, il n’y a pas de fruit.`,
    },
    {
      titre: '3. De la fleur au fruit et à la graine',
      texte: `Sur le stigmate, le grain de pollen **germe** : il forme un long **tube pollinique** qui traverse le style jusqu’à un ovule. Le gamète mâle s’unit au gamète femelle de l’ovule : c’est la **fécondation**, qui donne une cellule-œuf, puis un **embryon**.

Ensuite :
- chaque **ovule** fécondé devient une **graine**, qui contient l’embryon et des réserves ;
- l’**ovaire** grossit et devient le **fruit**, qui contient les graines ;
- les pétales et les étamines fanent et tombent.

Exemples : la mangue contient une graine (un ovule fécondé), la tomate en contient beaucoup. Chez l’arachide, après la fécondation, l’ovaire s’enfonce dans le sol où se forme la gousse. Chez le bissap, ce sont les sépales, devenus charnus et rouges, qu’on récolte autour du fruit.

Semée dans de bonnes conditions, la graine germe et donne une nouvelle plante.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Organes reproducteurs', texte: 'Étamines (organes mâles : filet et anthère à pollen) ; pistil (organe femelle : stigmate, style, ovaire avec ovules).' },
    { type: 'definition', titre: 'Pollinisation', texte: 'Transport du pollen des anthères jusqu’au stigmate d’une fleur de la même espèce.' },
    { type: 'propriete', titre: 'Origine du fruit et de la graine', texte: 'Après la fécondation, l’ovule devient la graine et l’ovaire devient le fruit.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Les pièces de la fleur',
      consigne: 'Range chaque pièce selon son rôle.',
      props: {
        categories: [
          { id: 'male', nom: 'Organe mâle' },
          { id: 'femelle', nom: 'Organe femelle' },
          { id: 'enveloppe', nom: 'Enveloppe de la fleur' },
        ],
        elements: [
          { id: 'anthere', nom: 'L’anthère', categorie: 'male', explication: 'Elle produit les grains de pollen.' },
          { id: 'filet', nom: 'Le filet', categorie: 'male', explication: 'Il porte l’anthère : filet et anthère forment l’étamine.' },
          { id: 'stigmate', nom: 'Le stigmate', categorie: 'femelle', explication: 'Partie gluante du pistil qui retient le pollen.' },
          { id: 'ovaire', nom: 'L’ovaire', categorie: 'femelle', explication: 'Il contient les ovules et deviendra le fruit.' },
          { id: 'style', nom: 'Le style', categorie: 'femelle', explication: 'Il relie le stigmate à l’ovaire ; le tube pollinique le traverse.' },
          { id: 'petale', nom: 'Le pétale', categorie: 'enveloppe', explication: 'Coloré, il attire les insectes pollinisateurs.' },
          { id: 'sepale', nom: 'Le sépale', categorie: 'enveloppe', explication: 'Souvent vert, il protège le bouton floral.' },
        ],
      },
    },
    {
      widget: 'ordre-etapes',
      titre: 'De la fleur à la nouvelle plante',
      consigne: 'Remets les étapes dans l’ordre.',
      props: {
        etapes: [
          'La fleur s’ouvre : les anthères libèrent le pollen',
          'Pollinisation : un insecte ou le vent dépose du pollen sur le stigmate',
          'Le grain de pollen germe et forme un tube pollinique',
          'Fécondation dans l’ovule',
          'L’ovule devient graine et l’ovaire devient fruit',
          'La graine tombe ou est transportée, puis germe',
        ],
        cycle: true,
      },
    },
  ],
  exemples: [
    {
      titre: 'Exploiter l’expérience de la castration',
      enonce: 'On compare des fleurs castrées et enfermées (pas de fruit) et des fleurs castrées, enfermées puis pollinisées à la main (un fruit). Que montre cette comparaison ?',
      etapes: ['Les deux lots ne diffèrent que par l’apport de pollen sur le stigmate.', 'Seul le lot qui a reçu du pollen donne un fruit.'],
      conclusion: 'La **pollinisation est nécessaire** à la formation du fruit.',
    },
    {
      titre: 'Compter les ovules fécondés',
      enonce: 'Une gousse de niébé contient 12 graines. Combien d’ovules ont été fécondés au moins ? Pourquoi ?',
      etapes: ['Chaque graine provient d’un ovule fécondé.', 'Il y a 12 graines, donc au moins 12 ovules fécondés, donc au moins 12 grains de pollen ont germé.'],
      conclusion: 'Une graine correspond à un ovule fécondé.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Après la fécondation, l’ovaire devient :',
      reponse: { type: 'choix', options: ['la graine', 'le fruit', 'le pollen', 'la fleur'], correct: 1 },
      corrige: ['L’**ovaire** devient le **fruit** ; les ovules deviennent les graines.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle partie de l’étamine produit le pollen ?',
      reponse: { type: 'texte', attendu: ['anthère', 'l’anthère', 'l anthère', 'anthere'] },
      corrige: ['C’est l’**anthère**.'],
    },
    {
      niveau: 2,
      enonce: 'Les fleurs de mil sont petites, sans couleurs vives, et produisent un pollen très abondant et léger. Par quel agent sont-elles probablement pollinisées ? Justifie.',
      reponse: { type: 'libre' },
      corrige: ['Par le **vent** : pas besoin de couleurs pour attirer des insectes, et un pollen léger et abondant a plus de chances d’atteindre un stigmate.'],
    },
    {
      niveau: 2,
      enonce: 'Une tomate contient 40 graines. Combien d’ovules fécondés cela représente-t-il ?',
      reponse: { type: 'nombre', valeur: 40 },
      corrige: ['Chaque graine vient d’un ovule fécondé : **40** ovules fécondés.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un verger de manguiers, on a utilisé un insecticide pendant la floraison. La récolte de mangues est très faible. Propose une explication.',
      reponse: { type: 'libre' },
      indice: 'Qui transporte le pollen des fleurs de manguier ?',
      corrige: ['L’insecticide a tué les insectes pollinisateurs.', 'Sans eux, beaucoup de fleurs n’ont pas été pollinisées, donc pas fécondées : elles n’ont pas donné de fruits.'],
    },
  ],
  questions: [
    { question: 'Pourquoi enlève-t-on les étamines avant l’ouverture de la fleur dans l’expérience ?', reponse: 'Pour que la fleur ne puisse pas recevoir son propre pollen : on contrôle ainsi complètement l’apport de pollen.' },
    { question: 'À quoi sert le sachet de tissu fin ?', reponse: 'Il empêche les insectes et le vent d’apporter du pollen, tout en laissant passer l’air et la lumière.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Disséquer une fleur',
    objectif: 'Identifier et dessiner les pièces d’une fleur, en particulier l’étamine et le pistil.',
    consignes: [
      'Fais d’abord le tri des pièces florales et remets les étapes dans l’ordre (partie 6).',
      'Avec une grande fleur (flamboyant, hibiscus, fleur de courge), détache les pièces de l’extérieur vers l’intérieur et compte-les.',
      'Observe une anthère et du pollen à la loupe, puis coupe l’ovaire en travers pour voir les ovules.',
      'Dessine une étamine et un pistil, et remplis la fiche.',
    ],
    questions: [
      { question: 'Combien d’étamines et de pistils as-tu trouvés ?', reponse: 'Réponse selon la fleur ; une fleur a souvent plusieurs étamines et un seul pistil.' },
      { question: 'Que vois-tu dans l’ovaire coupé ?', reponse: 'De petites boules blanches : les ovules, qui deviendront les graines.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : dissection d’une fleur',
    duree: '55 min',
    objectifs: ['Identifier les pièces florales et leur rôle.', 'Dessiner l’étamine et le pistil.'],
    prerequis: ['La fleur (cours, partie 1).'],
    problematique: 'Quelles pièces de la fleur participent à la reproduction ?',
    materiel: {
      virtuel: ['Tri des pièces florales et étapes de la fleur à la plante (partie 6).'],
      reel: ['Une grande fleur fraîche (flamboyant, hibiscus ou courge)', 'Une loupe, une pince fine, une lame de rasoir montée ou un scalpel (manipulés par le professeur)', 'Du papier blanc et du ruban adhésif'],
    },
    securite: ['La lame est coupante : couper sur un support, en éloignant les doigts, avec l’accord du professeur.', 'Certaines personnes sont allergiques au pollen : ne pas le respirer de près.'],
    protocole: [
      'Détacher les sépales, les compter et les coller sur la feuille.',
      'Faire de même avec les pétales, puis les étamines.',
      'Observer une anthère à la loupe et la frotter sur du papier noir pour voir le pollen.',
      'Détacher le pistil, repérer le stigmate, le style et l’ovaire.',
      'Couper l’ovaire en travers et observer les ovules à la loupe.',
    ],
    tableau: {
      titre: 'Pièces de la fleur',
      colonnes: [{ nom: 'Pièce' }, { nom: 'Nombre' }, { nom: 'Couleur' }, { nom: 'Rôle' }],
      lignes: [
        ['Sépales', '', '', ''],
        ['Pétales', '', '', ''],
        ['Étamines', '', '', ''],
        ['Pistil', '', '', ''],
      ],
      attendu: [
        'Sépales et pétales : enveloppes qui protègent et attirent.',
        'Étamines : organes mâles, l’anthère produit le pollen.',
        'Pistil : organe femelle ; l’ovaire contient les ovules.',
      ],
    },
    observations: ['Dessine une étamine et un pistil en les légendant.', 'Décris le pollen à la loupe (couleur, aspect).'],
    questions: [
      { question: 'Quelle pièce deviendra le fruit, et laquelle deviendra les graines ?', reponse: 'L’ovaire deviendra le fruit, les ovules deviendront les graines.', indices: ['Relis la partie 3 du cours.'] },
      { question: 'Pourquoi le stigmate est-il gluant ?', reponse: 'Pour retenir les grains de pollen apportés par le vent ou les insectes.' },
      { question: 'Ta fleur est-elle plutôt pollinisée par les insectes ou par le vent ? Justifie.', reponse: 'Par les insectes si elle est grande, colorée, parfumée ou riche en nectar ; par le vent si elle est petite, discrète, avec beaucoup de pollen léger.' },
    ],
    conclusion: 'La fleur porte les organes reproducteurs : les étamines produisent le pollen, le pistil contient les ovules dans l’ovaire. Après la pollinisation et la fécondation, l’ovaire devient le fruit et les ovules deviennent les graines.',
    criteres: ['Les pièces sont collées dans l’ordre et comptées.', 'Les dessins de l’étamine et du pistil sont légendés.', 'Les règles de sécurité sont respectées.'],
    sources: sourcesFiche('La reproduction chez les plantes à fleurs', null),
  },
  quiz: [
    { question: 'Le pollen est produit par :', options: ['l’ovaire', 'l’anthère', 'le stigmate', 'le pétale'], correct: 1, explication: 'L’anthère, au sommet de l’étamine.' },
    { question: 'Des fleurs castrées et enfermées dans un sachet :', options: ['donnent des fruits', 'ne donnent pas de fruits', 'donnent plus de fruits', 'deviennent des graines'], correct: 1, explication: 'Sans pollen sur le stigmate, pas de fécondation, donc pas de fruit.' },
    { question: 'Une graine provient :', options: ['d’un pétale', 'd’un ovule fécondé', 'd’un grain de pollen seul', 'du style'], correct: 1, explication: 'Après la fécondation, l’ovule devient la graine.' },
  ],
  references: references('La reproduction chez les plantes à fleurs', 'vie'),
};

export default L7;
