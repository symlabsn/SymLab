Atelier de la leçon « La tectonique des plaques » (SVT 3e, L12). Quatre postes : globe et calques, tranche de Terre aux limites des plaques, cuve de convection, boîte à couches.

## Ce que calcule le modèle

- **Plaques.** Douze plaques. Les limites sont des lignes brisées tracées à la main sur la carte du monde, typées écartement, rapprochement ou coulissage. Chaque point du globe reçoit sa plaque par remplissage d’une grille de 1°.
- **Séismes et volcans.** Séismes tirés au hasard (graine fixe) le long des limites ; volcans placés à leurs coordonnées approchées.
- **Dérive.** Sept blocs rigides. Chacun tourne autour d’un pôle fixe (rotation d’Euler), avec une part de l’angle selon l’âge, de 0 à 200 millions d’années. La distance entre deux villes est la distance sur une sphère de 6 371 km de rayon, arrondie à 10 km.
- **Limites.** Déplacement (km) = vitesse (cm/an) × 10 × temps (Ma). Écartement : rift jusqu’à 60 km, mer étroite jusqu’à 500 km, puis océan. Subduction à 45° : profondeur des foyers = longueur plongée × sin 45°, 700 km au plus ; volcans dès 100 km. Collision : 1 800 km de croûte de 35 km d’épaisseur, volume conservé, 70 km au plus ; altitude = 0,15 × épaississement.
- **Cuve.** Vitesse d’une plaquette = 0,22 mm/s par cran de puissance ; écart de 10 à 170 mm.
- **Boîte.** Longueur de 40 cm, surface de la coupe conservée. Pâte : plis si on pousse, amincissement si on tire. Sable : failles inverses si on pousse, failles normales si on tire.

## Limites

- Positions passées simplifiées : pas de petites plaques, Europe et Asie d’un seul bloc, rotation à vitesse réglée par morceaux.
- Relief et volcans exagérés dans la tranche de Terre ; subduction toujours à 45°.
- La cuve est une image : le manteau est solide, et le poids de la plaque plongeante joue un grand rôle.
- Dans la nature, plis et failles se forment souvent ensemble.

## Vérifications

- Tests unitaires : plaque de huit villes, rotations rigides, distances d’aujourd’hui, états des trois limites, cuve, boîte, protocole complet et trois défis (`tests/unit/labo-plaques.test.ts`).
- À relire par un enseignant de SVT : pôles de rotation et dates d’ouverture, coefficient 0,15 pour l’altitude, tracé des limites.
