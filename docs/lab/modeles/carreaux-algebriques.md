# Modèle « carreaux algébriques » (carreaux-algebriques 1.0.0)

Atelier : `carreleur-algebre-4e` (Maths 4e, A2). Statut : brouillon.

- Trois carreaux : x × x, x × 1 et 1 × 1. `pieces(m)` donne la liste des carreaux posés (signe +) et retirés (signe −). La somme des aires signées est égale au produit longueur × largeur pour toutes les valeurs testées.
- `developper` : (c·x + a)(d·x + b), c et d valent 1 ou 2, a et b vont de −3 à 6. Avec deux termes négatifs, le coin a été retiré deux fois : il est rendu une fois, d'où le terme + ab.
- `factoriser` : lot x² + p·x + q. L'élève met k bandes à droite et p − k en bas ; le rectangle est complet si k × (p − k) = q. Six lots : 5;6, 7;12, 6;9, 6;5, 8;12, 9;20.
- `difference` : x² − n² ; la bande (x − n) × n pivote d'un quart de tour et ferme le rectangle (x + n)(x − n).

Limites : x de 3 à 7 par pas de 0,5 ; joints non comptés.

Fichiers : `src/lab-engine/models/tuiles/*`, `src/lab-engine/web/tuiles/*`, `src/lab-engine/web/kits/tuiles.jsx`, `src/lab-engine/experiences/tuiles-4e.ts`. Tests : `tests/unit/labo-tuiles.test.ts`, `tests/e2e/labo-4e.spec.js`.
