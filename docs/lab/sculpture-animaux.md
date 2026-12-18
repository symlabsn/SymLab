# Animaux sculptés du labo (SVT)

Les animaux des ateliers 3D ne sont plus assemblés à partir de tubes : chacun est **sculpté** comme
de la terre à modeler, puis transformé en un maillage continu et articulé.

## Principe

1. **Anatomie** (`src/lab-engine/web/svt3d/sculpture/<animal>.js`) : chaque masse sous la peau
   (muscle, relief osseux, sabot, joue…) est une forme simple (ellipsoïde, cône arrondi) décrite par
   un champ de distance (`sdf.js`). Les formes sont fondues entre elles par des unions douces ; des
   creux (naseaux, orbites) sont retirés. Chaque forme porte l'os du squelette d'animation qui
   l'entraîne et sa matière (robe, corne…). Les articulations exportées par ce fichier sont celles
   du squelette utilisé sur le site.
2. **Maillage** (`scripts/sculpture/generer.mjs`) : grille à bande étroite, *surface nets*,
   projection des sommets sur la surface, normales par gradient, occlusion ambiante tirée du champ
   de distance, poids de peau (4 os par sommet) et couleur cuite, simplification et compression
   meshoptimizer.
3. **Site** (`sculpture/charger.js`) : le fichier `public/modeles/animaux/<animal>.bin` est chargé,
   décompressé et rattaché au squelette par le nom des os (SkinnedMesh). Les crins (crinière,
   queue, toupet) sont des mèches posées sur la peau (`poils.js`) ; oreilles, yeux et cornes sont
   des pièces fines ajoutées sur l'os de la tête. Le service worker garde les modèles pour l'usage
   hors connexion. Si un modèle manque, l'ancien animal simplifié s'affiche.

## Régénérer un animal

```
node scripts/sculpture/generer.mjs cheval     # environ 25 s
node scripts/sculpture/generer.mjs mouton     # environ 15 s
```

Le pas de la grille (mm), le nombre de triangles visé et l'occlusion sont réglés dans le fichier de
l'animal. `tests/unit/sculpture.test.ts` vérifie les formes de base, la correspondance os/fichier,
la taille des fichiers et quelques repères anatomiques (sabots au sol, garrot du cheval vers
1,5 m).

## Animaux sculptés

| Animal | Atelier | Repères | Fichier |
| --- | --- | --- | --- |
| Cheval bai (liste, balzane) | SV6-06 `membres-deplacement-6e` | ≈ 1,52 m au garrot, allures par cinématique inverse | `cheval.bin` (60 000 triangles) |
| Jeune bélier sahélien (robes blanche, tête brune, pie ; cornes au choix) | SV6-05 `bacs-culture-6e` | ≈ 0,70 m au garrot, embonpoint réglé par le modèle | `mouton.bin` (26 000 triangles) |

Simplifications assumées : poil ras rendu par la teinte et un reflet satiné (pas de poils
individuels), squelette de la couche « squelette » encore schématique.
