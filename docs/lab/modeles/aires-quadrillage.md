# Modèle « aires sur plaque quadrillée » (`aires-quadrillage` v1.0.0)

Expérience reliée : `aires-6e`, Mathématiques 6e, chapitre G7 « Aires ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Forme en carton posée sur une plaque de 14 cm × 10 cm quadrillée en cm : rectangle (L, l), triangle (base b,
hauteur h, décalage d du sommet), losange (diagonales D, d), trapèze rectangle (bases B, b, hauteur h), disque
(rayon r), en centimètres entiers. Interrupteurs : comptage des carreaux, forme doublée, contour.

## Règles
- Comptage : chaque carreau de 1 cm² est échantillonné (9 × 9 points). Entier (vert) s'il est entièrement
  recouvert ; coupé (jaune) s'il est recouvert en partie (un simple contact par un bord ne compte pas).
  L'aire est encadrée : entiers ≤ A ≤ entiers + coupés.
- Forme doublée (triangle, trapèze) : copie retournée d'un demi-tour autour du milieu du côté [BC] ;
  le triangle et sa copie forment un parallélogramme (un rectangle si le triangle est rectangle), le trapèze
  et sa copie un parallélogramme de base B + b.
- Périmètre : somme des côtés (2πr pour le disque), arrondi au centième.
- L'aire exacte est calculée (formule de l'aire d'un polygone, π r²) pour corriger les réponses ;
  elle n'est jamais affichée comme mesure.

Valeurs de contrôle (tests unitaires) : rectangle 6 × 4 → 24 entiers, périmètre 20 cm ; triangle rectangle
6 × 4 doublé → 24 entiers ; disque r = 3 → 16 entiers et 16 coupés (16 < 28,27 < 32).

## Limites
- Longueurs entières ; trapèze rectangle seulement ; pas de parallélogramme quelconque à poser directement.

## Fichiers
`src/lab-engine/models/aires/{modele,moteur}.ts`, `src/lab-engine/experiences/aires-6e.ts`,
`src/lab-engine/web/aires/*`, `src/lab-engine/web/kits/aires.jsx`.
Tests : `tests/unit/labo-aires.test.ts`, `tests/e2e/labo-aires.spec.js`.
