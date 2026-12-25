// Chimie Seconde S, C2 : éléments, atomes, classification périodique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

const couches = (x, y, nom, n) => [['cer', x, y, 0.42, { f: 'r', c: 'r', nom, s: 13 }], ...n.flatMap((e, i) => { const R = 0.95 + 0.5 * i; return [['cer', x, y, R, { c: 'g', e: 1 }], ...Array.from({ length: e }, (_, k) => { const a = (2 * Math.PI * k) / e + Math.PI / 2 + 0.35 * i; return ['cer', x + R * Math.cos(a), y + R * Math.sin(a), 0.11, { f: 'b', c: 'b' }]; })]; })];
const CASES = [['H', 1, 1], ['He', 8, 1], ['Li', 1, 2], ['Be', 2, 2], ['B', 3, 2], ['C', 4, 2], ['N', 5, 2], ['O', 6, 2], ['F', 7, 2], ['Ne', 8, 2], ['Na', 1, 3], ['Mg', 2, 3], ['Al', 3, 3], ['Si', 4, 3], ['P', 5, 3], ['S', 6, 3], ['Cl', 7, 3], ['Ar', 8, 3], ['K', 1, 4], ['Ca', 2, 4]];
const Fond = { 1: 'o', 2: 'j', 7: 'v', 8: 'm' };

export default chapitre('pc-2nde-s:C2', {
  source: chimie('chapitre sur l’élément chimique, l’atome et la classification périodique'),
  objectifs: T`
Définir un élément chimique et montrer sa conservation avec le cycle du cuivre.
Décrire un atome et donner sa composition à partir de sa représentation symbolique.
Définir isotopes et ions.
Écrire la structure électronique et la représentation de Lewis des vingt premiers éléments.
Situer un élément dans la classification périodique et prévoir ses propriétés.`,
  prerequis: T`
Atomes, molécules et ions (3e).
Charge élémentaire (chapitre P1).
Corps purs simples et composés (chapitre C1).`,
  cours: T`
## 1. L’élément chimique
**Expérience : le cycle du cuivre.** On part de cuivre rouge métallique et on le fait réagir plusieurs fois de suite :

[[cycle]]

On retrouve à la fin du cuivre métallique. Dans toutes ces substances, quelque chose s’est conservé : l’**élément cuivre**, de symbole Cu.

**Propriété.** Au cours d’une transformation chimique, les **éléments chimiques se conservent**.

Chaque élément a un **symbole** : une majuscule, parfois suivie d’une minuscule. Exemples : C carbone, Ca calcium, Cl chlore, Cu cuivre, N azote, Na sodium, K potassium, Fe fer.

## 2. L’atome
Un atome est formé d’un **noyau** très petit, chargé positivement, et d’**électrons** négatifs qui forment un **nuage électronique** autour de lui.

| Particule | Charge | Masse (kg) |
|---|---|---|
| proton | $+e = 1{,}6 \times 10^{-19}$ C | $1{,}67 \times 10^{-27}$ |
| neutron | 0 | $1{,}67 \times 10^{-27}$ |
| électron | $-e$ | $9{,}1 \times 10^{-31}$ |

- Protons et neutrons sont les **nucléons**.
- L’atome est **électriquement neutre** : autant d’électrons que de protons.
- La masse de l’atome est concentrée dans le noyau : un électron est environ 1 835 fois plus léger qu’un nucléon.
- Le diamètre de l’atome (environ $10^{-10}$ m) est environ 100 000 fois celui du noyau (environ $10^{-15}$ m) : l’atome est surtout formé de **vide**.

## 3. Représentation symbolique
On note un noyau ou un atome $^A_Z\text{X}$ :
- $Z$ est le **numéro atomique** : nombre de protons. Il caractérise l’élément.
- $A$ est le **nombre de masse** : nombre de nucléons.
- $N = A - Z$ est le nombre de neutrons.

**Exemple.** $^{23}_{11}\text{Na}$ : 11 protons, $23 - 11 = 12$ neutrons, 11 électrons.

**Définition.** Un **élément chimique** est l’ensemble des atomes et des ions qui ont le même numéro atomique $Z$.

**Isotopes.** Deux atomes sont **isotopes** s’ils ont le même $Z$ et des nombres de masse différents : $^{12}_{6}\text{C}$ et $^{14}_{6}\text{C}$. Ils ont les mêmes propriétés chimiques.

## 4. Structure électronique
Les électrons se répartissent en **couches** : K ($n = 1$), L ($n = 2$), M ($n = 3$)… La couche $n$ contient au maximum $2n^2$ électrons : 2 pour K, 8 pour L, 18 pour M.

**Remplissage pour $Z \leqslant 20$.** On remplit K, puis L, puis M jusqu’à 8 électrons, puis on commence N (potassium et calcium).

| Atome | $Z$ | Formule électronique |
|---|---|---|
| carbone | 6 | K²L⁴ |
| oxygène | 8 | K²L⁶ |
| sodium | 11 | K²L⁸M¹ |
| chlore | 17 | K²L⁸M⁷ |
| calcium | 20 | K²L⁸M⁸N² |

[[couches]]

La **couche externe** est la dernière couche occupée. Ses électrons, les **électrons de valence**, déterminent les propriétés chimiques.

**Représentation de Lewis.** On écrit le symbole entouré des électrons externes : un point pour un électron **célibataire**, un tiret pour un **doublet**. Avec 1 à 4 électrons, ils sont tous célibataires ; à partir du cinquième, on forme des doublets.

[[lewis]]

## 5. Règle de l’octet et ions
Les **gaz rares** (hélium, néon, argon) sont très stables : leur couche externe est complète, avec 8 électrons (2 pour l’hélium).

**Règle de l’octet (et du duet).** Les autres atomes tendent à acquérir 8 électrons sur leur couche externe, ou 2 pour les plus petits, comme le gaz rare le plus proche.

Un **ion monoatomique** est un atome qui a gagné ou perdu un ou plusieurs électrons ; son **noyau ne change pas**.
- Perte d’électrons : **cation** positif : $\text{Na} \rightarrow \text{Na}^+ + e^-$.
- Gain d’électrons : **anion** négatif : $\text{Cl} + e^- \rightarrow \text{Cl}^-$.

## 6. La classification périodique
Mendeleïev a classé les éléments en 1869. Aujourd’hui, on les range par **numéro atomique croissant** :
- une ligne, ou **période**, correspond au remplissage d’une couche : le numéro de la période est celui de la couche externe ;
- une colonne, ou **groupe**, rassemble les éléments qui ont le **même nombre d’électrons externes** : ils ont des propriétés chimiques voisines.

[[tableau]]

Quelques **familles** (groupes, en numérotation simplifiée de I à VIII) :
- groupe I (sauf H) : **métaux alcalins**, mous et très réactifs avec l’eau ; ions $\text{Li}^+$, $\text{Na}^+$, $\text{K}^+$ ;
- groupe II : **alcalino-terreux** ; ions $\text{Mg}^{2+}$, $\text{Ca}^{2+}$ ;
- groupe VII : **halogènes** ; corps simples $\text{F}_2$, $\text{Cl}_2$ ; ions $\text{F}^-$, $\text{Cl}^-$ ;
- groupe VIII : **gaz rares**, presque sans réactivité.

La classification complète compte 18 colonnes et 118 éléments.

## 7. Erreurs fréquentes
- Dire qu’un ion positif a gagné des protons : il a **perdu des électrons**.
- Confondre $A$ et $Z$, ou donner $A$ pour le nombre de neutrons.
- Remplir la couche M jusqu’à 18 électrons avant de commencer N pour le potassium.
- Confondre élément et corps simple : l’élément oxygène existe dans $\text{O}_2$, $\text{H}_2\text{O}$ et $\text{CO}_2$.`,
  figures: {
    cycle: { titre: 'Le cycle du cuivre : l’élément cuivre se conserve à chaque étape.', vue: [0, 14, -0.4, 7], l: 480, objets: [['rect', 5, 5.6, 4, 1, { f: 'o', c: 'o', nom: 'cuivre Cu (rouge)', s: 12 }], ['rect', 9.8, 3, 4, 1, { f: 'b', c: 'b', nom: 'ions Cu^{2+} (bleu)', s: 12 }], ['rect', 5, 0.2, 4, 1, { f: 'c', c: 'c', nom: 'Cu(OH)_2 (bleu)', s: 12 }], ['rect', 0.2, 3, 4, 1, { f: 'g', c: 'n', nom: 'CuO (noir)', s: 12 }], ['vec', 9.2, 5.9, 11.6, 4.2, '', { c: 'n', e: 1.8 }], ['txt', 11.8, 5.5, 'acide nitrique', { s: 12 }], ['vec', 11.8, 2.8, 9.2, 0.7, '', { c: 'n', e: 1.8 }], ['txt', 11.8, 1.3, 'soude', { s: 12 }], ['vec', 4.8, 0.7, 2.2, 2.8, '', { c: 'n', e: 1.8 }], ['txt', 2.3, 1.3, 'chauffage', { s: 12 }], ['vec', 2.4, 4.2, 4.8, 5.9, '', { c: 'n', e: 1.8 }], ['txt', 2.2, 5.5, 'carbone', { s: 12 }]] },
    couches: { titre: 'Modèle en couches du sodium (K²L⁸M¹) et du chlore (K²L⁸M⁷). Dessin sans échelle.', vue: [-2.6, 7.6, -2.3, 2.3], l: 420, objets: [...couches(0, 0, 'Na', [2, 8, 1]), ...couches(5, 0, 'Cl', [2, 8, 7])] },
    lewis: { titre: 'Représentations de Lewis de quelques atomes.', vue: [0, 14, 0, 3], l: 460, objets: [['H', 1, 'e'], ['C', 3.4, 'enso'], ['N', 5.8, 'eso', 'n'], ['O', 8.2, 'so', 'ne'], ['Cl', 10.6, 'o', 'nes'], ['Ne', 13, '', 'neso']].flatMap(([t, x, seuls, paires = '']) => { const D = { n: [0, 0.8], s: [0, -0.8], e: [0.8, 0], o: [-0.8, 0] }; return [['txt', x, 1.5, t, { s: 20 }], ...[...seuls].map((k) => ['pt', x + D[k][0], 1.5 + D[k][1], '', 'n', { c: 'b' }]), ...[...paires].map((k) => (k === 'n' || k === 's' ? ['seg', x - 0.35, 1.5 + D[k][1], x + 0.35, 1.5 + D[k][1], { c: 'r', e: 2.6 }] : ['seg', x + D[k][0], 1.15, x + D[k][0], 1.85, { c: 'r', e: 2.6 }]))]; }) },
    tableau: { titre: 'Classification simplifiée des vingt premiers éléments.', vue: [-0.6, 8.4, -0.2, 5.2], l: 460, objets: [...['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].map((g, i) => ['txt', i + 0.5, 4.6, g, { s: 13, c: 'g' }]), ...[1, 2, 3, 4].map((p) => ['txt', -0.3, 4.5 - p, String(p), { s: 13, c: 'g' }]), ...CASES.flatMap(([t, g, p], i) => [['rect', g - 1, 4 - p, 1, 1, { f: t === 'H' ? 'b' : Fond[g] || 'g', c: 'n', e: 1 }], ['txt', g - 0.5, 4.4 - p, t, { s: 17 }], ['txt', g - 0.78, 4.8 - p, String(i + 1), { s: 10 }]])] },
  },
  essentiel: [
    ['d', 'Élément chimique', T`Ensemble des atomes et des ions de même numéro atomique $Z$ ; il se conserve dans les transformations chimiques.`],
    ['v', 'Notation', T`$^A_Z\text{X}$ : $Z$ protons, $A$ nucléons, $A - Z$ neutrons ; $Z$ électrons dans l’atome.`],
    ['r', 'Couches', T`K : 2 au maximum ; L : 8 ; M : 8 avant de commencer N (pour $Z \leqslant 20$).`],
    ['r', 'Règle de l’octet', 'Les atomes tendent à avoir 8 électrons externes (2 pour les plus petits), comme les gaz rares.'],
    ['p', 'Classification', 'Même période : même couche externe. Même groupe : même nombre d’électrons externes, propriétés voisines.'],
  ],
  exemples: [
    X('Donner la composition d’un atome et d’un ion', T`Donner la composition de l’atome $^{40}_{20}\text{Ca}$ et de l’ion $\text{Ca}^{2+}$.`,
      T`Atome : 20 protons, $40 - 20 = 20$ neutrons, 20 électrons. ¶ L’ion $\text{Ca}^{2+}$ a perdu 2 électrons : $20 - 2 = 18$ électrons. ¶ Le noyau ne change pas.`,
      T`$\text{Ca}^{2+}$ : 20 protons, 20 neutrons, 18 électrons, soit K²L⁸M⁸ : la structure de l’argon.`),
    X('De la formule électronique à la place dans le tableau', T`Un atome a pour formule électronique K²L⁸M⁵. Trouver $Z$, sa période, son groupe et son nom.`,
      T`$Z = 2 + 8 + 5 = 15$. ¶ Trois couches occupées : troisième période. ¶ Cinq électrons externes : groupe V.`,
      T`C’est le phosphore ($Z = 15$), 3e période, groupe V.`),
    X('Calculer la masse d’un atome', T`Calculer la masse approchée d’un atome d’aluminium $^{27}_{13}\text{Al}$ et vérifier que celle des électrons est négligeable.`,
      T`Noyau : $27 \times 1{,}67 \times 10^{-27} \approx 4{,}51 \times 10^{-26}$ kg. ¶ Électrons : $13 \times 9{,}1 \times 10^{-31} \approx 1{,}18 \times 10^{-29}$ kg. ¶ Rapport : $\dfrac{4{,}51 \times 10^{-26}}{1{,}18 \times 10^{-29}} \approx 3820$.`,
      T`$m \approx 4{,}5 \times 10^{-26}$ kg ; les électrons sont près de 4 000 fois plus légers que le noyau.`),
  ],
  exercices: [
    N(1, T`Combien y a-t-il de neutrons dans l’atome $^{35}_{17}\text{Cl}$ ?`, 18, T`$N = A - Z = 35 - 17 = 18$.`, { calc: () => 35 - 17 }),
    C(1, 'Deux isotopes ont :', T`le même nombre de neutrons ¶ le même nombre de protons ¶ le même nombre de nucléons ¶ la même masse`, 1, T`Même $Z$, mais $A$ différent.`),
    C(1, T`La formule électronique du magnésium ($Z = 12$) est :`, T`K²L¹⁰ ¶ K²L⁸M² ¶ K⁴L⁸ ¶ K²L²M⁸`, 1, 'On remplit K (2), puis L (8), puis M (2).'),
    N(1, T`Combien d’électrons possède l’ion $\text{Al}^{3+}$ ($Z = 13$) ?`, 10, T`L’atome a 13 électrons ; il en a perdu 3. ¶ $13 - 3 = 10$.`, { calc: () => 13 - 3 }),
    C(2, T`Un élément est dans la 2e période et le groupe VI. Son numéro atomique est :`, T`6 ¶ 8 ¶ 14 ¶ 16`, 1, T`Couche externe L avec 6 électrons : K²L⁶, $Z = 2 + 6 = 8$ : l’oxygène.`),
    N(2, T`La charge d’un noyau vaut $4{,}16 \times 10^{-18}$ C. Calculer son numéro atomique ($e = 1{,}6 \times 10^{-19}$ C).`, 26, T`$Z = \dfrac{4{,}16 \times 10^{-18}}{1{,}6 \times 10^{-19}} = 26$ : c’est le fer.`, { calc: () => 4.16e-18 / 1.6e-19, tol: 1e-6 }),
    L(2, T`Compléter le tableau.

| Particule | $Z$ | $A$ | Protons | Neutrons | Électrons |
|---|---|---|---|---|---|
| $\text{F}$ | 9 | 19 | … | … | … |
| $\text{Mg}^{2+}$ | 12 | … | … | 12 | … |
| $\text{S}^{2-}$ | … | 32 | 16 | … | … |`,
      T`**F** : 9 protons, $19 - 9 = 10$ neutrons, 9 électrons. ¶ **Mg²⁺** : $A = 12 + 12 = 24$ ; 12 protons ; $12 - 2 = 10$ électrons. ¶ **S²⁻** : $Z = 16$ ; $32 - 16 = 16$ neutrons ; $16 + 2 = 18$ électrons.`),
    L(2, T`On donne : lithium ($Z = 3$), sodium ($Z = 11$), potassium ($Z = 19$).

1. Écrire leurs formules électroniques et leurs représentations de Lewis.
2. À quelle famille appartiennent-ils ? Pourquoi ont-ils des propriétés voisines ?
3. Quels ions donnent-ils ? Expliquer avec la règle de l’octet ou du duet.`,
      T`Li : **K²L¹** ; Na : **K²L⁸M¹** ; K : **K²L⁸M⁸N¹**. En Lewis, un seul point autour du symbole : un électron célibataire. ¶ Ce sont des **métaux alcalins**. Ils ont tous **un électron externe**. ¶ Ils perdent cet électron : **$\text{Li}^+$, $\text{Na}^+$, $\text{K}^+$**, qui ont les structures de l’hélium (duet), du néon et de l’argon (octet).`),
    N(2, T`Un noyau d’atome a un diamètre de $5 \times 10^{-15}$ m et l’atome un diamètre de $2 \times 10^{-10}$ m. Si l’on représente le noyau par une bille de 1 cm, quel est, en mètres, le diamètre de l’atome à cette échelle ?`, 400, T`Rapport : $\dfrac{2 \times 10^{-10}}{5 \times 10^{-15}} = 40000$. ¶ $40000 \times 0{,}01 = 400$ m.`, { unite: 'm', calc: () => (2e-10 / 5e-15) * 0.01, tol: 1e-6 }),
    L(3, T`Le chlore naturel est un mélange de deux isotopes : 75 % de $^{35}\text{Cl}$ et 25 % de $^{37}\text{Cl}$. On prend l’unité de masse atomique (u) égale à la masse d’un nucléon.

1. Calculer la masse moyenne d’un atome de chlore, en u.
2. Pourquoi la masse atomique du chlore dans la classification n’est-elle pas un nombre entier ?
3. Le cuivre naturel a une masse moyenne de 63,6 u et deux isotopes, $^{63}\text{Cu}$ et $^{65}\text{Cu}$. Calculer leurs pourcentages.`,
      T`$0{,}75 \times 35 + 0{,}25 \times 37 = 26{,}25 + 9{,}25 =$ **35,5 u**. ¶ C’est une **moyenne** des masses des isotopes, pondérée par leurs proportions. ¶ Soit $x$ la proportion de $^{63}\text{Cu}$ : $63x + 65(1 - x) = 63{,}6$, donc $2x = 1{,}4$ et $x = 0{,}7$ : **70 % de $^{63}\text{Cu}$ et 30 % de $^{65}\text{Cu}$**.`),
    L(3, T`Un élément X appartient à la troisième période. Il forme un ion $\text{X}^{2-}$. Un élément Y de la même période forme un ion $\text{Y}^{+}$.

1. Déterminer les structures électroniques et les numéros atomiques de X et de Y.
2. Identifier X et Y.
3. Comparer les structures électroniques des ions à celles des gaz rares.
4. X et l’oxygène sont dans la même colonne. Quelle est la formule probable du composé de X avec l’hydrogène, sachant que l’eau est $\text{H}_2\text{O}$ ?`,
      T`X gagne 2 électrons pour atteindre l’octet : 6 électrons externes, **K²L⁸M⁶, $Z = 16$**. Y perd 1 électron : **K²L⁸M¹, $Z = 11$**. ¶ X est le **soufre**, Y le **sodium**. ¶ $\text{S}^{2-}$ : K²L⁸M⁸, comme l’**argon** ; $\text{Na}^+$ : K²L⁸, comme le **néon**. ¶ Même colonne, propriétés voisines : **$\text{H}_2\text{S}$**, le sulfure d’hydrogène.`),
  ],
  questions: [
    V('Pourquoi dit-on que l’atome est surtout formé de vide ?', 'Son diamètre est environ 100 000 fois celui du noyau, et les électrons sont minuscules.'),
    V('Le carbone 12 et le carbone 14 ont-ils les mêmes propriétés chimiques ?', 'Oui : ils ont les mêmes électrons. Seul leur noyau diffère ; celui du carbone 14 est radioactif, ce qui sert à dater des vestiges.'),
    V('Pourquoi les gaz rares ne forment-ils presque pas de molécules ?', 'Leur couche externe est complète : ils n’ont pas tendance à gagner, perdre ou partager des électrons.'),
    V('Dans le cycle du cuivre, où sont passés les atomes de cuivre quand la solution est bleue ?', T`Ils sont devenus des ions $\text{Cu}^{2+}$, dispersés dans l’eau. L’élément cuivre est toujours là.`),
  ],
  quiz: [
    Q('Le numéro atomique est le nombre :', T`de neutrons ¶ de protons ¶ de nucléons ¶ de couches`, 1, 'Il caractérise l’élément.'),
    Q('La couche L contient au maximum :', T`2 électrons ¶ 8 électrons ¶ 18 électrons ¶ 32 électrons`, 1, T`$2n^2$ avec $n = 2$.`),
    Q('Les halogènes ont, sur leur couche externe :', T`1 électron ¶ 2 électrons ¶ 7 électrons ¶ 8 électrons`, 2, 'Ils gagnent facilement un électron.'),
    Q(T`Quand un atome de sodium devient $\text{Na}^+$ :`, T`il gagne un proton ¶ il perd un électron ¶ il perd un neutron ¶ il gagne un électron`, 1, 'Son noyau ne change pas.'),
    Q('Les éléments d’une même colonne ont :', T`la même masse ¶ le même nombre de couches ¶ le même nombre d’électrons externes ¶ le même nombre de neutrons`, 2, 'C’est pourquoi leurs propriétés se ressemblent.'),
  ],
  controles: [
    ['rapport nucléon / électron', () => [1.67e-27 / 9.1e-31, 1835, 1]],
  ],
});
