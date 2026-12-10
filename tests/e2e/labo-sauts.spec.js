// Atelier « sauts sur la droite des relatifs » (Maths 5e, A5) : protocole guidé complet, défi, lien
// depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-sauts.test.ts).
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/sauts-relatifs-5e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
async function depart(page, testInfo, a) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="depart"]').fill(a);
  await page.locator('[data-geste="placer-depart"]').click();
}
async function sauter(page, testInfo, op, b, k) {
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="operation"]').selectOption(op);
  if (k !== undefined) await page.locator('[data-reglage="k"]').fill(String(k));
  await page.locator('[data-reglage="nombre"]').fill(b);
  await page.locator('[data-geste="sauter"]').click();
}
async function enregistrer(page, testInfo) {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
const effacer = (page) => page.locator('[data-geste="recommencer"]').click();
const position = (page) => page.locator('[data-mesure="position"] output');

test.use({ reducedMotion: 'reduce' });

test('mode guidé : ajouter, soustraire, somme algébrique, règle des signes', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  await ouvrir(page);
  for (const m of ['droite-sauts', 'pion-sauteur']) await page.locator(`[data-materiel="${m}"]`).click();
  await sauter(page, testInfo, '+', '-5');
  await onglet(page, testInfo, 'Mesures');
  await expect(position(page)).toHaveText('−3');
  await enregistrer(page, testInfo);
  await effacer(page);
  await sauter(page, testInfo, '−', '−5');
  await expect(page.locator('.lb-pile-messages')).toContainText('ajouter l’opposé');
  await onglet(page, testInfo, 'Mesures');
  await expect(position(page)).toHaveText('7');
  await enregistrer(page, testInfo);
  await effacer(page);
  await sauter(page, testInfo, '+', '5');
  await enregistrer(page, testInfo);
  await depart(page, testInfo, '-3,5');
  await sauter(page, testInfo, '+', '6');
  await sauter(page, testInfo, '−', '4,5');
  await sauter(page, testInfo, '+', '-2');
  await onglet(page, testInfo, 'Mesures');
  await expect(position(page)).toHaveText('−4');
  await expect(page.locator('[data-mesure="somme"] output')).toHaveText('−3,5 + 6 − 4,5 − 2');
  await enregistrer(page, testInfo);
  await depart(page, testInfo, '0');
  await sauter(page, testInfo, '×', '-2', 3);
  await enregistrer(page, testInfo);
  await effacer(page);
  await sauter(page, testInfo, '×', '-2', -3);
  await onglet(page, testInfo, 'Mesures');
  await expect(position(page)).toHaveText('6');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('défi : le saut manquant', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Le saut manquant' }).click();
  await depart(page, testInfo, '-4');
  await sauter(page, testInfo, '+', '6,5');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('x = 6,5');
});

test('le chapitre A5 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a5-nombres-decimaux-relatifs');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
