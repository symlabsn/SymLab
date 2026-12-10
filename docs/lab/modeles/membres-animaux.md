# Modèle « membres et déplacement » (`membres-animaux` v1.0.0)

Expérience reliée : `membres-deplacement-6e`, SVT 6e, leçon L6 « Déplacement chez les animaux ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Animal choisi (cheval, chien, Homme, grenouille) ; pour chacun, membres déjà mesurés et mode d'appui noté
par l'élève ; patte levée ou non.

## Règles
- Chaque membre a trois segments (bras, avant-bras, main ; cuisse, jambe, pied). Longueurs de modèles
  schématiques d'un adulte de taille moyenne, en cm, **ordres de grandeur supposés, à vérifier** :
  cheval 32+36+42 / 40+38+52 ; chien 17+18+11 / 20+21+15 ; Homme 33+26+19 / 45+40+26 ;
  grenouille 1,2+1+1,4 / 3,2+3,4+5.
- Une longueur n'est affichée qu'après le geste « mesurer » ; rapport postérieur ÷ antérieur au centième.
- Contrôles : cheval 1,18 ; chien 1,22 ; Homme 1,42 ; grenouille 3,22.
- Appuis attendus : cheval onguligrade, chien digitigrade, Homme plantigrade ; grenouille non étudiée.

## Fichiers
`src/lab-engine/models/membres/{modele,moteur}.ts`, `src/lab-engine/experiences/membres-6e.ts`,
`src/lab-engine/web/membres/*`, `src/lab-engine/web/kits/membres.jsx`.
Tests : `tests/unit/labo-membres.test.ts`, `tests/e2e/labo-membres.spec.js`.
