// Parcours 6e : le hub par chapitres et les labos 3D en temps réel.
// Les vérifications portent sur ce que l'élève lit et règle (mesures, missions) ;
// la scène 3D doit simplement être présente.
import { expect, test } from './fixtures.js';

const pasDeDebordement = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);

// Le site fait défiler la page en douceur (scroll-behavior: smooth). Sous WebKit, Playwright
// clique alors pendant que la page glisse encore sous la scène et les onglets collants, et le clic
// se perd. Avec « réduire les animations », le site défile d'un coup (voir globals.css).
test.use({ reducedMotion: 'reduce' });

/** Ouvre un labo 3D et attend qu'il soit hydraté : un réglage fait avant serait perdu. */
async function ouvrirLabo(page, chemin) {
  await page.goto(chemin);
  await expect(page.locator('main.s3d')).toHaveAttribute('data-ready', 'true');
}

test('hub 6e : labos 3D de maths puis de SVT, programme par chapitres', async ({ page }) => {
  await page.goto('/college/6e');
  await expect(page.getByRole('heading', { level: 1, name: 'Sixième' })).toBeVisible();
  await expect(page.getByTestId('labo-solides-espace')).toBeVisible();
  await expect(page.getByTestId('labo-reperage-sphere')).toBeVisible();
  await expect(page.getByText('Repérage sur la sphère').first()).toBeVisible();

  await page.getByRole('tab', { name: 'SVT' }).click();
  await expect(page).toHaveURL(/matiere=svt/);
  await expect(page.getByTestId('labo-cellule-3d')).toBeVisible();
  await expect(page.getByTestId('labo-photosynthese-3d')).toBeVisible();
  // Chaque chapitre de SVT a une simulation ; L4 propose le labo 3D en premier.
  const l4 = page.locator('.clg-chapter').filter({ hasText: 'La production d’aliments' });
  await expect(l4.locator('.clg-sim').first()).toContainText('La plante fabrique sa matière');
  await expect(page.getByText('Simulation en préparation')).toHaveCount(0);
  expect(await pasDeDebordement(page)).toBe(true);

  await page.getByTestId('labo-cellule-3d').click();
  await expect(page).toHaveURL(/\/college\/6e\/cellule-3d$/);
  await expect(page.getByRole('heading', { level: 1, name: 'La cellule en 3D' })).toBeVisible();
});

test('solides : le volume suit les curseurs et la mission se valide en direct', async ({ page }) => {
  await ouvrirLabo(page, '/college/6e/solides-espace');
  const hud = page.locator('.s3d-hud');
  await expect(hud).toContainText('Volume 30 cm³');
  await expect(page.locator('.s3d-stage canvas')).toBeVisible();

  await page.getByLabel('Longueur (L)').fill('4');
  await expect(hud).toContainText('Volume 24 cm³');
  await expect(hud).toContainText('Aire totale 52 cm²');
  await expect(page.locator('.s3d-toast')).toContainText('Mission réussie');

  await page.getByRole('button', { name: 'Cylindre droit' }).click();
  await page.getByLabel('Rayon de la base (r)').fill('2');
  await page.getByLabel('Hauteur (h)').fill('8');
  await expect(hud).toContainText('100,53 cm³');

  await page.getByRole('tab', { name: /Missions/ }).click();
  await expect(page.getByTestId('mission-pave-24')).toHaveAttribute('data-done', 'true');
  await expect(page.getByTestId('mission-cylindre-100')).toHaveAttribute('data-done', 'true');
  await expect(page.getByTestId('mission-cube-54')).toHaveAttribute('data-done', 'false');

  // Les réussites restent sur l'appareil.
  await page.reload();
  await expect(page.locator('main.s3d')).toHaveAttribute('data-ready', 'true');
  await page.getByRole('tab', { name: /Missions/ }).click();
  await expect(page.getByRole('tab', { name: /Missions/ })).toContainText('2/4');
  expect(await pasDeDebordement(page)).toBe(true);
});

test('sphère : trouver Dakar avec la latitude et la longitude', async ({ page }) => {
  await ouvrirLabo(page, '/college/6e/reperage-sphere');
  await page.getByLabel(/^Latitude/).fill('15');
  await page.getByLabel(/^Longitude/).fill('-17');
  await expect(page.locator('.s3d-hud')).toContainText('15° N ; 17° O');
  await expect(page.locator('.s3d-hud')).toContainText('Près de Dakar');
  await page.getByRole('tab', { name: /Missions/ }).click();
  await expect(page.getByTestId('mission-dakar')).toHaveAttribute('data-done', 'true');
});

test('cellule : nommer le noyau, comparer, puis 2¹⁰ cellules', async ({ page }) => {
  await ouvrirLabo(page, '/college/6e/cellule-3d');
  await page.getByRole('button', { name: 'Noyau', exact: true }).click();
  await expect(page.locator('.s3d-card').filter({ hasText: 'Commande la vie de la cellule' })).toBeVisible();

  await page.getByRole('button', { name: 'Végétale' }).click();
  await page.getByRole('button', { name: 'Chloroplastes' }).click();
  await expect(page.getByText('Seulement dans la cellule végétale.', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Multiplication' }).click();
  await page.getByLabel('Nombre de divisions successives').fill('10');
  await expect(page.locator('.s3d-hud')).toContainText('1024 cellules');

  await page.getByRole('tab', { name: /Missions/ }).click();
  for (const id of ['noyau', 'vegetale', 'mille']) {
    await expect(page.getByTestId(`mission-${id}`)).toHaveAttribute('data-done', 'true');
  }
});

test('photosynthèse : le facteur limitant change en direct', async ({ page }) => {
  await ouvrirLabo(page, '/college/6e/photosynthese-3d');
  const hud = page.locator('.s3d-hud');
  await expect(hud).toContainText('Limité par Dioxyde de carbone');

  await page.getByLabel('Lumière').fill('100');
  await page.getByLabel('Dioxyde de carbone (CO₂)').fill('30');
  await expect(hud).toContainText('Production 43 %');
  await page.getByLabel('Dioxyde de carbone (CO₂)').fill('100');
  await expect(hud).toContainText('Production 100 %');
  await expect(hud).toContainText('Limité par rien');

  await page.getByRole('switch', { name: /Feuille verte/ }).uncheck();
  await expect(hud).toContainText('Production 0 %');
  await expect(hud).toContainText('Limité par Chlorophylle');

  await page.getByRole('tab', { name: /Missions/ }).click();
  for (const id of ['max', 'co2', 'panachee']) {
    await expect(page.getByTestId(`mission-${id}`)).toHaveAttribute('data-done', 'true');
  }
});

test('les labos 3D n’ouvrent que des pages connues', async ({ page }) => {
  const res = await page.goto('/college/6e/inconnu');
  expect(res.status()).toBe(404);
});
