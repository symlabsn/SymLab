// SVT Première S, L16 : la carte géologique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

const pli = (dy, x0 = 0, x1 = 12) => Array.from({ length: 49 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 48; return [x, dy + 1.1 * Math.sin((Math.PI * x) / 6)]; });
const couche = (a, b, f) => ['poly', [...pli(a), ...pli(b).reverse()], { f, c: '#475569' }];

export default chapitre('svt-1ere-s:L16', {
  source: programme('Première S2', 'thème 6, cartes et documents géologiques'),
  objectifs: T`
Lire une carte topographique et une carte géologique.
Utiliser la légende, les contours, les failles et les pendages.
Réaliser une coupe géologique simple.
Reconnaître un pli, une faille et une discordance.`,
  prerequis: T`
Échelle d’une carte et altitude (géographie).
Trigonométrie du triangle rectangle (maths).
Géologie : objet et méthodes (leçon L15).`,
  cours: T`
## 1. Rappel : la carte topographique
Elle représente le relief par des **courbes de niveau** : chacune joint les points de même altitude. L’**équidistance** est la différence d’altitude entre deux courbes voisines. Des courbes serrées indiquent une forte pente.

**Échelle** : $\dfrac{1}{50\,000}$ signifie que 1 cm sur la carte vaut 50 000 cm, soit **500 m** sur le terrain.

## 2. La carte géologique
**Définition.** Une **carte géologique** représente, sur un fond topographique, les roches qui **affleurent** ou qui se trouvent juste sous le sol.

[[carte]]

| Élément | Signification |
|---|---|
| Couleur et notation | âge de la couche (roches sédimentaires) ou nature (roches magmatiques) |
| Trait fin | **contour géologique** : limite entre deux terrains |
| Trait épais | **faille** |
| Signe en T | direction et sens du **pendage** (inclinaison) de la couche |
| Légende | colonne des terrains, du **plus récent en haut** au plus ancien en bas |

Quelques notations : **q** Quaternaire, **m** Miocène, **e** Paléocène et Éocène, **c** Crétacé, **j** Jurassique, **γ** (gamma) granite, **β** (bêta) basalte.

## 3. Relier contours et relief
| Position des couches | Aspect sur la carte |
|---|---|
| **Horizontales** | les contours géologiques **suivent** les courbes de niveau |
| **Verticales** | contours **rectilignes**, qui coupent les courbes de niveau |
| **Inclinées** | contours en **V** dans les vallées ; la pointe du V indique le sens du pendage (cas habituel) |

## 4. Réaliser une coupe géologique
La **coupe** représente ce que l’on verrait si l’on ouvrait le sol le long d’un trait AB.

1. Poser une bande de papier sur AB ; relever les croisements avec les courbes de niveau et noter les altitudes.
2. Tracer le **profil topographique** sur du papier millimétré.
3. Reporter les **contours géologiques** et les pendages.
4. Dessiner les couches, de la plus récente à la plus ancienne, en gardant leur **épaisseur constante**.
5. Mettre titre, échelles, orientation et légende.

[[coupe]]

Quand l’échelle verticale est plus grande que l’échelle horizontale, les pentes paraissent plus fortes : on dit que le relief est **exagéré**.

## 5. Les structures à reconnaître
**a) Plis** : déformation souple.

[[plis]]

- **anticlinal** : bombé vers le haut ; après érosion, les couches **les plus anciennes** affleurent au **centre** ;
- **synclinal** : en creux ; les couches **les plus récentes** sont au centre.

**b) Failles** : cassures avec déplacement.

[[failles]]

- **faille normale** : le bloc situé au-dessus du plan de faille descend, le terrain s’**allonge** ;
- **faille inverse** : il monte, le terrain se **raccourcit** ;
- **décrochement** : déplacement horizontal.

**c) Discordance** : des couches horizontales reposent sur des couches plissées et érodées. Elle prouve une histoire : dépôt, plissement, érosion, nouveau dépôt.

## 6. Pendage et épaisseur
[[pendage]]

Si une couche affleure sur une largeur $L$ en terrain plat, avec un pendage $\alpha$, son épaisseur réelle est :

$$e = L \times \sin\alpha$$

## 7. À quoi sert une carte géologique ?
Chercher de l’**eau**, des **minerais**, du calcaire ; choisir le tracé d’une route ; prévoir les zones où le sol peut glisser. Au Sénégal, la carte d’ensemble est à $1/500\,000$, avec des cartes plus détaillées de l’est du pays et de la presqu’île du Cap-Vert.

## 8. Erreurs fréquentes
- Confondre contour géologique et courbe de niveau.
- Lire la légende à l’envers : le plus récent est en **haut**.
- Oublier que deux couches de même couleur peuvent être la même couche, repliée ou décalée par une faille.`,
  figures: {
    carte: { titre: 'Carte géologique simplifiée d’une colline (couches horizontales).', vue: [-0.6, 17.6, -0.6, 7.6], l: 500, objets: [['rect', 0, 0, 10, 7, { f: '#fde68a', c: 'n', e: 2 }], ['ell', 5, 3.5, 3.2, 2.15, { f: '#93c5fd', c: 'n' }], ['ell', 5, 3.5, 2.1, 1.35, { f: '#fdba74', c: 'n' }], ...[[4.6, 3.1], [3.7, 2.5], [2.65, 1.75], [1.5, 0.95]].map(([a, b]) => ['par', (t) => [5 + a * Math.cos(t), 3.5 + b * Math.sin(t)], 0, 2 * Math.PI, { c: '#92400e', e: 1, t: 1 }]), ...[['20', 3.1], ['40', 2.5], ['60', 1.75], ['80', 0.95]].map(([n, b]) => ['txt', 5, 3.5 + b, n, { s: 11, c: '#92400e' }]), ['seg', 0, 3.5, 10, 3.5, { c: 'r', e: 2 }], ['txt', 0.35, 3.95, 'A', { s: 14, c: 'r' }], ['txt', 9.65, 3.95, 'B', { s: 14, c: 'r' }], ['rect', 11, 5.3, 1.2, 0.8, { f: '#fdba74', c: 'n' }], ['txt', 12.5, 5.6, 'm : grès', { s: 13, a: 'start' }], ['rect', 11, 4.1, 1.2, 0.8, { f: '#93c5fd', c: 'n' }], ['txt', 12.5, 4.4, 'e : calcaire', { s: 13, a: 'start' }], ['rect', 11, 2.9, 1.2, 0.8, { f: '#fde68a', c: 'n' }], ['txt', 12.5, 3.2, 'c : sable', { s: 13, a: 'start' }], ['seg', 11, 1.9, 12.2, 1.9, { c: '#92400e', t: 1 }], ['txt', 12.5, 1.85, 'courbe de niveau (m)', { s: 12, a: 'start' }], ['txt', 11, 6.9, 'Légende', { s: 14, a: 'start' }]] },
    coupe: { titre: 'Coupe AB de la carte précédente.', vue: [-2.4, 12.4, -0.8, 6], l: 460, objets: [['poly', [[0, 0], [0, 0.6], [0.4, 1], [1.3, 2], [1.8, 2.5], [8.2, 2.5], [8.7, 2], [9.6, 1], [10, 0.6], [10, 0]], { f: '#fde68a', c: 'n' }], ['poly', [[1.8, 2.5], [2.35, 3], [2.9, 3.5], [7.1, 3.5], [7.65, 3], [8.2, 2.5]], { f: '#93c5fd', c: 'n' }], ['poly', [[2.9, 3.5], [3.5, 4], [5, 4.6], [6.5, 4], [7.1, 3.5]], { f: '#fdba74', c: 'n' }], ['txt', 5, 1.2, 'sable (c)', { s: 13 }], ['txt', 5, 2.95, 'calcaire (e)', { s: 13 }], ['txt', 5, 3.9, 'grès (m)', { s: 13 }], ['seg', -0.4, 0, -0.4, 5, { c: 'n' }], ...[0, 20, 40, 60, 80].flatMap((h) => [['seg', -0.55, h / 20, -0.4, h / 20, { c: 'n' }], ['txt', -0.7, h / 20 - 0.08, String(h), { s: 12, a: 'end' }]]), ['txt', -0.4, 5.4, 'altitude (m)', { s: 12 }], ['txt', 0.1, 1.5, 'A', { s: 14, c: 'r' }], ['txt', 9.9, 1.5, 'B', { s: 14, c: 'r' }]] },
    plis: { titre: 'Un anticlinal et un synclinal, vus en coupe.', vue: [-0.6, 12.6, -1.8, 5.8], l: 440, objets: [couche(0, 1, '#a7f3d0'), couche(1, 2, '#fde68a'), couche(2, 3, '#93c5fd'), ['txt', 3, 4.7, 'anticlinal', { s: 14, c: 'r' }], ['txt', 9, 3.1, 'synclinal', { s: 14, c: 'b' }], ['txt', 3, 1.5, 'ancienne', { s: 12 }], ['txt', 3, 3.5, 'récente', { s: 12 }], ['txt', 9, -0.7, 'ancienne', { s: 12 }], ['txt', 9, 1.3, 'récente', { s: 12 }]] },
    failles: { titre: 'Faille normale (allongement) et faille inverse (raccourcissement).', vue: [-1.2, 17.2, -1.4, 5.4], l: 500, objets: [...[['#a7f3d0', 0], ['#fde68a', 1.1], ['#93c5fd', 2.2]].flatMap(([f, y]) => [['poly', [[0, y + 0.6], [2.9 + (y + 0.6) * -0.4 + 0.9, y + 0.6], [2.9 + (y + 1.7) * -0.4 + 0.9, y + 1.7], [0, y + 1.7]], { f, c: '#475569' }], ['poly', [[7, y], [3.8 - y * 0.4, y], [3.8 - (y + 1.1) * 0.4, y + 1.1], [7, y + 1.1]], { f, c: '#475569' }], ['poly', [[9.4, y], [13.6 - y * 0.4, y], [13.6 - (y + 1.1) * 0.4, y + 1.1], [9.4, y + 1.1]], { f, c: '#475569' }], ['poly', [[16.4, y + 0.7], [13.6 - (y + 0.7) * 0.4, y + 0.7], [13.6 - (y + 1.8) * 0.4, y + 1.8], [16.4, y + 1.8]], { f, c: '#475569' }]]), ['seg', 4, -0.5, 2, 4.5, { c: 'r', e: 3 }], ['seg', 13.8, -0.5, 11.8, 4.5, { c: 'r', e: 3 }], ['vec', 5.4, 4.5, 5.4, 3.5, '', { c: 'r' }], ['vec', 14.8, 4.2, 14.8, 5.1, '', { c: 'r' }], ['txt', 3.4, -1.05, 'faille normale', { s: 14 }], ['txt', 13, -1.05, 'faille inverse', { s: 14 }]] },
    pendage: { titre: 'Largeur d’affleurement L, pendage α et épaisseur e.', vue: [-0.6, 11, -4.4, 1.6], l: 420, objets: [['poly', [[2, 0], [6, 0], [10.2, -4], [6.2, -4]], { f: '#93c5fd', c: 'n' }], ['seg', 0, 0, 10.4, 0, { c: '#78350f', e: 3 }], ['vec', 4, 0.5, 6, 0.5, '', { c: 'r' }], ['vec', 4, 0.5, 2, 0.5, '', { c: 'r' }], ['txt', 4, 0.95, 'L', { s: 16, c: 'r' }], ['seg', 6, 0, 3.9, -1.98 + 0.17, { c: 'b', e: 2.4 }], ['txt', 4.5, -0.75, 'e', { s: 16, c: 'b' }], ['arc', 6, 0, 1.1, -43.6, 0, 'α', { c: 'r', dr: 1.55 }]] },
  },
  essentiel: [
    ['d', 'Carte géologique', 'Carte des roches qui affleurent, avec leur âge, les failles et les pendages.'],
    ['p', 'Couches horizontales', 'Les contours géologiques suivent les courbes de niveau.'],
    ['p', 'Plis', 'Anticlinal : couches anciennes au centre. Synclinal : couches récentes au centre.'],
    ['f', 'Épaisseur', T`$e = L \sin\alpha$ en terrain plat.`],
    ['m', 'Coupe', 'Profil topographique, contours, pendages, couches d’épaisseur constante, légende.'],
  ],
  exemples: [
    X('Lire une carte', T`Sur une carte au 1/50 000, un trait AB mesure 7 cm. A est à 120 m, B à 260 m. Calculer la distance horizontale et la pente moyenne.`,
      T`Distance : $7 \times 500 = 3500$ m. ¶ Dénivelé : $260 - 120 = 140$ m. ¶ Pente : $\dfrac{140}{3500} = 0{,}04$.`,
      '3,5 km, avec une pente moyenne de 4 %.'),
    X('Reconnaître une structure', T`En traversant un terrain plat d’ouest en est, on rencontre : calcaire éocène, sable crétacé, marne jurassique, sable crétacé, calcaire éocène. Quelle est la structure ?`,
      T`Les couches se répètent de façon symétrique. ¶ La plus ancienne (Jurassique) est au centre. ¶ Un pli dont le cœur est ancien est un anticlinal.`,
      'C’est un anticlinal érodé.'),
    X('Calculer une épaisseur', T`Une couche de grès affleure sur 200 m de large en terrain plat, avec un pendage de 30°. Quelle est son épaisseur ? À quelle profondeur un puits situé à 100 m au-delà du toit de la couche, du côté du pendage, l’atteint-il ?`,
      T`Épaisseur : $e = 200 \times \sin 30° = 200 \times 0{,}5 = 100$ m. ¶ Profondeur du toit : $h = 100 \times \tan 30° \approx 57{,}7$ m.`,
      '100 m d’épaisseur ; le puits atteint la couche vers 58 m.'),
  ],
  exercices: [
    C(1, 'Dans la légende d’une carte géologique, la couche la plus ancienne est :', 'en haut ¶ en bas ¶ au milieu ¶ n’importe où', 1, 'Comme dans un empilement normal de couches.'),
    N(1, 'Sur une carte au 1/50 000, deux villages sont distants de 6 cm. Quelle est leur distance réelle, en km ?', 3, T`$6 \times 50\,000 = 300\,000$ cm, soit 3 km.`, { unite: 'km', calc: () => (6 * 50000) / 1e5 }),
    C(1, 'Une faille est :', 'une déformation souple ¶ une cassure avec déplacement ¶ une limite de couche ¶ une courbe de niveau', 1, 'Le pli, lui, est une déformation souple.'),
    C(1, 'Un pli bombé vers le haut est :', 'un synclinal ¶ un anticlinal ¶ une discordance ¶ un décrochement', 1, 'Le synclinal est en creux.'),
    N(1, 'Sur une carte, l’équidistance est 20 m. Un randonneur franchit 7 courbes en montant. De combien de mètres s’est-il élevé, au minimum entre la première et la septième ?', 120, T`Entre la 1$^\text{re}$ et la 7$^\text{e}$ courbe, il y a 6 intervalles : $6 \times 20 = 120$ m.`, { unite: 'm', calc: () => 6 * 20 }),
    N(2, 'Une couche affleure sur 340 m avec un pendage de 45°, en terrain plat. Calculer son épaisseur en mètres, arrondie à l’unité.', 240, T`$e = 340 \times \sin 45° \approx 240$ m.`, { unite: 'm', tol: 0.6, calc: () => 340 * Math.sin(Math.PI / 4) }),
    L(2, T`On donne la succession des terrains rencontrés le long d’un trait nord-sud, en terrain plat : schistes (S1, primaire) ; grès (g, jurassique) ; calcaire (c, crétacé) ; sable (e, éocène) ; calcaire (c) ; grès (g) ; schistes (S1).

1. Quelle structure reconnaît-on ? Justifier.
2. Dessiner la coupe et indiquer le sens des pendages.
3. Une faille verticale supprimait la moitié sud. Que lirait-on alors ?`,
      T`Un **synclinal** : couches symétriques, la plus **récente** (e) au centre. ¶ Au nord, les couches plongent vers le **sud** ; au sud, vers le **nord** : elles se rejoignent sous le sable. ¶ Du nord au sud : S1, g, c, e, puis directement une autre roche de l’autre côté de la faille : la symétrie disparaît.`, { indice: 'Compare l’âge du centre et celui des bords.' }),
    L(2, T`Un même horizon de calcaire se trouve à 80 m d’altitude dans un forage A et à 50 m dans un forage B, à 200 m du premier. Entre les deux, on observe un plan de faille incliné vers B. Quelle est la nature de la faille ? Quel est son rejet vertical ?`,
      T`Le bloc B est situé **au-dessus** du plan de faille (la faille plonge vers lui) et il est **descendu** : **faille normale**, donc extension. ¶ Rejet vertical : $80 - 50 =$ **30 m**.`),
    N(2, 'Une couche inclinée de 20° passe en surface au point P. À quelle profondeur, en mètres, la trouve-t-on à 500 m de P, dans le sens du pendage ? Arrondir à l’unité.', 182, T`$h = 500 \times \tan 20° \approx 182$ m.`, { unite: 'm', tol: 0.6, calc: () => 500 * Math.tan(Math.PI / 9) }),
    L(2, T`Sur une carte, les contours d’une couche de calcaire suivent exactement les courbes de niveau 60 m et 90 m. Un village est à 130 m d’altitude, sur du sable plus récent.

1. Que peut-on dire de la position de la couche ? De son épaisseur ?
2. Le calcaire contient de l’eau dans sa partie basse, vers 65 m. À quelle profondeur faut-il creuser au village ?`,
      T`Elle est **horizontale** ; son épaisseur est $90 - 60 =$ **30 m**. ¶ $130 - 65 =$ **65 m** de profondeur, après 40 m de sable puis 25 m de calcaire.`),
    N(3, 'Sur une coupe, l’échelle horizontale est 1/50 000 et l’échelle verticale 1/10 000. Une pente réelle de 8 % est dessinée avec quelle pente, en pourcentage ?', 40, T`L’exagération est $\dfrac{50\,000}{10\,000} = 5$. ¶ Pente dessinée : $5 \times 8 = 40$ : soit 40 %.`, { unite: '%', calc: () => 40 }),
    L(3, T`**Reconstituer une histoire.** Une coupe montre, de bas en haut : des schistes et des quartzites plissés ; un filon de granite qui les traverse ; une surface plane d’érosion, qui coupe les plis et le granite ; un conglomérat contenant des galets de granite ; des grès horizontaux ; une faille verticale qui décale tout, sauf le sable de surface.

1. Donner la liste des événements dans l’ordre.
2. Quels indices prouvent que le granite est plus jeune que les schistes et plus vieux que le conglomérat ?
3. Comment nomme-t-on le contact entre les schistes et le conglomérat ? Que signifie-t-il ?
4. Pourquoi peut-on dire que la faille est ancienne et inactive depuis le dépôt du sable ?`,
      T`Dépôt des roches à l’origine des schistes et quartzites ; **plissement** et transformation ; mise en place du **granite** ; **érosion** ; dépôt du **conglomérat** puis des **grès** ; **faille** ; dépôt du **sable**. ¶ Il **recoupe** les schistes ; ses **galets** se trouvent dans le conglomérat. ¶ Une **discordance** : un long temps d’érosion sépare les deux ensembles. ¶ Elle ne **décale pas** le sable : elle n’a plus joué depuis son dépôt.`),
  ],
  questions: [
    V('Pourquoi une carte géologique est-elle en couleurs ?', 'Chaque couleur correspond à un âge ou à un type de roche : on voit d’un coup d’œil la répartition des terrains.'),
    V('Comment connaître une couche qui n’affleure pas ?', 'Par des forages, par des ondes envoyées dans le sol ou en prolongeant les couches observées à côté.'),
    V('Pourquoi écrit-on l’échelle sur une coupe ?', 'Sans elle, on ne peut connaître ni les distances ni les épaisseurs, et l’exagération du relief peut tromper.'),
    V('Que montre une discordance ?', 'Une interruption des dépôts, avec déformation et érosion, avant la reprise de la sédimentation.'),
  ],
  quiz: [
    Q('Au centre d’un synclinal érodé, on trouve la couche :', 'la plus ancienne ¶ la plus récente ¶ la plus dure ¶ magmatique', 1, 'C’est l’inverse de l’anticlinal.'),
    Q('Des contours géologiques rectilignes qui coupent toutes les courbes de niveau indiquent des couches :', 'horizontales ¶ verticales ¶ plissées en cuvette ¶ absentes', 1, 'Le relief n’influence pas leur tracé.'),
    Q('Une faille inverse traduit :', 'un allongement ¶ un raccourcissement ¶ un refroidissement ¶ un dépôt', 1, 'Le bloc du dessus est monté.'),
    Q('Sur une carte au 1/200 000, 1 cm représente :', '200 m ¶ 2 km ¶ 20 km ¶ 200 km', 1, '200 000 cm = 2 000 m.'),
    Q('Le signe en T d’une carte géologique indique :', 'un puits ¶ le pendage de la couche ¶ un sommet ¶ une carrière', 1, 'Direction de la couche et sens de l’inclinaison.'),
    Q('Des courbes de niveau très serrées traduisent :', 'une plaine ¶ une forte pente ¶ une faille ¶ un lac', 1, 'L’altitude change vite sur une petite distance.'),
  ],
  controles: [['tan 30', () => [100 * Math.tan(Math.PI / 6), 57.7, 0.05]]],
});
