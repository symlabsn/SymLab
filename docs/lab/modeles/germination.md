# Modèle « germination » (`germination` v2.0.0)

Expérience reliée : `germination-6e` « Le jardin expérimental », SVT 6e, leçon L8 « Comment obtenir une
nouvelle plante ». Statut : brouillon, **à relire par un professeur de SVT**.

## État
- **Germoir** : quatre boîtes (A à D) de 10 graines de niébé ; pour chacune : eau (coton sec, humide,
  graines noyées), température (pièce, réfrigérateur vitré et éclairé), lumière (lumière, carton opaque),
  graines (vivantes, bouillies) ; jour (0 à 8) ; tirage ; graine ouverte et parties déjà touchées.
- **Jardin** (`jardin.ts`) : trois bacs à vitre ; pour chacun : départ (graine de niébé, bouture de
  manioc), sol (sable, terre, compost), eau (aucune, régulière, excès), lumière (soleil, ombre,
  obscurité) ; jour (0 à 70) ; journal ; récolte. « Recommencer » le germoir ne touche pas au jardin.

## Règles du germoir
- Règle du cours : une graine vivante germe si elle a de l'eau, de l'air (pas noyée) et une température
  convenable ; la lumière n'est pas nécessaire. Graines gonflées dès le jour 1 si elles ont de l'eau.
- **Hypothèses à vérifier** : 90 % des graines viables ; radicule visible au jour 2, 3 ou 4 ; allongement
  d'environ 1,1 cm par jour à la lumière et 1,6 cm par jour à l'obscurité (plantule étiolée, jaune) ;
  plantule verte 3 jours après la sortie de la radicule, à la lumière.

## Règles du jardin
`plante(bac, jour)` est une fonction pure : même bac et même jour, même plante. La 3D l'évalue à un jour
fractionnaire pour une croissance continue ; les mesures prennent le jour entier.
- Niébé : levée jour 4, fleurs jour 45 (50 si les conditions sont mauvaises), gousses mûres vers 62.
- Manioc : racines jour 5, bourgeons jour 8, feuilles dès le jour 12, pas de fleurs avant le jour 70. La
  « hauteur » d'une bouture est la longueur de sa plus grande pousse.
- La vigueur (sol × lumière) n'agit qu'après l'épuisement des réserves : cotylédons du niébé, tige de la
  bouture. Sans lumière, la plante s'étiole puis meurt. Sans eau ou noyé : pas de levée.
- Sources et hypothèses : `docs/curriculum/validation-log.md`, entrée du 2026-12-23.

## Étapes guidées
Matériel, conditions, lumière et graines, graine ouverte, suivi d'une graine et d'une bouture (quatre
pages de journal jusqu'aux fleurs), comparaison de deux bacs qui ne diffèrent que par une condition.

## Fichiers
`src/lab-engine/models/germination/{modele,jardin,moteur}.ts`, `src/lab-engine/experiences/germination-6e.ts`,
`src/lab-engine/web/germination/*`, `src/lab-engine/web/kits/germination.jsx`, plantes et accessoires 3D
dans `src/lab-engine/web/svt3d/{semis.js,jardinage.jsx}`.
Tests : `tests/unit/labo-germination.test.ts`, `tests/e2e/labo-germination.spec.js`.
