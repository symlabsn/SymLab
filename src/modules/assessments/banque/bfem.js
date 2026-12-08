// Exercices de 3e préparant le BFEM. Format et règles : docs/EXERCICES.md.
// Chaque réponse numérique (`answer`) est recalculée par tests/unit/exercices-reponses.test.js.

const md = String.raw;
const DATE = '2026-12-08';
const reprise = (note) => ({ version: '1.0', status: 'publiee', changelog: [{ version: '1.0', date: DATE, note }] });
const nouveau = () => reprise('Première version publiée.');

export const BFEM_EXERCISES = [
  // ---------------------------------------------------------------- Mathématiques
  {
    id: 'bfem-maths-racines-factorisation',
    ...reprise('Reprise de la page Examens : corrigé de la question sur C ajouté, résolution d’équation ajoutée.'),
    title: 'Racines carrées et factorisation',
    subject: 'maths', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['maths-3e:A1', 'maths-3e:A2'],
    statement: md`On pose $a = 2\sqrt{5} + 3$ et $b = 2\sqrt{5} - 3$.`,
    questions: [
      { id: '1', points: 1.5, text: md`Calculer $a^2$ et $b^2$.`,
        solution: md`$a^2 = (2\sqrt5)^2 + 2 \times 2\sqrt5 \times 3 + 3^2 = 20 + 12\sqrt5 + 9 = 29 + 12\sqrt5$.

De même $b^2 = 29 - 12\sqrt5$.` },
      { id: '2', points: 0.5, text: md`Calculer $a \times b$.`, answer: { value: 11 },
        solution: md`$a \times b = (2\sqrt5)^2 - 3^2 = 20 - 9 = 11$ (identité $(x+y)(x-y) = x^2 - y^2$).` },
      { id: '3', points: 1, text: md`Écrire $C = \dfrac{\sqrt{585}}{\sqrt{13}}$ sous la forme $k\sqrt5$, où $k$ est un entier. Donner $k$.`,
        answer: { value: 3, label: 'k' },
        solution: md`$C = \sqrt{\dfrac{585}{13}} = \sqrt{45} = \sqrt{9 \times 5} = 3\sqrt5$, donc $k = 3$.` },
      { id: '4', points: 1, text: md`Factoriser $A(x) = (2x+1)^2 - 9$ et $B(x) = (x-2)(2x+3) + x^2 - 4$.`,
        solution: md`$A(x) = (2x+1-3)(2x+1+3) = (2x-2)(2x+4) = 4(x-1)(x+2)$.

$x^2 - 4 = (x-2)(x+2)$, donc $B(x) = (x-2)\big[(2x+3) + (x+2)\big] = (x-2)(3x+5)$.` },
      { id: '5', points: 1, text: md`Résoudre l’équation $B(x) = 0$.`,
        solution: md`Un produit est nul si l’un de ses facteurs est nul : $x - 2 = 0$ ou $3x + 5 = 0$.

Les solutions sont $2$ et $-\dfrac{5}{3}$.` },
    ],
  },
  {
    id: 'bfem-maths-triangle-rectangle',
    ...reprise('Reprise de la page Examens (« Thalès et Trigonométrie ») : titre corrigé, tangente et angle ajoutés au corrigé.'),
    title: 'Triangle rectangle : trigonométrie et hauteur',
    subject: 'maths', level: '3e', exam: 'bfem', difficulty: 1, duration: 25,
    refs: ['maths-3e:G3'],
    statement: md`$ABC$ est un triangle rectangle en $A$ tel que $AB = 6$ cm et $AC = 8$ cm. $H$ est le pied de la hauteur issue de $A$.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer $BC$.`, answer: { value: 10, unit: 'cm' },
        solution: md`Théorème de Pythagore : $BC^2 = AB^2 + AC^2 = 36 + 64 = 100$, donc $BC = 10$ cm.` },
      { id: '2a', points: 0.5, text: md`Calculer $\cos \widehat{ABC}$.`, answer: { value: 0.6 },
        solution: md`$\cos \widehat{ABC} = \dfrac{AB}{BC} = \dfrac{6}{10} = 0{,}6$.` },
      { id: '2b', points: 0.5, text: md`Calculer $\sin \widehat{ABC}$.`, answer: { value: 0.8 },
        solution: md`$\sin \widehat{ABC} = \dfrac{AC}{BC} = \dfrac{8}{10} = 0{,}8$.` },
      { id: '2c', points: 0.5, text: md`Calculer $\tan \widehat{ABC}$ (valeur exacte ou arrondie au centième).`, answer: { value: 4 / 3, tolerance: 0.01 },
        solution: md`$\tan \widehat{ABC} = \dfrac{AC}{AB} = \dfrac{8}{6} = \dfrac{4}{3} \approx 1{,}33$.` },
      { id: '3', points: 1, text: md`En déduire une mesure de l’angle $\widehat{ABC}$ arrondie au degré.`, answer: { value: 53, unit: '°', tolerance: 0.5 },
        solution: md`À la calculatrice, $\cos \widehat{ABC} = 0{,}6$ donne $\widehat{ABC} \approx 53{,}13°$, soit $53°$ au degré près.` },
      { id: '4', points: 1.5, text: md`Calculer $AH$.`, answer: { value: 4.8, unit: 'cm' },
        solution: md`On calcule l’aire du triangle de deux façons : $\dfrac{AB \times AC}{2} = \dfrac{BC \times AH}{2}$.

Donc $AH = \dfrac{AB \times AC}{BC} = \dfrac{6 \times 8}{10} = 4{,}8$ cm.` },
    ],
  },
  {
    id: 'bfem-maths-systeme-tabaski',
    ...reprise('Reprise de la page Examens : question de vérification ajoutée.'),
    title: 'Les moutons de la Tabaski : système d’équations',
    subject: 'maths', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['maths-3e:A3'],
    statement: md`Avant la Tabaski, un père de famille achète au marché 3 béliers et 2 chèvres pour 440 000 F. Son voisin achète au même vendeur, aux mêmes prix, 2 béliers et 4 chèvres pour 480 000 F.

On note $x$ le prix d’un bélier et $y$ le prix d’une chèvre, en francs CFA.`,
    questions: [
      { id: '1', points: 1.5, text: md`Traduire l’énoncé par un système de deux équations.`,
        solution: md`$\begin{cases} 3x + 2y = 440\,000 \\ 2x + 4y = 480\,000 \end{cases}$` },
      { id: '2', points: 1.25, text: md`Résoudre le système : quel est le prix d’un bélier ?`, answer: { value: 100000, unit: 'F' },
        solution: md`La deuxième équation divisée par 2 donne $x + 2y = 240\,000$. En la soustrayant à la première : $2x = 200\,000$, donc $x = 100\,000$ F.` },
      { id: '3', points: 1.25, text: md`Quel est le prix d’une chèvre ?`, answer: { value: 70000, unit: 'F' },
        solution: md`$2y = 240\,000 - 100\,000 = 140\,000$, donc $y = 70\,000$ F.

Vérification : $3 \times 100\,000 + 2 \times 70\,000 = 440\,000$ et $2 \times 100\,000 + 4 \times 70\,000 = 480\,000$.` },
      { id: '4', points: 1, text: md`Combien coûteraient 4 béliers et 3 chèvres ? Un client qui dispose de 600 000 F peut-il les acheter ?`, answer: { value: 610000, unit: 'F' },
        solution: md`$4 \times 100\,000 + 3 \times 70\,000 = 610\,000$ F. C’est plus que 600 000 F : il lui manque 10 000 F.` },
    ],
  },
  {
    id: 'bfem-maths-statistiques-notes',
    ...reprise('Reprise de la page Examens : moyenne exacte, pourcentage ajouté.'),
    title: 'Statistiques : les notes d’une classe',
    subject: 'maths', level: '3e', exam: 'bfem', difficulty: 1, duration: 25,
    refs: ['maths-3e:A5'],
    statement: md`Voici les notes sur 20 obtenues par neuf élèves de 3e à un devoir :

8 ; 12 ; 10 ; 14 ; 8 ; 15 ; 12 ; 10 ; 12.`,
    questions: [
      { id: '1', points: 1.5, text: md`Dresser le tableau des effectifs et des effectifs cumulés croissants.`,
        solution: md`| Note | 8 | 10 | 12 | 14 | 15 |
|---|---|---|---|---|---|
| Effectif | 2 | 2 | 3 | 1 | 1 |
| Effectif cumulé croissant | 2 | 4 | 7 | 8 | 9 |` },
      { id: '2', points: 1.5, text: md`Calculer la moyenne de la classe, arrondie au centième.`, answer: { value: 11.22, tolerance: 0.005 },
        solution: md`$\bar x = \dfrac{8 \times 2 + 10 \times 2 + 12 \times 3 + 14 + 15}{9} = \dfrac{101}{9} \approx 11{,}22$.` },
      { id: '3', points: 1, text: md`Déterminer la médiane de cette série.`, answer: { value: 12 },
        solution: md`L’effectif total est 9 : la médiane est la 5e note dans l’ordre croissant (8, 8, 10, 10, **12**, 12, 12, 14, 15), soit 12.` },
      { id: '4', points: 1, text: md`Quel pourcentage des élèves a obtenu au moins 12 ? (arrondi au dixième)`, answer: { value: 55.6, unit: '%', tolerance: 0.05 },
        solution: md`5 élèves sur 9 ont au moins 12 : $\dfrac{5}{9} \times 100 \approx 55{,}6\ \%$.` },
    ],
  },

  // ---------------------------------------------------------------- Sciences physiques
  {
    id: 'bfem-pc-lentille-convergente',
    ...reprise('Reprise de la page Examens : position et taille de l’image déterminées par la construction.'),
    title: 'Image donnée par une lentille convergente',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['pc-3e:P1'],
    statement: md`Un objet $AB$ de hauteur 4 cm est placé perpendiculairement à l’axe optique d’une lentille convergente de distance focale $f = 10$ cm. Le point $A$ est sur l’axe, à 15 cm devant le centre optique $O$.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la vergence $C$ de la lentille.`, answer: { value: 10, unit: 'δ' },
        solution: md`$C = \dfrac{1}{f} = \dfrac{1}{0{,}10\ \text{m}} = 10$ dioptries ($\delta$). La distance focale s’exprime en mètres.` },
      { id: '2', points: 2, text: md`Construire l’image $A'B'$ de l’objet (échelle : 1 cm sur le schéma pour 5 cm en réalité), à l’aide de deux rayons particuliers issus de $B$.`,
        solution: md`- Le rayon issu de $B$ qui passe par $O$ n’est pas dévié.
- Le rayon issu de $B$ parallèle à l’axe ressort en passant par le foyer image $F'$.

$B'$ est à l’intersection de ces deux rayons ; $A'$ est sur l’axe, à la verticale de $B'$.` },
      { id: '3', points: 1, text: md`Mesurer sur la construction la distance $OA'$ entre la lentille et l’image (en cm réels).`, answer: { value: 30, unit: 'cm', tolerance: 1 },
        solution: md`On lit 6 cm sur le schéma, soit $OA' = 30$ cm. (Au lycée, la relation de conjugaison $\dfrac{1}{OA'} = \dfrac{1}{f} - \dfrac{1}{OA}$ le confirme : $\dfrac{1}{10} - \dfrac{1}{15} = \dfrac{1}{30}$.)` },
      { id: '4', points: 1, text: md`Quelle est la taille de l’image $A'B'$ ? Préciser sa nature et son sens.`, answer: { value: 8, unit: 'cm', tolerance: 0.5 },
        solution: md`On lit $A'B' = 8$ cm : l’image est **réelle** (on peut la recueillir sur un écran), **renversée** et deux fois plus grande que l’objet.` },
    ],
  },
  {
    id: 'bfem-pc-energie-electrique',
    ...reprise('Reprise de la page Examens : question sur les lampes à LED ajoutée.'),
    title: 'Puissance et énergie électriques à la maison',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 1, duration: 25,
    refs: ['pc-3e:P7'],
    statement: md`Dans une maison, 5 lampes de 60 W chacune et un téléviseur de 100 W fonctionnent ensemble 4 heures par jour. On prendra 120 F pour le prix d’un kilowattheure (kWh).`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la puissance totale des appareils en fonctionnement.`, answer: { value: 400, unit: 'W' },
        solution: md`$P = 5 \times 60 + 100 = 400$ W.` },
      { id: '2a', points: 1, text: md`Calculer l’énergie électrique consommée en une journée, en kWh.`, answer: { value: 1.6, unit: 'kWh' },
        solution: md`$E = P \times t = 400\ \text{W} \times 4\ \text{h} = 1\,600$ Wh $= 1{,}6$ kWh.` },
      { id: '2b', points: 1, text: md`Exprimer cette énergie en joules.`, answer: { value: 5.76e6, unit: 'J', tolerance: 0.005e6 },
        solution: md`$E = 400\ \text{W} \times (4 \times 3\,600)\ \text{s} = 5\,760\,000$ J $= 5{,}76 \times 10^6$ J.` },
      { id: '3', points: 1, text: md`Calculer le coût de cette consommation pour une journée.`, answer: { value: 192, unit: 'F' },
        solution: md`$1{,}6 \times 120 = 192$ F.` },
      { id: '4', points: 1, text: md`On remplace les 5 lampes par des lampes à LED de 12 W qui éclairent autant. Quelle somme économise-t-on sur un mois de 30 jours ?`, answer: { value: 3456, unit: 'F' },
        solution: md`Économie de puissance : $5 \times (60 - 12) = 240$ W, soit $240 \times 4 = 960$ Wh $= 0{,}96$ kWh par jour.

Sur 30 jours : $0{,}96 \times 30 \times 120 = 3\,456$ F.` },
    ],
  },
  {
    id: 'bfem-pc-solution-bissap',
    ...nouveau(),
    title: 'Concentration d’un jus de bissap sucré',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['pc-3e:C1'],
    statement: md`Pour préparer 2 L de jus de bissap, Awa dissout 300 g de sucre (saccharose, de formule $C_{12}H_{22}O_{11}$) dans l’infusion de fleurs d’oseille. On admet que le volume de la solution reste égal à 2 L.

Masses molaires atomiques : $M(C) = 12$ g/mol ; $M(H) = 1$ g/mol ; $M(O) = 16$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la concentration massique du jus en sucre.`, answer: { value: 150, unit: 'g/L' },
        solution: md`$C_m = \dfrac{m}{V} = \dfrac{300}{2} = 150$ g/L.` },
      { id: '2', points: 1, text: md`Calculer la masse molaire du saccharose.`, answer: { value: 342, unit: 'g/mol' },
        solution: md`$M = 12 \times 12 + 22 \times 1 + 11 \times 16 = 144 + 22 + 176 = 342$ g/mol.` },
      { id: '3', points: 1, text: md`En déduire la concentration molaire du jus en sucre (au centième).`, answer: { value: 0.44, unit: 'mol/L', tolerance: 0.005 },
        solution: md`$C = \dfrac{C_m}{M} = \dfrac{150}{342} \approx 0{,}44$ mol/L.` },
      { id: '4', points: 1, text: md`Le jus est trop sucré : Awa ajoute 1 L d’eau. Calculer la nouvelle concentration massique.`, answer: { value: 100, unit: 'g/L' },
        solution: md`La masse de sucre ne change pas lors d’une dilution : $C_m' = \dfrac{300}{2 + 1} = 100$ g/L.` },
      { id: '5', points: 1, text: md`Quel volume d’eau aurait-il fallu ajouter aux 2 L de départ pour obtenir 60 g/L ?`, answer: { value: 3, unit: 'L' },
        solution: md`Volume final : $V = \dfrac{300}{60} = 5$ L. Il faut donc ajouter $5 - 2 = 3$ L d’eau.` },
    ],
  },
  {
    id: 'bfem-pc-hydrocarbures-butane',
    ...reprise('Reprise de la page Examens : combustion du gaz d’une bonbonne ajoutée.'),
    title: 'Le butane de la bonbonne de gaz',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['pc-3e:C4'],
    statement: md`Un alcane gazeux a une densité par rapport à l’air $d = 2$. On rappelle que $M = 29\,d$ (en g/mol) et qu’un alcane a pour formule générale $C_nH_{2n+2}$.

Masses molaires : $M(C) = 12$ g/mol ; $M(H) = 1$ g/mol ; $M(CO_2) = 44$ g/mol.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer la masse molaire de cet alcane.`, answer: { value: 58, unit: 'g/mol' },
        solution: md`$M = 29 \times 2 = 58$ g/mol.` },
      { id: '2', points: 1, text: md`Déterminer $n$ et la formule brute de l’alcane.`, answer: { value: 4, label: 'n' },
        solution: md`$M = 12n + 2n + 2 = 14n + 2 = 58$, donc $n = 4$ : c’est le butane $C_4H_{10}$.` },
      { id: '3', points: 1.5, text: md`Écrire les formules semi-développées des deux isomères de cette formule brute et les nommer.`,
        solution: md`- $CH_3-CH_2-CH_2-CH_3$ : butane ;
- $CH_3-CH(CH_3)-CH_3$ : méthylpropane.` },
      { id: '4', points: 0.75, text: md`Écrire l’équation-bilan de la combustion complète du butane.`,
        solution: md`$2\,C_4H_{10} + 13\,O_2 \longrightarrow 8\,CO_2 + 10\,H_2O$` },
      { id: '5', points: 0.75, text: md`Une bonbonne contient 6 kg de butane. Quelle masse de dioxyde de carbone sa combustion complète rejette-t-elle ? (en kg, au dixième)`, answer: { value: 18.2, unit: 'kg', tolerance: 0.05 },
        solution: md`$n(C_4H_{10}) = \dfrac{6\,000}{58} \approx 103{,}4$ mol. D’après l’équation, 1 mol de butane donne 4 mol de $CO_2$ : $n(CO_2) \approx 413{,}8$ mol.

$m(CO_2) = 413{,}8 \times 44 \approx 18\,207$ g $\approx 18{,}2$ kg.` },
    ],
  },
  {
    id: 'bfem-pc-travail-puissance',
    ...nouveau(),
    title: 'Charger des sacs de riz au port',
    subject: 'pc', level: '3e', exam: 'bfem', difficulty: 1, duration: 25,
    refs: ['pc-3e:P3', 'pc-3e:P4'],
    statement: md`Au port de Dakar, un docker soulève un sac de riz de 50 kg du sol jusqu’au plateau d’un camion situé à 1,2 m de hauteur. Il met 2 s. On prendra $g = 10$ N/kg.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer le poids du sac.`, answer: { value: 500, unit: 'N' },
        solution: md`$P = m \times g = 50 \times 10 = 500$ N.` },
      { id: '2', points: 1, text: md`Représenter le poids du sac (échelle : 1 cm pour 100 N) et donner ses caractéristiques.`,
        solution: md`Point d’application : centre de gravité du sac ; direction : verticale ; sens : vers le bas ; intensité : 500 N (flèche de 5 cm).` },
      { id: '3', points: 1.5, text: md`Le docker exerce une force verticale d’intensité égale au poids. Calculer le travail de cette force pendant la montée.`, answer: { value: 600, unit: 'J' },
        solution: md`La force et le déplacement ont même direction et même sens : $W = F \times h = 500 \times 1{,}2 = 600$ J. (Le travail du poids, lui, est résistant : $-600$ J.)` },
      { id: '4', points: 1, text: md`Calculer la puissance moyenne développée par le docker.`, answer: { value: 300, unit: 'W' },
        solution: md`$\mathcal{P} = \dfrac{W}{t} = \dfrac{600}{2} = 300$ W.` },
      { id: '5', points: 0.5, text: md`Il charge 120 sacs en une heure. Quel travail minimal fournit-il, en kJ ?`, answer: { value: 72, unit: 'kJ' },
        solution: md`$120 \times 600 = 72\,000$ J $= 72$ kJ (sans compter l’énergie dépensée pour se déplacer et redescendre).` },
    ],
  },

  // ---------------------------------------------------------------- SVT
  {
    id: 'bfem-svt-quotient-respiratoire',
    ...nouveau(),
    title: 'Échanges respiratoires et énergie',
    subject: 'svt', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['svt-3e:L3', 'svt-3e:L4'],
    statement: md`Au repos, on mesure pendant 10 minutes les échanges gazeux respiratoires d’un élève : il consomme 2,5 L de dioxygène ($O_2$) et rejette 2,0 L de dioxyde de carbone ($CO_2$).

Le quotient respiratoire est $QR = \dfrac{\text{volume de } CO_2 \text{ rejeté}}{\text{volume de } O_2 \text{ consommé}}$.

Oxydation complète du glucose : $C_6H_{12}O_6 + 6\,O_2 \longrightarrow 6\,CO_2 + 6\,H_2O$.
Oxydation complète d’une graisse (la trioléine) : $C_{57}H_{104}O_6 + 80\,O_2 \longrightarrow 57\,CO_2 + 52\,H_2O$.`,
    questions: [
      { id: '1', points: 1, text: md`Calculer le quotient respiratoire de l’élève.`, answer: { value: 0.8 },
        solution: md`$QR = \dfrac{2{,}0}{2{,}5} = 0{,}8$.` },
      { id: '2a', points: 0.5, text: md`Calculer le quotient respiratoire de l’oxydation du glucose.`, answer: { value: 1 },
        solution: md`À volume égal, les gaz contiennent autant de molécules : $QR = \dfrac{6}{6} = 1$.` },
      { id: '2b', points: 0.75, text: md`Calculer le quotient respiratoire de l’oxydation de la trioléine (au centième).`, answer: { value: 0.71, tolerance: 0.005 },
        solution: md`$QR = \dfrac{57}{80} \approx 0{,}71$.` },
      { id: '3', points: 1.25, text: md`Que peut-on dire des nutriments oxydés par cet élève au repos ?`,
        solution: md`Son QR (0,8) est compris entre celui des lipides (environ 0,7) et celui des glucides (1) : ses cellules oxydent un mélange de nutriments (glucides, lipides et un peu de protides), et non du glucose seul.` },
      { id: '4a', points: 0.75, text: md`La consommation d’un litre de dioxygène libère environ 20 kJ. Calculer l’énergie libérée en 10 minutes.`, answer: { value: 50, unit: 'kJ' },
        solution: md`$2{,}5 \times 20 = 50$ kJ.` },
      { id: '4b', points: 0.75, text: md`En déduire la dépense énergétique de l’élève sur 24 heures, s’il restait au repos.`, answer: { value: 7200, unit: 'kJ' },
        solution: md`24 h représentent $6 \times 24 = 144$ périodes de 10 minutes : $50 \times 144 = 7\,200$ kJ. C’est l’ordre de grandeur du métabolisme de base d’un adolescent.` },
    ],
  },
  {
    id: 'bfem-svt-groupes-sanguins',
    ...nouveau(),
    title: 'Groupes sanguins et transfusion',
    subject: 'svt', level: '3e', exam: 'bfem', difficulty: 2, duration: 25,
    refs: ['svt-3e:L9'],
    statement: md`Pour déterminer son groupe sanguin, Fatou dépose trois gouttes de son sang sur une plaque et ajoute à chacune un sérum test : anti-A, anti-B, puis anti-A + anti-B. On observe une agglutination (formation de petits amas) avec le sérum anti-A et avec le sérum anti-A + anti-B, mais pas avec le sérum anti-B.`,
    questions: [
      { id: '1', points: 1, text: md`Quel est le groupe sanguin de Fatou ? Justifier.`,
        solution: md`Ses hématies sont agglutinées par les anticorps anti-A : elles portent l’agglutinogène (antigène) A. Elles ne réagissent pas aux anti-B : pas d’agglutinogène B. Fatou est du **groupe A**.` },
      { id: '2', points: 1, text: md`Quelles agglutinines (anticorps) son plasma contient-il ?`,
        solution: md`Son plasma contient des agglutinines **anti-B**. Il ne peut pas contenir d’anti-A, qui agglutineraient ses propres hématies.` },
      { id: '3', points: 1.5, text: md`Son frère Ousmane est du groupe O. Ousmane peut-il donner son sang à Fatou ? Fatou peut-elle donner son sang à Ousmane ?`,
        solution: md`- Ousmane → Fatou : **oui**. Les hématies du groupe O ne portent ni A ni B ; les anti-B du plasma de Fatou ne les agglutinent pas.
- Fatou → Ousmane : **non**. Le plasma d’Ousmane contient des anti-A et des anti-B : les anti-A agglutineraient les hématies A reçues.` },
      { id: '4', points: 1.5, text: md`Expliquer pourquoi on dit que le groupe O est « donneur universel » et le groupe AB « receveur universel ».`,
        solution: md`Le receveur ne doit pas avoir d’anticorps contre les agglutinogènes des hématies reçues.

- Les hématies O ne portent aucun agglutinogène A ou B : aucun receveur ne les agglutine.
- Le plasma AB ne contient ni anti-A ni anti-B : il n’agglutine aucune hématie reçue.

En pratique, on transfuse de préférence du sang du même groupe (et du même rhésus).` },
    ],
  },
];
