// Atelier de constructions (maths 6e, chapitre G3) : tracé à l'œil vérifié au rapporteur,
// perpendiculaire à l'équerre, parallèle, distance, et défi de la médiatrice au compas.
// Les lectures viennent du modèle (tests/unit/labo-geometrie.test.ts), jamais d'une valeur écrite.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/perpendiculaires-6e';
const CHAPITRE = '/bibliotheque/6e/mathematiques/g3-droites-perpendiculaires-et-droites-paralleles';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const outil = (page, nom) => page.getByRole('radio', { name: nom, exact: true }).click();
/** Touche la feuille au point (x ; y), en centimètres. */
async function feuille(page, x, y) {
  const svg = page.locator('svg.gf');
  await svg.scrollIntoViewIfNeeded();
  const m = await svg.evaluate((s) => {
    const c = s.getScreenCTM();
    return [c.a, c.d, c.e, c.f];
  });
  await page.mouse.click(m[2] + x * m[0], m[3] + y * m[1]);
}
/** Point de la droite (d) de l'énoncé. */
const surD = (t) => [1.5 + t * 0.96, 8.2 - t * 0.28];
const lecture = (page) => page.locator('[data-mesure="lecture"] .md-valeur');
async function enregistrer(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : l’œil se trompe, l’équerre donne 90°, la parallèle et la distance', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const n of ['Règle', 'Équerre', 'Compas', 'Rapporteur']) await outil(page, n);
  // Tracé « à l'œil » : un point posé sur (d) sous A, puis la droite (AC) à la règle.
  await outil(page, 'Point');
  await feuille(page, 7.6, 5.5);
  await outil(page, 'Règle');
  await page.locator('[data-point="A"]').click();
  await page.locator('[data-point="C"]').click();
  await outil(page, 'Rapporteur');
  await feuille(page, ...surD(12));
  await feuille(page, 7.05, 3.8);
  await expect(lecture(page)).not.toContainText('90');
  await expect(page.locator('[data-diagnostic="presque-perpendiculaires"]')).toBeVisible();
  await enregistrer(page, testInfo);
  // Équerre : perpendiculaire exacte.
  await outil(page, 'Équerre');
  await feuille(page, ...surD(3));
  await page.locator('[data-point="A"]').click();
  await outil(page, 'Rapporteur');
  await feuille(page, ...surD(12));
  await feuille(page, 6.5 + 0.28 * 1.2, 2.2 + 0.96 * 1.2);
  await expect(lecture(page)).toContainText('90');
  await enregistrer(page, testInfo);
  // Parallèle par B, puis l'angle avec la perpendiculaire : 90° (propriété 2).
  await outil(page, 'Parallèle');
  await feuille(page, ...surD(4));
  await page.locator('[data-point="B"]').click();
  await outil(page, 'Rapporteur');
  await feuille(page, 6.5 + 0.28 * 0.5, 2.2 + 0.96 * 0.5);
  await feuille(page, 13 + 0.96 * 2, 3.4 - 0.28 * 2);
  await expect(lecture(page)).toContainText('90');
  await enregistrer(page, testInfo);
  // Distance de A à (d) : |(6,5 − 1,5)(−0,28) − (2,2 − 8,2)(0,96)| = 4,36 → 4,4 cm.
  await outil(page, 'Distance');
  await page.locator('[data-point="A"]').click();
  await feuille(page, ...surD(14));
  await expect(lecture(page)).toContainText('4,4');
  await enregistrer(page, testInfo);
  await expect(page.locator('.lb-progression-note')).toHaveText('8 étape(s) sur 8');
});

test('défi : la médiatrice au compas en gardant l’ouverture', async ({ page }) => {
  await ouvrir(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await page.getByRole('radio', { name: /médiatrice au compas/ }).click();
  await outil(page, 'Point');
  await feuille(page, 9.5, 9.5);
  await outil(page, 'Compas');
  await page.locator('[data-point="E"]').click();
  await page.locator('[data-point="A"]').click();
  await page.locator('[data-point="F"]').click();
  await page.locator('[data-point="F"]').click();
  await expect(page.locator('circle.gf-cercle')).toHaveCount(2);
  // Points communs des deux cercles (calculés à partir du dessin), puis la droite à la règle.
  const [a, b] = await page.evaluate(() => {
    const [c1, c2] = [...document.querySelectorAll('circle.gf-cercle')].map((c) => [+c.getAttribute('cx'), +c.getAttribute('cy'), +c.getAttribute('r')]);
    const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]);
    const h = Math.sqrt(c1[2] ** 2 - (d / 2) ** 2);
    const mx = (c1[0] + c2[0]) / 2;
    const my = (c1[1] + c2[1]) / 2;
    const ox = (-(c2[1] - c1[1]) * h) / d;
    const oy = ((c2[0] - c1[0]) * h) / d;
    return [
      [mx + ox + 0.1, my + oy + 0.1],
      [mx - ox - 0.1, my - oy + 0.1],
    ];
  });
  await outil(page, 'Point');
  await feuille(page, ...a);
  await feuille(page, ...b);
  await outil(page, 'Règle');
  await page.locator('[data-point="B"]').click();
  await page.locator('[data-point="C"]').click();
  await page.getByRole('button', { name: /Vérifier/ }).click();
  await expect(page.getByText(/Médiatrice construite/)).toBeVisible();
});

test('le chapitre G3 de 6e mène à l’atelier, et l’atelier au chapitre', async ({ page }) => {
  await page.goto(CHAPITRE);
  const lien = page.locator(`a[href="${EXP}"]`).first();
  await expect(lien).toBeVisible();
  await lien.click();
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('a.lb-retour')).toHaveAttribute('href', CHAPITRE);
});
