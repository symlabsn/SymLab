// Commandes communes des scènes 3D réalistes : zoom, vue d'ensemble, pause, vitesse, légendes ;
// plein écran avec la barre d'outils et, à la demande, les réglages et les mesures.
import { expect, test } from './fixtures';

const ouvrir = async (page, id) => {
  await page.goto(`/laboratoire/experiences/${id}`);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('.sv-toile canvas')).toBeVisible({ timeout: 60_000 });
};

test('pause, vitesse et légendes', async ({ page }) => {
  await ouvrir(page, 'membres-deplacement-6e');
  const c = (id) => page.locator(`[data-commande="${id}"]`);
  for (const id of ['zoom+', 'zoom-', 'recentrer']) await c(id).click();
  await c('pause').click();
  await expect(c('pause')).toHaveAttribute('aria-label', 'Reprendre l’animation');
  await c('vitesse').click();
  await expect(c('vitesse')).toHaveText('× 2');
  // Changer la vitesse relance l'animation.
  await expect(c('pause')).toHaveAttribute('aria-label', 'Mettre l’animation en pause');
  await c('vitesse').click();
  await expect(c('vitesse')).toHaveText('× 0,25');
  await c('legendes').click();
  await expect(page.locator('.sv-etiquette--legende', { hasText: 'Tilapia du Nil' })).toBeAttached();
  await c('legendes').click();
  await expect(page.locator('.sv-etiquette--legende')).toHaveCount(0);
});

test('plein écran : outils, réglages et mesures restent à portée', async ({ page }) => {
  await ouvrir(page, 'cellules-microscope-6e');
  await page.getByRole('button', { name: 'Plein écran' }).click();
  await expect(page.locator('.lb-principal.is-plein')).toBeVisible();
  await expect(page.locator('.lb-outils')).toBeInViewport();
  await page.locator('[data-panneaux]').click();
  await page.locator('[data-reglage="lame-joue"]').click();
  await expect(page.locator('.cm-obs [data-champ="joue"]')).toBeVisible();
  await page.locator('[data-panneaux]').click();
  await page.getByRole('button', { name: 'Quitter le plein écran' }).click();
  await expect(page.locator('.lb-principal.is-plein')).toHaveCount(0);
});
