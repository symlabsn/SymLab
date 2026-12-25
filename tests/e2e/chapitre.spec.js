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

// Le défilement animé du site déplace la cible pendant le toucher sur une machine lente.
test.use({ reducedMotion: 'reduce' });

test('de la Bibliothèque au chapitre, par la liste des chapitres', async ({ page }) => {
  await page.goto('/bibliotheque');
  await page.getByRole('link', { name: /Chapitres du programme/ }).first().click();
  await expect(page).toHaveURL(/\/bibliotheque\/6e\/mathematiques$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mathématiques');
  await page.getByRole('link', { name: /Nombres décimaux arithmétiques/ }).click();
  await expect(page).toHaveURL(new RegExp(`${CHAPITRE}$`));
  await expect(page.getByRole('heading', { level: 1, name: 'Nombres décimaux arithmétiques' })).toBeVisible();
  // Plus de bandeau « brouillon / non relu » (décision du porteur du projet, 2026-12-10).
  await expect(page.getByText(/non relu/)).toHaveCount(0);
  // Les 12 parties sont présentes (plus de « Références et ressources »).
  await expect(page.locator('.chap-bloc')).toHaveCount(12);
  await expect(page.getByText('Références et ressources')).toHaveCount(0);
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
  await expect(page.locator('#progression')).toContainText('Exercices réussis : 2 sur 12');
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
  // Le filtre de statut ne propose plus les brouillons.
  await expect(page.locator('.rech-filtres select').nth(2).locator('option[value="interactive_draft"]')).toHaveCount(0);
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

// Lot 4 : les quatre paillasses de SVT 5e (modèles testés dans tests/unit/svt-5e.test.js).
const SVT5 = '/bibliotheque/5e/svt/';

/** La n-ième visualisation de la page, une fois active. */
async function visualisation(page, n) {
  const fig = page.locator('#visualisations figure').filter({ has: page.locator('[data-pret]') }).nth(n);
  await expect(fig.locator('[data-pret]')).toHaveCount(1);
  return fig;
}

test('SVT 5e, dioxyde de carbone : l’air expiré trouble l’eau de chaux bien avant l’air de la salle', async ({ page }) => {
  await page.goto(`${SVT5}l5-la-respiration-chez-les-animaux-adaptation-aux-differents-milieux`);
  const fig = await visualisation(page, 0);
  await expect(fig.getByRole('region', { name: /Air expiré/ })).toContainText('Eau de chaux : limpide');
  const curseur = fig.getByRole('slider');
  await curseur.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(curseur).toHaveAttribute('aria-valuetext', '1 min');
  await expect(fig.getByRole('region', { name: /Air expiré/ })).toContainText('Eau de chaux : troublée');
  await expect(fig.getByRole('region', { name: /Air de la salle/ })).toContainText('Eau de chaux : limpide');
});

test('SVT 5e, sédimentation : les grains se déposent du plus gros au plus fin', async ({ page }) => {
  await page.goto(`${SVT5}l9-les-sols-diversite-et-importance`);
  const fig = await visualisation(page, 0);
  await fig.getByRole('group', { name: 'Échantillon de sol' }).getByRole('button', { name: 'Sol argileux' }).click();
  const moment = fig.getByRole('group', { name: 'Moment de l’observation' });
  await moment.getByRole('button', { name: '30 minutes' }).click();
  await expect(fig.locator('.svt-bilan')).toContainText(/sables, limons\. Eau trouble \(40\s%/);
  await moment.getByRole('button', { name: '2 jours' }).click();
  await expect(fig.locator('.svt-bilan')).toContainText('sables, limons, argiles. Eau claire');
});

test('SVT 5e, perméabilité : l’eau traverse le sol sableux bien plus vite que le sol argileux', async ({ page }) => {
  await page.goto(`${SVT5}l10-la-genese-et-l-evolution-des-sols`);
  const fig = await visualisation(page, 1);
  const curseur = fig.getByRole('slider');
  await curseur.focus();
  for (let i = 0; i < 3; i += 1) await page.keyboard.press('ArrowRight');
  await expect(curseur).toHaveAttribute('aria-valuetext', '5 minutes');
  await expect(fig.getByRole('region', { name: 'Sol sableux' })).toContainText(/Recueilli : 80\smL/);
  await expect(fig.getByRole('region', { name: 'Sol argileux' })).toContainText(/Recueilli : 4,7\smL/);
});

test('SVT 5e, roches et sables : effervescence du calcaire, grains ronds-mats des dunes', async ({ page }) => {
  await page.goto(`${SVT5}l11-origine-des-roches-sedimentaires`);
  const sables = await visualisation(page, 0);
  await sables.getByRole('button', { name: 'Sable d’une dune de l’intérieur des terres' }).click();
  await sables.getByRole('button', { name: 'Grains non usés' }).click();
  await expect(sables.locator('.svt-bilan')).toHaveAttribute('data-ok', 'non');
  await sables.getByRole('button', { name: 'Grains ronds-mats' }).click();
  await expect(sables.locator('.svt-bilan')).toHaveAttribute('data-ok', 'oui');
  const tests = await visualisation(page, 2);
  const acide = tests.getByRole('button', { name: 'Une goutte d’acide chlorhydrique dilué' });
  await tests.getByRole('button', { name: 'Grès', exact: true }).click();
  await acide.click();
  await expect(tests).toContainText('Pas de bulles.');
  await tests.getByRole('button', { name: 'Calcaire coquillier' }).click();
  await acide.click();
  await expect(tests).toContainText('Effervescence vive : beaucoup de bulles.');
  await expect(tests.getByRole('row', { name: /Calcaire coquillier/ })).toContainText('Effervescence vive');
});

test('SVT 5e, aliments : le test du papier révèle les lipides, la valeur énergétique se recalcule', async ({ page }) => {
  await page.goto(`${SVT5}l4-les-besoins-de-l-organisme-et-les-consequences-d-une-mauvaise-alimentation`);
  const tests = await visualisation(page, 0);
  await tests.getByRole('button', { name: 'Huile d’arachide' }).click();
  await tests.getByRole('button', { name: 'Frottement sur du papier, puis séchage' }).click();
  await expect(tests).toContainText('Test positif : l’échantillon contient des lipides (graisses).');
  await tests.getByRole('button', { name: 'Eau iodée' }).click();
  await expect(tests).toContainText('Test négatif');
  const energie = await visualisation(page, 1);
  await expect(energie.locator('.svt-bilan')).toContainText(/Total du repas : 2\s797 kJ/);
  await energie.getByRole('group', { name: 'Fruit' }).getByLabel('Glucides (g)').fill('30');
  await expect(energie.getByRole('group', { name: 'Fruit' })).toContainText('= 527 kJ');
  await expect(energie.locator('.svt-bilan')).toContainText(/Total du repas : 2\s967 kJ/);
});

// Lot 5 : maths 4e (calculs testés dans tests/unit/maths-4e.test.js).
const MATHS4 = '/bibliotheque/4e/mathematiques/';

test('Maths 4e, balance : chaque opération est faite sur les deux plateaux, jusqu’à x = 3', async ({ page }) => {
  await page.goto(`${MATHS4}a3-equations-a-une-inconnue`);
  const fig = await visualisation(page, 0);
  await fig.getByRole('button', { name: 'Enlever une boîte x de chaque plateau' }).click();
  await fig.getByRole('button', { name: 'Enlever 4 de chaque plateau' }).click();
  await fig.getByRole('button', { name: 'Partager chaque plateau en 2 parts égales' }).click();
  await expect(fig.locator('.nb-conclusion')).toContainText('La solution est 3.');
});

test('Maths 4e, inéquation : diviser par un nombre négatif change le sens de l’inégalité', async ({ page }) => {
  await page.goto(`${MATHS4}a4-inequations-et-systemes-de-deux-inequations-a-une-inconnue`);
  const fig = await visualisation(page, 0);
  await expect(fig).toContainText('le sens de l’inégalité change');
  await expect(fig.locator('.nb-conclusion').first()).toContainText('x ≤ 6/7');
});

test('Maths 4e, statistique : changer un effectif recalcule l’effectif total, le mode et la moyenne', async ({ page }) => {
  await page.goto(`${MATHS4}a6-statistique`);
  const fig = await visualisation(page, 0);
  await expect(fig).toContainText('effectif total N = 25');
  await fig.getByLabel('Effectif de 16').fill('7');
  await expect(fig).toContainText('effectif total N = 30');
  await expect(fig).toContainText('Mode : 10 et 16');
  await expect(fig.locator('.nb-legende')).toContainText('11,8');
});

const PC4 = '/bibliotheque/4e/physique-chimie/';

test('PC 4e, circuit en série : dévisser une lampe ouvre tout le circuit', async ({ page }) => {
  await page.goto(`${PC4}p5-introduction-a-l-electricite-courant-intensite-et-tension`);
  const fig = await visualisation(page, 1);
  await expect(fig.locator('.svt-bilan')).toContainText('I = 0,15 A');
  await fig.getByRole('button', { name: 'Dévisser L1' }).click();
  await expect(fig.locator('.svt-bilan')).toContainText('Le circuit est ouvert (L1 dévissée)');
});

test('PC 4e, équation-bilan : 2 H₂ + O₂ → 2 H₂O, la masse se conserve', async ({ page }) => {
  await page.goto(`${PC4}c4-reaction-chimique`);
  const fig = await visualisation(page, 0);
  await fig.getByRole('button', { name: 'Synthèse de l’eau' }).click();
  await expect(fig.locator('.svt-bilan')).toContainText('Pas encore équilibrée');
  await fig.getByRole('button', { name: 'Augmenter le coefficient de H2', exact: true }).click();
  await fig.getByRole('button', { name: 'Augmenter le coefficient de H2O' }).click();
  await expect(fig.locator('.svt-bilan')).toContainText('Équation équilibrée');
  await expect(fig.locator('.svt-bilan')).toContainText('36 g');
});

test('le TP guidé de la germination ouvre l’atelier du nouveau laboratoire, relié à son chapitre', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt/l8-comment-obtenir-une-nouvelle-plante');
  const tp = page.locator('#simulation').getByRole('link', { name: /TP guidé · Les conditions de la germination/ });
  await expect(tp).toHaveAttribute('href', '/laboratoire/experiences/germination-6e');
});

test('6e : l’ancien module de cours mène aux nouvelles pages et à la paillasse 3D', async ({ page }) => {
  await page.goto('/bibliotheque?cycle=college&classe=6e&matiere=svt&vue=cours');
  await expect(page).toHaveURL(/\/bibliotheque\/6e\/svt$/);
  await page.goto('/bibliotheque?cycle=college&classe=6e&matiere=svt&tp=germination');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/germination-6e$/);
  await page.goto('/laboratoire/activites/tri-categories');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/inventaire-milieu-6e$/);
});

test('5e : l’ancien module de cours mène aux nouvelles pages et aux ateliers', async ({ page }) => {
  for (const [m, nom] of [['ma', 'mathematiques'], ['svt', 'svt']]) {
    await page.goto(`/bibliotheque?cycle=college&classe=5e&matiere=${m}&vue=cours`);
    await expect(page).toHaveURL(new RegExp(`/bibliotheque/5e/${nom}$`));
  }
  await page.goto('/bibliotheque?cycle=college&classe=5e&matiere=ma&tp=fractions');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/fractions-5e$/);
  await page.goto('/laboratoire/activites/roches-labo');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/roches-sedimentaires-5e$/);
});

test('4e : l’ancien module de cours mène aux nouvelles pages et aux ateliers', async ({ page }) => {
  for (const [m, nom] of [['ma', 'mathematiques'], ['pc', 'physique-chimie'], ['svt', 'svt']]) {
    await page.goto(`/bibliotheque?cycle=college&classe=4e&matiere=${m}&vue=cours`);
    await expect(page).toHaveURL(new RegExp(`/bibliotheque/4e/${nom}$`));
  }
  await page.goto('/bibliotheque?cycle=college&classe=4e&matiere=pc&tp=densite');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/masse-volumique-4e$/);
  await page.goto('/bibliotheque?cycle=college&classe=4e&matiere=ma&tp=pythagore');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/triangle-rectangle-4e$/);
  await page.goto('/laboratoire/activites/chimie-labo');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/reaction-chimique-4e$/);
});

test('3e : l’ancien module de cours mène aux nouvelles pages et aux ateliers', async ({ page }) => {
  for (const [m, nom] of [['ma', 'mathematiques'], ['pc', 'physique-chimie']]) {
    await page.goto(`/bibliotheque?cycle=college&classe=3e&matiere=${m}&vue=cours`);
    await expect(page).toHaveURL(new RegExp(`/bibliotheque/3e/${nom}$`));
  }
  // Adresses courtes.
  for (const [court, nom] of [['maths', 'mathematiques'], ['pc', 'physique-chimie']]) {
    await page.goto(`/bibliotheque/3e/${court}`);
    await expect(page).toHaveURL(new RegExp(`/bibliotheque/3e/${nom}$`));
  }
  // SVT : la leçon L3 n'a pas encore sa page, l'ancien cours reste lisible.
  await page.goto('/bibliotheque/3e/svt');
  await expect(page.getByText('l’ancien cours reste lisible')).toHaveCount(1);
  await page.getByRole('link', { name: /La respiration chez l’espèce humaine/ }).click();
  await expect(page).toHaveURL(/\/courses\?activeChapter=svt-3e-03$/);
  await expect(page.getByRole('heading', { name: '3. La Respiration chez l\'Homme' })).toBeVisible();
  await page.goto('/bibliotheque?cycle=college&classe=3e&matiere=svt&vue=cours');
  await expect(page).toHaveURL(/vue=cours/);
  await page.goto('/bibliotheque?cycle=college&classe=3e&matiere=pc&tp=lentille');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/banc-lentilles-3e$/);
  await page.goto('/laboratoire/activites/caracteristique-dipole');
  await expect(page).toHaveURL(/\/laboratoire\/experiences\/loi-ohm-3e$/);
});

for (const [classe, matiere, n] of [['5e', 'svt', 12], ['5e', 'mathematiques', 15], ['4e', 'mathematiques', 14], ['4e', 'physique-chimie', 12], ['4e', 'svt', 13], ['3e', 'mathematiques', 13], ['3e', 'physique-chimie', 11], ['3e', 'svt', 14]])
  test(`${classe} : chaque chapitre (${matiere}) montre sa simulation 3D à lancer`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto(`/bibliotheque/${classe}/${matiere}`);
    // Une ligne sans nouvelle page (SVT 3e, L3) ouvre l'ancien cours (/courses) : elle a son propre test plus haut.
    const liens = await page.locator('a.chx-ligne[href^="/bibliotheque/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(liens.length).toBe(n);
    for (const href of liens) {
      await page.goto(href);
      const lancer = page.locator('#simulation a.chap-labo-apercu').first();
      await expect(lancer, href).toBeVisible();
      await expect(lancer).toHaveAttribute('href', new RegExp(`^/laboratoire/experiences/[a-z-]+-${classe}$`));
    }
  });

test('6e : chaque leçon de SVT montre sa simulation 3D à lancer', async ({ page }) => {
  await page.goto('/bibliotheque/6e/svt');
  const liens = await page.locator('a.chx-ligne').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(liens.length).toBe(12);
  for (const href of liens) {
    await page.goto(href);
    // Une leçon peut proposer deux ateliers (classification, anatomie des animaux).
    const lancer = page.locator('#simulation a.chap-labo-apercu').first();
    await expect(lancer, href).toBeVisible();
    await expect(lancer).toHaveAttribute('href', /^\/laboratoire\/experiences\/[a-z-]+-6e$/);
  }
});

test('6e : les pages du niveau ne montrent que des éléments de 6e', async ({ page }) => {
  await page.goto('/laboratoire?classe=6e&matiere=svt');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('SVT 6e');
  const exps = page.locator('#labo-experiences ~ .rub-grille article');
  await expect(exps).toHaveCount(14);
  await expect(page.locator('.rub').getByText(/SVT [345]e|Physique-chimie [345]e|Mathématiques 6e ·/)).toHaveCount(0);
  await page.goto('/maths?classe=6e');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mathématiques 6e');
  await expect(page.locator('.rub').getByText(/(^|\s)[345]e · /)).toHaveCount(0);
  await expect(page.locator('#maths-lycee')).toHaveCount(0);
});
