// Physique Seconde S, P10 : poids et masse, relation entre poids et masse. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { physique } from './commun.js';

export default chapitre('pc-2nde-s:P10', {
  source: physique('chapitre sur la masse et le poids'),
  objectifs: T`
Distinguer la masse et le poids d’un corps.
Calculer une masse volumique et une densité.
Utiliser la relation $P = mg$ et le vecteur champ de pesanteur.
Expliquer les variations de $g$ avec le lieu et l’altitude.
Déterminer expérimentalement l’intensité de la pesanteur.`,
  prerequis: T`
Vecteur force et dynamomètre (chapitre P9).
Conversions de volumes : 1 L = 1 dm³, 1 m³ = 1 000 L.
Proportionnalité.`,
  cours: T`
## 1. La masse
**Définition.** La **masse** $m$ d’un corps mesure la quantité de matière qu’il contient. Elle s’exprime en **kilogrammes** (kg) et se mesure avec une **balance**.

- La masse est **invariable** : elle est la même à Dakar, au sommet du Kilimandjaro et sur la Lune.
- C’est une grandeur **scalaire** : un nombre positif, sans direction.
- Les masses s’ajoutent : la masse d’un ensemble est la somme des masses.

Unités : $1$ t $= 10^3$ kg ; $1$ g $= 10^{-3}$ kg ; $1$ mg $= 10^{-6}$ kg.

## 2. Masse volumique et densité
**Masse volumique** d’une substance homogène :

$$\rho = \frac mV$$

en kg/m³ dans le système international, souvent en g/cm³ : $1$ g/cm³ $= 1\,000$ kg/m³.

**Densité** d’un solide ou d’un liquide par rapport à l’eau :

$$d = \frac{\rho}{\rho_{\text{eau}}} \qquad\text{avec } \rho_{\text{eau}} = 1\,000 \text{ kg/m}^3$$

La densité n’a **pas d’unité**. Un corps de densité inférieure à 1 flotte sur l’eau douce.

**Densité d’un gaz** : on la calcule par rapport à l’air, dans les mêmes conditions de température et de pression ; dans les conditions normales, $\rho_{\text{air}} \approx 1{,}3$ kg/m³.

| Substance | Masse volumique (kg/m³) |
|---|---|
| huile d’arachide | 920 |
| eau | 1 000 |
| aluminium | 2 700 |
| fer | 7 860 |
| cuivre | 8 900 |
| or | 19 300 |

**Mesurer la masse volumique d’un solide.** On pèse le corps, puis on mesure son volume par **déplacement d’eau** dans une éprouvette graduée.

## 3. Le poids
**Définition.** Le **poids** d’un corps est la force d’attraction que la Terre exerce sur lui.

Caractéristiques du vecteur $\vec P$ :
- point d’application : le **centre de gravité** $G$ du corps ;
- direction : la **verticale** du lieu, celle du fil à plomb ;
- sens : vers le **bas** ;
- norme : mesurée avec un dynamomètre, en **newtons**.

Le centre de gravité d’un corps homogène qui a un centre de symétrie est ce centre : milieu d’une barre, centre d’une boule ou d’un rectangle.

## 4. Relation entre poids et masse
**Expérience.** On suspend différentes masses à un dynamomètre, à Dakar :

| $m$ (kg) | 0,1 | 0,2 | 0,3 | 0,5 |
|---|---|---|---|---|
| $P$ (N) | 0,98 | 1,96 | 2,94 | 4,89 |

Le quotient $\dfrac Pm$ est constant : environ 9,8 N/kg. En un lieu donné, le poids est **proportionnel** à la masse :

$$P = m\,g$$

$g$ est l’**intensité de la pesanteur**, en newtons par kilogramme (N/kg).

[[proportion]]

| | Masse | Poids |
|---|---|---|
| Nature | quantité de matière | force |
| Unité | kilogramme | newton |
| Appareil | balance | dynamomètre |
| Type | nombre | vecteur |
| Dépend du lieu ? | non | **oui** |

## 5. Champ de pesanteur
Partout autour de la Terre, un corps subit son poids : on dit qu’il existe un **champ de pesanteur**, représenté en chaque point par un vecteur $\vec g$ :

$$\vec P = m\,\vec g$$

$\vec g$ est vertical, dirigé vers le bas, c’est-à-dire vers le centre de la Terre. Dans un petit domaine (une ville), les verticales sont presque parallèles : le champ est **uniforme**, $\vec g$ y est le même partout.

[[champ]]

## 6. Variations de g
**Avec la latitude.** La Terre tourne et elle est légèrement aplatie aux pôles.

| Lieu | $g$ (N/kg) |
|---|---|
| équateur | 9,78 |
| Dakar | 9,78 |
| Paris | 9,81 |
| pôle Nord | 9,83 |

**Avec l’altitude.** À l’altitude $h$, $g$ diminue selon la loi

$$g_h = g_0\,\frac{R^2}{(R + h)^2}$$

où $R \approx 6\,400$ km est le rayon de la Terre et $g_0$ la valeur au sol. À 10 km d’altitude (avion de ligne), la diminution n’est que de 0,3 % ; à 400 km (station spatiale), elle est d’environ 11 %.

**Sur d’autres astres.** Lune : 1,6 N/kg ; Mars : 3,7 N/kg ; Jupiter : 24,8 N/kg.

> Dans la station spatiale, $g$ vaut encore environ 8,7 N/kg : les astronautes flottent parce qu’ils tombent en même temps que la station autour de la Terre, et non parce que la pesanteur a disparu.

## 7. Erreurs fréquentes
- Dire « je pèse 60 kg » : en physique, 60 kg est une **masse** ; le poids est d’environ 590 N.
- Garder la masse en grammes dans $P = mg$.
- Confondre masse volumique et densité : la densité n’a pas d’unité.`,
  figures: {
    proportion: { titre: T`Le poids est proportionnel à la masse : le coefficient directeur est $g$.`, vue: [0, 0.65, 0, 6.8], l: 400, h: 260, axes: { x: 'm (kg)', y: 'P (N)', px: 0.1, py: 1 }, courbes: [[(x) => 9.8 * x, { c: 'b' }]], objets: [[0.1, 0.98], [0.2, 1.96], [0.3, 2.94], [0.5, 4.89]].map(([x, y]) => ['pt', x, y, '', 'n', { c: 'r', croix: true }]) },
    champ: { titre: 'À gauche, le champ autour de la Terre. À droite, le champ uniforme dans une petite région.', vue: [-3, 10, -3, 3], l: 460, objets: [['cer', 0, 0, 1.1, { f: 'b', c: 'b', nom: 'Terre', s: 13 }], ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]; return ['vec', 2.5 * c, 2.5 * s, 1.4 * c, 1.4 * s, a === 0 ? '>g' : '', { c: 'r' }]; }), ['seg', 4.6, -2, 9.8, -2, { c: 'n' }], ...[5.2, 6.6, 8, 9.4].flatMap((x) => [['vec', x, 2, x, 0.6, '', { c: 'r' }], ['vec', x, -0.2, x, -1.6, '', { c: 'r' }]]), ['txt', 7.3, 1.3, '>g', { c: 'r' }]] },
  },
  essentiel: [
    ['f', 'Masse volumique et densité', T`$\rho = \dfrac mV$ ; $d = \dfrac{\rho}{\rho_{\text{eau}}}$, sans unité.`],
    ['d', 'Poids', 'Force d’attraction exercée par la Terre : verticale, vers le bas, appliquée au centre de gravité.'],
    ['f', 'Relation fondamentale', T`$P = mg$, avec $m$ en kg et $g \approx 9{,}8$ N/kg.`],
    ['p', 'Masse et lieu', 'La masse est invariable ; le poids dépend du lieu.'],
    ['f', 'Altitude', T`$g_h = g_0\dfrac{R^2}{(R+h)^2}$.`],
  ],
  exemples: [
    X('Masse et poids sur la Lune', T`Un astronaute équipé a une masse de 150 kg. Calculer son poids sur Terre ($g = 9{,}8$ N/kg) et sur la Lune ($g = 1{,}6$ N/kg).`,
      T`Sur Terre : $P = 150 \times 9{,}8 = 1470$ N. ¶ La masse ne change pas : sur la Lune, $P' = 150 \times 1{,}6 = 240$ N.`,
      T`1 470 N sur Terre et 240 N sur la Lune : environ 6 fois moins, pour la même masse de 150 kg.`),
    X('Identifier un métal', T`Une pièce métallique de masse 81 g fait monter le niveau de l’eau d’une éprouvette de 50 mL à 80 mL. Quel est ce métal ? Quelle est sa densité ?`,
      T`$V = 80 - 50 = 30$ mL $= 30$ cm³. ¶ $\rho = \dfrac{81}{30} = 2{,}7$ g/cm³ $= 2700$ kg/m³. ¶ $d = \dfrac{2700}{1000} = 2{,}7$.`,
      T`C’est de l’aluminium, de densité 2,7.`),
    X('Pesanteur en altitude', T`Calculer $g$ à l’altitude de la station spatiale, 400 km. On donne $g_0 = 9{,}8$ N/kg et $R = 6\,400$ km.`,
      T`$g_h = 9{,}8 \times \left(\dfrac{6400}{6800}\right)^2$. ¶ $\dfrac{6400}{6800} \approx 0{,}941$ et $0{,}941^2 \approx 0{,}886$. ¶ $g_h \approx 9{,}8 \times 0{,}886 \approx 8{,}7$ N/kg.`,
      T`$g_h \approx 8{,}7$ N/kg : la pesanteur n’a diminué que d’environ 11 %.`),
  ],
  exercices: [
    N(1, 'Calculer le poids, en newtons, d’un sac de riz de 50 kg à Dakar ($g = 9{,}8$ N/kg).', 490, T`$P = 50 \times 9{,}8 = 490$ N.`, { unite: 'N', calc: () => 50 * 9.8, tol: 1e-6 }),
    C(1, 'Quand on va de Dakar au pôle Nord :', T`la masse augmente, le poids ne change pas ¶ la masse ne change pas, le poids augmente un peu ¶ la masse et le poids augmentent ¶ rien ne change`, 1, T`$g$ passe de 9,78 à 9,83 N/kg : le poids augmente d’environ 0,5 %.`),
    N(1, T`Un objet a un poids de 4,9 N ($g = 9{,}8$ N/kg). Calculer sa masse en grammes.`, 500, T`$m = \dfrac{4{,}9}{9{,}8} = 0{,}5$ kg, soit 500 g.`, { unite: 'g', calc: () => (4.9 / 9.8) * 1000, tol: 1e-6 }),
    N(1, 'Quelle est la masse, en kilogrammes, de 25 L d’huile d’arachide de masse volumique 920 kg/m³ ?', 23, T`$V = 25$ L $= 0{,}025$ m³. ¶ $m = 920 \times 0{,}025 = 23$ kg.`, { unite: 'kg', calc: () => 920 * 0.025, tol: 1e-9 }),
    C(2, 'Une bille de plomb et une bille de liège ont la même masse. Alors :', T`elles ont le même volume ¶ elles ont le même poids au même endroit ¶ elles ont la même densité ¶ le plomb a un poids plus grand`, 1, T`$P = mg$ : même masse et même $g$, donc même poids. ¶ Leurs volumes sont très différents.`),
    N(2, T`Sur Mars, une roche a un poids de 74 N ($g = 3{,}7$ N/kg). Quel serait son poids sur Terre, en newtons ($g = 9{,}8$ N/kg) ?`, 196, T`$m = \dfrac{74}{3{,}7} = 20$ kg. ¶ $P = 20 \times 9{,}8 = 196$ N.`, { unite: 'N', calc: () => (74 / 3.7) * 9.8, tol: 1e-6 }),
    L(2, T`Un bijoutier veut vérifier un bracelet vendu comme de l’or pur. Il le pèse : 57,9 g. Il le plonge dans une éprouvette : le niveau de l’eau passe de 40,0 mL à 44,5 mL.

1. Calculer la masse volumique du bracelet.
2. Est-il en or pur ($\rho = 19{,}3$ g/cm³) ?
3. Quel volume aurait un bracelet d’or pur de même masse ?`,
      T`$V = 44{,}5 - 40{,}0 = 4{,}5$ cm³ et $\rho = \dfrac{57{,}9}{4{,}5} \approx$ **12,9 g/cm³**. ¶ **Non** : c’est nettement moins que 19,3 g/cm³. C’est un alliage, ou du métal doré. ¶ $V = \dfrac{57{,}9}{19{,}3} =$ **3 cm³**.`),
    L(2, T`Un alliage est obtenu en fondant 300 g de cuivre ($8{,}9$ g/cm³) et 200 g d’étain ($7{,}3$ g/cm³). On suppose que les volumes s’ajoutent.

1. Calculer le volume de chaque métal.
2. Calculer la masse volumique de l’alliage.
3. Est-ce la moyenne des deux masses volumiques ? Expliquer.`,
      T`Cuivre : $\dfrac{300}{8{,}9} \approx$ **33,7 cm³** ; étain : $\dfrac{200}{7{,}3} \approx$ **27,4 cm³**. ¶ $\rho = \dfrac{500}{33{,}7 + 27{,}4} \approx$ **8,2 g/cm³**. ¶ La moyenne simple vaut $\dfrac{8{,}9 + 7{,}3}{2} = 8{,}1$ g/cm³ : c’est **différent**, car les volumes des deux métaux ne sont pas égaux.`),
    N(2, T`À quelle altitude, en kilomètres, la pesanteur est-elle divisée par 4 ? ($R = 6\,400$ km)`, 6400, T`$\left(\dfrac{R}{R + h}\right)^2 = \dfrac14$, donc $\dfrac{R}{R + h} = \dfrac12$. ¶ $R + h = 2R$, donc $h = R = 6400$ km.`, { unite: 'km', calc: () => 6400 * (Math.sqrt(4) - 1) }),
    L(3, T`**Mesurer $g$.** Des élèves suspendent des masses marquées à un ressort et mesurent sa longueur $\ell$. Longueur à vide : 12,0 cm. Raideur indiquée par le fabricant : 25 N/m.

| $m$ (g) | 100 | 200 | 300 | 400 |
|---|---|---|---|---|
| $\ell$ (cm) | 15,9 | 19,8 | 23,8 | 27,7 |

1. Calculer la tension du ressort dans chaque cas.
2. Pourquoi cette tension est-elle égale au poids de la masse suspendue ?
3. Calculer $g$ pour chaque mesure, puis la moyenne.
4. Que faudrait-il faire pour rendre le résultat plus précis ?`,
      T`$T = 25 \times (\ell - 0{,}120)$ : $25 \times 0{,}039 = 0{,}975$ N ; $25 \times 0{,}078 = 1{,}95$ N ; $25 \times 0{,}118 = 2{,}95$ N ; $25 \times 0{,}157 \approx 3{,}93$ N. ¶ La masse est en **équilibre** : la tension, vers le haut, et le poids, vers le bas, ont la même norme. ¶ $\dfrac Tm$ donne 9,75 ; 9,75 ; 9,83 et 9,81 N/kg. Moyenne : **environ 9,8 N/kg**. ¶ Utiliser un ressort moins raide (allongements plus grands), une règle plus précise, répéter les mesures et tracer la droite.`),
    L(3, T`**Problème : le transport du sable.** Un camion a une masse à vide de 8,5 t et une masse maximale autorisée de 19 t. Sa benne mesure 4,5 m × 2,3 m × 1 m. La masse volumique du sable sec est 1 600 kg/m³ ; celle du sable mouillé est 1 900 kg/m³.

1. Quel est le poids maximal autorisé du camion chargé ? ($g = 9{,}8$ N/kg)
2. Peut-on remplir la benne de sable sec ?
3. Quelle hauteur de sable sec peut-on charger au maximum ? Et de sable mouillé ?
4. Pourquoi les autorités contrôlent-elles la charge des camions ?`,
      T`$P = 19000 \times 9{,}8 = 186200$ N, soit environ **186 kN**. ¶ Volume de la benne : $4{,}5 \times 2{,}3 \times 1 = 10{,}35$ m³ ; masse : $1600 \times 10{,}35 = 16560$ kg. La charge maximale est $19000 - 8500 = 10500$ kg : **non**. ¶ Sable sec : $V = \dfrac{10500}{1600} \approx 6{,}56$ m³ et $h = \dfrac{6{,}56}{10{,}35} \approx$ **0,63 m**. Sable mouillé : $\dfrac{10500}{1900 \times 10{,}35} \approx$ **0,53 m**. ¶ La surcharge détériore les routes, allonge la distance de freinage et peut faire céder un pneu ou un essieu.`),
  ],
  questions: [
    V('Que mesure réellement un pèse-personne à ressort ?', T`Une force : le poids. L’appareil divise par $g$ et affiche une masse. Sur la Lune, il donnerait une fausse valeur.`),
    V('Pourquoi une balance à deux plateaux donne-t-elle la bonne masse sur la Lune ?', T`Elle compare les poids de deux corps au même endroit : $m_1g = m_2g$ équivaut à $m_1 = m_2$, quelle que soit la valeur de $g$.`),
    V('Pourquoi la verticale de Dakar n’est-elle pas parallèle à celle de Paris ?', 'Chaque verticale passe à peu près par le centre de la Terre : deux lieux éloignés ont des verticales qui font un angle.'),
    V('Où se trouve le centre de gravité d’un anneau ?', 'En son centre, dans le vide : le centre de gravité n’appartient pas forcément à la matière du corps.'),
  ],
  quiz: [
    Q('Le poids se mesure avec :', T`une balance ¶ un dynamomètre ¶ un baromètre ¶ une éprouvette`, 1, 'C’est une force.'),
    Q('La relation entre poids et masse est :', T`$m = Pg$ ¶ $P = \dfrac mg$ ¶ $P = mg$ ¶ $g = Pm$`, 2, T`Avec $m$ en kilogrammes.`),
    Q('1 g/cm³ est égal à :', T`1 kg/m³ ¶ 10 kg/m³ ¶ 100 kg/m³ ¶ 1 000 kg/m³`, 3, '1 m³ contient un million de cm³.'),
    Q('Quand l’altitude augmente, l’intensité de la pesanteur :', T`augmente ¶ diminue ¶ reste constante ¶ s’annule à 10 km`, 1, 'On s’éloigne du centre de la Terre.'),
    Q('Un corps de densité 0,8 posé sur l’eau :', T`coule ¶ flotte ¶ reste entre deux eaux ¶ se dissout`, 1, 'Il est moins dense que l’eau.'),
  ],
  controles: [
    ['g à 10 km', () => [1 - (6400 / 6410) ** 2, 0.003, 0.0002]],
    ['g à 400 km', () => [9.8 * (6400 / 6800) ** 2, 8.7, 0.05]],
    ['alliage', () => [500 / (300 / 8.9 + 200 / 7.3), 8.2, 0.05]],
  ],
});
