# Modèle « prisme droit » (`prisme-droit` v1.0.0)

Expérience reliée : `prisme-droit-5e` (Mathématiques 5e, G9 Géométrie dans l'espace).
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Forme de la base (triangle rectangle, triangle isocèle, rectangle, trapèze isocèle, losange, hexagone régulier), côté a
posé sur la table, hauteur b de la base, hauteur h du prisme (cm, pas de 0,5), ouverture du patron (0 à 1), pose (sur une
base ou sur une face latérale), nombre de couches de 1 cm, rôles reconnus par l'élève.

## Calculs
- Périmètre P et aire B de la base à partir des sommets (formule du polygone) ; trapèze : petite base = a/2 ;
  losange : hauteur b ≤ a ; hexagone : b sans effet.
- Aire latérale = P × h ; aire totale = P × h + 2B ; volume = B × h ; n + 2 faces, 3n arêtes, 2n sommets.
- Patron : grand rectangle P × h, bases attachées à la face posée ; encombrement P sur h + 2 × (hauteur de la base),
  comparé à la feuille de 40 cm × 28 cm.
- Pliage : chaque face tourne autour de son arête de l'angle extérieur de la base (somme 360°).

## Objet réel
Étal d'arachides : boîtes aux dimensions du prisme, étiquette (volume, masse). Masse ≈ 0,6 g par cm³ en vrac, arrondie à 10 g
(ordre de grandeur, à confirmer par une pesée en classe).

## Limites
Pas de languettes de collage, épaisseur du carton négligée, couches entières seulement.

## Fichiers
`src/lab-engine/models/prisme/{modele,moteur}.ts`, `src/lab-engine/experiences/prisme-5e.ts`, `src/lab-engine/web/prisme/*`,
`src/lab-engine/web/kits/prisme.jsx`. Tests : `tests/unit/labo-prisme5.test.ts`, `tests/e2e/labo-prisme5.spec.js`.
