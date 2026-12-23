// Atelier « cycle de la fougère » (SVT 5e, L8) : plante, sores, semis, fécondation dans l'eau, cycle,
// défis, vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'cycle-fougere-5e';
test.use({ reducedMotion: 'reduce' });
/** Clic sans viser : sur téléphone, le schéma défile derrière la carte. */
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');
const ranger = async (page) => {
  for (const c of ['sores', 'spores', 'filament', 'prothalle', 'fecondation', 'jeune']) await toucher(page.locator(`[data-carte="${c}"]`));
  await expect(panneau(page)).toHaveAttribute('data-ordre', '6');
};

test('mode guidé : plante, spores, semis, eau, cycle', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('fougere-bloc', 'sore-geant', 'boite-semis', 'prothalle-geant', 'roue-fougere');
  await g.geste('poste-plante');
  for (const s of ['fronde', 'crosse', 'rhizome', 'racine', 'mousse', 'capsule']) await toucher(page.locator(`[data-structure="${s}"]`));
  await expect(page.locator('[data-structure="sore"]')).toBeDisabled();
  await g.geste('retourner');
  await toucher(page.locator('[data-structure="sore"]'));
  await expect(panneau(page)).toHaveAttribute('data-vus', '7');
  await g.enregistrer();
  await g.geste('poste-sore');
  await g.enregistrer();
  await g.geste('secher');
  await expect(panneau(page)).toHaveAttribute('data-spores', '1920');
  await g.enregistrer();
  await g.geste('poste-prothalle');
  for (const s of ['filament', 'coeur', 'mur']) {
    await g.geste('etape-suivante');
    await expect(panneau(page)).toHaveAttribute('data-stade', s);
    await g.enregistrer();
  }
  await regler(page, 'sol', 20);
  await expect(panneau(page)).toHaveAttribute('data-stade', 'spore');
  await g.enregistrer();
  await g.geste('poste-fecondation');
  await g.geste('murir');
  await g.enregistrer();
  await g.geste('goutte');
  await expect(panneau(page)).toHaveAttribute('data-feconde', 'non');
  await g.geste('goutte');
  await expect(panneau(page)).toHaveAttribute('data-feconde', 'oui');
  await g.enregistrer();
  await g.geste('poste-prothalle');
  await regler(page, 'jour', 100);
  await expect(panneau(page)).toHaveAttribute('data-stade', 'jeune');
  await g.enregistrer();
  await g.geste('poste-cycle');
  await toucher(page.locator('[data-carte="jeune"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('fougère adulte');
  await ranger(page);
  for (const l of ['cellules', 'reserves', 'origine', 'donne']) for (const q of ['spore-0', 'graine-1']) await toucher(page.locator(`[data-compare="${l}-${q}"]`));
  await expect(panneau(page)).toContainText('tableau juste');
  await g.enregistrer();
  await g.progression(7);
});

test('défis : 640 spores, deux centimètres, cycle sans faute', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('640 spores');
  await g.geste('poste-sore');
  await regler(page, 'air', 65);
  await g.enregistrer();
  await g.verifier('10 sporanges');
  await g.defi('Deux centimètres avant le jour 120');
  await g.geste('poste-fecondation');
  await g.geste('murir');
  await g.geste('goutte');
  await g.geste('goutte');
  await g.geste('poste-prothalle');
  await regler(page, 'jour', 118);
  await g.enregistrer();
  await g.verifier('sol bien humide');
  await g.defi('Le cycle sans faute');
  await g.geste('poste-cycle');
  await ranger(page);
  await g.enregistrer();
  await g.verifier('Bravo');
});

test('fougère, sore, semis et prothalle géant s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('[data-legende="fronde"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-sore');
  await expect(page.locator('[data-legende="spores"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-prothalle');
  await regler(page, 'jour', 65);
  await g.geste('dessous');
  await expect(page.locator('[data-legende="archegone"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-fecondation');
  await expect(page.locator('[data-legende="antheridie"]')).toBeVisible({ timeout: 40_000 });
});

test('la leçon 8 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l8-la-reproduction-chez-les-plantes-sans-fleurs');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
