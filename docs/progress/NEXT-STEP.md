# Prochaine étape

**Lot 3, collège 6e** (une classe à la fois : mathématiques, puis physique-chimie, puis SVT) :

1. ~~Mathématiques 6e~~ : fait (19 chapitres en brouillon interactif, 11 visualisations).
2. Physique-chimie 6e : pas de programme (sciences physiques de la 4e à la Terminale, à
   confirmer). Rattacher les simulations rangées en « 6e physique-chimie » à des chapitres
   existants (SVT 6e ou physique-chimie 4e), sans rien supprimer.
3. SVT 6e : douze leçons avec fiches d'observation ou de TP (`docs/lab/tp-template.md`,
   `equipment-catalog.md`) ; les labos 3D de 6e retirés en décembre 2026 (commit `2c5d4e7`)
   peuvent revenir en brouillon, avec l'avertissement « non relu ».

Pour chaque chapitre : mettre la fiche à `interactive_draft` et `contenu: true`
(`src/modules/courses/fiches/`), enregistrer le contenu dans `src/contenus/index.js`,
puis `UPDATE_COVERAGE=1 npx vitest run tests/unit/couverture.test.js`.

Dernier lot terminé : lot 2 (bibliothèque et modèle de contenu).
Dernière classe et matière terminées : 6e, mathématiques (19 chapitres sur 19, brouillons non relus).
Prochain travail : 6e, physique-chimie (rattachement des simulations), puis 6e, SVT, leçon 1.
