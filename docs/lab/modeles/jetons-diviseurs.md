# Modèle « jetons et carrelage » (jetons-diviseurs 1.0.0)

Atelier : `diviseurs-5e` (Maths 5e, A2 « Multiples et diviseurs »). Statut : brouillon, à relire par un professeur de mathématiques.

## Paillasse « jetons »
- n jetons (1 à 60) rangés en lignes de c jetons (1 à n).
- q = partie entière de n / c lignes complètes ; r = n − c × q jetons restants (en orange), avec r < c.
- C'est la division euclidienne n = c × q + r. Le rangement forme un rectangle quand r = 0 : c divise n.

## Paillasse « carrelage »
- Sol L × l (entiers de 6 à 120 cm), carreaux carrés de côté c (entier).
- Carreaux entiers : partie entière de L / c fois partie entière de l / c ; chute : L mod c et l mod c (hachures rouges).
- Les carreaux tombent juste quand c divise L et l ; le plus grand tel c est le PGCD(L, l).
- Joints négligés.

## Valeurs témoins
- 59 jetons par 7 : 59 = 7 × 8 + 3. Les rangements sans reste de 24 sont 1, 2, 3, 4, 6, 8, 12, 24.
- Sol 84 × 36 : carreaux justes 1, 2, 3, 4, 6, 12 ; avec 12 cm : 7 × 3 = 21 carreaux. Avec 8 cm : 40 carreaux, chute 4 cm et 4 cm.
- Sol 90 × 60 : PGCD 30.

## Fichiers
`src/lab-engine/models/diviseurs/{modele,moteur}.ts`, `src/lab-engine/experiences/diviseurs-5e.ts`,
`src/lab-engine/web/diviseurs/*`, `src/lab-engine/web/kits/diviseurs.jsx`.
Tests : `tests/unit/labo-diviseurs.test.ts`, `tests/e2e/labo-diviseurs.spec.js`.
