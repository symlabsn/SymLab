// Atelier « germination » (SVT 6e, L8) : témoin et un facteur à la fois, graine ouverte, défi,
// lien depuis la leçon. Valeurs : tests/unit/labo-germination.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/germination-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function serie(page, testInfo, reglages, jours) {
  await onglet(page, testInfo, 'Réglages');
  for (const [id, v] of reglages) await page.locator(`[data-reglage="${id}"]`).selectOption(v);
  for (let i = 0; i < jours / 2; i++) await page.locator('[data-geste="jours-2"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="jour"] output')).toHaveText(`jour ${jours}`);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : conditions, lumière, graine ouverte', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['boites-petri', 'graines-niebe', 'refrigerateur', 'scalpel']) await page.locator(`[data-materiel="${m}"]`).click();
  await serie(page, testInfo, [['B-eau', 'sec'], ['C-eau', 'noye'], ['D-temperature', 'frigo']], 4);
  await expect(page.locator('[data-mesure="boite-B"] output')).toHaveText('0/10');
  await page.locator('[data-geste="recommencer"]').click();
  await serie(page, testInfo, [['B-lumiere', 'obscurite'], ['C-etat', 'bouillies']], 4);
  await expect(page.locator('[data-mesure="boite-C"] output')).toHaveText('0/10');
  await page.locator('[data-geste="ouvrir-graine"]').click();
  await onglet(page, testInfo, 'Réglages');
  for (const p of ['tegument', 'cotyledons', 'radicule', 'tigelle', 'gemmule']) await page.locator(`[data-partie="${p}"]`).dispatchEvent('click');
  await expect(page.locator('.gm-ouverte')).toContainText('5/5');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : plantules étiolées', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Plantules étiolées' }).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="B-lumiere"]').selectOption('obscurite');
  for (let i = 0; i < 7; i++) await page.locator('[data-geste="jour"]').click();
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('à l’obscurité contre');
});

test('la leçon L8 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l8-comment-obtenir-une-nouvelle-plante');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
