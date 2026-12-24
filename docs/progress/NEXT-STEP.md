# Prochaine étape

**Règle du 10 décembre 2026 (porteur du projet)** : un niveau doit être complet avant de passer au suivant.

La **6e**, la **5e** et la **4e** sont complètes : chaque chapitre a son cours détaillé, ses exercices corrigés, sa fiche de TP
et son atelier 3D. La mise en ligne de la 4e a été demandée le 23 décembre 2026. Toute autre mise en ligne demande un nouvel
accord du porteur du projet.

Suite, dans l'ordre des directives : **3e** (mathématiques, physique-chimie, SVT). Même recette pour chaque leçon : modèle et
tests, scène 3D, vue 2D, fiche, défis, image d'aperçu, puis compléments de cours. Fin de niveau : `NIVEAUX_COMPLETS`,
`REMPLACANTS_CLASSE['3e']`, activités restantes de `src/components/pc` (caractéristique d'un dipôle), tests de bout en bout.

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
