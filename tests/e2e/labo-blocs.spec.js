// Ateliers « blocs décimaux » (Maths 6e, A1 à A3) : protocoles guidés complets, un défi, liens
// depuis les chapitres. Les valeurs viennent du modèle (tests/unit/labo-blocs.test.ts).
import { expect, test } from './fixtures';

const BASE = '/laboratoire/experiences/';
async function ouvrir(page, id) {
  await page.goto(BASE + id);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function poser(page, col, q) {
  await geste(page, `col-${col}`);
  for (let i = 0; i < q; i++) await geste(page, q > 0 ? 'plus' : 'moins');
}
async function retirer(page, col, q) {
  await geste(page, `col-${col}`);
  for (let i = 0; i < q; i++) await geste(page, 'moins');
}
async function action(page, col, quoi) {
  await geste(page, `col-${col}`);
  await geste(page, quoi);
}
const nombre = (page) => page.locator('[data-mesure="nombre"] output');
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function materiel(page) {
  for (const m of ['tapis-numeration', 'blocs-base-dix']) await page.locator(`[data-materiel="${m}"]`).click();
}
async function fin(page, testInfo, n) {
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText(`${n} étape(s) sur ${n}`);
}

test.use({ reducedMotion: 'reduce' });

test('A1 : construire 2,35, casser un dixième, 0,5 = 0,50, 12,07', async ({ page }, testInfo) => {
  await ouvrir(page, 'decimaux-6e');
  await materiel(page);
  await poser(page, 'unites', 2);
  await poser(page, 'dixiemes', 3);
  await poser(page, 'centiemes', 5);
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('2,35');
  await enregistrer(page, testInfo);
  await action(page, 'dixiemes', 'casser');
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('à grouper');
  await enregistrer(page, testInfo);
  await geste(page, 'vider');
  await poser(page, 'dixiemes', 5);
  await enregistrer(page, testInfo);
  for (let i = 0; i < 5; i++) await action(page, 'dixiemes', 'casser');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('50 centièmes (50 blocs)');
  await geste(page, 'vider');
  await poser(page, 'dizaines', 1);
  await poser(page, 'unites', 2);
  await poser(page, 'centiemes', 7);
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('12,07');
  await enregistrer(page, testInfo);
  await fin(page, testInfo, 5);
});

test('A2 : 1,75 + 0,48 avec deux retenues, puis + 0,9', async ({ page }, testInfo) => {
  await ouvrir(page, 'addition-decimaux-6e');
  await materiel(page);
  await poser(page, 'dixiemes', 4);
  await poser(page, 'centiemes', 8);
  await enregistrer(page, testInfo);
  await action(page, 'centiemes', 'grouper');
  await action(page, 'dixiemes', 'grouper');
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('2,23');
  await enregistrer(page, testInfo);
  await poser(page, 'dixiemes', 9);
  await action(page, 'dixiemes', 'grouper');
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('3,13');
  await enregistrer(page, testInfo);
  await fin(page, testInfo, 4);
});

test('A3 : 3,2 − 1,45 en cassant, puis vérification', async ({ page }, testInfo) => {
  await ouvrir(page, 'soustraction-decimaux-6e');
  await materiel(page);
  await action(page, 'dixiemes', 'casser');
  await action(page, 'unites', 'casser');
  await retirer(page, 'centiemes', 5);
  await retirer(page, 'dixiemes', 4);
  await retirer(page, 'unites', 1);
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('1,75');
  await enregistrer(page, testInfo);
  await poser(page, 'unites', 1);
  await poser(page, 'dixiemes', 4);
  await poser(page, 'centiemes', 5);
  await action(page, 'centiemes', 'grouper');
  await action(page, 'dixiemes', 'grouper');
  await onglet(page, testInfo, 'Mesures');
  await expect(nombre(page)).toHaveText('3,2');
  await enregistrer(page, testInfo);
  await fin(page, testInfo, 4);
});

test('A1 défi : 0,25 avec 16 blocs', async ({ page }, testInfo) => {
  await ouvrir(page, 'decimaux-6e');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await poser(page, 'dixiemes', 2);
  await poser(page, 'centiemes', 5);
  await action(page, 'dixiemes', 'casser');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('1 dixième et 15 centièmes');
});

test('les chapitres A1, A2, A3 mènent aux ateliers', async ({ page }) => {
  for (const [ch, id] of [
    ['a1-nombres-decimaux-arithmetiques', 'decimaux-6e'],
    ['a2-addition-de-deux-nombres-decimaux-arithmetiques', 'addition-decimaux-6e'],
    ['a3-soustraction-de-deux-nombres-decimaux-arithmetiques', 'soustraction-decimaux-6e'],
  ]) {
    await page.goto(`/bibliotheque/6e/mathematiques/${ch}`);
    await expect(page.locator(`a[href="${BASE}${id}"]`).first()).toBeAttached();
  }
});
