// SVT Première S, L4 : les échanges cellulaires. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { programme } from '../lycee/svt.js';

const cellule = (x, vac, titre, sous) => {
  const k = vac;
  return [['rect', x, 0.8, 3.6, 4, { f: '#bbf7d0', c: '#15803d' }], ['rect', x + 0.2, 1, 3.2, 3.6, { f: 'w', c: '#15803d' }], ['ell', x + 1.8, 2.8, 1.6 * k, 1.78 * k, { f: '#fef9c3', c: 'n', e: 2 }], ['ell', x + 1.8, 2.8, 1.6 * k - 0.35, 1.78 * k - 0.35, { f: '#f9a8d4', c: '#be185d' }], ['txt', x + 1.8, 5.3, titre, { s: 13 }], ['txt', x + 1.8, 0.2, sous, { s: 12, c: 'g' }]];
};

export default chapitre('svt-1ere-s:L4', {
  source: programme('Première S1 et S2', 'thème 2, échanges cellulaires'),
  objectifs: T`
Interpréter la turgescence et la plasmolyse d’une cellule.
Expliquer l’osmose et calculer une pression osmotique.
Distinguer diffusion, diffusion facilitée et transport actif.
Décrire l’endocytose et l’exocytose.
Appliquer ces notions à la vie courante : conservation, arrosage, perfusion.`,
  prerequis: T`
Membrane plasmique et organites (leçon L2).
Concentration molaire d’une solution (chimie, Seconde S).`,
  cours: T`
## 1. Les échanges d’eau
### Observations
On place des fragments d’épiderme d’oignon rouge, dont les vacuoles sont naturellement colorées, dans trois solutions de saccharose.

[[plasmolyse]]

- Dans l’**eau distillée**, la vacuole est très grande et pousse le cytoplasme contre la paroi : la cellule est **turgescente**.
- Dans une solution très **concentrée**, la vacuole rapetisse et la membrane se décolle de la paroi : la cellule est **plasmolysée**.
- Pour une certaine concentration, la membrane commence juste à se décoller : c’est la **plasmolyse limite**.

Si on replace la cellule plasmolysée dans l’eau, elle redevient turgescente : elle est toujours vivante. C’est la **déplasmolyse**.

### Interprétation
Le saccharose ne traverse presque pas la membrane, l’eau la traverse facilement : la membrane est **semi-perméable** (ou, mieux, à perméabilité sélective).

**Osmose.** L’osmose est le passage d’**eau** à travers une membrane semi-perméable, du milieu le **moins concentré** en substances dissoutes vers le milieu le **plus concentré**.

[[osmose]]

- Milieu **hypotonique** : moins concentré que la cellule ; l’eau **entre**.
- Milieu **hypertonique** : plus concentré ; l’eau **sort**.
- Milieu **isotonique** : même concentration ; pas de mouvement global d’eau.

### Pression osmotique
C’est la force d’appel de l’eau d’une solution. Elle se calcule par :

$$\Pi = R\,T\,i\,C$$

avec $\Pi$ en **atmosphères**, $R = 0{,}082$, $T$ la température absolue en kelvins ($T = \theta + 273$), $C$ la concentration molaire en mol/L et $i$ le nombre de particules données par une molécule dissoute (1 pour le saccharose ou le glucose, 2 pour NaCl).

**Différence animal-végétal.** Une cellule végétale turgescente n’éclate pas : sa **paroi** rigide résiste. Un **globule rouge** placé dans l’eau pure gonfle et éclate : c’est l’**hémolyse**. Dans un milieu trop salé, il se ratatine.

## 2. Les échanges de substances dissoutes
### La diffusion simple
Une goutte d’encre s’étale dans l’eau. Une substance dissoute se déplace du milieu où elle est la **plus concentrée** vers celui où elle l’est **moins** (dans le sens du **gradient**), jusqu’à égalité. À travers la membrane passent ainsi, sans dépense d’énergie : O₂, CO₂, l’urée, l’alcool, les substances solubles dans les lipides.

### La diffusion facilitée
Le glucose et les ions sont arrêtés par les lipides de la membrane. Des **protéines** leur ouvrent un passage : **canaux** (ions) ou **transporteurs** (glucose). Le passage se fait encore dans le sens du gradient, sans énergie, mais il est **sélectif** et sa vitesse atteint un **maximum** quand tous les transporteurs sont occupés.

### Le transport actif
Le globule rouge contient environ 150 mmol/L de K⁺ et 15 mmol/L de Na⁺ ; dans le plasma, c’est l’inverse : 5 et 145. Si la cellule est privée d’énergie, ces différences disparaissent.

Une protéine, la **pompe Na⁺/K⁺**, fait sortir 3 ions Na⁺ et entrer 2 ions K⁺ en consommant une molécule d’**ATP**. C’est un **transport actif** : contre le gradient, avec dépense d’**énergie**.

[[transports]]

| | Diffusion simple | Diffusion facilitée | Transport actif |
|---|---|---|---|
| Sens | gradient | gradient | contre le gradient |
| Énergie (ATP) | non | non | **oui** |
| Protéine | non | oui | oui |
| Exemples | O₂, CO₂ | glucose, eau (aquaporines) | Na⁺, K⁺ |

## 3. Les échanges de grosses particules
- **Endocytose** : la membrane se creuse, entoure la particule et forme une vésicule. S’il s’agit d’une particule solide (une bactérie avalée par un globule blanc), on parle de **phagocytose** ; pour des gouttelettes de liquide, de **pinocytose**.
- **Exocytose** : une vésicule fusionne avec la membrane et libère son contenu au dehors (hormones, enzymes).

Ces deux mouvements demandent de l’énergie.

## 4. Applications
- **Conserver** le poisson (guedj, kéthiakh) avec du sel, les fruits en confiture avec du sucre : le milieu hypertonique fait sortir l’eau des microbes, qui ne se multiplient plus.
- **Sols salés** du Sine-Saloum ou de Casamance : l’eau du sol est trop concentrée, les racines ne peuvent plus l’absorber.
- **Perfusion** : on injecte du sérum physiologique, à 9 g/L de NaCl, **isotonique** au plasma, jamais de l’eau pure.
- **Trop d’engrais** au pied d’une plante la « brûle » : elle se plasmolyse.

## 5. Erreurs fréquentes
- Dire que le sucre entre par osmose : l’osmose ne concerne que l’**eau**.
- Confondre « milieu concentré en sucre » et « riche en eau » : c’est le contraire.
- Oublier $i = 2$ pour NaCl.`,
  figures: {
    plasmolyse: { titre: 'Cellules d’épiderme d’oignon rouge dans trois solutions de saccharose.', vue: [-0.6, 15.6, -0.4, 6], l: 490, objets: [...cellule(0.3, 1, 'turgescente', 'eau distillée'), ...cellule(5.7, 0.93, 'plasmolyse limite', 'solution isotonique'), ...cellule(11.1, 0.66, 'plasmolysée', 'solution concentrée')] },
    osmose: { titre: 'Osmose : l’eau traverse la membrane vers la solution la plus concentrée, dont le niveau monte.', vue: [-1, 13.6, -0.8, 6.2], l: 450, objets: [['poly', [[1, 5.6], [1, 0.4], [9, 0.4], [9, 5.6]], { ouvert: true, c: 'n', e: 2.2 }], ['rect', 1.05, 0.45, 3.9, 2.9, { f: '#e0f2fe', c: '#e0f2fe' }], ['rect', 5.05, 0.45, 3.9, 4.1, { f: '#bae6fd', c: '#bae6fd' }], ['seg', 1.05, 3.35, 4.95, 3.35, { c: 'b' }], ['seg', 5.05, 4.55, 8.95, 4.55, { c: 'b' }], ['seg', 5, 0.4, 5, 5.6, { c: 'o', t: 1, e: 3.5 }], ...[[1.8, 1.2], [3.3, 2.6]].map(([x, y]) => ['cer', x, y, 0.17, { f: 'r', c: 'r' }]), ...[[5.8, 1], [6.8, 1.9], [7.9, 1.1], [6.2, 3], [7.6, 3.1], [8.5, 2.2], [6.8, 4], [8.4, 3.9], [5.7, 2.1]].map(([x, y]) => ['cer', x, y, 0.17, { f: 'r', c: 'r' }]), ['vec', 3.6, 1.8, 6.1, 1.5, 'eau', { c: 'b', e: 3, dy: -14 }], ['txt', 3, -0.2, 'milieu dilué', { s: 13 }], ['txt', 7, -0.2, 'milieu concentré', { s: 13 }], ['txt', 9.5, 5, 'membrane', { a: 'start', s: 13, c: 'o' }], ['txt', 9.5, 4.4, 'semi-perméable', { a: 'start', s: 13, c: 'o' }], ['cer', 9.8, 2.6, 0.17, { f: 'r', c: 'r' }], ['txt', 10.2, 2.6, 'saccharose', { a: 'start', s: 13 }]] },
    transports: { titre: 'Les trois façons de traverser la membrane.', vue: [-0.6, 16.6, -1.2, 6.8], l: 500, objets: [['rect', 0, 2, 15.6, 1.4, { f: '#fde7c8', c: 'o' }], ['txt', 14.2, 4.6, 'extérieur', { s: 12, c: 'g' }], ['txt', 14.2, 0.9, 'intérieur', { s: 12, c: 'g' }], ['vec', 2, 5.2, 2, 0.6, '', { c: 'b', e: 2.6 }], ['txt', 2, 5.7, 'O_2', { s: 14, c: 'b' }], ['txt', 2, -0.6, 'diffusion simple', { s: 13 }], ['poly', [[5.6, 1.8], [6.2, 2.7], [5.6, 3.6], [6.4, 3.6], [6.7, 2.7], [6.4, 1.8]], { f: '#c4b5fd', c: '#6d28d9' }], ['poly', [[8.2, 1.8], [7.6, 2.7], [8.2, 3.6], [7.4, 3.6], [7.1, 2.7], [7.4, 1.8]], { f: '#c4b5fd', c: '#6d28d9' }], ['vec', 6.9, 5.2, 6.9, 0.6, '', { c: 'v', e: 2.6 }], ['txt', 6.9, 5.7, 'glucose', { s: 14, c: 'v' }], ['txt', 6.9, -0.6, 'diffusion facilitée', { s: 13 }], ['ell', 11.8, 2.7, 1.1, 1.2, { f: '#fda4af', c: 'r' }], ['txt', 11.8, 2.7, 'pompe', { s: 12 }], ['vec', 11, 0.6, 11, 5.2, '', { c: 'r', e: 2.6 }], ['txt', 10.9, 5.7, '3 Na^+', { s: 14, c: 'r' }], ['vec', 12.6, 5.2, 12.6, 0.6, '', { c: 'o', e: 2.6 }], ['txt', 12.7, 5.7, '2 K^+', { s: 14, c: 'o' }], ['txt', 11.8, 0.2, 'ATP', { s: 13, c: 'n' }], ['txt', 11.8, -0.6, 'transport actif', { s: 13 }]] },
  },
  essentiel: [
    ['d', 'Osmose', 'Passage d’eau à travers une membrane semi-perméable, du milieu le moins concentré vers le plus concentré.'],
    ['f', 'Pression osmotique', T`$\Pi = R\,T\,i\,C$, en atmosphères, avec $R = 0{,}082$ et $T = \theta + 273$.`],
    ['p', 'États de la cellule végétale', 'Milieu hypotonique : turgescence ; milieu hypertonique : plasmolyse.'],
    ['p', 'Transports passifs', 'Diffusion simple et diffusion facilitée : dans le sens du gradient, sans énergie.'],
    ['p', 'Transport actif', 'Contre le gradient, avec une protéine et de l’ATP : pompe Na⁺/K⁺.'],
    ['d', 'Endocytose, exocytose', 'Entrée ou sortie de grosses particules dans des vésicules.'],
  ],
  exemples: [
    X('Calculer une pression osmotique', T`Des cellules d’oignon sont en plasmolyse limite dans une solution de saccharose à 0,30 mol/L, à 27 °C. Calculer la pression osmotique de leur vacuole.`,
      T`À la plasmolyse limite, le milieu et la vacuole ont la même pression osmotique. ¶ $T = 27 + 273 = 300$ K et $i = 1$. ¶ $\Pi = 0{,}082 \times 300 \times 1 \times 0{,}30 = 7{,}38$ atm.`,
      'La pression osmotique de la vacuole est environ 7,4 atmosphères.'),
    X('Le sérum physiologique', T`Montrer que la solution de NaCl à 9 g/L et la solution de glucose à 55,4 g/L sont isotoniques. (NaCl : 58,5 g/mol ; glucose : 180 g/mol)`,
      T`NaCl : $C = \dfrac{9}{58{,}5} \approx 0{,}154$ mol/L et $i = 2$ : $i\,C \approx 0{,}308$. ¶ Glucose : $C = \dfrac{55{,}4}{180} \approx 0{,}308$ mol/L et $i = 1$. ¶ Le produit $i\,C$ est le même, donc la pression osmotique aussi.`,
      'Les deux solutions sont isotoniques entre elles, et au plasma.'),
    X('Reconnaître un transport', T`Une algue marine contient 0,50 mol/L de K⁺, l’eau de mer 0,010 mol/L. Quand on bloque sa respiration, K⁺ sort lentement. Quel est le mode d’entrée de K⁺ ?`,
      T`K⁺ entre dans la cellule alors qu’il y est 50 fois plus concentré : c’est contre le gradient. ¶ Il faut de l’énergie : sans respiration, l’accumulation cesse. ¶ K⁺ sort alors par diffusion, dans le sens du gradient.`,
      'K⁺ entre par transport actif.'),
  ],
  exercices: [
    C(1, 'Une cellule végétale placée dans l’eau distillée devient :', 'plasmolysée ¶ turgescente ¶ isotonique ¶ éclatée', 1, 'L’eau entre dans la vacuole ; la paroi empêche l’éclatement.'),
    C(1, 'L’osmose est un déplacement :', 'de sucre ¶ d’eau ¶ d’ions ¶ de protéines', 1, 'Elle ne concerne que le solvant.'),
    C(1, 'Le transport actif se distingue des autres car il :', 'est rapide ¶ consomme de l’ATP ¶ ne concerne que l’eau ¶ suit le gradient', 1, 'Il travaille contre le gradient.'),
    N(1, 'Convertir 37 °C en kelvins.', 310, T`$37 + 273 = 310$ K.`, { unite: 'K', calc: () => 37 + 273 }),
    C(1, 'Un globule blanc qui avale une bactérie réalise :', 'une exocytose ¶ une phagocytose ¶ une osmose ¶ une diffusion', 1, 'C’est une endocytose de particule solide.'),
    N(2, 'Calculer, en atmosphères, la pression osmotique d’une solution de glucose à 0,20 mol/L à 27 °C (R = 0,082).', 4.92, T`$\Pi = 0{,}082 \times 300 \times 0{,}20 = 4{,}92$ atm.`, { unite: 'atm', tol: 0.01, calc: () => 0.082 * 300 * 0.2 }),
    N(2, 'Calculer, en atmosphères et à 37 °C, la pression osmotique d’une solution de NaCl à 0,15 mol/L (i = 2). Arrondir au dixième.', 7.6, T`$\Pi = 0{,}082 \times 310 \times 2 \times 0{,}15 \approx 7{,}6$ atm.`, { unite: 'atm', tol: 0.05, calc: () => 0.082 * 310 * 2 * 0.15 }),
    L(2, T`On découpe quatre bâtonnets de pomme de terre de 50 mm et on les plonge 2 h dans des solutions de saccharose.

| Concentration (mol/L) | 0 | 0,2 | 0,4 | 0,6 |
|---|---|---|---|---|
| Longueur finale (mm) | 54 | 52 | 48 | 46 |

1. Expliquer l’allongement dans l’eau et le raccourcissement à 0,6 mol/L.
2. Estimer la concentration isotonique.
3. Calculer la pression osmotique correspondante à 27 °C.`,
      T`Dans l’eau (hypotonique), l’eau **entre** dans les cellules, qui gonflent ; à 0,6 mol/L (hypertonique), l’eau **sort**. ¶ La longueur ne change pas entre 0,2 et 0,4 mol/L : environ **0,3 mol/L**. ¶ $\Pi = 0{,}082 \times 300 \times 0{,}3 \approx$ **7,4 atm**.`),
    L(2, T`Expliquer chaque fait à l’aide de l’osmose :

a) une salade assaisonnée avec du sel devient molle ; b) le poisson salé se conserve ; c) des haricots secs gonflent dans l’eau ; d) boire de l’eau de mer donne encore plus soif.`,
      T`a) Le sel crée un milieu **hypertonique** : l’eau sort des cellules, qui perdent leur turgescence. ¶ b) L’eau sort de la chair et des **microbes**, qui ne peuvent plus se multiplier. ¶ c) L’eau entre dans les cellules des graines, très concentrées. ¶ d) L’eau de mer est plus concentrée que le sang : elle fait sortir l’eau des cellules, et les reins perdent encore de l’eau pour éliminer le sel.`),
    L(2, T`On mesure la vitesse d’entrée du glucose dans des globules rouges.

| Glucose extérieur (mmol/L) | 1 | 2 | 5 | 10 | 20 |
|---|---|---|---|---|---|
| Vitesse (unités) | 25 | 40 | 62 | 75 | 80 |

1. Décrire l’évolution de la vitesse.
2. Une diffusion simple donnerait-elle ce résultat ? Expliquer.
3. Un poison de la respiration ne change rien aux résultats. Conclure sur le mode de transport.`,
      T`Elle augmente vite, puis de moins en moins : elle tend vers un **maximum**. ¶ Non : par diffusion simple, la vitesse serait **proportionnelle** à la différence de concentration. Le plafond montre que des **transporteurs** sont saturés. ¶ Pas besoin d’énergie : c’est une **diffusion facilitée**.`),
    N(3, 'Des globules rouges ont une pression osmotique interne de 7,63 atm à 37 °C. Quelle masse de glucose (180 g/mol), en grammes, faut-il dissoudre pour obtenir 1 L de solution isotonique ? Arrondir à l’unité.', 54, T`$C = \dfrac{7{,}63}{0{,}082 \times 310} \approx 0{,}300$ mol/L. ¶ $m = 0{,}300 \times 180 \approx 54$ g.`, { unite: 'g', tol: 0.5, calc: () => (7.63 / (0.082 * 310)) * 180 }),
    L(3, T`**Une erreur de perfusion.** Trois lots de globules rouges sont placés dans : A, eau distillée ; B, NaCl à 9 g/L ; C, NaCl à 30 g/L. Dans un quatrième lot D, on utilise une solution d’urée de même pression osmotique que le plasma : les globules éclatent au bout de quelques minutes.

1. Décrire et expliquer l’état des globules en A, B et C.
2. L’urée traverse facilement la membrane. Expliquer le résultat de D.
3. Que doit-on vérifier, en plus de la pression osmotique, avant d’injecter une solution ?`,
      T`A : l’eau entre, les globules éclatent (**hémolyse**) ; B : milieu **isotonique**, ils gardent leur forme ; C : milieu hypertonique, l’eau sort et ils se **ratatinent**. ¶ L’urée **entre** par diffusion : l’intérieur devient plus concentré que l’extérieur, l’eau suit par osmose et le globule éclate. ¶ Il faut que la substance dissoute **ne traverse pas** librement la membrane (ou lentement), et que la solution soit stérile et sans danger.`),
  ],
  questions: [
    V('Pourquoi une cellule végétale n’éclate-t-elle pas dans l’eau pure ?', 'Sa paroi de cellulose, rigide, s’oppose au gonflement de la vacuole.'),
    V('Pourquoi une plante fanée se redresse-t-elle après l’arrosage ?', 'L’eau entre dans les cellules par osmose ; elles redeviennent turgescentes et raidissent les tiges et les feuilles.'),
    V('Quelle différence y a-t-il entre diffusion et osmose ?', 'La diffusion est le déplacement de la substance dissoute vers le milieu le moins concentré ; l’osmose est le déplacement de l’eau vers le milieu le plus concentré.'),
    V('Pourquoi le transport du glucose par diffusion facilitée est-il limité ?', 'Le nombre de transporteurs est fixe : quand tous sont occupés, la vitesse ne peut plus augmenter.'),
  ],
  quiz: [
    Q('Un milieu hypertonique est :', 'plus concentré que la cellule ¶ moins concentré ¶ de même concentration ¶ sans substance dissoute', 0, 'L’eau sort alors de la cellule.'),
    Q('Dans la formule de la pression osmotique, T est exprimée :', 'en degrés Celsius ¶ en kelvins ¶ en heures ¶ en atmosphères', 1, 'T = θ + 273.'),
    Q('Le dioxygène entre dans la cellule par :', 'transport actif ¶ diffusion simple ¶ endocytose ¶ osmose', 1, 'Petite molécule qui traverse les lipides.'),
    Q('La pompe Na⁺/K⁺ :', 'fait entrer Na⁺ ¶ fait sortir Na⁺ et entrer K⁺ ¶ laisse passer l’eau ¶ ne consomme pas d’énergie', 1, '3 Na⁺ sortent, 2 K⁺ entrent.'),
    Q('Un globule rouge dans l’eau distillée :', 'se plasmolyse ¶ éclate ¶ ne change pas ¶ se divise', 1, 'Il n’a pas de paroi : c’est l’hémolyse.'),
    Q('Une cellule libère une hormone par :', 'phagocytose ¶ exocytose ¶ osmose ¶ diffusion simple', 1, 'Une vésicule fusionne avec la membrane.'),
  ],
  controles: [
    ['NaCl et glucose', () => [(9 / 58.5) * 2, 55.4 / 180, 0.001]],
  ],
});
