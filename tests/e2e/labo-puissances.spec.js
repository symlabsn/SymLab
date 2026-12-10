// Atelier « puissances » (Maths 5e, A1) sur le moteur arbre de calcul v1.1 : protocole guidé
// complet, défi, lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-calcul.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/puissances-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const op = (page, nom) => page.getByRole('button', { name: `Effectuer ${nom}` }).click();
const puiss = (page, a, n) => page.getByRole('button', { name: `Calculer ${a} à la puissance ${n}` }).click();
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

test('mode guidé : puissance, priorité, carré d’une somme, puissance de 10', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['tableau-calcul', 'arbre-calcul']) await page.locator(`[data-materiel="${m}"]`).click();
  await puiss(page, '2', '5');
  await onglet(page, testInfo, 'Mesures');
  await expect(resultat(page)).toHaveText('32');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '3 × 2²');
  await op(page, '3 × 2');
  await expect(page.locator('.lb-pile-messages')).toContainText('puissances se calculent avant');
  await puiss(page, '2', '2');
  await op(page, '3 × 4');
  await onglet(page, testInfo, 'Mesures');
  await expect(resultat(page)).toHaveText('12');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '(3 × 2)²');
  await op(page, '3 × 2');
  await puiss(page, '6', '2');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '5² + 2²');
  await puiss(page, '5', '2');
  await puiss(page, '2', '2');
  await op(page, '25 + 4');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '(5 + 2)²');
  await op(page, '5 + 2');
  await puiss(page, '7', '2');
  await onglet(page, testInfo, 'Mesures');
  await expect(resultat(page)).toHaveText('49');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, '4,7 × 10³');
  await puiss(page, '10', '3');
  await op(page, '4,7 × 1000');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('une puissance');
  await expect(page.locator('#lb-tableau')).toContainText('4700');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : même base', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Même base' }).click();
  await choisir(page, testInfo, '2³ × 2²');
  await puiss(page, '2', '3');
  await puiss(page, '2', '2');
  await op(page, '8 × 4');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="saisie"]').fill('2^5');
  await page.locator('[data-geste="nouvelle-expression"]').click();
  await puiss(page, '2', '5');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Les exposants s’ajoutent');
});

test('le chapitre A1 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a1-puissances-dans-d');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
