# Prochaine étape

**Règle du 10 décembre 2026 (porteur du projet)** : un niveau doit être complet avant de passer au suivant.

La **6e** et la **5e** sont complètes : chaque chapitre de mathématiques et de SVT a son cours détaillé, ses exercices corrigés,
sa fiche de TP et son atelier 3D. La mise en ligne de la 5e a été demandée le 23 décembre 2026. Toute autre mise en ligne demande
un nouvel accord du porteur du projet.

Suite, dans l'ordre des directives : **4e** (mathématiques, physique-chimie, SVT), puis **3e**. Même recette pour chaque leçon :
modèle et tests, scène 3D, vue 2D, fiche, défis, image d'aperçu, puis compléments de cours.

---

# Prochaine étape

**Lot 5, collège 4e** (une classe à la fois : mathématiques, puis physique-chimie, puis SVT) :

1. Mathématiques 4e : chapitres du référentiel `maths-4e`
   (`src/modules/academic/referentiel/`), contenus originaux dans `src/contenus/maths-4e/`,
   en réutilisant les visualisations de 6e et 5e (`src/components/maths/registre.js`) et en
   n'ajoutant une visualisation que si un chapitre en a besoin.
2. Physique-chimie 4e : premier niveau du programme de sciences physiques (août 2008) ;
   chapitres du référentiel `pc-4e`, chacun avec sa fiche d'activité et du matériel virtuel
   testé (les simulations `volume-mass` et `simple-circuits` sont déjà rattachées à P2 et P5,
   version précédente non relue).
3. SVT 4e : leçons du référentiel `svt-4e`, chacune avec sa fiche d'activité
   (`docs/lab/tp-template.md`) et du matériel virtuel testé quand la leçon s'y prête.

Sources : aucun fascicule de 4e n'a été fourni ; vérifier le périmètre sur les pages ADEM en
ligne (SENPROF), en lien seulement, sans reprendre de texte ni d'exercice, et noter chaque
vérification dans `docs/curriculum/validation-log.md`.

Pour chaque chapitre : fiche à `interactive_draft` et `contenu: true`
(`src/modules/courses/fiches/`), contenu enregistré dans `src/contenus/index.js`, puis
`UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`. En SVT et PC, la fiche
d'activité (`fiche`) est obligatoire (`problemesFiche`).

Dernier lot terminé : lot 4 (collège 5e).
Lot 5 (4e) : mathématiques (14 chapitres) et physique-chimie (12 chapitres, paillasses
`src/components/pc`) en brouillon non relu. Reste : SVT 4e.

Directive du 2026-12-09 23:41 (« SymLab Virtual Lab Engine ») : moteur générique
`src/lab-engine` (voir `docs/lab/virtual-lab-engine.md`) et expérience de référence
`loi-ohm-3e` (circuit électrique, 3e, chapitre P6 « Résistance électrique » écrit en avance),
testée sur téléphone et ordinateur (`tests/e2e/labo-virtuel.spec.js`).

Prochain travail :
1. Retirer du catalogue les simulations qui ne sont rattachées à aucun chapitre (demande de Momar
   du 2026-12-09 23:33), dans un commit à part, liste notée dans `docs/curriculum/validation-log.md`.
2. Étendre le moteur dans l'ordre de la directive : Maths 6e, SVT 6e, Maths 5e, SVT 5e, Maths 4e,
   PC 4e, SVT 4e, Maths 3e, PC 3e, SVT 3e, puis lycée.
3. SVT 4e (fascicule SVT4 reçu le 2026-12-09 ; contenu original seulement).
