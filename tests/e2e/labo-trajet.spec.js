// Atelier « plan à l'échelle et moto » (Maths 5e, A4, proportionnalité) : protocole guidé complet,
// défi, lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-trajet.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/trajet-echelle-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).click();
async function choisir(page, testInfo, k, v) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${k}"]`).selectOption(v);
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const valeur = (page, id) => page.locator(`[data-mesure="${id}"] output`);

test.use({ reducedMotion: 'reduce' });

test('mode guidé : échelle, tableau temps-distance, plus vite', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const m of ['plan-quartier', 'regle-plan', 'moto-compteur', 'chrono-trajet']) await page.locator(`[data-materiel="${m}"]`).click();
  await geste(page, 'regle');
  await onglet(page, testInfo, 'Mesures');
  await expect(valeur(page, 'plan')).toContainText('12');
  await enregistrer(page, testInfo);
  await choisir(page, testInfo, 'arrivee', 'dispensaire');
  for (const t of [1, 2, 3]) {
    await geste(page, 'minute');
    await enregistrer(page, testInfo);
  }
  await expect(valeur(page, 'compteur')).toContainText('1500');
  await expect(valeur(page, 'pourcentage')).toContainText('100');
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="vitesse"]').fill('45');
  await geste(page, 'minute');
  await onglet(page, testInfo, 'Mesures');
  await expect(valeur(page, 'pourcentage')).toContainText('50');
  await geste(page, 'minute');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('33,3 %');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('4 étape(s) sur 4');
});

test('défi : trouver l’échelle', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Trouver l’échelle' }).click();
  await choisir(page, testInfo, 'depart', 'marche');
  await choisir(page, testInfo, 'arrivee', 'puits');
  await choisir(page, testInfo, 'echelle', '20000');
  await geste(page, 'regle');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('= 2 km');
});

test('le chapitre A4 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a4-proportionnalite');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
