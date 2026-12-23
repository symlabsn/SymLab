// Atelier « Le prisme droit, du carton à l'emballage » (Maths 5e, G9).
// Valeurs : tests/unit/labo-prisme5.test.ts.
import { expect, test } from './fixtures';

const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).first().click();
const regler = async (page, testInfo, base, valeurs) => {
  await onglet(page, testInfo, 'Réglages');
  if (base) await page.locator(`[data-base="${base}"]`).click();
  for (const [id, v] of Object.entries(valeurs)) await page.locator(`[data-reglage="${id}"]`).fill(String(v));
};
const defi = async (page, testInfo, nom) => {
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: nom }).click();
};
const verifier = async (page, testInfo, texte) => {
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText(texte);
};

test.use({ reducedMotion: 'reduce' });
test.beforeEach(async ({ page }) => {
  await page.goto('/laboratoire/experiences/prisme-droit-5e');
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
});

test('prisme : parcours guidé complet', async ({ page }, testInfo) => {
  test.slow();
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  for (const m of ['prisme-carton', 'couches-cm3', 'patron-carton']) await page.locator(`[data-materiel="${m}"]`).click();
  // Le patron est ouvert : chaque face se touche et se classe (la première avec une erreur).
  const faces = [['base-1', 'base'], ['base-2', 'base'], ['face-1', 'laterale'], ['face-2', 'laterale'], ['face-3', 'laterale']];
  for (const [id, role] of faces) {
    await page.locator(`[data-face="${id}"]`).press('Enter');
    if (id === 'base-1') await page.locator('[data-role="laterale"]').click();
    await page.locator(`[data-role="${role}"]`).click();
    await expect(page.locator('[data-role]')).toHaveCount(0);
  }
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-mesure="volume"]')).toContainText('60 cm³');
  await expect(page.locator('[data-mesure="totale"]')).toContainText('132 cm²');
  await geste(page, 'deplier');
  await regler(page, testInfo, null, { h: 4 });
  for (let i = 0; i < 4; i++) await geste(page, 'couche');
  await enregistrer(page, testInfo);
  await regler(page, testInfo, 'hexagone', {});
  await enregistrer(page, testInfo);
  await geste(page, 'station-objet');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('prisme : les trois défis', async ({ page }, testInfo) => {
  test.slow();
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await defi(page, testInfo, /boîte de la vendeuse/);
  await regler(page, testInfo, 'rectangle', { a: 8, b: 6, h: 8 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, '384 cm³ avec 320 cm²');
  await defi(page, testInfo, /prisme mystère/);
  await regler(page, testInfo, 'triangle-rectangle', { a: 3, b: 4, h: 10 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'Bravo');
  await defi(page, testInfo, /Deux fois plus haut/);
  await regler(page, testInfo, 'losange', { a: 5, b: 4, h: 6 });
  await enregistrer(page, testInfo);
  await regler(page, testInfo, null, { h: 12 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'le volume double');
});

test('prisme : le patron et l’étal s’ouvrent en 3D', async ({ page }) => {
  await expect(page.locator('.lb-vue canvas')).toBeVisible();
  await geste(page, 'deplier');
  await expect(page.locator('.lb-vue')).toContainText('patron : 12 cm sur 16 cm');
  await geste(page, 'station-objet');
  await expect(page.locator('.lb-vue')).toContainText('g d’arachides');
});
