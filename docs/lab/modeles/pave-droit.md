# Modèle « pavé droit » (`pave-droit` v1.0.0)

Expérience reliée : `pave-droit-6e`, Mathématiques 6e, chapitre G8 « Géométrie dans l'espace ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Boîte de dimensions entières L, l, h (1 à 6 cm), degré de dépliage (0 fermée à 1 patron à plat),
nombre de cubes unité posés, faces touchées, et `patronVu` (la boîte a déjà été dépliée en entier).

## Règles
- 6 faces, 12 arêtes, 8 sommets ; aire du patron = 2 × (L×l + L×h + l×h).
- Les cubes se posent dans la boîte fermée seulement, rangée par rangée puis couche par couche ;
  la capacité est L × l × h. Une couche contient L × l cubes.
- Changer une dimension vide la boîte ; déplier une boîte pleine la vide aussi.
- Diagnostics : boîte à moitié dépliée, couche complète.

Aucune mesure n'est écrite d'avance : le nombre de cubes est celui que l'élève a posés, compté par le moteur.

## Vues
3D : faces articulées qui pivotent autour des arêtes du fond (patron en croix), cubes visibles.
2D : perspective cavalière (fuyantes à 45°, coefficient 0,5, arêtes cachées en pointillés) et patron en croix
dont les faces se touchent.

## Limites
- Dimensions entières seulement ; pas de demi-cube.
- Un seul patron (la croix) est montré ; il en existe 11 pour le cube et davantage pour le pavé.

## Fichiers
`src/lab-engine/models/pave/{modele,moteur}.ts`, `src/lab-engine/experiences/pave-6e.ts`,
`src/lab-engine/web/pave/*`, `src/lab-engine/web/kits/pave.jsx`.
Tests : `tests/unit/labo-pave.test.ts`, `tests/e2e/labo-pave.spec.js`.
