// Atelier « Polygones » (maths 6e, chapitre G6) : triangle de côtés 5, 4 et 3 cm à la règle et au
// compas, contrôle des côtés et de l'angle droit ; défi du triangle équilatéral.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/polygones-6e';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const outil = (page, nom) => page.getByRole('radio', { name: nom, exact: true }).click();
const point = (page, nom) => page.locator(`[data-point="${nom}"]`).click();
async function feuille(page, x, y) {
  const svg = page.locator('svg.gf');
  await svg.scrollIntoViewIfNeeded();
  const m = await svg.evaluate((s) => {
    const c = s.getScreenCTM();
    return [c.a, c.d, c.e, c.f];
  });
  await page.mouse.click(m[2] + x * m[0], m[3] + y * m[1]);
}
const lecture = (page) => page.locator('[data-mesure="lecture"] .md-valeur');
async function enregistrer(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function compas(page, testInfo, rayon, centre) {
  await outil(page, 'Compas réglé');
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Réglages' }).click();
  await page.locator('[data-reglage="rayon-cible"]').fill(rayon);
  await point(page, centre);
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : triangle 5-4-3, rectangle en C', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const x of ['Compas réglé', 'Mesurer un angle']) await outil(page, x);
  await compas(page, testInfo, '4', 'A');
  await compas(page, testInfo, '3', 'B');
  await outil(page, 'Point');
  await feuille(page, 9.2, 6.1);
  await outil(page, 'Mesurer');
  await point(page, 'A');
  await point(page, 'C');
  await expect(lecture(page)).toContainText('4,0');
  await enregistrer(page, testInfo);
  await point(page, 'B');
  await point(page, 'C');
  await expect(lecture(page)).toContainText('3,0');
  await enregistrer(page, testInfo);
  await outil(page, 'Mesurer un angle');
  for (const p of ['A', 'C', 'B']) await point(page, p);
  await expect(lecture(page)).toContainText('90');
  await enregistrer(page, testInfo);
  await expect(page.locator('.lb-progression-note')).toHaveText('6 étape(s) sur 6');
});

test('défi : le triangle équilatéral', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await compas(page, testInfo, '5', 'A');
  await compas(page, testInfo, '5', 'B');
  await outil(page, 'Point');
  await feuille(page, 8.5, 8.5 - 4.33);
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('60°');
});
