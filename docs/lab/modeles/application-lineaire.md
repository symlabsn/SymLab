# Modèle « application linéaire » (application-lineaire 1.0.0)

Atelier : `pompe-lineaire-4e` (Maths 4e, A5). Statut : brouillon.

- f(x) = a·x, calcul exact en fractions. Pompes : a = 900 F/L et 700 F/L (prix d'exemple). Treuils : a = −1/2 m et −3/4 m par tour.
- Points lus de 0 à 10 L ou de 0 à 12 tours ; « Additionner 2 points » applique f(x) + f(y) = f(x + y).
- La droite de l'élève passe par O ; sa poignée règle le coefficient (pas : 50 F/L ou 1/8 m par tour). Elle est juste si son coefficient est exactement a.

Témoins : f(15) = 13 500 F ; antécédent de 5 400 F : 6 L ; −1/2 × 20 = −10 m.

Limites : prix ronds, rayon du tambour constant, profondeur dessinée à une autre échelle que le treuil.

Fichiers : `src/lab-engine/models/lineaire/*`, `src/lab-engine/web/lineaire/*`, `src/lab-engine/web/kits/lineaire.jsx`, `src/lab-engine/web/commun/{TableauGraphique,Graphique2D}.jsx`, `src/lab-engine/experiences/lineaire-4e.ts`. Tests : `tests/unit/labo-lineaire.test.ts`, `tests/e2e/labo-4e.spec.js`.
