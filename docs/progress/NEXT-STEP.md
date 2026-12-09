# Prochaine étape

**Lot 3, collège 6e** (une classe à la fois : mathématiques, puis physique-chimie, puis SVT) :

1. Mathématiques 6e : écrire les pages V2 des chapitres A2 à A10, puis G1 à G9, sur le
   modèle de `src/contenus/maths-6e/A1.js` (contenu original, statut
   `interactive_draft`), avec les visualisations du plan `docs/math/math-visualization-plan.md`
   (à écrire au début du lot) : opérations posées, aire de la multiplication, division,
   arbre de calcul, tableau et graphique de proportionnalité, nombres relatifs, repère du
   plan, planche de géométrie (G1 à G7, calculs dans `src/lib/maths`), solides et patrons
   (G8), sphère et coordonnées géographiques avec repli 2D (G9).
2. Physique-chimie 6e : pas de programme (sciences physiques de la 4e à la Terminale, à
   confirmer). Rattacher les trois simulations rangées en « 6e physique-chimie » à des
   chapitres existants, sans rien supprimer.
3. SVT 6e : douze leçons avec fiches d'observation ou de TP (`docs/lab/tp-template.md`,
   `equipment-catalog.md`) ; les labos 3D de 6e retirés en décembre 2026 (commit `2c5d4e7`)
   peuvent revenir en brouillon, avec l'avertissement « non relu ».

Pour chaque chapitre : mettre la fiche à `interactive_draft` et `contenu: true`
(`src/modules/courses/fiches/`), enregistrer le contenu dans `src/contenus/index.js`,
puis `UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`.

Dernier lot terminé : lot 2 (bibliothèque et modèle de contenu).
Dernière classe et matière terminées : aucune (6e mathématiques en cours, 1 chapitre sur 19).
Prochain chapitre de contenu : 6e, Mathématiques, A2 « Addition de deux nombres décimaux arithmétiques ».
