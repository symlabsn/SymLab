# Modèle « globe terrestre » (`globe-terrestre` v1.0.0)

Expérience reliée : `globe-6e`, Mathématiques 6e, chapitre G9 « Repérage sur la sphère ».
Statut : brouillon, **à relire par un professeur de mathématiques**.

## État
Points du globe repérés par latitude (−90 à 90, positive au Nord) et longitude (−180 à 180, positive à l'Est),
en degrés entiers ; point visé par le curseur de lecture ; repères déjà montrés (équateur, méridien d'origine,
pôles, parallèles, méridiens). Les points de l'énoncé (A, B, C) sont fixes ; l'élève place P, Q, R…

## Règles
- Écriture : « 30° S », « 75° O », « 0° » (équateur, méridien d'origine), « 180° ».
- Aux pôles, la longitude est écrite 0° (diagnostic `pole` : elle n'y a pas de sens).
- Antipode de (lat ; lon) : (−lat ; lon ± 180°).
- Un toucher (globe 3D ou planisphère 2D) pose le point au multiple de 5° le plus proche ; les Réglages
  placent un point au degré près.
- Le curseur mesure les coordonnées du point visé et trace l'arc de latitude (le long du méridien) et l'arc
  de longitude (le long de l'équateur depuis Greenwich). Rien n'est écrit d'avance dans la page.

## Vues
3D : sphère de rayon 2, parallèles et méridiens tous les 15°, équateur rouge, méridien d'origine vert, axe des
pôles ; les étiquettes des points cachés derrière le globe disparaissent.
2D : planisphère équirectangulaire (1° = 1 px), mêmes couleurs.

## Limites et sources
- Sphère parfaite (la Terre est légèrement aplatie) ; pas de continents.
- Le point (15° N ; 17° O) est donné « près de Dakar », comme dans le cours G9 (valeurs arrondies au degré :
  Dakar est vers 14,7° N et 17,4° O).

## Fichiers
`src/lab-engine/models/globe/{modele,moteur}.ts`, `src/lab-engine/experiences/globe-6e.ts`,
`src/lab-engine/web/globe/*`, `src/lab-engine/web/kits/globe.jsx`.
Tests : `tests/unit/labo-globe.test.ts`, `tests/e2e/labo-globe.spec.js`.
