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
Dernière classe et matière terminées : 4e, mathématiques (14 chapitres sur 14, brouillons
non relus).
Prochain travail : 4e, physique-chimie, premier chapitre du référentiel `pc-4e`.
