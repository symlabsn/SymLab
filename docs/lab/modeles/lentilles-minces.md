# Modèle « lentilles-minces » (1.0.0)

Atelier « De la loupe aux lunettes » (`banc-lentilles-3e`, PC 3e, chapitre P1).

## Ce que calcule le modèle
- Banc : positions sur un rail de 120 cm, par pas de 0,5 cm. Relation de conjugaison 1/OA′ = 1/f′ − 1/OA, grandissement −OA′/OA. Lentilles : f′ = 20 cm, 10 cm, −20 cm et 12,5 cm (mystère).
- Écran hors de l’image : figure de taille AB × e/OA (rayons passant par le centre), chaque point devient un disque de diamètre D × |1 − e/OA′|, avec D = 8 cm. L’image est dite nette si ce disque mesure au plus 2 mm.
- Vue à travers la lentille : chaque pixel de la lentille renvoie, par la déviation h/f′, au point de l’objet qu’il montre (loupe comprise).
- Œil : défaut en dioptries au repos (myopie −2, hypermétropie +3, presbytie 0) et réserve d’accommodation (10, 5 et 1 δ). Demande = vergence de l’objet (0 à 5 m, 3 δ à 33 cm) + défaut − verre ; ce qui reste après l’effort donne le flou (pupille de 4 mm).

## Limites
Lentille mince sans aberration ; décalage de l’image sur la rétine exagéré dans la maquette ; défauts en dioptries entières ; objet à 5 m traité comme à l’infini.

## Vérifications
`tests/unit/labo-lentilles.test.ts` : conjugaison, cas limites (objet au foyer, loupe, lentille divergente), prescriptions, protocole joué en entier, défis.
