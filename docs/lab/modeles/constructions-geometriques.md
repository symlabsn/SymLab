# Modèle « constructions géométriques » (version 1.0.0)

Code : `src/lab-engine/models/geometrie/` (modele.ts, actions.ts, moteur.ts). Interface :
`src/lab-engine/web/geometrie/` et `web/kits/geometrie.jsx`. Tests : `tests/unit/labo-geometrie.test.ts`.
Statut : **brouillon, à vérifier par un professeur de mathématiques**.

## Principe
Feuille de 18 cm × 11 cm (x vers la droite, y vers le bas). Une droite = un point + une direction
unitaire ; un cercle = un centre + un rayon. Les instruments construisent **exactement** :
- règle : droite passant par deux points ;
- équerre : perpendiculaire à une droite passant par un point (codage de l'angle droit dessiné) ;
- « parallèle » (règle + équerre) : parallèle à une droite passant par un point ;
- compas : cercle de centre un point, d'ouverture la distance à un second point, ou l'ouverture
  précédente gardée (médiatrice).
Un point posé à moins de 0,35 cm d'une intersection ou d'une ligne s'y accroche.

## Lectures (jamais écrites d'avance)
- règle graduée : distance de deux points arrondie au millimètre ;
- rapporteur : angle de deux droites sécantes, entre 0° et 90°, arrondi au degré ;
- distance d'un point à une droite (équerre + règle) : longueur de la perpendiculaire, au millimètre.

## Diagnostic
« presque-perpendiculaires » : le rapporteur lit entre 85° et 95° alors que l'angle exact n'est pas
droit (droite tracée « à l'œil »). Les relations exactes (⊥, //) sont affichées sous la lecture.

## Limites
Pas d'épaisseur de trait ni d'erreur de tracé de l'élève : la précision vient de l'instrument choisi.
