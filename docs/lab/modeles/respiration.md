# Modèle « respiration animale » (respiration-animale 1.0.0)

Atelier : `respiration-animaux-5e` (SVT 5e, L5). Statut : brouillon, à relire par un professeur de SVT.

## Six animaux

Chaque animal a un trajet ordonné du dioxygène et un ou deux lieux pièges.

| Animal | Milieu | Trajet | Organe | Mouvements par minute |
|---|---|---|---|---|
| Enfant | air | nez, trachée, bronches, alvéoles, sang | poumons | 20 au repos, 40 après une course |
| Pigeon | air | narines, trachée, sacs aériens, poumons, sang | poumons | 28 |
| Grenouille | air et eau | narines, gorge, poumons, sang | poumons (et peau) | 60 mouvements de gorge |
| Tilapia | eau | bouche, filaments, sang | branchies | 77 à 18 °C, 119 à 28 °C, 136 à 38 °C (interpolation) |
| Criquet | air | stigmates, trachées, organes | trachées | 36 |
| Ver de terre | terre humide | peau, vaisseaux, organes | peau | aucun mouvement visible |

L'élève compte pendant 15 secondes ; le compte est accepté à un mouvement près, ou à 12 % près.

## Gaz du milieu

- Dioxygène dissous à saturation, eau douce, niveau de la mer : formule APHA (`o2Dissous`), 8,3 mg/L à 25 °C.
- Dioxygène de l'air : gaz parfait, 20,95 % en volume (`o2Air`), 274 mg/L à 25 °C.

## Surfaces d'échange

Passage (% du maximum) = surface en service × renouvellement × milieu ÷ épaisseur (loi de Fick simplifiée).
Renouvellement : 1,25 v ÷ (v + 0,25), avec v de 0 à 1. Hors du milieu normal il reste 8 % (branchie), 3 % (alvéoles, trachées)
ou 5 % (peau sèche) : valeurs choisies pour montrer l'effet, pas des mesures.

En 3D, chaque bille tire au sort son chemin avec la probabilité du passage : le nombre de billes qui traversent suit le modèle.

## Enceinte

| Contenu | Volume | Consommation |
|---|---|---|
| 10 criquets (20 g) | 2 L d'air | 10 mL de dioxygène par heure |
| 20 vers (80 g) | 2 L d'air | 5 mL par heure |
| 1 tilapia (40 g) | 5 L d'eau | 79,8 mg par kg et par heure à 18 °C, × 1,79 tous les 10 °C |

Consommation constante ; quotient respiratoire 0,85. L'eau de chaux se trouble pour 0,35 % de CO₂ en plus, le BBT est jaune
pour 2 mg/L ajoutés. L'aquarium s'arrête à 3 mg/L : l'animal n'est jamais mis en danger.

## Limites

Voir la liste de l'atelier. Sacs aériens réduits à deux paires, circulation simplifiée, grenouille notée « poumons » alors que la
peau compte beaucoup. Les animaux sont ramenés à la même taille à l'écran.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/respiration/*`, `src/lab-engine/experiences/respiration-animaux-5e.ts`, `src/lab-engine/web/respiration/*`, `src/lab-engine/web/kits/respiration.jsx`. Tests : `tests/unit/labo-respiration.test.ts`, `tests/e2e/labo-respiration.spec.js`.
