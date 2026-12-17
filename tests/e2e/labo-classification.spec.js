// Atelier « laboratoire d'identification » (SVT 6e, L2) : clé de détermination, arbre de
// classement, milieux de vie, défi. Les réponses justes viennent du modèle (tests unitaires).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/collection-naturaliste-6e';
// Réponses justes de la clé (oui = true) pour quelques spécimens.
const CLE = {
  'chauve-souris': [true, true],
  grenouille: [true, false, false, false],
  tilapia: [true, false, false, true, true],
  margouillat: [true, false, false, true, false],
  criquet: [false, true, true],
  araignee: [false, true, false, true],
  cloporte: [false, true, false, false],
};
const MILIEU = { 'chauve-souris': 'arbre', grenouille: 'mare', tilapia: 'fleuve', margouillat: 'savane', criquet: 'savane', araignee: 'arbre', cloporte: 'sol' };

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function identifier(page, testInfo, id) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-specimen="${id}"]`).click();
  for (const oui of CLE[id]) await page.locator(`[data-cle="${oui ? 'oui' : 'non'}"]`).click();
  await page.locator(`[data-milieu="${MILIEU[id]}"]`).click();
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : vertébrés, invertébrés, milieux', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['collection-naturaliste', 'loupe-collection', 'radiographie', 'cle-determination', 'maquette-milieux']) await page.locator(`[data-materiel="${m}"]`).click();
  // Une erreur : la roussette vole, mais « plumes » est faux.
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-specimen="chauve-souris"]').click();
  await page.locator('[data-geste="radiographie"]').click();
  for (const r of ['oui', 'non', 'oui']) await page.locator(`[data-cle="${r}"]`).click();
  await expect(page.locator('.cl-resultat')).toHaveAttribute('data-resultat', 'oiseaux');
  await expect(page.locator('.lb-pile-messages')).toContainText('ce n’est pas juste');
  await page.locator('[data-geste="recommencer-cle"]').click();
  for (const id of Object.keys(CLE)) await identifier(page, testInfo, id);
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="identifies"] output')).toHaveText(`${Object.keys(CLE).length} / 10`);
  await expect(page.locator('[data-mesure="places"] output')).toHaveText(`${Object.keys(CLE).length} / 10`);
  await expect(page.locator('#lb-tableau')).toContainText('Crustacés');
  await onglet(page, testInfo, 'Schéma');
  await expect(page.locator('[data-groupe="mammiferes"] .cl-puce.is-juste')).toContainText('Roussette');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : les pièges', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Les pièges' }).click();
  for (const id of ['chauve-souris', 'tilapia', 'grenouille']) await identifier(page, testInfo, id);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bien vu');
});

test('la leçon L2 mène au laboratoire d’identification', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l2-classification-et-repartition-des-etres-vivants');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
