// Atelier d'anatomie animale (SVT 6e, leçon L6) : protocole guidé (parties du corps, couches,
// organes de la respiration, cœur compté chez trois animaux, quiz) ; défi du pigeon ; planche 2D
// cliquable ; lien depuis la leçon. Valeurs de contrôle : tests/unit/labo-anatomie.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/anatomie-animale-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const geste = (page, id) => page.locator(`[data-geste="${id}"]`).click();
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom, exact: true }).click();
};
/** Touche des parties dans la liste des réglages. */
async function toucher(page, testInfo, parties) {
  await onglet(page, testInfo, 'Réglages');
  for (const p of parties) await page.locator(`[data-partie="${p}"]`).click();
}
/** Compte le cœur (instantané en mouvement réduit) et enregistre. */
async function compter(page, testInfo, attendu) {
  await geste(page, 'compter');
  await expect(page.locator('[data-compte="fini"]')).toBeVisible();
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="par-minute"]')).toContainText(attendu);
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : parties, couches, respiration, cœur et quiz', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page);
  for (const m of ['modeles-anatomie', 'calques-anatomie', 'stethoscope', 'quiz-anatomie']) await page.locator(`[data-materiel="${m}"]`).click();

  await toucher(page, testInfo, ['oreille', 'naseaux', 'garrot', 'sabot']);
  await expect(page.locator('[data-fiche="sabot"]')).toContainText('Sabot');
  for (const c of ['squelette', 'muscles', 'organes']) await geste(page, `couche-${c}`);

  await toucher(page, testInfo, ['poumons']);
  await page.locator('[data-isoler]').click();
  await expect(page.locator('[data-isoler]')).toHaveAttribute('aria-pressed', 'true');
  await compter(page, testInfo, '36');
  await geste(page, 'animal-tilapia');
  await toucher(page, testInfo, ['branchies']);
  await expect(page.locator('[data-fiche="branchies"]')).toContainText('Branchies');
  await compter(page, testInfo, '32');
  await geste(page, 'animal-grenouille');
  await toucher(page, testInfo, ['poumons']);
  await compter(page, testInfo, '40');
  await expect(page.locator('[data-frequence="cheval-repos"]')).toContainText('36');

  // Quiz : on répond jusqu'à six parties reconnues (la bonne réponse est montrée après un essai).
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-onglet-fiche="quiz"]').click();
  await page.locator('[data-quiz-debut]').click();
  for (let i = 0; i < 60; i++) {
    await page.locator('[data-quiz="question"] [data-option]').first().click();
    await expect(page.locator('[data-quiz="juste"], [data-quiz="faux"]')).toBeVisible();
    if (Number(await page.locator('[data-score]').getAttribute('data-score')) >= 6) break;
    await page.locator('[data-quiz-suivante]').click();
  }
  await expect(page.locator('[data-score="6"]')).toBeVisible();
  await page.locator('[data-quiz-fin]').click();

  await onglet(page, testInfo, 'Analyse');
  await expect(page.locator('#lb-tableau')).toContainText('au repos');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('6 étape(s) sur 6');
});

test('défi : le cœur du pigeon bat six fois plus vite en vol', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: 'Le cœur à l’effort' }).click();
  await geste(page, 'animal-pigeon');
  await compter(page, testInfo, '112');
  await geste(page, 'mouvement');
  await compter(page, testInfo, '672');
  await onglet(page, testInfo, 'Guide');
  await page.getByLabel(/Multipliée par/).fill('6');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('Bravo : 672 ÷ 112');
});

test('version 2D : la planche se touche et suit la couche', async ({ page }) => {
  await ouvrir(page);
  await page.locator('.lb-vue').getByText('2D', { exact: true }).click();
  await geste(page, 'animal-poule');
  await geste(page, 'couche-organes');
  await page.locator('[data-partie2d="gesier"]').first().dispatchEvent('click');
  await expect(page.locator('[data-fiche="gesier"]')).toContainText('Gésier');
});

test('la leçon L6 mène à l’atelier d’anatomie', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l6-deplacement-chez-les-animaux');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
