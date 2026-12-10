// Atelier « aires sur plaque quadrillée » (Maths 6e, chapitre G7) : protocole guidé complet,
// défi « même périmètre », lien depuis le chapitre. Les comptages viennent du modèle
// (tests/unit/labo-aires.test.ts), jamais d'une valeur écrite dans la page.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/aires-6e';
const CHAPITRE = '/bibliotheque/6e/mathematiques/g7-aires';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const carreaux = (page) => page.locator('[data-mesure="carreaux"] output');
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function regler(page, testInfo, k, v) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="dim-${k}"]`).fill(String(v));
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : rectangle, triangle doublé, disque et périmètre', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['plaque-quadrillee', 'formes-carton']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'quadrillage');
  await onglet(page, testInfo, 'Mesures');
  await expect(carreaux(page)).toHaveText('24');
  await enregistrer(page, testInfo);
  await geste(page, 'forme-triangle');
  await enregistrer(page, testInfo);
  await geste(page, 'doubler');
  await onglet(page, testInfo, 'Mesures');
  await expect(carreaux(page)).toHaveText('24');
  await enregistrer(page, testInfo);
  await geste(page, 'forme-disque');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('disque (rayon 3 cm) : 16 carreau(x) entier(s), 16 coupé(s)');
  await geste(page, 'forme-rectangle');
  await geste(page, 'perimetre');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="perimetre"] output')).toContainText('20');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('défi : même périmètre, aires différentes', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await geste(page, 'perimetre');
  await enregistrer(page, testInfo); // 6 × 4 : 20 cm, 24 cm²
  await regler(page, testInfo, 'L', 5);
  await regler(page, testInfo, 'l', 5);
  await enregistrer(page, testInfo); // 5 × 5 : 20 cm, 25 cm²
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('20 cm de périmètre');
});

test('le chapitre G7 mène à l’atelier', async ({ page }) => {
  await page.goto(CHAPITRE);
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
