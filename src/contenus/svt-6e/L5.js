// SVT 6e, L5 : Amélioration de la production d'aliments par les animaux et les végétaux chlorophylliens.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L5 = {
  ref: 'svt-6e:L5',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Expliquer que les animaux produisent leur matière à partir de leurs aliments.',
    'Identifier les conditions et les techniques qui améliorent la production des végétaux et des animaux.',
    'Recueillir des informations auprès de producteurs et les présenter par écrit ou oralement.',
  ],
  prerequis: ['Les végétaux chlorophylliens produisent leur matière (L4).', 'Chaînes alimentaires (L3).'],
  cours: [
    {
      titre: '1. Les animaux aussi produisent de la matière',
      texte: `Un animal est **hétérotrophe** : il transforme les aliments qu’il mange en sa propre matière. Le mouton qui broute de l’herbe grandit et produit de la viande et de la laine ; la vache produit du lait ; la poule pond des œufs ; les abeilles font du miel.

Cette production dépend de la quantité et de la qualité de la nourriture, de l’eau, de la santé de l’animal et de ses conditions de vie.`,
    },
    {
      titre: '2. Améliorer la production des végétaux',
      texte: `Pour récolter davantage sur un même champ, l’agriculteur peut :
- **apporter de l’eau** : irrigation, goutte-à-goutte (économe en eau) ;
- **enrichir le sol** : fumier, compost (engrais organiques), engrais minéraux bien dosés ;
- **choisir de bonnes semences** : variétés sélectionnées plus productives ou plus résistantes à la sécheresse ;
- **protéger les cultures** : lutte contre les mauvaises herbes, les insectes ravageurs et les maladies ;
- **bien conduire le champ** : rotation des cultures (mil une année, arachide l’année suivante), association mil-niébé, haies contre le vent.`,
    },
    {
      titre: '3. Améliorer la production des animaux',
      texte: `L’éleveur peut :
- donner une **alimentation équilibrée** et de l’eau propre (l’**embouche** engraisse moutons et bœufs avant la vente) ;
- **soigner** : vaccination, déparasitage, abris propres et aérés ;
- **sélectionner** les meilleurs reproducteurs, faire des **croisements** entre races (race locale résistante × race plus productive) ou une **insémination artificielle** ;
- choisir un type d’élevage : **extensif** (animaux en liberté, peu de dépenses) ou **intensif** (beaucoup d’animaux nourris et soignés sur un petit espace).`,
    },
    {
      titre: '4. Les précautions',
      texte: `Certaines techniques ont des risques. Les **produits phytosanitaires** (insecticides, herbicides) sont toxiques : on respecte la dose, on porte des gants et un masque, on éloigne les enfants et on ne réutilise jamais leurs bidons. Trop d’engrais pollue les eaux. Trop d’animaux sur un pâturage détruit la végétation (surpâturage).`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Production animale', texte: 'L’animal transforme ses aliments en sa propre matière (viande, lait, œufs, laine, miel).' },
    { type: 'vocabulaire', titre: 'Techniques', texte: 'Irrigation, engrais, semences sélectionnées, lutte contre les ravageurs ; alimentation, soins, sélection, croisement, insémination artificielle.' },
    { type: 'regle', titre: 'Précaution', texte: 'Un produit phytosanitaire est toxique : dose respectée, protection, bidons jamais réutilisés.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Que fait chaque technique ?',
      consigne: 'Range chaque technique selon ce qu’elle améliore, puis vérifie.',
      props: {
        categories: [
          { id: 'milieu', nom: 'Améliore le milieu ou l’alimentation' },
          { id: 'etre', nom: 'Améliore la plante ou l’animal lui-même' },
          { id: 'protection', nom: 'Protège contre maladies et ravageurs' },
        ],
        elements: [
          { id: 'compost', nom: 'Apporter du compost au champ', categorie: 'milieu', explication: 'Le compost enrichit le sol en matières minérales.' },
          { id: 'semence', nom: 'Semer une variété de mil sélectionnée', categorie: 'etre', explication: 'On choisit une plante plus productive ou plus résistante.' },
          { id: 'vaccin', nom: 'Vacciner les poules', categorie: 'protection', explication: 'La vaccination protège contre des maladies mortelles.' },
          { id: 'goutte', nom: 'Arroser au goutte-à-goutte', categorie: 'milieu', explication: 'L’eau arrive aux racines sans gaspillage.' },
          { id: 'croisement', nom: 'Croiser une race locale et une race laitière', categorie: 'etre', explication: 'Les petits peuvent réunir la résistance de l’une et la production de l’autre.' },
          { id: 'embouche', nom: 'Embouche : ration riche pour les moutons', categorie: 'milieu', explication: 'Une alimentation abondante et équilibrée fait grossir les animaux.' },
          { id: 'deparasitage', nom: 'Déparasiter les chèvres', categorie: 'protection', explication: 'Les vers parasites affaiblissent l’animal et réduisent sa croissance.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Comparer deux parcelles d’essai',
      enonce: 'Dans un essai, deux parcelles de même taille reçoivent les mêmes semences de mil. La parcelle A reçoit du fumier, la parcelle B n’en reçoit pas. A donne 30 kg de grains, B 20 kg. Que conclure ?',
      etapes: ['Une seule condition diffère : le fumier.', 'A donne 30 − 20 = 10 kg de plus que B.'],
      conclusion: 'Dans cet essai, le **fumier** a augmenté la récolte.',
    },
    {
      titre: 'Les œufs de la poule',
      enonce: 'Pourquoi une poule bien nourrie et vaccinée pond-elle plus d’œufs qu’une poule qui cherche sa nourriture seule et tombe souvent malade ?',
      etapes: ['La poule fabrique ses œufs avec la matière de ses aliments.', 'Malade ou mal nourrie, elle utilise sa matière pour survivre plutôt que pour pondre.'],
      conclusion: 'Une **bonne alimentation** et des **soins** améliorent la production animale.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quelle technique consiste à apporter de l’eau aux cultures ?',
      reponse: { type: 'texte', attendu: ['irrigation', 'l’irrigation', "l'irrigation", 'arrosage', 'l’arrosage', "l'arrosage"] },
      corrige: ['C’est l’**irrigation** (par exemple au goutte-à-goutte).'],
    },
    {
      niveau: 1,
      enonce: 'Lequel est un engrais organique ?',
      reponse: { type: 'choix', options: ['Le fumier', 'Le sable', 'L’insecticide', 'Le plastique'], correct: 0 },
      corrige: ['Le **fumier** (déjections d’animaux mélangées à de la paille) enrichit le sol.'],
    },
    {
      niveau: 2,
      enonce: 'Un éleveur veut des vaches qui donnent plus de lait et qui résistent à la chaleur. Quelle technique lui conseiller ?',
      reponse: { type: 'choix', options: ['Le croisement entre une race locale et une race laitière', 'L’irrigation', 'Le désherbage', 'La jachère'], correct: 0 },
      corrige: ['Le **croisement** peut réunir la résistance de la race locale et la production de la race laitière.'],
    },
    {
      niveau: 2,
      enonce: 'Cite deux précautions à prendre quand on utilise un insecticide dans un champ.',
      reponse: { type: 'libre' },
      corrige: ['Respecter la dose, porter des gants et un masque, éloigner les enfants, ne pas réutiliser le bidon, se laver après usage (deux suffisent).'],
    },
    {
      niveau: 3,
      enonce: 'Dans un essai, une parcelle de mil seul donne 40 kg de grains. Une parcelle identique où l’on alterne des lignes de mil et de niébé donne 32 kg de mil et 15 kg de niébé. L’association est-elle intéressante ? Explique.',
      reponse: { type: 'libre' },
      corrige: ['Récolte totale de l’association : 32 + 15 = 47 kg, contre 40 kg pour le mil seul.', 'Elle produit donc davantage de nourriture sur la même surface ; de plus, le niébé enrichit le sol en azote grâce aux bactéries de ses racines.'],
    },
  ],
  questions: [
    { question: 'Pourquoi la rotation mil puis arachide aide-t-elle le sol ?', reponse: 'Les deux plantes ne prennent pas les mêmes quantités de sels minéraux, et l’arachide, grâce aux bactéries de ses racines, enrichit le sol en azote.' },
    { question: 'Quel est le risque du surpâturage ?', reponse: 'Trop d’animaux mangent toute la végétation : le sol nu est emporté par le vent et l’eau, et le pâturage ne repousse plus.' },
  ],
  activite: {
    type: 'investigation',
    titre: 'Enquête auprès d’un producteur',
    objectif: 'Recueillir des informations sur les techniques utilisées par un agriculteur ou un éleveur du quartier.',
    consignes: [
      'Prépare cinq questions avant la visite (ce qu’il produit, les techniques, les difficultés, les précautions).',
      'Note les réponses sans juger ; demande la permission avant de prendre une photo.',
      'Classe les techniques citées avec le tri de la partie 6.',
      'Présente ton enquête à la classe en trois minutes.',
    ],
    questions: [
      { question: 'Quelle question poser pour connaître une précaution ?', reponse: 'Par exemple : « Quels produits utilisez-vous contre les insectes et comment vous protégez-vous ? »' },
      { question: 'Pourquoi ne pas présenter une seule enquête comme une vérité générale ?', reponse: 'Un seul producteur ne représente pas tous les autres : il faut comparer plusieurs enquêtes et des documents.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon s’appuie sur une enquête réelle et sur le tri des techniques ; une simulation ne remplacerait pas la rencontre avec un producteur.',
  fiche: {
    type: 'investigation',
    titre: 'Fiche d’investigation : comment produit-on davantage ?',
    duree: '55 min en classe et une visite hors de la classe',
    objectifs: ['Recueillir et organiser des informations auprès d’un producteur.', 'Relier chaque technique à ce qu’elle améliore.'],
    prerequis: ['Techniques d’amélioration (parties 4 et 5 du chapitre).'],
    problematique: 'Quelles techniques permettent à un agriculteur ou à un éleveur de produire davantage, et avec quelles précautions ?',
    hypotheses: ['Les producteurs qui enrichissent le sol récoltent davantage.', 'Les animaux bien nourris et soignés produisent davantage.'],
    materiel: {
      virtuel: ['Tri des techniques (partie 6).'],
      reel: ['Questionnaire préparé en classe', 'Carnet et crayon', 'Téléphone pour une photo, avec l’accord du producteur'],
    },
    securite: ['Y aller accompagné d’un adulte.', 'Ne toucher ni produits chimiques, ni bidons, ni animaux sans l’accord du producteur ; se laver les mains après la visite.'],
    protocole: [
      'Préparer le questionnaire en classe.',
      'Interroger un producteur (agriculteur, maraîcher, éleveur, aviculteur).',
      'Noter les techniques, leur effet et les précautions dans le tableau.',
      'Comparer les résultats de plusieurs élèves de la classe.',
    ],
    tableau: {
      titre: 'Techniques relevées',
      colonnes: [{ nom: 'Technique' }, { nom: 'Ce qu’elle améliore' }, { nom: 'Précaution ou difficulté' }],
      lignes: [
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
      ],
      attendu: ['Par exemple : fumier (sol plus riche, récolte plus grande ; bien le décomposer avant), vaccination des poules (moins de pertes ; respecter le calendrier), goutte-à-goutte (économie d’eau ; entretenir les tuyaux).'],
    },
    observations: ['Quelle technique le producteur trouve-t-il la plus utile ?', 'Quelle difficulté rencontre-t-il ?'],
    questions: [
      { question: 'Tes hypothèses sont-elles confirmées par ton enquête ? Explique.', reponse: 'Elles le sont si le producteur relie l’engrais ou les soins à une meilleure production ; une seule enquête ne suffit pas à le prouver, il faut comparer.' },
      { question: 'Pourquoi faut-il être prudent avec les produits phytosanitaires ?', reponse: 'Ils sont toxiques pour l’Homme, les animaux et l’eau : mal utilisés, ils empoisonnent.' },
    ],
    conclusion: 'Pour produire davantage, on améliore le milieu (eau, sol, alimentation), les êtres vivants eux-mêmes (semences sélectionnées, croisements) et on les protège (soins, lutte contre les ravageurs), en respectant des précautions pour la santé et l’environnement.',
    criteres: ['Le questionnaire est préparé et poli.', 'Au moins trois techniques sont relevées avec leur effet.', 'La présentation distingue ce qui est observé de ce qui est supposé.'],
    sources: sourcesFiche('Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens', null),
  },
  quiz: [
    { question: 'L’insémination artificielle concerne :', options: ['les plantes', 'les animaux d’élevage', 'le sol', 'l’eau'], correct: 1, explication: 'C’est une technique de reproduction des animaux d’élevage.' },
    { question: 'Le goutte-à-goutte permet surtout :', options: ['d’économiser l’eau', 'de chasser les oiseaux', 'de soigner les animaux', 'de récolter plus vite'], correct: 0, explication: 'L’eau va directement aux racines, sans gaspillage.' },
    { question: 'Un bidon vide d’insecticide :', options: ['sert à garder de l’eau', 'ne se réutilise jamais', 'se jette dans le puits', 'se donne aux enfants'], correct: 1, explication: 'Il reste toxique même vide.' },
  ],
  references: references('Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens'),
};

export default L5;
