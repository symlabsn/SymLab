// Atelier « remplissage d'un bidon » (Maths 6e, A8, proportionnalité) : protocole guidé complet,
// défi, lien depuis le chapitre. Les volumes viennent du modèle (tests/unit/labo-remplissage.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/proportionnalite-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function regler(page, testInfo, id, valeur) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${id}"]`).selectOption(String(valeur));
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const niveau = (page) => page.locator('[data-mesure="niveau"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : tableau temps-volume, double, eau au départ', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['robinet-debit', 'bidon-gradue', 'chronometre']) await page.locator(`[data-materiel="${m}"]`).click();
  for (const v of ['1,2 L', '2,4 L', '3,6 L']) {
    await geste(page, 'ouvrir-60');
    await onglet(page, testInfo, 'Mesures');
    await expect(niveau(page)).toHaveText(v);
    await enregistrer(page, testInfo);
  }
  await regler(page, testInfo, 'initial', 20);
  for (const v of ['3,2 L', '4,4 L', '5,6 L']) {
    await geste(page, 'ouvrir-60');
    await onglet(page, testInfo, 'Mesures');
    await expect(niveau(page)).toHaveText(v);
    await enregistrer(page, testInfo);
  }
  await expect(page.locator('#lb-tableau')).toContainText('5,6');
  await onglet(page, testInfo, 'Graphique');
  await page.getByRole('button', { name: /Modéliser/ }).click();
  await expect(page.getByText(/le volume est proportionnel au temps \(coefficient 1,2/)).toBeVisible();
  await expect(page.getByText(/ne passe pas par l’origine/)).toBeVisible();
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : exactement 10 litres', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await regler(page, testInfo, 'debit', 20);
  for (let i = 0; i < 5; i++) await geste(page, 'ouvrir-60');
  await onglet(page, testInfo, 'Mesures');
  await expect(niveau(page)).toHaveText('10 L');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('2 L/min pendant 5 min donne 10 L');
});

test('le chapitre A8 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/a8-proportionnalite');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
