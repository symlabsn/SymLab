// Atelier « Multiples et diviseurs, du marché à la gare routière » (Maths 5e, A2).
// Valeurs : tests/unit/labo-diviseurs.test.ts.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const ID = 'diviseurs-5e';
test.use({ reducedMotion: 'reduce' });

test('multiples et diviseurs : parcours guidé complet', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.materiel('grille-nombres', 'arbre-facteurs', 'sol-carrelage', 'cars-rapides', 'jetons');
  for (const c of [1, 2, 3, 4, 6, 8, 12, 24]) {
    await g.regler({ colonnes: c });
    await g.enregistrer();
  }
  await g.regler({ n: 59, colonnes: 7 });
  await g.enregistrer();
  await expect(page.locator('[data-mesure="lignes"] output')).toHaveText('8');
  await expect(page.locator('[data-mesure="reste"] output')).toHaveText('3');
  await g.geste('scene-grille');
  await page.locator('[data-case="84"]').click();
  await g.onglet('Réglages');
  await expect(page.locator('[data-criteres="84"]')).toContainText('8 + 4 = 12');
  await g.geste('crible');
  for (const k of [2, 3, 5, 7]) await g.geste(`table-${k}`);
  await g.enregistrer();
  await expect(page.locator('[data-mesure="retenus"] output')).toHaveText('25');
  await g.geste('scene-facteurs');
  await g.geste('couper-5'); // 5 ne divise pas 84 : refusé.
  for (const k of [2, 2, 3]) await g.geste(`couper-${k}`);
  await g.enregistrer();
  await expect(page.locator('[data-mesure="ecriture"] output')).toHaveText('84 = 2² × 3 × 7');
  await g.choisir('nombre', 36);
  for (const k of [2, 2, 3]) await g.geste(`couper-${k}`);
  await g.enregistrer();
  await g.geste('scene-carrelage');
  await g.regler({ c: 12 });
  await g.enregistrer();
  await expect(page.locator('[data-mesure="entiers"] output')).toHaveText('21');
  await g.geste('scene-cars');
  for (let i = 0; i < 4; i++) await g.geste('prochain'); // 12, 18, 24, 36.
  await g.enregistrer();
  await expect(page.locator('[data-mesure="depart"] output')).toHaveText('A et B');
  await expect(page.locator('#lb-tableau')).toContainText('59 = 7 × 8 + 3');
  await g.progression(7);
});

test('multiples et diviseurs : défis du carreleur et de la gare', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.defi(/carreleur économe/);
  await g.geste('scene-carrelage');
  await g.onglet('Réglages');
  await page.locator('[data-reglage="sol"]').selectOption('1');
  await g.regler({ c: 10 });
  await g.enregistrer();
  await g.verifier('il en existe de plus grands');
  await g.regler({ c: 30 });
  await g.enregistrer();
  await g.verifier('30 cm, le PGCD');
  await g.defi(/gare routière/);
  await g.geste('scene-cars');
  await g.choisir('lignes', 3);
  for (let i = 0; i < 4; i++) await g.geste('prochain'); // 20, 30, 40, 60.
  await g.enregistrer();
  await g.verifier('le PPCM de 20 et 30');
});

test('multiples et diviseurs : les cinq scènes s’ouvrent en 3D', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  const vue = page.locator('.lb-vue');
  await expect(vue).toContainText('24 = 5 × 4 + 4');
  await g.geste('scene-grille');
  await expect(vue).toContainText('12 : diviseurs 1, 2, 3, 4, 6, 12');
  await g.geste('scene-facteurs');
  await expect(vue).toContainText('à couper : 84');
  await g.geste('scene-carrelage');
  await expect(vue).toContainText('reste 4 cm en longueur et 1 cm en largeur');
  await g.geste('scene-cars');
  await g.geste('prochain-b');
  await expect(vue).toContainText('B : part à 6 h 18');
});

test('le chapitre A2 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a2-multiples-et-diviseurs');
  await expect(page.locator(`a[href="/laboratoire/experiences/${ID}"]`).first()).toBeAttached();
});
