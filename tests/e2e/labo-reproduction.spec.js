// Atelier « reproduction des animaux » (SVT 5e, L6) : couples, gamètes, œuf miré, gestation, criquet,
// lignes du temps, défis, vues 2D et 3D, lien depuis la leçon.
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'reproduction-animaux-5e';
test.use({ reducedMotion: 'reduce' });
const CYCLES = {
  poule: ['fecondation', 'ponte', 'embryon', 'eclosion', 'jeune', 'adulte'],
  vache: ['fecondation', 'embryon', 'foetus', 'naissance', 'tetee', 'adulte'],
  criquet: ['fecondation', 'ponte', 'larve', 'mue', 'imago', 'adulte'],
};
const COUPLES = { poule: ['femelle', 'male', 'crete', 'ergots'], vache: ['male', 'femelle', 'cou', 'mamelle'], criquet: ['femelle', 'male', 'tariere', 'bout'] };
const BILAN = { poule: ['ovipare', 'direct'], vache: ['vivipare', 'direct'], criquet: ['ovipare', 'indirect'] };
/** Clic sans viser : sur téléphone, le schéma défile derrière la carte. */
const toucher = (l) => l.first().evaluate((b) => (b instanceof HTMLElement ? b.click() : b.dispatchEvent(new MouseEvent('click', { bubbles: true }))));
const jour = (page, j) => page.locator('.rp-panneau [data-reglage="jour"]').fill(String(j));

test('mode guidé : couples, gamètes, œuf, vache, criquet, cycles', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('couples-animaux', 'gametes-geants', 'couveuse-mirage', 'vache-gestante', 'terrarium-criquets', 'cycles-maquettes');
  await g.geste('poste-couples');
  for (const [e, [a, b, ...indices]] of Object.entries(COUPLES)) {
    await g.geste(`espece-${e}`);
    for (const i of indices) await toucher(page.locator(`[data-point="${i}"]`));
    await page.locator(`[data-sexe="a-${a}"]`).click();
    await page.locator(`[data-sexe="b-${b}"]`).click();
  }
  await expect(page.locator('.lb-pile-messages')).toContainText('Couple reconnu');
  await g.geste('poste-fecondation');
  for (const e of Object.keys(COUPLES)) {
    await g.geste(`espece-${e}`);
    await page.locator('[data-gamete="ovule-ovule"]').click();
    await page.locator('[data-gamete="spermatozoide-spermatozoide"]').click();
    await g.geste('rapprocher');
    await expect(page.locator('.rp-panneau')).toHaveAttribute('data-etape', '2');
  }
  await g.geste('poste-developpement');
  await g.geste('espece-poule');
  await g.geste('vue-mirage');
  // Trop tôt : le mirage ne permet pas encore de décider.
  await jour(page, 2);
  await expect(page.locator('[data-designer="2"]')).toHaveCount(0);
  await jour(page, 5);
  await page.locator('[data-designer="2"]').click();
  await g.enregistrer();
  for (const j of [12, 21]) {
    await jour(page, j);
    await g.enregistrer();
  }
  await expect(page.locator('.rp-panneau')).toHaveAttribute('data-stade', 'poussin');
  await g.geste('espece-vache');
  await g.geste('vue-dedans');
  await jour(page, 90);
  for (const s of ['uterus', 'placenta', 'cordon']) await toucher(page.locator(`[data-structure="${s}"]`));
  await g.enregistrer();
  for (const j of [180, 290]) {
    await jour(page, j);
    await g.enregistrer();
  }
  await g.geste('espece-criquet');
  for (const j of [8, 35, 80]) {
    await jour(page, j);
    await g.enregistrer();
  }
  await expect(page.locator('.rp-panneau')).toHaveAttribute('data-stade', 'adulte');
  await g.geste('poste-frise');
  await g.onglet('Mesures');
  for (const [e, l] of Object.entries(CYCLES)) {
    await g.geste(`espece-${e}`);
    for (const c of l) await toucher(page.locator(`[data-carte="${c}"], [data-carte2d="${c}"]`));
    await expect(page.locator('.rp-panneau')).toHaveAttribute('data-ordre', '6');
  }
  await g.onglet('Réglages');
  for (const [e, [mode, dev]] of Object.entries(BILAN)) {
    await page.locator(`select[data-bilan="${e}-mode"]:visible`).first().selectOption(mode);
    await page.locator(`select[data-bilan="${e}-developpement"]:visible`).first().selectOption(dev);
  }
  await g.progression(7);
});

test('défis : le fœtus de 50 cm, l’éclosion en vingt jours, le cycle sans faute', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Un fœtus de cinquante centimètres');
  await g.geste('poste-developpement');
  await g.geste('espece-vache');
  await g.geste('vue-dedans');
  await jour(page, 183);
  await g.enregistrer();
  await g.verifier('6e mois');
  await g.defi('Éclosion dans vingt jours');
  await g.geste('poste-developpement');
  await g.geste('espece-criquet');
  await page.locator('.rp-panneau [data-reglage="sol"]').fill('25');
  await jour(page, 20);
  await g.enregistrer();
  await g.verifier('à 25 °C, il faut 20 jours');
  await g.defi('Le cycle sans faute');
  await g.geste('poste-frise');
  await g.geste('espece-criquet');
  for (const c of CYCLES.criquet) await toucher(page.locator(`[data-carte="${c}"], [data-carte2d="${c}"]`));
  await g.enregistrer();
  await g.verifier('Bravo');
});

test('couple, œuf ouvert et utérus transparent s’affichent en 3D', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.sv-etiquette', { hasText: 'Animal 2' }).first()).toBeVisible({ timeout: 40_000 });
  await g.geste('poste-developpement');
  await g.geste('vue-dedans');
  await jour(page, 9);
  await expect(page.locator('[data-legende="coquille"]')).toBeVisible({ timeout: 40_000 });
  await g.geste('espece-vache');
  await g.geste('vue-dedans');
  await jour(page, 150);
  await expect(page.locator('[data-legende="placenta"]')).toBeVisible({ timeout: 40_000 });
});

test('la leçon 6 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/svt/l6-la-reproduction-chez-les-animaux-poule-vache-criquet');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
