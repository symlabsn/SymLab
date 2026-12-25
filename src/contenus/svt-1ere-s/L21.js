// SVT Première S, L21 : roches métamorphiques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L21', {
  source: programme('Première S2', 'thème 7, roches métamorphiques'),
  objectifs: T`
Définir le métamorphisme et ses facteurs.
Distinguer métamorphisme de contact et métamorphisme régional.
Décrire schistosité et foliation et les roches qui les portent.
Utiliser des minéraux repères dans un diagramme pression-température.`,
  prerequis: T`
Les grands types de roches (leçon L18).
Pression : force par unité de surface (physique).`,
  cours: T`
## 1. Qu’est-ce que le métamorphisme ?
**Définition.** Le **métamorphisme** est l’ensemble des transformations **à l’état solide** d’une roche soumise à de nouvelles conditions de **température** et de **pression**.

La **composition chimique** globale change peu ; ce sont les **minéraux** et la **structure** qui changent.

**Facteurs**

| Facteur | Origine | Effet |
|---|---|---|
| Température | profondeur : environ **30 °C par km** ; magma proche | recristallisation, nouveaux minéraux |
| Pression due au poids des roches | profondeur : environ **0,27 GPa** pour 10 km | minéraux plus denses |
| Contraintes orientées | collision de plaques | aplatissement, feuillets |
| Fluides (eau, CO₂) | libérés par les minéraux | accélèrent les réactions |
| Temps | | millions d’années |

Limites : en dessous de 200 °C environ, on parle de diagenèse ; au-dessus de 650 à 700 °C, avec de l’eau, la roche commence à **fondre**.

## 2. Deux types de métamorphisme
**a) De contact.** Un magma chauffe les roches qui l’entourent. La zone transformée, l’**auréole**, va de quelques mètres à quelques kilomètres.

[[aureole]]

La température domine ; il n’y a pas de feuillets. Un calcaire devient un **marbre**, une argile une **cornéenne**, dure et compacte.

**b) Régional.** Il touche de vastes régions, dans les **chaînes de montagnes** : pression, température et déformation agissent ensemble. Exemple : le socle de la région de Kédougou.

## 3. Structures orientées
[[feuillets]]

- **Schistosité** : la roche se débite en feuillets minces, perpendiculaires au raccourcissement.
- **Foliation** : lits de minéraux **clairs** (quartz, feldspath) et **sombres** (mica) alternés, avec recristallisation.

> **À ne pas confondre.** La **stratification** vient du dépôt ; la schistosité vient de la déformation. Elles peuvent se recouper.

## 4. Des séries de transformations
Quand le métamorphisme augmente :

$$\text{argile} \rightarrow \text{schiste} \rightarrow \text{micaschiste} \rightarrow \text{gneiss} \rightarrow \text{migmatite}$$

La **migmatite** est un gneiss qui a commencé à fondre.

| Roche de départ | Roche métamorphique |
|---|---|
| Argile | schiste, micaschiste, gneiss |
| Grès | **quartzite** |
| Calcaire | **marbre** |
| Granite | **orthogneiss** |
| Basalte, gabbro | amphibolite, puis éclogite (forte pression) |

## 5. Des minéraux repères
Un même mélange chimique donne des minéraux différents selon la pression et la température. Trois minéraux ont la **même formule**, Al₂SiO₅ :

[[pt]]

- **andalousite** : basse pression ;
- **disthène** : haute pression ;
- **sillimanite** : haute température.

La présence de l’un d’eux indique donc dans quelles conditions la roche s’est formée : c’est un **thermomètre** et un **baromètre** des profondeurs.

**Gradient géothermique** $= \dfrac{\Delta T}{\Delta z}$. Il distingue les contextes : fort près d’un magma, moyen dans une collision, faible dans une **subduction**.

## 6. Le retour en surface
Les roches remontent par soulèvement et érosion. Elles gardent leurs minéraux de profondeur, car les réactions inverses sont très lentes à froid et sans eau : c’est ce qui permet de lire leur histoire.

## 7. Utilisations
**Marbre** : décoration, chaux ; au Sénégal, à Ibel, près de Kédougou. **Quartzite** : gravier. **Ardoise** : toitures. **Grenat** : abrasif.

## 8. Erreurs fréquentes
- Parler de fusion : le métamorphisme se fait à l’état solide.
- Appeler « schiste » toute roche en couches.
- Croire que le marbre veiné contient des fossiles.`,
  figures: {
    aureole: { titre: 'Auréole de métamorphisme autour d’un granite, vue en coupe.', vue: [-0.6, 18, -0.8, 6.6], l: 480, objets: [['rect', 0, 0, 12, 5, { f: '#fef3c7', c: 'n' }], ['poly', [[2, 0], [2.4, 2.6], [4, 4], [6.4, 4.2], [8.6, 3.4], [9.7, 1.8], [9.9, 0]], { f: '#fdba74', c: '#c2410c' }], ['poly', [[2.9, 0], [3.3, 2], [4.6, 3.1], [6.2, 3.3], [7.9, 2.6], [8.7, 1.4], [8.9, 0]], { f: '#f87171', c: '#b91c1c' }], ['poly', [[3.8, 0], [4.2, 1.5], [5.2, 2.3], [6.2, 2.4], [7.2, 1.8], [7.8, 0.9], [7.9, 0]], { f: '#fbcfe8', c: '#9d174d', e: 2 }], ['txt', 5.9, 1, 'granite', { s: 14 }], ['rect', 12.8, 4.2, 0.9, 0.7, { f: '#fef3c7', c: 'n' }], ['txt', 13.9, 4.45, 'roche intacte', { s: 12, a: 'start' }], ['rect', 12.8, 3, 0.9, 0.7, { f: '#fdba74', c: 'n' }], ['txt', 13.9, 3.25, 'schiste tacheté', { s: 12, a: 'start' }], ['rect', 12.8, 1.8, 0.9, 0.7, { f: '#f87171', c: 'n' }], ['txt', 13.9, 2.05, 'cornéenne', { s: 12, a: 'start' }], ['txt', 6, 5.5, 'température décroissante en s’éloignant du granite', { s: 12, c: 'r' }]] },
    feuillets: { titre: 'Sous une contrainte orientée, les minéraux plats se disposent en feuillets.', vue: [-1.6, 17.6, -1.4, 5.4], l: 500, objets: [['rect', 0, 0, 5, 4, { f: '#f1f5f9', c: 'n' }], ...[[0.8, 0.8, 30], [2, 1.2, 100], [3.4, 0.7, 150], [4.3, 1.7, 60], [1, 2.3, 130], [2.4, 2.5, 20], [3.6, 2.9, 80], [1.6, 3.4, 170], [4.3, 3.4, 40], [2.9, 1.8, 120]].map(([x, y, a]) => { const r = (a * Math.PI) / 180; return ['seg', x - 0.38 * Math.cos(r), y - 0.38 * Math.sin(r), x + 0.38 * Math.cos(r), y + 0.38 * Math.sin(r), { c: 'n', e: 3 }]; }), ['vec', 6.3, 2, 9.1, 2, '', { c: 'g' }], ['txt', 7.7, 2.5, 'temps, P et T', { s: 12, c: 'g' }], ['rect', 11.4, -0.4, 3.4, 4.8, { f: '#f1f5f9', c: 'n' }], ...[11.9, 12.6, 13.3, 14].flatMap((x, i) => [0.3, 1.4, 2.5, 3.6].map((y) => ['seg', x + (i % 2) * 0.1, y - 0.4, x + (i % 2) * 0.1, y + 0.4, { c: 'n', e: 3 }])), ['vec', 9.7, 2, 11.2, 2, '', { c: 'r', e: 3 }], ['vec', 16.5, 2, 15, 2, '', { c: 'r', e: 3 }], ['txt', 2.5, -0.8, 'argile', { s: 14 }], ['txt', 13.1, -1, 'schiste', { s: 14 }]] },
    pt: { titre: 'Domaines de stabilité de trois minéraux de formule Al_2SiO_5 (valeurs arrondies).', vue: [0, 940, 0, 1.12], l: 430, h: 270, axes: { x: 'température (°C)', y: 'pression (GPa)', px: 100, py: 0.2 }, objets: [['seg', 200, 0.14, 500, 0.4, { c: 'r', e: 2.6 }], ['seg', 500, 0.4, 800, 0.98, { c: 'r', e: 2.6 }], ['seg', 500, 0.4, 780, 0.02, { c: 'r', e: 2.6 }], ['txt', 330, 0.7, 'disthène', { s: 15, c: 'b' }], ['txt', 460, 0.17, 'andalousite', { s: 15, c: 'b' }], ['txt', 760, 0.45, 'sillimanite', { s: 15, c: 'b' }], ['pt', 500, 0.4, '', { c: 'n' }]] },
  },
  essentiel: [
    ['d', 'Métamorphisme', 'Transformation d’une roche à l’état solide, sous l’effet de la pression et de la température.'],
    ['p', 'De contact', 'Autour d’un magma : température ; cornéenne, marbre.'],
    ['p', 'Régional', 'Dans les chaînes de montagnes : schistes, micaschistes, gneiss.'],
    ['p', 'Série argileuse', 'Argile, schiste, micaschiste, gneiss, puis migmatite.'],
    ['p', 'Minéraux repères', 'Andalousite, disthène, sillimanite : ils indiquent pression et température.'],
  ],
  exemples: [
    X('Estimer une profondeur', T`Une roche s’est transformée à 450 °C, dans une région où la température augmente de 30 °C par km. La température de surface est de 30 °C. À quelle profondeur était-elle ? Quelle épaisseur de roches l’érosion a-t-elle enlevée ?`,
      T`Écart de température : $450 - 30 = 420$ °C. ¶ Profondeur : $\dfrac{420}{30} = 14$ km.`,
      'La roche était à 14 km ; l’érosion et le soulèvement ont fait disparaître 14 km de terrains.'),
    X('Utiliser le diagramme', T`Un micaschiste contient du disthène et s’est formé à 550 °C. Que peut-on dire de la pression ? et de la profondeur (0,027 GPa par km) ?`,
      T`À 550 °C, le disthène n’est stable qu’au-dessus de 0,5 GPa environ (limite avec la sillimanite). ¶ Profondeur minimale : $\dfrac{0{,}5}{0{,}027} \approx 18{,}5$ km.`,
      'Au moins 0,5 GPa, soit plus de 18 km de profondeur.'),
    X('Retrouver la roche de départ', T`Trois roches métamorphiques contiennent : A, 98 % de calcite ; B, 95 % de quartz ; C, mica, quartz et disthène. Quelles étaient les roches de départ ?`,
      T`La composition chimique globale est conservée. ¶ A : carbonate de calcium, donc calcaire. ¶ B : silice, donc grès. ¶ C : riche en aluminium, donc argile.`,
      'A : marbre issu d’un calcaire. B : quartzite issu d’un grès. C : micaschiste issu d’une argile.'),
  ],
  exercices: [
    C(1, 'Le quartzite provient de la transformation :', 'd’un calcaire ¶ d’un grès ¶ d’un basalte ¶ d’une argile', 1, 'Il est presque entièrement formé de quartz.'),
    C(1, 'Le métamorphisme de contact se produit :', 'au fond des lacs ¶ autour d’un magma ¶ dans les dunes ¶ sur la Lune seulement', 1, 'La chaleur du magma transforme les roches voisines.'),
    C(1, 'Une roche à lits clairs et sombres alternés est :', 'un grès ¶ un gneiss ¶ un basalte ¶ une cornéenne', 1, 'C’est la foliation.'),
    N(1, 'Avec un gradient de 30 °C par km et 25 °C en surface, quelle est la température à 10 km, en °C ?', 325, T`$25 + 30 \times 10 = 325$ °C.`, { unite: '°C', calc: () => 25 + 300 }),
    C(1, 'Dans le métamorphisme, la composition chimique globale de la roche :', 'change complètement ¶ change peu ¶ devient celle du basalte ¶ perd toute sa silice', 1, 'Les atomes se réorganisent en nouveaux minéraux.'),
    N(2, 'Une roche s’est formée sous une pression de 0,81 GPa. Avec 0,027 GPa par km, à quelle profondeur était-elle, en km ?', 30, T`$\dfrac{0{,}81}{0{,}027} = 30$ km.`, { unite: 'km', calc: () => 0.81 / 0.027, tol: 1e-6 }),
    L(2, T`À l’aide du diagramme du cours, nommer le minéral stable (andalousite, disthène ou sillimanite) dans les conditions suivantes : a) 400 °C et 0,2 GPa ; b) 400 °C et 0,8 GPa ; c) 800 °C et 0,5 GPa. Quelle profondeur correspond à b) (0,027 GPa par km) ?`,
      T`a) **Andalousite** (sous la limite). ¶ b) **Disthène**. ¶ c) **Sillimanite**. ¶ $\dfrac{0{,}8}{0{,}027} \approx 29{,}6$ : environ **30 km**.`),
    L(2, T`On s’approche d’un massif de granite en partant d’une argile : à 2 km, argile normale ; à 800 m, schiste à taches ; à 100 m, roche dure, sans feuillets, à andalousite.

1. Expliquer cette succession.
2. Quel est le type de métamorphisme ? Pourquoi n’y a-t-il pas de feuillets près du granite ?
3. Quelle est la largeur de l’auréole ?`,
      T`Plus on est **proche** du granite, plus la température atteinte était élevée. ¶ Métamorphisme **de contact** : la température agit seule, sans contrainte orientée. ¶ Elle est comprise entre **800 m et 2 km**.`),
    N(2, 'Dans une subduction, une roche atteint 60 km à 480 °C, avec 0 °C au fond de la mer. Quel est le gradient, en °C par km ?', 8, T`$\dfrac{480}{60} = 8$ °C par km : très faible, car la plaque froide s’enfonce vite.`, { unite: '°C/km', calc: () => 480 / 60 }),
    L(2, T`Sur un même rocher, un élève voit des bancs de grès inclinés de 20° et des feuillets presque verticaux qui les traversent.

1. Nommer chaque plan et son origine.
2. Quelle était la direction du raccourcissement ?
3. Lequel des deux plans est le plus ancien ?`,
      T`Les bancs : **stratification**, due au dépôt. Les feuillets : **schistosité**, due à la déformation. ¶ Perpendiculaire aux feuillets : **horizontale**. ¶ La **stratification** : la schistosité la recoupe.`),
    N(3, 'Une roche formée à 0,54 GPa (0,027 GPa par km) est remontée en surface en 25 Ma. Quelle est sa vitesse moyenne de remontée, en mm par an ?', 0.8, T`Profondeur : $\dfrac{0{,}54}{0{,}027} = 20$ km. ¶ Vitesse : $\dfrac{20\,000\,000}{25\,000\,000} = 0{,}8$ mm par an.`, { unite: 'mm/an', calc: () => ((0.54 / 0.027) * 1e6) / 25e6, tol: 1e-6 }),
    L(3, T`**L’histoire d’un micaschiste.** Un micaschiste à grenat contient de petits cristaux de disthène entourés de sillimanite. Les analyses donnent deux étapes : étape 1, 550 °C et 0,9 GPa ; étape 2, 700 °C et 0,5 GPa. Un filon de granite, issu de la fusion de roches voisines, recoupe les feuillets.

1. Calculer la profondeur à chaque étape (0,027 GPa par km).
2. Décrire le trajet de la roche en pression et en température. Pourquoi la température augmente-t-elle alors que la roche remonte ?
3. Quel contexte géologique explique ces valeurs ?
4. Pourquoi du disthène a-t-il subsisté ?
5. Placer dans l’ordre : dépôt de l’argile, étape 1, étape 2, filon de granite, érosion.`,
      T`Étape 1 : $\dfrac{0{,}9}{0{,}027} \approx 33$ km ; étape 2 : $\dfrac{0{,}5}{0{,}027} \approx 18{,}5$ km. ¶ Enfouissement profond, puis **remontée** avec réchauffement : la croûte épaissie se réchauffe lentement par la radioactivité de ses roches, avec du retard sur l’enfouissement. ¶ Une **collision** : la croûte est épaissie, puis amincie par l’érosion et l’étirement. ¶ La transformation en sillimanite n’a pas été **complète**, faute de temps ou d’eau. ¶ Dépôt, étape 1, étape 2, filon (il recoupe les feuillets), érosion.`),
  ],
  questions: [
    V('Pourquoi un marbre n’a-t-il pas de fossiles ?', 'La calcite des coquilles a recristallisé : leur forme a disparu.'),
    V('Une météorite peut-elle provoquer un métamorphisme ?', 'Oui : le choc crée en un instant une pression et une température énormes, avec des minéraux particuliers.'),
    V('Pourquoi trouve-t-on des grenats dans certains schistes ?', 'Le grenat apparaît quand la pression et la température augmentent dans une roche riche en aluminium et en fer.'),
    V('Pourquoi dit-on que l’eau aide le métamorphisme ?', 'Elle transporte les ions entre les grains et accélère les réactions.'),
  ],
  quiz: [
    Q('La schistosité est due :', 'au dépôt en couches ¶ à une contrainte orientée ¶ au refroidissement rapide ¶ à l’altération', 1, 'Elle est perpendiculaire au raccourcissement.'),
    Q('Une migmatite est une roche :', 'intacte ¶ qui a commencé à fondre ¶ volcanique ¶ meuble', 1, 'Elle associe gneiss et granite.'),
    Q('Al₂SiO₅ à haute pression et température modérée donne :', 'le quartz ¶ le disthène ¶ la calcite ¶ l’olivine', 1, 'C’est un minéral dense.'),
    Q('Une cornéenne se forme :', 'par dépôt ¶ au contact d’un magma ¶ par évaporation ¶ dans une rivière', 1, 'Elle est dure et sans feuillets.'),
    Q('Le métamorphisme régional est lié surtout :', 'aux dunes ¶ aux chaînes de montagnes ¶ aux marées ¶ aux lagunes', 1, 'Pression, température et déformation y agissent ensemble.'),
    Q('L’équivalent métamorphique d’un granite est :', 'un marbre ¶ un orthogneiss ¶ un schiste ardoisier ¶ un grès', 1, 'Même composition, avec une foliation.'),
  ],
  controles: [['0,5/0,027', () => [0.5 / 0.027, 18.5, 0.05]], ['0,9/0,027', () => [0.9 / 0.027, 33.3, 0.05]], ['limite à 550 °C', () => [0.4 + (50 / 300) * 0.58, 0.5, 0.01]]],
});
