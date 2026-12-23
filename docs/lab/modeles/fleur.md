# Modèle « reproduction d'une plante à fleurs » (reproduction-fleur 1.0.0)

Atelier : `reproduction-fleurs-5e` (SVT 5e, L7). Statut : brouillon, à relire par un professeur de SVT.
Plante étudiée : le flamboyant (*Delonix regia*), fleur grande, solitaire à démonter, fréquente dans les rues et les cours.

## Cinq postes

1. **La fleur** : 5 sépales, 5 pétales, 10 étamines, 1 pistil. On détache toujours le tour le plus à l'extérieur ; l'ovaire
   s'ouvre quand le pistil est seul. La fiche demande le rôle de chaque sorte de pièces.
2. **Le pollen** : deux flamboyants (A, B) et un gombo (C). Même fleur : pollinisation directe ; deux fleurs de flamboyant :
   croisée ; deux espèces : pollen étranger. Le souimanga va toujours de A à B.
3. **Le tube pollinique** : 40 ovules, 0 à 60 grains, 0 à 30 heures.
4. **Le fruit** : la fleur du poste 3, de la semaine 0 à la semaine 40, contre une règle.
5. **Lots de fleurs** : deux lots de dix fleurs, trois réglages (étamines, sachet, pollen apporté).

## Règles

| Grandeur | Règle |
|---|---|
| Germination du grain | 2 h après le dépôt ; un grain de gombo ne germe pas |
| Longueur du tube | 2 mm par heure ; style de 25 mm, puis ovaire de 15 mm |
| Ovule n° i | fécondé à 2 + (25 + 15 i / 40) / 2 heures ; un grain par ovule |
| Longueur du fruit | courbe en S autour de la 7e semaine, de 1,5 cm à 28 + 22 n / 40 cm pour n graines |
| Stades | fanée dès 1 semaine, jeune fruit dès 3, gousse verte dès 8, mûre dès 20, jeune plante dès 34 |
| Fruits pour 10 fleurs | sans étamines et sous sachet : 0 ; sous sachet : 1 ; sans étamines : 5 ; témoin : 6 ; pollen de flamboyant apporté : 8 |

La récolte se lit avec un commentaire : la conclusion n'est permise que si un seul réglage diffère entre les deux lots.

## Limites

Vitesse des tubes, durées et nombres de fruits sont choisis pour la leçon. Le tube n'apporte ici qu'un gamète mâle (la double
fécondation n'est pas au programme de 5e). Le pistil géant est agrandi, l'ovaire plus que le style.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/fleur/*`, `src/lab-engine/experiences/reproduction-fleurs-5e.ts`, `src/lab-engine/web/fleur/*`,
`src/lab-engine/web/kits/fleur.jsx`. Tests : `tests/unit/labo-fleur.test.ts`, `tests/e2e/labo-fleur.spec.js`.
