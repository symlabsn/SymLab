# Modèle « droite graduée » (`droite-graduee` v1.0.0)

Expériences reliées : `rangement-decimaux-6e` (A4 Rangement des décimaux, droite de 0 à 3) et
`relatifs-6e` (A9 Nombres décimaux relatifs, droite de −5 à 5), Mathématiques 6e.
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Bornes de la droite, abscisse du curseur, loupe (lecture au dixième ou au centième), cartes (nombre écrit,
abscisse où l'élève l'a posée), carte choisie. Valeurs en centièmes entiers signés.

## Règles
- Toucher la règle cale le curseur sur la graduation la plus proche : au dixième sans loupe, au centième
  avec la loupe. Les boutons déplacent le curseur d'une unité, d'un dixième ou (loupe) d'un centième.
- Poser une carte l'attache à l'abscisse du curseur. Une carte est bien placée si cette abscisse est son
  nombre ; sinon le moteur signale la carte (diagnostic `mal-<id>`).
- La mesure enregistre la lecture du curseur et l'ordre des cartes de gauche à droite.
- Écriture des nombres : signe moins typographique, sans zéro inutile (−250 → « −2,5 »).

## Vues
3D : règle en bois graduée (traits d'unité, de dixième, de centième), curseur conique, cartes debout ; la loupe
rapproche la caméra du curseur (une vingtaine de centièmes visibles).
2D : règle entière, ou fenêtre d'une unité autour du curseur avec la loupe.

## Fichiers
`src/lab-engine/models/droite/{modele,moteur}.ts`, `src/lab-engine/experiences/{rangement-6e,relatifs-6e}.ts`,
`src/lab-engine/web/droite/*`, `src/lab-engine/web/kits/droite.jsx`.
Tests : `tests/unit/labo-droite.test.ts`, `tests/e2e/labo-droite.spec.js`.
