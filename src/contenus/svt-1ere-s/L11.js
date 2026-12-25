// SVT Première S, L11 : la respiration cellulaire. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L11', {
  source: programme('Première S1 et S2', 'thème 4, libération d’énergie : respiration cellulaire'),
  objectifs: T`
Mettre en évidence la respiration de cellules vivantes.
Calculer et interpréter une intensité respiratoire et un quotient respiratoire.
Décrire l’ultrastructure de la mitochondrie et localiser les étapes.
Écrire le bilan de l’oxydation du glucose et son rendement en ATP.`,
  prerequis: T`
Ultrastructure de la cellule (leçon L2).
Oxydoréduction et masse molaire (chimie).`,
  cours: T`
## 1. Des cellules qui consomment du dioxygène
**Expérience.** On enferme des graines en germination dans un bocal muni d’un thermomètre, avec un tube d’eau de chaux. Un témoin contient des graines tuées par l’eau bouillante.

[[bocaux]]

| Observation | Graines vivantes | Graines tuées |
|---|---|---|
| Eau de chaux | se trouble | reste limpide |
| Flamme introduite après 24 h | s’éteint | brûle |
| Température | augmente de quelques degrés | ne varie pas |

**Interprétation.** Les cellules vivantes ont absorbé du **dioxygène**, rejeté du **dioxyde de carbone** et libéré de la **chaleur** : elles **respirent**.

Des levures en suspension donnent le même résultat. Une sonde montre que la teneur en O₂ baisse, et qu’elle baisse plus vite quand on ajoute du **glucose**. Le glucose est donc le « combustible ».

## 2. Mesurer la respiration
**Intensité respiratoire (IR)** : volume de O₂ consommé par unité de temps et par unité de masse.

$$\text{IR} = \frac{V(\text{O}_2)}{m \times t}$$

**Quotient respiratoire (QR)** : rapport entre le volume de CO₂ rejeté et le volume de O₂ absorbé, pendant le même temps.

$$\text{QR} = \frac{V(\text{CO}_2)}{V(\text{O}_2)}$$

| Substance oxydée | QR |
|---|---|
| Glucides | 1 |
| Lipides | environ 0,7 |
| Protides | environ 0,8 |

Le QR renseigne sur le **nutriment oxydé**. Chez l’être humain au repos, il est voisin de 0,85 : la cellule utilise un mélange.

**Facteurs.** L’IR augmente avec la température (jusqu’à une limite), avec l’activité, et quand le dioxygène ou les nutriments sont plus abondants.

## 3. La mitochondrie, centre de la respiration
Des levures cultivées avec du dioxygène ont de nombreuses et grandes mitochondries ; sans dioxygène, elles sont rares et petites. Une cellule du muscle cardiaque, très active, en possède des milliers.

[[mitochondrie]]

- **membrane externe**, lisse et perméable ;
- **membrane interne**, repliée en **crêtes**, qui porte des enzymes et des **ATP synthases** (petites sphères) ;
- **matrice**, riche en enzymes ;
- la mitochondrie contient un peu d’ADN.

**Expérience sur des mitochondries isolées.** On suit la teneur en O₂ du milieu. Avec du **glucose** : rien. Avec du **pyruvate** : elle baisse. La mitochondrie n’utilise donc pas directement le glucose, mais le pyruvate, produit dans le hyaloplasme.

## 4. Les trois étapes
[[etapes]]

**a) Glycolyse** (hyaloplasme, sans O₂). Une molécule de glucose, à 6 carbones, donne **2 pyruvates**, à 3 carbones. Bilan : **2 ATP** et 2 transporteurs réduits, R′H₂.

**b) Dégradation du pyruvate et cycle de Krebs** (matrice). Les pyruvates perdent tout leur carbone sous forme de **CO₂**. Bilan : 6 CO₂, **2 ATP** et 10 transporteurs réduits.

**c) Chaîne respiratoire** (crêtes). Les transporteurs réduits cèdent leurs électrons, qui passent d’une protéine à l’autre jusqu’au **dioxygène**. Celui-ci est réduit en **eau**. L’énergie libérée sert à fabriquer beaucoup d’ATP : c’est la **phosphorylation oxydative**, **environ 32 à 34 ATP**.

> **À noter.** Les manuels scolaires donnent un bilan total de **36 à 38 ATP** par glucose. Des mesures plus récentes donnent environ 30. Dans ce cours, on utilise 36 ATP.

## 5. L’ATP, monnaie d’énergie
L’**ATP** (adénosine triphosphate) se forme à partir d’ADP et de phosphate, en stockant de l’énergie. Son hydrolyse la rend :

$$\text{ATP} + \text{H}_2\text{O} \rightarrow \text{ADP} + \text{P}_i + \text{énergie} \quad (30{,}5\ \text{kJ/mol})$$

Elle sert à la contraction musculaire, aux synthèses, aux transports actifs.

## 6. Bilan et rendement
$$\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{énergie}\ (2860\ \text{kJ/mol})$$

Énergie stockée dans l’ATP : $36 \times 30{,}5 = 1098$ kJ par mole de glucose. Rendement :

$$r = \frac{1098}{2860} \approx 0{,}38$$

Environ **38 %** de l’énergie est mise en réserve dans l’ATP ; le reste est libéré en **chaleur**, ce qui aide à maintenir notre température. La respiration est une **oxydation complète** du glucose, réalisée par étapes.

## 7. Erreurs fréquentes
- Confondre la **ventilation** (mouvements de la poitrine) et la **respiration cellulaire**.
- Croire que les plantes ne respirent pas : elles respirent jour et nuit.
- Dire que l’O₂ devient du CO₂ : le dioxygène absorbé se retrouve dans l’**eau**.`,
  figures: {
    bocaux: { titre: 'Mise en évidence de la respiration de graines en germination.', vue: [-1.4, 15.6, -1.4, 6.4], l: 480, objets: [...[[0.4, 'graines vivantes', '#a3e635', '#94a3b8', 'trouble'], [8.4, 'graines tuées', '#d6d3d1', '#e0f2fe', 'limpide']].flatMap(([x, nom, f, chaux, etat]) => [['rect', x, 0, 4, 4.6, { f: '#f8fafc', c: 'n', e: 2 }], ['rect', x + 0.5, 4.6, 3, 0.5, { f: '#92400e', c: 'n' }], ...[0.4, 1, 1.6, 2.2].flatMap((d, i) => [['ell', x + d, 0.35, 0.26, 0.2, { f, c: '#4d7c0f' }], ['ell', x + d + 0.3, 0.8, 0.26, 0.2, { f, c: '#4d7c0f' }], ...(i < 3 ? [['ell', x + d + 0.55, 1.2, 0.26, 0.2, { f, c: '#4d7c0f' }]] : [])]), ['rect', x + 3.05, 0.15, 0.6, 1.4, { f: chaux, c: 'n' }], ['seg', x + 1.4, 1.2, x + 1.4, 5.9, { c: 'r', e: 3 }], ['cer', x + 1.4, 1.2, 0.14, { f: 'r', c: 'r' }], ['txt', x + 2, -0.7, nom, { s: 13 }], ['seg', x + 3.4, 1.3, x + 4.4, 2.6, { c: 'g' }], ['txt', x + 4.5, 2.9, 'eau de chaux', { s: 12, a: 'start' }], ['txt', x + 4.5, 2.3, etat, { s: 12, a: 'start', c: 'b' }]])] },
    mitochondrie: { titre: 'Ultrastructure d’une mitochondrie.', vue: [-6.6, 16.6, -0.6, 7.6], l: 480, objets: [['ell', 5, 3.4, 5, 2.7, { f: '#fed7aa', c: '#c2410c', e: 2.6 }], ['poly', [[0.6, 3.4], [1.2, 4.7], [2.2, 5.3], [2.2, 2.6], [2.7, 2.6], [2.7, 5.5], [4, 5.75], [4, 3], [4.5, 3], [4.5, 5.8], [5.9, 5.75], [5.9, 3.2], [6.4, 3.2], [6.4, 5.65], [7.6, 5.3], [7.6, 3.4], [8.1, 3.4], [8.1, 5.05], [9, 4.4], [9.4, 3.4], [9, 2.3], [7.3, 1.45], [7.3, 2.8], [6.8, 2.8], [6.8, 1.25], [5.4, 1.05], [5.4, 2.6], [4.9, 2.6], [4.9, 1.05], [3.5, 1.2], [3.5, 2.3], [3, 2.3], [3, 1.3], [1.4, 2.1]], { f: '#fff7ed', c: '#ea580c', e: 2.2 }], ...[[2.45, 2.45], [4.25, 2.85], [6.15, 3.05], [7.85, 3.25], [5.15, 2.75], [7.05, 2.95]].map(([x, y]) => ['cer', x, y, 0.11, { f: '#7c2d12', c: '#7c2d12' }]), ['par', (t) => [1.7 + 0.3 * Math.cos(t), 3.3 + 0.35 * Math.sin(t) * Math.cos(t)], 0, 2 * Math.PI, { c: 'b', e: 2 }], ...legende([[1, 5, -0.6, 6.6, 'membrane externe', 'end'], [0.7, 3.8, -0.6, 4.4, 'membrane interne', 'end'], [1.5, 3.1, -0.6, 2.2, 'ADN', 'end'], [8, 4.4, 10.6, 6.4, 'crête'], [8.7, 3.2, 10.6, 3.4, 'matrice'], [7.05, 2.95, 10.6, 1.4, 'ATP synthase']], 13)] },
    etapes: { titre: 'Les trois étapes de la respiration cellulaire (bilan pour un glucose).', vue: [-0.4, 18.4, -1.6, 7.4], l: 520, objets: [['rect', 6.1, 0.4, 12, 6.2, { f: '#fff7ed', c: '#c2410c', e: 2 }], ['txt', 12.1, 6.95, 'mitochondrie', { s: 13, c: '#c2410c' }], ['txt', 2.7, 6.95, 'hyaloplasme', { s: 13, c: 'g' }], ['txt', 2.6, 5.9, 'glucose (6 C)', { s: 13 }], ['vec', 2.6, 5.5, 2.6, 4.75, '', { c: 'n' }], ['bloc', 0.6, 3, 4, 1.7, 'glycolyse|2 ATP', { f: 'j', s: 13 }], ['vec', 4.7, 3.85, 6.9, 3.85, '', { c: 'n' }], ['txt', 5.1, 5.15, '2 pyruvates (3 C)', { s: 12 }], ['bloc', 7, 3, 4.2, 1.7, 'cycle de Krebs|2 ATP', { f: 'v', s: 13 }], ['vec', 9.1, 2.9, 9.1, -0.5, '', { c: 'r' }], ['txt', 9.1, -1.1, '6 CO_2', { s: 13, c: 'r' }], ['vec', 11.3, 3.85, 13.4, 3.85, 'R′H_2', { c: 'b', dy: -12 }], ['bloc', 13.5, 3, 4.3, 1.7, 'chaîne respiratoire|32 à 34 ATP', { f: 'o', s: 12 }], ['vec', 14.6, 6.4, 14.6, 4.8, '6 O_2', { c: 'b', dx: -22 }], ['vec', 15.7, 2.9, 15.7, -0.5, '', { c: 'b' }], ['txt', 15.7, -1.1, '6 H_2O', { s: 13, c: 'b' }]] },
  },
  essentiel: [
    ['d', 'Respiration cellulaire', 'Oxydation complète d’un nutriment par le dioxygène, avec production d’ATP, de CO₂ et d’eau.'],
    ['f', 'Bilan', T`$\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$ : environ 36 ATP.`],
    ['f', 'QR', T`$\text{QR} = \dfrac{V(\text{CO}_2)}{V(\text{O}_2)}$ : 1 pour les glucides, 0,7 pour les lipides.`],
    ['p', 'Trois étapes', 'Glycolyse (hyaloplasme), cycle de Krebs (matrice), chaîne respiratoire (crêtes).'],
    ['p', 'Énergie', 'Environ 38 % dans l’ATP ; le reste est libéré en chaleur.'],
  ],
  exemples: [
    X('Calculer IR et QR', T`20 g de graines absorbent 12 mL de O₂ et rejettent 8,4 mL de CO₂ en 2 h. Calculer l’IR et le QR. Que contiennent ces graines ?`,
      T`$\text{IR} = \dfrac{12}{20 \times 2} = 0{,}3$ mL/g/h. ¶ $\text{QR} = \dfrac{8{,}4}{12} = 0{,}7$. ¶ Un QR de 0,7 correspond à l’oxydation de lipides.`,
      'Ce sont des graines riches en huile, comme l’arachide.'),
    X('Retrouver un QR par l’équation', T`L’oxydation de l’acide palmitique s’écrit $\text{C}_{16}\text{H}_{32}\text{O}_2 + 23\,\text{O}_2 \rightarrow 16\,\text{CO}_2 + 16\,\text{H}_2\text{O}$. Calculer le QR.`,
      T`Les volumes de gaz sont proportionnels aux nombres de moles. ¶ $\text{QR} = \dfrac{16}{23} \approx 0{,}70$.`,
      'Les lipides, pauvres en oxygène, demandent plus de O₂ : le QR est inférieur à 1.'),
    X('Lire une expérience sur mitochondries', T`Dans un milieu contenant des mitochondries, la teneur en O₂ reste à 100 % quand on ajoute du glucose, puis descend à 40 % après ajout de pyruvate et d’ADP. Conclure.`,
      T`Le glucose n’est pas utilisé par la mitochondrie seule. ¶ Le pyruvate l’est, avec consommation de O₂. ¶ L’ADP est nécessaire, car la consommation de O₂ est liée à la fabrication d’ATP.`,
      'La glycolyse, qui produit le pyruvate, se fait hors de la mitochondrie.'),
  ],
  exercices: [
    C(1, 'Le gaz qui trouble l’eau de chaux est :', 'le dioxygène ¶ le dioxyde de carbone ¶ le diazote ¶ la vapeur d’eau', 1, 'Il se forme du carbonate de calcium.'),
    C(1, 'La glycolyse a lieu dans :', 'la matrice ¶ les crêtes ¶ le hyaloplasme ¶ le noyau', 2, 'Elle ne demande pas de dioxygène.'),
    C(1, 'Le dioxygène absorbé se retrouve, à la fin, dans :', 'le dioxyde de carbone ¶ l’eau ¶ l’ATP ¶ le glucose', 1, 'Il est réduit à la fin de la chaîne respiratoire.'),
    N(1, 'Des levures rejettent 18 mL de CO₂ et absorbent 18 mL de O₂. Calculer leur quotient respiratoire.', 1, T`$\dfrac{18}{18} = 1$ : elles oxydent un glucide.`, { calc: () => 1 }),
    N(1, '50 g de tissu consomment 40 mL de O₂ en 1 h. Calculer l’intensité respiratoire en mL par gramme et par heure.', 0.8, T`$\dfrac{40}{50 \times 1} = 0{,}8$.`, { unite: 'mL/g/h', calc: () => 40 / 50, tol: 1e-6 }),
    N(2, 'Quel volume de O₂, en litres, faut-il pour oxyder 18 g de glucose ? (M = 180 g/mol ; volume molaire 24 L/mol)', 14.4, T`$n = \dfrac{18}{180} = 0{,}1$ mol. ¶ Il faut $6 \times 0{,}1 = 0{,}6$ mol de O₂, soit $0{,}6 \times 24 = 14{,}4$ L.`, { unite: 'L', calc: () => 0.1 * 6 * 24, tol: 1e-6 }),
    L(2, T`On mesure la consommation de O₂ de graines de niébé en germination à différentes températures.

| Température (°C) | 5 | 15 | 25 | 35 | 45 | 55 |
|---|---|---|---|---|---|---|
| O₂ (mL/g/h) | 0,1 | 0,3 | 0,6 | 1,1 | 0,7 | 0 |

1. Décrire les variations.
2. Quelle est la température la plus favorable ?
3. Pourquoi la respiration cesse-t-elle à 55 °C ?`,
      T`Elle **augmente** de 5 à 35 °C (de 0,1 à 1,1), puis **diminue** et s’annule à 55 °C. ¶ Parmi les valeurs testées : **35 °C**. ¶ Les **enzymes** de la respiration sont dénaturées par la chaleur : les cellules meurent.`),
    L(2, T`Un élève dit : « Le jour, les plantes font la photosynthèse ; la nuit, elles respirent. » Corriger cette phrase et proposer une expérience qui montre la respiration d’une plante verte le jour.`,
      T`Les plantes respirent **jour et nuit** ; à la lumière, la photosynthèse masque la respiration, car elle rejette plus de O₂ que la respiration n’en consomme. ¶ On place un rameau feuillé sous une cloche recouverte de **papier noir**, avec de l’eau de chaux : elle se trouble, même en plein jour. Témoin : même montage sans plante.`),
    N(2, 'Un muscle utilise 0,02 mol de glucose par la respiration. Combien de moles d’ATP produit-il (36 ATP par glucose) ?', 0.72, T`$0{,}02 \times 36 = 0{,}72$ mol.`, { unite: 'mol', calc: () => 0.02 * 36, tol: 1e-6 }),
    L(2, T`Associer chaque étape à son lieu, à ses réactifs et à ses produits : glycolyse, cycle de Krebs, chaîne respiratoire. Expliquer ensuite pourquoi la deuxième s’arrête si le dioxygène manque, alors qu’elle n’en utilise pas directement.`,
      T`**Glycolyse** : hyaloplasme ; glucose → 2 pyruvates, 2 ATP, transporteurs réduits. ¶ **Krebs** : matrice ; pyruvates → 6 CO₂, 2 ATP, transporteurs réduits. ¶ **Chaîne respiratoire** : crêtes ; transporteurs réduits et O₂ → eau, 32 à 34 ATP. ¶ Sans O₂, les transporteurs restent **réduits** : il n’y a plus de transporteur oxydé disponible pour le cycle de Krebs.`),
    N(3, 'Un être humain au repos consomme 0,25 L de O₂ par minute. En supposant qu’il oxyde uniquement du glucose, quelle masse de glucose consomme-t-il en une heure, en grammes ? (24 L/mol ; M = 180 g/mol). Arrondir à 0,1 près.', 18.8, T`O₂ en une heure : $0{,}25 \times 60 = 15$ L, soit $\dfrac{15}{24} = 0{,}625$ mol. ¶ Glucose : $\dfrac{0{,}625}{6} \approx 0{,}104$ mol. ¶ $m = \dfrac{0{,}625}{6} \times 180 = 18{,}75$ g.`, { unite: 'g', tol: 0.06, calc: () => ((0.25 * 60) / 24 / 6) * 180 }),
    L(3, T`**Le parcours du carbone et de l’oxygène.** On fournit à des cellules du glucose marqué au carbone 14, puis, dans une autre expérience, du dioxygène marqué à l’oxygène 18. On suit la radioactivité ou le marquage.

| Temps | Glucose ¹⁴C : lieu marqué | Temps | O₂ marqué ¹⁸O : molécule marquée |
|---|---|---|---|
| 0 min | milieu extérieur | 0 min | O₂ |
| 5 min | hyaloplasme (glucose, pyruvate) | 5 min | O₂, un peu d’eau |
| 15 min | mitochondries et CO₂ du milieu | 15 min | eau |

1. Que montre la première expérience ?
2. Que montre la seconde ?
3. On ajoute du cyanure, qui bloque la chaîne respiratoire. Prévoir l’effet sur la consommation de O₂ et sur la production d’ATP. Pourquoi est-ce un poison mortel ?
4. Écrire le bilan de la respiration en indiquant l’origine du CO₂.`,
      T`Le glucose entre dans la cellule, devient **pyruvate** dans le hyaloplasme, puis son carbone passe dans la mitochondrie et sort en **CO₂**. ¶ Le dioxygène absorbé forme de l’**eau**, pas du CO₂. ¶ La consommation de O₂ **s’arrête** et la production d’ATP chute de 36 à 2 par glucose : les cellules du cœur et du cerveau, très actives, meurent en quelques minutes. ¶ $\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O}$ : le carbone du CO₂ vient du **glucose**.`),
  ],
  questions: [
    V('Pourquoi un tas de graines humides chauffe-t-il dans un grenier ?', 'Les graines et les moisissures respirent : une partie de l’énergie est libérée en chaleur. Il faut donc stocker des graines bien sèches.'),
    V('Pourquoi les globules rouges humains ne respirent-ils pas ?', 'Ils n’ont pas de mitochondries ; ils tirent leur énergie de la glycolyse.'),
    V('Que se passe-t-il quand un milieu ne contient plus de dioxygène ?', 'La respiration s’arrête ; certaines cellules passent à la fermentation.'),
    V('À quoi servent les crêtes de la mitochondrie ?', 'Elles augmentent la surface de la membrane interne, où se trouvent la chaîne respiratoire et les ATP synthases.'),
  ],
  quiz: [
    Q('Le cycle de Krebs se déroule dans :', 'le hyaloplasme ¶ la matrice de la mitochondrie ¶ le noyau ¶ la membrane plasmique', 1, 'Il libère du CO₂.'),
    Q('Un QR voisin de 0,7 indique l’oxydation :', 'de glucides ¶ de lipides ¶ d’eau ¶ de cellulose', 1, 'Les lipides demandent plus de dioxygène.'),
    Q('La respiration d’une molécule de glucose produit environ :', '2 ATP ¶ 4 ATP ¶ 36 ATP ¶ 360 ATP', 2, 'Dont 32 environ par la chaîne respiratoire.'),
    Q('La molécule qui stocke l’énergie immédiatement utilisable est :', 'l’ADN ¶ l’ATP ¶ le CO₂ ¶ l’amidon', 1, 'Son hydrolyse libère de l’énergie.'),
    Q('Une cellule très riche en mitochondries est sans doute :', 'morte ¶ très active ¶ sans noyau ¶ végétale', 1, 'Par exemple une cellule du muscle cardiaque.'),
    Q('Dans la respiration, le glucose est :', 'réduit ¶ oxydé ¶ polymérisé ¶ inchangé', 1, 'Il perd des électrons, le dioxygène en gagne.'),
  ],
  controles: [['rendement', () => [(36 * 30.5) / 2860, 0.38, 0.005]]],
});
