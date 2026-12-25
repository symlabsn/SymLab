// Chimie Seconde S, C5 : réaction chimique et équation-bilan. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { chimie } from './commun.js';

export default chapitre('pc-2nde-s:C5', {
  source: chimie('chapitre sur la réaction chimique'),
  objectifs: T`
Définir une réaction chimique, ses réactifs et ses produits.
Écrire et équilibrer une équation-bilan.
Interpréter une équation-bilan en nombre de particules et en moles.
Calculer des masses et des volumes de gaz dans une réaction.
Identifier le réactif en excès et calculer un rendement.`,
  prerequis: T`
Mole, masse molaire et volume molaire (chapitre C4).
Formules des molécules et des composés ioniques (chapitre C3).
Conservation des éléments (chapitre C2).`,
  cours: T`
## 1. La réaction chimique
**Définition.** Une **réaction chimique** est une transformation au cours de laquelle des corps, les **réactifs**, disparaissent et de nouveaux corps, les **produits**, apparaissent.

- Réaction **exothermique** : elle libère de la chaleur (combustion).
- Réaction **endothermique** : elle absorbe de la chaleur (cuisson du calcaire pour faire de la chaux).
- Réaction **athermique** : elle n’échange pas de chaleur.

Certaines réactions sont **rapides** (explosion d’un mélange de dihydrogène et de dioxygène), d’autres **lentes** (rouille). Un **catalyseur** accélère une réaction sans être consommé.

## 2. Lois de conservation
**Au cours d’une réaction chimique :**
1. les **éléments** se conservent, ainsi que le nombre d’atomes de chaque élément ;
2. la **masse** se conserve : la masse des réactifs qui ont disparu est égale à la masse des produits formés (**loi de Lavoisier**) ;
3. la **charge électrique** se conserve (réactions entre ions).

## 3. L’équation-bilan
L’**équation-bilan** résume la réaction : réactifs à gauche, produits à droite, séparés par une flèche. On place devant les formules des **coefficients** pour respecter les lois de conservation.

**Équilibrer une équation.** On ne modifie **jamais les formules** : on change seulement les coefficients.

**Exemple : combustion du butane** $\text{C}_4\text{H}_{10}$ (gaz de cuisine) :
1. Carbone : 4 atomes à gauche, donc $4\,\text{CO}_2$.
2. Hydrogène : 10 atomes, donc $5\,\text{H}_2\text{O}$.
3. Oxygène à droite : $4 \times 2 + 5 = 13$ atomes, donc $\dfrac{13}{2}\,\text{O}_2$.
4. On multiplie tout par 2 pour avoir des entiers :

$$2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$$

**Conseil.** Commencer par les éléments qui n’apparaissent que dans une formule de chaque côté ; terminer par les corps simples ($\text{O}_2$, $\text{H}_2$).

## 4. Double signification de l’équation-bilan
Pour $\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$ :

| | $\text{CH}_4$ | $2\,\text{O}_2$ | $\text{CO}_2$ | $2\,\text{H}_2\text{O}$ |
|---|---|---|---|---|
| Molécules | 1 | 2 | 1 | 2 |
| Moles | 1 | 2 | 1 | 2 |
| Masses (g) | 16 | 64 | 44 | 36 |

Vérification : $16 + 64 = 80$ g et $44 + 36 = 80$ g.

[[bilan]]

## 5. Proportions stœchiométriques et calculs
Les réactifs sont dans les **proportions stœchiométriques** si leurs quantités sont proportionnelles aux coefficients : ils disparaissent alors tous complètement. Pour $a\,\text{A} + b\,\text{B} \rightarrow c\,\text{C} + d\,\text{D}$ :

$$\frac{n(\text{A})}{a} = \frac{n(\text{B})}{b} = \frac{n(\text{C})}{c} = \frac{n(\text{D})}{d}$$

**Méthode de calcul.**
1. Écrire l’équation-bilan **équilibrée**.
2. Calculer la quantité de matière connue, avec $n = \dfrac mM$ ou $n = \dfrac{V}{V_m}$.
3. En déduire les autres quantités avec les coefficients.
4. Revenir à la masse ou au volume demandé.

## 6. Réactif en excès, réactif limitant
Si les proportions ne sont pas stœchiométriques, un réactif disparaît complètement : c’est le réactif **limitant** (en défaut). L’autre est **en excès** : il en reste à la fin.

**Règle.** On compare $\dfrac{n(\text{A})}{a}$ et $\dfrac{n(\text{B})}{b}$ : le **plus petit** quotient correspond au réactif **limitant**, et c’est lui qui permet de calculer les produits.

[[exces]]

## 7. Rendement
Une réaction ne fournit pas toujours la quantité prévue. Le **rendement** est

$$r = \frac{\text{quantité obtenue}}{\text{quantité théorique}} \times 100$$

en pourcentage ; on peut l’exprimer avec des masses.

## 8. Combustion complète, combustion incomplète
Si le dioxygène manque, la combustion est **incomplète** : il se forme du carbone (fumée noire) et du **monoxyde de carbone** $\text{CO}$, un gaz inodore et **mortel**. Ne jamais allumer un fourneau à charbon dans une chambre fermée.

## 9. Erreurs fréquentes
- Changer les indices : écrire $\text{H}_2\text{O}_2$ au lieu de $2\,\text{H}_2\text{O}$ change la nature du corps.
- Appliquer les coefficients directement aux **masses** : ils concernent les moles.
- Calculer les produits à partir du réactif en excès.`,
  figures: {
    bilan: { titre: 'La combustion du méthane : les atomes sont les mêmes, avant et après.', vue: [0, 16, 0, 4.4], l: 480, objets: [['cer', 1.6, 2.2, 0.55, { f: 'g', c: 'n', nom: 'C' }], ...[[0.7, 3], [2.5, 3], [0.7, 1.4], [2.5, 1.4]].map(([x, y]) => ['cer', x, y, 0.34, { f: 'w', nom: 'H', s: 12 }]), ['txt', 3.6, 2.2, '+', { s: 20 }], ...[3.1, 1.3].flatMap((y) => [['cer', 4.8, y, 0.48, { f: 'r', c: 'r', nom: 'O' }], ['cer', 5.7, y, 0.48, { f: 'r', c: 'r', nom: 'O' }]]), ['vec', 6.8, 2.2, 8.4, 2.2, '', { c: 'n' }], ['cer', 9.4, 2.2, 0.48, { f: 'r', c: 'r', nom: 'O' }], ['cer', 10.35, 2.2, 0.55, { f: 'g', c: 'n', nom: 'C' }], ['cer', 11.3, 2.2, 0.48, { f: 'r', c: 'r', nom: 'O' }], ['txt', 12.4, 2.2, '+', { s: 20 }], ...[3.2, 1.3].flatMap((y) => [['cer', 14.2, y, 0.48, { f: 'r', c: 'r', nom: 'O' }], ['cer', 13.5, y - 0.45, 0.34, { f: 'w', nom: 'H', s: 12 }], ['cer', 14.9, y - 0.45, 0.34, { f: 'w', nom: 'H', s: 12 }]]), ['txt', 1.6, 0.3, 'CH_4', { s: 13 }], ['txt', 5.2, 0.3, '2 O_2', { s: 13 }], ['txt', 10.3, 0.3, 'CO_2', { s: 13 }], ['txt', 14.2, 0.2, '2 H_2O', { s: 13 }]] },
    exces: { titre: T`Pour $2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$, avec 3 mol de $\text{H}_2$ et 2 mol de $\text{O}_2$ : le dihydrogène est limitant, il reste 0,5 mol de $\text{O}_2$.`, vue: [0, 12, 0, 3.8], l: 420, h: 230, objets: [['seg', 0.4, 0.5, 11.6, 0.5, {}], ['rect', 1, 0.5, 1, 3, { f: 'b', c: 'b' }], ['rect', 2.4, 0.5, 1, 2, { f: 'r', c: 'r' }], ['txt', 2.2, 0.15, 'avant', { s: 13 }], ['txt', 1.5, 3.65, '3', { c: 'b' }], ['txt', 2.9, 2.7, '2', { c: 'r' }], ['vec', 4.2, 2, 6, 2, '', { c: 'n' }], ['rect', 8, 0.5, 1, 0.5, { f: 'r', c: 'r' }], ['rect', 9.4, 0.5, 1, 3, { f: 'c', c: 'c' }], ['txt', 8.5, 1.2, '0,5', { c: 'r' }], ['txt', 9.9, 3.65, '3', { c: 'c' }], ['txt', 8.6, 0.15, 'après', { s: 13 }], ['txt', 1.5, 1.9, 'H_2', { c: 'b' }], ['txt', 2.9, 1.4, 'O_2', { c: 'r' }], ['txt', 7.4, 0.75, 'O_2', { c: 'r' }], ['txt', 9.9, 1.9, 'H_2O', { c: 'c' }]] },
  },
  essentiel: [
    ['p', 'Conservation', 'Les éléments, les nombres d’atomes, la masse et la charge se conservent.'],
    ['m', 'Équilibrer', 'On ajuste les coefficients, jamais les formules.'],
    ['f', 'Stœchiométrie', T`$\dfrac{n(\text{A})}{a} = \dfrac{n(\text{B})}{b} = \dfrac{n(\text{C})}{c}$.`],
    ['r', 'Réactif limitant', T`C’est celui dont le quotient $\dfrac{n}{\text{coefficient}}$ est le plus petit.`],
    ['f', 'Rendement', T`$r = \dfrac{\text{obtenu}}{\text{théorique}} \times 100$.`],
  ],
  exemples: [
    X('Équilibrer une équation', T`Équilibrer $\text{Fe} + \text{O}_2 \rightarrow \text{Fe}_2\text{O}_3$.`,
      T`Oxygène : 2 à gauche, 3 à droite. Le plus petit multiple commun est 6 : $3\,\text{O}_2$ et $2\,\text{Fe}_2\text{O}_3$. ¶ Fer : $2 \times 2 = 4$ atomes à droite, donc $4\,\text{Fe}$.`,
      T`$4\,\text{Fe} + 3\,\text{O}_2 \rightarrow 2\,\text{Fe}_2\text{O}_3$.`),
    X('Calculer une masse et un volume', T`On brûle complètement 8 g de méthane. Calculer le volume de dioxygène nécessaire et la masse de dioxyde de carbone formée (conditions normales).`,
      T`$\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$. ¶ $n(\text{CH}_4) = \dfrac{8}{16} = 0{,}5$ mol. ¶ $n(\text{O}_2) = 2 \times 0{,}5 = 1$ mol, soit 22,4 L. ¶ $n(\text{CO}_2) = 0{,}5$ mol, soit $0{,}5 \times 44 = 22$ g.`,
      '22,4 L de dioxygène et 22 g de dioxyde de carbone.'),
    X('Trouver le réactif limitant', T`On chauffe 11,2 g de fer et 8 g de soufre : $\text{Fe} + \text{S} \rightarrow \text{FeS}$. Quelle masse de sulfure de fer obtient-on ? Que reste-t-il ?`,
      T`$n(\text{Fe}) = \dfrac{11{,}2}{56} = 0{,}2$ mol et $n(\text{S}) = \dfrac{8}{32} = 0{,}25$ mol. ¶ Les coefficients sont égaux à 1 : le fer, en plus petite quantité, est limitant. ¶ $m(\text{FeS}) = 0{,}2 \times 88 = 17{,}6$ g. ¶ Il reste $0{,}25 - 0{,}2 = 0{,}05$ mol de soufre, soit $0{,}05 \times 32 = 1{,}6$ g.`,
      T`17,6 g de $\text{FeS}$ et 1,6 g de soufre en excès. Vérification : $17{,}6 + 1{,}6 = 19{,}2$ g, comme au départ.`),
  ],
  exercices: [
    C(1, T`Les coefficients qui équilibrent $\text{N}_2 + \text{H}_2 \rightarrow \text{NH}_3$ sont, dans l’ordre :`, T`1, 1, 2 ¶ 1, 3, 2 ¶ 2, 3, 2 ¶ 1, 3, 1`, 1, T`$\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$ : 2 azotes et 6 hydrogènes de chaque côté.`),
    N(1, T`On brûle 6 g de carbone dans 16 g de dioxygène ; il ne reste ni carbone ni dioxygène. Quelle masse de dioxyde de carbone, en grammes, obtient-on ?`, 22, T`Conservation de la masse : $6 + 16 = 22$ g.`, { unite: 'g', calc: () => 6 + 16 }),
    N(1, T`Dans la réaction $2\,\text{Al} + 3\,\text{S} \rightarrow \text{Al}_2\text{S}_3$, combien de moles de soufre réagissent avec 0,4 mol d’aluminium ?`, 0.6, T`$\dfrac{n(\text{S})}{3} = \dfrac{n(\text{Al})}{2}$. ¶ $n(\text{S}) = 3 \times \dfrac{0{,}4}{2} = 0{,}6$ mol.`, { unite: 'mol', calc: () => (3 * 0.4) / 2, tol: 1e-9 }),
    C(1, 'Pour équilibrer une équation-bilan, on peut modifier :', T`les indices dans les formules ¶ les coefficients devant les formules ¶ les deux ¶ les produits de la réaction`, 1, 'Changer un indice changerait la nature du corps.'),
    L(2, T`Équilibrer les équations suivantes.

1. $\text{Al} + \text{O}_2 \rightarrow \text{Al}_2\text{O}_3$
2. $\text{C}_3\text{H}_8 + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}$
3. $\text{Fe}_2\text{O}_3 + \text{CO} \rightarrow \text{Fe} + \text{CO}_2$
4. $\text{Na} + \text{H}_2\text{O} \rightarrow \text{NaOH} + \text{H}_2$`,
      T`$4\,\text{Al} + 3\,\text{O}_2 \rightarrow 2\,\text{Al}_2\text{O}_3$ ¶ $\text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$ ¶ $\text{Fe}_2\text{O}_3 + 3\,\text{CO} \rightarrow 2\,\text{Fe} + 3\,\text{CO}_2$ ¶ $2\,\text{Na} + 2\,\text{H}_2\text{O} \rightarrow 2\,\text{NaOH} + \text{H}_2$`),
    N(2, T`On décompose par la chaleur 250 g de calcaire : $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$. Quel volume de dioxyde de carbone, en litres, obtient-on dans les conditions normales ? ($M(\text{CaCO}_3) = 100$ g/mol)`, 56, T`$n = \dfrac{250}{100} = 2{,}5$ mol. ¶ $V = 2{,}5 \times 22{,}4 = 56$ L.`, { unite: 'L', calc: () => 2.5 * 22.4 }),
    N(2, T`On fait réagir 5 mol de dihydrogène et 2 mol de dioxygène. Combien de moles d’eau obtient-on ?`, 4, T`$2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$ : $\dfrac52 = 2{,}5$ et $\dfrac21 = 2$. ¶ Le dioxygène est limitant : $2 \times 2 = 4$ mol d’eau. ¶ Il reste 1 mol de dihydrogène.`, { unite: 'mol', calc: () => 2 * Math.min(5 / 2, 2) }),
    L(2, T`Une famille utilise une bouteille de 6 kg de butane par mois ($2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$).

1. Calculer la quantité de butane ($M = 58$ g/mol).
2. Calculer la masse de dioxyde de carbone rejetée.
3. Calculer le volume de dioxygène nécessaire ($V_m = 24$ L/mol), puis le volume d’air (l’air contient 20 % de dioxygène). Conclure.`,
      T`$n = \dfrac{6000}{58} \approx$ **103,4 mol**. ¶ $n(\text{CO}_2) = 4 \times 103{,}4 \approx 413{,}8$ mol, soit $413{,}8 \times 44 \approx 18207$ g : environ **18,2 kg**. ¶ $n(\text{O}_2) = 6{,}5 \times 103{,}4 \approx 672$ mol, soit $672 \times 24 \approx 16100$ L ; volume d’air : $5 \times 16{,}1 =$ **80,5 m³**. Il faut **bien aérer** la cuisine, sinon la combustion devient incomplète et produit du monoxyde de carbone.`),
    N(2, T`Une réaction devait donner 40 g de produit ; on en a obtenu 34 g. Calculer le rendement en pourcentage.`, 85, T`$\dfrac{34}{40} \times 100 = 85\ \%$.`, { unite: '%', calc: () => (34 / 40) * 100, tol: 1e-9 }),
    L(3, T`**Identifier un hydrocarbure.** La combustion complète de 20 cm³ d’un hydrocarbure gazeux $\text{C}_x\text{H}_y$ donne 60 cm³ de dioxyde de carbone et consomme 100 cm³ de dioxygène (volumes mesurés dans les mêmes conditions).

1. Écrire l’équation-bilan en fonction de $x$ et $y$.
2. Utiliser les volumes pour trouver $x$, puis $y$.
3. Donner la formule et le nom de cet hydrocarbure.`,
      T`$\text{C}_x\text{H}_y + \left(x + \dfrac y4\right)\text{O}_2 \rightarrow x\,\text{CO}_2 + \dfrac y2\,\text{H}_2\text{O}$. ¶ Pour des gaz, les volumes sont proportionnels aux moles : $x = \dfrac{60}{20} = 3$ ; $x + \dfrac y4 = \dfrac{100}{20} = 5$, donc $\dfrac y4 = 2$ et $y = 8$. ¶ **$\text{C}_3\text{H}_8$**, le **propane**.`),
    L(3, T`**Souder des rails.** Pour souder deux rails, on produit sur place du fer en faisant réagir l’aluminium et l’oxyde de fer III : $2\,\text{Al} + \text{Fe}_2\text{O}_3 \rightarrow \text{Al}_2\text{O}_3 + 2\,\text{Fe}$. On utilise 2,7 kg d’aluminium ($M = 27$ g/mol) et 9,6 kg d’oxyde de fer ($M = 160$ g/mol).

1. Déterminer le réactif limitant.
2. Calculer la masse théorique de fer.
3. On obtient 5,04 kg de fer. Calculer le rendement.
4. Quelle masse du réactif en excès reste-t-il, si la réaction est totale ?`,
      T`$n(\text{Al}) = \dfrac{2700}{27} = 100$ mol et $\dfrac{100}{2} = 50$ ; $n(\text{Fe}_2\text{O}_3) = \dfrac{9600}{160} = 60$ mol. $50 < 60$ : l’**aluminium** est limitant. ¶ $n(\text{Fe}) = 100$ mol, soit $100 \times 56 = 5600$ g : **5,6 kg**. ¶ $\dfrac{5{,}04}{5{,}6} \times 100 =$ **90 %**. ¶ Il reste $60 - 50 = 10$ mol d’oxyde de fer, soit **1,6 kg**.`),
  ],
  questions: [
    V('Une bougie brûle et sa masse diminue. La loi de Lavoisier est-elle fausse ?', 'Non. Les produits, dioxyde de carbone et vapeur d’eau, partent dans l’air. En récipient fermé, la masse totale ne change pas.'),
    V('Pourquoi un clou rouillé est-il plus lourd qu’avant ?', 'Il a fixé de l’oxygène de l’air et de l’eau : la rouille contient ces éléments en plus du fer.'),
    V('Pourquoi une flamme de gaz qui devient jaune et noircit les casseroles est-elle un signal d’alerte ?', 'La combustion est incomplète : il manque de l’air. Il se forme du carbone et du monoxyde de carbone, très toxique.'),
    V('Les coefficients d’une équation-bilan sont-ils des masses ?', 'Non : ils indiquent des nombres de particules ou de moles. Il faut les masses molaires pour passer aux masses.'),
  ],
  quiz: [
    Q('Au cours d’une réaction chimique, ce qui se conserve toujours est :', T`le nombre de molécules ¶ le volume ¶ la masse ¶ la couleur`, 2, 'Loi de Lavoisier.'),
    Q(T`Dans $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$, 12 g de carbone consomment :`, T`12 g de dioxygène ¶ 16 g de dioxygène ¶ 32 g de dioxygène ¶ 44 g de dioxygène`, 2, T`1 mol de carbone réagit avec 1 mol de $\text{O}_2$, soit 32 g.`),
    Q('Le réactif limitant est celui qui :', T`a la plus petite masse ¶ disparaît complètement ¶ reste à la fin ¶ accélère la réaction`, 1, 'Il fixe la quantité de produits.'),
    Q('Une réaction qui libère de la chaleur est :', T`endothermique ¶ athermique ¶ exothermique ¶ lente`, 2, 'Exemple : une combustion.'),
    Q('Un catalyseur :', T`est consommé ¶ accélère la réaction sans être consommé ¶ augmente la masse des produits ¶ arrête la réaction`, 1, 'On le retrouve à la fin.'),
  ],
});
