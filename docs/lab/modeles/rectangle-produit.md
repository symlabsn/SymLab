# Modèle « rectangle produit » (`rectangle-produit` v1.0.0)

Expérience reliée : `multiplication-decimaux-6e`, Mathématiques 6e, chapitre A5 « Multiplication de nombres
décimaux ». Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Longueur L (0,1 à 4) et largeur l (0,1 à 3) d'un rectangle, en dixièmes entiers ; découpe affichée ou non.

## Règles
- Pavage : plaques 1 × 1 (parties entières), barres 1 × 0,1 (partie décimale de chaque côté face à la partie
  entière de l'autre), petits carrés 0,1 × 0,1 (parties décimales entre elles). Le pavage recouvre exactement
  le rectangle (test unitaire).
- Produit = plaques + barres × 0,1 + petits carrés × 0,01 = L × l. Le produit exact sert à corriger les
  réponses ; la page n'affiche que les nombres de pièces.
- Valeurs de contrôle : 2,3 × 1,2 → 2 plaques, 7 barres, 6 petits carrés (2,76) ; 0,5 × 0,4 → 20 petits carrés.

## Fichiers
`src/lab-engine/models/produit/{modele,moteur}.ts`, `src/lab-engine/experiences/multiplication-6e.ts`,
`src/lab-engine/web/produit/*`, `src/lab-engine/web/kits/produit.jsx`.
Tests : `tests/unit/labo-produit.test.ts`, `tests/e2e/labo-produit.spec.js`.
