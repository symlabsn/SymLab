# Modèle « inventaire d'un milieu » (`inventaire-milieu` v1.0.0)

Expérience reliée : `inventaire-milieu-6e`, SVT 6e, leçon L1 « Les composantes de l'environnement ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Station étudiée (cour ensoleillée, ombre du baobab, bord de la mare) ; instruments posés (thermomètre,
hygromètre, luxmètre) ; classement choisi par l'élève pour chaque élément ; déchets ramassés ; erreurs.

## Règles
- 15 éléments fixés (7 êtres vivants, 5 non vivants naturels, 4 objets fabriqués dont 2 déchets et un mur
  et un banc). Un classement faux est accepté mais compté et signalé, avec le rappel des caractères du vivant.
- Seuls les objets fabriqués par l'Homme se ramassent ; le mur et le banc restent (ce ne sont pas des déchets,
  le défi le vérifie : la cour doit garder 1 élément fabriqué).
- Lectures **simulées**, ordres de grandeur d'un après-midi de saison sèche (non mesurés, à vérifier) :
  cour 37 °C, 30 %, 95 000 lux ; ombre 32 °C, 45 %, 9 000 lux ; mare 30 °C, 65 %, 70 000 lux. Seules les
  comparaisons (plus chaud au soleil, plus humide près de l'eau, plus sombre à l'ombre) sont utilisées
  dans les questions.

## Fichiers
`src/lab-engine/models/milieu/{modele,moteur}.ts`, `src/lab-engine/experiences/milieu-6e.ts`,
`src/lab-engine/web/milieu/*`, `src/lab-engine/web/kits/milieu.jsx`.
Tests : `tests/unit/labo-milieu.test.ts`, `tests/e2e/labo-milieu.spec.js`.
