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

### Poissons : écailles

Même matériau que le plumage avec le motif `ecailles` (écailles imbriquées en quinconce,
`textures.js`), plus verni et argenté sur les flancs. Le corps du tilapia est une suite de cônes
aplatis, un par tranche, chacun porté par l'os de la queue qui le traverse : la nage ondule la peau
sans cassure. Nageoires à rayons et squelette restent des pièces fines posées sur le site.

### Oiseaux : plumes en couches

- Le plumage n'a pas de coordonnées de texture : `peaux.js` projette un motif de plumes sur trois
  plans à partir de la position de repos (le motif suit l'oiseau quand il bouge), en relief léger.
  L'attribut `reflet` dit, sommet par sommet, où le plumage est irisé (cou du pigeon) et où la peau
  est nue (bec, cire, cercle de l'œil, pattes : plus lisses, sans motif).
- Une couche de plumes qui épouse le corps se sculpte avec `groupe(formes, { decalage })` : le tronc
  gonflé de quelques millimètres, coupé (`op: '&'`) par la région que couvre la couche. Les ailes
  repliées du pigeon sont trois couches étagées (petites et moyennes couvertures, grandes
  couvertures, secondaires) plus les primaires qui croisent sur la queue.
- Une pièce posée sur un autre maillage déclare `occulteurs` : ces formes ombrent la pièce
  (occlusion) et les triangles enfouis dedans sont retirés (`cacher: false` pour une pièce qui
  bouge, comme l'aile déployée). `occlusion.etalon` corrige l'occlusion des champs approchés.
- Le pigeon a trois fichiers : le corps (toujours visible), les ailes repliées et la queue fermée
  (oiseau posé ou qui marche), les ailes déployées (vol). En vol, les rémiges et les rectrices sont
  des plumes séparées glissées sous les couvertures, dessous plus pâle.
- Faune de la savane (SV6-03, `svt3d/savane.jsx`) : poule, épervier, souris et vipère ont chacun un
  fichier et un petit squelette (classe `Ossature` de `svt3d/ossature.js`) ; géométrie et matériaux
  sont partagés par tous les individus d'une espèce. Si un fichier manque, l'ancien modèle en
  primitives s'affiche.
  - Poule : le corps bascule aux hanches, le cou se déplie (l'os de la tête s'éloigne de celui du
    cou) et plonge pour picorer ; les ailes repliées sont des couches du tronc, glissées vers
    l'avant sous les plumes de la poitrine (coupe au fondu large).
  - Épervier shikra : sculpté perché, serres enroulées sur une branche de 11 mm de rayon. Les fines
    barres rousses de la poitrine viennent du matériau (`barres` de `materiauPlumage`) : elles sont
    dessinées au pixel, nettes à toute distance, sur le plumage clair seulement (`reflet.x` les
    retire de la gorge et des sous-caudales).
  - Souris : pelage (`motif: 'poils'`), parties nues repérées à leur teinte rosée, moustaches.
  - Vipère heurtante : sculptée tout droit (1 m), puis courbée le long de son chemin par une chaîne
    de 33 os ; chaque sommet suit les deux os qui l'encadrent (poids linéaires calculés sur le
    site), la longueur et le rayon voulus règlent l'espacement et l'échelle des os. Langue
    fourchue sortie par à-coups, œil à pupille en fente.

## Régénérer un animal

```
node scripts/sculpture/generer.mjs cheval     # environ 25 s
node scripts/sculpture/generer.mjs mouton     # environ 15 s
node scripts/sculpture/generer.mjs pigeon      # environ 20 s (puis pigeon-plis, pigeon-aile)
node scripts/sculpture/generer.mjs tilapia     # environ 20 s
node scripts/sculpture/generer.mjs poule       # environ 80 s (epervier 65 s, souris 25 s, vipere 25 s)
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
| Tilapia du Nil (écailles imbriquées, opercule, lèvres épaisses, caudale rayée) | SV6-06 `membres-deplacement-6e` | ≈ 30 cm avec la caudale, corps découpé en tranches sur la chaîne de la queue | `tilapia.bin` (30 000 triangles) |
| Pigeon biset « barres bleues » (cou irisé, deux barres noires, pattes rouges) | SV6-06 `membres-deplacement-6e` | ≈ 32 cm du bec au bout de la queue, envergure ≈ 65 cm | `pigeon.bin` (36 000), `pigeon-plis.bin` (16 000), `pigeon-aile.bin` (14 000) |
| Poule de village rousse (camail doré, queue noire à reflets verts, crête simple) | SV6-03 `reseau-alimentaire-6e` | ≈ 41 cm au sommet de la crête ; marche et picore | `poule.bin` (26 000 triangles) |
| Épervier shikra mâle (dos gris bleuté, poitrine barrée de roux, œil rouge) | SV6-03 `reseau-alimentaire-6e` | ≈ 30 cm, perché ; la tête guette par à-coups | `epervier.bin` (24 000 triangles) |
| Souris des champs (dos brun, ventre crème, grandes oreilles) | SV6-03 `reseau-alimentaire-6e` | ≈ 8 cm + 8 cm de queue ; flaire | `souris.bin` (15 500 triangles) |
| Vipère heurtante (tête triangulaire, chevrons sombres bordés de jaune) | SV6-03 `reseau-alimentaire-6e` | 1 m, rampe sur son chemin (chaîne de 33 os) | `vipere.bin` (22 000 triangles) |

Simplifications assumées : poil ras rendu par la teinte et un reflet satiné (pas de poils
individuels) ; plumes de contour rendues par un motif en relief (pas de plumes séparées sur le
corps) ; squelette de la couche « squelette » encore schématique.
