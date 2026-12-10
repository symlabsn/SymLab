# Modèle « bacs de culture » (`bacs-culture` v1.0.0)

Expérience reliée : `bacs-culture-6e`, SVT 6e, leçon L5 « Amélioration de la production d'aliments ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Quatre bacs (A à D) de 5 plants de mil, chacun avec un arrosage (aucun, peu, suffisant, trop) et un sol
(sable, sable + compost) ; âge des plants en semaines (0 à 8) ; graine du tirage.

## Règles
- Croissance logistique vers une taille maximale de 80 cm, multipliée par l'effet de l'eau
  (0,12 ; 0,55 ; 1 ; 0,65) et du sol (sable 0,6 ; compost 1). Variation de 0,9 à 1,1 d'un plant à l'autre
  (tirage reproductible). **Ces coefficients sont des ordres de grandeur supposés, à vérifier.**
- Les réglages sont verrouillés après le semis ; « Nouvelle culture » remet à la semaine 0 avec un autre tirage.
- Contrôle (graine 1, A témoin, B compost, C peu d'eau, D trop d'eau) à la semaine 8 :
  A 49,6 cm ; B 80,7 cm ; C 26,3 cm ; D 31,4 cm.

## Fichiers
`src/lab-engine/models/culture/{modele,moteur}.ts`, `src/lab-engine/experiences/culture-6e.ts`,
`src/lab-engine/web/culture/*`, `src/lab-engine/web/kits/culture.jsx`.
Tests : `tests/unit/labo-culture.test.ts`, `tests/e2e/labo-culture.spec.js`.
