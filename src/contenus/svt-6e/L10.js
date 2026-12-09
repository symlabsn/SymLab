// SVT 6e, L10 : L'ascaridiase.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Informations de santé générales : elles ne remplacent pas l'avis d'un agent de santé.
import { REDACTION, references, sourcesFiche } from './commun.js';

const CYCLE_ASCARIS = [
  'Les vers adultes vivent dans l’intestin ; la femelle pond des milliers d’œufs',
  'Les œufs sortent avec les selles',
  'Dans un sol humide, chaque œuf mûrit en quelques semaines : une larve se forme dedans',
  'L’œuf mûr est avalé avec des mains sales, des fruits mal lavés ou de l’eau souillée',
  'Dans l’intestin, la larve sort de l’œuf, traverse la paroi et passe dans le sang',
  'Elle arrive aux poumons, remonte dans la gorge et est avalée de nouveau',
  'Revenue dans l’intestin, elle devient un ver adulte',
];

const L10 = {
  ref: 'svt-6e:L10',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Recenser et résumer les manifestations de l’ascaridiase.',
    'Identifier l’ascaris et ses œufs, et expliquer comment on s’infeste.',
    'Ordonner le cycle de développement de l’ascaris et en déduire des moyens de prévention.',
  ],
  prerequis: ['Parasitisme (L3).', 'Notion de cycle de développement (L9).'],
  cours: [
    {
      titre: '1. Les manifestations de l’ascaridiase',
      texte: `L’**ascaridiase** est une maladie due à un ver parasite de l’intestin. Beaucoup de personnes infestées n’ont aucun signe. Quand les vers sont nombreux, on observe des **maux de ventre**, des nausées, une perte d’appétit, de la fatigue ; chez l’enfant, un **amaigrissement** et un retard de croissance. Le passage des larves dans les poumons peut faire tousser.

Parfois, on voit un ver dans les selles. Un agent de santé peut prescrire un **déparasitage** (un médicament contre les vers).`,
    },
    {
      titre: '2. L’agent pathogène : l’ascaris',
      texte: `L’agent pathogène est l’**ascaris**, un **ver rond**, blanc rosé, sans anneaux, pointu aux deux bouts. La femelle, plus grande que le mâle, peut dépasser 20 cm de long. Les vers vivent dans l’**intestin grêle** et se nourrissent des aliments digérés par leur hôte : ce sont des **parasites**.

La femelle pond chaque jour un très grand nombre d’**œufs** microscopiques, à coque épaisse, que l’on peut voir au microscope dans un échantillon de selles.`,
    },
    {
      titre: '3. Le cycle de l’ascaris et l’infestation',
      texte: `Les œufs sortent avec les selles. Là où l’on fait ses besoins dans la nature, ils restent dans le sol, où chacun **mûrit en quelques semaines** : une larve se forme dedans. Ils résistent longtemps.

On s’**infeste** en avalant ces œufs mûrs : mains sales portées à la bouche, fruits et légumes mal lavés, eau souillée. Dans l’intestin, la larve sort de l’œuf, passe dans le sang, arrive aux poumons, remonte dans la gorge, est avalée, et devient adulte dans l’intestin. L’ascaridiase ne se transmet **pas directement** d’une personne à une autre : l’œuf doit d’abord mûrir dans le sol.`,
    },
    {
      titre: '4. Se protéger',
      texte: `Chaque geste coupe le cycle à un endroit :
- utiliser des **latrines** (toilettes) : les œufs n’arrivent plus dans le sol ;
- se **laver les mains au savon** après les toilettes et avant de manger ;
- **laver** les fruits et les légumes à l’eau propre, couper ses ongles courts ;
- boire de l’eau propre ;
- ne pas utiliser d’excréments humains non traités comme engrais ;
- suivre les campagnes de **déparasitage** organisées par les services de santé.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Ascaris', texte: 'Ver rond parasite de l’intestin grêle de l’Homme, agent pathogène de l’ascaridiase.' },
    { type: 'propriete', titre: 'Infestation', texte: 'On s’infeste en avalant des œufs mûrs (mains sales, aliments mal lavés, eau souillée) ; les œufs mûrissent dans le sol.' },
    { type: 'regle', titre: 'Prévention', texte: 'Latrines, lavage des mains au savon, aliments lavés, eau propre, déparasitage.' },
  ],
  visualisations: [
    {
      widget: 'ordre-etapes',
      titre: 'Le cycle de l’ascaris',
      consigne: 'Remets les étapes dans l’ordre, puis repère les étapes où un geste d’hygiène coupe le cycle.',
      props: { etapes: CYCLE_ASCARIS, lien: 'puis', cycle: true },
    },
  ],
  exemples: [
    {
      titre: 'Pourquoi les latrines protègent-elles ?',
      enonce: 'Dans un village où chacun utilise des latrines, l’ascaridiase devient beaucoup plus rare. Explique.',
      etapes: ['Les œufs sortent avec les selles.', 'Dans les latrines, ils ne se répandent plus dans le sol où ils mûrissent, ni sur les cultures.'],
      conclusion: 'Les latrines **coupent le cycle** entre les selles et le sol.',
    },
    {
      titre: 'Un enfant qui tousse',
      enonce: 'Un enfant qui a joué dans la terre et mangé sans se laver les mains tousse quelques jours plus tard. Quel lien avec l’ascaris ?',
      etapes: ['Il a pu avaler des œufs mûrs présents dans la terre.', 'Les larves passent par les poumons avant de revenir dans l’intestin.'],
      conclusion: 'La toux peut correspondre au **passage des larves dans les poumons** ; seul un agent de santé peut le confirmer.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Où vit l’ascaris adulte ?',
      reponse: { type: 'choix', options: ['Dans le sang', 'Dans l’intestin grêle', 'Dans les poumons', 'Dans l’eau des mares'], correct: 1 },
      corrige: ['L’ascaris adulte vit dans l’**intestin grêle**.'],
    },
    {
      niveau: 1,
      enonce: 'L’ascaris est-il un ver rond ou un ver plat ?',
      reponse: { type: 'texte', attendu: ['rond', 'ver rond', 'un ver rond'] },
      corrige: ['C’est un **ver rond**, pointu aux deux bouts.'],
    },
    {
      niveau: 2,
      enonce: 'Pourquoi ne peut-on pas attraper l’ascaridiase en touchant directement une personne infestée ?',
      reponse: { type: 'libre' },
      corrige: ['Les œufs qui sortent avec les selles ne sont pas encore infestants.', 'Ils doivent d’abord **mûrir dans le sol** pendant quelques semaines.'],
    },
    {
      niveau: 2,
      enonce: 'Parmi ces aliments, lequel présente le plus de risque s’il n’est pas lavé ?',
      reponse: { type: 'choix', options: ['Du riz bien cuit', 'Une salade crue arrosée avec de l’eau souillée', 'Du lait bouilli', 'Une soupe chaude'], correct: 1 },
      corrige: ['Les œufs peuvent rester sur la **salade crue** ; la cuisson, elle, les détruit.'],
    },
    {
      niveau: 3,
      enonce: 'Une femelle ascaris pond environ 200 000 œufs par jour. Combien en pond-elle en une semaine ? Que montre ce nombre ?',
      reponse: { type: 'nombre', valeur: 1400000 },
      corrige: ['200 000 × 7 = 1 400 000. Elle pond donc **1 400 000 œufs** en une semaine.', 'Le sol autour des lieux où l’on fait ses besoins peut contenir énormément d’œufs : d’où l’importance des latrines.'],
    },
  ],
  questions: [
    { question: 'Pourquoi le déparasitage seul ne suffit-il pas ?', reponse: 'Il élimine les vers présents, mais on peut se réinfester aussitôt si l’hygiène ne change pas : il faut aussi latrines et lavage des mains.' },
    { question: 'Pourquoi couper ses ongles courts ?', reponse: 'Des œufs peuvent rester sous les ongles après avoir touché la terre, puis être avalés.' },
  ],
  activite: {
    type: 'analyse',
    titre: 'Où chaque geste coupe-t-il le cycle ?',
    objectif: 'Relier chaque geste de prévention à l’étape du cycle qu’il interrompt.',
    consignes: ['Range chaque geste selon ce qu’il empêche.', 'Vérifie et lis les explications.', 'Choisis les deux gestes les plus faciles à appliquer chez toi.'],
    visualisation: {
      widget: 'tri-categories',
      titre: 'Ton tri',
      props: {
        categories: [
          { id: 'sol', nom: 'Empêche les œufs d’arriver dans le sol' },
          { id: 'avaler', nom: 'Empêche d’avaler les œufs' },
          { id: 'soigner', nom: 'Élimine les vers déjà présents' },
        ],
        elements: [
          { id: 'latrines', nom: 'Utiliser des latrines', categorie: 'sol', explication: 'Les selles et leurs œufs ne se répandent plus dans le sol.' },
          { id: 'mains', nom: 'Se laver les mains au savon avant de manger', categorie: 'avaler', explication: 'Les œufs restés sur les mains sont éliminés.' },
          { id: 'legumes', nom: 'Laver les fruits et légumes à l’eau propre', categorie: 'avaler', explication: 'Les œufs déposés sur les aliments sont enlevés.' },
          { id: 'deparasitage', nom: 'Prendre le déparasitant prescrit', categorie: 'soigner', explication: 'Le médicament tue les vers de l’intestin.' },
          { id: 'engrais', nom: 'Ne pas fumer les champs avec des excréments humains', categorie: 'sol', explication: 'Les œufs ne contaminent plus les cultures.' },
          { id: 'ongles', nom: 'Couper ses ongles courts', categorie: 'avaler', explication: 'Les œufs ne restent pas sous les ongles.' },
        ],
      },
    },
    questions: [
      { question: 'Quel geste protège à la fois de l’ascaridiase et du choléra ?', reponse: 'Se laver les mains au savon, laver les aliments et boire de l’eau propre : ces deux maladies passent par la bouche.' },
      { question: 'Pourquoi les latrines protègent-elles tout le village et pas seulement celui qui les utilise ?', reponse: 'Elles empêchent les œufs de contaminer le sol commun, les cultures et l’eau.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le cycle de l’ascaris et la prévention se travaillent avec les activités interactives de cette page ; une simulation de l’intérieur du corps n’apporterait rien de vérifiable en 6e.',
  fiche: {
    type: 'analyse',
    titre: 'Fiche d’analyse : le cycle de l’ascaris et sa prévention',
    duree: '55 min',
    objectifs: ['Schématiser le cycle de l’ascaris à partir d’étapes en désordre.', 'Proposer une prévention justifiée à chaque étape.'],
    prerequis: ['Vocabulaire : parasite, hôte, infestation, cycle.'],
    problematique: 'Comment l’ascaris passe-t-il d’une personne à une autre, et à quels moments peut-on l’arrêter ?',
    materiel: {
      virtuel: ['Cycle à ordonner (partie 6).', 'Tri des gestes (partie 10).'],
      reel: ['Le texte du cours, sections 2 à 4', 'Feuille blanche et crayons de couleur'],
    },
    securite: ['Ne manipuler ni selles ni terre souillée ; l’observation des œufs se fait sur photo ou lame préparée par un laboratoire.'],
    protocole: [
      'Ordonner les étapes du cycle (partie 6).',
      'Dessiner le cycle en rond, avec deux couleurs : ce qui se passe dans le corps et ce qui se passe dehors.',
      'Placer sur le dessin un symbole « stop » à chaque étape où un geste coupe le cycle.',
      'Compléter le tableau.',
    ],
    tableau: {
      titre: 'Étapes et prévention',
      colonnes: [{ nom: 'Étape du cycle' }, { nom: 'Dans le corps ou dehors ?' }, { nom: 'Geste qui coupe le cycle' }],
      lignes: [
        ['Les œufs sortent avec les selles', '', ''],
        ['Les œufs mûrissent dans le sol', '', ''],
        ['Les œufs mûrs sont avalés', '', ''],
        ['Les vers adultes vivent dans l’intestin', '', ''],
      ],
      attendu: ['Œufs dans les selles : dans le corps puis dehors ; latrines.', 'Maturation : dehors ; latrines, pas d’excréments humains comme engrais.', 'Œufs avalés : dehors vers le corps ; lavage des mains, aliments lavés, eau propre.', 'Vers adultes : dans le corps ; déparasitage prescrit.'],
    },
    observations: ['Combien d’étapes du cycle se passent hors du corps ?'],
    questions: [
      { question: 'Quel est l’hôte de l’ascaris ? Où le ver trouve-t-il sa nourriture ?', reponse: 'L’Homme est l’hôte ; le ver se nourrit des aliments digérés dans son intestin.' },
      { question: 'Pourquoi le cycle de l’ascaris passe-t-il forcément par le sol ?', reponse: 'Les œufs doivent mûrir plusieurs semaines dans un sol humide avant de pouvoir infester quelqu’un.', indices: ['Relis la section 3 du cours, sur la maturation des œufs.'] },
    ],
    conclusion: 'L’ascaris, ver rond parasite de l’intestin, pond des œufs qui sortent avec les selles et mûrissent dans le sol ; on s’infeste en les avalant. Latrines, lavage des mains au savon, aliments lavés, eau propre et déparasitage coupent ce cycle.',
    criteres: ['Le cycle est complet et dans l’ordre.', 'Chaque geste est placé à la bonne étape.', 'Le dessin distingue ce qui se passe dans le corps et dehors.'],
    sources: sourcesFiche('L’ascaridiase', null),
  },
  quiz: [
    { question: 'On s’infeste d’ascaris en :', options: ['étant piqué par un moustique', 'avalant des œufs mûrs', 'respirant de la poussière', 'serrant la main d’un malade'], correct: 1, explication: 'Les œufs mûrs entrent par la bouche.' },
    { question: 'Les œufs d’ascaris deviennent infestants :', options: ['dès leur sortie', 'après avoir mûri quelques semaines dans le sol', 'seulement dans l’eau de mer', 'jamais'], correct: 1, explication: 'Une larve doit se former dans l’œuf, dans le sol.' },
    { question: 'Le geste qui empêche les œufs d’arriver dans le sol est :', options: ['l’utilisation de latrines', 'la moustiquaire', 'le port de chaussures', 'le brossage des dents'], correct: 0, explication: 'Les latrines retiennent les selles et leurs œufs.' },
  ],
  references: references('L’ascaridiase'),
};

export default L10;
