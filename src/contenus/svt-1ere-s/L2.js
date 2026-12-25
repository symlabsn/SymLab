// SVT Première S, L2 : organisation et ultrastructure de la cellule. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

const mito = (x, y, a = 0.75, b = 0.34) => [['ell', x, y, a, b, { f: '#fdba74', c: 'o' }], ['poly', [[x - a * 0.7, y - b * 0.3], [x - a * 0.4, y + b * 0.6], [x - a * 0.1, y - b * 0.6], [x + a * 0.2, y + b * 0.6], [x + a * 0.5, y - b * 0.5]], { ouvert: true, c: 'o' }]];
const golgi = (x, y) => [0, 0.22, 0.44].map((d) => ['arc', x, y - d, 1, 40, 140, '', { c: '#a21caf', e: 3 }]);

export default chapitre('svt-1ere-s:L2', {
  source: programme('Première S1 et S2', 'thème 1, structure et ultrastructure de la cellule'),
  objectifs: T`
Reconnaître et légender une cellule animale et une cellule végétale.
Décrire l’ultrastructure et le rôle des principaux organites.
Décrire la membrane plasmique.
Comparer cellules animale et végétale.
Relier la structure d’une cellule à sa fonction.`,
  prerequis: T`
Techniques d’étude de la cellule (leçon L1).
Cellule, noyau, cytoplasme (collège).`,
  cours: T`
## 1. Le plan commun des cellules
Toute cellule possède une **membrane plasmique**, un **cytoplasme** et une information génétique (**ADN**). Chez les animaux, les végétaux et les champignons, l’ADN est enfermé dans un **noyau** : ce sont des cellules **eucaryotes**. Celle des bactéries, sans noyau, est **procaryote** (leçon L3).

Le cytoplasme contient un liquide gélatineux, l’**hyaloplasme** (ou cytosol), dans lequel baignent les **organites** : des structures qui ont chacune un rôle précis.

[[animale]]

[[vegetale]]

## 2. La membrane plasmique
Épaisse de **7 nm** environ, elle apparaît au microscope électronique comme deux lignes sombres séparées par une ligne claire. Elle est faite d’une **double couche de phospholipides**, dans laquelle sont insérées des **protéines** ; du côté extérieur, des glucides sont fixés sur elles.

[[membrane]]

- La tête des phospholipides aime l’eau (**hydrophile**), leurs deux queues la fuient (**hydrophobes**).
- Les molécules se déplacent dans l’épaisseur de la membrane : on parle de **mosaïque fluide**.

**Rôles** : limiter la cellule, contrôler les échanges, reconnaître des signaux et d’autres cellules.

## 3. Les organites communs
| Organite | Structure | Rôle |
|---|---|---|
| Noyau | enveloppe double percée de **pores** ; chromatine (ADN et protéines) ; nucléole | contient l’information génétique, commande la cellule |
| Mitochondrie | deux membranes ; l’interne forme des **crêtes** ; matrice | respiration : production d’énergie (ATP) |
| Réticulum endoplasmique (RE) | réseau de sacs et de tubes ; **granuleux** s’il porte des ribosomes, **lisse** sinon | RE granuleux : protéines ; RE lisse : lipides |
| Ribosomes | grains de 20 nm, sans membrane | fabrication des protéines |
| Appareil de Golgi | piles de sacs aplatis et vésicules | transforme, trie et expédie les protéines |
| Lysosomes | petites vésicules pleines d’enzymes | digestion dans la cellule |
| Cytosquelette | filaments de protéines | forme et mouvements de la cellule |

**Une chaîne de production.** Une protéine destinée à sortir de la cellule est fabriquée par les ribosomes du **RE granuleux**, passe dans l’**appareil de Golgi**, puis dans une **vésicule** qui fusionne avec la membrane et la libère.

## 4. Ce qui est propre à chaque type de cellule
| | Cellule végétale | Cellule animale |
|---|---|---|
| **Paroi** de cellulose | oui, rigide | non |
| **Chloroplastes** | oui, dans les organes verts | non |
| **Vacuole** | une grande, au centre | petites ou absentes |
| Centrioles | non (plantes à fleurs) | oui |
| Forme | géométrique | variée, souvent arrondie |
| Réserve | amidon | glycogène |

**Le chloroplaste** : deux membranes, et à l’intérieur des sacs aplatis, les **thylakoïdes**, empilés en **grana**. Ils contiennent la **chlorophylle**. C’est le siège de la **photosynthèse**.

Les mitochondries et les chloroplastes possèdent leur propre **ADN**. On pense qu’ils descendent de bactéries qui vivaient à l’intérieur d’une cellule ancienne.

## 5. Structure et fonction
Les cellules d’un organisme sont **différenciées** : leur contenu dépend de leur travail.

- Cellule **musculaire** : très nombreuses mitochondries.
- Cellule du **pancréas** qui fabrique des enzymes : RE granuleux et appareil de Golgi très développés.
- **Globule rouge** des Mammifères : ni noyau, ni mitochondries, plein d’hémoglobine.
- Cellule de **feuille** : beaucoup de chloroplastes ; cellule de **racine** : aucun.

**Des niveaux d’organisation.** Des cellules semblables forment un **tissu** ; des tissus forment un **organe** ; des organes forment un **appareil**.

## 6. Erreurs fréquentes
- Dire que les cellules végétales n’ont pas de mitochondries : elles en ont.
- Confondre paroi (rigide, cellulose) et membrane (souple, présente partout).
- Dire que toutes les cellules d’une plante ont des chloroplastes.`,
  figures: {
    animale: { titre: 'Schéma de l’ultrastructure d’une cellule animale.', vue: [-3.2, 17.2, -0.6, 9.4], l: 500, objets: [['ell', 6, 4.4, 4.6, 4, { f: '#fef3e2', c: 'n', e: 2.4 }], ['cer', 5.2, 4.6, 1.5, { f: '#c7d2fe', c: '#4338ca', e: 2.4 }], ['cer', 5.5, 4.9, 0.4, { f: '#6366f1', c: '#4338ca' }], ['poly', [[6.9, 6], [7.4, 5.2], [7, 4.5], [7.5, 3.7], [7, 3]], { ouvert: true, c: 'b', e: 2 }], ['poly', [[7.3, 6.2], [7.8, 5.3], [7.4, 4.5], [7.9, 3.7], [7.4, 2.8]], { ouvert: true, c: 'b', e: 2 }], ...[[7.6, 5.8], [8, 5.2], [7.7, 4.5], [8.1, 3.8], [7.8, 3.1]].map(([x, y]) => ['cer', x, y, 0.07, { f: 'n', c: 'n' }]), ...mito(3, 6.7), ...mito(8.7, 6.4), ...mito(5, 1.6), ...golgi(8.6, 2.2), ['cer', 7.6, 1.6, 0.16, { f: '#e9d5ff', c: '#a21caf' }], ['cer', 9.6, 2.6, 0.16, { f: '#e9d5ff', c: '#a21caf' }], ['cer', 2.6, 3.6, 0.32, { f: '#fca5a5', c: 'r' }], ['cer', 3.2, 2.7, 0.28, { f: '#fca5a5', c: 'r' }], ['rect', 6.1, 7, 0.5, 0.18, { f: 'v', c: 'v' }], ['rect', 6.75, 6.85, 0.18, 0.5, { f: 'v', c: 'v' }], ...legende([[4.1, 5.6, -0.2, 8.6, 'noyau', 'end'], [5.3, 5, -0.2, 7.4, 'nucléole', 'end'], [2.3, 3.6, -0.2, 3, 'lysosome', 'end'], [4.6, 1.5, 0.6, 0.4, 'mitochondrie', 'end'], [6.9, 7.2, 9.6, 8.9, 'centrioles'], [7.9, 5.4, 11.3, 6.9, 'RE granuleux'], [8.1, 3.8, 11.3, 5.2, 'ribosome'], [9.3, 2.9, 11.3, 3.3, 'appareil de Golgi'], [9.8, 2, 11.3, 1.6, 'membrane plasmique'], [6.4, 0.7, 9, 0, 'hyaloplasme']])] },
    vegetale: { titre: 'Schéma de l’ultrastructure d’une cellule végétale chlorophyllienne.', vue: [-3.6, 17.6, -0.6, 9.4], l: 500, objets: [['poly', [[1.2, 0.6], [10.8, 0.6], [11.4, 4.4], [10.8, 8.2], [1.2, 8.2], [0.6, 4.4]], { f: '#bbf7d0', c: '#15803d', e: 5 }], ['poly', [[1.45, 0.85], [10.55, 0.85], [11.1, 4.4], [10.55, 7.95], [1.45, 7.95], [0.9, 4.4]], { f: '#f0fdf4', c: 'n', e: 1.6 }], ['poly', [[3.8, 2.2], [8.8, 2], [9.6, 4.4], [8.6, 6.7], [4.4, 6.6], [3.6, 4.6]], { f: '#bae6fd', c: 'b', e: 2 }], ['txt', 6.6, 4.3, 'vacuole', { s: 14, c: 'b' }], ['cer', 2.3, 5.9, 0.95, { f: '#c7d2fe', c: '#4338ca', e: 2.2 }], ['cer', 2.5, 6.1, 0.27, { f: '#6366f1', c: '#4338ca' }], ...[[5.2, 7.3], [9.5, 7.1], [2.2, 2.9], [6.8, 1.4], [10.2, 3.1]].flatMap(([x, y], i) => [['ell', x, y, i > 3 ? 0.4 : 0.85, i > 3 ? 0.8 : 0.38, { f: '#4ade80', c: '#15803d' }], ...(i > 3 ? [] : [-0.4, 0, 0.4].map((d) => ['rect', x + d - 0.09, y - 0.16, 0.18, 0.32, { f: '#166534', c: '#166534' }]))]), ...mito(3.9, 1.35, 0.6, 0.28), ...mito(7.4, 7.35, 0.6, 0.28), ...mito(9.6, 1.5, 0.55, 0.26), ...legende([[1.4, 6.3, -0.4, 7.4, 'noyau', 'end'], [1.5, 2.8, -0.4, 2.2, 'chloroplaste', 'end'], [3.5, 1.2, -0.4, 0.2, 'mitochondrie', 'end'], [11.1, 6.4, 12, 7.4, 'paroi de cellulose'], [11.05, 4.8, 12, 5.4, 'membrane plasmique'], [9.4, 7.2, 12, 8.8, 'thylakoïdes'], [10.6, 1.9, 12, 1.2, 'hyaloplasme']])] },
    membrane: { titre: 'La membrane plasmique : double couche de phospholipides et protéines.', vue: [-0.4, 16.8, -1.6, 5.4], l: 480, objets: [...Array.from({ length: 22 }, (_, i) => 0.4 + i * 0.55).filter((x) => !(x > 3.3 && x < 4.9) && !(x > 8.3 && x < 9.6)).flatMap((x) => [['cer', x, 3.1, 0.22, { f: '#60a5fa', c: 'b' }], ['seg', x - 0.08, 2.88, x - 0.08, 1.95, { c: 'o' }], ['seg', x + 0.08, 2.88, x + 0.08, 1.95, { c: 'o' }], ['cer', x, 0.7, 0.22, { f: '#60a5fa', c: 'b' }], ['seg', x - 0.08, 0.92, x - 0.08, 1.82, { c: 'o' }], ['seg', x + 0.08, 0.92, x + 0.08, 1.82, { c: 'o' }]]), ['ell', 4.05, 1.9, 0.6, 1.7, { f: '#c4b5fd', c: '#6d28d9' }], ['ell', 8.95, 1.9, 0.55, 1.6, { f: '#c4b5fd', c: '#6d28d9' }], ['poly', [[4.05, 3.6], [3.8, 4.1], [4.2, 4.4], [3.95, 4.9]], { ouvert: true, c: 'v', e: 2.4 }], ['txt', 6, 4.4, 'glucides', { s: 13, c: 'v', a: 'start' }], ['seg', 4.4, 4.4, 5.8, 4.4, { c: 'g' }], ['txt', 6.5, -0.6, 'protéine', { s: 13, c: '#6d28d9' }], ['seg', 8.6, 0.6, 7.3, -0.4, { c: 'g' }], ['txt', 12.9, 3.1, 'tête hydrophile', { s: 12, a: 'start', c: 'b' }], ['txt', 12.9, 1.9, 'queues', { s: 12, a: 'start', c: 'o' }], ['txt', 12.9, 1.35, 'hydrophobes', { s: 12, a: 'start', c: 'o' }], ['txt', 1.6, 4.3, 'extérieur', { s: 13, c: 'g' }], ['txt', 1.8, -0.6, 'hyaloplasme', { s: 13, c: 'g' }]] },
  },
  essentiel: [
    ['d', 'Cellule eucaryote', 'Cellule dont l’ADN est enfermé dans un noyau ; elle contient des organites.'],
    ['p', 'Membrane plasmique', 'Double couche de phospholipides et protéines, épaisse de 7 nm : mosaïque fluide.'],
    ['p', 'Organites', 'Mitochondrie : énergie ; ribosome et RE granuleux : protéines ; Golgi : tri et sécrétion ; lysosome : digestion.'],
    ['p', 'Propre aux végétaux', 'Paroi de cellulose, chloroplastes, grande vacuole.'],
    ['p', 'Structure et fonction', 'Le nombre et le type d’organites dépendent du rôle de la cellule.'],
  ],
  exemples: [
    X('Identifier une cellule', T`Au microscope électronique, on voit une cellule avec une paroi, une grande vacuole, un noyau, des mitochondries, mais aucun chloroplaste. De quelle cellule peut-il s’agir ?`,
      T`Paroi et grande vacuole : c’est une cellule végétale. ¶ Pas de chloroplaste : elle vient d’un organe qui ne reçoit pas de lumière ou qui n’est pas vert. ¶ Les mitochondries montrent qu’elle respire, comme toute cellule eucaryote.`,
      'Une cellule de racine, ou d’épiderme d’oignon.'),
    X('Suivre une protéine', T`On fournit à des cellules du pancréas des acides aminés radioactifs pendant 3 minutes. On cherche ensuite la radioactivité : à 3 min dans le RE granuleux, à 20 min dans l’appareil de Golgi, à 90 min dans des vésicules, puis dans le canal du pancréas. Interpréter.`,
      T`Les acides aminés servent à fabriquer des protéines : cela se passe dans le RE granuleux. ¶ Les protéines passent ensuite dans l’appareil de Golgi, puis dans les vésicules. ¶ Les vésicules fusionnent avec la membrane et libèrent leur contenu.`,
      'RE granuleux → appareil de Golgi → vésicules → extérieur de la cellule.'),
    X('Relier structure et fonction', T`Les spermatozoïdes ont beaucoup de mitochondries, les cellules de la peau très peu. Expliquer.`,
      T`Les mitochondries produisent l’énergie par respiration. ¶ Le spermatozoïde nage : il a besoin de beaucoup d’énergie. ¶ Les cellules superficielles de la peau protègent sans bouger : leurs besoins sont faibles.`,
      'Le nombre de mitochondries suit les besoins en énergie.'),
  ],
  exercices: [
    C(1, 'L’organite qui produit l’énergie de la cellule est :', 'le noyau ¶ la mitochondrie ¶ la vacuole ¶ le lysosome', 1, 'C’est le siège de la respiration cellulaire.'),
    C(1, 'Laquelle de ces structures n’existe pas dans une cellule animale ?', 'la membrane plasmique ¶ le noyau ¶ la paroi de cellulose ¶ les ribosomes', 2, 'Elle est propre aux cellules végétales.'),
    C(1, 'Les ribosomes fabriquent :', 'des lipides ¶ des protéines ¶ de l’ATP ¶ de l’amidon', 1, 'Ils assemblent des acides aminés.'),
    C(1, 'La membrane plasmique est formée surtout :', 'de cellulose ¶ de phospholipides et de protéines ¶ d’ADN ¶ d’amidon', 1, 'La double couche de phospholipides porte des protéines.'),
    N(1, 'Un ribosome mesure 20 nm. Combien de ribosomes faut-il aligner pour couvrir 1 µm ?', 50, T`1 µm = 1 000 nm. ¶ $\dfrac{1000}{20} = 50$.`, { calc: () => 1000 / 20 }),
    L(2, T`Recopier et compléter le tableau par « présent » ou « absent » pour une cellule de feuille de manguier, une cellule de foie humain et une cellule de racine de mil : noyau, paroi, chloroplaste, mitochondrie, grande vacuole.`,
      T`**Noyau** : présent dans les trois. ¶ **Paroi** : feuille et racine, absente du foie. ¶ **Chloroplaste** : feuille seulement. ¶ **Mitochondrie** : présente dans les trois. ¶ **Grande vacuole** : feuille et racine, absente du foie.`),
    N(2, 'Une cellule de foie contient 1 200 mitochondries assimilées à des cylindres de volume 1,5 µm³. Quel volume total occupent-elles, en micromètres cubes ?', 1800, T`$1200 \times 1{,}5 = 1800$ µm³.`, { unite: 'µm³', calc: () => 1200 * 1.5 }),
    N(2, 'Le volume de cette cellule de foie est 8 000 µm³. Quel pourcentage du volume les mitochondries (1 800 µm³) occupent-elles ?', 22.5, T`$\dfrac{1800}{8000} \times 100 = 22{,}5$.`, { unite: '%', calc: () => (1800 / 8000) * 100 }),
    L(2, T`Associer chaque cellule à la particularité attendue, en justifiant : a) cellule du muscle cardiaque ; b) globule blanc qui digère des bactéries ; c) cellule qui sécrète des anticorps (protéines) ; d) cellule qui fabrique des hormones lipidiques.

Particularités : RE lisse abondant ; nombreuses mitochondries ; RE granuleux abondant ; nombreux lysosomes.`,
      T`a) Nombreuses **mitochondries** : le cœur travaille sans arrêt. ¶ b) Nombreux **lysosomes** : ils contiennent les enzymes de digestion. ¶ c) **RE granuleux** abondant : il fabrique les protéines à exporter. ¶ d) **RE lisse** abondant : il fabrique des lipides.`),
    L(2, T`Une image au microscope électronique montre un organite limité par deux membranes, long de 5 µm, contenant des piles de sacs aplatis et de petits grains d’amidon.

1. Quel est cet organite ? Donner deux arguments.
2. Dans quelles cellules le trouve-t-on ? Quelle est sa fonction ?
3. Quel autre organite possède deux membranes et des replis internes ? Comment les distinguer ?`,
      T`Un **chloroplaste** : piles de thylakoïdes (**grana**) et amidon. ¶ Dans les cellules des organes verts ; il réalise la **photosynthèse**. ¶ La **mitochondrie** : plus petite, avec des **crêtes** formées par la membrane interne, sans grana ni amidon.`),
    N(3, 'Une cellule cubique a une arête de 20 µm. On la découpe par la pensée en cubes de 10 µm d’arête. Par quel nombre la surface totale est-elle multipliée ?', 2, T`Grand cube : $6 \times 20^2 = 2400$ µm². ¶ On obtient $2^3 = 8$ petits cubes : $8 \times 6 \times 10^2 = 4800$ µm². ¶ $\dfrac{4800}{2400} = 2$ : les petites cellules ont plus de surface d’échange pour un même volume.`, { calc: () => (8 * 6 * 100) / (6 * 400) }),
    L(3, T`**Une maladie des lysosomes.** Chez certains malades, une enzyme des lysosomes manque. Les cellules nerveuses se remplissent de lipides et meurent. Une analyse montre que l’enzyme est fabriquée normalement par les ribosomes, mais qu’on la retrouve à l’extérieur de la cellule au lieu des lysosomes.

1. Quel est le rôle normal des lysosomes ? Expliquer l’accumulation de lipides.
2. Rappeler le trajet normal d’une enzyme destinée aux lysosomes.
3. Quel organite semble ne pas faire son travail ? Justifier.
4. Pourquoi cette maladie touche-t-elle toutes les générations de cellules du malade ?`,
      T`Ils **digèrent** des molécules et des débris ; sans l’enzyme, les lipides ne sont plus dégradés et s’accumulent. ¶ Ribosomes du RE granuleux → appareil de Golgi → vésicules → **lysosomes**. ¶ L’**appareil de Golgi** : il trie les protéines ; ici, l’enzyme est expédiée vers l’extérieur. ¶ Le défaut vient de l’**information génétique** contenue dans le noyau, transmise à chaque division.`),
  ],
  questions: [
    V('Pourquoi dit-on que la membrane est une mosaïque fluide ?', 'Des protéines sont incrustées dans la double couche de lipides, et toutes ces molécules peuvent se déplacer dans le plan de la membrane.'),
    V('Pourquoi un globule rouge ne peut-il pas se diviser ?', 'Il n’a pas de noyau, donc plus d’ADN à transmettre ; il vit environ 120 jours.'),
    V('Quel est l’intérêt des crêtes de la mitochondrie ?', 'Elles augmentent beaucoup la surface de la membrane interne, où se produit l’essentiel de l’ATP.'),
    V('Pourquoi une plante herbacée reste-t-elle dressée ?', 'Ses vacuoles gonflées d’eau poussent contre les parois rigides ; sans eau, elle fane.'),
  ],
  quiz: [
    Q('Une cellule eucaryote possède :', 'un noyau ¶ toujours une paroi ¶ toujours des chloroplastes ¶ un seul organite', 0, 'C’est la définition du mot eucaryote.'),
    Q('Les thylakoïdes se trouvent dans :', 'le noyau ¶ la mitochondrie ¶ le chloroplaste ¶ la vacuole', 2, 'Ils portent la chlorophylle.'),
    Q('Le RE est dit granuleux à cause :', 'de grains d’amidon ¶ des ribosomes fixés ¶ de l’ADN ¶ des lysosomes', 1, 'Les ribosomes forment des grains à sa surface.'),
    Q('Une cellule végétale contient des mitochondries :', 'jamais ¶ seulement la nuit ¶ oui, toujours ¶ seulement dans les racines', 2, 'Elle respire jour et nuit.'),
    Q('Les protéines à exporter passent par :', 'l’appareil de Golgi ¶ la vacuole ¶ le nucléole ¶ les centrioles', 0, 'Il les transforme et les trie.'),
    Q('L’épaisseur de la membrane plasmique est environ :', '7 mm ¶ 7 µm ¶ 7 nm ¶ 0,7 mm', 2, 'Elle n’est visible en détail qu’au microscope électronique.'),
  ],
  controles: [
    ['surface', () => [4800 / 2400, 2, 1e-9]],
  ],
});
