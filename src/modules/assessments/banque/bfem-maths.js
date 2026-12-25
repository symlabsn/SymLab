// Exercices de mathématiques de 3e préparant le BFEM. Format et règles : docs/EXERCICES.md.
import { md, reprise } from './commun.js';

export const BFEM_MATHS = [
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
];
