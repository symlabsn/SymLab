# Modèle « paysages et érosion » (`maquette-erosion` v2.0.0)

Expérience reliée : `erosion-paysage-6e`, SVT 6e, leçon L12 « Éléments et diversité des paysages ».
Statut : brouillon, **à relire par un professeur de SVT**.

## Trois postes de travail
1. **Paysages** : quatre maquettes en relief (littoral et Niayes, vallée du fleuve Sénégal, savane du Ferlo, ville au
   pied des Mamelles), chacune **autrefois** et **aujourd'hui**, sous trois points de vue (en hauteur, au sol, du ciel).
   Neuf éléments par paysage : l'élève les classe (relief, eau, végétation, humain) puis juge s'ils ont changé à cause
   de l'homme, de la nature, ou pas du tout.
2. **Comparer** : deux paysages côte à côte, et un tableau construit avec les seuls éléments relevés justes.
3. **Érosion** : le bac à quatre bandes (ci-dessous).

`paysages.ts` porte les données et l'observation (relevés, points de vue vus, transformations, comparaison) ;
« Recommencer » remet le bac à neuf mais garde les relevés. Une fiche est complète avec au moins six relevés justes
dans les quatre catégories. La carte 2D est calculée depuis les mêmes hauteurs de terrain (`terrains.js`) que la 3D.

**Simplifications** : maquettes stylisées et hors échelle (relief exagéré, distances rapprochées), paysages composés
et non relevés d'un lieu précis ; « autrefois » ne correspond pas à une année unique ; coupes du sous-sol indicatives.
Faits et sources : `docs/curriculum/validation-log.md` (2026-12-23, L12).

## État du bac à érosion
Quatre bandes (A à D) de 10 cm, chacune d'une roche (dure, argile, sable) avec ou sans végétation ;
hauteurs ; nombre d'averses et de coups de vent ; pluie faible ou forte ; dépôts du bassin ; hauteur de la dune.

## Règles du bac (hypothèses de maquette, à vérifier)
- Par averse : roche dure 0,03 cm, argile 0,25 cm, sable 0,6 cm ; ×2 si pluie forte ; ×0,15 avec végétation.
  Le bassin reçoit le quart de l'épaisseur totale enlevée.
- Par coup de vent : roche dure 0,01 cm, argile 0,05 cm, sable 0,5 cm ; ×0,1 avec végétation ; la dune
  reçoit 0,8 × l'épaisseur de sable enlevée.
- Bandes verrouillées une fois l'érosion commencée.
- Contrôles (départ A dure, B argile, C sable, D sable + végétation), 10 averses faibles : 9,7 ; 7,5 ; 4 ; 9,1 cm.

## Fichiers
`src/lab-engine/models/erosion/{modele,moteur,paysages}.ts`, `src/lab-engine/experiences/erosion-6e.ts`,
`src/lab-engine/web/erosion/*`, `src/lab-engine/web/svt3d/diorama.jsx` (blocs de terrain, eau, bosquets, bâtiments, réutilisables), `src/lab-engine/web/kits/erosion.jsx`.
Tests : `tests/unit/labo-erosion.test.ts`, `tests/e2e/labo-erosion.spec.js`.
