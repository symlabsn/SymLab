// Atelier « gestion des roches sédimentaires » (SVT 5e, L12) : usages, carte, carrière, remise en état, défis,
// vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'carriere-5e';
test.use({ reducedMotion: 'reduce' });
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');

test('mode guidé : usages, sites, carrière, remise en état, plan raisonné', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('roches-usages', 'carte-sites', 'carriere-coupe', 'carriere-apres');
  await g.geste('poste-usages');
  await toucher(page.locator('[data-compare="objet-engrais"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('ne vient pas de cette roche');
  for (const o of ['ciment', 'briques', 'engrais', 'beton', 'poisson']) await toucher(page.locator(`[data-compare="objet-${o}"]`));
  await expect(panneau(page)).toHaveAttribute('data-usages', '5');
  await g.enregistrer();
  await g.geste('poste-carte');
  await g.enregistrer();
  await g.geste('site-champs');
  await expect(panneau(page)).toHaveAttribute('data-site', 'champs');
  await g.enregistrer();
  await toucher(page.locator('[data-site-carte="plateau"]'));
  await expect(panneau(page)).toContainText('nappe à 30 m');
  await g.enregistrer();
  await g.geste('poste-carriere');
  await regler(page, 'profondeur', 25);
  await regler(page, 'ans', 20);
  await expect(panneau(page)).toContainText('boueuse');
  await g.enregistrer();
  for (const m of ['decantation', 'recyclage', 'terre']) await g.geste(`mesure-${m}`);
  await expect(panneau(page)).toContainText('claire');
  await toucher(page.locator('[data-couche="nappe"]'));
  await expect(panneau(page)).toContainText('Les puits du village');
  await g.enregistrer();
  await g.geste('poste-apres');
  await regler(page, 'apres', 20);
  await expect(panneau(page)).toContainText('Falaises dangereuses');
  await g.enregistrer();
  await g.geste('avenir-foret');
  await regler(page, 'apres', 20);
  await expect(panneau(page)).toHaveAttribute('data-vegetation', '87');
  await g.geste('tableau');
  await expect(panneau(page)).toHaveAttribute('data-tableau', 'raisonne');
  await g.enregistrer();
  await g.progression(7);
});

test('défis : peu de terrain, bon voisin, quatre partout', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  const plan = async (site, extraction, profondeur, ...mesures) => {
    await g.geste('poste-carte');
    await g.geste(`site-${site}`);
    await g.geste('poste-carriere');
    await regler(page, 'extraction', extraction);
    await regler(page, 'profondeur', profondeur);
    await regler(page, 'ans', 20);
    for (const m of mesures) await g.geste(`mesure-${m}`);
  };
  await g.defi('Six millions de tonnes, peu de terrain');
  await plan('plateau', 240, 30, 'recyclage');
  await g.enregistrer();
  await g.verifier('recycler épargne de la surface');
  await g.defi('Un bon voisin');
  await plan('village', 200, 30, 'arrosage', 'ecran', 'recyclage');
  await g.enregistrer();
  await g.verifier('un écran et des pistes arrosées');
  await g.defi('Quatre sur cinq partout');
  await plan('plateau', 200, 25, 'decantation', 'recyclage');
  await g.geste('poste-apres');
  await g.geste('avenir-eau');
  await g.enregistrer();
  await g.verifier('sans coûter trop cher');
});

test('usages, carte, carrière et remise en état s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-carte');
  await g.geste('site-plateau');
  await g.geste('poste-carriere');
  await regler(page, 'ans', 10);
  await expect(page.locator('[data-legende="calcaire"]')).toBeVisible({ timeout: 40_000 });
  await toucher(page.locator('[data-legende="calcaire"]'));
  await expect(panneau(page)).toContainText('gradins');
  await g.geste('poste-apres');
  await g.geste('avenir-eau');
  await regler(page, 'apres', 20);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(panneau(page)).toContainText('Eau gardée');
});

test('la leçon mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l12-importance-et-gestion-des-roches-sedimentaires');
  await expect(page.locator(`a[href*="/laboratoire/experiences/${EXP}"]`).first()).toBeVisible();
});
