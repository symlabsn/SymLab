# Modèle « arbre de calcul » (`arbre-calcul` v1.0.0)

Expérience reliée : `organisation-calcul-6e`, Mathématiques 6e, chapitre A7 « Organisation d'un calcul ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Expression de départ ; ligne courante (nombres, signes + − × :, parenthèses) ; nœuds de l'arbre (feuilles =
nombres de départ, nœuds = opérations effectuées, avec leurs deux enfants) ; étapes ; choix refusés.

## Règles
- L'opération acceptée est celle de l'ordre conventionnel : bloc de parenthèses le plus intérieur (le premier
  qui se ferme), puis dans ce bloc la première × ou : en partant de la gauche, sinon la première + ou −.
- Un autre choix est refusé, compté et expliqué (parenthèses d'abord ; × et : prioritaires ; de gauche à
  droite). Les parenthèses autour d'un seul nombre disparaissent.
- Limite connue : deux blocs de parenthèses indépendants doivent être faits de gauche à droite (l'autre ordre,
  correct en mathématiques, est refusé) ; c'est écrit dans les limites de l'atelier.
- Résultats arrondis au dix-millième. Valeurs de contrôle : 3 + 4 × 5 = 23 ; (3 + 4) × 5 = 35 ;
  20 − 8 − 2 = 10 ; 18 − 6 : 3 = 16 ; 2 × (10 − (3 + 4)) = 6 ; 7,5 + 2,5 × 4 − 6 : 2 = 14,5.

## Version 1.1.0 (Maths 5e, A1 « Puissances dans D »)
- Opération `^` (puissance) : exposant entier naturel de 0 à 12 écrit directement après `^` ou en exposant (5²) ; `2^(3)` et `2^1,5` sont refusés à la lecture.
- Priorités : parenthèses les plus intérieures, puis puissances, puis × et : de gauche à droite, puis + et − de gauche à droite.
- Choix refusé avant une puissance : « Les puissances se calculent avant les multiplications, les divisions, les additions et les soustractions. »
- Le montage peut porter `liste`, les expressions proposées dans les réglages (atelier `puissances-5e`) ; sinon la liste 6e.
- Valeurs témoins : 3 × 2² = 12 ; (3 × 2)² = 36 ; 5² + 2² = 29 ; (5 + 2)² = 49 ; 0,5³ = 0,125 ; 4,7 × 10³ = 4 700 ; 60 : (2 + 3)² + 1 = 3,4.

## Fichiers
`src/lab-engine/models/calcul/{modele,moteur}.ts`, `src/lab-engine/experiences/calcul-6e.ts`, `src/lab-engine/experiences/puissances-5e.ts`,
`src/lab-engine/web/calcul/*`, `src/lab-engine/web/kits/calcul.jsx`.
Tests : `tests/unit/labo-calcul.test.ts`, `tests/e2e/labo-calcul.spec.js`, `tests/e2e/labo-puissances.spec.js`.
