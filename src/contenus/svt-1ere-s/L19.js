// SVT Première S, L19 : roches magmatiques, granite et basalte. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L19', {
  source: programme('Première S2', 'thème 7, roches magmatiques : granite et basalte'),
  objectifs: T`
Décrire et comparer le granite et le basalte.
Relier la structure à la vitesse de refroidissement.
Expliquer l’origine des magmas basaltiques et granitiques.
Exploiter des mesures : durée de refroidissement, densité, composition.`,
  prerequis: T`
Les grands types de roches (leçon L18).
Masse volumique et pourcentages.`,
  cours: T`
## 1. Magma, lave, roche
Un **magma** est un mélange à haute température de roche fondue, de cristaux et de gaz dissous. Quand il sort en surface et perd ses gaz, on l’appelle **lave**.

- Il se refroidit en **profondeur** : roche **plutonique** (granite, gabbro).
- Il se refroidit en **surface** : roche **volcanique** (basalte, rhyolite, andésite).

[[mise]]

## 2. Le granite
**À l’œil nu** : roche claire, dure, massive, **entièrement cristallisée**, à cristaux de plusieurs millimètres : structure **grenue**.

| Minéral | Aspect | Proportion |
|---|---|---|
| **Quartz** | gris, translucide, vitreux | 25 à 35 % |
| **Feldspaths** (orthose, plagioclase) | blancs ou roses, faces brillantes | 50 à 65 % |
| **Micas** (biotite noire, muscovite blanche) | paillettes | 5 à 15 % |

**Gisement** : grands **massifs** ou plutons, mis à nu par l’érosion. Exemple : Saraya, près de Kédougou.

**En paysage** : l’eau s’infiltre dans les fissures (**diaclases**), les feldspaths deviennent de l’argile ; il reste des **boules** de granite entourées de sable grossier, l’**arène granitique**.

## 3. Le basalte
**À l’œil nu** : roche sombre, dense, parfois creusée de **vacuoles** (anciennes bulles de gaz). On distingue peu de cristaux.

**Au microscope** : structure **microlitique**.

[[lames]]

- **phénocristaux** d’**olivine** (verte) et de **pyroxène** (noir), formés les premiers, en profondeur ;
- **microlites** de plagioclase, petites baguettes formées pendant la montée ;
- **verre**, non cristallisé, figé en surface.

La roche garde ainsi la trace d’un refroidissement en **trois temps**.

**Gisement** : **coulées**, filons, fond des **océans**. Au Cap-Vert, des laves de cette famille forment des **colonnes** (orgues), dues au retrait de la lave en se refroidissant.

## 4. Comparer
| | Granite | Basalte |
|---|---|---|
| Teinte | claire | sombre |
| Structure | grenue | microlitique |
| Refroidissement | lent (centaines de milliers d’années) | rapide (jours à années) |
| SiO₂ | environ 70 % : roche **acide** | environ 50 % : roche **basique** |
| Fer et magnésium | peu | beaucoup |
| Masse volumique | 2,7 g/cm³ | 2,9 à 3,0 g/cm³ |
| Où ? | croûte **continentale** | croûte **océanique**, volcans |

**Expérience.** On fait fondre de la vanilline (81 °C) et on la refroidit : sur une lame posée sur la glace, les cristaux sont **minuscules** ; sur une lame tiède, ils sont **grands**. La taille des cristaux dépend de la **vitesse de refroidissement**.

Le granite a pour équivalent volcanique la **rhyolite** ; le basalte a pour équivalent plutonique le **gabbro** : même composition, structure différente.

## 5. D’où viennent les magmas ?
**Magma basaltique.** Il vient de la **fusion partielle** (5 à 20 %) de la **péridotite** du manteau, entre 70 et 150 km de profondeur, quand la roche **remonte** et que la pression baisse. Le liquide, moins dense, monte.

**Magma granitique.** Il vient surtout de la **fusion partielle de la croûte continentale**, vers 650 à 750 °C, en présence d’eau, dans les chaînes de montagnes. Il est **visqueux** : il monte lentement et cristallise souvent avant d’atteindre la surface.

**Cristallisation fractionnée.** En refroidissant, un magma basaltique perd d’abord l’olivine et le pyroxène, qui tombent au fond. Le liquide restant s’**enrichit en silice**. Un même magma peut donc donner plusieurs roches.

## 6. Utilisations
Granite : dalles, monuments, gravier. Basalte : **ballast** des voies ferrées, routes, enrochements contre la mer. Les sols nés sur basalte sont fertiles.

## 7. Erreurs fréquentes
- Dire que le granite est une lave refroidie.
- Prendre les vacuoles du basalte pour des fossiles.
- Confondre roche « acide » (riche en silice) et solution acide (pH).`,
  figures: {
    mise: { titre: 'Où se forment granite et basalte ?', vue: [-0.6, 18.6, -1, 7.6], l: 500, objets: [['poly', [[0, 0], [0, 4], [9, 4], [10.4, 5.8], [11.2, 5.8], [12.6, 4], [18, 4], [18, 0]], { f: '#e7d8bd', c: 'n' }], ['poly', [[1, 0.6], [1.6, 2], [3.2, 2.7], [5, 2.2], [5.8, 0.6]], { f: '#fbcfe8', c: '#9d174d', e: 2 }], ['poly', [[10.6, 0], [10.7, 5.5], [10.9, 5.5], [11, 0]], { f: '#dc2626', c: '#dc2626' }], ['poly', [[11.1, 5.85], [12.75, 4.25], [15.8, 4.25], [16, 4], [12.6, 4], [11.2, 5.75]], { f: '#374151', c: '#111827' }], ['ell', 10.8, 0.5, 1.6, 0.55, { f: '#ef4444', c: '#b91c1c' }], ['txt', 3.4, 1.35, 'granite', { s: 14 }], ['txt', 4.8, 3.3, 'refroidissement lent', { s: 12, c: 'b' }], ['txt', 15, 5.1, 'coulée de basalte', { s: 13 }], ['txt', 15, 5.75, 'refroidissement rapide', { s: 12, c: 'b' }], ['txt', 14.3, 0.8, 'réservoir de magma', { s: 13, c: 'r' }], ['txt', 7.6, 4.5, 'surface', { s: 12, c: 'g' }], ['txt', 10.8, 6.6, 'volcan', { s: 13 }]] },
    lames: { titre: 'Lames minces : granite (à gauche) et basalte (à droite), schémas.', vue: [-3.4, 21.4, -1.4, 6.6], l: 520, objets: [['rect', 0, 0, 6, 6, { f: '#e5e7eb', c: 'n', e: 2 }], ...[[[0, 0], [2.1, 0], [2.6, 1.7], [1, 2.5], [0, 1.7]], [[2.1, 0], [4.5, 0], [4.7, 1.5], [2.6, 1.7]], [[4.5, 0], [6, 0], [6, 2.7], [4.7, 1.5]], [[0, 1.7], [1, 2.5], [1.3, 4.3], [0, 4.5]], [[1, 2.5], [2.6, 1.7], [3.6, 3.4], [1.3, 4.3]], [[2.6, 1.7], [4.7, 1.5], [6, 2.7], [5, 3.9], [3.6, 3.4]], [[0, 4.5], [1.3, 4.3], [2.4, 6], [0, 6]], [[1.3, 4.3], [3.6, 3.4], [4.2, 6], [2.4, 6]], [[3.6, 3.4], [5, 3.9], [6, 2.7], [6, 6], [4.2, 6]]].map((p, i) => ['poly', p, { f: ['#cbd5e1', '#fbcfe8', '#57534e', '#fbcfe8', '#cbd5e1', '#fdf2f8', '#57534e', '#fbcfe8', '#cbd5e1'][i], c: '#334155' }]), ['rect', 12, 0, 6, 6, { f: '#4b5563', c: 'n', e: 2 }], ...[[12.4, 0.7, 13.2, 1.1], [13.7, 0.5, 14.4, 0.3], [15.2, 0.8, 16, 0.6], [16.8, 0.5, 17.5, 0.9], [12.5, 2.3, 12.9, 3], [16.6, 1.9, 17.4, 1.7], [14, 1.4, 14.7, 1.6], [12.7, 4.1, 13.4, 4.4], [14.2, 4.6, 14.9, 4.3], [13.1, 5.3, 13.9, 5.5], [15.2, 5.3, 15.6, 4.6], [16.5, 5.4, 17.3, 5.1], [17.2, 2.7, 17.6, 3.4], [15.4, 1.7, 16, 2]].map(([a, b, c, d]) => ['seg', a, b, c, d, { c: '#f1f5f9', e: 2.6 }]), ['poly', [[13.4, 2.2], [14.6, 2], [15.1, 2.9], [14.3, 3.8], [13.3, 3.3]], { f: '#a3e635', c: '#3f6212' }], ['poly', [[15.8, 3], [16.9, 3.1], [16.8, 4.3], [15.9, 4.2]], { f: '#1c1917', c: '#a8a29e' }], ...[[1.2, 1.2, -0.5, 1.2, 'quartz', 'end'], [0.6, 3.3, -0.5, 3.5, 'feldspath', 'end'], [1, 5.3, -0.5, 5.5, 'mica', 'end']].flatMap((x) => legende([x], 12)), ...legende([[14.4, 2.6, 11.6, 3.4, 'olivine', 'end'], [16.6, 3.8, 18.5, 4.5, 'pyroxène'], [17.2, 1.75, 18.5, 1.9, 'microlite'], [16.4, 1.2, 18.5, 0.6, 'verre']], 12), ['txt', 3, -0.8, 'grenue', { s: 14 }], ['txt', 15, -0.8, 'microlitique', { s: 14 }]] },
  },
  essentiel: [
    ['d', 'Granite', 'Roche plutonique claire, grenue : quartz, feldspaths, micas.'],
    ['d', 'Basalte', 'Roche volcanique sombre, microlitique : olivine, pyroxène, plagioclase, verre.'],
    ['p', 'Vitesse de refroidissement', 'Lente : grands cristaux. Rapide : petits cristaux et verre.'],
    ['p', 'Origine', 'Basalte : fusion partielle du manteau. Granite : surtout fusion partielle de la croûte continentale.'],
    ['p', 'Composition', 'Granite : 70 % de SiO₂. Basalte : 50 % de SiO₂, riche en fer et en magnésium.'],
  ],
  exemples: [
    X('Lire l’histoire d’un basalte', T`Une lame mince montre deux gros cristaux d’olivine, de nombreuses petites baguettes de plagioclase et du verre. Reconstituer le refroidissement.`,
      T`Les gros cristaux ont eu le temps de grandir : refroidissement lent dans le réservoir. ¶ Les microlites sont apparus pendant la montée, plus rapide. ¶ Le verre s’est figé en surface, sans avoir le temps de cristalliser.`,
      'Trois étapes : réservoir, montée, éruption.'),
    X('Comparer deux roches de même composition', T`Un gabbro et un basalte contiennent tous deux 50 % de SiO₂ et les mêmes minéraux, mais le gabbro est grenu. Conclure.`,
      T`Même composition : le même type de magma. ¶ Structure grenue : refroidissement lent, en profondeur, pour le gabbro. ¶ Structure microlitique : refroidissement rapide, en surface, pour le basalte.`,
      'Ils sont issus d’un même magma, refroidi à des profondeurs différentes.'),
    X('Temps de refroidissement', T`La durée de refroidissement est proportionnelle au carré de l’épaisseur. Une coulée de 1 m se refroidit en 12 jours environ. Estimer la durée pour une coulée de 10 m, puis pour un pluton de 2 km.`,
      T`10 m : $10^2 = 100$ fois plus, soit 1 200 jours, un peu plus de 3 ans. ¶ 2 000 m : $2000^2 = 4 \times 10^6$ fois plus, soit $4{,}8 \times 10^{7}$ jours. ¶ $\dfrac{4{,}8 \times 10^{7}}{365} \approx 1{,}3 \times 10^{5}$ ans.`,
      'Environ 130 000 ans pour le pluton : ses cristaux ont eu le temps de grandir.'),
  ],
  exercices: [
    C(1, 'Les trois minéraux principaux du granite sont :', 'olivine, pyroxène, verre ¶ quartz, feldspath, mica ¶ calcite, argile, quartz ¶ mica, calcite, olivine', 1, 'On les voit à l’œil nu.'),
    C(1, 'Le basalte est une roche :', 'plutonique ¶ volcanique ¶ sédimentaire ¶ métamorphique', 1, 'Elle se forme en surface.'),
    C(1, 'Le verre du basalte est :', 'un minéral dur ¶ une partie non cristallisée ¶ un fossile ¶ du quartz', 1, 'Il s’est figé trop vite.'),
    C(1, 'La croûte océanique est faite surtout de :', 'granite ¶ calcaire ¶ basalte et gabbro ¶ gneiss', 2, 'Roches sombres et denses.'),
    N(1, 'Un bloc de basalte de 0,5 m³ a une masse volumique de 2,9 t/m³. Quelle est sa masse, en tonnes ?', 1.45, T`$0{,}5 \times 2{,}9 = 1{,}45$ t.`, { unite: 't', calc: () => 0.5 * 2.9, tol: 1e-6 }),
    N(2, 'Dans une lame mince de granite, on compte 200 points : 62 tombent sur du quartz. Quel est le pourcentage de quartz ?', 31, T`$\dfrac{62}{200} = 0{,}31$ : soit 31 %.`, { unite: '%', calc: () => 31 }),
    L(2, T`On observe trois lames de vanilline refroidies à 5 °C, 20 °C et 40 °C. Les cristaux mesurent en moyenne 0,2 mm, 1,5 mm et 6 mm.

1. Quelle hypothèse cette expérience teste-t-elle ?
2. Conclure et appliquer au granite, au basalte et à l’obsidienne (roche volcanique entièrement vitreuse).
3. Pourquoi ce modèle n’est-il pas parfait ?`,
      T`La taille des cristaux dépend de la **vitesse de refroidissement**. ¶ Plus le refroidissement est lent, plus les cristaux sont **grands** : granite, très lent ; basalte, rapide ; obsidienne, presque instantané. ¶ La vanilline est un corps organique pur ; un magma est un mélange, à plus de 700 °C, avec des gaz, et se refroidit sur des durées sans commune mesure.`),
    L(2, T`Au bord d’une falaise du Cap-Vert, une lave sombre recouvre une couche d’argile. L’argile est rouge et durcie sur 20 cm sous la lave ; la base de la lave est très finement cristallisée.

1. Expliquer la couleur de l’argile.
2. Pourquoi la base de la lave a-t-elle des cristaux plus petits que son centre ?
3. Comment distinguer cette coulée d’un filon qui se serait glissé entre deux couches ?`,
      T`Elle a été **cuite** par la lave à plus de 1 000 °C ; le fer s’est oxydé. ¶ Au contact du sol froid, le refroidissement a été plus **rapide**. ¶ Un filon cuirait la couche du dessous **et** celle du dessus ; une coulée ne cuit que celle du **dessous**.`),
    N(2, 'Une fusion partielle de 10 % affecte 50 km³ de péridotite. Quel volume de magma, en km³, obtient-on environ ?', 5, T`$0{,}10 \times 50 = 5$ km³.`, { unite: 'km³', calc: () => 5, tol: 1e-6 }),
    L(2, T`Pourquoi le granite d’un monument de Dakar résiste-t-il mieux à la pluie qu’une façade en calcaire, alors qu’un massif de granite de Kédougou est transformé en sable et en argile sur plusieurs mètres ?`,
      T`Le calcaire se **dissout** dans l’eau de pluie, légèrement acide ; le granite ne réagit presque pas à l’échelle d’une vie humaine. ¶ À Kédougou, l’eau agit depuis des **millions d’années**, dans un climat chaud, le long des fissures : les **feldspaths** se transforment en argile, les grains de quartz sont libérés.`),
    N(3, 'Un magma contient 50 % de SiO₂. On retire 40 % de sa masse sous forme de cristaux à 42 % de SiO₂. Quel est le pourcentage de SiO₂ du liquide restant ? Arrondir à 0,1 près.', 55.3, T`Pour 100 g : 50 g de SiO₂. ¶ Cristaux : 40 g, contenant $0{,}42 \times 40 = 16{,}8$ g. ¶ Liquide : 60 g contenant $50 - 16{,}8 = 33{,}2$ g, soit $\dfrac{33{,}2}{60} \approx 0{,}553$ : 55,3 %. Le liquide s’est enrichi en silice.`, { unite: '%', tol: 0.06, calc: () => (100 * (50 - 0.42 * 40)) / 60 }),
    L(3, T`**Trois roches d’un même volcan.** On analyse des laves émises successivement.

| | Lave 1 (la plus ancienne) | Lave 2 | Lave 3 |
|---|---|---|---|
| SiO₂ (%) | 49 | 56 | 69 |
| MgO (%) | 8 | 3,5 | 0,5 |
| Olivine | abondante | rare | absente |
| Quartz | absent | absent | présent |
| Température d’émission (°C) | 1 180 | 1 000 | 800 |

1. Décrire l’évolution de la composition.
2. Proposer une explication à l’aide de la cristallisation fractionnée.
3. Quelle lave est la plus visqueuse ? Quel type d’éruption prévoir ?
4. Où chercher les cristaux d’olivine manquants ? À quelle roche ressembleraient-ils ?`,
      T`SiO₂ **augmente**, MgO **diminue**, l’olivine disparaît, le quartz apparaît, la température baisse. ¶ Dans le réservoir, l’**olivine**, riche en magnésium et pauvre en silice, cristallise la première et **se dépose** ; le liquide s’enrichit en silice et s’appauvrit en magnésium. ¶ La **lave 3** (riche en silice, plus froide) : les gaz s’échappent mal, éruption **explosive**. ¶ Au **fond du réservoir** ; l’accumulation d’olivine et de pyroxène ressemblerait à une **péridotite**.`),
  ],
  questions: [
    V('Pourquoi le basalte est-il plus lourd que le granite, à volume égal ?', 'Il contient plus de fer et de magnésium, dans des minéraux denses comme l’olivine et le pyroxène.'),
    V('D’où viennent les trous de certaines laves ?', 'De bulles de gaz : quand la pression baisse, les gaz dissous se dégagent, comme dans une boisson gazeuse qu’on ouvre.'),
    V('Trouve-t-on du granite au fond des océans ?', 'Presque pas : la croûte océanique est faite de basalte et de gabbro.'),
    V('Pourquoi les orgues ont-elles souvent six côtés ?', 'En refroidissant, la lave se rétracte et se fissure ; la forme à six côtés est celle qui libère le mieux les tensions.'),
  ],
  quiz: [
    Q('La structure du granite est :', 'microlitique ¶ grenue ¶ vitreuse ¶ détritique', 1, 'Tous les cristaux sont visibles.'),
    Q('Le magma basaltique vient de la fusion partielle :', 'du calcaire ¶ de la péridotite du manteau ¶ du noyau ¶ de l’argile', 1, 'Quand le manteau remonte.'),
    Q('L’équivalent volcanique du granite est :', 'le gabbro ¶ la rhyolite ¶ le basalte ¶ le marbre', 1, 'Même composition, structure différente.'),
    Q('L’arène granitique est :', 'une lave ¶ un sable grossier issu du granite altéré ¶ un minéral ¶ un cratère', 1, 'Elle contient quartz, feldspaths abîmés et argile.'),
    Q('Un magma granitique est, par rapport à un magma basaltique :', 'plus fluide ¶ plus visqueux ¶ plus chaud ¶ plus riche en fer', 1, 'Il contient plus de silice.'),
    Q('Les phénocristaux d’olivine se sont formés :', 'en surface ¶ en profondeur, avant l’éruption ¶ après le refroidissement ¶ dans la mer', 1, 'Ils ont eu le temps de grandir.'),
  ],
  controles: [['pluton', () => [(12 * 2000 ** 2) / 365, 131507, 1]]],
});
