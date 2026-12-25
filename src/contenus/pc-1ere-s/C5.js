// Chimie Première S, C5 : les composés oxygénés. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

const groupe = (x, y, gauche, droite) => ['mol', [[gauche, x - 1.5, y], ['C', x, y], ['O', x, y + 1.45, 'r'], [droite, x + 1.5, y, droite.startsWith('O') ? 'r' : 'n']], [[0, 1], [1, 2, 2], [1, 3]], { s: 15 }];

export default chapitre('pc-1ere-s:C5', {
  source: chimie('chapitre sur les composés oxygénés'),
  objectifs: T`
Reconnaître les groupes fonctionnels hydroxyle, éther-oxyde, carbonyle, carboxyle et ester.
Donner la classe d’un alcool.
Nommer un composé oxygéné et écrire sa formule à partir de son nom.
Trouver les isomères de fonction d’une formule brute.
Identifier par des tests un aldéhyde, une cétone ou un acide.`,
  prerequis: T`
Nomenclature des alcanes (chapitre C2).
Isomérie de position et de fonction (chapitre C1).`,
  cours: T`
## 1. Notion de fonction chimique
Le **groupe fonctionnel** est l’atome ou le groupe d’atomes qui donne à une famille de composés des propriétés communes. Tous les composés qui ont le même groupe fonctionnel forment une **fonction chimique**.

[[groupes]]

| Fonction | Formule générale | Terminaison du nom |
|---|---|---|
| Alcool | R–OH | -ol |
| Éther-oxyde | R–O–R′ | alkoxy… ane |
| Aldéhyde | R–CHO | -al |
| Cétone | R–CO–R′ | -one |
| Acide carboxylique | R–COOH | acide …-oïque |
| Ester | R–COO–R′ | …-oate de …-yle |

## 2. Les alcools
**Définition.** Un **alcool** possède un groupe **hydroxyle –OH** fixé sur un carbone **tétraédrique** (qui n’a que des liaisons simples). Si le groupe OH est fixé sur un noyau benzénique, c’est un **phénol**, pas un alcool.

**Nom** : nom de l’alcane de même chaîne, sans « e » final, suivi du numéro du carbone fonctionnel et de **-ol**. La chaîne principale est la plus longue **contenant** ce carbone, et ce carbone a le plus petit numéro possible.

Exemples : CH₃–OH, méthanol ; CH₃–CH₂–OH, éthanol ; CH₃–CHOH–CH₃, propan-2-ol ; CH₃–CH(CH₃)–CH₂–OH, 2-méthylpropan-1-ol.

**Classe d’un alcool** : elle dépend du nombre de carbones liés au carbone fonctionnel.

[[classes]]

- **Primaire** : un carbone au plus, R–CH₂OH.
- **Secondaire** : deux carbones, R–CHOH–R′.
- **Tertiaire** : trois carbones.

**Formule brute** d’un alcool saturé : C$_n$H$_{2n+2}$O, avec $M = 14n + 18$.

**Santé.** Le méthanol est un poison qui rend aveugle puis tue. L’éthanol des boissons alcoolisées abîme le foie et le cerveau, provoque une dépendance et des accidents de la route. À 70 %, l’éthanol sert d’antiseptique.

**Polyalcools** : l’éthane-1,2-diol (glycol, antigel) et le propane-1,2,3-triol (**glycérol**) possèdent plusieurs groupes OH.

## 3. Les éthers-oxydes
Un atome d’oxygène relie deux chaînes carbonées : R–O–R′. On nomme la plus courte **alkoxy**- et la plus longue comme un alcane : CH₃–O–CH₂–CH₃ est le **méthoxyéthane** ; CH₃–CH₂–O–CH₂–CH₃ l’**éthoxyéthane**, ancien anesthésique, très inflammable.

Un éther-oxyde et un alcool de même formule brute sont des **isomères de fonction**.

## 4. Les composés carbonylés : aldéhydes et cétones
Ils contiennent le **groupe carbonyle** C=O. L’atome de carbone fonctionnel est **trigonal** : il est au centre d’un triangle, avec trois liaisons dans un même plan à environ 120°.

- **Aldéhyde** R–CHO : le carbone fonctionnel porte au moins un H, il est donc **en bout de chaîne**. Nom en **-al** : méthanal H–CHO (le formol est sa solution dans l’eau), éthanal CH₃–CHO, 2-méthylpropanal.
- **Cétone** R–CO–R′ : le carbone fonctionnel est lié à deux carbones. Nom en **-one** : propanone CH₃–CO–CH₃ (acétone, dissolvant), butanone, pentan-2-one, pentan-3-one.

Formule brute commune : C$_n$H$_{2n}$O, avec $M = 14n + 16$. Un aldéhyde et une cétone de même formule sont isomères de fonction.

**Tests**

| Test | Aldéhyde | Cétone |
|---|---|---|
| 2,4-DNPH | précipité jaune-orangé | précipité jaune-orangé |
| Liqueur de Fehling, à chaud | précipité rouge brique | rien |
| Nitrate d’argent ammoniacal (Tollens) | miroir d’argent | rien |

## 5. Les acides carboxyliques
Ils possèdent le **groupe carboxyle** –COOH, en bout de chaîne. Nom : **acide** + nom de l’alcane + **-oïque**. Le carbone du groupe a le numéro 1.

Exemples : H–COOH, acide méthanoïque (dans les fourmis) ; CH₃–COOH, acide éthanoïque (dans le vinaigre) ; CH₃–CH(CH₃)–COOH, acide 2-méthylpropanoïque.

Dans l’eau, leur solution est **acide** : le BBT devient jaune, le papier pH rougit. Formule brute : C$_n$H$_{2n}$O₂, avec $M = 14n + 32$.

## 6. Les esters
Un **ester** R–COO–R′ dérive d’un acide par remplacement du H du groupe carboxyle par un groupe alkyle. Le nom a deux parties : **alcanoate** (côté du groupe C=O) **d’alkyle** (côté de l’oxygène seul).

CH₃–COO–CH₂–CH₃ : la partie CH₃–CO vient de l’acide éthanoïque et la partie CH₂–CH₃ est l’éthyle. C’est l’**éthanoate d’éthyle**.

Les esters ont souvent une odeur agréable de **fruit** ou de fleur ; les huiles et les graisses sont des esters du glycérol. Un ester et un acide de même formule sont isomères de fonction.

## 7. Méthode : trouver tous les isomères
1. Calculer la formule brute et repérer la ou les familles possibles (un ou deux O, nombre de H).
2. Pour chaque famille, dessiner les squelettes, puis déplacer le groupe fonctionnel.
3. Nommer chaque formule : deux noms identiques signalent un doublon.`,
  figures: {
    groupes: { titre: 'Les principaux groupes fonctionnels oxygénés.', vue: [0, 19, -0.6, 8.2], l: 500, objets: [['mol', [['R', 1.4, 5.4], ['O', 2.9, 5.4, 'r'], ['H', 4.4, 5.4]], [[0, 1], [1, 2]], { s: 15 }], ['txt', 2.9, 4.3, 'alcool', { s: 13, c: 'g' }], ['mol', [['R', 8, 5.4], ['O', 9.5, 5.4, 'r'], ['R’', 11, 5.4]], [[0, 1], [1, 2]], { s: 15 }], ['txt', 9.5, 4.3, 'éther-oxyde', { s: 13, c: 'g' }], groupe(16, 5.4, 'R', 'H'), ['txt', 16, 4.3, 'aldéhyde', { s: 13, c: 'g' }], groupe(2.9, 1.1, 'R', 'R’'), ['txt', 2.9, 0, 'cétone', { s: 13, c: 'g' }], groupe(9.5, 1.1, 'R', 'OH'), ['txt', 9.5, 0, 'acide carboxylique', { s: 13, c: 'g' }], groupe(16, 1.1, 'R', 'O–R’'), ['txt', 16, 0, 'ester', { s: 13, c: 'g' }]] },
    classes: { titre: 'Classe d’un alcool : on compte les carbones liés au carbone qui porte le groupe OH.', vue: [0, 18, -1, 5.2], l: 480, objets: [['mol', [['CH_3', 1.2, 2.2], ['CH_2', 3, 2.2, 'b'], ['OH', 4.7, 2.2, 'r']], [[0, 1], [1, 2]], { s: 15 }], ['txt', 3, 0.1, 'primaire', { s: 13, c: 'g' }], ['mol', [['CH_3', 7, 2.2], ['CH', 8.8, 2.2, 'b'], ['OH', 10.5, 2.2, 'r'], ['CH_3', 8.8, 3.8]], [[0, 1], [1, 2], [1, 3]], { s: 15 }], ['txt', 8.8, 0.1, 'secondaire', { s: 13, c: 'g' }], ['mol', [['CH_3', 13, 2.2], ['C', 14.7, 2.2, 'b'], ['OH', 16.4, 2.2, 'r'], ['CH_3', 14.7, 3.8], ['CH_3', 14.7, 0.7]], [[0, 1], [1, 2], [1, 3], [1, 4]], { s: 15 }], ['txt', 14.7, -0.6, 'tertiaire', { s: 13, c: 'g' }]] },
  },
  essentiel: [
    ['d', 'Alcool', 'R–OH sur un carbone tétraédrique ; primaire, secondaire ou tertiaire ; nom en -ol.'],
    ['d', 'Composés carbonylés', 'Aldéhyde R–CHO (-al), en bout de chaîne ; cétone R–CO–R′ (-one).'],
    ['d', 'Acide carboxylique', 'R–COOH ; nom : acide …oïque ; solution aqueuse acide.'],
    ['d', 'Ester', 'R–COO–R′ ; nom : …oate de …yle ; odeur fruitée.'],
    ['p', 'Isomères de fonction', T`C$_n$H$_{2n+2}$O : alcool ou éther-oxyde ; C$_n$H$_{2n}$O : aldéhyde ou cétone ; C$_n$H$_{2n}$O₂ : acide ou ester.`],
    ['m', 'Tests', 'DNPH : aldéhydes et cétones ; liqueur de Fehling et Tollens : aldéhydes seulement.'],
  ],
  exemples: [
    X('Les alcools de formule C₄H₁₀O', T`Écrire, nommer et classer tous les alcools de formule brute C₄H₁₀O.`,
      T`Chaîne linéaire, OH au bout : CH₃–CH₂–CH₂–CH₂OH, butan-1-ol, primaire. ¶ Chaîne linéaire, OH sur le deuxième carbone : CH₃–CH₂–CHOH–CH₃, butan-2-ol, secondaire. ¶ Chaîne ramifiée, OH au bout : (CH₃)₂CH–CH₂OH, 2-méthylpropan-1-ol, primaire. ¶ Chaîne ramifiée, OH au centre : (CH₃)₃C–OH, 2-méthylpropan-2-ol, tertiaire.`,
      'Quatre alcools : deux primaires, un secondaire, un tertiaire.'),
    X('Identifier un composé par des tests', T`Un composé A de formule C₃H₆O donne un précipité avec la 2,4-DNPH et ne réagit pas avec la liqueur de Fehling. L’identifier.`,
      T`Le test à la DNPH montre un groupe carbonyle : A est un aldéhyde ou une cétone. ¶ La liqueur de Fehling ne réagit pas : A n’est pas un aldéhyde. ¶ La seule cétone à trois carbones est CH₃–CO–CH₃.`,
      'A est la propanone (acétone).'),
    X('Nommer un ester', T`Nommer CH₃–CH₂–COO–CH₃ et H–COO–CH₂–CH₂–CH₃.`,
      T`Premier composé : côté C=O, trois carbones (propanoate) ; côté O, un carbone (méthyle). ¶ Second composé : côté C=O, un carbone (méthanoate) ; côté O, trois carbones (propyle).`,
      'Propanoate de méthyle et méthanoate de propyle : deux isomères de formule C₄H₈O₂.'),
  ],
  exercices: [
    C(1, 'Le groupe fonctionnel des acides carboxyliques est :', '–OH ¶ –CHO ¶ –COOH ¶ –O–', 2, 'C’est le groupe carboxyle.'),
    C(1, 'Le propan-2-ol est un alcool :', 'primaire ¶ secondaire ¶ tertiaire ¶ ce n’est pas un alcool', 1, 'Le carbone qui porte OH est lié à deux carbones.'),
    C(1, 'Le nom de CH₃–CH₂–CHO est :', 'propanone ¶ propanal ¶ propan-1-ol ¶ acide propanoïque', 1, 'Groupe –CHO en bout de chaîne : aldéhyde à trois carbones.'),
    N(1, 'Calculer la masse molaire de l’acide éthanoïque CH₃–COOH, en g/mol.', 60, T`C₂H₄O₂ : $24 + 4 + 32 = 60$ g/mol.`, { unite: 'g/mol', calc: () => 60 }),
    C(1, 'Quel test distingue un aldéhyde d’une cétone ?', 'la 2,4-DNPH ¶ l’eau de chaux ¶ la liqueur de Fehling ¶ l’eau de brome', 2, 'Elle ne réagit qu’avec les aldéhydes.'),
    N(2, 'Un alcool saturé a pour masse molaire 74 g/mol. Combien d’atomes de carbone contient-il ?', 4, T`$14n + 18 = 74$ donc $n = \dfrac{56}{14} = 4$.`, { calc: () => (74 - 18) / 14 }),
    L(2, T`Nommer les composés suivants :

a) CH₃–CH(CH₃)–CHOH–CH₃ ; b) CH₃–CO–CH₂–CH(CH₃)–CH₃ ; c) CH₃–CH₂–CH(CH₃)–COOH ; d) CH₃–CH(CH₃)–CHO ; e) CH₃–COO–CH₃ ; f) CH₃–O–CH₂–CH₂–CH₃.`,
      T`a) **3-méthylbutan-2-ol** ¶ b) **4-méthylpentan-2-one** ¶ c) **acide 2-méthylbutanoïque** ¶ d) **2-méthylpropanal** ¶ e) **éthanoate de méthyle** ¶ f) **1-méthoxypropane**`),
    L(2, T`Écrire les formules semi-développées :

a) 2-méthylbutan-2-ol ; b) 3-méthylbutanal ; c) hexan-3-one ; d) acide 2,3-diméthylbutanoïque ; e) butanoate d’éthyle ; f) propane-1,2,3-triol.`,
      T`a) CH₃–C(OH)(CH₃)–CH₂–CH₃ ¶ b) CH₃–CH(CH₃)–CH₂–CHO ¶ c) CH₃–CH₂–CO–CH₂–CH₂–CH₃ ¶ d) CH₃–CH(CH₃)–CH(CH₃)–COOH ¶ e) CH₃–CH₂–CH₂–COO–CH₂–CH₃ ¶ f) CH₂OH–CHOH–CH₂OH`),
    N(2, 'Une cétone contient 22,2 % d’oxygène en masse et un seul atome d’oxygène par molécule. Calculer sa masse molaire en g/mol, arrondie à l’unité.', 72, T`$M = \dfrac{16 \times 100}{22{,}2} \approx 72$ g/mol : C₄H₈O, la butanone.`, { unite: 'g/mol', tol: 0.2, calc: () => 1600 / 22.2 }),
    N(2, 'Combien y a-t-il de composés carbonylés (aldéhydes et cétones) de formule C₄H₈O ?', 3, T`Aldéhydes : butanal et 2-méthylpropanal. ¶ Cétone : butanone. ¶ $2 + 1 = 3$.`, { calc: () => 3 }),
    L(2, T`Trouver toutes les formules semi-développées des acides et des esters de formule C₃H₆O₂, puis les nommer. Quel test simple permet de reconnaître l’acide ?`,
      T`Acide : CH₃–CH₂–COOH, **acide propanoïque**. ¶ Esters : CH₃–COO–CH₃, **éthanoate de méthyle**, et H–COO–CH₂–CH₃, **méthanoate d’éthyle**. ¶ Quelques gouttes dans de l’eau avec du **BBT** : l’acide le fait virer au jaune.`),
    L(3, T`Un composé A contient C, H et O. Sa composition massique est : C 66,7 % ; H 11,1 % ; O 22,2 %. Sa densité de vapeur par rapport à l’air est 2,48.

1. Trouver sa formule brute.
2. A donne un précipité avec la 2,4-DNPH et un miroir d’argent avec le réactif de Tollens. Quelle est sa fonction ? Écrire les formules possibles.
3. La chaîne de A est ramifiée. Donner sa formule et son nom.
4. Donner la formule et le nom d’un isomère de A qui n’est pas un aldéhyde mais réagit avec la DNPH.`,
      T`$M = 29 \times 2{,}48 \approx 72$ g/mol ; $x = \dfrac{0{,}667 \times 72}{12} \approx 4$ ; $y = 0{,}111 \times 72 \approx 8$ ; $z = \dfrac{0{,}222 \times 72}{16} \approx 1$ : **C₄H₈O**. ¶ Un **aldéhyde** : CH₃–CH₂–CH₂–CHO ou (CH₃)₂CH–CHO. ¶ (CH₃)₂CH–CHO, le **2-méthylpropanal**. ¶ CH₃–CO–CH₂–CH₃, la **butanone**.`),
    N(3, T`La combustion complète de 0,050 mol d’un alcool saturé C$_n$H$_{2n+2}$O nécessite 0,30 mol de dioxygène. Trouver $n$.`, 4, T`$\text{C}_n\text{H}_{2n+2}\text{O} + \dfrac{3n}{2}\,\text{O}_2 \rightarrow n\,\text{CO}_2 + (n + 1)\,\text{H}_2\text{O}$. ¶ $\dfrac{3n}{2} = \dfrac{0{,}30}{0{,}050} = 6$ donc $n = 4$.`, { calc: () => (0.3 / 0.05) * (2 / 3), tol: 1e-6 }),
    L(3, T`**Problème : l’étiquette perdue.** Quatre flacons contiennent l’éthanol, l’éthanal, l’acide éthanoïque et la propanone. On dispose de BBT, de 2,4-DNPH et de liqueur de Fehling.

1. Écrire la formule semi-développée de chaque composé.
2. Proposer une suite de tests, avec les observations attendues, pour identifier les quatre flacons.
3. Combien de tests au maximum doit-on faire sur un même flacon ?`,
      T`CH₃–CH₂OH ; CH₃–CHO ; CH₃–COOH ; CH₃–CO–CH₃. ¶ BBT : il devient jaune dans un seul flacon, l’**acide éthanoïque**. Sur les trois autres, la DNPH ne donne rien avec l’**éthanol** et un précipité jaune-orangé avec les deux autres. La liqueur de Fehling, à chaud, donne un précipité rouge brique avec l’**éthanal** et rien avec la **propanone**. ¶ Trois tests au maximum.`),
  ],
  questions: [
    V('Pourquoi un aldéhyde est-il toujours en bout de chaîne ?', 'Son carbone fonctionnel est déjà lié à un O par une double liaison et à un H : il ne lui reste qu’une liaison avec un autre carbone.'),
    V('Pourquoi un phénol n’est-il pas un alcool ?', 'Son groupe OH est fixé sur un carbone du noyau benzénique, qui n’est pas tétraédrique.'),
    V('Comment reconnaître les deux parties d’un ester ?', 'La partie qui contient C=O vient de l’acide (…oate), celle qui est fixée sur l’autre oxygène vient de l’alcool (…yle).'),
    V('Pourquoi faut-il craindre l’alcool frelaté ?', 'Il peut contenir du méthanol, qui rend aveugle et peut tuer.'),
  ],
  quiz: [
    Q('CH₃–CH₂–OH est :', 'un aldéhyde ¶ un alcool primaire ¶ un éther-oxyde ¶ un acide', 1, 'C’est l’éthanol.'),
    Q('La propanone est :', 'une cétone ¶ un aldéhyde ¶ un ester ¶ un alcool', 0, 'Terminaison -one : CH₃–CO–CH₃.'),
    Q('Un ester de même formule brute qu’un acide est son isomère :', 'de chaîne ¶ de position ¶ de fonction ¶ Z/E', 2, 'Le groupe fonctionnel est différent.'),
    Q('Le miroir d’argent caractérise :', 'les alcools ¶ les cétones ¶ les aldéhydes ¶ les esters', 2, 'C’est le test de Tollens.'),
    Q('L’éthanoate d’éthyle a pour formule :', 'CH₃–COO–CH₂–CH₃ ¶ CH₃–CO–CH₂–CH₃ ¶ CH₃–CH₂–COOH ¶ H–COO–CH₂–CH₃', 0, 'Deux carbones de chaque côté.'),
    Q('La classe d’un alcool dépend :', 'de la longueur de sa chaîne ¶ du nombre de carbones liés au carbone qui porte OH ¶ de sa masse molaire ¶ du nombre de groupes OH', 1, 'Un, deux ou trois carbones.'),
  ],
  controles: [
    ['C4H8O C', () => [(48 / 72) * 100, 66.7, 0.05]],
    ['densité', () => [72 / 29, 2.48, 0.005]],
  ],
});
