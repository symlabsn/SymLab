// Chimie Seconde S, C8 : une solution basique, la solution d'hydroxyde de sodium. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { PROGRAMME } from './C6.js';

export default chapitre('pc-2nde-s:C8', {
  source: PROGRAMME('C8'),
  objectifs: T`
Décrire l’hydroxyde de sodium et sa dissolution dans l’eau.
Mettre en évidence les ions sodium et hydroxyde.
Écrire l’équation de la réaction entre un acide fort et une base forte.
Exploiter un dosage acido-basique simple.
Décrire l’action de la soude sur des ions métalliques et sur l’aluminium.`,
  prerequis: T`
Concentration et dilution (chapitre C6).
Acide chlorhydrique (chapitre C7).
Stœchiométrie (chapitre C5).`,
  cours: T`
## 1. L’hydroxyde de sodium
L’**hydroxyde de sodium** $\text{NaOH}$, appelé couramment **soude caustique**, est un solide blanc vendu en pastilles. C’est un composé ionique formé d’ions $\text{Na}^+$ et $\text{OH}^-$.

- Il est **hygroscopique** : il absorbe la vapeur d’eau de l’air et devient humide. Il réagit aussi avec le dioxyde de carbone de l’air. On le garde dans un flacon bien fermé.
- Il est **très corrosif** : il attaque la peau, les yeux et les tissus. On le prend avec une spatule, jamais avec les doigts.

## 2. Dissolution dans l’eau
La dissolution est **très exothermique** : le bécher devient chaud.

$$\text{NaOH} \rightarrow \text{Na}^+ + \text{OH}^-$$

La dissociation est totale : l’hydroxyde de sodium est une **base forte**. Pour une solution de concentration $C$ : $[\text{Na}^+] = [\text{OH}^-] = C$.

L’ion **hydroxyde** $\text{OH}^-$ donne à la solution son caractère **basique**.

## 3. Mise en évidence des ions
- **Ions hydroxyde** : le bleu de bromothymol devient **bleu** ; la phénolphtaléine, incolore, devient **rose-rouge**.
- **Ions sodium** : un fil trempé dans la solution puis porté dans une flamme la colore en **jaune orangé**.

## 4. Réaction acide fort – base forte
**Expérience.** On verse peu à peu de l’acide chlorhydrique dans une solution d’hydroxyde de sodium qui contient du bleu de bromothymol. La température augmente ; la solution, d’abord bleue, devient **verte**, puis **jaune**.

**Interprétation.** Les ions hydronium réagissent avec les ions hydroxyde :

$$\text{H}_3\text{O}^+ + \text{OH}^- \rightarrow 2\,\text{H}_2\text{O}$$

Cette réaction est rapide, totale et exothermique. Les ions $\text{Na}^+$ et $\text{Cl}^-$ sont spectateurs : par évaporation, on obtiendrait du chlorure de sodium.

[[neutralisation]]

**Équivalence.** Le mélange est à l’**équivalence** quand les réactifs ont été apportés dans les proportions stœchiométriques, soit $n(\text{H}_3\text{O}^+) = n(\text{OH}^-)$ :

$$C_a V_a = C_b V_b$$

La solution est alors **neutre** : c’est une simple solution de chlorure de sodium.

## 5. Dosage acido-basique
**Doser** une solution, c’est déterminer sa concentration.

[[dosage]]

**Mode opératoire.**
1. Prélever à la **pipette** un volume connu de la solution à doser, le verser dans un erlenmeyer avec quelques gouttes d’indicateur.
2. Remplir la **burette** avec la solution de concentration connue.
3. Verser peu à peu en agitant, jusqu’au **changement de couleur** (virage) de l’indicateur.
4. Lire le volume versé à l’équivalence et appliquer $C_aV_a = C_bV_b$.

On fait un premier essai rapide pour repérer le virage, puis un second au goutte à goutte.

## 6. Action sur les ions métalliques
Les ions hydroxyde donnent avec de nombreux ions métalliques des **précipités** d’hydroxydes, dont la couleur permet de les reconnaître :

$$\text{Cu}^{2+} + 2\,\text{OH}^- \rightarrow \text{Cu(OH)}_2 \quad\text{(bleu)}$$

$$\text{Fe}^{2+} + 2\,\text{OH}^- \rightarrow \text{Fe(OH)}_2 \quad\text{(vert)}$$

$$\text{Fe}^{3+} + 3\,\text{OH}^- \rightarrow \text{Fe(OH)}_3 \quad\text{(rouille)}$$

## 7. Action sur l’aluminium et sur les graisses
La soude concentrée attaque l’**aluminium** en dégageant du dihydrogène : on ne stocke jamais de soude dans un récipient en aluminium. Elle transforme les graisses en **savon** : c’est la saponification, utilisée pour fabriquer le savon artisanal, et pour déboucher les canalisations.

## 8. Sécurité
- Lunettes, gants et blouse obligatoires.
- Ajouter les pastilles **dans l’eau**, par petites quantités, en agitant.
- En cas de projection dans l’œil : rincer immédiatement et longtemps à l’eau, puis consulter en urgence. La soude ne provoque pas toujours de douleur immédiate, mais détruit les tissus.
- Garder les déboucheurs à la soude hors de portée des enfants.

## 9. Erreurs fréquentes
- Croire qu’une base est « moins dangereuse » qu’un acide.
- Appliquer $C_aV_a = C_bV_b$ sans vérifier que l’acide libère **un seul** ion hydronium par molécule. Pour l’acide sulfurique, qui en libère deux, la relation devient $2C_aV_a = C_bV_b$.
- Dire qu’à l’équivalence il n’y a plus d’ions : il reste les ions spectateurs.`,
  figures: {
    neutralisation: { titre: T`Quantités d’ions quand on ajoute $x$ mmol d’acide à 10 mmol de soude : à l’équivalence, $\text{H}_3\text{O}^+$ et $\text{OH}^-$ ont disparu.`, vue: [0, 21, 0, 21], l: 420, h: 260, axes: { x: 'acide versé (mmol)', y: 'n (mmol)', px: 5, py: 5 }, courbes: [[(x) => 10 - x, { c: 'b', a: 10, nom: 'OH^−', en: 3.5, dx: -16, dy: 18 }], [(x) => x - 10, { c: 'r', de: 10, nom: 'H_3O^+', en: 16, dx: 26, dy: 8 }], [() => 10, { c: 'v', t: 1, nom: 'Na^+', en: 14.4, dy: -7 }], [(x) => x, { c: 'g', t: 1, nom: 'Cl^−', en: 15, dx: -16 }]], objets: [['pt', 10, 0, '', 'n', { c: 'o' }], ['txt', 10.6, 1.4, 'équivalence', { c: 'o', s: 12, a: 'middle' }]] },
    dosage: { titre: 'Montage du dosage.', vue: [0, 9, -0.2, 11], l: 290, objets: [['rect', 1, 0, 3.4, 0.4, { f: 'g' }], ['seg', 1.5, 0.4, 1.5, 10.4, { e: 3 }], ['seg', 1.5, 8, 4.8, 8, { e: 3 }], ['rect', 4.8, 5.2, 0.5, 5.4, { f: 'w', c: 'n' }], ['rect', 4.8, 5.2, 0.5, 4.4, { f: 'r', c: 'r' }], ['rect', 4.55, 4.8, 1, 0.4, { f: 'n', c: 'n' }], ['seg', 5.05, 4.8, 5.05, 4, { e: 2.4 }], ['poly', [[4.75, 3.7], [4.75, 2.9], [3.7, 0.5], [6.4, 0.5], [5.35, 2.9], [5.35, 3.7]], { f: 'w', c: 'n' }], ['poly', [[4.18, 1.6], [3.7, 0.5], [6.4, 0.5], [5.92, 1.6]], { f: 'b', c: null }], ['txt', 5.7, 8, 'burette : acide', { a: 'start', s: 12, c: 'r' }], ['txt', 5.8, 5, 'robinet', { a: 'start', s: 12 }], ['txt', 6.4, 1.6, 'soude + BBT', { a: 'start', s: 12, c: 'b' }]] },
  },
  essentiel: [
    ['f', 'Dissolution', T`$\text{NaOH} \rightarrow \text{Na}^+ + \text{OH}^-$, totale et très exothermique.`],
    ['f', 'Acide fort – base forte', T`$\text{H}_3\text{O}^+ + \text{OH}^- \rightarrow 2\,\text{H}_2\text{O}$.`],
    ['f', 'Équivalence', T`$C_aV_a = C_bV_b$ (acide chlorhydrique et hydroxyde de sodium).`],
    ['p', 'Indicateurs', 'En milieu basique : bleu de bromothymol bleu, phénolphtaléine rose.'],
    ['r', 'Sécurité', 'La soude est corrosive : lunettes, gants ; ajouter la soude dans l’eau par petites quantités.'],
  ],
  exemples: [
    X('Préparer une solution de soude', T`Quelle masse d’hydroxyde de sodium ($M = 40$ g/mol) faut-il pour préparer 250 mL de solution à 0,2 mol/L ? Quelles sont les concentrations des ions ?`,
      T`$n = 0{,}2 \times 0{,}25 = 0{,}05$ mol. ¶ $m = 0{,}05 \times 40 = 2$ g. ¶ Dissociation totale.`,
      T`2 g ; $[\text{Na}^+] = [\text{OH}^-] = 0{,}2$ mol/L.`),
    X('Exploiter un dosage', T`On dose 20 mL d’une solution de soude par de l’acide chlorhydrique à 0,1 mol/L. L’indicateur vire pour 16 mL d’acide. Calculer la concentration de la soude, puis sa concentration massique.`,
      T`$C_b = \dfrac{C_aV_a}{V_b} = \dfrac{0{,}1 \times 16}{20} = 0{,}08$ mol/L. ¶ $C_m = 0{,}08 \times 40 = 3{,}2$ g/L.`,
      T`$C_b = 0{,}08$ mol/L, soit 3,2 g/L.`),
    X('Mélange qui n’est pas à l’équivalence', T`On mélange 100 mL de soude à 0,3 mol/L et 200 mL d’acide chlorhydrique à 0,1 mol/L. La solution est-elle acide ou basique ? Calculer la concentration de l’ion responsable.`,
      T`$n(\text{OH}^-) = 0{,}1 \times 0{,}3 = 0{,}03$ mol ; $n(\text{H}_3\text{O}^+) = 0{,}2 \times 0{,}1 = 0{,}02$ mol. ¶ Les ions hydroxyde sont en excès : il en reste $0{,}03 - 0{,}02 = 0{,}01$ mol. ¶ Volume total : 0,3 L.`,
      T`La solution est basique : $[\text{OH}^-] = \dfrac{0{,}01}{0{,}3} \approx 0{,}033$ mol/L.`),
  ],
  exercices: [
    C(1, 'L’ion responsable du caractère basique est :', T`$\text{Na}^+$ ¶ $\text{OH}^-$ ¶ $\text{H}_3\text{O}^+$ ¶ $\text{Cl}^-$`, 1, 'C’est l’ion hydroxyde.'),
    C(1, 'En présence de soude, la phénolphtaléine est :', T`incolore ¶ jaune ¶ rose ¶ verte`, 2, 'Elle est incolore en milieu acide ou neutre et rose en milieu basique.'),
    N(1, 'Quelle quantité d’ions hydroxyde, en millimoles, y a-t-il dans 50 mL de soude à 0,2 mol/L ?', 10, T`$n = 0{,}050 \times 0{,}2 = 0{,}01$ mol, soit 10 mmol.`, { unite: 'mmol', calc: () => 50 * 0.2 }),
    N(1, T`Quel volume d’acide chlorhydrique à 0,5 mol/L, en millilitres, faut-il pour neutraliser 25 mL de soude à 1 mol/L ?`, 50, T`$V_a = \dfrac{C_bV_b}{C_a} = \dfrac{1 \times 25}{0{,}5} = 50$ mL.`, { unite: 'mL', calc: () => 25 / 0.5 }),
    L(2, T`On dispose de trois flacons sans étiquette : eau salée, acide chlorhydrique, solution de soude. On n’a que du bleu de bromothymol et du nitrate d’argent.

1. Comment identifier les trois solutions ?
2. L’un des deux réactifs suffit-il ?
3. Prévoir le résultat avec le nitrate d’argent pour chaque flacon.`,
      T`On met quelques gouttes de chaque solution avec du **BBT** : **jaune** pour l’acide, **vert** pour l’eau salée, **bleu** pour la soude. ¶ **Oui**, le BBT suffit. ¶ L’eau salée et l’acide chlorhydrique donnent un **précipité blanc** de chlorure d’argent. La soude ne contient pas d’ions chlorure : elle donne un précipité **brun**, formé par les ions hydroxyde.`),
    N(2, T`On dissout 6 g d’hydroxyde de sodium impur dans l’eau. Il faut 280 mL d’acide chlorhydrique à 0,5 mol/L pour neutraliser la solution. Quelle est la pureté du produit, en pourcentage ? ($M = 40$ g/mol). Arrondir à l’unité.`, 93, T`$n(\text{OH}^-) = 0{,}28 \times 0{,}5 = 0{,}14$ mol, soit $0{,}14 \times 40 = 5{,}6$ g de soude pure. ¶ $\dfrac{5{,}6}{6} \times 100 \approx 93\ \%$.`, { unite: '%', tol: 0.5, calc: () => (5.6 / 6) * 100 }),
    L(2, T`On verse de la soude dans une solution contenant 0,02 mol d’ions $\text{Cu}^{2+}$.

1. Écrire l’équation-bilan et décrire l’observation.
2. Quel volume de soude à 0,5 mol/L faut-il pour précipiter tous les ions cuivre II ?
3. Quelle masse d’hydroxyde de cuivre II ($M = 97{,}5$ g/mol) obtient-on ?`,
      T`$\text{Cu}^{2+} + 2\,\text{OH}^- \rightarrow \text{Cu(OH)}_2$ : précipité **bleu** gélatineux. ¶ $n(\text{OH}^-) = 2 \times 0{,}02 = 0{,}04$ mol, donc $V = \dfrac{0{,}04}{0{,}5} = 0{,}08$ L : **80 mL**. ¶ $0{,}02 \times 97{,}5 =$ **1,95 g**.`),
    N(2, T`L’acide sulfurique libère deux ions $\text{H}_3\text{O}^+$ par molécule. Quel volume de soude à 0,1 mol/L, en millilitres, neutralise 10 mL d’acide sulfurique à 0,05 mol/L ?`, 10, T`$n(\text{H}_3\text{O}^+) = 2 \times 0{,}05 \times 10 = 1$ mmol. ¶ $V_b = \dfrac{1}{0{,}1} = 10$ mL.`, { unite: 'mL', calc: () => (2 * 0.05 * 10) / 0.1, tol: 1e-9 }),
    L(2, T`Le tableau donne la température d’un mélange : on verse peu à peu un acide dans 50 mL de soude.

| $V_a$ (mL) | 0 | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|---|
| $\theta$ (°C) | 25,0 | 26,8 | 28,2 | 29,3 | 30,1 | 29,3 | 28,6 |

1. Pourquoi la température augmente-t-elle, puis diminue-t-elle ?
2. Quel est, environ, le volume à l’équivalence ?
3. La soude a une concentration de 0,8 mol/L. Quelle est celle de l’acide ?`,
      T`La réaction est **exothermique** : elle chauffe tant qu’il reste des ions hydroxyde. Ensuite, l’acide ajouté, froid, ne réagit plus et **refroidit** le mélange. ¶ Au maximum de température : environ **40 mL**. ¶ $C_a = \dfrac{0{,}8 \times 50}{40} =$ **1 mol/L**.`),
    L(3, T`On mélange 150 mL d’acide chlorhydrique à 0,2 mol/L et 100 mL de soude à 0,25 mol/L.

1. Calculer les quantités d’ions $\text{H}_3\text{O}^+$ et $\text{OH}^-$ apportées.
2. Quelle est la couleur du bleu de bromothymol dans le mélange ?
3. Calculer les concentrations de tous les ions dans le mélange.
4. Quelle masse de sel obtient-on si l’on évapore toute l’eau ? (Le chlorure d’hydrogène restant s’échappe.)`,
      T`$n(\text{H}_3\text{O}^+) = 0{,}15 \times 0{,}2 = 0{,}03$ mol ; $n(\text{OH}^-) = 0{,}1 \times 0{,}25 = 0{,}025$ mol. ¶ L’acide est en excès de 0,005 mol : le BBT est **jaune**. ¶ Volume : 0,25 L. $[\text{H}_3\text{O}^+] = \dfrac{0{,}005}{0{,}25} =$ **0,02 mol/L** ; $[\text{Na}^+] = \dfrac{0{,}025}{0{,}25} =$ **0,1 mol/L** ; $[\text{Cl}^-] = \dfrac{0{,}03}{0{,}25} =$ **0,12 mol/L**. ($0{,}02 + 0{,}1 = 0{,}12$ : solution neutre.) ¶ 0,025 mol de NaCl, soit $0{,}025 \times 58{,}5 \approx$ **1,46 g**.`),
    L(3, T`**Contrôler un déboucheur.** Une étiquette annonce : « contient 100 g d’hydroxyde de sodium par litre ». Pour vérifier, un laboratoire dilue ce produit 25 fois, puis dose 10 mL de la solution diluée par de l’acide chlorhydrique à 0,05 mol/L. Trois essais donnent 19,6 mL ; 19,8 mL ; 19,7 mL.

1. Comment réaliser la dilution avec une fiole de 250 mL ?
2. Pourquoi faut-il diluer avant de doser ?
3. Calculer la concentration de la solution diluée, puis celle du déboucheur en mol/L et en g/L.
4. L’étiquette est-elle exacte, à 3 % près ?`,
      T`On prélève $\dfrac{250}{25} =$ **10 mL** à la pipette et on complète à 250 mL avec de l’eau distillée. ¶ Le produit est très concentré : le dosage direct demanderait un énorme volume d’acide, et la manipulation serait plus **dangereuse**. ¶ Moyenne : 19,7 mL. $C_d = \dfrac{0{,}05 \times 19{,}7}{10} =$ **0,0985 mol/L** ; déboucheur : $25 \times 0{,}0985 \approx$ **2,46 mol/L**, soit $2{,}4625 \times 40 =$ **98,5 g/L**. ¶ Écart : 1,5 g sur 100 g, soit 1,5 % : **oui**, l’étiquette est exacte.`),
  ],
  questions: [
    V('Pourquoi un flacon de soude mal bouché se recouvre-t-il d’un dépôt blanc ?', 'La soude réagit avec le dioxyde de carbone de l’air et forme du carbonate de sodium.'),
    V('Peut-on soigner une brûlure par un acide en versant de la soude dessus ?', 'Surtout pas. La réaction dégage de la chaleur et la soude brûle à son tour. Il faut rincer abondamment à l’eau.'),
    V('Que contient la solution à l’équivalence du dosage ?', T`De l’eau et les ions spectateurs $\text{Na}^+$ et $\text{Cl}^-$ : c’est de l’eau salée.`),
    V('Pourquoi la soude permet-elle de déboucher un évier ?', 'Elle transforme les graisses en savon soluble et attaque les matières organiques comme les cheveux.'),
  ],
  quiz: [
    Q('La dissolution de la soude dans l’eau :', T`refroidit la solution ¶ chauffe la solution ¶ ne change pas la température ¶ produit du dihydrogène`, 1, 'Elle est très exothermique.'),
    Q('Le bleu de bromothymol dans une solution de soude est :', T`jaune ¶ vert ¶ bleu ¶ incolore`, 2, 'Milieu basique.'),
    Q('À l’équivalence entre l’acide chlorhydrique et la soude :', T`les volumes sont toujours égaux ¶ les quantités d’ions hydronium et hydroxyde apportées sont égales ¶ la solution est basique ¶ il n’y a plus d’ions`, 1, T`$C_aV_a = C_bV_b$.`),
    Q('Un précipité couleur rouille avec la soude indique la présence d’ions :', T`cuivre II ¶ fer II ¶ fer III ¶ sodium`, 2, T`$\text{Fe(OH)}_3$.`),
    Q('La burette sert à :', T`prélever un volume fixe ¶ verser un volume variable avec précision ¶ peser ¶ chauffer`, 1, 'Elle est graduée et munie d’un robinet.'),
  ],
});
