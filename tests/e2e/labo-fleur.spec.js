// Atelier « plante à fleurs » (SVT 5e, L7) : fleur démontée, pollen, tubes polliniques, gousse, lots,
// défis, vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'reproduction-fleurs-5e';
test.use({ reducedMotion: 'reduce' });
/** Clic sans viser : sur téléphone, le schéma défile derrière la carte. */
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');

test('mode guidé : fleur, pollen, tubes, gousse, lots', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('fleur-demontable', 'pinceau-pollen', 'pistil-geant', 'gousse-regle', 'lots-fleurs');
  await g.geste('poste-fleur');
  // Il faut commencer par l'extérieur.
  await toucher(page.locator('svg [aria-label="Étamine"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('les sépales');
  await toucher(page.locator('svg [aria-label="Sépale"]'));
  await expect(panneau(page)).toHaveAttribute('data-pieces', '1');
  for (let i = 0; i < 3; i++) await g.geste('detacher');
  await expect(panneau(page)).toHaveAttribute('data-pieces', '20');
  await g.geste('ouvrir');
  for (const r of ['sepale-enveloppe', 'petale-enveloppe', 'etamine-male', 'pistil-femelle']) await toucher(page.locator(`[data-role="${r}"]`));
  await g.enregistrer();
  await g.geste('poste-pollen');
  await toucher(page.locator('[data-etamines="A"]'));
  await toucher(page.locator('[data-stigmate="A"]'));
  await g.geste('souimanga');
  await toucher(page.locator('[data-etamines="C"]'));
  await toucher(page.locator('[data-stigmate="B"]'));
  await expect(panneau(page)).toHaveAttribute('data-transports', '3');
  await g.enregistrer();
  await g.geste('poste-tube');
  await regler(page, 'grains', 30);
  await regler(page, 'heures', 8);
  await g.enregistrer();
  await regler(page, 'heures', 24);
  await expect(panneau(page)).toHaveAttribute('data-fecondes', '30');
  await g.enregistrer();
  await page.locator('[data-origine="autre"]').click();
  await expect(panneau(page)).toHaveAttribute('data-fecondes', '0');
  await g.enregistrer();
  await page.locator('[data-origine="meme"]').click();
  await g.geste('poste-fruit');
  for (const [s, stade] of [[5, 'jeune'], [12, 'verte'], [25, 'mure']]) {
    await regler(page, 'semaine', s);
    await expect(panneau(page)).toHaveAttribute('data-stade', stade);
    await g.enregistrer();
  }
  for (const d of ['ovaire-fruit', 'ovule-graine', 'petales-tombe']) await toucher(page.locator(`[data-devenir="${d}"]`));
  await g.geste('poste-essai');
  for (const i of [0, 1]) {
    await page.locator(`button[data-lot="${i}"]`).click();
    await page.locator(`[data-castre="${i}"]`).click();
    await page.locator(`[data-sachet="${i}"]`).click();
  }
  await page.locator('[data-apport="1"]').selectOption('meme');
  await expect(panneau(page)).toHaveAttribute('data-differences', '1');
  await g.geste('recolter');
  await expect(page.locator('[data-recolte="0-8"]').first()).toBeAttached();
  await g.enregistrer();
  await g.progression(6);
});

test('défis : vingt graines, la moitié des ovules, l’espèce du pollen', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Une gousse de vingt graines');
  await g.geste('poste-tube');
  await regler(page, 'grains', 20);
  await g.geste('poste-fruit');
  await regler(page, 'semaine', 24);
  await g.enregistrer();
  await g.verifier('20 graines');
  await g.defi('La moitié des ovules');
  await g.geste('poste-tube');
  await regler(page, 'grains', 45);
  await regler(page, 'heures', 19);
  await g.enregistrer();
  await g.verifier('24 ovules sur 40');
  await g.defi('Prouve que l’espèce compte');
  await g.geste('poste-essai');
  for (const [i, apport] of [[0, 'meme'], [1, 'autre']]) {
    await page.locator(`button[data-lot="${i}"]`).click();
    await page.locator(`[data-castre="${i}"]`).click();
    await page.locator(`[data-sachet="${i}"]`).click();
    await page.locator(`[data-apport="${i}"]`).selectOption(apport);
  }
  await g.geste('recolter');
  await g.enregistrer();
  await g.verifier('Seul le pollen de flamboyant');
});

test('fleur, pollen, pistil géant et gousse s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('[data-legende="petale"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-pollen');
  await expect(page.locator('.sv-etiquette', { hasText: 'gombo' }).first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-tube');
  await regler(page, 'grains', 25);
  await expect(page.locator('[data-legende="stigmate"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-fruit');
  await regler(page, 'semaine', 22);
  await expect(page.locator('[data-legende="fruit"]')).toBeVisible({ timeout: 40_000 });
});

test('la leçon 7 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l7-la-reproduction-chez-les-plantes-a-fleurs');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
