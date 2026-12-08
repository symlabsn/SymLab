// Sécurité et vie privée vues du navigateur.
import { expect, test, waitForLab } from './fixtures';

const HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'SAMEORIGIN',
  'referrer-policy': 'strict-origin-when-cross-origin',
};

for (const url of ['/', '/labo', '/labo/pendule', '/labo/cahier', '/sw.js']) {
  test(`en-têtes de sécurité sur ${url}`, async ({ request }) => {
    const res = await request.get(url);
    expect(res.ok()).toBe(true);
    const headers = res.headers();
    for (const [name, value] of Object.entries(HEADERS)) expect(headers[name], name).toBe(value);
    expect(headers['permissions-policy']).toContain('camera=(self)');
    expect(headers['x-powered-by'], 'le serveur ne doit pas annoncer sa technologie').toBeUndefined();
  });
}

test('le nom de l’élève ne quitte jamais son appareil', async ({ page }) => {
  const NAME = 'Khady Zeinaba Testnom';
  const leaks = [];
  page.on('request', (req) => {
    const blob = `${req.url()} ${req.postData() || ''}`;
    if (/Khady|Zeinaba|Testnom/i.test(decodeURIComponent(blob))) leaks.push(req.url());
  });

  await page.goto('/labo/cahier');
  await waitForLab(page);
  await page.getByLabel('Prénom et nom').fill(NAME);
  await page.getByLabel('Classe').fill('3e C');
  for (const url of ['/labo', '/labo/pendule', '/labo/libre', '/labo/cahier']) {
    await page.goto(url);
    await waitForLab(page);
  }
  await page.waitForLoadState('networkidle');
  expect(leaks, 'requêtes contenant le nom de l’élève').toEqual([]);
});
