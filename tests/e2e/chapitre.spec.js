// Parcours d'un élève dans une page de chapitre V2 (lot 2) : trouver le chapitre,
// s'exercer, répondre au quiz, manipuler la droite graduée, retrouver sa progression.
import { expect, test } from './fixtures';

const CHAPITRE = '/bibliotheque/6e/mathematiques/a1-nombres-decimaux-arithmetiques';
const CLE = 'symlab-bibliotheque-v1';

/** Attend que les exercices, le quiz et les visualisations soient actifs (hydratés). */
async function attendreChapitre(page) {
  await expect(page.locator('#exercices [data-pret]')).toHaveCount(1);
  await expect(page.locator('#quiz [data-pret]')).toHaveCount(1);
  await expect(page.locator('#visualisations figure [data-pret]')).toHaveCount(2);
}

test('de la Bibliothèque au chapitre, par la liste des chapitres', async ({ page }) => {
  await page.goto('/bibliotheque');
  await page.getByRole('link', { name: /Chapitres du programme/ }).first().click();
  await expect(page).toHaveURL(/\/bibliotheque\/6e\/mathematiques$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mathématiques');
  await page.getByRole('link', { name: /Nombres décimaux arithmétiques/ }).click();
  await expect(page).toHaveURL(new RegExp(`${CHAPITRE}$`));
  await expect(page.getByRole('heading', { level: 1, name: 'Nombres décimaux arithmétiques' })).toBeVisible();
  // Le statut honnête est affiché : brouillon, non relu.
  await expect(page.getByText('Brouillon avec activités interactives, non relu').first()).toBeVisible();
  // Les 14 parties sont présentes.
  await expect(page.locator('.chap-bloc')).toHaveCount(14);
});

test('s’exercer : retour immédiat, indice, corrigé après un essai et progression gardée', async ({ page }) => {
  await page.goto(CHAPITRE);
  await attendreChapitre(page);
  const exercices = page.locator('#exercices article');
  const e1 = exercices.nth(0);
  await expect(e1.getByRole('button', { name: /Voir le corrigé/ })).toHaveCount(0);
  await e1.getByRole('textbox').fill('3');
  await e1.getByRole('button', { name: 'Vérifier' }).click();
  await expect(e1.getByRole('status')).toContainText('Pas encore');
  await e1.getByRole('button', { name: /Voir le corrigé/ }).click();
  await expect(e1.locator('.chap-corrige')).toContainText('Le chiffre des centièmes est');
  await e1.getByRole('textbox').fill('8');
  await e1.getByRole('button', { name: 'Vérifier' }).click();
  await expect(e1.getByRole('status')).toHaveText('Juste !');

  // Réponse écrite à la française, avec une virgule.
  const e2 = exercices.nth(1);
  await e2.getByRole('button', { name: /Un indice/ }).click();
  await expect(e2.locator('.chap-encadre')).toContainText('Indice');
  await e2.getByRole('textbox').fill('7,03');
  await e2.getByRole('button', { name: 'Vérifier' }).click();
  await expect(e2.getByRole('status')).toHaveText('Juste !');

  // Quiz : une réponse par question, avec son explication.
  const q1 = page.locator('#quiz fieldset').first();
  await q1.getByRole('button', { name: 'centièmes', exact: true }).click();
  await expect(q1).toContainText('7 dixièmes, 6 centièmes, 4 millièmes');

  const progression = await page.evaluate((cle) => JSON.parse(localStorage.getItem(cle) || '{}'), CLE);
  expect(progression['maths-6e:A1'].exercices).toMatchObject({ 1: true, 2: true });
  await page.reload();
  await attendreChapitre(page);
  await expect(page.locator('#progression')).toContainText('Exercices réussis : 2 sur 8');
});

test('la droite graduée se règle au clavier et zoome sur les centièmes', async ({ page }) => {
  await page.goto(CHAPITRE);
  await attendreChapitre(page);
  const visu = page.locator('#visualisations');
  const point = visu.getByRole('slider').first();
  await expect(point).toHaveAttribute('aria-valuetext', '2,4');
  await point.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(point).toHaveAttribute('aria-valuetext', '2,3');
  await visu.getByRole('button', { name: /Zoomer/ }).first().click();
  await expect(visu.getByText(/un trait tous les 0,01/).first()).toBeVisible();
  // Tableau de numération : 4,705 se lit chiffre par chiffre.
  await visu.getByRole('textbox').first().fill('4,705');
  await expect(visu.locator('.tn td')).toHaveText(['0', '0', '0', '4', '7', '0', '5']);
});

test('la recherche filtre les chapitres par classe, matière et statut', async ({ page }) => {
  await page.goto('/recherche?classe=6e&matiere=mathematiques&type=Chapitre');
  await expect(page.getByText('19 résultats')).toBeVisible();
  // Les 19 chapitres de 6e ont une page V2 en brouillon interactif ; aucun n'est seulement rédigé.
  await page.locator('.rech-filtres select').nth(2).selectOption('content_draft');
  await expect(page.getByText(/Aucun résultat/)).toBeVisible();
  await page.locator('.rech-filtres select').nth(2).selectOption('interactive_draft');
  await expect(page.getByText('19 résultats', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: /A1 · Nombres décimaux arithmétiques/ }).click();
  await expect(page).toHaveURL(new RegExp(`${CHAPITRE}$`));
});

test('la planche de géométrie se manipule au clavier : M rejoint la médiatrice', async ({ page }) => {
  await page.goto('/bibliotheque/6e/mathematiques/g3-droites-perpendiculaires-et-droites-paralleles');
  await expect(page.locator('#visualisations figure [data-pret]')).toHaveCount(3);
  const planche = page.locator('#visualisations figure').nth(2);
  await expect(planche).toContainText('MA ≠ MB');
  // M(5 ; 6,5) avance de 0,5 cm vers la droite : il arrive sur la médiatrice de [AB].
  const M = planche.getByRole('button', { name: /^Point M/ });
  await M.focus();
  await page.keyboard.press('ArrowRight');
  await expect(M).toHaveAttribute('aria-label', /M\(5,5 ; 6,5\)/);
  await expect(planche).toContainText('MA = MB : M est à égale distance de A et de B');
});

const SVT_L4 = '/bibliotheque/6e/svt/l4-la-production-d-aliments-par-les-vegetaux-chlorophylliens';

test('le microscope virtuel : l’objectif change le grossissement et le champ', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l7-introduction-aux-notions-de-cellule-et-de-division-cellulaire');
  const micro = page.locator('#visualisations figure').first();
  await expect(micro.locator('[data-pret]')).toHaveCount(1);
  await expect(micro).toContainText('Grossissement ×40 (oculaire ×10, objectif ×4)');
  await expect(micro).toContainText('champ d’environ 4,5 mm');
  await micro.getByRole('button', { name: 'Objectif ×40' }).click();
  await expect(micro).toContainText('Grossissement ×400');
  await expect(micro).toContainText('champ d’environ 0,45 mm');
});

test('le test de l’amidon : seule la partie verte éclairée devient bleu-noir', async ({ page }) => {
  await page.goto(SVT_L4);
  const exp = page.locator('#visualisations figure').first();
  await expect(exp.locator('[data-pret]')).toHaveCount(1);
  // Sans mise à l'obscurité préalable, l'amidon déjà présent colore aussi la partie cachée.
  await exp.getByRole('button', { name: 'Faire le test à l’eau iodée' }).click();
  await expect(exp).toContainText('partie verte sous le cache : bleu-noir');
  await exp.getByRole('button', { name: '48 h à l’obscurité avant' }).press('Enter');
  await exp.getByRole('button', { name: 'Faire le test à l’eau iodée' }).click();
  await expect(exp).toContainText('partie verte éclairée : bleu-noir');
  await expect(exp).toContainText('partie verte sous le cache : brun-jaune');
});

test('la fiche de TP : réponse attendue après un essai, réponses gardées sur l’appareil', async ({ page }) => {
  await page.goto(`${SVT_L4}/fiche`);
  await expect(page.locator('.fiche[data-pret]')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('mettre en évidence l’amidon');
  const voir = page.getByRole('button', { name: 'Voir la réponse attendue' }).first();
  await expect(voir).toBeDisabled();
  await page.locator('#f-hypothese').fill('La feuille fabrique de l’amidon à la lumière.');
  await expect(voir).toBeEnabled();
  await voir.click();
  await expect(page.getByText('Hypothèses possibles')).toBeVisible();
  await page.reload();
  await expect(page.locator('.fiche[data-pret]')).toHaveCount(1);
  await expect(page.locator('#f-hypothese')).toHaveValue('La feuille fabrique de l’amidon à la lumière.');
  await expect(page.getByText('Hypothèses possibles')).toBeVisible();
});
