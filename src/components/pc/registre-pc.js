// Matériel virtuel de physique-chimie que les pages de chapitre savent afficher. Chargé à
// la demande, comme les visualisations de maths. Modèles : src/lib/pc (testés dans
// tests/unit/pc-4e.test.js) ; fiche de chaque matériel : docs/lab/equipment-catalog.md.

export const WIDGETS_PC = {
  'masse-volumique': () => import('./MasseVolumique'),
  dynamometre: () => import('./Dynamometre'),
  'circuit-labo': () => import('./CircuitLabo'),
  'optique-labo': () => import('./OptiqueLabo'),
  'separation-labo': () => import('./SeparationLabo'),
  'chimie-labo': () => import('./ChimieLabo'),
  'caracteristique-dipole': () => import('./CaracteristiqueDipole'),
  'labo-3e': () => import('./Labo3e'),
};

export const WIDGET_IDS_PC = Object.keys(WIDGETS_PC);

/** Démonstration de chaque matériel (page /laboratoire/activites/[id]). */
export const DEMOS_PC = {
  'masse-volumique': {
    titre: 'Balance et éprouvette graduée : la masse volumique',
    description: 'Peser un objet, mesurer son volume par déplacement d’eau, calculer ρ = m ÷ V et reconnaître le matériau.',
    consigne: 'Pèse l’objet, plonge-le dans l’éprouvette, puis compare ta masse volumique au tableau des matériaux.',
    props: { mode: 'solide' },
  },
  dynamometre: {
    titre: 'Dynamomètre et masses marquées : le poids',
    description: 'Suspendre des masses marquées sur la Terre, la Lune ou Mars, lire le poids et comparer P ÷ m à g.',
    consigne: 'Note au moins trois mesures au même endroit, puis compare le quotient P ÷ m.',
    props: { astres: ['terre', 'lune', 'mars'] },
  },
  'circuit-labo': {
    titre: 'Circuits électriques : série et dérivation',
    description: 'Fermer l’interrupteur, ajouter ou dévisser des lampes, lire l’ampèremètre et le voltmètre.',
    consigne: 'Compare l’intensité en plusieurs points du circuit, puis la tension aux bornes de chaque lampe.',
    props: { mode: 'serie', E: 6, n: 2 },
  },
  'optique-labo': {
    titre: 'Miroir plan : la réflexion de la lumière',
    description: 'Orienter le rayon d’un laser vers un miroir, mesurer les angles d’incidence et de réflexion, construire l’image.',
    consigne: 'Note au moins trois mesures, puis compare les deux angles.',
    props: { mode: 'reflexion' },
  },
  'separation-labo': {
    titre: 'Séparer les constituants d’un mélange',
    description: 'Essayer la décantation, la filtration, l’ampoule à décanter, l’évaporation et la distillation sur quatre mélanges.',
    consigne: 'Pour chaque mélange, cherche la technique qui sépare vraiment ses constituants.',
    props: {},
  },
  'chimie-labo': {
    titre: 'Équilibrer une équation-bilan',
    description: 'Changer les coefficients jusqu’à avoir autant d’atomes de chaque élément des deux côtés, et vérifier la conservation de la masse.',
    consigne: 'Modifie les coefficients, jamais les formules.',
    props: { mode: 'equation' },
  },
  'caracteristique-dipole': {
    titre: 'Caractéristique U = f(I) : conducteur ohmique et lampe (3e)',
    description: 'Régler la tension aux bornes d’un dipôle, placer les points (I ; U), puis comparer avec une droite qui passe par l’origine.',
    consigne: 'Place au moins cinq points pour chaque dipôle, puis trace la droite : lequel suit la loi d’Ohm ?',
    props: { dipoles: ['R100', 'R220', 'L6'] },
  },
  'labo-3e': {
    titre: 'Lentille mince : construire une image (3e)',
    description: 'Régler la distance focale et la distance de l’objet, tracer les trois rayons particuliers et trouver l’image.',
    consigne: 'Rapproche l’objet du foyer et observe la place et la taille de l’image.',
    props: { mode: 'lentille' },
  },
};
