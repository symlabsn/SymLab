# Modèle « poids et masse » (`poids-masse`)

Fichiers : `src/lab-engine/models/poids/modele.ts`, `moteur.ts`. Atelier : `poids-dynamometre-4e` (PC 4e, P4).

- P = m × g, avec g = 9,78 (Dakar), 9,83 (pôle Nord), 1,62 (Lune), 3,71 (Mars) et 24,79 N/kg (Jupiter, au niveau 1 bar).
- Dynamomètres de 2 N, 10 N et 30 N, gradués en 0,05 N, 0,2 N et 0,5 N. Lecture juste à 0,85 graduation près ; aucune lecture si le calibre est dépassé (les dépassements sont comptés).
- Valeur de g acceptée à 4 % près, seulement après une lecture juste dans le lieu.
- Flèche du poids : 1 cm pour 2 N, tolérance 0,25 cm.
- Balance à plateaux : équilibre quand les deux masses sont égales, quel que soit le lieu.
- Dessin : l'index oscille comme un ressort amorti ; le relief et les ciels sont calculés, sans image extérieure. La plate-forme de Jupiter est imaginaire.
- Limites : poids du crochet et du ressort négligés ; la différence entre Dakar et le pôle est trop petite pour être lue.
