# Modèle « fractions » (`bandes-fractions` v2.0.0)

Expérience reliée : `fractions-5e` (Mathématiques 5e, A3 Fractions).
Statut : brouillon, **à relire par un professeur de mathématiques**.

## Trois tables
- **Tartines** (`pain`) : une demi-baguette = une unité, coupée en d parts égales (1 à 60), n parts garnies (0 à 2d).
  « Couper en k » donne (n × k)/(d × k), « Regrouper par k » donne (n : k)/(d : k) si k divise n et d. La longueur garnie ne
  change pas. Somme et différence refusées si les dénominateurs diffèrent.
- **Gâteaux** (`gateau`) : les mêmes fractions en disques ; « Superposer » pose B en transparence sur A.
- **Recette** (`recette`) : beignets pour 12 personnes ; pour p personnes, chaque quantité est multipliée par p/12.

Comparaison exacte par produits en croix, encadrement par deux entiers ; uniquement des entiers.

## Valeurs de contrôle
12/18 = 2/3 ; 2/3 = 8/12 < 9/12 = 3/4 ; 2/3 + 3/4 = 17/12, entre 1 et 2 ; 5/6 − 1/4 = 7/12 ; 3/5 = 12/20.
Pour 8 personnes : 400 g de farine, 120 g de sucre, 80 g de beurre, 200 mL de lait ; 750 g de farine pour 15 personnes.

## Limites
Parts supposées exactement égales, bouts arrondis du pain négligés. Recette simplifiée (ni levure ni sel), choisie pour des
calculs exacts : ce n'est pas un conseil de cuisine.

## Fichiers
`src/lab-engine/models/fractions/*`, `src/lab-engine/experiences/fractions-5e.ts`, `src/lab-engine/web/fractions/*`,
`src/lab-engine/web/kits/fractions.jsx`. Tests : `tests/unit/labo-fractions.test.ts`, `tests/e2e/labo-fractions.spec.js`.
