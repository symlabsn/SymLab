# Modèle « échelle de crue » (echelle-rationnels 1.0.0)

Atelier : `rationnels-fleuve-4e` (Maths 4e, A1). Statut : brouillon.

- Tous les niveaux sont des **fractions exactes** (`fraction.ts` : numérateur entier, dénominateur positif ; somme, différence, produit, quotient, comparaison, réduction par PGCD). Aucun calcul en décimal.
- Deux biefs séparés par un barrage, niveaux de −3 m à 3 m autour d'un repère 0. Chaque mètre est coupé en 1, 2, 3, 4, 5, 6, 8, 10, 12 ou 24 parts ; un niveau « tombe juste » si `n × parts` est divisible par le dénominateur.
- `lire` : la fraction écrite par l'élève est juste si elle est égale au niveau, quelle que soit son écriture ; le modèle dit en plus si elle est irréductible.
- `crue` : niveau final = niveau + variation. `duree` : variation = vitesse × durée. La prévision est jugée quand l'eau arrive ; une variation qui ferait sortir l'eau de l'échelle est refusée.
- `comparer` : signe entre amont et aval, dénivelé = amont − aval.

Témoins : −5/4 + 5/6 = −5/12 ; 3/4 × 2/3 = 1/2 ; 3/8 − (−5/12) = 19/24 ; 9/4 ÷ 3/8 = 6.

Limites : crue régulière, lieu inventé, échelle graduée en fractions (les vraies le sont en centimètres).

Fichiers : `src/lab-engine/models/rationnels/*`, `src/lab-engine/web/rationnels/*`, `src/lab-engine/web/kits/rationnels.jsx`, `src/lab-engine/experiences/rationnels-4e.ts`. Tests : `tests/unit/labo-rationnels.test.ts`, `tests/e2e/labo-4e.spec.js`.
