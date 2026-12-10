// Atelier « microscope optique » (SVT 6e, L7) : mise au point, coloration, taille d'une cellule,
// comptage des levures, défi, lien depuis la leçon. Valeurs du modèle : tests/unit/labo-cellules.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/cellules-microscope-6e';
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
async function oignonNet(page, testInfo) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="lame"]').selectOption('oignon');
  for (let i = 0; i < 4; i++) await page.locator('[data-geste="macro-plus"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="nettete"] output')).toHaveText('nette');
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : net, coloré, taille, levures', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['microscope', 'lames', 'bleu-methylene']) await page.locator(`[data-materiel="${m}"]`).click();
  await oignonNet(page, testInfo);
  await enregistrer(page, testInfo);
  await page.locator('[data-geste="colorer"]').click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="objectif"]').selectOption('10');
  await page.locator('[data-reglage="compte-diametre"]').fill('6');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="taille"] output')).toHaveText('300 µm');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="objectif"]').selectOption('40');
  await page.locator('[data-geste="macro-plus"]').click();
  await expect(page.locator('.lb-pile-messages').filter({ hasText: 'vis micrométrique' })).toBeVisible();
  for (let i = 0; i < 6; i++) await page.locator('[data-geste="micro-plus"]').click();
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="lame"]').selectOption('levure');
  await page.locator('[data-reglage="objectif"]').selectOption('40');
  await page.locator('[data-reglage="compte-individus"]').fill('10');
  await page.locator('[data-reglage="compte-division"]').fill('3');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('levures');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : taille exacte', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await oignonNet(page, testInfo);
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="compte-diametre"]').fill('15');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('300 µm par cellule');
});

test('la leçon L7 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
