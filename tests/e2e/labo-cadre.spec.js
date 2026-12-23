// Atelier « cadre de vie » (SVT 5e, L1) : protocole guidé complet, défis, plan 2D, maquettes 3D,
// lien depuis la leçon. Les valeurs viennent du modèle (tests/unit/labo-cadre.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'cadre-de-vie-5e';
test.use({ reducedMotion: 'reduce' });

/** Note une série de critères : { proprete: 'moyen', … }. */
async function noter(page, g, notes) {
  for (const [c, n] of Object.entries(notes)) {
    await g.onglet('Réglages');
    if ((await page.locator(`[data-critere="${c}"]`).getAttribute('aria-pressed')) !== 'true') await page.locator(`[data-critere="${c}"]`).click();
    await expect(page.locator(`[data-critere-ouvert="${c}"]`)).toBeVisible();
    await page.locator(`[data-niveau="${n}"]`).click();
  }
}
const aller = async (g, ...l) => {
  for (const x of l) await g.geste(x);
};

test('mode guidé : grille des trois milieux, hivernage, canal, forêt dégradée, projet', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('maquettes-cadre', 'grille-cadre', 'boite-amenagements', 'calendrier-cadre');
  await noter(page, g, { proprete: 'bon' });
  await expect(page.locator('.lb-pile-messages')).toContainText('Relis la règle');
  await noter(page, g, { proprete: 'moyen', eau: 'moyen', evacuation: 'bon', vegetation: 'mauvais', calme: 'mauvais', services: 'moyen' });
  await g.enregistrer();
  await g.geste('lieu-village');
  await noter(page, g, { proprete: 'bon', eau: 'mauvais', vegetation: 'moyen', calme: 'bon', services: 'mauvais', faune: 'moyen' });
  await g.enregistrer();
  await g.geste('lieu-foret');
  await noter(page, g, { proprete: 'bon', eau: 'mauvais', vegetation: 'bon', calme: 'bon', air: 'bon', faune: 'bon' });
  await g.enregistrer();
  await expect(page.locator('[data-grille]')).toContainText('Mauvais');
  // Un hivernage sans canal, puis avec.
  await aller(g, 'lieu-ville', 'hivernage');
  await expect(page.locator('[data-plan="ville"] [data-tas]').first()).toBeVisible();
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="evacuation"] output')).toHaveText('88 %');
  await g.enregistrer();
  await aller(g, 'recommencer', 'collecte', 'canal', 'eau', 'planter', 'planter', 'planter', 'hivernage');
  await g.enregistrer();
  await aller(g, 'lieu-foret', 'coupe', 'mois', 'mois', 'mois', 'mois');
  await g.enregistrer();
  await aller(g, 'lieu-ville', 'hivernage');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="vegetation"] output')).toHaveText('24');
  await g.enregistrer();
  await g.progression(7);
});

test('défis : trois aménagements, le canal bouché', async ({ page }, testInfo) => {
  test.setTimeout(60_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Le canal bouché');
  await aller(g, 'canal', 'hivernage');
  await g.enregistrer();
  await g.verifier('six tas');
  await g.defi('Trois aménagements');
  await aller(g, 'recommencer', 'collecte', 'canal', 'eau', 'planter', 'planter', 'planter', 'hivernage', 'hivernage');
  await g.enregistrer();
  await g.verifier('3 aménagements');
});

test('les trois maquettes 3D s’affichent, avec les points de vue', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  for (const l of ['ville', 'village', 'foret']) {
    await g.geste(`lieu-${l}`);
    await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  }
  await aller(g, 'point-ciel', 'route', 'depot', 'mois');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="proprete"] output')).toHaveText('1');
});

test('la leçon 1 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l1-le-cadre-de-vie');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
