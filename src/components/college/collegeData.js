// Données pédagogiques et simulations interactives pour le cycle Collège (6e, 5e, 4e, 3e - BFEM)
// Basé sur le programme officiel sénégalais et le nouveau design system SymLab

export const CLASSES_COLLEGE = [
  { id: '6e', label: '6ème', name: 'Sixième', subjects: ['ma', 'svt'], desc: 'Nombres décimaux, géométrie, découverte du vivant et germination' },
  { id: '5e', label: '5ème', name: 'Cinquième', subjects: ['ma', 'svt'], desc: 'Fractions, puissances, respiration, circulation et volcans' },
  { id: '4e', label: '4ème', name: 'Quatrième', subjects: ['ma', 'pc', 'svt'], desc: 'Pythagore, calcul algébrique, masse volumique, lumière et atomes' },
  { id: '3e', label: '3ème', name: 'Troisième', exam: 'BFEM', subjects: ['ma', 'pc', 'svt'], desc: 'Préparation au BFEM : Thalès, trigonométrie, lentilles, pH et génétique' },
];

export const getSubjectsForClass = (classId) => {
  const cls = CLASSES_COLLEGE.find(c => c.id === classId);
  return cls ? cls.subjects : ['ma', 'svt'];
};

export const SUBJ_INFO = {
  pc: { label: 'Physique-Chimie', short: 'PC', color: 'var(--pc)', soft: 'var(--pc-soft)' },
  svt: { label: 'Sciences de la Vie et de la Terre', short: 'SVT', color: 'var(--svt)', soft: 'var(--svt-soft)' },
  ma: { label: 'Mathématiques', short: 'Maths', color: 'var(--ma)', soft: 'var(--ma-soft)' },
  prog: { label: 'Programmation & Algorithmique', short: 'Info', color: 'var(--prog)', soft: 'var(--prog-soft)' },
};

export const LEVELS_XP = [
  [0, 'Pipette'],
  [100, 'Éprouvette'],
  [250, 'Loupe'],
  [450, 'Microscope'],
  [700, 'Télescope'],
  [1000, 'Observatoire']
];

export const BADGES_LIST = [
  { id: 'premier', name: 'Premier TP', desc: 'Réussir un premier TP virtuel', ico: 'FlaskConical' },
  { id: 'germination', name: 'Main verte', desc: 'Trouver les conditions de la germination (6e)', ico: 'Sprout' },
  { id: 'fractions', name: 'Parts égales', desc: 'Trouver une fraction égale à 3/4 (5e)', ico: 'PieChart' },
  { id: 'densite', name: 'Objet mystère', desc: 'Démasquer le matériau de l\'objet mystère (4e)', ico: 'Box' },
  { id: 'pythagore', name: 'L\'échelle', desc: 'Résoudre le problème de l\'échelle avec Pythagore (4e)', ico: 'Triangle' },
  { id: 'lentille', name: 'Image nette', desc: 'Réussir les deux images avec la lentille convergente (3e)', ico: 'Glasses' },
  { id: 'ph', name: 'Indicateur coloré', desc: 'Classer les sept solutions acides, neutres et basiques (3e)', ico: 'Droplets' },
  { id: 'parfait', name: 'Sans faute', desc: 'Obtenir 5/5 à un quiz', ico: 'Star' },
  { id: 'curieux', name: 'Curiosité', desc: 'Ouvrir 3 simulations 3D de la plateforme', ico: 'Compass' },
];

// Catalogue complet des simulations collège aligné sur le programme sénégalais (6ème à 3ème)
export const CATALOG_COLLEGE = [
  // ===== 6ÈME (Maths & SVT) =====
  { classe: '6e', subj: 'ma', title: 'Formes géométriques', slug: 'geometric-shapes', min: 15, desc: 'Points, polygones et solides dans l’espace' },
  { classe: '6e', subj: 'ma', title: 'Mesure des angles', slug: 'angles-measurement', min: 15, desc: 'Le rapporteur virtuel' },
  { classe: '6e', subj: 'svt', title: 'Explorateur d’environnement', slug: 'EnvironmentExplorer', min: 15, desc: 'Distinguer le vivant du non-vivant' },
  { classe: '6e', subj: 'svt', title: 'Classification des vertébrés', slug: 'VertebrateClassification', min: 20, desc: 'Classer les animaux selon leurs caractères' },
  { classe: '6e', subj: 'svt', title: 'Chaîne alimentaire', slug: 'FoodChain', min: 20, desc: 'Producteurs, consommateurs et décomposeurs' },
  { classe: '6e', subj: 'svt', title: 'La photosynthèse', slug: 'Photosynthesis', min: 20, desc: 'Comment les plantes fabriquent leur nourriture' },
  { classe: '6e', subj: 'svt', title: 'Laboratoire d’agriculture', slug: 'AgricultureLab', min: 20, desc: 'Expérimenter avec l’eau et l’engrais' },
  { classe: '6e', subj: 'svt', title: 'Modes de déplacement', slug: 'AnimalLocomotion', min: 15, desc: 'Adaptation des organes au milieu de vie' },
  { classe: '6e', subj: 'svt', title: 'Structure de la cellule', slug: 'CellDiscovery', min: 20, desc: 'Explorer la cellule au microscope virtuel' },
  { classe: '6e', subj: 'svt', title: 'Germination et croissance végétale', slug: 'PlantGrowth', min: 20, desc: 'De la graine à la plante adulte', full: 'germination' },
  { classe: '6e', subj: 'svt', title: 'Cycle du paludisme', slug: 'MalariaCycle', min: 20, desc: 'Transmission et prévention par moustiquaire' },
  { classe: '6e', subj: 'svt', title: 'Prévention ascaridiase', slug: 'AscarisPrevention', min: 15, desc: 'Hygiène des mains et péril fécal' },
  { classe: '6e', subj: 'svt', title: 'Filtration et choléra', slug: 'CholeraFilter', min: 20, desc: 'Rendre l’eau potable par filtration' },
  { classe: '6e', subj: 'svt', title: 'Lecture de paysage', slug: 'LandscapeBuilder', min: 15, desc: 'Éléments naturels et aménagements humains' },

  // ===== 5ÈME (Maths & SVT) =====
  { classe: '5e', subj: 'ma', title: 'Les fractions', slug: 'fraction-visualizer', min: 20, desc: 'Comprendre et comparer les fractions en images', full: 'fractions' },
  { classe: '5e', subj: 'ma', title: 'Formes et symétries', slug: 'geometric-shapes', min: 15, desc: 'Symétrie centrale, quadrilatères et solides' },
  { classe: '5e', subj: 'ma', title: 'Mesure des angles', slug: 'angles-measurement', min: 15, desc: 'Angles opposés, alternes-internes et correspondants' },
  { classe: '5e', subj: 'ma', title: 'Propriétés des triangles', slug: 'triangles-properties', min: 25, desc: 'Triangles isocèles, équilatéraux, rectangles' },
  { classe: '5e', subj: 'svt', title: 'Explorer le cadre de vie', slug: 'LivingEnvironment', min: 15, desc: 'Composantes d’un cadre de vie sain' },
  { classe: '5e', subj: 'svt', title: 'Explorateur de pollution', slug: 'PollutionExplorer', min: 20, desc: 'Sources de pollution et conséquences' },
  { classe: '5e', subj: 'svt', title: 'Régimes alimentaires des animaux', slug: 'AnimalDiets', min: 20, desc: 'Adaptation des mâchoires et dentitions' },
  { classe: '5e', subj: 'svt', title: 'Nutrition humaine interactive', slug: 'HumanNutrition', min: 20, desc: 'Besoins énergétiques et repas équilibrés' },
  { classe: '5e', subj: 'svt', title: 'Respiration chez les animaux', slug: 'AnimalRespiration', min: 20, desc: 'Poumons, branchies et trachées' },
  { classe: '5e', subj: 'svt', title: 'Reproduction animale', slug: 'AnimalReproduction', min: 20, desc: 'Ovipares, vivipares et fécondation' },
  { classe: '5e', subj: 'svt', title: 'Reproduction des plantes à fleurs', slug: 'FlowerReproduction', min: 20, desc: 'Pollinisation, fécondation et graine' },
  { classe: '5e', subj: 'svt', title: 'Reproduction par spores', slug: 'SporeReproduction', min: 15, desc: 'Fougères, mousses et dissémination' },
  { classe: '5e', subj: 'svt', title: 'Science et évolution des sols', slug: 'SoilScience', min: 20, desc: 'Horizons, humus et formation des sols' },
  { classe: '5e', subj: 'svt', title: 'Roches sédimentaires', slug: 'SedimentaryRocks', min: 20, desc: 'Formation des strates et ressources géologiques' },

  // ===== 4ÈME (Maths, Physique-Chimie & SVT) =====
  { classe: '4e', subj: 'ma', title: 'Équations linéaires', slug: 'linear-equations', min: 25, desc: 'Résolution graphique d’équations du 1er degré' },
  { classe: '4e', subj: 'ma', title: 'Théorème de Pythagore', slug: 'pythagoras-theorem', min: 25, desc: 'Visualisation géométrique du théorème', full: 'pythagore' },
  { classe: '4e', subj: 'ma', title: 'Pyramides et cônes en 3D', slug: 'geometric-shapes', min: 20, desc: 'Bases, hauteurs et volumes des solides pointus' },
  { classe: '4e', subj: 'pc', title: 'La démarche scientifique', slug: 'scientific-method-sim', min: 20, desc: 'Observer, supposer, expérimenter, conclure', prog: 1 },
  { classe: '4e', subj: 'pc', title: 'Grandeurs et mesures', slug: 'measurement-tools-sim', min: 25, desc: 'Instruments de mesure et unités SI', prog: 2 },
  { classe: '4e', subj: 'pc', title: 'Masse volumique et densité', slug: 'density-explorer', min: 30, desc: 'Flottaison et poussée d’Archimède', prog: 3, full: 'densite' },
  { classe: '4e', subj: 'pc', title: 'Poids et masse', slug: 'weight-mass-sim', min: 25, desc: 'Sur la Terre et sur la Lune : P = m × g', prog: 4 },
  { classe: '4e', subj: 'pc', title: 'Introduction à l’électricité', slug: 'intro-electricity-sim', min: 35, desc: 'Circuits, résistances, code couleur', prog: 5 },
  { classe: '4e', subj: 'pc', title: 'Sources de lumière', slug: 'light-sources-sim', min: 20, desc: 'Sources primaires et secondaires', prog: 6 },
  { classe: '4e', subj: 'pc', title: 'Propagation rectiligne', slug: 'light-propagation-pc4', min: 25, desc: 'Ombres et rayons lumineux', prog: 7 },
  { classe: '4e', subj: 'pc', title: 'Réfraction de la lumière', slug: 'refraction-simulator', min: 30, desc: 'Loi de Snell-Descartes', prog: 8 },
  { classe: '4e', subj: 'pc', title: 'Mélanges et corps purs', slug: 'mixture-separation-sim', min: 25, desc: 'Filtration, décantation, distillation', prog: 9 },
  { classe: '4e', subj: 'pc', title: 'Structure de la matière', slug: 'atom-builder-sim', min: 30, desc: 'Atomes et molécules', prog: 10 },
  { classe: '4e', subj: 'pc', title: 'La mole', slug: 'mole-concept-sim', min: 35, desc: 'Nombre d’Avogadro et masse molaire', prog: 11 },
  { classe: '4e', subj: 'pc', title: 'Réaction chimique', slug: 'mass-conservation', min: 30, desc: 'Loi de Lavoisier', prog: 12 },
  { classe: '4e', subj: 'svt', title: 'Système digestif 3D', slug: 'digestive-system', min: 25, desc: 'Digestion et absorption intestinale' },
  { classe: '4e', subj: 'svt', title: 'Groupes sanguins', slug: 'blood-groups', min: 20, desc: 'Composition du sang, groupes A, B, AB, O' },
  { classe: '4e', subj: 'svt', title: 'Circulation sanguine 3D', slug: 'blood-circulation', min: 30, desc: 'Le cœur et les vaisseaux sanguins' },
  { classe: '4e', subj: 'svt', title: 'Reproduction humaine', slug: 'human-reproduction', min: 30, desc: 'De la fécondation à la naissance' },
  { classe: '4e', subj: 'svt', title: 'ADN et hérédité', slug: 'genetics-dna', min: 30, desc: 'Transmission des caractères héréditaires' },
  { classe: '4e', subj: 'svt', title: 'Système immunitaire', slug: 'immune-system', min: 25, desc: 'Contamination et défense contre les microbes' },
  { classe: '4e', subj: 'svt', title: 'Éruptions volcaniques 3D', slug: 'volcano-eruption', min: 25, desc: 'Magma, lave et types d’éruptions' },
  { classe: '4e', subj: 'svt', title: 'Tectonique des plaques', slug: 'plate-tectonics', min: 25, desc: 'Séismes et structure du globe' },

  // ===== 3ÈME / BFEM (Maths, Physique-Chimie & SVT) =====
  { classe: '3e', subj: 'ma', title: 'Fonctions affines graphiques', slug: 'linear-equations', min: 25, desc: 'Droites, pente et ordonnée à l’origine' },
  { classe: '3e', subj: 'ma', title: 'Théorème de Thalès', slug: 'thales-theorem', min: 30, desc: 'Proportionnalité dans les triangles' },
  { classe: '3e', subj: 'ma', title: 'Cercle trigonométrique', slug: 'trig-circle', min: 35, desc: 'Sinus, cosinus et tangente' },
  { classe: '3e', subj: 'ma', title: 'Sphère et cylindre en 3D', slug: 'geometric-shapes', min: 20, desc: 'Aires et volumes dans l’espace' },
  { classe: '3e', subj: 'pc', title: 'Lentilles minces convergentes', slug: 'lens-optics-3e', min: 30, desc: 'Lentilles convergentes, foyers et images', prog: 1, full: 'lentille' },
  { classe: '3e', subj: 'pc', title: 'Dispersion de la lumière', slug: 'light-dispersion-3e', min: 25, desc: 'Le prisme et l’arc-en-ciel', prog: 2 },
  { classe: '3e', subj: 'pc', title: 'Forces et vecteurs', slug: 'forces-vectors-3e', min: 30, desc: 'Représenter une force par un vecteur', prog: 3 },
  { classe: '3e', subj: 'pc', title: 'Travail et puissance', slug: 'work-power-3e', min: 30, desc: 'W = F × d et P = W / t', prog: 4 },
  { classe: '3e', subj: 'pc', title: 'Électrisation par frottement', slug: 'electrostatics-3e', min: 25, desc: 'Charges, attraction et répulsion', prog: 5 },
  { classe: '3e', subj: 'pc', title: 'Résistance et loi d’Ohm', slug: 'resistance-ohm-3e', min: 35, desc: 'U = R × I, montages série et parallèle', prog: 6 },
  { classe: '3e', subj: 'pc', title: 'Transformations d’énergie', slug: 'energy-transformations-3e', min: 30, desc: 'Conservation et rendement', prog: 7 },
  { classe: '3e', subj: 'pc', title: 'Solutions aqueuses', slug: 'aqueous-solutions-3e', min: 25, desc: 'Solvant, soluté, concentration', prog: 8 },
  { classe: '3e', subj: 'pc', title: 'Acides, bases et pH', slug: 'acids-bases-ph-3e', min: 30, desc: 'Échelle de pH et indicateurs colorés', prog: 9, full: 'ph' },
  { classe: '3e', subj: 'pc', title: 'Propriétés des métaux', slug: 'metals-properties-3e', min: 30, desc: 'Réactions avec l’oxygène, l’eau et les acides', prog: 10 },
  { classe: '3e', subj: 'pc', title: 'Hydrocarbures et combustion', slug: 'hydrocarbons-3e', min: 30, desc: 'Pétrole, alcanes et combustion', prog: 11 },
  { classe: '3e', subj: 'svt', title: 'Système nerveux 3D', slug: 'nervous-system', min: 30, desc: 'Neurones, influx nerveux et réflexes' },
  { classe: '3e', subj: 'svt', title: 'Respiration humaine', slug: 'respiration-human', min: 25, desc: 'Poumons et échanges gazeux' },
  { classe: '3e', subj: 'svt', title: 'Système immunitaire', slug: 'immune-system', min: 30, desc: 'Réponse immunitaire et vaccination' },
  { classe: '3e', subj: 'svt', title: 'Groupes sanguins', slug: 'blood-groups', min: 20, desc: 'Transfusion et compatibilité ABO/Rhésus' },
  { classe: '3e', subj: 'svt', title: 'Tectonique des plaques 3D', slug: 'plate-tectonics', min: 25, desc: 'Dérive des continents et limites de plaques' }
];

export const FULL_ORDER_COLLEGE = ['germination', 'fractions', 'densite', 'pythagore', 'lentille', 'ph'];
export const FULL_BY_CLASS = {
  '6e': ['germination'],
  '5e': ['fractions'],
  '4e': ['densite', 'pythagore'],
  '3e': ['lentille', 'ph']
};

// Chapitres complets (Cours + TP interactif guidé + Quiz à feedback immédiat)
export const CHAPTERS_DATA = {
  germination: {
    id: 'germination',
    classe: '6e',
    subj: 'svt',
    icon: 'Sprout',
    title: 'La germination des graines',
    slug: 'plant-growth',
    min: 20,
    lead: 'Que faut-il à une graine de niébé pour germer ? Monte l\'expérience, change une seule condition à la fois et observe pendant sept jours.',
    formula: 'Eau + air + température favorable → la graine germe',
    cours: [
      ['La germination', 'C\'est le réveil de la graine : la radicule sort la première, puis la tigelle. Au début, la plantule se nourrit des réserves de la graine.'],
      ['Les conditions nécessaires', 'Une graine germe si elle dispose d\'eau, d\'air (le dioxygène) et d\'une température favorable.'],
      ['Ce qui n\'est pas nécessaire', 'La terre et la lumière ne sont pas nécessaires à la germination de la plupart des graines : du coton humide suffit.'],
      ['Le témoin', 'Pour tester une condition, on compare un montage témoin à un montage où une seule condition change.'],
    ],
    retenir: 'À l\'obscurité, la plantule pousse mais reste jaune pâle. La lumière devient nécessaire ensuite, pour qu\'elle fabrique sa propre matière par photosynthèse.',
    mission: 'Lance l\'expérience sur sept jours, puis désigne les conditions indispensables à la germination.',
    quiz: [
      { q: 'Quelles conditions sont nécessaires à la germination d\'une graine ?', o: ['De l\'eau, de l\'air et une température favorable', 'De la lumière, de la terre et de l\'engrais', 'De l\'eau et de la lumière seulement', 'De la terre et de la chaleur seulement'], e: 'Le témoin germe ; les pots privés d\'eau, d\'air ou de chaleur ne germent pas. La terre et la lumière ne sont pas indispensables au stade de la germination.' },
      { q: 'Dans l\'expérience, à quoi sert le pot A (eau, air, 25 °C, lumière) ?', o: ['C\'est le témoin : on compare les autres pots à lui', 'C\'est le pot où les graines ne germent pas', 'Il sert à mesurer la température', 'Il ne sert à rien'], e: 'Le témoin réunit toutes les conditions optimales. Chaque autre pot ne diffère du témoin que par une seule condition.' },
      { q: 'Des graines de niébé placées au réfrigérateur (4 °C), avec de l\'eau et de l\'air :', o: ['ne germent pas', 'germent plus vite', 'germent normalement', 'deviennent vertes sans germer'], e: 'Il fait trop froid : une température favorable (environ 20-30 °C pour le niébé) est indispensable.' },
      { q: 'Pour montrer que l\'eau est nécessaire, on compare le témoin à un pot :', o: ['identique, mais sans eau', 'sans eau et sans air', 'placé à l\'obscurité', 'avec deux fois plus de graines'], e: 'En démarche scientifique, on ne modifie qu\'une seule variable à la fois pour isoler son effet.' },
      { q: 'Des graines qui germent à l\'obscurité donnent des plantules :', o: ['jaune pâle', 'bien vertes', 'sans racine', 'qui ne grandissent pas du tout'], e: 'Elles poussent en puisant dans les réserves de la graine (cotylédons), mais sans lumière la chlorophylle ne se forme pas.' },
    ],
  },

  fractions: {
    id: 'fractions',
    classe: '5e',
    subj: 'ma',
    icon: 'PieChart',
    title: 'Fractions égales & proportions',
    slug: 'fraction-visualizer',
    min: 20,
    lead: 'Partage un gâteau en parts égales, colorie, compare : deux fractions qui s\'écrivent différemment peuvent représenter exactement la même quantité.',
    formula: 'a / b = (a × k) / (b × k)   avec k ≠ 0',
    cours: [
      ['Une fraction', 'a/b désigne a parts d\'une unité partagée en b parts égales. b est le dénominateur, a le numérateur.'],
      ['Fractions égales', 'On ne change pas la valeur d\'une fraction en multipliant ou en divisant son numérateur et son dénominateur par un même nombre non nul : 3/4 = 6/8 = 9/12.'],
      ['Simplification', 'Simplifier une fraction, c\'est diviser le numérateur et le dénominateur par un diviseur commun : 12/16 = 3/4.'],
      ['Comparaison', 'Pour comparer deux fractions, on les réduit au même dénominateur : 2/3 = 8/12 et 3/4 = 9/12, donc 2/3 < 3/4.'],
    ],
    retenir: 'Deux fractions sont égales quand elles représentent la même part de l\'unité, même si le découpage est différent.',
    mission: 'Colorie 3/4 du gâteau de gauche, puis découpe celui de droite en 8 parts et colorie la même quantité.',
    quiz: [
      { q: 'Quelle fraction est égale à 3/4 ?', o: ['9/12', '6/12', '3/8', '4/3'], e: 'On multiplie le haut et le bas par 3 : (3 × 3) / (4 × 3) = 9/12.' },
      { q: 'La fraction irréductible égale à 12/18 est :', o: ['2/3', '6/9', '3/2', '1/6'], e: '12 et 18 sont divisibles par 6 : 12 ÷ 6 = 2 et 18 ÷ 6 = 3, donc 2/3.' },
      { q: 'Quelle fraction est la plus grande ?', o: ['3/4', '2/3', '5/8', '1/2'], e: 'En réduisant au dénominateur commun 24 : 3/4 = 18/24, 2/3 = 16/24, 5/8 = 15/24, 1/2 = 12/24.' },
      { q: 'Dans une classe de 30 élèves, 18 sont des filles. Quelle fraction de la classe représentent-elles ?', o: ['3/5', '18/12', '2/3', '1/2'], e: '18/30 se simplifie par 6 en 3/5.' },
      { q: 'Calculer : 2/5 + 1/5 = ?', o: ['3/5', '3/10', '2/25', '1/5'], e: 'Quand les dénominateurs sont identiques, on additionne les numérateurs : (2 + 1) / 5 = 3/5.' },
    ],
  },

  densite: {
    id: 'densite',
    classe: '4e',
    subj: 'pc',
    icon: 'Box',
    title: 'Masse volumique et densité',
    slug: 'density-explorer',
    min: 30,
    prog: 3,
    lead: 'Pourquoi un clou de fer coule-t-il alors qu\'une lourde pirogue en bois flotte ? Pèse, mesure un volume d\'eau déplacé et démasque le matériau d\'un objet mystère.',
    formula: 'ρ = m / V   et   d = ρ / ρ(eau)',
    cours: [
      ['Masse volumique', 'La masse volumique ρ (rhô) d\'un corps est la masse par unité de volume : ρ = m / V.'],
      ['Unités', 'Avec m en g et V en cm³, ρ s\'exprime en g/cm³. Pour l\'eau pure, ρ = 1 g/cm³ = 1 000 kg/m³. Note : 1 mL = 1 cm³.'],
      ['Mesure du volume d\'un solide', 'On plonge le solide dans une éprouvette graduée contenant un volume initial d\'eau V₁ : le volume du solide est V = V₂ − V₁.'],
      ['Densité', 'La densité d\'un solide ou d\'un liquide par rapport à l\'eau est le rapport sans unité : d = ρ / ρ(eau).'],
      ['Flottaison', 'Un objet plein flotte sur l\'eau si sa densité est inférieure à 1 (d < 1). Il coule si d > 1.'],
    ],
    retenir: 'On pèse toujours l\'objet avant de le plonger dans l\'eau : s\'il est mouillé, sa masse affichée sur la balance serait faussée !',
    mission: 'Identifie le matériau de l\'objet mystère : pèse-le, mesure son volume par déplacement d\'eau, puis calcule sa masse volumique.',
    quiz: [
      { q: 'Un objet a une masse de 54 g et un volume de 20 cm³. Sa masse volumique vaut :', o: ['2,7 g/cm³', '1 080 g/cm³', '0,37 g/cm³', '34 g/cm³'], e: 'ρ = m / V = 54 / 20 = 2,7 g/cm³ (c\'est l\'aluminium).' },
      { q: 'Le niveau d\'une éprouvette passe de 50 mL à 62 mL lorsqu\'on y plonge un caillou. Son volume est de :', o: ['12 cm³', '62 cm³', '112 cm³', '50 cm³'], e: 'V = V₂ − V₁ = 62 − 50 = 12 mL = 12 cm³.' },
      { q: 'La masse volumique de l\'eau liquide pure vaut :', o: ['1 g/cm³', '10 g/cm³', '1 kg/cm³', '100 g/cm³'], e: '1 g/cm³ = 1 kg/L = 1 000 kg/m³.' },
      { q: 'Un bouchon de liège (ρ = 0,24 g/cm³) posé sur l\'eau :', o: ['flotte', 'coule', 'reste entre deux eaux', 'se dissout'], e: 'Sa densité est d = 0,24 < 1 : il flotte à la surface de l\'eau.' },
      { q: 'La densité du fer est 7,87. Cela signifie que :', o: ['à volume égal, le fer est 7,87 fois plus lourd que l\'eau', '1 cm³ de fer pèse 7,87 kg', 'le fer flotte sur l\'eau', 'le volume du fer est 7,87 cm³'], e: 'd = ρ(fer) / ρ(eau) = 7,87 : un même volume de fer est 7,87 fois plus pesant qu\'un volume d\'eau équivalent.' },
    ],
  },

  pythagore: {
    id: 'pythagore',
    classe: '4e',
    subj: 'ma',
    icon: 'Triangle',
    title: 'Le théorème de Pythagore',
    slug: 'pythagoras-theorem',
    min: 25,
    lead: 'Une échelle, un mur vertical, le sol : trois longueurs liées par une relation millénaire. Fais varier le triangle et compare l\'aire des carrés construits sur les côtés.',
    formula: 'BC² = AB² + AC²   (dans un triangle ABC rectangle en A)',
    cours: [
      ['L\'hypoténuse', 'Dans un triangle rectangle, l\'hypoténuse est le côté opposé à l\'angle droit. C\'est toujours le côté le plus long.'],
      ['Le théorème direct', 'Si un triangle ABC est rectangle en A, alors le carré de la longueur de l\'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés : BC² = AB² + AC².'],
      ['Utilisation', 'Il permet de calculer la longueur d\'un côté inconnu connaissant les deux autres.'],
      ['La réciproque', 'Si dans un triangle ABC, on a BC² = AB² + AC², alors le triangle est rectangle en A.'],
    ],
    retenir: 'L\'aire du carré construit sur l\'hypoténuse est exactement égale à la somme des aires des carrés construits sur les deux côtés de l\'angle droit.',
    mission: 'Une échelle de 5 m est appuyée contre le mur de la classe. Son pied est à 3 m du mur. Trouve à quelle hauteur elle touche le mur.',
    quiz: [
      { q: 'Les deux côtés de l\'angle droit d\'un triangle mesurent 6 cm et 8 cm. L\'hypoténuse mesure :', o: ['10 cm', '14 cm', '48 cm', '100 cm'], e: '6² + 8² = 36 + 64 = 100, et √100 = 10 cm.' },
      { q: 'Dans le triangle ABC rectangle en B, l\'hypoténuse est le côté :', o: ['[AC]', '[AB]', '[BC]', 'aucun des trois'], e: 'L\'hypoténuse est opposée au sommet de l\'angle droit (ici B), c\'est donc [AC].' },
      { q: 'Un triangle a pour côtés 5 cm, 12 cm et 13 cm. Il est :', o: ['rectangle', 'équilatéral', 'isocèle', 'impossible à construire'], e: '5² + 12² = 25 + 144 = 169 = 13². Par la réciproque de Pythagore, il est rectangle.' },
      { q: 'Un écran mesure 12 cm de haut et 9 cm de large. Sa diagonale mesure :', o: ['15 cm', '21 cm', '108 cm', '3 cm'], e: '12² + 9² = 144 + 81 = 225, et √225 = 15 cm.' },
      { q: 'Si dans un triangle MNP on a MP² = MN² + NP², alors l\'angle droit est en :', o: ['N', 'M', 'P', 'impossible à savoir'], e: 'Le plus grand côté est l\'hypoténuse [MP], le sommet opposé est N.' },
    ],
  },

  lentille: {
    id: 'lentille',
    classe: '3e',
    subj: 'pc',
    icon: 'Glasses',
    title: 'Les lentilles minces convergentes',
    slug: 'lens-optics-3e',
    min: 30,
    lead: 'Loupe, appareil photo, œil humain : tous utilisent des lentilles. Déplace l\'objet devant une lentille convergente et observe la formation de l\'image en direct.',
    formula: 'C = 1 / f   (C en dioptries δ, f distance focale en mètres)',
    cours: [
      ['Lentille convergente', 'Ses bords sont plus minces que son centre. Les rayons parallèles à l\'axe optique convergent vers un point : le foyer image F\'.'],
      ['Distance focale et vergence', 'La distance focale f = OF\'. La vergence C = 1/f s\'exprime en dioptries (δ), avec f en mètres. Exemple : f = 10 cm = 0,1 m → C = 10 δ.'],
      ['Trois rayons remarquables', '1. Tout rayon passant par le centre optique O n\'est pas dévié. 2. Tout rayon parallèle à l\'axe ressort par le foyer image F\'. 3. Tout rayon passant par le foyer objet F ressort parallèle à l\'axe.'],
      ['Image réelle', 'Si l\'objet est placé au-delà du foyer objet (d > f), l\'image est réelle et renversée : elle se projette sur un écran.'],
      ['Image virtuelle (Loupe)', 'Si l\'objet est entre le foyer objet et la lentille (d < f), l\'image est virtuelle, droite et agrandie : c\'est le principe de la loupe.'],
    ],
    retenir: 'Un objet placé à 2f en avant d\'une lentille donne une image réelle, renversée et de même taille, située exactement à 2f de l\'autre côté.',
    mission: 'Obtiens une image réelle, renversée et de même taille que l\'objet, puis transforme la lentille en loupe grossissant 2 fois.',
    quiz: [
      { q: 'Une lentille de distance focale f = 20 cm a une vergence de :', o: ['5 δ', '20 δ', '0,05 δ', '2 δ'], e: 'C = 1 / f = 1 / 0,20 m = 5 dioptries (δ).' },
      { q: 'Un rayon lumineux traversant le centre optique O d\'une lentille mince :', o: ['n\'est pas dévié', 'ressort parallèle à l\'axe', 'passe par F\'', 'est réfléchi à 90°'], e: 'Au centre optique, la lentille se comporte comme une lame à faces parallèles infiniment mince.' },
      { q: 'Un rayon incident parallèle à l\'axe optique ressort de la lentille en passant par :', o: ['le foyer image F\'', 'le foyer objet F', 'le centre optique O', 'l\'infini'], e: 'C\'est la définition même du foyer image F\'.' },
      { q: 'Pour recueillir une image nette sur un écran, l\'objet doit être situé :', o: ['au-delà du foyer objet F', 'entre le foyer F et la lentille', 'collé contre la lentille', 'n\'importe où'], e: 'Seule une image réelle (d > f) peut être projetée sur un écran physique.' },
      { q: 'Une loupe fournit d\'un petit objet une image :', o: ['virtuelle, droite et agrandie', 'réelle, renversée et réduite', 'réelle et droite', 'virtuelle et renversée'], e: 'L\'objet est placé entre F et la lentille (d < f) : l\'œil perçoit une image droite agrandie.' },
    ],
  },

  ph: {
    id: 'ph',
    classe: '3e',
    subj: 'pc',
    icon: 'Droplets',
    title: 'Acides, bases et mesure du pH',
    slug: 'acids-bases-ph-3e',
    min: 30,
    lead: 'Jus de citron, vinaigre, bissap, eau savonneuse, eau de chaux : acides ou basiques ? Teste 7 solutions avec le papier pH ou le BBT, puis classe-les.',
    formula: 'pH < 7 : acide   ·   pH = 7 : neutre   ·   pH > 7 : basique',
    cours: [
      ['Le potentiel hydrogène (pH)', 'Le pH mesure l\'acidité ou la basicité d\'une solution aqueuse sur une échelle graduée de 0 à 14.'],
      ['Trois domaines', '• pH < 7 : solution acide (excès d\'ions H⁺).\n• pH = 7 : solution neutre.\n• pH > 7 : solution basique (excès d\'ions HO⁻).'],
      ['Le papier pH', 'Imbibé d\'indicateurs universels, il change instantanément de couleur en fonction du pH.'],
      ['Le bleu de bromothymol (BBT)', 'Indicateur coloré pratique : jaune en milieu acide (pH < 6), vert en milieu neutre (6 ≤ pH ≤ 7,6), bleu en milieu basique (pH > 7,6).'],
      ['Règle de sécurité', 'Au laboratoire, on ne goûte JAMAIS une solution inconnue. Port de la blouse et des lunettes obligatoire !'],
    ],
    retenir: 'Lorsqu\'on dilue un acide ou une base avec de l\'eau, son pH se rapproche toujours de 7 (la neutralité).',
    mission: 'Teste les sept solutions avec le BBT ou le papier pH, puis classe-les en solutions acides, neutres et basiques.',
    quiz: [
      { q: 'Une solution dont le pH mesuré vaut 3 est qualifiée de :', o: ['acide', 'neutre', 'basique', 'impossible à classer'], e: 'Tout pH strictement inférieur à 7 correspond à un milieu acide.' },
      { q: 'En présence d\'une solution basique (comme l\'eau de chaux), le BBT vire au :', o: ['bleu', 'jaune', 'vert', 'rouge'], e: 'Le BBT est jaune en milieu acide, vert en milieu neutre et bleu franc en milieu basique.' },
      { q: 'À 25 °C, l\'eau pure a un pH rigoureusement égal à :', o: ['7', '0', '14', '1'], e: 'L\'eau pure est la référence neutre, son pH est 7.' },
      { q: 'On ajoute un grand volume d\'eau à du vinaigre (pH = 3). Son pH :', o: ['augmente et se rapproche de 7', 'diminue', 'dépasse 7 et devient basique', 'ne change absolument pas'], e: 'La dilution atténue l\'acidité : le pH augmente vers 7 sans jamais devenir basique.' },
      { q: 'Parmi ces solutions courantes au Sénégal, laquelle est basique ?', o: ['L\'eau de chaux', 'Le jus de citron', 'Le vinaigre blanc', 'Le jus de bissap'], e: 'L\'eau de chaux (pH ≈ 12) est fortement basique. Le citron, le vinaigre et le bissap sont acides.' },
    ],
  },
};
