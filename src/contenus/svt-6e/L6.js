// SVT 6e, L6 : Déplacement chez les animaux (adaptation aux déplacements en milieu terrestre).
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L6 = {
  ref: 'svt-6e:L6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les modes de déplacement des animaux selon leur milieu.',
    'Décrire l’organisation d’un membre locomoteur et en faire un schéma fonctionnel.',
    'Relier la forme du corps et des membres au mode de déplacement : notion d’adaptation.',
  ],
  prerequis: ['Groupes de vertébrés (L2).', 'Faire un dessin d’observation avec un titre et des légendes.'],
  cours: [
    {
      titre: '1. Des modes de déplacement variés',
      texte: `Sur la terre ferme, les animaux **marchent** (chèvre), **courent** (cheval, autruche), **sautent** (criquet, grenouille, lièvre), **rampent** (serpent, ver de terre) ou **grimpent** (singe, margouillat).

Dans l’eau, ils **nagent** (poissons, tortue de mer) ; dans l’air, ils **volent** (oiseaux, chauve-souris, insectes). Un même animal peut avoir plusieurs modes : le canard marche, nage et vole.`,
    },
    {
      titre: '2. L’organisation d’un membre',
      texte: `Le membre d’un vertébré à quatre pattes est formé de **trois segments** articulés, soutenus par des os et mis en mouvement par des muscles :
- membre antérieur : bras, avant-bras, main ;
- membre postérieur : cuisse, jambe, pied.

Selon la partie qui touche le sol, l’animal est :
- **plantigrade** : toute la plante du pied touche le sol (Homme, singe) ;
- **digitigrade** : il marche sur ses doigts (chien, chat, lion) ;
- **onguligrade** : il marche sur l’extrémité des doigts protégée par un **sabot** (cheval, bœuf, chèvre).`,
    },
    {
      titre: '3. Forme et déplacement : l’adaptation',
      texte: `La forme du corps et des membres est en rapport avec le mode de déplacement : on parle d’**adaptation**.
- **Course** : membres longs et fins, peu de surface au contact du sol (onguligrade) : le cheval.
- **Saut** : membres postérieurs beaucoup plus longs et musclés que les antérieurs : la grenouille, le criquet.
- **Reptation** : corps allongé sans membres ; le serpent prend appui sur le sol avec ses écailles ventrales et les ondulations de son corps.
- **Vol** : membres antérieurs transformés en ailes, corps léger : les oiseaux.
- **Nage** : corps fuselé, nageoires ou pattes palmées : les poissons, le canard.`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Appui sur le sol', texte: 'Plantigrade (toute la plante du pied), digitigrade (les doigts), onguligrade (l’extrémité des doigts, avec un sabot).' },
    { type: 'definition', titre: 'Adaptation', texte: 'Rapport entre la forme du corps et des membres d’un animal et son mode de déplacement dans son milieu.' },
    { type: 'propriete', titre: 'Membre locomoteur', texte: 'Trois segments articulés (bras, avant-bras, main ; cuisse, jambe, pied), mis en mouvement par des muscles.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Chaque animal et son mode de déplacement principal',
      consigne: 'Range chaque animal selon sa façon principale de se déplacer, puis vérifie.',
      props: {
        categories: [
          { id: 'course', nom: 'Marche ou course' },
          { id: 'saut', nom: 'Saut' },
          { id: 'reptation', nom: 'Reptation' },
          { id: 'vol', nom: 'Vol' },
          { id: 'nage', nom: 'Nage' },
        ],
        elements: [
          { id: 'cheval', nom: 'Le cheval', categorie: 'course', explication: 'Membres longs et fins, il court sur ses sabots.' },
          { id: 'grenouille', nom: 'La grenouille', categorie: 'saut', explication: 'Ses pattes postérieures, très longues, la propulsent.' },
          { id: 'serpent', nom: 'Le serpent', categorie: 'reptation', explication: 'Sans membres, il ondule en prenant appui sur ses écailles.' },
          { id: 'epervier', nom: 'L’épervier', categorie: 'vol', explication: 'Ses membres antérieurs sont des ailes couvertes de plumes.' },
          { id: 'tilapia', nom: 'Le tilapia', categorie: 'nage', explication: 'Corps fuselé et nageoires.' },
          { id: 'criquet', nom: 'Le criquet', categorie: 'saut', explication: 'Ses grandes pattes arrière lui permettent de sauter (il vole aussi).' },
          { id: 'ver', nom: 'Le ver de terre', categorie: 'reptation', explication: 'Il avance en allongeant puis en raccourcissant son corps.' },
          { id: 'chamelle', nom: 'Le dromadaire', categorie: 'course', explication: 'Il marche longtemps sur le sable grâce à ses larges soles.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Comparer deux membres postérieurs',
      enonce: 'Chez la grenouille, la patte arrière est presque deux fois plus longue que la patte avant. Chez la chèvre, les quatre pattes ont presque la même longueur. Qu’en déduire ?',
      etapes: ['La grenouille se déplace surtout en sautant : ses pattes arrière, longues et musclées, la propulsent.', 'La chèvre marche et court : ses quatre pattes portent le corps à tour de rôle.'],
      conclusion: 'La longueur des membres est **adaptée** au mode de déplacement.',
    },
    {
      titre: 'Reconnaître un mode d’appui',
      enonce: 'Les traces d’un chien sur le sable ne montrent que les coussinets des doigts, sans talon. Comment le chien pose-t-il le pied ?',
      etapes: ['Seuls les doigts laissent une trace.', 'Le talon reste levé.'],
      conclusion: 'Le chien est **digitigrade**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le déplacement du serpent ?',
      reponse: { type: 'texte', attendu: ['reptation', 'la reptation', 'il rampe', 'ramper'] },
      corrige: ['Le serpent se déplace par **reptation** : il rampe.'],
    },
    {
      niveau: 1,
      enonce: 'Le bœuf marche sur l’extrémité de ses doigts, protégée par un sabot. Il est :',
      reponse: { type: 'choix', options: ['plantigrade', 'digitigrade', 'onguligrade', 'sans membres'], correct: 2 },
      corrige: ['Marcher sur des sabots, c’est être **onguligrade**.'],
    },
    {
      niveau: 2,
      enonce: 'Range les trois segments du membre antérieur de l’Homme, de l’épaule vers l’extrémité.',
      reponse: { type: 'choix', options: ['Main, avant-bras, bras', 'Bras, avant-bras, main', 'Avant-bras, bras, main', 'Bras, main, avant-bras'], correct: 1 },
      corrige: ['De l’épaule vers l’extrémité : **bras, avant-bras, main**.'],
    },
    {
      niveau: 2,
      enonce: 'Cite deux caractères du corps d’un oiseau qui sont adaptés au vol.',
      reponse: { type: 'libre' },
      corrige: ['Membres antérieurs transformés en **ailes**, couvertes de **plumes** ; corps léger (os creux) et fuselé (deux suffisent).'],
    },
    {
      niveau: 3,
      enonce: 'La chauve-souris vole, mais c’est un mammifère. Explique pourquoi ce cas montre que le mode de déplacement ne sert pas à classer les animaux.',
      reponse: { type: 'libre' },
      corrige: ['Des animaux de groupes différents (oiseaux, mammifères, insectes) peuvent voler.', 'Leurs ailes sont construites différemment (plumes chez l’oiseau, peau tendue entre les doigts chez la chauve-souris) : le mode de déplacement montre une adaptation au milieu, pas une parenté.'],
    },
  ],
  questions: [
    { question: 'Pourquoi un animal onguligrade court-il vite ?', reponse: 'Il ne touche le sol que par l’extrémité de ses doigts : ses membres sont longs et le contact avec le sol est court, ce qui allonge et accélère la foulée.' },
    { question: 'Le margouillat grimpe sur les murs. Quelle partie de son corps est adaptée à cette action ?', reponse: 'Ses doigts munis de griffes, qui s’accrochent aux aspérités du mur.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Observer la marche d’un animal',
    objectif: 'Décrire comment un animal pose ses membres sur le sol et en faire un schéma fonctionnel.',
    consignes: [
      'Observe un chat, une chèvre ou une poule qui marche (ou une vidéo).',
      'Note quelle partie du membre touche le sol et dans quel ordre les pattes avancent.',
      'Dessine un membre postérieur : légende cuisse, jambe, pied, et indique par des flèches le sens du mouvement.',
      'Vérifie avec le tri de la partie 6.',
    ],
    questions: [
      { question: 'La poule est-elle plantigrade, digitigrade ou onguligrade ?', reponse: 'Digitigrade : elle marche sur ses doigts, le talon levé.' },
      { question: 'Que montrent les flèches d’un schéma fonctionnel ?', reponse: 'Le sens des mouvements des segments du membre pendant le déplacement.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le déplacement s’observe sur de vrais animaux ou des vidéos ; une simulation biomécanique dépasserait ce qu’on attend en 6e.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : membres et déplacement',
    duree: '55 min',
    objectifs: ['Relier la forme des membres au mode de déplacement.', 'Réaliser un schéma fonctionnel d’un membre locomoteur.'],
    prerequis: ['Vocabulaire du membre (cours, partie 4).'],
    problematique: 'Comment la forme des membres d’un animal est-elle liée à sa façon de se déplacer ?',
    materiel: {
      virtuel: ['Tri des modes de déplacement (partie 6).'],
      reel: ['Animaux de la cour ou vidéos', 'Squelettes ou photos de squelettes de membres (si l’établissement en a)', 'Règle, crayon'],
    },
    securite: ['Observer les animaux sans les effrayer ni les toucher ; se laver les mains.'],
    protocole: [
      'Observer le déplacement de trois animaux différents.',
      'Pour chacun, noter le milieu, le mode de déplacement et la partie du membre en contact avec le sol.',
      'Comparer la longueur des membres antérieurs et postérieurs.',
      'Dessiner le schéma fonctionnel d’un membre, avec titre, légendes et flèches de mouvement.',
    ],
    tableau: {
      titre: 'Observations',
      colonnes: [{ nom: 'Animal' }, { nom: 'Milieu' }, { nom: 'Mode de déplacement' }, { nom: 'Contact avec le sol' }, { nom: 'Caractère adapté' }],
      lignes: [
        ['Chat', '', '', '', ''],
        ['Grenouille', '', '', '', ''],
        ['Serpent', '', '', '', ''],
      ],
      attendu: [
        'Chat : terrestre, marche et course, doigts (digitigrade), griffes et coussinets.',
        'Grenouille : eau et terre, saut et nage, toute la patte arrière, pattes arrière longues et palmées.',
        'Serpent : terrestre, reptation, face ventrale du corps, corps allongé sans membres, écailles ventrales.',
      ],
    },
    observations: ['Dans quel ordre le chat avance-t-il ses quatre pattes ?', 'Que remarques-tu sur les pattes arrière de la grenouille au repos ?'],
    questions: [
      { question: 'Quel caractère de la grenouille est adapté au saut ?', reponse: 'Ses pattes postérieures longues et très musclées, repliées au repos comme un ressort.' },
      { question: 'Quel caractère du serpent est adapté à la reptation ?', reponse: 'Son corps allongé, sans membres, qui ondule ; ses larges écailles ventrales prennent appui sur le sol.', indices: ['Regarde la face du corps qui touche le sol.'] },
    ],
    conclusion: 'La forme du corps et des membres est adaptée au mode de déplacement : membres longs et fins pour la course, pattes postérieures longues pour le saut, corps allongé sans membres pour la reptation.',
    criteres: ['Le tableau est complet pour les trois animaux.', 'Le schéma a un titre, des légendes et des flèches de mouvement.', 'La conclusion relie forme et déplacement.'],
    sources: sourcesFiche('Déplacement chez les animaux', null),
  },
  quiz: [
    { question: 'L’Homme pose toute la plante du pied sur le sol : il est', options: ['plantigrade', 'digitigrade', 'onguligrade', 'reptilien'], correct: 0, explication: 'Toute la plante du pied touche le sol.' },
    { question: 'Un animal sauteur a souvent :', options: ['des pattes postérieures très longues', 'un corps sans membres', 'des sabots', 'des nageoires'], correct: 0, explication: 'Les pattes arrière longues et musclées le propulsent.' },
    { question: 'Le cheval court sur :', options: ['ses talons', 'l’extrémité de ses doigts, protégée par un sabot', 'son ventre', 'ses coudes'], correct: 1, explication: 'Le cheval est onguligrade.' },
  ],
  references: references('Déplacement chez les animaux'),
};

export default L6;
