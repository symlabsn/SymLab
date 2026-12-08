// Le labo fonctionne sans connexion : on coupe vraiment le serveur, pas seulement le réseau simulé.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { NOTEBOOK_KEY, expect, readNotebook, test, waitForLab } from './fixtures';

const PORT = Number(process.env.E2E_OFFLINE_PORT || 3101);
const BASE = `http://localhost:${PORT}`;
const NEXT_BIN = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');

let server;

async function startServer() {
  server = spawn(process.execPath, [NEXT_BIN, 'start', '-p', String(PORT)], { cwd: process.cwd(), stdio: 'ignore' });
  for (let i = 0; i < 120; i += 1) {
    try {
      if ((await fetch(`${BASE}/labo`)).ok) return;
    } catch {
      // pas encore prêt
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Le serveur de test hors connexion ne démarre pas.');
}

async function stopServer() {
  if (!server || server.exitCode !== null) return;
  const exited = new Promise((r) => server.once('exit', r));
  server.kill('SIGTERM');
  await exited;
}

test.describe.configure({ mode: 'serial' });
test.skip(({ browserName }) => browserName !== 'chromium', 'Service worker piloté avec Chromium');

test.beforeAll(startServer);
test.afterAll(stopServer);

test('une fois le labo ouvert en ligne, tout fonctionne sans connexion', async ({ page }) => {
  // 1. En ligne : l'élève ouvre l'accueil du labo, qui enregistre tout sur l'appareil.
  await page.goto(`${BASE}/labo`);
  await expect(page.getByText('Prêt à fonctionner hors connexion sur cet appareil')).toBeVisible({ timeout: 60_000 });
  await page.waitForLoadState('networkidle');

  // 2. Plus de connexion du tout.
  await stopServer();

  // 3. Une investigation jamais ouverte : la page, la paillasse virtuelle et l'enregistrement des mesures.
  await page.evaluate(
    ([key]) => {
      const s = JSON.parse(window.localStorage.getItem(key) || '{"inv":{},"free":{}}');
      s.inv = { ...s.inv, ohm: { createdAt: Date.now(), step: 2, maxStep: 2, mode: 'virtual', rows: [] } };
      window.localStorage.setItem(key, JSON.stringify(s));
    },
    [NOTEBOOK_KEY]
  );
  await page.goto(`${BASE}/labo/ohm`);
  await waitForLab(page);
  await expect(page.getByRole('heading', { level: 1, name: 'La loi d’Ohm' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Circuit : générateur/ })).toBeVisible();
  await page.getByRole('button', { name: 'Fermer l’interrupteur' }).click();
  await page.getByRole('button', { name: 'Noter U et I dans mon tableau' }).click();
  await expect.poll(async () => (await readNotebook(page)).inv.ohm.rows.length).toBe(1);

  // 4. Le cahier de labo et le labo libre.
  await page.goto(`${BASE}/labo/cahier`);
  await expect(page.getByRole('heading', { level: 1, name: 'Mon cahier de labo' })).toBeVisible();
  await page.goto(`${BASE}/labo/libre`);
  await waitForLab(page);
  await expect(page.getByRole('button', { name: 'Nouvelle expérience vierge' })).toBeVisible();

  // 5. Une page jamais visitée : une page d'explication, pas l'erreur du navigateur.
  await page.goto(`${BASE}/about`);
  await expect(page).toHaveTitle(/Hors connexion/);
});
