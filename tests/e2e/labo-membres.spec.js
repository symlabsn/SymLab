// Atelier « membres et déplacement » (SVT 6e, L6) : mesures des membres, appuis, articulations,
// défi, lien depuis la leçon. Longueurs de contrôle dans tests/unit/labo-membres.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/membres-deplacement-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function etudier(page, testInfo, id, appui, attendu) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="animal"]').selectOption(id);
  if (appui) await page.locator('[data-reglage="appui"]').selectOption(appui);
  await page.locator('[data-geste="mesurer-anterieur"]').click();
  await page.locator('[data-geste="mesurer-posterieur"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="rapport"] output')).toHaveText(attendu);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : mesures, appuis, articulations', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['modeles-animaux', 'metre-ruban', 'loupe']) await page.locator(`[data-materiel="${m}"]`).click();
  await etudier(page, testInfo, 'cheval', 'onguligrade', '1,18');
  await etudier(page, testInfo, 'chien', 'digitigrade', '1,22');
  await etudier(page, testInfo, 'homme', 'plantigrade', '1,42');
  await page.locator('[data-geste="lever-patte"]').click();
  await expect(page.locator('#lb-tableau')).toContainText('onguligrade');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : trouve le sauteur', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await etudier(page, testInfo, 'grenouille', null, '3,22');
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : Grenouille');
});

test('la leçon L6 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
