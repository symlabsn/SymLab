// SVT Première S, L7 : la division cellulaire, la mitose. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

const BL = '#2563eb';
const RO = '#dc2626';
const baton = (x, y, l, c, a = 90) => { const r = (a * Math.PI) / 180; const [dx, dy] = [(l / 2) * Math.cos(r), (l / 2) * Math.sin(r)]; return ['seg', x - dx, y - dy, x + dx, y + dy, { c, e: 4 }]; };
const X2 = (x, y, l, c) => [baton(x, y, l, c, 65), baton(x, y, l, c, 115)];
const V2 = (x, y, l, c, sens) => ['poly', [[x - 0.22, y + sens * l], [x, y], [x + 0.22, y + sens * l]], { ouvert: true, c, e: 4 }];
const cell = (x, y, f = '#fff7ed') => ['ell', x, y, 1.75, 1.75, { f, c: 'n', e: 2.2 }];
const nom = (x, y, t) => ['txt', x, y, t, { s: 13 }];

export default chapitre('svt-1ere-s:L7', {
  source: programme('Première S1 et S2', 'thème 2, division cellulaire'),
  objectifs: T`
Décrire les quatre phases de la mitose et les reconnaître sur un document.
Comparer la mitose d’une cellule animale et celle d’une cellule végétale.
Expliquer la réplication de l’ADN et le cycle cellulaire.
Interpréter la courbe de la quantité d’ADN par noyau.
Énoncer les rôles de la mitose.`,
  prerequis: T`
Chromosomes, chromatides, caryotype (leçon L6).
Structure de l’ADN (leçon L5).`,
  cours: T`
## 1. À quoi sert la mitose ?
Une cellule-œuf devient un organisme de milliers de milliards de cellules, une plaie se referme, une racine s’allonge : à chaque fois, des cellules se **divisent**.

**Définition.** La **mitose** est la division d’une cellule mère en **deux cellules filles** qui possèdent **les mêmes chromosomes** et la même information génétique qu’elle.

**Où l’observer ?** Dans la pointe des **racines** d’oignon ou d’ail (zone de croissance, ou **méristème**), colorée au carmin ou à l’orcéine.

## 2. Les quatre phases
C’est un phénomène **continu** ; on y distingue quatre phases pour le décrire. L’exemple montre une cellule animale avec $2n = 4$.

[[phases]]

**Prophase.** La chromatine se condense : les chromosomes apparaissent, formés chacun de **deux chromatides**. Le nucléole et l’enveloppe du noyau disparaissent. Un **fuseau** de fibres se forme entre deux pôles.

**Métaphase.** Les chromosomes, au maximum de leur condensation, s’alignent par leur centromère au milieu de la cellule : c’est la **plaque équatoriale**. C’est le meilleur moment pour faire un caryotype.

**Anaphase.** Chaque centromère se dédouble ; les deux chromatides de chaque chromosome se **séparent** et sont tirées vers les pôles opposés. C’est la phase la plus courte.

**Télophase.** Arrivés aux pôles, les chromosomes, à **une chromatide**, se décondensent. Une enveloppe se reforme autour de chaque lot. Le cytoplasme se partage : c’est la **cytodiérèse**.

## 3. Cellule animale et cellule végétale
| | Animale | Végétale (plantes à fleurs) |
|---|---|---|
| Formation du fuseau | entre deux **asters**, autour des centrioles | à partir de **calottes polaires**, sans centrioles |
| Cytodiérèse | **étranglement** de la membrane | formation d’une **nouvelle paroi** au milieu |

[[cytodierese]]

## 4. Avant la mitose : l’interphase
Entre deux mitoses, la cellule est en **interphase**. Elle paraît au repos, mais elle travaille.

- **G₁** : la cellule grandit et fabrique ses constituants ; chaque chromosome a **une** chromatide.
- **S** (synthèse) : l’ADN est **copié** ; chaque chromosome a maintenant **deux** chromatides.
- **G₂** : la cellule se prépare à la division.

L’ensemble interphase + mitose est le **cycle cellulaire**. Dans une cellule humaine en culture, il dure environ 24 h, dont 1 h de mitose.

**La réplication de l’ADN.** Les deux brins de la molécule s’écartent ; en face de chacun, une enzyme, l’**ADN polymérase**, assemble un brin neuf complémentaire. On obtient deux molécules identiques, contenant chacune **un brin ancien et un brin neuf** : la réplication est **semi-conservative**.

[[replication]]

## 5. La quantité d’ADN au cours du cycle
Soit $Q$ la quantité d’ADN d’un noyau en G₁.

[[courbe]]

- En G₁ : $Q$. Pendant S, elle passe progressivement de $Q$ à $2Q$. En G₂, prophase et métaphase : $2Q$.
- À la fin de l’anaphase et en télophase, chaque noyau fils reçoit la moitié : $Q$.

**Bilan.** La réplication **double** l’ADN, la mitose le **partage** en deux lots égaux. Le nombre de chromosomes et l’information génétique sont donc **conservés** de cellule en cellule : la mitose est une **reproduction conforme**.

## 6. Contrôle et dérèglement
Dans un organisme, les mitoses sont **contrôlées** : la peau et la moelle osseuse se renouvellent sans cesse, les neurones ne se divisent presque plus.

Un **cancer** apparaît quand des cellules, à la suite de mutations, se divisent sans contrôle et forment une **tumeur**. Le tabac, l’alcool, certains produits chimiques, un excès de soleil et certains virus augmentent ce risque. Le vaccin contre les papillomavirus (HPV) protège du cancer du col de l’utérus.

**Applications des mitoses végétales** : bouturage du manioc et de la canne à sucre, culture de tissus de bananier en laboratoire. Toutes les plantes obtenues, issues de mitoses, sont identiques : ce sont des **clones**.

## 7. Erreurs fréquentes
- Dire que l’ADN se copie pendant la prophase : c’est pendant la phase **S** de l’interphase.
- Compter $4n$ chromosomes en métaphase : il y en a $2n$, à deux chromatides.
- Dire que les chromosomes homologues se séparent en anaphase : ce sont les **chromatides**.`,
  figures: {
    phases: { titre: 'Les phases de la mitose d’une cellule animale (2n = 4).', vue: [-0.4, 16.4, -5.6, 4.6], l: 500, h: 310, objets: [
      cell(2, 2), ['cer', 2, 2, 1.05, { c: 'g', t: 1 }], ...X2(1.6, 2.4, 0.75, BL), ...X2(2.4, 2.3, 0.75, RO), ...X2(1.7, 1.5, 0.45, RO), ...X2(2.45, 1.45, 0.45, BL), nom(2, -0.2, 'prophase'),
      cell(8, 2), ...[-1.2, -0.6, 0, 0.6, 1.2].map((d) => ['poly', [[8, 3.6], [8 + d, 2], [8, 0.4]], { ouvert: true, c: 'g' }]), ...X2(7.05, 2, 0.7, BL), ...X2(7.7, 2, 0.45, RO), ...X2(8.3, 2, 0.7, RO), ...X2(8.95, 2, 0.45, BL), nom(8, -0.2, 'métaphase'),
      cell(14, 2), ...[-1, -0.35, 0.35, 1].map((d) => ['poly', [[14, 3.6], [14 + d, 2], [14, 0.4]], { ouvert: true, c: 'g' }]), ...[[-0.9, BL, 0.5], [-0.3, RO, 0.3], [0.3, RO, 0.5], [0.9, BL, 0.3]].flatMap(([d, c, l]) => [V2(14 + d * 0.8, 3.1, l, c, -1), V2(14 + d * 0.8, 0.9, l, c, 1)]), nom(14, -0.2, 'anaphase'),
      ['ell', 4, -2.6, 1.35, 1.25, { f: '#fff7ed', c: 'n', e: 2.2 }], ['ell', 6.4, -2.6, 1.35, 1.25, { f: '#fff7ed', c: 'n', e: 2.2 }], ['rect', 5, -2.95, 0.4, 0.7, { f: '#fff7ed', c: '#fff7ed' }], ...[4, 6.4].flatMap((x) => [['cer', x, -2.6, 0.8, { c: 'n' }], baton(x - 0.35, -2.4, 0.6, BL, 70), baton(x + 0.05, -2.35, 0.6, RO, 100), baton(x + 0.4, -2.6, 0.35, BL, 60), baton(x - 0.05, -3, 0.35, RO, 20)]), nom(5.2, -4.4, 'télophase'),
      ...[11, 14.2].flatMap((x) => [['ell', x, -2.6, 1.35, 1.25, { f: '#fff7ed', c: 'n', e: 2.2 }], ['cer', x, -2.6, 0.75, { f: '#ddd6fe', c: '#4338ca' }]]), nom(12.6, -4.4, 'deux cellules filles'), nom(12.6, -5, '(2n = 4 chacune)'),
      ['vec', 4.1, 2, 5.9, 2, '', { c: 'v', e: 2 }], ['vec', 10.1, 2, 11.9, 2, '', { c: 'v', e: 2 }], ['vec', 8, -2.6, 9.4, -2.6, '', { c: 'v', e: 2 }],
    ] },
    cytodierese: { titre: 'Partage du cytoplasme : étranglement (cellule animale) et nouvelle paroi (cellule végétale).', vue: [-0.4, 15, -1, 4.4], l: 440, objets: [['ell', 2, 2, 1.7, 1.4, { f: '#fff7ed', c: 'n', e: 2.2 }], ['ell', 4.9, 2, 1.7, 1.4, { f: '#fff7ed', c: 'n', e: 2.2 }], ['cer', 1.7, 2, 0.6, { f: '#ddd6fe', c: '#4338ca' }], ['cer', 5.2, 2, 0.6, { f: '#ddd6fe', c: '#4338ca' }], ['vec', 3.45, 4, 3.45, 2.7, '', { c: 'r', e: 2.4 }], ['vec', 3.45, 0, 3.45, 1.3, '', { c: 'r', e: 2.4 }], ['txt', 3.45, -0.5, 'animale', { s: 13 }], ['rect', 8.6, 0.6, 5.6, 2.8, { f: '#f0fdf4', c: '#15803d', e: 4 }], ['cer', 9.9, 2, 0.6, { f: '#ddd6fe', c: '#4338ca' }], ['cer', 12.9, 2, 0.6, { f: '#ddd6fe', c: '#4338ca' }], ['seg', 11.4, 1, 11.4, 3, { c: 'r', e: 4 }], ['txt', 11.4, 3.95, 'paroi en formation', { s: 12, c: 'r' }], ['txt', 11.4, -0.5, 'végétale', { s: 13 }]] },
    replication: { titre: 'Réplication semi-conservative : brins anciens en bleu, brins neufs en rouge.', vue: [-0.6, 14.6, -1, 4.6], l: 440, objets: [['seg', 0.6, 0.4, 0.6, 3.8, { c: 'b', e: 5 }], ['seg', 1.5, 0.4, 1.5, 3.8, { c: 'b', e: 5 }], ...[0.8, 1.4, 2, 2.6, 3.2].map((y) => ['seg', 0.6, y, 1.5, y, { c: 'g' }]), ['txt', 1.05, -0.4, 'ADN en G_1', { s: 12 }], ['vec', 2.4, 2.1, 3.8, 2.1, '', { c: 'g', e: 2 }], ['poly', [[5.6, 0.4], [5.6, 1.8], [4.7, 3.8]], { ouvert: true, c: 'b', e: 5 }], ['poly', [[6.5, 0.4], [6.5, 1.8], [7.4, 3.8]], { ouvert: true, c: 'b', e: 5 }], ['seg', 6, 2.3, 5.35, 3.75, { c: 'r', e: 5 }], ['seg', 6.15, 2.3, 6.8, 3.75, { c: 'r', e: 5 }], ...[0.8, 1.4].map((y) => ['seg', 5.6, y, 6.5, y, { c: 'g' }]), ['txt', 6.05, -0.4, 'phase S', { s: 12 }], ['vec', 8, 2.1, 9.4, 2.1, '', { c: 'g', e: 2 }], ...[10, 12].flatMap((x, i) => [['seg', x, 0.4, x, 3.8, { c: i ? 'r' : 'b', e: 5 }], ['seg', x + 0.9, 0.4, x + 0.9, 3.8, { c: i ? 'b' : 'r', e: 5 }], ...[0.8, 1.4, 2, 2.6, 3.2].map((y) => ['seg', x, y, x + 0.9, y, { c: 'g' }])]), ['txt', 11.45, -0.4, 'deux molécules identiques', { s: 12 }]] },
    courbe: { titre: 'Quantité d’ADN par noyau au cours du cycle cellulaire.', vue: [0, 26, 0, 2.9], l: 460, h: 230, axes: { x: 'temps (h)', y: 'ADN', px: 4, py: 1 }, objets: [['poly', [[0, 1], [10, 1], [18, 2], [22.6, 2], [22.6, 1], [25.4, 1]], { ouvert: true, c: 'b', e: 2.8 }], ...[10, 18, 22, 23].map((x) => ['seg', x, 0, x, 2.4, { t: 1, c: 'g' }]), ['txt', 5, 2.35, 'G_1', { s: 14 }], ['txt', 14, 2.35, 'S', { s: 14 }], ['txt', 20, 2.35, 'G_2', { s: 14 }], ['txt', 22.5, 2.62, 'mitose', { s: 13, c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Mitose', 'Division d’une cellule en deux cellules filles ayant la même information génétique.'],
    ['p', 'Quatre phases', 'Prophase : condensation ; métaphase : alignement ; anaphase : séparation des chromatides ; télophase : deux noyaux.'],
    ['p', 'Interphase', 'G₁, S (réplication de l’ADN), G₂. L’ADN double pendant la phase S.'],
    ['d', 'Réplication semi-conservative', 'Chaque nouvelle molécule d’ADN garde un brin ancien et en possède un neuf.'],
    ['p', 'Bilan', T`ADN : $Q \rightarrow 2Q$ (phase S) $\rightarrow Q$ (mitose) ; le nombre de chromosomes est conservé.`],
  ],
  exemples: [
    X('Identifier une phase', T`Sur une photographie, une cellule de racine montre deux groupes de bâtonnets en V, pointes dirigées vers les pôles. Quelle est la phase ? Que s’est-il passé juste avant ?`,
      T`Les chromosomes forment deux lots qui s’éloignent : c’est l’anaphase. ¶ Juste avant, en métaphase, ils étaient alignés au milieu. ¶ Les centromères se sont dédoublés et les chromatides se sont séparées.`,
      'Anaphase ; chaque lot contient autant de chromosomes que la cellule mère, à une chromatide.'),
    X('Estimer la durée des phases', T`Dans une pointe de racine, on compte 500 cellules : 440 en interphase, 32 en prophase, 14 en métaphase, 4 en anaphase, 10 en télophase. Le cycle dure 20 h. Estimer la durée de la mitose et celle de l’anaphase.`,
      T`Plus une phase est longue, plus on rencontre de cellules dans cette phase. ¶ Mitose : 60 cellules sur 500 : $\dfrac{60}{500} \times 20 = 2{,}4$ h. ¶ Anaphase : $\dfrac{4}{500} \times 20 = 0{,}16$ h, soit environ 10 min.`,
      'La mitose dure environ 2,4 h et l’anaphase environ 10 min.'),
    X('Suivre l’ADN', T`Une cellule humaine en G₁ contient 6,6 pg d’ADN. Quelle quantité contient-elle en G₂ ? Et chaque cellule fille ?`,
      T`La réplication double l’ADN : $2 \times 6{,}6 = 13{,}2$ pg en G₂. ¶ La mitose le partage en deux : 6,6 pg par cellule fille.`,
      '13,2 pg en G₂ ; 6,6 pg dans chaque cellule fille.'),
  ],
  exercices: [
    C(1, 'L’ordre correct des phases est :', 'métaphase, prophase, anaphase, télophase ¶ prophase, métaphase, anaphase, télophase ¶ prophase, anaphase, métaphase, télophase ¶ télophase, prophase, métaphase, anaphase', 1, 'Condensation, alignement, séparation, reconstitution.'),
    C(1, 'Les chromatides se séparent pendant :', 'la prophase ¶ la métaphase ¶ l’anaphase ¶ l’interphase', 2, 'Le centromère se dédouble.'),
    N(1, 'Une cellule d’oignon a 2n = 16 chromosomes. Combien en a chaque cellule fille après une mitose ?', 16, T`La mitose conserve le nombre de chromosomes.`, { calc: () => 16 }),
    C(1, 'La réplication de l’ADN a lieu :', 'en prophase ¶ pendant la phase S ¶ en télophase ¶ pendant la cytodiérèse', 1, 'S comme synthèse.'),
    N(1, 'Combien de cellules obtient-on à partir d’une cellule-œuf après 5 mitoses successives de toutes les cellules ?', 32, T`$2^5 = 32$.`, { calc: () => 2 ** 5 }),
    L(2, T`Faire le schéma d’une cellule **végétale** à $2n = 6$ en métaphase, puis en anaphase. Préciser le nombre de chromosomes et de chromatides dans chaque cas.`,
      T`**Métaphase** : cellule rectangulaire avec paroi, 6 chromosomes à deux chromatides alignés au milieu, fuseau sans centrioles ; 6 chromosomes, 12 chromatides. ¶ **Anaphase** : deux lots de 6 chromosomes à une chromatide, pointes vers les pôles ; 12 chromosomes à une chromatide en tout dans la cellule, 12 chromatides.`),
    N(2, 'Dans un méristème, 45 cellules sur 600 sont en mitose. Le cycle dure 24 h. Estimer la durée de la mitose, en heures.', 1.8, T`$\dfrac{45}{600} \times 24 = 1{,}8$ h.`, { unite: 'h', calc: () => (45 / 600) * 24, tol: 1e-6 }),
    L(2, T`Le tableau donne la quantité d’ADN par noyau (unités arbitraires) d’une cellule en culture.

| Temps (h) | 0 | 4 | 8 | 10 | 12 | 14 | 18 | 19 | 20 | 24 |
|---|---|---|---|---|---|---|---|---|---|---|
| ADN | 5 | 5 | 5 | 6,5 | 8,5 | 10 | 10 | 10 | 5 | 5 |

1. Tracer la courbe.
2. Repérer les phases G₁, S, G₂ et la mitose.
3. Combien de chromatides a chaque chromosome à 4 h ? à 16 h ?`,
      T`Palier à 5, montée de 8 h à 14 h, palier à 10, chute brutale à 20 h. ¶ G₁ : jusqu’à 8 h ; S : de **8 h à 14 h** ; G₂ : de 14 h à 19 h environ ; mitose : autour de **19 à 20 h**. ¶ Une chromatide à 4 h ; deux à 16 h.`),
    L(2, T`**L’expérience de la thymine marquée.** Des racines sont cultivées pendant un cycle en présence de thymine radioactive, puis dans un milieu normal. À la première métaphase, les deux chromatides de chaque chromosome sont radioactives. À la deuxième métaphase, une seule chromatide sur deux l’est.

1. Pourquoi choisir la thymine ?
2. Expliquer les deux résultats avec un schéma des brins d’ADN.
3. Quel mécanisme est ainsi démontré ?`,
      T`Elle n’entre que dans l’**ADN**. ¶ Première réplication : chaque chromatide reçoit un brin **neuf radioactif** et un brin ancien normal, donc les deux sont marquées. Deuxième réplication, sans radioactivité : le brin radioactif et le brin normal se séparent ; une seule des deux molécules filles contient le brin marqué. ¶ La réplication **semi-conservative**.`),
    N(2, 'Une cellule humaine en G₁ contient 6,6 pg d’ADN. Quelle quantité d’ADN, en picogrammes, contiendra un spermatozoïde (n = 23, une chromatide par chromosome) ?', 3.3, T`Il a deux fois moins de chromosomes, à une chromatide : $\dfrac{6{,}6}{2} = 3{,}3$ pg.`, { unite: 'pg', calc: () => 6.6 / 2 }),
    N(3, 'Une tumeur part d’une seule cellule qui se divise tous les 60 jours. Au bout de combien d’années atteint-elle environ un milliard de cellules (30 divisions) ? Arrondir au dixième.', 4.9, T`$2^{30} \approx 1{,}07 \times 10^9$. ¶ $30 \times 60 = 1800$ jours ; $\dfrac{1800}{365} \approx 4{,}9$ ans : un dépistage régulier permet de la trouver plus tôt.`, { unite: 'ans', tol: 0.06, calc: () => 1800 / 365 }),
    L(3, T`**Tester un médicament.** On ajoute à une culture de cellules cancéreuses une substance Z. Après 24 h :

| Phase | Sans Z (%) | Avec Z (%) |
|---|---|---|
| Interphase | 90 | 40 |
| Prophase | 5 | 6 |
| Métaphase | 2 | 54 |
| Anaphase | 1 | 0 |
| Télophase | 2 | 0 |

1. Calculer le pourcentage de cellules en mitose dans chaque cas.
2. À quelle étape Z bloque-t-elle la division ? Justifier.
3. Sur quelle structure de la cellule agit-elle probablement ?
4. Pourquoi un tel médicament fait-il souvent tomber les cheveux et baisser le nombre de globules blancs ?`,
      T`Sans Z : $5 + 2 + 1 + 2 = 10$ %. Avec Z : $6 + 54 = 60$ %. ¶ Les cellules s’accumulent en **métaphase** et aucune ne passe en anaphase : Z bloque le **passage à l’anaphase**. ¶ Sur le **fuseau**, qui n’attire plus les chromatides vers les pôles (comme la colchicine). ¶ Il agit sur **toutes** les cellules qui se divisent souvent : racines des cheveux, moelle osseuse.`),
  ],
  questions: [
    V('Pourquoi observe-t-on les mitoses à la pointe des racines ?', 'C’est une zone de croissance, le méristème, où les cellules se divisent souvent.'),
    V('Pourquoi voit-on surtout des cellules en interphase ?', 'L’interphase est beaucoup plus longue que la mitose : la plupart des cellules s’y trouvent à un instant donné.'),
    V('Pourquoi les plants issus d’une bouture se ressemblent-ils tous ?', 'Ils proviennent de mitoses d’une même plante : ils ont la même information génétique.'),
    V('En quoi la condensation des chromosomes est-elle utile ?', 'Courts et épais, ils peuvent être déplacés et partagés sans s’emmêler ni se rompre.'),
  ],
  quiz: [
    Q('La plaque équatoriale est visible en :', 'prophase ¶ métaphase ¶ anaphase ¶ télophase', 1, 'Les chromosomes sont alignés au milieu.'),
    Q('Une mitose donne :', 'quatre cellules différentes ¶ deux cellules à n chromosomes ¶ deux cellules identiques à la cellule mère ¶ un gamète', 2, 'Reproduction conforme.'),
    Q('Dans une cellule végétale, le cytoplasme se partage par :', 'étranglement ¶ formation d’une paroi ¶ éclatement ¶ exocytose', 1, 'La paroi rigide empêche l’étranglement.'),
    Q('En G₂, la quantité d’ADN par noyau est :', 'Q ¶ Q/2 ¶ 2Q ¶ 4Q', 2, 'La réplication a eu lieu pendant la phase S.'),
    Q('Après réplication, chaque molécule d’ADN contient :', 'deux brins neufs ¶ deux brins anciens ¶ un brin ancien et un brin neuf ¶ quatre brins', 2, 'Mécanisme semi-conservatif.'),
    Q('Le fuseau de division :', 'copie l’ADN ¶ attire les chromatides vers les pôles ¶ fabrique la membrane ¶ produit l’énergie', 1, 'Ses fibres s’attachent aux centromères.'),
  ],
  controles: [
    ['anaphase', () => [(4 / 500) * 20 * 60, 10, 0.5]],
  ],
});
