# Modèle « enquête et statistique » (enquete-statistique 1.0.0)

Atelier : `enquete-statistique-4e` (Maths 4e, A6). Statut : brouillon.

- 24 réponses individuelles par enquête, mêlées dans un ordre fixe ; les effectifs affichés viennent du comptage des élèves interrogés.
- Fréquence = effectif ÷ total × 100 ; angle = 360 × effectif ÷ total ; effectif cumulé ; mode(s) ; moyenne pour un caractère quantitatif seulement.
- Tolérances des réponses : 0,5 point pour une fréquence ou un angle, 0,05 pour une moyenne.
- « Ma série » : valeurs 0 à 4, de 4 à 24 élèves.

Témoins : transport 12, 6, 4, 2 → 180°, 90°, 60°, 30° ; fratrie → moyenne 2,25 ; notes → moyenne 12, 8 élèves à 10 ou moins.

Limites : classe et réponses inventées.

Fichiers : `src/lab-engine/models/enquete/*`, `src/lab-engine/web/enquete/*`, `src/lab-engine/web/kits/enquete.jsx`, `src/lab-engine/experiences/enquete-4e.ts`. Tests : `tests/unit/labo-enquete.test.ts`, `tests/e2e/labo-4e.spec.js`.
