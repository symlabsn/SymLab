// SVT Première S, L3 : bactéries et virus. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L3', {
  source: programme('Première S1 et S2', 'thème 1, cas particuliers des bactéries et des virus'),
  objectifs: T`
Décrire l’organisation d’une cellule bactérienne.
Comparer cellule procaryote et cellule eucaryote.
Décrire la structure générale d’un virus et expliquer pourquoi il n’est pas une cellule.
Citer des bactéries utiles et des moyens de prévention des infections.
Expliquer pourquoi un antibiotique n’agit pas sur un virus.`,
  prerequis: T`
Organisation de la cellule eucaryote (leçon L2).
Microbes et hygiène (collège).
Puissances de 2.`,
  cours: T`
## 1. La cellule bactérienne
Les **bactéries** sont des êtres vivants formés d’**une seule cellule**, longue de 1 à 10 µm. On les voit au microscope optique après coloration ; leur ultrastructure n’apparaît qu’au microscope électronique.

[[bacterie]]

- Une **paroi** rigide, qui n’est pas en cellulose ;
- une **membrane plasmique** ;
- un **cytoplasme** riche en ribosomes, mais **sans organites** à membrane : ni mitochondrie, ni chloroplaste ;
- un **chromosome** unique, circulaire, libre dans le cytoplasme : il n’y a **pas de noyau** ;
- parfois une **capsule**, un ou plusieurs **flagelles** pour nager, de petits anneaux d’ADN appelés **plasmides**.

Une cellule sans noyau est dite **procaryote**.

| | Cellule procaryote (bactérie) | Cellule eucaryote |
|---|---|---|
| Taille | 1 à 10 µm | 10 à 100 µm |
| Noyau | non | oui |
| ADN | un chromosome circulaire | plusieurs chromosomes linéaires |
| Mitochondries | non | oui |
| Ribosomes | oui, plus petits | oui |
| Paroi | oui | végétaux et champignons |

**Formes** : rondes (**coques**), en bâtonnet (**bacilles**), en spirale (**spirilles**).

## 2. La vie des bactéries
**Nutrition.** La plupart sont **hétérotrophes** : elles se nourrissent de matière organique. D’autres sont **autotrophes**, comme les cyanobactéries, qui font la photosynthèse.

**Multiplication.** La bactérie copie son chromosome, grandit, puis se coupe en deux : c’est la **division binaire**. Dans de bonnes conditions, il peut suffire de 20 à 30 minutes. Après $n$ divisions, une bactérie en donne $2^n$.

En réalité, la nourriture s’épuise et les déchets s’accumulent : la population passe par quatre phases.

[[croissance]]

**Conditions défavorables** : le froid ralentit la multiplication, sans tuer ; la cuisson tue la plupart des bactéries ; le sel et le séchage leur retirent l’eau.

## 3. Des bactéries surtout utiles
La grande majorité des bactéries sont inoffensives ou utiles.

- Dans l’intestin, elles aident à la digestion et occupent la place des microbes dangereux.
- Dans le sol, elles **décomposent** la matière morte ; dans les nodosités des racines d’arachide et de niébé, elles fixent l’**azote** de l’air.
- Dans l’alimentation : lait caillé (sow), yaourt, vinaigre.
- Dans l’industrie : production d’insuline humaine, épuration des eaux usées.

Certaines provoquent des maladies : tuberculose, choléra, tétanos, typhoïde.

## 4. Les virus : des entités non cellulaires
Les **virus** sont beaucoup plus petits : de 20 à 300 nm. Seul le microscope électronique permet de les voir.

[[virus]]

Un virus comprend :

- un **acide nucléique**, ADN **ou** ARN, jamais les deux ;
- une coque de protéines, la **capside** ;
- parfois une **enveloppe** qui porte des protéines.

Il n’a **ni cytoplasme, ni ribosome, ni métabolisme** : ce n’est pas une cellule. Il ne se nourrit pas, ne respire pas et ne se divise pas.

**Un parasite obligatoire.** Un virus ne peut se multiplier qu’à l’**intérieur d’une cellule vivante**, qu’il oblige à fabriquer de nouveaux virus. Chaque virus ne reconnaît que certaines cellules : le virus de la grippe, celles des voies respiratoires ; le VIH, certaines cellules de défense de l’organisme.

**Les étapes générales** : fixation sur la cellule, entrée de l’acide nucléique, fabrication des constituants du virus par la cellule, assemblage, libération.

**Un virus est-il vivant ?** Comme les êtres vivants, il possède une information génétique et il évolue. Mais, hors d’une cellule, il est totalement **inerte**. On le place à la **frontière** du vivant.

## 5. Se protéger
| | Bactéries | Virus |
|---|---|---|
| Nature | cellule procaryote | entité non cellulaire |
| Multiplication | seules, par division | dans une cellule vivante |
| **Antibiotique** | **actif** | **sans effet** |
| Vaccin | possible pour certaines maladies | possible pour certaines maladies |
| Exemples | tuberculose, choléra, tétanos | grippe, rougeole, sida, hépatite B |

Un **antibiotique** bloque un mécanisme propre aux bactéries, par exemple la construction de leur paroi. Le virus n’a pas de paroi : l’antibiotique ne peut rien contre lui.

> **Attention à la résistance.** Un antibiotique pris sans ordonnance, ou arrêté trop tôt, favorise les bactéries qui lui résistent. On ne le prend que sur prescription et jusqu’au bout du traitement.

**Prévention** : se laver les mains avec du savon, boire de l’eau potable, bien cuire les aliments, dormir sous moustiquaire imprégnée (le moustique transmet des virus comme celui de la dengue), se faire vacciner selon le calendrier national, se protéger lors des rapports sexuels, ne jamais partager lames et aiguilles.

## 6. Erreurs fréquentes
- Dire que tous les microbes sont dangereux.
- Dire que le virus est une petite bactérie.
- Croire que le paludisme est dû à un virus : c’est un parasite eucaryote, le *Plasmodium*.`,
  figures: {
    bacterie: { titre: 'Schéma d’une bactérie en bâtonnet.', vue: [-6.4, 16.4, -0.8, 7.2], l: 490, objets: [['ell', 6, 3.2, 4.4, 2.15, { f: '#fde68a', c: 'g', t: 1 }], ['ell', 6, 3.2, 4, 1.8, { f: '#fdba74', c: 'o', e: 2.6 }], ['ell', 6, 3.2, 3.75, 1.56, { f: '#fff7ed', c: 'n', e: 1.8 }], ['par', (t) => [5.7 + (1.7 + 0.35 * Math.sin(5 * t)) * Math.cos(t), 3.2 + (0.75 + 0.25 * Math.sin(5 * t)) * Math.sin(t)], 0, 2 * Math.PI, { c: '#4338ca', e: 2.8 }], ['cer', 8.7, 3.6, 0.3, { c: '#4338ca', e: 2 }], ...[[3.1, 3.6], [3.4, 2.6], [4.2, 4.3], [5.4, 4.45], [6.6, 4.4], [7.9, 4.2], [8.2, 2.5], [7, 1.95], [5.4, 1.95], [4.2, 2.1], [9.1, 2.9], [5.6, 3.2]].map(([x, y]) => ['cer', x, y, 0.09, { f: 'n', c: 'n' }]), ['par', (t) => [10 + t, 3.2 + 0.4 * Math.sin(2.6 * t)], 0, 4, { c: 'n', e: 2.2 }], ...legende([[4.2, 2.9, 0, 5.9, 'chromosome circulaire', 'end'], [3.1, 3.6, 0.4, 4.4, 'ribosome', 'end'], [3, 1.7, 0.8, 0.5, 'capsule', 'end'], [8.8, 3.9, 10.6, 6.2, 'plasmide'], [9.2, 4.3, 11, 5.2, 'paroi'], [9.2, 2.4, 10.8, 1.3, 'membrane plasmique'], [12.4, 3.1, 13.2, 2.2, 'flagelle'], [6.6, 2.6, 8, 0.2, 'cytoplasme sans organite']])] },
    croissance: { titre: 'Courbe de croissance d’une population de bactéries dans un milieu fermé.', vue: [0, 13, 0, 9], l: 430, h: 250, axes: { x: 'temps (h)', y: 'nombre (échelle log)', px: 2, py: 2, sansNombres: true }, courbes: [[(t) => (t < 2 ? 1.5 : t < 6 ? 1.5 + 5 * (0.5 - 0.5 * Math.cos((Math.PI * (t - 2)) / 4)) : t < 9 ? 6.5 : 6.5 - 3.2 * (0.5 - 0.5 * Math.cos((Math.PI * (t - 9)) / 5))), { c: 'v', e: 2.8 }]], objets: [['seg', 2, 0, 2, 7.4, { t: 1, c: 'g' }], ['seg', 6, 0, 6, 7.4, { t: 1, c: 'g' }], ['seg', 9, 0, 9, 7.4, { t: 1, c: 'g' }], ['txt', 1, 7.9, 'latence', { s: 12 }], ['txt', 4, 7.9, 'exponentielle', { s: 12 }], ['txt', 7.5, 7.9, 'stationnaire', { s: 12 }], ['txt', 10.8, 7.9, 'déclin', { s: 12 }]] },
    virus: { titre: 'Organisation générale d’un virus enveloppé, et comparaison des tailles.', vue: [-1.6, 16.6, -1.2, 6.4], l: 480, objets: [...Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return ['seg', 2.6 + 2 * Math.cos(a), 2.8 + 2 * Math.sin(a), 2.6 + 2.4 * Math.cos(a), 2.8 + 2.4 * Math.sin(a), { c: 'v', e: 4 }]; }), ['cer', 2.6, 2.8, 2, { f: '#dcfce7', c: 'v', e: 2.4 }], ['poly', [0, 1, 2, 3, 4, 5].map((i) => [2.6 + 1.35 * Math.sin((i * Math.PI) / 3), 2.8 + 1.35 * Math.cos((i * Math.PI) / 3)]), { f: '#fef3c7', c: 'o', e: 2.4 }], ['par', (t) => [2.6 + 0.18 * t * Math.cos(2.4 * t), 2.8 + 0.18 * t * Math.sin(2.4 * t)], 0.4, 4.6, { c: 'r', e: 2.4 }], ...legende([[3.2, 3, 6, 5.6, 'acide nucléique'], [3.75, 2.9, 6, 4.4, 'capside'], [4.6, 2.6, 6, 2.9, 'enveloppe'], [4.5, 1.4, 6, 1.4, 'protéines de surface']]), ['cer', 14.3, 3.1, 2, { f: '#fef3e2', c: 'n' }], ['ell', 11.2, 2.2, 0.45, 0.2, { f: '#fdba74', c: 'o' }], ['cer', 11.1, 0.7, 0.05, { f: 'r', c: 'r' }], ['txt', 14.3, 3.1, 'cellule', { s: 12 }], ['txt', 11.1, 2.8, 'bactérie', { s: 12, c: 'o' }], ['txt', 11.1, 0.2, 'virus', { s: 12, c: 'r' }], ['txt', 13, -0.7, 'tailles comparées (ordre de grandeur)', { s: 11, c: 'g' }]] },
  },
  essentiel: [
    ['d', 'Procaryote', 'Cellule sans noyau : l’ADN est libre dans le cytoplasme. Exemple : les bactéries.'],
    ['p', 'Bactérie', 'Paroi, membrane, ribosomes, chromosome circulaire ; ni mitochondrie ni chloroplaste.'],
    ['f', 'Division binaire', T`Une bactérie donne $2^n$ bactéries après $n$ divisions.`],
    ['d', 'Virus', 'Entité non cellulaire : ADN ou ARN dans une capside ; parasite obligatoire des cellules.'],
    ['p', 'Antibiotiques', 'Actifs contre des bactéries, sans effet sur les virus.'],
  ],
  exemples: [
    X('Multiplication dans un aliment', T`Un plat laissé à température ambiante contient 1 000 bactéries qui se divisent toutes les 30 minutes. Combien y en a-t-il après 5 heures ?`,
      T`5 h contiennent $\dfrac{300}{30} = 10$ périodes de 30 min. ¶ $1000 \times 2^{10} = 1000 \times 1024 = 1024000$.`,
      'Plus d’un million de bactéries : il faut conserver les plats au froid ou les réchauffer fortement.'),
    X('Bactérie ou virus ?', T`Un agent infectieux mesure 80 nm, traverse un filtre qui retient les bactéries et ne se multiplie pas dans un bouillon nutritif, mais seulement dans une culture de cellules. L’identifier.`,
      T`80 nm : beaucoup trop petit pour une bactérie. ¶ Pas de multiplication dans un milieu sans cellules : c’est un parasite obligatoire. ¶ Il se multiplie seulement dans des cellules vivantes.`,
      'C’est un virus ; un antibiotique serait inutile.'),
    X('Lire un antibiogramme', T`On cultive une bactérie sur une gélose et on y pose trois disques d’antibiotiques. Diamètres des zones sans bactéries : A 28 mm, B 6 mm (diamètre du disque), C 14 mm. Conclure.`,
      T`Autour du disque, l’absence de bactéries montre que l’antibiotique les a empêchées de se multiplier. ¶ B : aucune zone claire au-delà du disque, la bactérie lui résiste. ¶ A donne la plus grande zone.`,
      'La bactérie résiste à B ; A semble le plus efficace (le médecin compare à des seuils propres à chaque produit).'),
  ],
  exercices: [
    C(1, 'Une cellule procaryote ne possède pas :', 'de membrane ¶ d’ADN ¶ de noyau ¶ de ribosomes', 2, 'Son ADN est libre dans le cytoplasme.'),
    C(1, 'Un virus contient :', 'un noyau ¶ de l’ADN ou de l’ARN ¶ des mitochondries ¶ un cytoplasme', 1, 'Un seul type d’acide nucléique, dans une capside.'),
    C(1, 'Un antibiotique peut guérir :', 'la grippe ¶ la rougeole ¶ une infection bactérienne ¶ le rhume', 2, 'Les trois autres sont dues à des virus.'),
    N(1, 'Une bactérie se divise toutes les 20 minutes. Combien de bactéries obtient-on après 2 heures ?', 64, T`$\dfrac{120}{20} = 6$ divisions. ¶ $2^6 = 64$.`, { calc: () => 2 ** 6 }),
    C(1, 'Les bactéries des nodosités de l’arachide :', 'sont dangereuses ¶ fixent l’azote de l’air ¶ font la photosynthèse ¶ sont des virus', 1, 'C’est une symbiose utile à la plante et au sol.'),
    N(2, 'Une bactérie mesure 2 µm et un virus 100 nm. Combien de fois la bactérie est-elle plus longue que le virus ?', 20, T`2 µm = 2 000 nm. ¶ $\dfrac{2000}{100} = 20$.`, { calc: () => 2000 / 100 }),
    L(2, T`Recopier et compléter le tableau pour une bactérie, une cellule humaine et un virus (oui ou non) : membrane plasmique, noyau, ribosomes, ADN et ARN à la fois, se divise seul.`,
      T`**Bactérie** : oui, non, oui, oui, oui. ¶ **Cellule humaine** : oui, oui, oui, oui, oui (la plupart). ¶ **Virus** : non, non, non, non, non. ¶ Le virus n’a aucun des caractères de la cellule.`),
    L(2, T`On suit une population de bactéries dans un bouillon (nombre par mL).

| Temps (h) | 0 | 1 | 2 | 3 | 4 | 6 | 8 |
|---|---|---|---|---|---|---|---|
| Nombre (milliers) | 10 | 10 | 40 | 160 | 640 | 900 | 900 |

1. Identifier les phases de croissance.
2. Calculer le temps de division entre 1 h et 4 h.
3. Pourquoi le nombre n’augmente-t-il plus après 6 h ?`,
      T`**Latence** de 0 à 1 h ; phase **exponentielle** de 1 à 4 h ; ralentissement, puis phase **stationnaire** après 6 h. ¶ Le nombre est multiplié par 4, soit $2^2$, chaque heure : deux divisions par heure, donc **30 minutes**. ¶ La nourriture s’épuise et les déchets s’accumulent : il naît autant de bactéries qu’il en meurt.`),
    N(2, 'Un yaourt contient 100 millions de bactéries lactiques par gramme. Combien de milliards en contient un pot de 125 g ?', 12.5, T`$125 \times 100 = 12500$ millions, soit 12,5 milliards.`, { unite: 'milliards', calc: () => (125 * 100) / 1000 }),
    L(2, T`Un élève grippé demande des antibiotiques à la pharmacie, sans ordonnance.

1. Pourquoi seront-ils inutiles contre la grippe ?
2. Quel danger ce geste fait-il courir à tout le monde ?
3. Donner trois conseils pour ne pas transmettre la grippe.`,
      T`La grippe est due à un **virus**, sans paroi ni ribosomes : l’antibiotique n’a pas de cible. ¶ Il favorise les **bactéries résistantes**, qui seront plus difficiles à soigner. ¶ Se laver les mains, tousser dans son coude ou porter un masque, aérer, éviter les contacts proches, se faire vacciner si c’est conseillé.`),
    N(3, 'Une population de 500 bactéries se divise toutes les 30 minutes. Au bout de combien d’heures dépasse-t-elle pour la première fois 500 000, le nombre étant compté à la fin de chaque période de 30 minutes ?', 5, T`Il faut $2^n \ge \dfrac{500000}{500} = 1000$. ¶ $2^9 = 512$ et $2^{10} = 1024$, donc $n = 10$ périodes, soit $10 \times 0{,}5 = 5$ h.`, { unite: 'h', calc: () => Math.ceil(Math.log2(1000)) * 0.5 }),
    L(3, T`**L’expérience du filtre.** À la fin du XIX$^\text{e}$ siècle, on étudie une maladie des feuilles de tabac.

- Expérience 1 : le jus d’une feuille malade, déposé sur une feuille saine légèrement frottée, la rend malade.
- Expérience 2 : le jus passé à travers un filtre qui retient toutes les bactéries rend encore la feuille malade.
- Expérience 3 : le jus filtré, laissé dans un bouillon nutritif, ne donne aucune culture.
- Expérience 4 : le jus filtré, transmis de plante en plante dix fois de suite, garde son effet.

1. Que montre chaque expérience ?
2. Pourquoi l’expérience 4 exclut-elle l’hypothèse d’une simple substance toxique ?
3. De quel type d’agent s’agit-il ? Quelle technique a permis de le voir plus tard ?`,
      T`1 : la maladie est **transmissible** ; 2 : l’agent est **plus petit** qu’une bactérie ; 3 : il ne se multiplie pas **seul**, dans un milieu sans cellules ; 4 : il se **multiplie** dans la plante. ¶ Une substance toxique serait de plus en plus **diluée** à chaque passage et perdrait son effet. ¶ Un **virus** (celui de la mosaïque du tabac, le premier découvert) ; le **microscope électronique**.`),
  ],
  questions: [
    V('Pourquoi dit-on que le virus est un parasite obligatoire ?', 'Il n’a ni ribosomes ni source d’énergie : seule une cellule vivante peut fabriquer ses constituants.'),
    V('Le réfrigérateur tue-t-il les bactéries ?', 'Non, il ralentit seulement leur multiplication ; elles reprennent quand l’aliment se réchauffe.'),
    V('Pourquoi un antibiotique peut-il provoquer des troubles digestifs ?', 'Il détruit aussi une partie des bactéries utiles de l’intestin.'),
    V('Pourquoi pense-t-on que les mitochondries descendent de bactéries ?', 'Elles ont un ADN circulaire et des ribosomes semblables à ceux des bactéries, et elles se divisent.'),
  ],
  quiz: [
    Q('Une bactérie en forme de bâtonnet est :', 'une coque ¶ un bacille ¶ un spirille ¶ un virus', 1, 'Exemple : le bacille lactique du lait caillé.'),
    Q('La capside est :', 'la coque de protéines d’un virus ¶ la paroi d’une bactérie ¶ un organite ¶ un antibiotique', 0, 'Elle protège l’acide nucléique.'),
    Q('Les bactéries se multiplient par :', 'reproduction sexuée ¶ division binaire ¶ assemblage dans une cellule ¶ bourgeonnement de capsides', 1, 'Une cellule mère donne deux cellules.'),
    Q('Quel instrument faut-il pour voir un virus ?', 'une loupe ¶ un microscope optique ¶ un microscope électronique ¶ l’œil nu', 2, 'Il mesure moins de 0,3 µm.'),
    Q('Laquelle de ces maladies est due à un virus ?', 'le choléra ¶ la tuberculose ¶ la rougeole ¶ le tétanos', 2, 'Il existe un vaccin efficace.'),
    Q('L’ADN principal d’une bactérie est :', 'dans un noyau ¶ un chromosome circulaire ¶ absent ¶ dans une mitochondrie', 1, 'Il est libre dans le cytoplasme.'),
  ],
  controles: [
    ['30 min', () => [640 / 10, 2 ** 6, 0]],
  ],
});
