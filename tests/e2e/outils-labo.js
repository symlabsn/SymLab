// Gestes communs aux tests des ateliers du laboratoire (ordinateur et téléphone).
import { expect } from './fixtures';

/** Renvoie les gestes liés à une page et à un projet de test. */
export function gestes(page, testInfo) {
  const onglet = async (nom) => {
    if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
  };
  const o = {
    onglet,
    async ouvrir(id) {
      await page.goto(`/laboratoire/experiences/${id}`);
      await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
    },
    en2D: () => page.getByRole('button', { name: 'Passer en vue 2D' }).click(),
    geste: (g) => page.locator(`[data-geste="${g}"]`).first().click(),
    async materiel(...l) {
      for (const m of l) await page.locator(`[data-materiel="${m}"]`).click();
    },
    async regler(valeurs) {
      await onglet('Réglages');
      for (const [id, v] of Object.entries(valeurs)) await page.locator(`[data-reglage="${id}"]`).fill(String(v));
    },
    /** Touche un bouton de choix des réglages : choisir('dim', 3). */
    async choisir(attribut, valeur) {
      await onglet('Réglages');
      await page.locator(`[data-${attribut}="${valeur}"]`).first().click();
    },
    async enregistrer() {
      await onglet('Mesures');
      await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
    },
    async defi(nom) {
      await page.getByRole('radio', { name: 'Mode Défi' }).click();
      await onglet('Guide');
      await page.getByRole('radio', { name: nom }).click();
    },
    async verifier(texte) {
      await onglet('Guide');
      await page.getByRole('button', { name: /Vérifier/ }).first().click();
      await expect(page.locator('#lb-guide')).toContainText(texte);
    },
    async progression(n) {
      await onglet('Guide');
      await expect(page.locator('.lb-progression')).toContainText(`${n} étape(s) sur ${n}`);
    },
  };
  return o;
}
