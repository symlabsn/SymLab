// Atelier « réseau alimentaire » (SVT 6e, L3) : chaîne, réseau, décomposeurs, perturbation suivie
// saison après saison, augmentation d'une population, défis, lien depuis la leçon. Les relations et
// les populations viennent du modèle (tests/unit/labo-reseau.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/reseau-alimentaire-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function relier(page, de, vers) {
  await page.locator(`[data-etre="${de}"]`).click();
  await page.locator(`[data-etre="${vers}"]`).click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : chaîne, réseau, décomposeurs, insecticide, augmentation', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['cartes-savane', 'fleches', 'compteur-populations']) await page.locator(`[data-materiel="${m}"]`).click();
  await relier(page, 'criquet', 'herbe');
  await expect(page.locator('.lb-pile-messages')).toContainText('à l’envers');
  for (const [a, b] of [['herbe', 'criquet'], ['criquet', 'margouillat'], ['margouillat', 'serpent']]) await relier(page, a, b);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="chaine"] output')).toHaveText('4 maillons');
  await enregistrer(page, testInfo);
  for (const [a, b] of [['mil', 'criquet'], ['mil', 'souris'], ['mil', 'poule'], ['criquet', 'poule'], ['serpent', 'epervier']]) await relier(page, a, b);
  await enregistrer(page, testInfo);
  // Décomposeurs : restes de 3 êtres vivants, puis sels minéraux vers un végétal.
  for (const [a, b] of [['herbe', 'decomposeurs'], ['criquet', 'decomposeurs'], ['serpent', 'decomposeurs'], ['decomposeurs', 'mil']]) await relier(page, a, b);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="recyclage"] output')).toHaveText('4');
  await enregistrer(page, testInfo);
  // Insecticide : le margouillat est privé de nourriture, puis 12 saisons passent.
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-geste="perturbation-insecticide"]').click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="prives"] output')).toHaveText('Margouillat');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('.rg [data-geste="lancer"]').click();
  await expect(page.locator('.rg [data-mesure="saison"]')).toHaveText('Saison 12 / 12');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-population="margouillat"]')).toHaveAttribute('data-variation', '-100');
  expect(Number(await page.locator('[data-population="herbe"]').getAttribute('data-variation'))).toBeGreaterThan(20);
  await enregistrer(page, testInfo);
  // Une population augmente : les serpents.
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-cible="serpent"]').click();
  await page.locator('[data-action="augmentation"]').click();
  await page.locator('.rg [data-geste="lancer"]').click();
  await onglet(page, testInfo, 'Mesures');
  expect(Number(await page.locator('[data-population="souris"]').getAttribute('data-variation'))).toBeLessThan(-10);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('défi : la plus longue chaîne', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  for (const [a, b] of [['mil', 'criquet'], ['criquet', 'margouillat'], ['margouillat', 'serpent'], ['serpent', 'epervier']]) await relier(page, a, b);
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Mil → Criquet → Margouillat → Serpent → Épervier');
});

test('la leçon L3 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l3-les-relations-dans-l-environnement');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
