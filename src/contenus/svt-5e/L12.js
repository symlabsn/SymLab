// SVT 5e, L12 : Importance et gestion des roches sédimentaires.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Exemples sénégalais (calcaire de Pout, phosphates de Taïba et Lam-Lam) : vérifiés le
// 9 décembre 2026, voir docs/curriculum/validation-log.md.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L12 = {
  ref: 'svt-5e:L12',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Expliquer l’importance des roches sédimentaires.',
    'Proposer des solutions pour une gestion durable des roches.',
    'Organiser une activité de sensibilisation sur la gestion durable des roches.',
  ],
  prerequis: ['L’origine et les caractères des roches sédimentaires (leçon 11).'],
  cours: [
    {
      titre: '1. Des roches très utiles',
      texte: `- **Le calcaire** sert à fabriquer le **ciment** : on cuit à très haute température un mélange de calcaire et d’argile, puis on le broie. Au Sénégal, du calcaire est extrait près de **Pout**, dans la région de Thiès, pour les cimenteries. Le calcaire donne aussi la chaux.
- **Les phosphates**, extraits dans la région de Thiès (**Taïba**, **Lam-Lam**), servent surtout à fabriquer des **engrais**.
- **L’argile** sert à faire des briques, des tuiles, des poteries et des canaris : mouillée, elle se modèle, puis elle durcit à la cuisson.
- **Le sable et les graviers** entrent dans le béton et le mortier des constructions.
- **Le sel** sert à l’alimentation et à la conservation des aliments, comme le poisson salé-séché.

Certaines roches sédimentaires poreuses (sables, grès, calcaires) contiennent aussi l’**eau des nappes** que l’on pompe dans les puits et les forages, et le pétrole et le gaz se trouvent dans des roches sédimentaires.`,
    },
    {
      titre: '2. Une ressource à gérer durablement',
      texte: `Ces roches se sont formées en des milliers, souvent des millions d’années : à notre échelle, elles ne se renouvellent pas. Leur exploitation pose aussi des problèmes :
- les **carrières** détruisent le paysage et des terres cultivables, et produisent poussière et bruit ;
- le **prélèvement de sable sur les plages** aggrave l’érosion côtière : la mer avance et menace maisons et routes ;
- les **déchets des mines** peuvent recouvrir des champs et des pâturages.

**Des solutions pour une gestion durable :**
- n’exploiter que dans les zones autorisées et respecter l’interdiction de prélever le sable des plages ;
- **remettre en état** les carrières après l’exploitation : les remblayer, les reboiser ou en faire des bassins de retenue d’eau ;
- **recycler** les gravats de démolition et **économiser** les matériaux ;
- informer et **sensibiliser** la population.`,
    },
    {
      titre: '3. Organiser une action de sensibilisation',
      texte: `1. **Choisir un problème proche** : extraction de sable, carrière, briqueterie, saline…
2. **S’informer** : observer, prendre des photos (avec autorisation), interroger un maçon, un potier, un agriculteur ou un élu, lire des documents.
3. **Proposer des solutions** réalistes, adaptées à la localité.
4. **Choisir un support** : affiche, sketch, exposé, message radio, exposition au collège.
5. **Présenter** l’action, puis **recueillir les réactions** pour l’améliorer.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Importance', texte: 'Les roches sédimentaires fournissent des matériaux (calcaire du ciment, argile des briques, sable et graviers du béton), des engrais (phosphates), du sel, et contiennent l’eau des nappes.' },
    { type: 'definition', titre: 'Ressource non renouvelable', texte: 'Ressource qui se forme beaucoup plus lentement qu’on ne l’utilise : à l’échelle humaine, elle s’épuise.' },
    { type: 'methode', titre: 'Gérer durablement', texte: 'Exploiter dans les zones autorisées, remettre les carrières en état, recycler les gravats, économiser les matériaux et sensibiliser la population.' },
  ],
  visualisations: [
    {
      widget: 'roches-labo',
      titre: 'Reconnaître les roches utiles',
      consigne: 'Fais les tests sur chaque roche, puis pense à l’usage qui correspond à ses propriétés.',
      props: { mode: 'tests', roches: ['calcaire', 'gres', 'argile', 'sel-gemme', 'marne'] },
    },
    {
      widget: 'tri-categories',
      titre: 'À quoi servent ces roches ?',
      consigne: 'Range chaque matériau selon son principal usage.',
      props: {
        categories: [
          { id: 'construction', nom: 'Construction' },
          { id: 'agriculture', nom: 'Agriculture' },
          { id: 'quotidien', nom: 'Alimentation et vie quotidienne' },
        ],
        elements: [
          { id: 'calcaire', nom: 'Le calcaire de Pout', categorie: 'construction', explication: 'Cuit avec de l’argile, il donne le ciment.' },
          { id: 'sable', nom: 'Le sable et les graviers', categorie: 'construction', explication: 'Ils entrent dans le béton et le mortier.' },
          { id: 'briques', nom: 'L’argile des briques', categorie: 'construction', explication: 'Modelée puis cuite, elle donne des briques et des tuiles.' },
          { id: 'phosphate', nom: 'Les phosphates de Taïba', categorie: 'agriculture', explication: 'Ils servent à fabriquer des engrais.' },
          { id: 'sel', nom: 'Le sel du Saloum', categorie: 'quotidien', explication: 'Il sale et conserve les aliments.' },
          { id: 'canari', nom: 'L’argile des canaris', categorie: 'quotidien', explication: 'Les canaris gardent l’eau au frais.' },
        ],
      },
    },
    {
      widget: 'tri-categories',
      titre: 'Gestion durable ou non ?',
      consigne: 'Range chaque pratique.',
      props: {
        categories: [
          { id: 'durable', nom: 'Gestion durable' },
          { id: 'non-durable', nom: 'Gestion non durable' },
        ],
        elements: [
          { id: 'reboiser', nom: 'Remblayer et reboiser une carrière abandonnée', categorie: 'durable', explication: 'Le terrain retrouve une utilité.' },
          { id: 'recycler', nom: 'Recycler les gravats de démolition', categorie: 'durable', explication: 'On extrait moins de roche neuve.' },
          { id: 'zones', nom: 'Extraire seulement dans les zones autorisées', categorie: 'durable', explication: 'On protège les zones fragiles.' },
          { id: 'plage', nom: 'Prélever du sable sur la plage', categorie: 'non-durable', explication: 'La côte s’érode et la mer avance.' },
          { id: 'abandon', nom: 'Abandonner une carrière sans la remettre en état', categorie: 'non-durable', explication: 'Les trous restent dangereux et inutiles.' },
          { id: 'dechets', nom: 'Laisser les déchets de la mine sur les champs', categorie: 'non-durable', explication: 'Les terres cultivables sont perdues.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Du calcaire au ciment',
      enonce: 'Pourquoi les cimenteries s’installent-elles près des gisements de calcaire, comme à Pout ?',
      etapes: ['Le ciment est fabriqué en cuisant à très haute température un mélange de calcaire et d’argile, puis en le broyant.', 'Il faut d’énormes quantités de calcaire : l’extraire tout près évite de longs transports.'],
      conclusion: 'Le calcaire est la **matière première principale** du ciment.',
    },
    {
      titre: 'Reboiser une carrière',
      enonce: 'Une carrière abandonnée a la forme d’un rectangle de 120 m sur 50 m. On veut y planter un arbre pour 25 m². Combien d’arbres faut-il ?',
      etapes: ['Aire de la carrière : 120 × 50 = 6 000 m².', 'Nombre d’arbres : 6 000 ÷ 25 = 240.'],
      conclusion: 'Il faut **240 arbres** pour reboiser la carrière.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Les phosphates extraits dans la région de Thiès servent surtout à fabriquer :',
      reponse: { type: 'choix', options: ['du ciment', 'des engrais', 'des briques', 'du sel'], correct: 1 },
      corrige: ['Des **engrais**, qui enrichissent les sols cultivés.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle roche sédimentaire, cuite avec de l’argile, sert à fabriquer le ciment ?',
      reponse: { type: 'texte', attendu: ['calcaire', 'le calcaire', 'du calcaire'] },
      corrige: ['Le **calcaire**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans cet exemple, on cuit 4 parts de calcaire pour 1 part d’argile pour fabriquer du ciment. Quelle masse de calcaire faut-il pour 500 kg d’argile (en kg) ?',
      reponse: { type: 'nombre', valeur: 2000 },
      corrige: ['Masse de calcaire : 4 × 500 = 2 000 kg.'],
    },
    {
      niveau: 2,
      enonce: 'Pourquoi interdit-on de prélever du sable sur les plages ?',
      reponse: { type: 'libre' },
      corrige: ['Le sable de la plage protège la côte contre les vagues.', 'Si on l’enlève, l’érosion côtière s’aggrave : la mer avance et menace maisons, routes et cultures ; ce sable se renouvelle très lentement.'],
    },
    {
      niveau: 3,
      enonce: 'Une carrière de calcaire va ouvrir près d’un village. Propose trois mesures pour une exploitation durable, et une action pour informer les habitants.',
      reponse: { type: 'libre' },
      indice: 'Pense aux champs, à l’eau, à la poussière, et à ce que devient la carrière à la fin.',
      corrige: ['Mesures possibles : limiter la zone exploitée et protéger les champs et les points d’eau ; arroser les pistes pour réduire la poussière ; remblayer et reboiser la carrière à la fin, ou en faire un bassin de retenue d’eau.', 'Information : une réunion au village, des affiches, un message à la radio locale.'],
    },
  ],
  questions: [
    { question: 'Pourquoi dit-on que les roches sédimentaires sont des ressources non renouvelables à notre échelle ?', reponse: 'Parce qu’elles se forment en des milliers ou des millions d’années, beaucoup plus lentement qu’on ne les exploite.' },
    { question: 'Comment remettre en état une carrière abandonnée ?', reponse: 'En la remblayant, en la reboisant, ou en la transformant en bassin de retenue d’eau ou en espace vert.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Préparer une campagne de sensibilisation',
    objectif: 'Proposer des solutions de gestion durable d’une roche exploitée près de chez soi et les faire connaître.',
    consignes: [
      'Fais les tests et les deux tris de la partie 6.',
      'En groupe, choisis une roche exploitée près de chez toi (sable, calcaire, argile, sel, phosphate) : où est-elle extraite, à quoi sert-elle, quels problèmes cause son exploitation ?',
      'Interroge un adulte (maçon, potier, agriculteur) ou lis les documents donnés par le professeur.',
      'Prépare une affiche ou un court sketch avec trois solutions, puis présente-le à une autre classe.',
    ],
    questions: [
      { question: 'Quel problème ton groupe a-t-il choisi ?', reponse: 'Réponse selon le groupe : il doit être lié à l’exploitation d’une roche sédimentaire de la localité.' },
      { question: 'Quelles solutions proposes-tu ?', reponse: 'Par exemple : remettre les carrières en état, respecter les zones interdites, recycler les gravats, économiser les matériaux.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : reconnaître des roches utiles',
    duree: '50 min',
    objectifs: ['Reconnaître quatre roches sédimentaires par des tests simples.', 'Relier les propriétés d’une roche à son usage.'],
    prerequis: ['Les caractères des roches sédimentaires (leçon 11).'],
    problematique: 'Comment reconnaître une roche sédimentaire et choisir celle qui convient à un usage ?',
    hypotheses: ['Une roche qui fait effervescence contient du calcaire et peut servir à fabriquer du ciment.', 'Une roche qui devient une pâte avec l’eau peut être modelée et cuite pour faire des briques.'],
    materiel: {
      virtuel: ['Tests sur les roches sédimentaires (roches-labo, mode tests).'],
      reel: [
        'Des échantillons de calcaire, de grès, d’argile et de sel gemme (ou de gros sel)',
        'De l’acide chlorhydrique dilué en flacon compte-gouttes, manipulé par le professeur, ou du vinaigre blanc',
        'Une pointe en acier (un clou), un compte-gouttes d’eau, une loupe, des soucoupes étiquetées',
      ],
    },
    securite: ['L’acide chlorhydrique dilué est irritant : seul le professeur le manipule ; porter des lunettes ; rincer à grande eau en cas de contact.', 'Ne pas goûter les échantillons.'],
    protocole: [
      'Placer chaque échantillon dans une soucoupe étiquetée.',
      'Déposer une goutte d’acide (ou de vinaigre) et noter s’il se forme des bulles.',
      'Essayer de rayer l’échantillon avec la pointe en acier.',
      'Déposer une goutte d’eau et observer ce qu’elle devient.',
      'Observer à la loupe, compléter le tableau, puis proposer un usage pour chaque roche.',
    ],
    tableau: {
      titre: 'Résultats des tests',
      colonnes: [{ nom: 'Roche' }, { nom: 'Acide' }, { nom: 'Pointe en acier' }, { nom: 'Goutte d’eau' }, { nom: 'Usage' }],
      lignes: [
        ['Calcaire', '', '', '', ''],
        ['Grès', '', '', '', ''],
        ['Argile', '', '', '', ''],
        ['Sel gemme', '', '', '', ''],
      ],
      attendu: [
        'Calcaire : effervescence vive, rayé, l’eau s’infiltre lentement ; usage : ciment, chaux.',
        'Grès : pas d’effervescence (sauf si son ciment est calcaire), non rayé, l’eau s’infiltre ; usage : pierre de construction.',
        'Argile : pas d’effervescence, rayée, devient une pâte avec l’eau ; usage : briques, tuiles, poteries, canaris.',
        'Sel gemme : pas d’effervescence, rayé, se dissout dans l’eau ; usage : alimentation, conservation des aliments.',
      ],
    },
    observations: ['Décris ce que tu vois à la loupe pour chaque roche (grains, cristaux, fossiles).'],
    questions: [
      { question: 'Quelle roche peut servir à fabriquer le ciment ? Pourquoi ?', reponse: 'Le calcaire : l’effervescence montre qu’il contient du calcaire, la matière première du ciment.', indices: ['Relis la partie 1 du cours.'] },
      { question: 'Pourquoi l’argile convient-elle pour fabriquer des briques et des canaris ?', reponse: 'Mouillée, elle devient une pâte qu’on peut modeler, puis elle durcit à la cuisson.' },
      { question: 'Comment reconnaître le sel gemme sans le goûter ?', reponse: 'Il se dissout dans une goutte d’eau et, à la loupe, il montre des cristaux souvent cubiques.' },
    ],
    conclusion: 'Des tests simples permettent de reconnaître les roches sédimentaires et leurs propriétés : le calcaire sert à fabriquer le ciment, l’argile les briques et les poteries, le grès la construction, le sel l’alimentation. Ces ressources se renouvellent très lentement : il faut les exploiter de façon durable.',
    criteres: ['Les quatre tests sont faits sur chaque roche, dans le respect des consignes de sécurité.', 'Le tableau est complet.', 'Chaque usage proposé est justifié par une propriété.'],
    sources: sourcesFiche('Importance et gestion des roches sédimentaires', 'tests sur les roches sédimentaires (resultatTest)'),
  },
  quiz: [
    { question: 'Le ciment est fabriqué surtout à partir de :', options: ['sel et sable', 'calcaire et argile', 'phosphate et grès', 'craie et sel'], correct: 1, explication: 'Le mélange calcaire-argile est cuit à très haute température, puis broyé.' },
    { question: 'Prélever du sable sur les plages :', options: ['protège la côte', 'aggrave l’érosion côtière', 'n’a aucun effet', 'fabrique du sel'], correct: 1, explication: 'Sans son sable, la côte est attaquée par les vagues.' },
    { question: 'Gérer durablement une carrière, c’est :', options: ['l’abandonner après usage', 'la remettre en état après l’exploitation', 'l’agrandir sans limite', 'y déposer des déchets'], correct: 1, explication: 'Remblayer, reboiser ou créer une retenue d’eau rend le terrain utile.' },
  ],
  references: references('Importance et gestion des roches sédimentaires', 'terre'),
};

export default L12;
