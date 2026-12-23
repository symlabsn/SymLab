# Modèle « carrière de calcaire » (carriere-calcaire 1.0.0)

Atelier : `carriere-5e` (SVT 5e, L12). Statut : brouillon, à relire par un professeur de SVT.

## Quatre postes

1. **Les usages** : cinq roches (calcaire, argile, phosphate, sable et graviers, sel gemme) à relier à cinq objets.
2. **La carte** : trois sites (A près du village, B dans les champs, C sur le plateau), comparés pour un plan de 20 ans.
3. **La carrière** : 100 à 500 milliers de tonnes par an, 10 à 35 m de profondeur, 0 à 20 ans, cinq précautions.
4. **Après** : 0 à 20 ans après la fermeture, avec quatre avenirs (abandon, forêt, bassin d'eau, champs).

## Règles

| Grandeur | Règle |
|---|---|
| Sites (stérile, nappe) | A : 2 m, 18 m ; B : 4 m, 15 m ; C : 6 m, 30 m |
| Surface creusée | tonnage ÷ 2,4 t/m³ ÷ (profondeur − stérile), au plus 400 m de côté |
| Champs perdus | partie de la carrière qui recouvre le rectangle des champs |
| Distance | du centre du village au bord de la carrière |
| Bruit (dB) | 112 − 20 log(distance) + 4 log(tonnage/100) ; écran : − 7 |
| Poussière (0 à 100) | 130 × tonnage/300 × exp(−distance/420) ; arrosage × 0,4 ; écran × 0,7 |
| Baisse du puits (m) | mètres creusés sous la nappe × exp(−distance/900) |
| Coût (base 100) | 1,2 par mètre de stérile, 1,5 par mètre sous la nappe, 2 ou 3 par précaution |
| Gravats recyclés | 60 milliers de tonnes par an, en plus du calcaire extrait |
| Plantes (%) | plafond × (1 − exp(−années/6)) ; forêt 90 avec la terre gardée, 35 sans ; abandon 8 à 12 |
| Eau gardée | remontée de la nappe, ou 4 m au plus dans un bassin étanche |
| Notes | six critères de 0 à 5 par demi-points ; plan raisonné si chaque note vaut au moins 3 |

## Ordres de grandeur obtenus

300 milliers de tonnes par an pendant 20 ans : 6 millions de tonnes. Sur le plateau, à 30 m, la carrière couvre 10,4 ha.
Des plans raisonnés existent sur les sites A et C, aucun sur le site B.

## Limites

Pays inventé. Hauteurs agrandies quatre fois, maisons, arbres et engins dessinés plus grands. Tirs de mine, camions sur la route et
emplois non comptés. Formules de bruit, de poussière, d'eau et de coût : valeurs choisies pour comparer, pas pour prévoir.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/carriere/*`, `src/lab-engine/experiences/carriere-5e.ts`, `src/lab-engine/web/carriere/*`,
`src/lab-engine/web/kits/carriere.jsx`. Tests : `tests/unit/labo-carriere.test.ts`, `tests/e2e/labo-carriere.spec.js`.
