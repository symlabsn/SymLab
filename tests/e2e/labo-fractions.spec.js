// Atelier « Fractions à table : tartines, gâteaux et beignets » (Maths 5e, A3).
// Valeurs : tests/unit/labo-fractions.test.ts.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const ID = 'fractions-5e';
test.use({ reducedMotion: 'reduce' });

test('fractions : parcours guidé complet', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.materiel('cutter-fractions', 'gateaux-ronds', 'recette-beignets', 'bandes-fractions');
  await g.geste('regrouper-4');
  await expect(page.locator('.lb-pile-messages')).toContainText('4 doit diviser');
  await g.geste('regrouper-2');
  await g.geste('regrouper-3');
  await g.enregistrer();
  await expect(page.locator('[data-mesure="a"] output')).toHaveText('2/3');
  await g.geste('scene-gateau');
  await g.geste('superposer');
  await g.enregistrer();
  await g.geste('scene-pain');
  await g.geste('somme');
  await expect(page.locator('.lb-pile-messages')).toContainText('même dénominateur');
  await g.geste('couper-4');
  await g.geste('bande-b');
  await g.geste('couper-3');
  await g.enregistrer();
  await expect(page.locator('[data-mesure="comparaison"] output')).toHaveText('A < B');
  await g.geste('somme');
  await g.enregistrer();
  await expect(page.locator('[data-mesure="resultat"] output')).toHaveText('17/12');
  await g.geste('scene-recette');
  await g.regler({ personnes: 8 });
  await g.enregistrer();
  await expect(page.locator('[data-mesure="farine"] output')).toHaveText('400 g');
  await expect(page.locator('#lb-tableau')).toContainText('A + B = 17/12');
  await g.progression(6);
});

test('fractions : les trois défis', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.defi('En vingtièmes');
  await g.regler({ 'a-d': 5, 'a-n': 3, 'b-d': 20, 'b-n': 12 });
  await g.enregistrer();
  await g.verifier('3/5 = 12/20');
  await g.defi('Une différence');
  await g.regler({ 'a-d': 12, 'a-n': 10, 'b-d': 12, 'b-n': 3 });
  await g.geste('difference');
  await g.enregistrer();
  await g.verifier('7/12');
  await g.defi(/paquet de farine/);
  await g.geste('scene-recette');
  await g.regler({ personnes: 14 });
  await g.enregistrer();
  await g.verifier('700 g de farine');
  await g.geste('plus');
  await g.enregistrer();
  await g.verifier('Bravo : 15 personnes');
});

test('fractions : les trois scènes s’ouvrent en 3D', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  const vue = page.locator('.lb-vue');
  await expect(vue).toContainText('A = 12/18');
  await g.geste('scene-gateau');
  await g.geste('superposer');
  await expect(vue).toContainText('B = 3/4 (voile rose)');
  await g.geste('scene-recette');
  await expect(vue).toContainText('farine : 600 g');
});

test('le chapitre A3 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a3-fractions');
  await expect(page.locator(`a[href="/laboratoire/experiences/${ID}"]`).first()).toBeAttached();
});
