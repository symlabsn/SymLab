// Atelier « maquette d'érosion » (SVT 6e, L12) : roches sous la pluie, végétation, vent, défi,
// lien depuis la leçon. Valeurs : tests/unit/labo-erosion.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/erosion-paysage-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};

test.use({ reducedMotion: 'reduce' });

test('mode guidé : roches, végétation, vent', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants']) await page.locator(`[data-materiel="${m}"]`).click();
  await page.locator('[data-geste="averses-5"]').click();
  await page.locator('[data-geste="averses-5"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="bande-A"] output')).toHaveText('9,7 cm');
  await expect(page.locator('[data-mesure="bande-C"] output')).toHaveText('4 cm');
  await expect(page.locator('[data-mesure="bande-D"] output')).toHaveText('9,1 cm');
  await enregistrer(page, testInfo);
  await page.locator('[data-geste="recommencer"]').click();
  for (let i = 0; i < 3; i++) await page.locator('[data-geste="vent"]').click();
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-mesure="dune"] output')).not.toHaveText('0 cm');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : une dune de 3 cm', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Une dune de 3 cm' }).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="A-roche"]').selectOption('sable');
  await page.locator('[data-reglage="B-roche"]').selectOption('sable');
  await page.locator('[data-reglage="D-vegetation"]').uncheck();
  for (let i = 0; i < 3; i++) await page.locator('[data-geste="vent"]').click();
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : dune de');
});

test('la leçon L12 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l12-les-elements-du-paysage-et-la-diversite-des-paysages');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
