// Chimie Première S, C3 : alcènes et alcynes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chaine } from '../lycee/molecules.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C3', {
  source: chimie('chapitre sur les hydrocarbures insaturés'),
  objectifs: T`
Décrire la géométrie de l’éthylène et de l’acétylène.
Nommer un alcène ou un alcyne et reconnaître les isomères Z et E.
Écrire les réactions d’addition du dihydrogène, des halogènes, de l’eau et des halogénures d’hydrogène.
Appliquer la règle de Markovnikov.
Expliquer la polymérisation et calculer un degré de polymérisation.`,
  prerequis: T`
Alcanes et nomenclature (chapitre C2).
Isomérie (chapitre C1).
Bilan de matière.`,
  cours: T`
## 1. Deux familles d’hydrocarbures insaturés
| | **Alcènes** | **Alcynes** |
|---|---|---|
| Liaison caractéristique | une double liaison C=C | une triple liaison C≡C |
| Formule générale | C$_n$H$_{2n}$ ($n \ge 2$) | C$_n$H$_{2n-2}$ ($n \ge 2$) |
| Premier terme | éthylène (éthène) C₂H₄ | acétylène (éthyne) C₂H₂ |
| Géométrie | **plane**, angles d’environ 120° | **linéaire**, angles de 180° |
| Longueur C–C | 0,134 nm | 0,120 nm |

[[geometrie]]

La liaison multiple est formée d’une liaison **solide** (liaison σ) et d’une ou deux liaisons plus **fragiles** (liaisons π), qui s’ouvrent facilement : c’est la cause de la grande **réactivité** de ces composés. Contrairement à la liaison simple, il n’y a **pas de libre rotation** autour de C=C.

L’**éthylène** est aussi une hormone végétale : les bananes mûres en dégagent, ce qui fait mûrir les fruits voisins.

## 2. Nomenclature
1. La chaîne principale est la plus longue chaîne **contenant la liaison multiple**.
2. On numérote du côté le plus **proche de la liaison multiple**.
3. On remplace la terminaison -ane par **-ène** (alcène) ou **-yne** (alcyne), précédée du numéro du premier carbone de la liaison multiple.

Exemples : CH₂=CH–CH₂–CH₃ est le **but-1-ène** ; CH₃–CH=CH–CH₃ le **but-2-ène** ; CH₃–C(CH₃)=CH–CH₃ le **2-méthylbut-2-ène** ; CH₃–C≡C–CH₃ le **but-2-yne**.

## 3. Isomérie Z/E
Puisqu’il n’y a pas de rotation autour de la double liaison, le but-2-ène existe sous **deux formes** différentes dans l’espace : ce sont des **stéréo-isomères**.

[[ze]]

- **Z** : les deux groupes CH₃ sont du **même côté** de la double liaison.
- **E** : ils sont de part et d’autre.

**Condition.** Il y a isomérie Z/E si **chaque** carbone de la double liaison porte deux groupes **différents**. Le propène CH₂=CH–CH₃ n’en a pas : son premier carbone porte deux H.

## 4. Préparation au laboratoire
- **Éthylène** : déshydratation de l’éthanol par chauffage en présence d’un catalyseur (alumine).

$$\text{C}_2\text{H}_5\text{OH} \rightarrow \text{C}_2\text{H}_4 + \text{H}_2\text{O}$$

- **Acétylène** : action de l’eau sur le **carbure de calcium**.

$$\text{CaC}_2 + 2\,\text{H}_2\text{O} \rightarrow \text{C}_2\text{H}_2 + \text{Ca(OH)}_2$$

L’acétylène brûle avec une flamme très chaude (environ 3 000 °C dans le dioxygène) : c’est le gaz du **chalumeau** des soudeurs. Ces deux gaz forment avec l’air des mélanges **explosifs** : ces préparations sont réservées au professeur, sans flamme à proximité.

## 5. Combustion
Alcène : $\text{C}_n\text{H}_{2n} + \dfrac{3n}{2}\,\text{O}_2 \rightarrow n\,\text{CO}_2 + n\,\text{H}_2\text{O}$.
Alcyne : $\text{C}_n\text{H}_{2n-2} + \dfrac{3n - 1}{2}\,\text{O}_2 \rightarrow n\,\text{CO}_2 + (n - 1)\,\text{H}_2\text{O}$.

Dans l’air, la flamme est plus éclairante et plus fumeuse que celle des alcanes, car la proportion de carbone est plus grande.

## 6. Réactions d’addition
La double liaison s’ouvre et fixe **deux** groupes, un sur chaque carbone : c’est une **addition**.

| Réactif | Conditions | Produit à partir de CH₂=CH₂ |
|---|---|---|
| H₂ | catalyseur Ni, Pt ou Pd | éthane CH₃–CH₃ |
| Cl₂ ou Br₂ | dans un solvant, à l’ombre | 1,2-dichloroéthane, 1,2-dibromoéthane |
| HCl, HBr | à l’état de gaz ou en solution | chloroéthane, bromoéthane |
| H₂O | catalyseur acide | éthanol CH₃–CH₂–OH |

**Test des insaturations.** L’eau de brome, orange, est **décolorée** par un alcène ou un alcyne ; un alcane ne la décolore pas à l’obscurité.

**Alcynes.** Ils peuvent additionner **une**, puis **deux** molécules. Avec H₂ et un catalyseur peu actif (palladium désactivé), on s’arrête à l’alcène ; avec le nickel, on va jusqu’à l’alcane. L’addition d’eau sur l’acétylène, catalysée, donne l’**éthanal** CH₃–CHO.

**Règle de Markovnikov.** Quand HX ou H₂O s’additionne sur un alcène **dissymétrique**, l’atome d’hydrogène se fixe surtout sur le carbone **le plus hydrogéné** de la double liaison.

$$\text{CH}_3{-}\text{CH}{=}\text{CH}_2 + \text{H}_2\text{O} \rightarrow \text{CH}_3{-}\text{CHOH}{-}\text{CH}_3 \quad \text{(produit majoritaire)}$$

## 7. Polymérisation
Un très grand nombre de molécules identiques, les **monomères**, s’additionnent les unes aux autres : on obtient une **macromolécule**, le **polymère**.

$$n\,(\text{CH}_2{=}\text{CHA}) \rightarrow {-}(\text{CH}_2{-}\text{CHA})_n{-}$$

[[polymere]]

Le groupe –CH₂–CHA– est le **motif** ; $n$ est le **degré de polymérisation** : $n = \dfrac{M(\text{polymère})}{M(\text{motif})}$.

| Monomère | Polymère | Usages |
|---|---|---|
| éthylène CH₂=CH₂ | polyéthylène (PE) | sachets, bidons |
| propène CH₂=CH–CH₃ | polypropylène (PP) | seaux, chaises, cordes |
| chlorure de vinyle CH₂=CHCl | polychlorure de vinyle (PVC) | tuyaux |
| styrène CH₂=CH–C₆H₅ | polystyrène (PS) | emballages, gobelets |

Les plastiques ne se décomposent presque pas dans la nature. Au Sénégal, la loi interdit les sachets à usage unique ; il faut réduire, réutiliser et **recycler**. Brûler du PVC dégage du chlorure d’hydrogène, toxique.`,
  figures: {
    geometrie: { titre: 'L’éthylène est plan ; l’acétylène est linéaire.', vue: [0, 13, 0, 4.6], l: 430, objets: [['mol', [['C', 2.3, 2.4], ['C', 4.1, 2.4], ['H', 1.2, 3.7], ['H', 1.2, 1.1], ['H', 5.2, 3.7], ['H', 5.2, 1.1]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]]], ['txt', 3.2, 0.3, 'éthylène', { s: 13, c: 'g' }], ['arc', 2.3, 2.4, 0.85, 130, 230, '120°', { c: 'o', dr: 18 }], ['mol', [['H', 7.3, 2.4], ['C', 8.9, 2.4], ['C', 10.7, 2.4], ['H', 12.3, 2.4]], [[0, 1], [1, 2, 3], [2, 3]]], ['txt', 9.8, 0.3, 'acétylène', { s: 13, c: 'g' }]] },
    ze: { titre: 'Les deux stéréo-isomères du but-2-ène.', vue: [0, 14, -0.2, 4.8], l: 440, objets: [['mol', [['C', 2.4, 2.4], ['C', 4.2, 2.4], ['CH_3', 1.1, 3.8, 'r'], ['H', 1.2, 1.1], ['CH_3', 5.5, 3.8, 'r'], ['H', 5.4, 1.1]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]]], ['txt', 3.3, 0.2, '(Z)-but-2-ène', { s: 14, c: 'n' }], ['mol', [['C', 9.4, 2.4], ['C', 11.2, 2.4], ['CH_3', 8.1, 3.8, 'r'], ['H', 8.2, 1.1], ['H', 12.4, 3.8], ['CH_3', 12.5, 1.1, 'r']], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]]], ['txt', 10.3, 0.2, '(E)-but-2-ène', { s: 14, c: 'n' }], ['seg', 0.4, 2.4, 1.9, 2.4, { t: 1, c: 'g' }], ['seg', 4.7, 2.4, 6.2, 2.4, { t: 1, c: 'g' }], ['seg', 7.4, 2.4, 8.9, 2.4, { t: 1, c: 'g' }], ['seg', 11.7, 2.4, 13.2, 2.4, { t: 1, c: 'g' }]] },
    polymere: { titre: 'Polymérisation du chlorure de vinyle : les doubles liaisons s’ouvrent et les molécules s’enchaînent.', vue: [0, 16, -0.6, 5.8], l: 470, objets: [...[0, 1, 2].map((i) => chaine(1.6 + i * 5, 4.8, ['CH_2', 'CH'], { pas: 1.7, ordres: { 0: 2 }, branches: [[1, -1, 'Cl']] })), ['vec', 8, 3.5, 8, 2.5, '', { c: 'n', e: 2 }], ['seg', 0.4, 1.4, 1.1, 1.4], chaine(1.8, 1.4, ['CH_2', 'CH', 'CH_2', 'CH', 'CH_2', 'CH'], { pas: 2.4, branches: [[1, -1, 'Cl'], [3, -1, 'Cl'], [5, -1, 'Cl']] }), ['seg', 14.4, 1.4, 15.4, 1.4], ['poly', [[5.6, 2.15], [5.6, -0.4], [10.1, -0.4], [10.1, 2.15]], { c: 'b', t: 1, e: 1.6 }], ['txt', 10.9, 2.35, 'motif', { c: 'b', s: 13 }]] },
  },
  essentiel: [
    ['f', 'Formules générales', T`Alcènes C$_n$H$_{2n}$ ; alcynes C$_n$H$_{2n-2}$.`],
    ['p', 'Géométrie', 'C=C : molécule plane, pas de rotation ; C≡C : linéaire.'],
    ['p', 'Isomérie Z/E', 'Possible si chaque carbone de la double liaison porte deux groupes différents.'],
    ['p', 'Addition', 'La liaison multiple s’ouvre et fixe H₂, Cl₂, Br₂, HX ou H₂O.'],
    ['r', 'Markovnikov', 'L’hydrogène de HX ou H₂O se fixe sur le carbone le plus hydrogéné.'],
    ['f', 'Polymérisation', T`$n\,(\text{CH}_2{=}\text{CHA}) \rightarrow {-}(\text{CH}_2{-}\text{CHA})_n{-}$ et $n = \dfrac{M(\text{polymère})}{M(\text{motif})}$.`],
  ],
  exemples: [
    X('Identifier un alcène', T`Un alcène a une masse molaire de 56 g/mol. Trouver sa formule brute, écrire et nommer tous ses isomères.`,
      T`$14n = 56$ donc $n = 4$ : C₄H₈. ¶ Chaîne de 4 carbones : CH₂=CH–CH₂–CH₃ (but-1-ène) et CH₃–CH=CH–CH₃ (but-2-ène), qui existe sous les formes Z et E. ¶ Chaîne de 3 carbones : CH₂=C(CH₃)–CH₃ (2-méthylpropène).`,
      'Quatre alcènes : but-1-ène, (Z)-but-2-ène, (E)-but-2-ène et 2-méthylpropène.'),
    X('Appliquer la règle de Markovnikov', T`On fait réagir HBr sur le 2-méthylpropène. Écrire les deux produits possibles et indiquer le majoritaire.`,
      T`CH₂=C(CH₃)₂ + HBr. Les deux carbones de la double liaison portent respectivement 2 H et 0 H. ¶ L’hydrogène va sur CH₂ : on obtient CH₃–CBr(CH₃)₂, le 2-bromo-2-méthylpropane. ¶ L’autre produit possible est CH₂Br–CH(CH₃)₂, le 1-bromo-2-méthylpropane.`,
      'Le produit majoritaire est le 2-bromo-2-méthylpropane.'),
    X('Un tuyau en PVC', T`Un échantillon de PVC a une masse molaire moyenne de 125 kg/mol. Calculer son degré de polymérisation et le pourcentage massique de chlore (Cl : 35,5 g/mol).`,
      T`Motif –CH₂–CHCl– : $M = 2 \times 12 + 3 + 35{,}5 = 62{,}5$ g/mol. ¶ $n = \dfrac{125000}{62{,}5} = 2000$. ¶ $\%\text{Cl} = \dfrac{35{,}5}{62{,}5} \times 100 = 56{,}8$.`,
      T`$n = 2000$ ; le PVC contient 56,8 % de chlore en masse.`),
  ],
  exercices: [
    C(1, 'Lequel de ces hydrocarbures est un alcène ?', 'C₃H₈ ¶ C₃H₆ (chaîne ouverte) ¶ C₃H₄ ¶ C₄H₁₀', 1, T`Un alcène a pour formule C$_n$H$_{2n}$.`),
    C(1, 'Le nom de CH₃–CH=CH–CH₂–CH₃ est :', 'pent-3-ène ¶ pent-2-ène ¶ but-2-ène ¶ pent-2-yne', 1, 'On numérote du côté le plus proche de la double liaison.'),
    N(1, 'Combien de moles de dihydrogène faut-il pour transformer une mole de but-2-yne en butane ?', 2, T`$\text{C}_4\text{H}_6 + 2\,\text{H}_2 \rightarrow \text{C}_4\text{H}_{10}$.`, { calc: () => (10 - 6) / 2 }),
    C(1, 'L’eau de brome est décolorée par :', 'l’hexane à l’obscurité ¶ le propène ¶ le propane à l’obscurité ¶ l’eau', 1, 'Le dibrome s’additionne sur la double liaison.'),
    N(1, 'Calculer la masse molaire du motif du polypropylène –CH₂–CH(CH₃)–, en g/mol.', 42, T`C₃H₆ : $3 \times 12 + 6 = 42$ g/mol.`, { unite: 'g/mol', calc: () => 42 }),
    N(2, 'On traite 6,4 g de carbure de calcium (M = 64 g/mol) par l’eau. Quel volume d’acétylène obtient-on, en litres ? (volume molaire 24 L/mol)', 2.4, T`$n(\text{CaC}_2) = \dfrac{6{,}4}{64} = 0{,}10$ mol. ¶ Une mole de carbure donne une mole d’acétylène : $V = 0{,}10 \times 24 = 2{,}4$ L.`, { unite: 'L', calc: () => (6.4 / 64) * 24, tol: 1e-6 }),
    C(2, 'Lequel de ces alcènes présente une isomérie Z/E ?', 'but-1-ène ¶ propène ¶ pent-2-ène ¶ 2-méthylbut-2-ène', 2, 'Dans CH₃–CH=CH–C₂H₅, chaque carbone de la double liaison porte deux groupes différents.'),
    L(2, T`Écrire l’équation, avec les formules semi-développées, et nommer le produit (majoritaire s’il y en a deux) :

1. propène + dichlore ;
2. but-1-ène + eau (catalyseur acide) ;
3. but-2-ène + dihydrogène (nickel) ;
4. éthylène + chlorure d’hydrogène.`,
      T`CH₃–CH=CH₂ + Cl₂ → CH₃–CHCl–CH₂Cl : **1,2-dichloropropane**. ¶ CH₂=CH–CH₂–CH₃ + H₂O → CH₃–CHOH–CH₂–CH₃ : **butan-2-ol** (règle de Markovnikov). ¶ CH₃–CH=CH–CH₃ + H₂ → CH₃–CH₂–CH₂–CH₃ : **butane**. ¶ CH₂=CH₂ + HCl → CH₃–CH₂Cl : **chloroéthane**.`),
    N(2, '5,6 g d’un alcène fixent exactement 16 g de dibrome (M = 160 g/mol). Calculer la masse molaire de l’alcène en g/mol.', 56, T`$n(\text{Br}_2) = \dfrac{16}{160} = 0{,}10$ mol $= n(\text{alcène})$. ¶ $M = \dfrac{5{,}6}{0{,}10} = 56$ g/mol : C₄H₈.`, { unite: 'g/mol', calc: () => 5.6 / 0.1, tol: 1e-6 }),
    L(2, T`Un polymère a pour motif –CH₂–CH(C₆H₅)–.

1. Écrire la formule et le nom du monomère.
2. Calculer la masse molaire du motif.
3. La masse molaire moyenne du polymère est 208 kg/mol. Calculer le degré de polymérisation.
4. Quelle masse de polymère obtient-on à partir de 52 kg de monomère si le rendement est 95 % ?`,
      T`CH₂=CH–C₆H₅ : le **styrène**. ¶ C₈H₈ : $8 \times 12 + 8 =$ **104 g/mol**. ¶ $n = \dfrac{208000}{104} =$ **2 000**. ¶ La masse se conserve : $0{,}95 \times 52 =$ **49,4 kg**.`),
    L(3, T`Un hydrocarbure A, de densité 2,41 par rapport à l’air, contient 85,7 % de carbone en masse. Il décolore l’eau de brome.

1. Déterminer sa formule brute et sa famille.
2. L’hydratation de A donne un seul alcool B, et A présente une isomérie Z/E ou est symétrique. On sait que l’hydrogénation de A donne le 2-méthylbutane. Donner les trois formules possibles de A.
3. L’addition de HCl sur A donne surtout le 2-chloro-2-méthylbutane. Quelles formules de A restent possibles ?`,
      T`$M = 29 \times 2{,}41 \approx 70$ g/mol ; $x = \dfrac{0{,}857 \times 70}{12} \approx 5$ et $y = 10$ : **C₅H₁₀**, un **alcène**. ¶ Squelette du 2-méthylbutane avec une double liaison : 2-méthylbut-1-ène CH₂=C(CH₃)–CH₂–CH₃ ; 2-méthylbut-2-ène (CH₃)₂C=CH–CH₃ ; 3-méthylbut-1-ène (CH₃)₂CH–CH=CH₂. ¶ Le chlore doit se fixer sur le carbone qui porte le groupe méthyle : **2-méthylbut-1-ène** ou **2-méthylbut-2-ène**.`),
    N(3, T`On fait passer 100 mL d’un mélange d’éthane et d’éthylène dans de l’eau de brome en excès. Il reste 65 mL de gaz. Quel est le pourcentage en volume d’éthylène dans le mélange ?`, 35, T`Seul l’éthylène est absorbé : $100 - 65 = 35$ mL. ¶ $\dfrac{35}{100} = 35\ \%$.`, { unite: '%', calc: () => 100 - 65 }),
    L(3, T`**Problème : l’atelier du soudeur.** Une bouteille d’acétylène contient 7,8 kg de C₂H₂ ($M = 26$ g/mol). La combustion complète d’une mole d’acétylène dégage 1 300 kJ. Volume molaire : 24 L/mol.

1. Écrire l’équation de la combustion complète.
2. Calculer la quantité de matière d’acétylène et l’énergie totale disponible.
3. Quel volume de dioxygène faut-il prévoir ?
4. Le soudeur règle mal son chalumeau : la flamme devient jaune et fume. Quel gaz manque ? Quel danger y a-t-il dans un atelier fermé ?`,
      T`$2\,\text{C}_2\text{H}_2 + 5\,\text{O}_2 \rightarrow 4\,\text{CO}_2 + 2\,\text{H}_2\text{O}$. ¶ $n = \dfrac{7800}{26} =$ **300 mol** ; énergie : $300 \times 1300 = 390000$ kJ, soit **390 MJ**. ¶ $n(\text{O}_2) = 2{,}5 \times 300 = 750$ mol ; $V = 750 \times 24 = 18000$ L, soit **18 m³**. ¶ Le **dioxygène** manque : la combustion incomplète produit de la suie et du **monoxyde de carbone**, mortel. Il faut aérer.`),
  ],
  questions: [
    V('Pourquoi les alcènes sont-ils plus réactifs que les alcanes ?', 'Leur double liaison contient une liaison fragile qui s’ouvre facilement et permet des additions.'),
    V('Pourquoi un sachet en plastique contenant une banane mûre accélère-t-il la maturation des mangues ?', 'La banane dégage de l’éthylène, qui déclenche la maturation des autres fruits.'),
    V('Pourquoi le but-2-ène a-t-il deux stéréo-isomères et pas le butane ?', 'La rotation est libre autour d’une liaison simple, mais bloquée autour d’une double liaison.'),
    V('Quelle différence y a-t-il entre une addition et une substitution ?', 'L’addition ajoute des atomes en ouvrant une liaison multiple ; la substitution remplace un atome et libère un autre produit.'),
  ],
  quiz: [
    Q('La molécule d’éthylène est :', 'tétraédrique ¶ plane ¶ linéaire ¶ cyclique', 1, 'Ses six atomes sont dans un même plan.'),
    Q('L’addition d’eau sur l’éthylène donne :', 'l’éthane ¶ l’éthanol ¶ l’éthanal ¶ l’acide éthanoïque', 1, 'C’est l’hydratation, en présence d’un acide.'),
    Q('L’addition de HCl sur le propène donne surtout :', 'le 1-chloropropane ¶ le 2-chloropropane ¶ le 1,2-dichloropropane ¶ le propane', 1, 'Règle de Markovnikov : H se fixe sur le carbone le plus hydrogéné.'),
    Q('Dans l’isomère Z du but-2-ène, les groupes CH₃ sont :', 'du même côté ¶ de part et d’autre ¶ sur le même carbone ¶ remplacés par H', 0, 'Z : ensemble ; E : opposés.'),
    Q('Le polyéthylène est obtenu à partir de :', 'l’éthane ¶ l’éthylène ¶ l’acétylène ¶ l’éthanol', 1, 'Le monomère possède une double liaison C=C.'),
    Q('La formule générale des alcynes est :', T`C$_n$H$_{2n+2}$ ¶ C$_n$H$_{2n}$ ¶ C$_n$H$_{2n-2}$ ¶ C$_n$H$_n$`, 2, 'Acétylène C₂H₂ : n = 2 et 2n − 2 = 2.'),
  ],
  controles: [
    ['A : M', () => [29 * 2.41, 70, 0.2]],
    ['PVC', () => [(35.5 / 62.5) * 100, 56.8, 0.001]],
  ],
});
