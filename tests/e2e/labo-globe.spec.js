// Atelier « latitude et longitude sur le globe » (Maths 6e, chapitre G9) : protocole guidé complet,
// placement au toucher sur le planisphère, défi « antipode », lien depuis le chapitre. Les
// coordonnées viennent du modèle (tests/unit/labo-globe.test.ts), jamais d'une valeur écrite dans la page.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/globe-6e';
const CHAPITRE = '/bibliotheque/6e/mathematiques/g9-reperage-sur-la-sphere';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const lecture = (page) => page.locator('[data-mesure="coordonnees"] output');
async function viser(page, testInfo, id) {
  await onglet(page, testInfo, 'Mesures');
  await page.locator(`[data-viser="${id}"]`).click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function placer(page, testInfo, lat, ns, lon, eo) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="latitude"]').fill(String(lat));
  await page.locator('[data-reglage="latitude-sens"]').selectOption(ns);
  await page.locator('[data-reglage="longitude"]').fill(String(lon));
  await page.locator('[data-reglage="longitude-sens"]').selectOption(eo);
  await geste(page, 'placer-coord');
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : repères, lecture de A, B, C et placement d’un point', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['globe-terrestre', 'curseur-coordonnees']) await page.locator(`[data-materiel="${m}"]`).click();
  for (const r of ['equateur', 'greenwich', 'poles', 'paralleles', 'meridiens']) await geste(page, r);
  await viser(page, testInfo, 'A');
  await expect(lecture(page)).toHaveText('45° N ; 60° E');
  await enregistrer(page, testInfo);
  await viser(page, testInfo, 'B');
  await expect(lecture(page)).toHaveText('30° S ; 75° O');
  await enregistrer(page, testInfo);
  await viser(page, testInfo, 'C');
  await expect(lecture(page)).toHaveText('0° ; 120° E');
  await enregistrer(page, testInfo);
  await placer(page, testInfo, 30, 'S', 45, 'E');
  await onglet(page, testInfo, 'Mesures');
  await expect(lecture(page)).toHaveText('30° S ; 45° E');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('point P : latitude 30° S ; longitude 45° E');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('2D : toucher le planisphère pose un point au multiple de 5° le plus proche', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await geste(page, 'placer');
  const carte = page.locator('[data-carte="planisphere"]');
  await carte.scrollIntoViewIfNeeded();
  const b = await carte.boundingBox();
  // Longitude 90° E, latitude 45° N, à un degré près.
  await carte.click({ position: { x: (b.width * (90 + 180 + 1)) / 360, y: (b.height * (90 - 45 + 1)) / 180 } });
  await onglet(page, testInfo, 'Mesures');
  await expect(lecture(page)).toHaveText('45° N ; 90° E');
});

test('défi : l’antipode du point près de Dakar', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await placer(page, testInfo, 15, 'N', 17, 'O');
  await placer(page, testInfo, 15, 'S', 163, 'E');
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('(15° S ; 163° E)');
});

test('le chapitre G9 mène à l’atelier', async ({ page }) => {
  await page.goto(CHAPITRE);
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
