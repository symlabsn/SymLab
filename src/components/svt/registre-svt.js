// Activités et matériel virtuel de SVT que les pages de chapitre savent afficher. Chargés à
// la demande, comme les visualisations de maths. Modèles : src/lib/svt (testés) ; fiche de
// chaque matériel : docs/lab/equipment-catalog.md.

export const WIDGETS_SVT = {
  microscope: () => import('./Microscope'),
  'tri-categories': () => import('./TriCategories'),
  'ordre-etapes': () => import('./OrdreEtapes'),
  'cle-determination': () => import('./CleDetermination'),
  'experience-amidon': () => import('./ExperienceAmidon'),
  germination: () => import('./Germination'),
};

export const WIDGET_IDS_SVT = Object.keys(WIDGETS_SVT);

/** Démonstration de chaque activité (page /laboratoire/activites/[id]). */
export const DEMOS_SVT = {
  microscope: {
    titre: 'Microscope optique',
    description: 'Choisir la lame et l’objectif, faire la mise au point, déplacer la lame et mesurer avec l’échelle.',
    consigne: 'Commence à l’objectif ×4, fais la mise au point, puis passe au ×10 et au ×40.',
    props: { lame: 'oignon' },
  },
  'experience-amidon': {
    titre: 'Une feuille éclairée fabrique-t-elle de l’amidon ?',
    description: 'Monter l’expérience (obscurité, cache, feuille panachée, éclairage), puis faire le test à l’eau iodée.',
    consigne: 'Change une seule condition à la fois et compare les zones de la feuille.',
    props: {},
  },
  germination: {
    titre: 'Les conditions de la germination',
    description: 'Cinq pots de graines de niébé : enlever l’eau, l’air, la chaleur ou la lumière et suivre les jours.',
    consigne: 'Compare chaque pot au pot témoin A : un seul facteur doit changer.',
    props: {},
  },
  'tri-categories': {
    titre: 'Trier : vivant ou non vivant ?',
    description: 'Classer des éléments d’un milieu, puis vérifier et lire les explications.',
    props: {
      categories: [
        { id: 'vivant', nom: 'Être vivant' },
        { id: 'non-vivant', nom: 'Non vivant' },
      ],
      elements: [
        { id: 'baobab', nom: 'Un baobab', categorie: 'vivant', explication: 'Il naît, se nourrit, grandit, se reproduit et meurt.' },
        { id: 'sable', nom: 'Le sable', categorie: 'non-vivant', explication: 'Il ne se nourrit pas et ne se reproduit pas.' },
        { id: 'criquet', nom: 'Un criquet', categorie: 'vivant', explication: 'Il se nourrit, grandit et se reproduit.' },
        { id: 'eau', nom: 'L’eau de la mare', categorie: 'non-vivant', explication: 'Indispensable à la vie, mais elle n’est pas vivante.' },
        { id: 'champignon', nom: 'Un champignon', categorie: 'vivant', explication: 'Il se nourrit et se reproduit (par des spores).' },
        { id: 'soleil', nom: 'La lumière du Soleil', categorie: 'non-vivant', explication: 'Une condition du milieu, pas un être vivant.' },
      ],
    },
  },
  'ordre-etapes': {
    titre: 'Remettre un cycle dans l’ordre',
    description: 'Ordonner les étapes du développement du moustique, puis vérifier.',
    props: { etapes: ['Œuf pondu à la surface de l’eau', 'Larve aquatique', 'Nymphe aquatique', 'Moustique adulte (aérien)'], cycle: true },
  },
  'cle-determination': {
    titre: 'Clé de détermination des vertébrés',
    description: 'Répondre par oui ou par non à des questions sur le revêtement du corps pour trouver le groupe d’un animal.',
    props: {
      cle: {
        question: 'Le corps est-il couvert de poils ?',
        oui: { groupe: 'Mammifères' },
        non: {
          question: 'Le corps est-il couvert de plumes ?',
          oui: { groupe: 'Oiseaux' },
          non: {
            question: 'Le corps est-il couvert d’écailles ?',
            oui: {
              question: 'L’animal a-t-il des nageoires ?',
              oui: { groupe: 'Poissons' },
              non: { groupe: 'Reptiles' },
            },
            non: { groupe: 'Amphibiens (peau nue et humide)' },
          },
        },
      },
      especes: [
        { nom: 'Le lion', description: 'Corps couvert de poils, quatre pattes.', groupe: 'Mammifères' },
        { nom: 'Le thiof (mérou)', description: 'Corps couvert d’écailles, nageoires, vit dans la mer.', groupe: 'Poissons' },
        { nom: 'Le margouillat', description: 'Peau couverte d’écailles sèches, quatre pattes, pas de nageoires.', groupe: 'Reptiles' },
        { nom: 'Le crapaud', description: 'Peau nue et humide, sans poils, plumes ni écailles.', groupe: 'Amphibiens (peau nue et humide)' },
        { nom: 'La pintade', description: 'Corps couvert de plumes, deux pattes, un bec.', groupe: 'Oiseaux' },
      ],
    },
  },
};
