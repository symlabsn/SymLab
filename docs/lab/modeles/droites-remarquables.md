# Modèle « droites remarquables » (droites-remarquables 1.0.0)

Atelier : `droites-remarquables-4e` (Maths 4e, G3). Statut : brouillon.

- Triangle ABC déformable (mètres ; plaque : 1 unité pour 10 cm). Chaque famille est tracée droite par droite ; le point mobile s'accroche à l'intersection dès que deux droites sont tracées.
- Médiatrices : O, à égale distance des sommets. Hauteurs : H ; pied éventuellement sur le prolongement du côté. Médianes : G aux deux tiers à partir du sommet. Bissectrices : I, à égale distance des côtés.
- Près de 90° (à 1,8° près), le triangle devient exactement rectangle : O au milieu de l'hypoténuse, H au sommet de l'angle droit.
- Plaque : elle penche du côté de G ; inclinaison affichée de 4° + 9° par unité d'écart, au plus 17° (valeur illustrative, pas un calcul de mécanique).
- Quatre points ensemble : O, H et G alignés ; confondus avec I pour un triangle équilatéral.

Limites : plaque homogène, inclinaison agrandie, terrain plat.

Fichiers : `src/lab-engine/models/remarquables/*`, `src/lab-engine/web/remarquables/*`, `src/lab-engine/web/kits/remarquables.jsx`, `src/lab-engine/experiences/remarquables-4e.ts`. Tests : `tests/unit/labo-remarquables.test.ts`, `tests/e2e/labo-4e.spec.js`.
