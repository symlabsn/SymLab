# Modèle « dispersion-lumiere » (1.0.0)

Atelier « L’arc-en-ciel dans le verre » (`prisme-couleurs-3e`, PC 3e, chapitre P2).

## Ce que calcule le modèle
- Prisme d’angle 60° : lois de Descartes sur les deux faces, D = i + i′ − 60°. Indice du verre : n(λ) = 1,7387 + 15 900/λ² (λ en nm), ajustement de Cauchy sur les raies F, d et C d’un flint très dispersif (type SF11). Réflexion totale quand n sin r′ ≥ 1. Minimum de déviation du jaune : 66,5° pour une incidence de 63°.
- Lumières : lampe blanche (400 à 700 nm, un rayon tous les 2 nm), laser (650 nm), lampe à sodium (589 nm). Filtres parfaits : rouge au-delà de 610 nm, vert de 500 à 565 nm, bleu de 435 à 490 nm.
- Objets : part de rouge, de vert et de bleu renvoyée, multipliée par la lumière reçue. Une composante est vue si elle dépasse 0,3.
- Disque de Newton : flou de rotation égal à la part de tour faite en 0,06 s (persistance de l’œil) ; blanc quand cette part atteint 1.
- Arc-en-ciel : angle limite dans une goutte ronde, 4r − 2i avec cos i = √((n² − 1)/3). Indices de l’eau 1,331 (rouge) et 1,344 (violet) : 42,4° et 40,5°. Arc visible s’il pleut, dos au Soleil, si le Soleil est à moins de 42,4° − 1°.

## Limites
Fente et faisceau sans épaisseur ; spectre d’une lampe blanche supposé uniforme ; couleurs d’écran approchées ; arc dessiné environ deux fois plus large qu’en réalité et second arc décoratif à 50°–53° ; angles de l’arc par rapport à la caméra.

## Vérifications
`tests/unit/labo-dispersion.test.ts` : ordre des déviations, formule du minimum, réflexion totale, filtres, couleurs vues, angles de l’arc, protocole joué en entier, défis.
