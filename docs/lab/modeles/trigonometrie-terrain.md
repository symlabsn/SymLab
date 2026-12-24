# Trigonométrie : le phare et l'échelle (Maths 3e, G3)

- Moteur `trigonometrie-terrain` 1.0.0 : `src/lab-engine/models/trigo/` ; expérience `phare-echelle-3e` ; vues `src/lab-engine/web/trigo/` ; bord de mer et phare réutilisables : `src/lab-engine/web/commun/cote.jsx`.
- Question de départ : comment passer d'un angle à une longueur ?

## Modèle

| Situation | Connu | Relation | Résultat |
| --- | --- | --- | --- |
| Échelle | hypoténuse L (3 à 6 m), angle | BA = L cos x, AC = L sin x | place du pied, hauteur atteinte |
| Planche | hypoténuse 1 m | cos x et sin x lus sur les règles | cos² x + sin² x = 1 |
| Phare | distance D, angle | h = D tan x + 1,5 | 20 m |
| Pirogue | hauteur 18 m, angle | d = 18 ÷ tan x | 25, 40 ou 60 m |

Les angles lus sont arrondis au dixième de degré ; les réponses sont acceptées à 0,15 m près (phare) et 0,35 m près (pirogue).

## Limites

Sol, mur et mer plans ; courbure de la Terre et réfraction négligées ; phare imaginaire.
