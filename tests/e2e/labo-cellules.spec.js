// Atelier « microscope optique » (SVT 6e, L7) : choisir une lame, régler (mise au point, lumière,
// huile), identifier, photographier et légender, compte rendu, maquettes, défi, lien depuis la
// leçon. Valeurs du modèle : tests/unit/labo-cellules.test.ts.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/cellules-microscope-6e';
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom, exact: true }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};
const regler = async (page, testInfo, id) => {
  await onglet(page, testInfo, 'Réglages');
  await page.locator(`[data-reglage="${id}"]`).click();
};
const curseur = (page, id, v) => page.locator(`.rg [data-curseur="${id}"]`).fill(String(v));
/** La vue 2D donne le même panneau d'observation, sans la scène 3D. */
const vue2D = (page) => page.getByRole('button', { name: /2D/ }).first().click();
/** Touche l'image point par point jusqu'à ce que toutes les structures soient trouvées. */
async function toutTrouver(page, total) {
  const obs = page.locator('.cm-obs');
  await obs.locator('[data-obs="identifier"]').click();
  const champ = obs.locator('.cm-champ').first();
  const b = await champ.boundingBox();
  for (let r = 0; r < 0.42; r += 0.035)
    for (let a = 0; a < 6.28; a += r ? 0.05 / r : 7) {
      if ((await obs.locator('.cm-puce.is-ok').count()) === total) return;
      await champ.click({ position: { x: b.width * (0.5 + r * Math.cos(a)), y: b.height * (0.5 + r * Math.sin(a)) }, force: true });
    }
  await expect(obs.locator('.cm-puce.is-ok')).toHaveCount(total);
}

test.use({ reducedMotion: 'reduce' });

test('mode guidé : régler, identifier, photographier, mesurer, rendre compte', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  await ouvrir(page);
  await vue2D(page);
  for (const m of ['microscope', 'lames', 'bleu-methylene', 'maquette-cellule', 'microscope']) await page.locator(`[data-materiel="${m}"]`).click();
  // Image nette au plus faible grossissement.
  await regler(page, testInfo, 'lame-oignon');
  await curseur(page, 'mise-au-point', 50);
  await expect(page.locator('.cm-obs .cm-champ')).toHaveAttribute('data-net', 'oui');
  await enregistrer(page, testInfo);
  // Taille d'une cellule au ×100.
  await regler(page, testInfo, 'objectif-10');
  await curseur(page, 'mise-au-point', 54);
  await page.locator('[data-reglage="compte-diametre"]').fill('6');
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="taille"] output')).toHaveText('300 µm');
  await enregistrer(page, testInfo);
  // Coloration et ×400 : la vis macrométrique est refusée.
  await page.locator('[data-geste="colorer"]').click();
  await regler(page, testInfo, 'objectif-40');
  await page.locator('[data-geste="macro-plus"]').click();
  await expect(page.locator('.lb-pile-messages').filter({ hasText: 'vis micrométrique' })).toBeVisible();
  await curseur(page, 'mise-au-point', 57);
  await enregistrer(page, testInfo);
  await toutTrouver(page, 4);
  // Photo et deux légendes.
  const obs = page.locator('.cm-obs');
  await obs.locator('[data-capturer]').click();
  for (const [x, y, t] of [[0.4, 0.4, 'Paroi'], [0.6, 0.55, 'Vacuole']]) {
    const b = await obs.locator('.cm-obs-image .cm-champ').boundingBox();
    await obs.locator('.cm-obs-image .cm-champ').click({ position: { x: b.width * x, y: b.height * y }, force: true });
    await obs.locator('[data-champ-legende]').fill(t);
    await page.keyboard.press('Enter');
  }
  await expect(obs.locator('.cm-legendes li')).toHaveCount(2);
  // Division et comptage.
  for (let i = 0; i < 6; i++) await page.locator('[data-geste="etape-plus"]').click();
  await regler(page, testInfo, 'lame-levure');
  await page.locator('[data-reglage="objectif-40"]').click();
  await curseur(page, 'mise-au-point', 57);
  await page.locator('[data-reglage="compte-individus"]').fill('10');
  await page.locator('[data-reglage="compte-division"]').fill('3');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('levures');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('7 étape(s) sur 8');
  // La photo et ses légendes sont dans la fiche de TP.
  await page.goto(`${EXP}/fiche`);
  await expect(page.locator('.ft-photo')).toHaveCount(1, { timeout: 60_000 });
  await expect(page.locator('.ft-photo')).toContainText('Vacuole');
});

test('bactéries au ×1000 : huile, lumière et mise au point fine', async ({ page }, testInfo) => {
  await ouvrir(page);
  await vue2D(page);
  await regler(page, testInfo, 'lame-oignon');
  await page.locator('[data-reglage="objectif-100"]').click();
  await expect(page.locator('.lb-pile-messages').filter({ hasText: 'ne sert pas ici' })).toBeVisible();
  await page.locator('[data-reglage="lame-bacteries"]').click();
  await page.locator('[data-reglage="objectif-100"]').click();
  await curseur(page, 'mise-au-point', 58);
  const champ = page.locator('.cm-obs .cm-champ');
  await expect(champ).toHaveAttribute('data-net', 'non');
  await page.locator('[data-geste="huile"]').click();
  await expect(champ).toHaveAttribute('data-net', 'oui');
  await curseur(page, 'lumiere', 5);
  await expect(champ).toHaveAttribute('data-net', 'non');
  await curseur(page, 'lumiere', 60);
  await expect(champ).toHaveAttribute('data-net', 'oui');
  await toutTrouver(page, 2);
});

test('scène 3D : oculaire en grand, maquettes à annoter', async ({ page }, testInfo) => {
  await ouvrir(page);
  await expect(page.locator('.cm-paillasse canvas').first()).toBeVisible({ timeout: 60_000 });
  await page.locator('[data-geste="oculaire"]').click();
  await expect(page.locator('[data-observation="grand"]')).toBeVisible();
  // Tout se règle aussi depuis l'oculaire agrandi.
  await page.locator('[data-choix-lame]').selectOption('elodee');
  await page.locator('.cm-obs [data-objectif="10"]').click();
  await page.locator('.cm-obs [data-curseur="mise-au-point"]').fill('54');
  await expect(page.locator('.cm-obs [data-champ="elodee"]')).toHaveAttribute('data-net', 'oui');
  await page.locator('[data-oculaire="grand"]').click();
  await page.locator('[data-station-choix="maquette"]').click();
  await expect(page.locator('[data-station="maquette"]')).toBeVisible();
  // La caméra rejoint la maquette : on touche le numéro jusqu'à ce que la palette s'ouvre.
  await expect(async () => {
    // Un second toucher refermerait la palette : on ne retouche que si elle est restée fermée.
    const palette = page.locator('.cm-palette');
    if (!(await palette.isVisible())) await page.locator('[data-repere="vegetale-noyau"]').click({ force: true, timeout: 4000 });
    await expect(palette).toBeVisible({ timeout: 10_000 });
  }).toPass({ timeout: 90_000 });
  await page.locator('.cm-palette').getByRole('button', { name: 'Noyau' }).click({ force: true });
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-mesure="annotations"] output')).toHaveText('1 / 8');
});

test('défi : taille exacte', async ({ page }, testInfo) => {
  await ouvrir(page);
  await vue2D(page);
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.locator('#lb-guide').getByText('Taille exacte').first().click();
  await regler(page, testInfo, 'lame-oignon');
  await curseur(page, 'mise-au-point', 50);
  await page.locator('[data-reglage="compte-diametre"]').fill('15');
  await enregistrer(page, testInfo);
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText('300 µm par cellule');
});

test('la leçon L7 mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire');
  await expect(page.locator(`a[href="${EXP}"]`).first()).toBeAttached();
});
