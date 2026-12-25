// SVT Première S, L8 : les aliments et les groupes d'aliments. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

const tube = (x, liq, haut, bas) => [['rect', x + 0.05, 0.4, 0.9, 2, { f: liq, c: liq }], ['poly', [[x, 3.6], [x, 0.6], [x + 0.2, 0.3], [x + 0.8, 0.3], [x + 1, 0.6], [x + 1, 3.6]], { ouvert: true, c: 'n', e: 2 }], ['txt', x + 0.5, 4.1, haut, { s: 12 }], ['txt', x + 0.5, -0.2, bas, { s: 12, c: 'g' }]];

export default chapitre('svt-1ere-s:L8', {
  source: programme('Première S2', 'thème 3, aliments et groupes alimentaires'),
  objectifs: T`
Identifier les constituants d’un aliment par des tests chimiques.
Distinguer aliments simples et aliments composés.
Classer les glucides, les lipides et les protides.
Donner le rôle de chaque constituant et les groupes d’aliments.
Calculer la valeur énergétique d’un aliment.`,
  prerequis: T`
Alimentation et besoins (collège).
Formules de molécules organiques (chimie, Première S).`,
  cours: T`
## 1. De quoi est fait un aliment ?
Un **aliment** est une substance qui apporte à l’organisme de la matière et (ou) de l’énergie. La plupart des aliments sont des mélanges : lait, pain, mil, poisson sont des **aliments composés**. Leurs constituants sont les **aliments simples** :

- **minéraux** : eau et sels minéraux ;
- **organiques** : **glucides**, **lipides**, **protides** et **vitamines**.

**Un aliment organique brûle** en donnant un résidu noir de carbone, puis des cendres : les cendres sont les sels minéraux.

## 2. Analyser un aliment : l’exemple du lait
[[tests]]

| Constituant recherché | Réactif | Résultat positif |
|---|---|---|
| Eau | sulfate de cuivre anhydre (blanc) | il devient **bleu** |
| Amidon | eau iodée | couleur **bleu-noir** |
| Sucres réducteurs (glucose, lactose) | liqueur de Fehling, à chaud | précipité **rouge brique** |
| Protides | réaction du biuret : soude, puis sulfate de cuivre | couleur **violette** |
| Protides | acide nitrique, puis ammoniaque | jaune, puis orangé |
| Lipides | frottement sur du papier | tache **translucide** qui ne sèche pas |
| Ions chlorure | nitrate d’argent | précipité **blanc** qui noircit à la lumière |
| Ions calcium | oxalate d’ammonium | précipité **blanc** |

> **Sécurité.** Soude et acides sont corrosifs : lunettes et gants. On ne goûte jamais un produit du laboratoire.

**Résultat.** Le lait contient de l’eau, du lactose, des protides (caséine), des lipides (crème), du calcium et des vitamines, mais **pas d’amidon** et très peu de fer.

## 3. Les glucides
Ils sont formés de C, H et O.

| Famille | Exemples | Formule brute | Propriétés |
|---|---|---|---|
| **Oses** (sucres simples) | glucose, fructose, galactose | C₆H₁₂O₆ | goût sucré, solubles, directement absorbés |
| **Diholosides** (doubles) | saccharose, maltose, lactose | C₁₂H₂₂O₁₁ | goût sucré, solubles |
| **Polyosides** (complexes) | amidon, glycogène, cellulose | (C₆H₁₀O₅)ₙ | sans goût sucré, peu ou pas solubles |

Le saccharose ne réduit pas la liqueur de Fehling ; le glucose, le maltose et le lactose la réduisent. La **cellulose** n’est pas digérée par l’être humain : elle forme les **fibres**, utiles au transit intestinal.

**Rôle** : source d’**énergie** rapide.

## 4. Les lipides
Huiles, beurre, karité : insolubles dans l’eau, ils forment avec elle une **émulsion**. La plupart sont des **triglycérides**, esters du **glycérol** et de trois **acides gras**.

$$\text{glycérol} + 3\ \text{acides gras} \rightarrow \text{triglycéride} + 3\,\text{H}_2\text{O}$$

Traités par la soude à chaud, ils donnent du **savon** (saponification).

**Rôles** : réserve d’**énergie**, membranes cellulaires, transport des vitamines A, D, E et K. Trop de graisses, surtout animales, favorise les maladies du cœur et des vaisseaux.

## 5. Les protides
Ils contiennent C, H, O et **N** (souvent S). Les **acides aminés**, unis par des liaisons peptidiques, forment des **peptides** puis des **protéines**.

Sur les 20 acides aminés, **8** sont **indispensables** chez l’adulte : l’organisme ne sait pas les fabriquer. Les protéines animales (poisson, œuf, viande, lait) les contiennent tous. Les céréales manquent de **lysine**, les légumineuses (niébé, arachide) de **méthionine** : associées, elles se **complètent**.

**Rôle** : aliments **bâtisseurs** ; ils servent à la croissance et au renouvellement des tissus.

## 6. Eau, sels minéraux et vitamines
L’**eau** représente environ 60 % de la masse d’un adulte. Elle transporte et permet les réactions.

| Élément ou vitamine | Rôle | Sources | Carence |
|---|---|---|---|
| Calcium | os, dents | lait, petits poissons, feuilles de baobab (lalo) | rachitisme |
| Fer | hémoglobine | viande, foie, bissap, niébé | anémie |
| Iode | hormones de la thyroïde | poisson de mer, sel iodé | goitre |
| Vitamine A | vision, croissance | mangue, carotte, huile de palme rouge, foie | mauvaise vision la nuit, cécité |
| Vitamine B1 | utilisation des glucides | céréales complètes | béribéri |
| Vitamine C | défenses, vaisseaux | goyave, pain de singe (bouye), agrumes | scorbut |
| Vitamine D | fixation du calcium | poissons gras, soleil | rachitisme |

Les **vitamines** agissent à très faible dose. Elles n’apportent pas d’énergie. La cuisson longue détruit la vitamine C.

## 7. Les groupes d’aliments et la valeur énergétique
[[groupes]]

- **Bâtisseurs** : viande, poisson, œufs, lait, niébé ;
- **énergétiques** : céréales, tubercules, sucre, huile ;
- **protecteurs** : fruits et légumes.

**Valeur énergétique** : 1 g de glucides fournit **17 kJ**, 1 g de protides **17 kJ**, 1 g de lipides **38 kJ**. (1 kcal vaut 4,18 kJ.)

$$E = 17 \times m_{\text{glucides}} + 17 \times m_{\text{protides}} + 38 \times m_{\text{lipides}}$$`,
  figures: {
    tests: { titre: 'Trois tests réalisés sur du lait.', vue: [-0.8, 12.4, -1.2, 5], l: 430, objets: [...tube(1, '#fde68a', 'eau iodée', 'jaune : pas d’amidon'), ...tube(5.3, '#c2410c', 'liqueur de Fehling', 'rouge brique :'), ['txt', 5.8, -0.75, 'sucre réducteur', { s: 12, c: 'g' }], ...tube(9.6, '#a855f7', 'biuret', 'violet : protides')] },
    groupes: { titre: 'Les trois grands groupes d’aliments, d’après leur rôle principal.', vue: [-0.4, 16.4, -0.4, 4.4], l: 500, objets: [['bloc', 0, 2, 5, 1.7, 'BÂTISSEURS|protides, calcium', { f: 'r', s: 13 }], ['bloc', 5.5, 2, 5, 1.7, 'ÉNERGÉTIQUES|glucides, lipides', { f: 'j', s: 13 }], ['bloc', 11, 2, 5, 1.7, 'PROTECTEURS|vitamines, fibres', { f: 'v', s: 13 }], ['txt', 2.5, 1.3, 'poisson, œuf, lait,', { s: 12 }], ['txt', 2.5, 0.7, 'niébé, viande', { s: 12 }], ['txt', 8, 1.3, 'mil, riz, manioc,', { s: 12 }], ['txt', 8, 0.7, 'huile, sucre', { s: 12 }], ['txt', 13.5, 1.3, 'mangue, goyave,', { s: 12 }], ['txt', 13.5, 0.7, 'tomate, feuilles', { s: 12 }]] },
  },
  essentiel: [
    ['d', 'Aliments simples', 'Eau, sels minéraux, glucides, lipides, protides, vitamines.'],
    ['m', 'Tests', 'Amidon : eau iodée, bleu-noir. Sucre réducteur : Fehling, rouge brique. Protides : biuret, violet.'],
    ['p', 'Constituants organiques', 'Glucides : oses, diholosides, polyosides. Lipides : glycérol et acides gras. Protides : acides aminés.'],
    ['p', 'Rôles', 'Énergétiques : glucides et lipides. Bâtisseurs : protides. Protecteurs : vitamines et minéraux.'],
    ['f', 'Valeur énergétique', T`$17$ kJ/g pour les glucides et les protides, $38$ kJ/g pour les lipides.`],
  ],
  exemples: [
    X('Identifier un aliment', T`Une farine donne : eau iodée, bleu-noir ; Fehling, rien ; biuret, violet ; tache sur le papier, non. Que contient-elle ?`,
      T`Bleu-noir : amidon. ¶ Pas de précipité rouge brique : pas de sucre réducteur. ¶ Violet : protides. ¶ Pas de tache : peu ou pas de lipides.`,
      'Elle contient de l’amidon et des protides : ce peut être une farine de mil ou de blé.'),
    X('Valeur énergétique d’un aliment', T`100 g d’arachide contiennent environ 26 g de protides, 49 g de lipides et 16 g de glucides. Calculer la valeur énergétique.`,
      T`Glucides : $17 \times 16 = 272$ kJ. ¶ Protides : $17 \times 26 = 442$ kJ. ¶ Lipides : $38 \times 49 = 1862$ kJ. ¶ Total : $272 + 442 + 1862 = 2576$ kJ.`,
      'Environ 2 580 kJ pour 100 g : l’arachide est très énergétique.'),
    X('Associer des aliments', T`Pourquoi le thiébou niébé (riz et niébé) est-il un bon plat quand on n’a pas de poisson ?`,
      T`Le riz manque de lysine mais contient de la méthionine. ¶ Le niébé est riche en lysine et pauvre en méthionine. ¶ Mangés ensemble, ils apportent tous les acides aminés indispensables.`,
      'Les protéines des deux aliments se complètent.'),
  ],
  exercices: [
    C(1, 'L’eau iodée permet de détecter :', 'les protides ¶ l’amidon ¶ les lipides ¶ le glucose', 1, 'Coloration bleu-noir.'),
    C(1, 'Lequel est un ose ?', 'l’amidon ¶ le saccharose ¶ le glucose ¶ la cellulose', 2, 'C₆H₁₂O₆, un sucre simple.'),
    C(1, 'L’élément chimique toujours présent dans les protides, mais absent des glucides, est :', 'le carbone ¶ l’oxygène ¶ l’hydrogène ¶ l’azote', 3, 'Il vient du groupe –NH₂ des acides aminés.'),
    N(1, 'Quelle énergie, en kJ, fournissent 10 g de lipides ?', 380, T`$38 \times 10 = 380$ kJ.`, { unite: 'kJ', calc: () => 380 }),
    C(1, 'Une carence en fer provoque :', 'le goitre ¶ l’anémie ¶ le scorbut ¶ le rachitisme', 1, 'Le fer entre dans l’hémoglobine.'),
    N(2, 'Un verre de lait de 200 g contient 10 g de glucides, 6,5 g de protides et 7 g de lipides. Calculer sa valeur énergétique en kJ.', 546.5, T`$17 \times 10 + 17 \times 6{,}5 + 38 \times 7 = 170 + 110{,}5 + 266 = 546{,}5$ kJ.`, { unite: 'kJ', calc: () => 17 * 10 + 17 * 6.5 + 38 * 7, tol: 0.5 }),
    L(2, T`On teste une solution inconnue. Avec la liqueur de Fehling à chaud : rien. On fait bouillir une autre partie avec un peu d’acide chlorhydrique, on neutralise, puis on refait le test : précipité rouge brique. L’eau iodée reste jaune.

1. Que contenait la solution ?
2. Que s’est-il passé pendant l’ébullition ? Écrire l’équation.`,
      T`Un sucre **non réducteur**, qui n’est pas l’amidon : du **saccharose**. ¶ Une **hydrolyse** : $\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6$. Il s’est formé du **glucose** et du **fructose**, réducteurs.`),
    N(2, 'Le mil contient 10 % de protides. Quelle masse de mil, en grammes, apporte 45 g de protides ?', 450, T`$\dfrac{45}{0{,}10} = 450$ g.`, { unite: 'g', calc: () => 45 / 0.1, tol: 1e-6 }),
    L(2, T`Associer chaque carence à un aliment local qui la corrige, et préciser l’élément ou la vitamine : a) goitre dans une région éloignée de la mer ; b) mauvaise vision au crépuscule chez un enfant ; c) gencives qui saignent ; d) os fragiles chez un nourrisson.`,
      T`a) **Iode** : sel iodé, poisson de mer. ¶ b) **Vitamine A** : mangue, carotte, huile de palme rouge, foie. ¶ c) **Vitamine C** : goyave, pain de singe, agrumes. ¶ d) **Calcium** et **vitamine D** : lait, petits poissons, soleil.`),
    L(2, T`Un élève affirme : « Les vitamines donnent de l’énergie, donc il faut en manger beaucoup. »

1. Corriger ses deux erreurs.
2. Citer deux précautions pour garder les vitamines des légumes pendant la préparation.`,
      T`Les vitamines **n’apportent pas d’énergie** : elles permettent des réactions chimiques. Elles agissent à **très faible dose** ; un excès de vitamine A ou D est même toxique. ¶ Laver les légumes sans les laisser tremper ; les cuire **peu de temps**, avec peu d’eau, et utiliser l’eau de cuisson ; manger des fruits frais.`),
    N(3, 'Une ration contient 400 g de glucides, 80 g de protides et des lipides. Sa valeur énergétique est 11 200 kJ. Quelle masse de lipides contient-elle, en grammes ? Arrondir à l’unité.', 80, T`Glucides et protides : $17 \times 480 = 8160$ kJ. ¶ Lipides : $\dfrac{11200 - 8160}{38} = \dfrac{3040}{38} = 80$ g.`, { unite: 'g', calc: () => (11200 - 17 * 480) / 38, tol: 0.5 }),
    L(3, T`**Une bouillie pour enfant.** On compare deux bouillies de 100 g de farine : A, mil seul ; B, 70 g de mil et 30 g de niébé.

| Pour 100 g | Glucides | Protides | Lipides | Lysine (g) | Méthionine (g) |
|---|---|---|---|---|---|
| Mil | 70 | 10 | 4 | 0,3 | 0,25 |
| Niébé | 60 | 24 | 2 | 1,6 | 0,3 |

1. Calculer, pour chaque bouillie, les masses de protides, de lysine et de méthionine.
2. Calculer leur valeur énergétique.
3. Laquelle conseiller à un enfant de 2 ans ? Justifier.
4. Que peut-on ajouter pour apporter des vitamines et des lipides ?`,
      T`A : 10 g de protides, 0,3 g de lysine, 0,25 g de méthionine. B : protides $0{,}7 \times 10 + 0{,}3 \times 24 = 14{,}2$ g ; lysine $0{,}7 \times 0{,}3 + 0{,}3 \times 1{,}6 = 0{,}69$ g ; méthionine $0{,}7 \times 0{,}25 + 0{,}3 \times 0{,}3 = 0{,}265$ g. ¶ A : $17 \times 80 + 38 \times 4 = 1512$ kJ. B : glucides 67 g, lipides 3,4 g, donc $17 \times 81{,}2 + 38 \times 3{,}4 \approx 1510$ kJ : pratiquement la même. ¶ **B** : autant d’énergie, 42 % de protides en plus et plus du double de **lysine**, indispensable à la croissance. ¶ Purée de mangue ou poudre de pain de singe, un peu d’huile ou de pâte d’arachide, du lait.`),
  ],
  questions: [
    V('Pourquoi chauffe-t-on un aliment pour savoir s’il est organique ?', 'La matière organique contient du carbone : elle noircit en brûlant.'),
    V('Pourquoi l’eau est-elle un aliment alors qu’elle n’apporte pas d’énergie ?', 'Elle remplace les pertes et permet le transport des substances et les réactions chimiques.'),
    V('Que signifie « acide aminé indispensable » ?', 'L’organisme en a besoin mais ne sait pas le fabriquer : il doit le trouver dans les aliments.'),
    V('À quoi servent les fibres alimentaires si on ne les digère pas ?', 'Elles facilitent le transit intestinal et donnent une sensation de satiété.'),
  ],
  quiz: [
    Q('Le saccharose est :', 'un ose ¶ un diholoside ¶ un polyoside ¶ un lipide', 1, 'Il est formé de glucose et de fructose.'),
    Q('Un triglycéride est formé de glycérol et :', 'd’acides aminés ¶ d’acides gras ¶ de glucose ¶ d’amidon', 1, 'Trois acides gras.'),
    Q('Le constituant le plus énergétique, à masse égale, est :', 'le glucide ¶ le protide ¶ le lipide ¶ la vitamine', 2, '38 kJ par gramme.'),
    Q('La réaction du biuret donne avec les protides une couleur :', 'bleu-noir ¶ rouge brique ¶ violette ¶ verte', 2, 'Soude, puis sulfate de cuivre.'),
    Q('Le poisson est surtout un aliment :', 'bâtisseur ¶ protecteur ¶ sans valeur ¶ riche en amidon', 0, 'Il est riche en protides.'),
    Q('La vitamine détruite par une longue cuisson est :', 'la vitamine D ¶ la vitamine C ¶ la vitamine K ¶ aucune', 1, 'Elle est aussi détruite par l’air.'),
  ],
  controles: [
    ['bouillie B', () => [17 * (0.7 * 70 + 0.3 * 60 + 14.2) + 38 * (0.7 * 4 + 0.3 * 2), 1510, 1]],
    ['42 %', () => [14.2 / 10, 1.42, 1e-9]],
  ],
});
