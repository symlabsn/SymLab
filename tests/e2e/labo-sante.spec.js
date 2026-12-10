// Ateliers « quartier et santé » (SVT 6e, L9 paludisme, L10 ascaridiase, L11 choléra) : sans
// mesure, une mesure, toutes ; défis ; liens depuis les leçons. Tendances : tests/unit/labo-quartier.test.ts.
import { expect, test } from './fixtures';

const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function ouvrir(page, id) {
  await page.goto(`/laboratoire/experiences/${id}`);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
async function essai(page, testInfo, toutes, cochees, pas) {
  await page.locator('[data-geste="recommencer"]').click();
  await onglet(page, testInfo, 'Réglages');
  for (const id of toutes) await page.locator(`[data-reglage="${id}"]`).setChecked(cochees.includes(id));
  for (let i = 0; i < pas; i++) await page.locator('[data-geste="pas"]').click();
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
  return Number(await page.locator('[data-mesure="cas"] output').textContent());
}

test.use({ reducedMotion: 'reduce' });

test('paludisme : sans mesure, une mesure, toutes', async ({ page }, testInfo) => {
  await ouvrir(page, 'paludisme-quartier-6e');
  for (const m of ['quartier', 'moustiquaire', 'gite-larvaire', 'microscope']) await page.locator(`[data-materiel="${m}"]`).click();
  const ids = ['moustiquaires', 'eaux', 'soins'];
  const sans = await essai(page, testInfo, ids, [], 8);
  const moust = await essai(page, testInfo, ids, ['moustiquaires'], 8);
  await essai(page, testInfo, ids, ['eaux'], 8);
  const tout = await essai(page, testInfo, ids, ids, 8);
  expect(moust).toBeLessThan(sans);
  expect(tout).toBeLessThan(10);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('ascaridiase : soigner ne suffit pas (défi)', async ({ page }, testInfo) => {
  await ouvrir(page, 'ascaridiase-quartier-6e');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  const ids = ['latrines', 'mains', 'legumes', 'deparasitage'];
  await essai(page, testInfo, ids, ['deparasitage'], 12);
  await essai(page, testInfo, ids, ['latrines'], 12);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('avec le déparasitage seul contre');
});

test('choléra : une seule mesure (défi)', async ({ page }, testInfo) => {
  await ouvrir(page, 'cholera-quartier-6e');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  const cas = await essai(page, testInfo, ['eau', 'mains', 'latrines'], ['eau'], 14);
  expect(cas).toBeLessThan(5);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo');
});

test('les leçons L9, L10 et L11 mènent aux ateliers', async ({ page }) => {
  for (const [lecon, id] of [
    ['l9-le-paludisme', 'paludisme-quartier-6e'],
    ['l10-l-ascaridiase', 'ascaridiase-quartier-6e'],
    ['l11-le-cholera', 'cholera-quartier-6e'],
  ]) {
    await page.goto(`/bibliotheque/6e/svt/${lecon}`);
    await expect(page.locator(`a[href="/laboratoire/experiences/${id}"]`).first()).toBeAttached();
  }
});
