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
- Faune de la cour et de la collection (SV6-01 `inventaire-milieu-6e`, SV6-02
  `collection-naturaliste-6e`, `svt3d/faune.jsx`) : margouillat et grenouille.
  - Margouillat (agame) : mâle en livrée (corps bleu nuit, tête orange, queue pâle puis orange) ;
    la femelle est recolorée par le site (brune, taches pâles, flancs orangés). Pompes et
    hochements de tête.
  - Grenouille : assise, pattes arrière repliées en Z aux orteils palmés ; la teinte du dos est
    donnée par le site (`partDos`), la gorge bat et le corps respire. Œil à pupille horizontale
    (`texOeilPupille`, iris doré veiné).
  - Le squelette de radiographie de ces deux animaux (`SQUELETTE_MARGOUILLAT`,
    `SQUELETTE_GRENOUILLE`) est écrit dans leur fichier de sculpture à partir des mêmes
    articulations que la peau : un test vérifie que chaque point d'appui est dans la peau.
  - La radiographie (`useRadiographie`) revérifie à chaque image les maillages du spécimen : un
    animal sculpté chargé après l'allumage passe aussi aux rayons X, dans sa pose courante.
- Cloporte (SV6-02 `boite-choix-6e` et collection) : la carapace est une forme sur mesure
  (`carapace()` dans `sculpture/cloporte.js`) : voûte aux bords minces dont l'avant de chaque
  anneau plonge sous le bord arrière du précédent (plaques en tuiles, coins en dents sur le
  contour). Os : corps, deux groupes de pattes qui alternent en marche, deux antennes qui tâtent.
  Une boîte en montre vingt : maillage et matériau partagés, une ossature par individu.
- Criquet (SV6-03 savane, SV6-02 collection) : type criquet pèlerin (phase solitaire), élytres
  tachetées en toit, pronotum en selle à carène et sillons, fémurs sauteurs en arêtes de poisson,
  tibias rougeâtres. Os : corps, tête, antennes, fémurs, tibias. La scène donne `etat.saut`
  (0 à 1 pendant un bond) : les tibias se détendent d'un coup, restent tendus en vol, se
  replient avant de retomber.
- Araignée-loup (SV6-02 collection) : huit yeux en trois rangées, chélicères, pédipalpes, pattes
  à genoux hauts ; bande claire au milieu du céphalothorax, abdomen marqué ; il respire.
- Escargot achatine, ver de terre, tisserin, roussette (SV6-02 collection) et têtards (mare de SV6-01) :
  - Escargot : coquille en spirale logarithmique calculée (`spirale(t)`), noyée dans un cône plein
    pour des sutures peu profondes ; flammes brunes ; les tentacules s'étirent et se rétractent.
  - Ver : une centaine d'anneaux et un clitellum ; une chaîne de 22 os fait courir les ondes de
    contraction (il s'allonge, puis se raccourcit).
  - Tisserin : couches de plumes comme le pigeon ; tête et queue mobiles.
  - Roussette : le corps et les doigts sont sculptés ; la membrane des ailes est tendue sur le site
    entre les articulations exportées par `articulations(s)`.
  - Têtard : maillage sans os, queue ondulée par le shader ; tous les têtards partagent la géométrie.
  - Squelettes de radiographie du tisserin et de la roussette : `sculpture/squelettes-collection.js`.
    Le tilapia et la grenouille montrent leur squelette sculpté de l'atelier d'anatomie.
- Couleurs selon les matières : les poids des matières ne sont jamais exactement nuls (fondu des
  influences) ; mélanger avec le poids (`mix(c, x, mat.patte)`) plutôt que tester `!mat.patte`.
- Option `poidsCouleur` d'un animal : la simplification tient compte des couleurs du maillage
  dense (marbrures, bords clairs), sinon les petites taches deviennent des triangles.

## Anatomie (squelette, muscles, organes)

Atelier `anatomie-animale-6e` (cheval, poule, pigeon, tilapia, grenouille).
- Os et organes : pièces sculptées à part (`sculpture/anatomie/<animal>-squelette.js` et
  `-organes.js`), une pièce rigide par os d'animation, réunies dans un seul fichier
  (`public/modeles/animaux/<animal>-squelette.bin`, `-organes.bin`). `poserPieces`
  (`svt3d/anatomie.jsx`) les accroche aux os : le squelette galope, vole, nage ou saute.
- Muscles : capsules nommées dans `sculpture/anatomie/plans.js` ; un shader dessine fibres, tendons et
  sillons sur la peau de l'animal, ou sur un corps sculpté sans plumes (`poule-corps`, `pigeon-corps`).
- Organes en place : fenêtre découpée dans la peau par le shader (`fenetre`, ou `fenetreHaut` pour la
  grenouille, vue de dessus).
- Chaque animal expose un objet `modele` (`onModele`) : os, maillages de peau, poils ou plumes, yeux ;
  `useCouches` s'en sert pour toutes les couches et pour placer les légendes (`ancre`).
- Planches 2D : silhouettes de chaque pièce projetées et simplifiées, dans
  `public/modeles/anatomie/<animal>.json` et `.webp`.
- La grenouille a maintenant des os (cuisse, jambe, pied, bras, avant-bras, gorge) : elle saute.

```
node scripts/sculpture/anatomie.mjs cheval-squelette   # de même : cheval-organes, poule-squelette…
node scripts/sculpture/planches.mjs cheval             # planche 2D, après les pièces
```

## Régénérer un animal

```
node scripts/sculpture/generer.mjs cheval     # environ 25 s
node scripts/sculpture/generer.mjs mouton     # environ 15 s
node scripts/sculpture/generer.mjs pigeon      # environ 20 s (puis pigeon-plis, pigeon-aile)
node scripts/sculpture/generer.mjs tilapia     # environ 20 s
node scripts/sculpture/generer.mjs poule       # environ 80 s (epervier 65 s, souris 25 s, vipere 25 s)
node scripts/sculpture/generer.mjs lezard      # environ 60 s (grenouille 45 s, cloporte 17 s, criquet 35 s, araignee 20 s)
node scripts/sculpture/generer.mjs escargot    # environ 80 s (de même : ver, tisserin, roussette, tetard)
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
| Margouillat, agame des colons (mâle bleu à tête orange ; femelle brune) | SV6-01 `inventaire-milieu-6e`, SV6-02 `collection-naturaliste-6e` | ≈ 38 cm queue comprise ; pompes, hochements | `lezard.bin` (24 000 triangles) |
| Grenouille des mares (type Ptychadena, dos vert ou brun tacheté) | SV6-01 `inventaire-milieu-6e`, SV6-02 `collection-naturaliste-6e` | ≈ 7 cm assise ; gorge qui bat | `grenouille.bin` (18 000 triangles) |
| Cloporte des jardins (type Porcellio, gris ardoise marbré) | SV6-02 `boite-choix-6e`, `collection-naturaliste-6e` | ≈ 13 mm ; marche, antennes | `cloporte.bin` (14 000 triangles) |
| Criquet (type criquet pèlerin, phase solitaire) | SV6-03 `reseau-alimentaire-6e`, SV6-02 `collection-naturaliste-6e` | ≈ 6 cm ailes comprises ; bonds | `criquet.bin` (20 000 triangles) |
| Araignée-loup (céphalothorax à bande claire, pattes annelées) | SV6-02 `collection-naturaliste-6e` | corps ≈ 2,3 cm, envergure ≈ 5 cm | `araignee.bin` (20 000 triangles) |
| Escargot achatine (coquille à flammes brunes, tentacules à yeux) | SV6-02 `collection-naturaliste-6e` | pied ≈ 14 cm, coquille ≈ 9 cm | `escargot.bin` (26 000 triangles) |
| Ver de terre (anneaux, clitellum) | SV6-02 `collection-naturaliste-6e` | 15 cm | `ver.bin` (26 000 triangles) |
| Tisserin gendarme (mâle nuptial, masque noir) | SV6-02 `collection-naturaliste-6e` | ≈ 16 cm | `tisserin.bin` |
| Roussette paillée (ailes ouvertes) | SV6-02 `collection-naturaliste-6e` | corps ≈ 19 cm, envergure ≈ 74 cm | `roussette.bin` |
| Têtard | SV6-01 `inventaire-milieu-6e` | ≈ 4,5 cm | `tetard.bin` (7 000 triangles) |
| Anophèle femelle (palpes longs, ailes tachetées, abdomen levé au repos) | SV6-09 `paludisme-quartier-6e` | modèle × 50 : 1 mm = 5 cm | `moustique.bin` |
| Vibrion cholérique (`eau.jsx`, géométrie calculée sur le site) | SV6-11 `cholera-quartier-6e` | très agrandi, coloré en bleu | aucun |
| Ascaris adultes, œuf ouvert et corps transparent (`corps.jsx`, géométrie calculée sur le site) | SV6-10 `ascaridiase-quartier-6e` | vers en vraie grandeur, œuf très agrandi | aucun |
| Larve et nymphe d'anophèle | SV6-09 `paludisme-quartier-6e` | modèle × 50 | `larve.bin`, `nymphe.bin` |
| Femme, homme, enfant (articulés, vêtements teints dans la scène ; versions `-loin` légères) | SV6-09 à 11 | ≈ 1,65 m, 1,75 m, 1,25 m | `femme.bin`, `homme.bin`, `enfant.bin` |
| Vache zébu Gobra (robe blanche, bosse, fanon, cornes en lyre) | SV5-03 `regimes-alimentaires-5e` | ≈ 1,3 m au garrot ; bouche fendue, mâchoire mobile de haut en bas et de côté | `vache.bin` (56 000 triangles) |
| Lion mâle (crinière en mèches, moustaches) | SV5-03 `regimes-alimentaires-5e` | ≈ 1,1 m au garrot ; gueule qui s'ouvre | `lion.bin` (80 000 triangles) |
| Crânes à dents séparées (vache, lion, enfant) et organes digestifs (vache, lion, épervier, criquet) | SV5-03 | pièces nommées, mêmes repères que la peau | `*-crane.bin`, `*-organes.bin` |
| Coq, poussin, poussin replié et embryon de poulet | SV5-06 `reproduction-animaux-5e` | coq ≈ 0,45 m ; embryons très agrandis | `coq.bin`, `poussin*.bin`, `embryon-poulet.bin` |
| Taureau Gobra, veau, fœtus de veau, embryon | SV5-06 | mêmes os que la vache (`bovin-jeune.js` pour les jeunes) | `taureau.bin`, `veau.bin`, `foetus-veau.bin`, `embryon.bin` |
| Criquet femelle (tarière), femelle qui pond, larves des stades 1 et 5 | SV5-06 | femelle ≈ 5,5 cm, larve 1 ≈ 1 cm | `criquet-femelle.bin`, `criquet-ponte.bin`, `criquet-larve*.bin` |
| Souimanga mâle (bec courbe, plumage à reflets ; ailes à plumes calculées sur le site, `web/fleur/Oiseau3D.jsx`) | SV5-07 `reproduction-fleurs-5e` | ≈ 11 cm | `souimanga.bin` (22 000 triangles) |
| Mouton « loin » (1 800 triangles, 13 Ko, pour les troupeaux des maquettes) | SV6-12 | ≈ 0,75 m au garrot | `mouton-loin.bin` |

**Versions légères** : `node scripts/sculpture/alleger.mjs` écrit `<nom>-leger.bin` pour les animaux listés dans
`sculpture/legers.js` (2 200 à 14 000 triangles). À relancer après toute nouvelle génération. Le choix se fait dans
`animaux-legers.jsx` : maillage léger sur appareil modeste, complet sur ordinateur ou dans `<AnimauxProches>`
(anatomie, déplacements, spécimen posé sur le plateau).

**Bouches qui s'ouvrent** : la peau est fendue dans la sculpture (`BOUCHE` dans `vache.js` et `lion.js`), puis
`separerLevres` (`web/regimes/animaux.jsx`) attribue chaque lèvre à un seul os et retire les triangles qui les relient.
Le bec de la poule et de l'épervier a son propre os (`bec`).

**Planches 2D des régimes** : `node scripts/sculpture/planches-regimes.mjs [animal]` écrit `public/modeles/regimes/`
(contours, têtes et corps dessinés depuis les mêmes sculptures ; outils communs dans `planche-outils.mjs`).

**Vignettes 2D** : `node --no-warnings scripts/sculpture/vignettes.mjs` écrit `public/modeles/vignettes/` (profils pour les vues 2D)
et `web/reproduction/vignettes.js` (échelle de chaque image). À relancer si une sculpture de la leçon 6 change.

Simplifications assumées : poil ras rendu par la teinte et un reflet satiné (pas de poils
individuels) ; plumes de contour rendues par un motif en relief (pas de plumes séparées sur le
corps) ; squelette de la couche « squelette » encore schématique.
