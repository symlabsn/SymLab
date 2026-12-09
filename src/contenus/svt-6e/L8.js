// SVT 6e, L8 : Comment obtenir une nouvelle plante ?
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L8 = {
  ref: 'svt-6e:L8',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Formuler des hypothèses sur les conditions de la germination et proposer un protocole pour les tester.',
    'Décrire les parties d’une graine et les étapes de la germination, et en faire un dessin d’observation.',
    'Expliquer le rôle des parties de la graine (réserves des cotylédons, plantule).',
  ],
  prerequis: ['Changer une seule condition à la fois dans une expérience (L4).', 'Faire un dessin d’observation (L6, L7).'],
  cours: [
    {
      titre: '1. Les parties d’une graine',
      texte: `Ouvrons une graine de niébé ou d’arachide après l’avoir laissée gonfler dans l’eau :
- une enveloppe, le **tégument**, la protège ;
- deux grosses masses, les **cotylédons**, contiennent des **réserves** (amidon, matières grasses, protéines) ;
- entre eux se trouve une petite plante, la **plantule** (ou embryon), avec une **radicule** (future racine), une **tigelle** (future tige) et une **gemmule** (futures feuilles).

La graine est vivante : sa plantule est au repos tant qu’elle reste sèche.`,
    },
    {
      titre: '2. Les étapes de la germination',
      texte: `La **germination** est le passage de la graine à la jeune plante :
1. la graine absorbe de l’eau et **gonfle** ;
2. le tégument se déchire et la **radicule** sort, puis s’enfonce vers le bas ;
3. la **tigelle** s’allonge vers le haut ;
4. les premières **feuilles** s’ouvrent : la plantule devient verte et fabrique sa matière à la lumière ;
5. les cotylédons se vident de leurs réserves, se flétrissent et tombent.`,
    },
    {
      titre: '3. Les conditions de la germination',
      texte: `Une graine vivante germe seulement si elle a :
- de l’**eau** ;
- de l’**air** (le dioxygène qu’elle respire) ;
- une **température** convenable (une graine de niébé ne germe pas au froid d’un réfrigérateur).

La **lumière** n’est pas nécessaire à la germination du niébé : à l’obscurité, la graine germe, mais la plantule reste jaune pâle et s’allonge beaucoup (elle est étiolée). Une graine abîmée ou trop vieille peut ne pas germer, même dans de bonnes conditions.`,
    },
    {
      titre: '4. Obtenir une plante autrement',
      texte: `On peut aussi obtenir une nouvelle plante sans graine, à partir d’un morceau de plante : c’est la **multiplication végétative**. On plante des boutures de tige de manioc, des tubercules de patate douce ou des rejets de bananier. La nouvelle plante est alors identique à la plante de départ.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Parties de la graine', texte: 'Tégument (enveloppe), cotylédons (réserves), plantule (radicule, tigelle, gemmule).' },
    { type: 'propriete', titre: 'Conditions de la germination', texte: 'Une graine vivante germe avec de l’eau, de l’air et une température convenable ; la lumière n’est pas nécessaire.' },
    { type: 'methode', titre: 'Expérience témoin', texte: 'On compare chaque montage à un témoin qui a toutes les conditions ; un seul facteur change à la fois.' },
  ],
  visualisations: [
    {
      widget: 'germination',
      titre: 'Les conditions de la germination',
      consigne: 'Fais avancer les jours et compare chaque pot au témoin A. Change aussi les conditions toi-même.',
      props: {},
    },
  ],
  exemples: [
    {
      titre: 'Interpréter un montage',
      enonce: 'Au 7e jour, les graines du pot A (eau, air, chaleur, lumière) ont germé ; celles du pot B, sur coton sec, n’ont pas changé. Que conclure ?',
      etapes: ['Les deux pots ne diffèrent que par l’eau.', 'Sans eau, pas de germination.'],
      conclusion: 'L’**eau** est nécessaire à la germination.',
    },
    {
      titre: 'Un montage mal conçu',
      enonce: 'Un élève met des graines sur coton sec dans le réfrigérateur et conclut que « l’eau est nécessaire ». A-t-il raison de conclure ainsi ?',
      etapes: ['Son montage diffère du témoin par deux facteurs : l’eau et la chaleur.', 'On ne peut pas savoir lequel des deux a empêché la germination.'],
      conclusion: 'Sa conclusion **n’est pas prouvée** : il faut changer un seul facteur à la fois.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle partie de la graine contient les réserves ?',
      reponse: { type: 'texte', attendu: ['les cotylédons', 'cotylédons', 'cotylédon', 'le cotylédon', 'cotyledons'] },
      corrige: ['Les **cotylédons** contiennent les réserves qui nourrissent la plantule au début.'],
    },
    {
      niveau: 1,
      enonce: 'Quelle est la première partie de la plantule à sortir de la graine ?',
      reponse: { type: 'choix', options: ['La tigelle', 'La radicule', 'Les feuilles', 'Le tégument'], correct: 1 },
      corrige: ['La **radicule** sort en premier et s’enfonce dans le sol.'],
    },
    {
      niveau: 2,
      enonce: 'Des graines placées dans de l’eau bouillie refroidie, recouverte d’une couche d’huile, gonflent mais ne germent pas. Quel facteur leur manque-t-il ?',
      reponse: { type: 'choix', options: ['L’eau', 'L’air', 'La lumière', 'Le sol'], correct: 1 },
      corrige: ['L’ébullition chasse l’air dissous et l’huile empêche l’air d’entrer : il leur manque l’**air** (le dioxygène).'],
    },
    {
      niveau: 2,
      enonce: 'Propose un montage pour tester l’hypothèse « la lumière est nécessaire à la germination ».',
      reponse: { type: 'libre' },
      corrige: ['Deux pots identiques (mêmes graines, coton humide, même température) : l’un à la lumière (témoin), l’autre dans un placard obscur.', 'Si les graines germent dans les deux pots, la lumière n’est pas nécessaire.'],
    },
    {
      niveau: 3,
      enonce: 'On enlève les deux cotylédons de graines de niébé gonflées et on les met dans de bonnes conditions, à côté de graines entières. Les graines privées de cotylédons donnent des plantules très petites ou meurent. Qu’en déduire sur le rôle des cotylédons ?',
      reponse: { type: 'libre' },
      corrige: ['Seule la présence des cotylédons diffère entre les deux lots.', 'Les cotylédons apportent les **réserves** qui nourrissent la plantule tant qu’elle ne fabrique pas sa propre matière.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la plantule devient-elle verte après la sortie des premières feuilles ?', reponse: 'Ses feuilles fabriquent de la chlorophylle à la lumière : elle peut alors fabriquer sa propre matière.' },
    { question: 'Pourquoi un pot témoin est-il indispensable ?', reponse: 'Il montre ce qui se passe quand toutes les conditions sont réunies : on peut alors attribuer chaque différence au seul facteur changé.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Les étapes de la germination',
    objectif: 'Ordonner les étapes de la germination observées jour après jour.',
    consignes: ['Remets les étapes dans l’ordre.', 'Vérifie, puis compare avec le pot témoin de la partie 6 en faisant avancer les jours.'],
    visualisation: {
      widget: 'ordre-etapes',
      titre: 'Ton ordre',
      props: {
        etapes: [
          'La graine absorbe de l’eau et gonfle',
          'Le tégument se déchire, la radicule sort',
          'La tigelle s’allonge vers le haut',
          'Les premières feuilles s’ouvrent et verdissent',
          'Les cotylédons, vidés de leurs réserves, se flétrissent',
        ],
      },
    },
    questions: [
      { question: 'Pourquoi les cotylédons se flétrissent-ils ?', reponse: 'Leurs réserves ont été utilisées par la plantule pour grandir.' },
      { question: 'À partir de quel moment la plantule ne dépend-elle plus des réserves ?', reponse: 'Quand ses feuilles vertes fabriquent sa matière à la lumière.' },
    ],
  },
  simulation: null,
  sansSimulation: 'La germination se teste avec le matériel virtuel de la partie 6 (cinq pots, jour après jour), puis avec de vraies graines en classe.',
  fiche: {
    type: 'tp',
    titre: 'TP : de quoi une graine a-t-elle besoin pour germer ?',
    duree: '55 min de montage, puis 5 min d’observation par jour pendant une semaine',
    objectifs: ['Formuler des hypothèses et concevoir des montages qui ne changent qu’un facteur.', 'Observer, noter et interpréter des résultats.'],
    prerequis: ['Parties de la graine (cours, partie 4).', 'Notion de témoin.'],
    problematique: 'Quelles conditions sont nécessaires pour qu’une graine germe ?',
    hypotheses: ['La graine a besoin d’eau.', 'La graine a besoin d’air.', 'La graine a besoin de chaleur.', 'La graine a besoin de lumière.'],
    materiel: {
      virtuel: ['Germination (partie 6) : cinq pots, conditions eau, air, chaleur, lumière, jours 0 à 8.'],
      reel: ['Graines de niébé (ou de haricot)', 'Cinq gobelets ou boîtes, coton', 'Eau, eau bouillie refroidie, huile', 'Un réfrigérateur et un placard obscur', 'Étiquettes'],
    },
    securite: ['L’eau bouillie est préparée par le professeur et refroidie avant usage.', 'Ne pas manger les graines ; se laver les mains après les manipulations.'],
    protocole: [
      'Préparer cinq pots avec le même nombre de graines (10 par exemple) et les étiqueter A à E.',
      'Pot A (témoin) : coton humide, à l’air, à température de la classe, à la lumière.',
      'Pot B : coton sec. Pot C : graines sous de l’eau bouillie refroidie recouverte d’huile.',
      'Pot D : coton humide au réfrigérateur. Pot E : coton humide dans un placard obscur.',
      'Observer chaque jour pendant une semaine et noter le nombre de graines germées.',
    ],
    tableau: {
      titre: 'Graines germées au 7e jour (sur 10)',
      colonnes: [{ nom: 'Pot' }, { nom: 'Facteur absent' }, { nom: 'Graines germées' }, { nom: 'Aspect des plantules' }],
      lignes: [
        ['A (témoin)', 'aucun', '', ''],
        ['B', 'eau', '', ''],
        ['C', 'air', '', ''],
        ['D', 'chaleur', '', ''],
        ['E', 'lumière', '', ''],
      ],
      attendu: [
        'A : presque toutes ont germé, plantules vertes.',
        'B : aucune graine germée, graines sèches.',
        'C et D : graines gonflées mais non germées.',
        'E : presque toutes ont germé, plantules jaune pâle et allongées.',
      ],
    },
    observations: ['Dessine une graine germée du pot A au 4e jour, avec les légendes : tégument, cotylédon, radicule, tigelle.', 'Compare l’aspect des plantules des pots A et E.'],
    questions: [
      { question: 'Pour chaque pot B, C, D et E, dis si le facteur absent est nécessaire à la germination.', reponse: 'B (eau), C (air) et D (chaleur) : pas de germination, ces facteurs sont nécessaires. E (lumière) : germination, la lumière n’est pas nécessaire.', indices: ['Compare chaque pot au témoin A.', 'Une seule condition change entre le témoin et chaque pot.'] },
      { question: 'Pourquoi met-on 10 graines par pot et non une seule ?', reponse: 'Une graine peut être morte ou abîmée : avec plusieurs graines, le résultat ne dépend pas d’une seule graine.' },
    ],
    calculs: [
      { question: 'Dans le pot A, 9 graines sur 10 ont germé. Quel est le pourcentage de germination ?', reponse: '9 sur 10, c’est 90 sur 100 : 90 % de germination.' },
    ],
    conclusion: 'Une graine vivante germe si elle dispose d’eau, d’air et d’une température convenable. La lumière n’est pas nécessaire à la germination, mais la plantule en a besoin ensuite pour verdir et fabriquer sa matière.',
    criteres: ['Chaque pot ne diffère du témoin que par un facteur.', 'Le tableau est rempli chaque jour, honnêtement, même si un résultat surprend.', 'La conclusion répond au problème posé.'],
    sources: sourcesFiche('Comment obtenir une nouvelle plante ?', 'germination (stadeGermination)'),
  },
  quiz: [
    { question: 'Laquelle de ces conditions n’est pas nécessaire à la germination du niébé ?', options: ['L’eau', 'L’air', 'La lumière', 'Une température convenable'], correct: 2, explication: 'À l’obscurité, la graine germe, mais la plantule reste pâle.' },
    { question: 'La future racine de la plantule s’appelle :', options: ['la tigelle', 'la gemmule', 'la radicule', 'le cotylédon'], correct: 2, explication: 'La radicule donnera la racine.' },
    { question: 'Une bouture de manioc permet :', options: ['d’obtenir une graine', 'd’obtenir une nouvelle plante sans graine', 'de tuer les insectes', 'de mesurer la pluie'], correct: 1, explication: 'C’est la multiplication végétative.' },
  ],
  references: references('Comment obtenir une nouvelle plante ?'),
};

export default L8;
