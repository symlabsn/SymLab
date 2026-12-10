// Atelier « boîte à choix » (SVT 6e, L2) : témoin, un facteur à la fois, défi, lien depuis la leçon.
// Les effectifs sont tirés au hasard par le modèle (tests/unit/labo-choix.test.ts) : on ne vérifie
// ici que des sommes et la forme des résultats.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/boite-choix-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function regler(page, testInfo, ids) {
  await onglet(page, testInfo, 'Réglages');
  for (const id of ids) await page.locator(`[data-reglage="${id}"]`).click();
}
async function essai(page, testInfo) {
  await page.locator('[data-geste="attendre-5"]').click();
  await page.locator('[data-geste="attendre-5"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="temps"] output')).toHaveText('10 min');
  const a = Number(await page.locator('[data-mesure="A"] output').textContent());
  const b = Number(await page.locator('[data-mesure="B"] output').textContent());
  expect(a + b).toBe(20);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
  return a;
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : témoin, humidité, lumière', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['boite-choix', 'cloportes', 'papier-humide', 'cache-carton']) await page.locator(`[data-materiel="${m}"]`).click();
  await essai(page, testInfo);
  await regler(page, testInfo, ['A-humide']);
  const humide = await essai(page, testInfo);
  expect(humide).toBeGreaterThanOrEqual(12);
  await regler(page, testInfo, ['A-sec', 'A-sombre']);
  await essai(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('sec et sombre');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : presque tous du même côté', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await regler(page, testInfo, ['A-humide', 'A-sombre']);
  await essai(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('humide et sombre');
});

test('la leçon L2 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
