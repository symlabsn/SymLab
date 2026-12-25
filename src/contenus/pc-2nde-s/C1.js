// Chimie Seconde S, C1 : mélanges et corps purs. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-2nde-s:C1', {
  source: chimie('chapitre sur les mélanges et les corps purs'),
  objectifs: T`
Décrire les trois états de la matière et nommer les changements d’état.
Distinguer transformation physique et transformation chimique.
Distinguer mélange homogène, mélange hétérogène et corps pur.
Choisir une technique de séparation adaptée.
Distinguer corps purs simples et composés à partir de l’analyse et de la synthèse de l’eau.`,
  prerequis: T`
États de la matière (collège).
Atomes et molécules (3e).
Masse volumique (chapitre P10).`,
  cours: T`
## 1. Les états de la matière
| État | Forme propre | Volume propre | Agitation des particules |
|---|---|---|---|
| **solide** | oui | oui | elles vibrent sur place, serrées les unes contre les autres |
| **liquide** | non | oui | elles glissent les unes sur les autres, proches et en désordre |
| **gaz** | non | non | elles sont très éloignées et se déplacent dans tous les sens |

Un gaz est **compressible** et **expansible** : il occupe tout le volume offert. Solides et liquides sont presque incompressibles.

**Changements d’état.**

[[etats]]

**Exemple.** L’eau d’un canari se refroidit parce qu’une partie de l’eau, qui traverse la terre poreuse, se **vaporise** en prenant de la chaleur à l’eau restante.

## 2. Transformation physique ou chimique ?
- **Transformation physique** : les substances restent les mêmes ; seul leur état ou leur aspect change. Fusion de la glace, dissolution du sucre, broyage du mil.
- **Transformation chimique** : de **nouvelles substances** apparaissent. Combustion du bois, rouille du fer, fermentation du lait.

Indices d’une transformation chimique : dégagement gazeux, changement de couleur, formation d’un précipité, dégagement de chaleur ou de lumière.

## 3. Mélanges
Un **mélange** contient plusieurs substances.
- **Hétérogène** : on distingue au moins deux constituants à l’œil nu ou au microscope (eau boueuse, eau et huile, jus de bissap avec pulpe).
- **Homogène** : on ne distingue pas les constituants (eau salée, air, laiton). Dans un mélange homogène, un liquide a la même composition en tout point : c’est une **solution**.

Deux liquides sont **miscibles** s’ils forment un mélange homogène (eau et alcool), **non miscibles** sinon (eau et huile).

## 4. Séparer les constituants d’un mélange
| Technique | Mélange | Principe | Exemple |
|---|---|---|---|
| **décantation** | hétérogène | les constituants les plus denses se déposent | laisser reposer une eau boueuse |
| **filtration** | hétérogène solide-liquide | un filtre retient le solide | filtrer le café |
| **centrifugation** | hétérogène | la rotation rapide accélère la décantation | séparer les constituants du sang |
| **aimantation** | contenant du fer | un aimant attire le fer | trier des déchets métalliques |
| **évaporation, cristallisation** | homogène solide dissous | le liquide s’évapore, le solide reste | sel des marais salants de Kaolack ou du lac Rose |
| **distillation** | homogène liquide | le constituant qui a la plus basse température d’ébullition se vaporise le premier, puis est condensé | eau distillée, essence |
| **chromatographie** | homogène | les constituants migrent à des vitesses différentes sur un support | colorants d’une encre |

[[distillation]]

**Exemple.** Pour séparer du sable et du sel : ajouter de l’eau (le sel se dissout), **filtrer** (le sable reste sur le filtre), puis faire **évaporer** l’eau du filtrat (le sel cristallise).

## 5. Corps purs et critères de pureté
**Définition.** Un **corps pur** ne contient qu’une seule substance.

Un corps pur est caractérisé par des **constantes physiques** : température de fusion, température d’ébullition, masse volumique, indice de réfraction. Pour l’eau pure, sous la pression atmosphérique normale : fusion à 0 °C, ébullition à 100 °C, masse volumique $1$ g/cm³ à 4 °C.

**Pendant le changement d’état d’un corps pur, à pression constante, la température reste constante** : la courbe présente un **palier**. Pour un mélange, il n’y a pas de palier horizontal.

[[palier]]

## 6. Corps purs simples et corps purs composés
**Analyse de l’eau (électrolyse).** On fait passer un courant continu dans de l’eau rendue conductrice par un peu de soude ou d’acide sulfurique. On recueille :
- à la **cathode** (reliée au −) un gaz qui détone à l’approche d’une flamme : le **dihydrogène** $\text{H}_2$ ;
- à l’**anode** (reliée au +) un gaz qui ranime une bûchette incandescente : le **dioxygène** $\text{O}_2$.

Le volume de dihydrogène est le **double** de celui de dioxygène :

$$2\,\text{H}_2\text{O} \rightarrow 2\,\text{H}_2 + \text{O}_2$$

[[electrolyse]]

**Synthèse de l’eau.** Dans un **eudiomètre**, on provoque avec une étincelle la réaction de 2 volumes de dihydrogène avec 1 volume de dioxygène : il ne se forme que de l’eau.

$$2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$$

**Conclusion.** L’eau peut être décomposée : c’est un **corps pur composé**, formé de plusieurs éléments chimiques. Le dihydrogène et le dioxygène ne peuvent pas l’être : ce sont des **corps purs simples**, formés d’un seul élément.

## 7. Composition centésimale en masse
C’est le pourcentage en masse de chaque élément dans un corps composé. Dans 18 g d’eau, il y a 2 g d’hydrogène et 16 g d’oxygène : l’eau contient $\dfrac{16}{18} \times 100 \approx 88{,}9\ \%$ d’oxygène et 11,1 % d’hydrogène en masse.

## 8. Erreurs fréquentes
- « Eau minérale pure » : une eau minérale contient des ions dissous, c’est un **mélange**.
- Confondre **fusion** (solide vers liquide) et **dissolution** (le sucre se dissout dans le thé, il ne fond pas).
- Confondre corps pur **composé** et **mélange** : dans un corps composé, les proportions sont fixes et on ne sépare pas les éléments par des procédés physiques.`,
  figures: {
    etats: { titre: 'Noms des changements d’état.', vue: [0, 12, 0, 6.4], l: 440, objets: [['rect', 0.4, 0.6, 2.8, 1.2, { f: 'b', c: 'b', nom: 'solide' }], ['rect', 8.8, 0.6, 2.8, 1.2, { f: 'c', c: 'c', nom: 'liquide' }], ['rect', 4.6, 4.8, 2.8, 1.2, { f: 'j', c: 'o', nom: 'gaz' }], ['vec', 3.4, 1.5, 8.6, 1.5, 'fusion', { c: 'r', e: 1.8 }], ['vec', 8.6, 0.9, 3.4, 0.9, 'solidification', { c: 'b', e: 1.8, dy: 20 }], ['vec', 10.6, 2, 7.6, 5.4, 'vaporisation', { c: 'r', e: 1.8, dx: 52 }], ['vec', 7.6, 4.7, 9.7, 2, 'liquéfaction', { c: 'b', e: 1.8, dx: -40, dy: -8, s: 13 }], ['vec', 1.4, 2, 4.4, 5.4, 'sublimation', { c: 'r', e: 1.8, dx: -48 }], ['vec', 4.4, 4.7, 2.3, 2, 'condensation', { c: 'b', e: 1.8, dx: 46, dy: 26, s: 13 }]] },
    distillation: { titre: 'Montage de distillation : la vapeur passe dans le réfrigérant, se condense, et le distillat tombe dans le bécher.', vue: [0, 14, 0, 9], l: 460, objets: [['cer', 2.6, 2.6, 1.3, { f: 'c', c: 'n' }], ['rect', 2.25, 3.8, 0.7, 3.2, { f: 'w', c: 'n' }], ['rect', 1.9, 0.3, 1.4, 0.7, { f: 'o', c: 'o' }], ['txt', 2.6, -0.02 + 0.1, 'chauffage', { s: 12, c: 'o' }], ['seg', 2.6, 5.6, 2.6, 8.2, { c: 'r', e: 3 }], ['txt', 2.6, 8.6, 'thermomètre', { s: 12, c: 'r' }], ['poly', [[2.95, 6.6], [4, 6.6], [10.4, 3.4], [10.4, 2.9], [3.8, 6.1], [2.95, 6.1]], { f: 'w', c: 'n' }], ['poly', [[4.8, 6.9], [9.6, 4.5], [9.1, 2.9], [4.3, 5.3]], { f: 'c', c: 'c', o: 0.5 }], ['vec', 9.1, 1.7, 9.1, 2.8, '', { c: 'c' }], ['txt', 9, 1.3, 'eau froide', { s: 12, c: 'c' }], ['vec', 5.3, 6.8, 5.3, 7.9, '', { c: 'c' }], ['txt', 6.6, 7.5, 'sortie d’eau', { s: 12, c: 'c', a: 'middle' }], ['seg', 10.4, 2.9, 10.9, 2.6], ['poly', [[10.3, 2.2], [10.3, 0.4], [12.3, 0.4], [12.3, 2.2]], { ouvert: true, c: 'n' }], ['rect', 10.3, 0.4, 2, 0.8, { f: 'c', c: null }], ['txt', 12.4, 2.7, 'distillat', { s: 12, a: 'middle' }], ['txt', 4.2, 2.6, 'mélange', { s: 12, a: 'start' }]] },
    palier: { titre: 'Chauffage de glace pure (bleu) et de glace salée (rouge) : seul le corps pur présente un palier horizontal.', vue: [0, 12, -24, 24], l: 420, h: 260, axes: { x: 't (min)', y: 'θ (°C)', px: 2, py: 10 }, objets: [['poly', [[0, -20], [3, 0], [7, 0], [11, 20]], { c: 'b', ouvert: true, e: 2.6 }], ['par', (t) => [t, -20 + 40 * (t / 11) ** 0.5 * (0.35 + 0.65 * (t / 11))], 0, 11, { c: 'r', t: 1 }], ['txt', 3.4, 7, 'palier : fusion à 0 °C', { c: 'b', s: 13 }]] },
    electrolyse: { titre: 'Électrolyse de l’eau : deux fois plus de dihydrogène que de dioxygène.', vue: [0, 10, -0.4, 8.6], l: 340, objets: [['rect', 1.6, 2, 6.8, 2.6, { f: 'c', c: 'n' }], ['rect', 2.6, 2.6, 1.2, 5, { f: 'w', c: 'n' }], ['rect', 6.2, 2.6, 1.2, 5, { f: 'w', c: 'n' }], ['rect', 2.6, 2.6, 1.2, 1.8, { f: 'c', c: null }], ['rect', 6.2, 2.6, 1.2, 3.4, { f: 'c', c: null }], ['seg', 3.2, 3.6, 3.2, 1, { e: 3.4 }], ['seg', 6.8, 3.6, 6.8, 1, { e: 3.4 }], ['dip', 'pile', 6.8, 0.6, 3.2, 0.6, ''], ['seg', 3.2, 0.6, 3.2, 1.2], ['seg', 6.8, 0.6, 6.8, 1.2], ['txt', 3.2, 6, 'H_2', { c: 'r' }], ['txt', 6.8, 6.8, 'O_2', { c: 'r' }], ['txt', 4.3, 0.95, '−', { c: 'b' }], ['txt', 5.8, 0.95, '+', { c: 'r' }], ['txt', 1.4, 1.4, 'cathode', { s: 12 }], ['txt', 8.6, 1.4, 'anode', { s: 12 }], ['txt', 3.2, 8.1, '2 volumes', { s: 12 }], ['txt', 6.8, 8.1, '1 volume', { s: 12 }]] },
  },
  essentiel: [
    ['d', 'Mélange et corps pur', 'Un mélange contient plusieurs substances ; un corps pur n’en contient qu’une.'],
    ['p', 'Critère de pureté', 'À pression constante, un corps pur change d’état à température constante (palier).'],
    ['v', 'Corps simple, corps composé', 'Un corps simple est formé d’un seul élément ; un corps composé, de plusieurs éléments en proportions fixes.'],
    ['m', 'Séparer', 'Hétérogène : décantation, filtration, centrifugation. Homogène : évaporation, distillation, chromatographie.'],
    ['f', 'Eau', T`Analyse : $2\,\text{H}_2\text{O} \rightarrow 2\,\text{H}_2 + \text{O}_2$. Synthèse : $2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$.`],
  ],
  exemples: [
    X('Proposer un protocole de séparation', 'On dispose d’un mélange de limaille de fer, de sable et de sucre. Proposer une suite d’opérations pour récupérer les trois solides.',
      T`On passe un **aimant** : il attire la limaille de fer. ¶ On ajoute de l’**eau** au reste et on agite : le sucre se dissout, le sable ne se dissout pas. ¶ On **filtre** : le sable reste sur le filtre ; on le sèche. ¶ On laisse **évaporer** l’eau du filtrat : le sucre cristallise.`,
      'Aimantation, dissolution, filtration, puis évaporation.'),
    X('Utiliser la composition de l’eau', T`On électrolyse de l’eau et on recueille 30 cm³ de dioxygène. Quel volume de dihydrogène obtient-on ? On fait ensuite réagir dans un eudiomètre 40 cm³ de dihydrogène et 30 cm³ de dioxygène. Quel gaz reste-t-il ?`,
      T`Électrolyse : le volume de dihydrogène est le double, $2 \times 30 = 60$ cm³. ¶ Synthèse : 40 cm³ de dihydrogène réagissent avec $\dfrac{40}{2} = 20$ cm³ de dioxygène. ¶ Il reste $30 - 20 = 10$ cm³ de dioxygène.`,
      '60 cm³ de dihydrogène dans le premier cas ; il reste 10 cm³ de dioxygène dans le second.'),
    X('Identifier un corps pur', T`Un liquide incolore bout à température constante, 78 °C, et a une masse volumique de 0,79 g/cm³. On donne pour l’éthanol : ébullition 78,4 °C, 0,789 g/cm³ ; pour l’acétone : 56 °C, 0,79 g/cm³. De quel liquide s’agit-il ?`,
      T`La température d’ébullition est constante : c’est un corps pur. ¶ La masse volumique convient pour les deux liquides : elle ne permet pas de conclure. ¶ La température d’ébullition élimine l’acétone.`,
      'C’est de l’éthanol. Une seule constante physique ne suffit pas toujours.'),
  ],
  exercices: [
    C(1, 'Lequel de ces mélanges est homogène ?', T`eau et huile ¶ eau et sable ¶ eau sucrée ¶ lait caillé et petit-lait`, 2, 'Le sucre est entièrement dissous : on ne distingue plus les constituants.'),
    C(1, 'Le passage direct de l’état solide à l’état gazeux s’appelle :', T`la fusion ¶ la vaporisation ¶ la sublimation ¶ la liquéfaction`, 2, 'C’est le cas du diiode ou de la « neige carbonique ».'),
    N(1, 'Une électrolyse de l’eau a donné 48 cm³ de dihydrogène. Quel volume de dioxygène, en cm³, a-t-on recueilli ?', 24, T`Le volume de dioxygène est la moitié : $\dfrac{48}{2} = 24$ cm³.`, { unite: 'cm³', calc: () => 48 / 2 }),
    C(1, 'Laquelle de ces transformations est chimique ?', T`le sel se dissout dans la soupe ¶ le beurre de karité fond ¶ le charbon de bois brûle ¶ l’eau s’évapore`, 2, 'Il se forme une nouvelle substance, le dioxyde de carbone.'),
    L(2, 'Classer ces substances en mélanges homogènes, mélanges hétérogènes, corps purs simples et corps purs composés : air filtré, eau distillée, cuivre, vinaigre, eau boueuse, dioxygène, dioxyde de carbone, laiton.',
      '**Mélanges homogènes** : air filtré, vinaigre, laiton (alliage de cuivre et de zinc). ¶ **Mélange hétérogène** : eau boueuse. ¶ **Corps purs simples** : cuivre, dioxygène. ¶ **Corps purs composés** : eau distillée, dioxyde de carbone.'),
    N(2, T`Dans un eudiomètre, on introduit 50 cm³ de dihydrogène et 50 cm³ de dioxygène, puis on provoque la réaction. Quel volume de gaz, en cm³, reste-t-il après retour à la température initiale (l’eau est liquide) ?`, 25, T`50 cm³ de dihydrogène consomment $\dfrac{50}{2} = 25$ cm³ de dioxygène. ¶ Il reste $50 - 25 = 25$ cm³ de dioxygène.`, { unite: 'cm³', calc: () => 50 - 50 / 2 }),
    L(2, T`On chauffe un liquide et on relève sa température toutes les 2 minutes :

| $t$ (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|---|
| $\theta$ (°C) | 25 | 48 | 70 | 90 | 101 | 103 | 106 |

L’ébullition commence à 101 °C.

1. S’agit-il d’un corps pur ? Justifier.
2. Que peut être ce liquide ?
3. Comment pourrait-on en extraire de l’eau pure ?`,
      T`**Non** : la température continue d’augmenter pendant l’ébullition (101, 103, 106 °C), il n’y a pas de palier. ¶ De l’eau **salée** : elle bout un peu au-dessus de 100 °C, et la température monte à mesure que l’eau s’évapore et que la solution se concentre. ¶ Par **distillation**.`),
    N(2, T`Le dioxyde de carbone contient 12 g de carbone pour 32 g d’oxygène. Quel est le pourcentage en masse de carbone ? Arrondir au dixième.`, 27.3, T`Masse totale : $12 + 32 = 44$ g. ¶ $\dfrac{12}{44} \times 100 \approx 27{,}3\ \%$.`, { unite: '%', tol: 0.05, calc: () => (12 / 44) * 100 }),
    L(2, T`Des sauniers du Saloum remplissent des bassins avec de l’eau de mer.

1. Pourquoi les bassins sont-ils larges et peu profonds ?
2. Quelle technique de séparation utilisent-ils ? Est-ce une transformation chimique ?
3. L’eau de mer contient environ 35 g de sel par litre. Quelle masse de sel peut-on espérer avec un bassin de 20 m sur 10 m rempli sur 15 cm ?`,
      T`Pour augmenter la **surface** en contact avec l’air et le Soleil : l’eau s’évapore plus vite. ¶ L’**évaporation**, suivie de la cristallisation. Le sel était déjà présent, dissous : c’est une transformation **physique**. ¶ $V = 20 \times 10 \times 0{,}15 = 30$ m³, soit 30 000 L. Masse : $30000 \times 35 = 1050000$ g, soit environ **1 050 kg**.`),
    L(3, T`**Traiter l’eau d’un marigot.** Un village veut rendre potable l’eau trouble d’un marigot.

1. Citer deux techniques pour la rendre limpide, dans l’ordre.
2. L’eau limpide est-elle pure ? Est-elle potable ?
3. Certains la font bouillir, d’autres ajoutent quelques gouttes d’eau de Javel. Quel est le but ? Laquelle de ces opérations enlève les sels dissous ?
4. Un appareil solaire évapore l’eau et la condense sur une vitre inclinée. Quel est le nom de cette technique ? Quelle eau obtient-on ?`,
      T`**Décantation**, puis **filtration** (sur du sable et un tissu, par exemple). ¶ **Non** : elle contient encore des sels dissous et surtout des microbes invisibles. Elle n’est ni pure ni potable. ¶ Le but est de **tuer les microbes**. Aucune des deux n’enlève les sels dissous. ¶ C’est une **distillation** solaire. On obtient de l’**eau distillée**, presque pure ; pour la boire régulièrement, il faut lui ajouter des sels minéraux.`),
    L(3, T`Un mélange gazeux de 100 cm³ contient du dihydrogène et du dioxygène. Après passage de l’étincelle dans l’eudiomètre et refroidissement, il reste 16 cm³ d’un gaz qui ranime une bûchette incandescente.

1. Quel est le gaz restant ?
2. Quel volume de mélange a réagi ? Dans quelles proportions ?
3. Déterminer la composition du mélange initial.
4. Comment la réponse change-t-elle si le gaz restant détone à la flamme ?`,
      T`Le **dioxygène**. ¶ $100 - 16 = 84$ cm³ ont réagi, dans les proportions 2 pour 1 : $\dfrac23 \times 84 = 56$ cm³ de dihydrogène et $\dfrac13 \times 84 = 28$ cm³ de dioxygène. ¶ **56 cm³ de dihydrogène** et $28 + 16 =$ **44 cm³ de dioxygène**. ¶ Le gaz restant serait du dihydrogène : $56 + 16 = 72$ cm³ de dihydrogène et 28 cm³ de dioxygène.`),
  ],
  questions: [
    V('Une solution d’eau sucrée est-elle un corps pur, puisqu’elle est homogène ?', 'Non. Elle contient deux substances : l’eau et le sucre. Homogène ne veut pas dire pur.'),
    V('Pourquoi ajoute-t-on un peu de soude à l’eau avant l’électrolyse ?', 'L’eau pure conduit très mal le courant. La soude apporte des ions mobiles ; elle n’est pas consommée.'),
    V('Comment prouver que l’eau obtenue par distillation est pure ?', 'On vérifie ses constantes physiques : ébullition à 100 °C sous la pression normale, congélation à 0 °C, masse volumique de 1 g/cm³.'),
    V('Pourquoi le linge sèche-t-il même quand il ne fait pas 100 °C ?', 'Il y a évaporation : la vaporisation se fait à la surface à toute température. L’ébullition, elle, se produit dans toute la masse à une température fixe.'),
  ],
  quiz: [
    Q('Pour séparer l’eau et l’huile, on utilise :', T`la filtration ¶ la décantation ¶ la dissolution ¶ l’aimantation`, 1, 'Deux liquides non miscibles se séparent dans une ampoule à décanter.'),
    Q('Pendant la fusion d’un corps pur, la température :', T`augmente ¶ diminue ¶ reste constante ¶ devient nulle`, 2, 'C’est le palier.'),
    Q('Dans l’électrolyse de l’eau, le dihydrogène se dégage :', T`à l’anode ¶ à la cathode ¶ aux deux électrodes ¶ au milieu de l’électrolyseur`, 1, 'L’électrode reliée à la borne −.'),
    Q('Lequel est un corps pur composé ?', T`le fer ¶ l’air ¶ le dioxyde de carbone ¶ le diazote`, 2, 'Il est formé des éléments carbone et oxygène.'),
    Q('Le gaz qui ranime une bûchette incandescente est :', T`le dihydrogène ¶ le diazote ¶ le dioxyde de carbone ¶ le dioxygène`, 3, 'Il entretient les combustions.'),
  ],
});
