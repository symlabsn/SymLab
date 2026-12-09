// SVT 6e, L2 : Classification et répartition des êtres vivants.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const CLE_VERTEBRES = {
  question: 'Le corps est-il couvert de poils ?',
  oui: { groupe: 'Mammifères' },
  non: {
    question: 'Le corps est-il couvert de plumes ?',
    oui: { groupe: 'Oiseaux' },
    non: {
      question: 'Le corps est-il couvert d’écailles ?',
      oui: {
        question: 'L’animal a-t-il des nageoires ?',
        oui: { groupe: 'Poissons' },
        non: { groupe: 'Reptiles' },
      },
      non: { groupe: 'Amphibiens' },
    },
  },
};

const L2 = {
  ref: 'svt-6e:L2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Classer simplement des végétaux avec des critères (racines, tige, feuilles, fleurs, chlorophylle).',
    'Classer simplement des animaux : vertébrés et invertébrés, puis groupes de vertébrés selon le revêtement du corps.',
    'Relier la répartition des êtres vivants aux conditions du milieu (eau, lumière, température, sol).',
  ],
  prerequis: ['Composantes vivantes et non vivantes de l’environnement (L1).', 'Notion de critère de classement (L1).'],
  cours: [
    {
      titre: '1. Classer les végétaux',
      texte: `On observe les organes de la plante :
- les **plantes à fleurs** ont des racines, une tige, des feuilles et des fleurs (mil, manguier, arachide) ;
- les **fougères** ont des racines, une tige et des feuilles, mais pas de fleurs ;
- les **mousses** sont de petites plantes sans fleurs et sans vraies racines ;
- les **algues** n’ont ni racines, ni tige, ni feuilles, mais elles ont de la **chlorophylle** (pigment vert) ;
- les **lichens** (taches sur les troncs et les roches) n’ont ni racines ni feuilles ; ils associent une algue et un champignon.

Les **champignons** n’ont pas de chlorophylle : les scientifiques les classent aujourd’hui dans un groupe à part, ni végétaux ni animaux.`,
    },
    {
      titre: '2. Vertébrés et invertébrés',
      texte: `Un **vertébré** a un squelette interne avec une **colonne vertébrale** (une suite de vertèbres) : chèvre, pintade, margouillat, grenouille, thiof.

Un **invertébré** n’a pas de colonne vertébrale : insectes (6 pattes, corps en trois parties), araignées et scorpions (8 pattes), mollusques (escargot, huître), vers (ver de terre), crustacés (crevette, crabe).`,
    },
    {
      titre: '3. Les groupes de vertébrés',
      texte: `Le **revêtement du corps** (ce qui couvre la peau) sert de critère :
- **mammifères** : poils ; les femelles allaitent leurs petits (lion, chauve-souris, Homme) ;
- **oiseaux** : plumes, un bec, deux ailes (pintade, aigle) ;
- **reptiles** : écailles sèches soudées entre elles (margouillat, serpent, tortue) ;
- **amphibiens** : peau nue et humide (grenouille, crapaud) ;
- **poissons** : écailles indépendantes qui se chevauchent, et des **nageoires** (tilapia, thiof).

Une **clé de détermination** pose des questions à deux réponses (oui ou non) qui mènent pas à pas au groupe de l’animal.`,
    },
    {
      titre: '4. La répartition des êtres vivants',
      texte: `Les êtres vivants ne sont pas répartis au hasard : chacun vit là où les **conditions du milieu** lui conviennent.

Les principaux facteurs sont l’eau (humidité, eau douce ou salée), la lumière, la température et la nature du sol. Les cloportes et les vers de terre vivent dans les endroits humides et sombres ; les palétuviers poussent dans l’eau salée de la mangrove ; les acacias résistent à la sécheresse du Sahel.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Vertébré', texte: 'Animal qui possède un squelette interne avec une colonne vertébrale.' },
    { type: 'regle', titre: 'Groupes de vertébrés', texte: 'Poils : mammifères. Plumes : oiseaux. Écailles soudées : reptiles. Peau nue : amphibiens. Écailles et nageoires : poissons.' },
    { type: 'propriete', titre: 'Répartition', texte: 'Un être vivant vit là où l’eau, la lumière, la température et le sol lui conviennent.' },
  ],
  visualisations: [
    {
      widget: 'cle-determination',
      titre: 'Clé de détermination des vertébrés',
      consigne: 'Choisis un animal, réponds aux questions de la clé, puis vérifie le groupe trouvé.',
      props: {
        cle: CLE_VERTEBRES,
        especes: [
          { nom: 'La chèvre', description: 'Corps couvert de poils ; les petits tètent leur mère.', groupe: 'Mammifères' },
          { nom: 'Le tilapia', description: 'Corps couvert d’écailles, nageoires, vit dans l’eau douce.', groupe: 'Poissons' },
          { nom: 'Le serpent', description: 'Pas de pattes, peau couverte d’écailles sèches.', groupe: 'Reptiles' },
          { nom: 'La grenouille', description: 'Peau nue, lisse et humide.', groupe: 'Amphibiens' },
          { nom: 'Le héron', description: 'Corps couvert de plumes, long bec, longues pattes.', groupe: 'Oiseaux' },
          { nom: 'La chauve-souris', description: 'Elle vole, mais son corps est couvert de poils et elle allaite ses petits.', groupe: 'Mammifères' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'La chauve-souris n’est pas un oiseau',
      enonce: 'La chauve-souris vole comme un oiseau. Dans quel groupe de vertébrés la classer ?',
      etapes: ['On n’utilise pas le mode de déplacement, mais le revêtement du corps.', 'Son corps est couvert de poils et elle allaite ses petits.'],
      conclusion: 'La chauve-souris est un **mammifère**.',
    },
    {
      titre: 'Où vivent les cloportes ?',
      enonce: 'On met des cloportes dans une boîte dont une moitié est sèche et éclairée, l’autre humide et sombre. Au bout de dix minutes, presque tous sont du côté humide et sombre. Que conclure ?',
      etapes: ['Les cloportes ont choisi le côté humide et sombre.', 'L’humidité et l’obscurité sont des conditions qui leur conviennent.'],
      conclusion: 'La **répartition** des cloportes dépend de l’humidité et de la lumière du milieu.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Le lézard a un squelette interne avec une colonne vertébrale. C’est donc :',
      reponse: { type: 'choix', options: ['un invertébré', 'un vertébré', 'un insecte', 'un mollusque'], correct: 1 },
      corrige: ['Un animal à colonne vertébrale est un **vertébré**.'],
    },
    {
      niveau: 1,
      enonce: 'Quel groupe de vertébrés a le corps couvert de plumes ?',
      reponse: { type: 'texte', attendu: ['les oiseaux', 'oiseaux', 'oiseau', 'les oiseau'] },
      corrige: ['Les **oiseaux** sont les seuls animaux à plumes.'],
    },
    {
      niveau: 2,
      enonce: 'Une plante a de la chlorophylle mais ni racines, ni tige, ni feuilles ; elle vit dans l’eau de mer. Dans quel groupe la classer ?',
      reponse: { type: 'choix', options: ['Les plantes à fleurs', 'Les fougères', 'Les algues', 'Les champignons'], correct: 2 },
      corrige: ['Chlorophylle sans racines, tige ni feuilles : c’est une **algue**.'],
    },
    {
      niveau: 2,
      enonce: 'L’araignée a 8 pattes et pas de colonne vertébrale. Explique pourquoi ce n’est pas un insecte.',
      reponse: { type: 'libre' },
      corrige: ['Un insecte a **6 pattes** et un corps en trois parties ; l’araignée en a 8 et un corps en deux parties.', 'C’est un invertébré, mais pas un insecte.'],
    },
    {
      niveau: 3,
      enonce: 'Le silure, poisson des fleuves, a des nageoires mais une peau nue, sans écailles. Que donne la clé de la partie 6 pour cet animal ? Que montre ce cas ?',
      reponse: { type: 'libre' },
      corrige: [
        'Sans poils, plumes ni écailles, la clé le mène aux **amphibiens**, ce qui est faux : le silure est un poisson (nageoires, branchies).',
        'Une clé ne marche bien que pour les animaux pour lesquels elle a été écrite ; un critère seul peut tromper.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi le mode de déplacement n’est-il pas un bon critère pour classer les vertébrés ?', reponse: 'Des animaux de groupes différents se déplacent de la même façon : la chauve-souris (mammifère) et l’aigle (oiseau) volent tous les deux.' },
    { question: 'Pourquoi ne trouve-t-on pas de palétuviers dans le Ferlo ?', reponse: 'Les palétuviers ont besoin de l’eau salée et des sols vaseux de la mangrove ; le Ferlo est sec et loin de la mer.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Vertébrés et invertébrés du quartier',
    objectif: 'Classer des animaux observés avec le critère « colonne vertébrale ».',
    consignes: [
      'Range chaque animal dans le bon groupe.',
      'Vérifie, puis lis les explications.',
      'Pour chaque vertébré, retrouve son groupe avec la clé de la partie 6.',
    ],
    visualisation: {
      widget: 'tri-categories',
      titre: 'Ton tri',
      props: {
        categories: [
          { id: 'vertebre', nom: 'Vertébré' },
          { id: 'invertebre', nom: 'Invertébré' },
        ],
        elements: [
          { id: 'chat', nom: 'Le chat', categorie: 'vertebre', explication: 'Squelette interne avec colonne vertébrale ; mammifère.' },
          { id: 'escargot', nom: 'L’escargot', categorie: 'invertebre', explication: 'Corps mou protégé par une coquille ; mollusque.' },
          { id: 'margouillat', nom: 'Le margouillat', categorie: 'vertebre', explication: 'Colonne vertébrale, écailles ; reptile.' },
          { id: 'criquet', nom: 'Le criquet', categorie: 'invertebre', explication: '6 pattes, corps en trois parties ; insecte.' },
          { id: 'crabe', nom: 'Le crabe', categorie: 'invertebre', explication: 'Carapace mais pas de colonne vertébrale ; crustacé.' },
          { id: 'pigeon', nom: 'Le pigeon', categorie: 'vertebre', explication: 'Colonne vertébrale, plumes ; oiseau.' },
          { id: 'ver', nom: 'Le ver de terre', categorie: 'invertebre', explication: 'Corps mou en anneaux, sans squelette.' },
        ],
      },
    },
    questions: [
      { question: 'Le crabe a une carapace dure. Est-ce un squelette interne ?', reponse: 'Non : la carapace est à l’extérieur du corps. Le crabe n’a pas de colonne vertébrale : c’est un invertébré.' },
      { question: 'Quel groupe d’invertébrés as-tu trouvé le plus souvent ?', reponse: 'En général les insectes (fourmis, mouches, criquets) : c’est le groupe qui compte le plus d’espèces.' },
    ],
  },
  simulation: null,
  sansSimulation: 'La classification se travaille avec la clé de détermination et le tri interactifs de cette page, et avec des animaux réels ou des photos.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : identifier le groupe d’un animal',
    duree: '55 min',
    objectifs: ['Observer les caractères d’animaux (squelette, revêtement, membres).', 'Utiliser une clé de détermination et justifier le groupe trouvé.'],
    prerequis: ['Notion de critère (L1).', 'Vocabulaire : colonne vertébrale, revêtement du corps.'],
    problematique: 'Comment trouver le groupe d’un animal à partir de caractères que l’on peut observer ?',
    materiel: {
      virtuel: ['Clé de détermination des vertébrés (partie 6).', 'Tri vertébrés et invertébrés (partie 10).'],
      reel: ['Photos ou animaux morts conservés (plumes, coquilles, mues de serpent)', 'Loupe'],
    },
    securite: ['Ne pas toucher un animal vivant sauvage ; se laver les mains après avoir manipulé des restes d’animaux.'],
    protocole: [
      'Pour chaque animal, observer s’il a un squelette interne (colonne vertébrale).',
      'Observer le revêtement du corps : poils, plumes, écailles, peau nue.',
      'Observer les membres : pattes, ailes, nageoires, aucun membre.',
      'Suivre la clé de détermination et noter le groupe trouvé.',
      'Comparer avec le groupe donné par le professeur et expliquer toute différence.',
    ],
    tableau: {
      titre: 'Caractères observés',
      colonnes: [{ nom: 'Animal' }, { nom: 'Colonne vertébrale' }, { nom: 'Revêtement du corps' }, { nom: 'Membres' }, { nom: 'Groupe' }],
      lignes: [
        ['Chèvre', '', '', '', ''],
        ['Héron', '', '', '', ''],
        ['Tilapia', '', '', '', ''],
        ['Grenouille', '', '', '', ''],
        ['Escargot', '', '', '', ''],
      ],
      attendu: [
        'Chèvre : oui, poils, 4 pattes, mammifère.',
        'Héron : oui, plumes, 2 pattes et 2 ailes, oiseau.',
        'Tilapia : oui, écailles, nageoires, poisson.',
        'Grenouille : oui, peau nue et humide, 4 pattes, amphibien.',
        'Escargot : non, corps mou et coquille, pas de pattes, invertébré (mollusque).',
      ],
    },
    observations: ['Quel caractère t’a permis de séparer les vertébrés des invertébrés ?', 'Quel animal a été le plus difficile à classer, et pourquoi ?'],
    questions: [
      { question: 'Pourquoi le revêtement du corps est-il un bon critère pour les vertébrés ?', reponse: 'Il se voit facilement et il est le même chez tous les animaux d’un groupe (tous les oiseaux ont des plumes).' },
      { question: 'Le dauphin vit dans la mer et a des nageoires, mais respire de l’air et allaite ses petits. Où le classer ?', reponse: 'Chez les mammifères : il allaite ses petits (et a quelques poils à la naissance). Le milieu de vie n’est pas un critère de classement.', indices: ['Que fait la mère dauphin pour nourrir son petit ?'] },
    ],
    conclusion: 'On classe les animaux avec des caractères observables : la colonne vertébrale sépare vertébrés et invertébrés ; le revêtement du corps (poils, plumes, écailles, peau nue) et les nageoires donnent les groupes de vertébrés.',
    criteres: ['Le tableau est complet.', 'Chaque groupe est justifié par un caractère observé.', 'J’ai repéré un cas où la clé peut tromper.'],
    sources: sourcesFiche('Classification et répartition des êtres vivants', 'clé de détermination et tri interactifs'),
  },
  quiz: [
    { question: 'Un animal à peau nue et humide est :', options: ['un reptile', 'un amphibien', 'un oiseau', 'un mammifère'], correct: 1, explication: 'La grenouille et le crapaud, à peau nue et humide, sont des amphibiens.' },
    { question: 'Lequel est un invertébré ?', options: ['Le serpent', 'Le pigeon', 'Le scorpion', 'Le tilapia'], correct: 2, explication: 'Le scorpion n’a pas de colonne vertébrale.' },
    { question: 'Les lichens sont formés :', options: ['d’une algue et d’un champignon', 'd’une mousse et d’une fougère', 'de racines seulement', 'd’un insecte et d’une plante'], correct: 0, explication: 'Un lichen associe une algue et un champignon.' },
    { question: 'Pourquoi trouve-t-on des vers de terre sous les pierres ?', options: ['Ils aiment la chaleur', 'Il y fait humide et sombre', 'Ils mangent les pierres', 'Par hasard'], correct: 1, explication: 'Leur répartition dépend de l’humidité et de la lumière.' },
  ],
  references: references('Classification et répartition des êtres vivants'),
};

export default L2;
