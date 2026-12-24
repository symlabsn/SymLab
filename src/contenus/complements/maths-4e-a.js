// Compléments des chapitres A1 à A6 de Maths 4e (cours et exercices plus détaillés).
// Contenu original SymLab ; s'ajoute au contenu du chapitre (voir complements/index.js).
const methode = (numero, texte) => ({ titre: `${numero}. Méthode et erreurs fréquentes`, texte });

const COMPLEMENTS_MATHS_4E_A = {
  'maths-4e:A1': {
    cours: [
      methode(7, `**Méthode pour comparer deux rationnels** :
- regarder d'abord les signes ;
- s'ils ont le même signe, réduire au même dénominateur **positif** ;
- comparer les numérateurs, puis conclure.

**Méthode pour un calcul avec des fractions** : repérer les priorités, faire une opération par ligne, simplifier **avant** de multiplier, puis écrire le résultat sous forme irréductible.

**Méthode pour la notation scientifique** : on place la virgule après le premier chiffre non nul. On compte les rangs : vers la gauche pour un grand nombre (exposant positif), vers la droite pour un nombre plus petit que 1 (exposant négatif).

**Erreurs fréquentes** :
- additionner les dénominateurs : la moitié plus le tiers ne donne pas deux cinquièmes, mais cinq sixièmes ;
- croire que 10⁻² est un nombre négatif : c'est 0,01, un nombre positif très petit ;
- confondre l'opposé et l'inverse : l'opposé de 4 est −4, son inverse est 0,25 ;
- oublier de changer le sens d'une inégalité quand on multiplie par un nombre négatif.`),
    ],
    exemples: [
      {
        titre: 'Niveau d’eau d’un forage',
        enonce: 'Le niveau d’un forage baisse de 3/4 m, remonte de 5/6 m, puis baisse encore de 1/3 m. Quelle est la variation totale ?',
        etapes: [
          'On écrit la somme : $-\\frac{3}{4} + \\frac{5}{6} - \\frac{1}{3}$.',
          'Dénominateur commun 12 : $-\\frac{9}{12} + \\frac{10}{12} - \\frac{4}{12}$.',
          'On calcule les numérateurs : −9 + 10 − 4 = −3.',
          '$-\\frac{3}{12} = -\\frac{1}{4}$.',
        ],
        conclusion: 'Le niveau a baissé en tout de **1/4 m**, soit 25 cm.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Combien vaut 2⁻² ? Donne l’écriture décimale.',
        reponse: { type: 'nombre', valeur: 0.25 },
        corrige: ['2⁻² est l’inverse de 2² : 1/4.', '1/4 = **0,25**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule −7/6 + 5/4 et donne le résultat sous forme irréductible.',
        reponse: { type: 'texte', attendu: ['1/12', '1 / 12'] },
        corrige: ['Le dénominateur commun le plus simple est 12.', '−14/12 + 15/12 = **1/12**.'],
      },
      {
        niveau: 2,
        enonce: 'Une citerne est pleine aux 5/8. On utilise les 2/5 de cette eau. Quelle fraction de la citerne reste-t-il ? (fraction irréductible)',
        reponse: { type: 'texte', attendu: ['3/8', '3 / 8'] },
        corrige: ['Il reste les 3/5 de l’eau.', '3/5 × 5/8 = 15/40, et en divisant par 5 : **3/8** de la citerne.'],
      },
      {
        niveau: 3,
        enonce: 'Un globule rouge a un diamètre d’environ 7 × 10⁻⁶ m. Combien faut-il aligner de globules pour obtenir une longueur de 2,1 cm ?',
        reponse: { type: 'nombre', valeur: 3000 },
        indice: 'Écris 2,1 cm en mètres avec une puissance de 10.',
        corrige: ['2,1 cm, c’est 2,1 × 10⁻² m.', 'On divise 2,1 par 7 : 2,1 : 7 = 0,3. Puis 10⁻² divisé par 10⁻⁶, c’est 10⁴.', '0,3 × 10 000 = **3 000** globules.'],
      },
    ],
    questions: [
      { question: 'Un nombre et son inverse peuvent-ils être égaux ?', reponse: 'Oui, pour 1 et pour −1 seulement : ce sont les deux nombres dont le carré est 1.' },
      { question: 'Entre deux rationnels différents, y a-t-il toujours un autre rationnel ?', reponse: 'Oui : leur moyenne, par exemple. On peut recommencer autant de fois que l’on veut, il y en a donc une infinité.' },
    ],
    quiz: [
      { question: 'La notation scientifique de 604 000 est :', options: ['604 × 10³', '6,04 × 10⁵', '0,604 × 10⁶', '6,04 × 10⁴'], correct: 1, explication: 'Un seul chiffre non nul avant la virgule, puis 5 rangs.' },
      { question: 'L’opposé de l’inverse de 5 est :', options: ['−5', '0,2', '−0,2', '5'], correct: 2, explication: 'L’inverse de 5 est 0,2 ; son opposé est −0,2.' },
    ],
  },
  'maths-4e:A2': {
    cours: [
      methode(5, `**Méthode pour développer** : tracer des flèches (deux pour la simple distributivité, quatre pour la double), écrire tous les produits avec leur signe, puis réduire les termes de même nature.

**Méthode pour factoriser**, dans cet ordre :
- chercher un **facteur commun** à tous les termes ;
- sinon, reconnaître une **identité remarquable** : trois termes avec deux carrés, ou une différence de deux carrés ;
- vérifier en développant le résultat.

**Méthode pour vérifier** : remplacer x par un petit nombre, par exemple 1 ou 2, dans les deux expressions. Si les résultats sont différents, il y a une erreur.

**Erreurs fréquentes** :
- oublier le **double produit** : (x + 6)² contient aussi 12x ;
- enlever une parenthèse précédée d'un signe − sans changer tous les signes à l'intérieur ;
- écrire (3x)² = 3x² : le carré porte aussi sur 3, on obtient 9x² ;
- ajouter des termes différents : 2x + 5 ne se réduit pas.`),
    ],
    exemples: [
      {
        titre: 'L’aire d’une allée',
        enonce: 'Un jardin carré de côté x mètres est entouré d’une allée de 2 m de large. Exprime l’aire de l’allée, puis calcule-la pour x = 10.',
        etapes: [
          'Avec l’allée, le grand carré a pour côté x + 4.',
          'Aire de l’allée : (x + 4)² − x².',
          'On développe : x² + 8x + 16 − x², donc 8x + 16.',
          'Pour x = 10 : 8 × 10 + 16 = 96.',
        ],
        conclusion: 'L’aire de l’allée est **8x + 16**, soit 96 m² pour un jardin de 10 m de côté.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Réduis 7x − 3 − 2x + 8. Quel est le coefficient de x ?',
        reponse: { type: 'nombre', valeur: 5 },
        corrige: ['On regroupe les termes en x : 7x − 2x, soit 5x. Les nombres donnent −3 + 8 = 5.', 'L’expression réduite est 5x + 5 : le coefficient de x est **5**.'],
      },
      {
        niveau: 2,
        enonce: 'Calcule 103 × 97 avec une identité remarquable.',
        reponse: { type: 'nombre', valeur: 9991 },
        corrige: ['103 × 97, c’est (100 + 3)(100 − 3).', '100² − 3² = 10 000 − 9 = **9 991**.'],
      },
      {
        niveau: 2,
        enonce: 'Quelle est la forme factorisée de 9x² + 24x + 16 ?',
        reponse: { type: 'choix', options: ['(3x + 4)²', '(9x + 16)²', '(3x + 4)(3x − 4)', '(3x + 8)²'], correct: 0 },
        corrige: ['9x² est le carré de 3x et 16 celui de 4.', 'Le double produit est 2 × 3x × 4, soit 24x : c’est bien **(3x + 4)²**.'],
      },
      {
        niveau: 3,
        enonce: 'Factorise (x + 5)(2x − 1) − (x + 5)(x + 3). Le résultat est (x + 5)(x − a). Combien vaut a ?',
        reponse: { type: 'nombre', valeur: 4 },
        indice: 'Mets (x + 5) en facteur, puis réduis le crochet.',
        corrige: ['Facteur commun : (x + 5)[(2x − 1) − (x + 3)].', 'Dans le crochet : 2x − 1 − x − 3, donc x − 4.', 'Le résultat est (x + 5)(x − 4) : a = **4**.'],
      },
    ],
    questions: [
      { question: 'Pourquoi factoriser une expression ?', reponse: 'Un produit se calcule souvent plus vite, et il permet de résoudre des équations : un produit est nul quand l’un de ses facteurs est nul.' },
      { question: 'x² + 9 se factorise-t-il avec une identité remarquable ?', reponse: 'Non : c’est une somme de deux carrés. L’identité (a + b)(a − b) concerne la différence de deux carrés.' },
    ],
    quiz: [
      { question: '(5x)² est égal à :', options: ['5x²', '10x', '25x²', '25x'], correct: 2, explication: 'Le carré porte sur 5 et sur x.' },
      { question: 'Le développement de −2(x − 7) est :', options: ['−2x − 14', '−2x + 14', '−2x − 7', '2x − 14'], correct: 1, explication: '−2 × (−7) = 14.' },
    ],
  },
  'maths-4e:A3': {
    cours: [
      methode(6, `**Méthode pour résoudre une équation** :
- supprimer les parenthèses et les fractions ;
- regrouper les termes en x d'un côté, les nombres de l'autre ;
- réduire chaque membre ;
- diviser les deux membres par le coefficient de x ;
- **vérifier** en remplaçant x dans l'équation de départ.

**Méthode pour un problème** : choisir l'inconnue et écrire ce qu'elle représente avec son unité, traduire le texte par une équation, résoudre, vérifier que la réponse est possible (une longueur est positive, un nombre d'élèves est entier), puis conclure par une phrase.

**Erreurs fréquentes** :
- faire une opération sur un seul membre ;
- passer de 5x = 15 à x = 10 : on divise par 5, on ne soustrait pas 5 ;
- multiplier par le dénominateur commun une partie seulement des termes ;
- oublier la phrase de conclusion ou l'unité.`),
    ],
    exemples: [
      {
        titre: 'Deux bassines qui se remplissent',
        enonce: 'La bassine A contient 8 L et reçoit 3 L par minute. La bassine B contient 20 L et reçoit 1,5 L par minute. Au bout de combien de temps contiennent-elles la même quantité d’eau ?',
        etapes: [
          'On note t le temps en minutes.',
          'Bassine A : 8 + 3t. Bassine B : 20 + 1,5t.',
          'On résout 8 + 3t = 20 + 1,5t. On enlève 1,5t et 8 des deux côtés : 1,5t = 12.',
          't = 12 : 1,5 = 8.',
          'Vérification : 8 + 3 × 8 = 32 et 20 + 1,5 × 8 = 32.',
        ],
        conclusion: 'Au bout de **8 minutes**, chaque bassine contient 32 L.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Résous x/3 = −4.',
        reponse: { type: 'nombre', valeur: -12 },
        corrige: ['On multiplie les deux membres par 3.', '−4 × 3 = **−12**.'],
      },
      {
        niveau: 2,
        enonce: 'Résous 5(x − 1) = 2x + 7.',
        reponse: { type: 'nombre', valeur: 4 },
        corrige: ['On développe : 5x − 5 = 2x + 7.', '3x = 12, donc x = **4**.', 'Vérification : 5 × 3 = 15 et 2 × 4 + 7 = 15.'],
      },
      {
        niveau: 2,
        enonce: 'La somme de trois nombres entiers consécutifs est 114. Quel est le plus petit ?',
        reponse: { type: 'nombre', valeur: 37 },
        corrige: ['On note n le plus petit : n + (n + 1) + (n + 2) = 114.', '3n + 3 = 114, donc 3n = 111 et n = **37**.', '37 + 38 + 39 = 114.'],
      },
      {
        niveau: 3,
        enonce: 'Awa a 12 ans et son père 40 ans. Dans combien d’années le père aura-t-il exactement le double de l’âge d’Awa ?',
        reponse: { type: 'nombre', valeur: 16, unite: 'ans' },
        indice: 'Dans x années, Awa aura 12 + x ans.',
        corrige: ['On résout 40 + x = 2(12 + x).', '40 + x = 24 + 2x, donc x = 16.', 'Dans **16 ans** : le père aura 56 ans et Awa 28 ans.'],
      },
    ],
    questions: [
      { question: 'Comment reconnaître une équation qui n’a pas de solution ?', reponse: 'Les termes en x disparaissent et il reste une égalité fausse, comme « 6 est égal à 5 ».' },
      { question: 'Peut-on échanger les deux membres d’une équation ?', reponse: 'Oui : « 12 est égal à 3x » et « 3x est égal à 12 » disent la même chose.' },
    ],
    quiz: [
      { question: 'Je pense à un nombre, je le triple et j’ajoute 5 : j’obtiens 26. L’équation est :', options: ['3(x + 5) = 26', '3x + 5 = 26', 'x + 15 = 26', '3x = 31'], correct: 1, explication: 'On triple d’abord, puis on ajoute 5 : la solution est 7.' },
      { question: 'La solution de −x = 9 est :', options: ['9', '0', '−9', '1/9'], correct: 2, explication: 'On multiplie les deux membres par −1.' },
    ],
  },
  'maths-4e:A4': {
    cours: [
      methode(5, `**Méthode pour résoudre une inéquation** : on procède comme pour une équation, mais on surveille la dernière étape. Si l'on multiplie ou divise par un nombre **négatif**, on **change le sens** de l'inégalité.

**Méthode pour représenter les solutions** : tracer la droite graduée, placer la borne, hachurer la partie qui ne convient pas, puis orienter le crochet : vers les solutions si la borne convient (≤ ou ≥), vers l'extérieur si elle ne convient pas (< ou >).

**Méthode pour un système** : résoudre chaque inéquation séparément, représenter les deux ensembles sur la même droite, garder la partie commune.

**Vérifier** : choisir un nombre solution et un nombre non solution, et les remplacer dans l'inéquation de départ.

**Erreurs fréquentes** :
- changer le sens quand on ajoute ou retranche un nombre : il ne change jamais dans ce cas ;
- oublier que la réponse d'un problème doit parfois être un nombre entier ;
- écrire un intervalle à l'envers : la plus petite borne est toujours à gauche.`),
    ],
    exemples: [
      {
        titre: 'Choisir un forfait',
        enonce: 'Un cybercafé propose 200 F par heure, ou bien une carte à 1 500 F puis 50 F par heure. À partir de combien d’heures la carte est-elle plus avantageuse ?',
        etapes: [
          'On note x le nombre d’heures.',
          'La carte est plus avantageuse quand 1 500 + 50x < 200x.',
          'On retranche 50x des deux côtés : 150x est plus grand que 1 500.',
          'On divise par 150, qui est positif : x > 10.',
        ],
        conclusion: 'La carte est plus avantageuse **au-delà de 10 heures**. À 10 heures exactement, les prix sont égaux : 2 000 F.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Quel est le plus petit entier solution de x − 6 > 3 ?',
        reponse: { type: 'nombre', valeur: 10 },
        corrige: ['x > 9.', '9 n’est pas solution ; le plus petit entier est **10**.'],
      },
      {
        niveau: 2,
        enonce: 'Résous 7 − 4x ≥ 19. L’ensemble des solutions est :',
        reponse: { type: 'choix', options: ['x ≥ −3', 'x ≤ −3', 'x ≤ 3', 'x ≥ 3'], correct: 1 },
        corrige: ['−4x ≥ 12.', 'On divise par −4 et on change le sens : **x ≤ −3**.'],
      },
      {
        niveau: 2,
        enonce: 'Combien d’entiers vérifient à la fois 3x > −7 et x + 2 ≤ 5 ?',
        reponse: { type: 'nombre', valeur: 6 },
        corrige: ['3x > −7 donne x > −7/3, un peu moins de −2,3.', 'x + 2 ≤ 5 donne x ≤ 3.', 'Les entiers sont −2, −1, 0, 1, 2 et 3 : il y en a **6**.'],
      },
      {
        niveau: 3,
        enonce: 'Une charrette supporte 350 kg. Le charretier pèse 70 kg et chaque sac pèse 50 kg. Combien de sacs peut-il transporter au maximum en restant dessus ?',
        reponse: { type: 'nombre', valeur: 5 },
        indice: 'Écris 70 + 50n ≤ 350.',
        corrige: ['50n ≤ 280, donc n ≤ 5,6.', 'Le nombre de sacs est entier : au maximum **5 sacs**, pour 320 kg.'],
      },
    ],
    questions: [
      { question: 'Une inéquation peut-elle avoir une infinité de solutions ?', reponse: 'Oui, c’est même le cas général : tous les nombres d’un intervalle conviennent.' },
      { question: 'Que signifie « au plus 40 » ? et « au moins 40 » ?', reponse: '« Au plus 40 » se traduit par x ≤ 40 et « au moins 40 » par x ≥ 40.' },
    ],
    quiz: [
      { question: 'Le nombre 5 est-il solution de 2x − 1 < 9 ?', options: ['Oui', 'Non, car 9 n’est pas strictement plus petit que 9', 'Non, car 5 est positif', 'On ne peut pas savoir'], correct: 1, explication: 'L’inégalité est stricte.' },
      { question: 'Les nombres x tels que −1 < x ≤ 4 forment l’intervalle :', options: ['[−1 ; 4]', ']−1 ; 4[', ']−1 ; 4]', '[−1 ; 4['], correct: 2, explication: '−1 est exclu, 4 est compris.' },
    ],
  },
  'maths-4e:A5': {
    cours: [
      methode(5, `**Méthode pour trouver le coefficient** : si f(x) est connu pour un nombre x non nul, on divise l'image par l'antécédent : a est le quotient de f(x) par x.

**Méthode pour reconnaître une application linéaire dans un tableau** : calculer le quotient image ÷ antécédent dans chaque colonne. S'il est toujours le même, le tableau est celui d'une application linéaire.

**Méthode pour tracer la droite** : elle passe par l'origine O. On calcule l'image d'**un** autre nombre, bien choisi pour être facile à placer, puis on trace la droite. Un troisième point sert à contrôler.

**Pourcentages** : augmenter de t %, c'est multiplier par 1 + t/100 ; diminuer de t %, c'est multiplier par 1 − t/100.

**Erreurs fréquentes** :
- croire que x ↦ 3x + 2 est linéaire : l'image de 0 n'est pas 0 ;
- confondre image et antécédent : l'image se lit sur l'axe vertical ;
- diviser dans le mauvais sens pour trouver le coefficient ;
- ajouter deux pourcentages successifs au lieu de multiplier les coefficients.`),
    ],
    exemples: [
      {
        titre: 'Le prix du riz au kilogramme',
        enonce: '3 kg de riz coûtent 1 350 F. Le prix p(x) de x kilogrammes est une application linéaire. Trouve son coefficient, le prix de 7 kg et la quantité achetée avec 2 700 F.',
        etapes: [
          'Coefficient : 1 350 : 3 = 450. Donc p(x), c’est 450x.',
          'Image de 7 : 450 × 7 = 3 150.',
          'Antécédent de 2 700 : 2 700 : 450 = 6.',
        ],
        conclusion: 'Le riz coûte **450 F le kilogramme** ; 7 kg coûtent 3 150 F et 2 700 F permettent d’acheter 6 kg.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'f est linéaire et f(8) = 20. Quel est son coefficient ?',
        reponse: { type: 'nombre', valeur: 2.5 },
        corrige: ['On divise l’image par l’antécédent.', '20 : 8 = **2,5**.'],
      },
      {
        niveau: 2,
        enonce: 'Un sac à 12 000 F est soldé avec une remise de 25 %. Quel est le nouveau prix, en francs ?',
        reponse: { type: 'nombre', valeur: 9000, unite: 'F' },
        corrige: ['Diminuer de 25 %, c’est multiplier par 0,75.', '12 000 × 0,75 = **9 000 F**.'],
      },
      {
        niveau: 2,
        enonce: 'Quel tableau est celui d’une application linéaire ?',
        reponse: { type: 'choix', options: ['2 → 5 ; 4 → 7', '2 → 6 ; 5 → 15', '1 → 4 ; 3 → 10', '0 → 1 ; 2 → 3'], correct: 1 },
        corrige: ['On calcule image ÷ antécédent.', '6 : 2 = 3 et 15 : 5 = 3 : même quotient, donc **2 → 6 ; 5 → 15**.'],
      },
      {
        niveau: 3,
        enonce: 'Un prix augmente de 10 %, puis encore de 10 %. Quelle est l’augmentation totale, en pourcentage ?',
        reponse: { type: 'nombre', valeur: 21, unite: '%' },
        indice: 'Multiplie les deux coefficients.',
        corrige: ['1,1 × 1,1 = 1,21.', 'Le prix est multiplié par 1,21 : l’augmentation totale est de **21 %**, et non de 20 %.'],
      },
    ],
    questions: [
      { question: 'Combien de points faut-il placer pour tracer la droite d’une application linéaire ?', reponse: 'Un seul en plus de l’origine. On en place souvent un deuxième pour se contrôler.' },
      { question: 'Quel est le lien entre application linéaire et proportionnalité ?', reponse: 'C’est la même situation : le coefficient de l’application est le coefficient de proportionnalité.' },
    ],
    quiz: [
      { question: 'Diminuer un prix de 30 %, c’est le multiplier par :', options: ['0,3', '1,3', '0,7', '−0,3'], correct: 2, explication: '100 % − 30 %, il reste 70 % du prix.' },
      { question: 'La droite d’une application linéaire passe par (2 ; 5). Elle passe aussi par :', options: ['(4 ; 7)', '(4 ; 10)', '(5 ; 2)', '(0 ; 3)'], correct: 1, explication: 'Le coefficient est 2,5 et 2,5 × 4 = 10.' },
    ],
  },
  'maths-4e:A6': {
    cours: [
      methode(5, `**Méthode pour dépouiller** : lire les réponses une seule fois, dans l'ordre, en traçant un bâton par réponse et en groupant par cinq. Contrôler que la somme des effectifs est l'effectif total.

**Méthode pour un diagramme circulaire** : l'angle d'un secteur est proportionnel à l'effectif. On multiplie la fréquence par 360°. La somme des angles doit être 360°.

**Méthode pour la moyenne à partir d'un tableau** : multiplier chaque valeur par son effectif, additionner ces produits, puis diviser par l'**effectif total**.

**Choisir le bon diagramme** : bâtons ou barres pour comparer des effectifs, circulaire pour montrer la part de chacun dans l'ensemble.

**Erreurs fréquentes** :
- diviser par le nombre de valeurs différentes au lieu de l'effectif total ;
- confondre le mode (la valeur la plus fréquente) et son effectif ;
- calculer une moyenne pour un caractère qualitatif ;
- arrondir trop tôt : on arrondit seulement à la fin.`),
    ],
    exemples: [
      {
        titre: 'Moyenne pondérée',
        enonce: 'Dans une série fictive de 25 élèves, le nombre de livres lus est : 0 livre (4 élèves), 1 livre (8 élèves), 2 livres (7 élèves), 3 livres (6 élèves). Calcule la moyenne et donne le mode.',
        etapes: [
          'Produits : 0 × 4 + 1 × 8 + 2 × 7 + 3 × 6 = 40.',
          'Effectif total : 4 + 8 + 7 + 6 = 25.',
          'Moyenne : 40 : 25 = 1,6.',
          'Le plus grand effectif est 8 : il correspond à la valeur 1.',
        ],
        conclusion: 'La moyenne est **1,6 livre** par élève et le mode est **1 livre**.',
      },
    ],
    exercices: [
      {
        niveau: 1,
        enonce: 'Série fictive : 7 ; 9 ; 7 ; 12 ; 9 ; 7 ; 15. Quel est le mode ?',
        reponse: { type: 'nombre', valeur: 7 },
        corrige: ['7 apparaît trois fois, 9 deux fois.', 'Le mode est **7**.'],
      },
      {
        niveau: 2,
        enonce: 'Dans une enquête fictive, 35 % des 80 élèves viennent à pied. Combien d’élèves est-ce ?',
        reponse: { type: 'nombre', valeur: 28 },
        corrige: ['On multiplie l’effectif total par la fréquence.', '80 × 0,35 = **28** élèves.'],
      },
      {
        niveau: 2,
        enonce: 'Un secteur de diagramme circulaire a un angle de 54°. Quelle est la fréquence correspondante, en pourcentage ?',
        reponse: { type: 'nombre', valeur: 15, unite: '%' },
        corrige: ['54 : 360 = 0,15.', 'La fréquence est **15 %**.'],
      },
      {
        niveau: 3,
        enonce: 'Une classe a 18 filles, de moyenne 12, et 12 garçons, de moyenne 10,5 (notes fictives). Quelle est la moyenne de la classe ?',
        reponse: { type: 'nombre', valeur: 11.4 },
        indice: 'Calcule d’abord le total des points de chaque groupe.',
        corrige: ['Total des filles : 18 × 12 = 216. Total des garçons : 12 × 10,5 = 126.', '(216 + 126) : 30 = **11,4**.', 'Ce n’est pas la moyenne de 12 et 10,5, car les deux groupes n’ont pas le même effectif.'],
      },
    ],
    questions: [
      { question: 'Une moyenne est-elle toujours une valeur de la série ?', reponse: 'Non : on peut trouver 1,6 livre en moyenne alors que personne n’a lu 1,6 livre.' },
      { question: 'Une série peut-elle avoir deux modes ?', reponse: 'Oui, si deux valeurs ont le même effectif et que c’est le plus grand.' },
    ],
    quiz: [
      { question: 'La somme des fréquences d’une série est égale à :', options: ['l’effectif total', '1, soit 100 %', '360', 'la moyenne'], correct: 1, explication: 'Toutes les parties réunies forment l’ensemble.' },
      { question: 'Pour montrer la part de chaque activité dans une journée, on choisit plutôt :', options: ['un diagramme circulaire', 'une moyenne', 'un mode', 'une droite graduée'], correct: 0, explication: 'Le disque entier représente la journée.' },
    ],
  },
};

export default COMPLEMENTS_MATHS_4E_A;
