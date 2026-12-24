// Mathématiques 3e, A3 : Équations et systèmes d'équations à deux inconnues. Contenu original
// SymLab ; notions vérifiées dans le fascicule ADEM 3e, sans en reprendre les textes.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A3 = {
  ref: 'maths-3e:A3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Reconnaître une équation du premier degré à deux inconnues et donner des couples solutions.',
    'Représenter les solutions d’une équation à deux inconnues par une droite.',
    'Résoudre un système par substitution, par combinaison, par comparaison et graphiquement.',
    'Mettre un problème en équations, le résoudre et vérifier la solution.',
  ],
  prerequis: ['Équations du premier degré à une inconnue (4e).', 'Calcul littéral : développer et réduire (4e).', 'Repérage dans le plan (4e).', 'Applications linéaires et représentation graphique (4e).'],
  cours: [
    {
      titre: '1. Équation à deux inconnues',
      texte: `Une équation du premier degré à deux inconnues peut s’écrire $ax + by = c$, où $a$, $b$ et $c$ sont des nombres connus, avec $a$ et $b$ non tous les deux nuls.

Une **solution** n’est pas un nombre, mais un **couple** $(x\\,;\\,y)$ qui rend l’égalité vraie. L’ordre compte : on donne toujours $x$ en premier.

Exemple : $3x + 2y = 12$.
- $(2\\,;\\,3)$ est solution, car $3 \\times 2 + 2 \\times 3 = 12$.
- $(3\\,;\\,2)$ n’est pas solution, car $3 \\times 3 + 2 \\times 2 = 13$.
- $(0\\,;\\,6)$, $(4\\,;\\,0)$ et $(6\\,;\\,-3)$ sont aussi des solutions.

Une équation à deux inconnues a **une infinité de solutions**. Pour en trouver, on choisit une valeur de $x$ et on calcule $y$ : avec $x = 1$, on a $3 + 2y = 12$, donc $y = 4{,}5$.`,
    },
    {
      titre: '2. Représentation graphique',
      texte: `Dans un repère, les points dont les coordonnées $(x\\,;\\,y)$ vérifient $ax + by = c$ forment une **droite**. Pour la tracer, il suffit de **deux points**.

Exemple : pour $x + 2y = 6$, on prend $x = 0$, d’où $y = 3$, puis $y = 0$, d’où $x = 6$. La droite passe par $(0\\,;\\,3)$ et $(6\\,;\\,0)$.

Quand $b$ n’est pas nul, on peut **exprimer $y$ en fonction de $x$** : $x + 2y = 6$ s’écrit aussi $y = -0{,}5x + 3$.`,
    },
    {
      titre: '3. Système de deux équations',
      texte: `Un **système** réunit deux équations qui doivent être vraies **en même temps** :

$$\\begin{cases} 3x + 2y = 1900 \\\\ x + 2y = 900 \\end{cases}$$

Résoudre le système, c’est trouver **tous les couples** qui vérifient les deux équations. Le couple $(500\\,;\\,200)$ convient :
- $3 \\times 500 + 2 \\times 200 = 1900$ ;
- $500 + 2 \\times 200 = 900$.

On écrit $S = \\{(500\\,;\\,200)\\}$.`,
    },
    {
      titre: '4. Résolution par substitution',
      texte: `**Substituer**, c’est remplacer. On exprime une inconnue à l’aide de l’autre dans une équation, puis on la remplace dans la seconde.

$$\\begin{cases} y - 2x = 1 \\\\ 3x + 2y = 16 \\end{cases}$$

- La première équation donne $y = 2x + 1$.
- On remplace dans la seconde : $3x + 2(2x + 1) = 16$, soit $7x + 2 = 16$, donc $x = 2$.
- On revient à $y = 2x + 1$ : $y = 5$.

$S = \\{(2\\,;\\,5)\\}$. Cette méthode est commode quand une inconnue a pour coefficient 1 ou $-1$.`,
    },
    {
      titre: '5. Résolution par combinaison',
      texte: `On multiplie une équation, ou les deux, par des nombres bien choisis pour qu’une inconnue **disparaisse** quand on ajoute ou quand on retranche.

$$\\begin{cases} 5x + 2y = 16 \\\\ 3x - 4y = 7 \\end{cases}$$

- On multiplie la première équation par 2 : $10x + 4y = 32$.
- On **ajoute** la seconde : $4y$ et $-4y$ se compensent. Il reste $13x = 39$, donc $x = 3$.
- On remplace dans la première : $15 + 2y = 16$, donc $y = 0{,}5$.

$S = \\{(3\\,;\\,0{,}5)\\}$.

**Quand retrancher, quand ajouter ?** Si les deux coefficients de l’inconnue à éliminer sont égaux, on retranche. S’ils sont opposés, on ajoute.`,
    },
    {
      titre: '6. Résolution par comparaison',
      texte: `On exprime la **même inconnue** dans les deux équations, puis on écrit que les deux expressions sont égales.

$$\\begin{cases} y = 3x - 4 \\\\ y = -x + 8 \\end{cases}$$

Les deux expressions sont égales à $y$, donc $3x - 4 = -x + 8$, soit $4x = 12$ et $x = 3$. Alors $y = 3 \\times 3 - 4 = 5$ et $S = \\{(3\\,;\\,5)\\}$.`,
    },
    {
      titre: '7. Résolution graphique et nombre de solutions',
      texte: `Chaque équation est représentée par une droite. Les solutions du système sont les coordonnées des **points communs** aux deux droites.

| Droites | Système | Exemple |
|---|---|---|
| sécantes | une seule solution | $x + y = 5$ et $x - y = 1$ : $(3\\,;\\,2)$ |
| parallèles et distinctes | aucune solution | $x + 2y = 7$ et $2x + 4y = 15$ |
| confondues | une infinité de solutions | $2x + y = 8$ et $4x + 2y = 16$ |

Par le calcul, on reconnaît le deuxième cas quand toutes les inconnues disparaissent et qu’il reste une égalité **fausse** : 0 dans un membre, un nombre non nul dans l’autre. Dans le troisième cas, il reste une égalité **vraie**, $0 = 0$.

Le graphique donne une valeur approchée : on **vérifie toujours** par le calcul.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour mettre un problème en équations** :
- choisir les deux inconnues et écrire ce qu’elles représentent, avec les unités ;
- traduire chaque phrase de l’énoncé par une équation ;
- résoudre le système par la méthode la plus simple ;
- vérifier le couple dans les deux équations de départ ;
- répondre par une phrase.

**Erreurs fréquentes** :
- multiplier un seul terme : quand on multiplie 5x + 2y = 16 par 2, le second membre devient 32 ;
- se tromper de signe en retranchant une équation : on retranche chaque terme ;
- s’arrêter quand x est trouvé : la solution est un couple ;
- écrire (y ; x) à la place de (x ; y) ;
- vérifier dans une seule équation.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Solution d’un système', texte: 'C’est un couple (x ; y) qui vérifie les deux équations en même temps.' },
    { type: 'propriete', titre: 'Droite des solutions', texte: 'Les solutions de ax + by = c sont les coordonnées des points d’une droite.' },
    { type: 'methode', titre: 'Substitution', texte: 'Exprimer une inconnue avec l’autre, puis la remplacer dans la seconde équation.' },
    { type: 'methode', titre: 'Combinaison', texte: 'Multiplier pour obtenir des coefficients égaux ou opposés, puis retrancher ou ajouter pour éliminer une inconnue.' },
    { type: 'methode', titre: 'Comparaison', texte: 'Exprimer la même inconnue dans les deux équations et égaler les deux expressions.' },
    { type: 'propriete', titre: 'Nombre de solutions', texte: 'Droites sécantes : une solution. Droites parallèles : aucune. Droites confondues : une infinité.' },
  ],
  visualisations: [
    {
      widget: 'droites-plan',
      titre: 'Deux droites, un point commun',
      consigne: 'Les droites y = 2x + 1 et y = −1,5x + 8 traduisent le système du cours. Déplace x jusqu’à ce que les deux images soient égales, puis change les coefficients.',
      props: { mode: 'droites', droites: [{ a: 2, b: 1 }, { a: -1.5, b: 8 }], cadre: [-2, 8, -2, 10], pasX: 0.5, x0: 0 },
    },
    {
      widget: 'droites-plan',
      titre: 'Des droites parallèles',
      consigne: 'Ces deux droites ont le même coefficient a : le système n’a pas de solution. Que faut-il changer pour qu’elles se coupent ? Pour qu’elles soient confondues ?',
      props: { mode: 'droites', droites: [{ a: -0.5, b: 3.5 }, { a: -0.5, b: 5 }], cadre: [-2, 10, -2, 8], pasX: 1, x0: 2 },
    },
  ],
  exemples: [
    {
      titre: 'Choisir la bonne méthode',
      enonce: 'Résous le système 4x + 3y = 25 et 6x − 5y = 9.',
      etapes: ['Aucun coefficient n’est égal à 1 : la combinaison est commode. On élimine x.', 'On multiplie la première équation par 3 : 12x + 9y = 75 ; la seconde par 2 : 12x − 10y = 18.', 'On retranche : 19y = 57, donc y = 3.', 'On remplace dans la première : 4x + 9 = 25, donc 4x = 16 et x = 4.', 'Vérification dans la seconde : 6 × 4 − 5 × 3 = 9.'],
      conclusion: 'S = {(4 ; 3)}.',
    },
    {
      titre: 'Les billets du stade',
      enonce: 'Un match a attiré 850 spectateurs. Les places coûtent 1 000 F ou 2 500 F et la recette est de 1 300 000 F. Combien de places de chaque sorte ont été vendues ?',
      etapes: ['Soit x le nombre de places à 1 000 F et y le nombre de places à 2 500 F.', 'Nombre de spectateurs : x + y = 850. Recette : 1 000x + 2 500y = 1 300 000.', 'On divise la seconde équation par 500 : 2x + 5y = 2 600. La première donne x = 850 − y.', 'On remplace : 2(850 − y) + 5y = 2 600, soit 1 700 + 3y = 2 600, donc y = 300 et x = 550.', 'Vérification : 1 000 × 550 + 2 500 × 300 = 1 300 000.'],
      conclusion: '550 places à 1 000 F et 300 places à 2 500 F ont été vendues.',
    },
    {
      titre: 'Un système sans solution',
      enonce: 'Résous le système 2x − 3y = 4 et −4x + 6y = 1.',
      etapes: ['On multiplie la première équation par 2 : 4x − 6y = 8.', 'On ajoute la seconde : les deux inconnues disparaissent. Il reste 0 à gauche et 9 à droite, ce qui est impossible.', 'Aucun couple ne peut vérifier les deux équations : les droites sont parallèles.'],
      conclusion: 'S = ∅.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Quel couple est solution de 2x + y = 7 ?', reponse: { type: 'choix', options: ['(1 ; 4)', '(2 ; 3)', '(3 ; 2)', '(4 ; 1)'], correct: 1 }, corrige: ['On remplace : 2 × 2 + 3 = 7, donc **(2 ; 3)** convient.', 'Pour (3 ; 2) on trouve 8 et pour (1 ; 4) on trouve 6.'] },
    { niveau: 1, enonce: 'Le couple (5 ; y) est solution de x − 2y = 1. Combien vaut y ?', reponse: { type: 'nombre', valeur: 2 }, corrige: ['5 − 2y = 1 donne 2y = 4, donc y = **2**.'] },
    { niveau: 1, enonce: 'x + y = 20 et x − y = 6. Combien vaut x ?', reponse: { type: 'nombre', valeur: 13 }, corrige: ['On ajoute les deux équations : 2x = 26, donc x = **13** et y = 7.'] },
    { niveau: 2, enonce: 'Résous par substitution y = x − 3 et 2x + 3y = 11. Donne la valeur de x.', reponse: { type: 'nombre', valeur: 4 }, corrige: ['2x + 3(x − 3) = 11, soit 5x − 9 = 11.', '5x = 20, donc x = **4** et y = 1.'] },
    { niveau: 2, enonce: 'Résous par combinaison 3x + 5y = 21 et 2x − 5y = −11. Donne la valeur de y.', reponse: { type: 'nombre', valeur: 3 }, corrige: ['On ajoute : 5x = 10, donc x = 2.', '3 × 2 + 5y = 21 donne 5y = 15, donc y = **3**.'] },
    { niveau: 2, enonce: 'Résous par comparaison y = 5x − 7 et y = 2x + 2. Donne la valeur de y.', reponse: { type: 'nombre', valeur: 8 }, corrige: ['5x − 7 = 2x + 2 donne 3x = 9, donc x = 3.', 'y = 2 × 3 + 2 = **8**.'] },
    { niveau: 2, enonce: 'Le système 3x − y = 5 et 6x − 2y = 10 a :', reponse: { type: 'choix', options: ['aucune solution', 'une solution', 'deux solutions', 'une infinité de solutions'], correct: 3 }, corrige: ['La seconde équation est la première multipliée par 2.', 'Les deux droites sont confondues : **une infinité de solutions**.'] },
    { niveau: 2, enonce: 'Deux cahiers et trois stylos coûtent 1 550 F. Un cahier et un stylo coûtent 650 F. Quel est le prix d’un cahier, en francs ?', reponse: { type: 'nombre', valeur: 400 }, corrige: ['2c + 3s = 1 550 et c + s = 650.', 'On multiplie la seconde par 2 : 2c + 2s = 1 300. On retranche : s = 250.', 'c = 650 − 250 = **400** F.'] },
    { niveau: 2, enonce: 'Dans une cour, il y a des poules et des moutons : 30 têtes et 86 pattes. Combien y a-t-il de moutons ?', reponse: { type: 'nombre', valeur: 13 }, corrige: ['p + m = 30 et 2p + 4m = 86, soit p + 2m = 43.', 'On retranche : m = 43 − 30 = **13**. Il y a 17 poules.'] },
    { niveau: 3, enonce: 'Résous 7x + 4y = 2 et 5x + 3y = 1. Donne la valeur de y.', reponse: { type: 'nombre', valeur: -3 }, corrige: ['On multiplie la première par 3 : 21x + 12y = 6 ; la seconde par 4 : 20x + 12y = 4.', 'On retranche : x = 2. Puis 14 + 4y = 2 donne y = **−3**.'] },
    { niveau: 3, enonce: 'Une pirogue descend 24 km en 2 heures avec le courant et les remonte en 3 heures. Quelle est la vitesse du courant, en km/h ?', reponse: { type: 'nombre', valeur: 2 }, indice: 'Avec v la vitesse de la pirogue et c celle du courant : v + c dans un sens, v − c dans l’autre.', corrige: ['v + c = 24 : 2 = 12 et v − c = 24 : 3 = 8.', 'On retranche : 2c = 4, donc c = **2** km/h et v = 10 km/h.'] },
    { niveau: 3, enonce: 'Il y a 5 ans, l’âge d’Aminata était le triple de celui de Baba. Aujourd’hui, la somme de leurs âges est 42 ans. Quel est l’âge d’Aminata ?', reponse: { type: 'nombre', valeur: 29 }, corrige: ['a + b = 42 et a − 5 = 3(b − 5), soit a = 3b − 10.', '3b − 10 + b = 42, donc 4b = 52 et b = 13.', 'a = 42 − 13 = **29** ans. Vérification : il y a 5 ans, 24 = 3 × 8.'] },
  ],
  questions: [
    { question: 'Pourquoi une seule équation ne suffit-elle pas pour trouver deux inconnues ?', reponse: 'Parce qu’une équation à deux inconnues a une infinité de couples solutions : tous les points d’une droite. Il faut une seconde information, donc une seconde droite, pour désigner un seul point.' },
    { question: 'Comment choisir entre substitution et combinaison ?', reponse: 'Si une inconnue a pour coefficient 1 ou −1, on l’exprime facilement : la substitution est commode. Sinon, la combinaison évite les fractions.' },
    { question: 'Pourquoi le système ne change-t-il pas de solutions quand on multiplie une équation par 2 ?', reponse: 'Parce que ax + by = c et 2ax + 2by = 2c sont vraies pour les mêmes couples. C’est la même droite.' },
    { question: 'En résolvant un système, un élève arrive à 0 = 0. Que peut-il conclure ?', reponse: 'Les deux équations disent la même chose : le système a une infinité de solutions, tous les couples de la droite.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Fabriquer un système',
    objectif: 'Construire deux droites qui passent par un point choisi.',
    consignes: ['Règle la première droite pour qu’elle passe par le point (2 ; 3).', 'Règle la seconde, avec un autre coefficient a, pour qu’elle passe par le même point.', 'Écris le système obtenu et résous-le par comparaison pour vérifier.'],
    visualisation: { widget: 'droites-plan', titre: 'Tes deux droites', props: { mode: 'droites', droites: [{ a: 1, b: 0 }, { a: -1, b: 2 }], cadre: [-3, 7, -3, 7], pasX: 1, x0: 2 } },
    questions: [
      { question: 'Combien de systèmes peut-on fabriquer avec la solution (2 ; 3) ?', reponse: 'Une infinité : une infinité de droites passent par ce point, et on en choisit deux.' },
      { question: 'Que se passe-t-il si on choisit deux fois le même coefficient a ?', reponse: 'Les deux droites passent par le même point et ont la même direction : elles sont confondues.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: 'Les solutions de x + y = 4 sont :', options: ['2', '(2 ; 2) seulement', 'une infinité de couples', '(4 ; 4)'], correct: 2, explication: 'On peut choisir x librement, puis calculer y = 4 − x.' },
    { question: 'x + y = 9 et x − y = 1 a pour solution :', options: ['(5 ; 4)', '(4 ; 5)', '(9 ; 1)', '(8 ; 1)'], correct: 0, explication: 'En ajoutant, 2x = 10, donc x = 5 et y = 4.' },
    { question: 'Pour éliminer x entre 2x + y = 5 et 3x − y = 10 par combinaison, on multiplie par :', options: ['3 et 2', '2 et 3', '1 et 1', '5 et 10'], correct: 0, explication: 'La première multipliée par 3 et la seconde par 2 donnent 6x. Mais éliminer y est plus rapide : il suffit d’ajouter.' },
    { question: 'Deux droites sécantes représentent un système qui a :', options: ['aucune solution', 'une seule solution', 'deux solutions', 'une infinité de solutions'], correct: 1, explication: 'Deux droites sécantes ont un seul point commun.' },
    { question: 'Avec y = 3x et x + y = 12, on trouve :', options: ['(3 ; 9)', '(9 ; 3)', '(4 ; 12)', '(6 ; 6)'], correct: 0, explication: 'x + 3x = 12 donne x = 3, puis y = 9.' },
  ],
  references: references('Équations et systèmes d’équations à deux inconnues'),
};

export default A3;
