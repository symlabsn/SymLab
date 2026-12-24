# Théorème de Thalès sur le terrain (Maths 3e, G1)

- Moteur `thales-terrain` 1.0.0 : `src/lab-engine/models/thales/` ; expérience `thales-terrain-3e` ; vues `src/lab-engine/web/thales/` ; mesures partagées `src/lab-engine/web/commun/mesures.jsx`.
- Question de départ : comment mesurer une hauteur ou une largeur inaccessible ?

## Modèle

| Chantier | Égalité utilisée | Résultat |
| --- | --- | --- |
| Ombres, triangles emboîtés | OM/OA = MN/AB, MN = 1,5 m | 9 m, 12 m, 15 m |
| Fleuve, triangles croisés | OD/OB = DE/AB | 24 m pour tout choix de piquets |
| Étal, réciproque | OA/OB = OC/OE | OC = 50 cm |

La longueur d'ombre vaut `k × hauteur`, avec k = 1,2 (9 h), 0,8 (10 h) ou 0,6 (11 h). La lumière de la scène 3D suit exactement cette
direction : l'ombre dessinée au sol est celle du calcul. Une réponse n'est acceptée que si la configuration est réalisée (à 5 cm près).

## Limites

Sol horizontal, jalon vertical, rayons parallèles ; longueurs d'ombre choisies, non calculées pour un lieu et une date.
