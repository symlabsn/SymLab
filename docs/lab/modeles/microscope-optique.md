# Modèle « microscope optique » (`microscope-optique` v1.0.0)

Expérience reliée : `cellules-microscope-6e`, SVT 6e, leçon L7 « Cellule et division cellulaire ».
Statut : brouillon, **à relire par un professeur de SVT**.

## État
Lame posée (épiderme d'oignon, levures, paramécies) ; objectif ×4, ×10 ou ×40 (oculaire ×10) ; position
de la vis de mise au point (0 à 100) ; coloration ; tirage du champ (« déplacer la lame ») ; comptages notés
par l'élève (cellules sur le diamètre, êtres vivants, en division).

## Règles
- Diamètre du champ = indice de champ 18 mm ÷ objectif : 4,5 mm ; 1,8 mm ; 0,45 mm.
- Image nette si |vis − cible| ≤ tolérance ; cibles 50, 54, 57 ; tolérances 10, 5, 2. Au ×40 la vis
  macrométrique est refusée (risque d'écraser la lame).
- Tailles (ordres de grandeur du cours) : cellule d'oignon 300 × 60 µm, levure 6 µm, paramécie 200 × 50 µm.
  Noyaux visibles seulement après coloration.
- Taille calculée = diamètre du champ ÷ nombre noté. Contrôle : ×10, 6 cellules → 300 µm.
- Levures : grille de 45 µm, présence 0,9, bourgeon 0,3 ; paramécies : grille de 500 µm, présence 0,7,
  division 0,15 (**hypothèses**). Comptage : levures dont le centre est dans le cadre de 150 µm (×40),
  paramécies dont le centre est dans le champ.

## Fichiers
`src/lab-engine/models/cellules/{modele,moteur}.ts`, `src/lab-engine/experiences/cellules-6e.ts`,
`src/lab-engine/web/cellules/*`, `src/lab-engine/web/kits/cellules.jsx`.
Tests : `tests/unit/labo-cellules.test.ts`, `tests/e2e/labo-cellules.spec.js`.
