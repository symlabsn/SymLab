// Atelier « partage décimal » (Maths 6e, A6) : protocole guidé complet, défi, lien depuis le
// chapitre. Les parts et restes viennent du modèle (tests/unit/labo-partage.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/division-decimaux-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function faire(page, col, quoi) {
  await geste(page, `col-${col}`);
  await geste(page, quoi);
}
async function preparer(page, testInfo, nombre, parts) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="nombre"]').fill(nombre);
  await page.locator('[data-reglage="parts"]').fill(String(parts));
  await geste(page, 'nouveau-partage');
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const part = (page) => page.locator('[data-mesure="part"] output');
const reste = (page) => page.locator('[data-mesure="reste"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : 7,5 : 3, 10 : 4 et 1 : 3', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['blocs-base-dix', 'assiettes-partage']) await page.locator(`[data-materiel="${m}"]`).click();
  await faire(page, 'unites', 'distribuer');
  await faire(page, 'unites', 'casser');
  await faire(page, 'dixiemes', 'distribuer');
  await onglet(page, testInfo, 'Mesures');
  await expect(part(page)).toHaveText('2,5');
  await expect(reste(page)).toHaveText('0');
  await enregistrer(page, testInfo);
  await preparer(page, testInfo, '10', 4);
  await faire(page, 'dizaines', 'casser');
  await faire(page, 'unites', 'distribuer');
  await faire(page, 'unites', 'casser');
  await faire(page, 'unites', 'casser');
  await faire(page, 'dixiemes', 'distribuer');
  await onglet(page, testInfo, 'Mesures');
  await expect(part(page)).toHaveText('2,5');
  await enregistrer(page, testInfo);
  await preparer(page, testInfo, '1', 3);
  await faire(page, 'unites', 'casser');
  await faire(page, 'dixiemes', 'distribuer');
  await faire(page, 'dixiemes', 'casser');
  await faire(page, 'centiemes', 'distribuer');
  await onglet(page, testInfo, 'Mesures');
  await expect(part(page)).toHaveText('0,33');
  await expect(reste(page)).toHaveText('0,01');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('1 partagé en 3 : chaque part a 3 dixièmes 3 centièmes (0,33), reste 0,01');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : division euclidienne de 17 par 5', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await preparer(page, testInfo, '17', 5);
  await faire(page, 'dizaines', 'casser');
  await faire(page, 'unites', 'distribuer');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('17 = 5 × 3 + 2');
});

test('le chapitre A6 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/a6-division-des-nombres-decimaux-arithmetiques');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
