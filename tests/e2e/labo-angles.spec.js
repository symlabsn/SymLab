// Atelier « Angles » (maths 6e, chapitre G5) : mesurer un angle au rapporteur, construire un
// angle de 50° et sa bissectrice ; défi de la somme des angles du triangle.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/angles-6e';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const outil = (page, nom) => page.getByRole('radio', { name: nom, exact: true }).click();
const point = (page, nom) => page.locator(`[data-point="${nom}"]`).click();
const lecture = (page) => page.locator('[data-mesure="lecture"] .md-valeur');
async function enregistrer(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function mesurerAngle(page, testInfo, a, o, b, attendu) {
  await outil(page, 'Mesurer un angle');
  for (const p of [a, o, b]) await point(page, p);
  await expect(lecture(page)).toHaveText(new RegExp(`^${attendu}\\s*°$`));
  await enregistrer(page, testInfo);
}
async function construire(page, testInfo, degres) {
  await outil(page, 'Construire un angle');
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Réglages' }).click();
  await page.locator('[data-reglage="angle-cible"]').fill(String(degres));
  await point(page, 'S');
  await point(page, 'T');
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : mesure, construction et bissectrice', async ({ page }, testInfo) => {
  await ouvrir(page);
  await mesurerAngle(page, testInfo, 'A', 'O', 'C', '125');
  await construire(page, testInfo, 50);
  // Les points construits prennent les noms libres suivants : B pour le côté à 50°.
  await mesurerAngle(page, testInfo, 'T', 'S', 'B', '50');
  await construire(page, testInfo, 25);
  await mesurerAngle(page, testInfo, 'D', 'S', 'B', '25');
  await expect(page.locator('.lb-progression-note')).toHaveText('6 étape(s) sur 6');
});

test('défi : la somme des angles du triangle', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await mesurerAngle(page, testInfo, 'E', 'D', 'F', '60');
  await mesurerAngle(page, testInfo, 'D', 'E', 'F', '45');
  await mesurerAngle(page, testInfo, 'D', 'F', 'E', '75');
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('= 180°');
});
