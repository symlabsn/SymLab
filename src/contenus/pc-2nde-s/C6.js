// Chimie Seconde S, C6 : généralités sur les solutions aqueuses. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';

export const PROGRAMME = (code) => ({ titre: `Programme de sciences physiques de Seconde S, chapitre ${code} (référentiel SymLab)`, auteur: 'Programme sénégalais', droits: 'lien seulement', note: 'Le document SAWD fourni ne traite pas ce chapitre : les notions suivent la liste du programme.' });

export default chapitre('pc-2nde-s:C6', {
  source: PROGRAMME('C6'),
  objectifs: T`
Définir solution, soluté, solvant et solution aqueuse.
Écrire l’équation de dissolution d’un composé ionique et vérifier l’électroneutralité.
Calculer une concentration massique, une concentration molaire et une concentration d’ions.
Préparer une solution par dissolution et par dilution.
Utiliser la solubilité et la notion de solution saturée.`,
  prerequis: T`
Mole et masse molaire (chapitre C4).
Composés ioniques (chapitre C3).
Conversions de volumes : 1 L = 1 000 mL.`,
  cours: T`
## 1. Vocabulaire
- Une **solution** est un mélange homogène obtenu en dissolvant une espèce, le **soluté**, dans un liquide, le **solvant**.
- Si le solvant est l’eau, la solution est **aqueuse**.
- Le soluté peut être un solide (sel, sucre), un liquide (alcool) ou un gaz (dioxygène, ammoniac).

**Solution ionique** : elle contient des ions et **conduit** le courant : c’est un **électrolyte** (eau salée). **Solution moléculaire** : elle contient des molécules neutres et ne conduit presque pas le courant (eau sucrée).

## 2. Dissolution d’un composé ionique
Les molécules d’eau sont polaires : elles attirent les ions du cristal, les séparent (**dissociation**), les entourent (**hydratation** ou solvatation) et les dispersent dans la solution.

[[hydratation]]

On écrit une **équation de dissolution** :

$$\text{NaCl} \rightarrow \text{Na}^+ + \text{Cl}^-$$

$$\text{CaCl}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{Cl}^-$$

$$\text{Al}_2(\text{SO}_4)_3 \rightarrow 2\,\text{Al}^{3+} + 3\,\text{SO}_4^{2-}$$

La dissolution peut chauffer la solution (soude) ou la refroidir (nitrate d’ammonium).

**Électroneutralité.** Une solution est toujours **électriquement neutre** : la charge totale des cations compense celle des anions. Pour une solution qui contient les ions $\text{Na}^+$, $\text{Ca}^{2+}$ et $\text{Cl}^-$ :

$$[\text{Na}^+] + 2\,[\text{Ca}^{2+}] = [\text{Cl}^-]$$

## 3. Concentrations
**Concentration massique** : masse de soluté dissoute par litre de solution.

$$C_m = \frac mV \quad\text{(g/L)}$$

**Concentration molaire** : quantité de soluté dissoute par litre de solution.

$$C = \frac nV \quad\text{(mol/L)}$$

$V$ est le volume de la **solution**, en litres. Les deux concentrations sont liées par la masse molaire du soluté : $C_m = C \times M$.

**Concentration d’un ion.** On note $[\text{X}]$ la concentration molaire de l’espèce X réellement présente. Elle se déduit de l’équation de dissolution : si l’on dissout du chlorure de calcium à la concentration $C$, alors $[\text{Ca}^{2+}] = C$ et $[\text{Cl}^-] = 2C$.

## 4. Préparer une solution par dissolution
Pour préparer un volume $V$ de solution de concentration $C$ :
1. **Calculer** la masse : $m = C \times V \times M$.
2. **Peser** le solide dans une capsule.
3. L’introduire dans une **fiole jaugée** de volume $V$, avec un entonnoir ; rincer la capsule et l’entonnoir avec de l’eau distillée.
4. Remplir la fiole aux trois quarts, boucher et **agiter** jusqu’à dissolution complète.
5. Compléter avec de l’eau distillée jusqu’au **trait de jauge**, puis boucher et agiter.

[[fiole]]

## 5. Préparer une solution par dilution
**Diluer**, c’est ajouter du solvant pour diminuer la concentration. La quantité de soluté ne change pas :

$$C_1 V_1 = C_2 V_2$$

$C_1$ et $V_1$ concernent la solution mère prélevée, $C_2$ et $V_2$ la solution fille. Le **facteur de dilution** est $F = \dfrac{C_1}{C_2} = \dfrac{V_2}{V_1}$.

**Mode opératoire.** Prélever $V_1$ avec une **pipette jaugée**, verser dans une fiole jaugée de volume $V_2$, compléter avec de l’eau distillée jusqu’au trait de jauge, agiter.

> **Sécurité.** Pour diluer un acide concentré, on verse toujours l’**acide dans l’eau**, lentement, jamais l’eau dans l’acide. On porte des lunettes, des gants et une blouse.

## 6. Solubilité et solution saturée
À une température donnée, on ne peut pas dissoudre n’importe quelle quantité de soluté. La **solubilité** $s$ est la masse maximale de soluté que l’on peut dissoudre par litre de solution, à cette température.

- Une solution est **saturée** quand on ne peut plus rien y dissoudre : le solide en excès se dépose.
- La solubilité d’un solide augmente en général avec la température ; celle d’un **gaz diminue** quand la température augmente.

Pour le chlorure de sodium à 20 °C, la solubilité est voisine de 360 g par litre d’eau. L’eau du lac Rose peut contenir plus de 300 g de sel par litre : elle est presque saturée et le sel se dépose au fond.

## 7. Erreurs fréquentes
- Utiliser le volume d’eau ajoutée au lieu du volume de la **solution**.
- Oublier de convertir les millilitres en litres.
- Oublier les coefficients : dans $\text{CaCl}_2$, $[\text{Cl}^-] = 2C$.
- Pour une dilution, confondre le volume d’eau à ajouter ($V_2 - V_1$) avec le volume final $V_2$.`,
  figures: {
    hydratation: { titre: T`Ions hydratés : l’eau présente son oxygène ($\delta^-$) aux cations et ses hydrogènes ($\delta^+$) aux anions.`, vue: [-2.6, 8.6, -2.5, 2.5], l: 420, objets: [['cer', 0, 0, 0.55, { f: 'm', c: 'm', nom: 'Na^+', s: 12 }], ['cer', 6, 0, 0.8, { f: 'v', c: 'v', nom: 'Cl^−', s: 13 }], ...[0, 60, 120, 180, 240, 300].flatMap((a) => { const r = (a * Math.PI) / 180; const p = (R, d) => [R * Math.cos(r + d), R * Math.sin(r + d)]; const O = p(1.25, 0); const [h1, h2] = [p(1.75, 0.28), p(1.75, -0.28)]; const q = p(2.05, 0); const [k1, k2] = [p(1.6, 0.3), p(1.6, -0.3)]; return [['cer', ...O, 0.36, { f: 'r', c: 'r' }], ['cer', ...h1, 0.2, { f: 'w', c: 'n' }], ['cer', ...h2, 0.2, { f: 'w', c: 'n' }], ['cer', 6 + q[0], q[1], 0.36, { f: 'r', c: 'r' }], ['cer', 6 + k1[0], k1[1], 0.2, { f: 'w', c: 'n' }], ['cer', 6 + k2[0], k2[1], 0.2, { f: 'w', c: 'n' }]]; })] },
    fiole: { titre: 'Dissolution : peser, introduire, dissoudre, puis compléter jusqu’au trait de jauge.', vue: [0, 16, -0.6, 7], l: 480, objets: [['rect', 0.4, 0.6, 2.6, 0.6, { f: 'g' }], ['poly', [[0.9, 1.4], [2.5, 1.4], [2.2, 1.2], [1.2, 1.2]], { f: 'w' }], ['poly', [[1.2, 1.45], [2.2, 1.45], [1.7, 1.9]], { f: 'j', c: 'o' }], ['txt', 1.7, 0, '1. peser', { s: 12 }], ...[5.4, 9.4, 13.6].flatMap((x, i) => [['poly', [[x - 1.3, 0.6], [x + 1.3, 0.6], [x + 0.3, 3], [x + 0.3, 6], [x - 0.3, 6], [x - 0.3, 3]], { f: 'w', c: 'n' }], ['seg', x - 0.45, 4.8, x + 0.45, 4.8, { c: 'r', e: 2.4 }], ...(i === 1 ? [['poly', [[x - 1.3, 0.6], [x + 1.3, 0.6], [x + 0.63, 2.2], [x - 0.63, 2.2]], { f: 'c', c: null }]] : []), ...(i === 2 ? [['poly', [[x - 1.3, 0.6], [x + 1.3, 0.6], [x + 0.3, 3], [x + 0.3, 4.8], [x - 0.3, 4.8], [x - 0.3, 3]], { f: 'c', c: 'c' }]] : [])]), ['poly', [[4.6, 6.9], [6.2, 6.9], [5.55, 6.2], [5.55, 5.4], [5.25, 5.4], [5.25, 6.2]], { f: 'w', c: 'n' }], ['poly', [[4.6, 0.65], [6.2, 0.65], [5.4, 1.1]], { f: 'j', c: 'o' }], ['txt', 5.4, 0, '2. introduire', { s: 12 }], ['txt', 9.4, 0, '3. dissoudre', { s: 12 }], ['txt', 13.6, 0, '4. compléter', { s: 12 }], ['txt', 14.4, 5.2, 'trait de jauge', { s: 11, c: 'r', a: 'start' }]].map((o) => (o[3] === 'trait de jauge' ? ['txt', 14.3, 5.3, 'trait', { s: 11, c: 'r', a: 'start' }] : o)) },
  },
  essentiel: [
    ['v', 'Solution', 'Soluté dissous dans un solvant ; aqueuse si le solvant est l’eau.'],
    ['f', 'Concentrations', T`$C_m = \dfrac mV$ (g/L) ; $C = \dfrac nV$ (mol/L) ; $C_m = C \times M$.`],
    ['f', 'Dilution', T`$C_1V_1 = C_2V_2$ ; la quantité de soluté ne change pas.`],
    ['p', 'Électroneutralité', 'La somme des charges positives est égale à la somme des charges négatives, en tenant compte de la charge de chaque ion.'],
    ['d', 'Solubilité', 'Masse maximale de soluté que l’on peut dissoudre par litre, à une température donnée.'],
  ],
  exemples: [
    X('Préparer une solution de sel de réhydratation', T`On veut préparer 1 L de solution contenant du chlorure de sodium à la concentration 0,06 mol/L. Quelle masse peser ? ($M = 58{,}5$ g/mol)`,
      T`$n = C \times V = 0{,}06 \times 1 = 0{,}06$ mol. ¶ $m = n \times M = 0{,}06 \times 58{,}5 = 3{,}51$ g.`,
      'On pèse 3,5 g de sel, que l’on dissout dans une fiole jaugée de 1 L.'),
    X('Calculer des concentrations d’ions', T`On dissout 3,42 g de sulfate d’aluminium $\text{Al}_2(\text{SO}_4)_3$ ($M = 342$ g/mol) dans l’eau pour obtenir 200 mL de solution. Calculer les concentrations des ions.`,
      T`$n = \dfrac{3{,}42}{342} = 0{,}01$ mol et $C = \dfrac{0{,}01}{0{,}2} = 0{,}05$ mol/L. ¶ Chaque mole donne 2 mol d’ions $\text{Al}^{3+}$ et 3 mol d’ions $\text{SO}_4^{2-}$. ¶ $[\text{Al}^{3+}] = 2 \times 0{,}05 = 0{,}1$ mol/L ; $[\text{SO}_4^{2-}] = 3 \times 0{,}05 = 0{,}15$ mol/L.`,
      T`Vérification de l’électroneutralité : $3 \times 0{,}1 = 0{,}3$ et $2 \times 0{,}15 = 0{,}3$.`),
    X('Préparer une dilution', T`On dispose d’une solution de sulfate de cuivre à 0,5 mol/L. Comment préparer 250 mL de solution à 0,02 mol/L ?`,
      T`$V_1 = \dfrac{C_2V_2}{C_1} = \dfrac{0{,}02 \times 250}{0{,}5} = 10$ mL. ¶ On prélève 10 mL avec une pipette jaugée. ¶ On les verse dans une fiole jaugée de 250 mL et on complète avec de l’eau distillée.`,
      'On prélève 10 mL de solution mère : la solution est diluée 25 fois.'),
  ],
  exercices: [
    N(1, 'On dissout 12 g de sucre dans de l’eau pour obtenir 250 mL de solution. Calculer la concentration massique en g/L.', 48, T`$C_m = \dfrac{12}{0{,}250} = 48$ g/L.`, { unite: 'g/L', calc: () => 12 / 0.25 }),
    C(1, 'Laquelle de ces solutions conduit le courant électrique ?', T`l’eau sucrée ¶ l’eau distillée ¶ l’eau salée ¶ un mélange d’eau et d’alcool`, 2, 'Elle contient des ions mobiles.'),
    N(1, T`Calculer la concentration molaire, en mol/L, d’une solution contenant 0,3 mol de soluté dans 1,5 L de solution.`, 0.2, T`$C = \dfrac{0{,}3}{1{,}5} = 0{,}2$ mol/L.`, { unite: 'mol/L', calc: () => 0.3 / 1.5, tol: 1e-9 }),
    C(1, T`Une solution de chlorure de fer III $\text{FeCl}_3$ a une concentration $C = 0{,}1$ mol/L. La concentration des ions chlorure est :`, T`0,1 mol/L ¶ 0,033 mol/L ¶ 0,3 mol/L ¶ 0,4 mol/L`, 2, T`$\text{FeCl}_3 \rightarrow \text{Fe}^{3+} + 3\,\text{Cl}^-$ : $[\text{Cl}^-] = 3C$.`),
    N(2, T`Quelle masse d’hydroxyde de sodium, en grammes, faut-il peser pour préparer 500 mL de solution à 0,4 mol/L ? ($M = 40$ g/mol)`, 8, T`$n = 0{,}4 \times 0{,}5 = 0{,}2$ mol. ¶ $m = 0{,}2 \times 40 = 8$ g.`, { unite: 'g', calc: () => 0.4 * 0.5 * 40, tol: 1e-9 }),
    N(2, T`Quel volume d’eau, en millilitres, faut-il ajouter à 20 mL d’une solution à 1 mol/L pour obtenir une solution à 0,1 mol/L ?`, 180, T`Volume final : $V_2 = \dfrac{1 \times 20}{0{,}1} = 200$ mL. ¶ Eau à ajouter : $200 - 20 = 180$ mL.`, { unite: 'mL', calc: () => 200 - 20 }),
    L(2, T`Écrire les équations de dissolution dans l’eau de : nitrate de calcium, sulfate de sodium, chlorure d’ammonium, phosphate de potassium.`,
      T`$\text{Ca(NO}_3)_2 \rightarrow \text{Ca}^{2+} + 2\,\text{NO}_3^-$ ¶ $\text{Na}_2\text{SO}_4 \rightarrow 2\,\text{Na}^+ + \text{SO}_4^{2-}$ ¶ $\text{NH}_4\text{Cl} \rightarrow \text{NH}_4^+ + \text{Cl}^-$ ¶ $\text{K}_3\text{PO}_4 \rightarrow 3\,\text{K}^+ + \text{PO}_4^{3-}$`),
    N(2, T`L’étiquette d’une eau indique, en mol/L : $[\text{Ca}^{2+}] = 0{,}002$ ; $[\text{Na}^+] = 0{,}001$ ; $[\text{Cl}^-] = 0{,}0015$. Le seul autre ion est $\text{HCO}_3^-$. Calculer sa concentration en mmol/L.`, 3.5, T`Électroneutralité : $2 \times 0{,}002 + 0{,}001 = 0{,}0015 + [\text{HCO}_3^-]$. ¶ $0{,}005 - 0{,}0015 = 0{,}0035$ mol/L, soit 3,5 mmol/L.`, { unite: 'mmol/L', calc: () => (0.004 + 0.001 - 0.0015) * 1000, tol: 1e-9 }),
    L(2, T`Décrire, étape par étape et avec le nom du matériel, la préparation de 100 mL d’une solution de sulfate de cuivre à 0,1 mol/L à partir de cristaux de sulfate de cuivre hydraté ($M = 249{,}5$ g/mol). Citer les précautions à prendre.`,
      T`Masse : $0{,}1 \times 0{,}1 \times 249{,}5 = 2{,}495$ g, soit environ **2,5 g**. ¶ On pèse les cristaux dans une **capsule** avec une balance. On les verse avec un **entonnoir** dans une **fiole jaugée de 100 mL**, on rince. ¶ On ajoute de l’eau distillée aux trois quarts, on agite jusqu’à dissolution, puis on complète au **trait de jauge** et on homogénéise. ¶ Le sulfate de cuivre est nocif et dangereux pour l’environnement : **gants, lunettes**, et ne pas le jeter à l’évier.`),
    L(3, T`On mélange 100 mL d’une solution de chlorure de sodium à 0,2 mol/L et 300 mL d’une solution de chlorure de calcium à 0,1 mol/L. On suppose que les volumes s’ajoutent et qu’il n’y a pas de réaction.

1. Calculer la quantité de chaque ion apportée par chaque solution.
2. Calculer les concentrations des ions dans le mélange.
3. Vérifier l’électroneutralité.`,
      T`Solution 1 : $0{,}1 \times 0{,}2 = 0{,}02$ mol de $\text{Na}^+$ et 0,02 mol de $\text{Cl}^-$. Solution 2 : $0{,}3 \times 0{,}1 = 0{,}03$ mol de $\text{Ca}^{2+}$ et 0,06 mol de $\text{Cl}^-$. ¶ Volume : 0,4 L. $[\text{Na}^+] = \dfrac{0{,}02}{0{,}4} =$ **0,05 mol/L** ; $[\text{Ca}^{2+}] = \dfrac{0{,}03}{0{,}4} =$ **0,075 mol/L** ; $[\text{Cl}^-] = \dfrac{0{,}08}{0{,}4} =$ **0,2 mol/L**. ¶ $0{,}05 + 2 \times 0{,}075 = 0{,}2$ : la solution est **neutre**.`),
    L(3, T`**L’eau du lac Rose.** Un litre d’eau du lac contient 320 g de sel, assimilé à du chlorure de sodium. La solubilité du sel est de 360 g/L.

1. Calculer la concentration molaire en ions $\text{Na}^+$.
2. Quel volume de cette eau faut-il pour récolter un sac de 50 kg de sel ?
3. On prélève 1 L de cette eau et on le laisse évaporer. Quel volume reste-t-il quand la solution devient saturée ? (On admet que la masse de sel dissoute ne change pas avant la saturation.)
4. L’eau de mer contient 35 g/L. Combien de fois faut-il concentrer l’eau de mer pour qu’elle devienne saturée ?`,
      T`$C = \dfrac{320}{58{,}5} \approx$ **5,47 mol/L**, donc $[\text{Na}^+] \approx 5{,}47$ mol/L. ¶ $\dfrac{50000}{320} \approx$ **156 L**. ¶ $V = \dfrac{320}{360} \approx$ **0,89 L** : il suffit d’évaporer 11 % de l’eau. ¶ $\dfrac{360}{35} \approx$ **10 fois** : il faut évaporer environ 90 % de l’eau de mer. Le lac est donc bien plus rentable.`),
  ],
  questions: [
    V('Pourquoi ne remplit-on pas la fiole jusqu’au trait avant la dissolution ?', 'La dissolution peut changer le volume. On ajuste le volume à la fin, quand tout le solide est dissous.'),
    V('Où passe le sel quand il « disparaît » dans l’eau ?', 'Ses ions sont séparés et dispersés entre les molécules d’eau. La masse totale ne change pas, et l’on retrouve le sel par évaporation.'),
    V('Pourquoi les poissons ont-ils plus de mal à respirer dans une eau très chaude ?', 'La solubilité des gaz diminue quand la température augmente : l’eau chaude contient moins de dioxygène dissous.'),
    V('Une solution diluée 10 fois contient-elle 10 fois moins de soluté ?', 'Non, si l’on garde tout le soluté : la quantité est la même, dans un volume 10 fois plus grand. C’est la concentration qui est divisée par 10.'),
  ],
  quiz: [
    Q('Dans l’eau salée, le sel est :', T`le solvant ¶ le soluté ¶ la solution ¶ le mélange`, 1, 'L’eau est le solvant.'),
    Q('La concentration molaire s’exprime en :', T`g/L ¶ mol ¶ mol/L ¶ L/mol`, 2, T`$C = \dfrac nV$.`),
    Q('Quand on dilue une solution :', T`la quantité de soluté augmente ¶ la quantité de soluté ne change pas ¶ la concentration augmente ¶ la masse diminue`, 1, 'On ajoute seulement du solvant.'),
    Q('Une solution saturée :', T`est toujours chaude ¶ ne peut plus dissoudre de soluté à cette température ¶ ne contient pas de solvant ¶ est toujours colorée`, 1, 'Le soluté ajouté reste solide.'),
    Q('Pour prélever exactement 10 mL de solution, on utilise :', T`un bécher ¶ une éprouvette graduée ¶ une pipette jaugée ¶ un erlenmeyer`, 2, 'C’est l’instrument le plus précis de la liste.'),
  ],
  controles: [['lac Rose', () => [320 / 58.5, 5.47, 0.005]]],
});
