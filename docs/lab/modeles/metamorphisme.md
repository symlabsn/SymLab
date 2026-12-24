Atelier de la leçon « La formation des roches métamorphiques » (SVT 3e, L13). Trois postes : coffret d’échantillons, presse chauffante, tranche de croûte.

## Ce que calcule le modèle

- **Transformation.** Une roche finale par roche de départ, température la plus forte et pression la plus forte subies.
  - Argile, 150 MPa ou plus : ardoise dès 200 °C, micaschiste dès 400 °C, gneiss dès 600 °C.
  - Argile, moins de 150 MPa : schiste tacheté dès 250 °C, cornéenne dès 400 °C.
  - Grès : quartzite dès 300 °C. Calcaire : marbre dès 300 °C.
  - Granite, 150 MPa ou plus : gneiss œillé dès 400 °C, gneiss dès 600 °C.
  - Début de fusion (migmatite) à 750 °C, sauf pour le calcaire.
- **Presse.** Une seconde vaut 2 millions d’années ; 25 °C et 40 MPa par million d’années. Une roche refroidie garde sa transformation.
- **Montagne.** Température 15 + 30 z, pression 27 z (z en km). Épizone 200 à 400 °C, mésozone 400 à 600 °C, catazone 600 à 750 °C. Érosion : la roche prise à la profondeur d s’est formée à d + érosion.
- **Contact.** Granite mis en place à 5 km. Température à d km : 165 + 535 × exp(−d ÷ 0,8), pression 135 MPa.
- **Matière des roches.** Calculée dans la masse (cristaux jointifs, aplatissement, lits, ondulations) : une cassure ou une carotte montre l’intérieur. Même description pour les lames minces, en lumière naturelle et polarisée.

## Limites

- Limites nettes entre les roches ; dans la nature, le passage est progressif et dépend de la composition et de l’eau.
- Vitesse d’échauffement choisie pour la démonstration.
- Lames minces dessinées par calcul, couleurs simplifiées.
- Une seule augmentation de température avec la profondeur.

## Vérifications

- Tests unitaires : série de chaque roche, mémoire de la roche, températures du terrain et du contact, protocole complet et trois défis (`tests/unit/labo-metamorphisme.test.ts`).
- À relire par un enseignant de SVT : seuils de température et de pression, loi de température au contact, roches citées pour la région de Kédougou.
