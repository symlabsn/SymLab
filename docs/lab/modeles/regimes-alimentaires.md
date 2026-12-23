# Modèle « régimes alimentaires » (regimes-alimentaires 1.0.0)

Atelier : `regimes-alimentaires-5e` (SVT 5e, L3). Statut : brouillon.

Sept animaux : vache, lion, Homme, poule, épervier, criquet, moustique femelle. Pour chacun, `INFO` donne les outils de la bouche, l'outil clé, les mouvements permis par l'articulation, les étapes du tube digestif, la longueur du corps et de l'intestin.

## Mastication

Taille des morceaux après `n` coups : `fin + (départ − fin) × exp(−k × n)`. `fin` est la plus petite taille que l'outil peut atteindre, `k` sa vitesse. Un appui vaut 10 coups, 40 au plus. Changer de mouvement reprend un aliment entier. L'outil est « adapté » si le geste peut réduire l'aliment sous 35 % de sa taille de départ.

| Animal | Aliment | Mouvement | Limite (mm) |
|---|---|---|---|
| Vache | herbe (100 mm) | de côté / de haut en bas | 4 / 40 |
| Vache | viande (120 mm) | de côté | 100 |
| Lion | viande | de haut en bas | 35 |
| Lion | herbe | de haut en bas | 82 |
| Homme | viande / graines | de haut en bas | 14 / 0,8 |
| Criquet | herbe | mandibules de côté | 1 |

La mâchoire du lion, de la poule et de l'épervier ne glisse pas de côté ; les mandibules du criquet ne bougent que de côté ; le moustique aspire ; la poule avale les graines entières (broyées ensuite dans le gésier).

## Intestin (grêle et gros réunis) et corps

| Animal | Intestin | Corps | Rapport |
|---|---|---|---|
| Vache | 46 m | 2,3 m | 20 |
| Lion | 7 m | 1,8 m | 3,9 |
| Homme | 7 m | 0,9 m (tête et tronc) | 7,8 |
| Poule | 1,8 m | 0,4 m | 4,5 |
| Épervier | 0,6 m | 0,25 m | 2,4 |
| Criquet | 5 cm | 5 cm | 1 |

Ordres de grandeur recoupés le 2026-12-23 : bovins, intestin d'environ 40 à 50 m, soit une vingtaine de fois le corps ; mouton 24 à 27 fois ; chat environ 3 fois ; lion, environ 7 m, soit près de 4 fois ; Homme, intestin grêle de 4,5 à 7,5 m ; poule adulte, 1,6 à 1,9 m. L'herbe reste 1 à 3 jours dans la panse et la vache rumine 8 à 10 heures par jour.

## Convergence

Deux animaux de groupes différents, de même régime et dont l'outil clé fait le même travail (`TRAVAIL`) : vache et criquet (râper), lion et épervier (trancher). Homme et poule sont tous deux omnivores, mais leurs outils ne se ressemblent pas.

## Limites

Tailles de morceaux inventées, dans un ordre réaliste. Les petits animaux sont agrandis (criquet × 26, moustique très agrandi) ; la vraie taille est écrite. Le criquet montre que la longueur de l'intestin ne dépend pas du seul régime. Sur la piste, les très petits animaux sont dessinés plus gros que l'échelle en « longueurs réelles », pas les intestins.

## Images

Peau, crâne et organes sont sculptés à partir des mêmes repères (`svt3d/sculpture/{vache,lion}.js`, `svt3d/sculpture/anatomie/*`) ; le trajet de la bouchée est dans `anatomie/trajets.js`. Les planches 2D sont calculées depuis ces sculptures : `node scripts/sculpture/planches-regimes.mjs`.

Fichiers : `src/lab-engine/models/regimes/*`, `src/lab-engine/experiences/regimes-5e.ts`, `src/lab-engine/web/regimes/*`, `src/lab-engine/web/kits/regimes.jsx`. Tests : `tests/unit/labo-regimes.test.ts`, `tests/e2e/labo-regimes.spec.js`.
