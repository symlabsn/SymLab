// Atelier « pavé droit : patron et volume » (Maths 6e, chapitre G8) : protocole guidé complet,
// défi « cube de 27 cm³ », lien depuis le chapitre. Les nombres viennent du modèle
// (tests/unit/labo-pave.test.ts), jamais d'une valeur écrite dans la page.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/pave-droit-6e';
const CHAPITRE = '/bibliotheque/6e/mathematiques/g8-geometrie-dans-l-espace';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function regler(page, testInfo, dim, valeur) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="dim-${dim}"]`).fill(String(valeur));
}
const cubes = (page) => page.locator('[data-mesure="cubes"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : faces, patron et volume du pavé 4 × 3 × 2', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['pave-carton', 'cubes-unite']) await page.locator(`[data-materiel="${m}"]`).click();
  // Les six faces se touchent sur le patron, en 2D.
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  for (const f of ['dessous', 'dessus', 'avant', 'arriere', 'gauche', 'droite']) await page.locator(`[data-face="${f}"]`).click();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="faces"]')).toContainText('6 sur 6');
  // Déplier puis replier.
  await geste(page, 'patron');
  await geste(page, 'patron');
  // Deux couches de 4 × 3 cubes.
  await geste(page, 'couche');
  await geste(page, 'couche');
  await expect(cubes(page)).toHaveText('24');
  await expect(page.locator('[data-mesure="cubes"]')).toContainText('boîte pleine');
  await expect(page.locator('[data-geste="cube"]')).toBeEnabled();
  await enregistrer(page, testInfo);
  // Même base, hauteur 3 : la boîte se vide, trois couches la remplissent.
  await regler(page, testInfo, 'h', 3);
  await expect(cubes(page)).toHaveText('0');
  for (let i = 0; i < 3; i++) await geste(page, 'couche');
  await expect(cubes(page)).toHaveText('36');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('défi : un cube de 27 cm³', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await regler(page, testInfo, 'L', 3);
  await regler(page, testInfo, 'l', 3);
  await regler(page, testInfo, 'h', 3);
  for (let i = 0; i < 3; i++) await geste(page, 'couche');
  await expect(cubes(page)).toHaveText('27');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('3 × 3 × 3 = 27');
});

test('le chapitre G8 mène à l’atelier', async ({ page }) => {
  await page.goto(CHAPITRE);
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
