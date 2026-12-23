// SVT 5e, L6 : La reproduction chez les animaux (poule, vache, criquet).
// Contenu original SymLab (brouillon), écrit à partir des objectifs du programme ; il ne
// reprend ni le texte ni les exercices du fascicule ADEM. À relire par un enseignant.
import { REDACTION, references, sourcesFiche } from './commun.js';

const L6 = {
  ref: 'svt-5e:L6',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer les caractères sexuels du mâle et de la femelle et identifier les gamètes.',
    'Expliquer les notions de fécondation et de cellule-œuf.',
    'Expliquer les notions d’oviparité et de viviparité, de développement direct et indirect.',
  ],
  prerequis: ['Les êtres vivants naissent, se reproduisent et meurent (SVT 6e).', 'Le cycle de développement d’un insecte, le moustique (SVT 6e).'],
  cours: [
    {
      titre: '1. Mâle et femelle',
      texte: `Chez la poule, la vache et le criquet, il existe des **mâles** et des **femelles**.

Les **caractères sexuels primaires** sont les organes reproducteurs : les **testicules** chez le mâle, les **ovaires** chez la femelle.

Les **caractères sexuels secondaires** permettent de les reconnaître de l’extérieur :
- le **coq** a une crête et des barbillons plus grands que la poule, des ergots aux pattes, de longues plumes à la queue, et il chante ;
- le **taureau** est plus massif, avec un cou plus épais ; la **vache** a des mamelles ;
- le **criquet femelle** est plus grand et son abdomen se termine par une **tarière** (oviscapte) qui sert à pondre dans le sol.`,
    },
    {
      titre: '2. Gamètes et fécondation',
      texte: `Les organes reproducteurs fabriquent des cellules reproductrices, les **gamètes** :
- les **spermatozoïdes**, produits par les testicules du mâle : très petits et mobiles ;
- les **ovules**, produits par les ovaires de la femelle : plus gros et immobiles. Chez la poule, le jaune de l’œuf est l’ovule, chargé de réserves.

La **fécondation** est la rencontre et la fusion d’un spermatozoïde et d’un ovule : elle donne la **cellule-œuf**, première cellule du nouvel être vivant.

Chez la poule, la vache et le criquet, la fécondation a lieu **dans le corps de la femelle**, après l’**accouplement** : elle est **interne**. Chez beaucoup de poissons et chez la grenouille, elle a lieu dans l’eau : elle est externe.`,
    },
    {
      titre: '3. Ovipares et vivipares',
      texte: `La **poule** est **ovipare** : elle pond des œufs. Si l’œuf a été fécondé, l’embryon se développe à l’extérieur du corps de la mère, grâce aux réserves de l’œuf, pendant la couvaison (environ **21 jours**), puis le poussin éclôt. Une poule sans coq pond des œufs qui ne donnent pas de poussins.

Le **criquet** est aussi ovipare : la femelle enfonce son abdomen dans le sol et y pond des œufs groupés.

La **vache** est **vivipare** : l’embryon, puis le fœtus, se développe dans l’**utérus** de la mère, nourri par elle grâce au **placenta**. Après environ **neuf mois** de gestation, le veau naît vivant ; il tète ensuite le lait de sa mère.`,
    },
    {
      titre: '4. Développement direct et indirect',
      texte: `**Développement direct** : le jeune ressemble déjà à l’adulte et grandit sans changer de forme. C’est le cas du poussin et du veau.

**Développement indirect** : le jeune est différent de l’adulte et se transforme. Le criquet sort de l’œuf sous la forme d’une **larve** sans ailes ; enfermée dans une enveloppe rigide, elle grandit par **mues** successives (elle change d’enveloppe), et ses ailes apparaissent peu à peu jusqu’à l’adulte ailé, capable de se reproduire. Comme la larve ressemble déjà un peu à l’adulte, on parle de **métamorphose incomplète**.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Fécondation', texte: 'Fusion d’un spermatozoïde et d’un ovule, qui donne une cellule-œuf.' },
    { type: 'definition', titre: 'Ovipare, vivipare', texte: 'Un ovipare pond des œufs qui se développent hors de la mère ; chez un vivipare, l’embryon se développe dans le corps de la mère et le jeune naît vivant.' },
    { type: 'propriete', titre: 'Développement', texte: 'Direct quand le jeune ressemble à l’adulte (poussin, veau) ; indirect quand il se transforme, par exemple par mues successives (criquet).' },
  ],
  visualisations: [
    {
      widget: 'tri-categories',
      titre: 'Ovipare ou vivipare ?',
      consigne: 'Range chaque animal, puis lis les explications.',
      props: {
        categories: [
          { id: 'ovipare', nom: 'Ovipare' },
          { id: 'vivipare', nom: 'Vivipare' },
        ],
        elements: [
          { id: 'poule', nom: 'La poule', categorie: 'ovipare', explication: 'Elle pond des œufs que l’on couve pendant environ 21 jours.' },
          { id: 'vache', nom: 'La vache', categorie: 'vivipare', explication: 'Le veau se développe dans l’utérus et naît vivant.' },
          { id: 'criquet', nom: 'Le criquet', categorie: 'ovipare', explication: 'La femelle pond ses œufs dans le sol.' },
          { id: 'chevre', nom: 'La chèvre', categorie: 'vivipare', explication: 'Mammifère : le chevreau naît vivant et tète.' },
          { id: 'tortue', nom: 'La tortue marine', categorie: 'ovipare', explication: 'Elle pond ses œufs dans le sable des plages.' },
          { id: 'chauve-souris', nom: 'La chauve-souris', categorie: 'vivipare', explication: 'Mammifère volant : le petit naît vivant et tète.' },
          { id: 'moustique', nom: 'Le moustique', categorie: 'ovipare', explication: 'La femelle pond à la surface de l’eau.' },
        ],
      },
    },
    {
      widget: 'ordre-etapes',
      titre: 'Le cycle du criquet',
      consigne: 'Remets dans l’ordre les étapes du cycle de développement du criquet.',
      props: {
        etapes: ['Accouplement et fécondation interne', 'Ponte des œufs dans le sol', 'Éclosion : une petite larve sans ailes', 'Mues successives : la larve grandit, les ailes apparaissent', 'Adulte ailé, capable de se reproduire'],
        cycle: true,
      },
    },
  ],
  exemples: [
    {
      titre: 'Des œufs sans poussins',
      enonce: 'Une fermière a des poules mais pas de coq. Elle met des œufs à couver : aucun poussin ne naît. Explique.',
      etapes: ['Sans coq, il n’y a pas de spermatozoïdes : les ovules ne sont pas fécondés.', 'Sans fécondation, pas de cellule-œuf, donc pas d’embryon.'],
      conclusion: 'Un poussin ne se développe que dans un œuf **fécondé**.',
    },
    {
      titre: 'Reconnaître un développement indirect',
      enonce: 'On élève des larves de criquet. On trouve plusieurs fois dans la cage une « peau » vide ayant la forme d’une larve. Que s’est-il passé ?',
      etapes: ['La larve est entourée d’une enveloppe rigide qui ne grandit pas.', 'Pour grandir, elle s’en débarrasse : c’est une mue ; l’enveloppe vide reste dans la cage.'],
      conclusion: 'Les mues successives caractérisent le développement indirect du criquet.',
    },
  ],
  exercices: [
    {
      niveau: 1,
      enonce: 'Les gamètes mâles s’appellent :',
      reponse: { type: 'choix', options: ['des ovules', 'des spermatozoïdes', 'des cellules-œufs', 'des embryons'], correct: 1 },
      corrige: ['Les gamètes mâles sont les **spermatozoïdes**, produits par les testicules.'],
    },
    {
      niveau: 1,
      enonce: 'Comment appelle-t-on l’animal dont le jeune se développe dans l’utérus de sa mère ?',
      reponse: { type: 'texte', attendu: ['vivipare', 'un vivipare', 'animal vivipare'] },
      corrige: ['C’est un animal **vivipare**.'],
    },
    {
      niveau: 2,
      enonce: 'La couvaison d’un œuf de poule dure environ 21 jours. Un œuf est mis à couver le 3 mars : vers quelle date le poussin éclôt-il ?',
      reponse: { type: 'texte', attendu: ['24 mars', 'le 24 mars', '24/03'] },
      corrige: ['3 + 21 = 24 : le poussin éclôt vers le **24 mars**.'],
    },
    {
      niveau: 2,
      enonce: 'Donne deux caractères sexuels secondaires du coq.',
      reponse: { type: 'libre' },
      corrige: ['Par exemple : une grande crête et de grands barbillons, des ergots, de longues plumes à la queue, le chant.'],
    },
    {
      niveau: 3,
      enonce: 'Compare la reproduction de la poule et de la vache : fécondation, lieu du développement de l’embryon, développement du jeune.',
      reponse: { type: 'libre' },
      indice: 'Fais un tableau à deux colonnes.',
      corrige: [
        'Fécondation : interne chez les deux, après accouplement.',
        'Développement de l’embryon : dans l’œuf pondu, hors de la mère, chez la poule (ovipare) ; dans l’utérus, nourri par le placenta, chez la vache (vivipare).',
        'Développement du jeune : direct chez les deux (le poussin et le veau ressemblent à l’adulte).',
      ],
    },
  ],
  questions: [
    { question: 'Pourquoi l’œuf de poule contient-il autant de réserves (jaune et blanc) ?', reponse: 'L’embryon se développe hors de la mère : l’œuf doit contenir toute la nourriture et l’eau nécessaires jusqu’à l’éclosion.' },
    { question: 'Pourquoi une larve de criquet doit-elle muer pour grandir ?', reponse: 'Son enveloppe rigide ne grandit pas : elle doit s’en débarrasser et en fabriquer une plus grande.' },
  ],
  activite: {
    type: 'observation',
    titre: 'Observer un œuf de poule',
    objectif: 'Reconnaître les parties d’un œuf de poule et leur rôle pour le développement de l’embryon.',
    consignes: [
      'Fais d’abord le tri ovipare ou vivipare et remets le cycle du criquet dans l’ordre (partie 6).',
      'Casse délicatement un œuf cru dans une soucoupe et observe la coquille, les membranes et le contenu.',
      'Repère le jaune, le blanc, les chalazes et le disque germinatif ; remplis le tableau de la fiche.',
      'Dessine l’œuf ouvert et légende ton dessin.',
    ],
    questions: [
      { question: 'Quelle partie de l’œuf est l’ovule ?', reponse: 'Le jaune, chargé de réserves, avec à sa surface le disque germinatif.' },
      { question: 'À quoi sert la chambre à air ?', reponse: 'C’est une réserve d’air, utile au poussin juste avant l’éclosion.' },
    ],
  },
  simulation: null,
  sansSimulation: 'Cette leçon a son propre atelier 3D dans le laboratoire virtuel (src/lab-engine/experiences) ; la partie « Simulation 3D et TP » y mène.',
  fiche: {
    type: 'observation',
    titre: 'Fiche d’observation : l’œuf de poule',
    duree: '55 min',
    objectifs: ['Identifier les parties d’un œuf de poule.', 'Relier chaque partie à son rôle dans le développement de l’embryon.'],
    prerequis: ['Ovipare et gamètes (cours, parties 2 et 3).'],
    problematique: 'Comment un œuf de poule permet-il à un embryon de se développer hors du corps de la mère ?',
    materiel: {
      virtuel: ['Tri ovipare ou vivipare et cycle du criquet (partie 6).'],
      reel: ['Un œuf de poule cru (et si possible un œuf dur coupé en deux)', 'Une soucoupe blanche, une loupe, une pince fine'],
    },
    securite: ['Se laver les mains après avoir touché l’œuf cru (risque de salmonelles).', 'Ne pas goûter l’œuf cru.', 'Nettoyer la table à la fin.'],
    protocole: [
      'Observer la coquille à la loupe : repérer les petits trous (pores).',
      'Casser doucement l’œuf au gros bout et retirer quelques morceaux de coquille : observer la chambre à air et les membranes.',
      'Verser le contenu dans la soucoupe sans crever le jaune.',
      'Repérer le blanc, le jaune, les chalazes (cordons blancs torsadés) et le disque germinatif (petite tache blanche sur le jaune).',
      'Remplir le tableau et dessiner l’œuf ouvert.',
    ],
    tableau: {
      titre: 'Les parties de l’œuf',
      colonnes: [{ nom: 'Partie' }, { nom: 'Description' }, { nom: 'Rôle' }],
      lignes: [
        ['Coquille', '', ''],
        ['Chambre à air', '', ''],
        ['Blanc (albumen)', '', ''],
        ['Jaune (vitellus)', '', ''],
        ['Chalazes', '', ''],
        ['Disque germinatif', '', ''],
      ],
      attendu: [
        'Coquille : dure, calcaire, percée de pores ; protège et laisse passer les gaz.',
        'Chambre à air : poche d’air au gros bout ; réserve d’air.',
        'Blanc : visqueux, transparent ; réserve d’eau et de protides, amortit les chocs.',
        'Jaune : l’ovule, riche en réserves ; nourrit l’embryon.',
        'Chalazes : cordons torsadés ; maintiennent le jaune au centre.',
        'Disque germinatif : petite tache blanche ; c’est là que se développe l’embryon si l’œuf est fécondé.',
      ],
    },
    observations: ['Dessine l’œuf ouvert dans la soucoupe et légende six parties.', 'Combien de pores comptes-tu sur 1 cm² de coquille à la loupe ?'],
    questions: [
      { question: 'Pourquoi la coquille est-elle percée de pores ?', reponse: 'Pour laisser passer les gaz : l’embryon respire (il prélève du dioxygène et rejette du dioxyde de carbone).', indices: ['Pense à la leçon sur la respiration.'] },
      { question: 'L’œuf que tu as observé pouvait-il donner un poussin ?', reponse: 'Seulement s’il a été fécondé (poule avec un coq) et couvé ; les œufs vendus sont en général non fécondés.' },
      { question: 'Qu’est-ce qui, dans l’œuf, nourrit l’embryon ?', reponse: 'Les réserves du jaune et du blanc.' },
    ],
    conclusion: 'L’œuf de poule contient tout ce qu’il faut à l’embryon pour se développer hors de la mère : des réserves (jaune et blanc), de l’eau, une réserve d’air, et une coquille protectrice qui laisse passer les gaz.',
    criteres: ['Le dessin est soigné, titré et légendé.', 'Chaque partie est reliée à un rôle correct.', 'Les règles d’hygiène sont respectées.'],
    sources: sourcesFiche('La reproduction chez les animaux : poule, vache, criquet', null),
  },
  quiz: [
    { question: 'La cellule-œuf résulte de :', options: ['la ponte', 'la fusion d’un spermatozoïde et d’un ovule', 'la mue', 'la couvaison'], correct: 1, explication: 'C’est la définition de la fécondation.' },
    { question: 'Le veau se développe :', options: ['dans un œuf pondu', 'dans l’utérus de la vache', 'dans le sol', 'dans la mamelle'], correct: 1, explication: 'La vache est vivipare.' },
    { question: 'Le développement du criquet est :', options: ['direct', 'indirect, avec des mues', 'sans œuf', 'dans l’eau'], correct: 1, explication: 'La larve sans ailes devient adulte par mues successives.' },
  ],
  references: references('La reproduction chez les animaux : poule, vache, criquet', 'vie'),
};

export default L6;
