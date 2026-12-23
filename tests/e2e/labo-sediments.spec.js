// Atelier « origine des roches sédimentaires » (SVT 5e, L11) : rivière, grains, sables, bassin, roches, défis,
// vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'roches-sedimentaires-5e';
test.use({ reducedMotion: 'reduce' });
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');

test('mode guidé : rivière, grains, sables, bassin, roches', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('riviere-coupee', 'vitrine-grains', 'bassin-coupe', 'cinq-roches');
  await g.geste('poste-voyage');
  await g.geste('lacher');
  await expect(page.locator('[data-depot="galets"]').first()).toHaveAttribute('data-zone', 'riviere');
  await toucher(page.locator('[data-depot="argile"]'));
  await expect(panneau(page)).toHaveAttribute('data-zone', 'large');
  await g.enregistrer();
  await regler(page, 'debit', 300);
  await expect(page.locator('[data-depot]')).toHaveCount(0);
  await g.geste('lacher');
  await g.enregistrer();
  await g.geste('poste-grains');
  await regler(page, 'km', 600);
  await expect(panneau(page)).toHaveAttribute('data-type', 'emousse-luisant');
  await g.enregistrer();
  await g.geste('agent-vent');
  await regler(page, 'km', 300);
  await expect(panneau(page)).toHaveAttribute('data-type', 'rond-mat');
  await g.enregistrer();
  await toucher(page.locator('[data-loupe="plage"]'));
  await toucher(page.locator('[data-compare="grain-non-use"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('Regarde encore');
  await toucher(page.locator('[data-compare="grain-emousse-luisant"]'));
  await toucher(page.locator('[data-loupe="granite"]'));
  await toucher(page.locator('[data-compare="grain-non-use"]'));
  await toucher(page.locator('[data-loupe="dune"]'));
  await toucher(page.locator('[data-compare="grain-rond-mat"]'));
  await expect(panneau(page)).toHaveAttribute('data-sable', 'juste');
  await g.geste('poste-bassin');
  for (const d of ['sable', 'argile', 'coquilles', 'sable']) await g.geste(`depot-${d}`);
  await g.enregistrer();
  await regler(page, 'enfoui', 2500);
  await expect(panneau(page)).toHaveAttribute('data-roche', 'true');
  await toucher(page.locator('[data-couche="c0"]'));
  await expect(panneau(page)).toContainText('Grès');
  await g.enregistrer();
  await g.geste('poste-roches');
  for (const r of ['gres', 'argile', 'calcaire', 'craie', 'sel-gemme']) {
    await toucher(page.locator(`[data-choix="${r}"]`));
    await g.geste('test-loupe');
    await g.geste('test-acide');
  }
  await expect(panneau(page)).toContainText('Pas de bulles');
  await g.geste('tableau');
  await toucher(page.locator('[data-compare="origine-gres-chimique"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('Sable déposé');
  for (const c of ['gres-detritique', 'argile-detritique', 'calcaire-biologique', 'craie-biologique', 'sel-gemme-chimique']) await toucher(page.locator(`[data-compare="origine-${c}"]`));
  await expect(panneau(page)).toHaveAttribute('data-tableau', 'juste');
  await g.enregistrer();
  await g.progression(7);
});

test('défis : galets à la mer, falaise, grain de dune', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Des galets jusqu’à la mer');
  await g.geste('poste-voyage');
  await regler(page, 'debit', 270);
  await g.geste('lacher');
  await g.enregistrer();
  await g.verifier('les galets voyagent plus loin');
  await g.defi('Reconstituer la falaise');
  await g.geste('poste-bassin');
  for (const d of ['galets', 'sable', 'argile', 'coquilles', 'sel']) await g.geste(`depot-${d}`);
  await regler(page, 'enfoui', 2000);
  await g.enregistrer();
  await g.verifier('La coupe raconte cette histoire');
  await g.defi('Un grain de dune en 150 km');
  await g.geste('poste-grains');
  await g.geste('agent-vent');
  await regler(page, 'km', 150);
  await g.enregistrer();
  await g.verifier('Le vent use les grains plus vite');
});

test('rivière, grains, bassin et roches s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 40_000 });
  await g.geste('lacher');
  await g.geste('poste-bassin');
  await g.geste('depot-sable');
  await g.geste('depot-coquilles');
  await expect(page.locator('[data-legende="c1"]')).toBeVisible({ timeout: 40_000 });
  await toucher(page.locator('[data-legende="c1"]'));
  await expect(panneau(page)).toContainText('Débris de coquilles');
  for (const p of ['grains', 'roches']) {
    await g.geste(`poste-${p}`);
    await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  }
  await g.geste('test-acide');
  await expect(panneau(page)).toContainText('Pas de bulles');
});

test('la leçon mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l11-origine-des-roches-sedimentaires');
  await expect(page.locator(`a[href*="/laboratoire/experiences/${EXP}"]`).first()).toBeVisible();
});
