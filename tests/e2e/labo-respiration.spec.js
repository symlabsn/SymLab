// Atelier « respiration des animaux » (SVT 5e, L5) : trajets, comptage, enceinte et témoin,
// surfaces d'échange, défis, vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'respiration-animaux-5e';
test.use({ reducedMotion: 'reduce' });
const TRAJET = {
  enfant: ['poumons', 'nez', 'trachee', 'bronches', 'alveoles', 'sang'],
  tilapia: ['branchies', 'bouche', 'branchies', 'sang'],
  criquet: ['trachees', 'stigmates', 'trachees', 'organes'],
  pigeon: ['poumons', 'narines', 'trachee', 'sacs', 'poumons', 'sang'],
  grenouille: ['poumons', 'narines', 'gorge', 'poumons', 'sang'],
  ver: ['peau', 'peau', 'sang', 'organes'],
};
async function suivre(page, g, a) {
  const [organe, ...lieux] = TRAJET[a];
  await g.geste(`animal-${a}`);
  for (const l of lieux) await page.locator(`button[data-lieu="${l}"]`).click();
  await page.locator(`[data-organe="${organe}"]`).click();
  await expect(page.locator(`[data-organe="${organe}"]`)).toHaveClass(/is-juste/);
}
/** Quinze secondes au chronomètre de l'atelier. */
async function compter(page, g, n) {
  await g.geste('compter');
  await page.locator('[data-geste="plus-un"]').evaluate((b, k) => { for (let i = 0; i < k; i++) setTimeout(() => b.click(), i * 60); }, n);
  await expect(page.locator('[data-compteur="juste"]')).toBeVisible({ timeout: 25_000 });
}
async function regler(page, v) {
  for (const [id, x] of Object.entries(v)) await page.locator(`.rs-curseurs [data-reglage="${id}"]`).fill(String(x));
}

test('mode guidé : six trajets, comptages, enceinte, surfaces', async ({ page }, testInfo) => {
  test.setTimeout(170_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('fiche-respiration', 'compteur-souffle', 'surfaces-geantes', 'enceinte-respiration', 'animaux-transparents');
  // Un piège est expliqué et ne compte pas.
  await page.locator('button[data-lieu="estomac"]').click();
  await expect(page.locator('.lb-pile-messages')).toContainText('pas l’air');
  for (const a of Object.keys(TRAJET)) await suivre(page, g, a);
  await g.geste('animal-enfant');
  await compter(page, g, 5);
  await g.geste('effort');
  await compter(page, g, 10);
  await g.geste('animal-tilapia');
  await g.regler({ temperature: 20 });
  await compter(page, g, 21);
  await g.regler({ temperature: 32 });
  await compter(page, g, 31);
  await g.geste('poste-enceinte');
  for (const c of ['criquets', 'tilapia']) {
    await g.geste(`contenu-${c}`);
    for (let i = 0; i < 4; i++) await g.geste('attendre');
    await expect(page.locator('.rs-panneau')).toHaveAttribute('data-minutes', '120');
    await g.enregistrer();
  }
  await g.geste('poste-surfaces');
  for (const [s, a] of [['alveole', 'eau'], ['branchie', 'air']]) {
    await g.geste(`surface-${s}`);
    await g.enregistrer();
    await g.geste(`milieu-${a}`);
    await g.enregistrer();
    await g.geste('remettre');
  }
  for (const v of [{ replis: 40 }, { epaisseur: 4 }, { courant: 20 }]) {
    await regler(page, v);
    await g.enregistrer();
    await g.geste('remettre');
  }
  await g.progression(7);
});

test('défis : la paroi épaissie, la mare qui chauffe', async ({ page }, testInfo) => {
  test.setTimeout(80_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('La paroi épaissie');
  await g.geste('poste-surfaces');
  await g.geste('surface-alveole');
  await regler(page, { epaisseur: 3 });
  await expect(page.locator('.rs-panneau')).toHaveAttribute('data-passage', '33');
  await g.enregistrer();
  await g.verifier('33 %');
  await g.defi('La mare qui chauffe');
  await g.geste('poste-enceinte');
  await g.geste('contenu-tilapia');
  await g.regler({ temperature: 34 });
  for (let i = 0; i < 3; i++) await g.geste('attendre');
  await g.enregistrer();
  await g.verifier('saison chaude');
});

test('animal transparent, surface géante et enceinte s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await g.geste('animal-criquet');
  await page.locator('button[data-lieu="stigmates"]').click();
  await expect(page.locator('[data-legende="stigmates"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-surfaces');
  await expect(page.locator('.sv-etiquette', { hasText: 'Filament rouge' }).first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-enceinte');
  await expect(page.locator('.sv-etiquette', { hasText: 'Témoin, sans animal' }).first()).toBeVisible({ timeout: 40_000 });
});

test('la leçon 5 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l5-la-respiration-chez-les-animaux-adaptation-aux-differents-milieux');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
