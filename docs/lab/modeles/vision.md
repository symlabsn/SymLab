Atelier de la leçon « Étude de la vision » (SVT 3e, L2). Trois postes : dissection d’un œil de bœuf, mise au point, consultation.

## Ce que calcule le modèle

- **Dissection.** Sept gestes acceptés dans un seul ordre. Dix parties, visibles seulement quand le geste qui les découvre est fait.
- **Accommodation.** Besoin de l’œil en dioptries : 100 divisé par la distance en cm (0 au-delà de 10 m). Écart = besoin moins accommodation choisie. Écart positif : image derrière la rétine ; négatif : avant. Vision nette si l’écart ne dépasse pas 0,3 δ.
- **Âge.** Accommodation maximale : 14 δ à 10 ans, 10 à 20 ans, 7 à 30 ans, 4,5 à 40 ans, 2 à 50 ans, 1 à 60 ans, 0,5 à 70 ans, avec interpolation. La distance minimale de vision nette est 100 divisé par cette valeur.
- **Pupille.** De 8 mm (nuit sans lune) à 2 mm (plein soleil), en variation régulière sur une échelle de lumière de 0 à 10.
- **Patients.** Myopie : 2,5 δ en trop (Awa), 1,5 δ (Khady). Hypermétropie : 3 δ en moins (Ibou). Presbytie : accommodation de 1 δ (Modou). Astigmatisme : 2 δ en trop dans le plan vertical (Fatou). L’œil accommode seul, autant qu’il peut.
- **Correction.** Réussie si la vision est nette de loin et de près ; pour la presbytie, de près seulement.

## Limites

- Longueur des yeux et décalage de l’image exagérés dans les dessins.
- Un seul défaut par personne ; verres de 0,5 à 4 δ.
- La pupille ne dépend que de la lumière.
- Le flou de l’image est une simple tache ; l’interprétation par le cerveau n’est pas simulée.

## Vérifications

- Tests unitaires : table d’accommodation, ordre de la dissection, signature de chaque défaut, type de verre unique pour chaque patient, protocole complet et trois défis (`tests/unit/labo-vision.test.ts`).
- À relire par un enseignant de SVT : table d’accommodation, diamètres de la pupille, anatomie de l’œil de bœuf.
