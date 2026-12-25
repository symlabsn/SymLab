// Chimie Première S, C4 : le benzène. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { benzene } from '../lycee/molecules.js';
import { chimie } from './commun.js';

const HEXA = [[0, 1.5], [1.3, 0.75], [1.3, -0.75], [0, -1.5], [-1.3, -0.75], [-1.3, 0.75]];
const pose = (x, y, k = 1) => HEXA.map(([a, b]) => [x + a * k, y + b * k]);
const kekule = (x, y, debut) => {
  const p = pose(x, y);
  const dedans = pose(x, y, 0.78);
  return [['poly', p, { c: 'n' }], ...[debut, debut + 2, debut + 4].map((i) => ['seg', ...dedans[i % 6], ...dedans[(i + 1) % 6], { c: 'n' }])];
};

export default chapitre('pc-1ere-s:C4', {
  source: chimie('chapitre sur le benzène'),
  objectifs: T`
Décrire la structure de la molécule de benzène.
Expliquer la délocalisation des électrons et la stabilité du noyau.
Nommer des dérivés du benzène (ortho, méta, para).
Distinguer les réactions d’addition et de substitution du benzène.
Faire le bilan de matière d’une réaction avec un rendement.`,
  prerequis: T`
Alcanes et alcènes (chapitres C2 et C3).
Réactions d’addition et de substitution.
Bilan de matière.`,
  cours: T`
## 1. Un hydrocarbure très particulier
Le **benzène** est un liquide incolore, d’odeur forte, qui bout à 80 °C. Il est insoluble dans l’eau et dissout les graisses. On le tire du pétrole.

> **Danger.** Le benzène est très inflammable et **cancérogène**. Il est interdit dans les lycées et dans les produits de ménage. On n’inhale jamais de vapeurs d’essence, qui en contiennent.

L’analyse donne la formule brute **C₆H₆**. Par comparaison avec l’hexane C₆H₁₄, il manque huit atomes d’hydrogène : on s’attend à une molécule très insaturée, comme un alcène. Pourtant le benzène **ne décolore pas l’eau de brome** : il ne se comporte pas comme un alcène.

## 2. La structure de la molécule
- Les six atomes de carbone forment un **hexagone régulier**.
- Les douze atomes sont dans un **même plan**, et tous les angles valent **120°**.
- Les six liaisons carbone-carbone ont la **même longueur**, 0,140 nm : entre la liaison simple (0,154 nm) et la liaison double (0,134 nm).

[[structure]]

**Délocalisation.** Chaque carbone utilise trois électrons pour ses liaisons solides avec deux carbones et un hydrogène. Les **six électrons** qui restent ne sont pas localisés en trois doubles liaisons : ils circulent sur tout le cycle. On les représente par un **cercle** dans l’hexagone.

Kekulé avait proposé en 1865 un hexagone avec trois doubles liaisons alternées. Aucune des deux formules de Kekulé n’est exacte seule : la molécule réelle est un intermédiaire entre les deux.

Ce nuage de six électrons rend le cycle, appelé **noyau benzénique**, très **stable**. Les composés qui en contiennent un sont dits **aromatiques**.

**Règle de Hückel** (pour aller plus loin) : un cycle plan est aromatique s’il possède $4n + 2$ électrons délocalisés, avec $n$ entier. Pour le benzène, $n = 1$ donne bien 6.

## 3. Nommer les dérivés du benzène
On place le nom du groupe devant « benzène » : chlorobenzène C₆H₅–Cl, nitrobenzène C₆H₅–NO₂, méthylbenzène C₆H₅–CH₃ (nom usuel : **toluène**). Le groupe C₆H₅– s’appelle **phényle**. Le **styrène** est C₆H₅–CH=CH₂.

**Deux groupes** sur le noyau : trois isomères de position.

[[positions]]

- **ortho** (o-) : positions 1,2 ;
- **méta** (m-) : positions 1,3 ;
- **para** (p-) : positions 1,4.

**Plus de deux groupes** : on numérote en donnant les plus petits numéros possibles. Exemple : 1,3,5-trichlorobenzène.

**Noyaux accolés** : le naphtalène C₁₀H₈, dont on faisait les boules antimites.

## 4. Combustion
Dans l’air, le benzène brûle avec une flamme jaune et très **fuligineuse** (beaucoup de noir de fumée), car il est riche en carbone. Avec assez de dioxygène :

$$2\,\text{C}_6\text{H}_6 + 15\,\text{O}_2 \rightarrow 12\,\text{CO}_2 + 6\,\text{H}_2\text{O}$$

## 5. Réactions d’addition : difficiles
Elles détruisent le noyau stable ; il faut donc des conditions énergiques.

- **Hydrogénation** (nickel, 200 °C, pression) : on obtient le **cyclohexane**.

$$\text{C}_6\text{H}_6 + 3\,\text{H}_2 \rightarrow \text{C}_6\text{H}_{12}$$

- **Addition du dichlore** (à la lumière) : on obtient le 1,2,3,4,5,6-hexachlorocyclohexane.

$$\text{C}_6\text{H}_6 + 3\,\text{Cl}_2 \rightarrow \text{C}_6\text{H}_6\text{Cl}_6$$

L’un des stéréo-isomères de ce composé est le **lindane**, un insecticide aujourd’hui interdit dans la plupart des pays : il reste longtemps dans les sols et dans les graisses des animaux.

## 6. Réactions de substitution : les plus fréquentes
Un atome d’hydrogène est remplacé ; le noyau stable est **conservé**.

[[bilan]]

| Réaction | Conditions | Équation |
|---|---|---|
| Chloration | catalyseur FeCl₃ ou AlCl₃, sans lumière | C₆H₆ + Cl₂ → C₆H₅Cl + HCl |
| Nitration | acide nitrique, avec acide sulfurique | C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O |
| Sulfonation | acide sulfurique concentré | C₆H₆ + H₂SO₄ → C₆H₅SO₃H + H₂O |
| Alkylation (Friedel et Crafts) | catalyseur AlCl₃ | C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl |

**À retenir** : avec le dichlore, le résultat dépend des conditions. À la **lumière** : addition. Avec un **catalyseur** et sans lumière : substitution.

**Applications.** À partir du benzène, l’industrie fabrique des plastiques (polystyrène), des fibres (nylon), des colorants, des détergents, des médicaments (aspirine, paracétamol).

## 7. Erreurs fréquentes
- Croire que le benzène contient trois vraies doubles liaisons.
- Oublier que chaque sommet de l’hexagone représente un C **et** un H.
- Oublier le second produit (HCl ou H₂O) d’une substitution.
- Confondre addition (un seul produit) et substitution (deux produits).`,
  figures: {
    structure: { titre: 'Les deux formules de Kekulé, la représentation avec cercle et la formule développée.', vue: [0, 18, -0.8, 6], l: 490, objets: [...kekule(2, 3, 0), ['vec', 3.7, 3.2, 4.9, 3.2, '', { c: 'g', e: 1.6 }], ['vec', 4.9, 2.8, 3.7, 2.8, '', { c: 'g', e: 1.6 }], ...kekule(6.6, 3, 1), ['txt', 4.3, 0.4, 'formules de Kekulé', { s: 13, c: 'g' }], ...benzene(10.7, 3, 1.5), ['txt', 10.7, 0.4, 'électrons délocalisés', { s: 13, c: 'g' }], ['mol', [...pose(15.4, 3, 0.95).map(([a, b]) => ['C', a, b]), ...pose(15.4, 3, 1.75).map(([a, b]) => ['H', a, b])], [[0, 1, 2], [1, 2], [2, 3, 2], [3, 4], [4, 5, 2], [5, 0], ...[0, 1, 2, 3, 4, 5].map((i) => [i, i + 6])], { s: 14 }], ['txt', 15.4, -0.4, 'développée', { s: 13, c: 'g' }]] },
    positions: { titre: 'Les trois diméthylbenzènes : isomères ortho, méta et para.', vue: [0, 17, -0.8, 5.4], l: 460, objets: [...benzene(2.6, 2.6, 1.15, { subst: [[0, 'CH_3'], [1, 'CH_3']] }), ['txt', 2.8, -0.3, 'ortho (1,2)', { s: 14 }], ...benzene(8.3, 2.6, 1.15, { subst: [[0, 'CH_3'], [2, 'CH_3']] }), ['txt', 8.5, -0.3, 'méta (1,3)', { s: 14 }], ...benzene(14, 2.6, 1.15, { subst: [[0, 'CH_3'], [3, 'CH_3']] }), ['txt', 14, -0.6, 'para (1,4)', { s: 14 }]] },
    bilan: { titre: 'Substitution : un H est remplacé, le noyau reste. Exemple de la chloration.', vue: [0, 15, 0, 4.4], l: 450, objets: [...benzene(2, 2, 1.1, { subst: [[1, 'H']], cb: 'n' }), ['txt', 4.7, 2, '+  Cl_2', { s: 16 }], ['vec', 6, 2, 8, 2, 'FeCl_3', { c: 'n', dy: 14 }], ...benzene(9.9, 2, 1.1, { subst: [[1, 'Cl']] }), ['txt', 13, 2, '+  HCl', { s: 16 }]] },
  },
  essentiel: [
    ['p', 'Structure', 'C₆H₆ : hexagone régulier plan, angles de 120°, six liaisons C–C identiques de 0,140 nm.'],
    ['d', 'Délocalisation', 'Six électrons circulent sur tout le cycle : le noyau benzénique est très stable.'],
    ['p', 'Positions', 'ortho : 1,2 ; méta : 1,3 ; para : 1,4.'],
    ['p', 'Substitution (facile)', 'Un H est remplacé, le noyau est conservé, avec un catalyseur : Cl, NO₂, SO₃H, alkyle.'],
    ['p', 'Addition (difficile)', '3 H₂ donnent le cyclohexane ; 3 Cl₂, à la lumière, donnent C₆H₆Cl₆.'],
    ['v', 'Danger', 'Le benzène est cancérogène et inflammable : on ne le manipule pas au lycée.'],
  ],
  exemples: [
    X('Trouver un hydrocarbure aromatique', T`Un hydrocarbure aromatique à un seul noyau contient 90,6 % de carbone en masse. Sa masse molaire est 106 g/mol. Trouver sa formule brute et ses isomères.`,
      T`$x = \dfrac{0{,}906 \times 106}{12} \approx 8$ et $y = 0{,}094 \times 106 \approx 10$ : C₈H₁₀. ¶ Le noyau C₆ laisse deux carbones pour les groupes. ¶ Soit un groupe éthyle : éthylbenzène ; soit deux groupes méthyle : ortho-, méta- et para-diméthylbenzène.`,
      'C₈H₁₀ : quatre isomères aromatiques.'),
    X('Calculer un rendement', T`On fait réagir 39 g de benzène ($M = 78$ g/mol) avec du dichlore en excès, en présence de chlorure de fer(III). On obtient 45 g de chlorobenzène ($M = 112{,}5$ g/mol). Calculer le rendement.`,
      T`$\text{C}_6\text{H}_6 + \text{Cl}_2 \rightarrow \text{C}_6\text{H}_5\text{Cl} + \text{HCl}$. ¶ $n(\text{C}_6\text{H}_6) = \dfrac{39}{78} = 0{,}50$ mol, donc on attend 0,50 mol de chlorobenzène. ¶ $n(\text{obtenu}) = \dfrac{45}{112{,}5} = 0{,}40$ mol. ¶ $\eta = \dfrac{0{,}40}{0{,}50} = 0{,}80$.`,
      'Le rendement est 80 %.'),
    X('Reconnaître la réaction', T`On fait réagir du dichlore sur du benzène dans deux expériences. Dans la première on obtient du chlorure d’hydrogène, dans la seconde non. Interpréter.`,
      T`Première expérience : il se forme HCl, donc un H a été remplacé : c’est une substitution, faite avec un catalyseur et sans lumière. ¶ Seconde expérience : aucun autre produit, les atomes de chlore se sont tous fixés : c’est une addition, faite à la lumière.`,
      'Substitution (C₆H₅Cl + HCl) dans la première, addition (C₆H₆Cl₆) dans la seconde.'),
  ],
  exercices: [
    C(1, 'La molécule de benzène est :', 'un tétraèdre ¶ une chaîne linéaire ¶ un hexagone régulier plan ¶ un cycle à cinq carbones', 2, 'Six carbones et six hydrogènes dans le même plan.'),
    N(1, 'Calculer la masse molaire du toluène C₇H₈, en g/mol.', 92, T`$7 \times 12 + 8 = 92$ g/mol.`, { unite: 'g/mol', calc: () => 7 * 12 + 8 }),
    N(1, 'Combien de moles de dihydrogène faut-il pour transformer une mole de benzène en cyclohexane ?', 3, T`$\text{C}_6\text{H}_6 + 3\,\text{H}_2 \rightarrow \text{C}_6\text{H}_{12}$.`, { calc: () => (12 - 6) / 2 }),
    C(1, 'Deux groupes fixés aux sommets opposés du noyau sont en position :', 'ortho ¶ méta ¶ para ¶ alpha', 2, 'Positions 1 et 4.'),
    C(1, 'La nitration du benzène est une :', 'addition ¶ substitution ¶ combustion ¶ polymérisation', 1, 'Un H est remplacé par le groupe NO₂ et il se forme de l’eau.'),
    N(2, 'Calculer le pourcentage massique de carbone dans le benzène, arrondi au dixième.', 92.3, T`$\dfrac{72}{78} \times 100 \approx 92{,}3$.`, { unite: '%', tol: 0.05, calc: () => (72 / 78) * 100 }),
    L(2, T`Écrire les formules des composés suivants (utiliser C₆H₅ ou un hexagone) :

1. éthylbenzène ;
2. para-dichlorobenzène ;
3. 1,3,5-triméthylbenzène ;
4. styrène. Quelle réaction le styrène peut-il donner que le toluène ne donne pas ?`,
      T`C₆H₅–CH₂–CH₃. ¶ Hexagone portant un Cl en position 1 et un Cl en position 4. ¶ Hexagone portant un CH₃ en positions 1, 3 et 5. ¶ C₆H₅–CH=CH₂ ; sa double liaison hors du noyau permet les **additions** (eau de brome décolorée) et la **polymérisation**.`),
    N(2, 'On veut préparer 24,6 g de nitrobenzène (M = 123 g/mol) à partir de benzène (M = 78 g/mol) avec un rendement de 80 %. Quelle masse de benzène, en grammes, faut-il ?', 19.5, T`$n = \dfrac{24{,}6}{123} = 0{,}20$ mol de nitrobenzène. ¶ Benzène : $\dfrac{0{,}20}{0{,}80} = 0{,}25$ mol. ¶ $m = 0{,}25 \times 78 = 19{,}5$ g.`, { unite: 'g', calc: () => (24.6 / 123 / 0.8) * 78, tol: 1e-6 }),
    L(2, T`On dispose de trois liquides : hexane, hex-1-ène et benzène.

1. Écrire leurs formules brutes.
2. Quel liquide décolore l’eau de brome à l’obscurité ? Écrire l’équation.
3. Comment brûlent-ils dans l’air ? Lequel donne le plus de noir de fumée ? Justifier par le pourcentage de carbone.`,
      T`C₆H₁₄, C₆H₁₂, C₆H₆. ¶ L’**hex-1-ène** : C₆H₁₂ + Br₂ → C₆H₁₂Br₂ (1,2-dibromohexane). ¶ Pourcentages de carbone : hexane $\dfrac{72}{86} \approx 0{,}84$ ; hexène $\dfrac{72}{84} \approx 0{,}86$ ; benzène $\dfrac{72}{78} \approx 0{,}92$. Le **benzène**, plus riche en carbone, fume le plus.`),
    N(2, 'Le lindane a pour formule C₆H₆Cl₆ (Cl : 35,5 g/mol). Calculer son pourcentage massique de chlore, arrondi à l’unité.', 73, T`$M = 72 + 6 + 6 \times 35{,}5 = 291$ g/mol. ¶ $\dfrac{213}{291} \times 100 \approx 73$.`, { unite: '%', tol: 0.5, calc: () => (213 / 291) * 100 }),
    L(3, T`Un hydrocarbure A a pour formule C₈H₈. Il décolore l’eau de brome. L’hydrogénation douce de A donne B, de formule C₈H₁₀ ; l’hydrogénation poussée donne C, de formule C₈H₁₆.

1. Combien de molécules de H₂ sont fixées dans chaque cas ?
2. Que peut-on en déduire sur la structure de A ?
3. Donner les formules et les noms de A, B et C.
4. A se polymérise. Écrire l’équation et nommer le polymère.`,
      T`De C₈H₈ à C₈H₁₀ : **une** ; de C₈H₈ à C₈H₁₆ : **quatre**. ¶ A contient une double liaison ordinaire et un noyau benzénique, qui fixe trois H₂. ¶ A : C₆H₅–CH=CH₂, **styrène** ; B : C₆H₅–C₂H₅, **éthylbenzène** ; C : C₆H₁₁–C₂H₅, **éthylcyclohexane**. ¶ $n\,(\text{C}_6\text{H}_5{-}\text{CH}{=}\text{CH}_2) \rightarrow {-}(\text{CH}(\text{C}_6\text{H}_5){-}\text{CH}_2)_n{-}$ : **polystyrène**.`),
    N(3, 'La combustion complète de 0,10 mol d’un hydrocarbure aromatique à un seul noyau, dont le groupe fixé est saturé, donne 7,2 g d’eau. Combien d’atomes de carbone sa molécule contient-elle ? (formule CₙH₂ₙ₋₆)', 7, T`$n(\text{H}_2\text{O}) = \dfrac{7{,}2}{18} = 0{,}40$ mol, soit 4 mol d’eau par mole : 8 atomes d’hydrogène. ¶ $2n - 6 = 8$ donc $n = 7$ : le toluène C₇H₈.`, { calc: () => ((7.2 / 18 / 0.1) * 2 + 6) / 2, tol: 1e-6 }),
    L(3, T`**Problème : du benzène au polystyrène.** Une usine suit la chaîne : benzène + éthylène → éthylbenzène ; éthylbenzène → styrène + dihydrogène ; styrène → polystyrène. Les rendements sont 90 %, 85 % et 95 %.

1. Écrire les trois équations avec les formules brutes.
2. Calculer le rendement global.
3. Quelle masse de benzène faut-il pour fabriquer 1,0 tonne de polystyrène ? ($M$ : benzène 78, styrène 104 g/mol)
4. Pourquoi faut-il recycler les gobelets en polystyrène ?`,
      T`$\text{C}_6\text{H}_6 + \text{C}_2\text{H}_4 \rightarrow \text{C}_8\text{H}_{10}$ ; $\text{C}_8\text{H}_{10} \rightarrow \text{C}_8\text{H}_8 + \text{H}_2$ ; $n\,\text{C}_8\text{H}_8 \rightarrow (\text{C}_8\text{H}_8)_n$. ¶ $0{,}90 \times 0{,}85 \times 0{,}95 \approx 0{,}727$, soit **73 %** environ. ¶ $\dfrac{1000}{104} \approx 9{,}62$ kmol de motifs ; benzène : $\dfrac{9{,}62}{0{,}727} \approx 13{,}2$ kmol, soit $13{,}2 \times 78 \approx$ **1 030 kg**. ¶ Il vient du pétrole, non renouvelable, et ne se décompose pas dans la nature.`),
  ],
  questions: [
    V('Pourquoi le benzène ne décolore-t-il pas l’eau de brome ?', 'Ses électrons sont délocalisés sur le cycle : il n’a pas de vraie double liaison à ouvrir, et l’addition détruirait son noyau stable.'),
    V('Quelle preuve a-t-on que les six liaisons C–C sont identiques ?', 'Elles ont toutes la même longueur, 0,140 nm.'),
    V('Que signifie « aromatique » en chimie ?', 'Qui contient un cycle stable à électrons délocalisés, comme le noyau benzénique ; cela n’a plus de rapport direct avec l’odeur.'),
    V('À quoi sert le chlorure de fer(III) dans la chloration ?', 'C’est un catalyseur : il accélère la substitution et se retrouve intact à la fin.'),
  ],
  quiz: [
    Q('La longueur des liaisons C–C dans le benzène est :', 'celle d’une simple liaison ¶ celle d’une double liaison ¶ intermédiaire entre les deux ¶ différente pour chaque liaison', 2, '0,140 nm, entre 0,134 et 0,154 nm.'),
    Q('Le cercle dans l’hexagone représente :', 'un atome ¶ six électrons délocalisés ¶ une charge ¶ une liaison triple', 1, 'Les six électrons circulent sur tout le cycle.'),
    Q('Le toluène est :', 'le chlorobenzène ¶ le méthylbenzène ¶ le nitrobenzène ¶ le cyclohexane', 1, 'C₆H₅–CH₃.'),
    Q('À la lumière, le dichlore donne avec le benzène :', 'C₆H₅Cl et HCl ¶ C₆H₆Cl₆ ¶ C₆H₁₂ ¶ aucune réaction', 1, 'C’est une addition de trois molécules de Cl₂.'),
    Q('Dans une réaction de substitution, le noyau benzénique :', 'est détruit ¶ est conservé ¶ s’ouvre en chaîne ¶ perd un carbone', 1, 'Seul un H est remplacé.'),
    Q('Le nombre de diméthylbenzènes isomères est :', '2 ¶ 3 ¶ 4 ¶ 6', 1, 'Ortho, méta et para.'),
  ],
  controles: [
    ['C8H10', () => [(96 / 106) * 100, 90.6, 0.05]],
    ['benzene', () => [(1000 / 104 / (0.9 * 0.85 * 0.95)) * 78, 1030, 3]],
  ],
});
