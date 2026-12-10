// Atelier « Introduction à la géométrie » (maths 6e, chapitre G1) : droite (AB), points alignés,
// milieu de [AB] au compas réglé, point de (AB) hors de [AB] ; défi des six droites.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/alignement-6e';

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

test.use({ reducedMotion: 'reduce' });

test('mode guidé : droite, alignement, milieu et appartenance', async ({ page }, testInfo) => {
  await ouvrir(page);
  await outil(page, 'Règle');
  await point(page, 'A');
  await point(page, 'B');
  await point(page, 'A');
  await point(page, 'C');
  await outil(page, 'Mesurer');
  await point(page, 'A');
  await point(page, 'B');
  await expect(lecture(page)).toContainText('6,0');
  await outil(page, 'Compas réglé');
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Réglages' }).click();
  await page.locator('[data-reglage="rayon-cible"]').fill('3');
  await point(page, 'A');
  await outil(page, 'Point');
  await feuille(page, 5.4, 7.2);
  await outil(page, 'Mesurer');
  for (const [a, b] of [['A', 'E'], ['E', 'B']]) {
    await point(page, a);
    await point(page, b);
    await expect(lecture(page)).toContainText('3,0');
    await enregistrer(page, testInfo);
  }
  await outil(page, 'Point');
  await feuille(page, 1.8, 9.9);
  await expect(page.locator('.lb-progression-note')).toHaveText('6 étape(s) sur 6');
});

test('défi : six droites par quatre points', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await outil(page, 'Règle');
  for (const [a, b] of [['P', 'Q'], ['P', 'R'], ['P', 'S'], ['Q', 'R'], ['Q', 'S'], ['R', 'S']]) {
    await point(page, a);
    await point(page, b);
  }
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Six droites');
});
