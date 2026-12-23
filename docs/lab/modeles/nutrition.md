# Modèle « nutrition » (nutrition 1.0.0)

Atelier : `besoins-organisme-5e` (SVT 5e, L4). Statut : brouillon. Aucun diagnostic individuel : les personnages sont fictifs et la page le rappelle.

## Tests

Neuf échantillons, cinq tests (eau iodée : amidon ; Fehling chauffée : glucose, lactose ; biuret : protides ; nitrate d'argent : chlorures ; papier séché : lipides). Le résultat vient des constituants de l'échantillon ; l'élève note + ou −, une note fausse reste jusqu'à correction. Eau, lait, huile, glucose, amidon et sel reprennent `src/lib/svt/aliments.js`.

## Repas

Dix-huit aliments, composition pour 100 g et masse d'une portion dans `INFO_ALIMENT`. Apports = somme des portions ; énergie = 17 × glucides + 38 × lipides + 17 × protides (kJ, grammes), comme dans le cours.

Besoin d'énergie = dépense au repos × facteur d'activité (1,5 ; 1,8 ; 2,1).

| Personnage | Repos | Calme | Normale | Gros efforts | Calcium | Fer |
|---|---|---|---|---|---|---|
| Modou, 12 ans | 5 500 kJ | 8 300 | 9 900 | 11 600 | 1 300 mg | 12 mg |
| Ibra, 32 ans | 7 000 kJ | 10 500 | 12 600 | 14 700 | 1 000 mg | 10 mg |
| Mame Coumba, 70 ans | 5 000 kJ | 7 500 | 9 000 | 10 500 | 1 300 mg | 9 mg |

Une jauge convient dès 90 % du besoin ; l'énergie ne doit pas dépasser 115 % ; le sucre ajouté reste sous 10 % de l'énergie. Ration équilibrée : huit jauges justes et trois familles présentes. Les tests unitaires donnent une solution pour chaque étape et chaque défi.

## Effets

Huit manques ou excès, trois stades. Le bon changement d'alimentation ramène au départ, sauf pour la dent creusée et l'artère, qui restent au stade 1.

## Limites

Portions, compositions et besoins arrondis. Iode, zinc, fibres et sel ne sont pas comptés. L'absorption du fer (viande ou végétaux) n'est pas modélisée. Les effets sont accélérés et ont d'autres causes que l'alimentation.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/nutrition/*`, `src/lab-engine/experiences/nutrition-5e.ts`, `src/lab-engine/web/nutrition/*`, `src/lab-engine/web/kits/nutrition.jsx`. Tests : `tests/unit/labo-nutrition.test.ts`, `tests/e2e/labo-nutrition.spec.js`.
