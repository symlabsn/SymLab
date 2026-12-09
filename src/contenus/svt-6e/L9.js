// SVT 6e, L9 : Le paludisme.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Informations de santé générales : elles ne remplacent pas l'avis d'un agent de santé.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L9 = {
  ref: 'svt-6e:L9',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Recenser et résumer les manifestations (symptômes) du paludisme.',
    'Identifier l’agent pathogène et le vecteur, et expliquer le mode de transmission.',
    'Ordonner le cycle de développement du moustique et en déduire des moyens de prévention.',
  ],
  prerequis: ['Êtres unicellulaires et observation au microscope (L7).', 'Relations entre êtres vivants : le parasitisme (L3).'],
  cours: [
    {
      titre: '1. Les manifestations du paludisme',
      texte: `Le paludisme se manifeste par de la **fièvre** (souvent par accès, avec frissons puis sueurs), des maux de tête, des courbatures, de la fatigue, parfois des vomissements. Ces signes sont des **symptômes**.

Chez le jeune enfant et la femme enceinte, il peut devenir **grave** (convulsions, perte de connaissance, anémie) et mortel. Toute fièvre doit faire consulter **rapidement** un agent de santé, qui fait un test et donne le traitement adapté : on ne se soigne pas seul.`,
    },
    {
      titre: '2. L’agent pathogène et son vecteur',
      texte: `Le paludisme est dû à un **parasite** microscopique formé d’une seule cellule, le **plasmodium** : c’est l’**agent pathogène** (ce qui cause la maladie). Il vit dans le sang et le foie de la personne malade ; on le voit au microscope dans une goutte de sang colorée (goutte épaisse).

Il est transmis par la piqûre d’un moustique, l’**anophèle femelle**, qui pique surtout du coucher au lever du soleil : c’est l’**agent vecteur** (celui qui transporte l’agent pathogène).`,
    },
    {
      titre: '3. La transmission',
      texte: `1. Une anophèle femelle pique une personne malade et aspire du sang qui contient des plasmodiums.
2. Les plasmodiums se développent dans le moustique pendant une à deux semaines.
3. Le moustique pique une personne saine et lui injecte des plasmodiums avec sa salive.
4. La personne tombe malade, en général une à deux semaines plus tard.

Le paludisme ne se transmet pas en touchant un malade, ni par l’eau qu’on boit.`,
    },
    {
      titre: '4. Le cycle du moustique et la prévention',
      texte: `Le moustique a un **cycle de développement** en quatre stades : la femelle pond ses **œufs** à la surface d’une eau stagnante ; il en sort des **larves** aquatiques, qui deviennent des **nymphes**, aquatiques elles aussi, d’où sortent des moustiques **adultes** ailés. En saison chaude, le cycle dure une dizaine de jours environ.

On se protège en agissant sur le cycle et sur les piqûres :
- **dormir sous une moustiquaire imprégnée** d’insecticide, chaque nuit ;
- **supprimer les eaux stagnantes** (boîtes, pneus, flaques), couvrir les jarres et les seaux ;
- porter des vêtements longs le soir, utiliser des répulsifs ;
- consulter vite en cas de fièvre (un malade soigné guérit et transmet moins le parasite aux moustiques).`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Agent pathogène et vecteur', texte: 'Agent pathogène : le plasmodium (parasite unicellulaire). Vecteur : l’anophèle femelle, qui le transmet en piquant.' },
    { type: 'propriete', titre: 'Cycle du moustique', texte: 'Œuf, larve, nymphe (dans l’eau stagnante), puis adulte (dans l’air).' },
    { type: 'regle', titre: 'Se protéger', texte: 'Moustiquaire imprégnée chaque nuit, suppression des eaux stagnantes, consultation rapide en cas de fièvre.' },
  ],
  visualisations: [
    {
      widget: 'ordre-etapes',
      titre: 'Le cycle de développement du moustique',
      consigne: 'Remets les stades dans l’ordre. Où peut-on interrompre le cycle ?',
      props: {
        etapes: ['Œufs pondus à la surface d’une eau stagnante', 'Larve aquatique, qui respire à la surface', 'Nymphe aquatique', 'Moustique adulte, qui s’envole'],
        lien: 'devient',
        cycle: true,
      },
    },
  ],
  exemples: [
    {
      titre: 'Pourquoi vider les vieux pneus ?',
      enonce: 'Après la pluie, de l’eau reste plusieurs jours dans de vieux pneus derrière une maison. Pourquoi est-ce un danger ?',
      etapes: ['Les anophèles pondent dans les eaux stagnantes.', 'En une dizaine de jours, les larves deviennent des moustiques adultes qui peuvent transmettre le paludisme.'],
      conclusion: 'Vider ces pneus **supprime des lieux de ponte** : c’est une prévention efficace.',
    },
    {
      titre: 'Vecteur ou agent pathogène ?',
      enonce: 'Un élève dit : « le moustique est le microbe du paludisme ». Corrige-le.',
      etapes: ['Le microbe qui cause la maladie est le plasmodium : c’est l’agent pathogène.', 'Le moustique transporte le plasmodium d’une personne à une autre.'],
      conclusion: 'Le moustique est le **vecteur**, pas l’agent pathogène.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Quel moustique transmet le paludisme ?',
      reponse: { type: 'choix', options: ['Le moustique mâle', 'L’anophèle femelle', 'Toutes les mouches', 'Le criquet'], correct: 1 },
      corrige: ['Seule l’**anophèle femelle** pique pour prendre du sang et peut transmettre le plasmodium.'],
    },
    {
      niveau: 1,
      enonce: 'Comment s’appelle l’agent pathogène du paludisme ?',
      reponse: { type: 'texte', attendu: ['plasmodium', 'le plasmodium', 'plasmodiums', 'un plasmodium'] },
      corrige: ['C’est le **plasmodium**, un parasite formé d’une seule cellule.'],
    },
    {
      niveau: 2,
      enonce: 'Parmi ces stades du moustique, lesquels vivent dans l’eau ?',
      reponse: { type: 'choix', options: ['L’adulte seulement', 'Les œufs, les larves et les nymphes', 'Aucun', 'La nymphe et l’adulte'], correct: 1 },
      corrige: ['**Œufs, larves et nymphes** vivent dans l’eau ; seul l’adulte vit dans l’air.'],
    },
    {
      niveau: 2,
      enonce: 'Explique pourquoi dormir sous une moustiquaire imprégnée protège du paludisme.',
      reponse: { type: 'libre' },
      corrige: ['L’anophèle pique surtout la nuit : la moustiquaire l’empêche d’atteindre le dormeur.', 'L’insecticide tue ou fait fuir les moustiques qui s’y posent.'],
    },
    {
      niveau: 3,
      enonce: 'Dans un quartier, on distribue des moustiquaires mais personne ne vide les eaux stagnantes. Le nombre de moustiques reste élevé. Propose un plan de prévention plus complet et justifie chaque mesure par le cycle du moustique.',
      reponse: { type: 'libre' },
      corrige: [
        'Supprimer les eaux stagnantes et couvrir les réserves d’eau : les femelles ne peuvent plus pondre, les larves et nymphes ne se développent plus.',
        'Garder les moustiquaires chaque nuit : les adultes ne peuvent plus piquer.',
        'Consulter vite en cas de fièvre : les malades soignés guérissent et transmettent moins le parasite aux moustiques.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi le paludisme est-il plus fréquent pendant et après la saison des pluies ?', reponse: 'Les eaux stagnantes sont nombreuses : les moustiques s’y reproduisent davantage.' },
    { question: 'Peut-on attraper le paludisme en serrant la main d’un malade ?', reponse: 'Non : le plasmodium passe d’une personne à l’autre seulement par la piqûre d’une anophèle femelle.' },
  ],
  activite: {
    type: 'analyse',
    titre: 'Ce geste protège-t-il du paludisme ?',
    objectif: 'Relier chaque geste au mode de transmission du paludisme.',
    consignes: ['Range chaque geste : protège ou ne protège pas du paludisme.', 'Vérifie et lis les explications.', 'Explique pourquoi certains gestes utiles contre d’autres maladies ne protègent pas du paludisme.'],
    visualisation: {
      widget: 'tri-categories',
      titre: 'Ton tri',
      props: {
        categories: [
          { id: 'oui', nom: 'Protège du paludisme' },
          { id: 'non', nom: 'Ne protège pas du paludisme' },
        ],
        elements: [
          { id: 'moustiquaire', nom: 'Dormir sous une moustiquaire imprégnée', categorie: 'oui', explication: 'Elle empêche les piqûres nocturnes.' },
          { id: 'pneus', nom: 'Vider l’eau des vieux pneus et des boîtes', categorie: 'oui', explication: 'Moins de lieux de ponte, moins de moustiques.' },
          { id: 'jarre', nom: 'Couvrir les jarres et les seaux', categorie: 'oui', explication: 'Les femelles ne peuvent plus y pondre.' },
          { id: 'mains', nom: 'Se laver les mains avant de manger', categorie: 'non', explication: 'Très utile contre le choléra ou l’ascaridiase, mais le paludisme se transmet par piqûre.' },
          { id: 'eau', nom: 'Boire de l’eau filtrée', categorie: 'non', explication: 'Le paludisme ne se transmet pas par l’eau que l’on boit.' },
          { id: 'vetements', nom: 'Porter des vêtements longs le soir', categorie: 'oui', explication: 'Moins de peau exposée aux piqûres.' },
        ],
      },
    },
    questions: [
      { question: 'Pourquoi le lavage des mains ne protège-t-il pas du paludisme ?', reponse: 'Parce que le plasmodium n’entre pas par la bouche : il est injecté dans le sang par la piqûre du moustique.' },
      { question: 'Quel geste agit sur les larves ?', reponse: 'Vider les eaux stagnantes et couvrir les réserves d’eau.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le cycle du moustique et les gestes de prévention se travaillent avec les activités interactives de cette page ; aucune simulation relue n’existe encore sur ce sujet.',
  fiche: {
    type: 'analyse',
    titre: 'Fiche d’analyse : comment se transmet le paludisme ?',
    duree: '55 min',
    objectifs: ['Extraire d’un texte la chaîne de transmission du paludisme.', 'Proposer des moyens de prévention justifiés par le cycle du moustique.'],
    prerequis: ['Vocabulaire : agent pathogène, vecteur, symptôme, parasite.'],
    problematique: 'Comment le plasmodium passe-t-il d’une personne à une autre, et comment couper ce passage ?',
    materiel: {
      virtuel: ['Cycle du moustique à ordonner (partie 6).', 'Tri des gestes de prévention (partie 10).'],
      reel: ['Le texte du cours, sections 2 à 4', 'Si possible, une photo de goutte épaisse prêtée par un agent de santé'],
    },
    securite: ['Ne jamais manipuler de sang ; ne jamais garder volontairement de l’eau pour élever des larves de moustiques.'],
    protocole: [
      'Lire les sections 2 et 3 du cours et souligner l’agent pathogène et le vecteur.',
      'Recopier la chaîne de transmission sous forme de schéma fléché.',
      'Ordonner le cycle du moustique (partie 6).',
      'Pour chaque étape du schéma, proposer un moyen de couper la transmission.',
    ],
    tableau: {
      titre: 'Couper la transmission',
      colonnes: [{ nom: 'Étape de la transmission' }, { nom: 'Moyen de prévention' }],
      lignes: [
        ['Le moustique se reproduit dans l’eau stagnante', ''],
        ['Le moustique pique la nuit', ''],
        ['Une personne malade garde le parasite dans son sang', ''],
      ],
      attendu: ['Supprimer les eaux stagnantes, couvrir les réserves d’eau.', 'Moustiquaire imprégnée chaque nuit, vêtements longs, répulsifs.', 'Consulter vite et suivre le traitement donné par l’agent de santé.'],
    },
    observations: ['Écris la chaîne de transmission avec des flèches : malade → … → personne saine.'],
    questions: [
      { question: 'Quel est le rôle du moustique dans la maladie ?', reponse: 'C’est le vecteur : il transporte le plasmodium d’une personne malade à une personne saine en la piquant.' },
      { question: 'Pourquoi faut-il consulter dès qu’on a de la fièvre ?', reponse: 'Le paludisme peut devenir grave en quelques heures chez un enfant ; soigné tôt, il guérit, et le risque de transmettre le parasite aux moustiques diminue.', indices: ['Pense aux formes graves décrites dans la section 1 du cours.'] },
    ],
    conclusion: 'Le paludisme est causé par le plasmodium, un parasite unicellulaire du sang, transmis par la piqûre de l’anophèle femelle. On l’évite en dormant sous une moustiquaire imprégnée, en supprimant les eaux stagnantes où se développent les larves et en consultant vite en cas de fièvre.',
    criteres: ['L’agent pathogène et le vecteur sont correctement nommés.', 'La chaîne de transmission est complète et fléchée.', 'Chaque moyen de prévention est relié à une étape.'],
    sources: sourcesFiche('Le paludisme', null),
  },
  quiz: [
    { question: 'Le vecteur du paludisme est :', options: ['le plasmodium', 'l’anophèle femelle', 'l’eau sale', 'la mouche'], correct: 1, explication: 'L’anophèle femelle transporte le plasmodium.' },
    { question: 'Les larves de moustique vivent :', options: ['dans l’eau stagnante', 'dans le sol sec', 'dans le sang', 'sur les feuilles'], correct: 0, explication: 'Œufs, larves et nymphes sont aquatiques.' },
    { question: 'En cas de fièvre, il faut :', options: ['attendre une semaine', 'consulter rapidement un agent de santé', 'prendre les médicaments d’un voisin', 'boire de l’eau salée'], correct: 1, explication: 'Le paludisme se soigne bien s’il est traité tôt, par un traitement prescrit.' },
  ],
  references: references('Le paludisme'),
};

export default L9;
