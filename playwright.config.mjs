// Tests de bout en bout (Playwright) : parcours d'élèves, mobile, hors connexion,
// accessibilité, performance et sécurité. Ils tournent sur la version de production :
//   npm run build && npm run test:e2e
import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT || 3100);
const CI = !!process.env.CI;
// WebKit (le moteur de Safari, seul moteur autorisé sur iPhone) est installé dans la CI.
// En local : PW_WEBKIT=1 npm run test:e2e, après l'avoir installé.
const WEBKIT = CI || !!process.env.PW_WEBKIT;
// Hors connexion et performance s'appuient sur des outils propres à Chromium.
const CHROMIUM_ONLY = [/hors-ligne/, /performance/];

export default defineConfig({
  testDir: 'tests/e2e',
  // Les machines de la CI dessinent la 3D sans carte graphique : un atelier y prend plus de temps
  // (jusqu’à 4 minutes pour le plus long, « Courir, voler, nager », sur iPhone).
  timeout: CI ? 480_000 : 90_000,
  expect: { timeout: CI ? 45_000 : 10_000 },
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  workers: CI ? 2 : undefined,
  reporter: CI
    ? [
        ['list'],
        ['html', { open: 'never', outputFolder: 'test-results/playwright-report' }],
        ['junit', { outputFile: 'test-results/playwright/junit.xml' }],
      ]
    : [['list']],
  outputDir: 'test-results/playwright-artifacts',
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'fr-FR',
    timezoneId: 'Africa/Dakar',
    trace: CI ? 'on-first-retry' : 'off',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Le téléphone Android d'entrée de gamme est l'appareil le plus courant des élèves.
    { name: 'android', use: { ...devices['Pixel 7'] } },
    { name: 'ordinateur', use: { ...devices['Desktop Chrome'] }, testIgnore: CHROMIUM_ONLY },
    ...(WEBKIT ? [{ name: 'iphone', use: { ...devices['iPhone 14'] }, testIgnore: CHROMIUM_ONLY }] : []),
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}/labo`,
    reuseExistingServer: !CI,
    timeout: 120_000,
  },
});
