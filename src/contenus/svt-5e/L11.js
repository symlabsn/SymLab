// SVT 5e, L11 : Origine des roches sédimentaires.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Dépôts de sel (lac Rose, marais salants du Saloum) : vérifiés le 9 décembre 2026, voir
// docs/curriculum/validation-log.md.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L11 = {
  ref: 'svt-5e:L11',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier et dessiner les types de grains de sable, et expliquer leur forme et leur aspect.',
    'Définir la sédimentation et expliquer la formation du sel et des roches d’origine chimique ou biologique.',
    'Identifier les caractères généraux des roches sédimentaires.',
  ],
  prerequis: ['Les constituants du sol et l’altération des roches (leçons 9 et 10).'],
  cours: [
    {
      titre: '1. D’où vient le sable ?',
      texte: `Le sable vient de roches, comme le granite, qui s’altèrent et se désagrègent en grains. Les grains de **quartz**, très durs, résistent le mieux. Ils sont ensuite **transportés** par l’eau ou par le vent, puis **déposés** ailleurs.

À la loupe, on distingue trois types de grains :
- les grains **non usés**, anguleux, aux arêtes vives : ils ont été peu transportés et sont restés près de leur roche d’origine ;
- les grains **émoussés-luisants**, arrondis et brillants : ils ont été roulés longtemps par l’eau (rivière, vagues), qui les a polis ;
- les grains **ronds-mats**, bien ronds et dépolis : ils ont été transportés par le vent, et les chocs entre grains ont rendu leur surface mate.

La forme et l’aspect d’un grain racontent donc son voyage : un sable de plage, roulé par les vagues, contient surtout des grains émoussés-luisants.`,
    },
    {
      titre: '2. La sédimentation',
      texte: `La **sédimentation** est le dépôt, au fond de l’eau (mer, lac, rivière) ou sur le sol, de particules transportées ou de substances qui étaient dissoutes. Ces dépôts sont les **sédiments**.

Les sédiments s’accumulent en **couches** horizontales superposées, les **strates** : en général, les plus anciennes sont en bas. Avec le temps, ils sont tassés par le poids des couches au-dessus, perdent leur eau, et leurs grains sont soudés par un ciment naturel : ils deviennent une **roche sédimentaire**. Par exemple, un sable cimenté devient un **grès**.`,
    },
    {
      titre: '3. Trois origines, des caractères communs',
      texte: `| Origine | Comment la roche se forme | Exemples |
|---|---|---|
| **Détritique** | débris d’autres roches, transportés puis déposés | sable, grès, argile |
| **Biologique** | accumulation de restes d’êtres vivants (coquilles, squelettes) | calcaire coquillier, craie |
| **Chimique** | dépôt de substances dissoutes, par exemple quand l’eau s’évapore | sel gemme |

**La formation du sel** : l’eau de mer contient des sels dissous. Dans un bassin peu profond, le soleil et le vent font évaporer l’eau, mais pas le sel : l’eau devient de plus en plus salée, jusqu’à ce que le sel se dépose en cristaux. C’est le principe des **marais salants du Saloum**, près de Kaolack. Au **lac Rose**, près de Dakar, l’évaporation rend l’eau si salée que le sel se dépose au fond, d’où les récoltants le retirent.

**Caractères généraux des roches sédimentaires** : elles sont disposées en **couches** ; elles contiennent souvent des **fossiles** ; elles se forment à la surface de la Terre, à partir de dépôts ; beaucoup sont poreuses ou tendres, et les roches calcaires font **effervescence** avec un acide.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Sédimentation', texte: 'Dépôt, au fond de l’eau ou sur le sol, de particules transportées ou de substances dissoutes ; les sédiments forment des couches superposées.' },
    { type: 'vocabulaire', titre: 'Grains de sable', texte: 'Non usés (anguleux) : peu transportés. Émoussés-luisants : roulés par l’eau. Ronds-mats : transportés par le vent.' },
    { type: 'propriete', titre: 'Trois origines', texte: 'Détritique (grès, argile), biologique (calcaire coquillier, craie), chimique (sel gemme).' },
  ],
  visualisations: [
    {
      widget: 'roches-labo',
      titre: 'Des grains de sable à la loupe',
      consigne: 'Observe chaque sable et retrouve son type de grains et son mode de transport.',
      props: { mode: 'sables' },
    },
    {
      widget: 'ordre-etapes',
      titre: 'D’un rocher à une roche sédimentaire',
      consigne: 'Remets les étapes dans l’ordre.',
      props: {
        etapes: [
          'Une roche s’altère et se désagrège en grains',
          'L’eau ou le vent transporte les grains, qui s’usent en chemin',
          'Les grains se déposent au fond de l’eau : c’est la sédimentation',
          'Les couches de sédiments s’empilent et se tassent',
          'Les grains sont soudés par un ciment naturel : une roche sédimentaire se forme',
        ],
      },
    },
    {
      widget: 'roches-labo',
      titre: 'Tests sur six roches sédimentaires',
      consigne: 'Fais les quatre tests sur chaque roche et trouve son origine.',
      props: { mode: 'tests' },
    },
  ],
  exemples: [
    {
      titre: 'Retrouver le voyage d’un sable',
      enonce: 'À la loupe, les grains d’un sable sont arrondis et brillants. D’où vient-il probablement ?',
      etapes: ['Des arêtes usées montrent que les grains ont été longtemps transportés.', 'Une surface brillante, polie, indique un transport dans l’eau.'],
      conclusion: 'C’est un sable **roulé par l’eau**, par exemple un sable de rivière ou de plage.',
    },
    {
      titre: 'Expliquer un dépôt de sel',
      enonce: 'Dans un bassin peu profond rempli d’eau de mer et exposé au soleil, une croûte blanche finit par apparaître au fond. Explique.',
      etapes: ['Le soleil et le vent font évaporer l’eau, mais le sel ne s’évapore pas.', 'L’eau qui reste devient de plus en plus salée ; quand elle ne peut plus garder tout son sel dissous, le sel se dépose en cristaux.'],
      conclusion: 'C’est une **sédimentation d’origine chimique** : c’est ainsi que se forme le sel des marais salants.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Des grains de sable bien ronds et mats ont été transportés par :',
      reponse: { type: 'choix', options: ['le vent', 'une rivière', 'les vagues', 'rien : ils n’ont pas bougé'], correct: 0 },
      corrige: ['Par le **vent** : les chocs entre grains dépolissent leur surface.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on le dépôt de particules ou de substances dissoutes au fond de l’eau ?',
      reponse: { type: 'texte', attendu: ['sédimentation', 'la sédimentation', 'sedimentation'] },
      corrige: ['C’est la **sédimentation**.'],
    },
    {
      niveau: 2,
      enonce: 'Dans cet exercice, une eau de mer contient 35 g de sels dissous par litre. Quelle masse de sels reste-t-il si on fait évaporer complètement 20 L de cette eau (en g) ?',
      reponse: { type: 'nombre', valeur: 700 },
      corrige: ['L’eau s’évapore, les sels restent : 35 × 20 = 700 g.'],
    },
    {
      niveau: 2,
      enonce: 'Une roche fait une effervescence vive avec l’acide et contient des débris de coquilles. Nomme-la et donne son origine.',
      reponse: { type: 'libre' },
      corrige: ['C’est un **calcaire coquillier** : l’effervescence montre le calcaire, les coquilles sont des fossiles.', 'Son origine est **biologique** : accumulation de coquilles au fond de la mer, puis cimentation.'],
    },
    {
      niveau: 3,
      enonce: 'Au lac Rose, l’eau est beaucoup plus salée que l’eau de mer et du sel se dépose au fond. Explique la formation de ce dépôt en utilisant le mot « sédimentation ».',
      reponse: { type: 'libre' },
      indice: 'Que devient l’eau du lac au soleil, et que devient le sel ?',
      corrige: ['Le soleil et le vent font évaporer beaucoup d’eau ; le sel, lui, reste dans le lac.', 'L’eau devient de plus en plus salée ; quand elle ne peut plus garder tout le sel dissous, le sel se dépose au fond en cristaux : c’est une sédimentation d’origine chimique.'],
    },
  ],
  questions: [
    { question: 'Pourquoi trouve-t-on des fossiles dans beaucoup de roches sédimentaires ?', reponse: 'Parce que des restes d’êtres vivants ont été enfouis dans les dépôts, puis conservés quand les sédiments sont devenus une roche.' },
    { question: 'Pourquoi les couches les plus profondes sont-elles en général les plus anciennes ?', reponse: 'Parce que chaque nouvelle couche se dépose par-dessus les précédentes.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Observer et dessiner des grains de sable',
    objectif: 'Reconnaître les trois types de grains et en déduire le mode de transport.',
    consignes: [
      'Observe les trois sables du matériel virtuel et retrouve leur type de grains (partie 6).',
      'Observe à la loupe, sur un papier noir, un peu de sable de plage et un sable d’une autre origine (rivière, dune, pied d’un rocher).',
      'Dessine un grain de chaque type observé et indique son mode de transport.',
      'Fais ensuite les tests sur les six roches, puis la fiche de TP sur le sel.',
    ],
    questions: [
      { question: 'Quel type de grains domine dans le sable de plage ?', reponse: 'Les grains émoussés-luisants, roulés et polis par les vagues.' },
      { question: 'Pourquoi des grains pris au pied d’un rocher sont-ils anguleux ?', reponse: 'Ils viennent de se détacher de la roche et n’ont presque pas été transportés.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : reproduire la formation du sel',
    duree: '20 min, puis une observation par jour pendant trois jours',
    objectifs: ['Montrer que le sel se dépose quand l’eau salée s’évapore.', 'Observer les cristaux de sel à la loupe.'],
    prerequis: ['La sédimentation (cours, partie 2).'],
    problematique: 'Comment le sel des marais salants se forme-t-il à partir de l’eau de mer ?',
    hypotheses: ['Quand l’eau salée s’évapore, le sel reste et forme des cristaux.', 'Sans évaporation, aucun cristal ne se forme.'],
    materiel: {
      virtuel: ['Pas de matériel virtuel pour cette fiche : le sel se forme en vrai.'],
      reel: ['Un verre d’eau et deux cuillères à soupe de sel de cuisine', 'Deux soucoupes identiques et un couvercle transparent (ou un film alimentaire)', 'Une loupe et un papier noir', 'Un endroit ensoleillé'],
    },
    securite: ['Ne pas goûter les solutions ni les cristaux obtenus en classe.', 'Se laver les mains après la manipulation.'],
    protocole: [
      'Dissoudre le sel dans le verre d’eau en remuant jusqu’à ce qu’il ne se voie plus.',
      'Verser la même quantité d’eau salée dans les deux soucoupes.',
      'Couvrir la soucoupe B avec le couvercle ; laisser la soucoupe A à l’air libre ; placer les deux au soleil.',
      'Observer chaque jour pendant trois jours le niveau de l’eau et l’apparition de cristaux.',
      'Observer les cristaux obtenus à la loupe, sur le papier noir.',
    ],
    tableau: {
      titre: 'Observations des deux soucoupes',
      colonnes: [{ nom: 'Jour' }, { nom: 'Soucoupe A (à l’air libre)' }, { nom: 'Soucoupe B (couverte)' }],
      lignes: [
        ['Jour 0', '', ''],
        ['Jour 1', '', ''],
        ['Jour 2', '', ''],
        ['Jour 3', '', ''],
      ],
      attendu: [
        'Soucoupe A : le niveau baisse, des cristaux blancs apparaissent d’abord sur les bords, puis l’eau disparaît et une croûte de sel couvre le fond.',
        'Soucoupe B : l’eau ne peut pas s’échapper ; le niveau reste à peu près le même et aucun cristal ne se forme (de la buée apparaît sous le couvercle).',
        'À la loupe, les cristaux ont souvent une forme de petits cubes.',
      ],
    },
    observations: ['Dessine quelques cristaux vus à la loupe.', 'Note le jour où les premiers cristaux sont apparus.'],
    questions: [
      { question: 'Où est passée l’eau de la soucoupe A ?', reponse: 'Elle s’est évaporée dans l’air, sous l’effet de la chaleur du soleil.', indices: ['Compare avec la soucoupe B, qui est couverte.'] },
      { question: 'Pourquoi le sel est-il resté dans la soucoupe ?', reponse: 'Le sel ne s’évapore pas : quand l’eau part, il se dépose en cristaux.' },
      { question: 'À quoi sert la soucoupe B ?', reponse: 'C’est le témoin : elle montre que, sans évaporation, aucun cristal ne se forme.' },
    ],
    conclusion: 'Quand l’eau salée s’évapore, le sel ne s’évapore pas : il se dépose en cristaux. C’est une sédimentation d’origine chimique, celle qui forme le sel des marais salants et, au fil du temps, des couches de sel gemme.',
    criteres: ['Les deux soucoupes ne diffèrent que par l’évaporation.', 'Les observations sont notées chaque jour.', 'La conclusion confirme ou rejette les hypothèses.'],
    sources: sourcesFiche('Origine des roches sédimentaires', null),
  },
  quiz: [
    { question: 'Un sable de plage contient surtout des grains :', options: ['anguleux', 'émoussés-luisants', 'ronds-mats', 'en forme de cubes'], correct: 1, explication: 'Les vagues les roulent et les polissent.' },
    { question: 'Le sel gemme est une roche d’origine :', options: ['biologique', 'détritique', 'chimique', 'volcanique'], correct: 2, explication: 'Il se forme quand une eau salée s’évapore.' },
    { question: 'Les roches sédimentaires sont souvent :', options: ['en couches et riches en fossiles', 'issues de la lave', 'formées très profondément sous terre', 'impossibles à rayer'], correct: 0, explication: 'Elles se forment à partir de dépôts empilés à la surface de la Terre.' },
  ],
  references: references('Origine des roches sédimentaires', 'terre'),
};

export default L11;
