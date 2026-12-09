# Prochaine étape

**Lot 4, collège 5e** (une classe à la fois : mathématiques, puis physique-chimie, puis SVT) :

1. Mathématiques 5e : chapitres du référentiel `maths-5e`
   (`src/modules/academic/referentiel/`), contenus originaux dans `src/contenus/maths-5e/`,
   en réutilisant les visualisations de 6e (`src/components/maths/registre.js`) et en
   n'ajoutant une visualisation que si un chapitre en a besoin.
2. Physique-chimie 5e : pas de programme dans le référentiel (les sciences physiques
   commencent en 4e, programme d'août 2008) ; page « sans objet » à vérifier.
3. SVT 5e : leçons du référentiel `svt-5e`, chacune avec sa fiche d'activité
   (`docs/lab/tp-template.md`) et du matériel virtuel testé quand la leçon s'y prête
   (`docs/lab/lab-engine-architecture.md`).

Sources : seuls les fascicules de 6e ont été fournis ; pour la 5e, s'appuyer sur le
référentiel et `docs/PROGRAMMES_SENEGAL.md`, sans inventer de programme, et le signaler.

Pour chaque chapitre : fiche à `interactive_draft` et `contenu: true`
(`src/modules/courses/fiches/`), contenu enregistré dans `src/contenus/index.js`, puis
`UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`. En SVT et PC, la fiche
d'activité (`fiche`) est obligatoire (`problemesFiche`).

Dernier lot terminé : lot 3 (collège 6e).
Dernière classe et matière terminées : 6e, SVT (12 leçons sur 12, brouillons non relus).
Prochain travail : 5e, mathématiques, premier chapitre du référentiel `maths-5e`.
