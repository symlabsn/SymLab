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

/** Anciennes activités de SVT de 6e et de 5e (/laboratoire/activites/<id>) remplacées par un atelier (next.config.mjs). */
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
};
