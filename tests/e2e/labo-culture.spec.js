// Atelier « bacs de culture » (SVT 6e, L5) : témoin, un facteur à la fois, suivi sur 8 semaines,
// défi, lien depuis la leçon. Les valeurs exactes sont vérifiées dans tests/unit/labo-culture.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/bacs-culture-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function preparer(page, testInfo) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="B-sol"]').selectOption('compost');
  await page.locator('[data-reglage="C-arrosage"]').selectOption('1');
  await page.locator('[data-reglage="D-arrosage"]').selectOption('3');
}
async function enregistrerA(page, testInfo, semaine) {
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="semaine"] output')).toHaveText(`${semaine} sem.`);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : témoin, compost, arrosage, suivi', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['bacs-culture', 'arrosoir', 'compost', 'regle-plants']) await page.locator(`[data-materiel="${m}"]`).click();
  await preparer(page, testInfo);
  for (const w of [2, 4, 6, 8]) {
    await page.locator('[data-geste="semaines-2"]').click();
    await enregistrerA(page, testInfo, w);
  }
  await expect(page.locator('[data-reglage="A-sol"]')).toBeDisabled();
  await expect(page.locator('#lb-tableau')).toContainText('8');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : le meilleur bac', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await preparer(page, testInfo);
  for (let i = 0; i < 4; i++) await page.locator('[data-geste="semaines-2"]').click();
  await enregistrerA(page, testInfo, 8);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : bac B');
});

test('la leçon L5 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l5-amelioration-de-la-production-d-aliments-par-les-animaux-et-les-vegetaux-chlo');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
