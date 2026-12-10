# Modèle « boîte à choix » (`boite-choix` v1.0.0)

Expérience reliée : `boite-choix-6e`, SVT 6e, leçon L2 « Classification et répartition des êtres vivants ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Compartiments A et B (sec ou humide, éclairé ou sombre) ; 20 cloportes (positions) ; temps (min) ; graine
du tirage au hasard (change à chaque nouvel essai).

## Règles
- Fait d'observation utilisé : les cloportes se rassemblent du côté humide et du côté sombre.
- Hypothèses du modèle (à vérifier) : confort = 1,2 si humide + 0,8 si sombre ; chaque minute, un cloporte
  quitte son côté avec la probabilité 0,3 × e^(confort de l'autre côté − confort de son côté), bornée entre
  0,03 et 0,6. À t = 0 ils sont au milieu et choisissent un côté au hasard, pondéré de la même façon.
- Tirage pseudo-aléatoire reproductible (mulberry32) : un même essai rejoue les mêmes nombres ; deux essais
  différents donnent des nombres un peu différents.
- Ordres de grandeur sur 30 essais de 10 min (tests unitaires) : témoin entre 40 et 60 % en A ; A humide
  > 75 % ; A sombre > 65 % ; A humide et sombre > 85 %.

## Fichiers
`src/lab-engine/models/choix/{modele,moteur}.ts`, `src/lab-engine/experiences/choix-6e.ts`,
`src/lab-engine/web/choix/*`, `src/lab-engine/web/kits/choix.jsx`.
Tests : `tests/unit/labo-choix.test.ts`, `tests/e2e/labo-choix.spec.js`.
