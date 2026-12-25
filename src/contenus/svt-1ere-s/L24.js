// SVT Première S, L24 : structure interne du globe. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L24', {
  source: programme('Première S2', 'thème 9, structure et enveloppes internes du globe'),
  objectifs: T`
Expliquer comment les ondes sismiques renseignent sur l’intérieur du globe.
Lire un sismogramme et un hodographe.
Décrire les enveloppes de la Terre : nature, état, profondeur.
Distinguer croûte et manteau, lithosphère et asthénosphère.`,
  prerequis: T`
Ondes et vitesse de propagation (physique).
Masse volumique, volume d’une sphère (maths).
Séismes (collège).`,
  cours: T`
## 1. Comment connaître ce que l’on ne voit pas ?
Le rayon de la Terre est de **6 370 km**, et le forage le plus profond n’atteint que 12 km environ. On utilise :

- des échantillons remontés par les **volcans** (péridotites du manteau) et des **météorites** ;
- la **masse volumique** : 5,5 g/cm³ en moyenne pour la Terre, contre 2,7 pour les roches de surface. L’intérieur est donc bien plus **dense** ;
- surtout les **ondes sismiques**.

## 2. Les ondes sismiques
Un séisme part d’un **foyer** ; le point de la surface situé à la verticale est l’**épicentre**. Les stations enregistrent un **sismogramme**.

[[sismogramme]]

| Onde | Nature | Se propage dans | Vitesse |
|---|---|---|---|
| **P** (premières) | compression | solides et liquides | la plus rapide |
| **S** (secondes) | cisaillement | **solides seulement** | environ 1,7 fois plus lente |
| **L** (surface) | | surface du globe | la plus lente ; cause beaucoup de dégâts |

**Règles** : la vitesse augmente avec la **rigidité** du milieu. À la limite entre deux milieux, une onde se **réfléchit** et se **réfracte**, comme la lumière. Une telle limite est une **discontinuité**.

## 3. Trois grandes discontinuités
**a) Le Moho**, entre la croûte et le manteau. Près d’un séisme, Mohorovičić (1909) voit arriver deux trains d’ondes P : l’un direct, l’autre réfracté par un milieu plus rapide situé plus bas.

**b) La discontinuité de Gutenberg**, à **2 900 km**. Entre 105° et 142° de distance angulaire de l’épicentre, aucune onde P directe n’arrive : c’est la **zone d’ombre**. Les ondes S ne traversent pas le noyau externe : il est donc **liquide**.

[[ombre]]

**c) La discontinuité de Lehmann**, à **5 150 km**, entre noyau externe liquide et noyau interne **solide**.

## 4. Les enveloppes de la Terre
[[coupe]]

| Enveloppe | Profondeur (km) | Nature | État | Masse volumique (g/cm³) |
|---|---|---|---|---|
| **Croûte continentale** | 0 à 30 (70 sous les montagnes) | granite, gneiss | solide | 2,7 |
| **Croûte océanique** | 0 à 7 | basalte, gabbro | solide | 2,9 |
| **Manteau** | jusqu’à 2 900 | péridotite | solide | 3,3 à 5,5 |
| **Noyau externe** | 2 900 à 5 150 | fer et nickel | **liquide** | 10 à 12 |
| **Noyau interne** | 5 150 à 6 370 | fer et nickel | solide | environ 13 |

> Le manteau n’est **pas** un océan de lave : il est solide, mais il peut se déformer très lentement.

## 5. Lithosphère et asthénosphère
Vers 100 km de profondeur, les ondes ralentissent un peu : c’est la **zone à moindre vitesse (LVZ)**. La limite correspond à une température d’environ **1 300 °C**.

- La **lithosphère** : croûte et partie supérieure du manteau, **rigide** et cassante ; épaisseur d’environ 100 km.
- L’**asthénosphère** : manteau situé dessous, solide mais **déformable**.

Croûte et manteau diffèrent par leur **composition** ; lithosphère et asthénosphère par leur **comportement mécanique**.

## 6. La chaleur interne
Près de la surface, la température augmente d’environ **30 °C par km**. Plus bas, elle augmente bien moins vite : environ 1 300 °C à 100 km et plus de 5 000 °C au centre. Cette chaleur vient de la **désintégration** d’éléments radioactifs (uranium, thorium, potassium) et de la formation de la Terre. Le manteau l’évacue par **convection**.

Les mouvements du fer liquide du noyau externe produisent le **champ magnétique** terrestre, qui oriente la boussole et nous protège du vent solaire.

## 7. Erreurs fréquentes
- Dire que le magma vient du noyau.
- Confondre croûte et lithosphère.
- Extrapoler 30 °C par km jusqu’au centre : on trouverait près de 200 000 °C.`,
  figures: {
    sismogramme: { titre: 'Sismogramme : arrivée des ondes P, S, puis des ondes de surface.', vue: [0, 13.4, -2.6, 3], l: 480, h: 190, objets: [['seg', 0.4, 0, 12.8, 0, { c: 'g', t: 1 }], ['poly', Array.from({ length: 621 }, (_, i) => { const t = 0.4 + i * 0.02; const a = t < 2.6 ? 0.04 : t < 5.6 ? 0.45 * Math.exp(-(t - 2.6) * 0.5) + 0.06 : t < 8.4 ? 0.95 * Math.exp(-(t - 5.6) * 0.5) + 0.1 : 1.7 * Math.exp(-(t - 8.4) * 0.35); const w = t < 5.6 ? 26 : t < 8.4 ? 17 : 9; return [t, a * Math.sin(w * t)]; }), { ouvert: true, c: 'n' }], ['seg', 2.6, -1.7, 2.6, 1.3, { c: 'b', t: 1 }], ['seg', 5.6, -1.7, 5.6, 1.6, { c: 'v', t: 1 }], ['seg', 8.4, -1.7, 8.4, 2.1, { c: 'r', t: 1 }], ['txt', 2.6, 1.65, 'P', { s: 16, c: 'b' }], ['txt', 5.6, 1.95, 'S', { s: 16, c: 'v' }], ['txt', 8.4, 2.4, 'L', { s: 16, c: 'r' }], ['vec', 9.8, -2.2, 12.6, -2.2, 'temps', { c: 'g', dy: -10 }]] },
    ombre: { titre: 'Trajets des ondes P : la zone d’ombre révèle le noyau (rayons simplifiés).', vue: [-9.4, 9.4, -7.2, 7.6], l: 420, h: 330, objets: [['cer', 0, 0, 6, { f: '#fde68a', c: 'n', e: 2 }], ['cer', 0, 0, 3.27, { f: '#fdba74', c: 'n' }], ['cer', 0, 0, 1.15, { f: '#f87171', c: 'n' }], ...[[40, 0.82], [70, 0.68], [103, 0.565]].flatMap(([d, k]) => [1, -1].map((s) => { const a = (d * Math.PI) / 180; const m = [6 * k * Math.sin(a / 2) * s, 6 * k * Math.cos(a / 2)]; const q = [6 * Math.sin(a) * s, 6 * Math.cos(a)]; const c = [2 * m[0] - q[0] / 2, 2 * m[1] - (6 + q[1]) / 2]; return ['par', (t) => [2 * t * (1 - t) * c[0] + t * t * q[0], (1 - t) ** 2 * 6 + 2 * t * (1 - t) * c[1] + t * t * q[1]], 0, 1, { c: 'b', fl: 1 }]; })), ...[1, -1].map((s) => ['poly', [[0, 6], [1.9 * s, 2.66], [1.2 * s, -3.04], [6 * Math.sin((143 * Math.PI) / 180) * s, 6 * Math.cos((143 * Math.PI) / 180)]], { ouvert: true, c: 'r' }]), ['seg', 0, 6, 0, -6, { c: 'r' }], ...[1, -1].map((s) => ['arc', 0, 0, 6.35, s > 0 ? -53 : 193, s > 0 ? -13 : 233, '', { c: 'n', e: 6 }]), ['txt', 6.7, -4, 'ombre', { s: 14, a: 'start' }], ['txt', -6.7, -4, 'ombre', { s: 14, a: 'end' }], ['txt', 0, 6.5, 'séisme', { s: 14, c: 'r' }], ['txt', 6.6, -1.5, '105°', { s: 13, a: 'start' }], ['txt', 4, -5.8, '142°', { s: 13, a: 'start' }]] },
    coupe: { titre: 'Les enveloppes du globe (à l’échelle, sauf la croûte).', vue: [-0.6, 15.6, -0.8, 7.2], l: 480, objets: [...[[6.37, '#a16207'], [6.3, '#fde68a'], [3.47, '#fdba74'], [1.22, '#f87171']].map(([r, f]) => ['poly', [[0, 0], ...Array.from({ length: 31 }, (_, i) => { const t = (i * Math.PI) / 60; return [r * Math.cos(t), r * Math.sin(t)]; })], { f, c: 'n' }]), ['txt', 3.5, 3.4, 'manteau', { s: 14 }], ['txt', 1.75, 1.75, 'noyau', { s: 13 }], ['txt', 1.75, 1.3, 'externe', { s: 13 }], ['txt', 0.6, 0.35, 'interne', { s: 11 }], ...[[6.37, 0, 'surface', 0], [3.47, 0, '2 900 km', 0], [1.22, 0, '5 150 km', 0]].map(([x, y, t]) => ['txt', x, -0.55, t, { s: 12 }]), ['seg', 4.55, 4.45, 7.6, 5.6, { c: 'g' }], ['txt', 7.8, 5.7, 'croûte : 7 à 70 km', { s: 13, a: 'start' }], ['txt', 7.8, 4.5, 'manteau : péridotite solide', { s: 13, a: 'start' }], ['txt', 7.8, 3.3, 'noyau externe : fer liquide', { s: 13, a: 'start' }], ['txt', 7.8, 2.1, 'noyau interne : fer solide', { s: 13, a: 'start' }]] },
  },
  essentiel: [
    ['p', 'Ondes', 'P : solides et liquides. S : solides seulement. L : en surface.'],
    ['p', 'Discontinuités', 'Moho (croûte et manteau), Gutenberg (2 900 km), Lehmann (5 150 km).'],
    ['p', 'Enveloppes', 'Croûte, manteau de péridotite solide, noyau externe liquide, noyau interne solide.'],
    ['d', 'Lithosphère', 'Croûte et manteau supérieur rigide, environ 100 km ; elle repose sur l’asthénosphère, déformable.'],
    ['p', 'Chaleur', 'Elle vient surtout de la radioactivité ; le manteau la transporte par convection.'],
  ],
  exemples: [
    X('Trouver la distance d’un séisme', T`Une station reçoit les ondes P puis, 30 s plus tard, les ondes S. Les vitesses sont 6 km/s et 3,5 km/s. À quelle distance est le foyer ?`,
      T`Durées de trajet : $\dfrac{d}{6}$ et $\dfrac{d}{3{,}5}$. ¶ Écart : $d \times \left(\dfrac{1}{3{,}5} - \dfrac{1}{6}\right) = 30$. ¶ $\dfrac{1}{3{,}5} - \dfrac{1}{6} \approx 0{,}119$, donc $d \approx \dfrac{30}{0{,}119} \approx 252$ km.`,
      'Environ 250 km. Avec trois stations, on localise l’épicentre par trois cercles.'),
    X('Pourquoi un noyau dense ?', T`La masse volumique moyenne de la Terre est 5,5 g/cm³. Le noyau occupe 16 % du volume et a une masse volumique moyenne de 11 g/cm³. Quelle est celle du reste ?`,
      T`Pour 100 cm³ de Terre : masse 550 g. ¶ Noyau : $16 \times 11 = 176$ g. ¶ Reste : $550 - 176 = 374$ g pour 84 cm³. ¶ $\dfrac{374}{84} \approx 4{,}45$ g/cm³.`,
      'Environ 4,5 g/cm³ pour le manteau et la croûte : ses roches sont comprimées en profondeur.'),
    X('Interpréter une absence', T`Une station située à 120° de l’épicentre ne reçoit ni ondes P directes, ni ondes S. Une autre, à 150°, reçoit des ondes P mais pas d’ondes S. Expliquer.`,
      T`À 120°, la station est dans la zone d’ombre : le noyau a dévié les ondes P. ¶ À 150°, les ondes P ont traversé le noyau. ¶ Les ondes S n’arrivent pas, car elles ne passent pas dans un liquide.`,
      'Ces observations prouvent l’existence d’un noyau externe liquide.'),
  ],
  exercices: [
    C(1, 'Les ondes S ne traversent pas :', 'le manteau ¶ la croûte ¶ le noyau externe ¶ le granite', 2, 'Il est liquide.'),
    C(1, 'La limite entre la croûte et le manteau s’appelle :', 'Gutenberg ¶ Moho ¶ Lehmann ¶ asthénosphère', 1, 'Du nom de Mohorovičić.'),
    C(1, 'Le manteau est formé surtout de :', 'basalte ¶ péridotite ¶ fer ¶ calcaire', 1, 'Roche riche en olivine.'),
    N(1, 'Une onde P parcourt 480 km en 60 s. Quelle est sa vitesse en km/s ?', 8, T`$\dfrac{480}{60} = 8$ km/s.`, { unite: 'km/s', calc: () => 8 }),
    C(1, 'Le point de la surface situé à la verticale du foyer est :', 'le Moho ¶ l’épicentre ¶ le noyau ¶ la faille', 1, 'C’est là que les secousses sont souvent les plus fortes.'),
    N(2, 'Une station reçoit les ondes P à 10 h 04 min 20 s d’un séisme produit à 10 h 03 min 10 s, à 490 km. Quelle est la vitesse moyenne des ondes, en km/s ?', 7, T`Durée : 70 s. ¶ $\dfrac{490}{70} = 7$ km/s.`, { unite: 'km/s', calc: () => 490 / 70 }),
    L(2, T`Le tableau donne la vitesse des ondes selon la profondeur.

| Profondeur (km) | 10 | 50 | 150 | 1 000 | 2 800 | 3 000 | 5 000 | 5 500 |
|---|---|---|---|---|---|---|---|---|
| P (km/s) | 6,2 | 8,1 | 7,9 | 11,4 | 13,7 | 8,1 | 10,3 | 11,2 |
| S (km/s) | 3,6 | 4,5 | 4,4 | 6,4 | 7,3 | 0 | 0 | 3,6 |

1. Placer les discontinuités et les nommer.
2. Interpréter la valeur 0 pour les ondes S.
3. Que se passe-t-il entre 50 et 150 km ? Donner le nom de cette zone.`,
      T`Entre 10 et 50 km : **Moho** ; entre 2 800 et 3 000 km : **Gutenberg** ; entre 5 000 et 5 500 km : **Lehmann**. ¶ Les ondes S ne se propagent pas : le noyau externe est **liquide**. ¶ Légère **baisse** des vitesses : zone à moindre vitesse (**LVZ**), au sommet de l’**asthénosphère**.`),
    N(2, 'Deux trajets d’ondes P relient un séisme à une station distante de 200 km. L’onde directe va à 6,25 km/s. L’onde qui passe par le manteau arrive 2 s plus tôt. Combien de secondes met-elle ?', 30, T`Onde directe : $\dfrac{200}{6{,}25} = 32$ s. ¶ Onde réfractée : $32 - 2 = 30$ s.`, { unite: 's', calc: () => 200 / 6.25 - 2 }),
    L(2, T`Classer en deux colonnes « différence de composition » et « différence de comportement » : limite croûte-manteau ; limite lithosphère-asthénosphère ; limite manteau-noyau ; limite noyau externe-noyau interne. Expliquer ensuite pourquoi une plaque se casse alors que l’asthénosphère se déforme.`,
      T`**Composition** : croûte-manteau, manteau-noyau (roche et métal). ¶ **Comportement ou état** : lithosphère-asthénosphère (rigide et déformable), noyau externe-interne (liquide et solide). ¶ La lithosphère est **froide** : ses roches sont cassantes. Au-delà de 1 300 °C, la péridotite reste solide mais se **déforme** lentement.`),
    N(2, 'Avec un gradient de 30 °C par km et 25 °C en surface, à quelle profondeur, en km, atteint-on 700 °C dans la croûte ?', 22.5, T`$\dfrac{700 - 25}{30} = 22{,}5$ km.`, { unite: 'km', calc: () => (700 - 25) / 30, tol: 1e-6 }),
    N(3, 'Quel pourcentage du volume de la Terre (rayon 6 370 km) le noyau (rayon 3 470 km) occupe-t-il ? Arrondir à l’unité.', 16, T`Les volumes sont dans le rapport des cubes des rayons : $\left(\dfrac{3470}{6370}\right)^3 \approx 0{,}162$ : environ 16 %.`, { unite: '%', tol: 0.5, calc: () => 100 * (3470 / 6370) ** 3 }),
    L(3, T`**La profondeur du Moho.** Pour un séisme superficiel, une station située à $d = 100$ km reçoit une onde P directe, puis une onde P **réfléchie** sur le Moho, 4,7 s plus tard. La vitesse dans la croûte est 6 km/s.

1. Calculer la durée de trajet de l’onde directe, puis de l’onde réfléchie.
2. En déduire la longueur du trajet réfléchi.
3. Faire un schéma et montrer que la profondeur $h$ du Moho vérifie $\left(\dfrac{L}{2}\right)^2 = h^2 + \left(\dfrac{d}{2}\right)^2$.
4. Calculer $h$. Cette valeur correspond-elle à un océan, une plaine ou une haute montagne ?`,
      T`Directe : $\dfrac{100}{6} \approx 16{,}7$ s ; réfléchie : $16{,}7 + 4{,}7 = 21{,}4$ s. ¶ $L = 6 \times 21{,}4 = 128{,}4$ km, soit environ 128 km. ¶ Le point de réflexion est à mi-distance : le trajet forme deux triangles rectangles égaux, d’hypoténuse $\dfrac{L}{2}$ et de côtés $h$ et $\dfrac{d}{2}$ : théorème de Pythagore. ¶ $h = \sqrt{64{,}2^2 - 50^2} \approx 40$ km : croûte **continentale**, un peu épaisse. Sous un océan, on trouverait 7 km ; sous une haute montagne, jusqu’à 70 km.`),
  ],
  questions: [
    V('Pourquoi le noyau interne est-il solide alors qu’il est plus chaud que le noyau externe ?', 'La pression y est si forte qu’elle empêche le fer de fondre.'),
    V('D’où vient alors le magma des volcans ?', 'De la fusion partielle du manteau supérieur ou de la croûte, jusqu’à 150 km de profondeur environ, dans des endroits précis.'),
    V('Que se passerait-il sans champ magnétique ?', 'Le vent solaire atteindrait plus facilement l’atmosphère et les êtres vivants seraient moins protégés des particules.'),
    V('Pourquoi la croûte est-elle plus épaisse sous les montagnes ?', 'Elle est épaissie par la collision, et la partie légère s’enfonce pour équilibrer la masse du relief, comme un iceberg.'),
  ],
  quiz: [
    Q('Le rayon de la Terre est voisin de :', '640 km ¶ 6 370 km ¶ 12 740 km ¶ 40 000 km', 1, 'Son diamètre est de 12 740 km.'),
    Q('Le noyau est composé surtout de :', 'silice ¶ fer ¶ calcaire ¶ eau', 1, 'Avec du nickel et des éléments légers.'),
    Q('La lithosphère comprend :', 'la croûte seule ¶ la croûte et une partie du manteau ¶ tout le manteau ¶ le noyau', 1, 'Elle est rigide.'),
    Q('Sur un sismogramme, les premières ondes à arriver sont :', 'les ondes S ¶ les ondes P ¶ les ondes L ¶ toutes en même temps', 1, 'P comme premières.'),
    Q('La chaleur interne vient surtout :', 'du Soleil ¶ de la radioactivité des roches ¶ des volcans ¶ des marées', 1, 'Et de la chaleur initiale de la Terre.'),
    Q('Le champ magnétique terrestre est produit dans :', 'la croûte ¶ le manteau ¶ le noyau externe ¶ l’atmosphère', 2, 'Par les mouvements du fer liquide.'),
  ],
  controles: [
    ['distance', () => [30 / (1 / 3.5 - 1 / 6), 252, 0.5]],
    ['Moho', () => [Math.sqrt(64.2 ** 2 - 50 ** 2), 40.3, 0.1]],
    ['extrapolation', () => 30 * 6370 > 190000],
  ],
});
