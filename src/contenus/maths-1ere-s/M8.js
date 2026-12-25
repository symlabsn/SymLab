// Mathématiques Première S, M8 : dénombrement. Contenu original SymLab.
import { C, L, N, Q, T, V, X, chapitre } from '../lycee/outils.js';
import { source } from './commun.js';

const binom = (n, p) => { let r = 1; for (let k = 1; k <= p; k += 1) r = (r * (n - p + k)) / k; return r; };

export default chapitre('maths-1ere-s:M8', {
  source: source('chapitre M8'),
  objectifs: T`
Utiliser le vocabulaire des ensembles et calculer un cardinal.
Dénombrer avec un arbre, un tableau ou un diagramme.
Reconnaître une p-liste, un arrangement, une permutation ou une combinaison.
Utiliser le triangle de Pascal et la formule du binôme de Newton.`,
  prerequis: T`
Intersection et réunion.
Applications injectives et bijectives (chapitre M2).
Identités remarquables.`,
  cours: T`
## 1. Ensembles et cardinal
$A \cap B$ : éléments communs ; $A \cup B$ : éléments de $A$ ou de $B$ (ou des deux) ; $\overline A$ : **complémentaire** de $A$ dans $E$, les éléments de $E$ qui ne sont pas dans $A$.

$$\overline{A \cap B} = \overline A \cup \overline B \qquad \overline{A \cup B} = \overline A \cap \overline B$$

**Cardinal.** Le nombre d’éléments d’un ensemble fini $A$ se note $\text{card}(A)$.

$$\text{card}(A \cup B) = \text{card}(A) + \text{card}(B) - \text{card}(A \cap B)$$

$$\text{card}(\overline A) = \text{card}(E) - \text{card}(A)$$

[[venn]]

**Produit cartésien.** $A \times B$ est l’ensemble des **couples** $(a\,;\,b)$ avec $a \in A$ et $b \in B$ : $\text{card}(A \times B) = \text{card}(A) \times \text{card}(B)$.

**Principe multiplicatif.** Si une expérience se fait en étapes successives, avec $n_1$ choix à la première, $n_2$ à la deuxième…, le nombre total de résultats est $n_1 \times n_2 \times \dots$ On le voit sur un **arbre**.

[[arbre]]

## 2. p-listes, arrangements, permutations
Soit $E$ un ensemble à $n$ éléments.

**p-liste** : suite **ordonnée** de $p$ éléments de $E$, avec **répétition possible**. Il y en a $n^p$.
*Exemple.* Codes de 4 chiffres : $10^4 = 10000$.

**Arrangement** : suite **ordonnée** de $p$ éléments **distincts**. Il y en a :

$$A_n^p = n(n - 1)(n - 2)\cdots(n - p + 1) \quad (p \text{ facteurs})$$

*Exemple.* Podiums (or, argent, bronze) avec 8 coureurs : $A_8^3 = 8 \times 7 \times 6 = 336$.

**Permutation** : arrangement de **tous** les éléments. Il y en a :

$$n! = n(n - 1)\cdots 2 \times 1 \qquad 0! = 1$$

On a $A_n^p = \dfrac{n!}{(n - p)!}$.

*Exemple.* Faire asseoir 5 élèves sur 5 chaises : $5! = 120$ façons.

**Lien avec les applications.** Le nombre d’applications d’un ensemble à $p$ éléments dans un ensemble à $n$ éléments est $n^p$ ; le nombre d’injections est $A_n^p$ ; le nombre de bijections d’un ensemble à $n$ éléments sur lui-même est $n!$.

## 3. Combinaisons
**Définition.** Une **combinaison** de $p$ éléments de $E$ est une **partie** de $E$ à $p$ éléments : pas d’ordre, pas de répétition. Leur nombre est :

$$C_n^p = \binom np = \frac{A_n^p}{p!} = \frac{n!}{p!\,(n - p)!}$$

*Pourquoi diviser par* $p!$ ? Chaque partie à $p$ éléments peut être rangée de $p!$ façons, donc elle est comptée $p!$ fois parmi les arrangements.

*Exemple.* Choisir 3 délégués parmi 8 élèves : $C_8^3 = \dfrac{336}{6} = 56$.

**Propriétés.**

$$C_n^0 = C_n^n = 1 \qquad C_n^1 = n \qquad C_n^p = C_n^{n-p} \qquad C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$$

## 4. Bien choisir : le tableau de décision
| L’ordre compte ? | Répétition possible ? | Outil | Nombre |
|---|---|---|---|
| oui | oui | p-liste | $n^p$ |
| oui | non | arrangement (permutation si $p = n$) | $A_n^p$ |
| non | non | combinaison | $C_n^p$ |

**Tirages dans un sac.** *Successifs avec remise* : p-listes. *Successifs sans remise* : arrangements. *Simultanés* : combinaisons.

**« Au moins un ».** Il est souvent plus rapide de compter le **contraire** (« aucun ») et de le soustraire du total.

## 5. Triangle de Pascal et binôme de Newton
[[pascal]]

Chaque nombre est la somme des deux nombres placés au-dessus de lui : c’est la relation $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$.

**Formule du binôme.** Pour tous réels $a$ et $b$ et tout entier $n \geq 1$ :

$$(a + b)^n = \sum_{k=0}^{n} C_n^k\, a^{n-k}\, b^k$$

**Exemples.** $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$. Pour $(a - b)^n$, on remplace $b$ par $-b$ : les signes alternent.

**Conséquence.** Avec $a = b = 1$ : $C_n^0 + C_n^1 + \dots + C_n^n = 2^n$. Un ensemble à $n$ éléments a donc $2^n$ **parties**.

## 6. Erreurs fréquentes
- Oublier de retirer $\text{card}(A \cap B)$ : on compte deux fois les éléments communs.
- Utiliser une combinaison quand les rôles sont différents (président, trésorier…).
- Additionner au lieu de multiplier des étapes successives. On **additionne** les cas qui s’excluent, on **multiplie** les étapes qui se suivent.
- Écrire que $\dfrac{6!}{3!}$ est égal à $2!$ : c’est $6 \times 5 \times 4 = 120$.`,
  figures: {
    venn: { titre: T`Une classe de 40 élèves : 22 font du football ($F$), 15 du basket ($B$), 8 les deux. 11 ne font ni l’un ni l’autre.`, vue: [0, 12, 0, 7], l: 400, objets: [['rect', 0.3, 0.3, 11.4, 6.4, { c: 'n', f: 'g' }], ['ell', 4.4, 3.6, 3, 2.4, { c: 'b', f: 'b' }], ['ell', 7.6, 3.6, 3, 2.4, { c: 'o', f: null }], ['txt', 3, 3.6, '14', { c: 'b', s: 16 }], ['txt', 6, 3.6, '8', { c: 'n', s: 16 }], ['txt', 9.1, 3.6, '7', { c: 'o', s: 16 }], ['txt', 1.1, 1, '11', { c: 'n', s: 16 }], ['txt', 2.2, 6.1, 'F', { c: 'b', s: 15 }], ['txt', 9.9, 6.1, 'B', { c: 'o', s: 15 }]] },
    arbre: { titre: T`Un menu : 2 entrées, puis 3 plats. L’arbre a $2 \times 3 = 6$ branches complètes.`, vue: [0, 12, -0.2, 7.2], l: 420, objets: [['seg', 1, 3.5, 5, 5.4], ['seg', 1, 3.5, 5, 1.6], ...[6.6, 5.4, 4.2].map((y) => ['seg', 5.9, 5.4, 9.2, y]), ...[2.8, 1.6, 0.4].map((y) => ['seg', 5.9, 1.6, 9.2, y]), ['bloc', 4.6, 5, 1.6, 0.8, 'salade', { f: 'v' }], ['bloc', 4.6, 1.2, 1.6, 0.8, 'soupe', { f: 'j' }], ...[[6.6, 'thiéboudiène'], [5.4, 'yassa'], [4.2, 'mafé'], [2.8, 'thiéboudiène'], [1.6, 'yassa'], [0.4, 'mafé']].map(([y, t]) => ['txt', 10.4, y, t, { s: 12 }])] },
    pascal: { titre: T`Triangle de Pascal jusqu’à $n = 6$ : $10 = 4 + 6$.`, vue: [-7.4, 7, -0.6, 7], l: 420, objets: [...Array.from({ length: 7 }, (_, n) => Array.from({ length: n + 1 }, (_, p) => ['txt', (p - n / 2) * 1.9, 6.3 - n, String(binom(n, p)), { s: 15, c: (n === 4 && (p === 1 || p === 2)) || (n === 5 && p === 2) ? 'r' : 'n' }])).flat(), ...Array.from({ length: 7 }, (_, n) => ['txt', -6.7, 6.3 - n, `n = ${n}`, { s: 11, c: 'g' }])] },
  },
  essentiel: [
    ['f', 'Réunion', T`$\text{card}(A \cup B) = \text{card}(A) + \text{card}(B) - \text{card}(A \cap B)$`],
    ['f', 'Avec ordre', T`Avec répétition : $n^p$. Sans répétition : $A_n^p = \dfrac{n!}{(n - p)!}$. Tous les éléments : $n!$.`],
    ['f', 'Sans ordre', T`$C_n^p = \dfrac{n!}{p!(n - p)!}$`],
    ['p', 'Pascal', T`$C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$ et $C_n^p = C_n^{n-p}$.`],
    ['f', 'Binôme de Newton', T`$(a + b)^n = \displaystyle\sum_{k=0}^{n} C_n^k\, a^{n-k} b^k$`],
  ],
  exemples: [
    X('Former un comité', T`Dans un village, 10 femmes et 6 hommes sont volontaires. On forme un comité de 5 personnes. Combien de comités : a) en tout ? b) avec exactement 3 femmes ? c) avec au moins un homme ?`,
      T`Pas d’ordre, pas de répétition : combinaisons. a) $C_{16}^5 = 4368$. ¶ b) 3 femmes et 2 hommes : $C_{10}^3 \times C_6^2 = 120 \times 15 = 1800$. ¶ c) Contraire : aucun homme, $C_{10}^5 = 252$. $4368 - 252 = 4116$.`,
      '4 368 comités, dont 1 800 avec exactement 3 femmes et 4 116 avec au moins un homme.'),
    X('Des nombres à former', T`Avec les chiffres 1, 2, 3, 4, 5, 6, combien peut-on former de nombres de 3 chiffres : a) sans condition ? b) à chiffres distincts ? c) pairs à chiffres distincts ?`,
      T`a) 3-listes : $6^3 = 216$. ¶ b) Arrangements : $6 \times 5 \times 4 = 120$. ¶ c) On choisit d’abord le chiffre des unités (2, 4 ou 6) : 3 choix, puis $5 \times 4$ : $3 \times 20 = 60$.`,
      '216, 120 et 60 nombres. On commence par la place qui porte une contrainte.'),
    X('Utiliser la formule du binôme', T`Développer $(2x - 1)^5$ et trouver le coefficient de $x^3$ dans $(x + 3)^8$.`,
      T`Coefficients 1, 5, 10, 10, 5, 1, signes alternés : $(2x)^5 - 5(2x)^4 + 10(2x)^3 - 10(2x)^2 + 5(2x) - 1$. ¶ Terme en $x^3$ de $(x + 3)^8$ : $C_8^5\,x^3\,3^5$. ¶ $C_8^5 = 56$ et $3^5 = 243$.`,
      T`$(2x - 1)^5 = 32x^5 - 80x^4 + 80x^3 - 40x^2 + 10x - 1$ ; le coefficient cherché est $56 \times 243 = 13608$.`),
  ],
  exercices: [
    N(1, T`Dans un groupe de 50 personnes, 30 parlent wolof, 25 parlent pulaar et 12 parlent les deux. Combien ne parlent aucune de ces deux langues ?`, 7, T`$30 + 25 - 12 = 43$ parlent l’une au moins. ¶ $50 - 43 = 7$.`, { calc: () => 50 - (30 + 25 - 12) }),
    N(1, T`Calculer $C_{10}^3$.`, 120, T`$\dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = \dfrac{720}{6} = 120$.`, { calc: () => binom(10, 3) }),
    C(1, T`On élit un président, un secrétaire et un trésorier parmi 12 personnes. Le nombre de bureaux possibles est :`, T`$12^3$ ¶ $C_{12}^3$ ¶ $A_{12}^3$ ¶ $3!$`, 2, 'Les rôles sont différents (l’ordre compte) et une personne n’a qu’un rôle.'),
    N(1, T`Combien de mots, ayant un sens ou non, peut-on écrire avec les 5 lettres de SALUT ?`, 120, T`5 lettres distinctes : $5! = 120$.`, { calc: () => 120 }),
    N(2, T`Un numéro de téléphone mobile commence par 77 et se poursuit par 7 chiffres quelconques. Combien de numéros sont possibles ?`, 10000000, T`7-listes de 10 chiffres : $10^7$.`, { calc: () => 10 ** 7 }),
    L(2, T`Un sac contient 5 boules rouges, 4 vertes et 3 bleues, toutes différentes. On tire 3 boules **en même temps**. Combien y a-t-il de tirages :

1. en tout ?
2. de trois couleurs différentes ?
3. d’une seule couleur ?
4. avec exactement deux couleurs ?`,
      T`$C_{12}^3 = 220$. ¶ $5 \times 4 \times 3 = 60$. ¶ $C_5^3 + C_4^3 + C_3^3 = 10 + 4 + 1 = 15$. ¶ Le reste : $220 - 60 - 15 = 145$.`),
    N(2, T`Avec le même sac (12 boules), on tire 3 boules l’une après l’autre, sans remise. Combien de tirages donnent rouge, puis verte, puis bleue, dans cet ordre ?`, 60, T`Principe multiplicatif : $5 \times 4 \times 3 = 60$.`, { calc: () => 60 }),
    L(2, T`On considère le mot KEDOUGOU.

1. Combien d’anagrammes possède-t-il ? (Deux O, deux U.)
2. Combien commencent par une voyelle ?`,
      T`8 lettres ; en échangeant les deux O, ou les deux U, on retrouve le même mot : $\dfrac{8!}{2! \times 2!} = \dfrac{40320}{4} = 10080$. ¶ Voyelles : E, O, U, O, U, soit 5 lettres sur 8. Il y a $\dfrac58$ des anagrammes : $10080 \times \dfrac58 = 6300$. (Vérification : E en tête, $\dfrac{7!}{4} = 1260$ ; O en tête, $\dfrac{7!}{2} = 2520$ ; U en tête, 2 520 ; total 6 300.)`),
    N(2, T`Résoudre $C_n^2 = 66$. Donner $n$.`, 12, T`$\dfrac{n(n - 1)}{2} = 66$, soit $n^2 - n - 132 = 0$ : $n = 12$ ou $n = -11$. ¶ $n$ est un entier naturel : $n = 12$.`, { calc: () => 12 }),
    L(3, T`1. Démontrer la relation $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$ en comptant les parties à $p$ éléments d’un ensemble $E$ selon qu’elles contiennent ou non un élément $a$ fixé.
2. Montrer que $C_n^0 + C_n^1 + \dots + C_n^n = 2^n$ de deux façons.
3. En développant $(1 + x)^n$ et en dérivant, calculer $C_n^1 + 2C_n^2 + 3C_n^3 + \dots + nC_n^n$.`,
      T`Parties qui contiennent $a$ : il reste $p - 1$ éléments à choisir parmi $n - 1$. Parties qui ne le contiennent pas : $p$ éléments à choisir parmi $n - 1$. Ces deux cas s’excluent, on additionne. ¶ Binôme avec $a = b = 1$. Ou bien : pour former une partie, chaque élément est « pris » ou « laissé », 2 choix pour chacun des $n$ éléments, $2^n$ parties en tout. ¶ Dérivée : $n(1 + x)^{n-1} = C_n^1 + 2C_n^2 x + \dots + nC_n^n x^{n-1}$. Avec $x = 1$, la somme vaut $n\,2^{n-1}$.`),
    L(3, T`**Des plaques d’immatriculation.** On suppose que les plaques d’un pays portent deux lettres, trois chiffres, puis deux lettres (par exemple AB-123-CD). On utilise 23 lettres (I, O et U sont exclues).

1. Combien de plaques sont possibles ?
2. Combien ont des lettres toutes différentes et des chiffres tous différents ?
3. Combien contiennent au moins un chiffre 7 ?
4. Le pays compte 800 000 véhicules et en immatricule 60 000 par an. Le système suffira-t-il pendant un siècle ?`,
      T`$23^4 \times 10^3 = 279841 \times 1000 = 279841000$. ¶ $23 \times 22 \times 21 \times 20 \times 10 \times 9 \times 8 = 212520 \times 720 = 153014400$. ¶ Sans aucun 7 : $23^4 \times 9^3$. Avec au moins un 7 : $279841 \times (1000 - 729) = 279841 \times 271 = 75836911$. ¶ En un siècle : $800000 + 100 \times 60000 = 6800000$ plaques, moins de 3 % des possibilités : **oui, largement**.`),
  ],
  questions: [
    V('Comment savoir si l’ordre compte ?', 'On échange deux éléments du résultat. Si l’on obtient un résultat différent, l’ordre compte ; sinon, il ne compte pas.'),
    V(T`Pourquoi a-t-on $C_n^p = C_n^{n-p}$ ?`, T`Choisir les $p$ éléments que l’on prend, c’est choisir les $n - p$ éléments que l’on laisse.`),
    V('Pourquoi convient-on que 0! = 1 ?', T`Pour que les formules restent vraies : $C_n^n = \dfrac{n!}{n! \times 0!}$ doit valoir 1. Il y a une seule façon de ranger « rien ».`),
    V('Quand faut-il additionner, quand faut-il multiplier ?', 'On additionne des cas qui s’excluent (« ou »), on multiplie des étapes qui se suivent (« puis »).'),
  ],
  quiz: [
    Q('Un tirage simultané de 3 cartes parmi 32 se compte avec :', T`$32^3$ ¶ $A_{32}^3$ ¶ $C_{32}^3$ ¶ $3^{32}$`, 2, 'Ni ordre, ni répétition.'),
    Q(T`$\dfrac{7!}{5!}$ vaut :`, T`2 ¶ 42 ¶ 1,4 ¶ 35`, 1, T`$7 \times 6$.`),
    Q('Le nombre de parties d’un ensemble à 5 éléments est :', T`5 ¶ 25 ¶ 32 ¶ 120`, 2, T`$2^5$.`),
    Q(T`Dans $(a + b)^5$, le coefficient de $a^2b^3$ est :`, T`5 ¶ 6 ¶ 10 ¶ 20`, 2, T`$C_5^3 = 10$.`),
    Q(T`$\text{card}(A) = 10$, $\text{card}(B) = 7$, $\text{card}(A \cap B) = 3$. Alors $\text{card}(A \cup B)$ vaut :`, T`17 ¶ 14 ¶ 20 ¶ 70`, 1, T`$10 + 7 - 3$.`),
  ],
  controles: [
    ['comités', () => binom(16, 5) === 4368 && binom(10, 5) === 252],
    ['anagrammes', () => 40320 / 4 === 10080 && 5040 / 4 + 5040 / 2 + 5040 / 2 === 6300],
    ['plaques', () => 23 ** 4 === 279841 && 23 * 22 * 21 * 20 === 212520 && 279841 * 271 === 75836911],
    ['deux couleurs', () => binom(5, 2) * 7 + binom(4, 2) * 8 + binom(3, 2) * 9 === 145],
  ],
});
