# Applications affines : le château d'eau du village (Maths 3e, A6)

- Moteur `chateau-eau` 1.0.0 : `src/lab-engine/models/chateau/` ; expérience `chateau-eau-3e` ; vues `src/lab-engine/web/chateau/` ; objets partagés `src/lab-engine/web/commun/eau-village.jsx`.
- Question de départ : comment prévoir le volume d'eau à chaque heure, et retrouver la règle quand on ne la connaît pas ?

## Modèle

`V(x) = a·x + b`, avec `a = débit de la pompe − débit des robinets` (m³/h) et `b` le volume de départ (m³), pour x de 0 à 12 h.
La cuve sature à 0 et à 60 m³ : `morceaux` coupe alors l'application en intervalles. Quatre situations :

| Situation | Ce que l'élève cherche |
| --- | --- |
| Une seule étape | une image, un antécédent, l'effet du signe de a |
| Cuve mystère | a et b à partir de deux relevés (−3x + 50 ; 4x + 5 ; −2,5x + 45) |
| Journée | l'expression sur chaque intervalle (6x + 12 ; −5x + 56 ; 5x − 34) |
| Tarifs | le point d'égalité de 200x + 3 000 et 500x, soit 10 m³ |

Le défi du gardien demande un programme qui ne déborde pas, garde au moins 10 m³ et finit à 40 m³ (`programme`).

## Limites

Débits constants par étape, cuve cylindrique, volumes et prix inventés.
