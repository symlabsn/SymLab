// Chimie Première S, C11 : oxydoréduction par voie sèche. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-1ere-s:C11', {
  source: chimie('chapitre sur l’oxydoréduction par voie sèche et la corrosion'),
  objectifs: T`
Interpréter la combustion d’un métal comme un transfert d’électrons.
Calculer un nombre d’oxydation et l’utiliser pour reconnaître une réaction d’oxydoréduction.
Expliquer le principe de la fabrication de la fonte et de l’acier.
Expliquer la corrosion du fer et comparer les moyens de protection.`,
  prerequis: T`
Oxydant, réducteur, potentiels standards (chapitres C6 à C8).
Combustions et bilans de matière.`,
  cours: T`
## 1. L’oxydation d’un métal par le dioxygène
**Expérience.** Un morceau de sodium chauffé brûle dans le dioxygène sec avec une flamme jaune. Il se forme un solide blanc, l’oxyde de sodium Na₂O, constitué d’ions Na⁺ et O²⁻.

(Na → Na⁺ + e⁻) × 4 et O₂ + 4e⁻ → 2O²⁻ donnent :

$$4\,\text{Na} + \text{O}_2 \rightarrow 2\,\text{Na}_2\text{O}$$

Le sodium cède des électrons au dioxygène : c’est une oxydoréduction **par voie sèche**, sans eau. Beaucoup d’autres métaux réagissent de la même façon :

- $2\,\text{Mg} + \text{O}_2 \rightarrow 2\,\text{MgO}$ (lumière blanche éblouissante) ;
- $4\,\text{Al} + 3\,\text{O}_2 \rightarrow 2\,\text{Al}_2\text{O}_3$ ;
- $3\,\text{Fe} + 2\,\text{O}_2 \rightarrow \text{Fe}_3\text{O}_4$ (oxyde magnétique).

Le dichlore et le soufre sont aussi des oxydants : $2\,\text{Fe} + 3\,\text{Cl}_2 \rightarrow 2\,\text{FeCl}_3$ ; $\text{Fe} + \text{S} \rightarrow \text{FeS}$.

## 2. Le nombre d’oxydation
Dans la réaction C + O₂ → CO₂, il n’y a pas d’ions : peut-on encore parler d’oxydoréduction ? On utilise une charge **fictive**, le **nombre d’oxydation** (n.o.), noté en chiffres romains.

**Règles**

1. Le n.o. d’un élément dans un corps **simple** est **0** : Fe, O₂, Cl₂.
2. Le n.o. d’un ion d’un seul atome est sa **charge** : +II pour Cu²⁺, −I pour Cl⁻.
3. Dans un composé, le n.o. de l’**oxygène** est en général **−II** (−I dans H₂O₂) et celui de l’**hydrogène** **+I**.
4. La **somme** des n.o. vaut 0 pour une molécule, et la charge pour un ion.

Exemples : dans CO₂, le carbone est à **+IV** ; dans Fe₂O₃, le fer est à **+III** ; dans MnO₄⁻, le manganèse est à **+VII**, car $7 - 4 \times 2 = -1$.

**Critère.** Une réaction est une **oxydoréduction** si des n.o. changent. L’élément dont le n.o. **augmente** est **oxydé** ; celui dont le n.o. **diminue** est **réduit**.

[[axe]]

Dans C + O₂ → CO₂ : C passe de 0 à +IV, il est oxydé ; O passe de 0 à −II, il est réduit.

## 3. Extraire un métal de son oxyde
Dans la nature, les métaux sont le plus souvent à l’état d’**oxydes** : hématite Fe₂O₃ (minerai de la Falémé, au Sénégal oriental), bauxite (alumine Al₂O₃). Il faut les **réduire**.

**Le haut fourneau.** On charge en haut du minerai et du coke (carbone presque pur) ; on souffle de l’air chaud en bas.

[[fourneau]]

1. Le coke brûle : C + O₂ → CO₂, puis CO₂ + C → 2CO.
2. Le **monoxyde de carbone** réduit l’oxyde de fer :

$$\text{Fe}_2\text{O}_3 + 3\,\text{CO} \rightarrow 2\,\text{Fe} + 3\,\text{CO}_2$$

3. On recueille de la **fonte** liquide, alliage de fer et de 3 à 5 % de carbone. En brûlant une partie de ce carbone, on obtient l’**acier** (moins de 2 % de carbone), plus résistant et moins cassant.

**Aluminothermie.** L’aluminium est un réducteur plus fort que le fer : il peut réduire l’oxyde de fer en dégageant une très grande chaleur, ce qui sert à souder des rails. Cette opération est réservée aux professionnels.

$$2\,\text{Al} + \text{Fe}_2\text{O}_3 \rightarrow \text{Al}_2\text{O}_3 + 2\,\text{Fe}$$

## 4. La corrosion
**Définition.** La **corrosion** est l’attaque d’un métal par son environnement : air, eau, sel.

- L’**or** et le **platine** ne se corrodent pas.
- L’**aluminium** et le **zinc** se couvrent d’une couche d’oxyde **imperméable** qui arrête l’attaque.
- Le **fer** rouille : la rouille est **poreuse**, l’attaque continue jusqu’à la destruction de la pièce.

**Conditions** : il faut à la fois du **dioxygène** et de l’**eau**. Le **sel** accélère la corrosion : au bord de la mer, à Saint-Louis ou sur la Petite Côte, les grilles rouillent très vite.

$$4\,\text{Fe} + 3\,\text{O}_2 + 2n\,\text{H}_2\text{O} \rightarrow 2\,(\text{Fe}_2\text{O}_3, n\,\text{H}_2\text{O})$$

**Corrosion électrochimique.** Quand deux métaux se touchent dans une solution ionique, ils forment une petite pile. Le métal **le plus réducteur** est oxydé et disparaît ; l’autre est protégé. Un clou de fer en contact avec du **cuivre** rouille plus vite ; en contact avec du **zinc**, il est protégé.

[[zinc]]

## 5. Protéger le fer
| Méthode | Principe | Exemple |
|---|---|---|
| Peinture, vernis, plastique | isoler le fer de l’air et de l’eau | portails, voitures |
| Galvanisation (couche de zinc) | isole, puis se sacrifie si elle est rayée | tôles de toiture |
| Étamage (couche d’étain) | isole seulement | boîtes de conserve en fer-blanc |
| Alliage | chrome et nickel dans l’acier inoxydable | couverts, marmites |
| Protection cathodique | bloc de zinc ou de magnésium relié à la pièce et sacrifié | coques de navire, conduites enterrées |

**Attention** : l’étain est **moins** réducteur que le fer. Si la couche d’étain d’une boîte est rayée, le fer rouille encore plus vite. On ne consomme pas le contenu d’une boîte rouillée ou gonflée.

## 6. Erreurs fréquentes
- Dire que la rouille protège le fer : c’est faux, elle est poreuse.
- Oublier de multiplier le n.o. par le nombre d’atomes.
- Croire qu’une oxydation exige toujours du dioxygène : le dichlore et le soufre oxydent aussi.`,
  figures: {
    axe: { titre: 'Nombre d’oxydation : quand il augmente, l’élément est oxydé ; quand il diminue, il est réduit.', vue: [-3.2, 5.6, -1.4, 1.8], l: 470, objets: [['vec', -2.8, 0, 5.4, 0, '', { c: 'n', e: 1.8 }], ...[[-2, '−II'], [-1, '−I'], [0, '0'], [1, '+I'], [2, '+II'], [3, '+III'], [4, '+IV']].flatMap(([x, t]) => [['seg', x, -0.08, x, 0.08], ['txt', x, -0.36, t, { s: 13 }]]), ['vec', 0, 0.55, 4, 0.55, 'oxydation du carbone', { c: 'r', dy: -12 }], ['vec', 0, -0.8, -2, -0.8, 'réduction de l’oxygène', { c: 'b', dy: 22 }]] },
    fourneau: { titre: 'Principe du haut fourneau.', vue: [-1, 14, -0.4, 9.6], l: 420, h: 330, objets: [['poly', [[4, 8.6], [3, 3.4], [3.6, 2.2], [3.6, 0.4], [7.4, 0.4], [7.4, 2.2], [8, 3.4], [7, 8.6]], { f: '#fde7c8', c: 'n', e: 2.2, ouvert: true }], ['rect', 3.7, 0.5, 3.6, 0.8, { f: 'r', c: 'r' }], ['rect', 3.7, 1.35, 3.6, 0.5, { f: 'j', c: 'o' }], ['vec', 5.5, 9.5, 5.5, 8.2, '', { c: 'n', e: 2.2 }], ['txt', 5.9, 9.2, 'minerai Fe_2O_3 + coke', { a: 'start', s: 13 }], ['vec', 1.4, 2.7, 3.2, 2.7, '', { c: 'b', e: 2.4 }], ['txt', 0.8, 3.3, 'air chaud', { c: 'b', s: 13 }], ['txt', 5.5, 6.6, 'Fe_2O_3 + CO', { s: 12 }], ['txt', 5.5, 5.9, '→ Fe + CO_2', { s: 12 }], ['txt', 5.5, 3.6, 'C + O_2 → CO_2', { s: 12 }], ['txt', 5.5, 4.3, 'CO_2 + C → CO', { s: 12 }], ['vec', 7.4, 1.6, 9, 1.6, '', { c: 'o', e: 2 }], ['txt', 9.2, 1.7, 'laitier (impuretés)', { a: 'start', s: 13, c: 'o' }], ['vec', 7.4, 0.8, 9, 0.8, '', { c: 'r', e: 2 }], ['txt', 9.2, 0.7, 'fonte liquide', { a: 'start', s: 13, c: 'r' }]] },
    zinc: { titre: 'Un métal plus réducteur que le fer (zinc) se sacrifie ; un métal moins réducteur (cuivre) fait rouiller le fer plus vite.', vue: [0, 15, -0.4, 4.4], l: 470, objets: [['rect', 0.6, 1, 5.8, 1.1, { f: '#cbd5e1', c: 'n' }], ['txt', 2.2, 1.55, 'fer', { s: 14 }], ['rect', 4, 2.1, 1.4, 0.7, { f: '#7dd3fc', c: 'n' }], ['txt', 4.7, 2.45, 'Zn', { s: 13 }], ['vec', 4.7, 2.9, 4.7, 3.9, 'Zn^{2+}', { c: 'b', dx: 22 }], ['txt', 3.5, 0.2, 'le zinc est oxydé, le fer est protégé', { s: 12, c: 'v' }], ['rect', 8.4, 1, 5.8, 1.1, { f: '#cbd5e1', c: 'n' }], ['txt', 13, 1.55, 'fer', { s: 14 }], ['rect', 11, 2.1, 1.4, 0.7, { f: '#d98a55', c: 'n' }], ['txt', 11.7, 2.45, 'Cu', { s: 13 }], ['vec', 9.7, 2.2, 9.7, 3.4, 'Fe^{2+}', { c: 'r', dx: -22 }], ['txt', 11.3, 0.2, 'le fer est oxydé : il rouille vite', { s: 12, c: 'r' }]] },
  },
  essentiel: [
    ['d', 'Voie sèche', 'Oxydoréduction sans eau : combustion d’un métal, réduction d’un oxyde.'],
    ['d', 'Nombre d’oxydation', 'Charge réelle ou fictive : 0 dans un corps simple, −II pour O, +I pour H ; la somme donne la charge.'],
    ['p', 'Critère', 'N.o. qui augmente : oxydation ; n.o. qui diminue : réduction.'],
    ['f', 'Haut fourneau', T`$\text{Fe}_2\text{O}_3 + 3\,\text{CO} \rightarrow 2\,\text{Fe} + 3\,\text{CO}_2$.`],
    ['p', 'Corrosion', 'La rouille exige du dioxygène et de l’eau ; elle est poreuse et ne protège pas le fer.'],
    ['m', 'Protections', 'Isoler, recouvrir de zinc ou d’étain, allier, sacrifier un métal plus réducteur.'],
  ],
  exemples: [
    X('Calculer des nombres d’oxydation', T`Déterminer le n.o. du soufre dans H₂S, SO₂, SO₄²⁻ et S₈.`,
      T`H₂S : $2 \times 1 + x = 0$ donc $x = -2$. ¶ SO₂ : $x - 2 \times 2 = 0$ donc $x = 4$. ¶ SO₄²⁻ : $x - 4 \times 2 = -2$ donc $x = 6$. ¶ S₈ est un corps simple : 0.`,
      '−II, +IV, +VI et 0.'),
    X('Reconnaître une oxydoréduction', T`Ces réactions sont-elles des oxydoréductions ? a) CuO + H₂ → Cu + H₂O ; b) CaCO₃ → CaO + CO₂.`,
      T`a) Cu passe de +II à 0 : il est réduit. H passe de 0 à +I : il est oxydé. C’est une oxydoréduction ; H₂ est le réducteur. ¶ b) Ca reste à +II, C à +IV, O à −II : aucun n.o. ne change.`,
      'a) oui ; b) non.'),
    X('Produire du fer', T`Quelle masse de fer peut-on obtenir avec 1,0 tonne de minerai contenant 80 % d’oxyde Fe₂O₃ ? (Fe : 56 ; O : 16 g/mol)`,
      T`Masse d’oxyde : 800 kg. ¶ $M(\text{Fe}_2\text{O}_3) = 2 \times 56 + 3 \times 16 = 160$ g/mol, dont 112 g de fer. ¶ $m(\text{Fe}) = \dfrac{112}{160} \times 800 = 560$ kg.`,
      'On peut obtenir au plus 560 kg de fer.'),
  ],
  exercices: [
    N(1, 'Quel est le nombre d’oxydation du fer dans Fe₂O₃ ? (écrire le nombre sans signe)', 3, T`$2x - 3 \times 2 = 0$ donc $x = 3$ : +III.`, { calc: () => 6 / 2 }),
    C(1, 'Quand le nombre d’oxydation d’un élément augmente, cet élément est :', 'réduit ¶ oxydé ¶ neutre ¶ catalyseur', 1, 'Il cède des électrons, réellement ou fictivement.'),
    C(1, 'Pour que le fer rouille, il faut :', 'du dioxygène seul ¶ de l’eau seule ¶ du dioxygène et de l’eau ¶ du dioxyde de carbone', 2, 'Dans l’air sec ou dans l’eau privée de dioxygène, le fer ne rouille pas.'),
    N(1, 'Quel est le nombre d’oxydation du manganèse dans MnO₂ ? (écrire le nombre sans signe)', 4, T`$x - 2 \times 2 = 0$ donc $x = 4$ : +IV.`, { calc: () => 4 }),
    C(1, 'Dans le haut fourneau, l’oxyde de fer est réduit surtout par :', 'le dioxygène ¶ le monoxyde de carbone ¶ le diazote ¶ l’eau', 1, 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂.'),
    N(2, 'On brûle complètement 2,7 g d’aluminium (27 g/mol) dans le dioxygène. Quelle masse d’alumine Al₂O₃ (102 g/mol) obtient-on, en grammes ?', 5.1, T`$4\,\text{Al} + 3\,\text{O}_2 \rightarrow 2\,\text{Al}_2\text{O}_3$. ¶ $n(\text{Al}) = \dfrac{2{,}7}{27} = 0{,}10$ mol ; $n(\text{Al}_2\text{O}_3) = 0{,}050$ mol. ¶ $m = 0{,}050 \times 102 = 5{,}1$ g.`, { unite: 'g', calc: () => (2.7 / 27 / 2) * 102, tol: 1e-6 }),
    L(2, T`1. Déterminer le n.o. de l’azote dans N₂, NH₃, NO, NO₂ et NO₃⁻.
2. La réaction 2 NO + O₂ → 2 NO₂ est-elle une oxydoréduction ? Quel est l’oxydant ?
3. Même question pour NaOH + HCl → NaCl + H₂O.`,
      T`0 ; −III ; +II ; +IV ; +V. ¶ Oui : N passe de +II à +IV, O (dans O₂) de 0 à −II ; l’oxydant est **O₂**. ¶ Non : aucun n.o. ne change, c’est une réaction acide-base.`),
    L(2, T`On chauffe un mélange d’oxyde de cuivre(II) noir et de carbone. On obtient du cuivre rouge et un gaz qui trouble l’eau de chaux.

1. Écrire l’équation de la réaction.
2. Indiquer l’espèce réduite et l’espèce oxydée.
3. Quelle masse de carbone faut-il pour réduire 15,9 g d’oxyde ? (Cu : 63,5 ; O : 16 ; C : 12 g/mol)`,
      T`$2\,\text{CuO} + \text{C} \rightarrow 2\,\text{Cu} + \text{CO}_2$. ¶ CuO est réduit (Cu : +II → 0) ; C est oxydé (0 → +IV). ¶ $n(\text{CuO}) = \dfrac{15{,}9}{79{,}5} = 0{,}200$ mol ; $n(\text{C}) = 0{,}100$ mol ; $m =$ **1,2 g**.`),
    N(2, 'Une grille contient 11,2 kg de fer. Quelle masse de Fe₂O₃, en kilogrammes, se formerait si tout le fer rouillait (on néglige l’eau de la rouille) ? (Fe : 56 ; Fe₂O₃ : 160 g/mol)', 16, T`112 g de fer donnent 160 g d’oxyde. ¶ $m = \dfrac{160}{112} \times 11{,}2 = 16$ kg.`, { unite: 'kg', calc: () => (160 / 112) * 11.2, tol: 1e-6 }),
    L(2, T`Un plombier relie directement un tuyau de cuivre à un tuyau d’acier (fer) dans une installation d’eau.

1. Quel métal sera corrodé ? Justifier avec les potentiels (Cu²⁺/Cu : 0,34 V ; Fe²⁺/Fe : −0,44 V).
2. Écrire la demi-équation correspondante.
3. Proposer une solution.`,
      T`Le **fer** : c’est le réducteur le plus fort ; en contact avec le cuivre dans l’eau, il forme une pile dont il est le pôle négatif. ¶ Fe → Fe²⁺ + 2e⁻. ¶ Placer un raccord **isolant** (plastique) entre les deux tuyaux, ou utiliser un seul métal.`),
    N(3, 'Pour protéger la coque d’une pirogue métallique, on fixe un bloc de zinc de 1,30 kg. Le courant de protection est de 0,10 A. Au bout de combien de jours le bloc est-il entièrement consommé ? (Zn : 65 g/mol ; F = 96 500 C/mol). Arrondir à l’unité.', 447, T`$n(\text{Zn}) = \dfrac{1300}{65} = 20$ mol ; $n(e^-) = 40$ mol ; $Q = 40 \times 96500 = 3860000$ C. ¶ $t = \dfrac{3860000}{0{,}10} = 38600000$ s, soit $\dfrac{38600000}{86400} \approx 447$ jours.`, { unite: 'jours', tol: 1, calc: () => 38600000 / 86400 }),
    L(3, T`**Problème : du minerai à l’acier.** Une usine traite chaque jour 5 000 tonnes de minerai contenant 72 % de Fe₂O₃. Le rendement de l’extraction est 95 %. La fonte obtenue contient 96 % de fer. (Fe : 56 ; O : 16 ; C : 12 g/mol)

1. Calculer la masse de fer, puis de fonte, produite par jour.
2. Écrire l’équation de réduction par CO et calculer la masse de CO₂ rejetée par tonne de fer.
3. On peut aussi réduire le minerai par le dihydrogène. Écrire l’équation. Quel est l’avantage pour le climat ?`,
      T`Oxyde : $0{,}72 \times 5000 = 3600$ t ; fer : $\dfrac{112}{160} \times 3600 \times 0{,}95 =$ **2 394 t** ; fonte : $\dfrac{2394}{0{,}96} \approx$ **2 494 t**. ¶ $\text{Fe}_2\text{O}_3 + 3\,\text{CO} \rightarrow 2\,\text{Fe} + 3\,\text{CO}_2$ : 112 t de fer pour 132 t de CO₂, soit $\dfrac{132}{112} \approx$ **1,18 t** de CO₂ par tonne de fer. ¶ $\text{Fe}_2\text{O}_3 + 3\,\text{H}_2 \rightarrow 2\,\text{Fe} + 3\,\text{H}_2\text{O}$ : il ne se forme que de l’**eau**, à condition que le dihydrogène soit produit sans énergie fossile.`),
  ],
  questions: [
    V('Pourquoi une casserole en aluminium résiste-t-elle bien à l’air ?', 'Elle se couvre d’une fine couche d’alumine imperméable qui protège le métal.'),
    V('Pourquoi les clous rouillent-ils plus vite au bord de la mer ?', 'Le sel dissous dans l’humidité rend l’eau conductrice et accélère la corrosion électrochimique.'),
    V('Quelle différence y a-t-il entre la fonte et l’acier ?', 'La fonte contient plus de 2 % de carbone et est cassante ; l’acier en contient moins et est plus résistant.'),
    V('Pourquoi une tôle galvanisée rayée ne rouille-t-elle pas tout de suite ?', 'Le zinc, plus réducteur que le fer, est oxydé à sa place.'),
  ],
  quiz: [
    Q('Le nombre d’oxydation de l’oxygène dans CO₂ est :', '0 ¶ −I ¶ −II ¶ +II', 2, 'C’est la règle générale pour l’oxygène combiné.'),
    Q('Dans 2 Mg + O₂ → 2 MgO, le réducteur est :', 'Mg ¶ O₂ ¶ MgO ¶ O²⁻', 0, 'Mg cède deux électrons.'),
    Q('La rouille est :', 'imperméable ¶ poreuse ¶ un métal ¶ un alliage', 1, 'Elle laisse passer l’air et l’eau.'),
    Q('Galvaniser une tôle, c’est la recouvrir :', 'd’étain ¶ de zinc ¶ de cuivre ¶ de peinture', 1, 'Le zinc protège même s’il est rayé.'),
    Q('La fonte est un alliage de fer et de :', 'cuivre ¶ carbone ¶ zinc ¶ chrome', 1, 'Entre 3 et 5 % environ.'),
    Q('Un métal qui accélère la rouille du fer à son contact est :', 'le zinc ¶ le magnésium ¶ le cuivre ¶ l’aluminium', 2, 'Le cuivre est moins réducteur que le fer.'),
  ],
  controles: [
    ['fer', () => [(112 / 160) * 3600 * 0.95, 2394, 0.5]],
  ],
});
