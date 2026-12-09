// Cartes du catalogue qui mènent aujourd'hui à « Simulation non trouvée » (décembre 2026) :
// la carte existe dans curriculum.js mais aucune fiche dans collegeData.js ou lyceeData.js.
// La recherche du site les laisse de côté. Le test de fumée (tests/e2e/fumee.spec.js) vérifie
// la liste dans les deux sens : une simulation ajoutée doit en sortir, une nouvelle carte sans
// fiche fait échouer le test.
export const SANS_FICHE = new Set([
  'intensite-courant-2nde', 'tension-electrique-2nde', 'aop-2nde', 'equilibre-solide-2nde',
  'reflexion-refraction-2nde', 'lentilles-2nde', 'concentration-2nde', 'dosage-2nde',
  'reaction-chimique-2nde', 'tableau-avancement-2nde', 'combustion-2nde', 'synthese-chimique-2nde',
  'body-effort', 'p1s-travail-puissance', 'p1s-energie-cinetique', 'p1s-energie-mecanique',
  'p1s-calorimetrie', 'p1s-champ-electrique', 'p1s-energie-electrostatique',
  'p1s-transferts-energie', 'p1s-condensateur', 'p1s-aop', 'p1s-ondes-mecaniques',
  'c1s-chimie-organique', 'c1s-alcenes-alcynes', 'c1s-composes-oxygenes', 'c1s-couple-redox',
  'c1s-classification-potentiels', 'c1s-reactions-redox', 'c1s-voie-seche',
  'c1s-chimie-industrielle', 'enzymatic-catalysis', 'greenhouse-effect',
]);
