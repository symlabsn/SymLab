// Outils partagés des tests de bout en bout.
import { test as base, expect } from '@playwright/test';

export { expect };

export const NOTEBOOK_KEY = 'symlab-labo-v1';
export const INVESTIGATION_IDS = ['pendule', 'ohm', 'ressort', 'coeur', 'bissap', 'reaction'];
export const LAB_PAGES = ['/labo', '/labo/cahier', '/labo/libre', ...INVESTIGATION_IDS.map((id) => `/labo/${id}`)];

/** Le visiteur est déjà inscrit : la fenêtre d'accueil du site ne cache pas le labo. */
export const test = base.extend({
  // (Le second argument est le « use » de Playwright, renommé pour ne pas être pris pour un hook React.)
  page: async ({ page }, provide) => {
    await page.addInitScript(() => {
      if (!window.localStorage.getItem('symlab_user_data')) {
        window.localStorage.setItem('symlab_user_data', JSON.stringify({ firstName: 'Élève', lastName: 'Test', id: 'user_e2e' }));
      }
    });
    await provide(page);
  },
});

/** Place un cahier de labo dans le navigateur avant le premier chargement (une seule fois par onglet). */
export async function seedNotebook(page, store) {
  await page.addInitScript(
    ([key, value]) => {
      if (window.sessionStorage.getItem('e2e-seeded')) return;
      window.localStorage.setItem(key, JSON.stringify(value));
      window.sessionStorage.setItem('e2e-seeded', '1');
    },
    [NOTEBOOK_KEY, store]
  );
}

export const readNotebook = (page) =>
  page.evaluate((key) => JSON.parse(window.localStorage.getItem(key) || 'null'), NOTEBOOK_KEY);

/** Attend que la page du labo ait relu le cahier de l'appareil. */
export async function waitForLab(page) {
  await expect(page.locator('.labo-page').first()).toBeVisible();
  await expect(page.getByText(/Ouverture de ton cahier de labo/)).toHaveCount(0);
}

/** Règle un curseur au clavier, comme un élève qui n'utilise pas la souris. */
export async function setSlider(slider, target) {
  await slider.focus();
  const current = Number(await slider.inputValue());
  const key = target > current ? 'ArrowRight' : 'ArrowLeft';
  for (let i = 0; i < Math.abs(target - current); i += 1) await slider.press(key);
  await expect(slider).toHaveValue(String(target));
}

/** Investigation commencée, ouverte directement sur l'étape « Expérience ». */
export const atExperimentStep = (id) => ({
  inv: { [id]: { createdAt: Date.now(), updatedAt: Date.now(), step: 2, maxStep: 2, mode: 'virtual', rows: [], version: '1.0' } },
  free: {},
  profile: { name: '', classe: '' },
});
