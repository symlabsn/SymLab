// Atelier « Des angles, deux droites et une sécante » (Maths 5e, G2).
// Valeurs : tests/unit/labo-angles5.test.ts.
import { expect, test } from './fixtures';

const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).first().click();
const regler = async (page, testInfo, valeurs) => {
  await onglet(page, testInfo, 'Réglages');
  for (const [id, v] of Object.entries(valeurs)) await page.locator(`[data-reglage="${id}"]`).fill(String(v));
};
const paire = async (page, testInfo, a, b) => {
  await onglet(page, testInfo, 'Réglages');
  for (const n of [a, b]) await page.locator(`[data-angle-choix="${n}"]`).click();
  await expect(page.locator(`[data-paire="${[a, b].sort().join('-')}"]`)).toBeVisible();
};
const defi = async (page, testInfo, nom) => {
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: nom }).click();
};
const verifier = async (page, testInfo, texte) => {
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText(texte);
};

test.use({ reducedMotion: 'reduce' });
test.beforeEach(async ({ page }) => {
  await page.goto('/laboratoire/experiences/angles-5e');
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
});

test('angles : parcours guidé complet', async ({ page }, testInfo) => {
  test.slow();
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  for (const m of ['demi-droites', 'droites-secante', 'rapporteur']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'station-point');
  // Départ : 0°, 40°, 110°. Quatre touches de 5° ramènent C à 90°.
  const c = page.locator('[data-poignee="C"]');
  await c.focus();
  for (let i = 0; i < 4; i++) await c.press('ArrowRight');
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-mesure="aoc"]')).toContainText('90°');
  await regler(page, testInfo, { 'rayon-C': 180 });
  await enregistrer(page, testInfo);
  await geste(page, 'station-secante');
  for (const [a, b, r] of [[1, 3, 'opposes'], [3, 5, 'alternes-internes'], [1, 7, 'alternes-externes'], [1, 2, 'supplementaires'], [1, 5, 'correspondants']]) {
    await paire(page, testInfo, a, b);
    if (r === 'opposes') {
      await page.locator('[data-relation="correspondants"]').click();
      await expect(page.locator('[data-relation="opposes"]')).toBeVisible();
    }
    await page.locator(`[data-relation="${r}"]`).click();
    await onglet(page, testInfo, 'Mesures');
    await expect(page.locator(`[data-trouvee="${r}"]`)).toBeVisible();
  }
  await enregistrer(page, testInfo);
  await regler(page, testInfo, { d2: 0 });
  await enregistrer(page, testInfo);
  await expect(page.locator('[data-angle="5"]')).toContainText('60°');
  await geste(page, 'station-objet');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('7 étape(s) sur 7');
});

test('angles : les trois défis', async ({ page }, testInfo) => {
  test.slow();
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await defi(page, testInfo, /Le double/);
  await regler(page, testInfo, { 'rayon-C': 180, 'rayon-B': 60 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'Bravo : 60° et 120°');
  await defi(page, testInfo, /poseur de rails/);
  await regler(page, testInfo, { d2: 10 });
  await paire(page, testInfo, 4, 6);
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'les rails sont parallèles');
  await defi(page, testInfo, /Angles imposés/);
  await regler(page, testInfo, { s: 70, d1: 0, d2: 20 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'un angle de 20°');
});

test('angles : le passage à niveau s’ouvre en 3D', async ({ page }) => {
  await geste(page, 'station-objet');
  await expect(page.locator('.lb-vue canvas')).toBeVisible();
  await expect(page.locator('.lb-vue')).toContainText('le train ne peut pas rouler');
});
