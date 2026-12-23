// Ateliers « figures mobiles » (Maths 5e, G1 et G3 à G8) : gestes au clavier sur la planche 2D,
// glisser d'un aimant en 3D, propriétés à juger, constructions, défis, objets réels.
// Valeurs : tests/unit/labo-figures.test.ts.
import { expect, test } from './fixtures';

const ouvrir = async (page, id) => {
  await page.goto(`/laboratoire/experiences/${id}`);
  await expect(page.locator('.lb[data-pret="oui"]')).toBeVisible({ timeout: 60_000 });
};
const onglet = async (page, testInfo, nom) => {
  if (testInfo.project.name !== 'ordinateur') await page.getByRole('tab', { name: nom }).click();
};
const enregistrer = async (page, testInfo) => {
  await onglet(page, testInfo, 'Mesures');
  await page.getByRole('button', { name: /Enregistrer la mesure/ }).click();
};
const geste = (page, g) => page.locator(`[data-geste="${g}"]`).first().click();
const materiel = async (page, l) => {
  for (const m of l) await page.locator(`[data-materiel="${m}"]`).click();
};
const en2D = (page) => page.getByRole('button', { name: 'Passer en vue 2D' }).click();
/** Pousse un point de la planche : une touche vaut un demi-centimètre. */
const pousser = async (page, point, touches) => {
  const p = page.locator(`[data-poignee="${point}"]`);
  await p.focus();
  for (const [t, n] of Object.entries(touches)) for (let i = 0; i < n; i++) await p.press(`Arrow${t}`);
};
const juger = async (page, testInfo, l) => {
  await onglet(page, testInfo, 'Réglages');
  for (const [id, a] of l) {
    await page.locator(`[data-propriete="${id}"] [data-avis="${a}"]`).click();
    await expect(page.locator(`[data-propriete="${id}"]`)).toHaveClass(/is-juste/);
  }
};
const choisirDefi = async (page, testInfo, nom) => {
  await page.getByRole('radio', { name: 'Mode Défi' }).click();
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('radio', { name: nom }).click();
};
const verifier = async (page, testInfo, texte) => {
  await onglet(page, testInfo, 'Guide');
  await page.getByRole('button', { name: /Vérifier/ }).first().click();
  await expect(page.locator('#lb-guide')).toContainText(texte);
};

test.use({ reducedMotion: 'reduce' });

test('parallélogramme : parcours guidé complet', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'parallelogramme-5e');
  await materiel(page, ['planche-aimantee', 'regle', 'rapporteur', 'fils-laine']);
  await en2D(page);
  await enregistrer(page, testInfo);
  await pousser(page, 'A', { Left: 2, Down: 2 });
  // Le sommet opposé a suivi : les côtés opposés restent égaux.
  await expect(page.locator('[data-cote="AB"]')).toHaveText('AB = 9,1 cm');
  await expect(page.locator('[data-cote="CD"]')).toHaveText('CD = 9,1 cm');
  await enregistrer(page, testInfo);
  await pousser(page, 'B', { Up: 3 });
  await enregistrer(page, testInfo);
  await juger(page, testInfo, [['cotes-paralleles', 'toujours'], ['cotes-opposes-egaux', 'toujours'], ['angles-opposes', 'toujours'], ['meme-milieu', 'toujours'], ['diagonales-egales', 'pas-toujours'], ['quatre-droits', 'pas-toujours']]);
  await geste(page, 'lieu-objet');
  await onglet(page, testInfo, 'Guide');
  await expect(page.locator('.lb-progression')).toContainText('5 étape(s) sur 5');
});

test('triangles : longueurs possibles, impossibles, puis défi 5-6-7', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'triangles-5e');
  await en2D(page);
  const construire = async (type, v) => {
    await onglet(page, testInfo, 'Réglages');
    await page.locator('[data-reglage="donnees"]').selectOption(type);
    for (const [k, x] of Object.entries(v)) await page.locator(`[data-reglage="donnee-${k}"]`).fill(x);
    await geste(page, 'construire');
  };
  await construire('ccc', { ab: '9', ac: '4', bc: '3' });
  await expect(page.locator('.fg-nature')).toContainText('Construction impossible');
  await construire('aca', { ab: '6', a: '50', b: '70' });
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-angle="C"]')).toHaveText('C = 60°');
  await choisirDefi(page, testInfo, 'Trois longueurs imposées');
  await construire('ccc', { ab: '7', ac: '5', bc: '6' });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'Bravo : les deux arcs se coupent');
});

test('symétrie centrale : placer A′, tracer l’image, demi-tour, tissu', async ({ page }, testInfo) => {
  await ouvrir(page, 'symetrie-centrale-5e');
  await en2D(page);
  await geste(page, 'image');
  await expect(page.locator('.fg-nature')).toContainText('pas encore bien placé');
  await pousser(page, 'A2', { Right: 4, Up: 10 });
  await expect(page.locator('.fg-nature')).toContainText('A′ est le symétrique de A');
  await geste(page, 'image');
  await geste(page, 'demi-tour');
  await enregistrer(page, testInfo);
  await expect(page.locator('#lb-tableau')).toContainText('A′ est le symétrique de A');
  await pousser(page, 'O', { Left: 2 });
  await expect(page.locator('.fg-nature')).toContainText('pas encore bien placé');
});

test('défis : enclos, cric, carré penché, trapèze rectangle', async ({ page }, testInfo) => {
  test.slow();
  await ouvrir(page, 'rectangle-5e');
  await choisirDefi(page, testInfo, 'Le plus grand enclos');
  await en2D(page);
  await pousser(page, 'A', { Right: 4, Down: 2 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, '36 cm²');

  await ouvrir(page, 'losange-5e');
  await choisirDefi(page, testInfo, 'Lève la voiture');
  await en2D(page);
  await geste(page, 'rigide');
  await geste(page, 'diagonales');
  await pousser(page, 'A', { Right: 3 });
  await onglet(page, testInfo, 'Mesures');
  await expect(page.locator('[data-cote="AB"]')).toHaveText('AB = 5,8 cm');
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'AC a raccourci');

  await ouvrir(page, 'carre-5e');
  await choisirDefi(page, testInfo, 'Un carré de 5 cm, mais penché');
  await en2D(page);
  await pousser(page, 'A', { Right: 5, Down: 1 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, 'Bravo');

  await ouvrir(page, 'trapeze-5e');
  await choisirDefi(page, testInfo, 'Un trapèze rectangle sur mesure');
  await en2D(page);
  await onglet(page, testInfo, 'Réglages');
  await page.locator('[data-reglage="variante-rectangle"]').click();
  await pousser(page, 'B', { Left: 6, Up: 4 });
  await pousser(page, 'C', { Left: 4 });
  await enregistrer(page, testInfo);
  await verifier(page, testInfo, '26 cm²');
});

test('chaque figure et son objet réel s’affichent en 3D sans erreur', async ({ page }) => {
  test.slow();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && /React|THREE|key/.test(m.text()) && erreurs.push(m.text()));
  for (const id of ['parallelogramme-5e', 'triangles-5e', 'trapeze-5e', 'rectangle-5e', 'losange-5e', 'carre-5e', 'symetrie-centrale-5e']) {
    await ouvrir(page, id);
    await expect(page.locator('[data-scene-realiste="oui"] canvas')).toBeVisible({ timeout: 60_000 });
    await geste(page, 'lieu-objet');
    await expect(page.locator('.sv-etiquette.fg-mesure').first()).toBeVisible({ timeout: 60_000 });
  }
  expect(erreurs).toEqual([]);
});

test('les leçons G1 et G3 à G8 mènent à leur atelier', async ({ page }) => {
  for (const [slug, id] of [['g1-symetrie-centrale', 'symetrie-centrale-5e'], ['g3-parallelogramme', 'parallelogramme-5e'], ['g4-triangles', 'triangles-5e'], ['g5-trapeze', 'trapeze-5e'], ['g6-rectangle', 'rectangle-5e'], ['g7-losange', 'losange-5e'], ['g8-carre', 'carre-5e']]) {
    await page.goto(`/bibliotheque/5e/mathematiques/${slug}`);
    await expect(page.locator(`a[href="/laboratoire/experiences/${id}"]`).first()).toBeAttached();
  }
});
