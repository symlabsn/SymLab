// Mathématiques 3e, A2 : Équations et inéquations à une inconnue. Contenu original SymLab ;
// notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A2 = {
  ref: 'maths-3e:A2',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Résoudre une équation avec une valeur absolue : |ax + b| = c et |ax + b| = |cx + d|.',
    'Résoudre une équation produit nul et une équation du type x² = a, en factorisant si besoin.',
    'Étudier le signe d’un produit de deux facteurs du premier degré avec un tableau de signes.',
    'Écrire l’ensemble des solutions d’une inéquation avec des intervalles et traduire un problème concret.',
  ],
  prerequis: ['Équations et inéquations du premier degré (4e).', 'Développement, factorisation et identités remarquables (4e).', 'Valeur absolue et intervalles (4e).', 'Racine carrée et équation x² = a (chapitre précédent).'],
  cours: [
    {
      titre: '1. Rappels : résoudre, solution, ensemble des solutions',
      texte: `Une **solution** d’une équation ou d’une inéquation est un nombre qui la rend **vraie** quand on le met à la place de l’inconnue. **Résoudre** dans $\\mathbb{R}$, c’est trouver **toutes** les solutions. On les range dans un ensemble noté $S$.

- Équation $2x - 7 = 5$ : une seule solution, $S = \\{6\\}$.
- Inéquation $2x - 7 < 5$ : une infinité de solutions, $S = ]-\\infty\\,;\\,6[$.
- Équation $0x = 3$ : aucune solution, $S = \\varnothing$.

**Règles permises.** On peut ajouter ou retrancher un même nombre aux deux membres. On peut multiplier ou diviser les deux membres par un même nombre non nul ; dans une **inéquation**, si ce nombre est **négatif**, on **change le sens** de l’inégalité.`,
    },
    {
      titre: '2. Valeur absolue et distance',
      texte: `$|a|$ vaut $a$ si $a$ est positif ou nul, et $-a$ si $a$ est négatif. Une valeur absolue n’est **jamais négative**.

Sur une droite graduée, $|x - a|$ est la **distance** entre les nombres $x$ et $a$. Par exemple :
- $|x - 3|$ est la distance entre $x$ et 3 ;
- $|x + 2|$ est la distance entre $x$ et $-2$, car $x + 2 = x - (-2)$.`,
    },
    {
      titre: '3. Équation |ax + b| = c',
      texte: `Tout dépend du signe de $c$ :
- si $c > 0$, l’équation équivaut à $ax + b = c$ **ou** $ax + b = -c$ : deux solutions ;
- si $c = 0$, elle équivaut à $ax + b = 0$ : une solution ;
- si $c < 0$, elle n’a **aucune** solution.

Exemple : $|2x + 3| = 5$ donne $2x + 3 = 5$, soit $x = 1$, ou $2x + 3 = -5$, soit $x = -4$. Donc $S = \\{-4\\,;\\,1\\}$.

**Deux valeurs absolues.** Deux nombres ont la même valeur absolue quand ils sont **égaux ou opposés** : $|A| = |B|$ équivaut à $A = B$ ou $A = -B$.

Exemple : $|x - 1| = |2x + 4|$ donne $x - 1 = 2x + 4$, soit $x = -5$, ou $x - 1 = -2x - 4$, soit $x = -1$. Donc $S = \\{-5\\,;\\,-1\\}$.`,
    },
    {
      titre: '4. Équation produit nul',
      texte: `**Un produit est nul si, et seulement si, l’un au moins de ses facteurs est nul.**

$(2x - 5)(x + 3) = 0$ équivaut à $2x - 5 = 0$ ou $x + 3 = 0$. Donc $x = \\frac{5}{2}$ ou $x = -3$, et $S = \\{-3\\,;\\,\\frac{5}{2}\\}$.

Quand l’équation n’est pas écrite comme un produit, on met tout dans un membre et on **factorise** :
- $3x^2 = 12x$ s’écrit $3x^2 - 12x = 0$, puis $3x(x - 4) = 0$ : $S = \\{0\\,;\\,4\\}$ ;
- $(x + 1)^2 - 9 = 0$ est une différence de deux carrés : $(x + 1 - 3)(x + 1 + 3) = 0$, soit $(x - 2)(x + 4) = 0$ : $S = \\{-4\\,;\\,2\\}$.`,
    },
    {
      titre: '5. Équation ax² = b',
      texte: `On isole $x^2$, puis on conclut comme au chapitre précédent.

- $4x^2 = 9$ donne $x^2 = \\frac{9}{4}$ : $S = \\{-\\frac{3}{2}\\,;\\,\\frac{3}{2}\\}$.
- $2x^2 - 14 = 0$ donne $x^2 = 7$ : $S = \\{-\\sqrt{7}\\,;\\,\\sqrt{7}\\}$.
- $x^2 + 25 = 0$ donne $x^2 = -25$ : $S = \\varnothing$, car un carré n’est jamais négatif.`,
    },
    {
      titre: '6. Signe de ax + b',
      texte: `L’expression $ax + b$, avec $a$ non nul, s’annule pour $x = -\\frac{b}{a}$. De part et d’autre de ce nombre, son signe est constant :
- si $a > 0$ : négative avant, positive après ;
- si $a < 0$ : positive avant, négative après.

On retient : **à droite du nombre qui l’annule, $ax + b$ a le signe de $a$**.

Exemple : $2x - 5$ s’annule pour $x = 2{,}5$ ; elle est négative avant et positive après. $4 - x$ s’annule pour $x = 4$ ; elle est positive avant et négative après, car le coefficient de $x$ est $-1$.`,
    },
    {
      titre: '7. Inéquation produit et tableau de signes',
      texte: `Pour résoudre $(x - 2)(x + 3) < 0$, on cherche où le produit est négatif. On range dans un tableau les nombres qui annulent les facteurs, dans l’ordre croissant, puis on applique la **règle des signes** colonne par colonne.

| $x$ | avant $-3$ | $-3$ | entre $-3$ et $2$ | $2$ | après $2$ |
|---|---|---|---|---|---|
| $x - 2$ | − | − | − | 0 | + |
| $x + 3$ | − | 0 | + | + | + |
| produit | + | 0 | − | 0 | + |

Le produit est **strictement négatif** entre $-3$ et $2$ : $S = ]-3\\,;\\,2[$.

**Les bornes.** Avec $<$ ou $>$, les nombres qui annulent le produit ne conviennent pas : crochets ouverts. Avec $\\leq$ ou $\\geq$, ils conviennent : crochets fermés. Du côté de $-\\infty$ ou de $+\\infty$, le crochet est **toujours ouvert**.

Ainsi $(x - 2)(x + 3) \\geq 0$ a pour ensemble de solutions $]-\\infty\\,;\\,-3] \\cup [2\\,;\\,+\\infty[$. Le symbole $\\cup$ se lit « union » : $x$ est dans l’un ou dans l’autre des deux intervalles.`,
    },
    {
      titre: '8. Inéquation avec une valeur absolue',
      texte: `On traduit avec la distance. Pour $c > 0$ :
- $|x - a| \\leq c$ : $x$ est à une distance de $a$ inférieure ou égale à $c$, donc $S = [a - c\\,;\\,a + c]$ ;
- $|x - a| > c$ : $x$ est plus loin que $c$, donc $S = ]-\\infty\\,;\\,a - c[ \\cup ]a + c\\,;\\,+\\infty[$.

Exemple : une radio plantée au kilomètre 3 porte à 4 km. On la capte aux points $x$ tels que $|x - 3| \\leq 4$, c’est-à-dire sur l’intervalle $[-1\\,;\\,7]$.`,
    },
    {
      titre: '9. Méthode et erreurs fréquentes',
      texte: `**Méthode pour un problème** :
- choisir l’inconnue et préciser son unité ;
- traduire l’énoncé par une équation ou une inéquation ;
- résoudre ;
- vérifier que les solutions ont un sens (une longueur est positive, un nombre de personnes est entier), puis répondre par une phrase.

**Méthode pour une inéquation produit** : tout mettre dans un membre, factoriser, chercher les nombres qui annulent chaque facteur, dresser le tableau de signes, lire les colonnes qui conviennent, décider pour les bornes.

**Erreurs fréquentes** :
- oublier la deuxième équation de |A| = c, celle où A vaut −c ;
- diviser par x les deux membres de 3x² = 12x : on perd la solution 0 ;
- oublier de changer le sens d’une inégalité quand on divise par un nombre négatif ;
- écrire que le produit de deux facteurs est positif seulement quand les deux facteurs sont positifs : ils peuvent aussi être tous les deux négatifs ;
- fermer un crochet du côté de l’infini.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'Valeur absolue', texte: '|x − a| est la distance entre x et a. Pour c > 0 : |A| = c équivaut à A = c ou A = −c. Pour c < 0, il n’y a pas de solution.' },
    { type: 'propriete', titre: 'Deux valeurs absolues', texte: '|A| = |B| équivaut à A = B ou A = −B.' },
    { type: 'propriete', titre: 'Produit nul', texte: 'Un produit est nul quand l’un au moins de ses facteurs est nul.' },
    { type: 'regle', titre: 'Signe de ax + b', texte: 'À droite du nombre qui l’annule, ax + b a le signe de a ; à gauche, le signe contraire.' },
    { type: 'methode', titre: 'Tableau de signes', texte: 'Ranger les nombres qui annulent les facteurs, chercher le signe de chaque facteur, puis celui du produit, intervalle par intervalle.' },
    { type: 'formule', titre: 'Distance et intervalles', texte: '|x − a| ≤ c équivaut à x ∈ [a − c ; a + c] ; |x − a| > c équivaut à x < a − c ou x > a + c.' },
  ],
  visualisations: [
    {
      widget: 'droites-plan',
      titre: 'Le signe de 2x − 5 et de 4 − x',
      consigne: 'Déplace x : les deux droites sont au-dessus de l’axe quand le facteur est positif, au-dessous quand il est négatif. Où les deux facteurs ont-ils le même signe ?',
      props: { mode: 'droites', droites: [{ a: 2, b: -5, nom: 'premier facteur' }, { a: -1, b: 4, nom: 'second facteur' }], cadre: [-2, 7, -6, 6], pasX: 0.5, x0: 3 },
    },
    {
      widget: 'droites-plan',
      titre: '|x − 3| en deux morceaux',
      consigne: 'Le graphique de |x − 3| est fait de deux demi-droites : −x + 3 avant 3, puis x − 3. Pour quels x atteint-il la hauteur 4 ?',
      props: { mode: 'morceaux', morceaux: [{ jusqua: 3, a: -1, b: 3 }, { a: 1, b: -3 }], cadre: [-3, 9, -1, 7], pasX: 0.5, x0: 7, modifiable: false },
    },
  ],
  exemples: [
    {
      titre: 'Factoriser pour résoudre',
      enonce: 'Résous dans ℝ : (3x − 2)² = (x + 4)².',
      etapes: ['On met tout dans un membre : (3x − 2)² − (x + 4)² = 0, une différence de deux carrés.', 'On factorise : [(3x − 2) − (x + 4)] × [(3x − 2) + (x + 4)] = 0, soit (2x − 6)(4x + 2) = 0.', 'Un facteur est nul : 2x − 6 = 0 donne x = 3 ; 4x + 2 = 0 donne x = −1/2.', 'Vérification pour 3 : 3x − 2 vaut 7 et x + 4 vaut 7.'],
      conclusion: 'S = {−1/2 ; 3}.',
    },
    {
      titre: 'Un tableau de signes complet',
      enonce: 'Résous dans ℝ : (2x − 5)(4 − x) ≥ 0.',
      etapes: ['2x − 5 s’annule pour x = 2,5 ; 4 − x s’annule pour x = 4.', 'Avant 2,5 : 2x − 5 est négatif et 4 − x est positif, le produit est négatif.', 'Entre 2,5 et 4 : les deux facteurs sont positifs, le produit est positif.', 'Après 4 : 2x − 5 est positif et 4 − x est négatif, le produit est négatif.', 'Avec ≥, les nombres 2,5 et 4 conviennent : le produit y est nul.'],
      conclusion: 'S = [2,5 ; 4].',
    },
    {
      titre: 'La chaîne du froid',
      enonce: 'Un vaccin se conserve à 5 °C, avec un écart d’au plus 3 °C. Le thermomètre du poste de santé donne une température t telle que 2t + 1 = 18. Le vaccin est-il bien conservé ?',
      etapes: ['La consigne se traduit par |t − 5| ≤ 3, c’est-à-dire t ∈ [2 ; 8].', 'L’équation donne 2t = 17, donc t = 8,5.', '8,5 n’est pas dans l’intervalle [2 ; 8].'],
      conclusion: 'La température est trop élevée de 0,5 °C : le vaccin n’est pas bien conservé.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quelle est la solution positive de |x| = 12 ?', reponse: { type: 'nombre', valeur: 12 }, corrige: ['|x| = 12 donne x = 12 ou x = −12.', 'La solution positive est **12**.'] },
    { niveau: 1, enonce: 'Combien de solutions l’équation |3x − 1| = −4 a-t-elle ?', reponse: { type: 'nombre', valeur: 0 }, corrige: ['Une valeur absolue n’est jamais négative : l’équation a **0** solution, S = ∅.'] },
    { niveau: 1, enonce: 'Résous (x − 8)(x + 5) = 0. Quelle est la plus petite solution ?', reponse: { type: 'nombre', valeur: -5 }, corrige: ['x − 8 = 0 donne 8 et x + 5 = 0 donne −5.', 'La plus petite solution est **−5**.'] },
    { niveau: 2, enonce: 'Résous |4x − 2| = 10. Quelle est la plus grande solution ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['4x − 2 = 10 donne 4x = 12, donc x = 3.', '4x − 2 = −10 donne 4x = −8, donc x = −2.', 'La plus grande est **3**.'] },
    { niveau: 2, enonce: 'Quel est l’ensemble des solutions de 2x² + 10x = 0 ?', reponse: { type: 'choix', options: ['{0 ; −5}', '{−5}', '{0 ; 5}', '∅'], correct: 0 }, corrige: ['On factorise : 2x(x + 5) = 0.', '2x = 0 donne 0 ; x + 5 = 0 donne −5 : **S = {0 ; −5}**. Diviser par x ferait perdre la solution 0.'] },
    { niveau: 2, enonce: 'Résous 16x² − 49 = 0. Donne la solution positive en écriture décimale.', reponse: { type: 'nombre', valeur: 1.75 }, corrige: ['(4x − 7)(4x + 7) = 0, donc x = 7/4 ou x = −7/4.', '7/4 = **1,75**.'] },
    { niveau: 2, enonce: 'Quel est l’ensemble des solutions de (x − 1)(x − 6) ≤ 0 ?', reponse: { type: 'choix', options: ['{1 ; 6}', '[1 ; 6]', ']1 ; 6[', ']−∞ ; 1] ∪ [6 ; +∞['], correct: 1 }, corrige: ['Entre 1 et 6, x − 1 est positif et x − 6 est négatif : le produit est négatif.', 'Avec ≤, les bornes conviennent : **S = [1 ; 6]**.'] },
    { niveau: 2, enonce: 'Quel est l’ensemble des solutions de (5 − x)(x + 2) < 0 ?', reponse: { type: 'choix', options: [']−2 ; 5[', ']−∞ ; −2[ ∪ ]5 ; +∞[', ']−∞ ; −2] ∪ [5 ; +∞[', ']5 ; +∞['], correct: 1 }, corrige: ['5 − x est positif avant 5, négatif après. x + 2 est négatif avant −2, positif après.', 'Le produit est négatif avant −2 et après 5 : **S = ]−∞ ; −2[ ∪ ]5 ; +∞[**.'] },
    { niveau: 2, enonce: 'Un taxi-brousse roule à 80 km/h, avec un écart d’au plus 15 km/h. Quelle est sa plus petite vitesse possible, en km/h ?', reponse: { type: 'nombre', valeur: 65 }, corrige: ['|v − 80| ≤ 15 se traduit par v ∈ [65 ; 95].', 'La plus petite vitesse est **65** km/h.'] },
    { niveau: 3, enonce: 'Résous |2x − 1| = |x + 7|. Quelle est la plus grande solution ?', reponse: { type: 'nombre', valeur: 8 }, corrige: ['2x − 1 = x + 7 donne x = 8.', '2x − 1 = −x − 7 donne 3x = −6, donc x = −2.', 'La plus grande est **8**.'] },
    { niveau: 3, enonce: 'Un jardin carré de côté x mètres est agrandi : chaque côté gagne 3 m. L’aire devient 100 m². Combien vaut x ?', reponse: { type: 'nombre', valeur: 7 }, indice: '(x + 3)² = 100 a deux solutions, mais x est une longueur.', corrige: ['(x + 3)² = 100 donne x + 3 = 10 ou x + 3 = −10.', 'Donc x = 7 ou x = −13. Une longueur est positive : x = **7** m.'] },
    { niveau: 3, enonce: 'On pose A = (2x + 1)² − (2x + 1)(x + 4). Factorise A, puis résous A > 0. Quel ensemble obtiens-tu ?', reponse: { type: 'choix', options: [']−0,5 ; 3[', ']−∞ ; −0,5[ ∪ ]3 ; +∞[', ']3 ; +∞[', ']−∞ ; −3[ ∪ ]0,5 ; +∞['], correct: 1 }, corrige: ['2x + 1 est un facteur commun : A = (2x + 1)[(2x + 1) − (x + 4)], soit (2x + 1)(x − 3).', 'Les facteurs s’annulent pour −0,5 et pour 3. Le produit est positif à l’extérieur.', '**S = ]−∞ ; −0,5[ ∪ ]3 ; +∞[**.'] },
  ],
  questions: [
    { question: 'Pourquoi ne faut-il pas diviser les deux membres de x² = 6x par x ?', reponse: 'Parce que x peut être égal à 0, et on ne divise pas par 0. En divisant, on perd la solution 0. On écrit x² − 6x = 0, puis x(x − 6) = 0 : S = {0 ; 6}.' },
    { question: 'Pourquoi suffit-il d’essayer un seul nombre dans chaque intervalle pour connaître le signe du produit ?', reponse: 'Parce que chaque facteur du premier degré ne change de signe qu’au nombre qui l’annule. Entre deux de ces nombres, aucun facteur ne change de signe, donc le produit non plus.' },
    { question: 'Comment lire |x + 6| comme une distance ?', reponse: 'x + 6, c’est x − (−6) : |x + 6| est la distance entre x et −6.' },
    { question: 'Un élève écrit : « (x − 1)(x − 4) > 0, donc x − 1 > 0 et x − 4 > 0, donc x > 4 ». Que manque-t-il ?', reponse: 'Le produit est aussi positif quand les deux facteurs sont négatifs, pour x < 1. L’ensemble des solutions est ]−∞ ; 1[ ∪ ]4 ; +∞[.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Deux facteurs, un signe',
    objectif: 'Lire le signe d’un produit sur les graphiques de ses deux facteurs.',
    consignes: ['Règle la première droite sur y = x + 1 et la seconde sur y = x − 4.', 'Repère les nombres où chaque droite coupe l’axe horizontal.', 'Dans chaque intervalle, note le signe des deux facteurs, puis celui du produit.'],
    visualisation: { widget: 'droites-plan', titre: 'Tes deux facteurs', props: { mode: 'droites', droites: [{ a: 1, b: 1, nom: 'x + 1' }, { a: 1, b: -4, nom: 'x − 4' }], cadre: [-4, 7, -7, 7], pasX: 0.5, x0: 0 } },
    questions: [
      { question: 'Où le produit (x + 1)(x − 4) est-il négatif ?', reponse: 'Entre −1 et 4 : la première droite est au-dessus de l’axe et la seconde au-dessous.' },
      { question: 'Que se passe-t-il si les deux droites coupent l’axe au même endroit ?', reponse: 'Les deux facteurs changent de signe ensemble : le produit n’est jamais strictement négatif si les deux coefficients de x sont de même signe.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'L’équation |x − 4| = 6 a pour solutions :', options: ['10 seulement', '−2 et 10', '2 et 10', '−10 et 10'], correct: 1, explication: 'x est à 6 de 4 : 4 − 6 = −2 et 4 + 6 = 10.' },
    { question: '(3x − 6)(x + 1) = 0 a pour solutions :', options: ['2 et −1', '6 et −1', '−2 et 1', '3 et 1'], correct: 0, explication: '3x − 6 = 0 donne 2 et x + 1 = 0 donne −1.' },
    { question: 'x² + 9 = 0 :', options: ['a pour solutions 3 et −3', 'a pour solution −3', 'n’a pas de solution', 'a pour solution −9'], correct: 2, explication: 'x² = −9 est impossible : un carré n’est jamais négatif.' },
    { question: 'Pour x > 7, le facteur 7 − x est :', options: ['positif', 'négatif', 'nul', 'on ne peut pas savoir'], correct: 1, explication: 'Le coefficient de x est −1 : le facteur est négatif à droite de 7.' },
    { question: '|x| ≥ 2 a pour ensemble de solutions :', options: ['[−2 ; 2]', '[2 ; +∞[', ']−∞ ; −2] ∪ [2 ; +∞[', ']−2 ; 2['], correct: 2, explication: 'La distance entre x et 0 est au moins 2 : x est inférieur ou égal à −2, ou supérieur ou égal à 2.' },
    { question: '−3x < 12 équivaut à :', options: ['x < −4', 'x > −4', 'x < 4', 'x > 4'], correct: 1, explication: 'On divise par −3, un nombre négatif : le sens change.' },
  ],
  references: references('Équations et inéquations à une inconnue'),
};

export default A2;
