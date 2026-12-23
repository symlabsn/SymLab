// Atelier « du tableau au graphique » (Maths 5e, A6) : protocole guidé complet, points déplacés,
// défis, lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-graphique.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'graphique-carre-5e';
test.use({ reducedMotion: 'reduce' });

/** Écrire les coordonnées d'un point et le placer ; choisir la valeur d'un carreau. */
function reperer(page, g) {
  return {
    async placer(x, y) {
      await g.regler({ x, y });
      await g.geste('placer');
    },
    async carreau(axe, v) {
      await g.onglet('Réglages');
      await page.locator(`[data-reglage="pas-${axe}"]`).selectOption(v);
    },
  };
}

test('mode guidé : plaque, deux graphiques, robinet, tableau de l’élève', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  const { placer, carreau } = reperer(page, g);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('plaque-carree', 'robinet-recipients', 'feuille-valeurs', 'repere-gradue');
  await g.geste('scene-carre');
  await g.enregistrer();
  for (let c = 2; c <= 5; c++) {
    await g.geste('cote-plus');
    await g.geste('cote-plus');
    await g.enregistrer();
  }
  await expect(page.locator('[data-mesure="aire"] output')).toContainText('25');
  await placer('5', '25');
  await expect(page.locator('.lb-pile-messages')).toContainText('sort du repère');
  await carreau('y', '5');
  for (const c of [1, 2, 3, 4, 5]) await placer(c, c * c);
  await placer('2,5', '5');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="points"]')).toContainText('1 faux');
  await g.geste('grandeur-perimetre');
  for (const c of [1, 2, 3, 4, 5]) await placer(c, 4 * c);
  await g.enregistrer();
  await expect(page.locator('#lb-tableau')).toContainText('25');
  // Robinet : fût droit puis bassine.
  await g.geste('scene-bassin');
  await g.geste('couler');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="hauteur"] output')).toHaveText('5 cm');
  for (const [t, h] of [[1, '5'], [2, '10'], [3, '15'], [4, '20']]) await placer(t, h);
  await g.geste('recipient-bassine');
  for (const [t, h] of [[1, '12,5'], [2, '19'], [3, '23,5'], [4, '27']]) await placer(t, h);
  await g.enregistrer();
  // Tableau de l'élève.
  await g.geste('scene-libre');
  await g.regler({ nomX: 'jours', nomY: 'taille (cm)', x1: 0, y1: 2, x2: 5, y2: 6, x3: 10, y3: 15, x4: 20, y4: 41 });
  await g.geste('generer');
  await expect(page.locator('.lb-pile-messages')).toContainText('augmente la valeur d’un carreau horizontal');
  await carreau('x', '5');
  await g.geste('generer');
  await page.locator('[data-point="libre-20"]').click();
  await g.regler({ note: 'récolte' });
  await g.progression(7);
});

test('un point glisse sur le quadrillage et la colonne du tableau suit', async ({ page }, testInfo) => {
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.geste('scene-libre');
  await g.regler({ x1: 1, y1: 2, x2: 4, y2: 8 });
  await g.geste('generer');
  const p = page.locator('[data-point="libre-4"]');
  await p.scrollIntoViewIfNeeded();
  const a = await p.boundingBox();
  const q = await page.locator('[data-quadrillage]').boundingBox();
  const c = [a.x + a.width / 2, a.y + a.height / 2];
  await page.mouse.move(...c);
  await page.mouse.down();
  await page.mouse.move(c[0], c[1] + q.height * 0.1, { steps: 4 });
  await page.mouse.move(c[0], c[1] + q.height * 0.3, { steps: 4 });
  await page.mouse.up();
  await g.onglet('Réglages');
  await expect(page.locator('[data-reglage="y2"]')).toHaveValue('5');
  // Au clavier : une flèche vaut un dixième de carreau.
  await page.locator('[data-point="libre-4"]').press('ArrowUp');
  await expect(page.locator('[data-reglage="y2"]')).toHaveValue('5,1');
});

test('les trois scènes 3D s’affichent et le robinet coule', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  for (const s of ['carre', 'libre', 'bassin']) {
    await g.geste(`scene-${s}`);
    await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
  }
  await g.geste('recipient-entame');
  await g.geste('couler');
  await g.onglet('Mesures');
  await expect(page.locator('[data-mesure="hauteur"] output')).toHaveText('15 cm');
});

test('défis : un point entre deux, le fût entamé', async ({ page }, testInfo) => {
  test.setTimeout(60_000);
  const g = gestes(page, testInfo);
  const { placer, carreau } = reperer(page, g);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Un point entre deux');
  await carreau('y', '2');
  await placer('3,5', '12,25');
  await g.enregistrer();
  await g.verifier('12,25');
  await g.defi('Le fût entamé');
  await g.geste('scene-bassin');
  await g.geste('recipient-entame');
  await carreau('y', '5');
  await placer('5', '35');
  await g.enregistrer();
  await g.verifier('5 minutes');
});

test('le chapitre A6 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a6-representation-graphique-d-un-tableau-de-correspondance');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
