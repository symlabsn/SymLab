# Statistique : la pesée des mangues (Maths 3e, A5)

- Moteur `mangues-calibre` 1.0.0 : `src/lab-engine/models/calibre/` ; expérience `pesee-mangues-3e` ; vues `src/lab-engine/web/calibre/`.
- Question de départ : comment résumer 40 masses différentes par quelques nombres utiles à l'acheteur ?

## Modèle

Chaque lot est défini par ses effectifs dans six classes d'amplitude 50 g, de 200 g à 500 g. Les masses affichées par la balance sont
réparties dans leur classe de façon reproductible (même ordre à chaque ouverture). L'élève pèse, le casier classe, le tableau résume.

| Grandeur | Calcul | Verger A | Verger B |
| --- | --- | --- | --- |
| Moyenne | somme des centres × effectifs, divisée par 40 | 342,5 g | 340 g |
| Médiane | interpolation affine à 20 | 337,5 g | 337,5 g |
| Q1 | interpolation affine à 10 | 306,25 g | 275 g |
| Q3 | interpolation affine à 30 | 380 g | 400 g |

Avec des classes de 100 g, la moyenne du verger A devient 345 g : regrouper davantage change le résultat.
Tolérance des réponses : 1 g pour la moyenne, 3 g pour une lecture graphique.

## Limites

Masses fictives, réparties régulièrement dans les classes ; la balance affiche des grammes entiers et ne se trompe pas.
