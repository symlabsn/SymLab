# Modèle « microscope optique » (`microscope-optique` v3.0.0)

Expérience reliée : `cellules-microscope-6e` (v3.0.0), SVT 6e, leçon L7 « Cellule et division cellulaire »,
fiche SV6-07. **À relire par un professeur de SVT.**

## État
Lame posée (neuf préparations) ; objectif ×4, ×10, ×40 ou ×100 (oculaire ×10) ; vis de mise au point et lampe
(0 à 100) ; goutte d'huile ; coloration ; zone de la lame et point observé (`champ`, `cx`, `cy` en µm) ;
structures reconnues par lame ; photos (huit au plus) ; comptages notés par l'élève ; maquette affichée,
étiquettes posées, étape de la division.

## Règles
- Diamètre du champ = indice de champ 18 mm ÷ objectif : 4,5 mm ; 1,8 mm ; 0,45 mm ; 0,18 mm.
- Mise au point : |vis − cible| ≤ tolérance ; cibles 50, 54, 57, 58 ; tolérances 10, 5, 2, 1 (la profondeur de
  champ diminue quand on grossit). Vis macrométrique refusée au ×40 et au ×100.
- ×100 : seulement pour les préparations minces et fixées, et net seulement dans l'huile.
- Lumière reçue = lampe × transmission de l'objectif. Hors de l'intervalle utile, l'image est trop sombre ou
  éblouissante et n'est pas exploitable.
- Image « nette » = mise au point + huile si besoin + bonne lumière. Il faut une image nette pour identifier.
- Taille calculée = diamètre du champ ÷ nombre noté. Contrôle : ×10, 6 cellules → 300 µm.

## Préparations (ordres de grandeur)
| Lame | Tailles dessinées | Couleur | Max |
|---|---|---|---|
| Épiderme d'oignon | cellule 300 × 60 µm | bleu de méthylène (noyaux) | ×40 |
| Élodée | cellule 130 × 42 µm, chloroplaste 6 µm | naturelle ; chloroplastes en mouvement | ×40 |
| Pointe de racine | cellule 18 µm | lame colorée | ×100 |
| Joue | cellule 60 µm | bleu de méthylène | ×40 |
| Sang | globule rouge 7,5 µm, blanc 13 µm, plaquette 2,6 µm | lame colorée | ×100 |
| Muscle | fibres striées à noyaux périphériques | lame colorée | ×100 |
| Levures | 6 µm | bleu de méthylène | ×100 |
| Paramécies | 200 × 50 µm, nagent | bleu de méthylène | ×40 |
| Bactéries du yaourt | streptocoque 0,9 µm, lactobacille 6 µm de long | lame colorée | ×100 |

Hypothèses : levures en grille de 45 µm (présence 0,9, bourgeon 0,3) ; paramécies en grille de 500 µm (présence
0,7, division 0,15) ; racine, 15 % de cellules en division. Le frottis de sang est une lame du commerce : on ne
prélève jamais de sang en classe. Les globules blancs y sont rares (de l'ordre de 1 pour
1 000 globules rouges) ; un seul est placé d'office près du centre pour qu'on puisse le trouver.

## Images de l'oculaire
Ce ne sont pas des photographies : `web/cellules/micrographie.js` peint chaque lame à l'échelle vraie (µm) en trois
couches (absorption, épaisseur optique, identité de chaque structure). `web/cellules/optique.js` applique en WebGL
le flou de défocalisation, le contraste des bords qui s'inverse de part et d'autre de la mise au point, la lampe,
l'aberration colorée au bord et le vignettage. La couche d'identité dit quelle structure l'élève touche. Sans
WebGL, un flou simple remplace l'optique.

Une photo n'enregistre que des réglages et des légendes ; l'image est redessinée à l'identique, y compris dans
la rubrique « Observations » de la fiche de TP.

## Fichiers
`src/lab-engine/models/cellules/{modele,moteur}.ts`, `src/lab-engine/experiences/cellules-6e.ts`,
`src/lab-engine/web/cellules/*`, `src/lab-engine/web/kits/cellules.jsx`,
`src/lab-engine/web/svt3d/{microscope,cellule}.jsx`.
Tests : `tests/unit/labo-cellules.test.ts`, `tests/e2e/labo-cellules.spec.js`.
