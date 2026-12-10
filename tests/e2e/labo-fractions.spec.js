// Atelier « bandes de fractions » (Maths 5e, A3) : protocole guidé complet, défi, lien depuis le
// chapitre. Les valeurs viennent du modèle (tests/unit/labo-fractions.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/fractions-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).click();
async function regler(page, testInfo, k, v) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${k}"]`).fill(String(v));
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : simplifier, comparer, additionner', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['bandes-fractions', 'cutter-fractions']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'regrouper-4');
  await expect(page.locator('.lb-pile-messages')).toContainText('4 doit diviser');
  await geste(page, 'regrouper-2');
  await geste(page, 'regrouper-3');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="a"] output')).toHaveText('2/3');
  await enregistrer(page, testInfo);
  await geste(page, 'somme');
  await expect(page.locator('.lb-pile-messages')).toContainText('même dénominateur');
  await geste(page, 'couper-4');
  await geste(page, 'bande-b');
  await geste(page, 'couper-3');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="comparaison"] output')).toHaveText('A < B');
  await enregistrer(page, testInfo);
  await geste(page, 'somme');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="resultat"] output')).toHaveText('17/12');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('A + B = 17/12');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : en vingtièmes', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'En vingtièmes' }).click();
  await regler(page, testInfo, 'a-d', 5);
  await regler(page, testInfo, 'a-n', 3);
  await regler(page, testInfo, 'b-d', 20);
  await regler(page, testInfo, 'b-n', 12);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('3/5 = 12/20');
});

test('le chapitre A3 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a3-fractions');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
