# Modèle « figures mobiles » (`figures-mobiles` v1.0.0)

Expériences reliées, Mathématiques 5e : `symetrie-centrale-5e` (G1), `parallelogramme-5e` (G3), `triangles-5e` (G4),
`trapeze-5e` (G5), `rectangle-5e` (G6), `losange-5e` (G7), `carre-5e` (G8).
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Planche de 22 cm × 14 cm, origine au centre, y vers le haut. Sommets en centimètres, calés sur les demi-centimètres
si l'aimant est actif. Famille et variante de la figure, affichages, avis de l'élève sur les propriétés, essais de
construction ; pour la symétrie : centre O, point A′ placé par l'élève, image tracée, demi-tour joué.

## Règles de déplacement
- Parallélogramme : le sommet opposé X′ suit, X′ = N1 + N2 − X (N1, N2 : voisins).
- Rectangle : le sommet opposé reste en place, les côtés gardent leur direction.
- Losange : le centre reste en place, les diagonales restent perpendiculaires ; avec « barres rigides » le côté c est
  constant et la demi-diagonale vaut √(c² − l²).
- Carré : centre fixe, les autres sommets sont obtenus par quarts de tour.
- Trapèze : les deux bases restent parallèles à (AB) ; variantes isocèle (axe conservé) et rectangle (côté AD conservé).
- Triangle : libre, ou variante isocèle, équilatérale, rectangle en A.
- Un mouvement qui sort de la planche, aplatit la figure ou réduit un côté à moins de 1 cm est refusé.

Longueurs, angles intérieurs, aire (formule du polygone), natures, droites remarquables, cercle circonscrit sont calculés
à partir des sommets. Lecture au millimètre et au degré ; les natures sont décidées sur les valeurs exactes, et la planche
signale un angle qui paraît droit sans l'être.

## Propriétés à juger
Pour chaque famille, une propriété est « toujours » vraie ou « pas toujours ». Les tests vérifient les premières sur 300
figures tirées au hasard et trouvent un contre-exemple aux autres.

## Objets réels (échelle affichée)
Balançoire (période 2π√(L/g), lâchée à l'angle de la figure), digue, enclos à moutons, cric de taxi, carrelage, charpente,
tissu wax (motif + image par demi-tour, répétés). Les dimensions suivent les sommets.

## Fichiers
`src/lab-engine/models/figures/{modele,moteur}.ts`, `src/lab-engine/experiences/figures-5e.ts`, `src/lab-engine/web/figures/*`
(`materiel.jsx` : planche, aimants, règle, rapporteur, laine, réutilisables), `src/lab-engine/web/kits/figures.jsx`.
Tests : `tests/unit/labo-figures.test.ts`, `tests/e2e/labo-figures.spec.js`.
