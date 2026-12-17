// Expérience « plantes sous cloche » (SVT 6e, leçon L4, fiche SV6-04) : protocole guidé complet
// (cache, potasse, capteurs de CO₂, tests à l'eau iodée), défi « sans eau », lien depuis la
// leçon. Les couleurs et les valeurs viennent du modèle (tests/unit/labo-amidon.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/amidon-feuille-6e';
const LECON = '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
async function onglet(page, testInfo, nom) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
}
async function regler(page, testInfo, id) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${id}"]`).click();
}
async function tester(page) {
  for (const e of ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee']) await geste(page, e);
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const zone = (page, z) => page.locator(`[data-mesure="feuille-en-test"] [data-zone="${z}"] strong`);

test.use({ reducedMotion: 'reduce' });

test('mode guidé : témoin A (cache) et cloche B privée de CO₂ par la potasse', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['plante-panachee', 'cloche-verre', 'potasse', 'capteur-co2']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'obscurite');
  await geste(page, 'feuille-A1');
  await geste(page, 'cache');
  await regler(page, testInfo, 'B-air-potasse');
  await expect(page.locator('[data-differences="1"]')).toContainText('l’air (CO₂)');
  await geste(page, 'lampes');
  await geste(page, 'h4');
  // Capteurs : le CO₂ baisse dans la cloche A et tombe presque à zéro dans la cloche B.
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="co2-A"]')).toContainText('227');
  await expect(page.locator('[data-mesure="co2-B"]')).toContainText('6');
  await geste(page, 'feuille-A1');
  await geste(page, 'prelever');
  await tester(page);
  await onglet(page, testInfo, 'Mesures');
  await expect(zone(page, 'verte-eclairee')).toHaveText('bleu-noir');
  await expect(zone(page, 'verte-cachee')).toContainText('brun-jaune');
  await expect(zone(page, 'blanche')).toContainText('brun-jaune');
  await enregistrer(page, testInfo);
  await geste(page, 'ranger');
  await geste(page, 'feuille-B1');
  await geste(page, 'prelever');
  await tester(page);
  await onglet(page, testInfo, 'Mesures');
  await expect(zone(page, 'verte-eclairee')).toContainText('brun-jaune');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('potasse (air privé de CO₂)');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('7 étape(s) sur 7');
});

test('défi : une plante au sol sec ne fabrique pas d’amidon', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Une plante sans eau' }).click();
  await geste(page, 'obscurite');
  await regler(page, testInfo, 'B-arrosage-seche');
  await geste(page, 'lampes');
  await geste(page, 'h4');
  for (const id of ['A2', 'B2']) {
    await geste(page, `feuille-${id}`);
    await geste(page, 'prelever');
    await tester(page);
    await enregistrer(page, testInfo);
    await geste(page, 'ranger');
  }
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('L’eau est nécessaire');
});

test('la leçon L4 mène à l’expérience', async ({ page }) => {
  await page.goto(LECON);
  const lien = page.locator(`a[href="${EXP}"]`).first();
  await expect(lien).toBeAttached();
});
