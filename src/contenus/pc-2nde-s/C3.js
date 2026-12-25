// Chimie Seconde S, C3 : liaisons chimiques. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-2nde-s:C3', {
  source: chimie('chapitre sur les liaisons chimiques'),
  objectifs: T`
Expliquer la formation d’une liaison covalente et d’une liaison ionique.
Déterminer la valence d’un atome et écrire des formules de Lewis simples.
Écrire des formules brutes, développées et semi-développées, et reconnaître des isomères.
Décrire la géométrie et la polarité de quelques molécules.
Écrire et nommer la formule d’un composé ionique.`,
  prerequis: T`
Structure électronique, représentation de Lewis, règle de l’octet (chapitre C2).
Ions monoatomiques (chapitre C2).
Attraction entre charges de signes contraires (chapitre P1).`,
  cours: T`
## 1. Pourquoi les atomes se lient-ils ?
Les atomes, sauf ceux des gaz rares, n’ont pas une couche externe complète. En se liant, ils acquièrent la structure stable d’un gaz rare : 8 électrons externes (**octet**), ou 2 pour l’hydrogène (**duet**).

Deux solutions sont possibles :
- **mettre en commun** des électrons : liaison **covalente** ;
- **transférer** des électrons d’un atome à l’autre : liaison **ionique**.

## 2. La liaison covalente
**Définition.** Une **liaison covalente** est la mise en commun, par deux atomes, d’un doublet d’électrons, chaque atome apportant un électron célibataire. On la représente par un tiret.

- **Liaison simple** : un doublet commun : $\text{H}-\text{H}$, $\text{Cl}-\text{Cl}$.
- **Liaison double** : deux doublets : $\text{O}=\text{O}$.
- **Liaison triple** : trois doublets : $\text{N}\equiv\text{N}$.

Les doublets qui ne participent pas aux liaisons sont des **doublets non liants**.

**Valence.** La **valence** d’un atome est le nombre de liaisons covalentes qu’il peut former : c’est en général son nombre d’électrons célibataires.

| Atome | H | Cl | O | N | C |
|---|---|---|---|---|---|
| Électrons externes | 1 | 7 | 6 | 5 | 4 |
| Valence | 1 | 1 | 2 | 3 | 4 |

**Molécule.** Une **molécule** est un assemblage **neutre** d’atomes unis par des liaisons covalentes.

[[molecules]]

## 3. Écrire une formule de Lewis
**Méthode.**
1. Compter les électrons externes de tous les atomes, puis diviser par 2 : c’est le nombre total de doublets.
2. Placer les atomes : l’atome de plus grande valence au centre, l’hydrogène toujours à l’extérieur.
3. Placer les doublets liants en respectant les valences.
4. Placer les doublets restants autour des atomes pour respecter l’octet.

**Exemple : le dioxyde de carbone.** $4 + 2 \times 6 = 16$ électrons, soit 8 doublets. Formule : $\text{O}=\text{C}=\text{O}$ avec 4 doublets liants et 2 doublets non liants sur chaque oxygène : $4 + 4 = 8$.

## 4. Formules des molécules
- **Formule brute** : nature et nombre des atomes : $\text{C}_2\text{H}_6\text{O}$.
- **Formule développée** : tous les atomes et toutes les liaisons sont dessinés.
- **Formule semi-développée** : les liaisons des atomes d’hydrogène ne sont pas dessinées : $\text{CH}_3-\text{CH}_2-\text{OH}$.

**Isomères.** Deux molécules sont **isomères** si elles ont la même formule brute et des formules développées différentes. La formule $\text{C}_2\text{H}_6\text{O}$ correspond à l’éthanol $\text{CH}_3-\text{CH}_2-\text{OH}$ et à un éther $\text{CH}_3-\text{O}-\text{CH}_3$, deux substances très différentes.

[[isomeres]]

## 5. Géométrie des molécules
Les doublets d’un atome central, liants ou non, se repoussent et s’écartent le plus possible.

| Molécule | Forme | Angle |
|---|---|---|
| dihydrogène, chlorure d’hydrogène | linéaire | |
| dioxyde de carbone | linéaire | 180° |
| eau | coudée | 105° |
| ammoniac | pyramide à base triangulaire | 107° |
| méthane | tétraèdre régulier | 109° |

[[geometrie]]

## 6. Électronégativité et polarité
L’**électronégativité** est la tendance d’un atome à attirer à lui le doublet d’une liaison covalente. Elle augmente de gauche à droite d’une période et diminue du haut vers le bas d’un groupe : le fluor est le plus électronégatif, puis viennent l’oxygène, l’azote et le chlore.

- Entre deux atomes **identiques**, le doublet est partagé également : liaison **non polaire**.
- Entre deux atomes **différents**, il est plus proche de l’atome le plus électronégatif : liaison **polaire**. On note les charges partielles $\delta^+$ et $\delta^-$ : $\overset{\delta^+}{\text{H}}-\overset{\delta^-}{\text{Cl}}$.

La **molécule d’eau** est polaire : l’oxygène porte $\delta^-$ et les hydrogènes $\delta^+$, et sa forme coudée empêche ces effets de se compenser. C’est pourquoi l’eau dissout bien le sel. Le dioxyde de carbone, linéaire et symétrique, n’est pas polaire.

## 7. La liaison ionique
Quand un métal rencontre un non-métal, l’électron est **transféré** : le sodium perd un électron, le chlore le gagne. Les ions $\text{Na}^+$ et $\text{Cl}^-$ s’attirent.

**Définition.** La **liaison ionique** est l’attraction électrique entre des ions de signes contraires.

**Le cristal de chlorure de sodium.** Il n’existe pas de « molécule de sel » : le solide est un empilement régulier, dans les trois directions, d’ions $\text{Na}^+$ et $\text{Cl}^-$ alternés. Chaque ion est entouré de 6 ions de signe contraire. Le cristal est dur, fond à haute température (801 °C) et conduit le courant quand il est fondu ou dissous.

[[cristal]]

## 8. Formule et nom d’un composé ionique
Le solide est **neutre** : les charges des cations et des anions se compensent.

| Cations | Anions |
|---|---|
| $\text{Na}^+$ sodium, $\text{K}^+$ potassium, $\text{NH}_4^+$ ammonium, $\text{Ag}^+$ argent | $\text{Cl}^-$ chlorure, $\text{OH}^-$ hydroxyde, $\text{NO}_3^-$ nitrate |
| $\text{Ca}^{2+}$ calcium, $\text{Cu}^{2+}$ cuivre II, $\text{Fe}^{2+}$ fer II, $\text{Zn}^{2+}$ zinc | $\text{SO}_4^{2-}$ sulfate, $\text{CO}_3^{2-}$ carbonate, $\text{O}^{2-}$ oxyde |
| $\text{Al}^{3+}$ aluminium, $\text{Fe}^{3+}$ fer III | $\text{PO}_4^{3-}$ phosphate |

- **Formule ionique** : elle montre les ions : $(\text{Ca}^{2+} + 2\,\text{Cl}^-)$.
- **Formule statistique** : elle donne la proportion des ions, sans les charges : $\text{CaCl}_2$.
- **Nom** : on nomme l’anion, puis le cation : chlorure de calcium.

**Méthode.** Chercher le plus petit nombre d’ions qui annule la charge totale. Pour $\text{Al}^{3+}$ et $\text{SO}_4^{2-}$ : 2 ions aluminium ($+6$) et 3 ions sulfate ($-6$), donc $\text{Al}_2(\text{SO}_4)_3$, sulfate d’aluminium.

## 9. Erreurs fréquentes
- Écrire un carbone avec 3 ou 5 liaisons : il en forme toujours **4**.
- Oublier les parenthèses autour d’un ion polyatomique répété : $\text{Ca(OH)}_2$, et non $\text{CaOH}_2$.
- Nommer d’abord le cation : on dit chlorure de sodium, mais on écrit $\text{NaCl}$.`,
  figures: {
    molecules: { titre: 'Formules de Lewis de quelques molécules (en rouge, les doublets non liants).', vue: [0, 16, 0, 4], l: 480, objets: [['mol', [['H', 0.6, 1.4], ['O', 1.9, 2.2], ['H', 3.2, 1.4]], [[0, 1], [1, 2]]], ['seg', 1.25, 2.95, 1.75, 3.05, { c: 'r' }], ['seg', 2.05, 3.05, 2.55, 2.95, { c: 'r' }], ['mol', [['N', 6, 2.2], ['H', 4.8, 1.2], ['H', 6, 0.7], ['H', 7.2, 1.2]], [[0, 1], [0, 2], [0, 3]]], ['seg', 5.7, 2.95, 6.3, 2.95, { c: 'r' }], ['mol', [['O', 8.6, 2], ['C', 10, 2], ['O', 11.4, 2]], [[0, 1, 2], [1, 2, 2]]], ['seg', 8.3, 2.7, 8.9, 2.7, { c: 'r' }], ['seg', 8.3, 1.3, 8.9, 1.3, { c: 'r' }], ['seg', 11.1, 2.7, 11.7, 2.7, { c: 'r' }], ['seg', 11.1, 1.3, 11.7, 1.3, { c: 'r' }], ['mol', [['N', 13.3, 2], ['N', 14.7, 2]], [[0, 1, 3]]], ['seg', 12.7, 1.65, 12.7, 2.35, { c: 'r' }], ['seg', 15.3, 1.65, 15.3, 2.35, { c: 'r' }], ['txt', 1.9, 0.3, 'eau', { s: 12 }], ['txt', 6, 0.1, 'ammoniac', { s: 12 }], ['txt', 10, 0.3, 'dioxyde de carbone', { s: 12 }], ['txt', 14, 0.3, 'diazote', { s: 12 }]] },
    isomeres: { titre: T`Deux isomères de formule $\text{C}_2\text{H}_6\text{O}$ : l’éthanol et l’éther méthylique.`, vue: [0, 14, 0, 4.6], l: 460, objets: [['mol', [['H', 0.5, 2.6], ['C', 1.8, 2.6], ['C', 3.2, 2.6], ['O', 4.6, 2.6], ['H', 5.8, 2.6], ['H', 1.8, 3.9], ['H', 1.8, 1.3], ['H', 3.2, 3.9], ['H', 3.2, 1.3]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [2, 7], [2, 8]]], ['mol', [['H', 7.9, 2.6], ['C', 9.2, 2.6], ['O', 10.6, 2.6], ['C', 12, 2.6], ['H', 13.3, 2.6], ['H', 9.2, 3.9], ['H', 9.2, 1.3], ['H', 12, 3.9], ['H', 12, 1.3]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [3, 7], [3, 8]]], ['txt', 2.9, 0.4, 'éthanol', { s: 13 }], ['txt', 10.6, 0.4, 'éther méthylique', { s: 13 }]] },
    geometrie: { titre: 'Formes de l’eau, de l’ammoniac et du méthane (traits pleins épais : vers l’avant ; pointillés : vers l’arrière).', vue: [0, 14, -0.4, 4.6], l: 460, objets: [['seg', 2, 3, 0.8, 1.4, { e: 2.4 }], ['seg', 2, 3, 3.2, 1.4, { e: 2.4 }], ['cer', 2, 3, 0.55, { f: 'r', c: 'r', nom: 'O' }], ['cer', 0.8, 1.4, 0.38, { f: 'w', nom: 'H' }], ['cer', 3.2, 1.4, 0.38, { f: 'w', nom: 'H' }], ['arc', 2, 3, 1, 233, 307, '105°', { c: 'o', dr: 13, s: 12 }], ['seg', 7, 3, 5.6, 1.7, { e: 2.4 }], ['seg', 7, 3, 7, 1, { e: 4 }], ['seg', 7, 3, 8.4, 1.7, { t: 1 }], ['cer', 7, 3, 0.55, { f: 'b', c: 'b', nom: 'N' }], ['cer', 5.6, 1.7, 0.38, { f: 'w', nom: 'H' }], ['cer', 7, 1, 0.38, { f: 'w', nom: 'H' }], ['cer', 8.4, 1.7, 0.38, { f: 'w', nom: 'H' }], ['seg', 12, 2.4, 12, 4, { e: 2.4 }], ['seg', 12, 2.4, 10.6, 1.5, { e: 2.4 }], ['seg', 12, 2.4, 11.9, 0.8, { e: 4 }], ['seg', 12, 2.4, 13.4, 1.6, { t: 1 }], ['cer', 12, 2.4, 0.55, { f: 'g', c: 'n', nom: 'C' }], ['cer', 12, 4, 0.38, { f: 'w', nom: 'H' }], ['cer', 10.6, 1.5, 0.38, { f: 'w', nom: 'H' }], ['cer', 11.9, 0.8, 0.38, { f: 'w', nom: 'H' }], ['cer', 13.4, 1.6, 0.38, { f: 'w', nom: 'H' }], ['txt', 2, 0, 'eau : coudée', { s: 12 }], ['txt', 7, 0, 'ammoniac : pyramide', { s: 12 }], ['txt', 12, 0, 'méthane : tétraèdre', { s: 12 }]] },
    cristal: { titre: T`Une couche du cristal de chlorure de sodium : les ions $\text{Na}^+$ (petits) et $\text{Cl}^-$ (gros) alternent.`, vue: [-0.8, 7.8, -0.8, 4.8], l: 380, objets: Array.from({ length: 5 }, (_, j) => Array.from({ length: 8 }, (_, i) => ((i + j) % 2 ? ['cer', i, j, 0.62, { f: 'v', c: 'v', nom: 'Cl^−', s: 12 }] : ['cer', i, j, 0.36, { f: 'm', c: 'm', nom: 'Na^+', s: 10 }]))).flat() },
  },
  essentiel: [
    ['d', 'Liaison covalente', 'Mise en commun d’un doublet d’électrons par deux atomes.'],
    ['v', 'Valence', 'H : 1 ; Cl : 1 ; O : 2 ; N : 3 ; C : 4.'],
    ['d', 'Liaison ionique', 'Attraction électrique entre cations et anions, après transfert d’électrons.'],
    ['d', 'Isomères', 'Même formule brute, formules développées différentes.'],
    ['r', 'Composé ionique', 'Il est électriquement neutre ; on nomme l’anion, puis le cation.'],
  ],
  exemples: [
    X('Écrire la formule de Lewis de l’ammoniac', T`Établir la formule de Lewis de l’ammoniac $\text{NH}_3$.`,
      T`Électrons externes : $5 + 3 \times 1 = 8$, soit 4 doublets. ¶ L’azote (valence 3) est au centre : trois liaisons N–H utilisent 3 doublets. ¶ Il reste $4 - 3 = 1$ doublet, placé sur l’azote.`,
      'L’azote a trois doublets liants et un doublet non liant : l’octet est respecté. Chaque hydrogène a son duet.'),
    X('Trouver la formule d’un composé ionique', T`Écrire les formules du phosphate de calcium et du sulfate de fer III.`,
      T`$\text{Ca}^{2+}$ et $\text{PO}_4^{3-}$ : le plus petit multiple commun de 2 et 3 est 6. Il faut 3 ions calcium et 2 ions phosphate. ¶ $\text{Fe}^{3+}$ et $\text{SO}_4^{2-}$ : 2 ions fer III et 3 ions sulfate.`,
      T`$\text{Ca}_3(\text{PO}_4)_2$ et $\text{Fe}_2(\text{SO}_4)_3$.`),
    X('Trouver tous les isomères', T`Écrire les formules semi-développées des isomères de $\text{C}_4\text{H}_{10}$.`,
      T`Chaîne droite de 4 carbones : $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$. ¶ Chaîne de 3 carbones avec une ramification sur le carbone central : $\text{CH}_3-\text{CH}(\text{CH}_3)-\text{CH}_3$. ¶ On vérifie que chaque carbone a 4 liaisons.`,
      'Il y a deux isomères : le butane et le méthylpropane (isobutane), deux constituants du gaz de cuisine.'),
  ],
  exercices: [
    C(1, 'La valence de l’atome d’oxygène est :', T`1 ¶ 2 ¶ 3 ¶ 6`, 1, 'Il a 6 électrons externes, dont 2 célibataires.'),
    N(1, T`Combien de doublets (liants et non liants) comporte la formule de Lewis de l’eau $\text{H}_2\text{O}$ ?`, 4, T`$2 \times 1 + 6 = 8$ électrons externes, soit 4 doublets : 2 liants et 2 non liants.`, { calc: () => (2 + 6) / 2 }),
    C(1, 'La formule du nitrate de cuivre II est :', T`$\text{CuNO}_3$ ¶ $\text{Cu}_2\text{NO}_3$ ¶ $\text{Cu(NO}_3)_2$ ¶ $\text{Cu(NO}_3)_3$`, 2, T`$\text{Cu}^{2+}$ demande deux ions $\text{NO}_3^-$.`),
    C(1, 'Laquelle de ces liaisons est non polaire ?', T`H–Cl ¶ O–H ¶ C=O ¶ N≡N`, 3, 'Les deux atomes sont identiques : le doublet est partagé également.'),
    L(2, T`Nommer les composés $\text{KCl}$, $\text{CaCO}_3$, $\text{NH}_4\text{NO}_3$, $\text{Al}_2\text{O}_3$ et $\text{Na}_2\text{SO}_4$, et écrire leurs formules ioniques.`,
      T`$\text{KCl}$ : **chlorure de potassium** $(\text{K}^+ + \text{Cl}^-)$. ¶ $\text{CaCO}_3$ : **carbonate de calcium** $(\text{Ca}^{2+} + \text{CO}_3^{2-})$. ¶ $\text{NH}_4\text{NO}_3$ : **nitrate d’ammonium** $(\text{NH}_4^+ + \text{NO}_3^-)$. ¶ $\text{Al}_2\text{O}_3$ : **oxyde d’aluminium** $(2\,\text{Al}^{3+} + 3\,\text{O}^{2-})$. ¶ $\text{Na}_2\text{SO}_4$ : **sulfate de sodium** $(2\,\text{Na}^+ + \text{SO}_4^{2-})$.`),
    L(2, T`Écrire les formules développées des molécules suivantes en respectant les valences : $\text{CH}_4$, $\text{C}_2\text{H}_4$, $\text{C}_2\text{H}_2$, $\text{CH}_3\text{Cl}$.`,
      T`$\text{CH}_4$ : un carbone au centre, **4 liaisons simples** C–H. ¶ $\text{C}_2\text{H}_4$ : $\text{CH}_2=\text{CH}_2$, une **double liaison** C=C et 4 liaisons C–H. ¶ $\text{C}_2\text{H}_2$ : $\text{H}-\text{C}\equiv\text{C}-\text{H}$, une **triple liaison**. ¶ $\text{CH}_3\text{Cl}$ : un carbone lié à **3 H et 1 Cl**.`),
    N(2, T`Un composé ionique est formé d’ions $\text{Mg}^{2+}$ et $\text{N}^{3-}$. Combien d’ions $\text{Mg}^{2+}$ comporte sa formule statistique ?`, 3, T`Il faut compenser : $3 \times 2 = 6$ et $2 \times 3 = 6$. ¶ La formule est $\text{Mg}_3\text{N}_2$ : 3 ions magnésium.`, { calc: () => 6 / 2 }),
    L(2, T`Écrire les formules semi-développées de tous les isomères de formule $\text{C}_3\text{H}_8\text{O}$. (Il y en a trois.)`,
      T`L’oxygène peut être en bout de chaîne : $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$. ¶ Sur le carbone central : $\text{CH}_3-\text{CH(OH)}-\text{CH}_3$. ¶ Entre deux carbones : $\text{CH}_3-\text{CH}_2-\text{O}-\text{CH}_3$.`),
    L(2, T`Expliquer pourquoi le chlorure de sodium fond à 801 °C alors que le dichlore, formé de molécules $\text{Cl}_2$, est un gaz à la température ordinaire.`,
      T`Dans le chlorure de sodium, chaque ion est fortement attiré par ses voisins de signe contraire dans **tout le cristal** : il faut beaucoup d’énergie pour le détruire. ¶ Dans le dichlore, les liaisons covalentes sont solides **à l’intérieur** de chaque molécule, mais les molécules, neutres, **s’attirent très peu entre elles** : elles se séparent facilement.`),
    L(3, T`On étudie la molécule d’urée, un engrais, de formule $\text{CO(NH}_2)_2$.

1. Compter les électrons externes et le nombre total de doublets.
2. Écrire la formule développée, sachant que le carbone est lié à l’oxygène et aux deux azotes.
3. Placer les doublets non liants et vérifier l’octet de chaque atome.`,
      T`$4 + 6 + 2 \times 5 + 4 \times 1 = 24$ électrons, soit **12 doublets**. ¶ **$\text{O}=\text{C}$** avec deux groupes $\text{NH}_2$ liés au carbone : 2 doublets pour C=O, 2 pour C–N et 4 pour N–H, soit 8 doublets liants. ¶ Il en reste $12 - 8 = 4$, dont **2 sur l’oxygène et 1 sur chaque azote**. L’oxygène a 2 + 2 doublets, chaque azote 3 + 1, le carbone 4 : l’octet est respecté partout.`),
    L(3, T`Trois éléments A, B et D ont pour formules électroniques : A : K²L⁸M² ; B : K²L⁷ ; D : K²L⁴.

1. Identifier ces éléments ($Z$, nom).
2. Quelle est la nature de la liaison entre A et B ? Donner la formule et le nom du composé.
3. Quelle est la nature de la liaison entre D et B ? Donner la formule de la molécule la plus simple et sa géométrie.
4. Les liaisons D–B sont-elles polaires ? La molécule l’est-elle ?`,
      T`A : $Z = 12$, **magnésium** ; B : $Z = 9$, **fluor** ; D : $Z = 6$, **carbone**. ¶ Le magnésium perd 2 électrons, chaque fluor en gagne 1 : liaison **ionique**, $\text{MgF}_2$, **fluorure de magnésium**. ¶ Mise en commun d’électrons : liaison **covalente**. Le carbone a 4 liaisons : **$\text{CF}_4$**, **tétraédrique**. ¶ Le fluor est plus électronégatif : les liaisons sont **polaires**. La molécule est parfaitement symétrique, les effets se compensent : elle n’est **pas polaire**.`),
  ],
  questions: [
    V('Pourquoi ne parle-t-on pas de « molécule de chlorure de sodium » ?', 'Dans le cristal, aucun ion sodium n’est lié à un ion chlorure particulier : chacun est attiré par tous ses voisins de signe contraire.'),
    V('Pourquoi l’hydrogène est-il toujours à l’extrémité d’une formule développée ?', 'Il ne peut former qu’une seule liaison.'),
    V('Deux isomères ont-ils les mêmes propriétés ?', 'Non : leurs atomes sont liés différemment. L’éthanol est un liquide, l’éther méthylique est un gaz à 20 °C.'),
    V('Pourquoi l’huile ne se mélange-t-elle pas à l’eau ?', 'L’eau est formée de molécules polaires qui s’attirent entre elles ; les molécules d’huile sont très peu polaires et restent à part.'),
  ],
  quiz: [
    Q('Une liaison covalente résulte :', T`d’un transfert d’électrons ¶ de la mise en commun d’électrons ¶ de l’attraction entre deux ions ¶ d’un échange de protons`, 1, 'Chaque atome apporte un électron du doublet.'),
    Q('La molécule de dioxyde de carbone est :', T`coudée ¶ pyramidale ¶ linéaire ¶ tétraédrique`, 2, 'L’angle est de 180°.'),
    Q('Le composé formé d’ions Ca²⁺ et OH⁻ est :', T`$\text{CaOH}$ ¶ $\text{CaOH}_2$ ¶ $\text{Ca(OH)}_2$ ¶ $\text{Ca}_2\text{OH}$`, 2, 'Deux ions hydroxyde compensent les deux charges du calcium.'),
    Q('L’élément le plus électronégatif est :', T`le sodium ¶ le fluor ¶ l’hydrogène ¶ le carbone`, 1, 'Il attire le plus fortement les doublets.'),
    Q('Dans la molécule de diazote, la liaison est :', T`simple ¶ double ¶ triple ¶ ionique`, 2, 'Chaque azote a trois électrons célibataires.'),
  ],
});
