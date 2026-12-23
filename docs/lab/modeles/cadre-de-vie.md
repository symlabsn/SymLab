# Modèle « cadre de vie » (cadre-de-vie 1.0.0)

Atelier : `cadre-de-vie-5e` (SVT 5e, L1). Statut : brouillon.

Trois lieux inventés, suivis au plus 36 mois à partir de mai : quartier de ville avec une zone basse, village, forêt et sa mare.

Chaque mois :

- ordures : + production du lieu (ville 1, village 0,5, forêt 0), + 1 avec un dépôt, − 2 avec la collecte ; entre 0 et 10 tas ;
- eau au sol : la moitié du mois précédent s'infiltre, la pluie du mois s'ajoute (20, 70, 170, 140, 40 mm de juin à octobre) ; le canal en évacue 95 %, ou 25 % s'il est bouché (six tas ou plus) ;
- arbres : la coupe en retire 1 (4 en forêt) ; un plant devient adulte après 12 mois ; sans borne-fontaine, un plant sur trois survit au troisième mois.

Huit critères, notés 0 (mauvais), 1 (moyen) ou 2 (bon), total sur 16 :

| Critère | Mesure | Bon | Moyen |
|---|---|---|---|
| Propreté | tas d'ordures | ≤ 1 | ≤ 4 |
| Eau potable | distance | ≤ 100 m | ≤ 500 m |
| Évacuation des eaux | part de la zone basse sous l'eau | ≤ 10 % | ≤ 40 % |
| Végétation | arbres | ≥ 20 | ≥ 10 |
| Air | indice de poussières et de fumées | ≤ 30 | ≤ 60 |
| Calme | bruit moyen | ≤ 50 dB | ≤ 65 dB |
| École et santé | trajet jusqu'au poste de santé | ≤ 15 min | ≤ 45 min |
| Vie sauvage | espèces d'oiseaux en 10 min | ≥ 12 | ≥ 6 |

La grille de l'élève est jugée sur la valeur du jour du relevé.

Témoins : au départ ville 5, village 9, forêt 12 points ; en ville sans canal, 88 % de la zone basse sous l'eau en août ; avec canal et collecte, 4 %.

Limites : toutes les valeurs sont des exemples plausibles, non mesurés ; les critères ont le même poids ; la croissance des arbres est très accélérée ; aucun lieu réel n'est représenté.

Fichiers : `src/lab-engine/models/cadre/*`, `src/lab-engine/experiences/cadre-5e.ts`, `src/lab-engine/web/cadre/*`, `src/lab-engine/web/kits/cadre.jsx`. Tests : `tests/unit/labo-cadre.test.ts`, `tests/e2e/labo-cadre.spec.js`.
