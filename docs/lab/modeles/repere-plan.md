# Modèle « repère du plan » (`repere-plan` v1.0.0)

Expérience reliée : `repere-plan-6e`, Mathématiques 6e, chapitre A10 « Repérage sur la droite et le plan ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Points nommés (A, B, C, D, F, G) avec leurs coordonnées ; nom du point choisi ; nombre de placements refusés
hors du repère. Le point mystère E(5 ; −2) est fixe : l'élève lit ses coordonnées.

## Règles
- Repère orthonormé gradué de −6 à 6 sur chaque axe ; un placement (toucher ou saisie) est arrondi au
  demi-carreau ; hors du repère, il est refusé et signalé.
- Position décrite : origine, axe des abscisses (ordonnée 0), axe des ordonnées (abscisse 0), ou « en haut
  à droite », etc. (le mot « quadrant » n'est pas utilisé en 6e).
- Valeurs de contrôle : A(3 ; 2), B(−4 ; 1), C(−2 ; −3) en bas à gauche, D(0 ; 4) sur l'axe des ordonnées ;
  quatrième sommet du rectangle A(3 ; 2), B(−4 ; 2), C(−4 ; −3) : D(3 ; −3) ; symétrique de E par rapport à
  l'axe des ordonnées : F(−5 ; −2).

## Fichiers
`src/lab-engine/models/repere/{modele,moteur}.ts`, `src/lab-engine/experiences/repere-6e.ts`,
`src/lab-engine/web/repere/*`, `src/lab-engine/web/kits/repere.jsx`.
Tests : `tests/unit/labo-repere.test.ts`, `tests/e2e/labo-repere.spec.js`.
