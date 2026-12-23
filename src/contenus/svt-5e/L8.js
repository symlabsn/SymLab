// SVT 5e, L8 : La reproduction chez les plantes sans fleurs.
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L8 = {
  ref: 'svt-5e:L8',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Identifier les organes qui interviennent dans la reproduction d’une plante sans fleurs (fougère, mousse).',
    'Identifier les étapes du cycle de développement de la fougère.',
    'Schématiser ce cycle et comparer une spore et une graine.',
  ],
  prerequis: ['Gamètes, fécondation et cellule-œuf (leçon 6).', 'La reproduction des plantes à fleurs (leçon 7).'],
  cours: [
    {
      titre: '1. Des plantes qui ne fleurissent jamais',
      texte: `Les **fougères** et les **mousses** ne portent ni fleurs, ni fruits, ni graines. Elles vivent surtout dans les endroits **humides et ombragés** : bords de mares, sous-bois, vieux murs et troncs pendant la saison des pluies.

La **fougère** a une tige souterraine, le **rhizome**, d’où partent des racines et de grandes feuilles découpées, les **frondes** ; les jeunes frondes sont enroulées en crosse.

Sous certaines frondes, on voit des petits amas bruns : ce sont des **sores**. Chaque sore est un groupe de minuscules sacs, les **sporanges**, qui contiennent chacun de nombreuses **spores**.`,
    },
    {
      titre: '2. Le cycle de développement de la fougère',
      texte: `1. À maturité, les sporanges s’ouvrent et projettent les **spores**, que le vent disperse.
2. Sur un sol humide, une spore **germe** : elle donne une petite lame verte en forme de cœur, de quelques millimètres, le **prothalle**.
3. Sous le prothalle se forment des organes **mâles** (les anthéridies), qui produisent des gamètes mâles capables de nager (les anthérozoïdes), et des organes **femelles** (les archégones), qui contiennent chacun un gamète femelle (l’oosphère).
4. Quand le prothalle est mouillé par la pluie ou la rosée, un anthérozoïde **nage** jusqu’à une oosphère : c’est la **fécondation**, qui donne une **cellule-œuf**.
5. La cellule-œuf se développe en une **jeune fougère**, d’abord fixée au prothalle ; le prothalle disparaît ensuite.

Le cycle comprend donc deux formes très différentes : la grande fougère, qui fabrique les spores, et le petit prothalle, qui porte les gamètes. **Sans eau, pas de fécondation.**

La fougère peut aussi s’étendre grâce à son rhizome : c’est une multiplication **sans gamètes**.`,
    },
    {
      titre: '3. Les mousses ; spore et graine',
      texte: `Chez la **mousse**, la plante verte qu’on voit (petites tiges couvertes de feuilles, fixées par des filaments appelés rhizoïdes) porte les gamètes au sommet des tiges. Après une fécondation, qui demande elle aussi de l’eau, il pousse sur la mousse un filament terminé par une **capsule** remplie de spores. Libérée, une spore germe en un filament vert sur lequel naissent de nouvelles petites mousses.

| | Spore (fougère, mousse) | Graine (plante à fleurs) |
|---|---|---|
| Taille | microscopique | visible à l’œil nu |
| Contenu | une seule cellule, sans réserves | un embryon et des réserves |
| Formation | dans un sporange, sans fécondation | dans l’ovule, après la fécondation |
| Elle donne | un prothalle ou un filament vert | une jeune plante |`,
    },
  ],
  essentiel: [
    { type: 'vocabulaire', titre: 'Organes de la fougère', texte: 'Fronde (feuille) ; sore (groupe de sporanges) ; sporange (sac à spores) ; prothalle (petite lame qui porte les organes mâles et femelles).' },
    { type: 'definition', titre: 'Spore', texte: 'Cellule microscopique produite dans un sporange ; elle germe sans fécondation et donne un prothalle (fougère) ou un filament vert (mousse).' },
    { type: 'propriete', titre: 'L’eau, indispensable', texte: 'Chez les fougères et les mousses, la fécondation n’a lieu qu’en présence d’eau : le gamète mâle nage jusqu’au gamète femelle.' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Sur la fougère ou sur le prothalle ?',
      consigne: 'Range chaque élément selon l’endroit où on le trouve.',
      props: {
        categories: [
          { id: 'fougere', nom: 'Sur la fougère adulte' },
          { id: 'prothalle', nom: 'Sur le prothalle' },
        ],
        elements: [
          { id: 'fronde', nom: 'Les frondes', categorie: 'fougere', explication: 'Ce sont les grandes feuilles de la fougère.' },
          { id: 'sore', nom: 'Les sores', categorie: 'fougere', explication: 'Amas bruns sous les frondes, formés de sporanges.' },
          { id: 'sporange', nom: 'Les sporanges', categorie: 'fougere', explication: 'Ils contiennent les spores.' },
          { id: 'rhizome', nom: 'Le rhizome', categorie: 'fougere', explication: 'La tige souterraine de la fougère.' },
          { id: 'antheridie', nom: 'Les anthéridies', categorie: 'prothalle', explication: 'Organes mâles : ils produisent les anthérozoïdes.' },
          { id: 'archegone', nom: 'Les archégones', categorie: 'prothalle', explication: 'Organes femelles : chacun contient une oosphère.' },
          { id: 'fecondation', nom: 'La fécondation', categorie: 'prothalle', explication: 'Elle a lieu dans un archégone, quand le prothalle est mouillé.' },
        ],
      },
    },
    {
      widget: 'ordre-etapes',
      titre: 'Le cycle de la fougère',
      consigne: 'Remets dans l’ordre les étapes du cycle de développement de la fougère.',
      props: {
        etapes: [
          'Sous les frondes, les sporanges des sores mûrissent',
          'Les sporanges s’ouvrent : le vent disperse les spores',
          'Sur un sol humide, une spore germe et donne un prothalle',
          'Le prothalle forme des organes mâles et femelles',
          'Dans l’eau de pluie ou de rosée, un gamète mâle nage jusqu’au gamète femelle : fécondation',
          'La cellule-œuf donne une jeune fougère ; le prothalle disparaît',
        ],
        cycle: true,
      },
    },
  ],
  exemples: [
    {
      titre: 'Repérer la fécondation dans le cycle',
      enonce: 'Dans le cycle de la fougère, à quel endroit et à quel moment a lieu la fécondation ?',
      etapes: ['Les gamètes ne sont pas produits par la grande fougère, mais par le prothalle.', 'Le gamète mâle doit nager : il faut que le prothalle soit mouillé.'],
      conclusion: 'La fécondation a lieu **sur le prothalle**, dans un archégone, **en présence d’eau**.',
    },
    {
      titre: 'Spore ou graine ?',
      enonce: 'Compare une graine de niébé et une spore de fougère.',
      etapes: ['La graine contient un embryon et des réserves ; elle s’est formée dans un ovule, après une fécondation.', 'La spore est une seule cellule, sans réserves ; elle s’est formée dans un sporange, sans fécondation.'],
      conclusion: 'La graine contient déjà une **jeune plante** ; la spore donne d’abord un **prothalle**.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Les spores de la fougère sont fabriquées dans :',
      reponse: { type: 'choix', options: ['les sporanges', 'les anthéridies', 'les fleurs', 'les racines'], correct: 0 },
      corrige: ['Dans les **sporanges**, regroupés en sores sous les frondes.'],
    },
    {
      niveau: 1,
      enonce: 'Comment s’appelle la petite lame verte en forme de cœur qui se forme quand une spore germe ?',
      reponse: { type: 'texte', attendu: ['prothalle', 'le prothalle', 'un prothalle'] },
      corrige: ['C’est le **prothalle**.'],
    },
    {
      niveau: 2,
      enonce: 'Pourquoi les fougères et les mousses vivent-elles surtout dans des endroits humides ?',
      reponse: { type: 'libre' },
      corrige: ['Leur fécondation a besoin d’eau : le gamète mâle nage jusqu’au gamète femelle.', 'Le prothalle et la mousse sont petits et minces : ils se dessèchent vite au soleil.'],
    },
    {
      niveau: 2,
      enonce: 'Dans cet exemple, une fronde porte 50 sores ; chaque sore compte 40 sporanges et chaque sporange libère 64 spores. Combien de spores cette fronde libère-t-elle ?',
      reponse: { type: 'nombre', valeur: 128000 },
      corrige: ['Nombre de spores : 50 × 40 × 64 = 128 000.', 'Beaucoup de spores sont produites car très peu tombent dans un endroit assez humide pour germer.'],
    },
    {
      niveau: 3,
      enonce: 'Un élève sème des spores de fougère sur deux pots de terre. Il arrose le pot A tous les jours ; il cesse d’arroser le pot B dès que les prothalles sont apparus. Dans quel pot obtiendra-t-il de jeunes fougères ? Explique.',
      reponse: { type: 'libre' },
      indice: 'De quoi les gamètes mâles ont-ils besoin pour atteindre le gamète femelle ?',
      corrige: ['Dans le **pot A** seulement.', 'Dans le pot B, les prothalles se dessèchent et, sans eau, les gamètes mâles ne peuvent pas nager jusqu’aux gamètes femelles : pas de fécondation, donc pas de jeune fougère.'],
    },
  ],
  questions: [
    { question: 'Une spore est-elle une graine ?', reponse: 'Non : la spore est une seule cellule microscopique, sans embryon ni réserves, formée sans fécondation ; la graine contient un embryon et des réserves.' },
    { question: 'Pourquoi dit-on que le cycle de la fougère comporte deux formes ?', reponse: 'Parce qu’on y trouve la grande fougère, qui fabrique les spores, et le petit prothalle, qui porte les gamètes.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Observer une fougère et une mousse',
    objectif: 'Repérer les organes qui servent à la reproduction des plantes sans fleurs.',
    consignes: [
      'Fais d’abord le tri et le cycle de la fougère (partie 6).',
      'Observe à la loupe le dessous d’une fronde : repère les sores.',
      'Observe un pied de mousse humide : feuilles, rhizoïdes, et capsules s’il y en a.',
      'Dessine un sore et une capsule de mousse, puis remplis la fiche.',
    ],
    questions: [
      { question: 'Que contient un sore ?', reponse: 'Des sporanges, qui contiennent les spores.' },
      { question: 'Pourquoi ne trouve-t-on ni fleurs ni graines sur ces plantes ?', reponse: 'Ce sont des plantes sans fleurs : elles se reproduisent par des spores.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : fougère et mousse',
    duree: '50 min',
    objectifs: ['Repérer les sores, les sporanges et les spores de la fougère.', 'Repérer les capsules de la mousse.'],
    prerequis: ['Le cours, parties 1 et 3.'],
    problematique: 'Quels organes permettent aux fougères et aux mousses de se reproduire sans fleurs ?',
    materiel: {
      virtuel: ['Tri « sur la fougère ou sur le prothalle » et cycle de la fougère (partie 6).'],
      reel: [
        'Une fronde de fougère portant des sores bruns (fougère d’ornement)',
        'Un pied de mousse humide, avec ses capsules si possible',
        'Une loupe, une feuille de papier blanc, une pince fine',
        'Si possible : lame, lamelle et microscope',
      ],
    },
    securite: [
      'Ne pas arracher de plantes dans la nature : prélever une seule fronde, avec l’accord du propriétaire du jardin.',
      'Ne pas respirer les spores de près ; se laver les mains après la manipulation.',
    ],
    protocole: [
      'Observer le dessous de la fronde à l’œil nu, puis à la loupe : repérer et compter les sores.',
      'La veille, poser une fronde, dessous vers le papier blanc, pendant une nuit : observer la poudre brune déposée (les spores).',
      'Si un microscope est disponible : gratter un sore sur une lame, ajouter une goutte d’eau, observer les sporanges et les spores.',
      'Observer le pied de mousse à la loupe : feuilles, rhizoïdes, capsules au bout d’un filament.',
      'Dessiner un sore et une capsule de mousse.',
    ],
    tableau: {
      titre: 'Ce que j’ai observé',
      colonnes: [{ nom: 'Élément' }, { nom: 'Où se trouve-t-il ?' }, { nom: 'Aspect' }, { nom: 'Rôle' }],
      lignes: [
        ['Sores', '', '', ''],
        ['Poudre sur le papier', '', '', ''],
        ['Capsule de mousse', '', '', ''],
        ['Rhizoïdes de mousse', '', '', ''],
      ],
      attendu: [
        'Sores : amas bruns sous les frondes, formés de sporanges.',
        'Poudre : ce sont les spores, libérées par les sporanges.',
        'Capsule : au bout d’un filament sur la mousse ; elle contient des spores.',
        'Rhizoïdes : filaments qui fixent la mousse au support.',
      ],
    },
    observations: ['Dessine un sore vu à la loupe et une capsule de mousse, avec leurs légendes.', 'Note le nombre de sores sur une fronde.'],
    questions: [
      { question: 'Que contient la poudre déposée sur le papier ?', reponse: 'Des spores, libérées par les sporanges des sores.', indices: ['Relis la partie 1 du cours.'] },
      { question: 'Quel est le point commun entre le sore de la fougère et la capsule de la mousse ?', reponse: 'Tous deux fabriquent et libèrent des spores.' },
      { question: 'Que deviendra une spore tombée sur un sol humide ?', reponse: 'Elle germera : un prothalle chez la fougère, un filament vert chez la mousse.' },
    ],
    conclusion: 'Les fougères et les mousses se reproduisent par des spores fabriquées dans des sporanges ou des capsules. Chez la fougère, la spore germe en un prothalle qui porte les gamètes ; la fécondation, qui demande de l’eau, donne une nouvelle fougère.',
    criteres: ['Les sores et les capsules sont repérés et dessinés avec leurs légendes.', 'Le tableau est rempli.', 'Le prélèvement respecte les règles données.'],
    sources: sourcesFiche('La reproduction chez les plantes sans fleurs', null),
  },
  quiz: [
    { question: 'En germant, la spore de fougère donne :', options: ['une graine', 'un prothalle', 'une fleur', 'un fruit'], correct: 1, explication: 'La spore donne un prothalle, qui portera les gamètes.' },
    { question: 'La fécondation de la fougère a besoin :', options: ['du vent', 'des insectes', 'de l’eau', 'du pollen'], correct: 2, explication: 'Le gamète mâle nage dans l’eau jusqu’au gamète femelle.' },
    { question: 'Les sores sont :', options: ['des groupes de sporanges', 'des graines', 'des racines', 'des gamètes'], correct: 0, explication: 'Ce sont les amas bruns sous les frondes.' },
  ],
  references: references('La reproduction chez les plantes sans fleurs', 'vie'),
};

export default L8;
