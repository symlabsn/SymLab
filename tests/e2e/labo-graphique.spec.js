// Atelier « du tableau au graphique » (Maths 5e, A6) : protocole guidé complet, défi, lien depuis
// le chapitre. Les valeurs viennent du modèle (tests/unit/labo-graphique.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/graphique-carre-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).click();
async function placer(page, testInfo, x, y) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="x"]').fill(x);
  await page.locator('[data-reglage="y"]').fill(y);
  await geste(page, 'placer');
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : tableau, unité, deux graphiques, comparaison', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await ouvrir(page);
  for (const m of ['plaque-carree', 'repere-gradue']) await page.locator(`[data-materiel="${m}"]`).click();
  await enregistrer(page, testInfo);
  for (let c = 2; c <= 5; c++) {
    await geste(page, 'cote-plus');
    await geste(page, 'cote-plus');
    await enregistrer(page, testInfo);
  }
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="aire"] output')).toContainText('25');
  await placer(page, testInfo, '5', '25');
  await expect(page.locator('.lb-pile-messages')).toContainText('sort du repère');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="pas-y"]').selectOption('5');
  for (const c of [1, 2, 3, 4, 5]) await placer(page, testInfo, String(c), String(c * c));
  await placer(page, testInfo, '2,5', '5');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="points"]')).toContainText('1 faux');
  await geste(page, 'grandeur-perimetre');
  for (const c of [1, 2, 3, 4, 5]) await placer(page, testInfo, String(c), String(4 * c));
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('25');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : un point entre deux', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Un point entre deux' }).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="pas-y"]').selectOption('2');
  await placer(page, testInfo, '3,5', '12,25');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('12,25');
});

test('le chapitre A6 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a6-representation-graphique-d-un-tableau-de-correspondance');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
