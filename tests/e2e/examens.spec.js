// Préparation aux examens : un élève choisit un sujet blanc, vérifie ses réponses, lit le corrigé et se note.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures.js';

const filtre = (page, groupe, nom) => page.getByRole('group', { name: groupe }).getByRole('button', { name: nom, exact: true });

test('un sujet blanc du BFEM : vérifier ses réponses, puis lire le corrigé', async ({ page }) => {
  await page.goto('/exams');
  await expect(page.getByRole('heading', { level: 1, name: 'Préparer le BFEM et le BAC' })).toBeVisible();
  await filtre(page, 'Examen', 'BFEM (3e)').click();
  await expect(page).toHaveURL(/examen=bfem/);
  await page.getByRole('link', { name: /BFEM mathématiques — sujet blanc n° 1/ }).click();

  await expect(page.getByRole('heading', { level: 1, name: /BFEM mathématiques — sujet blanc n° 1/ })).toBeVisible();
  await expect(page.getByText('Ce n’est pas un sujet officiel.')).toBeVisible();
  // Les formules sont rendues (KaTeX) et aucune commande LaTeX ne s'affiche en clair.
  const carte = page.locator('.exam-carte');
  await expect(carte.locator('.katex').first()).toBeVisible();
  await expect(carte).not.toContainText('Rightarrow');

  const reponse = page.locator('#rep-bfem-maths-racines-factorisation-2');
  const question = page.locator('form').filter({ has: reponse });
  await reponse.fill('12');
  await question.getByRole('button', { name: 'Vérifier' }).click();
  await expect(question.getByRole('status')).toContainText('Pas encore');
  await reponse.fill('11');
  await question.getByRole('button', { name: 'Vérifier' }).click();
  await expect(question.getByRole('status')).toHaveText('Juste !');
  await expect(carte).toContainText('1 / ');

  await page.getByRole('button', { name: 'Corrigé' }).click();
  await expect(carte).toContainText('identité');
  await expect(carte).toContainText('Ta réponse était juste.');
  await expect(reponse).toHaveCount(0);

  // Le retour au catalogue garde l'examen et la matière.
  await page.getByRole('link', { name: 'Tous les sujets' }).click();
  await expect(filtre(page, 'Examen', 'BFEM (3e)')).toHaveAttribute('aria-pressed', 'true');
  await expect(filtre(page, 'Matière', 'Mathématiques')).toHaveAttribute('aria-pressed', 'true');
});

test('une question à choix, puis la note sur 20 au corrigé', async ({ page }) => {
  await page.goto('/exams/bfem-maths-blanc-2');
  const choix = page.locator('form').filter({ has: page.getByRole('radio') }).first();
  await choix.getByRole('button', { name: 'Vérifier' }).click();
  await expect(choix.getByRole('status')).toHaveText('Choisis d’abord une réponse.');
  await choix.getByRole('radio').first().check();
  await choix.getByRole('button', { name: 'Vérifier' }).click();
  await expect(choix.getByRole('status')).toHaveText(/Juste !|Pas encore/);

  await page.getByRole('button', { name: 'Corrigé' }).click();
  const note = page.getByRole('status').filter({ hasText: 'Ma note' });
  await expect(note).toContainText('/ 20');
  const avant = await note.textContent();
  await page.getByRole('group', { name: /Points obtenus/ }).first().getByText('tout').click();
  await expect(note).not.toHaveText(avant);
});

test('un sujet de SVT du bac : documents, figures et consigne se suivent', async ({ page }) => {
  await page.goto('/exams/bac-s1-svt-blanc-3');
  const carte = page.locator('.exam-carte');
  await expect(carte.getByRole('img').first()).toBeVisible();
  await expect(carte).not.toContainText('[figure]');
  await expect(carte.getByRole('table').first()).toBeVisible();
  // Rien ne dépasse de l'écran.
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('les filtres ne montrent que la série et la matière choisies', async ({ page }) => {
  await page.goto('/exams');
  await filtre(page, 'Examen', 'BAC S2').click();
  await expect(page.getByRole('link', { name: /BAC S2 mathématiques — sujet blanc n° 1/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /BAC S1 mathématiques/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Similitude directe/ })).toHaveCount(0);

  await filtre(page, 'Matière', 'SVT').click();
  await expect(page.getByRole('link', { name: /BAC S2 SVT — sujet blanc n° 1/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /mathématiques — sujet blanc/ })).toHaveCount(0);

  // L'adresse garde le choix : on peut la partager.
  await page.reload();
  await expect(filtre(page, 'Examen', 'BAC S2')).toHaveAttribute('aria-pressed', 'true');
  await expect(filtre(page, 'Matière', 'SVT')).toHaveAttribute('aria-pressed', 'true');
});

for (const sujet of ['bfem-svt-blanc-2', 'bac-pc-blanc-4']) {
  test(`accessibilité du sujet et du corrigé : ${sujet}`, async ({ page }) => {
    await page.goto(`/exams/${sujet}`);
    for (const vue of ['Sujet', 'Corrigé']) {
      await page.getByRole('button', { name: vue, exact: true }).click();
      // Le changement d'onglet a une transition de couleur : on attend sa fin avant de mesurer les contrastes.
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a instanceof CSSTransition).map((a) => a.finished.catch(() => {}))));
      const { violations } = await new AxeBuilder({ page }).include('.exam-page').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => `${v.id} → ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' ; ')}`), vue).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    }
  });
}
