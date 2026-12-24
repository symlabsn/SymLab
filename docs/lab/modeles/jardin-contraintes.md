# Inéquations à deux inconnues : le jardin maraîcher (Maths 3e, A4)

- Moteur `jardin-contraintes` 1.0.0 : `src/lab-engine/models/demiplans/` ; expérience `jardin-contraintes-3e` ; vues `src/lab-engine/web/demiplans/`.
- Question de départ : combien de planches de tomates (x) et d'oignons (y) peut-on planter avec l'eau et la place disponibles ?

## Modèle

Chaque contrainte est `a·x + b·y ⋈ c`. L'élève essaie un couple, colorie le demi-plan qui contient son point (ou l'autre), puis décide si
la frontière est comprise. Un point situé sur la frontière est refusé pour le choix du côté.

| Contrainte | Inéquation |
| --- | --- |
| Eau | `3x + 2y ≤ 24` |
| Place | `x + y ≤ 10` |
| Commande | `x − y ≤ 0` |
| Strictes | `x + y < 9`, `x > 2` |

Les polygones coloriés sont obtenus en coupant le cadre `[0 ; 12]²` par chaque droite (`couper`). La meilleure recette du défi est vérifiée
par énumération de tous les couples d'entiers.

## Limites

Valeurs choisies pour l'activité, planches entières, pas d'évaporation ni de saison.
