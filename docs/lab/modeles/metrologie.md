# Modèle « métrologie » (`metrologie`)

Fichiers : `src/lab-engine/models/metrologie/modele.ts`, `moteur.ts`. Atelier : `metrologie-4e` (PC 4e, P2).

- Cinq grandeurs (longueur, masse, volume, température, durée), deux lots d'objets, onze instruments décrits par leur plus petite graduation.
- Lecture jugée en trois temps : hauteur de l'œil (volume), valeur (à moins de 0,85 graduation, ou égale à l'affichage), puis nombre de décimales écrites.
- Parallaxe : œil trop haut ou trop bas d'un angle fixé, soit ± 4 mL sur l'éprouvette. La caméra 3D est placée au même angle.
- Pendule : durées mesurées = n × T + écart de déclenchement, écarts fixés à l'avance (au plus 0,22 s). La quatrième série de dix ne compte que neuf oscillations : c'est la valeur à écarter.
- Notation scientifique : a × 10ⁿ avec 1 ≤ a < 10 et n entier, comparée à la longueur vraie avec une tolérance de 0,001 1 m.
- Limites : pas de calcul d'incertitude, pas de tolérance du fabricant.
