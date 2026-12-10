// Atelier « arbre de calcul » (Maths 6e, A7, organisation d'un calcul) : protocole guidé complet,
// défi, lien depuis le chapitre. Les priorités viennent du modèle (tests/unit/labo-calcul.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/organisation-calcul-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
/** Touche l'opération dont l'étiquette est « Effectuer a o b ». */
const op = (page, nom) => page.getByRole('button', { name: `Effectuer ${nom}` }).click();
async function choisir(page, testInfo, expr) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="expression"]').selectOption(expr);
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const resultat = (page) => page.locator('[data-mesure="resultat"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : priorités, parenthèses, parenthèses imbriquées', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['tableau-calcul', 'arbre-calcul']) await page.locator(`[data-materiel="${m}"]`).click();
  await op(page, '3 + 4');
  await expect(page.locator('.lb-pile-messages')).toContainText('prioritaires');
  await op(page, '4 × 5');
  await op(page, '3 + 20');
  await onglet(page, testInfo, 'Mesures');
  await expect(resultat(page)).toHaveText('23');
  await expect(page.locator('[data-mesure="erreurs"] output')).toHaveText('1');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '(3 + 4) × 5');
  await op(page, '3 + 4');
  await op(page, '7 × 5');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '2 × (10 − (3 + 4))');
  await op(page, '10 − (…)');
  await expect(page.locator('.lb-pile-messages')).toContainText('parenthèses');
  await op(page, '3 + 4');
  await op(page, '10 − 7');
  await op(page, '2 × 3');
  await onglet(page, testInfo, 'Mesures');
  await expect(resultat(page)).toHaveText('6');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('un produit');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : placer des parenthèses pour obtenir 33', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Placer des parenthèses' }).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="saisie"]').fill('(3 + 4) x 5 - 2');
  await page.locator('[data-geste="nouvelle-expression"]').click();
  await op(page, '3 + 4');
  await op(page, '7 × 5');
  await op(page, '35 − 2');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('(3 + 4) × 5 − 2 = 33');
});

test('le chapitre A7 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/a7-organisation-d-un-calcul');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
