// SVT Première S, L9 : la digestion. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { legende, programme } from '../lycee/svt.js';

export default chapitre('svt-1ere-s:L9', {
  source: programme('Première S2', 'thème 3, des aliments aux nutriments : digestion'),
  objectifs: T`
Légender l’appareil digestif et préciser le rôle de chaque organe.
Interpréter des expériences de digestion in vitro.
Définir une enzyme et donner ses propriétés.
Écrire le bilan de la digestion des glucides, des lipides et des protides.`,
  prerequis: T`
Constituants des aliments et tests (leçon L8).
Protéines (leçon L5).`,
  cours: T`
## 1. L’appareil digestif
Un adulte mange chaque jour de grosses molécules, comme l’amidon ou les protéines, qui ne peuvent pas passer dans le sang. La **digestion** les transforme en petites molécules solubles, les **nutriments**.

[[appareil]]

| Organe | Action mécanique | Suc et pH |
|---|---|---|
| Bouche | mastication | salive, pH ≈ 7 |
| Œsophage | mouvements **péristaltiques** | |
| Estomac | brassage, 2 à 4 h | suc gastrique, pH ≈ 2 (acide chlorhydrique) |
| Intestin grêle | brassage, progression | suc pancréatique, suc intestinal et **bile**, pH ≈ 8 |
| Gros intestin | absorption d’eau | bactéries |

Le **foie** produit la **bile**, stockée dans la vésicule biliaire. Elle ne contient **pas d’enzyme** : elle disperse les graisses en fines gouttelettes, c’est l’**émulsion**.

## 2. La digestion est une transformation chimique
**Expérience.** On met de l’empois d’amidon dans quatre tubes, au bain-marie.

[[invitro]]

| Tube | Contenu | Température | Eau iodée après 15 min | Fehling |
|---|---|---|---|---|
| 1 | amidon + eau | 37 °C | bleu-noir | rien |
| 2 | amidon + salive | 37 °C | jaune | rouge brique |
| 3 | amidon + salive bouillie | 37 °C | bleu-noir | rien |
| 4 | amidon + salive | 0 °C | bleu-noir | rien |

**Interprétation.** Dans le tube 2, l’amidon a disparu et un sucre réducteur, le **maltose**, est apparu. La salive contient une substance, l’**amylase salivaire**, qui accélère cette transformation. Elle est **détruite** par l’ébullition (tube 3) et seulement **ralentie** par le froid (tube 4 : si on le réchauffe à 37 °C, la réaction se fait).

Réaction : $\text{amidon} + \text{eau} \rightarrow \text{maltose}$. Une coupure de molécule par l’eau est une **hydrolyse**.

## 3. Les enzymes
**Définition.** Une **enzyme** est une protéine qui accélère une réaction chimique sans être consommée : c’est un **catalyseur biologique**.

**Propriétés**

- Elle agit à **très faible dose** et se retrouve intacte à la fin.
- **Spécificité** : l’amylase agit sur l’amidon, pas sur les protéines. L’enzyme et son **substrat** s’adaptent l’un à l’autre comme une clé et une serrure.
- **Température** : l’activité est maximale vers **37 °C** chez l’être humain ; une température élevée détruit la forme de la protéine (**dénaturation**).
- **pH** : chaque enzyme a un pH optimal, 2 pour la pepsine de l’estomac, 7 pour l’amylase salivaire, 8 pour les enzymes du pancréas.

[[activite]]

## 4. Les étapes de la digestion
| Aliment | Bouche | Estomac | Intestin grêle | Nutriments obtenus |
|---|---|---|---|---|
| **Amidon** | amylase salivaire → maltose | (arrêt : milieu acide) | amylase pancréatique, puis maltase | **glucose** |
| **Saccharose, lactose** | | | saccharase, lactase | **glucose, fructose, galactose** |
| **Protéines** | | pepsine → polypeptides | trypsine, puis peptidases | **acides aminés** |
| **Lipides** | | | bile (émulsion), puis lipase | **acides gras, glycérol** (et monoglycérides) |

L’eau, les sels minéraux et les vitamines ne sont pas transformés. La **cellulose** traverse le tube digestif sans être digérée.

**Équations simplifiées**

$$(\text{C}_6\text{H}_{10}\text{O}_5)_n + n\,\text{H}_2\text{O} \rightarrow n\,\text{C}_6\text{H}_{12}\text{O}_6$$
$$\text{triglycéride} + 3\,\text{H}_2\text{O} \rightarrow \text{glycérol} + 3\ \text{acides gras}$$

**Bilan.** Au bout de l’intestin grêle, le contenu, appelé **chyle**, est un liquide qui renferme les **nutriments** : oses, acides aminés, acides gras, glycérol, eau, sels minéraux, vitamines.

## 5. Un travail coordonné
La vue ou l’odeur d’un plat déclenche la salivation et la sécrétion de l’estomac : c’est une commande **nerveuse**. L’arrivée du contenu acide dans le duodénum libère dans le sang une **hormone**, la sécrétine, qui stimule le pancréas : c’est une commande **hormonale**.

## 6. Hygiène de la digestion
- Bien **mâcher** : les morceaux plus petits offrent plus de surface aux enzymes.
- Manger à heures régulières, sans excès de graisses, de piment ou d’alcool.
- Se laver les mains, boire de l’eau potable : on évite les **diarrhées**. En cas de diarrhée, surtout chez l’enfant, on donne tout de suite une solution de **réhydratation orale** (SRO) et on consulte.
- Un **ulcère** est une plaie de la paroi de l’estomac, souvent liée à une bactérie : il se soigne.

## 7. Erreurs fréquentes
- Dire que la bile contient une enzyme.
- Dire que le froid détruit les enzymes : il les ralentit.
- Placer la digestion des lipides dans l’estomac : elle se fait surtout dans l’intestin grêle.`,
  figures: {
    appareil: { titre: 'L’appareil digestif humain (schéma).', vue: [-6.4, 14.4, -0.6, 14], l: 460, h: 400, objets: [['par', (t) => [3.9 + 1.7 * Math.sin(t), 11.9 + 1.5 * Math.cos(t)], 0, 2 * Math.PI, { c: 'g', t: 1 }], ['ell', 3, 11.3, 0.9, 0.3, { f: '#fca5a5', c: 'r' }], ['ell', 4.6, 10.9, 0.5, 0.25, { f: '#fde68a', c: 'o' }], ['poly', [[3.9, 11.3], [4.1, 10.4], [4.1, 7.6]], { ouvert: true, c: '#be185d', e: 6 }], ['par', (t) => [4.9 + (1.1 + 0.25 * Math.sin(2 * t)) * Math.cos(t), 6.8 + 0.85 * Math.sin(t)], 0, 2 * Math.PI, { c: '#be185d', e: 3 }], ['poly', [[0.9, 7.6], [4, 7.9], [3.3, 6.6], [1.2, 6.2]], { f: '#b45309', c: 'n' }], ['ell', 2.3, 6.1, 0.35, 0.5, { f: '#4ade80', c: '#15803d' }], ['poly', [[3.4, 5.8], [5.9, 6], [6.2, 5.6], [3.5, 5.3]], { f: '#fcd34d', c: 'o' }], ['par', (t) => [3.9 + 1.5 * Math.sin(3 * t), 4.6 - t * 0.55], 0, 5.2, { c: '#ea580c', e: 7 }], ['poly', [[2, 1.9], [1.6, 2.2], [1.6, 5.1], [6.2, 5.1], [6.2, 1.8], [4, 1.2], [4, 0.2]], { ouvert: true, c: '#7c2d12', e: 9 }], ...legende([[2.6, 11.4, 0.6, 12.6, 'bouche', 'end'], [5, 10.9, 7.4, 11.8, 'glande salivaire'], [4.2, 9, 7.4, 9.6, 'œsophage'], [6, 6.9, 7.8, 7.6, 'estomac'], [5.8, 5.7, 7.8, 5.9, 'pancréas'], [1.4, 7, -0.4, 8, 'foie', 'end'], [2, 6, -0.4, 6.2, 'vésicule biliaire', 'end'], [2.6, 3.6, -0.4, 3.7, 'intestin grêle', 'end'], [6.3, 3.4, 7.8, 3.6, 'gros intestin'], [4.1, 0.3, 7.8, 0.6, 'anus']], 13)] },
    invitro: { titre: 'Digestion de l’amidon in vitro : couleur après ajout d’eau iodée.', vue: [-0.6, 13.6, -1.4, 5.2], l: 450, objets: [...[['1', '#312e81', 'eau', '37 °C'], ['2', '#fde68a', 'salive', '37 °C'], ['3', '#312e81', 'salive bouillie', '37 °C'], ['4', '#312e81', 'salive', '0 °C']].flatMap(([n, f, a, b], i) => { const x = 0.9 + i * 3.4; return [['rect', x + 0.05, 0.4, 0.9, 2.2, { f, c: f }], ['poly', [[x, 3.6], [x, 0.6], [x + 0.2, 0.3], [x + 0.8, 0.3], [x + 1, 0.6], [x + 1, 3.6]], { ouvert: true, c: 'n', e: 2 }], ['txt', x + 0.5, 4.2, `tube ${n}`, { s: 13 }], ['txt', x + 0.5, -0.25, a, { s: 12 }], ['txt', x + 0.5, -0.85, b, { s: 12, c: 'g' }]]; })] },
    activite: { titre: 'Activité de l’amylase salivaire selon la température.', vue: [0, 78, 0, 118], l: 420, h: 230, axes: { x: 'température (°C)', y: 'activité (%)', px: 10, py: 20 }, courbes: [[(t) => (t <= 38 ? 100 * Math.exp(-((t - 38) ** 2) / 420) : 100 * Math.exp(-((t - 38) ** 2) / 130)), { c: 'r', e: 2.8, a: 70 }]], objets: [['seg', 38, 0, 38, 100, { t: 1, c: 'g' }], ['txt', 22, 96, 'optimum', { s: 13, c: 'g' }], ['txt', 63, 60, 'dénaturation', { s: 13, c: 'r' }], ['txt', 9, 40, 'ralentie', { s: 13, c: 'b' }]] },
  },
  essentiel: [
    ['d', 'Digestion', 'Transformation des aliments en nutriments, petites molécules solubles, par des actions mécaniques et chimiques.'],
    ['d', 'Enzyme', 'Protéine qui accélère une réaction sans être consommée ; elle est spécifique.'],
    ['p', 'Conditions', 'Activité maximale vers 37 °C et à un pH précis ; le froid ralentit, la forte chaleur détruit.'],
    ['f', 'Bilan', 'Amidon → glucose ; protéines → acides aminés ; lipides → acides gras et glycérol.'],
    ['p', 'Bile', 'Produite par le foie, sans enzyme : elle émulsionne les graisses.'],
  ],
  exemples: [
    X('Interpréter un tableau d’expériences', T`On place du blanc d’œuf cuit (protéine) dans quatre tubes à 37 °C : A, eau ; B, pepsine + eau ; C, acide chlorhydrique dilué ; D, pepsine + acide chlorhydrique. Seul le tube D devient limpide. Conclure.`,
      T`A et C : ni l’eau ni l’acide seuls ne digèrent la protéine. ¶ B : la pepsine seule, en milieu neutre, n’agit pas. ¶ D : la pepsine agit en milieu acide.`,
      'La pepsine digère les protéines, à condition que le milieu soit acide, comme dans l’estomac.'),
    X('Pourquoi mâcher ?', T`On découpe un cube de viande de 2 cm d’arête en cubes de 0,5 cm. Par combien la surface offerte aux enzymes est-elle multipliée ?`,
      T`Grand cube : $6 \times 2^2 = 24$ cm². ¶ Nombre de petits cubes : $4^3 = 64$, chacun de surface $6 \times 0{,}5^2 = 1{,}5$ cm². ¶ Total : $64 \times 1{,}5 = 96$ cm².`,
      'La surface est multipliée par 4 : la digestion est plus rapide.'),
    X('Le rôle de la bile', T`On agite de l’huile avec de l’eau, puis avec de l’eau et de la bile. On ajoute de la lipase dans les deux cas. La digestion est bien plus rapide avec la bile. Pourquoi ?`,
      T`Sans bile, l’huile se rassemble en une couche au-dessus de l’eau : la lipase n’agit qu’à la limite. ¶ La bile disperse l’huile en millions de gouttelettes. ¶ La surface de contact avec la lipase est beaucoup plus grande.`,
      'La bile n’est pas une enzyme, mais l’émulsion qu’elle produit facilite l’action de la lipase.'),
  ],
  exercices: [
    C(1, 'Le nutriment obtenu à partir de l’amidon est :', 'le glucose ¶ un acide aminé ¶ le glycérol ¶ la cellulose', 0, 'Amidon → maltose → glucose.'),
    C(1, 'L’organe où le pH est voisin de 2 est :', 'la bouche ¶ l’estomac ¶ l’intestin grêle ¶ le foie', 1, 'Il sécrète de l’acide chlorhydrique.'),
    C(1, 'Une enzyme est :', 'un glucide ¶ une protéine ¶ un lipide ¶ un sel minéral', 1, 'C’est un catalyseur biologique.'),
    C(1, 'Quel est le rôle de la bile dans la digestion ?', 'elle digère l’amidon ¶ elle émulsionne les graisses ¶ elle digère les protéines ¶ elle absorbe l’eau', 1, 'Elle est produite par le foie.'),
    N(1, 'Les glandes salivaires d’un adulte produisent 1,5 L de salive par jour. Quel volume, en litres, produisent-elles en une semaine ?', 10.5, T`$1{,}5 \times 7 = 10{,}5$ L.`, { unite: 'L', calc: () => 1.5 * 7 }),
    L(2, T`On étudie l’action de l’amylase à 37 °C. Toutes les 2 min, on mélange une goutte du tube avec de l’eau iodée.

| Temps (min) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Couleur | bleu-noir | bleu-noir | violet | brun-rouge | jaune | jaune |

1. À quel moment tout l’amidon a-t-il disparu ?
2. Comment prouver qu’un sucre réducteur est apparu ?
3. Que prévoit-on pour la même expérience à 15 °C ? et avec une enzyme chauffée à 90 °C ?`,
      T`Entre 6 et **8 min**. ¶ Avec la **liqueur de Fehling** à chaud : précipité rouge brique. ¶ À 15 °C : même résultat, mais **plus lentement**. Avec l’enzyme chauffée : la couleur reste bleu-noir, car l’enzyme est **détruite**.`),
    N(2, 'Une enzyme transforme 0,8 g d’amidon en 4 min à 37 °C. À 27 °C, sa vitesse est divisée par 2. Combien de minutes faut-il pour transformer 2 g d’amidon à 27 °C ?', 20, T`À 37 °C : $\dfrac{0{,}8}{4} = 0{,}2$ g/min ; à 27 °C : 0,1 g/min. ¶ $\dfrac{2}{0{,}1} = 20$ min.`, { unite: 'min', calc: () => 2 / (0.8 / 4 / 2), tol: 1e-6 }),
    L(2, T`Suivre, dans le tube digestif, un repas composé de riz, de poisson et d’huile. Pour chacun, indiquer les organes où il est transformé, les enzymes et les nutriments obtenus.`,
      T`**Riz (amidon)** : bouche (amylase salivaire), intestin grêle (amylase pancréatique, maltase) → glucose. ¶ **Poisson (protéines)** : estomac (pepsine), intestin grêle (trypsine, peptidases) → acides aminés. ¶ **Huile (lipides)** : intestin grêle, bile puis lipase → acides gras et glycérol.`),
    N(2, 'On hydrolyse complètement 81 g d’amidon (masse molaire du motif C₆H₁₀O₅ : 162 g/mol). Quelle masse de glucose (180 g/mol) obtient-on, en grammes ?', 90, T`$n = \dfrac{81}{162} = 0{,}5$ mol de motifs, donc 0,5 mol de glucose. ¶ $m = 0{,}5 \times 180 = 90$ g : l’eau s’est ajoutée.`, { unite: 'g', calc: () => (81 / 162) * 180, tol: 1e-6 }),
    L(2, T`Une personne ne digère pas le lait : ballonnements et diarrhée. Une analyse montre que son intestin grêle ne produit presque pas de lactase.

1. Quel sucre n’est pas digéré ? En quoi devrait-il être transformé ?
2. Pourquoi cette personne supporte-t-elle mieux le lait caillé ?
3. Son intestin digère normalement le saccharose. Quelle propriété des enzymes cela illustre-t-il ?`,
      T`Le **lactose**, qui devrait donner du glucose et du galactose. ¶ Les bactéries du lait caillé ont déjà transformé une partie du **lactose** en acide lactique. ¶ La **spécificité** : la saccharase n’agit pas sur le lactose et la lactase n’agit pas sur le saccharose.`),
    N(3, 'Pour une enzyme, la vitesse double chaque fois que la température augmente de 10 °C, tant qu’elle n’est pas détruite. Une digestion dure 48 min à 7 °C. Combien de minutes dure-t-elle à 37 °C ?', 6, T`De 7 à 37 °C, il y a 3 hausses de 10 °C : la vitesse est multipliée par $2^3 = 8$. ¶ $\dfrac{48}{8} = 6$ min.`, { unite: 'min', calc: () => 48 / 2 ** 3 }),
    L(3, T`**Les expériences de Spallanzani.** Au XVIII$^\text{e}$ siècle, Spallanzani fait avaler à un oiseau de petits tubes de métal percés de trous, contenant de la viande. Quelques heures plus tard, il les récupère : la viande a disparu. Il recueille ensuite du suc gastrique et le mélange à de la viande dans un tube, qu’il garde au chaud sous son bras : la viande se liquéfie. À froid, presque rien ne se passe.

1. Quelle hypothèse la première expérience permet-elle d’écarter ?
2. Que montre la seconde expérience ?
3. Pourquoi a-t-il gardé le tube au chaud ? Quel tube témoin aurait-il fallu ?
4. Quelle enzyme et quelles conditions de pH expliquent ces résultats ? Quels produits se sont formés ?`,
      T`Que la digestion serait une simple action **mécanique** (broyage) : la viande était protégée par le tube. ¶ Le suc gastrique agit **chimiquement**, même hors de l’estomac. ¶ Pour reproduire la **température du corps** ; témoin : viande + eau, dans les mêmes conditions. ¶ La **pepsine**, en milieu **acide** (pH ≈ 2) ; des **polypeptides**, morceaux de protéines, pas encore des acides aminés.`),
  ],
  questions: [
    V('Pourquoi l’estomac ne se digère-t-il pas lui-même ?', 'Sa paroi est couverte d’un mucus protecteur et ses cellules sont renouvelées sans cesse.'),
    V('Pourquoi l’amylase salivaire cesse-t-elle d’agir dans l’estomac ?', 'Le milieu y est très acide, loin de son pH optimal.'),
    V('Peut-on vivre sans vésicule biliaire ?', 'Oui : le foie continue à produire la bile, qui coule directement dans l’intestin ; il faut seulement éviter les repas très gras.'),
    V('Pourquoi donne-t-on une solution d’eau, de sel et de sucre en cas de diarrhée ?', 'Elle remplace l’eau et les ions perdus ; le glucose facilite leur absorption par l’intestin.'),
  ],
  quiz: [
    Q('La pepsine agit sur :', 'l’amidon ¶ les protéines ¶ les lipides ¶ la cellulose', 1, 'Dans l’estomac.'),
    Q('À 0 °C, une enzyme est :', 'détruite ¶ ralentie ¶ plus rapide ¶ transformée en substrat', 1, 'Elle redevient active quand on la réchauffe.'),
    Q('Les acides gras proviennent de la digestion :', 'des protides ¶ des glucides ¶ des lipides ¶ des vitamines', 2, 'Avec le glycérol.'),
    Q('Le suc pancréatique est déversé dans :', 'l’estomac ¶ l’œsophage ¶ le duodénum ¶ le gros intestin', 2, 'C’est le début de l’intestin grêle.'),
    Q('L’action de l’amylase sur l’amidon est :', 'une oxydation ¶ une hydrolyse ¶ une fermentation ¶ une combustion', 1, 'La molécule est coupée avec fixation d’eau.'),
    Q('Quel aliment n’est pas digéré par l’être humain ?', 'l’amidon ¶ la cellulose ¶ le saccharose ¶ la caséine', 1, 'Elle forme les fibres.'),
  ],
  controles: [
    ['cubes', () => [(64 * 1.5) / 24, 4, 0]],
  ],
});
