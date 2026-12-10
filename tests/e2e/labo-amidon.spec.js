// Expérience « amidon d'une feuille éclairée » (SVT 6e, leçon L4) : protocole guidé complet,
// défi « sans placard », lien depuis la leçon. Les couleurs viennent du modèle
// (tests/unit/labo-amidon.test.ts), jamais d'une valeur écrite dans la page.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/amidon-feuille-6e';
const LECON = '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
async function test_iode(page) {
  for (const e of ['eau-bouillante', 'alcool', 'rincage', 'eau-iodee']) await geste(page, e);
}
async function enregistrer(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const zone = (page, z) => page.locator(`[data-mesure="feuille-en-test"] [data-zone="${z}"] strong`);

test.use({ reducedMotion: 'reduce' });

test('mode guidé : la partie verte éclairée seule devient bleu-noir', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['plante-panachee', 'lampe-eclairage', 'cache-aluminium', 'bain-alcool', 'eau-iodee']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'obscurite');
  await geste(page, 'feuille-F1');
  await geste(page, 'cache');
  await geste(page, 'lampe');
  await geste(page, 'h4');
  await geste(page, 'prelever');
  // Eau bouillante, alcool chaud, rinçage, eau iodée.
  await test_iode(page);
  await expect(zone(page, 'verte-eclairee')).toHaveText('bleu-noir');
  await expect(zone(page, 'verte-cachee')).toContainText('brun-jaune');
  await expect(zone(page, 'blanche')).toContainText('brun-jaune');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('48 h d’obscurité ; cache ; 4 h de lumière');
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await expect(page.locator('.lb-progression')).toContainText('8 étape(s) sur 8');
});

test('défi : sans placard, la partie cachée contient déjà de l’amidon', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await geste(page, 'feuille-F2');
  await geste(page, 'cache');
  await geste(page, 'lampe');
  await geste(page, 'h4');
  await geste(page, 'prelever');
  await test_iode(page);
  await expect(zone(page, 'verte-cachee')).toHaveText('bleu-noir');
  await enregistrer(page, testInfo);
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Guide' }).click();
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('amidon fabriqué avant l’expérience');
});

test('la leçon L4 mène à l’expérience', async ({ page }) => {
  await page.goto(LECON);
  const lien = page.locator(`a[href="${EXP}"]`).first();
  await expect(lien).toBeAttached();
});
