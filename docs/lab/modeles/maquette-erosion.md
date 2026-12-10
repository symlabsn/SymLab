# Modèle « maquette d'érosion » (`maquette-erosion` v1.0.0)

Expérience reliée : `erosion-paysage-6e`, SVT 6e, leçon L12 « Éléments et diversité des paysages ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Quatre bandes (A à D) de 10 cm, chacune d'une roche (dure, argile, sable) avec ou sans végétation ;
hauteurs ; nombre d'averses et de coups de vent ; pluie faible ou forte ; dépôts du bassin ; hauteur de la dune.

## Règles (hypothèses de maquette, à vérifier)
- Par averse : roche dure 0,03 cm, argile 0,25 cm, sable 0,6 cm ; ×2 si pluie forte ; ×0,15 avec végétation.
  Le bassin reçoit le quart de l'épaisseur totale enlevée.
- Par coup de vent : roche dure 0,01 cm, argile 0,05 cm, sable 0,5 cm ; ×0,1 avec végétation ; la dune
  reçoit 0,8 × l'épaisseur de sable enlevée.
- Bandes verrouillées une fois l'érosion commencée.
- Contrôles (départ A dure, B argile, C sable, D sable + végétation), 10 averses faibles : 9,7 ; 7,5 ; 4 ; 9,1 cm.

## Fichiers
`src/lab-engine/models/erosion/{modele,moteur}.ts`, `src/lab-engine/experiences/erosion-6e.ts`,
`src/lab-engine/web/erosion/*`, `src/lab-engine/web/kits/erosion.jsx`.
Tests : `tests/unit/labo-erosion.test.ts`, `tests/e2e/labo-erosion.spec.js`.
