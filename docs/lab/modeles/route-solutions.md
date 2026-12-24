# Équations et inéquations : la route, l'antenne et la balance (Maths 3e, A2)

- Moteur `route-solutions` 1.0.0 : `src/lab-engine/models/signes/` ; expérience `route-solutions-3e` ; vues `src/lab-engine/web/signes/`.
- Question de départ : une radio émet jusqu'à 4 km de son antenne, plantée au kilomètre 3. Où peut-on l'écouter sur la route ?

## Ce que fait l'élève

La position de la moto est la valeur de `x`, de −9 à 9 par pas de 0,5. Pour une phrase choisie (équation ou inéquation) :

1. il plante un drapeau aux nombres où les deux membres sont égaux ;
2. pour une inéquation, il essaie un nombre dans chaque intervalle : la zone de route se peint en vert ou en rouge ;
3. il décide si les bornes conviennent. L'ensemble `S` ne s'affiche que si tout est juste.

## Modèle

| Phrase | Forme | Calcul |
| --- | --- | --- |
| Valeur absolue | `|ax + b| ⋈ c` | racines `(−b ± c)/a`, distance `|x − a|` sur la route |
| Carré | `x² ⋈ c` | racines `±√c`, entières ici |
| Produit | `(ax + b)(cx + d) ⋈ 0` | tuile `|f₁| × |f₂|`, verte si le produit est positif, rouge s'il est négatif |

Le test `labo-signes` vérifie que la réponse d'une phrase est la même dans tout un intervalle, ce qui autorise un seul essai.

## Limites

Solutions limitées à des demi-entiers entre −9 et 9. La balance ne compare que des nombres positifs. La portée d'une vraie radio dépend du relief.
