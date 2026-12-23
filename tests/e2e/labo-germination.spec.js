// Atelier « jardin expérimental » (SVT 6e, L8) : témoin et un facteur à la fois, graine ouverte,
// graine et bouture suivies au jardin, journal, récolte, défi, lien depuis la leçon.
// Valeurs : tests/unit/labo-germination.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/germination-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
async function serie(page, testInfo, reglages, jours) {
  await onglet(page, testInfo, 'Réglages');
  for (const r of reglages) await page.locator(`[data-reglage="${r}"]`).click();
  for (let i = 0; i < jours / 2; i++) await geste(page, 'jours-2');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="jour"] output')).toHaveText(`jour ${jours}`);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : conditions, lumière, graine ouverte, jardin', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page);
  for (const m of ['boites-petri', 'graines-niebe', 'refrigerateur', 'scalpel', 'bacs-vitres', 'bouture-manioc']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'station-germoir');
  await serie(page, testInfo, ['B-eau-sec', 'C-eau-noye', 'D-temperature-frigo'], 4);
  await expect(page.locator('[data-mesure="boite-B"] output')).toHaveText('0/10');
  await geste(page, 'recommencer');
  await serie(page, testInfo, ['B-lumiere-obscurite', 'C-etat-bouillies'], 4);
  await expect(page.locator('[data-mesure="boite-C"] output')).toHaveText('0/10');
  await geste(page, 'ouvrir-graine');
  await onglet(page, testInfo, 'Réglages');
  for (const p of ['tegument', 'cotyledons', 'radicule', 'tigelle', 'gemmule']) await page.locator(`.gm-ouverte [data-partie="${p}"]`).dispatchEvent('click');
  await expect(page.locator('.gm-ouverte')).toContainText('5/5');
  await geste(page, 'station-jardin');
  for (const n of [1, 2, 3, 3]) {
    for (let i = 0; i < n; i++) await geste(page, 'jardin-5');
    await geste(page, 'noter');
  }
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="jour-jardin"] output')).toHaveText('jour 45');
  await expect(page.locator('[data-mesure="bac-1"]')).toContainText('floraison');
  await expect(page.locator('[data-journal="4"]')).toBeVisible();
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('jardin : conditions verrouillées, lecture continue, récolte, nouvelle culture', async ({ page }, testInfo) => {
  await ouvrir(page);
  await geste(page, 'station-jardin');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="bac1-substrat-terreau"]').click();
  await expect(page.locator('[data-reglage="bac1-substrat-terreau"]')).toHaveAttribute('aria-checked', 'true');
  await geste(page, 'jardin-jour');
  await expect(page.locator('[data-reglage="bac1-substrat-sable"]')).toBeDisabled();
  await expect(page.locator('[data-geste="recolter"]')).toBeDisabled();
  await geste(page, 'lancer');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="jour-jardin"] output')).toHaveText('jour 70');
  await geste(page, 'recolter');
  await expect(page.locator('[data-mesure="bac-1"]')).toContainText('Récolte : environ');
  await geste(page, 'replanter');
  await expect(page.locator('[data-mesure="jour-jardin"] output')).toHaveText('jour 0');
});

test('vue 2D : bacs en coupe et graine à toucher', async ({ page }) => {
  await ouvrir(page);
  await page.getByRole('button', { name: /2D/ }).first().click();
  await geste(page, 'ouvrir-graine');
  await page.locator('.gm-plan-graine [data-partie="gemmule"]').dispatchEvent('click');
  await expect(page.locator('.gm-plan-graine')).toContainText('gemmule');
  await geste(page, 'station-jardin');
  for (let i = 0; i < 6; i++) await geste(page, 'jardin-5');
  await expect(page.locator('[data-bac="1"]')).toContainText('cm');
});

test('défi : plantules étiolées', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Plantules étiolées' }).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="B-lumiere-obscurite"]').click();
  for (let i = 0; i < 7; i++) await geste(page, 'jour');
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
