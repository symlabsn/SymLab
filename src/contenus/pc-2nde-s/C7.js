// Chimie Seconde S, C7 : une solution acide, l'acide chlorhydrique. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { PROGRAMME } from './C6.js';

export default chapitre('pc-2nde-s:C7', {
  source: PROGRAMME('C7'),
  objectifs: T`
Décrire le chlorure d’hydrogène et interpréter l’expérience du jet d’eau.
Écrire l’équation de la réaction du chlorure d’hydrogène avec l’eau.
Mettre en évidence les ions présents dans l’acide chlorhydrique.
Écrire les réactions de l’acide chlorhydrique avec les métaux, le calcaire et l’hydroxyde de sodium.
Calculer des masses et des volumes de gaz dans ces réactions.`,
  prerequis: T`
Solutions aqueuses et concentrations (chapitre C6).
Équation-bilan et stœchiométrie (chapitre C5).
Volume molaire (chapitre C4).`,
  cours: T`
## 1. Le chlorure d’hydrogène
Le **chlorure d’hydrogène** $\text{HCl}$ est un gaz incolore, d’odeur piquante, plus dense que l’air ($d = \dfrac{36{,}5}{29} \approx 1{,}26$). Il est **très soluble** dans l’eau : un litre d’eau peut en dissoudre près de 500 L à la température ordinaire. Il est **toxique** : on le manipule sous une hotte.

**Expérience du jet d’eau.** Un ballon rempli de chlorure d’hydrogène, fermé par un bouchon traversé d’un tube fin, est retourné sur une cuve d’eau colorée par du bleu de bromothymol (vert).

[[jet]]

**Observations et interprétation.**
- L’eau monte et jaillit : quelques gouttes suffisent à dissoudre beaucoup de gaz, la pression diminue dans le ballon et l’air extérieur pousse l’eau.
- L’indicateur devient **jaune** : la solution obtenue est **acide**.
- La solution conduit le courant, alors que ni l’eau pure ni le gaz sec ne le conduisent : il s’est formé des **ions**.

## 2. Réaction du chlorure d’hydrogène avec l’eau
La molécule $\text{HCl}$ cède son noyau d’hydrogène, un proton $\text{H}^+$, à une molécule d’eau :

$$\text{HCl} + \text{H}_2\text{O} \rightarrow \text{H}_3\text{O}^+ + \text{Cl}^-$$

- $\text{H}_3\text{O}^+$ est l’ion **hydronium** : c’est lui qui donne le caractère acide.
- La réaction est **totale** : il ne reste pas de molécules $\text{HCl}$ dans une solution diluée. On dit que c’est un **acide fort**.

**Définition.** L’**acide chlorhydrique** est la solution aqueuse de chlorure d’hydrogène. Elle contient les ions $\text{H}_3\text{O}^+$ et $\text{Cl}^-$, avec $[\text{H}_3\text{O}^+] = [\text{Cl}^-] = C$.

Pour simplifier, on écrit souvent $\text{H}^+$ à la place de $\text{H}_3\text{O}^+$ dans les équations-bilans.

## 3. Mise en évidence des ions
- **Ions hydronium** : le bleu de bromothymol devient jaune ; l’hélianthine devient rose.
- **Ions chlorure** : quelques gouttes de solution de nitrate d’argent donnent un **précipité blanc** de chlorure d’argent, qui **noircit à la lumière** :

$$\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}$$

## 4. Action sur les métaux
L’acide chlorhydrique dilué attaque de nombreux métaux (fer, zinc, aluminium, magnésium) en dégageant du **dihydrogène**, qui détone légèrement à l’approche d’une flamme :

$$\text{Zn} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$$

$$\text{Fe} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Fe}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$$

$$2\,\text{Al} + 6\,\text{H}_3\text{O}^+ \rightarrow 2\,\text{Al}^{3+} + 3\,\text{H}_2 + 6\,\text{H}_2\text{O}$$

Les ions $\text{Cl}^-$ ne participent pas : ce sont des ions **spectateurs**. L’acide chlorhydrique **n’attaque pas** le cuivre, l’argent ni l’or.

## 5. Action sur le calcaire
Le calcaire, les coquillages et le marbre contiennent du carbonate de calcium. Au contact de l’acide, il y a **effervescence** : un gaz se dégage, qui **trouble l’eau de chaux** : c’est le dioxyde de carbone.

$$\text{CaCO}_3 + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Ca}^{2+} + \text{CO}_2 + 3\,\text{H}_2\text{O}$$

C’est le test utilisé par les géologues pour reconnaître une roche calcaire, comme celles de Bargny.

## 6. Action sur une solution de soude
Quand on verse de l’acide chlorhydrique dans une solution d’hydroxyde de sodium, le mélange **s’échauffe**. Les ions $\text{H}_3\text{O}^+$ réagissent avec les ions $\text{OH}^-$ :

$$\text{H}_3\text{O}^+ + \text{OH}^- \rightarrow 2\,\text{H}_2\text{O}$$

Il reste une solution de chlorure de sodium. Cette réaction est une **neutralisation** ; elle est étudiée dans le chapitre C8.

## 7. Usages, dangers et sécurité
Usages : détartrage, décapage des métaux, traitement de l’eau des piscines, fabrication de matières plastiques. Notre **estomac** produit de l’acide chlorhydrique dilué, qui aide à la digestion.

L’acide concentré est **corrosif** : il brûle la peau et les yeux.
- Porter une blouse, des gants et des lunettes.
- Verser l’**acide dans l’eau**, jamais l’inverse.
- En cas de projection, rincer **au moins 15 minutes** à l’eau courante et consulter un médecin.
- Ne **jamais** mélanger un détartrant acide et de l’eau de Javel : il se dégage du dichlore, un gaz très toxique.

## 8. Erreurs fréquentes
- Appeler « acide chlorhydrique » le gaz $\text{HCl}$ : le gaz est le chlorure d’hydrogène, l’acide est la solution.
- Écrire que le cuivre est attaqué.
- Oublier que l’acide apporte **un** ion hydronium par molécule de $\text{HCl}$, alors que le zinc en consomme **deux**.`,
  figures: {
    jet: { titre: 'Expérience du jet d’eau : l’eau colorée jaillit dans le ballon et devient jaune.', vue: [0, 10, -0.2, 9.4], l: 330, objets: [['cer', 5, 7, 2, { f: 'w', c: 'n' }], ['rect', 4.55, 4.3, 0.9, 0.95, { f: 'o', c: 'n' }], ['seg', 4.9, 1.2, 4.9, 6.2, { e: 1.6 }], ['seg', 5.1, 1.2, 5.1, 6.2, { e: 1.6 }], ['rect', 2, 0.4, 6, 2.2, { f: 'v', c: null }], ['poly', [[2, 3.2], [2, 0.4], [8, 0.4], [8, 3.2]], { ouvert: true, c: 'n' }], ['seg', 4.9, 1.2, 4.9, 2.6, { e: 1.6 }], ['seg', 5.1, 1.2, 5.1, 2.6, { e: 1.6 }], ['par', (t) => [5 - 1.1 * t, 6.2 + 2.8 * t - 2.8 * t * t], 0, 1, { c: 'o' }], ['par', (t) => [5 + 1.1 * t, 6.2 + 2.8 * t - 2.8 * t * t], 0, 1, { c: 'o' }], ['seg', 5, 6.2, 5, 7.9, { c: 'o' }], ['txt', 7.4, 8.2, 'HCl (gaz)', { a: 'start', s: 13 }], ['vec', 8.8, 1.8, 8.8, 3.6, '', { c: 'g', e: 0.01 }], ['txt', 8.3, 1.4, 'eau + BBT', { a: 'start', s: 12, c: 'v' }]].filter((o) => o[5] !== '') },
  },
  essentiel: [
    ['f', 'Réaction avec l’eau', T`$\text{HCl} + \text{H}_2\text{O} \rightarrow \text{H}_3\text{O}^+ + \text{Cl}^-$ (totale).`],
    ['p', 'Ions chlorure', T`Précipité blanc de $\text{AgCl}$ avec le nitrate d’argent, qui noircit à la lumière.`],
    ['f', 'Métaux', T`$\text{Zn} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$ ; pas d’action sur le cuivre.`],
    ['f', 'Calcaire', T`$\text{CaCO}_3 + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Ca}^{2+} + \text{CO}_2 + 3\,\text{H}_2\text{O}$.`],
    ['r', 'Sécurité', 'Verser l’acide dans l’eau ; ne jamais mélanger acide et eau de Javel.'],
  ],
  exemples: [
    X('Calculer la concentration d’une solution', T`On dissout 4,48 L de chlorure d’hydrogène (conditions normales) dans de l’eau pour obtenir 500 mL de solution. Calculer les concentrations des ions.`,
      T`$n(\text{HCl}) = \dfrac{4{,}48}{22{,}4} = 0{,}2$ mol. ¶ $C = \dfrac{0{,}2}{0{,}5} = 0{,}4$ mol/L. ¶ La réaction avec l’eau est totale.`,
      T`$[\text{H}_3\text{O}^+] = [\text{Cl}^-] = 0{,}4$ mol/L.`),
    X('Attaque du zinc', T`On fait réagir 3,27 g de zinc ($M = 65{,}4$ g/mol) avec 200 mL d’acide chlorhydrique à 0,8 mol/L. Quel volume de dihydrogène obtient-on (conditions normales) ?`,
      T`$n(\text{Zn}) = \dfrac{3{,}27}{65{,}4} = 0{,}05$ mol ; $n(\text{H}_3\text{O}^+) = 0{,}2 \times 0{,}8 = 0{,}16$ mol. ¶ Il faut $2 \times 0{,}05 = 0{,}1$ mol d’ions hydronium : l’acide est en excès, le zinc est limitant. ¶ $n(\text{H}_2) = 0{,}05$ mol, donc $V = 0{,}05 \times 22{,}4 = 1{,}12$ L.`,
      '1,12 L de dihydrogène.'),
    X('Doser le calcaire d’une roche', T`On attaque 5 g d’une roche par un excès d’acide chlorhydrique. On recueille 0,84 L de dioxyde de carbone (conditions normales). Quel est le pourcentage en masse de carbonate de calcium ?`,
      T`$n(\text{CO}_2) = \dfrac{0{,}84}{22{,}4} = 0{,}0375$ mol, donc $n(\text{CaCO}_3) = 0{,}0375$ mol. ¶ $m = 0{,}0375 \times 100 = 3{,}75$ g. ¶ $\dfrac{3{,}75}{5} \times 100 = 75\ \%$.`,
      'La roche contient 75 % de carbonate de calcium.'),
  ],
  exercices: [
    C(1, 'Dans l’expérience du jet d’eau, l’eau monte dans le ballon parce que :', T`le gaz est chaud ¶ le gaz se dissout et la pression diminue ¶ le ballon aspire l’air ¶ l’eau est attirée par l’acide`, 1, 'La pression de l’air extérieur devient supérieure à celle qui règne dans le ballon.'),
    C(1, 'L’acide chlorhydrique dilué n’attaque pas :', T`le fer ¶ le zinc ¶ le cuivre ¶ l’aluminium`, 2, 'Le cuivre, l’argent et l’or résistent.'),
    N(1, 'Quel volume de chlorure d’hydrogène, en litres (conditions normales), faut-il dissoudre pour préparer 2 L d’acide chlorhydrique à 0,25 mol/L ?', 11.2, T`$n = 2 \times 0{,}25 = 0{,}5$ mol. ¶ $V = 0{,}5 \times 22{,}4 = 11{,}2$ L.`, { unite: 'L', calc: () => 0.5 * 22.4 }),
    C(1, 'Pour identifier les ions chlorure, on ajoute :', T`du bleu de bromothymol ¶ de l’eau de chaux ¶ du nitrate d’argent ¶ de la soude`, 2, 'Il se forme un précipité blanc de chlorure d’argent.'),
    N(2, T`On fait réagir 5,6 g de fer ($M = 56$ g/mol) avec un excès d’acide chlorhydrique. Quel volume de dihydrogène, en litres, obtient-on dans les conditions normales ?`, 2.24, T`$n(\text{Fe}) = \dfrac{5{,}6}{56} = 0{,}1$ mol, donc $n(\text{H}_2) = 0{,}1$ mol. ¶ $V = 0{,}1 \times 22{,}4 = 2{,}24$ L.`, { unite: 'L', calc: () => 2.24 }),
    N(2, T`Quel volume minimal, en millilitres, d’acide chlorhydrique à 2 mol/L faut-il pour dissoudre complètement 10 g de calcaire pur ($M = 100$ g/mol) ?`, 100, T`$n(\text{CaCO}_3) = 0{,}1$ mol ; il faut $2 \times 0{,}1 = 0{,}2$ mol d’ions hydronium. ¶ $V = \dfrac{0{,}2}{2} = 0{,}1$ L, soit 100 mL.`, { unite: 'mL', calc: () => ((2 * 0.1) / 2) * 1000 }),
    L(2, T`On dispose de trois tubes contenant des poudres métalliques : cuivre, fer et aluminium. Le fer est attiré par un aimant.

1. Proposer une méthode pour identifier les trois métaux.
2. Écrire les équations-bilans des réactions avec l’acide chlorhydrique.
3. Comment vérifier la nature du gaz dégagé ?`,
      T`L’**aimant** désigne le fer. Parmi les deux autres, seul l’aluminium donne un dégagement gazeux avec l’**acide chlorhydrique** ; le cuivre, rouge, ne réagit pas. ¶ $\text{Fe} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Fe}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$ et $2\,\text{Al} + 6\,\text{H}_3\text{O}^+ \rightarrow 2\,\text{Al}^{3+} + 3\,\text{H}_2 + 6\,\text{H}_2\text{O}$. ¶ On approche une flamme de l’ouverture du tube : le dihydrogène produit une **légère détonation**.`),
    L(2, T`Une bouteille d’acide chlorhydrique commercial porte : « 37 % en masse, masse volumique 1,19 kg/L ». $M(\text{HCl}) = 36{,}5$ g/mol.

1. Calculer la masse d’un litre de cette solution, puis la masse de HCl qu’elle contient.
2. Calculer sa concentration molaire.
3. Quel volume faut-il prélever pour préparer 1 L d’acide à 1 mol/L ? Quelles précautions prendre ?`,
      T`1 L pèse **1 190 g** et contient $0{,}37 \times 1190 \approx$ **440 g** de HCl. ¶ $C = \dfrac{440}{36{,}5} \approx$ **12 mol/L**. ¶ $V = \dfrac{1 \times 1}{12{,}06} \approx 0{,}083$ L, soit **83 mL**. On travaille **sous la hotte**, avec gants et lunettes, et on verse l’acide **dans** de l’eau déjà présente dans la fiole.`),
    N(2, T`Un alliage de cuivre et de zinc (laiton) a une masse de 10 g. Avec un excès d’acide chlorhydrique, il donne 1,12 L de dihydrogène (conditions normales). Quel est le pourcentage en masse de zinc ($M = 65{,}4$ g/mol) ? Arrondir au dixième.`, 32.7, T`Seul le zinc réagit : $n(\text{Zn}) = \dfrac{1{,}12}{22{,}4} = 0{,}05$ mol. ¶ $m = 0{,}05 \times 65{,}4 = 3{,}27$ g, soit 32,7 % de 10 g.`, { unite: '%', tol: 0.05, calc: () => ((0.05 * 65.4) / 10) * 100 }),
    L(3, T`On fait réagir 2,4 g de magnésium ($M = 24$ g/mol) avec 150 mL d’acide chlorhydrique à 1 mol/L.

1. Écrire l’équation-bilan (il se forme des ions $\text{Mg}^{2+}$).
2. Déterminer le réactif limitant.
3. Calculer le volume de dihydrogène (conditions normales) et la masse de magnésium restante.
4. Calculer les concentrations des ions dans la solution finale (volume 150 mL). Vérifier l’électroneutralité.`,
      T`$\text{Mg} + 2\,\text{H}_3\text{O}^+ \rightarrow \text{Mg}^{2+} + \text{H}_2 + 2\,\text{H}_2\text{O}$. ¶ $n(\text{Mg}) = 0{,}1$ mol ; $n(\text{H}_3\text{O}^+) = 0{,}15$ mol et $\dfrac{0{,}15}{2} = 0{,}075$ : l’**acide** est limitant. ¶ $n(\text{H}_2) = 0{,}075$ mol, soit $0{,}075 \times 22{,}4 =$ **1,68 L**. Il reste $0{,}1 - 0{,}075 = 0{,}025$ mol de magnésium, soit **0,6 g**. ¶ $[\text{Mg}^{2+}] = \dfrac{0{,}075}{0{,}15} =$ **0,5 mol/L** ; $[\text{Cl}^-] =$ **1 mol/L** ; les ions hydronium ont disparu. $2 \times 0{,}5 = 1$ : la solution est neutre.`),
    L(3, T`**Détartrer une bouilloire.** Le tartre est du carbonate de calcium. Une bouilloire contient 15 g de tartre. On veut l’enlever avec un détartrant qui est une solution d’acide chlorhydrique à 3 mol/L.

1. Quel volume de détartrant faut-il ?
2. Quel volume de gaz se dégage-t-il à 20 °C ($V_m = 24$ L/mol) ?
3. Pourquoi ne faut-il pas laisser le détartrant longtemps dans une bouilloire en fer ou en aluminium ?
4. On pourrait utiliser du vinaigre ou du jus de citron. Pourquoi est-ce moins dangereux, mais plus lent ?`,
      T`$n(\text{CaCO}_3) = \dfrac{15}{100} = 0{,}15$ mol ; il faut $0{,}30$ mol d’ions hydronium, soit $\dfrac{0{,}30}{3} = 0{,}1$ L : **100 mL**. ¶ $0{,}15 \times 24 =$ **3,6 L** de dioxyde de carbone. ¶ Quand le tartre a disparu, l’acide **attaque le métal** et produit du dihydrogène, inflammable. ¶ Ces solutions sont beaucoup **moins acides** : elles contiennent moins d’ions hydronium. Elles ne brûlent pas la peau, mais la réaction est plus lente.`),
  ],
  questions: [
    V('Pourquoi le chlorure d’hydrogène sec ne change-t-il pas la couleur d’un papier indicateur sec ?', T`Il n’y a pas d’ions $\text{H}_3\text{O}^+$ sans eau. Il faut humidifier le papier.`),
    V('Comment distinguer une solution de chlorure de sodium et de l’acide chlorhydrique ?', 'Les deux donnent un précipité avec le nitrate d’argent. Seul l’acide fait jaunir le bleu de bromothymol, ou réagit avec le calcaire.'),
    V('Pourquoi les pluies acides abîment-elles les monuments en marbre ?', 'Le marbre est du carbonate de calcium : les ions hydronium le dissolvent en dégageant du dioxyde de carbone.'),
    V('Pourquoi dit-on que les ions chlorure sont spectateurs dans l’attaque du zinc ?', 'On les retrouve intacts à la fin : ils ne figurent pas dans l’équation-bilan.'),
  ],
  quiz: [
    Q('L’ion responsable de l’acidité est :', T`$\text{Cl}^-$ ¶ $\text{OH}^-$ ¶ $\text{H}_3\text{O}^+$ ¶ $\text{Na}^+$`, 2, 'C’est l’ion hydronium.'),
    Q('Le gaz dégagé quand l’acide attaque le zinc est :', T`le dioxygène ¶ le dihydrogène ¶ le dioxyde de carbone ¶ le dichlore`, 1, 'Il détone à la flamme.'),
    Q('Le gaz dégagé quand l’acide attaque le calcaire :', T`ranime une bûchette ¶ détone à la flamme ¶ trouble l’eau de chaux ¶ est du chlore`, 2, 'C’est le dioxyde de carbone.'),
    Q('Dans une solution d’acide chlorhydrique à 0,1 mol/L, la concentration des ions hydronium est :', T`0,05 mol/L ¶ 0,1 mol/L ¶ 0,2 mol/L ¶ 1 mol/L`, 1, 'La réaction avec l’eau est totale.'),
    Q('Pour diluer un acide concentré :', T`on verse l’eau dans l’acide ¶ on verse l’acide dans l’eau ¶ l’ordre n’a pas d’importance ¶ on chauffe d’abord l’acide`, 1, 'Cela évite les projections brûlantes.'),
  ],
});
