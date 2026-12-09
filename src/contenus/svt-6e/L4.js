// SVT 6e, L4 : La production d'aliments par les végétaux chlorophylliens.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L4 = {
  ref: 'svt-6e:L4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Montrer par une expérience qu’une feuille verte éclairée fabrique de l’amidon (production de matière).',
    'Expliquer des résultats d’expériences sur les conditions de cette production (lumière, chlorophylle).',
    'Expliquer l’importance des végétaux chlorophylliens pour les autres êtres vivants.',
  ],
  prerequis: ['Chaînes alimentaires : le producteur (L3).', 'Caractéristiques d’un être vivant (L1).'],
  cours: [
    {
      titre: '1. Les végétaux verts fabriquent leur matière',
      texte: `Un **végétal chlorophyllien** contient de la **chlorophylle**, le pigment vert de ses feuilles. À la lumière, il fabrique sa propre matière à partir de matières minérales :
- l’**eau** et les **sels minéraux** puisés dans le sol par les racines ;
- le **dioxyde de carbone** de l’air, qui entre par les feuilles.

Il produit ainsi des matières organiques comme l’**amidon** (réserve de sucre) et rejette du **dioxygène** dans l’air. Cette fabrication s’appelle la **photosynthèse**.`,
    },
    {
      titre: '2. Autotrophes et hétérotrophes',
      texte: `Un être vivant **autotrophe** fabrique sa matière à partir de matières minérales : ce sont les végétaux chlorophylliens (mil, manguier, algues).

Un être vivant **hétérotrophe** doit prendre sa matière dans d’autres êtres vivants : les animaux, les champignons et les plantes sans chlorophylle, comme la cuscute, qui vit en parasite sur d’autres plantes.`,
    },
    {
      titre: '3. Mettre l’amidon en évidence',
      texte: `L’**eau iodée** (brun-jaune) devient **bleu-noir** au contact de l’amidon : c’est le test de l’amidon.

Pour savoir si une feuille fabrique de l’amidon à la lumière :
- on place d’abord la plante 48 heures à l’**obscurité**, pour qu’elle utilise l’amidon déjà présent dans ses feuilles ;
- on couvre une partie d’une feuille d’un **cache opaque**, puis on éclaire la plante plusieurs heures ;
- on décolore la feuille dans l’alcool chaud (au bain-marie) pour voir les couleurs, puis on verse l’eau iodée.

Résultat : seule la partie **verte et éclairée** devient bleu-noire. Une feuille panachée (bords blancs, sans chlorophylle) reste brun-jaune sur ses bords.`,
    },
    {
      titre: '4. Pourquoi les végétaux verts sont indispensables',
      texte: `Les végétaux chlorophylliens sont les **producteurs** : toutes les chaînes alimentaires commencent par eux. Nos aliments en viennent directement (mil, riz, arachide, mangues, légumes) ou indirectement (viande et lait des animaux qui mangent de l’herbe).

Ils rejettent aussi le dioxygène que respirent les êtres vivants et fournissent du bois, des médicaments et de l’ombre.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Végétal autotrophe', texte: 'Végétal qui fabrique sa propre matière à partir de l’eau, des sels minéraux et du dioxyde de carbone, à la lumière, grâce à sa chlorophylle.' },
    { type: 'methode', titre: 'Test de l’amidon', texte: 'L’eau iodée brun-jaune devient bleu-noir en présence d’amidon.' },
    { type: 'propriete', titre: 'Conditions', texte: 'Une feuille ne fabrique de l’amidon que dans ses parties vertes (chlorophylle) et à la lumière.' },
  ],
  visualisations: [
    {
      widget: 'experience-amidon',
      titre: 'Une feuille éclairée fabrique-t-elle de l’amidon ?',
      consigne: 'Monte l’expérience, fais le test à l’eau iodée, puis change une seule condition et recommence.',
      props: {},
    },
  ],
  exemples: [
    {
      titre: 'Lire le résultat d’un test',
      enonce: 'Après l’expérience du cache, la partie couverte reste brun-jaune et le reste de la feuille devient bleu-noir. Que conclure ?',
      etapes: ['Bleu-noir : il y a de l’amidon dans la partie éclairée.', 'Brun-jaune : pas d’amidon dans la partie privée de lumière.'],
      conclusion: 'La feuille ne fabrique de l’amidon **qu’à la lumière**.',
    },
    {
      titre: 'Pourquoi la mise à l’obscurité ?',
      enonce: 'Un élève a oublié de mettre la plante à l’obscurité avant l’expérience : toute la feuille devient bleu-noire, même sous le cache. Pourquoi ?',
      etapes: ['La feuille contenait déjà de l’amidon fabriqué les jours précédents.', 'Le test ne peut donc pas montrer ce qui a été fabriqué pendant l’expérience.'],
      conclusion: 'La mise à l’obscurité est indispensable pour que le résultat ait un sens.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'En présence d’amidon, l’eau iodée devient :',
      reponse: { type: 'choix', options: ['rouge', 'bleu-noir', 'incolore', 'verte'], correct: 1 },
      corrige: ['L’eau iodée brun-jaune devient **bleu-noir** au contact de l’amidon.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le pigment vert des feuilles ?',
      reponse: { type: 'texte', attendu: ['chlorophylle', 'la chlorophylle', 'chlorophyle'] },
      corrige: ['C’est la **chlorophylle**.'],
    },
    {
      niveau: 2,
      enonce: 'Classe ces êtres vivants en autotrophes et hétérotrophes : manguier, chèvre, champignon, algue, cuscute.',
      reponse: { type: 'libre' },
      corrige: ['Autotrophes (chlorophylle) : **manguier, algue**.', 'Hétérotrophes : **chèvre, champignon, cuscute** (plante sans chlorophylle, parasite).'],
    },
    {
      niveau: 2,
      enonce: 'Une feuille panachée (bords blancs) est éclairée, puis testée à l’eau iodée. Quelle partie devient bleu-noire ?',
      reponse: { type: 'choix', options: ['Toute la feuille', 'Les bords blancs seulement', 'La partie verte seulement', 'Aucune partie'], correct: 2 },
      corrige: ['Seule la partie **verte** contient de la chlorophylle : elle seule fabrique de l’amidon.'],
    },
    {
      niveau: 3,
      enonce: 'Il y a longtemps, un savant a fait pousser un jeune arbre pendant plusieurs années dans un pot de terre pesée, en ne lui donnant que de l’eau. L’arbre est devenu beaucoup plus lourd, mais la terre n’avait presque pas perdu de masse. D’où vient la matière de l’arbre ?',
      reponse: { type: 'libre' },
      indice: 'Pense à ce que la plante prend dans l’air et à ce qu’elle prend dans l’eau.',
      corrige: ['Elle ne vient presque pas de la terre.', 'L’arbre l’a fabriquée à partir de l’eau et du **dioxyde de carbone de l’air**, à la lumière (avec un peu de sels minéraux du sol).'],
    },
  ],
  questions: [
    { question: 'Pourquoi décolore-t-on la feuille dans l’alcool avant le test ?', reponse: 'Pour enlever la chlorophylle : sans le vert, on voit nettement si la feuille devient bleu-noire ou reste brun-jaune.' },
    { question: 'Pourquoi dit-on que les végétaux verts sont à la base de notre alimentation ?', reponse: 'Nous mangeons des végétaux ou des animaux qui ont mangé des végétaux : toute la matière vient d’abord des producteurs.' },
  ],
  activite: {
    type: 'tp',
    titre: 'L’expérience du cache, pas à pas',
    objectif: 'Réaliser l’expérience du cache en changeant une seule condition à la fois.',
    consignes: [
      'Monte l’expérience complète : 48 h d’obscurité, cache opaque, 6 h de lumière. Fais le test.',
      'Recommence sans la mise à l’obscurité : que devient la partie cachée ?',
      'Recommence avec une feuille panachée : que deviennent les bords blancs ?',
      'Remplis ensuite la fiche de TP ci-dessous.',
    ],
    questions: [
      { question: 'Pourquoi ne change-t-on qu’une condition à la fois ?', reponse: 'Pour savoir quelle condition est responsable du résultat : si deux conditions changent, on ne peut pas conclure.' },
      { question: 'Quelle partie de la feuille sert de témoin dans l’expérience du cache ?', reponse: 'La partie verte éclairée : on lui compare la partie cachée, qui ne diffère que par la lumière.' },
    ],
  },
  simulation: null,
  sansSimulation: 'L’expérience se fait avec le matériel virtuel de la partie 6 (test de l’amidon), puis, si possible, en classe avec une vraie plante.',
  fiche: {
    type: 'tp',
    titre: 'TP : mettre en évidence l’amidon fabriqué par une feuille éclairée',
    duree: '2 × 55 min (montage, puis test 48 h plus tard)',
    objectifs: ['Réaliser le test de l’amidon à l’eau iodée.', 'Montrer que la lumière et la chlorophylle sont nécessaires à la production d’amidon.'],
    prerequis: ['La chlorophylle et le rôle des feuilles (cours, partie 4).', 'Changer une seule condition à la fois dans une expérience.'],
    problematique: 'Une feuille fabrique-t-elle de l’amidon, et de quoi a-t-elle besoin pour le faire ?',
    hypotheses: ['La feuille fabrique de l’amidon seulement si elle est éclairée.', 'Seules les parties vertes (avec chlorophylle) fabriquent de l’amidon.'],
    materiel: {
      virtuel: ['Expérience du test de l’amidon (partie 6) : obscurité préalable, cache opaque, feuille panachée, durée d’éclairage.'],
      reel: ['Une plante en pot à feuilles minces, si possible à feuilles panachées', 'Papier aluminium ou carton noir et trombones', 'Alcool à 70 ou 90 °, deux béchers, un réchaud', 'Eau iodée (Lugol dilué), une soucoupe blanche, une pince'],
    },
    securite: [
      'L’alcool brûle facilement : le chauffer uniquement au bain-marie, jamais sur une flamme, réchaud éteint avant d’ouvrir l’alcool.',
      'Eau iodée : ne pas la goûter ; elle tache la peau et les vêtements ; se laver les mains.',
      'Manipulation à faire avec le professeur.',
    ],
    protocole: [
      'Placer la plante 48 heures à l’obscurité.',
      'Fixer un cache opaque sur une partie d’une feuille, des deux côtés.',
      'Éclairer la plante pendant plusieurs heures (au soleil ou sous une lampe).',
      'Cueillir la feuille, retirer le cache et la plonger 1 minute dans l’eau bouillante pour la ramollir.',
      'La décolorer dans l’alcool chauffé au bain-marie jusqu’à ce qu’elle devienne pâle.',
      'La rincer, l’étaler dans une soucoupe et la recouvrir d’eau iodée ; observer après 2 minutes.',
    ],
    tableau: {
      titre: 'Résultats du test à l’eau iodée',
      colonnes: [{ nom: 'Zone de la feuille' }, { nom: 'Chlorophylle' }, { nom: 'Lumière' }, { nom: 'Couleur après l’eau iodée' }, { nom: 'Amidon' }],
      lignes: [
        ['Partie verte éclairée', 'oui', 'oui', '', ''],
        ['Partie verte sous le cache', 'oui', 'non', '', ''],
        ['Bord blanc éclairé (feuille panachée)', 'non', 'oui', '', ''],
      ],
      attendu: ['Partie verte éclairée : bleu-noir, amidon présent.', 'Partie verte cachée : brun-jaune, pas d’amidon.', 'Bord blanc éclairé : brun-jaune, pas d’amidon.'],
    },
    observations: ['Décris la feuille après l’eau iodée : où vois-tu du bleu-noir ?', 'Dessine la feuille et colorie les zones bleu-noires.'],
    questions: [
      { question: 'Compare la partie verte éclairée et la partie cachée : quelle seule condition les sépare, et que montre le résultat ?', reponse: 'Seule la lumière diffère : la partie éclairée contient de l’amidon, la partie cachée non. La lumière est nécessaire.', indices: ['Regarde les colonnes « Chlorophylle » et « Lumière ».'] },
      { question: 'Compare la partie verte éclairée et le bord blanc éclairé : que montre le résultat ?', reponse: 'Seule la chlorophylle diffère : le bord blanc ne fabrique pas d’amidon. La chlorophylle est nécessaire.' },
      { question: 'Pourquoi a-t-on placé la plante 48 heures à l’obscurité ?', reponse: 'Pour qu’elle consomme l’amidon déjà présent : l’amidon trouvé ensuite a été fabriqué pendant l’éclairage.' },
    ],
    conclusion: 'Une feuille verte fabrique de l’amidon à la lumière, et seulement dans ses parties qui contiennent de la chlorophylle. Le végétal chlorophyllien produit sa propre matière : il est autotrophe.',
    criteres: ['Le protocole est suivi dans l’ordre et en sécurité.', 'Le tableau est rempli avec les couleurs observées.', 'Chaque conclusion compare deux zones qui ne diffèrent que par une condition.'],
    sources: sourcesFiche('La production d’aliments par les végétaux chlorophylliens', 'test de l’amidon (amidonDansZone)'),
  },
  quiz: [
    { question: 'Pour fabriquer de l’amidon, une feuille a besoin :', options: ['de lumière et de chlorophylle', 'd’obscurité', 'de sucre du sol', 'd’alcool'], correct: 0, explication: 'Sans lumière ou sans chlorophylle, pas d’amidon.' },
    { question: 'Un animal est :', options: ['autotrophe', 'hétérotrophe', 'chlorophyllien', 'producteur'], correct: 1, explication: 'Il prend sa matière dans d’autres êtres vivants.' },
    { question: 'Pourquoi chauffe-t-on l’alcool au bain-marie ?', options: ['Pour aller plus vite', 'Parce que l’alcool s’enflamme facilement', 'Pour colorer la feuille', 'Pour tuer les microbes'], correct: 1, explication: 'L’alcool est inflammable : jamais directement sur une flamme.' },
  ],
  references: references('La production d’aliments par les végétaux chlorophylliens'),
};

export default L4;
