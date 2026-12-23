// Atelier « Les puissances, de la branche à la Lune » (Maths 5e, A1).
// Valeurs : tests/unit/labo-puissances-grandeurs.test.ts.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const ID = 'puissances-grandeurs-5e';
test.use({ reducedMotion: 'reduce' });

test('puissances : parcours guidé complet', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.materiel('dalle-cuve', 'papier-plie', 'arbre-puissances');
  await g.geste('plus');
  await g.geste('plus');
  await g.enregistrer();
  await expect(page.locator('[data-mesure="bouts"]')).toContainText('32');
  await g.regler({ a: 3, n: 4 });
  await g.enregistrer();
  await expect(page.locator('[data-mesure="produit"]')).toContainText('12');
  await g.geste('station-aires');
  await g.regler({ cote: 1.5 });
  await g.enregistrer();
  await g.regler({ cote: 0.5 });
  await g.enregistrer();
  await expect(page.locator('[data-mesure="mesure"]')).toContainText('0,25 m²');
  await g.geste('cube');
  await g.enregistrer();
  await g.geste('station-pliage');
  await g.regler({ plis: 13 });
  await g.geste('plier');
  await g.enregistrer();
  await expect(page.locator('[data-mesure="epaisseur"]')).toContainText('1,64 m');
  await g.progression(6);
});

test('puissances : les trois défis', async ({ page }, testInfo) => {
  test.slow();
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.defi(/Plus haut que le minaret/);
  await g.regler({ plis: 20 });
  await g.enregistrer();
  await g.verifier('Bravo : 20 plis');
  await g.defi(/Arbres jumeaux/);
  await g.regler({ a: 2, n: 4 });
  await g.enregistrer();
  await g.regler({ a: 4, n: 2 });
  await g.enregistrer();
  await g.verifier('2⁴ = 4²');
  await g.defi(/cube plus petit/);
  await g.regler({ cote: 0.8 });
  await g.enregistrer();
  await g.geste('cube');
  await g.enregistrer();
  await g.verifier('0,512 < 0,64');
});

test('puissances : les trois scènes s’ouvrent en 3D', async ({ page }, testInfo) => {
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  const vue = page.locator('.lb-vue');
  await expect(vue).toContainText('2³ = 8');
  await g.geste('station-aires');
  await expect(vue).toContainText('unité : 1 m²');
  await g.geste('station-pliage');
  await g.geste('plier');
  await expect(vue).toContainText('4 plis : 1,6 mm');
});
