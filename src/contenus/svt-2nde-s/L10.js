// SVT Seconde S, L10 : évolution des êtres vivants. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

// Cœur schématique : oreillettes en haut, ventricules en bas. Rouge : sang oxygéné ; bleu : non oxygéné ; violet : mélangé.
const coeur = (x, nom, o, v, extra = []) => [
  ...o.map((f, i) => ['ell', x + (o.length === 1 ? 0 : i ? 0.95 : -0.95), 5.2, o.length === 1 ? 1.2 : 0.85, 0.8, { f, c: 'n' }]),
  ...v.map((f, i) => ['poly', v.length === 1 ? [[x - 1.7, 4.2], [x + 1.7, 4.2], [x, 1.4]] : i ? [[x + 0.06, 4.2], [x + 1.7, 4.2], [x + 0.06, 1.4]] : [[x - 0.06, 4.2], [x - 1.7, 4.2], [x - 0.06, 1.4]], { f, c: 'n' }]),
  ...extra,
  ['txt', x, 0.6, nom, { s: 12 }],
];

export default chapitre('svt-2nde-s:L10', {
  source: programme('Seconde S', 'leçon 10'),
  objectifs: T`
Comparer le cœur et l’encéphale des Vertébrés et en tirer des arguments en faveur de l’évolution.
Citer les autres arguments : fossiles, anatomie, embryologie, molécules.
Lire un arbre de parenté.
Présenter les idées de Lamarck, de Darwin et la théorie synthétique.
Expliquer la sélection naturelle et la formation d’une nouvelle espèce.`,
  prerequis: T`
Notion d’espèce et classification (leçon L8).
Variation, mutation et somation (leçon L9).
Fossiles et temps géologiques (collège).`,
  cours: T`
## 1. L’idée d’évolution
L’**évolution** est la transformation des espèces au cours du temps. Les espèces actuelles descendent d’espèces plus anciennes, différentes, et toutes ont des **ancêtres communs**. Cette idée repose sur des faits observés dans plusieurs sciences.

La vie est apparue il y a environ 3,5 milliards d’années ou plus. Les premiers Vertébrés datent d’environ 500 millions d’années (Ma), les premiers Tétrapodes de 370 Ma, les premiers Mammifères d’un peu plus de 200 Ma. L’espèce *Homo sapiens* a environ 300 000 ans.

## 2. Un premier fait : le cœur des Vertébrés
Tous les Vertébrés ont un cœur formé d’**oreillettes**, qui reçoivent le sang, et de **ventricules**, qui le chassent. Le plan est le même, mais le cloisonnement varie.

[[coeurs]]

| Groupe | Oreillettes | Ventricules | Circulation |
|---|---|---|---|
| Poissons osseux | 1 | 1 | **simple** : le sang passe une fois par le cœur à chaque tour |
| Amphibiens | 2 | 1 | double ; mélange partiel des sangs |
| Reptiles | 2 | 1, partiellement cloisonné (2 chez les crocodiles) | double ; mélange réduit |
| Oiseaux et Mammifères | 2 | 2 | **double et complète** : pas de mélange |

**Interprétation.** Le cœur se complique du poisson au mammifère. Chez les Oiseaux et les Mammifères, les organes reçoivent un sang très riche en dioxygène, ce qui permet une forte activité et une **température constante**.

## 3. Un deuxième fait : l’encéphale
L’encéphale des Vertébrés comprend toujours les mêmes parties, dans le même ordre : **lobes olfactifs, hémisphères cérébraux, lobes optiques, cervelet, bulbe rachidien**.

[[encephales]]

- Chez le **poisson**, les hémisphères sont petits et les lobes optiques importants.
- Des Amphibiens aux Mammifères, les **hémisphères cérébraux** grandissent ; chez les Mammifères, ils recouvrent les autres parties et, chez beaucoup, se plissent en **circonvolutions**.
- Le **cervelet**, qui règle l’équilibre, est très développé chez les Oiseaux et les Mammifères.

Un **même plan d’organisation** avec des différences progressives s’explique simplement par une origine commune.

> **Attention.** Le poisson actuel n’est pas l’ancêtre de la grenouille actuelle. Ce sont des **cousins** : ils partagent un ancêtre disparu.

## 4. Les autres arguments
**Anatomie comparée.** Le bras de l’homme, l’aile de la chauve-souris, la patte du cheval et la nageoire de la baleine ont les mêmes os : humérus ; radius et cubitus ; carpe, métacarpe et phalanges. Ces organes, de même origine mais de fonctions différentes, sont **homologues**.

[[membres]]

L’aile de l’insecte et celle de l’oiseau ont la même fonction, mais pas la même structure : elles sont **analogues** et ne prouvent pas une parenté. Des organes réduits et sans grand rôle, comme les os du bassin de la baleine, sont des **vestiges**.

**Paléontologie.** Les fossiles se succèdent dans un ordre précis : les poissons avant les amphibiens, les reptiles avant les mammifères. Certains présentent des caractères intermédiaires : l’***Archaeopteryx*** (150 Ma) avait des plumes et des ailes, mais aussi des dents, des griffes et une longue queue osseuse. L’***Ichthyostega*** (environ 365 Ma) avait des pattes et une nageoire caudale.

**Embryologie.** Les jeunes embryons de poisson, de poule et d’homme se ressemblent : tous présentent des fentes dans la région du cou et une queue.

**Biologie moléculaire.** Tous les êtres vivants utilisent l’ADN et le même code génétique. Plus deux espèces sont proches, plus leurs molécules se ressemblent. Nombre de différences entre le cytochrome c de l’homme (environ cent acides aminés) et celui d’autres espèces :

| Chimpanzé | Macaque | Cheval | Poulet | Thon | Levure |
|---|---|---|---|---|---|
| 0 | 1 | 12 | 13 | 21 | 45 |

[[arbre]]

## 5. Les théories de l’évolution
**Le fixisme.** Jusqu’au XVIIIe siècle, la plupart des savants d’Europe pensent que les espèces sont immuables. **Cuvier** explique les fossiles par des catastrophes.

**Lamarck (1809).** Les espèces se transforment. Selon lui, le besoin crée ou développe l’organe, l’absence d’usage le fait disparaître, et ces modifications se **transmettent** aux descendants. *Critique* : il a eu raison d’affirmer la transformation, mais les caractères acquis par l’usage ne sont pas héréditaires.

**Darwin (1859).** *L’Origine des espèces* propose la **sélection naturelle** :
1. les individus d’une population **varient**, et une partie de ces variations est héréditaire ;
2. il naît plus d’individus que le milieu ne peut en nourrir : c’est la **lutte pour l’existence** ;
3. ceux qui portent des variations favorables **survivent et se reproduisent davantage** ;
4. leurs caractères deviennent plus fréquents de génération en génération.

*Critique* : il ignorait l’origine des variations et les lois de l’hérédité.

**Le mutationnisme (De Vries, vers 1900).** Les variations héréditaires apparaissent brusquement : ce sont les **mutations**.

**La théorie synthétique (à partir des années 1930-1940).** Elle réunit la génétique, la sélection naturelle, la paléontologie et l’étude des populations :
- les **mutations** et le brassage sexuel créent, **au hasard**, la diversité ;
- la **sélection naturelle** trie cette diversité selon le milieu ;
- dans les petites populations, le hasard fait aussi varier les fréquences : c’est la **dérive génétique** ;
- l’unité qui évolue est la **population**, pas l’individu.

## 6. La sélection naturelle en action
**Les moustiques et l’insecticide.** Dans une population d’anophèles, quelques individus portent par hasard une mutation qui les rend résistants. Quand on traite, les sensibles meurent, les résistants se reproduisent : au bout de quelques années, ils sont majoritaires. L’insecticide n’a pas **créé** la résistance, il l’a **sélectionnée**.

[[resistance]]

Le même mécanisme explique la résistance des bactéries aux **antibiotiques** : il faut respecter la dose et la durée prescrites.

## 7. La naissance d’une nouvelle espèce
La **spéciation** suit souvent ces étapes :
1. une population est séparée en deux par un obstacle (bras de mer, montagne, désert) : **isolement géographique** ;
2. chaque partie accumule des mutations différentes et subit une sélection différente ;
3. quand les deux groupes se retrouvent, ils ne peuvent plus se reproduire entre eux : **isolement reproducteur**. Il y a désormais deux espèces.

## 8. Erreurs fréquentes
- Dire que « l’homme descend du singe actuel » : l’homme et le chimpanzé ont un **ancêtre commun**.
- Dire que les individus s’adaptent « parce qu’ils en ont besoin » : les mutations se font au hasard.
- Croire que l’évolution a un but ou va toujours vers le plus complexe.
- Dire « théorie » au sens de simple idée : en science, une théorie est une explication appuyée sur de nombreux faits.`,
  figures: {
    coeurs: { titre: 'Cloisonnement du cœur des Vertébrés. Rouge : sang riche en dioxygène ; bleu : pauvre ; violet : mélangé.', vue: [0, 21, 0, 6.6], l: 540, objets: [...coeur(2.6, 'poisson', ['b'], ['b']), ...coeur(7.8, 'amphibien', ['b', 'r'], ['m']), ...coeur(13, 'reptile', ['b', 'r'], ['m'], [['seg', 13, 1.5, 13, 3, { e: 3 }]]), ...coeur(18.4, 'oiseau, mammifère', ['b', 'r'], ['b', 'r'])] },
    encephales: { titre: 'Encéphales vus de dessus (schémas). Jaune : lobes olfactifs ; rouge : hémisphères cérébraux ; bleu : lobes optiques ; vert : cervelet ; gris : bulbe rachidien.', vue: [0, 21, -0.4, 10], l: 540, objets: [...[['poisson', 2, 0.55, 0.75, 1.15, 0.8], ['grenouille', 6, 0.6, 1.25, 0.95, 0.3], ['lézard', 10, 0.6, 1.7, 0.85, 0.45], ['oiseau', 14.2, 0.35, 2.3, 0.7, 1.05], ['mammifère', 18.6, 0.6, 3.1, 0, 1.15]].flatMap(([nom, x, ol, h, op, cv]) => { let y = 9.4; const r = []; const bloc = (t, f, larg) => { if (!t) return; r.push(['ell', x - larg / 2, y - t / 1, larg / 2, t, { f, c: 'n', e: 1.4 }], ['ell', x + larg / 2, y - t / 1, larg / 2, t, { f, c: 'n', e: 1.4 }]); y -= 2 * t; }; bloc(ol, 'j', 0.7); bloc(h * 0.8, 'r', 0.8 + h * 0.45); bloc(op * 0.8, 'b', 1.3); r.push(['ell', x, y - cv * 0.7, 0.9, cv * 0.7, { f: 'v', c: 'n', e: 1.4 }]); y -= cv * 1.4; r.push(['poly', [[x - 0.35, y], [x + 0.35, y], [x + 0.2, y - 0.9], [x - 0.2, y - 0.9]], { f: 'g', c: 'n', e: 1.4 }], ['txt', x, 0.1, nom, { s: 12 }]); return r; })] },
    membres: { titre: 'Membres antérieurs homologues : les mêmes os, de formes différentes.', vue: [0, 20, -0.6, 10.4], l: 520, objets: [...[['homme', 2.4, 3, 2.6, 0.6, 1.5, 5, 0.22], ['chauve-souris', 7.4, 2, 2.4, 0.4, 4.4, 5, 0.5], ['cheval', 12.6, 1.8, 2.4, 0.7, 4, 1, 0], ['baleine', 17.4, 1.3, 1.3, 0.8, 3.2, 5, 0.22]].flatMap(([nom, x, a, b, c, d, n, e]) => { const y1 = 9.8 - a; const y2 = y1 - b; const y3 = y2 - c; const r = [['rect', x - 0.28, y1, 0.56, a, { f: 'r', c: 'r' }], ['rect', x - 0.42, y2, 0.34, b, { f: 'b', c: 'b' }], ['rect', x + 0.08, y2, 0.34, b, { f: 'j', c: 'o' }], ['rect', x - 0.5, y3, 1, c, { f: 'g', c: 'n' }]]; for (let i = 0; i < n; i += 1) { const k = i - (n - 1) / 2; r.push(['seg', x + k * 0.22, y3, x + k * (0.22 + e * 1.6), y3 - d * (n === 1 ? 1 : 1 - 0.09 * Math.abs(k)), { c: 'v', e: n === 1 ? 7 : 3.4 }]); } r.push(['txt', x, -0.2, nom, { s: 12 }]); return r; }), ['txt', 3.2, 8.6, 'humérus', { s: 11, c: 'r', a: 'start' }], ['txt', 3.2, 5.5, 'radius, cubitus', { s: 10, c: 'b', a: 'start' }], ['txt', 3.6, 3.7, 'carpe', { s: 11, a: 'start' }], ['txt', 3.8, 2.3, 'main', { s: 11, c: 'v', a: 'start' }]] },
    arbre: { titre: 'Arbre de parenté simplifié. Un nœud représente un ancêtre commun.', vue: [0, 20, 0, 9.6], l: 500, objets: [['poly', [[1.6, 7.6], [1.6, 7], [9.8, 0.8], [18.6, 7], [18.6, 7.6]], { ouvert: true, c: 'n' }], ['seg', 4.35, 4.92, 6, 7.6], ['seg', 6.4, 3.37, 10.2, 7.6], ['seg', 8.1, 2.1, 14.4, 7.6], ...[['chimpanzé', 1.6], ['homme', 6], ['cheval', 10.2], ['poulet', 14.4], ['thon', 18.4]].map(([t, x]) => ['txt', x, 8.4, t, { s: 12 }]), ...[[4.35, 4.92], [6.4, 3.37], [8.1, 2.1], [9.8, 0.8]].map(([x, y]) => ['pt', x, y, '', 'n', { c: 'r' }]), ['txt', 10.3, 0.7, 'ancêtre commun des Vertébrés cités', { s: 11, c: 'r', a: 'start' }], ['txt', 3.8, 4.4, 'Primates', { s: 11, c: 'r', a: 'end' }], ['txt', 5.8, 2.9, 'Mammifères', { s: 11, c: 'r', a: 'end' }]] },
    resistance: { titre: 'Sélection de moustiques résistants (rouge) par un insecticide.', vue: [0, 21, 0, 6], l: 540, objets: [['avant', 1.6, [7]], ['après 1 traitement', 8.6, [2, 5, 7, 11]], ['après plusieurs années', 15.6, [0, 1, 2, 4, 5, 6, 7, 8, 10, 11]]].flatMap(([t, x0, res], k) => [['rect', x0 - 1.2, 1.4, 5.4, 4.2, { f: 'w', c: 'g' }], ...Array.from({ length: 12 }, (_, i) => ['cer', x0 + (i % 4) * 1.02, 4.8 - Math.floor(i / 4) * 1.35, 0.32, { f: res.includes(i) ? 'r' : 'g', c: res.includes(i) ? 'r' : 'g' }]), ['txt', x0 + 1.5, 0.6, t, { s: 11 }], ...(k < 2 ? [['vec', x0 + 4.4, 3.4, x0 + 5.6, 3.4, '']] : [])]) },
  },
  essentiel: [
    ['d', 'Évolution', 'Transformation des espèces au cours des générations à partir d’ancêtres communs.'],
    ['p', 'Cœur des Vertébrés', '1 oreillette et 1 ventricule chez les poissons ; 2 et 1 chez les amphibiens et la plupart des reptiles ; 2 et 2 chez les oiseaux et les mammifères.'],
    ['v', 'Organes homologues', 'Organes de même plan et de même origine, parfois de fonctions différentes : ils témoignent d’une parenté.'],
    ['p', 'Sélection naturelle', 'Les individus porteurs de caractères héréditaires favorables laissent plus de descendants.'],
    ['p', 'Théorie synthétique', 'Mutations et brassage au hasard, tri par la sélection naturelle, dérive génétique : ce sont les populations qui évoluent.'],
  ],
  exemples: [
    X('Exploiter un tableau de différences', T`On compte les différences entre une même protéine chez quatre espèces : A et B : 3 ; A et C : 15 ; B et C : 14 ; A et D : 30 ; B et D : 31 ; C et D : 29. Construire l’arbre de parenté.`,
      T`A et B ont le moins de différences : ce sont les plus proches parents. ¶ C est à égale distance de A et de B (15 et 14) : il se branche avant leur séparation. ¶ D est loin des trois : il se sépare en premier.`,
      'L’arbre se lit : D, puis C, puis A et B, qui partagent l’ancêtre commun le plus récent.'),
    X('Interpréter un fossile', T`L’*Archaeopteryx* a des plumes, des ailes, des dents, une longue queue osseuse et des doigts griffus. Quels caractères partage-t-il avec les oiseaux actuels ? avec les reptiles ? Que peut-on conclure ?`,
      T`Oiseaux : plumes et ailes. ¶ Reptiles : dents, queue osseuse, doigts libres et griffus.`,
      'Il réunit des caractères des deux groupes : c’est un argument en faveur d’une parenté entre les oiseaux et certains reptiles, les dinosaures.'),
    X('Calculer une évolution de fréquence', T`Dans une population de 50 000 moustiques, 0,2 % sont résistants. Un traitement tue 98 % des sensibles et 10 % des résistants. Calculer la proportion de résistants parmi les survivants.`,
      T`Résistants : $50000 \times 0{,}002 = 100$ ; survivants : $100 \times 0{,}9 = 90$. ¶ Sensibles : 49 900 ; survivants : $49900 \times 0{,}02 = 998$. ¶ $\dfrac{90}{90 + 998} \times 100 \approx 8{,}3\ \%$.`,
      'La fréquence passe de 0,2 % à 8,3 % en un seul traitement : la sélection est très rapide.'),
  ],
  exercices: [
    C(1, 'Le cœur de l’amphibien comprend :', T`1 oreillette et 1 ventricule ¶ 2 oreillettes et 1 ventricule ¶ 2 oreillettes et 2 ventricules ¶ 1 oreillette et 2 ventricules`, 1, 'Les sangs se mélangent en partie dans le ventricule unique.'),
    C(1, 'L’aile de la chauve-souris et le bras de l’homme sont :', T`analogues ¶ homologues ¶ identiques ¶ sans rapport`, 1, 'Ils ont les mêmes os, dans le même ordre.'),
    C(1, 'Pour Darwin, le moteur de l’évolution est :', T`le besoin des individus ¶ la sélection naturelle ¶ des catastrophes ¶ la volonté`, 1, 'Il l’expose en 1859 dans *L’Origine des espèces*.'),
    N(1, 'Dans le tableau du cytochrome c, combien de différences y a-t-il de plus entre l’homme et la levure qu’entre l’homme et le thon ?', 24, T`$45 - 21 = 24$.`, { calc: () => 45 - 21 }),
    L(2, T`Expliquer l’allongement du cou de la girafe selon Lamarck, puis selon Darwin. Quelle est la différence essentielle ?`,
      T`**Lamarck** : les girafes s’efforçaient d’atteindre les feuilles hautes ; leur cou s’est allongé par l’usage et cet allongement a été transmis. ¶ **Darwin** : dans la population, certaines girafes avaient **par hasard** un cou un peu plus long ; mieux nourries, elles ont eu plus de descendants, et le caractère s’est répandu. ¶ Chez Lamarck, le milieu **provoque** la variation ; chez Darwin, il **trie** des variations qui existent déjà.`),
    L(2, T`On compare le rapport entre la masse de l’encéphale et celle du corps.

| Animal | Encéphale (g) | Corps (kg) |
|---|---|---|
| Thon | 6 | 60 |
| Crocodile | 14 | 200 |
| Chien | 75 | 15 |
| Homme | 1 400 | 70 |

1. Calculer pour chacun la masse d’encéphale par kilogramme de corps.
2. Classer les animaux et comparer avec la description de l’encéphale dans le cours.
3. Pourquoi ne compare-t-on pas directement les masses d’encéphale ?`,
      T`Thon : **0,1 g/kg** ; crocodile : **0,07 g/kg** ; chien : **5 g/kg** ; homme : **20 g/kg**. ¶ Crocodile, thon, chien, homme : les **Mammifères** ont un encéphale bien plus développé, à cause de leurs grands hémisphères cérébraux. ¶ Un grand animal a un gros encéphale parce que son corps est grand : il faut **rapporter** la masse à celle du corps.`),
    N(2, 'Dans une population de 2 000 bactéries, 4 sont résistantes à un antibiotique. Le traitement tue toutes les sensibles. Les résistantes doublent toutes les 30 minutes. Combien y a-t-il de bactéries après 5 heures ?', 4096, T`5 heures correspondent à 10 divisions. ¶ $4 \times 2^{10} = 4 \times 1024 = 4096$ bactéries, toutes résistantes.`, { unite: 'bactéries', calc: () => 4 * 2 ** 10 }),
    L(2, T`Sur deux îles voisines vivent deux espèces de lézards très semblables, absentes du continent proche où vit une troisième espèce. Les îles se sont séparées du continent il y a 2 millions d’années.

1. Proposer une histoire de ces trois espèces.
2. Quel type d’isolement a joué au départ ? Lequel existe aujourd’hui ?
3. Quelle observation permettrait de tester l’hypothèse ?`,
      T`Une seule espèce ancestrale vivait sur le continent et sur les futures îles. La montée de la mer a **séparé** trois populations, qui ont accumulé des mutations différentes. ¶ D’abord un isolement **géographique**, puis un isolement **reproducteur**. ¶ Comparer l’**ADN** des trois espèces : le nombre de différences doit correspondre à une séparation d’environ 2 millions d’années ; mettre des individus en présence pour vérifier qu’ils ne se reproduisent pas entre eux.`),
    L(2, T`Un médecin prescrit un antibiotique pour sept jours. Le malade se sent mieux et l’arrête au bout de trois jours. En utilisant la sélection naturelle, expliquer pourquoi c’est dangereux pour lui et pour les autres.`,
      T`Au bout de trois jours, les bactéries les plus **sensibles** sont mortes, mais les plus **résistantes** survivent. ¶ Sans antibiotique, elles se multiplient sans concurrence : la maladie **revient** et le même médicament est moins efficace. ¶ Le malade peut **transmettre** ces bactéries résistantes à son entourage.`),
    N(2, T`Une espèce vit dans un marais. À chaque génération, la fréquence d’une forme mieux camouflée est multipliée par 1,5 tant qu’elle est rare. Elle vaut 2 % au départ. Quelle est-elle après 5 générations, en pourcentage ? Arrondir à l’unité.`, 15, T`$2 \times 1{,}5^5 = 2 \times 7{,}59375 \approx 15{,}2$. ¶ Soit environ 15 %.`, { unite: '%', tol: 0.5, calc: () => 2 * 1.5 ** 5 }),
    L(3, T`**Les phalènes et la fumée.** En Angleterre, la phalène du bouleau existe sous une forme claire et une forme sombre, caractère héréditaire. On relâche des papillons marqués dans deux forêts et on recapture les survivants.

| | Forêt aux troncs clairs | Forêt aux troncs noircis |
|---|---|---|
| Claires relâchées / recapturées | 500 / 62 | 60 / 8 |
| Sombres relâchées / recapturées | 470 / 30 | 150 / 41 |

1. Calculer le pourcentage de recapture dans chaque cas.
2. Quelle forme est avantagée dans chaque forêt ? Proposer une explication.
3. Prévoir l’évolution de la fréquence des deux formes quand la pollution diminue et que les troncs redeviennent clairs.
4. La fumée a-t-elle fait apparaître la forme sombre ? Rédiger une réponse en utilisant les mots mutation et sélection.`,
      T`Troncs clairs : claires $\dfrac{62}{500} \times 100 =$ **12,4 %**, sombres $\dfrac{30}{470} \times 100 \approx$ **6,4 %**. Troncs noircis : claires $\dfrac{8}{60} \times 100 \approx$ **13,3 %**, sombres $\dfrac{41}{150} \times 100 \approx$ **27,3 %**. ¶ La forme **de même couleur que le tronc** : les oiseaux la voient moins et la mangent moins. ¶ La forme claire, mieux cachée, devient **majoritaire** : c’est ce qui a été observé après la réduction de la pollution. ¶ Non. La forme sombre est apparue par une **mutation**, au hasard. La couleur des troncs a seulement changé le sens de la **sélection naturelle** qui la rend rare ou fréquente.`),
    L(3, T`**Dater une séparation.** Pour une protéine, on admet qu’il se produit en moyenne 1 différence tous les 20 millions d’années entre deux lignées séparées. On compte : homme et cheval, 5 différences ; homme et poulet, 15 ; homme et thon, 21 ; cheval et poulet, 15.

1. Estimer la date de séparation des lignées dans chaque cas.
2. Construire l’arbre de parenté des quatre espèces.
3. Les fossiles indiquent 320 Ma pour la séparation des lignées des Mammifères et des Oiseaux. Comparer.
4. Quelle hypothèse de la méthode peut être critiquée ?`,
      T`Homme et cheval : $5 \times 20 =$ **100 Ma** ; homme et poulet, cheval et poulet : **300 Ma** ; homme et thon : **420 Ma**. ¶ Le thon se sépare d’abord, puis le poulet, puis l’homme et le cheval. ¶ 300 Ma et 320 Ma sont **proches** : les deux méthodes, indépendantes, se confirment. ¶ On suppose que les mutations s’accumulent à **vitesse constante** dans toutes les lignées, ce qui n’est qu’approché.`),
  ],
  questions: [
    V('Pourquoi trouve-t-on des fossiles marins dans des carrières loin de la mer, au Sénégal ?', 'Une mer a recouvert une grande partie du bassin sédimentaire à certaines époques. Les coquilles se sont déposées, puis la mer s’est retirée.'),
    V('Le dauphin et le requin ont une forme semblable. Sont-ils proches parents ?', 'Non. Ils se ressemblent parce que la même forme est avantageuse pour nager vite. C’est une ressemblance due au milieu.'),
    V('Un individu peut-il évoluer ?', 'Non. Il peut grandir ou s’habituer, mais ses gènes ne changent pas pour autant. C’est la population qui évolue, de génération en génération.'),
    V('Pourquoi manque-t-il des fossiles dans certaines lignées ?', 'La fossilisation est rare : il faut un enfouissement rapide, des parties dures et des roches conservées. On en découvre encore chaque année.'),
  ],
  quiz: [
    Q('La circulation est simple chez :', T`les poissons ¶ les amphibiens ¶ les oiseaux ¶ les mammifères`, 0, 'Le sang passe une seule fois par le cœur à chaque tour.'),
    Q('Chez les Mammifères, la partie la plus développée de l’encéphale est :', T`le bulbe ¶ les lobes optiques ¶ les hémisphères cérébraux ¶ les lobes olfactifs`, 2, 'Ils recouvrent les autres parties.'),
    Q('L’hérédité des caractères acquis a été proposée par :', T`Darwin ¶ Lamarck ¶ De Vries ¶ Linné`, 1, 'Elle n’est pas retenue aujourd’hui.'),
    Q('Une mutation :', T`répond à un besoin ¶ se produit au hasard ¶ est toujours nuisible ¶ n’est jamais transmise`, 1, 'La sélection intervient ensuite.'),
    Q('La spéciation est achevée quand les deux groupes :', T`vivent loin l’un de l’autre ¶ n’ont pas la même taille ¶ ne peuvent plus se reproduire entre eux ¶ mangent des aliments différents`, 2, 'L’isolement reproducteur définit deux espèces.'),
  ],
  controles: [['moustiques', () => [(90 / 1088) * 100, 8.3, 0.05]]],
});
