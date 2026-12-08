// Accessibilité et rendu : chaque page du labo, sur téléphone et sur ordinateur.
// Les captures d'écran sont jointes au rapport pour la validation humaine avant mise en production.
import AxeBuilder from '@axe-core/playwright';
import { INVESTIGATION_IDS, LAB_PAGES, atExperimentStep, expect, seedNotebook, test, waitForLab } from './fixtures';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function check(page, testInfo, name) {
  await waitForLab(page);
  // Obstacles graves ou critiques (WCAG 2.1 AA) dans le contenu du labo.
  const { violations } = await new AxeBuilder({ page }).include('.labo-page').withTags(WCAG).analyze();
  const blocking = violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id} (${v.impact}) : ${v.help} → ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' ; ')}`);
  expect(blocking, 'obstacles d’accessibilité').toEqual([]);

  // Rien ne déborde sur le côté : sur un petit écran, l'élève ne doit jamais défiler horizontalement.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'débordement horizontal (px)').toBeLessThanOrEqual(1);

  await testInfo.attach(`${name}.png`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
}

for (const url of LAB_PAGES) {
  test(`page ${url}`, async ({ page }, testInfo) => {
    await page.goto(url);
    await check(page, testInfo, url.replaceAll('/', '_'));
  });
}

for (const id of INVESTIGATION_IDS) {
  test(`paillasse virtuelle « ${id} »`, async ({ page }, testInfo) => {
    await seedNotebook(page, atExperimentStep(id));
    await page.goto(`/labo/${id}`);
    await expect(page.getByRole('heading', { name: 'Étape 3 · Expérience' })).toBeVisible();
    await expect(page.getByText('Installation de la paillasse…')).toHaveCount(0);
    await check(page, testInfo, `paillasse_${id}`);
  });
}

test.describe('en mode sombre', () => {
  test.use({ colorScheme: 'dark' });
  for (const url of LAB_PAGES.slice(0, 4)) {
    test(`page ${url}`, async ({ page }, testInfo) => {
      await page.goto(url);
      await check(page, testInfo, `sombre${url.replaceAll('/', '_')}`);
    });
  }
});

test('sur le plus petit écran courant (360 px), rien ne déborde', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const url of LAB_PAGES) {
    await page.goto(url);
    await waitForLab(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `débordement sur ${url}`).toBeLessThanOrEqual(1);
  }
});
