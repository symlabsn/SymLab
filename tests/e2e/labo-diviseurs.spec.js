// Atelier « jetons et carrelage » (Maths 5e, A2, multiples et diviseurs) : protocole guidé complet,
// défi, lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-diviseurs.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/diviseurs-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function regler(page, testInfo, k, v) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${k}"]`).fill(String(v));
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : rectangles de 24, reste, nombre premier, plus grand carreau', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await ouvrir(page);
  for (const m of ['jetons', 'sol-carrelage', 'carreaux-carres']) await page.locator(`[data-materiel="${m}"]`).click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="reste"] output')).toHaveText('4');
  for (const c of [1, 2, 3, 4, 6, 8, 12, 24]) {
    await regler(page, testInfo, 'colonnes', c);
    await enregistrer(page, testInfo);
  }
  await regler(page, testInfo, 'n', 59);
  await regler(page, testInfo, 'colonnes', 7);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="lignes"] output')).toHaveText('8');
  await expect(page.locator('[data-mesure="reste"] output')).toHaveText('3');
  await enregistrer(page, testInfo);
  await regler(page, testInfo, 'n', 23);
  for (const c of [2, 3, 4, 5]) {
    await regler(page, testInfo, 'colonnes', c);
    await enregistrer(page, testInfo);
  }
  await page.locator('[data-geste="scene-carrelage"]').click();
  await regler(page, testInfo, 'c', 12);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="entiers"] output')).toHaveText('21');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('59 = 7 × 8 + 3');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : le carreleur économe', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Le carreleur économe' }).click();
  await page.locator('[data-geste="scene-carrelage"]').click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="sol"]').selectOption('1');
  await regler(page, testInfo, 'c', 10);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('il en existe de plus grands');
  await regler(page, testInfo, 'c', 30);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('30 cm, le PGCD');
});

test('le chapitre A2 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a2-multiples-et-diviseurs');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
