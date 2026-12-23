// Ateliers de 4e : chacun s'ouvre, tous ses boutons répondent en 2D, une mesure s'enregistre et la
// scène 3D s'affiche, sur ordinateur et sur téléphone. Les protocoles et les défis complets sont
// joués sans navigateur dans tests/unit/labo-*.test.ts.
import { EXPERIENCES_4E } from '../../src/lab-engine/experiences/registre-4e';
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

test.use({ reducedMotion: 'reduce' });

for (const exp of EXPERIENCES_4E) {
  test(`${exp.id} : tous les gestes en 2D, puis la scène 3D`, async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    const erreurs = [];
    page.on('pageerror', (e) => erreurs.push(String(e)));
    const g = gestes(page, testInfo);
    await g.ouvrir(exp.id);
    await g.en2D();
    await expect(page.locator('.lb-rendu svg').first()).toBeVisible();
    for (const m of exp.materiel) {
      await g.materiel(m.equipement);
      const n = await page.locator('.lb-outils [data-geste]').count();
      for (let i = 0; i < n; i++) {
        const b = page.locator('.lb-outils [data-geste]').nth(i);
        if ((await b.count()) && (await b.isEnabled())) await b.click();
      }
    }
    await g.enregistrer();
    await expect(page.locator('#lb-tableau tbody tr').first()).toBeVisible();
    await page.getByRole('button', { name: 'Passer en vue 3D' }).click();
    await expect(page.locator('.lb-rendu canvas').first()).toBeVisible({ timeout: 60_000 });
    await page.waitForTimeout(1500);
    expect(erreurs).toEqual([]);
  });
}
