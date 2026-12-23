// Atelier « proportionnalité » (Maths 5e, A4) : protocole guidé complet dans les quatre lieux, défis,
// lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-trajet.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const ID = 'trajet-echelle-5e';
const valeur = (page, id) => page.locator(`[data-mesure="${id}"] output`);

test.use({ reducedMotion: 'reduce' });

test('mode guidé : échelle, temps et distance, marché, livraison, bissap', async ({ page }, testInfo) => {
  test.setTimeout(150_000);
  const g = gestes(page, testInfo);
  const choisirLieu = async (k, v) => {
    await g.onglet('Réglages');
    await page.locator(`[data-reglage="${k}"]`).selectOption(v);
  };
  await g.ouvrir(ID);
  await g.en2D();
  await g.materiel('plan-quartier', 'regle-plan', 'moto-compteur', 'chrono-trajet', 'balance-cadran', 'motos-livreurs', 'carafes-bissap');
  await g.geste('scene-quartier');
  await g.geste('regle');
  await g.onglet('Mesures');
  await expect(valeur(page, 'plan')).toContainText('12');
  await g.enregistrer();
  await choisirLieu('arrivee', 'dispensaire');
  for (let t = 1; t <= 3; t++) {
    await g.geste('minute');
    await g.enregistrer();
  }
  await expect(valeur(page, 'compteur')).toContainText('1500');
  await expect(valeur(page, 'pourcentage')).toContainText('100');
  await expect(page.locator('[data-ardoise]')).toContainText('quotients égaux : proportionnel');
  await g.geste('scene-marche');
  for (let k = 1; k <= 3; k++) {
    await g.geste('masse-kilo');
    await g.enregistrer();
  }
  await expect(valeur(page, 'prix')).toContainText('1200');
  await g.geste('scene-livraison');
  for (const km of [2, 4, 8]) {
    await g.regler({ km });
    await g.enregistrer();
  }
  await expect(page.locator('[data-ardoise]')).toContainText('Livreur A : quotients différents');
  await g.geste('scene-bissap');
  await g.regler({ eau: 2.5, fleurs: 100 });
  await g.enregistrer();
  await expect(valeur(page, 'gout')).toContainText('même goût');
  await expect(page.locator('#lb-tableau')).toContainText('33,3 %');
  await g.progression(6);
});

test('défi : trouver l’échelle', async ({ page }, testInfo) => {
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.defi('Trouver l’échelle');
  await g.onglet('Réglages');
  for (const [k, v] of [['depart', 'marche'], ['arrivee', 'puits'], ['echelle', '20000']]) await page.locator(`[data-reglage="${k}"]`).selectOption(v);
  await g.geste('regle');
  await g.enregistrer();
  await g.verifier('= 2 km');
});

test('défi : quand les deux livreurs coûtent pareil', async ({ page }, testInfo) => {
  const g = gestes(page, testInfo);
  await g.ouvrir(ID);
  await g.en2D();
  await g.defi('Quand A et B coûtent pareil');
  await g.geste('scene-livraison');
  await g.regler({ km: 5 });
  await g.enregistrer();
  await g.verifier('à 5 km');
});

test('le chapitre A4 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a4-proportionnalite');
  await expect(page.locator(`a[href="/laboratoire/experiences/${ID}"]`).first()).toBeAttached();
});
