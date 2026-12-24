# Modèle « inéquations et chargement » (inequations-chargement 1.0.0)

Atelier : `pirogue-inequations-4e` (Maths 4e, A4). Statut : brouillon.

- Inéquation a·x + b ⋈ c·x + d ; solution exacte en fraction, sens changé quand a − c est négatif, borne comprise pour ≤ et ≥.
- Partie commune : la plus grande borne basse et la plus petite borne haute ; vide si elles se croisent (ou sont égales sans être toutes deux comprises).
- Pirogue : masse = 250 kg + 50 kg par sac ; charge maximale 650 kg ; enfoncement = masse / (1 000 kg/m³ × 6 m²), montré trois fois plus grand. La marque rouge est à fleur d'eau pour 650 kg.
- Gain : 500 F par sac, 2 000 F de frais, au moins 500 F.

Témoins : [5 ; 8], [−4 ; 3[, ]8 ; 12], aucun nombre pour x > 5 et x ≤ 2 ; 1 − 4x < 2x − 8 → x > 3/2.

Limites : valeurs d'exemple, coque à surface de flottaison constante.

Fichiers : `src/lab-engine/models/inequations/*`, `src/lab-engine/web/inequations/*`, `src/lab-engine/web/kits/inequations.jsx`, `src/lab-engine/experiences/inequations-4e.ts`. Tests : `tests/unit/labo-inequations.test.ts`, `tests/e2e/labo-4e.spec.js`.
