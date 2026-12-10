// Atelier « rectangle produit » (Maths 6e, A5) : protocole guidé complet, défi, lien depuis le
// chapitre. Les comptes de pièces viennent du modèle (tests/unit/labo-produit.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/multiplication-decimaux-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function regler(page, testInfo, L, l) {
  await onglet(page, testInfo, 'Réglages');
  for (const [k, v] of [['L', L], ['l', l]]) {
    const champ = page.locator(`[data-reglage="dim-${k}"]`);
    await champ.fill(v);
    await champ.press('Enter');
  }
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const compte = (page, id) => page.locator(`[data-mesure="${id}"] output`);

test.use({ reducedMotion: 'reduce' });

test('mode guidé : 3 × 1,4, 2,3 × 1,2 et 0,5 × 0,4', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['cadre-multiplication', 'pieces-multiplication']) await page.locator(`[data-materiel="${m}"]`).click();
  await page.locator('[data-geste="decouper"]').click();
  await regler(page, testInfo, '3', '1,4');
  await onglet(page, testInfo, 'Mesures');
  await expect(compte(page, 'plaques')).toHaveText('3');
  await expect(compte(page, 'barres')).toHaveText('12');
  await enregistrer(page, testInfo);
  await regler(page, testInfo, '2,3', '1,2');
  await onglet(page, testInfo, 'Mesures');
  await expect(compte(page, 'barres')).toHaveText('7');
  await expect(compte(page, 'carres')).toHaveText('6');
  await enregistrer(page, testInfo);
  await regler(page, testInfo, '0,5', '0,4');
  await onglet(page, testInfo, 'Mesures');
  await expect(compte(page, 'carres')).toHaveText('20');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('rectangle 0,5 × 0,4 : 0 plaque(s), 0 barre(s), 20 petit(s) carré(s)');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : un produit égal à 6', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await page.locator('[data-geste="decouper"]').click();
  await regler(page, testInfo, '2,5', '2,4');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('2,5 × 2,4 = 6');
});

test('le chapitre A5 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/a5-multiplication-de-nombres-decimaux-arithmetiques');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
