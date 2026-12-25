// Test de fumée : chaque page du site s'ouvre sans planter,
// même quand tout ce qui vient d'un autre site (CDN, polices, images d'éclairage 3D) est
// inaccessible, comme hors connexion ou sur un réseau filtré. C'est le filet de sécurité
// avant de déplacer du code (monorepo, TypeScript, React 19) : une page cassée échoue ici.
//
// Il tourne sur le téléphone Android seulement (l'appareil le plus courant des élèves) :
// les autres projets n'apporteraient que du temps de CI.
import { simulationsCurriculum } from '../../src/app/simulations/curriculum.js';
import { EXPERIENCES_4E } from '../../src/lab-engine/experiences/registre-4e';
import { LAB_PAGES, expect, test } from './fixtures.js';

const ROUTES = [
  '/',
  ...EXPERIENCES_4E.flatMap((e) => [`/laboratoire/experiences/${e.id}`, `/laboratoire/experiences/${e.id}/fiche`]),
  '/bibliotheque',
  '/bibliotheque?cycle=lycee&classe=tle-s2&matiere=svt',
  '/bibliotheque?cycle=college&classe=4e&matiere=pc&vue=cours',
  '/bibliotheque?cycle=college&classe=3e&matiere=pc&tp=lentille',
  '/bibliotheque/6e/mathematiques',
  '/bibliotheque/6e/physique-chimie',
  '/bibliotheque/tle-s2/svt',
  '/bibliotheque/6e/mathematiques/a1-nombres-decimaux-arithmetiques',
  '/bibliotheque/6e/mathematiques/a6-division-des-nombres-decimaux-arithmetiques',
  '/bibliotheque/6e/mathematiques/g3-droites-perpendiculaires-et-droites-paralleles',
  '/bibliotheque/6e/mathematiques/g8-geometrie-dans-l-espace',
  '/bibliotheque/6e/mathematiques/g9-reperage-sur-la-sphere',
  '/bibliotheque/6e/svt',
  '/bibliotheque/6e/svt/l1-les-composantes-de-l-environnement',
  '/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants',
  '/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants/fiche',
  '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens',
  '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens/fiche',
  '/bibliotheque/6e/svt/l5-amelioration-de-la-production-d-aliments-par-les-animaux-et-les-vegetaux-chlo/fiche',
  '/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire',
  '/bibliotheque/6e/svt/l8-comment-obtenir-une-nouvelle-plante',
  '/bibliotheque/6e/svt/l9-le-paludisme',
  '/bibliotheque/6e/svt/l9-le-paludisme/fiche',
  '/bibliotheque/6e/svt/l11-le-cholera',
  '/bibliotheque/6e/svt/l12-les-elements-du-paysage-et-la-diversite-des-paysages',
  // Lot 4 : la 5e (maths, page PC sans programme en 5e, SVT et leurs fiches).
  '/bibliotheque/5e/mathematiques',
  '/bibliotheque/5e/mathematiques/a1-puissances-dans-d',
  '/bibliotheque/5e/mathematiques/a2-multiples-et-diviseurs',
  '/bibliotheque/5e/mathematiques/a3-fractions',
  '/bibliotheque/5e/mathematiques/a6-representation-graphique-d-un-tableau-de-correspondance',
  '/bibliotheque/5e/mathematiques/g1-symetrie-centrale',
  '/bibliotheque/5e/mathematiques/g5-trapeze',
  '/bibliotheque/5e/mathematiques/g9-geometrie-dans-l-espace',
  '/bibliotheque/5e/physique-chimie',
  '/bibliotheque/5e/svt',
  '/bibliotheque/5e/svt/l1-le-cadre-de-vie',
  '/bibliotheque/5e/svt/l3-l-alimentation-chez-les-animaux-adaptation-aux-differents-regimes',
  '/bibliotheque/5e/svt/l4-les-besoins-de-l-organisme-et-les-consequences-d-une-mauvaise-alimentation',
  '/bibliotheque/5e/svt/l4-les-besoins-de-l-organisme-et-les-consequences-d-une-mauvaise-alimentation/fiche',
  '/bibliotheque/5e/svt/l5-la-respiration-chez-les-animaux-adaptation-aux-differents-milieux',
  '/bibliotheque/5e/svt/l5-la-respiration-chez-les-animaux-adaptation-aux-differents-milieux/fiche',
  '/bibliotheque/5e/svt/l6-la-reproduction-chez-les-animaux-poule-vache-criquet',
  '/bibliotheque/5e/svt/l7-la-reproduction-chez-les-plantes-a-fleurs/fiche',
  '/bibliotheque/5e/svt/l8-la-reproduction-chez-les-plantes-sans-fleurs',
  '/bibliotheque/5e/svt/l9-les-sols-diversite-et-importance',
  '/bibliotheque/5e/svt/l9-les-sols-diversite-et-importance/fiche',
  '/bibliotheque/5e/svt/l10-la-genese-et-l-evolution-des-sols',
  '/bibliotheque/5e/svt/l11-origine-des-roches-sedimentaires',
  '/bibliotheque/5e/svt/l11-origine-des-roches-sedimentaires/fiche',
  '/bibliotheque/5e/svt/l12-importance-et-gestion-des-roches-sedimentaires',
  '/bibliotheque/5e/svt/l12-importance-et-gestion-des-roches-sedimentaires/fiche',
  // Lot 5 : la 4e (maths : 14 chapitres).
  '/bibliotheque/4e/mathematiques',
  '/bibliotheque/4e/mathematiques/a1-nombres-rationnels',
  '/bibliotheque/4e/mathematiques/a2-calcul-algebrique',
  '/bibliotheque/4e/mathematiques/a3-equations-a-une-inconnue',
  '/bibliotheque/4e/mathematiques/a4-inequations-et-systemes-de-deux-inequations-a-une-inconnue',
  '/bibliotheque/4e/mathematiques/a5-applications-lineaires',
  '/bibliotheque/4e/mathematiques/a6-statistique',
  '/bibliotheque/4e/mathematiques/g1-distance',
  '/bibliotheque/4e/mathematiques/g2-droites-des-milieux',
  '/bibliotheque/4e/mathematiques/g3-droites-remarquables-dans-un-triangle',
  '/bibliotheque/4e/mathematiques/g4-triangle-rectangle',
  '/bibliotheque/4e/mathematiques/g5-translations-et-vecteurs',
  '/bibliotheque/4e/mathematiques/g6-projection-orthogonale-dans-le-plan',
  '/bibliotheque/4e/mathematiques/g7-rotations-polygones-reguliers',
  '/bibliotheque/4e/mathematiques/g8-geometrie-dans-l-espace',
  // Lot 5 : physique-chimie 4e (12 chapitres, paillasses virtuelles).
  '/bibliotheque/4e/physique-chimie',
  '/bibliotheque/4e/physique-chimie/c1-melanges-et-corps-purs',
  '/bibliotheque/4e/physique-chimie/c2-structure-de-la-matiere',
  '/bibliotheque/4e/physique-chimie/c3-mole-et-grandeurs-molaires',
  '/bibliotheque/4e/physique-chimie/c4-reaction-chimique',
  '/bibliotheque/4e/physique-chimie/p1-introduction-aux-sciences-physiques',
  '/bibliotheque/4e/physique-chimie/p2-grandeurs-physiques-et-mesures',
  '/bibliotheque/4e/physique-chimie/p3-masse-masse-volumique-et-densite',
  '/bibliotheque/4e/physique-chimie/p4-poids-relation-entre-poids-et-masse',
  '/bibliotheque/4e/physique-chimie/p5-introduction-a-l-electricite-courant-intensite-et-tension',
  '/bibliotheque/4e/physique-chimie/p6-sources-et-recepteurs-de-lumiere',
  '/bibliotheque/4e/physique-chimie/p7-propagation-rectiligne-de-la-lumiere',
  '/bibliotheque/4e/physique-chimie/p8-reflexion-et-refraction-de-la-lumiere',
  '/bibliotheque/4e/physique-chimie/p5-introduction-a-l-electricite-courant-intensite-et-tension/fiche',
  '/bibliotheque/4e/physique-chimie/c4-reaction-chimique/fiche',
  // SVT 4e (13 leçons, décembre 2026).
  '/bibliotheque/4e/svt',
  '/bibliotheque/4e/svt/l1-les-ressources-naturelles-et-leur-gestion-durable',
  '/bibliotheque/4e/svt/l2-digestion-et-absorption-intestinale-chez-l-espece-humaine',
  '/bibliotheque/4e/svt/l3-le-sang-composition-et-maladies',
  '/bibliotheque/4e/svt/l4-la-circulation-et-le-role-du-sang',
  '/bibliotheque/4e/svt/l5-pression-arterielle-et-maladies-cardiovasculaires',
  '/bibliotheque/4e/svt/l6-la-puberte-et-le-role-des-organes-genitaux',
  '/bibliotheque/4e/svt/l7-de-la-fecondation-a-la-naissance',
  '/bibliotheque/4e/svt/l8-comment-eviter-la-grossesse',
  '/bibliotheque/4e/svt/l9-la-transmission-des-caracteres-hereditaires',
  '/bibliotheque/4e/svt/l10-la-contamination-par-les-micro-organismes',
  '/bibliotheque/4e/svt/l11-le-volcanisme',
  '/bibliotheque/4e/svt/l12-la-formation-des-roches-magmatiques',
  '/bibliotheque/4e/svt/l13-les-seismes-et-la-structure-du-globe-terrestre',
  '/bibliotheque/4e/svt/l13-les-seismes-et-la-structure-du-globe-terrestre/fiche',
  '/laboratoire',
  '/laboratoire/activites/microscope',
  '/laboratoire/activites/experience-amidon',
  '/laboratoire/activites/germination',
  '/laboratoire/activites/tri-categories',
  '/laboratoire/activites/ordre-etapes',
  '/laboratoire/activites/cle-determination',
  '/laboratoire/activites/test-co2',
  '/laboratoire/activites/sol-labo',
  '/laboratoire/activites/roches-labo',
  '/laboratoire/activites/aliments-labo',
  '/laboratoire/activites/masse-volumique',
  '/laboratoire/activites/dynamometre',
  '/laboratoire/activites/circuit-labo',
  '/laboratoire/activites/optique-labo',
  '/laboratoire/activites/separation-labo',
  '/laboratoire/activites/chimie-labo',
  '/maths',
  '/maths/visualisations/droite-graduee',
  '/maths/visualisations/tableau-numeration',
  '/maths/visualisations/operation-posee',
  '/maths/visualisations/division-posee',
  '/maths/visualisations/aire-multiplication',
  '/maths/visualisations/arbre-calcul',
  '/maths/visualisations/proportionnalite',
  '/maths/visualisations/repere-plan',
  '/maths/visualisations/planche-geometrie',
  '/maths/visualisations/solides',
  '/maths/visualisations/sphere-reperage',
  '/maths/visualisations/diviseurs',
  '/maths/visualisations/fractions',
  '/maths/visualisations/prisme-cylindre',
  '/maths/visualisations/identites',
  '/maths/visualisations/balance',
  '/maths/visualisations/intervalles',
  '/maths/visualisations/statistique',
  '/maths/visualisations/droites-plan',
  '/maths/visualisations/histogramme',
  '/maths/visualisations/cone-pyramide',
  '/enseignant',
  '/enseignant?vue=maquette',
  '/etablissements',
  '/tarifs',
  '/aide',
  '/espace',
  '/espace?vue=progres',
  '/recherche?q=pythagore',
  '/recherche?classe=6e&matiere=mathematiques&type=Chapitre',
  '/parents',
  '/admin',
  '/confidentialite',
  '/about',
  '/courses',
  '/simulations',
  '/programming',
  '/exams',
  '/exams/bfem-pc-blanc-2',
  '/exams/bac-s1-maths-blanc-5',
  '/exams/bac-svt-drepanocytose-famille',
  // Laboratoire virtuel (moteur SymLab) : expérience de référence de 3e et son chapitre P6.
  '/laboratoire/experiences/loi-ohm-3e',
  '/laboratoire/experiences/loi-ohm-3e/fiche',
  '/laboratoire/mes-experiences',
  '/laboratoire/experiences/perpendiculaires-6e',
  '/laboratoire/experiences/perpendiculaires-6e/fiche',
  '/laboratoire/experiences/amidon-feuille-6e',
  '/laboratoire/experiences/amidon-feuille-6e/fiche',
  '/laboratoire/experiences/inventaire-milieu-6e',
  '/laboratoire/experiences/inventaire-milieu-6e/fiche',
  '/laboratoire/experiences/boite-choix-6e',
  '/laboratoire/experiences/boite-choix-6e/fiche',
  '/laboratoire/experiences/reseau-alimentaire-6e',
  '/laboratoire/experiences/reseau-alimentaire-6e/fiche',
  '/laboratoire/experiences/bacs-culture-6e',
  '/laboratoire/experiences/bacs-culture-6e/fiche',
  '/laboratoire/experiences/membres-deplacement-6e',
  '/laboratoire/experiences/membres-deplacement-6e/fiche',
  '/laboratoire/experiences/anatomie-animale-6e',
  '/laboratoire/experiences/anatomie-animale-6e/fiche',
  '/laboratoire/experiences/cellules-microscope-6e',
  '/laboratoire/experiences/cellules-microscope-6e/fiche',
  '/laboratoire/experiences/germination-6e',
  '/laboratoire/experiences/germination-6e/fiche',
  '/laboratoire/experiences/paludisme-quartier-6e',
  '/laboratoire/experiences/paludisme-quartier-6e/fiche',
  '/laboratoire/experiences/ascaridiase-quartier-6e',
  '/laboratoire/experiences/ascaridiase-quartier-6e/fiche',
  '/laboratoire/experiences/cholera-quartier-6e',
  '/laboratoire/experiences/cholera-quartier-6e/fiche',
  '/laboratoire/experiences/erosion-paysage-6e',
  '/laboratoire/experiences/erosion-paysage-6e/fiche',
  '/laboratoire/experiences/cercle-6e',
  '/laboratoire/experiences/cercle-6e/fiche',
  '/laboratoire/experiences/symetrie-6e',
  '/laboratoire/experiences/symetrie-6e/fiche',
  '/laboratoire/experiences/angles-6e',
  '/laboratoire/experiences/angles-6e/fiche',
  '/laboratoire/experiences/polygones-6e',
  '/laboratoire/experiences/polygones-6e/fiche',
  '/laboratoire/experiences/alignement-6e',
  '/laboratoire/experiences/alignement-6e/fiche',
  '/laboratoire/experiences/pave-droit-6e',
  '/laboratoire/experiences/pave-droit-6e/fiche',
  '/laboratoire/experiences/globe-6e',
  '/laboratoire/experiences/globe-6e/fiche',
  '/laboratoire/experiences/aires-6e',
  '/laboratoire/experiences/aires-6e/fiche',
  '/laboratoire/experiences/decimaux-6e',
  '/laboratoire/experiences/decimaux-6e/fiche',
  '/laboratoire/experiences/addition-decimaux-6e',
  '/laboratoire/experiences/addition-decimaux-6e/fiche',
  '/laboratoire/experiences/soustraction-decimaux-6e',
  '/laboratoire/experiences/soustraction-decimaux-6e/fiche',
  '/laboratoire/experiences/rangement-decimaux-6e',
  '/laboratoire/experiences/rangement-decimaux-6e/fiche',
  '/laboratoire/experiences/relatifs-6e',
  '/laboratoire/experiences/relatifs-6e/fiche',
  '/laboratoire/experiences/multiplication-decimaux-6e',
  '/laboratoire/experiences/multiplication-decimaux-6e/fiche',
  '/laboratoire/experiences/division-decimaux-6e',
  '/laboratoire/experiences/division-decimaux-6e/fiche',
  '/laboratoire/experiences/proportionnalite-6e',
  '/laboratoire/experiences/proportionnalite-6e/fiche',
  '/laboratoire/experiences/organisation-calcul-6e',
  '/laboratoire/experiences/organisation-calcul-6e/fiche',
  '/laboratoire/experiences/puissances-grandeurs-5e',
  '/laboratoire/experiences/puissances-grandeurs-5e/fiche',
  '/laboratoire/experiences/puissances-5e',
  '/laboratoire/experiences/puissances-5e/fiche',
  '/laboratoire/experiences/diviseurs-5e',
  '/laboratoire/experiences/diviseurs-5e/fiche',
  '/laboratoire/experiences/fractions-5e',
  '/laboratoire/experiences/fractions-5e/fiche',
  '/laboratoire/experiences/trajet-echelle-5e',
  '/laboratoire/experiences/trajet-echelle-5e/fiche',
  '/laboratoire/experiences/sauts-relatifs-5e',
  '/laboratoire/experiences/sauts-relatifs-5e/fiche',
  '/laboratoire/experiences/cadre-de-vie-5e',
  '/laboratoire/experiences/cadre-de-vie-5e/fiche',
  '/laboratoire/experiences/bassin-versant-5e',
  '/laboratoire/experiences/bassin-versant-5e/fiche',
  '/laboratoire/experiences/regimes-alimentaires-5e',
  '/laboratoire/experiences/regimes-alimentaires-5e/fiche',
  '/laboratoire/experiences/besoins-organisme-5e',
  '/laboratoire/experiences/besoins-organisme-5e/fiche',
  '/laboratoire/experiences/respiration-animaux-5e',
  '/laboratoire/experiences/respiration-animaux-5e/fiche',
  '/laboratoire/experiences/reproduction-animaux-5e',
  '/laboratoire/experiences/reproduction-animaux-5e/fiche',
  '/laboratoire/experiences/reproduction-fleurs-5e',
  '/laboratoire/experiences/reproduction-fleurs-5e/fiche',
  '/laboratoire/experiences/cycle-fougere-5e',
  '/laboratoire/experiences/cycle-fougere-5e/fiche',
  '/laboratoire/experiences/sols-5e',
  '/laboratoire/experiences/sols-5e/fiche',
  '/laboratoire/experiences/genese-sol-5e',
  '/laboratoire/experiences/genese-sol-5e/fiche',
  '/laboratoire/experiences/roches-sedimentaires-5e',
  '/laboratoire/experiences/roches-sedimentaires-5e/fiche',
  '/laboratoire/experiences/carriere-5e',
  '/laboratoire/experiences/carriere-5e/fiche',
  '/laboratoire/experiences/graphique-carre-5e',
  '/laboratoire/experiences/graphique-carre-5e/fiche',
  '/laboratoire/experiences/repere-plan-6e',
  '/laboratoire/experiences/repere-plan-6e/fiche',
  '/laboratoire/activites/caracteristique-dipole',
  // 3e : 13 chapitres de maths, 11 de physique-chimie, 14 leçons de SVT (décembre 2026).
  '/bibliotheque/3e/mathematiques',
  '/bibliotheque/3e/mathematiques/a1-racine-carree',
  '/bibliotheque/3e/mathematiques/a2-equations-et-inequations-a-une-inconnue',
  '/bibliotheque/3e/mathematiques/a3-equations-et-systemes-d-equations-a-deux-inconnues',
  '/bibliotheque/3e/mathematiques/a4-inequations-et-systemes-d-inequations-a-deux-inconnues',
  '/bibliotheque/3e/mathematiques/a5-statistique',
  '/bibliotheque/3e/mathematiques/a6-applications-affines-et-applications-affines-par-intervalles',
  '/bibliotheque/3e/mathematiques/g1-theoreme-de-thales',
  '/bibliotheque/3e/mathematiques/g2-angles-inscrits',
  '/bibliotheque/3e/mathematiques/g3-relations-trigonometriques-dans-un-triangle-rectangle',
  '/bibliotheque/3e/mathematiques/g4-geometrie-dans-l-espace',
  '/bibliotheque/3e/mathematiques/g5-vecteurs',
  '/bibliotheque/3e/mathematiques/g6-reperage-dans-le-plan',
  '/bibliotheque/3e/mathematiques/g7-transformations-du-plan',
  '/bibliotheque/3e/physique-chimie',
  '/bibliotheque/3e/physique-chimie/c1-solutions-aqueuses',
  '/bibliotheque/3e/physique-chimie/c2-acides-et-bases',
  '/bibliotheque/3e/physique-chimie/c3-proprietes-chimiques-des-metaux-usuels',
  '/bibliotheque/3e/physique-chimie/c4-les-hydrocarbures',
  '/bibliotheque/3e/physique-chimie/p1-lentilles-minces',
  '/bibliotheque/3e/physique-chimie/p2-dispersion-de-la-lumiere-blanche',
  '/bibliotheque/3e/physique-chimie/p3-forces',
  '/bibliotheque/3e/physique-chimie/p4-travail-et-puissance-mecaniques',
  '/bibliotheque/3e/physique-chimie/p5-electrisation-par-frottement-le-courant-electrique',
  '/bibliotheque/3e/physique-chimie/p6-resistance-electrique',
  '/bibliotheque/3e/physique-chimie/p7-energie-et-rendement-transformations-d-energie',
  '/bibliotheque/3e/svt',
  '/bibliotheque/3e/svt/l1-le-fonctionnement-du-systeme-nerveux',
  '/bibliotheque/3e/svt/l10-aide-a-l-immunite',
  '/bibliotheque/3e/svt/l11-dysfonctionnement-du-systeme-immunitaire-cas-de-l-infection-au-vih-sida',
  '/bibliotheque/3e/svt/l12-la-tectonique-des-plaques',
  '/bibliotheque/3e/svt/l13-la-formation-des-roches-metamorphiques',
  '/bibliotheque/3e/svt/l14-le-cycle-des-roches',
  '/bibliotheque/3e/svt/l15-la-chronologie-en-geologie',
  '/bibliotheque/3e/svt/l2-etude-de-la-vision',
  '/bibliotheque/3e/svt/l4-phenomenes-energetiques-accompagnant-la-respiration',
  '/bibliotheque/3e/svt/l5-la-fermentation-un-autre-moyen-de-se-procurer-de-l-energie',
  '/bibliotheque/3e/svt/l6-le-role-du-rein-dans-l-excretion-urinaire-et-la-regulation-du-milieu-interieu',
  '/bibliotheque/3e/svt/l7-l-immunite-et-la-reponse-immunitaire',
  '/bibliotheque/3e/svt/l8-le-systeme-immunitaire',
  '/bibliotheque/3e/svt/l9-un-autre-exemple-de-specificite-immunologique-les-groupes-sanguins',
  '/bibliotheque/3e/physique-chimie/p6-resistance-electrique/fiche',
  '/bibliotheque/3e/svt/l4-phenomenes-energetiques-accompagnant-la-respiration/fiche',
  ...LAB_PAGES,
];

function catalogueIds(node, ids = new Set()) {
  if (Array.isArray(node)) node.forEach((n) => catalogueIds(n, ids));
  else if (node && typeof node === 'object') {
    if (Array.isArray(node.simulations)) node.simulations.forEach((s) => ids.add(s.id));
    Object.values(node).forEach((n) => catalogueIds(n, ids));
  }
  return ids;
}
const SIMULATION_IDS = [...catalogueIds(simulationsCurriculum)];


test.beforeEach(async ({ page, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'android', 'test de fumée : téléphone Android seulement');
  const origin = new URL(baseURL).origin;
  // Tout ce qui ne vient pas du site lui-même échoue, comme sans réseau extérieur.
  await page.route('**/*', (route) =>
    route.request().url().startsWith(origin) ? route.continue() : route.abort('internetdisconnected')
  );
});

// Erreur d'une ressource externe bloquée par ce test. Elle ne doit jamais faire planter la page
// (vérifié par « Application error ») ; elle est notée dans le rapport. Cas connu (décembre 2026) :
// les textes 3D de drei (<Text>) téléchargent leur police depuis un CDN et restent vides hors ligne.
const NETWORK_ERROR = /^(Failed to fetch|NetworkError|Load failed)/;

/** Ouvre la page et renvoie les erreurs JavaScript non rattrapées, hors erreurs réseau. */
async function open(page, url) {
  const errors = [];
  let networkErrors = 0;
  page.on('pageerror', (error) => {
    if (NETWORK_ERROR.test(error.message)) networkErrors += 1;
    else errors.push(error.message);
  });
  const response = await page.goto(url, { waitUntil: 'load' });
  expect(response?.status(), `statut HTTP de ${url}`).toBeLessThan(400);
  // Laisse le temps aux composants chargés après coup (3D, Python) de démarrer ou d'échouer.
  await page.waitForTimeout(1500);
  await expect(page.getByText('Application error', { exact: false })).toHaveCount(0);
  if (networkErrors) {
    test.info().annotations.push({ type: 'ressource externe', description: `${url} : ${networkErrors} téléchargement(s) externe(s) en échec` });
  }
  return errors;
}

test('le zoom reste permis sur téléphone (WCAG 1.4.4)', async ({ page }) => {
  await page.goto('/');
  const viewport = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(viewport).not.toMatch(/user-scalable\s*=\s*(no|0)/i);
  expect(viewport).not.toMatch(/maximum-scale\s*=\s*1(\.0)?\b/i);
});

test.describe('chaque page s’ouvre sans erreur', () => {
  for (const url of ROUTES) {
    test(`page ${url}`, async ({ page }) => {
      const errors = await open(page, url);
      expect(errors, `erreurs JavaScript sur ${url}`).toEqual([]);
    });
  }
});

// L'ancien moteur de simulation est retiré (décision du 2026-12-10) : son catalogue et ses pages
// renvoient au laboratoire virtuel, et aucune page ne doit plus y mener.
test('l’ancien catalogue de simulations renvoie au laboratoire', async ({ page }) => {
  for (const id of SIMULATION_IDS.slice(0, 3)) {
    await page.goto(`/simulations/${id}`);
    await expect(page).toHaveURL(/\/laboratoire$/);
  }
  for (const url of ['/', '/laboratoire', '/bibliotheque', '/maths', '/bibliotheque/6e/svt', '/bibliotheque/4e/physique-chimie']) {
    await page.goto(url);
    await expect(page.locator('a[href^="/simulations"]'), `lien vers l’ancien moteur sur ${url}`).toHaveCount(0);
  }
});
