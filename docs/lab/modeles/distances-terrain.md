# Modèle « distances sur le terrain » (distances-terrain 1.0.0)

Atelier : `terrain-distances-4e` (Maths 4e, G1). Statut : brouillon.

- Plan en mètres. Chemin A-B-C : égalité AB + BC = AC seulement si B est sur [AC].
- Cordes a, b, c (2 à 8 m) : triangle possible si la plus grande est strictement inférieure à la somme des deux autres ; sommet à l'intersection des cercles.
- Route : M est à exactement 5 m de la route ; P glisse sur la route, MP est minimale au pied de la perpendiculaire.
- Détour M-P-N : minimum à 3,5 m de H (N à 2 m de la route, 4,9 m plus loin), propriété du symétrique.
- Arroseur : d = 3,5 m ; sécante si r > d, tangente si r = d, sinon aucun point commun.
- Fontaine et lampadaire : trois positions justes, à plus de 1,2 m les unes des autres, révèlent la médiatrice ou la bissectrice (rues à 50°).
- Aimantation : 0,16 à 0,28 m autour des positions remarquables, pour les doigts.

Limites : terrain plat, jet sans vent.

Fichiers : `src/lab-engine/models/{distance,commun}/*`, `src/lab-engine/web/distance/*`, `src/lab-engine/web/commun/{Terrain,Plan2D}.jsx`, `src/lab-engine/web/kits/distance.jsx`, `src/lab-engine/experiences/distance-4e.ts`. Tests : `tests/unit/labo-distance.test.ts`, `tests/e2e/labo-4e.spec.js`.
