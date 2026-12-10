// Atelier « Le cercle » (maths 6e, chapitre G2) : cercle au compas, rayon, diamètre, position de
// points ; défi du point à 3 cm de O et de A. Les lectures viennent du modèle géométrique.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/cercle-6e';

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
async function mesurer(page, testInfo, a, b, attendu) {
  await outil(page, 'Mesurer');
  await point(page, a);
  await point(page, b);
  await expect(lecture(page)).toContainText(attendu);
  await enregistrer(page, testInfo);
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : cercle, rayon, diamètre et position des points', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const n of ['Compas', 'Règle']) await outil(page, n);
  await outil(page, 'Compas');
  await point(page, 'O');
  await point(page, 'A');
  await expect(page.locator('[data-cercle]')).toHaveCount(1);
  await mesurer(page, testInfo, 'O', 'A', '3,0');
  // Diamètre : la droite (OA) recoupe le cercle en (3 ; 5,5).
  await outil(page, 'Règle');
  await point(page, 'O');
  await point(page, 'A');
  await outil(page, 'Point');
  await feuille(page, 3.05, 5.5);
  await mesurer(page, testInfo, 'A', 'B', '6,0');
  await mesurer(page, testInfo, 'O', 'M', '2,0');
  await mesurer(page, testInfo, 'O', 'N', '3,0');
  await mesurer(page, testInfo, 'O', 'P', '4,0');
  await expect(page.locator('.lb-progression-note')).toHaveText('6 étape(s) sur 6');
});

test('défi : un point à 3 cm de O et de A', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await outil(page, 'Compas');
  await point(page, 'O');
  await point(page, 'A');
  await point(page, 'A');
  await point(page, 'O');
  await outil(page, 'Point');
  // Intersection des deux cercles : (7,5 ; 5,5 − 3 × √3/2).
  await feuille(page, 7.5, 5.5 - 2.598);
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('sur les deux cercles');
});

test('le chapitre G2 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/g2-le-cercle');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
