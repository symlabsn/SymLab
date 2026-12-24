# Repérage dans le plan : le cercle de pierres (Maths 3e, G6)

- Moteur `reperage-plan` 1.0.0 : `src/lab-engine/models/fouilles/` ; expérience `fouilles-reperage-3e` ; vues `src/lab-engine/web/fouilles/`.
- Question de départ : comment retrouver des objets enfouis et un cercle entier avec seulement un repère et trois pierres ?

## Modèle

Repère orthonormal, 1 unité = 0,5 m. Le cercle a pour centre (1 ; −1) et pour rayon 5 unités ; douze de ses points ont des coordonnées entières, un pour chaque pierre.

| Travail | Calcul |
| --- | --- |
| Fouiller | la truelle doit être exactement au point calculé (pas de 0,5) |
| Pierres | vecteur, distance (à 0,01 près), milieu ; xx’ + yy’ pour l'angle en B |
| Laser | droite y = ax + b, a de −3 à 3 par pas de 0,25, b par pas de 0,5 |
| Cercle | distances du piquet à A, B et C ; le cercle passe par toutes les pierres quand elles sont égales |

La pierre D (−3 ; −4), enfouie, complète le carré ABCD.

## Limites

Site imaginaire, objets agrandis, pierres à des points de coordonnées entières, pas de droite verticale au laser.
