# Modèle « triangle rectangle » (triangle-rectangle 1.0.0)

Atelier : `triangle-rectangle-4e` (Maths 4e, G4). Statut : brouillon.

- Cuves de Pythagore : carrés construits sur les côtés d'un triangle (AB et AC de 2 à 4 dm, angle A de 75° à 105°), 1 dm d'épaisseur, donc 1 dm² pour 1 L. La quantité d'eau vaut BC² ; retournée, elle remplit les deux petites cuves en proportion de leurs aires. Volume conservé à chaque instant ; surface libre horizontale calculée par découpe du carré.
- Échelle de 5 m, fenêtre à 4,8 m : d = 1,4 m. Grande échelle de 6,5 m, fenêtre à 6,3 m : d = 1,6 m.
- Corde à nœuds : 12 intervalles de 1 m ; seul 3-4-5 donne un angle droit.
- Arène : cercle de diamètre BC = 10 m ; A sur le cercle si et seulement si l'angle BAC vaut 90°.
- Murs : (2,4 ; 3,2 ; 4) et (2 ; 2,1 ; 2,9) d'équerre, (3 ; 4 ; 5,2) non.
- Toit : AB = 3,6 m, AC = 4,8 m, BC = 6 m, poteau AH = 2,88 m.

Limites : écoulement accéléré, pente de l'échelle sans calcul de sécurité.

Fichiers : `src/lab-engine/models/rectangle/*`, `src/lab-engine/web/rectangle/*`, `src/lab-engine/web/kits/rectangle.jsx`, `src/lab-engine/experiences/rectangle-4e.ts`. Tests : `tests/unit/labo-rectangle.test.ts`, `tests/e2e/labo-4e.spec.js`.
