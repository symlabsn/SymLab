# Racine carrée : le potager carré (Maths 3e, A1)

- Moteur `racine-carree` 1.0.0 : `src/lab-engine/models/racine/` ; expérience `potager-racine-3e` ; vues `src/lab-engine/web/racine/`.
- Question de départ : quel est le côté d'une parcelle carrée dont on connaît l'aire ?

## Postes

| Poste | Ce que fait l'élève | Calcul du modèle |
| --- | --- | --- |
| Le côté du carré | choisit une aire, tend le cordeau, encadre le côté | `√A` ; un essai `c` est comparé par `c²` et `A` |
| Le gazon | coupe deux carrés de 1 m² en quatre triangles et les assemble | carré d'aire 2 m², donc de côté `√2` m |
| Le partage | partage un carré d'aire `n² × b` en `n × n` carrés | `√(n²b) = n√b` |
| La somme | met bout à bout deux côtés | `√a + √b` comparé à `√(a + b)` |

## Exactitude

Les nombres sont comparés par leurs carrés entiers ou décimaux exacts, jamais par une égalité de nombres flottants. Une écriture est
affichée avec `=` si elle est exacte et avec `≈` si elle est arrondie (au centimètre).

## Limites

Sol plat, cordeau sans épaisseur, laitues décoratives. Le mesureur lit au centimètre : aucun instrument ne lit `√2` exactement.
