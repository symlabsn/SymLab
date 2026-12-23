// Ateliers « quartier et santé » (SVT 6e, L9 paludisme, L10 ascaridiase, L11 choléra) : gîte et
// chaîne de transmission (L9), essais sans mesure, une mesure, toutes ; défis ; liens depuis les leçons. Tendances : tests/unit/labo-quartier.test.ts.
import { expect, test } from './fixtures';

const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function ouvrir(page, id) {
  await page.goto(`/laboratoire/experiences/${id}`);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
async function essai(page, testInfo, toutes, cochees, pas) {
  await page.locator('[data-geste="recommencer"]').click();
  await onglet(page, testInfo, 'Réglages');
  for (const id of toutes) await page.locator(`[data-reglage="${id}"]`).setChecked(cochees.includes(id));
  for (let i = 0; i < pas; i++) await page.locator('[data-geste="pas"]').click();
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
  return Number(await page.locator('[data-mesure="cas"] output').textContent());
}

const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();

test.use({ reducedMotion: 'reduce' });

test('paludisme : vecteur, seau d’eau, chaîne coupée, puis quartier', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'paludisme-quartier-6e');
  for (const m of ['quartier', 'moustiquaire', 'gite-larvaire', 'anophele-geant', 'loupe-sang']) await page.locator(`[data-materiel="${m}"]`).click();
  // Les stations 3D viennent d'être ouvertes ; la suite se fait en 2D (mêmes résultats, plus rapide).
  await page.getByRole('button', { name: /2D/ }).first().click();
  // Observation de près : anophèle, puis seau laissé ouvert et seau vidé à temps.
  await geste(page, 'station-atelier');
  await onglet(page, testInfo, 'Réglages');
  for (const p of ['trompe', 'palpes', 'ailes', 'pattes', 'abdomen']) await page.locator(`[data-partie="${p}"]`).click();
  for (let i = 0; i < 10; i++) await geste(page, 'gite-jour');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="gite-adulte"] output')).toHaveText('12');
  await geste(page, 'gite-recommencer');
  for (let i = 0; i < 7; i++) await geste(page, 'gite-jour');
  await geste(page, 'gite-vider');
  for (let i = 0; i < 3; i++) await geste(page, 'gite-jour');
  await expect(page.locator('[data-mesure="gite-adulte"] output')).toHaveText('0');
  // Chaîne suivie, remise dans l'ordre, puis coupée par trois barrières.
  await geste(page, 'station-chaine');
  for (let i = 0; i < 4; i++) await geste(page, 'etape');
  await onglet(page, testInfo, 'Réglages');
  for (const c of ['malade', 'pique-malade', 'moustique', 'pique-sain', 'foie']) await page.locator(`[data-carte="${c}"]`).click();
  await expect(page.locator('.qs-cartes')).toHaveAttribute('data-ordre', '5');
  for (const b of ['moustiquaire', 'eaux', 'soin']) {
    await geste(page, `barriere-${b}`);
    for (let i = 0; i < 4; i++) await geste(page, 'etape');
    await geste(page, `barriere-${b}`);
  }
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="barrieres"] output')).toHaveText('3/4');
  // Quartier : essais comparés.
  await geste(page, 'station-quartier');
  const ids = ['moustiquaires', 'eaux', 'soins'];
  const sans = await essai(page, testInfo, ids, [], 8);
  const moust = await essai(page, testInfo, ids, ['moustiquaires'], 8);
  await essai(page, testInfo, ids, ['eaux'], 8);
  const tout = await essai(page, testInfo, ids, ids, 8);
  expect(moust).toBeLessThan(sans);
  expect(tout).toBeLessThan(10);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('8 étape(s) sur 8');
});

test('paludisme en 2D : une moustiquaire posée maison par maison, boucle de transmission', async ({ page }, testInfo) => {
  await ouvrir(page, 'paludisme-quartier-6e');
  await page.getByRole('button', { name: /2D/ }).first().click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="poser-moustiquaires"]').click();
  for (const m of [0, 5]) await page.locator(`[data-maison="${m}"]`).click();
  await expect(page.locator('[data-poses="moustiquaires"]')).toHaveText('2 maisons sur 12');
  await geste(page, 'station-chaine');
  await geste(page, 'etape');
  await expect(page.getByRole('img', { name: /Chaîne de transmission, étape 2/ })).toBeVisible();
});

test('ascaridiase : corps, œuf dans le sol, chaîne coupée, puis quartier', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'ascaridiase-quartier-6e');
  for (const m of ['quartier', 'latrine', 'savon', 'ascaris', 'oeuf-ascaris', 'corps-transparent']) await page.locator(`[data-materiel="${m}"]`).click();
  await page.getByRole('button', { name: /2D/ }).first().click();
  // Trajet de la larve, puis œuf qui mûrit et œuf qui se dessèche.
  await geste(page, 'station-atelier');
  await onglet(page, testInfo, 'Réglages');
  for (const p of ['bouche', 'estomac', 'intestin', 'foie', 'poumons', 'gorge']) await page.locator(`[data-partie="${p}"]`).click();
  for (let i = 0; i < 3; i++) await geste(page, 'sol-semaine');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="sol-infestant"] output')).toHaveText('oui');
  await geste(page, 'sol-recommencer');
  await geste(page, 'sol-humide');
  for (let i = 0; i < 3; i++) await geste(page, 'sol-semaine');
  await expect(page.locator('[data-mesure="sol-maturation"] output')).toHaveText('0 %');
  await geste(page, 'station-chaine');
  for (let i = 0; i < 4; i++) await geste(page, 'etape');
  await onglet(page, testInfo, 'Réglages');
  for (const c of ['intestin', 'selles', 'sol', 'bouche', 'corps']) await page.locator(`[data-carte="${c}"]`).click();
  for (const b of ['latrines', 'mains', 'deparasitage']) {
    await geste(page, `barriere-${b}`);
    for (let i = 0; i < 4; i++) await geste(page, 'etape');
    await geste(page, `barriere-${b}`);
  }
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="barrieres"] output')).toHaveText('3/4');
  await geste(page, 'station-quartier');
  const ids = ['latrines', 'mains', 'legumes', 'deparasitage'];
  const sans = await essai(page, testInfo, ids, [], 12);
  const lat = await essai(page, testInfo, ids, ['latrines'], 12);
  await essai(page, testInfo, ids, ['deparasitage'], 12);
  const tout = await essai(page, testInfo, ids, ids, 12);
  expect(lat).toBeLessThan(sans);
  expect(tout).toBeLessThan(15);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('8 étape(s) sur 8');
});

test('ascaridiase : soigner ne suffit pas (défi)', async ({ page }, testInfo) => {
  await ouvrir(page, 'ascaridiase-quartier-6e');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  const ids = ['latrines', 'mains', 'legumes', 'deparasitage'];
  await essai(page, testInfo, ids, ['deparasitage'], 12);
  await essai(page, testInfo, ids, ['latrines'], 12);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('avec le déparasitage seul contre');
});

test('choléra : eau claire ou potable, chaîne coupée, puis quartier', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'cholera-quartier-6e');
  for (const m of ['quartier', 'puits', 'latrine', 'savon', 'vibrion-geant', 'filtre-eau', 'eau-javel', 'microscope-eau']) await page.locator(`[data-materiel="${m}"]`).click();
  await page.getByRole('button', { name: /2D/ }).first().click();
  // Puits et robinet, sans traitement : avis, puis microscope.
  await geste(page, 'station-atelier');
  await onglet(page, testInfo, 'Réglages');
  await geste(page, 'source-puits');
  await page.locator('[data-reglage="avis-oui"]').click();
  await expect(page.locator('[data-essais="1"]')).toContainText('à revoir');
  await geste(page, 'source-robinet');
  await page.locator('[data-reglage="avis-oui"]').click();
  // Marigot : filtrer ne suffit pas, il faut aussi désinfecter.
  await geste(page, 'source-marigot');
  await geste(page, 'eau-filtre');
  await geste(page, 'eau-examiner');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="eau-aspect"] output')).toHaveText('claire');
  await expect(page.locator('[data-mesure="eau-vibrions"] output')).toHaveText('36');
  await geste(page, 'eau-javel');
  await expect(page.locator('[data-mesure="eau-vibrions"] output')).toHaveText('?');
  await geste(page, 'eau-examiner');
  await expect(page.locator('[data-mesure="eau-vibrions"] output')).toHaveText('0');
  await geste(page, 'station-chaine');
  for (let i = 0; i < 4; i++) await geste(page, 'etape');
  await onglet(page, testInfo, 'Réglages');
  for (const c of ['malade', 'selles', 'eau', 'bouche', 'corps']) await page.locator(`[data-carte="${c}"]`).click();
  for (const b of ['latrines', 'puits', 'traitee']) {
    await geste(page, `barriere-${b}`);
    for (let i = 0; i < 4; i++) await geste(page, 'etape');
    await geste(page, `barriere-${b}`);
  }
  await geste(page, 'station-quartier');
  const ids = ['eau', 'mains', 'latrines'];
  const sans = await essai(page, testInfo, ids, [], 14);
  for (const id of ids) await essai(page, testInfo, ids, [id], 14);
  expect(await essai(page, testInfo, ids, ids, 14)).toBeLessThan(sans);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('8 étape(s) sur 8');
});

test('choléra : une seule mesure (défi)', async ({ page }, testInfo) => {
  await ouvrir(page, 'cholera-quartier-6e');
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  const cas = await essai(page, testInfo, ['eau', 'mains', 'latrines'], ['eau'], 14);
  expect(cas).toBeLessThan(5);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo');
});

test('les leçons L9, L10 et L11 mènent aux ateliers', async ({ page }) => {
  for (const [lecon, id] of [
    ['l9-le-paludisme', 'paludisme-quartier-6e'],
    ['l10-l-ascaridiase', 'ascaridiase-quartier-6e'],
    ['l11-le-cholera', 'cholera-quartier-6e'],
  ]) {
    await page.goto(`/bibliotheque/6e/svt/${lecon}`);
    await expect(page.locator(`a[href="/laboratoire/experiences/${id}"]`).first()).toBeAttached();
  }
});
