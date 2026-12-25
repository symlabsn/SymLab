// Programmes de sciences de la vie et de la Terre, de la 6e à la Terminale
// (seconde S, puis séries S1 et S2).
// Lignes : [code, titre] ou [code, titre, heures]. Les parties sont des thèmes ;
// le troisième élément facultatif d'une partie donne son regroupement officiel
// (« Première partie… ») et l'horaire annoncé par le programme.

const ADEM = 'https://senprof.education.sn/ADEM/';

export const SVT = [
  {
    id: 'svt-6e',
    level: '6e',
    source: 'adem',
    sourceUrl: `${ADEM}SVT%206e/`,
    confidence: 'officiel',
    parts: [
      ['Thème 1 : Environnement', [
        ['L1', 'Les composantes de l’environnement'],
        ['L2', 'Classification et répartition des êtres vivants'],
        ['L3', 'Les relations dans l’environnement'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 2 : Production d’aliments', [
        ['L4', 'La production d’aliments par les végétaux chlorophylliens'],
        ['L5', 'Amélioration de la production d’aliments par les animaux et les végétaux chlorophylliens'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 3 : Fonction de relation, le déplacement', [
        ['L6', 'Déplacement chez les animaux'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 4 : Fonction de reproduction, production de nouvelles plantes', [
        ['L7', 'Introduction aux notions de cellule et de division cellulaire'],
        ['L8', 'Comment obtenir une nouvelle plante ?'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 5 : Les agressions contre l’Homme', [
        ['L9', 'Le paludisme'],
        ['L10', 'L’ascaridiase'],
        ['L11', 'Le choléra'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 6 : Les paysages', [
        ['L12', 'Les éléments du paysage et la diversité des paysages'],
      ], { group: 'Sciences de la Terre' }],
    ],
  },
  {
    id: 'svt-5e',
    level: '5e',
    source: 'adem',
    sourceUrl: `${ADEM}SVT%205e/`,
    confidence: 'officiel',
    note: 'Les titres des leçons 3 à 5 sont tronqués dans le fascicule ; ils sont complétés d’après leurs objectifs.',
    parts: [
      ['Thème 1 : Environnement', [
        ['L1', 'Le cadre de vie'],
        ['L2', 'Les pollutions et leurs conséquences'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 2 : Fonction de nutrition', [
        ['L3', 'L’alimentation chez les animaux : adaptation aux différents régimes'],
        ['L4', 'Les besoins de l’organisme et les conséquences d’une mauvaise alimentation'],
        ['L5', 'La respiration chez les animaux : adaptation aux différents milieux'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 3 : Fonction de reproduction', [
        ['L6', 'La reproduction chez les animaux : poule, vache, criquet'],
        ['L7', 'La reproduction chez les plantes à fleurs'],
        ['L8', 'La reproduction chez les plantes sans fleurs'],
      ], { group: 'Sciences de la vie' }],
      ['Thème 4 : Les sols', [
        ['L9', 'Les sols, diversité et importance'],
        ['L10', 'La genèse et l’évolution des sols'],
      ], { group: 'Sciences de la Terre' }],
      ['Thème 5 : Les roches sédimentaires', [
        ['L11', 'Origine des roches sédimentaires'],
        ['L12', 'Importance et gestion des roches sédimentaires'],
      ], { group: 'Sciences de la Terre' }],
    ],
  },
  {
    id: 'svt-4e',
    level: '4e',
    source: 'adem',
    sourceUrl: `${ADEM}SVT%204e/`,
    confidence: 'officiel',
    parts: [
      ['Sciences de la vie', [
        ['L1', 'Les ressources naturelles et leur gestion durable'],
        ['L2', 'Digestion et absorption intestinale chez l’espèce humaine'],
        ['L3', 'Le sang : composition et maladies'],
        ['L4', 'La circulation et le rôle du sang'],
        ['L5', 'Pression artérielle et maladies cardiovasculaires'],
        ['L6', 'La puberté et le rôle des organes génitaux'],
        ['L7', 'De la fécondation à la naissance'],
        ['L8', 'Comment éviter la grossesse ?'],
        ['L9', 'La transmission des caractères héréditaires'],
        ['L10', 'La contamination par les micro-organismes'],
      ]],
      ['Sciences de la Terre', [
        ['L11', 'Le volcanisme'],
        ['L12', 'La formation des roches magmatiques'],
        ['L13', 'Les séismes et la structure du globe terrestre'],
      ]],
    ],
  },
  {
    id: 'svt-3e',
    level: '3e',
    source: 'adem',
    sourceUrl: `${ADEM}SVT%203e/`,
    confidence: 'officiel',
    parts: [
      ['Thème 1 : Fonction de relation', [
        ['L1', 'Le fonctionnement du système nerveux'],
        ['L2', 'Étude de la vision'],
      ]],
      ['Thème 2 : Fonction de nutrition', [
        ['L3', 'La respiration chez l’espèce humaine'],
        ['L4', 'Phénomènes énergétiques accompagnant la respiration'],
        ['L5', 'La fermentation, un autre moyen de se procurer de l’énergie'],
        ['L6', 'Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur'],
      ]],
      ['Thème 3 : Immunité, dysfonctionnement du système immunitaire (VIH/sida)', [
        ['L7', 'L’immunité et la réponse immunitaire'],
        ['L8', 'Le système immunitaire'],
        ['L9', 'Un autre exemple de spécificité immunologique : les groupes sanguins'],
        ['L10', 'Aide à l’immunité'],
        ['L11', 'Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida'],
      ]],
      ['Thème 4 : La tectonique des plaques et la formation des roches métamorphiques', [
        ['L12', 'La tectonique des plaques'],
        ['L13', 'La formation des roches métamorphiques'],
      ]],
      ['Thème 5 : Le cycle des roches', [
        ['L14', 'Le cycle des roches'],
      ]],
      ['Thème 6 : La chronologie', [
        ['L15', 'La chronologie en géologie'],
      ]],
    ],
  },
  {
    id: 'svt-2nde-s',
    level: '2nde',
    series: ['S'],
    announcedHours: 58,
    source: 'svt-2015',
    confidence: 'a-verifier',
    parts: [
      ['Les notions fondamentales d’écologie', [
        ['L1', 'Structure d’un écosystème'],
        ['L2', 'Fonctionnement et évolution de l’écosystème'],
      ]],
      ['Les ressources naturelles et leur gestion', [
        ['L3', 'Les sols'],
        ['L4', 'L’eau'],
        ['L5', 'L’énergie'],
      ]],
      ['L’aménagement de l’espace', [
        ['L6', 'Aménagement et gestion de l’espace'],
        ['L7', 'Protection et gestion de l’environnement'],
      ]],
      ['Espèce, variation et évolution', [
        ['L8', 'L’espèce et sa diversité'],
        ['L9', 'Variation au sein des espèces'],
        ['L10', 'Évolution des êtres vivants'],
      ]],
    ],
  },
  {
    id: 'svt-1ere-s',
    level: '1ère',
    series: ['S1', 'S2'],
    source: 'svt-2015',
    confidence: 'a-verifier',
    seriesNote: 'La S2 suit les 28 leçons. La S1 en suit 12 : L1 à L7, L11, L12, L15, L27 et L28.',
    note: 'Leçons découpées par SymLab d’après les thèmes du programme de 2015 : la S2 suit les 28 leçons, la S1 les leçons 1 à 7, 11, 12, 15, 27 et 28.',
    parts: [
      ['Cytologie (S1 et S2)', [
        ['L1', 'Techniques d’étude de la cellule'],
        ['L2', 'Organisation et ultrastructure de la cellule'],
        ['L3', 'Bactéries et virus'],
        ['L4', 'Les échanges cellulaires'],
        ['L5', 'La synthèse des protéines'],
        ['L6', 'Les chromosomes'],
        ['L7', 'La division cellulaire : la mitose'],
      ]],
      ['Alimentation et nutrition (S2)', [
        ['L8', 'Les aliments et les groupes d’aliments'],
        ['L9', 'La digestion'],
        ['L10', 'Absorption et devenir des nutriments'],
      ]],
      ['Libération d’énergie (S1 et S2)', [
        ['L11', 'La respiration cellulaire'],
        ['L12', 'La fermentation'],
      ]],
      ['Besoins en matière et en énergie (S2)', [
        ['L13', 'Dépenses et besoins de l’organisme'],
        ['L14', 'La ration alimentaire'],
      ]],
      ['Introduction à la géologie (L15 : S1 et S2 ; L16 et L17 : S2)', [
        ['L15', 'Introduction à la géologie'],
        ['L16', 'La carte géologique'],
        ['L17', 'Géologie du Sénégal'],
      ]],
      ['Les roches : constitution et genèse (S2)', [
        ['L18', 'Les grands types de roches et leur cycle'],
        ['L19', 'Roches magmatiques : granite et basalte'],
        ['L20', 'Roches sédimentaires et résiduelles'],
        ['L21', 'Roches métamorphiques'],
      ]],
      ['Histoire géologique (S2)', [
        ['L22', 'Principes et méthodes de datation'],
        ['L23', 'Reconstitution des milieux anciens'],
      ]],
      ['Structure interne du globe (S2)', [
        ['L24', 'Structure interne du globe'],
        ['L25', 'La tectonique des plaques'],
        ['L26', 'Séismes, volcans et montagnes'],
      ]],
      ['Ressources géologiques du Sénégal (S1 et S2)', [
        ['L27', 'Ressources minérales et énergétiques'],
        ['L28', 'Exploitation et gestion des ressources'],
      ]],
    ],
  },
  {
    id: 'svt-tle-s1',
    level: 'Tle',
    series: ['S1'],
    announcedHours: 74,
    source: 'officedubac-svt',
    confidence: 'officiel',
    note: 'Le programme annonce 74 h et 23 h pour la troisième partie, mais ses leçons totalisent 64 h (13 h pour cette partie).',
    parts: [
      ['Thème 1 : Organisation du système nerveux cérébro-spinal des mammifères', [
        ['L1', 'Organisation de l’encéphale', 2],
        ['L2', 'Organisation de la moelle épinière', 1],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 22 }],
      ['Thème 2 : Tissu nerveux et ses propriétés', [
        ['L3', 'Structure du tissu nerveux vu au microscope', 3],
        ['L4', 'Propriétés du tissu nerveux', 2],
        ['L5', 'Phénomènes électriques en rapport avec l’influx nerveux', 3],
        ['L6', 'Conduction de l’influx nerveux', 2],
        ['L7', 'Transmission de l’influx nerveux', 3],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 22 }],
      ['Thème 3 : Activité du muscle strié squelettique', [
        ['L8', 'Structure du muscle strié squelettique', 2],
        ['L9', 'Différents aspects du fonctionnement du muscle squelettique', 4],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 22 }],
      ['Thème 4 : Activité cardiaque et régulation de la pression artérielle', [
        ['L10', 'Régulation de la pression artérielle', 6],
      ], { group: 'Deuxième partie : activité cardiaque et pression artérielle', hours: 6 }],
      ['Thème 5 : Régulation de la glycémie', [
        ['L11', 'Régulation de la glycémie', 4],
      ], { group: 'Troisième partie : intégrité de l’organisme', hours: 23 }],
      ['Thème 6 : Immunologie', [
        ['L12', 'Système immunitaire', 2],
        ['L13', 'Réponse immunitaire', 5],
        ['L14', 'Exemple de dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', 2],
      ], { group: 'Troisième partie : intégrité de l’organisme', hours: 23 }],
      ['Thème 7 : Reproduction chez les mammifères', [
        ['L15', 'Gamétogenèse', 4],
        ['L16', 'Fécondation', 2],
        ['L17', 'Régulation du fonctionnement des appareils reproducteurs', 4],
      ], { group: 'Quatrième partie : reproduction', hours: 10 }],
      ['Thème 8 : Génétique', [
        ['L18', 'Lois statistiques de la transmission des caractères héréditaires', 7],
      ], { group: 'Cinquième partie : hérédité', hours: 13 }],
      ['Thème 9 : Hérédité humaine', [
        ['L19', 'Hérédité chez l’espèce humaine', 6],
      ], { group: 'Cinquième partie : hérédité', hours: 13 }],
    ],
  },
  {
    id: 'svt-tle-s2',
    level: 'Tle',
    series: ['S2'],
    announcedHours: 122,
    source: 'officedubac-svt',
    confidence: 'officiel',
    parts: [
      ['Thème 1 : Organisation du système nerveux cérébro-spinal des mammifères', [
        ['L1', 'Organisation de l’encéphale', 4],
        ['L2', 'Organisation de la moelle épinière', 4],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 46 }],
      ['Thème 2 : Tissu nerveux et ses propriétés', [
        ['L3', 'Structure du tissu nerveux vu au microscope', 4],
        ['L4', 'Propriétés du tissu nerveux', 4],
        ['L5', 'Phénomènes électriques en rapport avec l’influx nerveux', 4],
        ['L6', 'Conduction de l’influx nerveux', 6],
        ['L7', 'Notion de synapse', 4],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 46 }],
      ['Thème 3 : Rôle du système nerveux dans le comportement moteur d’un animal', [
        ['L8', 'Mouvements involontaires ou réflexes', 4],
        ['L9', 'Mouvements volontaires ou spontanés', 4],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 46 }],
      ['Thème 4 : Activité du muscle strié squelettique', [
        ['L10', 'Structure du muscle strié squelettique', 2],
        ['L11', 'Différents aspects du fonctionnement du muscle squelettique', 6],
      ], { group: 'Première partie : relations de l’organisme avec le milieu extérieur', hours: 46 }],
      ['Thème 5 : Activité cardiaque et régulation de la pression artérielle', [
        ['L12', 'Automatisme cardiaque', 4],
        ['L13', 'Activité cardiaque et pression artérielle', 6],
      ], { group: 'Deuxième partie : activité cardiaque et pression artérielle', hours: 10 }],
      ['Thème 6 : Milieu intérieur', [
        ['L14', 'Composition et rôles du milieu intérieur', 4],
        ['L15', 'Régulation de la constance du milieu intérieur ou homéostasie', 6],
      ], { group: 'Troisième partie : intégrité de l’organisme', hours: 26 }],
      ['Thème 7 : Régulation de la glycémie', [
        ['L16', 'Régulation de la glycémie', 4],
      ], { group: 'Troisième partie : intégrité de l’organisme', hours: 26 }],
      ['Thème 8 : Immunologie', [
        ['L17', 'Système immunitaire', 4],
        ['L18', 'Réponse immunitaire', 2],
        ['L19', 'Exemple de dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', 4],
        ['L20', 'Aides à la réponse immunitaire', 2],
      ], { group: 'Troisième partie : intégrité de l’organisme', hours: 26 }],
      ['Thème 9 : Reproduction chez les mammifères', [
        ['L21', 'Organes reproducteurs, gamètes et gamétogenèse', 4],
        ['L22', 'Fécondation et problèmes liés à la fécondation', 2],
        ['L23', 'Régulation du fonctionnement des appareils reproducteurs', 2],
        ['L24', 'Gestation et accouchement', 2],
        ['L25', 'Lactation', 2],
        ['L26', 'Quelques méthodes contraceptives', 4],
      ], { group: 'Quatrième partie : reproduction', hours: 22 }],
      ['Thème 10 : Reproduction chez les spermaphytes', [
        ['L27', 'Reproduction des spermaphytes', 6],
      ], { group: 'Quatrième partie : reproduction', hours: 22 }],
      ['Thème 11 : Génétique', [
        ['L28', 'Lois statistiques de la transmission des caractères héréditaires', 8],
      ], { group: 'Cinquième partie : hérédité', hours: 14 }],
      ['Thème 12 : Hérédité humaine', [
        ['L29', 'Hérédité chez l’espèce humaine', 6],
      ], { group: 'Cinquième partie : hérédité', hours: 14 }],
      ['Thème 13 : Biotechnologies', [
        ['L30', 'Biotechnologies', 4],
      ], { group: 'Sixième partie : biotechnologies', hours: 4 }],
    ],
  },
];
