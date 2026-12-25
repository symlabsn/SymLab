// SVT Première S, L25 : la tectonique des plaques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L25', {
  source: programme('Première S2', 'thème 9, dynamique terrestre et tectonique des plaques'),
  objectifs: T`
Présenter les arguments de la dérive des continents et de l’expansion océanique.
Définir une plaque et ses trois types de frontières.
Calculer une vitesse d’expansion ou de déplacement.
Expliquer le moteur du mouvement des plaques.`,
  prerequis: T`
Structure du globe, lithosphère et asthénosphère (leçon L24).
Datation des roches (leçon L22).`,
  cours: T`
## 1. De la dérive des continents…
En 1912, **Wegener** propose que les continents étaient réunis en un seul, la **Pangée**, il y a environ 250 Ma.

| Argument | Observation |
|---|---|
| Forme des côtes | l’Afrique et l’Amérique du Sud s’emboîtent |
| Roches | mêmes chaînes anciennes et mêmes roches de 2 milliards d’années des deux côtés |
| Fossiles | *Mesosaurus*, petit reptile d’eau douce, en Afrique du Sud et au Brésil |
| Climats | traces de glaciers dans des régions chaudes aujourd’hui |

Sa théorie est rejetée : il ne propose pas de **moteur** convaincant.

## 2. … à l’expansion des fonds océaniques
Dans les années 1960, l’exploration des océans apporte des preuves.

- Une **dorsale** : chaîne sous-marine volcanique, avec un fossé central (**rift**).
- Les **sédiments** sont de plus en plus épais et anciens quand on s’éloigne de la dorsale.
- Aucun fond océanique n’a plus de 200 Ma environ.
- Les **anomalies magnétiques** : le champ magnétique terrestre s’est inversé de nombreuses fois. Le basalte enregistre sa direction en se refroidissant. On observe des bandes **symétriques** de part et d’autre de la dorsale.

[[anomalies]]

**Conclusion** (Hess, Vine et Matthews) : la croûte océanique se forme à la dorsale et s’écarte des deux côtés.

$$v = \frac{\text{distance à l’axe}}{\text{âge}}\qquad (1\ \text{km/Ma} = 0{,}1\ \text{cm/an})$$

Cette vitesse, mesurée d’un seul côté, est la **demi-vitesse** d’expansion. L’ouverture totale est le double.

## 3. Les plaques lithosphériques
**Définition.** Une **plaque** est un morceau de **lithosphère** rigide, peu déformé à l’intérieur, qui se déplace sur l’**asthénosphère**.

La Terre en compte une douzaine de grandes. Les **séismes** et les **volcans** dessinent leurs frontières. Le Sénégal est au milieu de la plaque **africaine**, loin des frontières : les séismes y sont rares.

[[frontieres]]

| Frontière | Mouvement | Phénomènes | Exemple |
|---|---|---|---|
| **Divergence** | écartement | dorsale, séismes superficiels, basalte, croûte créée | dorsale atlantique, rift est-africain |
| **Convergence** | rapprochement | **subduction** ou **collision**, séismes, volcans, montagnes | Andes, Japon, Himalaya |
| **Coulissage** | glissement | faille transformante, séismes, pas de volcan | faille de San Andreas |

La surface de la Terre ne change pas : la lithosphère créée aux dorsales est détruite dans les zones de **subduction**.

## 4. Mesurer les mouvements actuels
- **GPS** : la position de stations fixes, au millimètre près, sur plusieurs années ;
- **Points chauds** : un volcan né d’un panache fixe laisse un alignement d’îles de plus en plus vieilles. Exemple : Hawaï.

Vitesses : de 1 à 15 cm par an. L’Atlantique s’ouvre d’environ 2 à 3 cm par an.

## 5. Le moteur
La Terre évacue sa chaleur interne par **convection** dans le manteau : la matière chaude, moins dense, monte ; la matière froide descend. En s’éloignant de la dorsale, la lithosphère océanique se refroidit, s’épaissit et devient plus **dense** : elle finit par plonger dans l’asthénosphère et **tire** la plaque derrière elle. C’est le moteur principal.

[[convection]]

## 6. Une histoire d’océans
Rift continental (Afrique de l’Est) → mer étroite (mer Rouge) → océan (Atlantique) → subduction (Pacifique) → collision (Himalaya). C’est le **cycle de Wilson**.

## 7. Erreurs fréquentes
- Dire que les continents flottent sur du magma : ils font partie de plaques **solides**, sur un manteau solide mais déformable.
- Confondre continent et plaque : la plaque africaine porte l’Afrique **et** la moitié est de l’Atlantique sud et central.
- Oublier de doubler la vitesse pour calculer l’ouverture d’un océan.`,
  figures: {
    anomalies: { titre: 'Anomalies magnétiques symétriques de part et d’autre d’une dorsale.', vue: [-9.4, 9.4, -2.2, 4.4], l: 500, objets: [...[[0, 0.8, 1], [0.8, 2.6, 0], [2.6, 3.6, 1], [3.6, 5.2, 0], [5.2, 6, 1], [6, 8.4, 0]].flatMap(([a, b, n]) => [1, -1].map((s) => ['rect', s > 0 ? a : -b, 0, b - a, 2, { f: n ? '#1f2937' : '#f1f5f9', c: 'n' }])), ['seg', 0, -0.4, 0, 2.6, { c: 'r', e: 3 }], ['txt', 0, 3, 'axe de la dorsale', { s: 13, c: 'r' }], ['vec', 2, 3.6, 5, 3.6, '', { c: 'b' }], ['vec', -2, 3.6, -5, 3.6, '', { c: 'b' }], ...[[0, '0'], [0.8, '0,8'], [2.6, '2,6'], [3.6, '3,6'], [5.2, '5,2']].map(([x, t]) => ['txt', x, -0.75, t, { s: 11 }]), ['txt', 7.4, -0.75, 'âge (Ma)', { s: 12 }], ['rect', -8.2, -1.8, 0.7, 0.5, { f: '#1f2937', c: 'n' }], ['txt', -7.3, -1.68, 'champ normal', { s: 12, a: 'start' }], ['rect', -2.6, -1.8, 0.7, 0.5, { f: '#f1f5f9', c: 'n' }], ['txt', -1.7, -1.68, 'champ inversé', { s: 12, a: 'start' }]] },
    frontieres: { titre: 'Trois types de frontières de plaques.', vue: [-0.4, 20.4, -2, 4.8], l: 540, objets: [
      ['poly', [[0, 1], [0, 2.6], [2.6, 2.9], [2.9, 2.5], [2.9, 1.9]], { f: '#a8a29e', c: 'n' }], ['poly', [[6, 1], [6, 2.6], [3.4, 2.9], [3.1, 2.5], [3.1, 1.9]], { f: '#a8a29e', c: 'n' }], ['poly', [[2.6, 0], [2.9, 1.8], [2.95, 2.4], [3.05, 2.4], [3.1, 1.8], [3.4, 0]], { f: '#ef4444', c: '#b91c1c' }], ['vec', 2.2, 3.7, 0.6, 3.7, '', { c: 'b' }], ['vec', 3.8, 3.7, 5.4, 3.7, '', { c: 'b' }], ['txt', 3, -0.8, 'divergence', { s: 14 }],
      ['poly', [[7, 1.4], [7, 2.4], [10, 2.4], [12.6, -0.6], [11.9, -1.2], [9.7, 1.4]], { f: '#78716c', c: 'n' }], ['poly', [[10.1, 2.4], [13.4, 2.4], [13.4, 0.8], [11.5, 0.8]], { f: '#d6b88a', c: 'n' }], ['poly', [[11.4, 2.4], [11.9, 3.3], [12.1, 3.3], [12.6, 2.4]], { f: '#b45309', c: 'n' }], ['seg', 12, 0.4, 12, 3.2, { c: 'r', e: 3 }], ['vec', 7.4, 3.2, 9, 3.2, '', { c: 'b' }], ['vec', 14.1, 3.9, 12.5, 3.9, '', { c: 'b' }], ['txt', 9.6, -0.8, 'subduction', { s: 14 }],
      ['poly', [[14.8, 0.6], [17.3, 0.6], [17.9, 2.6], [15.4, 2.6]], { f: '#d6b88a', c: 'n' }], ['poly', [[17.5, 0.6], [19.6, 0.6], [20.2, 2.6], [18.1, 2.6]], { f: '#a8a29e', c: 'n' }], ['vec', 16.1, 0.9, 16.6, 2.3, '', { c: 'b' }], ['vec', 19.1, 2.3, 18.6, 0.9, '', { c: 'b' }], ['txt', 17.4, -0.8, 'coulissage', { s: 14 }]] },
    convection: { titre: 'De la dorsale à la subduction : la plaque dense tire.', vue: [-0.6, 18.6, -1, 6], l: 500, objets: [['rect', 0, 0, 18, 4, { f: '#fed7aa', c: 'n' }], ['poly', [[2, 4], [2, 3.85], [13, 2.9], [15.4, 0.4], [16.2, 1.1], [14, 4]], { f: '#78716c', c: 'n' }], ['poly', [[2, 4], [0, 4], [0, 3.7], [2, 3.85]], { f: '#78716c', c: 'n' }], ['poly', [[14.05, 4], [18, 4], [18, 2.6], [15.1, 2.6]], { f: '#d6b88a', c: 'n' }], ['poly', [[1.4, 0.2], [1.9, 3.7], [2.1, 3.7], [2.6, 0.2]], { f: '#ef4444', c: '#ef4444' }], ['txt', 2, 4.5, 'dorsale', { s: 13, c: 'r' }], ['txt', 14, 4.5, 'fosse', { s: 13 }], ['vec', 5, 4.6, 9, 4.6, '', { c: 'b' }], ['txt', 7, 5.1, 'la plaque se refroidit et s’épaissit', { s: 12, c: 'b' }], ['vec', 13.4, 2, 15, 0.3, '', { c: 'r', e: 3 }], ['txt', 11.9, 1.3, 'traction', { s: 13, c: 'r' }], ['vec', 12.6, 0.4, 4, 0.4, '', { c: '#c2410c', t: 1 }], ['txt', 8.2, 0.85, 'retour dans le manteau', { s: 12, c: '#9a3412' }]] },
  },
  essentiel: [
    ['d', 'Plaque lithosphérique', 'Morceau rigide de lithosphère qui se déplace sur l’asthénosphère.'],
    ['p', 'Trois frontières', 'Divergence (dorsale), convergence (subduction, collision), coulissage (faille transformante).'],
    ['p', 'Preuves de l’expansion', 'Âge des basaltes et des sédiments, anomalies magnétiques symétriques.'],
    ['f', 'Vitesse', T`$v = \dfrac{d}{t}$ d’un côté de la dorsale ; l’ouverture totale est double.`],
    ['p', 'Moteur', 'Chaleur interne, convection et traction de la plaque plongeante.'],
  ],
  exemples: [
    X('Calculer une vitesse d’expansion', T`Une anomalie de 10 Ma se trouve à 125 km de l’axe, de chaque côté. Calculer la demi-vitesse et la vitesse d’ouverture, en cm/an.`,
      T`$125$ km $= 1{,}25 \times 10^{7}$ cm ; 10 Ma $= 10^{7}$ ans. ¶ Demi-vitesse : $\dfrac{1{,}25 \times 10^{7}}{10^{7}} = 1{,}25$ cm/an. ¶ Ouverture : $2 \times 1{,}25 = 2{,}5$ cm/an.`,
      'L’océan s’ouvre de 2,5 cm par an, la vitesse de croissance d’un ongle.'),
    X('Dater l’ouverture de l’Atlantique', T`La distance entre Dakar et la côte américaine correspondante est d’environ 5 000 km. Avec 2,8 cm/an en moyenne, quand l’océan a-t-il commencé à s’ouvrir ?`,
      T`$5000$ km $= 5 \times 10^{8}$ cm. ¶ $t = \dfrac{5 \times 10^{8}}{2{,}8} \approx 1{,}79 \times 10^{8}$ ans.`,
      'Il y a environ 180 Ma, au Jurassique, en accord avec les plus vieux sédiments du bassin.'),
    X('Utiliser un point chaud', T`Une île volcanique éteinte de 5 Ma se trouve à 500 km d’un volcan actif situé sur un point chaud fixe. Calculer la vitesse de la plaque.`,
      T`En 5 Ma, la plaque s’est déplacée de 500 km. ¶ $v = \dfrac{500}{5} = 100$ km/Ma. ¶ 1 km/Ma vaut 0,1 cm/an, donc $v = 100 \times 0{,}1 = 10$ cm/an.`,
      '10 cm par an, vers l’île la plus ancienne.'),
  ],
  exercices: [
    C(1, 'Une dorsale océanique est une frontière :', 'de convergence ¶ de divergence ¶ de coulissage ¶ de collision', 1, 'Les plaques s’y écartent.'),
    C(1, 'Une plaque est un morceau de :', 'croûte seulement ¶ lithosphère ¶ noyau ¶ asthénosphère', 1, 'Croûte et manteau supérieur rigide.'),
    C(1, 'Dans une zone de subduction, la plaque qui plonge est :', 'la plus légère ¶ la plus dense, océanique ¶ toujours continentale ¶ la plus petite', 1, 'Elle est froide et dense.'),
    N(1, 'Une plaque se déplace de 6 cm par an. De combien de kilomètres se déplace-t-elle en 1 Ma ?', 60, T`$6 \times 10^{6}$ cm, soit 60 km.`, { unite: 'km', calc: () => (6 * 1e6) / 1e5 }),
    C(1, 'Le plus vieux fond océanique a environ :', '2 Ma ¶ 200 Ma ¶ 2 000 Ma ¶ 4 600 Ma', 1, 'Les plus anciens ont disparu par subduction.'),
    N(2, 'Une anomalie magnétique de 20 Ma est à 300 km de l’axe d’une dorsale. Quelle est la vitesse d’ouverture totale, en cm/an ?', 3, T`Demi-vitesse : $\dfrac{300}{20} = 15$ km/Ma, soit 1,5 cm/an. ¶ Ouverture : 3 cm/an.`, { unite: 'cm/an', calc: () => (300 / 20) * 0.1 * 2, tol: 1e-9 }),
    L(2, T`On a relevé l’âge du basalte situé sous les sédiments, le long d’un profil perpendiculaire à une dorsale.

| Distance à l’axe (km) | 0 | 200 | 400 | 600 | 1 000 |
|---|---|---|---|---|---|
| Âge (Ma) | 0 | 10 | 20 | 30 | 50 |
| Sédiments (m) | 0 | 80 | 170 | 260 | 420 |

1. Tracer l’âge en fonction de la distance. Que remarque-t-on ?
2. Calculer la demi-vitesse d’expansion.
3. Expliquer la variation de l’épaisseur des sédiments.`,
      T`Les points sont **alignés avec l’origine** : la vitesse a été constante. ¶ $\dfrac{1000}{50} = 20$ km/Ma, soit 2 cm/an. ¶ Plus le fond est **ancien**, plus il a reçu de sédiments.`),
    L(2, T`Expliquer pourquoi on trouve : a) des roches de 2 milliards d’années semblables au Sénégal oriental et dans le nord du Brésil ; b) *Mesosaurus* seulement en Afrique du Sud et au Brésil ; c) des dépôts de glaciers anciens en Afrique, en Inde et en Amérique du Sud.`,
      T`a) Les deux régions formaient **un seul bloc** avant l’ouverture de l’Atlantique. ¶ b) Ce petit animal d’eau douce n’a pas pu traverser un océan : les continents étaient **réunis**. ¶ c) Ces terres étaient regroupées près du **pôle Sud**, puis se sont déplacées.`),
    N(2, 'Deux stations GPS s’éloignent de 14 cm en 5 ans. Quelle est leur vitesse d’écartement, en cm/an ?', 2.8, T`$\dfrac{14}{5} = 2{,}8$ cm/an.`, { unite: 'cm/an', calc: () => 14 / 5, tol: 1e-9 }),
    L(2, T`Associer à chaque lieu un type de frontière et les phénomènes attendus : dorsale médio-atlantique ; Andes ; Himalaya ; faille de San Andreas ; rift est-africain. Expliquer pourquoi il n’y a pas de volcan actif au Sénégal.`,
      T`**Dorsale** : divergence, basaltes, séismes superficiels. ¶ **Andes** : subduction, volcans explosifs, séismes jusqu’à 700 km de profondeur. ¶ **Himalaya** : collision, plis, séismes. ¶ **San Andreas** : coulissage, séismes. ¶ **Rift est-africain** : divergence sur un continent, failles normales et volcans. ¶ Le Sénégal est à l’**intérieur** de la plaque africaine, loin de toute frontière ; le volcanisme du Cap-Vert, ancien, est un volcanisme de l’intérieur des plaques.`),
    N(3, 'Une plaque océanique, créée à une demi-vitesse de 5 cm/an, plonge à 4 500 km de la dorsale. Quel est l’âge de la croûte au moment où elle plonge, en Ma ?', 90, T`$4500$ km $= 4{,}5 \times 10^{8}$ cm. ¶ $\dfrac{4{,}5 \times 10^{8}}{5} = 9 \times 10^{7}$ ans, soit 90 Ma (si la dorsale et la fosse gardent la même distance).`, { unite: 'Ma', calc: () => 4.5e8 / 5 / 1e6 }),
    L(3, T`**L’archipel mystérieux.** Des îles volcaniques sont alignées. A, active ; B, à 180 km au nord-ouest, éteinte depuis 1,8 Ma ; C, à 550 km, 5,4 Ma ; D, à 2 800 km, 28 Ma ; puis une chaîne sous-marine orientée vers le nord, dont le premier volcan, à 3 500 km, a 43 Ma.

1. Calculer la vitesse moyenne de la plaque entre A et B, A et C, A et D. Est-elle constante ?
2. Dans quel sens la plaque se déplace-t-elle ?
3. Interpréter le changement de direction vers 43 Ma.
4. Pourquoi les volcans anciens sont-ils sous la mer ?
5. Où apparaîtra la prochaine île ?`,
      T`$\dfrac{180}{1{,}8} = 100$ ; $\dfrac{550}{5{,}4} \approx 102$ ; $\dfrac{2800}{28} = 100$ km/Ma : presque **constante**, environ 10 cm/an. ¶ Vers le **nord-ouest**, si le point chaud est fixe. ¶ Avant 43 Ma, la plaque se déplaçait vers le **nord** (ou bien le point chaud lui-même a bougé) ; ensuite, vers le nord-ouest. ¶ L’érosion les a usés et la lithosphère, en **refroidissant**, s’enfonce. ¶ Au **sud-est** de A.`),
  ],
  questions: [
    V('Peut-on sentir le mouvement des plaques ?', 'Non, il est trop lent. On ressent seulement les séismes, quand les roches cassent brusquement.'),
    V('Pourquoi Wegener n’a-t-il pas été cru ?', 'Il ne pouvait pas expliquer quelle force déplaçait les continents, et on ne connaissait pas encore le fond des océans.'),
    V('L’Afrique va-t-elle se couper en deux ?', 'Le rift est-africain s’ouvre de quelques millimètres par an. Un océan pourrait y naître dans des dizaines de millions d’années, si le mouvement continue.'),
    V('La Terre grossit-elle à cause des dorsales ?', 'Non : autant de lithosphère disparaît dans les zones de subduction.'),
  ],
  quiz: [
    Q('Le supercontinent d’il y a 250 Ma s’appelle :', 'l’Atlantide ¶ la Pangée ¶ l’Eurasie ¶ le Sahel', 1, 'Du grec « toutes les terres ».'),
    Q('Les bandes magnétiques sont symétriques par rapport :', 'à l’équateur ¶ à l’axe de la dorsale ¶ à la côte ¶ au pôle', 1, 'La croûte s’écarte des deux côtés.'),
    Q('L’Himalaya résulte :', 'd’une divergence ¶ d’une collision ¶ d’un point chaud ¶ d’un coulissage', 1, 'Entre l’Inde et l’Asie.'),
    Q('La vitesse des plaques est de l’ordre :', 'du km par an ¶ du cm par an ¶ du m par jour ¶ du mm par siècle', 1, 'De 1 à 15 cm par an.'),
    Q('Une faille transformante est associée à :', 'des volcans ¶ des séismes sans volcan ¶ des dépôts de sel ¶ des glaciers', 1, 'Les plaques glissent l’une contre l’autre.'),
    Q('Le moteur principal des plaques est :', 'la rotation de la Terre ¶ la chaleur interne ¶ le vent ¶ la Lune', 1, 'Convection et traction de la plaque plongeante.'),
  ],
  controles: [['Atlantique', () => [5e8 / 2.8 / 1e6, 179, 0.6]], ['550/5,4', () => [550 / 5.4, 102, 0.2]]],
});
