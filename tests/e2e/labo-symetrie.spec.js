// Atelier « Symétrie orthogonale » (maths 6e, chapitre G4) : symétrique d'un point à l'équerre
// et au compas, puis d'un triangle ; conservation des longueurs ; défi « au compas seulement ».
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/symetrie-6e';

async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const outil = (page, nom) => page.getByRole('radio', { name: nom, exact: true }).click();
async function feuille(page, [x, y]) {
  const svg = page.locator('svg.gf');
  await svg.scrollIntoViewIfNeeded();
  const m = await svg.evaluate((s) => {
    const c = s.getScreenCTM();
    return [c.a, c.d, c.e, c.f];
  });
  await page.mouse.click(m[2] + x * m[0], m[3] + y * m[1]);
}
const lecture = (page) => page.locator('[data-mesure="lecture"] .md-valeur');
async function enregistrer(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
}
async function mesurer(page, testInfo, a, b, attendu) {
  await outil(page, 'Mesurer');
  await feuille(page, a);
  await feuille(page, b);
  await expect(lecture(page)).toContainText(attendu);
  await enregistrer(page, testInfo);
}
// Axe (d) : passe par (9,4 ; 0,5), direction (0,1 ; 0,995) normalisée.
const n = Math.hypot(0.1, 0.995);
const surAxe = (t) => [9.4 + (t * 0.1) / n, 0.5 + (t * 0.995) / n];
const POINTS = {
  A: { p: [6, 3], h: [9.6147, 2.6367], img: [13.2295, 2.2734] },
  B: { p: [4, 7.5], h: [10.0425, 6.8927], img: [16.085, 6.2854] },
  C: { p: [7.5, 8.5], h: [10.177, 8.231], img: [12.854, 7.9619] },
};
async function construireImage(page, { p, h, img }, tAxe) {
  await outil(page, 'Équerre');
  await feuille(page, surAxe(tAxe));
  await feuille(page, p);
  await outil(page, 'Point');
  await feuille(page, h);
  await outil(page, 'Compas');
  await feuille(page, h);
  await feuille(page, p);
  await outil(page, 'Point');
  await feuille(page, img);
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : symétriques de A, B, C et longueurs conservées', async ({ page }, testInfo) => {
  await ouvrir(page);
  for (const x of ['Équerre', 'Compas', 'Règle']) await outil(page, x);
  await construireImage(page, POINTS.A, 4.5);
  await mesurer(page, testInfo, POINTS.A.p, POINTS.A.h, '3,6');
  await mesurer(page, testInfo, POINTS.A.h, POINTS.A.img, '3,6');
  await construireImage(page, POINTS.B, 9);
  await construireImage(page, POINTS.C, 4);
  await mesurer(page, testInfo, POINTS.A.p, POINTS.B.p, '4,9');
  await mesurer(page, testInfo, POINTS.A.img, POINTS.B.img, '4,9');
  await expect(page.locator('.lb-progression-note')).toHaveText('8 étape(s) sur 8');
});

test('le chapitre G4 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/g4-symetrie-orthogonale-par-rapport-a-une-droite-donnee');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
