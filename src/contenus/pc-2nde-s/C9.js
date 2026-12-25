// Chimie Seconde S, C9 : notion de pH, indicateurs colorés. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { PROGRAMME } from './C6.js';

export default chapitre('pc-2nde-s:C9', {
  source: PROGRAMME('C9'),
  objectifs: T`
Définir une solution neutre, acide ou basique à partir des concentrations en ions hydronium et hydroxyde.
Relier le pH à la concentration en ions hydronium.
Mesurer un pH avec du papier indicateur ou un pH-mètre.
Utiliser les zones de virage des principaux indicateurs colorés.
Prévoir l’effet d’une dilution sur le pH d’un acide fort ou d’une base forte.`,
  prerequis: T`
Puissances de dix.
Solution acide (chapitre C7) et solution basique (chapitre C8).
Dilution (chapitre C6).`,
  cours: T`
## 1. L’eau pure contient des ions
L’eau pure conduit très légèrement le courant : elle contient quelques ions. Deux molécules d’eau échangent parfois un proton. C’est l’**autoprotolyse** de l’eau :

$$2\,\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{OH}^-$$

La double flèche indique que la réaction est **limitée** et se fait dans les deux sens. À 25 °C, l’eau pure contient :

$$[\text{H}_3\text{O}^+] = [\text{OH}^-] = 10^{-7}\ \text{mol/L}$$

Dans **toute** solution aqueuse diluée, à 25 °C, le produit de ces deux concentrations est constant. C’est le **produit ionique** de l’eau :

$$K_e = [\text{H}_3\text{O}^+] \times [\text{OH}^-] = 10^{-14}$$

Si l’une des concentrations augmente, l’autre diminue.

## 2. Solution neutre, acide ou basique
- **Neutre** : $[\text{H}_3\text{O}^+] = [\text{OH}^-]$.
- **Acide** : $[\text{H}_3\text{O}^+] > [\text{OH}^-]$, donc $[\text{H}_3\text{O}^+] > 10^{-7}$ mol/L à 25 °C.
- **Basique** : $[\text{H}_3\text{O}^+] < [\text{OH}^-]$, donc $[\text{H}_3\text{O}^+] < 10^{-7}$ mol/L à 25 °C.

## 3. Le pH
Les concentrations en ions hydronium varient de 1 mol/L à $10^{-14}$ mol/L. Pour manier des nombres simples, on utilise le **pH**, un nombre sans unité défini par :

$$[\text{H}_3\text{O}^+] = 10^{-\text{pH}}\ \text{mol/L}$$

Si $[\text{H}_3\text{O}^+] = 10^{-3}$ mol/L, alors pH = 3. À 25 °C :

[[echelle]]

- **pH < 7** : solution acide ; **pH = 7** : solution neutre ; **pH > 7** : solution basique.
- Quand le pH **diminue d’une unité**, la concentration en ions hydronium est **multipliée par 10**.

Quand la concentration n’est pas une puissance de dix, la touche « log » de la calculatrice donne $\text{pH} = -\log[\text{H}_3\text{O}^+]$, et la touche « $10^x$ » fait l’opération inverse.

## 4. Mesurer un pH
**Papier indicateur (papier pH).** On dépose une goutte de solution sur le papier avec un agitateur propre, puis on compare la couleur à l’échelle de la boîte. Précision : environ une unité.

**pH-mètre.** On l’**étalonne** avec des solutions tampons de pH connu, on rince la sonde à l’eau distillée, on l’essuie, puis on la plonge dans la solution. Précision : environ 0,1 unité ou mieux.

## 5. Les indicateurs colorés
Un **indicateur coloré** est une substance dont la couleur dépend du pH. Entre ses deux couleurs, il existe une **zone de virage**, où la teinte est intermédiaire (**teinte sensible**).

| Indicateur | Couleur acide | Zone de virage | Couleur basique |
|---|---|---|---|
| Hélianthine | rouge | 3,1 à 4,4 | jaune |
| Bleu de bromothymol (BBT) | jaune | 6,0 à 7,6 (vert) | bleu |
| Phénolphtaléine | incolore | 8,2 à 10 | rose |

[[indicateurs]]

**Attention.** « Acide » et « basique » dans ce tableau veulent dire « au-dessous » et « au-dessus » de la zone de virage. L’hélianthine est jaune dans une solution de pH 5, qui est pourtant acide.

**Un indicateur local : le bissap.** Le jus de fleurs d’hibiscus rouge contient des pigments sensibles au pH : il est rouge en milieu acide et devient verdâtre en milieu basique. On peut en faire un indicateur de laboratoire.

## 6. pH et dilution
Pour un **acide fort** (acide chlorhydrique) de concentration $C$ comprise entre $10^{-6}$ et $10^{-1}$ mol/L, la réaction avec l’eau est totale : $[\text{H}_3\text{O}^+] = C$. Donc si $C = 10^{-n}$ mol/L, **pH = n**.

Pour une **base forte** (soude) de concentration $C = 10^{-n}$ mol/L : $[\text{OH}^-] = 10^{-n}$, donc $[\text{H}_3\text{O}^+] = \dfrac{10^{-14}}{10^{-n}}$ et **pH = 14 − n**.

**Effet d’une dilution par 10.** Le pH d’un acide fort **augmente d’une unité** ; celui d’une base forte **diminue d’une unité**. Dans les deux cas, il se rapproche de 7, sans jamais le dépasser.

## 7. Le pH dans la vie
- **Sols** : beaucoup de cultures préfèrent un pH de 6 à 7. Les sols acides de Casamance (parfois au-dessous de 4 dans les bas-fonds à mangrove asséchés) sont corrigés avec de la chaux ou de la coquille d’huître broyée.
- **Corps humain** : le sang a un pH de 7,4, l’estomac un pH de 1,5 à 3.
- **Eau de boisson** : le pH recommandé est compris entre 6,5 et 8,5.
- **Cosmétiques** : la peau a un pH proche de 5,5.

## 8. Erreurs fréquentes
- Croire que plus le pH est grand, plus la solution est acide : c’est l’inverse.
- Dire qu’un pH de 4 est « deux fois moins acide » qu’un pH de 2 : la concentration en ions hydronium est **100 fois** plus faible.
- Donner une unité au pH.
- Dire qu’en diluant beaucoup un acide on obtient une base.`,
  figures: {
    echelle: { titre: 'Échelle de pH à 25 °C et quelques exemples (valeurs moyennes).', vue: [-1.4, 15, -4.4, 3.2], l: 520, objets: [['rect', 0, 0, 7, 0.9, { f: 'r', c: null }], ['rect', 7, 0, 7, 0.9, { f: 'b', c: null }], ['rect', 6.7, 0, 0.6, 0.9, { f: 'v', c: null }], ['seg', 0, 0, 14, 0, { e: 1.6 }], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].flatMap((i) => [['seg', i, 0, i, 0.9, { e: 1 }], ['txt', i, -0.75, `${i}`, { s: 11 }]]), ['txt', 3, 1.5, 'de plus en plus acide', { c: 'r', s: 12 }], ['vec', 6.2, 2.4, 0.6, 2.4, '', { c: 'r' }], ['txt', 11, 1.5, 'de plus en plus basique', { c: 'b', s: 12 }], ['vec', 7.8, 2.4, 13.4, 2.4, '', { c: 'b' }], ['txt', 2, -1.9, 'suc gastrique', { s: 11 }], ['txt', 3, -2.9, 'vinaigre', { s: 11 }], ['txt', 5, -1.9, 'peau', { s: 11 }], ['txt', 7.4, -1.9, 'sang', { s: 11 }], ['txt', 7, -2.9, 'eau pure', { s: 11 }], ['txt', 8.6, -3.9, 'eau de mer', { s: 11 }], ['txt', 10.3, -2.4, 'eau de savon', { s: 11 }], ['txt', 13, -1.9, 'soude', { s: 11 }]] },
    indicateurs: { titre: 'Zones de virage : la partie violette marque les teintes intermédiaires.', vue: [-3.4, 15, -1.3, 4.6], l: 520, objets: [['txt', -0.2, 3.35, 'hélianthine', { a: 'end', s: 12 }], ['rect', 0, 3, 3.1, 0.8, { f: 'r', nom: 'rouge', s: 11 }], ['rect', 3.1, 3, 1.3, 0.8, { f: 'm' }], ['rect', 4.4, 3, 9.6, 0.8, { f: 'j', nom: 'jaune', s: 11 }], ['txt', -0.2, 1.85, 'BBT', { a: 'end', s: 12 }], ['rect', 0, 1.5, 6, 0.8, { f: 'j', nom: 'jaune', s: 11 }], ['rect', 6, 1.5, 1.6, 0.8, { f: 'v', nom: 'vert', s: 11 }], ['rect', 7.6, 1.5, 6.4, 0.8, { f: 'b', nom: 'bleu', s: 11 }], ['txt', -0.2, 0.35, 'phénolphtaléine', { a: 'end', s: 12 }], ['rect', 0, 0, 8.2, 0.8, { f: 'w', nom: 'incolore', s: 11 }], ['rect', 8.2, 0, 1.8, 0.8, { f: 'm' }], ['rect', 10, 0, 4, 0.8, { f: 'r', nom: 'rose', s: 11 }], ...[0, 2, 4, 6, 8, 10, 12, 14].map((i) => ['txt', i, -0.85, `${i}`, { s: 11 }]), ['txt', 14.6, -0.85, 'pH', { s: 12 }]] },
  },
  essentiel: [
    ['f', 'Définition du pH', T`$[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$ mol/L.`],
    ['p', 'Produit ionique', T`À 25 °C : $[\text{H}_3\text{O}^+] \times [\text{OH}^-] = 10^{-14}$.`],
    ['r', 'Échelle', 'pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique (à 25 °C).'],
    ['f', 'Solutions fortes', T`Acide fort à $10^{-n}$ mol/L : pH = n. Base forte à $10^{-n}$ mol/L : pH = 14 − n.`],
    ['d', 'Zone de virage', 'Intervalle de pH dans lequel un indicateur coloré passe d’une couleur à l’autre.'],
  ],
  exemples: [
    X('Du pH aux concentrations', T`Une eau de source a un pH de 6. Calculer les concentrations en ions hydronium et hydroxyde à 25 °C. Cette eau est-elle acide ?`,
      T`$[\text{H}_3\text{O}^+] = 10^{-6}$ mol/L. ¶ $[\text{OH}^-] = \dfrac{10^{-14}}{10^{-6}} = 10^{-8}$ mol/L. ¶ Les ions hydronium sont 100 fois plus nombreux que les ions hydroxyde.`,
      'L’eau est légèrement acide.'),
    X('pH d’une solution diluée', T`On prélève 5 mL d’acide chlorhydrique à $10^{-1}$ mol/L et on complète à 500 mL avec de l’eau distillée. Quel est le pH avant et après la dilution ?`,
      T`Avant : $[\text{H}_3\text{O}^+] = 10^{-1}$ mol/L, donc pH = 1. ¶ Facteur de dilution : $F = \dfrac{500}{5} = 100$. ¶ Après : $[\text{H}_3\text{O}^+] = \dfrac{10^{-1}}{100} = 10^{-3}$ mol/L.`,
      'Après dilution, le pH est égal à 3.'),
    X('Encadrer un pH avec des indicateurs', T`Une solution donne avec l’hélianthine une couleur jaune et avec le bleu de bromothymol une couleur jaune. Que peut-on dire de son pH ?`,
      T`Hélianthine jaune : le pH est supérieur à 4,4. ¶ BBT jaune : le pH est inférieur à 6,0.`,
      'Le pH est compris entre 4,4 et 6,0 : la solution est acide.'),
  ],
  exercices: [
    C(1, 'Une solution de pH 9 est :', T`acide ¶ neutre ¶ basique ¶ saturée`, 2, 'Son pH est supérieur à 7.'),
    N(1, T`Quel est le pH d’une solution dont la concentration en ions hydronium est $10^{-5}$ mol/L ?`, 5, T`$[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$, donc pH = 5.`, { calc: () => -Math.log10(1e-5), tol: 1e-9 }),
    N(1, T`Quel est le pH d’une solution de soude à $10^{-2}$ mol/L à 25 °C ?`, 12, T`$[\text{H}_3\text{O}^+] = \dfrac{10^{-14}}{10^{-2}} = 10^{-12}$ mol/L, donc pH = 12.`, { calc: () => 14 - 2 }),
    C(1, 'Le bleu de bromothymol est vert dans une solution. Le pH est :', T`compris entre 3,1 et 4,4 ¶ compris entre 6,0 et 7,6 ¶ compris entre 8,2 et 10 ¶ supérieur à 10`, 1, 'C’est la zone de virage du BBT.'),
    C(2, T`Le jus de citron a un pH de 2 et le jus de tomate un pH de 4. La concentration en ions hydronium du jus de citron est :`, T`2 fois plus grande ¶ 20 fois plus grande ¶ 100 fois plus grande ¶ 100 fois plus petite`, 2, T`$\dfrac{10^{-2}}{10^{-4}} = 10^2 = 100$.`),
    N(2, T`On veut préparer un acide de pH 3 à partir de 20 mL d’acide chlorhydrique de pH 1. Quel doit être le volume final, en litres ?`, 2, T`La concentration doit passer de $10^{-1}$ à $10^{-3}$ mol/L : dilution par 100. ¶ $V = 100 \times 20 = 2000$ mL, soit 2 L.`, { unite: 'L', calc: () => (100 * 20) / 1000 }),
    L(2, T`On teste quatre solutions avec trois indicateurs.

| Solution | hélianthine | BBT | phénolphtaléine |
|---|---|---|---|
| A | rouge | jaune | incolore |
| B | jaune | bleu | rose |
| C | jaune | vert | incolore |
| D | jaune | bleu | incolore |

1. Encadrer le pH de chaque solution.
2. Classer les solutions de la plus acide à la plus basique.
3. Laquelle peut être de l’eau pure ? de l’eau de mer ? de la soude ? du vinaigre ?`,
      T`A : pH **inférieur à 3,1**. B : pH **supérieur à 10**. C : pH entre **6,0 et 7,6**. D : pH entre **7,6 et 8,2**. ¶ **A, C, D, B**. ¶ Eau pure : **C** ; eau de mer : **D** ; soude : **B** ; vinaigre : **A**.`),
    N(2, T`Le sang a un pH de 7,4. Avec la calculatrice, calculer sa concentration en ions hydronium, en nanomoles par litre ($1$ nmol $= 10^{-9}$ mol). Arrondir à l’unité.`, 40, T`$[\text{H}_3\text{O}^+] = 10^{-7{,}4} \approx 3{,}98 \times 10^{-8}$ mol/L, soit environ 40 nmol/L.`, { unite: 'nmol/L', tol: 0.5, calc: () => 10 ** -7.4 * 1e9 }),
    L(2, T`**Fabriquer un indicateur au bissap.** On fait infuser des fleurs de bissap dans de l’eau chaude, on filtre, puis on verse quelques gouttes du filtrat dans des tubes de pH connu.

1. Pourquoi faut-il préparer plusieurs tubes de pH connu ?
2. Comment utiliser ensuite cette échelle pour estimer le pH d’une eau de lessive ?
3. Citer une limite de cette méthode par rapport au pH-mètre.`,
      T`Ils constituent une **échelle de teintes** : chaque couleur correspond à un pH connu. ¶ On ajoute le même nombre de gouttes de filtrat dans l’eau de lessive et on **compare** la couleur à celle des tubes. ¶ Le résultat est **peu précis**, dépend de l’œil de l’observateur et de la couleur propre de la solution testée.`),
    L(3, T`On mélange 50 mL d’acide chlorhydrique de pH 2 et 50 mL de soude de pH 12, à 25 °C.

1. Calculer les quantités d’ions $\text{H}_3\text{O}^+$ et $\text{OH}^-$ apportées.
2. Quel est le pH du mélange ?
3. On mélange maintenant 60 mL du même acide avec 40 mL de la même soude. Calculer la concentration en ions hydronium du mélange, puis son pH avec la calculatrice.`,
      T`$[\text{H}_3\text{O}^+] = 10^{-2}$ mol/L et $[\text{OH}^-] = 10^{-2}$ mol/L : dans 50 mL, il y a $5 \times 10^{-4}$ mol de chaque ion. ¶ Ils réagissent entièrement : le mélange est **neutre**, pH = **7**. ¶ Acide : $0{,}06 \times 10^{-2} = 6 \times 10^{-4}$ mol ; base : $4 \times 10^{-4}$ mol. Il reste $2 \times 10^{-4}$ mol d’ions hydronium dans 0,1 L : $[\text{H}_3\text{O}^+] = 2 \times 10^{-3}$ mol/L, donc pH ≈ **2,7**.`),
    L(3, T`**Corriger un sol acide.** L’eau d’un sol de bas-fond a un pH de 4. On veut le ramener à 6.

1. Par combien faut-il diviser la concentration en ions hydronium ?
2. Une parcelle contient 200 m³ d’eau. Combien de moles d’ions hydronium faut-il éliminer ?
3. On utilise de la chaux éteinte $\text{Ca(OH)}_2$ ($M = 74$ g/mol). Écrire sa dissolution. Quelle masse faut-il pour neutraliser ces ions ?
4. En réalité, l’agriculteur doit apporter des centaines de kilogrammes de chaux. Proposer une explication.`,
      T`Par $\dfrac{10^{-4}}{10^{-6}} =$ **100**. ¶ $200\ \text{m}^3 = 2 \times 10^5$ L. $n = (10^{-4} - 10^{-6}) \times 2 \times 10^5 = 19{,}8$ mol, soit environ **20 mol**. ¶ $\text{Ca(OH)}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{OH}^-$ : il faut $\dfrac{19{,}8}{2} = 9{,}9$ mol, soit $9{,}9 \times 74 \approx$ **733 g**. ¶ Le sol retient une **réserve d’acidité** fixée sur l’argile et l’humus : ces ions repassent dans l’eau à mesure qu’on neutralise ceux qui y sont dissous.`),
  ],
  questions: [
    V('Pourquoi rince-t-on la sonde du pH-mètre à l’eau distillée entre deux mesures ?', 'Pour ne pas apporter la solution précédente dans la suivante, ce qui fausserait la mesure.'),
    V('Une solution très diluée d’acide chlorhydrique peut-elle avoir un pH de 8 ?', 'Non. En diluant, on se rapproche du pH de l’eau pure, soit 7 à 25 °C, sans le dépasser.'),
    V('Pourquoi l’eau de pluie est-elle légèrement acide, même sans pollution ?', 'Elle dissout du dioxyde de carbone de l’air, qui donne une solution faiblement acide, de pH voisin de 5,6.'),
    V('Pourquoi utilise-t-on peu d’indicateur dans un dosage ?', 'L’indicateur est lui-même un acide ou une base : une trop grande quantité fausserait le résultat.'),
  ],
  quiz: [
    Q('À 25 °C, le pH d’une solution neutre est égal à :', T`0 ¶ 5 ¶ 7 ¶ 14`, 2, T`$[\text{H}_3\text{O}^+] = 10^{-7}$ mol/L.`),
    Q('Quand la concentration en ions hydronium est multipliée par 10, le pH :', T`augmente d’une unité ¶ diminue d’une unité ¶ est multiplié par 10 ¶ ne change pas`, 1, 'Plus la solution est acide, plus le pH est petit.'),
    Q('La phénolphtaléine est rose dans :', T`le vinaigre ¶ l’eau pure ¶ une solution de soude ¶ le jus de citron`, 2, 'Son domaine rose commence vers pH 10.'),
    Q('Quand on dilue une solution de soude, son pH :', T`augmente ¶ diminue et se rapproche de 7 ¶ devient inférieur à 7 ¶ ne change pas`, 1, 'La concentration en ions hydroxyde diminue.'),
    Q('Pour mesurer un pH au dixième près, on utilise :', T`du papier pH ¶ un pH-mètre étalonné ¶ de l’hélianthine ¶ du BBT`, 1, 'Le papier donne environ une unité près.'),
  ],
  controles: [['pH de 2e-3', () => [-Math.log10(2e-3), 2.7, 0.005]], ['chaux', () => [9.9 * 74, 733, 0.5]]],
});
