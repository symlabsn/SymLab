// Anciennes simulations du module du collège et leur atelier sur le nouveau laboratoire.
/** Ancienne simulation → atelier du nouveau laboratoire (tests/unit/college-sims.test.js). */
export const REMPLACANTS = {
  // SVT 6e (src/app/courses/data/svt6e.js)
  EnvironmentExplorer: 'inventaire-milieu-6e',
  VertebrateClassification: 'boite-choix-6e',
  FoodChain: 'reseau-alimentaire-6e',
  Photosynthesis: 'amidon-feuille-6e',
  AgricultureLab: 'bacs-culture-6e',
  AnimalLocomotion: 'membres-deplacement-6e',
  CellDiscovery: 'cellules-microscope-6e',
  PlantGrowth: 'germination-6e',
  MalariaCycle: 'paludisme-quartier-6e',
  AscarisPrevention: 'ascaridiase-quartier-6e',
  CholeraFilter: 'cholera-quartier-6e',
  LandscapeBuilder: 'erosion-paysage-6e',
  // SVT 5e (src/app/courses/data/svt5e.js)
  LivingEnvironment: 'cadre-de-vie-5e',
  PollutionExplorer: 'bassin-versant-5e',
  AnimalDiets: 'regimes-alimentaires-5e',
  HumanNutrition: 'besoins-organisme-5e',
  AnimalRespiration: 'respiration-animaux-5e',
  AnimalReproduction: 'reproduction-animaux-5e',
  FlowerReproduction: 'reproduction-fleurs-5e',
  SporeReproduction: 'cycle-fougere-5e',
  SoilScience: 'sols-5e',
  SoilFormation: 'genese-sol-5e',
  SedimentaryRocks: 'roches-sedimentaires-5e',
  RockManagement: 'carriere-5e',
  // Maths 6e
  'angles-measurement': 'angles-6e',
  // Maths 5e (src/app/courses/data/math5e.js)
  'fraction-visualizer': 'fractions-5e',
  'geometric-shapes': 'symetrie-centrale-5e',
  'triangles-properties': 'triangles-5e',
};

/** Une même ancienne simulation peut servir dans plusieurs classes : l'atelier dépend alors de la classe (null : pas encore d'atelier). */
export const REMPLACANTS_CLASSE = {
  '4e': {
    // Maths 4e (src/app/courses/data/math4e.js)
    'linear-equations': 'balance-equations-4e',
    'pythagoras-theorem': 'triangle-rectangle-4e',
    'geometric-shapes': 'geometrie-espace-4e',
    // PC 4e (src/app/courses/data/pc4e.js)
    'scientific-method-sim': 'changements-etat-4e',
    'measurement-tools-sim': 'metrologie-4e',
    'density-explorer': 'masse-volumique-4e',
    'weight-mass-sim': 'poids-dynamometre-4e',
    'intro-electricity-sim': 'circuit-courant-4e',
    'light-sources-sim': 'sources-lumiere-4e',
    'light-propagation-pc4': 'propagation-ombres-4e',
    'refraction-simulator': 'reflexion-refraction-4e',
    'mixture-separation-sim': 'separation-melanges-4e',
    'atom-builder-sim': 'structure-matiere-4e',
    'mole-concept-sim': 'mole-4e',
    'mass-conservation': 'reaction-chimique-4e',
    // SVT 4e (src/app/courses/data/svt4e.js)
    'digestive-system': 'digestion-absorption-4e',
    'blood-groups': 'sang-composition-4e',
    'blood-circulation': 'circulation-sang-4e',
    'human-reproduction': 'fecondation-naissance-4e',
    'genetics-dna': 'heredite-4e',
    'immune-system': 'contamination-microbes-4e',
    'volcano-eruption': 'volcanisme-4e',
    'plate-tectonics': 'seismes-globe-4e',
  },
  '3e': {
    // Maths 3e (src/app/courses/data/math3e.js)
    'linear-equations': 'chateau-eau-3e',
    'thales-theorem': 'thales-terrain-3e',
    'trig-circle': 'phare-echelle-3e',
    'geometric-shapes': 'bougies-3e',
    // PC 3e (src/app/courses/data/pc3e.js)
    'lens-optics-3e': 'banc-lentilles-3e',
    'light-dispersion-3e': 'prisme-couleurs-3e',
    'forces-vectors-3e': 'forces-equilibre-3e',
    'work-power-3e': 'travail-puissance-3e',
    'electrostatics-3e': 'electrisation-3e',
    'resistance-ohm-3e': 'loi-ohm-3e',
    'energy-transformations-3e': 'energie-rendement-3e',
    'aqueous-solutions-3e': 'solutions-aqueuses-3e',
    'acids-bases-ph-3e': 'acides-bases-3e',
    'metals-properties-3e': 'metaux-usuels-3e',
    'hydrocarbons-3e': 'hydrocarbures-3e',
    // SVT 3e (src/app/courses/data/svt3e.js) ; la leçon L3 n'a pas encore son atelier, celui de L4 montre déjà la ventilation.
    'nervous-system': 'systeme-nerveux-3e',
    'respiration-human': 'energie-effort-3e',
    'immune-system': 'systeme-immunitaire-3e',
    'blood-groups': 'groupes-sanguins-3e',
    'plate-tectonics': 'plaques-3e',
  },
};

/** Atelier qui remplace une ancienne simulation dans une classe, ou null. */
export const remplacantDe = (simId, classe) => {
  const parClasse = REMPLACANTS_CLASSE[classe];
  return (parClasse && simId in parClasse ? parClasse[simId] : REMPLACANTS[simId]) ?? null;
};

/** Anciennes activités de SVT (6e, 5e) et de physique-chimie (4e, 3e) (/laboratoire/activites/<id>) remplacées par un atelier (next.config.mjs). */
export const ACTIVITES_REMPLACEES = {
  'tri-categories': 'inventaire-milieu-6e',
  'cle-determination': 'boite-choix-6e',
  'experience-amidon': 'amidon-feuille-6e',
  microscope: 'cellules-microscope-6e',
  germination: 'germination-6e',
  'ordre-etapes': 'paludisme-quartier-6e',
  'aliments-labo': 'besoins-organisme-5e',
  'test-co2': 'respiration-animaux-5e',
  'sol-labo': 'sols-5e',
  'roches-labo': 'roches-sedimentaires-5e',
  'masse-volumique': 'masse-volumique-4e',
  dynamometre: 'poids-dynamometre-4e',
  'circuit-labo': 'circuit-courant-4e',
  'optique-labo': 'reflexion-refraction-4e',
  'separation-labo': 'separation-melanges-4e',
  'chimie-labo': 'reaction-chimique-4e',
  'caracteristique-dipole': 'loi-ohm-3e',
  'labo-3e': 'banc-lentilles-3e',
};
