// Atelier « grenouille, cabine et chambre froide » (Maths 5e, A5) : protocole guidé complet, défi,
// lien depuis le chapitre. Les valeurs viennent du modèle (tests/unit/labo-sauts.test.ts).
import { expect, test } from './fixtures';
import { gestes } from './outils-labo';

const EXP = 'sauts-relatifs-5e';
const position = (page) => page.locator('[data-mesure="position"] output');
test.use({ reducedMotion: 'reduce' });

/** Gestes propres à l'atelier : poser le départ, faire un saut. */
function sauts(page, g) {
  return {
    async depart(a) {
      await g.regler({ depart: a });
      await g.geste('placer-depart');
    },
    async sauter(op, b, k) {
      await g.choisir('operation', op);
      await g.regler(k === undefined ? { nombre: b } : { k, nombre: b });
      await g.geste('sauter');
    },
    async lire(texte) {
      await g.onglet('Mesures');
      await expect(position(page)).toHaveText(texte);
    },
  };
}

test('mode guidé : ajouter, soustraire, somme, signes, altitude, température', async ({ page }, testInfo) => {
  test.setTimeout(110_000);
  const g = gestes(page, testInfo);
  const { depart, sauter, lire } = sauts(page, g);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.materiel('droite-sauts', 'pion-sauteur', 'cabine-altitude', 'thermometre-froid');
  await g.geste('scene-droite');
  await depart('2');
  await sauter('+', '-5');
  await lire('−3');
  await g.enregistrer();
  await g.geste('recommencer');
  await sauter('−', '−5');
  await expect(page.locator('.lb-pile-messages')).toContainText('ajouter l’opposé');
  await lire('7');
  await g.enregistrer();
  await g.geste('recommencer');
  await sauter('+', '5');
  await g.enregistrer();
  await depart('-3,5');
  await sauter('+', '6');
  await sauter('−', '4,5');
  await sauter('+', '-2');
  await lire('−4');
  await expect(page.locator('[data-mesure="somme"] output')).toHaveText('−3,5 + 6 − 4,5 − 2');
  await g.enregistrer();
  await depart('0');
  await sauter('×', '-2', 3);
  await g.enregistrer();
  await g.geste('recommencer');
  await sauter('×', '-2', -3);
  await lire('6');
  await g.enregistrer();
  await g.geste('scene-altitude');
  await depart('6');
  await sauter('−', '14');
  await lire(/^−8/);
  await g.enregistrer();
  await g.geste('scene-temperature');
  await depart('4');
  await sauter('+', '-22');
  await lire(/^−18/);
  await g.enregistrer();
  await g.progression(7);
});

test('les trois scènes 3D s’affichent et les boutons font sauter', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const g = gestes(page, testInfo);
  await g.ouvrir(EXP);
  for (const s of ['droite', 'altitude', 'temperature']) {
    await g.geste(`scene-${s}`);
    await expect(page.locator('.lb-vue canvas').first()).toBeVisible({ timeout: 30_000 });
    await g.geste('recommencer');
    await g.geste('ajouter-moins');
  }
  await g.onglet('Mesures');
  await expect(position(page)).toContainText('°C');
});

test('défi : le saut manquant', async ({ page }, testInfo) => {
  const g = gestes(page, testInfo);
  const { depart, sauter } = sauts(page, g);
  await g.ouvrir(EXP);
  await g.en2D();
  await g.defi('Le saut manquant');
  await depart('-4');
  await sauter('+', '6,5');
  await g.enregistrer();
  await g.verifier('x = 6,5');
});

test('le chapitre A5 de 5e mène à l’atelier', async ({ page }) => {
  await page.goto('/bibliotheque/5e/mathematiques/a5-nombres-decimaux-relatifs');
  await expect(page.locator(`a[href="/laboratoire/experiences/${EXP}"]`).first()).toBeAttached();
});
