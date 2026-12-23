// Atelier « besoins de l'organisme » (SVT 5e, L4) : tests des aliments, repas d'une journée,
// personnages fictifs, loupe sur les organes, défis, vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'besoins-organisme-5e';
test.use({ reducedMotion: 'reduce' });
const PLUS = { eau: [], lait: ['fehling', 'biuret', 'nitrate-argent', 'papier'], riz: ['eau-iodee'], niebe: ['eau-iodee', 'biuret'], arachide: ['biuret', 'papier'] };

async function tester(page, g, e) {
  await g.geste(`echantillon-${e}`);
  for (const r of ['eau-iodee', 'fehling', 'biuret', 'nitrate-argent', 'papier']) {
    await g.geste(`reactif-${r}`);
    await page.locator(`[data-note="${PLUS[e].includes(r) ? 'plus' : 'moins'}"]`).click();
  }
}
/** Sert un repas depuis les réglages : { riz: 2, eau: 1 }. */
async function servir(page, g, repas, portions) {
  await g.geste(`repas-${repas}`);
  await g.onglet('Réglages');
  for (const [a, n] of Object.entries(portions)) for (let i = 0; i < n; i++) await page.locator(`[data-plus="${a}"]`).click();
}
const journee = async (page, g, j) => {
  for (const [r, p] of Object.entries(j)) await servir(page, g, r, p);
};
const AWA = { matin: { pain: 1, lait: 1, orange: 1, eau: 1 }, midi: { riz: 2, poisson: 1, carotte: 1, huile: 1, nebeday: 1, eau: 1 }, gouter: { arachide: 1, lait: 1, eau: 1 }, soir: { mil: 2, niebe: 1, lait: 1, eau: 1 } };

test('mode guidé : tests, petit déjeuner, journée de Modou, menu d’Ibra, effets', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('repas-du-jour', 'personnages-fictifs', 'tableau-nutrition', 'loupe-organes', 'coffret-reactifs');
  // Une note fausse est signalée, puis corrigée.
  await g.geste('reactif-eau-iodee');
  await page.locator('[data-note="plus"]').click();
  await expect(page.locator('.lb-pile-messages')).toContainText('Compare avec le témoin');
  for (const e of ['eau', 'lait', 'riz', 'niebe', 'arachide']) await tester(page, g, e);
  await g.onglet('Mesures');
  await expect(page.locator('.nu-tests td.is-juste')).toHaveCount(25);
  await expect(page.locator('.nu-tests td.is-faux')).toHaveCount(0);
  await g.geste('poste-table');
  await journee(page, g, { matin: AWA.matin });
  await servir(page, g, 'matin', { arachide: 1 });
  await g.enregistrer();
  await g.onglet('Réglages');
  await page.locator('[data-moins="arachide"]').click();
  await journee(page, g, { midi: AWA.midi, gouter: AWA.gouter, soir: AWA.soir });
  await expect(page.locator('.nu-panneau')).toContainText('ration équilibrée');
  await g.enregistrer();
  // Le même menu pour Ibra, puis adapté.
  await g.geste('personne-ibra');
  await g.geste('activite-forte');
  await expect(page.locator('.nu-panneau [data-jauge="energie"]')).toHaveAttribute('data-niveau', 'manque');
  await g.enregistrer();
  await journee(page, g, { matin: { pain: 1, eau: 1, arachide: 1 }, midi: { riz: 1, eau: 1 }, soir: { mil: 1, huile: 1, eau: 1 } });
  await expect(page.locator('.nu-panneau [data-jauge="energie"]')).toHaveAttribute('data-niveau', 'juste');
  await g.enregistrer();
  // Corps à la loupe.
  await g.geste('poste-corps');
  for (const [e, bon] of [['fer', 'niebe'], ['iode', 'sel'], ['sucre', 'eau']]) {
    await g.geste(`effet-${e}`);
    for (let i = 0; i < 3; i++) await g.geste('stade-suivant');
    await expect(page.locator(`[data-organe="${e}"]`).first()).toHaveAttribute('data-stade', '3');
    await page.locator(`[data-choix="${bon}"]`).click();
  }
  await g.progression(7);
});

test('défis : sans viande ni poisson, le piège de l’énergie', async ({ page }, testInfo) => {
  test.setTimeout(80_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Le piège de l’énergie');
  await g.geste('poste-table');
  await journee(page, g, { matin: { pain: 4 }, midi: { pain: 4 }, soir: { pain: 3 } });
  await g.enregistrer();
  await g.verifier('rassasié');
  await g.geste('vider');
  // Chaque défi repart d'un atelier neuf.
  await g.defi('Sans viande ni poisson');
  await g.geste('poste-table');
  await journee(page, g, { matin: AWA.matin, midi: { riz: 2, oeuf: 1, niebe: 1, nebeday: 1, huile: 1, carotte: 1, eau: 1 }, gouter: AWA.gouter, soir: AWA.soir });
  await g.enregistrer();
  await g.verifier('Bravo : niébé');
});

test('la natte, la paillasse et le corps s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.sv-etiquette', { hasText: 'Eau distillée' }).first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-corps');
  await expect(page.locator('.sv-etiquette', { hasText: 'À la loupe' }).first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-table');
  await expect(page.locator('.sv-etiquette', { hasText: 'Modou, 12 ans' }).first()).toBeVisible({ timeout: 40_000 });
});

test('la leçon 4 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l4-les-besoins-de-l-organisme-et-les-consequences-d-une-mauvaise-alimentation');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
