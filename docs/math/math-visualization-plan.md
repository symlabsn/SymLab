# Plan des visualisations de mathématiques

Ce document décrit le moteur de visualisation commun des pages de chapitre (de la 6e à la
Terminale S1 et S2) et le contrat de chaque visualisation. Les contenus de chapitre
(`src/contenus/`) n'utilisent que les identifiants de ce contrat, avec les props décrites
ici ; le test `tests/unit/chapitres.test.js` le vérifie.

## 1. Architecture

| Couche | Emplacement | Règles |
|---|---|---|
| Calculs | `src/lib/maths/*.js` | Fonctions pures, sans React ni DOM, testées dans `tests/unit/maths-*.test.js`. Les nombres affichés passent par `ecrireFr` (virgule décimale, espace fine insécable pour les milliers, signe « − »). |
| Rendu | `src/components/maths/*.jsx` | Composants client (`'use client'`), dessin SVG. Ils ne calculent rien eux-mêmes : ils appellent `src/lib/maths`. |
| Registre | `src/components/maths/registre.js` (+ `registre-nombres.js`, `registre-geometrie.js`) | Identifiant → chargement à la demande (`() => import('./Composant')`), et une démonstration (`DEMOS`) par identifiant. |
| Démonstration | `/maths/visualisations/[id]` | Une page par visualisation, avec les chapitres qui l'utilisent. |
| Chapitres | `src/components/chapitre/Visualisation.jsx` | Charge le composant à la demande, avec un état de chargement et une garde d'erreur (le reste du chapitre reste lisible). |

Choix 2D ou 3D : en 6e, tout est dessiné en SVG, y compris les solides (G8) et la sphère
(G9), dont la projection 3D est calculée dans `src/lib/maths`. Cela tourne sur les
téléphones d'entrée de gamme, sans WebGL et sans télécharger three.js. Three.js / React
Three Fiber (déjà dans le projet) est réservé aux chapitres où une vraie scène 3D apporte
plus (sections de solides, vecteurs de l'espace au lycée), avec un repli 2D.

## 2. Règles communes à toutes les visualisations

- **Lisible sur téléphone** : le dessin prend la largeur réelle de son cadre
  (`ResizeObserver`, comme `DroiteGraduee.jsx`) ; les textes du SVG gardent une taille d'au
  moins 12 px à 390 px de large ; aucun débordement horizontal.
- **Manipulable au doigt, à la souris et au clavier** : chaque point déplaçable est
  focalisable (Tab), se déplace avec les flèches (pas de la grille) et porte un
  `aria-label` et un `aria-valuetext` qui disent sa position ; `touch-action: none` sur la
  zone de dessin.
- **Prête après l'hydratation** : la racine du composant porte `data-pret` une fois active
  (`useMonte` de `src/components/useMonte.js`) ; les tests de bout en bout l'attendent.
- **Couleurs du thème** : uniquement les variables CSS (`--ink`, `--muted`, `--line`,
  `--surface`, `--surface-2`, `--bg`, `--lab`, `--lab-strong`, `--lab-soft`, `--on-lab`,
  `--ok`, `--ok-soft`, `--bad`, `--bad-soft`, `--warn`, `--sun`, `--ma`, `--pc`, `--svt`).
- **Notations françaises** : virgule décimale ; « × » et « : » (ou « ÷ ») ; coordonnées
  « A(2 ; −1) » ; segment [AB], droite (AB), demi-droite [AB) ; longueur AB ; angle
  $\widehat{xOy}$ ; unités cm, cm², cm³, degrés (°).
- **Honnêteté** : une valeur affichée vient d'un calcul testé ; une mesure arrondie est
  annoncée comme telle (« environ », « ≈ »).
- **Sans réseau** : aucune ressource externe, aucune nouvelle dépendance npm.
- **Taille** : chaque composant reste sous 400 lignes ; le style va dans
  `src/components/maths/nombres.css` ou `geometrie.css`.

## 3. Contrat : nombres et calculs (6e)

### `droite-graduee` (en ligne)

`{ min, max, pas, valeur, zoomMax = 2, cibles = [] }` : nombres ; `cibles` est une liste de
nombres marqués en jaune. Point déplaçable accroché aux graduations ; « Zoomer ×10 »
découpe l'intervalle courant en dixièmes de pas ; « Revenir ». `min` peut être négatif
(nombres relatifs).

### `tableau-numeration` (en ligne)

`{ nombre }` : texte (« 23,817 »), positif, moins de 10 000, au plus 3 décimales. Chiffre de
chaque rang, fraction décimale, décomposition.

### `operation-posee`

`{ operation, a, b, modifiable = true, pasAPas = true }`

- `operation` : `'addition'`, `'soustraction'` ou `'multiplication'` ;
- `a`, `b` : textes, nombres décimaux positifs écrits à la française (« 125,7 »), au plus
  3 décimales, moins de 1 000 000 ; pour la soustraction, `a ≥ b` (sinon un message le dit) ;
- addition et soustraction : colonnes alignées sur la virgule, zéros de complément affichés
  en gris, retenues au-dessus ; la soustraction utilise la méthode par compensation (on
  ajoute dix au chiffre du haut et une retenue au chiffre suivant du bas) ;
- multiplication : on multiplie sans tenir compte des virgules (produits partiels décalés),
  puis on place la virgule du produit (nombre total de chiffres après la virgule des deux
  facteurs) ;
- `pasAPas` : bouton « Étape suivante » qui révèle le résultat colonne par colonne, de
  droite à gauche, avec une phrase par étape (« 7 + 5 = 12 : j'écris 2 et je retiens 1 ») ;
  bouton « Tout afficher » ;
- `modifiable` : deux champs pour changer `a` et `b`.

Calculs : `src/lib/maths/operations.js` (`poserAddition`, `poserSoustraction`,
`poserMultiplication`), exacts (entiers mis à l'échelle, pas de flottants).

### `division-posee`

`{ dividende, diviseur, decimales = 0, modifiable = true, pasAPas = true }`

- `dividende` : texte, décimal positif (au plus 3 décimales) ; `diviseur` : texte, entier de
  1 à 999, ou décimal (au plus 2 décimales) ;
- diviseur décimal : première étape « on multiplie le dividende et le diviseur par 10 (ou
  100) pour que le diviseur soit entier » ;
- `decimales` : nombre de chiffres du quotient après la virgule (0 = division euclidienne,
  avec l'égalité « dividende = diviseur × quotient + reste » et « reste < diviseur ») ; si la
  division ne s'arrête pas, le quotient est annoncé comme valeur approchée par défaut ;
- disposition française (potence) : dividende à gauche, diviseur en haut à droite, quotient
  sous le diviseur, soustractions et restes successifs ; pas à pas.

Calculs : `poserDivision(dividende, diviseur, decimales)` dans `src/lib/maths/operations.js`.

### `aire-multiplication`

`{ a, b, modifiable = true }` : textes, décimaux de 0,1 à 3 par pas de 0,1. Rectangle de
côtés `a` et `b` sur un quadrillage où l'unité est un carré partagé en 10 × 10 ; décompte
des carrés unités, des bandes (dixièmes) et des petits carrés (centièmes) ; produit
`a × b`. Curseurs ou boutons + / − pour `a` et `b`.

Calculs : `decomposerAire(a, b)` dans `src/lib/maths/operations.js`.

### `arbre-calcul`

`{ expression, modifiable = true }` : texte, par exemple `'3 + 4 × (5 − 2)'`. Opérateurs
`+ − × :` (« ÷ », « * », « / » et « - » acceptés à la saisie), parenthèses, nombres
décimaux à virgule. Affiche le calcul pas à pas selon les priorités (parenthèses, puis
× et : de gauche à droite, puis + et − de gauche à droite), en surlignant l'opération
effectuée à chaque étape, et l'arbre de calcul en SVG. Erreur de saisie : message clair,
pas de plantage.

Calculs : `src/lib/maths/expression.js` (`analyserExpression`, `etapesDeCalcul`,
`valeurExpression`), en fractions exactes ; un quotient qui ne tombe pas juste est affiché
« ≈ » avec trois décimales.

### `proportionnalite`

`{ grandeurs, valeurs, modifiable = true, graphique = true }`

- `grandeurs` : `{ x: 'Nombre de cahiers', y: 'Prix (F CFA)' }` ;
- `valeurs` : liste de couples `[x, y]` (nombres) ;
- tableau à deux lignes, quotients y : x de chaque colonne, verdict (« tableau de
  proportionnalité, coefficient 150 » ou « pas proportionnel : les quotients diffèrent »),
  flèche « × coefficient » ; graphique : points dans un repère, alignés avec l'origine
  quand il y a proportionnalité ; `modifiable` : les cases sont des champs.

Calculs : `src/lib/maths/proportionnalite.js` (`quotients`, `estProportionnel`,
`coefficient`, `quatriemeProportionnelle`, `appliquerPourcentage`).

### `repere-plan`

`{ xmin = -5, xmax = 5, ymin = -5, ymax = 5, points = [], deplacables = true, pas = 1, cible = null }`

- `points` : `[{ nom: 'A', x: 2, y: -1 }]` ;
- quadrillage, axes gradués, origine O, axes nommés (abscisses, ordonnées) ; coordonnées
  écrites « A(2 ; −1) » ; points déplaçables accrochés au `pas` (1 ou 0,5) ;
- `cible` : `{ nom, x, y }`, point que l'élève doit placer, avec « Bien placé ! » ou une
  aide (« ton point a pour abscisse … »).

Calculs : `src/lib/maths/repere.js` (`ecrireCoordonnees`, `accrocher`, `quadrant`).

## 4. Contrat : géométrie (6e)

Repère de la planche : centimètres, origine en bas à gauche, x de 0 à 12, y de 0 à 8. Les
points se déplacent par pas de 0,5 cm (glisser ou flèches). Longueurs arrondies au
millimètre, angles au degré, avec « environ » quand l'arrondi change la valeur.

### `planche-geometrie`

`{ scene, points, options, grille = true, mesures = true }`

- `points` (facultatif) : positions initiales, `{ A: [2, 2], B: [8, 3] }` ;
- `options` (facultatif) : choix de départ des boutons de la scène, `{ forme: 'losange' }` ;
- `scene` :
  - `'droites'` : points A, B, C ; boutons pour tracer la droite (AB), le segment [AB] ou la
    demi-droite [AB) ; dit si C appartient à l'objet tracé et si A, B, C sont alignés ;
    longueur AB ;
  - `'cercle'` : centre O, point A (rayon OA), point M ; diamètre [AB], une corde ; dit si
    M est sur, à l'intérieur ou à l'extérieur du cercle (comparaison de OM et OA) ; périmètre
    du cercle et aire du disque avec π ≈ 3,14 (au programme de 6e au Sénégal) ;
  - `'perpendiculaires'` : droite (d) passant par A et B, point M ; trace la perpendiculaire
    et la parallèle à (d) passant par M ; codage de l'angle droit ;
  - `'mediatrice'` : segment [AB], son milieu I et sa médiatrice (Δ) codée ; point M : dit si
    MA = MB (M sur la médiatrice) ;
  - `'paralleles'` : droites (d₁) = (AB) et (d₂) = (CD) ; dit si elles sont parallèles,
    perpendiculaires ou seulement sécantes (angle entre elles) ;
  - `'symetrie'` : axe (Δ) passant par deux points, triangle ABC ; trace A′B′C′, symétrique
    par rapport à (Δ), les segments [AA′] codés (perpendiculaires à l'axe, milieu sur
    l'axe), et compare les longueurs ;
  - `'angle'` : sommet O, points A et B sur les côtés ; mesure en degrés, nature (nul,
    aigu, droit, obtus, plat), bissectrice à la demande, rapporteur dessiné ;
  - `'triangle'` : points A, B, C ; longueurs, angles, périmètre, nature (quelconque,
    isocèle en …, équilatéral, rectangle en …, rectangle isocèle) avec tolérance
    (0,05 cm, 0,5°) ;
  - `'quadrilatere'` : points A, B, C, D ; côtés, angles, diagonales, nature (quelconque,
    trapèze, parallélogramme, rectangle, losange, carré) ;
  - `'aire'` : rectangle, carré, triangle rectangle ou disque sur le quadrillage en cm, coin
    (ou point du cercle) déplaçable ; aire en cm² (formule avec les valeurs, π ≈ 3,14 pour
    le disque) et périmètre en cm ;
  - 5e (`src/components/maths/planche/scenes-5e.jsx`) :
    - `'symetrie-centrale'` : centre O et triangle ABC déplaçables ; image A′B′C′, segments
      [AA′] codés (O milieu), longueurs et angles comparés, (AB) // (A′B′) ;
    - `'angles-paralleles'` : droites (d₁) = (AB), (d₂) = (CD) et sécante (Δ) = (EF) ; choix
      de la paire (alternes-internes, correspondants, alternes-externes), les deux angles
      marqués et mesurés en I et J ; dit s'ils sont égaux (droites parallèles) ou non ;
    - `'parallelogramme'` : A, B, C déplaçables, D = A + C − B ; option `forme`
      (parallélogramme, rectangle, losange, carré) qui contraint C ; diagonales et centre I
      codés ; propriétés de la forme choisie et mesures (côtés, demi-diagonales, angles).

Calculs : `src/lib/maths/geometrie.js` (distances, milieu, angle en degrés, alignement,
projeté orthogonal, symétrique par rapport à une droite, parallélisme et perpendicularité,
nature d'un triangle et d'un quadrilatère, aire d'un polygone, position par rapport à un
cercle).

### `solides`

`{ solide = 'cube', dimensions = { longueur: 3, largeur: 3, hauteur: 3 }, patron = true, volume = false }`

- `solide` : `'cube'` ou `'pave'` (pavé droit) ; dimensions en cm ;
- vue en perspective calculée (rotation au doigt, à la souris ou aux flèches ; arêtes
  cachées en pointillés), compte des faces, arêtes et sommets, face sélectionnée en
  surbrillance ;
- `patron` : bouton « Déplier » qui montre un patron (en croix) avec ses dimensions ;
- `volume` : affiche « V = longueur × largeur × hauteur » avec les valeurs.

Calculs : `src/lib/maths/solides.js` (sommets, arêtes, faces, rotation, projection,
arêtes cachées, patron).

### `sphere-reperage`

`{ points = [], deplacable = true, vue = 'globe' }`

- `points` : `[{ nom: 'P', lat: 15, lon: -17 }]` (degrés ; latitude positive au nord,
  longitude positive à l'est) ;
- globe en projection orthographique (rotation au doigt et aux flèches), parallèles et
  méridiens tous les 15°, équateur et méridien de Greenwich mis en évidence, aucun contour
  de continent (pas de données cartographiques embarquées) ;
- `vue = 'carte'` ou bouton « Carte » : planisphère en quadrillage (projection
  équirectangulaire), utile sur les petits écrans ;
- coordonnées écrites « 15° N ; 17° O ».

Calculs : `src/lib/maths/sphere.js` (`projeterOrthographique`, `ecrireLatLon`,
`normaliserLongitude`).

## 5. Associations prévues en 6e

| Chapitre | Visualisations |
|---|---|
| A1 Nombres décimaux arithmétiques | `tableau-numeration`, `droite-graduee` |
| A2 Addition | `operation-posee` (addition) |
| A3 Soustraction | `operation-posee` (soustraction) |
| A4 Rangement | `droite-graduee` (avec `cibles`), `tableau-numeration` |
| A5 Multiplication | `aire-multiplication`, `operation-posee` (multiplication) |
| A6 Division | `division-posee` |
| A7 Organisation d'un calcul | `arbre-calcul` |
| A8 Proportionnalité | `proportionnalite` |
| A9 Nombres décimaux relatifs | `droite-graduee` (graduations négatives), `repere-plan` |
| A10 Repérage sur la droite et le plan | `droite-graduee`, `repere-plan` |
| G1 Introduction à la géométrie | `planche-geometrie` (`droites`) |
| G2 Le cercle | `planche-geometrie` (`cercle`) |
| G3 Perpendiculaires et parallèles | `planche-geometrie` (`perpendiculaires`, `paralleles`, `mediatrice`) |
| G4 Symétrie orthogonale | `planche-geometrie` (`symetrie`) |
| G5 Angles | `planche-geometrie` (`angle`) |
| G6 Polygones | `planche-geometrie` (`triangle`, `quadrilatere`) |
| G7 Aires | `planche-geometrie` (`aire`, avec le disque) |
| G8 Géométrie dans l'espace | `solides` |
| G9 Repérage sur la sphère | `sphere-reperage` |

## 5 bis. Ajouts de la 5e

- `diviseurs` : `{ mode = 'diviseurs' | 'crible', nombre = 36 }`. Diviseurs d'un entier de 1
  à 1 000 par paires (jetons rangés en rectangle), nombre premier ou non, critères de
  divisibilité par 2, 3, 4, 5, 9 et 10 avec leur raison ; crible d'Ératosthène jusqu'à 100,
  multiples de 2, 3, 5 puis 7 barrés dans l'ordre. Calculs : `src/lib/maths/arithmetique.js`.
- `fractions` : `{ mode, a = [n, d], b = [n, d], modes }` avec `mode` parmi `simplifier`,
  `comparer`, `additionner`, `soustraire`, `multiplier`. Barres partagées en parts égales
  (jusqu'à 3 unités), carré unité pour le produit, calcul écrit pas à pas. Calculs :
  `src/lib/maths/arithmetique.js`.
- `arbre-calcul` accepte les puissances (exposant entier naturel de 0 à 12, écrit « 3² »
  ou « 3^2 ») : priorité après les parenthèses, avant × et :. Une base négative doit être
  entre parenthèses ((−2)², et non −2²).
- `prisme-cylindre` : `{ solide = 'prisme' | 'cylindre', dimensions, patron = true }`.
- `cone-pyramide` (3e) : `{ vue = 'solide' | 'patron' | 'section', solide = 'cone' | 'carree' | 'hexa', base, h, k, choixSolide = true }`. Longueurs en cm ; calculs partagés avec l'atelier `bougies-3e`.
  Prisme droit à base triangle rectangle (a, b, h) ou cylindre (r, h) en perspective
  cavalière, patron, aire de la base, aire latérale et volume avec les valeurs (π ≈ 3,14).
  Calculs : `src/lib/maths/solides.js` (`prismeTriangle`, `cylindre`). Le cylindre n'est
  pas au programme de 5e (page ADEM « Géométrie dans l'espace ») : il servira plus tard.

## 6. Plus tard (4e à Terminale)

Même moteur, nouvelles familles ajoutées au contrat quand le programme vérifié les
demande : transformations, vecteurs, tableaux de valeurs et courbes de
fonctions (curseurs de paramètres, tangentes), statistiques, probabilités, suites,
trigonométrie, nombres complexes. Chaque ajout suit les règles de la section 2 et ajoute
ses calculs testés dans `src/lib/maths`.

## 7. Mesures sur téléphone

À chaque lot : captures à 390 px de large (Chromium, profil Pixel), aucun débordement,
aucune erreur de console, interactions au clavier vérifiées par les tests de bout en bout
(`tests/e2e/chapitre.spec.js`). Le poids JavaScript d'une page de chapitre est relevé au
build (`next build`) ; une visualisation n'est chargée que si le chapitre l'utilise.
