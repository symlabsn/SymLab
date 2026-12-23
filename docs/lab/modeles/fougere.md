# Modèle « cycle de la fougère » (cycle-fougere 1.0.0)

Atelier : `cycle-fougere-5e` (SVT 5e, L8). Statut : brouillon, à relire par un professeur de SVT.
Fougère modèle à frondes découpées, sans espèce affirmée ; une mousse sur une pierre pour la comparaison.

## Cinq postes

1. **La fougère** : sept structures à reconnaître ; les sores ne se touchent que fronde retournée.
2. **Sores et spores** : 40 sporanges de 64 spores, humidité de l'air de 20 à 100 %.
3. **Le semis** : une spore, un sol de 0 à 100 % d'eau, 180 jours. La scène change d'échelle avec l'être vivant (règle de
   0,1 mm à 3 cm).
4. **La fécondation** : face inférieure du prothalle très grossie, 0 à 3 gouttes d'eau.
5. **Le cycle** : six maquettes à ranger, puis tableau « spore ou graine » (quatre lignes).

## Règles

| Grandeur | Règle |
|---|---|
| Sporange n° i (0 à 39) | s'ouvre quand l'air descend à 74 − i % ; il reste ouvert |
| Spores libérées | 64 par sporange ouvert |
| Croissance du semis | nulle sous 30 % d'eau, à demi-vitesse de 30 à 59 %, normale dès 60 % |
| Stades (jours de croissance) | filament dès 8, cœur dès 25, organes mûrs dès 60 |
| Largeur du prothalle | 0,05 mm (spore), 0,5 mm au jour 25, puis tend vers 7 mm |
| Fécondation | prothalle mûr et au moins 2 gouttes ; à 1 goutte, les gamètes mâles sortent sans arriver |
| Jeune fougère | sort 15 jours après la fécondation, puis 0,5 mm par jour ; installée 60 jours après la fécondation |

Changer l'humidité du sol recommence un semis : la fécondation est oubliée.

## Limites

Nombres, durées, tailles et seuils d'humidité sont choisis pour la leçon. Les organes mâles et femelles mûrissent ici ensemble
sur le même prothalle. La vue très grossie est retournée, organes vers le haut, et l'organe femelle est coupé en long.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/fougere/*`, `src/lab-engine/experiences/cycle-fougere-5e.ts`, `src/lab-engine/web/fougere/*`,
`src/lab-engine/web/kits/fougere.jsx`. Tests : `tests/unit/labo-fougere.test.ts`, `tests/e2e/labo-fougere.spec.js`.
