# Modèle « origine des roches sédimentaires » (roches-sedimentaires 1.0.0)

Atelier : `roches-sedimentaires-5e` (SVT 5e, L11). Statut : brouillon, à relire par un professeur de SVT.

## Quatre postes

1. **La rivière** : un paysage coupé, du torrent au large ; débit 10 à 600 m³/s, pente 0,2 à 5 %. Cinq familles de grains.
2. **Les grains** : un grain de quartz usé par l'eau ou par le vent, de 0 à 1 000 km, et trois sables à reconnaître.
3. **Le bassin** : jusqu'à 7 couches de cinq sortes, puis un enfouissement de 0 à 3 000 m.
4. **Les roches** : grès, argile, calcaire coquillier, craie, sel gemme ; loupe, acide dilué, pointe en acier, eau.

## Règles

| Grandeur | Règle |
|---|---|
| Vitesse de l'eau (m/s) | 1,9 × (débit/100)^0,35 × pente^0,35 × frein(s) ; s : position de 0 (montagne) à 1 (large) |
| Frein | de 1,5 au départ à 0,6 en bas de la rivière, puis 0,03 et moins en mer |
| Dépôt | un grain se dépose au premier endroit où l'eau passe sous sa vitesse limite |
| Vitesses limites (m/s) | galets 1,6 ; graviers 0,8 ; sable 0,2 ; limon 0,02 ; argile 0,002 |
| Usure (0 à 1) | 1 − exp(−km/400) dans l'eau, 1 − exp(−km/150) avec le vent |
| Aspect du grain | non usé sous 0,3 ; peu usé sous 0,6 ; puis émoussé-luisant (eau) ou rond-mat (vent) |
| Épaisseur d'une couche | épaisseur déposée × (1 − perte × (1 − exp(−profondeur/800))) ; perte : 50 % argile, 18 % sable, 5 % sel |
| Roche | à partir de 2 000 m : les noms changent (sable, grès ; coquilles, calcaire coquillier…) |

Les résultats des tests des cinq roches viennent de `src/lib/svt/roches.js`, déjà utilisé par la leçon.

## Ordres de grandeur obtenus

À 100 m³/s et 1 % : galets dans la rivière, graviers et sable à l'embouchure, limon et argile au large. Il faut 270 m³/s pour
que les galets atteignent l'embouchure. Grain rond-mat vers 140 km, émoussé-luisant vers 370 km.

## Limites

Vitesses limites, distances d'usure, épaisseurs et profondeur de 2 000 m : valeurs choisies pour respecter le sens des effets.
Dans le paysage, les distances sont raccourcies et les grains agrandis. Le mélange des tailles n'est pas représenté.

Sources et points à relire : `docs/curriculum/validation-log.md`.

Fichiers : `src/lab-engine/models/sediments/*`, `src/lab-engine/experiences/roches-sedimentaires-5e.ts`,
`src/lab-engine/web/sediments/*`, `src/lab-engine/web/kits/sediments.jsx`. Tests : `tests/unit/labo-sediments.test.ts`,
`tests/e2e/labo-sediments.spec.js`.
