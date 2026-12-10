# Modèle « blocs décimaux » (`blocs-decimaux` v1.0.0)

Expériences reliées : `decimaux-6e` (A1 Nombres décimaux), `addition-decimaux-6e` (A2 Addition),
`soustraction-decimaux-6e` (A3 Soustraction), Mathématiques 6e.
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Nombre de blocs dans chaque colonne d'un tapis de numération : dizaines (cube de dix plaques), unités
(plaque), dixièmes (barre), centièmes (petit cube) ; nombre de départ posé par l'énoncé ; compteurs
d'échanges (casser) et de groupements (grouper). Toutes les valeurs sont des centièmes entiers.

## Règles
- Valeur = 1000 × dizaines + 100 × unités + 10 × dixièmes + centièmes (en centièmes).
- Casser : un bloc devient dix blocs de la colonne de droite ; grouper : dix blocs deviennent un bloc de la
  colonne de gauche. La valeur ne change pas.
- On ne retire pas plus de blocs qu'il n'y en a : il faut d'abord casser (échange de la soustraction).
- L'écriture décimale n'est affichée que si chaque colonne a au plus 9 blocs ; sinon le moteur demande de
  grouper. Écriture sans zéro inutile : 50 → « 0,5 », 1207 → « 12,07 ».
- Au plus 60 blocs par colonne ; les centièmes ne se cassent pas.

## Fichiers
`src/lab-engine/models/blocs/{modele,moteur}.ts`, `src/lab-engine/experiences/{blocs-commun,decimaux-6e,addition-6e,soustraction-6e}.ts`,
`src/lab-engine/web/blocs/*`, `src/lab-engine/web/kits/blocs.jsx`.
Tests : `tests/unit/labo-blocs.test.ts`, `tests/e2e/labo-blocs.spec.js`.
