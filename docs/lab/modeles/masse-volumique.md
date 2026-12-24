# Modèle « masse volumique » (`masse-volumique`)

Fichiers : `src/lab-engine/models/massevol/modele.ts`, `moteur.ts`. Atelier : `masse-volumique-4e` (PC 4e, P3).

- Solides : m = ρ × V, balance au dixième de gramme, éprouvette avec 50 mL d'eau au départ. Un objet plongé déplace son volume ; un objet qui flotte déplace seulement m / ρ(eau). L'aiguille le maintient entièrement sous l'eau.
- Réponse juste : volume exact, ρ à 3 % près, objet pesé et plongé entièrement.
- Liquides : bécher vide de 62,4 g, tare, 50 mL versés. Sans tare, l'affichage compte le bécher.
- Colonne : les liquides se rangent par masse volumique décroissante depuis le bas. L'eau et l'alcool ne sont jamais versés sans huile entre eux, car ils se mélangent.
- Un objet lâché traverse les liquides moins denses que lui et flotte sur le premier liquide plus dense ; sinon il va au fond.
- Dessin : 1 cm³ = 0,00595 unité³, la même échelle pour les objets et l'éprouvette, donc la montée du niveau correspond au volume dessiné.
- Limites : valeurs usuelles arrondies vers 20 °C, objets pleins, liquides versés doucement.
