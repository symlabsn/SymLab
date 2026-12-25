# Prochaine étape

**Règle du 10 décembre 2026 (porteur du projet)** : un niveau doit être complet avant de passer au suivant.

La **6e**, la **5e** et la **4e** sont complètes et en ligne. La **3e** est en ligne avec 38 chapitres sur 39 (il manque une leçon
de SVT). La **Seconde S** et la **Première S** sont écrites, sans simulation.

Suite :
1. SVT 3e, leçon L3 « La respiration chez l'espèce humaine » : page et atelier à écrire. Ensuite, retirer `ANCIEN_COURS_GARDE`
   de `src/app/bibliotheque/classes.js` et ajuster `tests/unit/college-sims.test.js` et `tests/e2e/chapitre.spec.js`.
2. Lycée (demande du 25 décembre 2026) : cours complets et exercices corrigés, **sans simulation pour l'instant**. La Seconde S
   (46 chapitres) et la Première S (63 chapitres) sont écrites. La **Terminale S1 et S2** est reportée par le porteur du projet
   (25 décembre 2026) : attendre sa demande avant de commencer. Un chapitre du lycée s'écrit avec
   `src/contenus/lycee/outils.js` : cours en sections, figures SVG fixes (`src/components/chapitre/Figure.jsx`), exemples,
   exercices de niveau 1 à 3 avec la fonction qui recalcule la réponse, questions, quiz. `tests/unit/lycee.test.js` vérifie
   la structure, les figures et chaque égalité numérique écrite en LaTeX.

---

# Rappels

Pour chaque chapitre : fiche à `interactive_draft` et `contenu: true`
(`src/modules/courses/fiches/`), contenu enregistré dans `src/contenus/index.js`, puis
`UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`. En SVT et PC, la fiche
d'activité (`fiche`) est obligatoire (`problemesFiche`).

Directive du 2026-12-09 23:41 (« SymLab Virtual Lab Engine ») : moteur générique
`src/lab-engine` (voir `docs/lab/virtual-lab-engine.md`) et expérience de référence
`loi-ohm-3e` (circuit électrique, 3e, chapitre P6 « Résistance électrique » écrit en avance),
testée sur téléphone et ordinateur (`tests/e2e/labo-virtuel.spec.js`).

À faire aussi : retirer du catalogue les simulations qui ne sont rattachées à aucun chapitre (demande de Momar du 2026-12-09
23:33), dans un commit à part, liste notée dans `docs/curriculum/validation-log.md`.
