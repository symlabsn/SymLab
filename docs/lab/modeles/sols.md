# Modèle « diversité des sols » (diversite-sols 1.0.0)

Atelier : `sols-5e` (SVT 5e, L9). Statut : brouillon, à relire par un professeur de SVT.

## Quatre postes

1. **Les profils** : trois blocs de 1,50 m (dior, hollaldé, Niayes), trois couches chacun, vues « eau » et « humus ».
2. **Les bocaux** : sédimentation des trois terres et du mélange de l'élève, de 0 à 2 jours.
3. **La texture** : sable, argile (0 à 100 %) et humus (0 à 10 %) ; le limon complète à 100 %.
4. **L'infiltration** : 250 mL versés sur 500 g de terre sèche, de 0 à 5 h.

Un tableau de comparaison (quatre lignes, trois sols) se remplit depuis n'importe quel poste.

## Compositions d'exemple (% de la terre minérale ; humus en % de la masse sèche)

| Sol | Sable | Limon | Argile | Humus |
|---|---|---|---|---|
| Dior | 91 | 5 | 4 | 1 |
| Hollaldé | 10 | 32 | 58 | 2 |
| Niayes (couche noire) | 70 | 18 | 12 | 8 |

## Règles

| Grandeur | Règle |
|---|---|
| Dépôt dans le bocal | 40 mm au total ; chaque fraction se dépose régulièrement jusqu'à son temps de chute (loi de Stokes, 10 cm d'eau, `src/lib/svt/sol.js`) |
| Toucher | moins de 10 % d'argile : s'effrite ; 10 à 19 : boule ; 20 à 34 : boudin qui casse ; dès 35 : anneau |
| Eau gardée (mL) | 5 × (8 + 0,35 A + 0,15 L + 2,2 H), au plus 250 |
| Vitesse d'infiltration (mL/min) | 40 × exp(−0,05 A − 0,03 L) × (1 + 0,04 H) |
| Eau recueillie | eau infiltrée moins eau gardée |

A, L, H : argile, limon, humus en %. Changer le mélange vide les colonnes.

## Limites

Les formules d'infiltration sont choisies pour respecter l'ordre des sols, pas des mesures. Le hollaldé des colonnes est
broyé : un sol fendillé en place laisse d'abord entrer l'eau par ses fentes. Les limons et les argiles du cube grossi ne
sont pas à la même échelle que les sables.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/sols/*`, `src/lab-engine/experiences/sols-5e.ts`, `src/lab-engine/web/sols/*` (dont
`monolithe.jsx`, bloc coupé réutilisable), `src/lab-engine/web/kits/sols.jsx`. Tests : `tests/unit/labo-sols.test.ts`,
`tests/e2e/labo-sols.spec.js`.
