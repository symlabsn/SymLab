// Ateliers « droite graduée » (Maths 6e, A4 et A9) : protocoles guidés complets, défis, liens depuis
// les chapitres. Les abscisses viennent du modèle (tests/unit/labo-droite.test.ts).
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
const lecture = (page) => page.locator('[data-mesure="curseur"] output');
/** Amène le curseur de `de` à `a` (en centièmes), avec les boutons. */
async function aller(page, de, a) {
  let r = a - de;
  for (const p of [100, 10, 1]) {
    while (Math.abs(r) >= p) {
      await geste(page, `curseur${r > 0 ? '+' : '-'}${p}`);
      r -= Math.sign(r) * p;
    }
  }
}
async function poser(page, id, de, a) {
  await page.locator(`[data-carte="${id}"]`).click();
  await aller(page, de, a);
  await geste(page, 'poser');
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function materiel(page) {
  for (const m of ['droite-graduee', 'cartes-nombres']) await page.locator(`[data-materiel="${m}"]`).click();
}

test.use({ reducedMotion: 'reduce' });

test('A4 : placer et ranger cinq décimaux avec la loupe', async ({ page }, testInfo) => {
  await ouvrir(page, 'rangement-decimaux-6e');
  await materiel(page);
  await poser(page, 'E', 0, 210);
  await poser(page, 'A', 210, 150);
  await geste(page, 'loupe');
  await poser(page, 'B', 150, 105);
  await poser(page, 'C', 105, 145);
  await poser(page, 'D', 145, 95);
  await onglet(page, testInfo, 'Mesures');
  await expect(lecture(page)).toHaveText('0,95');
  await expect(page.locator('[data-mesure="ordre"]')).toContainText('D, B, C, A, E');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('0,95 < 1,05 < 1,45 < 1,5 < 2,1');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('A4 : toucher la règle en 2D cale le curseur au dixième', async ({ page }, testInfo) => {
  await ouvrir(page, 'rangement-decimaux-6e');
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  const regle = page.locator('[data-regle="droite"]');
  await regle.scrollIntoViewIfNeeded();
  const b = await regle.boundingBox();
  // Règle de 0 à 3 sur 380 unités (marge de 6) : 1,2 + un demi-centième.
  await regle.click({ position: { x: ((6 + (380 * 1.21) / 3) / 392) * b.width, y: b.height / 2 } });
  await onglet(page, testInfo, 'Mesures');
  await expect(lecture(page)).toHaveText('1,2');
});

test('A9 : relatifs rangés, puis défi de l’opposé', async ({ page }, testInfo) => {
  await ouvrir(page, 'relatifs-6e');
  await materiel(page);
  await poser(page, 'B', 0, 150);
  await poser(page, 'D', 150, 300);
  await poser(page, 'A', 300, -250);
  await poser(page, 'C', -250, -50);
  await poser(page, 'E', -50, -400);
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('−4 < −2,5 < −0,5 < 1,5 < 3');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await aller(page, 0, 250);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('l’opposé de −2,5 est 2,5');
});

test('les chapitres A4 et A9 mènent aux ateliers', async ({ page }) => {
  for (const [ch, id] of [
    ['a4-rangement-des-nombres-decimaux-arithmetiques', 'rangement-decimaux-6e'],
    ['a9-nombres-decimaux-relatifs', 'relatifs-6e'],
  ]) {
    await page.goto(`/bibliotheque/6e/mathematiques/${ch}`);
    await expect(page.locator(`a[href="${BASE}${id}"]`).first()).toBeAttached();
  }
});
