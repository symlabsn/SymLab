# Modèle « sauts sur la droite des relatifs » (sauts-relatifs 2.0.0)

Atelier : `sauts-relatifs-5e` (Maths 5e, A5 « Nombres décimaux relatifs »). Statut : brouillon, à relire par un professeur de mathématiques.

## Trois scènes (`scene`), les mêmes calculs
- `droite` : la grenouille regarde vers la droite. « Ajouter » un nombre négatif la fait sauter à reculons ; « soustraire » lui fait d'abord faire demi-tour. Deux inversions ramènent vers la droite.
- `altitude` (m) : cabine suspendue à une grue, zéro à la surface de la mer, falaise à 20 m, fond à −21 m.
- `temperature` (°C) : chambre froide ; l'eau du bac gèle sous 0 °C. Une chambre froide de poisson congelé est tenue vers −18 °C.

## Principe
- Droite de −20 à 20 ; un pion part de a (au dixième) et enchaîne au plus 6 sauts, chacun de 40 au plus en valeur absolue.
- « ajouter b » : déplacement de b ; « soustraire b » : déplacement de −b (soustraire, c'est ajouter l'opposé) ; « répéter k fois le saut b » (k entier de −5 à 5, non nul) : déplacement k × b, en sens contraire si k < 0.
- Calculs en dixièmes entiers (pas d'erreur d'arrondi : 0,1 + 0,2 = 0,3).
- Refus : saut nul, k nul ou trop grand, pion qui sortirait de la droite.
- La position finale est la valeur de l'expression ; la somme algébrique écrit chaque saut comme un terme.

## Valeurs témoins
(+2) + (−5) = −3 ; 2 − (−5) = 7 ; (−3,5) + (+6) − (+4,5) + (−2) = −3,5 + 6 − 4,5 − 2 = −4 ; 3 × (−2) = −6 ; (−3) × (−2) = 6 ; (−4) + 6,5 = 2,5.

## Fichiers
`src/lab-engine/models/sauts/{modele,moteur}.ts`, `src/lab-engine/experiences/sauts-5e.ts`,
`src/lab-engine/web/sauts/*`, `src/lab-engine/web/kits/sauts.jsx`.
Tests : `tests/unit/labo-sauts.test.ts`, `tests/e2e/labo-sauts.spec.js`.
