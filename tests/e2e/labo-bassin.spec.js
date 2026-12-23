// Atelier « bassin versant » (SVT 5e, L2) : protocole guidé complet, défis, carte 2D, scènes 3D,
// lien depuis la leçon. Les valeurs viennent du modèle (tests/unit/labo-bassin.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'bassin-versant-5e';
test.use({ reducedMotion: 'reduce' });

const aller = async (g, ...l) => {
  for (const x of l) await g.geste(x);
};
const attendre = (g, n) => aller(g, ...Array(n).fill('attendre'));
async function station(page, g, s) {
  await g.onglet('Réglages');
  await page.locator(`[data-station-choix="${s}"]`).click();
}
/** Prélève à une station, fait les cinq analyses, enregistre et revient au bassin. */
async function analyser(page, g, s) {
  await station(page, g, s);
  await g.geste('prelever');
  for (const a of ['nitrates', 'microbes', 'dioxygene', 'plomb', 'plastiques']) await g.geste(`analyse-${a}`);
  await g.enregistrer();
  await g.geste('vue-bassin');
}

test('mode guidé : eau propre, eaux usées, engrais, plomb, amont, protections', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('maquette-bassin', 'flacons-prelevement', 'mallette-analyse', 'barrieres-pollution');
  // Témoin, avec un avis sur chaque analyse.
  await g.geste('prelever');
  for (const a of ['nitrates', 'microbes', 'dioxygene', 'plomb', 'plastiques']) {
    await g.geste(`analyse-${a}`);
    await expect(page.locator(`[data-avis-ouvert="${a}"]`)).toBeVisible();
    if (a === 'nitrates') {
      await page.locator('[data-avis="mauvais"]').click();
      await expect(page.locator('.lb-pile-messages')).toContainText('Relis la règle');
    }
    await page.locator('[data-avis="bon"]').click();
  }
  await g.enregistrer();
  await g.geste('vue-bassin');
  // Eaux usées : la lagune avant, puis après.
  await g.geste('source-quartier');
  await attendre(g, 1);
  await analyser(page, g, 'lagune');
  await attendre(g, 3);
  await expect(page.locator('[data-plan="bassin"] [data-trace="quartier"]').first()).toBeAttached();
  await analyser(page, g, 'lagune');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="microbes"] output')).toHaveText('2 700 pour 100 mL');
  await expect(page.locator('[data-impacts]')).toContainText('dangereuse');
  // Engrais, saison sèche puis pluie.
  await aller(g, 'nettoyer', 'source-champ');
  await attendre(g, 1);
  await analyser(page, g, 'puisage');
  await g.geste('pluie');
  await attendre(g, 1);
  await analyser(page, g, 'puisage');
  // Plomb et fumées, puis l'amont.
  await aller(g, 'sec', 'nettoyer', 'source-usine');
  await attendre(g, 2);
  await analyser(page, g, 'pont');
  await analyser(page, g, 'source');
  // Tout en marche, tout protégé.
  await aller(g, 'nettoyer', 'source-champ', 'source-quartier', 'source-usine', 'source-decharge', 'protection-champ', 'protection-quartier', 'protection-usine', 'protection-decharge');
  await attendre(g, 5);
  await analyser(page, g, 'lagune');
  await g.progression(7);
});

test('défis : l’eau garde la mémoire, l’enquête du pont, deux protections', async ({ page }, testInfo) => {
  test.setTimeout(80_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('L’eau garde la mémoire');
  await g.geste('source-quartier');
  await attendre(g, 4);
  await g.geste('source-quartier');
  await analyser(page, g, 'lagune');
  await g.verifier('13 heures');
  await g.defi('L’enquête du pont');
  await aller(g, 'pluie', 'nettoyer', 'source-usine');
  await attendre(g, 1);
  await analyser(page, g, 'pont');
  await g.verifier('dilue');
  await g.defi('Deux protections');
  await aller(g, 'sec', 'nettoyer', 'source-champ', 'source-quartier', 'source-usine', 'source-decharge', 'protection-quartier', 'protection-usine');
  await attendre(g, 5);
  await analyser(page, g, 'lagune');
  await g.verifier('station d’épuration');
});

test('le bassin, la berge et la table d’analyse s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await aller(g, 'source-quartier', 'attendre', 'station-suivante', 'vue-berge', 'prelever');
  await expect(page.locator('.sv-etiquette', { hasText: 'Pont' }).first()).toBeVisible({ timeout: 30_000 });
});

test('la leçon 2 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l2-les-pollutions-et-leurs-consequences');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
