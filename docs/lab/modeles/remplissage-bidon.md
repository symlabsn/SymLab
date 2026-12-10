# Modèle « remplissage d'un bidon » (`remplissage-bidon` v1.0.0)

Expérience reliée : `proportionnalite-6e`, Mathématiques 6e, chapitre A8 « Proportionnalité ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Débit du robinet (dL/min, liste de 0,4 à 3 L/min), eau présente au départ (0 à 10 L), temps d'ouverture
cumulé (secondes, par pas de 30 s). Volumes en décilitres.

## Règles
- Volume = min(20 L, eau au départ + débit × temps). Au-delà de 20 L le bidon déborde : la mesure est
  signalée et n'est pas tracée.
- Le niveau est lu au décilitre (arrondi). Changer le débit ou l'eau au départ remet le chronomètre à zéro.
- Le graphique trace une série par réglage (débit, eau au départ) ; la tendance (core/graphes) dit si les
  points sont alignés avec l'origine (proportionnalité) ou seulement alignés (affine).
- Valeurs de contrôle : 1,2 L/min → 1,2 L, 2,4 L, 3,6 L à 1, 2, 3 min ; avec 2 L au départ → 3,2 L, 4,4 L,
  5,6 L ; 2 L/min pendant 5 min → 10 L ; 1,6 L/min remplit 20 L en 12 min 30 s.

## Fichiers
`src/lab-engine/models/remplissage/{modele,moteur}.ts`, `src/lab-engine/experiences/proportionnalite-6e.ts`,
`src/lab-engine/web/remplissage/*`, `src/lab-engine/web/kits/remplissage.jsx`.
Tests : `tests/unit/labo-remplissage.test.ts`, `tests/e2e/labo-remplissage.spec.js`.
