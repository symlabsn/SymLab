// Préparation aux examens : un élève de 3e travaille un sujet blanc du BFEM.
import { expect, test } from './fixtures.js';

test('un sujet blanc du BFEM : vérifier ses réponses, puis lire le corrigé', async ({ page }) => {
  await page.goto('/exams');
  await expect(page.getByRole('heading', { level: 1, name: 'Préparer le BFEM et le BAC' })).toBeVisible();

  await page.getByRole('group', { name: 'Examen' }).getByRole('button', { name: 'BFEM (3e)' }).click();
  await page.getByRole('button', { name: /BFEM mathématiques — sujet blanc n° 1/ }).click();

  const dialog = page.getByRole('dialog', { name: /sujet blanc n° 1/ });
  await expect(dialog).toBeVisible();
  // Les formules sont rendues (KaTeX) et aucune commande LaTeX ne s'affiche en clair.
  await expect(dialog.locator('.katex').first()).toBeVisible();
  await expect(dialog).not.toContainText('Rightarrow');

  const answer = dialog.locator('#rep-bfem-maths-racines-factorisation-2');
  const form = dialog.locator('form').filter({ has: page.locator('#rep-bfem-maths-racines-factorisation-2') });
  await answer.fill('12');
  await form.getByRole('button', { name: 'Vérifier' }).click();
  await expect(form.getByRole('status')).toContainText('Pas encore');
  await answer.fill('11');
  await form.getByRole('button', { name: 'Vérifier' }).click();
  await expect(form.getByRole('status')).toHaveText('Juste !');
  await expect(dialog).toContainText('1 / ');

  await dialog.getByRole('button', { name: 'Corrigé' }).click();
  await expect(dialog).toContainText('identité');
  await expect(dialog.locator('#rep-bfem-maths-racines-factorisation-2')).toHaveCount(0);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('les filtres ne montrent que la série choisie', async ({ page }) => {
  await page.goto('/exams');
  await page.getByRole('group', { name: 'Examen' }).getByRole('button', { name: 'BAC S2' }).click();
  await expect(page.getByRole('button', { name: /BAC S2 mathématiques — sujet blanc n° 1/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /BAC S1 mathématiques/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Similitude directe/ })).toHaveCount(0);
});
