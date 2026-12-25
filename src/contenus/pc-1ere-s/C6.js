// Chimie Première S, C6 : notion de couple oxydant-réducteur. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

const becher = (x, metal, solution, f, dessous) => [
  ['rect', x, 0.4, 2.6, 2.1, { f, c: 'g', t: 1 }], ['poly', [[x, 3.2], [x, 0.4], [x + 2.6, 0.4], [x + 2.6, 3.2]], { ouvert: true, c: 'n', e: 2 }],
  ['rect', x + 1.05, 0.9, 0.5, 2.9, { f: '#94a3b8', c: 'n' }], ['txt', x + 1.3, 4.15, metal, { s: 13 }], ['txt', x + 1.3, -0.05, solution, { s: 13, c: 'b' }], ['txt', x + 1.3, -0.65, dessous, { s: 12, c: 'r' }],
];

export default chapitre('pc-1ere-s:C6', {
  source: chimie('chapitre sur les couples oxydant-réducteur'),
  objectifs: T`
Interpréter la réaction d’un métal avec une solution d’ions métalliques.
Définir oxydant, réducteur, oxydation, réduction et couple oxydant/réducteur.
Écrire les demi-équations électroniques et l’équation-bilan.
Reconnaître les ions métalliques par un test à la soude.
Faire le bilan de matière d’une réaction d’oxydoréduction.`,
  prerequis: T`
Ions, équations-bilans équilibrées (Seconde S).
Concentration molaire et quantité de matière.`,
  cours: T`
## 1. Des expériences à interpréter
**Expérience 1.** On plonge une lame de **zinc** dans une solution bleue de sulfate de **cuivre(II)**. Un dépôt **rouge** de cuivre couvre la lame et la solution se **décolore**.

**Expérience 2.** On plonge un fil de **cuivre** dans une solution incolore de nitrate d’**argent**. Des filaments gris brillant d’argent se déposent et la solution devient **bleue**.

**Expérience 3.** On plonge une lame de cuivre dans une solution de sulfate de zinc. **Il ne se passe rien.**

[[experiences]]

**Interprétation de l’expérience 1.** Les ions sulfate ne changent pas : ils sont **spectateurs**. Chaque atome de zinc perd deux électrons, chaque ion Cu²⁺ en gagne deux :

$$\text{Zn} \rightarrow \text{Zn}^{2+} + 2\,e^- \qquad \qquad \text{Cu}^{2+} + 2\,e^- \rightarrow \text{Cu}$$

Les électrons sont transférés directement du zinc aux ions cuivre. En ajoutant les deux demi-équations, ils disparaissent :

$$\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$$

## 2. Définitions
- Un **réducteur** est une espèce chimique capable de **céder** des électrons : ici Zn.
- Un **oxydant** est une espèce chimique capable de **capter** des électrons : ici Cu²⁺.
- Une **oxydation** est une **perte** d’électrons. Le réducteur est oxydé.
- Une **réduction** est un **gain** d’électrons. L’oxydant est réduit.
- Une **réaction d’oxydoréduction** est un **transfert d’électrons** du réducteur vers l’oxydant.

[[transfert]]

> **Pour retenir** : l’**o**xydant **ga**gne, le **r**éducteur **c**ède. L’oxydation et la réduction ont toujours lieu **en même temps** : les électrons ne restent jamais libres dans la solution.

## 3. Couple oxydant/réducteur
L’ion Cu²⁺ peut se transformer en Cu, et Cu en Cu²⁺ : ces deux espèces forment un **couple oxydant/réducteur**, noté **Cu²⁺/Cu**. L’oxydant s’écrit toujours en premier. À chaque couple correspond une **demi-équation** :

$$\text{oxydant} + n\,e^- \rightleftharpoons \text{réducteur}$$

| Couple | Demi-équation | Couleur de l’ion |
|---|---|---|
| Cu²⁺/Cu | Cu²⁺ + 2e⁻ ⇌ Cu | bleu |
| Zn²⁺/Zn | Zn²⁺ + 2e⁻ ⇌ Zn | incolore |
| Fe²⁺/Fe | Fe²⁺ + 2e⁻ ⇌ Fe | vert pâle |
| Ag⁺/Ag | Ag⁺ + e⁻ ⇌ Ag | incolore |
| Al³⁺/Al | Al³⁺ + 3e⁻ ⇌ Al | incolore |

Une réaction d’oxydoréduction fait toujours intervenir **deux couples**.

## 4. Écrire l’équation-bilan
1. Écrire les deux demi-équations, dans le sens où elles se produisent.
2. **Multiplier** chacune pour que le nombre d’électrons cédés soit égal au nombre d’électrons captés.
3. **Ajouter** membre à membre ; les électrons disparaissent.
4. Vérifier la conservation des **éléments** et des **charges**.

**Expérience 2** : Cu → Cu²⁺ + 2e⁻ et (Ag⁺ + e⁻ → Ag) × 2 donnent

$$\text{Cu} + 2\,\text{Ag}^+ \rightarrow \text{Cu}^{2+} + 2\,\text{Ag}$$

## 5. Reconnaître les ions formés
On ajoute quelques gouttes de **soude** (ions HO⁻) à un peu de solution.

| Ion | Précipité avec la soude |
|---|---|
| Cu²⁺ | bleu |
| Fe²⁺ | vert |
| Fe³⁺ | rouille |
| Zn²⁺ | blanc, qui disparaît dans un excès de soude |
| Al³⁺ | blanc, qui disparaît dans un excès de soude |

L’ion Ag⁺ donne avec les ions chlorure un précipité **blanc qui noircit à la lumière**.

## 6. Bilan de matière
Pour $a\,\text{Red}_1 + b\,\text{Ox}_2 \rightarrow \dots$, les quantités consommées sont proportionnelles aux coefficients : $\dfrac{n(\text{Red}_1)}{a} = \dfrac{n(\text{Ox}_2)}{b}$. On compare ces rapports pour trouver le réactif en défaut.

**Environnement.** Les solutions de cuivre et d’argent sont toxiques : on les récupère dans un bidon, jamais dans l’évier.

## 7. Erreurs fréquentes
- Écrire un électron dans l’équation-bilan finale.
- Oublier de vérifier les charges : « Cu + Ag⁺ → Cu²⁺ + Ag » est faux.
- Inverser oxydant et réducteur dans l’écriture du couple.
- Dire que le réducteur est « réduit » : il est **oxydé**.`,
  figures: {
    experiences: { titre: 'Trois expériences : seules les deux premières montrent une réaction.', vue: [-0.6, 14.2, -1, 4.6], l: 480, objets: [...becher(0.2, 'lame de Zn', 'Cu^{2+} (bleu)', '#93c5fd', 'dépôt rouge de Cu'), ...becher(5.4, 'fil de Cu', 'Ag^{+} (incolore)', '#e2e8f0', 'dépôt gris de Ag'), ...becher(10.6, 'lame de Cu', 'Zn^{2+} (incolore)', '#e2e8f0', 'aucune réaction')] },
    transfert: { titre: 'Le réducteur cède des électrons à l’oxydant.', vue: [0, 13, 0, 4.4], l: 430, objets: [['bloc', 0.5, 1.4, 3.4, 1.5, 'Zn|réducteur', { f: 'v' }], ['bloc', 9, 1.4, 3.4, 1.5, 'Cu^{2+}|oxydant', { f: 'o' }], ['vec', 4, 2.15, 8.9, 2.15, '2 électrons', { c: 'r', e: 2.4, dy: -12 }], ['txt', 2.2, 0.7, 'il est oxydé en Zn^{2+}', { s: 13 }], ['txt', 10.7, 0.7, 'il est réduit en Cu', { s: 13 }]] },
  },
  essentiel: [
    ['d', 'Oxydant et réducteur', 'L’oxydant capte des électrons ; le réducteur en cède.'],
    ['d', 'Oxydation et réduction', 'Oxydation : perte d’électrons. Réduction : gain d’électrons.'],
    ['f', 'Couple', T`Ox/Red, avec $\text{Ox} + n\,e^- \rightleftharpoons \text{Red}$.`],
    ['m', 'Équation-bilan', 'On égalise les électrons cédés et captés, puis on additionne les demi-équations.'],
    ['p', 'Tests à la soude', 'Cu²⁺ : bleu ; Fe²⁺ : vert ; Fe³⁺ : rouille ; Zn²⁺ et Al³⁺ : blanc soluble dans l’excès.'],
  ],
  exemples: [
    X('De l’aluminium dans une solution de cuivre', T`On plonge de l’aluminium dans une solution d’ions Cu²⁺ : il se dépose du cuivre et il se forme des ions Al³⁺. Écrire l’équation-bilan.`,
      T`Oxydation : Al → Al³⁺ + 3e⁻. Réduction : Cu²⁺ + 2e⁻ → Cu. ¶ Le plus petit nombre commun d’électrons est 6 : on multiplie la première par 2 et la seconde par 3. ¶ $2\,\text{Al} + 3\,\text{Cu}^{2+} \rightarrow 2\,\text{Al}^{3+} + 3\,\text{Cu}$. ¶ Charges : $3 \times 2 = 6$ à gauche et $2 \times 3 = 6$ à droite.`,
      T`$2\,\text{Al} + 3\,\text{Cu}^{2+} \rightarrow 2\,\text{Al}^{3+} + 3\,\text{Cu}$.`),
    X('Bilan de matière', T`On plonge 3,27 g de zinc dans 200 mL d’une solution de sulfate de cuivre à 0,100 mol/L. Zn : 65,4 g/mol ; Cu : 63,5 g/mol. Quel est le réactif en défaut ? Quelle masse de cuivre se dépose ?`,
      T`$n(\text{Zn}) = \dfrac{3{,}27}{65{,}4} = 0{,}0500$ mol ; $n(\text{Cu}^{2+}) = 0{,}200 \times 0{,}100 = 0{,}0200$ mol. ¶ L’équation $\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$ montre que les ions Cu²⁺ sont en défaut. ¶ $m(\text{Cu}) = 0{,}0200 \times 63{,}5 = 1{,}27$ g.`,
      'Les ions Cu²⁺ sont en défaut ; il se dépose 1,27 g de cuivre.'),
    X('Identifier les espèces', T`Dans la réaction Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag, indiquer l’oxydant, le réducteur, l’espèce oxydée, l’espèce réduite et les deux couples.`,
      T`Fe devient Fe²⁺ : il perd 2 électrons, c’est le réducteur et il est oxydé. ¶ Ag⁺ devient Ag : il gagne un électron, c’est l’oxydant et il est réduit.`,
      'Couples Fe²⁺/Fe et Ag⁺/Ag.'),
  ],
  exercices: [
    C(1, 'Un oxydant est une espèce qui :', 'cède des électrons ¶ capte des électrons ¶ cède des protons ¶ contient toujours de l’oxygène', 1, 'Il est réduit au cours de la réaction.'),
    C(1, 'Au cours de la réaction Zn + Cu²⁺ → Zn²⁺ + Cu, le zinc est :', 'réduit ¶ oxydé ¶ spectateur ¶ catalyseur', 1, 'Il perd deux électrons.'),
    N(1, 'Combien d’électrons faut-il écrire dans la demi-équation Al³⁺ + … e⁻ → Al ?', 3, T`La charge doit être nulle : $3 - 3 = 0$.`, { calc: () => 3 }),
    C(1, 'Avec la soude, les ions Fe²⁺ donnent un précipité :', 'bleu ¶ vert ¶ rouille ¶ blanc', 1, 'L’hydroxyde de fer(II) est vert ; celui de fer(III) est couleur rouille.'),
    C(1, 'Le couple formé par le fer et l’ion fer(II) s’écrit :', 'Fe/Fe²⁺ ¶ Fe²⁺/Fe ¶ Fe²⁺/Fe³⁺ ¶ Fe/Fe³⁺', 1, 'L’oxydant est écrit en premier.'),
    L(2, T`Écrire les demi-équations et l’équation-bilan de la réaction :

1. du fer avec les ions Cu²⁺ (il se forme Fe²⁺) ;
2. du zinc avec les ions Ag⁺ ;
3. de l’aluminium avec les ions Ag⁺.`,
      T`Fe → Fe²⁺ + 2e⁻ ; Cu²⁺ + 2e⁻ → Cu ; bilan : $\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}$. ¶ Zn → Zn²⁺ + 2e⁻ ; Ag⁺ + e⁻ → Ag (× 2) ; bilan : $\text{Zn} + 2\,\text{Ag}^+ \rightarrow \text{Zn}^{2+} + 2\,\text{Ag}$. ¶ Al → Al³⁺ + 3e⁻ ; Ag⁺ + e⁻ → Ag (× 3) ; bilan : $\text{Al} + 3\,\text{Ag}^+ \rightarrow \text{Al}^{3+} + 3\,\text{Ag}$.`),
    N(2, 'On fait réagir 1,12 g de fer (M = 56 g/mol) avec une solution de sulfate de cuivre en excès. Quelle masse de cuivre (M = 63,5 g/mol) se dépose, en grammes ?', 1.27, T`$n(\text{Fe}) = \dfrac{1{,}12}{56} = 0{,}020$ mol $= n(\text{Cu})$. ¶ $m = 0{,}020 \times 63{,}5 = 1{,}27$ g.`, { unite: 'g', calc: () => (1.12 / 56) * 63.5, tol: 1e-6 }),
    N(2, 'Quel volume, en millilitres, de nitrate d’argent à 0,20 mol/L faut-il pour oxyder complètement 0,635 g de cuivre (63,5 g/mol) ?', 100, T`$n(\text{Cu}) = \dfrac{0{,}635}{63{,}5} = 0{,}010$ mol. ¶ Il faut deux fois plus d’ions Ag⁺ : 0,020 mol. ¶ $V = \dfrac{0{,}020}{0{,}20} = 0{,}10$ L, soit 100 mL.`, { unite: 'mL', calc: () => ((0.635 / 63.5) * 2 / 0.2) * 1000, tol: 1e-6 }),
    L(2, T`Une lame de cuivre de 5,00 g est plongée dans 100 mL de nitrate d’argent à 0,050 mol/L. (Cu : 63,5 ; Ag : 108 g/mol)

1. Décrire ce que l’on observe.
2. Quel est le réactif en défaut ?
3. Calculer la masse d’argent déposée et la masse de cuivre disparue.
4. La lame avec son dépôt est-elle plus lourde ou plus légère qu’au départ ? De combien ?`,
      T`Un dépôt gris d’argent se forme et la solution **bleuit**. ¶ $n(\text{Ag}^+) = 0{,}100 \times 0{,}050 = 0{,}0050$ mol ; $n(\text{Cu}) = \dfrac{5{,}00}{63{,}5} \approx 0{,}079$ mol : les ions **Ag⁺** sont en défaut. ¶ $m(\text{Ag}) = 0{,}0050 \times 108 =$ **0,54 g** ; cuivre disparu : $0{,}0025 \times 63{,}5 \approx$ **0,16 g**. ¶ Plus **lourde**, de $0{,}54 - 0{,}16 =$ **0,38 g**.`),
    N(2, 'On fait réagir de l’aluminium (27 g/mol) avec 150 mL de solution de Cu²⁺ à 0,20 mol/L. Quelle masse d’aluminium, en grammes, suffit pour décolorer la solution ?', 0.54, T`$n(\text{Cu}^{2+}) = 0{,}150 \times 0{,}20 = 0{,}030$ mol. ¶ $n(\text{Al}) = \dfrac23 \times 0{,}030 = 0{,}020$ mol. ¶ $m = 0{,}020 \times 27 = 0{,}54$ g.`, { unite: 'g', calc: () => 0.15 * 0.2 * (2 / 3) * 27, tol: 1e-6 }),
    N(3, T`Une plaque de zinc de 20,00 g est plongée dans une solution de sulfate de cuivre. Après un certain temps, la plaque avec son dépôt pèse 19,81 g. Quelle masse de zinc a disparu, en grammes ? (Zn : 65,4 ; Cu : 63,5 g/mol)`, 6.54, T`Pour chaque mole de zinc dissous, la plaque perd $65{,}4 - 63{,}5 = 1{,}9$ g. ¶ Perte observée : $20{,}00 - 19{,}81 = 0{,}19$ g, donc $n = \dfrac{0{,}19}{1{,}9} = 0{,}10$ mol. ¶ $m = 0{,}10 \times 65{,}4 = 6{,}54$ g.`, { unite: 'g', calc: () => (0.19 / 1.9) * 65.4, tol: 1e-6 }),
    L(3, T`**Problème : récupérer l’argent.** Un laboratoire de lycée garde 2,0 L de solution usée de nitrate d’argent à 0,015 mol/L. On veut récupérer l’argent avec de la tournure de cuivre. (Ag : 108 ; Cu : 63,5 g/mol)

1. Écrire l’équation de la réaction.
2. Quelle masse minimale de cuivre faut-il ?
3. Quelle masse d’argent récupère-t-on si le rendement est 90 % ?
4. La solution finale contient des ions Cu²⁺. Comment récupérer ensuite le cuivre avec de la vieille paille de fer ? Écrire l’équation. Pourquoi ne pas jeter la solution à l’évier ?`,
      T`$\text{Cu} + 2\,\text{Ag}^+ \rightarrow \text{Cu}^{2+} + 2\,\text{Ag}$. ¶ $n(\text{Ag}^+) = 2{,}0 \times 0{,}015 = 0{,}030$ mol ; cuivre : 0,015 mol, soit $0{,}015 \times 63{,}5 \approx$ **0,95 g**. ¶ $0{,}90 \times 0{,}030 \times 108 \approx$ **2,9 g**. ¶ $\text{Fe} + \text{Cu}^{2+} \rightarrow \text{Fe}^{2+} + \text{Cu}$ ; les ions Cu²⁺ et Ag⁺ sont **toxiques** pour les poissons et les plantes.`),
  ],
  questions: [
    V('Pourquoi la solution de sulfate de cuivre se décolore-t-elle en présence de zinc ?', 'Les ions Cu²⁺, responsables de la couleur bleue, sont transformés en cuivre métallique.'),
    V('Que deviennent les ions sulfate pendant cette réaction ?', 'Rien : ce sont des ions spectateurs.'),
    V('Peut-on avoir une oxydation sans réduction ?', 'Non : les électrons cédés par le réducteur doivent être captés par un oxydant.'),
    V('Comment prouver que du fer s’est transformé en ions Fe²⁺ ?', 'On ajoute de la soude à la solution : il se forme un précipité vert.'),
  ],
  quiz: [
    Q('Une oxydation est :', 'un gain d’électrons ¶ une perte d’électrons ¶ un gain de protons ¶ une perte de masse', 1, 'L’espèce oxydée cède des électrons.'),
    Q('Dans le couple Ag⁺/Ag, le réducteur est :', 'Ag⁺ ¶ Ag ¶ l’électron ¶ l’ion nitrate', 1, 'L’argent métallique peut céder un électron.'),
    Q('Une réaction d’oxydoréduction est un transfert :', 'de protons ¶ d’électrons ¶ de neutrons ¶ de molécules d’eau', 1, 'Du réducteur vers l’oxydant.'),
    Q('L’équation Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag est équilibrée car :', 'les atomes sont conservés seulement ¶ les atomes et les charges sont conservés ¶ les électrons apparaissent ¶ les masses sont différentes', 1, 'Charge +2 de chaque côté.'),
    Q('Le précipité obtenu avec Cu²⁺ et la soude est :', 'vert ¶ bleu ¶ rouille ¶ noir', 1, 'C’est l’hydroxyde de cuivre(II).'),
    Q('Une lame de cuivre dans une solution de Zn²⁺ :', 'se couvre de zinc ¶ se dissout ¶ ne réagit pas ¶ devient bleue', 2, 'Le cuivre ne peut pas céder ses électrons aux ions Zn²⁺.'),
  ],
  controles: [
    ['dépôt', () => [0.54 - 0.0025 * 63.5, 0.38, 0.003]],
    ['argent', () => [0.9 * 0.03 * 108, 2.9, 0.02]],
  ],
});
