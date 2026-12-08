// Temps de chargement sur un téléphone modeste avec une connexion 3G/4G moyenne.
// Les valeurs mesurées sont jointes au rapport ; le test échoue si un budget est dépassé.
import { expect, test } from './fixtures';

// Réseau mobile moyen (~1,6 Mbit/s, 150 ms de latence) et processeur 4 fois plus lent qu'un ordinateur.
const NETWORK = { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 };
const CPU_SLOWDOWN = 4;

// Budgets : affichage du contenu principal (LCP) et JavaScript téléchargé (compressé).
const BUDGETS = {
  '/labo': { lcpMs: 4000, jsKb: 260 },
  '/labo/pendule': { lcpMs: 4000, jsKb: 280 },
  '/labo/cahier': { lcpMs: 4000, jsKb: 260 },
};

test.skip(({ browserName }) => browserName !== 'chromium', 'Mesures avec les outils de Chromium');

for (const [url, budget] of Object.entries(BUDGETS)) {
  test(`chargement de ${url} sur mobile`, async ({ page }, testInfo) => {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', NETWORK);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });

    await page.goto(url, { waitUntil: 'load' });
    const lcp = await page.evaluate(
      () =>
        new Promise((resolve) => {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            resolve(entries[entries.length - 1].startTime);
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          setTimeout(() => resolve(null), 10_000);
        })
    );
    const jsBytes = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((r) => r.initiatorType === 'script' || /\.js(\?|$)/.test(r.name))
        .reduce((n, r) => n + (r.transferSize || 0), 0)
    );
    const jsKb = Math.round(jsBytes / 1024);
    testInfo.annotations.push({ type: 'LCP', description: `${Math.round(lcp)} ms (budget ${budget.lcpMs} ms)` });
    testInfo.annotations.push({ type: 'JavaScript', description: `${jsKb} Ko compressés (budget ${budget.jsKb} Ko)` });

    expect(lcp, 'LCP mesuré').not.toBeNull();
    expect(lcp, 'affichage du contenu principal (ms)').toBeLessThan(budget.lcpMs);
    expect(jsKb, 'JavaScript téléchargé (Ko)').toBeLessThan(budget.jsKb);
  });
}
