// Mathématiques 3e, A1 : Racine carrée. Contenu original SymLab ; notions vérifiées dans le
// fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references } from './commun.js';

const A1 = {
  ref: 'maths-3e:A1',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Connaître la définition et la notation de la racine carrée d’un nombre positif.',
    'Calculer avec des radicaux : produit, quotient, réduction d’une somme, écriture a√b.',
    'Écrire un quotient sans radical au dénominateur, avec une expression conjuguée.',
    'Comparer et encadrer des nombres qui contiennent des radicaux ; résoudre x² = a.',
  ],
  prerequis: ['Carrés parfaits et puissances (4e).', 'Identités remarquables (4e).', 'Théorème de Pythagore (4e).', 'Comparaison et encadrement de rationnels (4e).'],
  cours: [
    {
      titre: '1. Définition',
      texte: `Soit $a$ un nombre **positif ou nul**. La **racine carrée** de $a$, notée $\\sqrt{a}$, est le nombre **positif ou nul** dont le carré est $a$.

- $\\sqrt{49} = 7$, car $7$ est positif et $7^2 = 49$.
- $\\sqrt{0} = 0$ et $\\sqrt{1} = 1$.
- Un nombre négatif n’a pas de racine carrée : un carré n’est jamais négatif.

Géométriquement, $\\sqrt{a}$ est le **côté d’un carré d’aire** $a$. Le symbole $\\sqrt{\\ }$ s’appelle un **radical**.

Le nombre $\\sqrt{2}$ n’est ni un entier, ni une fraction : son écriture décimale ne s’arrête jamais et ne se répète pas. On dit que c’est un nombre **irrationnel**. Les nombres rationnels et irrationnels forment ensemble l’ensemble $\\mathbb{R}$ des **nombres réels**.`,
    },
    {
      titre: '2. Racine d’un carré et valeur absolue',
      texte: `Pour $a$ positif ou nul : $(\\sqrt{a})^2 = a$.

Pour un nombre $a$ **quelconque** : $\\sqrt{a^2} = |a|$, la valeur absolue de $a$.

- $\\sqrt{5^2} = 5$, mais $\\sqrt{(-5)^2} = \\sqrt{25} = 5$ : le résultat est l’opposé de $-5$.
- $\\sqrt{(1 - \\sqrt{3})^2} = \\sqrt{3} - 1$, car $1 - \\sqrt{3}$ est négatif.`,
    },
    {
      titre: '3. Produit et quotient',
      texte: `Pour $a$ et $b$ positifs :
- $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$ ;
- $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$, avec $b$ non nul ;
- $\\sqrt{a^2 \\times b} = a\\sqrt{b}$.

La dernière égalité sert à **simplifier** : on cherche le plus grand carré qui divise le nombre placé sous le radical. Par exemple 72 est le produit de 36 par 2, donc $\\sqrt{72} = 6\\sqrt{2}$.

**Attention** : il n’existe pas de règle semblable pour l’addition. $\\sqrt{9} + \\sqrt{16}$ vaut 7, alors que $\\sqrt{9 + 16}$ vaut 5.`,
    },
    {
      titre: '4. Réduire une somme de radicaux',
      texte: `On ne réduit que les termes qui ont **le même radical**, comme on réduit $2x + 3x$ : $2\\sqrt{5} + 3\\sqrt{5} = 5\\sqrt{5}$.

Il faut souvent simplifier chaque radical d’abord. Pour $A = \\sqrt{12} + \\sqrt{75} - \\sqrt{27}$ :
- $\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{75} = 5\\sqrt{3}$ et $\\sqrt{27} = 3\\sqrt{3}$ ;
- donc $A = (2 + 5 - 3)\\sqrt{3} = 4\\sqrt{3}$.`,
    },
    {
      titre: '5. Rendre rationnel un dénominateur',
      texte: `On évite de laisser un radical au dénominateur.

- **Dénominateur de la forme** $\\sqrt{b}$ : on multiplie le numérateur et le dénominateur par $\\sqrt{b}$. Ainsi $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.
- **Dénominateur de la forme** $a + \\sqrt{b}$ : on multiplie par son **expression conjuguée** $a - \\sqrt{b}$. Le produit des deux est $a^2 - b$, qui ne contient plus de radical.

Exemple : $\\frac{1}{3 + \\sqrt{2}} = \\frac{3 - \\sqrt{2}}{(3 + \\sqrt{2})(3 - \\sqrt{2})} = \\frac{3 - \\sqrt{2}}{7}$.`,
    },
    {
      titre: '6. Comparer et encadrer',
      texte: `Deux nombres positifs sont rangés dans le **même ordre** que leurs carrés. Pour $a$ et $b$ positifs : si $a < b$, alors $\\sqrt{a} < \\sqrt{b}$.

- Pour comparer $3\\sqrt{2}$ et $2\\sqrt{5}$, on compare les carrés 18 et 20 : $3\\sqrt{2} < 2\\sqrt{5}$.
- Pour encadrer $\\sqrt{30}$ : 30 est entre 25 et 36, donc $5 < \\sqrt{30} < 6$. En essayant $5{,}4$ et $5{,}5$, puis $5{,}47$ et $5{,}48$, on obtient $5{,}47 < \\sqrt{30} < 5{,}48$.

Pour encadrer une expression, on part de l’encadrement du radical et on refait les opérations. Si $1{,}41 < \\sqrt{2} < 1{,}42$, alors en multipliant par le nombre négatif $-3$, l’ordre change : $-4{,}26 < -3\\sqrt{2} < -4{,}23$.`,
    },
    {
      titre: '7. Équation x² = a',
      texte: `- Si $a > 0$, l’équation $x^2 = a$ a **deux solutions opposées** : $\\sqrt{a}$ et $-\\sqrt{a}$.
- Si $a = 0$, elle a une seule solution : 0.
- Si $a < 0$, elle n’a **aucune solution** dans $\\mathbb{R}$.

Exemple : $x^2 = 20$ a pour solutions $2\\sqrt{5}$ et $-2\\sqrt{5}$.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour simplifier √n** :
- essayer de diviser n par les carrés 4, 9, 16, 25, 36, 49, 64, 81, 100, en commençant par le plus grand ;
- écrire n comme le produit d’un carré par un autre nombre ;
- sortir la racine du carré, puis recommencer si un carré reste sous le radical.

**Méthode pour reconnaître un carré sous un radical** : pour √(7 + 4√3), on cherche deux nombres de somme 7 et de produit 12. Ce sont 4 et 3, donc 7 + 4√3, c’est (2 + √3)², et la racine carrée vaut 2 + √3.

**Erreurs fréquentes** :
- écrire que la racine d’une somme est la somme des racines ;
- oublier que √(a²) est toujours positif : pour a négatif, c’est −a ;
- donner une seule solution à x² = 9 : il y a 3 et −3 ;
- remplacer √2 par 1,41 dans un calcul exact : 1,41 n’est qu’une valeur approchée.`,
    },
  ],
  essentiel: [
    { type: 'definition', titre: 'Racine carrée', texte: 'Pour a positif ou nul, √a est le nombre positif ou nul dont le carré est a. C’est le côté d’un carré d’aire a.' },
    { type: 'formule', titre: 'Racine d’un carré', texte: '(√a)² = a pour a ≥ 0 ; √(a²) = |a| pour tout nombre a.' },
    { type: 'propriete', titre: 'Produit et quotient', texte: 'Pour a et b positifs : √(ab) = √a × √b ; √(a/b) = √a / √b (b non nul) ; √(a²b) = a√b.' },
    { type: 'regle', titre: 'Pas de règle pour la somme', texte: '√a + √b n’est pas égal à √(a + b), sauf si l’un des deux nombres est nul.' },
    { type: 'methode', titre: 'Expression conjuguée', texte: '(a + √b)(a − √b) = a² − b : elle fait disparaître le radical du dénominateur.' },
    { type: 'propriete', titre: 'Ordre', texte: 'Deux nombres positifs sont rangés comme leurs carrés.' },
  ],
  visualisations: [
    {
      widget: 'droite-graduee',
      titre: 'Où se trouve √2 ?',
      consigne: 'Place le curseur, puis zoome : √2 est entre 1 et 2, entre 1,4 et 1,5, entre 1,41 et 1,42. On peut continuer sans jamais l’atteindre.',
      props: { min: 0, max: 3, pas: 1, valeur: 1.41, zoomMax: 3 },
    },
    {
      widget: 'planche-geometrie',
      titre: 'Une longueur égale à √2',
      consigne: 'Place B et C à 1 cm de A, ou à 2 cm, ou à 3 cm, avec un angle droit en A. Compare l’aire du carré construit sur [BC] et celle du carré construit sur [AB].',
      props: { scene: 'pythagore', points: { A: [5, 3], B: [7, 3], C: [5, 5] } },
    },
  ],
  exemples: [
    {
      titre: 'Simplifier une somme',
      enonce: 'Écris B = 3√50 − 2√18 + √8 sous la forme a√2.',
      etapes: ['√50 = 5√2, car 50 est le produit de 25 par 2 ; donc 3√50 vaut 15√2.', '√18 = 3√2, donc 2√18 vaut 6√2 ; et √8 = 2√2.', 'B = 15√2 − 6√2 + 2√2, on additionne les coefficients : 15 − 6 + 2 = 11.'],
      conclusion: 'B = 11√2.',
    },
    {
      titre: 'Un dénominateur avec un radical',
      enonce: 'Écris C = 4/(√5 − 1) sans radical au dénominateur, puis donne un encadrement de C sachant que 2,23 < √5 < 2,24.',
      etapes: ['L’expression conjuguée de √5 − 1 est √5 + 1, et leur produit est 5 − 1 = 4.', 'C = 4(√5 + 1)/4 = √5 + 1.', 'On ajoute 1 à chaque membre de l’encadrement : 2,23 + 1 = 3,23 et 2,24 + 1 = 3,24.'],
      conclusion: 'C = √5 + 1 et 3,23 < C < 3,24.',
    },
    {
      titre: 'La diagonale d’une cour',
      enonce: 'Une cour rectangulaire mesure 12 m sur 6 m. Donne la longueur exacte de sa diagonale, puis sa valeur au dixième près.',
      etapes: ['D’après le théorème de Pythagore, d² = 12² + 6² ; or 144 + 36 = 180.', 'd est positif, donc d = √180. Comme 180 est le produit de 36 par 5, d = 6√5.', '13,4² = 179,56 et 13,5² = 182,25 : la diagonale est entre 13,4 m et 13,5 m.'],
      conclusion: 'd = 6√5 m, soit environ 13,4 m.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Calcule √121 − √36.', reponse: { type: 'nombre', valeur: 5 }, corrige: ['√121 = 11 et √36 = 6.', '11 − 6 = **5**.'] },
    { niveau: 1, enonce: 'Quelle est la valeur de √((−7)²) ?', reponse: { type: 'choix', options: ['−7', '7', '49', 'ce nombre n’existe pas'], correct: 1 }, corrige: ['(−7)² = 49 et la racine carrée est positive : **7**, la valeur absolue de −7.'] },
    { niveau: 1, enonce: 'Écris √45 sous la forme a√5. Combien vaut a ?', reponse: { type: 'nombre', valeur: 3 }, corrige: ['45 est le produit de 9 par 5, et √9 = 3.', 'Donc √45 est égal à 3√5 : a = **3**.'] },
    { niveau: 2, enonce: 'Réduis √48 + √27 − √12. Le résultat s’écrit a√3. Combien vaut a ?', reponse: { type: 'nombre', valeur: 5 }, corrige: ['√48 est égal à 4√3, √27 à 3√3 et √12 à 2√3.', '4 + 3 − 2 = 5, donc la somme est 5√3 : a = **5**.'] },
    { niveau: 2, enonce: 'Développe et réduis (√7 + 2)(√7 − 2).', reponse: { type: 'nombre', valeur: 3 }, corrige: ['C’est (a + b)(a − b), donc (√7)² − 2².', '7 − 4 = **3**.'] },
    { niveau: 2, enonce: 'Quelle écriture est égale à 10/√5 ?', reponse: { type: 'choix', options: ['2√5', '√2', '5√2', '√5/2'], correct: 0 }, corrige: ['On multiplie en haut et en bas par √5 : 10√5/5.', 'Comme 10 : 5 = 2, on obtient **2√5**.'] },
    { niveau: 2, enonce: 'Range dans l’ordre croissant : 3√3, 5, 2√7. Quel est le plus grand ?', reponse: { type: 'choix', options: ['3√3', '5', '2√7'], correct: 2 }, corrige: ['On compare les carrés : 27 pour 3√3, 25 pour 5 et 28 pour 2√7.', 'L’ordre est 5 < 3√3 < 2√7 : le plus grand est **2√7**.'] },
    { niveau: 2, enonce: 'Un champ carré a une aire de 6 400 m². Quelle longueur de grillage faut-il pour l’entourer, en mètres ?', reponse: { type: 'nombre', valeur: 320 }, corrige: ['Le côté mesure √6 400 = 80 m.', 'Le périmètre est 4 × 80 = **320** m.'] },
    { niveau: 2, enonce: 'Calcule √4,5 × √2.', reponse: { type: 'nombre', valeur: 3 }, corrige: ['Le produit des racines est la racine du produit : 4,5 × 2 = 9.', '√9 = **3** : le produit de deux irrationnels peut être un entier.'] },
    { niveau: 3, enonce: 'On sait que 1,73 < √3 < 1,74. Donne le plus petit nombre d’un encadrement de 5 − 2√3 au centième.', reponse: { type: 'nombre', valeur: 1.52 }, indice: 'Multiplier par −2 change l’ordre.', corrige: ['En multipliant par −2 : −3,48 < −2√3 < −3,46.', 'On ajoute 5 : 5 − 3,48 = 1,52 et 5 − 3,46 = 1,54.', 'L’encadrement commence à **1,52** : 1,52 < 5 − 2√3 < 1,54.'] },
    { niveau: 3, enonce: 'Développe (3 − √5)², puis écris √(14 − 6√5) sans racine de racine.', reponse: { type: 'choix', options: ['3 − √5', '√5 − 3', '3 + √5', '14 − √5'], correct: 0 }, corrige: ['(3 − √5)² contient 9, −6√5 et 5 : c’est 14 − 6√5.', 'La racine carrée d’un carré est positive ; 3 > √5, donc √(14 − 6√5) vaut **3 − √5**.'] },
  ],
  questions: [
    { question: 'Pourquoi √2 ne peut-il pas être égal à 1,414 ?', reponse: 'Parce que 1,414² = 1,999396, ce n’est pas 2. Un nombre décimal qui a des chiffres après la virgule a un carré qui en a aussi : il ne peut pas valoir 2.' },
    { question: 'Pourquoi dit-on que la racine carrée est définie seulement pour les nombres positifs ?', reponse: 'Parce que le carré d’un nombre réel, positif ou négatif, est toujours positif ou nul. Aucun nombre réel n’a pour carré −4.' },
    { question: 'Pourquoi √9 + √16 est-il plus grand que √25 ? Explique avec un triangle rectangle.', reponse: 'Dans un triangle rectangle de côtés 3 et 4, l’hypoténuse mesure 5. Le trajet par les deux côtés, 3 + 4, est plus long que l’hypoténuse.' },
    { question: 'À quoi sert l’expression conjuguée ?', reponse: 'Le produit de a + √b par a − √b ne contient plus de radical. On s’en sert pour écrire un quotient avec un dénominateur entier, plus facile à calculer et à comparer.' },
  ],
  activite: {
    type: 'visualisation',
    titre: 'Encadrer un radical',
    objectif: 'Trouver un encadrement de plus en plus fin, sans touche « racine ».',
    consignes: ['Encadre √7 par deux entiers consécutifs.', 'Calcule 2,6² et 2,7², puis 2,64² et 2,65².', 'Place √7 sur la droite graduée et zoome pour contrôler.'],
    visualisation: { widget: 'droite-graduee', titre: 'Ta droite graduée', props: { min: 0, max: 5, pas: 1, valeur: 2, zoomMax: 3 } },
    questions: [
      { question: 'Entre quels nombres au centième se trouve √7 ?', reponse: 'Entre 2,64 et 2,65, car 2,64² = 6,9696 et 2,65² = 7,0225.' },
      { question: 'Que gagne-t-on à chaque étape ?', reponse: 'L’amplitude de l’encadrement est divisée par 10 : 1, puis 0,1, puis 0,01.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  quiz: [
    { question: '√(16 × 25) est égal à :', options: ['20', '9', '41', '400'], correct: 0, explication: '√16 × √25 = 4 × 5 = 20.' },
    { question: 'Le nombre √98 s’écrit aussi :', options: ['2√7', '7√2', '49√2', '14√7'], correct: 1, explication: '98 est le produit de 49 par 2, et √49 = 7.' },
    { question: 'L’équation x² = −16 :', options: ['a pour solution −4', 'a deux solutions, 4 et −4', 'n’a pas de solution', 'a pour solution 8'], correct: 2, explication: 'Un carré est toujours positif ou nul.' },
    { question: '√3 × √3 est égal à :', options: ['√6', '9', '3', '2√3'], correct: 2, explication: 'Par définition, le carré de √3 est 3.' },
    { question: 'Quel est le plus grand nombre ?', options: ['2√3', '√11', '3', '√10'], correct: 0, explication: 'Les carrés sont 12, 11, 9 et 10 : 2√3 a le plus grand.' },
  ],
  references: references('Racine carrée'),
};

export default A1;
