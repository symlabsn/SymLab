// Mini-ferme (SVT 6e, leçon L5, fiche SV6-05) : protocole guidé (témoin, une pratique par
// parcelle, embouche), ligne du temps jusqu'à la récolte et tableau comparatif des rendements ;
// défi de la Tabaski ; lien depuis la leçon. Valeurs de contrôle : tests/unit/labo-culture.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/bacs-culture-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function preparer(page, testInfo, reglages) {
  await onglet(page, testInfo, 'Réglages');
  for (const r of reglages) await page.locator(`[data-reglage="${r}"]`).click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function semaines(page, n) {
  for (let i = 0; i < n; i++) await geste(page, 'semaine');
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : parcelles comparées au témoin, embouche, récolte et rendements', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['parcelles-mil', 'goutte-a-goutte', 'compost', 'moutons-embouche', 'bascule-betail']) await page.locator(`[data-materiel="${m}"]`).click();
  await preparer(page, testInfo, ['B-fumure-compost', 'C-eau-goutte', 'D-lumiere-ombre', 'E2-alimentation-ration']);
  await expect(page.locator('[data-avertissements="0"]')).toBeVisible();
  await semaines(page, 4);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="parcelle-A"]')).toContainText('45,1');
  await expect(page.locator('[data-mesure="parcelle-B"]')).toContainText('52,8');
  await enregistrer(page, testInfo);
  await semaines(page, 4);
  await expect(page.locator('.cu-frise')).toHaveAttribute('data-semaine', '8');
  await enregistrer(page, testInfo);
  await semaines(page, 4);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="enclos-2"]')).toContainText('37,3');
  await geste(page, 'recolter');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-rendement="B"]')).toContainText('1 080 kg/ha');
  await expect(page.locator('[data-rendement="D"]')).toContainText('380 kg/ha');
  await expect(page.locator('[data-rendement="B"]')).toContainText('+42 %');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Réglages');
  await expect(page.locator('[data-reglage="A-eau-aucun"]')).toBeDisabled();
  await onglet(page, testInfo, 'Analyse');
  await expect(page.locator('#lb-tableau')).toContainText('1 080 kg/ha');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : des moutons prêts pour la Tabaski', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Prêt pour la Tabaski' }).click();
  await preparer(page, testInfo, ['E2-alimentation-ration']);
  await geste(page, 'lancer');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="semaine"]')).toContainText('sem. 12');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : enclos 2');
});

test('la leçon L5 mène à la mini-ferme', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l5-amelioration-de-la-production-d-aliments-par-les-animaux-et-les-vegetaux-chlo');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
