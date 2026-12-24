// Parcours complets d'élèves dans le Labo d'investigation.
import fs from 'node:fs';
import { INVESTIGATION_IDS, atExperimentStep, expect, readNotebook, seedNotebook, setSlider, test, waitForLab } from './fixtures';

const THETA = (10 * Math.PI) / 180;
/** Durée de 10 oscillations d'un pendule de L cm lâché à 10°, à Dakar (g = 9,78 m/s²). */
const tenPeriods = (L) => 10 * 2 * Math.PI * Math.sqrt(L / 100 / 9.78) * (1 + THETA ** 2 / 16);
const fr = (x) => x.toFixed(2).replace('.', ',');

const Q_L = 'Quand la longueur L du fil augmente, la période T…';
const Q_M = 'Quand la masse m accrochée augmente, la période T…';
const Q_THETA = 'Quand l’angle de lâcher θ augmente (jusqu’à 30°), la période T…';

// Le défilement animé du site déplace la cible pendant le toucher sur une machine lente.
test.use({ reducedMotion: 'reduce' });

test('l’accueil du labo présente toutes les investigations publiées (et toutes sont testées ici)', async ({ page }) => {
  await page.goto('/labo');
  await waitForLab(page);
  const hrefs = await page.locator('#investigations a[href^="/labo/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  const ids = [...new Set(hrefs.map((h) => h.split('/')[2]))].sort();
  expect(ids, 'mettre à jour INVESTIGATION_IDS dans tests/e2e/fixtures.js').toEqual([...INVESTIGATION_IDS].sort());
});

test('le pendule simple, de la question au compte rendu', async ({ page }) => {
  await page.goto('/labo/pendule');
  await waitForLab(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Le pendule simple' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Étape 1 · Question' })).toBeVisible();
  await page.getByRole('button', { name: 'Je formule mon hypothèse' }).click();

  // Hypothèse : l'élève pense que la masse compte (l'expérience va le réfuter).
  const choose = (question, answer) =>
    page.getByRole('radiogroup', { name: question }).getByRole('radio', { name: answer, exact: true }).click();
  const next = page.getByRole('button', { name: 'Je teste mon hypothèse' });
  await expect(next).toBeDisabled();
  await choose(Q_L, 'augmente');
  await choose(Q_M, 'augmente');
  await choose(Q_THETA, 'ne change pas');
  await page.getByPlaceholder('Je pense que… parce que…').fill('Un pendule plus lourd va plus vite.');
  await next.click();

  // Expérience sur la paillasse virtuelle : une seule grandeur change à la fois.
  await expect(page.getByRole('heading', { name: 'Étape 3 · Expérience' })).toBeVisible();
  const length = page.getByRole('slider', { name: 'Longueur du fil L' });
  const masses = page.getByRole('group', { name: 'Masse accrochée m' });
  const duration = page.getByLabel('Durée mesurée t (s)');
  const record = async (L) => {
    await setSlider(length, L);
    await duration.fill(fr(tenPeriods(L)));
    await page.getByRole('button', { name: 'Noter dans mon tableau' }).click();
  };
  await record(60);
  await masses.getByRole('button', { name: '200 g' }).click();
  await record(60);
  await masses.getByRole('button', { name: '50 g' }).click();
  for (const L of [80, 100, 40, 20]) await record(L);
  await expect(page.locator('table tbody tr')).toHaveCount(6);

  await page.getByRole('button', { name: 'J’analyse mes résultats' }).click();

  // Analyse : le graphique conseillé est T² en fonction de L.
  await expect(page.getByRole('heading', { name: 'Étape 4 · Analyse' })).toBeVisible();
  const suggested = page.getByRole('button', { name: 'Tracer le graphique conseillé' });
  if (await suggested.isVisible()) await suggested.click();
  await page.getByRole('button', { name: 'Je conclus' }).click();

  // Conclusion : l'élève lit ses mesures, puis la plateforme confronte.
  await expect(page.getByRole('heading', { name: 'Étape 5 · Conclusion' })).toBeVisible();
  await choose(Q_L, 'augmente');
  await choose(Q_M, 'ne change pas');
  await choose(Q_THETA, 'je ne peux pas conclure');
  await page.getByRole('button', { name: 'Confronter avec mes données' }).click();
  await expect(page.getByText('Bonne lecture de tes mesures.')).toHaveCount(2);
  await expect(page.getByText('Exact : tes mesures ne suffisent pas pour conclure.')).toBeVisible();
  await expect(page.locator('.labo-verdict', { hasText: 'réfutée' })).toBeVisible();

  await page.getByLabel(/quelle valeur de g obtiens-tu/).fill('9,78');
  await page.getByRole('button', { name: 'Vérifier' }).click();
  await expect(page.getByText(/Cohérent avec tes mesures/)).toBeVisible();

  await page.getByLabel('Ma conclusion').fill('La période augmente avec la longueur du fil, mais pas avec la masse.');
  await page.getByRole('button', { name: 'Mon compte rendu' }).click();

  // Compte rendu : toute la démarche, la version du protocole suivi.
  const report = page.getByRole('article', { name: 'Compte rendu : Le pendule simple' });
  await expect(report).toBeVisible();
  await expect(report).toContainText('réfutée');
  await expect(page.getByText(/version 1\.0/).first()).toBeVisible();

  const saved = await readNotebook(page);
  expect(saved.inv.pendule.rows).toHaveLength(6);
  expect(saved.inv.pendule.version).toBe('1.0');
  expect(saved.inv.pendule.year).toMatch(/^\d{4}-\d{4}$/);
  expect(saved.inv.pendule.completedAt).toBeGreaterThan(0);

  await page.goto('/labo/cahier');
  await waitForLab(page);
  await expect(page.getByText(/Terminée le/).first()).toBeVisible();
});

test('une expérience libre, inventée par l’élève', async ({ page }) => {
  await page.goto('/labo/libre');
  await waitForLab(page);
  await page.getByRole('button', { name: 'Nouvelle expérience vierge' }).click();
  await page.getByPlaceholder('Le rebond d’une balle').fill('Le rebond d’un ballon');
  await page.getByPlaceholder('Hauteur de lâcher').fill('Hauteur de lâcher');
  await page.getByPlaceholder('Hauteur du rebond').fill('Hauteur du rebond');
  const x = page.getByLabel(/^x :/);
  const y = page.getByLabel(/^y :/);
  for (const [h, r] of [
    ['50', '31'],
    ['100', '62'],
    ['150', '90'],
  ]) {
    await x.fill(h);
    await y.fill(r);
    await page.getByRole('button', { name: 'Noter cette mesure' }).click();
  }
  await expect(page.locator('table tbody tr')).toHaveCount(3);

  const saved = await readNotebook(page);
  const exp = Object.values(saved.free)[0];
  expect(exp.title).toBe('Le rebond d’un ballon');
  expect(exp.rows).toHaveLength(3);
  expect(exp.year).toMatch(/^\d{4}-\d{4}$/);
});

test('le cahier se sauvegarde dans un fichier et se restaure', async ({ page }, testInfo) => {
  await seedNotebook(page, {
    ...atExperimentStep('ohm'),
    profile: { name: 'Fatou', classe: '3e A' },
  });
  await page.goto('/labo/cahier');
  await waitForLab(page);

  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Enregistrer dans un fichier' }).click()]);
  const file = testInfo.outputPath('cahier.json');
  await download.saveAs(file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  expect(data.app).toBe('symlab-labo');
  expect(data.inv.ohm.step).toBe(2);

  await page.getByRole('button', { name: 'Effacer tout le cahier' }).click();
  await page.getByRole('button', { name: /Oui, tout effacer/ }).click();
  expect((await readNotebook(page)).inv).toEqual({});

  await page.locator('input[type="file"]').setInputFiles(file);
  await expect(page.getByText(/années précédentes comprises/)).toBeVisible();
  expect((await readNotebook(page)).inv.ohm.step).toBe(2);
});

test('à la rentrée, l’élève passe en 3e sans perdre ses travaux de 4e', async ({ page }) => {
  const lastYear = Date.now() - 400 * 24 * 3600 * 1000; // plus d'un an : forcément une année passée
  await seedNotebook(page, {
    year: '2000-2001',
    profile: { name: 'Awa', classe: '4e B' },
    inv: {
      pendule: {
        createdAt: lastYear,
        updatedAt: lastYear,
        completedAt: lastYear,
        step: 5,
        maxStep: 5,
        mode: 'virtual',
        hypo: { L: 'up', m: 'none', theta: 'none' },
        rows: [
          { L: 20, m: 50, theta: 10, n: 10, t: 9.0, mode: 'virtual' },
          { L: 80, m: 50, theta: 10, n: 10, t: 18.0, mode: 'virtual' },
        ],
      },
    },
    free: {},
  });
  await page.goto('/labo/cahier');
  await waitForLab(page);

  const banner = page.locator('.labo-rentree');
  await expect(banner).toContainText('Bonne année scolaire');
  await banner.getByRole('button', { name: '3e', exact: true }).click();
  await expect(banner).toHaveCount(0);

  const saved = await readNotebook(page);
  expect(saved.profile.classe).toBe('3e');
  expect(saved.inv).toEqual({});
  const [year] = Object.keys(saved.archives);
  expect(saved.archives[year].inv.pendule.rows).toHaveLength(2);
  expect(saved.archives[year].profile.classe).toBe('4e B');

  const archive = page.locator('.labo-archive');
  await expect(archive).toContainText('4e B');
  await archive.locator('> summary').click();
  await archive.getByText('Lire le compte rendu').click();
  await expect(archive.locator('pre')).toContainText('Élève : Awa, 4e B');
  await expect(archive.locator('pre')).toContainText('Le pendule simple');
});
