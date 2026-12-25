// Chimie Première S, C2 : les alcanes. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chaine } from '../lycee/molecules.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C2', {
  source: chimie('chapitre sur les alcanes'),
  objectifs: T`
Décrire la géométrie du méthane et de l’éthane.
Écrire la formule générale des alcanes et nommer un alcane linéaire ou ramifié.
Écrire les isomères d’un alcane.
Équilibrer les réactions de combustion complète et incomplète.
Décrire la substitution d’un halogène et nommer les dérivés obtenus.`,
  prerequis: T`
Formules et isomérie (chapitre C1).
Quantité de matière, volume molaire.
Tétravalence du carbone.`,
  cours: T`
## 1. Le méthane et l’éthane
Un **hydrocarbure** ne contient que du carbone et de l’hydrogène. Un **alcane** est un hydrocarbure à chaîne **ouverte** dont toutes les liaisons sont **simples** (chaîne saturée).

**Le méthane CH₄.** Les quatre atomes d’hydrogène occupent les sommets d’un **tétraèdre** régulier dont le carbone est le centre. Les angles entre deux liaisons valent environ 109°. On le dessine en **perspective** : trait plein pour une liaison dans le plan de la feuille, triangle plein pour une liaison vers l’avant, tirets pour une liaison vers l’arrière.

[[methane]]

**L’éthane C₂H₆.** Chaque carbone est tétraédrique. La liaison C–C mesure 0,154 nm. Les deux groupes CH₃ peuvent **tourner librement** autour d’elle : on passe sans cesse d’une forme **décalée**, la plus stable, à une forme **éclipsée**.

**Formule générale des alcanes** : C$_n$H$_{2n+2}$, de masse molaire $M = 14n + 2$ (en g/mol).

## 2. Nommer les alcanes linéaires
| $n$ | Nom | Formule | État à 25 °C |
|---|---|---|---|
| 1 | méthane | CH₄ | gaz |
| 2 | éthane | C₂H₆ | gaz |
| 3 | propane | C₃H₈ | gaz |
| 4 | butane | C₄H₁₀ | gaz |
| 5 | pentane | C₅H₁₂ | liquide |
| 6 | hexane | C₆H₁₄ | liquide |
| 7 | heptane | C₇H₁₆ | liquide |
| 8 | octane | C₈H₁₈ | liquide |

**Groupe alkyle.** C’est ce qui reste d’un alcane quand on enlève un atome d’hydrogène. Son nom se termine par **-yle** : méthyle –CH₃, éthyle –C₂H₅, propyle –CH₂–CH₂–CH₃, isopropyle –CH(CH₃)₂. On le note souvent R–, de formule –C$_n$H$_{2n+1}$.

## 3. Nommer un alcane ramifié
1. Chercher la **chaîne la plus longue** : elle donne le nom principal.
2. Repérer les groupes alkyles fixés sur elle.
3. **Numéroter** la chaîne à partir du bout qui donne aux ramifications les **plus petits numéros**.
4. Écrire les groupes par ordre **alphabétique**, sans « e » final, précédés de leur numéro ; ajouter di-, tri-, tétra- si un groupe est répété (ces préfixes ne comptent pas pour l’ordre alphabétique).
5. Virgule entre deux chiffres, tiret entre un chiffre et une lettre.

[[nom]]

> La chaîne la plus longue n’est pas toujours dessinée en ligne droite : il faut suivre les carbones avec le doigt dans toutes les directions.

**Isomères.** Le nombre d’isomères de chaîne augmente vite : 1 pour C₃H₈, 2 pour C₄H₁₀, 3 pour C₅H₁₂, 5 pour C₆H₁₄, 75 pour C₁₀H₂₂.

**Cyclanes.** Un **cyclane** est un hydrocarbure saturé à chaîne fermée, de formule C$_n$H$_{2n}$ : cyclopropane, cyclopentane, cyclohexane…

## 4. Propriétés physiques
- La température d’ébullition **augmente** avec la longueur de la chaîne ; pour une même formule brute, elle est **plus basse** si la molécule est ramifiée.
- Les alcanes sont **insolubles dans l’eau** et moins denses qu’elle : l’essence flotte. On n’éteint donc pas un feu d’essence avec de l’eau.
- Ils dissolvent les graisses.

**Origine.** Le gaz naturel (surtout du méthane) et le **pétrole**. Au large de Sangomar et de Grand Tortue Ahmeyim, le Sénégal exploite du pétrole et du gaz. À la raffinerie, la **distillation fractionnée** sépare les alcanes selon leur température d’ébullition.

## 5. Combustion
**Combustion complète** (assez de dioxygène, flamme bleue) : il se forme du dioxyde de carbone et de l’eau.

$$\text{C}_n\text{H}_{2n+2} + \frac{3n + 1}{2}\,\text{O}_2 \rightarrow n\,\text{CO}_2 + (n + 1)\,\text{H}_2\text{O}$$

Méthane : $\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$. Ces réactions sont très **exothermiques** : les alcanes sont des combustibles.

**Combustion incomplète** (manque de dioxygène, flamme jaune et fumeuse) : il se forme aussi du **carbone** (suie) et du **monoxyde de carbone** CO.

> **Danger.** Le monoxyde de carbone est un gaz mortel, sans odeur ni couleur. On ne fait jamais brûler du gaz ou du charbon dans une pièce fermée. Un mélange d’air et de butane explose à la moindre étincelle : en cas d’odeur de gaz, on ouvre les fenêtres et on ne touche à aucun interrupteur.

## 6. Substitution par un halogène
Les alcanes sont peu réactifs. Mais **à la lumière**, le dichlore remplace un à un les atomes d’hydrogène : c’est une réaction de **substitution** (photochimique).

$$\text{CH}_4 + \text{Cl}_2 \rightarrow \text{CH}_3\text{Cl} + \text{HCl}$$
$$\text{CH}_3\text{Cl} + \text{Cl}_2 \rightarrow \text{CH}_2\text{Cl}_2 + \text{HCl}$$

On obtient ensuite CHCl₃ (trichlorométhane ou chloroforme) et CCl₄ (tétrachlorométhane). D’une façon générale :

$$\text{C}_n\text{H}_{2n+2} + x\,\text{Cl}_2 \rightarrow \text{C}_n\text{H}_{2n+2-x}\text{Cl}_x + x\,\text{HCl}$$

Le brome réagit de la même façon, plus lentement. Le fluor détruit la molécule ; l’iode ne réagit presque pas.

**Nom des dérivés halogénés** : l’halogène est une ramification nommée **fluoro, chloro, bromo ou iodo**. CH₃–CHCl–CH₃ est le 2-chloropropane.

**Environnement.** Les CFC (chlorofluorocarbures), autrefois utilisés dans les réfrigérateurs, détruisent la couche d’ozone : ils sont interdits.

## 7. Erreurs fréquentes
- Oublier de vérifier que la chaîne choisie est la plus longue.
- Écrire « 4-méthylpentane » au lieu de 2-méthylpentane : il faut numéroter dans l’autre sens.
- Oublier que chaque substitution libère une molécule de HCl.`,
  figures: {
    methane: { titre: 'La molécule de méthane : formule développée et perspective (tétraèdre).', vue: [0, 12, -0.2, 5], l: 400, objets: [['mol', [['C', 2.5, 2.6], ['H', 1, 2.6], ['H', 4, 2.6], ['H', 2.5, 4.1], ['H', 2.5, 1.1]], [[0, 1], [0, 2], [0, 3], [0, 4]]], ['txt', 2.5, 0.2, 'développée', { s: 13, c: 'g' }], ['txt', 8.6, 2.6, 'C', { s: 17 }], ['seg', 8.6, 3.05, 8.6, 4, {}], ['txt', 8.6, 4.4, 'H', { s: 17 }], ['seg', 8.2, 2.35, 7.2, 1.75, {}], ['txt', 6.8, 1.55, 'H', { s: 17 }], ['poly', [[8.85, 2.25], [9.35, 1.1], [9.75, 1.35]], { f: 'n', c: 'n' }], ['txt', 9.8, 0.85, 'H', { s: 17 }], ['seg', 9.05, 2.5, 10.4, 2.05, { t: 1, e: 3 }], ['txt', 10.8, 1.9, 'H', { s: 17 }], ['txt', 7.6, 0.2, 'perspective', { s: 13, c: 'g' }]] },
    nom: { titre: 'La chaîne la plus longue a 6 carbones ; numérotée de gauche à droite, elle porte des groupes en 2, 3 et 3 : 3-éthyl-2,3-diméthylhexane.', vue: [0, 13, -0.6, 5.6], l: 450, objets: [chaine(1.2, 2.4, ['CH_3', 'CH', 'C', 'CH_2', 'CH_2', 'CH_3'], { pas: 2, dy: 1.4, branches: [[1, -1, 'CH_3'], [2, -1, 'CH_3'], [2, 1, 'CH_2 – CH_3']] }), ...[1, 2, 3, 4, 5, 6].map((n) => ['txt', 1.2 + (n - 1) * 2 + (n === 3 ? -0.45 : 0), 3.05, String(n), { c: 'b', s: 13 }]), ['txt', 7.8, 3.85, 'éthyle', { c: 'r', s: 13 }], ['txt', 4.2, 0.2, 'méthyles', { c: 'r', s: 13 }]] },
  },
  essentiel: [
    ['d', 'Alcane', T`Hydrocarbure saturé à chaîne ouverte, de formule C$_n$H$_{2n+2}$ ; $M = 14n + 2$.`],
    ['p', 'Géométrie', 'Carbone tétraédrique, angles d’environ 109°, libre rotation autour de C–C.'],
    ['m', 'Nomenclature', 'Chaîne la plus longue ; plus petits numéros ; groupes alkyles par ordre alphabétique.'],
    ['f', 'Combustion complète', T`$\text{C}_n\text{H}_{2n+2} + \dfrac{3n + 1}{2}\text{O}_2 \rightarrow n\,\text{CO}_2 + (n + 1)\,\text{H}_2\text{O}$.`],
    ['p', 'Combustion incomplète', 'Elle produit du carbone et du monoxyde de carbone, mortel.'],
    ['p', 'Substitution', 'À la lumière, un halogène remplace des atomes H, avec formation de HCl ou HBr.'],
  ],
  exemples: [
    X('Trouver un alcane', T`Un alcane a une masse molaire de 72 g/mol. Trouver sa formule brute et ses isomères avec leurs noms.`,
      T`$14n + 2 = 72$ donc $n = \dfrac{70}{14} = 5$ : C₅H₁₂. ¶ Chaîne de 5 carbones : CH₃–CH₂–CH₂–CH₂–CH₃, le pentane. ¶ Chaîne de 4 : CH₃–CH(CH₃)–CH₂–CH₃, le 2-méthylbutane. ¶ Chaîne de 3 : CH₃–C(CH₃)₂–CH₃, le 2,2-diméthylpropane.`,
      'C₅H₁₂ : pentane, 2-méthylbutane et 2,2-diméthylpropane.'),
    X('Brûler du butane', T`Une bouteille contient 6,0 kg de butane. Calculer le volume de dioxygène, puis le volume d’air, nécessaires à sa combustion complète (volume molaire 24 L/mol ; l’air contient environ 20 % de dioxygène).`,
      T`$2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$. ¶ $n = \dfrac{6000}{58} \approx 103$ mol de butane. ¶ $n(\text{O}_2) = \dfrac{13}{2} \times 103{,}4 \approx 672$ mol, soit $672 \times 24 \approx 16128$ L, environ 16 m³. ¶ Air : cinq fois plus, environ 81 m³.`,
      'Environ 16 m³ de dioxygène, donc 81 m³ d’air : il faut bien aérer la cuisine.'),
    X('Degré de substitution', T`Un dérivé chloré du méthane contient 83,5 % de chlore en masse. Quelle est sa formule ? (Cl : 35,5 g/mol)`,
      T`Formule CH$_{4-x}$Cl$_x$ : $M = 12 + (4 - x) + 35{,}5x = 16 + 34{,}5x$. ¶ $\dfrac{35{,}5x}{16 + 34{,}5x} = 0{,}835$. ¶ $35{,}5x - 28{,}8x \approx 13{,}4$ donc $x \approx \dfrac{13{,}4}{6{,}7} = 2$.`,
      'C’est CH₂Cl₂, le dichlorométhane.'),
  ],
  exercices: [
    C(1, 'La formule générale des alcanes est :', 'CₙH₂ₙ ¶ CₙH₂ₙ₊₂ ¶ CₙH₂ₙ₋₂ ¶ CₙHₙ', 1, 'Méthane CH₄ : n = 1 et 2n + 2 = 4.'),
    N(1, 'Combien d’atomes d’hydrogène contient une molécule d’octane (8 carbones) ?', 18, T`$2 \times 8 + 2 = 18$.`, { calc: () => 2 * 8 + 2 }),
    C(1, 'Le nom de CH₃–CH(CH₃)–CH₂–CH₂–CH₃ est :', '4-méthylpentane ¶ 2-méthylpentane ¶ hexane ¶ 2-éthylbutane', 1, 'Chaîne de 5 carbones ; on numérote du côté le plus proche de la ramification.'),
    N(1, 'Combien de moles de dioxygène faut-il pour brûler complètement une mole de propane C₃H₈ ?', 5, T`$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$. ¶ $\dfrac{3 \times 3 + 1}{2} = 5$.`, { calc: () => (3 * 3 + 1) / 2 }),
    C(1, 'Une flamme jaune et fumeuse indique une combustion :', 'complète ¶ incomplète ¶ sans dioxygène ¶ sans danger', 1, 'Le dioxygène manque : il se forme du carbone et du monoxyde de carbone.'),
    N(2, 'La combustion complète de 0,10 mol d’un alcane produit 17,6 g de CO₂. Combien d’atomes de carbone la molécule contient-elle ? (M(CO₂) = 44 g/mol)', 4, T`$n(\text{CO}_2) = \dfrac{17{,}6}{44} = 0{,}40$ mol. ¶ $\dfrac{0{,}40}{0{,}10} = 4$ : c’est un butane.`, { calc: () => 17.6 / 44 / 0.1, tol: 1e-6 }),
    L(2, T`1. Écrire les formules semi-développées : a) 2,3-diméthylbutane ; b) 3-éthylpentane ; c) 1,2-dichloroéthane.
2. Nommer : a) CH₃–C(CH₃)₂–CH₂–CH₃ ; b) CH₃–CH₂–CH(C₂H₅)–CH(CH₃)–CH₃ ; c) CH₃–CHBr–CH₂–CH₃.`,
      T`a) CH₃–CH(CH₃)–CH(CH₃)–CH₃ ; b) CH₃–CH₂–CH(C₂H₅)–CH₂–CH₃ ; c) CH₂Cl–CH₂Cl. ¶ a) **2,2-diméthylbutane** ; b) **3-éthyl-2-méthylpentane** ; c) **2-bromobutane**.`),
    N(2, 'Un alcane gazeux a une densité de 1,52 par rapport à l’air. Combien d’atomes de carbone sa molécule contient-elle ?', 3, T`$M = 29 \times 1{,}52 \approx 44$ g/mol. ¶ $14n + 2 = 44$ donc $n = 3$ : le propane.`, { tol: 0.02, calc: () => (29 * 1.52 - 2) / 14 }),
    L(2, T`On fait réagir du dichlore sur l’éthane à la lumière.

1. Écrire l’équation de la première substitution et nommer le produit.
2. Écrire les formules et les noms des deux produits possibles de la deuxième substitution.
3. Comment mettre en évidence le chlorure d’hydrogène formé ?`,
      T`$\text{C}_2\text{H}_6 + \text{Cl}_2 \rightarrow \text{C}_2\text{H}_5\text{Cl} + \text{HCl}$ : **chloroéthane**. ¶ CH₃–CHCl₂, le **1,1-dichloroéthane**, et CH₂Cl–CH₂Cl, le **1,2-dichloroéthane** (isomères de position). ¶ Un papier pH humide devient **rouge** : HCl est acide dans l’eau.`),
    N(2, 'On brûle 2,2 g de propane (M = 44 g/mol). Calculer la masse d’eau formée en grammes.', 3.6, T`$n = \dfrac{2{,}2}{44} = 0{,}050$ mol. ¶ $\text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$ : $n(\text{H}_2\text{O}) = 0{,}20$ mol. ¶ $m = 0{,}20 \times 18 = 3{,}6$ g.`, { unite: 'g', calc: () => (2.2 / 44) * 4 * 18, tol: 1e-6 }),
    N(3, T`Un mélange de méthane et de propane occupe 30 mL. Sa combustion complète donne 50 mL de dioxyde de carbone (volumes mesurés dans les mêmes conditions). Quel est le volume de propane en millilitres ?`, 10, T`Soit $a$ le volume de méthane et $b$ celui de propane : $a + b = 30$ et $a + 3b = 50$. ¶ Par différence : $2b = 20$, donc $b = 10$ mL.`, { unite: 'mL', calc: () => (50 - 30) / 2 }),
    L(3, T`Un alcane A a pour densité de vapeur 2,97 par rapport à l’air.

1. Déterminer sa formule brute.
2. Écrire et nommer ses cinq isomères.
3. À la lumière, le dichlore donne avec A **deux** dérivés monochlorés seulement. Quel est cet isomère ?`,
      T`$M = 29 \times 2{,}97 \approx 86$ g/mol ; $14n + 2 = 86$ donc $n = 6$ : **C₆H₁₄**. ¶ Hexane ; 2-méthylpentane ; 3-méthylpentane ; 2,2-diméthylbutane ; 2,3-diméthylbutane. ¶ Dans le **2,3-diméthylbutane** (CH₃)₂CH–CH(CH₃)₂, il n’y a que deux sortes d’atomes H : ceux des CH₃ et ceux des CH. Les autres isomères donnent au moins trois dérivés.`),
    L(3, T`**Problème : gaz ou charbon ?** Pour cuisiner, une famille hésite entre le butane et le charbon de bois (assimilé à du carbone pur). Chaleur de combustion : butane 2 880 kJ/mol ; carbone 393 kJ/mol.

1. Écrire les équations de combustion complète.
2. Calculer l’énergie dégagée par 1,0 kg de chaque combustible, en MJ.
3. Calculer la masse de CO₂ rejetée pour produire 10 MJ dans chaque cas.
4. Quels autres arguments peut-on donner ?`,
      T`$2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$ ; $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$. ¶ Butane : $\dfrac{1000}{58} \times 2{,}88 \approx$ **49,7 MJ** ; charbon : $\dfrac{1000}{12} \times 0{,}393 \approx$ **32,8 MJ**. ¶ Butane : $\dfrac{10}{2{,}88} \times 4 \times 44 \approx$ **611 g** ; charbon : $\dfrac{10}{0{,}393} \times 44 \approx$ **1 120 g**. ¶ Le gaz produit moins de fumée et de CO, et n’abîme pas les forêts ; mais il est importé, coûteux et non renouvelable. Il faut aérer dans les deux cas.`),
  ],
  questions: [
    V('Pourquoi ajoute-t-on une substance odorante au gaz butane ?', 'Le butane n’a presque pas d’odeur : le produit ajouté permet de détecter une fuite.'),
    V('Pourquoi les alcanes sont-ils peu réactifs ?', 'Leurs liaisons C–C et C–H sont solides et leur chaîne est saturée : rien ne peut s’y ajouter.'),
    V('Que signifie « réaction photochimique » ?', 'Une réaction déclenchée par la lumière.'),
    V('Pourquoi l’eau est-elle inefficace sur un feu d’essence ?', 'L’essence, moins dense et insoluble, flotte sur l’eau et continue à brûler en s’étalant.'),
  ],
  quiz: [
    Q('Dans le méthane, les atomes d’hydrogène sont disposés :', 'en carré ¶ en ligne ¶ aux sommets d’un tétraèdre ¶ en triangle', 2, 'Le carbone est au centre du tétraèdre.'),
    Q('Le premier alcane linéaire liquide à 25 °C est :', 'le butane ¶ le pentane ¶ l’octane ¶ l’éthane', 1, 'Les quatre premiers sont des gaz.'),
    Q('Les produits de la combustion complète d’un alcane sont :', 'CO et H₂ ¶ C et H₂O ¶ CO₂ et H₂O ¶ CO₂ et H₂', 2, 'Le dioxygène est en quantité suffisante.'),
    Q('La réaction du dichlore avec un alcane à la lumière est :', 'une addition ¶ une substitution ¶ une combustion ¶ une polymérisation', 1, 'Un atome de chlore remplace un atome d’hydrogène.'),
    Q('Le nombre d’isomères de formule C₄H₁₀ est :', '1 ¶ 2 ¶ 3 ¶ 4', 1, 'Le butane et le méthylpropane.'),
    Q('Le gaz le plus dangereux produit par une combustion incomplète est :', 'le dioxyde de carbone ¶ le monoxyde de carbone ¶ la vapeur d’eau ¶ le diazote', 1, 'Le CO se fixe sur l’hémoglobine à la place du dioxygène.'),
  ],
  controles: [
    ['butane O2', () => [(6000 / 58) * 6.5 * 24, 16128, 20]],
    ['CH2Cl2', () => [(71 / 85) * 100, 83.5, 0.05]],
    ['butane MJ', () => [(1000 / 58) * 2.88, 49.7, 0.05]],
    ['charbon MJ', () => [(1000 / 12) * 0.393, 32.8, 0.1]],
    ['CO2 charbon', () => [(10 / 0.393) * 44, 1120, 1]],
  ],
});
