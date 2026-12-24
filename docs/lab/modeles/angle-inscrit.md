# Angles inscrits : les caméras de l'arène (Maths 3e, G2)

- Moteur `angle-inscrit` 1.0.0 : `src/lab-engine/models/inscrits/` ; expérience `cameras-arene-3e` ; vues `src/lab-engine/web/inscrits/`.
- Question de départ : une caméra du bord doit-elle changer d'angle de vue quand elle se déplace sur le cercle ?

## Modèle

A et B sont symétriques par rapport à l'axe vertical, à `arc/2` de chaque côté. L'angle AMB est calculé avec les coordonnées
(`atan2` du produit vectoriel et du produit scalaire). L'angle au centre retenu est celui qui intercepte le **même** arc : `arc`, ou
`360° − arc` quand M est sur l'arc du haut.

| Situation | Observation |
| --- | --- |
| M sur le cercle | AOB = 2 × AMB |
| M hors du cercle | AMB < AOB ÷ 2 |
| M dans le cercle | AMB > AOB ÷ 2 |
| Arc de 180° | AMB = 90° |

## Limites

Caméras ponctuelles, cercle parfait, mesures arrondies au dixième de degré.
