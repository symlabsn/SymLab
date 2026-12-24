# Transformations du plan : le pagne au pochoir (Maths 3e, G7)

- Moteur `transformations-plan` 1.0.0 : `src/lab-engine/models/pagne/` ; expérience `pagne-pochoir-3e` ; vues `src/lab-engine/web/pagne/`.
- Question de départ : un pochoir retourné deux fois de suite peut-il arriver au même endroit en un seul mouvement ?

## Modèle

Une figure est repérée par sa position, son orientation (degrés) et son côté (endroit ou retournée). Chaque transformation agit sur ces trois données ; la 3D joue le vrai mouvement du pochoir (glisser, pivoter, retourner autour de la règle).

| Situation | Transformation unique |
| --- | --- |
| Deux axes parallèles, écart e | translation de longueur 2 e, perpendiculaire aux axes |
| Deux axes sécants, angle θ | rotation de centre I et d'angle 2 θ |
| Deux axes perpendiculaires | symétrie de centre I |
| Deux centres P puis R | translation de vecteur 2 PR |

« Retrouver la transformation » compare la figure obtenue à l'image cherchée, pas les réglages : tout point de l'axe convient, par exemple.

## Limites

Angles de 15° en 15°, points de demi-case en demi-case, pochoir plan parfait, encre sans bavure.
