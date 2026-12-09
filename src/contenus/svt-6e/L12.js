// SVT 6e, L12 : Les éléments du paysage et la diversité des paysages.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L12 = {
  ref: 'svt-6e:L12',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les éléments d’un paysage local, en faire le croquis et rédiger un compte rendu.',
    'Découvrir la diversité des paysages du Sénégal à partir de photos ou de films.',
    'Expliquer l’aspect d’un paysage par les propriétés des roches et l’action des agents d’érosion, et repérer ses transformations au cours du temps.',
  ],
  prerequis: ['Composantes vivantes et non vivantes de l’environnement (L1).', 'Répartition des êtres vivants selon le milieu (L2).'],
  cours: [
    {
      titre: '1. Les éléments d’un paysage',
      texte: `Un **paysage** est l’étendue de terrain que l’on voit d’un point d’observation. On y distingue :
- le **relief** : plaine, plateau, colline, vallée, falaise, dune ;
- l’**eau** : fleuve, marigot, lac, mer, mare ;
- la **végétation** : savane, forêt, steppe, mangrove, cultures ;
- les **éléments humains** : villages, routes, champs, ponts, ports.

Pour le décrire, on le découpe en **plans** : le premier plan (le plus proche), le second plan, l’arrière-plan (le plus loin).`,
    },
    {
      titre: '2. Des paysages variés',
      texte: `Le Sénégal offre des paysages très différents : la côte et ses dunes de sable, les **Niayes** (dunes et cuvettes humides où l’on fait du maraîchage), les **mangroves** du Saloum et de la Casamance, les plaines du **delta et de la vallée du fleuve Sénégal**, la savane sèche du **Ferlo**, les forêts de Casamance, les collines du **Sénégal oriental**, autour de Kédougou.

Chaque paysage dépend du climat (pluies, température), des roches du sous-sol et de l’action des êtres vivants, dont l’Homme.`,
    },
    {
      titre: '3. Roches et agents d’érosion',
      texte: `Les roches n’ont pas toutes les mêmes **propriétés** : certaines sont **dures** et cohérentes (basalte des Mamelles à Dakar, cuirasse de latérite), d’autres **tendres** ou **meubles** (sable, argile) ; certaines laissent passer l’eau (**perméables** : sable), d’autres non (**imperméables** : argile).

L’**érosion** use, transporte et dépose les roches. Ses agents sont :
- l’**eau** : pluie, ruissellement, rivières, vagues de la mer ;
- le **vent**, qui déplace le sable et forme des dunes ;
- les **variations de température** entre le jour et la nuit, qui fissurent les roches ;
- les **êtres vivants** : racines qui écartent les fissures, animaux fouisseurs, et l’Homme.

Les roches dures résistent mieux : elles forment souvent les reliefs et les falaises ; les roches tendres s’usent et forment les creux.`,
    },
    {
      titre: '4. Les paysages changent',
      texte: `Un paysage évolue. Lentement, par l’érosion naturelle ; plus vite, par l’action de l’Homme : construction de quartiers, défrichement pour les cultures, coupe des arbres, carrières de sable, barrages.

En comparant des photos d’un même lieu prises à plusieurs années d’écart, on repère ces **transformations** : recul de la côte, dunes qui avancent, mangrove qui recule ou que l’on replante, villes qui s’étendent.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Paysage', texte: 'Étendue de terrain visible d’un point d’observation : relief, eau, végétation et éléments humains.' },
    { type: 'vocabulaire', titre: 'Agents d’érosion', texte: 'Eau, vent, variations de température et êtres vivants : ils usent, transportent et déposent les roches.' },
    { type: 'propriete', titre: 'Roches et relief', texte: 'Les roches dures résistent à l’érosion et forment des reliefs ; les roches tendres s’usent et forment des creux.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Les éléments d’un paysage',
      consigne: 'Range chaque élément observé sur une photo de paysage, puis vérifie.',
      props: {
        categories: [
          { id: 'relief', nom: 'Relief' },
          { id: 'eau', nom: 'Eau' },
          { id: 'vegetation', nom: 'Végétation' },
          { id: 'humain', nom: 'Élément humain' },
        ],
        elements: [
          { id: 'dune', nom: 'Une dune de sable', categorie: 'relief', explication: 'Forme du terrain, construite par le vent.' },
          { id: 'fleuve', nom: 'Le fleuve', categorie: 'eau', explication: 'Eau courante qui creuse et dépose.' },
          { id: 'mangrove', nom: 'Les palétuviers', categorie: 'vegetation', explication: 'Arbres de la mangrove, dans l’eau salée.' },
          { id: 'route', nom: 'Une route goudronnée', categorie: 'humain', explication: 'Construite par l’Homme.' },
          { id: 'falaise', nom: 'Une falaise', categorie: 'relief', explication: 'Pente très raide, souvent de roche dure.' },
          { id: 'champ', nom: 'Un champ de mil', categorie: 'humain', explication: 'Végétation cultivée : c’est l’Homme qui l’a aménagé.' },
          { id: 'savane', nom: 'Herbes hautes et arbres dispersés', categorie: 'vegetation', explication: 'C’est une savane.' },
          { id: 'mer', nom: 'La mer', categorie: 'eau', explication: 'Ses vagues usent la côte.' },
        ],
      },
    },
  ],
  exemples: [
    {
      titre: 'Expliquer une falaise',
      enonce: 'Sur une côte, une falaise de roche dure domine la mer, alors qu’à côté, une plage de sable s’étend en pente douce. Explique cette différence.',
      etapes: ['Les vagues usent toute la côte.', 'La roche dure résiste et reste en relief ; le sable, meuble, est déplacé et forme une pente douce.'],
      conclusion: 'L’aspect du paysage s’explique par la **dureté des roches** et l’action de l’**érosion**.',
    },
    {
      titre: 'Un champ sur une pente',
      enonce: 'Après de fortes pluies, des ravines apparaissent dans un champ en pente, dénudé. Quel agent d’érosion est en cause, et comment le limiter ?',
      etapes: ['L’eau de pluie ruisselle sur le sol nu et emporte la terre.', 'Des haies, des cordons de pierres et une végétation qui couvre le sol ralentissent le ruissellement.'],
      conclusion: 'Le **ruissellement** est l’agent d’érosion ; on le limite en couvrant et en protégeant le sol.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Lequel de ces éléments fait partie du relief ?',
      reponse: { type: 'choix', options: ['Une colline', 'Un pont', 'Un baobab', 'Un marigot'], correct: 0 },
      corrige: ['La **colline** est une forme du terrain : c’est un élément du relief.'],
    },
    {
      niveau: 1,
      enonce: 'Quel agent d’érosion forme les dunes de sable ?',
      reponse: { type: 'texte', attendu: ['le vent', 'vent'] },
      corrige: ['C’est le **vent** : il transporte le sable et l’accumule en dunes.'],
    },
    {
      niveau: 2,
      enonce: 'Pourquoi une roche dure forme-t-elle souvent un relief, alors qu’une roche tendre forme un creux ?',
      reponse: { type: 'libre' },
      corrige: ['L’érosion use plus vite la roche tendre que la roche dure.', 'Avec le temps, la roche tendre s’abaisse et la roche dure reste en relief.'],
    },
    {
      niveau: 2,
      enonce: 'Dans quel plan d’un croquis dessine-t-on les éléments les plus proches de l’observateur ?',
      reponse: { type: 'choix', options: ['L’arrière-plan', 'Le second plan', 'Le premier plan', 'La légende'], correct: 2 },
      corrige: ['Les éléments les plus proches sont au **premier plan**, en bas du croquis.'],
    },
    {
      niveau: 3,
      enonce: 'Sur deux photos d’une plage prises à vingt ans d’écart, la plage est plus étroite et des maisons sont tombées. Propose deux causes possibles et une mesure de protection.',
      reponse: { type: 'libre' },
      corrige: [
        'Causes possibles : l’érosion par les vagues, renforcée par les prélèvements de sable sur la plage ; des constructions trop près de la mer.',
        'Mesures : interdire les prélèvements de sable, planter une végétation qui fixe les dunes, ne pas construire trop près du rivage (une seule suffit).',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi les Niayes sont-elles favorables au maraîchage ?', reponse: 'Leurs cuvettes entre les dunes sont humides, avec de l’eau peu profonde dans le sol : on peut y cultiver des légumes.' },
    { question: 'Comment les racines des arbres participent-elles à l’érosion, et aussi à la protection des sols ?', reponse: 'En grossissant dans les fissures, elles écartent et cassent les roches ; mais elles retiennent aussi la terre contre le ruissellement et le vent.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Le croquis d’un paysage local',
    objectif: 'Observer un paysage, le découper en plans, en faire un croquis légendé et un compte rendu.',
    consignes: [
      'Depuis un point élevé (étage, colline, terrasse), observe le paysage pendant cinq minutes.',
      'Trace un cadre et deux lignes horizontales pour séparer premier plan, second plan et arrière-plan.',
      'Dessine les grandes formes avec des traits simples, sans détails ; ajoute une légende en couleurs.',
      'Range ensuite les éléments observés avec le tri de la partie 6.',
    ],
    questions: [
      { question: 'Qu’est-ce qui différencie un croquis d’un dessin artistique ?', reponse: 'Le croquis simplifie : il ne garde que les grandes formes utiles, avec un titre, une orientation et une légende.' },
      { question: 'Quelles traces d’érosion peux-tu repérer dans le paysage ?', reponse: 'Par exemple : ravines après la pluie, sable accumulé contre un mur par le vent, racines déchaussées, murs fissurés.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Le paysage s’étudie sur le terrain, sur des photos et avec le tri des éléments de cette page ; aucune simulation relue n’existe encore sur ce sujet.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : croquis et compte rendu d’un paysage local',
    duree: '55 min, dont 20 min d’observation dehors',
    objectifs: ['Identifier les éléments d’un paysage et les organiser en plans.', 'Expliquer un élément du paysage par l’érosion.'],
    prerequis: ['Éléments du paysage et agents d’érosion (cours, partie 4).'],
    problematique: 'De quels éléments notre paysage est-il fait, et quelles forces l’ont façonné ?',
    materiel: {
      virtuel: ['Tri des éléments du paysage (partie 6).'],
      reel: ['Feuille, crayon à papier, crayons de couleur, gomme', 'Boussole ou application de boussole, pour orienter le croquis'],
    },
    securite: ['Observer d’un lieu sûr (pas de bord de falaise, pas de toit sans garde-corps) ; rester avec le groupe.'],
    protocole: [
      'Choisir un point d’observation sûr et noter la direction regardée (nord, sud…).',
      'Repérer et noter les éléments du premier plan, du second plan et de l’arrière-plan.',
      'Réaliser le croquis : cadre, lignes de plans, grandes formes, couleurs.',
      'Écrire un titre, l’orientation, la date et la légende.',
      'Rédiger en classe un compte rendu de cinq à dix lignes.',
    ],
    tableau: {
      titre: 'Éléments observés',
      colonnes: [{ nom: 'Plan' }, { nom: 'Éléments naturels' }, { nom: 'Éléments humains' }],
      lignes: [
        ['Premier plan', '', ''],
        ['Second plan', '', ''],
        ['Arrière-plan', '', ''],
      ],
      attendu: ['La réponse dépend du lieu : par exemple, au premier plan la cour et des arbres, au second plan des maisons et une route, à l’arrière-plan une colline, la mer ou des champs.'],
    },
    observations: ['Repère une trace d’érosion et décris-la.', 'Repère une transformation récente du paysage due à l’Homme.'],
    questions: [
      { question: 'Quel agent d’érosion agit le plus dans ton paysage ? Justifie avec une observation.', reponse: 'Par exemple le ruissellement (ravines dans un terrain nu) ou le vent (sable accumulé) : la réponse doit s’appuyer sur une trace observée.', indices: ['Cherche des ravines, du sable accumulé, des roches fissurées.'] },
      { question: 'Ce paysage était-il le même il y a cinquante ans ? Comment le savoir ?', reponse: 'Probablement pas : on peut comparer avec de vieilles photos ou cartes, ou interroger des personnes âgées du quartier.' },
    ],
    conclusion: 'Un paysage associe relief, eau, végétation et éléments humains. Son aspect s’explique par les roches du sous-sol, l’action des agents d’érosion (eau, vent, températures, êtres vivants) et les aménagements de l’Homme ; il change au cours du temps.',
    criteres: ['Le croquis a un titre, une orientation, des plans et une légende.', 'Le tableau distingue éléments naturels et humains.', 'Une trace d’érosion est expliquée avec le bon agent.'],
    sources: sourcesFiche('Les éléments du paysage et la diversité des paysages', null),
  },
  quiz: [
    { question: 'Lequel n’est pas un agent d’érosion ?', options: ['Le vent', 'L’eau', 'Les variations de température', 'La boussole'], correct: 3, explication: 'La boussole sert à s’orienter.' },
    { question: 'Une roche perméable :', options: ['laisse passer l’eau', 'ne laisse pas passer l’eau', 'est toujours dure', 'flotte sur l’eau'], correct: 0, explication: 'Le sable est perméable ; l’argile est imperméable.' },
    { question: 'Dans un croquis, l’arrière-plan représente :', options: ['les éléments les plus éloignés', 'les éléments les plus proches', 'la légende', 'le titre'], correct: 0, explication: 'L’arrière-plan est le plus loin de l’observateur.' },
  ],
  references: references('Les éléments du paysage et la diversité des paysages'),
};

export default L12;
