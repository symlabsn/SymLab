// Atelier « inventaire d'un milieu » (SVT 6e, L1) : protocole guidé complet, défi, lien depuis la
// leçon. Les lectures viennent du modèle (tests/unit/labo-milieu.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/inventaire-milieu-6e';
const CLASSES = {
  soleil: { lezard: 'vivant', sable: 'naturel', mur: 'humain', sachet: 'humain' },
  ombre: { baobab: 'vivant', champignon: 'vivant', fourmis: 'vivant', pierre: 'naturel', banc: 'humain' },
  mare: { eau: 'naturel', boue: 'naturel', tetards: 'vivant', nenuphar: 'vivant', grenouille: 'vivant', bouteille: 'humain' },
};
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function inventaire(page, testInfo, station) {
  await page.locator(`[data-geste="station-${station}"]`).click();
  await onglet(page, testInfo, 'Réglages');
  for (const [id, c] of Object.entries(CLASSES[station])) await page.locator(`[data-classer="${id}:${c}"]`).click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : trois stations inventoriées et mesurées', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['quadrat', 'thermometre-air', 'hygrometre', 'luxmetre']) await page.locator(`[data-materiel="${m}"]`).click();
  for (const i of ['thermometre-air', 'hygrometre', 'luxmetre']) await page.locator(`[data-geste="instrument-${i}"]`).click();
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-classer="sable:vivant"]').click();
  await expect(page.locator('.lb-pile-messages')).toContainText('n’est pas « être vivant »');
  for (const st of ['soleil', 'ombre', 'mare']) {
    await inventaire(page, testInfo, st);
    await onglet(page, testInfo, 'Mesures');
    await expect(page.locator('[data-mesure="inventaire"] output')).toHaveText(`${Object.keys(CLASSES[st]).length} / ${Object.keys(CLASSES[st]).length}`);
    await enregistrer(page, testInfo);
  }
  await expect(page.locator('[data-mesure="temperature"] output')).toHaveText('30 °C');
  await expect(page.locator('#lb-tableau')).toContainText('9 000 lux');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : opération propreté', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Opération propreté' }).click();
  for (const [st, dechets] of [['soleil', ['sachet']], ['mare', ['bouteille']]]) {
    await inventaire(page, testInfo, st);
    for (const d of dechets) await page.locator(`[data-ramasser="${d}"]`).click();
    await enregistrer(page, testInfo);
  }
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('la cour et la mare sont propres');
});

test('la leçon L1 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l1-les-composantes-de-l-environnement');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
