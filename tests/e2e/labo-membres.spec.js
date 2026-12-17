// Courir, voler, nager (SVT 6e, leçon L6, fiche SV6-06) : protocole guidé (matériel, couches
// d'anatomie, essais chronométrés dans chaque milieu, changements de milieu, tableau
// d'adaptation) ; défi de la foulée ; lien depuis la leçon. Valeurs de contrôle :
// tests/unit/labo-membres.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/membres-deplacement-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function regler(page, testInfo, reglages) {
  await onglet(page, testInfo, 'Réglages');
  for (const r of reglages) await page.locator(`[data-reglage="${r}"]`).click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
/** Met un animal en mouvement dans un milieu, chronomètre (instantané en mouvement réduit), enregistre. */
async function essai(page, testInfo, reglages) {
  await regler(page, testInfo, reglages);
  await geste(page, 'chronometrer');
  await expect(page.locator('[data-chrono="fini"]')).toBeVisible();
  await enregistrer(page, testInfo);
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : couches, essais dans les trois milieux, changements de milieu et tableau', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['modele-cheval', 'modele-pigeon', 'modele-tilapia', 'piste-essais', 'chronometre-piste', 'calques-anatomie']) await page.locator(`[data-materiel="${m}"]`).click();
  await regler(page, testInfo, ['couche-locomoteur', 'animal-pigeon', 'couche-squelette', 'animal-tilapia', 'couche-entier']);

  await essai(page, testInfo, ['animal-cheval', 'allure-galop']);
  await expect(page.locator('[data-mesure="temps"]')).toContainText('8,3 s');
  await expect(page.locator('[data-mesure="vitesse"]')).toContainText('43,4 km/h');
  await expect(page.locator('[data-mesure="par-cycle"]')).toContainText('6,06 m');
  await essai(page, testInfo, ['animal-pigeon', 'allure-battu']);
  await essai(page, testInfo, ['animal-tilapia', 'allure-rapide']);
  await expect(page.locator('[data-vitesse="tilapia-eau"]')).toContainText('4,3 km/h');

  await essai(page, testInfo, ['animal-cheval', 'milieu-eau', 'allure-nage']);
  await expect(page.locator('[data-vitesse="cheval-eau"]')).toContainText('4 km/h');
  await regler(page, testInfo, ['animal-tilapia', 'milieu-terre']);
  await expect(page.locator('[data-impossible="terre"]')).toContainText('branchies');
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-vitesse="tilapia-terre"]')).toContainText('impossible');

  await onglet(page, testInfo, 'Réglages');
  const reponses = { cheval: ['sabots', 'elance', 'poils'], pigeon: ['ailes', 'leger', 'plumes'], tilapia: ['nageoires', 'fusele', 'ecailles'] };
  for (const [id, valeurs] of Object.entries(reponses))
    for (const [k, champ] of ['organe', 'forme', 'revetement'].entries()) await page.locator(`[data-tableau="${id}-${champ}"]`).selectOption(valeurs[k]);
  await expect(page.locator('[data-tableau-bilan="9"]')).toBeVisible();

  await onglet(page, testInfo, 'Analyse');
  await expect(page.locator('#lb-tableau')).toContainText('43,4 km/h');
  await expect(page.locator('#lb-tableau')).toContainText('impossible');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : une foulée de plus de 5 m', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Une foulée de plus de 5 m' }).click();
  await essai(page, testInfo, ['animal-cheval', 'allure-trot']);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('plusieurs allures');
  await essai(page, testInfo, ['allure-galop']);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : au galop');
});

test('la leçon L6 mène à l’atelier « Courir, voler, nager »', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
