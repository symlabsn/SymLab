L'atelier a quatre postes. Il suit les objectifs du fascicule : chronologie relative, principes de la radioactivité, datation, grands événements et subdivisions du temps.

## Ce que calcule le modèle

**Coupes.** Chaque coupe est une liste d'événements (dépôt, faille, érosion, pli, granite, filon) et une chaîne de relations « plus ancien que », chacune rattachée au principe de superposition ou de recoupement. La liste de l'élève est juste si aucune relation n'est contredite ; sinon la première relation contredite sert d'indice. Le test unitaire énumère toutes les permutations et vérifie que chaque coupe n'a qu'un seul ordre possible.

| Coupe | Ordre |
|---|---|
| Falaise à la faille | A, B, C, faille F, érosion S, D |
| Granite dans les couches | A, B, C, granite G, érosion S, D, faille F |
| Couches plissées | A, B, C, plis P, érosion S, D, filon V |

La forme du bloc (`web/chronologie/noms.js`) est calculée à tout instant du film : épaississement des dépôts, glissement le long de la faille, plis, dôme de granite et son auréole, rognage par l'érosion. La vue 3D et la vue 2D lisent les mêmes fonctions.

**Fossiles.** Durées de vie arrondies (millions d'années) : trilobites 520 à 252, mésosaure 290 à 270, ammonites (au sens strict) 201 à 66, grandes nummulites 56 à 28, arche actuelle, cœlacanthes 400 à aujourd'hui. Deux couches ont le même âge si elles portent le même fossile. La roche n'intervient pas.

**Radioactivité.** Part restante : 2 puissance (−t/T), avec T = 5 730 ans (carbone 14), 1,25 milliard d'années (potassium 40), 4,47 milliards d'années (uranium 238). La cuve de 400 atomes tire au hasard, une fois pour toutes, l'instant de transformation de chaque atome selon la même loi : 198, 98 et 47 atomes après 1, 2 et 3 périodes, pour 200, 100 et 50 attendus. L'âge proposé est accepté si la part calculée tombe à un point de la part mesurée.

| Échantillon | Âge du modèle | Atome |
|---|---|---|
| Charbon | 11 460 ans | carbone 14 |
| Os de bœuf | 2 600 ans | carbone 14 |
| Cendre volcanique | 90 millions d'années | potassium 40 |
| Cristal de granite (Kédougou) | 2,1 milliards d'années | uranium 238 |

**Corde.** 1 m vaut 100 millions d'années. Un piquet est bien placé à 3 % près, ou à 2 mm près au bout de la corde. Limites d'ères : 540, 252 et 66 millions d'années.

## Limites

- Coupes simplifiées, sans couche renversée ni lacune cachée.
- Le spectromètre donne directement la part restante. En réalité, on mesure aussi les atomes formés.
- Le carbone 14 demande une correction (calibration) que l'atelier ne montre pas : le cours la cite.
- Les dates sont arrondies. L'âge des falaises de Popenguine et des roches de Kédougou est donné en ordre de grandeur.

## Vérifications

- `tests/unit/labo-chronologie.test.ts` : unicité de l'ordre de chaque coupe, forme du bloc sans trou à plusieurs instants, liens entre falaises, loi de décroissance, tolérances d'âge et de piquets, protocole complet et trois défis.
