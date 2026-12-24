// Physique-chimie 4e, C4 : Réaction chimique.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
// Proportions fer-soufre : 56 g de fer pour 32 g de soufre (Fe + S → FeS), soit 7 g pour 4 g.
// TP : petites quantités de bicarbonate (environ 1 g) pour limiter la pression dans la bouteille.
import { REDACTION, references, sourcesFiche } from './commun.js';

const C4 = {
  ref: 'pc-4e:C4',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les réactifs et les produits d’une réaction chimique.',
    'Énoncer et utiliser la conservation de la masse et des atomes.',
    'Écrire et équilibrer une équation-bilan.',
    'Donner la signification microscopique et macroscopique d’une équation-bilan.',
    'Résoudre un problème de proportions et repérer un réactif en excès.',
    'Respecter les règles de sécurité liées aux réactions chimiques.',
  ],
  prerequis: ['Formules chimiques (chapitre C2).', 'Mole et masse molaire (chapitre C3).'],
  cours: [
    {
      titre: '1. Réactifs et produits',
      texte: `Une **réaction chimique** est une transformation au cours de laquelle des corps purs disparaissent, les **réactifs**, et de nouveaux corps purs apparaissent, les **produits**.

- Le charbon (carbone) brûle dans l’air : carbone + dioxygène → dioxyde de carbone. Le gaz formé trouble l’**eau de chaux** : c’est le test du dioxyde de carbone.
- Un mélange de poudre de fer et de soufre, chauffé en un point, rougeoie et la réaction se poursuit seule : fer + soufre → sulfure de fer. Le produit n’est plus attiré par l’aimant : c’est un corps nouveau.

Indices d’une réaction chimique : apparition d’un gaz, changement de couleur, formation d’un solide, dégagement de chaleur ou de lumière.`,
    },
    {
      titre: '2. Conservation de la masse et des atomes',
      texte: `Au cours d’une réaction chimique, **la masse totale des réactifs consommés est égale à la masse totale des produits formés** : c’est la loi de conservation de la masse, établie par Lavoisier au XVIIIe siècle.

À l’échelle des atomes, une réaction est un **réarrangement** : les atomes des réactifs se séparent et se regroupent autrement pour former les produits. Aucun atome n’est créé ni détruit ; c’est pourquoi la masse se conserve.`,
    },
    {
      titre: '3. L’équation-bilan',
      texte: `On représente une réaction par une **équation-bilan** : réactifs → produits, avec leurs formules.

On place devant les formules des **coefficients** pour que chaque sorte d’atome soit présente en même nombre de chaque côté de la flèche. On ne change **jamais** les indices d’une formule : ce serait changer de corps pur. Le coefficient 1 ne s’écrit pas.

Exemple : H₂ + O₂ → H₂O n’est pas équilibrée (2 atomes d’oxygène à gauche, 1 à droite). On écrit **2 H₂ + O₂ → 2 H₂O** : 4 atomes d’hydrogène et 2 atomes d’oxygène de chaque côté.`,
    },
    {
      titre: '4. Ce que dit une équation-bilan',
      texte: `L’équation 2 H₂ + O₂ → 2 H₂O se lit de deux façons :
- **à l’échelle microscopique** : 2 molécules de dihydrogène réagissent avec 1 molécule de dioxygène pour former 2 molécules d’eau ;
- **à l’échelle macroscopique** : 2 mol de dihydrogène réagissent avec 1 mol de dioxygène pour former 2 mol d’eau.

En masse : 2 × 2 = 4 g de dihydrogène et 32 g de dioxygène donnent 2 × 18 = 36 g d’eau ; on vérifie que 4 + 32 = 36 : la masse se conserve.`,
    },
    {
      titre: '5. Les proportions des réactifs',
      texte: `Les réactifs réagissent dans des **proportions définies**. Pour Fe + S → FeS, 1 mol de fer (56 g) réagit avec 1 mol de soufre (32 g) : 7 g de fer réagissent avec 4 g de soufre.

Si l’on met plus d’un réactif que ces proportions ne le demandent, une partie de ce réactif reste à la fin : il est **en excès**. L’autre réactif, entièrement consommé, fixe la quantité de produit formé.`,
    },
    {
      titre: '6. Réactions chimiques et sécurité',
      texte: `- Un **fourneau à charbon** allumé dans une pièce fermée manque de dioxygène : la combustion devient incomplète et produit du **monoxyde de carbone** CO, gaz incolore, inodore et mortel. On utilise le fourneau dehors ou dans un endroit bien aéré.
- Une fuite de **gaz butane** se cherche avec de l’eau savonneuse (des bulles se forment), jamais avec une flamme. On ferme le robinet de la bouteille après usage.
- Au laboratoire : lunettes et blouse, lecture des **pictogrammes de danger** sur les flacons, petites quantités, réactions qui dégagent des gaz toxiques sous la hotte.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Réaction chimique', texte: 'Transformation au cours de laquelle des réactifs disparaissent et des produits apparaissent.' },
    { type: 'propriete', titre: 'Conservation', texte: 'Au cours d’une réaction chimique, les atomes et la masse totale se conservent.' },
    { type: 'methode', titre: 'Équilibrer une équation', texte: 'Ajuster les coefficients, jamais les indices, pour avoir le même nombre de chaque atome des deux côtés.' },
    { type: 'vocabulaire', titre: 'Réactif en excès', texte: 'Réactif dont une partie reste à la fin, quand l’autre réactif est entièrement consommé.' },
  ],
  visualisations: [
    {
      widget: 'chimie-labo',
      titre: 'Équilibrer une équation-bilan',
      consigne: 'Ajuste les coefficients jusqu’à ce que chaque sorte d’atome soit en même nombre des deux côtés ; observe le bilan des masses.',
      props: { mode: 'equation' },
    },
    {
      widget: 'chimie-labo',
      titre: 'Fer et soufre : proportions et excès',
      consigne: 'Choisis les masses de fer et de soufre, chauffe, puis observe ce qui reste et la masse de sulfure de fer formée.',
      props: { mode: 'fer-soufre' },
    },
  ],
  exemples: [
    {
      titre: 'Équilibrer la combustion du méthane',
      enonce: 'Le méthane CH₄ brûle dans le dioxygène en donnant du dioxyde de carbone et de l’eau. Écris l’équation-bilan équilibrée.',
      etapes: [
        'Équation non équilibrée : CH₄ + O₂ → CO₂ + H₂O.',
        'Carbone : 1 de chaque côté. Hydrogène : 4 à gauche, il faut donc 2 H₂O à droite.',
        'Oxygène : à droite 2 + 2 = 4 atomes, il faut donc 2 O₂ à gauche.',
      ],
      conclusion: '**CH₄ + 2 O₂ → CO₂ + 2 H₂O**.',
    },
    {
      titre: 'Un réactif en excès',
      enonce: 'On chauffe un mélange de 14 g de fer et de 10 g de soufre. Quelle masse de sulfure de fer obtient-on ? Que reste-t-il ?',
      etapes: [
        'Le fer et le soufre réagissent dans les proportions de 7 g de fer pour 4 g de soufre.',
        'Pour 14 g de fer, il faut 14 × 4 ÷ 7 = 8 g de soufre : le soufre est en excès.',
        'Masse de sulfure de fer : 14 + 8 = 22 g ; il reste 10 − 8 = 2 g de soufre.',
      ],
      conclusion: 'On obtient **22 g de sulfure de fer** et il reste **2 g de soufre**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Dans la combustion du carbone, quels sont les réactifs ?',
      reponse: { type: 'choix', options: ['le carbone et le dioxyde de carbone', 'le carbone et le dioxygène', 'le dioxygène seul', 'le dioxyde de carbone seul'], correct: 1 },
      corrige: ['Les réactifs sont les corps qui disparaissent : le **carbone** et le **dioxygène**. Le dioxyde de carbone est le produit.'],
    },
    {
      niveau: 1,
      enonce: 'On fait brûler 12 g de carbone avec 32 g de dioxygène ; les deux réactifs sont entièrement consommés. Quelle masse (en g) de dioxyde de carbone obtient-on ?',
      reponse: { type: 'nombre', valeur: 44 },
      corrige: ['La masse se conserve : masse des produits = masse des réactifs consommés.', 'Calcul : 12 + 32 = 44.', 'On obtient **44 g** de dioxyde de carbone.'],
    },
    {
      niveau: 2,
      enonce: 'Quel coefficient faut-il placer devant HCl pour équilibrer l’équation H₂ + Cl₂ → … HCl ?',
      reponse: { type: 'nombre', valeur: 2 },
      corrige: ['À gauche : 2 atomes H et 2 atomes Cl.', 'Il faut donc 2 molécules HCl : **H₂ + Cl₂ → 2 HCl**.'],
    },
    {
      niveau: 2,
      enonce: '28 g de fer réagissent entièrement avec du soufre (7 g de fer réagissent avec 4 g de soufre). Quelle masse (en g) de sulfure de fer obtient-on ?',
      reponse: { type: 'nombre', valeur: 44 },
      corrige: ['Masse de soufre consommée : 28 × 4 ÷ 7 = 16 g.', 'Masse de sulfure de fer : 28 + 16 = 44 g.', 'On obtient **44 g** de sulfure de fer.'],
    },
    {
      niveau: 2,
      enonce: 'Quel coefficient faut-il placer devant O₂ pour équilibrer l’équation 4 Al + … O₂ → 2 Al₂O₃ ?',
      reponse: { type: 'nombre', valeur: 3 },
      corrige: ['À droite : 2 × 3 = 6 atomes d’oxygène.', 'À gauche, il faut 6 atomes O, soit 3 molécules O₂ : **4 Al + 3 O₂ → 2 Al₂O₃**.'],
    },
    {
      niveau: 3,
      enonce: 'Pendant la saison froide, une famille veut rentrer le fourneau à charbon dans la chambre fermée pour se chauffer la nuit. Explique le danger et donne deux conseils.',
      reponse: { type: 'libre' },
      indice: 'Que devient la combustion du charbon quand le dioxygène manque ?',
      corrige: [
        'Dans une pièce fermée, le dioxygène s’épuise : la combustion du charbon devient incomplète et produit du monoxyde de carbone, gaz incolore, inodore et mortel.',
        'Conseils : ne jamais garder un fourneau allumé dans une pièce fermée, surtout la nuit ; l’utiliser dehors ou dans un endroit bien aéré ; l’éteindre avant de dormir.',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi la masse se conserve-t-elle au cours d’une réaction chimique ?', reponse: 'Parce que les atomes se conservent : ils se réarrangent sans être créés ni détruits.' },
    { question: 'Que signifie le coefficient 2 dans 2 H₂O ?', reponse: '2 molécules d’eau à l’échelle microscopique, 2 mol de molécules d’eau à l’échelle macroscopique.' },
  ],
  activite: {
    type: 'tp',
    titre: 'Équilibrer et vérifier la conservation',
    objectif: 'Relier l’équilibrage d’une équation à la conservation des atomes et de la masse.',
    consignes: [
      'Avec la première paillasse, équilibre trois équations et note la masse des réactifs et celle des produits.',
      'Avec la seconde, fais réagir 14 g de fer et 10 g de soufre, puis 14 g de fer et 8 g de soufre.',
      'Compare ce qui reste dans les deux cas.',
    ],
    questions: [
      { question: 'Quand l’équation est équilibrée, que remarques-tu sur les masses ?', reponse: 'La masse des réactifs est égale à la masse des produits.' },
      { question: 'Dans quel cas reste-t-il du soufre ?', reponse: 'Avec 10 g de soufre : 2 g sont en excès. Avec 8 g, tout réagit.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Ce chapitre a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : la masse se conserve-t-elle quand un gaz se forme ?',
    duree: '45 min',
    objectifs: ['Mesurer la masse d’un système avant et après une réaction qui produit un gaz.', 'Distinguer système fermé et système ouvert.'],
    prerequis: ['Conservation de la masse (cours, partie 2).', 'Test du dioxyde de carbone à l’eau de chaux.'],
    problematique: 'Quand une réaction chimique produit un gaz, la masse totale change-t-elle ?',
    hypotheses: ['La masse diminue, car un gaz se forme.', 'La masse ne change pas tant que le gaz ne s’échappe pas.'],
    materiel: {
      virtuel: ['Équations-bilans et réaction fer-soufre (chimie-labo).'],
      reel: [
        'Une balance au dixième de gramme',
        'Une bouteille en plastique de boisson gazeuse avec son bouchon (prévue pour supporter la pression)',
        'Environ 100 mL de vinaigre blanc',
        'Une pincée de bicarbonate de sodium (environ 1 g)',
        'Un petit morceau de papier absorbant',
      ],
    },
    securite: [
      'Porter des lunettes : le mélange mousse et peut gicler.',
      'N’utiliser qu’une pincée de bicarbonate : avec trop de gaz, la pression pourrait faire sauter le bouchon.',
      'Dévisser le bouchon lentement, bouteille tenue loin du visage.',
    ],
    protocole: [
      'Verser environ 100 mL de vinaigre dans la bouteille.',
      'Envelopper la pincée de bicarbonate dans le papier absorbant ; poser la bouteille, le bouchon et le papier sur la balance et noter la masse m1.',
      'Glisser le papier dans la bouteille et visser aussitôt le bouchon ; observer.',
      'Quand l’effervescence s’arrête, peser la bouteille fermée : masse m2.',
      'Dévisser lentement le bouchon pour laisser sortir le gaz, puis peser la bouteille et le bouchon : masse m3.',
    ],
    tableau: {
      titre: 'Masses mesurées',
      colonnes: [{ nom: 'Moment' }, { nom: 'Masse (g)' }],
      lignes: [
        ['m1 : avant la réaction', ''],
        ['m2 : après la réaction, bouteille fermée', ''],
        ['m3 : après l’ouverture du bouchon', ''],
      ],
      attendu: [
        'm2 est égale à m1, à la précision de la balance près.',
        'm3 est plus petite que m1 de quelques dixièmes de gramme : c’est la masse du dioxyde de carbone qui s’est échappé.',
      ],
    },
    observations: ['Une effervescence se produit : des bulles de gaz se forment.', 'La bouteille fermée devient plus dure : le gaz y est enfermé.'],
    questions: [
      { question: 'Quel gaz se forme ? Comment le vérifier ?', reponse: 'Du dioxyde de carbone : il trouble l’eau de chaux.', indices: ['Pense au test vu dans le cours.'] },
      { question: 'Pourquoi m2 est-elle égale à m1 ?', reponse: 'La bouteille est fermée : tous les atomes des réactifs se retrouvent dans les produits, y compris dans le gaz retenu.' },
      { question: 'Pourquoi m3 est-elle plus petite ?', reponse: 'Le dioxyde de carbone s’est échappé : sa masse n’est plus sur la balance.' },
    ],
    conclusion: 'Au cours d’une réaction chimique, la masse totale se conserve dans un système fermé : la masse des réactifs consommés est égale à celle des produits formés, gaz compris. Si le gaz s’échappe, la masse mesurée diminue.',
    criteres: ['Les trois masses sont notées avec leur unité.', 'La bouteille est fermée pendant la réaction.', 'La conclusion distingue système fermé et système ouvert.'],
    sources: sourcesFiche('Réaction chimique', 'conservation de la masse (réaction du vinaigre sur le bicarbonate de sodium)'),
  },
  quiz: [
    { question: 'Au cours d’une réaction chimique, les atomes :', options: ['disparaissent', 'se conservent et se réarrangent', 'changent de nature', 'se transforment en chaleur'], correct: 1, explication: 'Aucun atome n’est créé ni détruit : ils se réarrangent.' },
    { question: 'D’après 2 H₂ + O₂ → 2 H₂O, 2 mol de dihydrogène réagissent avec :', options: ['2 mol de dioxygène', '1 mol de dioxygène', '4 mol de dioxygène', '0,5 mol de dioxygène'], correct: 1, explication: 'Les coefficients donnent les proportions : 2 pour 1.' },
    { question: '56 g de fer réagissent entièrement avec 32 g de soufre ; il se forme :', options: ['24 g de sulfure de fer', '88 g de sulfure de fer', '56 g de sulfure de fer', '32 g de sulfure de fer'], correct: 1, explication: '56 + 32 = 88 g : la masse se conserve.' },
  ],
  references: references('Réaction chimique', 'chimie'),
};

export default C4;
