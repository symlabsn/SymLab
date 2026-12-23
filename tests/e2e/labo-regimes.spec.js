// Atelier « régimes alimentaires » (SVT 5e, L3) : protocole guidé complet, défis, vues 3D, lien
// depuis la leçon. Les valeurs viennent du modèle (tests/unit/labo-regimes.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'regimes-alimentaires-5e';
test.use({ reducedMotion: 'reduce' });

const aller = async (g, ...l) => {
  for (const x of l) await g.geste(x);
};
const fois = (n, x) => Array(n).fill(x);
const TABLEAU = {
  vache: ['herbivore', 'molaires', 'lateral'],
  lion: ['carnivore', 'carnassieres', 'vertical'],
  homme: ['omnivore', 'molaires', 'vertical'],
  epervier: ['carnivore', 'bec', 'vertical'],
  criquet: ['herbivore', 'mandibules', 'lateral'],
  moustique: ['liquide', 'trompe', 'aucun'],
};

test('mode guidé : denture, mastication, rumination, piste, tableau, convergences', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('cranes-animaux', 'aliments-varies', 'maquettes-digestives', 'piste-graduee', 'tableau-adaptation');
  for (const o of ['incisives', 'bourrelet', 'barre', 'molaires']) await page.locator(`[data-repere2d="${o}"]`).dispatchEvent('click');
  await expect(page.locator('.lb-pile-messages')).toContainText('Molaires à crêtes');
  // L'herbe : de haut en bas, puis de côté.
  await aller(g, 'aliment-herbe', 'macher-vertical', 'macher-vertical');
  await g.enregistrer();
  await aller(g, 'macher-lateral', 'macher-lateral');
  await g.enregistrer();
  // Le lion : viande, herbe, et le mouvement de côté impossible.
  await aller(g, 'animal-lion', 'aliment-viande', 'macher-vertical');
  await g.enregistrer();
  await aller(g, 'aliment-herbe', 'macher-vertical', 'macher-vertical');
  await g.enregistrer();
  await g.geste('macher-lateral');
  await expect(page.locator('.lb-pile-messages')).toContainText('Impossible');
  // Trajets complets : 11 pas chez la vache, 4 chez le lion.
  await aller(g, 'poste-digestion', ...fois(4, 'organe-suivant'), 'animal-vache');
  await aller(g, ...fois(2, 'organe-suivant'));
  await expect(page.locator('[data-etape2d="panse"]')).toBeVisible();
  await aller(g, ...fois(9, 'organe-suivant'));
  // La piste.
  await aller(g, 'poste-piste', 'derouler-vache', 'derouler-lion', 'derouler-homme', 'regle-corps');
  await g.enregistrer();
  // Tableau et convergences.
  await g.onglet('Réglages');
  for (const [a, l] of Object.entries(TABLEAU))
    for (const [i, k] of ['regime', 'outil', 'mouvement'].entries()) await page.locator(`[data-case="${a}-${k}"]`).selectOption(l[i]);
  await aller(g, 'poste-duo', 'second-criquet', 'converger', 'poste-bouche', 'animal-lion', 'poste-duo', 'second-epervier', 'converger');
  await g.progression(7);
});

test('défis : le mauvais menu, une bouche à tout faire, le classement caché', async ({ page }, testInfo) => {
  test.setTimeout(80_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Le mauvais menu');
  await aller(g, 'aliment-viande', ...fois(4, 'macher-lateral'));
  await g.enregistrer();
  await g.verifier('Il faut des lames');
  await g.defi('Une bouche à tout faire');
  await aller(g, 'animal-homme', 'aliment-graines', ...fois(4, 'macher-vertical'));
  await g.enregistrer();
  await aller(g, 'aliment-viande', ...fois(4, 'macher-vertical'));
  await g.enregistrer();
  await g.verifier('omnivore');
  await g.defi('Le classement caché');
  await aller(g, 'poste-piste', 'tout-derouler');
  await g.enregistrer();
  await aller(g, 'poste-digestion', 'animal-lion', ...fois(4, 'organe-suivant'));
  await g.verifier('4 fois la longueur du corps');
});

test('la bouche, le tube digestif et la piste s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(100_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await aller(g, 'crane', 'bouche');
  await expect(page.locator('.ra-repere[data-outil="molaires"]')).toBeVisible({ timeout: 40_000 });
  await page.locator('.ra-repere[data-outil="molaires"]').dispatchEvent('click');
  await expect(page.locator('.ra-repere[data-outil="molaires"]')).toHaveText('Molaires à crêtes');
  await aller(g, 'poste-piste', 'derouler-vache');
  await expect(page.locator('.sv-etiquette', { hasText: 'Vache : 46 m' }).first()).toBeVisible({ timeout: 30_000 });
});

test('la leçon 3 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l3-l-alimentation-chez-les-animaux-adaptation-aux-differents-regimes');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
