// Atelier « genèse d'un sol » (SVT 5e, L10) : roche, feuilles, film du sol, facteurs, champ, bilan, défis,
// vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'genese-sol-5e';
test.use({ reducedMotion: 'reduce' });
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');

test('mode guidé : roche, feuilles, sol, facteurs, champ, bilan', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('bloc-granite', 'sacs-litiere', 'bloc-genese', 'blocs-compares', 'champ-pente');
  await g.geste('poste-roche');
  await g.geste('film');
  await expect(page.locator('.lb-pile-messages')).toContainText('au moins un agent');
  await g.geste('agent-eau');
  await regler(page, 'ans-roche', 1000);
  await expect(panneau(page)).toHaveAttribute('data-blocs', '68');
  await g.enregistrer();
  await g.geste('agent-chaleur');
  await g.geste('agent-racines');
  await g.enregistrer();
  await g.geste('poste-litiere');
  await regler(page, 'semaines', 8);
  await expect(page.locator('[data-sac="large"]').first()).toContainText('8 g');
  await g.enregistrer();
  await g.geste('poste-temps');
  await g.enregistrer();
  await toucher(page.locator('[data-couche="mere"]'));
  await regler(page, 'temps', 4);
  await g.enregistrer();
  await regler(page, 'temps', 11);
  await expect(panneau(page)).toHaveAttribute('data-epaisseur', '62');
  for (const c of ['litiere', 'humifere', 'accumulation', 'alteree']) await toucher(page.locator(`[data-couche="${c}"]`));
  await expect(panneau(page)).toHaveAttribute('data-vus', '5');
  await g.enregistrer();
  await g.geste('poste-facteurs');
  await regler(page, 'pluie', 200);
  await expect(panneau(page)).toHaveAttribute('data-essai', '36');
  await g.enregistrer();
  await g.geste('comme-temoin');
  await regler(page, 'pente', 30);
  await g.enregistrer();
  await g.geste('poste-proteger');
  await regler(page, 'annees', 50);
  await expect(panneau(page)).toHaveAttribute('data-perdu', '15');
  await g.enregistrer();
  await g.geste('pratique-paille');
  await g.geste('pratique-cordons');
  await regler(page, 'annees', 50);
  await g.enregistrer();
  await g.geste('tableau');
  await toucher(page.locator('[data-compare="pluie-0"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('Refais l’essai');
  for (const c of ['pluie-1', 'vegetation-0', 'pente-1', 'duree-0']) await toucher(page.locator(`[data-compare="${c}"]`));
  await expect(panneau(page)).toHaveAttribute('data-tableau', 'juste');
  await g.enregistrer();
  await g.progression(7);
});

test('film accéléré, puis défis : 50 cm, pente forte, un siècle', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.geste('poste-temps');
  await g.geste('film');
  await expect(panneau(page)).toHaveAttribute('data-epaisseur', /^[2-9]/, { timeout: 15_000 });
  await g.geste('film');
  await g.defi('Un sol de 50 cm');
  await g.geste('poste-facteurs');
  await regler(page, 'temps', 11);
  await regler(page, 'pluie', 400);
  await g.enregistrer();
  await g.verifier('moins de pluie');
  await g.defi('Sauver la pente');
  await g.geste('poste-facteurs');
  await regler(page, 'temps', 11);
  await regler(page, 'pente', 30);
  await regler(page, 'vegetation', 100);
  await g.enregistrer();
  await g.verifier('retiennent la terre');
  await g.defi('Un siècle sans perdre sa terre');
  await g.geste('poste-proteger');
  for (const p of ['paille', 'cordons', 'compost']) await g.geste(`pratique-${p}`);
  await regler(page, 'annees', 100);
  await g.enregistrer();
  await g.verifier('le compost garde l’humus');
});

test('roche, sacs, bloc, comparaison et champ s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-temps');
  await regler(page, 'temps', 11);
  await expect(page.locator('[data-legende="accumulation"]')).toBeVisible({ timeout: 40_000 });
  await toucher(page.locator('[data-legende="accumulation"]'));
  await expect(panneau(page)).toHaveAttribute('data-vus', '1');
  for (const p of ['litiere', 'facteurs', 'proteger']) {
    await g.geste(`poste-${p}`);
    await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  }
});

test('la leçon 10 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l10-la-genese-et-l-evolution-des-sols');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
