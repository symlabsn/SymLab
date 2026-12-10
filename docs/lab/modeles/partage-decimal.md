# Modèle « partage décimal » (`partage-decimal` v1.0.0)

Expérience reliée : `division-decimaux-6e`, Mathématiques 6e, chapitre A6 « Division des nombres décimaux ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Nombre à partager (centièmes, jusqu'à 99,99) et nombre de parts (2 à 10) ; tas de blocs restant (dizaines,
unités, dixièmes, centièmes, comme le modèle `blocs-decimaux`) ; contenu d'une part ; nombre d'échanges.

## Règles
- Distribuer une colonne : chaque part reçoit autant de blocs que possible (⌊tas / parts⌋), le reste demeure
  dans le tas. Casser : un bloc du tas devient dix blocs de la colonne de droite.
- Le partage est terminé quand plus aucune colonne ne peut être distribuée et que seul des centièmes restent.
- Valeurs de contrôle : 7,5 : 3 → 2,5 sans reste ; 1 : 3 → 0,33, reste 0,01 ; 17 : 5 → 3 unités par part,
  reste 2 unités (division euclidienne, si l'on ne casse pas les unités).

## Fichiers
`src/lab-engine/models/partage/{modele,moteur}.ts`, `src/lab-engine/experiences/division-6e.ts`,
`src/lab-engine/web/partage/*`, `src/lab-engine/web/kits/partage.jsx`.
Tests : `tests/unit/labo-partage.test.ts`, `tests/e2e/labo-partage.spec.js`.
