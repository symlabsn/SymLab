# Vecteurs et déplacements : le drone du club de robotique (Maths 3e, G5)

- Moteur `vecteurs-deplacements` 1.0.0 : `src/lab-engine/models/drone/` ; expérience `drone-vecteurs-3e` ; vues `src/lab-engine/web/drone/`.
- Question de départ : quel déplacement unique remplace plusieurs déplacements, et comment atteindre une balise malgré le vent ?

## Modèle

Le terrain est un quadrillage de 14 cases sur 10 (1 case = 1 m). Un déplacement est un couple (a ; b) : a cases vers la droite, b vers le haut.

| Situation | Calcul |
| --- | --- |
| Trajet à étapes | position = départ + somme des déplacements |
| Ordre échangé | mêmes vecteurs dans l'ordre inverse : le parallélogramme apparaît |
| Vent | position = départ + commande + vent |
| Multiple | position = A + k × AB, k de −2 à 3 par pas de 0,5 |

La distance à vol d'oiseau est la norme de la somme ; le chemin parcouru est la somme des normes.

## Limites

Vent constant, drone sans correction automatique, hauteur de vol fixe, déplacements entiers dans les modes « trajet » et « vent ».
