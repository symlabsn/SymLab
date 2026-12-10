# Modèle « germination » (`germination` v1.0.0)

Expérience reliée : `germination-6e`, SVT 6e, leçon L8 « Comment obtenir une nouvelle plante ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Quatre boîtes (A à D) de 10 graines de niébé ; pour chacune : eau (coton sec, humide, graines noyées),
température (pièce, réfrigérateur), lumière (lumière, obscurité), graines (vivantes, bouillies) ; jour (0 à 8) ;
tirage ; graine ouverte et parties déjà touchées.

## Règles
- Règle du cours : une graine vivante germe si elle a de l'eau, de l'air (pas noyée) et une température
  convenable ; la lumière n'est pas nécessaire. Graines gonflées dès le jour 1 si elles ont de l'eau.
- **Hypothèses à vérifier** : 90 % des graines viables ; radicule visible au jour 2, 3 ou 4 ; allongement
  d'environ 1,1 cm par jour à la lumière et 1,6 cm par jour à l'obscurité (plantule étiolée, jaune) ;
  plantule verte 3 jours après la sortie de la radicule, à la lumière.
- Réglages verrouillés une fois l'expérience lancée.

## Fichiers
`src/lab-engine/models/germination/{modele,moteur}.ts`, `src/lab-engine/experiences/germination-6e.ts`,
`src/lab-engine/web/germination/*`, `src/lab-engine/web/kits/germination.jsx`.
Tests : `tests/unit/labo-germination.test.ts`, `tests/e2e/labo-germination.spec.js`.
