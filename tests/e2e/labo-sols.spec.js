// Atelier « diversité des sols » (SVT 5e, L9) : profils, bocaux, texture, infiltration, tableau, défis,
// vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'sols-5e';
test.use({ reducedMotion: 'reduce' });
/** Clic sans viser : sur téléphone, le schéma défile derrière la carte. */
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const regler = (page, id, v) => page.locator(`.rp-panneau [data-reglage="${id}"]`).fill(String(v));
const panneau = (page) => page.locator('.rp-panneau');
const REPONSES = { toucher: [0, 1, 2], passe: [0, 2, 1], garde: [0, 1, 1], culture: [0, 1, 2] };

test('mode guidé : couches, bocaux, toucher, eau, tableau', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('bloc-sol', 'bocaux-sols', 'cube-terre', 'colonnes-sols');
  await g.geste('poste-profil');
  for (const s of ['dior', 'hollalde', 'niayes']) {
    await g.geste(`sol-${s}`);
    for (const n of [1, 2, 3]) await toucher(page.locator(`[data-couche="${s}-${n}"]`));
    await expect(panneau(page)).toHaveAttribute('data-vus', '3');
    await g.enregistrer();
  }
  await g.geste('poste-bocal');
  await g.geste('agiter');
  await g.geste('instant-suivant');
  await g.enregistrer();
  for (const i of [4, 7]) {
    await regler(page, 'instant', i);
    await expect(panneau(page)).toHaveAttribute('data-instant', String(i));
    await g.enregistrer();
  }
  await g.geste('poste-texture');
  await regler(page, 'argile', 5);
  await expect(panneau(page)).toHaveAttribute('data-toucher', 'coule');
  await g.enregistrer();
  await regler(page, 'argile', 45);
  await expect(panneau(page)).toHaveAttribute('data-toucher', 'anneau');
  await g.enregistrer();
  await g.geste('poste-eau');
  await g.geste('verser');
  await toucher(page.locator('[data-colonne="dior"]'));
  await regler(page, 'temps', 8);
  await expect(panneau(page)).toHaveAttribute('data-becher', '188');
  await g.enregistrer();
  await regler(page, 'temps', 14);
  await g.enregistrer();
  await g.geste('tableau');
  await toucher(page.locator('[data-compare="toucher-dior-1"]'));
  await expect(page.locator('.lb-pile-messages')).toContainText('La texture');
  for (const [l, r] of Object.entries(REPONSES)) for (const [i, q] of ['dior', 'hollalde', 'niayes'].entries()) await toucher(page.locator(`[data-compare="${l}-${q}-${r[i]}"]`));
  await expect(panneau(page)).toHaveAttribute('data-tableau', 'juste');
  await g.enregistrer();
  await g.progression(6);
});

test('défis : 100 mL, terre du maraîcher, bocal mystère', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  const composer = async (sable, argile, humus) => {
    await g.geste('poste-texture');
    for (const [k, v] of [['sable', sable], ['argile', argile], ['humus', humus]]) await regler(page, k, v);
  };
  await g.defi('100 mL dans le bécher');
  await composer(80, 17, 7);
  await g.geste('poste-eau');
  await g.geste('verser');
  await regler(page, 'temps', 12);
  await g.enregistrer();
  await g.verifier('150 mL');
  await g.defi('La terre du maraîcher');
  await composer(90, 5, 10);
  await g.geste('poste-eau');
  await g.geste('verser');
  await regler(page, 'temps', 10);
  await g.enregistrer();
  await g.verifier('beaucoup d’humus');
  await g.defi('Le bocal mystère');
  await composer(50, 25, 2);
  await g.geste('poste-bocal');
  await regler(page, 'instant', 7);
  await g.enregistrer();
  await g.verifier('50 % de sable');
});

test('bloc de sol, bocaux, terre grossie et colonnes s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('[data-legende="dior-2"]')).toBeVisible({ timeout: 40_000 });
  await toucher(page.locator('[data-legende="dior-2"]'));
  await expect(panneau(page)).toHaveAttribute('data-vus', '1');
  await g.geste('sol-niayes');
  await expect(page.locator('[data-legende="niayes-3"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-texture');
  await expect(page.locator('[data-legende="sable"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-eau');
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
});

test('la leçon 9 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l9-les-sols-diversite-et-importance');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
