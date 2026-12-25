// Chimie Première S, C1 : généralités sur la chimie organique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chaine } from '../lycee/molecules.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C1', {
  source: chimie('chapitre sur les généralités de la chimie organique'),
  objectifs: T`
Définir la chimie organique et donner des exemples de composés organiques.
Représenter une molécule par ses formules brute, développée, semi-développée et topologique.
Distinguer chaîne linéaire, ramifiée, cyclique, saturée et insaturée.
Reconnaître des isomères.
Déterminer une composition centésimale et une formule brute à partir d’une analyse élémentaire.`,
  prerequis: T`
Liaison covalente et formule de Lewis (Seconde S).
Masse molaire, quantité de matière, volume molaire.
Équation d’une réaction de combustion.`,
  cours: T`
## 1. Qu’est-ce que la chimie organique ?
Au début du XIX$^\text{e}$ siècle, on croyait que seuls les êtres vivants pouvaient fabriquer les substances « organiques ». En 1828, Friedrich Wöhler obtient de l’**urée**, présente dans l’urine, à partir d’un composé minéral : l’idée d’une « force vitale » est abandonnée.

**Définition.** La **chimie organique** est la chimie des **composés du carbone**, naturels ou fabriqués, à l’exception du carbone lui-même, des oxydes CO et CO₂, des carbonates et des cyanures.

- Les composés organiques sont formés de molécules : leurs atomes sont liés par **covalence**.
- Ils contiennent peu d’éléments : C et H presque toujours, souvent O et N, parfois S, P, Cl, Br…
- On en connaît des dizaines de millions, car les atomes de carbone peuvent s’enchaîner presque sans limite.

**Autour de nous** : sucre, huile d’arachide, savon, essence, butane, coton, plastiques, médicaments.

**Le carbone est tétravalent** : chaque atome de carbone forme **quatre liaisons** covalentes. L’hydrogène en forme une, l’oxygène deux, l’azote trois, un halogène une.

## 2. Représenter une molécule
Prenons l’éthanol, l’alcool que l’on trouve dans le gel désinfectant.

- **Formule brute** : C₂H₆O. Elle donne la nature et le nombre des atomes, rien de plus.
- **Formule développée** : tous les atomes et toutes les liaisons sont dessinés.
- **Formule semi-développée** : on ne dessine plus les liaisons des atomes d’hydrogène. CH₃–CH₂–OH.
- **Formule topologique** : la chaîne carbonée est une ligne brisée ; chaque sommet ou extrémité est un atome de carbone portant le nombre d’hydrogènes nécessaire. On écrit seulement les autres atomes.

[[formules]]

## 3. La chaîne carbonée
La **chaîne carbonée** (ou squelette carboné) est l’enchaînement des atomes de carbone.

[[chaines]]

- **Linéaire** : chaque carbone est lié à deux autres au plus.
- **Ramifiée** : au moins un carbone est lié à trois ou quatre autres.
- **Cyclique** : la chaîne se referme.
- **Saturée** : toutes les liaisons entre carbones sont **simples**.
- **Insaturée** : il y a au moins une liaison **double** ou **triple** entre deux carbones.

**Isomères.** Deux composés sont **isomères** s’ils ont la **même formule brute** mais des formules développées différentes. Leurs propriétés physiques et chimiques sont différentes.

- **Isomères de chaîne** : le squelette carboné change. Exemple : butane et méthylpropane, C₄H₁₀.
- **Isomères de position** : un groupe ou une liaison multiple change de place sur la même chaîne.
- **Isomères de fonction** : le groupe d’atomes caractéristique change. Exemple : l’éthanol CH₃–CH₂–OH et le méthoxyméthane CH₃–O–CH₃.

## 4. Analyse qualitative : quels éléments ?
| Élément recherché | Expérience | Observation |
|---|---|---|
| carbone | combustion, puis eau de chaux | l’eau de chaux se trouble (CO₂) ; ou dépôt noir |
| hydrogène | combustion sous un verre froid et sec | buée (H₂O) |
| azote | chauffage avec de la chaux sodée | gaz ammoniac, qui bleuit le papier pH humide |
| chlore | fil de cuivre chauffé avec le composé | flamme verte |

L’oxygène est plus difficile à mettre en évidence ; on le trouve en général **par différence** lors de l’analyse quantitative.

## 5. Analyse quantitative
**Principe.** On brûle complètement une masse $m$ du composé dans du dioxygène, en présence d’oxyde de cuivre. L’eau formée est retenue par une substance desséchante, puis le dioxyde de carbone par de la potasse. On pèse chaque tube avant et après.

[[analyse]]

**Masse de carbone.** Dans 44 g de CO₂, il y a 12 g de carbone :

$$m_C = \frac{12}{44}\,m_{\text{CO}_2} \qquad \text{et} \qquad m_H = \frac{2}{18}\,m_{\text{H}_2\text{O}}$$

**Masse d’oxygène** (si le composé ne contient que C, H et O) : $m_O = m - m_C - m_H$.

**Composition centésimale massique** : $\%C = \dfrac{m_C}{m} \times 100$, et de même pour les autres éléments. La somme des pourcentages vaut 100.

## 6. Trouver la formule brute
Soit C$_x$H$_y$O$_z$ la formule, de masse molaire $M = 12x + y + 16z$. Les masses des éléments sont proportionnelles aux pourcentages :

$$\frac{12x}{\%C} = \frac{y}{\%H} = \frac{16z}{\%O} = \frac{M}{100}$$

On calcule $x$, $y$ et $z$ ; ce doivent être des **entiers**.

**Où trouver $M$ ?** Pour un gaz ou une vapeur de densité $d$ par rapport à l’air : $M = 29d$.

**Sens inverse.** Quand on connaît la formule, on calcule les pourcentages : $\%C = \dfrac{12x}{M} \times 100$.

## 7. Erreurs fréquentes
- Dessiner un carbone avec cinq liaisons ou avec trois.
- Prendre deux dessins de la **même** molécule pour des isomères : il faut comparer les enchaînements, pas l’orientation du dessin.
- Utiliser $\dfrac{1}{18}$ au lieu de $\dfrac{2}{18}$ pour l’hydrogène de l’eau.
- Arrondir trop tôt les pourcentages.`,
  figures: {
    formules: { titre: 'L’éthanol : formule développée, semi-développée et topologique.', vue: [0, 17, -0.4, 4.6], l: 480, objets: [['mol', [['H', 0.5, 2.4], ['C', 1.7, 2.4], ['C', 3.1, 2.4], ['O', 4.5, 2.4, 'r'], ['H', 5.6, 2.4], ['H', 1.7, 3.7], ['H', 1.7, 1.1], ['H', 3.1, 3.7], ['H', 3.1, 1.1]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [2, 7], [2, 8]]], chaine(7.6, 2.4, ['CH_3', 'CH_2', 'OH']), ['poly', [[13.2, 2], [14.4, 2.8], [15.6, 2]], { ouvert: true, e: 2.2 }], ['txt', 16.1, 1.8, 'OH', { c: 'r', s: 15 }], ['txt', 3.1, -0.05, 'développée', { s: 13, c: 'g' }], ['txt', 9.2, -0.05, 'semi-développée', { s: 13, c: 'g' }], ['txt', 14.6, -0.05, 'topologique', { s: 13, c: 'g' }]] },
    chaines: { titre: 'Chaînes linéaire, ramifiée et cyclique (saturées), puis insaturée.', vue: [0, 17, -0.6, 7.4], l: 480, objets: [chaine(0.8, 6, ['CH_3', 'CH_2', 'CH_2', 'CH_3']), ['txt', 3.1, 4.6, 'linéaire : butane', { s: 13, c: 'g' }], chaine(10, 6, ['CH_3', 'CH', 'CH_3'], { branches: [[1, 1, 'CH_3']] }), ['txt', 11.6, 4.6, 'ramifiée : méthylpropane', { s: 13, c: 'g' }], ['mol', [['CH_2', 2, 1.2], ['CH_2', 4, 1.2], ['CH_2', 3, 2.9]], [[0, 1], [1, 2], [2, 0]], { s: 15 }], ['txt', 3, 0, 'cyclique : cyclopropane', { s: 13, c: 'g' }], chaine(9.4, 1.8, ['CH_2', 'CH', 'CH_2', 'CH_3'], { ordres: { 0: 2 } }), ['txt', 11.7, 0, 'insaturée : but-1-ène', { s: 13, c: 'g' }]] },
    analyse: { titre: 'Principe de l’analyse élémentaire par combustion.', vue: [0, 15, 0, 4.2], l: 470, objets: [['vec', 0.2, 2.2, 1.7, 2.2, 'O_2', { c: 'b' }], ['bloc', 1.8, 1.2, 3.6, 2, 'composé (m)|+ CuO, chauffé', { f: 'o', s: 12 }], ['vec', 5.4, 2.2, 6.6, 2.2, '', { c: 'n', e: 1.8 }], ['bloc', 6.7, 1.2, 3.2, 2, 'tube desséchant|retient H_2O', { f: 'b', s: 12 }], ['vec', 9.9, 2.2, 11.1, 2.2, '', { c: 'n', e: 1.8 }], ['bloc', 11.2, 1.2, 3.2, 2, 'tube à potasse|retient CO_2', { f: 'v', s: 12 }], ['txt', 8.3, 0.6, 'pesée : masse d’eau', { s: 12, c: 'b' }], ['txt', 12.8, 0.6, 'pesée : masse de CO_2', { s: 12, c: 'v' }]] },
  },
  essentiel: [
    ['d', 'Chimie organique', 'Chimie des composés du carbone, naturels ou synthétiques (sauf CO, CO₂, carbonates et cyanures).'],
    ['p', 'Valences', 'C : 4 liaisons ; H et halogènes : 1 ; O : 2 ; N : 3.'],
    ['d', 'Isomères', 'Même formule brute, formules développées différentes, propriétés différentes.'],
    ['f', 'Analyse', T`$m_C = \dfrac{12}{44}m_{\text{CO}_2}$ ; $m_H = \dfrac{2}{18}m_{\text{H}_2\text{O}}$ ; $m_O = m - m_C - m_H$.`],
    ['f', 'Formule brute', T`$\dfrac{12x}{\%C} = \dfrac{y}{\%H} = \dfrac{16z}{\%O} = \dfrac{M}{100}$ et $M = 29d$ pour un gaz.`],
  ],
  exemples: [
    X('Composition centésimale', T`Calculer la composition centésimale massique du glucose C₆H₁₂O₆.`,
      T`$M = 6 \times 12 + 12 \times 1 + 6 \times 16 = 72 + 12 + 96 = 180$ g/mol. ¶ $\%C = \dfrac{72}{180} \times 100 = 40$ ; $\%H = \dfrac{12}{180} \times 100 \approx 6{,}7$ ; $\%O = \dfrac{96}{180} \times 100 \approx 53{,}3$. ¶ Vérification : la somme vaut 100.`,
      '40 % de carbone, 6,7 % d’hydrogène et 53,3 % d’oxygène.'),
    X('Du résultat de l’analyse à la formule', T`La combustion complète de 1,50 g d’un composé formé de C, H et O donne 2,20 g de CO₂ et 0,90 g d’eau. Sa masse molaire est 60 g/mol. Déterminer sa formule brute.`,
      T`$m_C = \dfrac{12}{44} \times 2{,}20 = 0{,}60$ g ; $m_H = \dfrac{2}{18} \times 0{,}90 = 0{,}10$ g ; $m_O = 1{,}50 - 0{,}60 - 0{,}10 = 0{,}80$ g. ¶ Pour une mole (60 g), les masses sont multipliées par $\dfrac{60}{1{,}50} = 40$, ce qui donne 24 g de C, 4 g de H et 32 g de O. ¶ $x = \dfrac{24}{12} = 2$, $y = 4$, $z = \dfrac{32}{16} = 2$.`,
      'Formule brute : C₂H₄O₂ (c’est celle de l’acide éthanoïque, présent dans le vinaigre).'),
    X('Chercher des isomères', T`Écrire les formules semi-développées de tous les isomères de formule C₃H₈O.`,
      T`Chaîne de trois carbones avec un groupe OH au bout : CH₃–CH₂–CH₂–OH. ¶ Groupe OH au milieu : CH₃–CHOH–CH₃. ¶ L’atome d’oxygène placé entre deux carbones : CH₃–O–CH₂–CH₃. ¶ On vérifie que chaque carbone a bien quatre liaisons.`,
      'Trois isomères : deux alcools (isomères de position) et un éther-oxyde (isomère de fonction).'),
  ],
  exercices: [
    C(1, 'Lequel de ces composés n’est pas organique ?', 'le glucose C₆H₁₂O₆ ¶ le méthane CH₄ ¶ le carbonate de calcium CaCO₃ ¶ l’urée CH₄ON₂', 2, 'Les carbonates sont des composés minéraux.'),
    C(1, 'Combien de liaisons covalentes un atome de carbone forme-t-il dans une molécule organique ?', '1 ¶ 2 ¶ 3 ¶ 4', 3, 'Le carbone est tétravalent.'),
    N(1, 'Calculer le pourcentage massique de carbone dans le méthane CH₄.', 75, T`$M = 12 + 4 = 16$ g/mol. ¶ $\%C = \dfrac{12}{16} \times 100 = 75$.`, { unite: '%', calc: () => (12 / 16) * 100 }),
    C(1, 'Le butane et le méthylpropane sont :', 'deux noms du même corps ¶ des isomères de chaîne ¶ des isomères de fonction ¶ des corps simples', 1, 'Même formule C₄H₁₀, squelettes différents.'),
    N(1, 'La vapeur d’un composé organique a une densité de 2 par rapport à l’air. Calculer sa masse molaire en g/mol.', 58, T`$M = 29d = 29 \times 2 = 58$ g/mol.`, { unite: 'g/mol', calc: () => 58 }),
    N(2, 'La combustion d’un composé donne 6,6 g de dioxyde de carbone. Quelle masse de carbone, en grammes, contenait-il ?', 1.8, T`$m_C = \dfrac{12}{44} \times 6{,}6 = 1{,}8$ g.`, { unite: 'g', calc: () => (12 / 44) * 6.6, tol: 1e-6 }),
    N(2, 'Un hydrocarbure contient 80 % de carbone en masse et sa masse molaire est 30 g/mol. Combien d’atomes d’hydrogène sa molécule contient-elle ?', 6, T`$\%H = 100 - 80 = 20$. ¶ $y = \dfrac{20 \times 30}{100} = 6$ (et $x = \dfrac{80 \times 30}{1200} = 2$) : c’est l’éthane C₂H₆.`, { calc: () => (20 * 30) / 100 }),
    L(2, T`Écrire les formules semi-développées :

1. des trois isomères de formule C₅H₁₂ ;
2. des deux isomères de formule C₂H₆O ;
3. des deux isomères de formule C₃H₇Cl.`,
      T`CH₃–CH₂–CH₂–CH₂–CH₃ ; CH₃–CH(CH₃)–CH₂–CH₃ ; C(CH₃)₄, où un carbone central porte quatre groupes CH₃. ¶ CH₃–CH₂–OH et CH₃–O–CH₃. ¶ CH₃–CH₂–CH₂Cl et CH₃–CHCl–CH₃.`),
    L(2, T`L’analyse d’un composé azoté donne : 20,0 % de C, 6,7 % de H, 46,7 % de N et le reste d’oxygène. Sa masse molaire est 60 g/mol.

1. Calculer le pourcentage d’oxygène.
2. Déterminer la formule brute. Quel est ce composé, cité dans le cours et utilisé comme engrais ?`,
      T`$100 - 20{,}0 - 6{,}7 - 46{,}7 = 26{,}6$ : il y a **26,6 %** d’oxygène. ¶ $x = \dfrac{20{,}0 \times 60}{1200} = 1$ ; $y = \dfrac{6{,}7 \times 60}{100} \approx 4$ ; azote : $\dfrac{46{,}7 \times 60}{1400} \approx 2$ ; $z = \dfrac{26{,}6 \times 60}{1600} \approx 1$. Formule **CH₄ON₂** : c’est l’**urée**.`),
    N(2, 'La combustion de 0,58 g d’un gaz donne 1,76 g de CO₂ et 0,90 g d’eau. Le composé contient-il de l’oxygène ? Donner la masse d’oxygène en grammes (0 si non).', 0, T`$m_C = \dfrac{12}{44} \times 1{,}76 = 0{,}48$ g ; $m_H = \dfrac{2}{18} \times 0{,}90 = 0{,}10$ g. ¶ $0{,}48 + 0{,}10 = 0{,}58$ g : toute la masse est expliquée, c’est un hydrocarbure.`, { unite: 'g', tol: 0.005, calc: () => 0.58 - (12 / 44) * 1.76 - 0.1 }),
    L(3, T`**Problème : un parfum de fruit.** On brûle 0,370 g d’un liquide à odeur fruitée, formé de C, H et O. On recueille 0,660 g de CO₂ et 0,270 g d’eau. À l’état de vapeur, sa densité par rapport à l’air est 2,55.

1. Calculer les masses de carbone, d’hydrogène et d’oxygène dans l’échantillon.
2. Calculer la composition centésimale.
3. Déterminer la masse molaire et la formule brute.
4. Écrire deux formules semi-développées possibles contenant le groupe –CO–O–.`,
      T`$m_C = \dfrac{12}{44} \times 0{,}660 =$ **0,180 g** ; $m_H = \dfrac{2}{18} \times 0{,}270 =$ **0,030 g** ; $m_O = 0{,}370 - 0{,}180 - 0{,}030 =$ **0,160 g**. ¶ $\%C \approx 48{,}6$ ; $\%H \approx 8{,}1$ ; $\%O \approx 43{,}2$. ¶ $M = 29 \times 2{,}55 \approx 74$ g/mol. $x = \dfrac{0{,}486 \times 74}{12} \approx 3$ ; $y = 0{,}081 \times 74 \approx 6$ ; $z = \dfrac{0{,}432 \times 74}{16} \approx 2$ : **C₃H₆O₂**. ¶ Par exemple CH₃–CO–O–CH₃ et H–CO–O–CH₂–CH₃.`),
    N(3, T`Un hydrocarbure gazeux donne par combustion complète deux fois plus de moles de CO₂ que de moles d’eau. Sa masse molaire est 78 g/mol. Combien d’atomes de carbone sa molécule contient-elle ?`, 6, T`Pour C$_x$H$_y$ : $n(\text{CO}_2) = x$ et $n(\text{H}_2\text{O}) = \dfrac y2$. ¶ $x = 2 \times \dfrac y2 = y$. ¶ $M = 12x + x = 13x = 78$ donc $x = 6$ : C₆H₆, le benzène.`, { calc: () => 78 / 13 }),
  ],
  questions: [
    V('Pourquoi existe-t-il tant de composés organiques ?', 'Les atomes de carbone se lient entre eux en chaînes longues, ramifiées ou cycliques, et se lient aussi à d’autres éléments.'),
    V('Que montre la synthèse de l’urée par Wöhler ?', 'Une substance produite par les êtres vivants peut être fabriquée au laboratoire : il n’y a pas de « force vitale ».'),
    V('Deux isomères ont-ils la même température d’ébullition ?', 'En général non : leurs structures sont différentes, donc leurs propriétés aussi.'),
    V('Pourquoi doit-on brûler le composé avec un excès de dioxygène ?', 'Pour que la combustion soit complète : tout le carbone doit devenir du CO₂ et tout l’hydrogène de l’eau.'),
  ],
  quiz: [
    Q('La formule semi-développée de l’éthanol est :', 'C₂H₆O ¶ CH₃–CH₂–OH ¶ CH₃–O–CH₃ ¶ CH₃–CHO', 1, 'C₂H₆O est sa formule brute.'),
    Q('Une chaîne carbonée est insaturée si elle contient :', 'un atome d’oxygène ¶ une ramification ¶ une liaison multiple entre carbones ¶ un cycle', 2, 'Double ou triple liaison carbone-carbone.'),
    Q('Des isomères ont :', 'la même formule brute ¶ la même formule développée ¶ les mêmes propriétés ¶ des masses molaires différentes', 0, 'Seule la formule brute est commune (et donc la masse molaire).'),
    Q('La buée formée au-dessus d’une flamme prouve la présence de l’élément :', 'carbone ¶ hydrogène ¶ azote ¶ chlore', 1, 'La buée est de l’eau H₂O.'),
    Q('Dans l’analyse élémentaire, la potasse retient :', 'l’eau ¶ le dioxygène ¶ le dioxyde de carbone ¶ l’azote', 2, 'La potasse, basique, absorbe le CO₂.'),
    Q('La masse d’oxygène d’un composé C, H, O se calcule :', 'avec la masse de CO₂ seule ¶ par différence ¶ avec la masse d’eau seule ¶ elle est toujours nulle', 1, T`$m_O = m - m_C - m_H$.`),
  ],
  controles: [
    ['parfum', () => [(0.18 / 0.37) * 100, 48.6, 0.05]],
    ['parfum M', () => [29 * 2.55, 74, 0.1]],
  ],
});
