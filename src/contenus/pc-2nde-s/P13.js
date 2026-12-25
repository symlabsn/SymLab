// Physique Seconde S, P13 : propagation rectiligne de la lumière. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P13', {
  source: physique('chapitre sur la propagation de la lumière'),
  objectifs: T`
Distinguer sources et récepteurs de lumière, milieux transparents, translucides et opaques.
Énoncer le principe de propagation rectiligne et l’utiliser dans des constructions.
Utiliser la vitesse de la lumière et l’année-lumière.
Expliquer la formation des ombres, de la pénombre et des éclipses.
Expliquer le fonctionnement d’une chambre noire.`,
  prerequis: T`
Théorème de Thalès (3e).
Sources de lumière, ombres (collège).
Puissances de 10 et vitesse (chapitre P8).`,
  cours: T`
## 1. Sources et récepteurs de lumière
On voit un objet si la lumière qui vient de lui **pénètre dans l’œil**.

- **Source primaire** : elle produit la lumière qu’elle émet : Soleil, étoiles, flamme, lampe allumée, ver luisant.
- **Source secondaire** (objet diffusant) : elle renvoie dans toutes les directions la lumière qu’elle reçoit : Lune, planètes, mur, feuille de papier.
- **Récepteur** : il est sensible à la lumière : œil, photopile, photorésistance, capteur d’un appareil photo, chlorophylle des feuilles.

Une source est **ponctuelle** si elle est très petite ou très éloignée, **étendue** sinon.

## 2. Milieux de propagation
- **Transparent** : on voit nettement les objets à travers (air, eau claire, verre).
- **Translucide** : la lumière passe, mais on ne distingue pas les objets (papier calque, verre dépoli).
- **Opaque** : la lumière ne passe pas (bois, métal).

La lumière se propage aussi dans le **vide** : c’est ainsi que nous parvient la lumière du Soleil. Un milieu est **homogène** s’il a les mêmes propriétés en tous ses points.

## 3. Principe de propagation rectiligne
**Expérience.** On regarde une flamme à travers trois écrans percés chacun d’un petit trou. On ne la voit que si les trois trous sont **alignés**.

**Principe.** Dans un milieu **transparent et homogène**, la lumière se propage en **ligne droite**.

- Un **rayon lumineux** est une droite orientée qui représente le trajet de la lumière. C’est un modèle : on ne peut pas isoler un seul rayon.
- Un **faisceau** est un ensemble de rayons : **divergent**, **convergent** ou **parallèle** (cylindrique).

Si le milieu n’est pas homogène, la lumière peut suivre une courbe : au-dessus d’une route très chaude, l’air n’a pas la même température partout et l’on croit voir une flaque d’eau. C’est un **mirage**.

## 4. Vitesse de la lumière
Dans le vide, la lumière se propage à la vitesse (ou célérité)

$$c \approx 3{,}00 \times 10^8 \text{ m/s}$$

soit 300 000 km/s. C’est la plus grande vitesse possible. Dans l’air, la valeur est presque la même ; dans l’eau, environ $2{,}25 \times 10^8$ m/s ; dans le verre, environ $2 \times 10^8$ m/s.

**L’année-lumière.** C’est une unité de **distance** : la distance parcourue par la lumière dans le vide en une année.

$$d = c \times t = 3 \times 10^8 \times 365{,}25 \times 24 \times 3600 \approx 9{,}5 \times 10^{15}$$

Donc 1 a.l. vaut environ $9{,}5 \times 10^{15}$ m, près de dix mille milliards de kilomètres.

Quand on observe une étoile située à 100 a.l., on la voit telle qu’elle était il y a 100 ans.

## 5. Ombres et pénombre
**Source ponctuelle.** Un objet opaque arrête une partie de la lumière. Derrière lui, la région non éclairée est le **cône d’ombre** ; la partie non éclairée de l’objet est l’**ombre propre** ; la tache sombre sur l’écran est l’**ombre portée**, aux bords nets.

[[ombre]]

D’après le théorème de Thalès, si l’objet est à la distance $d$ de la source et l’écran à la distance $D$ :

$$\frac{\text{taille de l’ombre}}{\text{taille de l’objet}} = \frac Dd$$

**Source étendue.** Autour de l’ombre apparaît une zone plus claire, la **pénombre** : elle ne reçoit la lumière que d’une partie de la source. Les bords sont flous.

[[penombre]]

## 6. Les éclipses
**Éclipse de Soleil.** La **Lune** passe entre le Soleil et la Terre : son ombre balaie une petite zone de la Terre, où l’éclipse est **totale** ; dans la pénombre, elle est **partielle**. Elle a lieu à la **nouvelle lune**, pendant le jour.

**Éclipse de Lune.** La **Lune** passe dans le cône d’ombre de la **Terre**. Elle a lieu à la **pleine lune**, la nuit, et elle est visible de tous les lieux où la Lune est levée.

[[eclipse]]

Il n’y a pas d’éclipse chaque mois, car l’orbite de la Lune est inclinée d’environ 5° par rapport au plan de l’orbite de la Terre.

> **Ne jamais regarder le Soleil directement**, même pendant une éclipse : la rétine est brûlée sans douleur et la perte de vision est définitive. Il faut des lunettes spéciales certifiées ou une projection sur un écran.

## 7. La chambre noire
Une **chambre noire** est une boîte fermée, percée d’un petit trou (le sténopé) et munie en face d’un écran translucide. On y voit une image **renversée** des objets éclairés : chaque point de l’objet envoie par le trou un fin pinceau de lumière.

[[chambre]]

Thalès donne $\dfrac{A'B'}{AB} = \dfrac{OA'}{OA}$. Si le trou est trop grand, l’image est plus lumineuse mais **floue** ; s’il est très petit, elle est nette mais sombre.

## 8. Erreurs fréquentes
- Dire que l’année-lumière est une durée.
- Croire que l’œil émet de la lumière : il la reçoit.
- Confondre les deux éclipses : le nom donne l’astre qui **disparaît** à nos yeux.`,
  figures: {
    ombre: { titre: 'Source ponctuelle : l’ombre portée a des bords nets.', vue: [-0.6, 10, -3, 3], l: 440, objets: [['poly', [[4, 1], [9, 2.25], [9, -2.25], [4, -1]], { f: 'g', c: null }], ['seg', 9, -2.9, 9, 2.9, { e: 3 }], ['seg', 9, -2.25, 9, 2.25, { e: 6 }], ['seg', 0, 0, 9, 2.25, { c: 'o' }], ['seg', 0, 0, 9, -2.25, { c: 'o' }], ['ell', 4, 0, 0.18, 1, { f: 'b', c: 'b' }], ['pt', 0, 0, 'S', 's', { c: 'o' }], ['txt', 4, 1.5, 'objet', { c: 'b', s: 13 }], ['txt', 6.6, 0, 'cône d’ombre', { s: 13 }], ['txt', 8.8, 2.65, 'écran', { s: 13, a: 'end' }]] },
    penombre: { titre: T`Source étendue $S_1S_2$ : une zone d’ombre entourée de pénombre.`, vue: [-0.8, 10.2, -3.3, 3.3], l: 440, objets: [['poly', [[4, 1], [9, 2.875], [9, -2.875], [4, -1]], { f: 'g', c: null, o: 0.8 }], ['poly', [[4, 1], [9, 1.625], [9, -1.625], [4, -1]], { f: '#8694A8', c: null, o: 0.8 }], ['seg', 0, -0.5, 9, 2.875, { c: 'o', e: 1.2 }], ['seg', 0, 0.5, 9, 1.625, { c: 'o', e: 1.2 }], ['seg', 0, 0.5, 9, -2.875, { c: 'o', e: 1.2 }], ['seg', 0, -0.5, 9, -1.625, { c: 'o', e: 1.2 }], ['seg', 0, -0.5, 0, 0.5, { c: 'o', e: 5 }], ['seg', 9, -3.2, 9, 3.2, { e: 3 }], ['ell', 4, 0, 0.18, 1, { f: 'b', c: 'b' }], ['txt', 0, 1, 'S_1', { c: 'o' }], ['txt', 0, -1, 'S_2', { c: 'o' }], ['txt', 7.4, 0, 'ombre', { s: 13 }], ['txt', 7.9, 1.95, 'pénombre', { s: 12 }]] },
    eclipse: { titre: 'Éclipse de Soleil, en haut ; éclipse de Lune, en bas (dessin sans échelle).', vue: [0, 14, 0, 8.4], l: 480, objets: [['cer', 1.4, 6.3, 1.2, { f: 'j', c: 'o', nom: 'Soleil', s: 12 }], ['poly', [[8, 6.75], [11.3, 6.42], [11.3, 6.18], [8, 5.85]], { f: '#8694A8', c: null }], ['cer', 8, 6.3, 0.45, { f: 'g', c: 'n' }], ['txt', 8, 7.2, 'Lune', { s: 13 }], ['cer', 12.2, 6.3, 0.95, { f: 'b', c: 'b', nom: 'Terre', s: 13 }], ['seg', 1.4, 7.5, 8, 6.75, { c: 'o', e: 1 }], ['seg', 1.4, 5.1, 8, 5.85, { c: 'o', e: 1 }], ['cer', 1.4, 2, 1.2, { f: 'j', c: 'o', nom: 'Soleil', s: 12 }], ['poly', [[8, 2.95], [13.6, 2.8], [13.6, 1.2], [8, 1.05]], { f: '#8694A8', c: null }], ['cer', 8, 2, 0.95, { f: 'b', c: 'b', nom: 'Terre', s: 13 }], ['cer', 11.9, 2, 0.45, { f: 'r', c: 'n' }], ['txt', 11.9, 3.2, 'Lune', { s: 13 }], ['seg', 1.4, 3.2, 8, 2.95, { c: 'o', e: 1 }], ['seg', 1.4, 0.8, 8, 1.05, { c: 'o', e: 1 }]] },
    chambre: { titre: T`Chambre noire : l’image $A'B'$ est renversée.`, vue: [-0.6, 10.4, -2, 3], l: 440, objets: [['vec', 0.6, 0, 0.6, 2.4, '', { c: 'v', e: 3 }], ['txt', 0.6, -0.4, 'A', { c: 'v' }], ['txt', 0.6, 2.8, 'B', { c: 'v' }], ['poly', [[6, 0.08], [6, 1.5], [9.4, 1.5]], { ouvert: true, e: 3 }], ['poly', [[6, -0.08], [6, -1.7], [9.4, -1.7]], { ouvert: true, e: 3 }], ['seg', 9.4, -1.7, 9.4, 1.5, { c: 'b', e: 3 }], ['seg', 0.6, 0, 9.4, 0, { c: 'o', e: 1.4 }], ['seg', 0.6, 2.4, 9.4, -1.51, { c: 'o', e: 1.4 }], ['vec', 9.4, 0, 9.4, -1.51, '', { c: 'v', e: 3 }], ['txt', 9.9, 0.05, 'A′', { c: 'v' }], ['txt', 9.9, -1.5, 'B′', { c: 'v' }], ['txt', 5.7, 0.55, 'O', { s: 14 }]] },
  },
  essentiel: [
    ['p', 'Propagation rectiligne', 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite.'],
    ['f', 'Vitesse de la lumière', T`$c \approx 3 \times 10^8$ m/s dans le vide.`],
    ['d', 'Année-lumière', T`Distance parcourue par la lumière dans le vide en un an : environ $9{,}5 \times 10^{15}$ m.`],
    ['v', 'Ombre et pénombre', 'Ombre : aucune lumière de la source. Pénombre : lumière d’une partie de la source.'],
    ['p', 'Éclipses', 'Éclipse de Soleil : la Lune est entre le Soleil et la Terre. Éclipse de Lune : la Terre est entre le Soleil et la Lune.'],
  ],
  exemples: [
    X('Combien de temps met la lumière du Soleil ?', T`La Terre est à $1{,}5 \times 10^{8}$ km du Soleil. Calculer la durée du trajet de la lumière.`,
      T`$d = 1{,}5 \times 10^{11}$ m. ¶ $t = \dfrac{d}{c} = \dfrac{1{,}5 \times 10^{11}}{3 \times 10^8} = 500$ s. ¶ $500 = 8 \times 60 + 20$.`,
      'La lumière met 500 s, soit 8 min 20 s.'),
    X('Taille d’une ombre', T`Une lampe très petite est à 80 cm d’un disque de 15 cm de diamètre. Un écran parallèle au disque est à 2 m de la lampe. Calculer le diamètre de l’ombre.`,
      T`Théorème de Thalès : $\dfrac{D_{\text{ombre}}}{15} = \dfrac{200}{80} = 2{,}5$. ¶ $D_{\text{ombre}} = 15 \times 2{,}5 = 37{,}5$ cm.`,
      'L’ombre portée a un diamètre de 37,5 cm.'),
    X('Mesurer la hauteur d’un baobab', T`Un baobab est à 24 m du trou d’une chambre noire de profondeur 20 cm. Son image mesure 15 cm. Quelle est sa hauteur ?`,
      T`$\dfrac{AB}{A'B'} = \dfrac{OA}{OA'} = \dfrac{24}{0{,}20} = 120$. ¶ $AB = 0{,}15 \times 120 = 18$ m.`,
      'Le baobab mesure 18 m.'),
  ],
  exercices: [
    C(1, 'Laquelle de ces sources est une source primaire ?', T`la Lune ¶ un miroir ¶ une braise ¶ un mur blanc`, 2, 'La braise produit sa propre lumière. ¶ Les autres renvoient la lumière qu’ils reçoivent.'),
    N(1, T`La Lune est à 384 000 km de la Terre. Quelle durée, en secondes, met la lumière pour venir de la Lune ?`, 1.28, T`$t = \dfrac{384000}{300000} = 1{,}28$ s.`, { unite: 's', calc: () => 384000 / 300000, tol: 1e-9 }),
    C(1, 'L’année-lumière est :', T`une durée ¶ une distance ¶ une vitesse ¶ une énergie`, 1, 'C’est la distance parcourue par la lumière en un an.'),
    N(1, 'À quelle distance, en mètres, d’une lampe ponctuelle faut-il placer une balle de 6 cm de diamètre pour que son ombre sur un mur situé à 3 m de la lampe ait un diamètre de 30 cm ?', 0.6, T`$\dfrac{30}{6} = 5 = \dfrac{3}{d}$. ¶ $d = \dfrac35 = 0{,}6$ m.`, { unite: 'm', calc: () => 3 / (30 / 6) }),
    C(2, 'Pendant une éclipse totale de Lune, un observateur placé sur la Lune verrait :', T`une éclipse de Soleil par la Terre ¶ une éclipse de Terre ¶ le Soleil entier ¶ la Terre éclairée de face`, 0, 'La Terre est entre le Soleil et la Lune : vue de la Lune, elle cache le Soleil.'),
    N(2, T`Un signal laser envoyé vers un satellite revient 0,24 s plus tard. À quelle distance est le satellite, en kilomètres ?`, 36000, T`La lumière fait l’aller-retour : $2d = 300000 \times 0{,}24 = 72000$ km. ¶ $d = \dfrac{72000}{2} = 36000$ km.`, { unite: 'km', calc: () => (300000 * 0.24) / 2, tol: 1e-6 }),
    L(2, T`À midi, un élève de 1,70 m a une ombre de 0,85 m sur un sol horizontal. Au même moment, l’ombre d’un minaret mesure 14 m.

1. Pourquoi peut-on considérer que les rayons du Soleil sont parallèles ?
2. Calculer la hauteur du minaret.
3. Vers 17 h, les ombres sont plus longues. Pourquoi ? Le résultat aurait-il changé ?`,
      T`Le Soleil est **très éloigné** : les rayons qui arrivent en deux points voisins ont presque la même direction. ¶ Les triangles sont semblables : $\dfrac{h}{14} = \dfrac{1{,}70}{0{,}85} = 2$, donc $h =$ **28 m**. ¶ Le Soleil est plus **bas** sur l’horizon. Les deux ombres s’allongent dans le même rapport : on trouverait **la même hauteur**.`),
    L(2, T`Un disque opaque de rayon 4 cm est placé à 1 m d’une source circulaire de rayon 2 cm, parallèlement à elle. Un écran est à 3 m de la source.

1. Montrer que le rayon de l’ombre est 8 cm.
2. Montrer que le rayon extérieur de la pénombre est 16 cm.
3. Décrire ce que l’on voit sur l’écran.`,
      T`Le rayon issu du bord de la source ($+2$ cm) qui frôle le bord du disque du même côté ($+4$ cm) monte de 2 cm par mètre : à 3 m, il est à $2 + 3 \times 2 =$ **8 cm** de l’axe. ¶ Celui issu du bord opposé ($-2$ cm) monte de 6 cm par mètre : à 3 m, il est à $-2 + 3 \times 6 =$ **16 cm**. ¶ Un **disque noir de rayon 8 cm**, entouré d’une couronne de plus en plus claire jusqu’à 16 cm, puis l’écran éclairé.`),
    N(2, T`Une étoile est située à $4{,}1 \times 10^{16}$ m de la Terre. Exprimer cette distance en années-lumière, au dixième ($1$ a.l. $= 9{,}5 \times 10^{15}$ m).`, 4.3, T`$\dfrac{4{,}1 \times 10^{16}}{9{,}5 \times 10^{15}} \approx 4{,}3$ a.l.`, { unite: 'a.l.', tol: 0.05, calc: () => 4.1e16 / 9.5e15 }),
    L(3, T`**Pourquoi des éclipses totales de Soleil ?** On donne : diamètre du Soleil $1{,}39 \times 10^6$ km, distance Terre–Soleil $1{,}50 \times 10^8$ km, diamètre de la Lune 3 480 km. La distance Terre–Lune varie de 356 000 km à 407 000 km.

1. Le diamètre apparent d’un astre est, en radians, le quotient de son diamètre par sa distance. Calculer celui du Soleil.
2. Calculer les diamètres apparents extrêmes de la Lune.
3. Expliquer pourquoi certaines éclipses sont totales et d’autres annulaires (un anneau de Soleil reste visible).`,
      T`$\dfrac{1{,}39 \times 10^6}{1{,}50 \times 10^8} \approx$ **$9{,}27 \times 10^{-3}$ rad**. ¶ Lune proche : $\dfrac{3480}{356000} \approx$ **$9{,}78 \times 10^{-3}$ rad** ; Lune éloignée : $\dfrac{3480}{407000} \approx$ **$8{,}55 \times 10^{-3}$ rad**. ¶ Quand la Lune est proche, elle paraît **plus grande** que le Soleil et le cache entièrement : éclipse totale. Quand elle est loin, elle paraît plus petite : il reste un **anneau** lumineux.`),
    L(3, T`**Chambre noire et netteté.** Une chambre noire a une profondeur de 25 cm et un trou circulaire de 2 mm de diamètre. Un point lumineux est placé à 1 m du trou.

1. Calculer le diamètre de la tache formée sur l’écran.
2. Que devient ce diamètre si le point est très éloigné ?
3. Deux points lumineux à 1 m du trou sont distants de 8 mm. Leurs taches se recouvrent-elles ?
4. Comment peut-on améliorer la netteté ? Quel est l’inconvénient ?`,
      T`Thalès, depuis le point lumineux : $\dfrac{D}{2} = \dfrac{1 + 0{,}25}{1} = 1{,}25$, donc $D =$ **2,5 mm**. ¶ Les rayons arrivent parallèles : la tache a le diamètre du trou, **2 mm**. ¶ Les centres des taches sont distants de $8 \times \dfrac{0{,}25}{1} = 2$ mm, moins que 2,5 mm : **elles se recouvrent**, on ne distingue pas bien les deux points. ¶ On prend un trou **plus petit** ; l’image est alors **plus sombre**. Une lentille permet d’avoir une image nette et lumineuse à la fois.`),
  ],
  questions: [
    V('Pourquoi voit-on le trajet d’un laser dans un nuage de poussière et pas dans l’air pur ?', 'Les grains de poussière diffusent la lumière vers notre œil. Dans l’air pur, la lumière du laser ne se dirige pas vers nous.'),
    V('Pourquoi dit-on que regarder loin dans le ciel, c’est regarder dans le passé ?', 'La lumière met longtemps à nous parvenir : elle nous montre l’astre au moment où elle est partie.'),
    V('Pourquoi l’ombre d’une main éclairée par une longue lampe tubulaire est-elle floue ?', 'La source est étendue : il y a une grande zone de pénombre.'),
    V('Pourquoi entend-on le tonnerre après avoir vu l’éclair ?', 'La lumière arrive presque instantanément, alors que le son parcourt environ 340 m par seconde : 3 s de décalage correspondent à environ 1 km.'),
  ],
  quiz: [
    Q('Dans le vide, la vitesse de la lumière est :', T`340 m/s ¶ 300 000 m/s ¶ 300 000 km/s ¶ infinie`, 2, T`$3 \times 10^8$ m/s.`),
    Q('Le verre dépoli est :', T`transparent ¶ translucide ¶ opaque ¶ une source primaire`, 1, 'La lumière passe, mais on ne distingue pas les objets.'),
    Q('Une éclipse de Soleil a lieu :', T`à la pleine lune ¶ à la nouvelle lune ¶ au premier quartier ¶ chaque mois`, 1, 'La Lune est entre le Soleil et la Terre.'),
    Q('Dans une chambre noire, l’image est :', T`droite ¶ renversée ¶ toujours plus grande que l’objet ¶ invisible`, 1, 'Les rayons se croisent au niveau du trou.'),
    Q('Avec une source ponctuelle, on observe derrière un objet opaque :', T`une ombre et une pénombre ¶ une ombre aux bords nets ¶ seulement une pénombre ¶ aucune ombre`, 1, 'La pénombre n’existe qu’avec une source étendue.'),
  ],
  controles: [
    ['année-lumière', () => [3e8 * 365.25 * 24 * 3600, 9.5e15, 0.05e15]],
    ['image de la figure', () => [(-2.4 * 3.4) / 5.4, -1.51, 0.005]],
  ],
});
