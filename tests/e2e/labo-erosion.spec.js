// Atelier « paysages et érosion » (SVT 6e, L12) : relevé de deux paysages, points de vue,
// transformations, comparaison, roches sous la pluie, végétation, vent, défis, lien depuis la leçon. Valeurs : tests/unit/labo-erosion.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/erosion-paysage-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};

test.use({ reducedMotion: 'reduce' });

const geste = (page, g) => page.locator(`[data-geste="${g}"]`).first().click();
const LITTORAL = { ocean: 'eau', plage: 'relief', dune: 'relief', filaos: 'vegetation', jardins: 'humain', village: 'humain' };
const VALLEE = { fleuve: 'eau', plaine: 'relief', typha: 'vegetation', rizieres: 'humain', canal: 'humain', barrage: 'humain' };
/** Relève des éléments depuis la fiche (onglet Réglages), avec les boutons posés sur la scène. */
async function relever(page, testInfo, l) {
  await onglet(page, testInfo, 'Réglages');
  for (const [id, c] of Object.entries(l)) {
    await page.locator(`[data-element-liste="${id}"]`).click();
    await page.locator(`[data-element="${id}"] [data-categorie="${c}"]`).click();
    await expect(page.locator(`[data-categorie="${c}"]`)).toHaveClass(/is-juste/);
  }
}

test('mode guidé : deux paysages, transformations, comparaison, puis érosion', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page);
  for (const m of ['diorama-paysages', 'carte-observation', 'bac-erosion', 'arrosoir', 'ventilateur', 'regle-plants']) await page.locator(`[data-materiel="${m}"]`).click();
  await page.getByRole('button', { name: /2D/ }).first().click();
  await geste(page, 'station-paysages');
  await geste(page, 'lieu-littoral');
  // Sur la carte : une épingle, une erreur, puis la bonne catégorie.
  await page.locator('.pg-vue [data-epingle="dune"]').click();
  await page.locator('[data-categorie="vegetation"]').click();
  await expect(page.locator('[data-categorie="vegetation"]')).toHaveClass(/is-faux/);
  await relever(page, testInfo, LITTORAL);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="releve-relief"] output')).toHaveText('2 / 2');
  for (const p of ['sol', 'ciel', 'hauteur']) await geste(page, `point-${p}`);
  // Autrefois : les filaos ne sont pas encore plantés.
  await geste(page, 'epoque-avant');
  await expect(page.locator('.pg-vue [data-epingle="filaos"]')).toHaveCount(0);
  await geste(page, 'epoque-apres');
  await onglet(page, testInfo, 'Réglages');
  for (const [id, cause] of [['filaos', 'homme'], ['plage', 'nature'], ['jardins', 'homme'], ['village', 'homme']]) {
    await page.locator(`[data-element-liste="${id}"]`).click();
    await page.locator(`[data-element="${id}"] [data-avis="${cause}"]`).click();
    await expect(page.locator(`[data-avis="${cause}"]`)).toHaveClass(/is-juste/);
  }
  await geste(page, 'lieu-vallee');
  await relever(page, testInfo, VALLEE);
  await geste(page, 'station-comparer');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="comparer-2"]').selectOption('vallee');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-comparaison="littoral-vallee"]')).toContainText('Filaos');
  await enregistrer(page, testInfo);
  // Bac à érosion.
  await geste(page, 'station-bac');
  await geste(page, 'averses-5');
  await geste(page, 'averses-5');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="bande-A"] output')).toHaveText('9,7 cm');
  await expect(page.locator('[data-mesure="bande-C"] output')).toHaveText('4 cm');
  await expect(page.locator('[data-mesure="bande-D"] output')).toHaveText('9,1 cm');
  await enregistrer(page, testInfo);
  await geste(page, 'recommencer');
  for (let i = 0; i < 3; i++) await geste(page, 'vent');
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-mesure="dune"] output')).not.toHaveText('0 cm');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('8 étape(s) sur 8');
});

test('les quatre paysages s’affichent en 3D, aux deux époques, sans erreur', async ({ page }) => {
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  await ouvrir(page);
  await expect(page.locator('[data-scene-realiste="oui"] canvas')).toBeVisible({ timeout: 60_000 });
  for (const l of ['vallee', 'savane', 'ville', 'littoral']) {
    await geste(page, `lieu-${l}`);
    await geste(page, 'epoque-avant');
    await geste(page, 'epoque-apres');
  }
  await geste(page, 'station-comparer');
  await expect(page.locator('.sv-etiquette', { hasText: 'Savane du Ferlo' })).toBeVisible({ timeout: 30_000 });
  expect(erreurs).toEqual([]);
});

test('défi : une dune de 3 cm', async ({ page }, testInfo) => {
  await ouvrir(page);
  await geste(page, 'station-bac');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Une dune de 3 cm' }).click();
  await geste(page, 'station-bac');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="A-roche"]').selectOption('sable');
  await page.locator('[data-reglage="B-roche"]').selectOption('sable');
  await page.locator('[data-reglage="D-vegetation"]').uncheck();
  for (let i = 0; i < 3; i++) await page.locator('[data-geste="vent"]').click();
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : dune de');
});

test('la leçon L12 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l12-les-elements-du-paysage-et-la-diversite-des-paysages');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
