// Laboratoire virtuel (SymLab Virtual Lab Engine) : l'expérience de référence de 3e, « Montage
// d'un circuit électrique : la loi d'Ohm ». On câble, on règle, on mesure, on enregistre : les
// valeurs lues viennent du modèle calculé (tests/unit/labo-circuit.test.ts), jamais d'une
// valeur écrite d'avance. Un interrupteur ouvert coupe vraiment le courant.
import { expect, test } from './fixtures';

const EXP = '/laboratoire/experiences/loi-ohm-3e';

// Chaque test a son propre navigateur vierge : aucune session enregistrée au départ.
async function ouvrir(page) {
  await page.goto(EXP);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
}

async function relier(page, a, b) {
  await page.locator(`[data-borne="${a}"]`).click();
  await page.locator(`[data-borne="${b}"]`).click();
}

async function cablerMontageOhm(page) {
  await relier(page, 'G1:+', 'K1:a');
  await relier(page, 'K1:b', 'M1:A');
  await relier(page, 'M1:COM', 'R1:a');
  await relier(page, 'R1:b', 'G1:-');
  await relier(page, 'M2:V', 'R1:a');
  await relier(page, 'M2:COM', 'R1:b');
}

/** Choisit un appareil en touchant sa borne (deux fois : début puis annulation du fil). */
async function choisir(page, borne) {
  await page.locator(`[data-borne="${borne}"]`).click();
  await page.locator(`[data-borne="${borne}"]`).click();
}

const valeur = (page, m) => page.locator(`[data-mesure="${m}"] .md-valeur`);

async function reglerAppareils(page) {
  await choisir(page, 'M1:COM');
  await page.getByRole('radio', { name: 'Ampèremètre A⎓' }).click();
  await page.getByRole('radio', { name: '200 mA' }).click();
  await choisir(page, 'M2:COM');
  await page.getByRole('radio', { name: 'Voltmètre V⎓' }).click();
  await choisir(page, 'G1:-');
  await page.getByRole('button', { name: '6 V', exact: true }).click();
}

async function vueDesMesures(page, testInfo) {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: 'Mesures' }).click();
}

test('vue 2D : câbler, régler les multimètres, fermer l’interrupteur et enregistrer une mesure', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await expect(page.locator('svg.p2')).toBeVisible();
  await cablerMontageOhm(page);
  await reglerAppareils(page);
  await vueDesMesures(page, testInfo);
  // Interrupteur ouvert : aucun courant.
  await expect(valeur(page, 'intensite')).toContainText('0,0');
  await expect(page.locator('[data-diagnostic="circuit-ouvert"]')).toBeVisible();
  await page.getByRole('button', { name: 'Fermer l’interrupteur K1' }).click();
  // 6 V, R1 = 100 Ω (101,3 Ω réels), shunt de 1 Ω : 58,7 mA et 5,94 V.
  await expect(valeur(page, 'intensite')).toContainText('58,7');
  await expect(valeur(page, 'tension')).toContainText('5,94');
  await expect(valeur(page, 'resistance')).toContainText('101');
  await page.getByRole('button', { name: /Enregistrer la mesure n° 1/ }).click();
  await expect(page.locator('.tm tbody tr')).toHaveCount(1);
  await expect(page.locator('.tm tbody tr').first()).toContainText('5,94');
  // Rouvrir l'interrupteur coupe réellement le courant.
  await page.getByRole('button', { name: 'Ouvrir l’interrupteur K1' }).click();
  await expect(valeur(page, 'intensite')).toContainText('0,0');
});

test('vue 3D : poser les fils sur les bornes de la scène et basculer l’interrupteur', async ({ page }, testInfo) => {
  await ouvrir(page);
  const vue = await page.locator('.lb').getAttribute('data-vue');
  test.skip(vue !== '3d', 'navigateur sans WebGL : la paillasse passe en vue 2D (testée ci-dessus)');
  await expect(page.locator('.lb-vue canvas')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('[data-borne="G1:+"]')).toBeVisible({ timeout: 60_000 });
  const telephone = testInfo.project.name !== 'ordinateur';
  // Sur téléphone, les douilles d'un même appareil sont trop proches pour un doigt sans zoomer :
  // l'élève câble en 2D (ou zoome), puis revient en 3D, où les fils et réglages le suivent.
  if (telephone) await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await cablerMontageOhm(page);
  await reglerAppareils(page);
  if (telephone) {
    await page.getByRole('button', { name: 'Passer en vue 3D' }).click();
    await expect(page.locator('.lb-vue canvas')).toBeVisible({ timeout: 60_000 });
  }
  // Le levier de K1 se bascule depuis la scène 3D.
  await page.getByRole('button', { name: 'Fermer l’interrupteur K1' }).click();
  await vueDesMesures(page, testInfo);
  await expect(valeur(page, 'intensite')).toContainText('58,7');
  await expect(valeur(page, 'tension')).toContainText('5,94');
  // Un fil entre les bornes du générateur : court-circuit signalé, pas de faux diagnostic.
  if (telephone) await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await relier(page, 'G1:+', 'G1:-');
  await expect(page.locator('[data-diagnostic="court-circuit-generateur"]')).toBeVisible();
  await expect(page.locator('[data-diagnostic="amperemetre-derivation"]')).toHaveCount(0);
});

test('la fiche de TP reprend les mesures et s’enregistre dans Mes rapports', async ({ page }, testInfo) => {
  await ouvrir(page);
  await page.getByRole('button', { name: 'Passer en vue 2D' }).click();
  await cablerMontageOhm(page);
  await reglerAppareils(page);
  await page.getByRole('button', { name: 'Fermer l’interrupteur K1' }).click();
  await vueDesMesures(page, testInfo);
  await page.getByRole('button', { name: /Enregistrer la mesure n° 1/ }).click();
  await page.waitForTimeout(600); // enregistrement local (au plus toutes les 400 ms)
  await page.goto(`${EXP}/fiche`);
  await expect(page.locator('.ft[data-pret="oui"]')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Tableau de mesures/ })).toBeVisible();
  await expect(page.locator('.ft-table').last()).toContainText('5,94');
  await page.getByRole('button', { name: 'Enregistrer dans Mes rapports' }).click();
  await expect(page.getByRole('button', { name: 'Enregistrée dans Mes rapports' })).toBeVisible();
  await page.goto('/laboratoire/mes-experiences');
  await expect(page.locator('.me[data-pret="oui"]')).toBeVisible();
  await expect(page.locator('.me-carte').filter({ hasText: 'la loi d’Ohm' })).toHaveCount(2);
});

test('le chapitre P6 de 3e mène à l’expérience, et l’expérience au chapitre', async ({ page }) => {
  await page.goto('/bibliotheque/3e/physique-chimie/p6-resistance-electrique');
  const lien = page.locator(`a[href="${EXP}"]`).first();
  await expect(lien).toBeVisible();
  await lien.click();
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('a.lb-retour')).toHaveAttribute('href', '/bibliotheque/3e/physique-chimie/p6-resistance-electrique');
});
