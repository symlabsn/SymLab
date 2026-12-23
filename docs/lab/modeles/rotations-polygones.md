# Modèle « rotations et polygones réguliers » (rotations-polygones 1.0.0)

Atelier : `rotations-polygones-4e` (Maths 4e, G7). Statut : brouillon.

- Place ronde de rayon 4 m, motif centré à 2,8 m de O. Angles positifs dans le sens direct, vu de dessus.
- Image de M : distance à O au pas de 0,1 m, direction au degré ; consignes 70° direct et 120° indirect.
- Rosace : angle entier de 20° à 120° ; elle se ferme en un tour si et seulement si l'angle divise 360.
- Polygone à n côtés (3 à 12) : angle au centre 360 ÷ n, angle 180 − 360 ÷ n, côté 2 R sin(180° ÷ n).
- Corde reportée : angle 2 asin(c ÷ 2R) ; retour exact pour c = R (six reports). La corde de 4,7 m manque le pentagone de peu.
- Arc : π R α ÷ 180, réponse acceptée à 5 cm près.
- Centre perdu : rotation de 90° de centre (−1 ; −1), seule solution au pas de 0,5 m.

Fichiers : `src/lab-engine/models/rotation/*`, `src/lab-engine/web/rotation/*`, `src/lab-engine/web/kits/rotation.jsx`, `src/lab-engine/experiences/rotation-4e.ts`. Tests : `tests/unit/labo-rotation.test.ts`, `tests/e2e/labo-4e.spec.js`.
