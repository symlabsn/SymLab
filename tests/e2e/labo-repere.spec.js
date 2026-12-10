// Atelier « repère du plan » (Maths 6e, A10) : protocole guidé complet, défi, lien depuis le
// chapitre. Les coordonnées viennent du modèle (tests/unit/labo-repere.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/repere-plan-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function placer(page, testInfo, nom, x, y) {
  await page.locator(`[data-geste="point-${nom}"]`).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="x"]').fill(x);
  await page.locator('[data-reglage="y"]').fill(y);
  await page.locator('[data-geste="placer-coord"]').click();
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const lecture = (page) => page.locator('[data-mesure="point"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : quatre points dont un sur l’axe', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['repere-plan', 'epingles']) await page.locator(`[data-materiel="${m}"]`).click();
  await placer(page, testInfo, 'A', '3', '2');
  await expect(lecture(page)).toHaveText('A(3 ; 2)');
  await placer(page, testInfo, 'B', '-4', '1');
  await placer(page, testInfo, 'C', '−2', '−3');
  await expect(lecture(page)).toHaveText('C(−2 ; −3)');
  await placer(page, testInfo, 'D', '0', '4');
  await expect(page.locator('[data-mesure="point"]')).toContainText('sur l’axe des ordonnées');
  await expect(page.locator('#lb-tableau')).toContainText('en bas à gauche');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('placer en touchant le quadrillage (vue 2D)', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  const carte = page.locator('[data-carte="repere"]');
  await carte.scrollIntoViewIfNeeded();
  const b = await carte.boundingBox();
  // 372 unités de côté, marge 30, 26 par carreau : le point (2 ; −1) est en (238 ; 212).
  await carte.click({ position: { x: (238 / 372) * b.width, y: (212 / 372) * b.height } });
  await onglet(page, testInfo, 'Mesures');
  await expect(lecture(page)).toHaveText('A(2 ; −1)');
});

test('défi : le quatrième sommet du rectangle', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await placer(page, testInfo, 'D', '3', '-3');
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('D(3 ; −3)');
});

test('le chapitre A10 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/a10-reperage-sur-la-droite-et-le-plan');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
